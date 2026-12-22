import React from 'react'
import type { Feeder, Intrusion, Review, Species, Visit } from './api'
import { Portrait } from './portrait'

type Act = (path: string, body: unknown) => void

export const nameOf = (v: Visit) =>
    v.species ? v.species.name : v.label_state === 'not_a_bird' ? 'Not a bird' : 'Unidentified'

const percent = (n: number) => `${Math.round(n * 100)}%`

export function ago(iso: string, now: number): string {
    const minutes = Math.max(0, Math.floor((now - Date.parse(iso)) / 60000))
    if (minutes < 1) return 'just now'
    if (minutes < 60) return `${minutes} min ago`
    const hours = Math.floor(minutes / 60)
    if (hours < 24) return `${hours} hr ago`
    const days = Math.floor(hours / 24)
    return days === 1 ? 'yesterday' : `${days} days ago`
}

const recordUrl = (table: string, id: string) => `/${table}.do?sys_id=${id}`

function detail(v: Visit): string {
    const parts: string[] = []
    if (v.label_state === 'ai' && v.confidence != null) parts.push(`AI, ${percent(v.confidence)} sure`)
    if (v.label_state === 'corrected') parts.push('Confirmed by a person')
    if (v.label_state === 'unknown' && v.best_guess) parts.push(`Maybe ${v.best_guess.name}`)
    if (v.sex) parts.push(v.sex === 'both' ? 'A pair' : v.sex === 'male' ? 'Male' : 'Female')
    return parts.join(' · ')
}

const ORIGIN = { live: '', replay: 'Replay', sample: 'Sample' }

export function LatestArrival({ visit, now }: { visit: Visit; now: number }) {
    return (
        <article className="latest" key={visit.sys_id}>
            <Portrait visit={visit} />
            <div className="latest-words">
                <h2>{nameOf(visit)}</h2>
                {visit.species && <p className="latin">{visit.species.scientific_name}</p>}
                <p>{detail(visit)}</p>
                <p className="quiet">
                    Arrived {ago(visit.started_at, now)}
                    {visit.origin !== 'live' && <span className="tag">{ORIGIN[visit.origin]}</span>}
                </p>
                <a href={recordUrl('x_bird_ops_visit', visit.sys_id)}>Open {visit.number}</a>
            </div>
        </article>
    )
}

export function Log({ visits, now }: { visits: Visit[]; now: number }) {
    return (
        <section className="log">
            <h3>Earlier arrivals</h3>
            <ol>
                {visits.map((v) => (
                    <li key={v.sys_id}>
                        <a href={recordUrl('x_bird_ops_visit', v.sys_id)}>
                            <Portrait visit={v} />
                            <span className="log-name">
                                <strong>{nameOf(v)}</strong>
                                <span>{detail(v)}</span>
                            </span>
                            <span className="log-when">
                                {ago(v.started_at, now)}
                                {v.origin !== 'live' && <span className="tag">{ORIGIN[v.origin]}</span>}
                            </span>
                        </a>
                    </li>
                ))}
            </ol>
        </section>
    )
}

const RESPOND_MS = 2 * 60000
const EVICT_MS = 15 * 60000

export function Breach({ incident, now, busy, act }: { incident: Intrusion; now: number; busy: boolean; act: Act }) {
    const acknowledged = incident.state !== '1'
    const left = Date.parse(incident.opened_at) + (acknowledged ? EVICT_MS : RESPOND_MS) - now
    const seconds = Math.floor(Math.abs(left) / 1000)
    const hours = Math.floor(seconds / 3600)
    const clock =
        (hours ? `${hours}:` : '') +
        `${String(Math.floor(seconds / 60) % 60).padStart(hours ? 2 : 1, '0')}:${String(seconds % 60).padStart(2, '0')}`
    return (
        <section className={`breach${acknowledged ? ' calm' : ''}`} role="alert">
            {incident.visit && <Portrait visit={incident.visit} />}
            <div className="breach-words">
                <h2>{incident.short_description}</h2>
                <p>
                    <a href={recordUrl('x_bird_ops_intrusion', incident.sys_id)}>{incident.number}</a>, priority 1.{' '}
                    {incident.breach_count === 1 ? 'First breach.' : `${incident.breach_count} breaches so far.`}
                </p>
                <div className="buttons">
                    {!acknowledged && (
                        <button disabled={busy} onClick={() => act('/intrusion', { sys_id: incident.sys_id, action: 'acknowledge' })}>
                            Acknowledge
                        </button>
                    )}
                    <button disabled={busy} onClick={() => act('/intrusion', { sys_id: incident.sys_id, action: 'resolve' })}>
                        Squirrel evicted
                    </button>
                </div>
            </div>
            <div className="clock">
                <strong>{clock}</strong>
                <span>
                    {left < 0 ? 'past the SLA' : 'left'} to {acknowledged ? 'evict' : 'respond'}
                </span>
            </div>
        </section>
    )
}

