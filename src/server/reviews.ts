import { gs } from '@servicenow/glide'
import { CLOSED, VISIT, find, toStored } from './lib'

/** Before update: a verdict must be complete, and it closes the review. */
export function checkVerdict(current: any, previous: any) {
    const verdict = current.getValue('verdict')
    if (!verdict) return
    if (verdict === 'species' && !current.getValue('confirmed_species')) {
        gs.addErrorMessage('Choose the confirmed species first.')
        current.setAbortAction(true)
        return
    }
    if (verdict === 'not_a_bird') current.setValue('confirmed_species', '')
    current.setValue('state', CLOSED)
    current.setValue('active', '0')
    current.setValue('closed_at', toStored(new Date()))
    current.setValue('closed_by', gs.getUserID())
}

/** After update: put the verdict on the visit. It stays in ServiceNow; the bird server is only read from. */
export function applyVerdict(current: any, previous: any) {
    const verdict = current.getValue('verdict')
    const visit = verdict && find(VISIT, 'sys_id', current.getValue('visit'))
    if (!visit) return
    visit.setValue('label_state', verdict === 'not_a_bird' ? 'not_a_bird' : 'corrected')
    visit.setValue('species', verdict === 'not_a_bird' ? '' : current.getValue('confirmed_species'))
    visit.setValue('confidence', '')
    visit.setValue('reviewed_here', '1')
    visit.update()
}
