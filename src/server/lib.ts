import { GlideRecord } from '@servicenow/glide'

export const SPECIES = 'x_bird_ops_species'
export const CONNECTION = 'x_bird_ops_connection'
export const VISIT = 'x_bird_ops_visit'
export const REVIEW = 'x_bird_ops_review'
export const INTRUSION = 'x_bird_ops_intrusion'

/** Task states */
export const OPEN = '1'
export const IN_PROGRESS = '2'
export const CLOSED = '3'
export const CANCELLED = '4'

/** Field values are stored in UTC as "YYYY-MM-DD HH:MM:SS". */
export function toStored(when: Date): string {
    return when.toISOString().slice(0, 19).replace('T', ' ')
}

export function fromStored(value: string | null): Date | null {
    return value ? new Date(value.replace(' ', 'T') + 'Z') : null
}

export function toIso(value: string | null): string | null {
    return value ? value.replace(' ', 'T') + 'Z' : null
}

export function isTrue(value: string | null): boolean {
    return value === '1' || value === 'true'
}

export function find(table: string, field: string, value: string): GlideRecord | null {
    if (!value) return null
    const gr = new GlideRecord(table)
    gr.addQuery(field, value)
    gr.setLimit(1)
    gr.query()
    return gr.next() ? gr : null
}

/** For a table that holds a single record. */
export function first(table: string): GlideRecord | null {
    const gr = new GlideRecord(table)
    gr.setLimit(1)
    gr.query()
    return gr.next() ? gr : null
}

/** Journal fields take their next entry by assignment. */
export function addWorkNote(gr: any, note: string) {
    gr.work_notes = note
}

export type SpeciesInput = { id: string; common_name: string; scientific_name?: string }

/** Find or create a species by the feeder's ID for it. Returns its sys_id, or '' for none. */
export function speciesFor(input: SpeciesInput | null | undefined): string {
    if (!input || !input.id) return ''
    const existing = find(SPECIES, 'slug', input.id)
    if (existing) return existing.getUniqueValue()
    const gr = new GlideRecord(SPECIES)
    gr.initialize()
    gr.setValue('slug', input.id)
    gr.setValue('name', input.common_name || input.id)
    gr.setValue('scientific_name', input.scientific_name || '')
    gr.setValue('is_intruder', input.id.indexOf('squirrel') >= 0 ? '1' : '0')
    return gr.insert() || ''
}

/** A problem with the request, reported to the caller with its HTTP status. */
export function badRequest(message: string, status = 400) {
    return { httpStatus: status, message }
}

/** Runs a REST handler: its return value is the response body, and badRequest() can be thrown. */
export function respond(response: any, work: () => any) {
    try {
        response.setBody(work())
    } catch (e: any) {
        if (!e || !e.httpStatus) throw e
        response.setStatus(e.httpStatus)
        response.setBody({ error: { message: e.message } })
    }
}

export function bodyOf(request: any): any {
    const data = request.body && request.body.data
    if (!data) throw badRequest('A JSON body is required')
    return data
}
