import { GlideRecord, GlideSysAttachment } from '@servicenow/glide'
import { SPECIES, VISIT, badRequest, bodyOf, find, respond, speciesFor, toStored } from './lib'

const LABEL_STATES = ['ai', 'unknown', 'corrected']

export function postSpecies(request: any, response: any) {
    respond(response, () => {
        const list = bodyOf(request).species
        if (!Array.isArray(list)) throw badRequest('species must be a list')
        list.forEach(speciesFor)
        return { received: list.length }
    })
}

/**
 * One feeder day, complete. The feeder regroups clips into visits as labels are
 * corrected, so a visit sent earlier can stop existing. Sending whole days lets
 * the ones that are gone be marked as such.
 */
export function postVisits(request: any, response: any) {
    respond(response, () => {
        const { day, visits } = bodyOf(request)
        if (!/^\d{4}-\d{2}-\d{2}$/.test(day || '')) throw badRequest('day must be YYYY-MM-DD')
        if (!Array.isArray(visits)) throw badRequest('visits must be a list')
        visits.forEach(checkVisit)

        const photosNeeded: string[] = []
        const ids: { [id: string]: boolean } = {}
        visits.forEach((v: any) => {
            ids[v.id] = true
            const gr = saveVisit(day, v)
            if (v.photo_clip && gr.getValue('photo_clip') !== v.photo_clip) photosNeeded.push(v.id)
        })

        const earlier = new GlideRecord(VISIT)
        earlier.addQuery('origin', 'live')
        earlier.addQuery('feeder_day', day)
        earlier.query()
        while (earlier.next()) {
            const state = earlier.getValue('label_state')
            const waiting = earlier.getValue('correction_state') === 'pending'
            if (ids[earlier.getValue('source_id')] || waiting) continue
            if (state === 'superseded' || state === 'not_a_bird') continue
            earlier.setValue('label_state', 'superseded')
            earlier.update()
        }
        return { received: visits.length, photos_needed: photosNeeded }
    })
}

function checkVisit(v: any) {
    if (!v || !v.id) throw badRequest('every visit needs an id')
    if (isNaN(new Date(v.started_at).getTime())) throw badRequest(`${v.id}: started_at is not a date`)
    if (LABEL_STATES.indexOf(v.label_state) < 0) throw badRequest(`${v.id}: unexpected label_state`)
}

function saveVisit(day: string, v: any): GlideRecord {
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
    return gr
}

/** Also used for replays and samples, so they take the same path as the real thing. */
export function fillVisit(gr: GlideRecord, v: any) {
    gr.setValue('started_at', toStored(new Date(v.started_at)))
    gr.setValue('duration_s', String(Math.round(v.duration_s || 0)))
    gr.setValue('clip_count', String(v.clip_count || 1))
    // A correction made here wins until the bird server has it.
    if (gr.getValue('correction_state') === 'pending') return
    const guess = (v.alternatives || [])[0]
    gr.setValue('label_state', v.label_state)
    gr.setValue('species', speciesFor(v.species))
    gr.setValue('confidence', v.confidence == null ? '' : String(v.confidence))
    gr.setValue('best_guess', guess ? speciesFor(guess.species) : '')
    gr.setValue('best_guess_confidence', guess ? String(guess.confidence) : '')
    gr.setValue('sex', v.sex || '')
}

export function postPhoto(request: any, response: any) {
    respond(response, () => {
        const { visit_id, clip_id, image_base64 } = bodyOf(request)
        if (!clip_id || !image_base64) throw badRequest('clip_id and image_base64 are required')
        const visit = find(VISIT, 'source_id', visit_id)
        if (!visit) throw badRequest('no such visit', 404)

        const attachments = new GlideSysAttachment()
        const photo = attachments.writeBase64(visit, `${clip_id}.jpg`, 'image/jpeg', image_base64)
        if (!photo) throw badRequest('the photo could not be saved', 500)
        const old = visit.getValue('photo')
        visit.setValue('photo', photo)
        visit.setValue('photo_clip', clip_id)
        visit.update()
        // Replays point at the photo of the visit they copy
        if (old && !find(VISIT, 'photo', old)) attachments.deleteAttachment(old)
        return { photo }
    })
}

export function listCorrections(request: any, response: any) {
    respond(response, () => {
        const corrections: any[] = []
        const gr = new GlideRecord(VISIT)
        gr.addQuery('origin', 'live')
        gr.addQuery('correction_state', 'pending')
        gr.query()
        while (gr.next()) {
            const visit_id = gr.getValue('source_id')
            if (gr.getValue('label_state') === 'not_a_bird') {
                corrections.push({ visit_id, not_a_bird: true })
                continue
            }
            const species = find(SPECIES, 'sys_id', gr.getValue('species'))
            if (species) corrections.push({ visit_id, species_id: species.getValue('slug') })
        }
        return { corrections }
    })
}

export function ackCorrections(request: any, response: any) {
    respond(response, () => {
        const results = bodyOf(request).results
        if (!Array.isArray(results)) throw badRequest('results must be a list')
        results.forEach((r: any) => {
            const visit = find(VISIT, 'source_id', r.visit_id)
            if (!visit || visit.getValue('correction_state') !== 'pending') return
            visit.setValue('correction_state', r.ok ? 'sent' : 'failed')
            visit.setValue('correction_message', String(r.message || '').slice(0, 200))
            visit.update()
        })
        return { received: results.length }
    })
}
