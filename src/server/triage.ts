import { GlideRecord, gs } from '@servicenow/glide'
import { CANCELLED, INTRUSION, OPEN, REVIEW, SPECIES, VISIT, addWorkNote, find, fromStored, isTrue, toStored } from './lib'

/** After insert or update of a visit: open, update or close the work it calls for. */
export function triageVisit(current: any, previous: any) {
    const state = current.getValue('label_state')
    const isNew = current.operation() === 'insert'
    const changed =
        isNew ||
        state !== previous.getValue('label_state') ||
        current.getValue('species') !== previous.getValue('species')
    if (!changed) return

    if (state === 'unknown') {
        if (isRecent(current)) openReview(current)
    } else {
        cancelReview(current, state)
    }

    const species = find(SPECIES, 'sys_id', current.getValue('species'))
    const isIntruder =
        !!species && isTrue(species.getValue('is_intruder')) && (state === 'ai' || state === 'corrected')
    if (isIntruder) {
        if (isRecent(current)) raiseIntrusion(current, species as GlideRecord)
    } else {
        cancelFalseAlarm(current)
    }
}

function isRecent(visit: any): boolean {
    const started = fromStored(visit.getValue('started_at'))
    const hours = parseInt(gs.getProperty('x_bird_ops.alert_window_hours', '24'), 10)
    return !!started && Date.now() - started.getTime() < hours * 3600 * 1000
}

function openReview(visit: any) {
    const id = visit.getUniqueValue()
    const open = new GlideRecord(REVIEW)
    open.addQuery('visit', id)
    open.addQuery('active', true)
    open.setLimit(1)
    open.query()
    if (open.next()) return

    const guess = find(SPECIES, 'sys_id', visit.getValue('best_guess'))
    const review = new GlideRecord(REVIEW)
    review.initialize()
    review.setValue('visit', id)
    review.setValue('state', OPEN)
    review.setValue('priority', '3')
    review.setValue('short_description', 'Unidentified bird at the feeder. Who is this?')
    if (guess) {
        const pct = Math.round(parseFloat(visit.getValue('best_guess_confidence') || '0') * 100)
        review.setValue('best_guess', guess.getUniqueValue())
        review.setValue('best_guess_confidence', visit.getValue('best_guess_confidence'))
        review.setValue('description', `The AI's best guess is ${guess.getValue('name')}, at only ${pct}% confidence.`)
    }
    review.insert()
}

/** The visit was settled some other way, for example a label fixed in the iPhone app. */
function cancelReview(visit: any, state: string) {
    const review = new GlideRecord(REVIEW)
    review.addQuery('visit', visit.getUniqueValue())
    review.addQuery('active', true)
    review.query()
    while (review.next()) {
        review.setValue('state', CANCELLED)
        review.setValue('active', '0')
        review.setValue(
            'close_notes',
            state === 'superseded' ? 'The feeder merged this visit into another one.' : 'Identified at the feeder.'
        )
        review.update()
    }
}

/** One open incident at a time: more squirrels while it is open count as further breaches. */
function raiseIntrusion(visit: any, suspect: GlideRecord) {
    if (visit.getValue('intrusion')) return
    const name = suspect.getValue('name')
    const arrived = visit.getValue('started_at')
    const open = new GlideRecord(INTRUSION)
    open.addQuery('active', true)
    open.orderByDesc('opened_at')
    open.setLimit(1)
    open.query()

    let incidentId: string | null
    if (open.next()) {
        const breaches = parseInt(open.getValue('breach_count') || '1', 10) + 1
        open.setValue('breach_count', String(breaches))
        if (arrived > (open.getValue('last_breach_at') || '')) open.setValue('last_breach_at', arrived)
        addWorkNote(open, `Breach ${breaches}. ${name} is back at the feeder (${visit.getValue('number')}).`)
        open.update()
        incidentId = open.getUniqueValue()
    } else {
        const incident = new GlideRecord(INTRUSION)
        incident.initialize()
        incident.setValue('visit', visit.getUniqueValue())
        incident.setValue('suspect', suspect.getUniqueValue())
        incident.setValue('breach_count', '1')
        incident.setValue('last_breach_at', arrived)
        incident.setValue('priority', '1')
        incident.setValue('state', OPEN)
        incident.setValue('short_description', `PERIMETER BREACH: ${name} has seized the feeder`)
        incident.setValue(
            'description',
            [
                'A hostile rodent has bypassed all physical security controls.',
                'Business impact: total loss of sunflower seed availability for every downstream finch.',
                'Suspect is agile, unremorseful and probably upside down.',
                'Recommended response: open the back door loudly.',
            ].join('\n')
        )
        incidentId = incident.insert()
    }
    if (incidentId) linkIntrusion(visit.getUniqueValue(), incidentId)
}

function cancelFalseAlarm(visit: any) {
    const incidentId = visit.getValue('intrusion')
    if (!incidentId) return
    linkIntrusion(visit.getUniqueValue(), '')

    const others = new GlideRecord(VISIT)
    others.addQuery('intrusion', incidentId)
    others.setLimit(1)
    others.query()
    const incident = find(INTRUSION, 'sys_id', incidentId)
    if (others.hasNext() || !incident || !isTrue(incident.getValue('active'))) return
    incident.setValue('state', CANCELLED)
    incident.setValue('active', '0')
    incident.setValue('closed_at', toStored(new Date()))
    incident.setValue('close_notes', 'False alarm. The visitor turned out not to be a squirrel.')
    incident.update()
}

function linkIntrusion(visitId: string, incidentId: string) {
    const visit = find(VISIT, 'sys_id', visitId)
    if (!visit) return
    visit.setValue('intrusion', incidentId)
    visit.setWorkflow(false)
    visit.update()
}
