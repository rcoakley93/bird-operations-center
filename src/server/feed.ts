import { GlideRecord, GlideSysAttachment, gs } from '@servicenow/glide'
import { RESTMessageV2 } from '@servicenow/glide/sn_ws'
import { CONNECTION, VISIT, badRequest, bodyOf, find, first, isTrue, respond, speciesFor, toStored } from './lib'

const FEED = '/api/v1/servicenow'
const LABEL_STATES = ['ai', 'unknown', 'corrected']
const PHOTOS_PER_RUN = 25

/** Saves the bird server's address and key, once they are known to work. */
export function postConnect(request: any, response: any) {
    respond(response, () => {
        if (!gs.hasRole('admin')) throw badRequest('Only an admin can connect the feeder.', 403)
        const url = String(bodyOf(request).url || '').replace(/\/+$/, '')
        const key = String(bodyOf(request).key || '')
        if (!/^https:\/\/[\w.-]+(:\d+)?$/.test(url) || !key) throw badRequest('That is not a feeder key.')
        readFeed(url, key, '')

        const existing = first(CONNECTION)
        const gr: any = existing || new GlideRecord(CONNECTION)
        if (!existing) gr.initialize()
        gr.setValue('address', url)
        gr.api_key.setDisplayValue(key)
        gr.setValue('version', '')
        gr.setValue('last_error', '')
        gr.setValue('last_checked', toStored(new Date()))
        if (existing) gr.update()
        else gr.insert()

        const saved: any = first(CONNECTION)
        if (!saved || saved.api_key.getDecryptedValue() !== key) {
            throw badRequest('ServiceNow could not store the key.', 500)
        }
        return { ok: true }
    })
}

/** Runs every minute: fetches what is new from the bird server. */
export function pullFeed() {
    const connection: any = first(CONNECTION)
    if (!connection) return
    let problem = ''
    try {
        const url = connection.getValue('address')
        const key = connection.api_key.getDecryptedValue()
        const feed = readFeed(url, key, connection.getValue('version') || '')
        if (!feed.unchanged) {
            feed.species.forEach(speciesFor)
            feed.days.forEach((d: any) => saveDay(d.day, d.visits))
            // Until every photo is in, the version stays old so the next run carries on
            if (fetchPhotos(url, key, feed.days)) connection.setValue('version', feed.version)
        }
    } catch (e: any) {
        problem = String((e && e.message) || e)
        gs.warn(`Bird feeder: ${problem}`)
    }
    connection.setValue('last_checked', toStored(new Date()))
    connection.setValue('last_error', problem.slice(0, 200))
    connection.update()
}

function get(url: string, key: string) {
    const message = new RESTMessageV2()
    message.setHttpMethod('GET')
    message.setEndpoint(url)
    message.setRequestHeader('Authorization', `Bearer ${key}`)
    message.setHttpTimeout(20000)
    return message
}

function readFeed(url: string, key: string, known: string): any {
    const message = get(`${url}${FEED}/feed`, key)
    message.setRequestHeader('Accept', 'application/json')
    message.setQueryParameter('known', known)
    const answer = message.execute()
    const status = Number(answer.getStatusCode())
    if (status === 401) throw badRequest('The bird server did not accept the key.')
    if (!status) throw badRequest('The bird server could not be reached.')
    if (status !== 200) throw badRequest(`The bird server answered with an error (${status}).`)
    try {
        return JSON.parse(answer.getBody())
    } catch (e) {
        throw badRequest('The bird server sent something that is not a feed.')
    }
}

/** Fetches the photos that are missing. Returns whether none are left. */
function fetchPhotos(url: string, key: string, days: any[]): boolean {
    let left = PHOTOS_PER_RUN
    for (const { visits } of days) {
        for (const v of visits) {
            const visit = find(VISIT, 'source_id', v.id)
            if (!visit || visit.getValue('photo_clip') === v.photo_clip) continue
            if (left-- === 0) return false
            fetchPhoto(url, key, visit, v.photo_clip)
        }
    }
    return true
}

