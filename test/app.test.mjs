import assert from 'node:assert/strict'
import { beforeEach, test } from 'node:test'
import { call, loadApp } from '../dev/simulate.mjs'

const FINCH = { id: 'house_finch', common_name: 'House Finch', scientific_name: 'Haemorhous mexicanus' }
const PURPLE = { id: 'purple_finch', common_name: 'Purple Finch', scientific_name: 'Haemorhous purpureus' }
const SQUIRREL = { id: 'eastern_gray_squirrel', common_name: 'Eastern Gray Squirrel' }
const KEY = { url: 'https://feeder.example', key: 'secret' }

let app, server
beforeEach(async () => {
    app = await loadApp()
    server = { visits: [], species: [], gone: [], requests: [], key: KEY.key, version: 0 }
    app.glide.db.answer = answer
    call(app, 'POST ops/connect', KEY)
})

/** The bird server's side of it */
function answer({ url, headers }) {
    server.requests.push(url)
    if (server.down) return { status: server.down, body: '<h1>error</h1>' }
    if (headers.Authorization !== `Bearer ${server.key}`) return { status: 401, body: '{}' }
    const { pathname, searchParams } = new URL(url)
    const photo = pathname.match(/^\/api\/v1\/servicenow\/photos\/(.+)\.jpg$/)
    if (photo) return server.gone.includes(photo[1]) ? { status: 404, body: '{}' } : { status: 200, body: photo[1] }
    assert.equal(pathname, '/api/v1/servicenow/feed')
    const version = String(server.version)
    if (searchParams.get('known') === version) return { status: 200, body: JSON.stringify({ version, unchanged: true }) }
    const days = [{ day: '2026-12-22', visits: server.visits }]
    return { status: 200, body: JSON.stringify({ version, unchanged: false, species: server.species, days }) }
}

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
const feed = (...visits) => {
    server.visits = visits
    server.version++
    app.feed.pullFeed()
}
const photos = () => Object.values(app.glide.db.attachments).map((a) => String(a.content))
const connection = () => rows('connection')[0]
const overview = () => call(app, 'GET ops/overview').body
const rows = (t) => app.glide.db.tables[`x_bird_ops_${t}`] || []
const speciesId = (slug) => rows('species').find((s) => s.slug === slug).sys_id

test('reading the same day twice keeps one record per visit', () => {
    feed(visit('a'), visit('b'))
    feed(visit('a'), visit('b', { clip_count: 4 }))
    assert.equal(rows('visit').length, 2)
    assert.equal(rows('species').length, 1)
    assert.equal(rows('visit')[1].clip_count, '4')
})

test('arrival times are stored in UTC', () => {
    feed(visit('a', { started_at: '2026-12-22T08:42:10-05:00' }))
    assert.equal(rows('visit')[0].started_at, '2026-12-22 13:42:10')
})

test('a photo is fetched once, and again when the best clip changes', () => {
    feed(visit('a'))
    feed(visit('a', { clip_count: 2 }))
    assert.equal(server.requests.filter((u) => u.endsWith('/a.jpg')).length, 1)
    feed(visit('a', { photo_clip: 'a2' }))
    assert.deepEqual(photos(), ['a2'], 'the old photo is removed')
    assert.equal(app.glide.db.attachments[rows('visit')[0].photo].on, rows('visit')[0].sys_id)
})

test('a photo the feeder has deleted is not asked for again', () => {
    server.gone = ['a']
    feed(visit('a'), visit('b'))
    assert.deepEqual(photos(), ['b'], 'the error page is not kept as a photo')
    assert.equal(connection().last_error, '')
    const asked = server.requests.length
    app.feed.pullFeed()
    assert.equal(server.requests.length, asked + 1, 'only the feed is read')
})

test('many photos are fetched over several runs', () => {
    feed(...Array.from({ length: 60 }, (_, i) => visit(`v${i}`)))
    assert.equal(photos().length, 25)
    app.feed.pullFeed()
    app.feed.pullFeed()
    assert.equal(photos().length, 60)
    assert.equal(connection().version, String(server.version))
})

