export type Species = { sys_id: string; slug: string; name: string; scientific_name: string; is_intruder: boolean }

export type Visit = {
    sys_id: string
    number: string
    started_at: string
    clip_count: number | null
    label_state: 'ai' | 'unknown' | 'corrected' | 'not_a_bird'
    species: Species | null
    confidence: number | null
    best_guess: Species | null
    best_guess_confidence: number | null
    sex: 'male' | 'female' | 'both' | null
    origin: 'live' | 'replay' | 'sample'
    photo: string | null
}

export type Review = { sys_id: string; number: string; visit: Visit }

export type Intrusion = {
    sys_id: string
    number: string
    short_description: string
    state: string
    breach_count: number
    opened_at: string
    acknowledged_at: string | null
    visit: Visit | null
}

export type Feeder = { connected: boolean; can_connect: boolean; last_checked: string | null; problem: string }

export type Overview = {
    feeder: Feeder
    now: string
    stats: { visits_today: number; named_by_ai_today: number; species_this_week: number }
    visits: Visit[]
    reviews: Review[]
    intrusion: Intrusion | null
    species: Species[]
}

async function call(method: string, path: string, body?: unknown) {
    const response = await fetch(`/api/x_bird_ops/ops${path}`, {
        method,
        headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
            'X-UserToken': window.g_ck || '',
        },
        body: body ? JSON.stringify(body) : undefined,
    })
    const data = await response.json().catch(() => ({}))
    if (response.ok) return data.result
    const ours = data.result?.error?.message
    if (!ours && (response.status === 401 || response.status === 403)) {
        throw new Error('You need the x_bird_ops.operator role to use this screen.')
    }
    const message = ours || data.error?.message
    throw new Error(message || `ServiceNow answered with an error (${response.status}).`)
}

export function loadOverview(): Promise<Overview> {
    const midnight = new Date()
    midnight.setHours(0, 0, 0, 0)
    return call('GET', `/overview?day_start=${encodeURIComponent(midnight.toISOString())}`)
}

export const act = (path: string, body: unknown) => call('POST', path, body)