function fetchPhoto(url: string, key: string, visit: GlideRecord, clip: string) {
    const message = get(`${url}${FEED}/photos/${encodeURIComponent(clip)}.jpg`, key)
    message.saveResponseBodyAsAttachment(VISIT, visit.getUniqueValue(), `${clip}.jpg`)
    const answer = message.execute()
    const status = Number(answer.getStatusCode())
    const saved = answer.getResponseAttachmentSysid()
    const attachments = new GlideSysAttachment()
    if (status !== 200 || !saved) {
        // An error's text is saved as if it were the photo
        if (saved) attachments.deleteAttachment(saved)
        // The feeder deletes old clips, so a photo can be gone for good
        if (status !== 404) throw badRequest(`A photo could not be fetched (${status}).`)
        visit.setValue('photo_clip', clip)
        visit.update()
        return
    }
    const old = visit.getValue('photo')
    visit.setValue('photo', saved)
    visit.setValue('photo_clip', clip)
    visit.update()
    // Replays point at the photo of the visit they copy
    if (old && !find(VISIT, 'photo', old)) attachments.deleteAttachment(old)
}

/**
 * One feeder day, complete. The feeder regroups clips into visits as labels are
 * corrected, so a visit seen earlier can stop existing. Reading whole days lets
 * the ones that are gone be marked as such.
 */
function saveDay(day: string, visits: any[]) {
    visits.forEach(checkVisit)
    const ids: { [id: string]: boolean } = {}
    visits.forEach((v: any) => {
        ids[v.id] = true
        saveVisit(day, v)
    })

    const earlier = new GlideRecord(VISIT)
    earlier.addQuery('origin', 'live')
    earlier.addQuery('feeder_day', day)
    earlier.query()
    while (earlier.next()) {
        if (ids[earlier.getValue('source_id')] || isTrue(earlier.getValue('reviewed_here'))) continue
        if (earlier.getValue('label_state') === 'superseded') continue
        earlier.setValue('label_state', 'superseded')
        earlier.update()
    }
}

function checkVisit(v: any) {
    if (!v || !v.id) throw badRequest('every visit needs an id')
    if (isNaN(new Date(v.started_at).getTime())) throw badRequest(`${v.id}: started_at is not a date`)
    if (LABEL_STATES.indexOf(v.label_state) < 0) throw badRequest(`${v.id}: unexpected label_state`)
}

function saveVisit(day: string, v: any) {
    let gr = find(VISIT, 'source_id', v.id)
    const isNew = !gr
    if (!gr) {
        gr = new GlideRecord(VISIT)
        gr.initialize()
        gr.setValue('source_id', v.id)
        gr.setValue('origin', 'live')
        gr.setValue('first_label_state', v.label_state)
    }
    fillVisit(gr, v)
    gr.setValue('feeder_day', day)
    if (isNew) gr.insert()
    else gr.update()
}

/** Also used for replays and samples, so they take the same path as the real thing. */
export function fillVisit(gr: GlideRecord, v: any) {
    gr.setValue('started_at', toStored(new Date(v.started_at)))
    gr.setValue('duration_s', String(Math.round(v.duration_s || 0)))
    gr.setValue('clip_count', String(v.clip_count || 1))
    // A review decided here stands, unless the label is later fixed by hand at the feeder.
    if (isTrue(gr.getValue('reviewed_here')) && v.label_state !== 'corrected') return
    const guess = (v.alternatives || [])[0]
    gr.setValue('label_state', v.label_state)
    gr.setValue('species', speciesFor(v.species))
    gr.setValue('confidence', v.confidence == null ? '' : String(v.confidence))
    gr.setValue('best_guess', guess ? speciesFor(guess.species) : '')
    gr.setValue('best_guess_confidence', guess ? String(guess.confidence) : '')
    gr.setValue('sex', v.sex || '')
}