test('a feeder that is down is reported, and picked up again when it is back', () => {
    server.down = 502
    feed(visit('a'))
    assert.match(overview().feeder.problem, /error \(502\)/)
    server.down = 0
    app.feed.pullFeed()
    assert.equal(overview().feeder.problem, '')
    assert.equal(rows('visit').length, 1)
    server.key = 'replaced'
    app.feed.pullFeed()
    assert.match(overview().feeder.problem, /did not accept the key/)
    app.glide.db.answer = null
    app.feed.pullFeed()
    assert.match(overview().feeder.problem, /could not be reached/)
})

test('connecting checks the key first, keeps one record, and is for admins', () => {
    assert.equal(post('ops/connect', { ...KEY, key: 'wrong' }).status, 400)
    assert.equal(post('ops/connect', { ...KEY, url: 'http://feeder.example' }).status, 400)
    assert.equal(post('ops/connect', { ...KEY, url: 'https://feeder.example/x?y' }).status, 400)
    assert.equal(connection().api_key, 'encrypted:secret', 'a bad key does not replace a good one')
    server.key = 'next'
    assert.equal(post('ops/connect', { ...KEY, key: 'next' }).status, 200)
    assert.equal(rows('connection').length, 1)
    assert.doesNotMatch(JSON.stringify(overview()), /next|feeder\.example/)
    app.glide.db.admin = false
    assert.equal(post('ops/connect', { ...KEY, key: 'next' }).status, 403)
})

test('nothing is fetched before the feeder is connected', async () => {
    app = await loadApp()
    app.glide.db.answer = () => assert.fail('no request expected')
    app.feed.pullFeed()
    assert.equal(overview().feeder.connected, false)
})

test('a visit the feeder no longer has is marked as gone', () => {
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

test('a verdict given here stands until the feeder has one from a person', () => {
    feed(unknown('a'))
    const [review] = overview().reviews
    assert.equal(post('ops/review', { sys_id: review.sys_id, species: speciesId('purple_finch') }).status, 200)
    assert.equal(rows('review')[0].state, '3')
    assert.equal(rows('visit')[0].label_state, 'corrected')

    feed(unknown('a', { clip_count: 3 }))
    assert.equal(rows('visit')[0].label_state, 'corrected', 'the feed does not undo it')
    assert.equal(rows('visit')[0].clip_count, '3')
    feed()
    assert.equal(rows('visit')[0].label_state, 'corrected', 'nor does a missing visit')
    assert.equal(rows('review').length, 1)

    feed(visit('a', { label_state: 'corrected' }))
    assert.equal(rows('visit')[0].species, speciesId('house_finch'))
})

test('"not a bird" survives the visit staying in or leaving the feed', () => {
    feed(unknown('a'))
    post('ops/review', { sys_id: rows('review')[0].sys_id, not_a_bird: true })
    feed(unknown('a', { clip_count: 2 }))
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
    server.species = [SQUIRREL]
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

test('a replay reuses a real recording', () => {
    feed(unknown('a'), squirrel('s'))
    assert.deepEqual(post('ops/replay', { scenario: 'mystery' }).body, { from_recording: true })
    const replay = rows('visit').find((v) => v.origin === 'replay')
    assert.equal(replay.photo, rows('visit')[0].photo)

    // A new best photo for the original must not break the replay's
    feed(unknown('a', { photo_clip: 'a2' }), squirrel('s'))
    assert.notEqual(rows('visit')[0].photo, replay.photo)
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

test('a feed that makes no sense saves nothing for that day', () => {
    feed(visit('a'), visit('b', { started_at: 'soon' }))
    assert.match(connection().last_error, /b: started_at/)
    feed(visit('a'), visit('b', { label_state: 'vibes' }))
    assert.match(connection().last_error, /unexpected label_state/)
    assert.equal(rows('visit').length, 0)
})
