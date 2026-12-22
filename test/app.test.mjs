import assert from 'node:assert/strict'
import { beforeEach, test } from 'node:test'
import { call, loadApp } from '../dev/simulate.mjs'

const FINCH = { id: 'house_finch', common_name: 'House Finch', scientific_name: 'Haemorhous mexicanus' }
const PURPLE = { id: 'purple_finch', common_name: 'Purple Finch', scientific_name: 'Haemorhous purpureus' }
const SQUIRREL = { id: 'eastern_gray_squirrel', common_name: 'Eastern Gray Squirrel' }
const PHOTO = Buffer.from('jpeg bytes').toString('base64')

let app
beforeEach(async () => (app = await loadApp()))

const minutesAgo = (m) => new Date(Date.now() - m * 60000).toISOString()
const visit = (id, extra = {}) => ({
    id,
    started_at: minutesAgo(5),
    duration_s: 9,
    clip_count: 1,
    label_state: 'ai',
    species: FINCH,
    confidence: 0.93,
    sex: null,
    alternatives: [],
    photo_clip: id,
    ...extra,
})
const unknown = (id, extra) =>
    visit(id, {
        label_state: 'unknown',
        species: null,
        confidence: null,
        alternatives: [{ species: PURPLE, confidence: 0.41 }],
        ...extra,
    })
const squirrel = (id, extra) => visit(id, { species: SQUIRREL, ...extra })

const post = (route, body) => call(app, `POST ${route}`, body)
const feed = (...visits) => post('feed/visits', { day: '2026-12-22', visits })
const overview = () => call(app, 'GET ops/overview').body
const rows = (t) => app.glide.db.tables[`x_bird_ops_${t}`] || []
const speciesId = (slug) => rows('species').find((s) => s.slug === slug).sys_id

test('sending the same day twice keeps one record per visit', () => {
    assert.deepEqual(feed(visit('a'), visit('b')).body, { received: 2, photos_needed: ['a', 'b'] })
    feed(visit('a'), visit('b', { clip_count: 4 }))
    assert.equal(rows('visit').length, 2)
    assert.equal(rows('species').length, 1)
    assert.equal(rows('visit')[1].clip_count, '4')
})

test('arrival times are stored in UTC', () => {
    feed(visit('a', { started_at: '2026-12-22T08:42:10-05:00' }))
    assert.equal(rows('visit')[0].started_at, '2026-12-22 13:42:10')
})

test('a photo is asked for once, and again when the best clip changes', () => {
    feed(visit('a'))
    assert.equal(post('feed/photo', { visit_id: 'a', clip_id: 'a', image_base64: PHOTO }).status, 200)
    assert.deepEqual(feed(visit('a')).body.photos_needed, [])
    assert.deepEqual(feed(visit('a', { photo_clip: 'a2' })).body.photos_needed, ['a'])
    post('feed/photo', { visit_id: 'a', clip_id: 'a2', image_base64: PHOTO })
    assert.equal(Object.keys(app.glide.db.attachments).length, 1, 'the old photo is removed')
    assert.equal(post('feed/photo', { visit_id: 'zz', clip_id: 'z', image_base64: PHOTO }).status, 404)
})

test('a visit the feeder no longer has is marked as merged', () => {
    feed(visit('a'), unknown('b'))
    feed(visit('a'))
    assert.equal(rows('visit')[1].label_state, 'superseded')
    assert.equal(rows('review')[0].active, '0')
    assert.equal(overview().visits.length, 1)
    feed(visit('a'), visit('b'))
    assert.equal(rows('visit')[1].label_state, 'ai', 'and comes back if the feeder has it again')
})

test('an unidentified bird opens one review with the best guess', () => {
    feed(unknown('a'))
    feed(unknown('a', { clip_count: 2 }))
    assert.equal(rows('review').length, 1)
    assert.match(rows('review')[0].description, /Purple Finch, at only 41%/)
})

test('a verdict updates the visit and waits for the bird server to collect it', () => {
    feed(unknown('a'))
    const [review] = overview().reviews
    assert.equal(post('ops/review', { sys_id: review.sys_id, species: speciesId('purple_finch') }).status, 200)
    assert.equal(rows('review')[0].state, '3')
    assert.equal(rows('visit')[0].label_state, 'corrected')
    assert.deepEqual(call(app, 'GET feed/corrections').body, {
        corrections: [{ visit_id: 'a', species_id: 'purple_finch' }],
    })

    feed(unknown('a'))
    assert.equal(rows('visit')[0].label_state, 'corrected', 'a stale feed does not undo it')
    feed()
    assert.equal(rows('visit')[0].label_state, 'corrected', 'nor does a missing visit')

    post('feed/corrections', { results: [{ visit_id: 'a', ok: true }] })
    assert.equal(rows('visit')[0].correction_state, 'sent')
    assert.deepEqual(call(app, 'GET feed/corrections').body.corrections, [])
    feed(visit('a', { label_state: 'corrected', species: PURPLE, confidence: null }))
    assert.equal(rows('visit')[0].label_state, 'corrected')
    assert.equal(rows('review').length, 1)
})

test('"not a bird" goes back too, and survives the visit leaving the feed', () => {
    feed(unknown('a'))
    post('ops/review', { sys_id: rows('review')[0].sys_id, not_a_bird: true })
    assert.deepEqual(call(app, 'GET feed/corrections').body.corrections, [{ visit_id: 'a', not_a_bird: true }])
    post('feed/corrections', { results: [{ visit_id: 'a', ok: true }] })
    feed()
    assert.equal(rows('visit')[0].label_state, 'not_a_bird')
})

