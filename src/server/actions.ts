import { CLOSED, IN_PROGRESS, addWorkNote, toStored } from './lib'

export function confirmBestGuess(current: any) {
    current.setValue('confirmed_species', current.getValue('best_guess'))
    current.setValue('verdict', 'species')
    current.update()
}

export function markNotABird(current: any) {
    current.setValue('verdict', 'not_a_bird')
    current.update()
}

export function acknowledge(current: any) {
    current.setValue('state', IN_PROGRESS)
    current.setValue('acknowledged_at', toStored(new Date()))
    addWorkNote(current, 'Acknowledged. A human is walking toward the window.')
    current.update()
}

export function resolve(current: any) {
    current.setValue('state', CLOSED)
    current.setValue('active', '0')
    current.setValue('closed_at', toStored(new Date()))
    current.setValue('close_notes', 'Squirrel evicted. It will be back.')
    current.update()
}
