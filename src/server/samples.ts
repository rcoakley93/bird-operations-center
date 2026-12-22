import type { SpeciesInput } from './lib'

const sp = (id: string, common_name: string, scientific_name: string): SpeciesInput => ({ id, common_name, scientific_name })

export const S = {
    houseFinch: sp('house_finch', 'House Finch', 'Haemorhous mexicanus'),
    purpleFinch: sp('purple_finch', 'Purple Finch', 'Haemorhous purpureus'),
    goldfinch: sp('american_goldfinch', 'American Goldfinch', 'Spinus tristis'),
    cardinal: sp('northern_cardinal', 'Northern Cardinal', 'Cardinalis cardinalis'),
    chickadee: sp('black_capped_chickadee', 'Black-capped Chickadee', 'Poecile atricapillus'),
    titmouse: sp('tufted_titmouse', 'Tufted Titmouse', 'Baeolophus bicolor'),
    blueJay: sp('blue_jay', 'Blue Jay', 'Cyanocitta cristata'),
    downy: sp('downy_woodpecker', 'Downy Woodpecker', 'Dryobates pubescens'),
    nuthatch: sp('white_breasted_nuthatch', 'White-breasted Nuthatch', 'Sitta carolinensis'),
    dove: sp('mourning_dove', 'Mourning Dove', 'Zenaida macroura'),
    squirrel: sp('eastern_gray_squirrel', 'Eastern Gray Squirrel', 'Sciurus carolinensis'),
}

type Sample = {
    minutesAgo: number
    label_state: 'ai' | 'unknown'
    species: SpeciesInput | null
    confidence: number | null
    duration_s: number
    clip_count: number
    sex?: string
    alternatives?: { species: SpeciesInput; confidence: number }[]
}

const known = (hoursAgo: number, species: SpeciesInput, confidence: number, clip_count = 1, sex = ''): Sample => ({
    minutesAgo: hoursAgo * 60,
    label_state: 'ai',
    species,
    confidence,
    clip_count,
    duration_s: 9 + (clip_count - 1) * 82,
    sex,
})

const mystery = (hoursAgo: number, guess: SpeciesInput, confidence: number): Sample => ({
    minutesAgo: hoursAgo * 60,
    label_state: 'unknown',
    species: null,
    confidence: null,
    clip_count: 1,
    duration_s: 9,
    alternatives: [{ species: guess, confidence }],
})

/** Invented visits, so a fresh install has something to show before a feeder is connected. */
export const SAMPLES: Sample[] = [
    known(0.3, S.cardinal, 0.97, 2, 'male'),
    known(0.6, S.squirrel, 0.99, 4),
    mystery(1, S.purpleFinch, 0.41),
    known(1.4, S.chickadee, 0.94),
    known(2, S.houseFinch, 0.91, 3, 'both'),
    known(2.7, S.goldfinch, 0.88, 2),
    mystery(3.5, S.downy, 0.52),
    known(4, S.titmouse, 0.96),
    known(5, S.blueJay, 0.99),
    known(22, S.houseFinch, 0.93, 6, 'female'),
    known(25, S.nuthatch, 0.86),
    known(26, S.cardinal, 0.95, 1, 'female'),
    known(28, S.dove, 0.9, 5),
    known(29, S.downy, 0.92, 1, 'male'),
    known(47, S.chickadee, 0.95),
    known(49, S.houseFinch, 0.89, 4, 'male'),
    known(51, S.goldfinch, 0.9),
    known(52, S.titmouse, 0.93),
    known(74, S.blueJay, 0.98, 2),
    known(76, S.houseFinch, 0.87, 3),
    known(98, S.cardinal, 0.96, 2, 'both'),
    known(100, S.chickadee, 0.91),
]