test('a review cannot be decided twice, or without a species', () => {
    feed(unknown('a'))
    const sys_id = rows('review')[0].sys_id
    assert.equal(post('ops/review', { sys_id }).status, 400)
    post('ops/review', { sys_id, not_a_bird: true })
    assert.equal(post('ops/review', { sys_id, not_a_bird: true }).status, 409)
})

test('the form refuses a species verdict with no species', () => {
    feed(unknown('a'))
    const gr = new app.glide.GlideRecord('x_bird_ops_review')
    gr.query()
    gr.next()
    gr.setValue('verdict', 'species')
    assert.equal(gr.update(), null)
    assert.equal(rows('review')[0].active, '1')
    assert.equal(app.glide.db.messages.length, 1)
})

test('a bird named in the iPhone app closes its review', () => {
    feed(unknown('a'))
    feed(visit('a', { label_state: 'corrected' }))
    assert.equal(rows('review')[0].state, '4')
})

test('a squirrel opens a P1, and more squirrels count as breaches of it', () => {
    feed(squirrel('a'))
    feed(squirrel('a', { clip_count: 5 }), squirrel('b', { started_at: minutesAgo(1) }))
    assert.equal(rows('intrusion').length, 1)
    const [incident] = rows('intrusion')
    assert.equal(incident.priority, '1')
    assert.equal(incident.breach_count, '2')
    assert.equal(incident.notes.length, 1)

    assert.equal(post('ops/intrusion', { sys_id: incident.sys_id, action: 'acknowledge' }).status, 200)
    assert.equal(rows('intrusion')[0].state, '2')
    post('ops/intrusion', { sys_id: incident.sys_id, action: 'resolve' })
    assert.equal(overview().intrusion, null)
    assert.equal(post('ops/intrusion', { sys_id: incident.sys_id, action: 'resolve' }).status, 409)

    feed(squirrel('a'), squirrel('b'), squirrel('c'))
    assert.equal(rows('intrusion').length, 2, 'the next raid is a new incident')
})

test('a squirrel that turns out to be a finch is a false alarm', () => {
    feed(squirrel('a'))
    feed(visit('a', { label_state: 'corrected' }))
    assert.equal(rows('intrusion')[0].state, '4')
    assert.equal(rows('visit')[0].intrusion, '')
})

test('naming a mystery visitor as a squirrel raises the alarm', () => {
    post('feed/species', { species: [SQUIRREL] })
    feed(unknown('a'))
    post('ops/review', { sys_id: rows('review')[0].sys_id, species: speciesId('eastern_gray_squirrel') })
    assert.equal(rows('intrusion').length, 1)
})

test('loading old visits does not flood the queues', () => {
    feed(unknown('a', { started_at: minutesAgo(3000) }), squirrel('b', { started_at: minutesAgo(3000) }))
    assert.equal(rows('visit').length, 2)
    assert.equal(rows('review').length + rows('intrusion').length, 0)
})

test('squirrels are not counted as birds', () => {
    feed(visit('a'), unknown('b'), squirrel('c'))
    assert.deepEqual(overview().stats, { visits_today: 2, named_by_ai_today: 1, species_this_week: 1 })
})

test('a replay reuses a real recording, and its verdict never reaches the bird server', () => {
    feed(unknown('a'), squirrel('s'))
    post('feed/photo', { visit_id: 'a', clip_id: 'a', image_base64: PHOTO })
    assert.deepEqual(post('ops/replay', { scenario: 'mystery' }).body, { from_recording: true })
    const replay = rows('visit').find((v) => v.origin === 'replay')
    assert.equal(replay.photo, rows('visit')[0].photo)
    const review = rows('review').find((r) => r.visit === replay.sys_id)
    post('ops/review', { sys_id: review.sys_id, species: speciesId('purple_finch') })
    assert.deepEqual(call(app, 'GET feed/corrections').body.corrections, [])

    // A new best photo for the original must not break the replay's
    post('feed/photo', { visit_id: 'a', clip_id: 'a2', image_base64: PHOTO })
    assert.ok(app.glide.db.attachments[replay.photo])
})

test('every replay works on an empty instance', () => {
    for (const scenario of ['songbird', 'mystery', 'squirrel']) {
        assert.deepEqual(post('ops/replay', { scenario }).body, { from_recording: false })
    }
    const now = overview()
    assert.equal(now.visits.length, 3)
    assert.equal(now.reviews.length, 1)
    assert.ok(now.intrusion)
    assert.equal(post('ops/replay', { scenario: 'constructor' }).status, 400)
})

test('samples load once, and clearing them leaves real visits alone', () => {
    feed(visit('a'), unknown('b'))
    const { added } = post('ops/samples', { load: true }).body
    assert.ok(added > 15)
    assert.equal(post('ops/samples', { load: true }).body.added, 0)
    post('ops/replay', { scenario: 'squirrel' })
    post('ops/clear', { clear: true })
    assert.deepEqual(rows('visit').map((v) => v.source_id), ['a', 'b'])
    assert.equal(rows('review').length, 1)
    assert.equal(rows('intrusion').length, 0)
})

test('bad requests are refused before anything is saved', () => {
    assert.equal(post('feed/visits', undefined).status, 400)
    assert.equal(post('feed/visits', { day: 'today', visits: [] }).status, 400)
    assert.equal(feed(visit('a'), visit('b', { started_at: 'soon' })).status, 400)
    assert.equal(feed(visit('a'), visit('b', { label_state: 'vibes' })).status, 400)
    assert.equal(rows('visit').length, 0)
})