export function ReviewQueue(props: { reviews: Review[]; species: Species[]; now: number; busy: boolean; act: Act }) {
    const { reviews, species, now, busy, act } = props
    const review = reviews[0]
    const [choice, setChoice] = React.useState('')
    React.useEffect(() => setChoice(''), [review?.sys_id])

    if (!review) {
        return (
            <section className="review">
                <h3>Who is this?</h3>
                <p className="quiet">Every visitor has a name. New mysteries show up here.</p>
            </section>
        )
    }
    const guess = review.visit.best_guess
    const decide = (body: object) => act('/review', { sys_id: review.sys_id, ...body })
    return (
        <section className="review">
            <h3>Who is this?</h3>
            <Portrait visit={review.visit} />
            <p>
                {guess
                    ? `The AI thinks ${guess.name}, but it is only ${percent(review.visit.best_guess_confidence || 0)} sure.`
                    : 'The AI has no idea.'}{' '}
                <span className="quiet">Seen {ago(review.visit.started_at, now)}.</span>
            </p>
            <div className="buttons">
                {guess && (
                    <button className="primary" disabled={busy} onClick={() => decide({ species: guess.sys_id })}>
                        Yes, {guess.name}
                    </button>
                )}
                <button disabled={busy} onClick={() => decide({ not_a_bird: true })}>
                    Not a bird
                </button>
            </div>
            <div className="pick">
                <label htmlFor="species">Something else</label>
                <select id="species" value={choice} onChange={(e) => setChoice(e.target.value)}>
                    <option value="">Choose a species</option>
                    {species.map((s) => (
                        <option key={s.sys_id} value={s.sys_id}>
                            {s.name}
                        </option>
                    ))}
                </select>
                <button disabled={busy || !choice} onClick={() => decide({ species: choice })}>
                    Confirm
                </button>
            </div>
            <p className="quiet">
                <a href={recordUrl('x_bird_ops_review', review.sys_id)}>Open {review.number}</a>
                {reviews.length > 1 && `. ${reviews.length - 1} more waiting`}
            </p>
        </section>
    )
}

/** A feeder key is the bird server's address and API key in one string. */
function readKey(text: string): { url: string; key: string } | null {
    try {
        const { url, key } = JSON.parse(atob(text.trim()))
        return url && key ? { url, key } : null
    } catch {
        return null
    }
}

export function Connect({ feeder, busy, act }: { feeder: Feeder; busy: boolean; act: Act }) {
    const [text, setText] = React.useState('')
    const found = readKey(text)
    if (feeder.connected && !feeder.problem) return null
    return (
        <form
            className="connect"
            onSubmit={(e) => {
                e.preventDefault()
                if (found) act('/connect', found)
                setText('')
            }}
        >
            <div>
                <h3>{feeder.connected ? 'The feeder is not answering' : 'Connect the feeder'}</h3>
                <p className="quiet">
                    {feeder.problem || 'Birds start arriving within a minute.'}
                    {feeder.connected && ' ServiceNow tries again every minute.'}
                </p>
            </div>
            {feeder.can_connect ? (
                <div className="buttons">
                    <input
                        type="password"
                        autoComplete="off"
                        aria-label="Feeder key"
                        placeholder="Paste the feeder key"
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                    />
                    <button className="primary" disabled={busy || !found}>
                        {feeder.connected ? 'Use this key' : 'Connect'}
                    </button>
                    {text && !found && <p className="problem">That is not a feeder key.</p>}
                </div>
            ) : (
                <p>An admin can connect it here.</p>
            )}
        </form>
    )
}
