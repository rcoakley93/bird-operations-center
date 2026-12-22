import { GlideRecord, gs } from '@servicenow/glide'
import {
    CONNECTION,
    INTRUSION,
    REVIEW,
    SPECIES,
    VISIT,
    badRequest,
    bodyOf,
    find,
    first,
    isTrue,
    respond,
    speciesFor,
    toIso,
    toStored,
} from './lib'
import { acknowledge, resolve } from './actions'
import { fillVisit } from './feed'
import { S, SAMPLES } from './samples'

const DAY_MS = 24 * 3600 * 1000

// ---- reading ----

export function getOverview(request: any, response: any) {
    respond(response, () => {
        // The browser knows when the viewer's day began; the server only knows UTC.
        const asked = new Date(param(request, 'day_start'))
        const dayStart = isNaN(asked.getTime()) ? new Date(Date.now() - DAY_MS) : asked
        const species = speciesById()

        const visits: any[] = []
        const recent = new GlideRecord(VISIT)
        recent.addQuery('label_state', '!=', 'superseded')
        recent.orderByDesc('started_at')
        recent.setLimit(24)
        recent.query()
        while (recent.next()) visits.push(visitJson(recent, species))

        const reviews: any[] = []
        const open = new GlideRecord(REVIEW)
        open.addQuery('active', true)
        open.orderByDesc('opened_at')
        open.setLimit(12)
        open.query()
        while (open.next()) {
            const visit = find(VISIT, 'sys_id', open.getValue('visit'))
            if (!visit) continue
            reviews.push({ sys_id: open.getUniqueValue(), number: open.getValue('number'), visit: visitJson(visit, species) })
        }

        return {
            feeder: feederJson(),
            now: new Date().toISOString(),
            stats: stats(dayStart, species),
            visits,
            reviews,
            intrusion: activeIntrusion(species),
            species: Object.keys(species)
                .map((id) => species[id])
                .sort((a, b) => (a.name < b.name ? -1 : 1)),
        }
    })
}

function feederJson() {
    const connection = first(CONNECTION)
    return {
        connected: !!connection,
        can_connect: gs.hasRole('admin'),
        last_checked: connection && toIso(connection.getValue('last_checked')),
        problem: (connection && connection.getValue('last_error')) || '',
    }
}

function param(request: any, name: string): string {
    const value = request.queryParams && request.queryParams[name]
    return String((Array.isArray(value) ? value[0] : value) || '')
}

function speciesById(): { [id: string]: any } {
    const all: { [id: string]: any } = {}
    const gr = new GlideRecord(SPECIES)
    gr.query()
    while (gr.next()) {
        all[gr.getUniqueValue()] = {
            sys_id: gr.getUniqueValue(),
            slug: gr.getValue('slug'),
            name: gr.getValue('name'),
            scientific_name: gr.getValue('scientific_name'),
            is_intruder: isTrue(gr.getValue('is_intruder')),
        }
    }
    return all
}

function numberOrNull(value: string | null): number | null {
    return value ? parseFloat(value) : null
}

function visitJson(gr: GlideRecord, species: { [id: string]: any }) {
    return {
        sys_id: gr.getUniqueValue(),
        number: gr.getValue('number'),
        started_at: toIso(gr.getValue('started_at')),
        duration_s: numberOrNull(gr.getValue('duration_s')),
        clip_count: numberOrNull(gr.getValue('clip_count')),
        label_state: gr.getValue('label_state'),
        species: species[gr.getValue('species')] || null,
        confidence: numberOrNull(gr.getValue('confidence')),
        best_guess: species[gr.getValue('best_guess')] || null,
        best_guess_confidence: numberOrNull(gr.getValue('best_guess_confidence')),
        sex: gr.getValue('sex') || null,
        origin: gr.getValue('origin'),
        photo: gr.getValue('photo') || null,
    }
}

function stats(dayStart: Date, species: { [id: string]: any }) {
    let today = 0
    let named = 0
    const seen: { [id: string]: boolean } = {}
    const gr = new GlideRecord(VISIT)
    gr.addQuery('started_at', '>=', toStored(new Date(dayStart.getTime() - 6 * DAY_MS)))
    gr.addQuery('label_state', 'IN', 'ai,corrected,unknown')
    gr.query()
    const since = toStored(dayStart)
    while (gr.next()) {
        const id = gr.getValue('species')
        const isBird = !(species[id] && species[id].is_intruder)
        if (id && isBird) seen[id] = true
        if (!isBird || gr.getValue('started_at') < since) continue
        today++
        if (gr.getValue('first_label_state') === 'ai') named++
    }
    return {
        visits_today: today,
        named_by_ai_today: named,
        species_this_week: Object.keys(seen).length,
    }
}

function activeIntrusion(species: { [id: string]: any }) {
    const gr = new GlideRecord(INTRUSION)
    gr.addQuery('active', true)
    gr.orderByDesc('opened_at')
    gr.setLimit(1)
    gr.query()
    if (!gr.next()) return null
    const visit = find(VISIT, 'sys_id', gr.getValue('visit'))
    return {
        sys_id: gr.getUniqueValue(),
        number: gr.getValue('number'),
        short_description: gr.getValue('short_description'),
        state: gr.getValue('state'),
        breach_count: numberOrNull(gr.getValue('breach_count')),
        opened_at: toIso(gr.getValue('opened_at')) || toIso(gr.getValue('sys_created_on')),
        acknowledged_at: toIso(gr.getValue('acknowledged_at')),
        visit: visit ? visitJson(visit, species) : null,
    }
}

