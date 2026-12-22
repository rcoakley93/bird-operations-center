import React from 'react'
import type { Species, Visit } from './api'

type Look = { body: string; belly: string; wing: string; crest?: boolean }

const LOOKS: Record<string, Look> = {
    northern_cardinal: { body: '#c8322b', belly: '#d9534a', wing: '#8f211d', crest: true },
    house_finch: { body: '#8d6a55', belly: '#d9c4b0', wing: '#5f4636' },
    purple_finch: { body: '#a2405f', belly: '#e3c3c6', wing: '#6b3043' },
    american_goldfinch: { body: '#efc02f', belly: '#f7dc7a', wing: '#2c2c2c' },
    black_capped_chickadee: { body: '#8c9499', belly: '#ece6da', wing: '#4b5358' },
    tufted_titmouse: { body: '#8796a5', belly: '#eee9e2', wing: '#5d6b79', crest: true },
    blue_jay: { body: '#3f74b5', belly: '#dfe6ec', wing: '#26508a', crest: true },
    downy_woodpecker: { body: '#33363a', belly: '#f0ede6', wing: '#17191b' },
    white_breasted_nuthatch: { body: '#6c8299', belly: '#f1eee8', wing: '#2f3d4b' },
    mourning_dove: { body: '#b39a84', belly: '#d9c7b5', wing: '#8a735f' },
}
const PLAIN: Look = { body: '#6f8078', belly: '#d5dcd3', wing: '#4b5b53' }

function Drawing({ species }: { species: Species | null }) {
    if (species?.is_intruder) {
        return (
            <svg viewBox="0 0 160 120" aria-hidden="true">
                <path d="M112 96c26-6 34-30 24-50-8-16-30-18-34-4-3 11 9 14 9 26 0 10-8 14-14 18z" fill="#80848a" />
                <path d="M58 98c-6-24 6-46 28-46 18 0 26 18 24 34-1 8-6 12-12 12z" fill="#6b6f75" />
                <path d="M66 98c-2-16 4-32 16-34 8 8 8 26 2 34z" fill="#d9d6cf" />
                <path d="M40 48c4-14 18-20 30-14 10 5 13 16 8 24-6 9-22 10-32 4-6-3-8-8-6-14z" fill="#6b6f75" />
                <path d="M62 34l2-12 10 12zM74 38l6-9 4 13z" fill="#6b6f75" />
                <circle cx="56" cy="46" r="3" fill="#16211c" />
                <circle cx="40" cy="51" r="2.5" fill="#16211c" />
                <path d="M60 78c-8 0-14-2-18-6" stroke="#5a5e63" strokeWidth="6" strokeLinecap="round" fill="none" />
                <path d="M20 100h120" stroke="#8a6b4a" strokeWidth="6" strokeLinecap="round" />
            </svg>
        )
    }
    const look = (species && LOOKS[species.slug]) || PLAIN
    return (
        <svg viewBox="0 0 160 120" aria-hidden="true">
            <path d="M104 74l42 16-8 8-46-10z" fill={look.wing} />
            {look.crest && <path d="M52 30l18-18 2 22z" fill={look.body} />}
            <path d="M38 48c0-16 14-26 28-24 14 2 18 14 26 22 12 10 22 20 18 32-4 12-26 16-42 12C48 86 38 68 38 48z" fill={look.body} />
            <path d="M40 58c2 16 12 28 28 32 12 2 20 0 26-4-18-2-34-12-42-30z" fill={look.belly} />
            <path d="M72 54c14 0 34 14 38 28-18 2-36-8-38-28z" fill={look.wing} />
            <path d="M40 42l-16 7 16 5z" fill="#d99a3d" />
            <circle cx="54" cy="42" r="3.5" fill="#16211c" />
            <path d="M72 90v10M82 90v10" stroke="#7a5b3a" strokeWidth="3" />
            <path d="M20 102h120" stroke="#8a6b4a" strokeWidth="6" strokeLinecap="round" />
        </svg>
    )
}

/** The still from the feeder camera, or a drawing when a visit has none. */
export function Portrait({ visit }: { visit: Visit }) {
    const [broken, setBroken] = React.useState(false)
    React.useEffect(() => setBroken(false), [visit.photo])
    const known = visit.species || visit.best_guess
    if (visit.photo && !broken) {
        return (
            <img
                className="portrait"
                src={`/sys_attachment.do?sys_id=${visit.photo}`}
                alt={visit.species ? visit.species.name : 'Unidentified visitor'}
                onError={() => setBroken(true)}
            />
        )
    }
    return (
        <div className="portrait drawing">
            <Drawing species={visit.label_state === 'unknown' ? null : known} />
        </div>
    )
}
