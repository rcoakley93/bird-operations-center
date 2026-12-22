import React from 'react'
import { Overview, act as post, loadOverview } from './api'
import { Breach, Connect, LatestArrival, Log, ReviewQueue, ago } from './panels'

const REFRESH_MS = 5000

export default function App() {
    const [data, setData] = React.useState<Overview | null>(null)
    const [error, setError] = React.useState('')
    const [busy, setBusy] = React.useState(false)
    const [now, setNow] = React.useState(Date.now())
    // Times come from the instance, so count from its clock and not the viewer's.
    const skew = React.useRef(0)

    const refresh = React.useCallback(async () => {
        try {
            const next = await loadOverview()
            skew.current = Date.parse(next.now) - Date.now()
            setData(next)
            setError('')
        } catch (e) {
            setError((e as Error).message)
        }
    }, [])

    React.useEffect(() => {
        refresh()
        const poll = setInterval(() => !document.hidden && refresh(), REFRESH_MS)
        const tick = setInterval(() => setNow(Date.now() + skew.current), 1000)
        return () => {
            clearInterval(poll)
            clearInterval(tick)
        }
    }, [refresh])

    const act = async (path: string, body: unknown) => {
        setBusy(true)
        try {
            await post(path, body)
            await refresh()
        } catch (e) {
            setError((e as Error).message)
        } finally {
            setBusy(false)
        }
    }

    if (!data) return <main className="empty">{error || 'Looking out the window…'}</main>

    const [latest, ...earlier] = data.visits
    const { visits_today, named_by_ai_today, species_this_week } = data.stats
    return (
        <main>
            <header>
                <h1>Bird Operations Center</h1>
                <dl>
                    <div>
                        <dt>Birds today</dt>
                        <dd>{visits_today}</dd>
                    </div>
                    <div>
                        <dt>Named by the AI</dt>
                        <dd>{visits_today ? `${named_by_ai_today} of ${visits_today}` : '0'}</dd>
                    </div>
                    <div>
                        <dt>Species this week</dt>
                        <dd>{species_this_week}</dd>
                    </div>
                </dl>
            </header>

            {error && <p className="problem">{error}</p>}
            <Connect feeder={data.feeder} busy={busy} act={act} />
            {data.intrusion && <Breach incident={data.intrusion} now={now} busy={busy} act={act} />}

            {latest ? (
                <div className="floor">
                    <div>
                        <LatestArrival visit={latest} now={now} />
                        <Log visits={earlier} now={now} />
                    </div>
                    <ReviewQueue reviews={data.reviews} species={data.species} now={now} busy={busy} act={act} />
                </div>
            ) : (
                <div className="empty">
                    <h2>No birds yet</h2>
                    <p>{data.feeder.connected ? 'The feeder is connected. Its visits will show up here.' : 'Load sample visits to look around.'}</p>
                    <button className="primary" disabled={busy} onClick={() => act('/samples', { load: true })}>
                        Load sample visits
                    </button>
                </div>
            )}

            <footer>
                {data.feeder.last_checked && !data.feeder.problem && (
                    <span>Feeder checked {ago(data.feeder.last_checked, now)}.</span>
                )}
                <span>Quiet feeder? Send in</span>
                <button disabled={busy} onClick={() => act('/replay', { scenario: 'songbird' })}>
                    a songbird
                </button>
                <button disabled={busy} onClick={() => act('/replay', { scenario: 'mystery' })}>
                    a mystery bird
                </button>
                <button disabled={busy} onClick={() => act('/replay', { scenario: 'squirrel' })}>
                    a squirrel
                </button>
                <button className="link" disabled={busy} onClick={() => act('/clear', { clear: true })}>
                    Clear replays and samples
                </button>
            </footer>
        </main>
    )
}