// ---- acting ----

export function postReview(request: any, response: any) {
    respond(response, () => {
        const { sys_id, species, not_a_bird } = bodyOf(request)
        const review = find(REVIEW, 'sys_id', sys_id)
        if (!review) throw badRequest('no such review', 404)
        if (!isTrue(review.getValue('active'))) throw badRequest('this one has already been reviewed', 409)
        if (not_a_bird) {
            review.setValue('verdict', 'not_a_bird')
        } else {
            if (!find(SPECIES, 'sys_id', species)) throw badRequest('choose a species')
            review.setValue('confirmed_species', species)
            review.setValue('verdict', 'species')
        }
        review.update()
        return { ok: true }
    })
}

export function postIntrusion(request: any, response: any) {
    respond(response, () => {
        const { sys_id, action } = bodyOf(request)
        const incident = find(INTRUSION, 'sys_id', sys_id)
        if (!incident) throw badRequest('no such incident', 404)
        if (!isTrue(incident.getValue('active'))) throw badRequest('this incident is already closed', 409)
        if (action === 'acknowledge') acknowledge(incident)
        else if (action === 'resolve') resolve(incident)
        else throw badRequest('action must be acknowledge or resolve')
        return { ok: true }
    })
}

// ---- demo ----

const FALLBACK: { [scenario: string]: any } = {
    songbird: { label_state: 'ai', species: S.cardinal, confidence: 0.97, sex: 'male', duration_s: 9, clip_count: 1 },
    squirrel: { label_state: 'ai', species: S.squirrel, confidence: 0.99, duration_s: 91, clip_count: 2 },
    mystery: {
        label_state: 'unknown',
        species: null,
        confidence: null,
        duration_s: 9,
        clip_count: 1,
        alternatives: [{ species: S.purpleFinch, confidence: 0.41 }],
    },
}

/** Sends a past visit through again as if it had just happened. */
export function postReplay(request: any, response: any) {
    respond(response, () => {
        const scenario = bodyOf(request).scenario
        if (!Object.prototype.hasOwnProperty.call(FALLBACK, scenario)) throw badRequest('unknown scenario')
        const source = pickRecording(scenario)
        const gr = new GlideRecord(VISIT)
        gr.initialize()
        gr.setValue('source_id', `replay-${gs.generateGUID()}`)
        gr.setValue('origin', 'replay')
        if (source) copyVisit(source, gr, scenario)
        else fillVisit(gr, { ...FALLBACK[scenario], started_at: new Date().toISOString() })
        gr.setValue('first_label_state', gr.getValue('label_state'))
        gr.insert()
        return { from_recording: !!source }
    })
}

/** A recent real visit with a photo that fits the scenario, chosen at random. */
function pickRecording(scenario: string): GlideRecord | null {
    const gr = new GlideRecord(VISIT)
    gr.addQuery('origin', 'live')
    gr.addNotNullQuery('photo')
    if (scenario === 'mystery') {
        gr.addQuery('first_label_state', 'unknown')
        gr.addNotNullQuery('best_guess')
    } else {
        gr.addQuery('label_state', 'IN', 'ai,corrected')
        gr.addQuery('species.is_intruder', scenario === 'squirrel')
    }
    gr.orderByDesc('started_at')
    gr.setLimit(40)
    gr.query()
    const ids: string[] = []
    while (gr.next()) ids.push(gr.getUniqueValue())
    return ids.length ? find(VISIT, 'sys_id', ids[Math.floor(Math.random() * ids.length)]) : null
}

function copyVisit(from: GlideRecord, to: GlideRecord, scenario: string) {
    const fields = ['duration_s', 'clip_count', 'best_guess', 'best_guess_confidence', 'sex', 'photo', 'photo_clip']
    if (scenario !== 'mystery') fields.push('species', 'label_state', 'confidence')
    fields.forEach((f) => to.setValue(f, from.getValue(f) || ''))
    if (scenario === 'mystery') to.setValue('label_state', 'unknown')
    to.setValue('started_at', toStored(new Date()))
}

export function postSamples(request: any, response: any) {
    respond(response, () => {
        let added = 0
        SAMPLES.forEach((sample, i) => {
            const id = `sample-${i + 1}`
            if (find(VISIT, 'source_id', id)) return
            const gr = new GlideRecord(VISIT)
            gr.initialize()
            gr.setValue('source_id', id)
            gr.setValue('origin', 'sample')
            gr.setValue('first_label_state', sample.label_state)
            fillVisit(gr, { ...sample, started_at: new Date(Date.now() - sample.minutesAgo * 60000).toISOString() })
            gr.insert()
            added++
        })
        Object.keys(S).forEach((k) => speciesFor(S[k as keyof typeof S]))
        return { added }
    })
}

/** Removes replays, samples and the work they opened. Real feeder visits are never touched. */
export function postClearDemo(request: any, response: any) {
    respond(response, () => {
        const demo = 'replay,sample'
        const reviews = new GlideRecord(REVIEW)
        reviews.addQuery('visit.origin', 'IN', demo)
        reviews.query()
        while (reviews.next()) reviews.deleteRecord()

        const incidents = new GlideRecord(INTRUSION)
        incidents.addQuery('visit.origin', 'IN', demo)
        incidents.query()
        while (incidents.next()) incidents.deleteRecord()

        let removed = 0
        const visits = new GlideRecord(VISIT)
        visits.addQuery('origin', 'IN', demo)
        visits.query()
        while (visits.next()) {
            visits.deleteRecord()
            removed++
        }
        return { removed }
    })
}
