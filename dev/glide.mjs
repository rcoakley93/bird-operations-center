/**
 * A small in-memory stand-in for the parts of the Glide API this app uses, so
 * its server code can be run and tested without an instance. It covers only
 * what the app calls. It is not a ServiceNow emulator: access rules, SLAs and
 * form behaviour still have to be checked on a real one.
 */
import { randomBytes } from 'node:crypto'

const guid = () => randomBytes(16).toString('hex')
const stamp = () => new Date().toISOString().slice(0, 19).replace('T', ' ')

const TASK = { active: '1', state: '1', priority: '4' }
const DEFAULTS = {
    x_bird_ops_species: { is_intruder: '0' },
    x_bird_ops_visit: { origin: 'live', reviewed_here: '0' },
    x_bird_ops_connection: {},
    x_bird_ops_review: TASK,
    x_bird_ops_intrusion: { ...TASK, breach_count: '1' },
}
const PREFIX = { x_bird_ops_visit: 'BRD', x_bird_ops_review: 'WHO', x_bird_ops_intrusion: 'SQRL' }
const REFERENCES = {
    species: 'x_bird_ops_species',
    best_guess: 'x_bird_ops_species',
    visit: 'x_bird_ops_visit',
}

export const db = { tables: {}, attachments: {}, counters: {}, rules: [], messages: [], properties: {}, admin: true, answer: null }

export function reset() {
    db.tables = {}
    db.attachments = {}
    db.counters = {}
    db.messages = []
    db.properties = {}
    db.admin = true
    db.answer = null
}

const rowsOf = (table) => {
    if (!DEFAULTS[table]) throw new Error(`Unknown table ${table}`)
    return (db.tables[table] ||= [])
}

const asStored = (v) => (v === true ? '1' : v === false ? '0' : v == null ? '' : String(v))

function read(row, path) {
    const [field, ...rest] = path.split('.')
    if (!rest.length) return row[field] ?? ''
    const target = rowsOf(REFERENCES[field]).find((r) => r.sys_id === row[field])
    return target ? read(target, rest.join('.')) : ''
}

const TESTS = {
    '=': (a, b) => a === b,
    '!=': (a, b) => a !== b,
    '>=': (a, b) => a !== '' && a >= b,
    IN: (a, b) => b.split(',').includes(a),
}

class Glide {
    constructor(table) {
        rowsOf(table)
        this._ = { table, tests: [], row: {}, saved: null, found: null, at: -1, limit: Infinity, workflow: true }
    }
    initialize() {
        this._.row = { ...DEFAULTS[this._.table] }
        this._.saved = null
    }
    addQuery(field, op, value) {
        if (value === undefined) [op, value] = ['=', op]
        if (!TESTS[op]) throw new Error(`Operator ${op} is not simulated`)
        this._.tests.push((r) => TESTS[op](read(r, field), asStored(value)))
    }
    addNotNullQuery(field) {
        this._.tests.push((r) => read(r, field) !== '')
    }
    orderByDesc(field) {
        this._.order = field
    }
    setLimit(n) {
        this._.limit = n
    }
    query() {
        const { table, tests, order, limit } = this._
        let found = rowsOf(table).filter((r) => tests.every((t) => t(r)))
        if (order) found = [...found].sort((a, b) => (read(a, order) < read(b, order) ? 1 : -1))
        this._.found = found.slice(0, limit)
        this._.at = -1
    }
    hasNext() {
        return this._.at + 1 < this._.found.length
    }
    next() {
        if (!this.hasNext()) return false
        this._.load(this._.found[++this._.at])
        return true
    }
    getValue(field) {
        const v = this._.row[field]
        return v == null || v === '' ? null : v
    }
    setValue(field, value) {
        this._.row[field] = asStored(value)
    }
    getUniqueValue() {
        return this._.row.sys_id || ''
    }
    getTableName() {
        return this._.table
    }
    setWorkflow(on) {
        this._.workflow = on
    }
    setAbortAction(on) {
        this._.aborted = on
    }
    operation() {
        return this._.op
    }
    insert() {
        const { table, row } = this._
        row.sys_id = guid()
        row.sys_created_on = stamp()
        if (PREFIX[table]) {
            db.counters[table] = (db.counters[table] || 1000) + 1
            row.number = PREFIX[table] + String(db.counters[table]).padStart(7, '0')
        }
        if (DEFAULTS[table].priority) row.opened_at ||= stamp()
        return this._.write('insert')
    }
    update() {
        return this._.write('update')
    }
    deleteRecord() {
        const rows = rowsOf(this._.table)
        const i = rows.findIndex((r) => r.sys_id === this._.row.sys_id)
        if (i < 0) return false
        rows.splice(i, 1)
        return true
    }
}

/** Fields can also be assigned directly, as on the platform: gr.work_notes = '...' */
export const GlideRecord = new Proxy(Glide, {
    construct(target, args) {
        const gr = new target(...args)
        const state = gr._
        const proxy = new Proxy(gr, {
            set: (t, key, value) => (t.setValue(key, value), true),
            // Encrypted fields are read and written through their element
            get: (t, key) =>
                key !== 'api_key'
                    ? t[key]
                    : {
                          setDisplayValue: (v) => t.setValue(key, `encrypted:${v}`),
                          getDecryptedValue: () => String(t.getValue(key) || '').replace('encrypted:', ''),
                      },
        })
        state.load = (row) => {
            state.row = { ...row }
            state.saved = { ...row }
        }
        state.write = (op) => {
            const { table, saved } = state
            const dirty = Object.keys(state.row).filter((k) => (state.row[k] ?? '') !== (saved?.[k] ?? ''))
            if (op === 'update' && !dirty.length) return state.row.sys_id
            state.op = op
            state.aborted = false
            const previous = new GlideRecord(table)
            previous._.row = { ...saved }
            const run = (when) =>
                state.workflow &&
                db.rules
                    .filter((r) => r.table === table && r.when === when && r.on.includes(op))
                    .filter((r) => !r.changes || dirty.includes(r.changes))
                    .forEach((r) => r.run(proxy, previous))
            run('before')
            if (state.aborted) return null
            const rows = rowsOf(table)
            if (op === 'insert') {
                rows.push({ ...state.row })
            } else {
                const stored = rows.find((r) => r.sys_id === state.row.sys_id)
                if (!stored) return null
                for (const k of Object.keys(state.row)) {
                    if (k === 'work_notes') {
                        if (dirty.includes(k)) stored.notes = [...(stored.notes || []), state.row[k]]
                    } else if ((state.row[k] ?? '') !== (saved?.[k] ?? '')) stored[k] = state.row[k]
                }
                delete state.row.work_notes
            }
            run('after')
            state.saved = { ...state.row }
            return state.row.sys_id
        }
        return proxy
    },
})

export class GlideSysAttachment {
    deleteAttachment(id) {
        delete db.attachments[id]
    }
}

export const gs = {
    getProperty: (name, fallback) => db.properties[name] ?? fallback,
    getUserID: () => 'simulated-user',
    generateGUID: guid,
    hasRole: () => db.admin,
    warn: (m) => db.messages.push(m),
    addErrorMessage: (m) => db.messages.push(m),
}

/** Outgoing requests go to db.answer({ url, headers }), which returns { status, body }. */
export class RESTMessageV2 {
    headers = {}
    query = new URLSearchParams()
    setHttpMethod() {}
    setHttpTimeout() {}
    setEndpoint(url) {
        this.url = url
    }
    setRequestHeader(name, value) {
        this.headers[name] = value
    }
    setQueryParameter(name, value) {
        this.query.set(name, value)
    }
    saveResponseBodyAsAttachment(table, on, name) {
        this.saveOn = on
    }
    execute() {
        const url = this.query.size ? `${this.url}?${this.query}` : this.url
        const { status, body } = db.answer ? db.answer({ url, headers: this.headers }) : { status: 0, body: '' }
        let id = ''
        if (this.saveOn && status) {
            id = guid()
            db.attachments[id] = { type: 'image/jpeg', content: Buffer.from(body), on: this.saveOn }
        }
        return {
            getStatusCode: () => status,
            getBody: () => (this.saveOn ? '' : String(body)),
            getResponseAttachmentSysid: () => id,
        }
    }
}
