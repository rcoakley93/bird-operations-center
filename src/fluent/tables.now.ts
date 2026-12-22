import '@servicenow/sdk/global'
import {
    BooleanColumn,
    ChoiceColumn,
    DateTimeColumn,
    DecimalColumn,
    IntegerColumn,
    Password2Column,
    ReferenceColumn,
    StringColumn,
    Table,
} from '@servicenow/sdk/core'

export const x_bird_ops_species = Table({
    accessibleFrom: 'public',
    actions: { read: true, create: false, update: false, delete: false },
    allowWebServiceAccess: true,
    name: 'x_bird_ops_species',
    label: 'Bird Species',
    display: 'name',
    index: [{ name: 'slug', unique: true, element: 'slug' }],
    schema: {
        slug: StringColumn({ label: 'Feeder ID', mandatory: true, maxLength: 80 }),
        name: StringColumn({ label: 'Name', mandatory: true, maxLength: 120 }),
        scientific_name: StringColumn({ label: 'Scientific name', maxLength: 120 }),
        is_intruder: BooleanColumn({ label: 'Raises a security incident', default: false }),
    },
})

export const x_bird_ops_visit = Table({
    accessibleFrom: 'public',
    actions: { read: true, create: false, update: false, delete: false },
    allowWebServiceAccess: true,
    name: 'x_bird_ops_visit',
    label: 'Bird Visit',
    display: 'number',
    autoNumber: { prefix: 'BRD', number: 1000, numberOfDigits: 7 },
    index: [
        { name: 'source_id', unique: true, element: 'source_id' },
        { name: 'started_at', unique: false, element: 'started_at' },
    ],
    schema: {
        number: StringColumn({ label: 'Number', readOnly: true, maxLength: 40 }),
        source_id: StringColumn({ label: 'Feeder visit ID', mandatory: true, maxLength: 80 }),
        feeder_day: StringColumn({ label: 'Feeder day', maxLength: 10 }),
        origin: ChoiceColumn({
            label: 'Origin',
            default: 'live',
            choices: { live: 'Live feeder', replay: 'Replay', sample: 'Sample data' },
        }),
        started_at: DateTimeColumn({ label: 'Arrived' }),
        duration_s: IntegerColumn({ label: 'Duration (seconds)' }),
        clip_count: IntegerColumn({ label: 'Clips' }),
        species: ReferenceColumn({ label: 'Species', referenceTable: 'x_bird_ops_species' }),
        label_state: ChoiceColumn({
            label: 'Identification',
            choices: {
                ai: 'Identified by AI',
                unknown: 'Needs review',
                corrected: 'Confirmed by a person',
                not_a_bird: 'Not a bird',
                superseded: 'No longer at the feeder',
            },
        }),
        first_label_state: StringColumn({ label: 'First identification', maxLength: 20 }),
        confidence: DecimalColumn({ label: 'AI confidence (0 to 1)' }),
        best_guess: ReferenceColumn({ label: 'AI best guess', referenceTable: 'x_bird_ops_species' }),
        best_guess_confidence: DecimalColumn({ label: 'Best guess confidence' }),
        sex: ChoiceColumn({ label: 'Sex', choices: { male: 'Male', female: 'Female', both: 'Pair' } }),
        photo: StringColumn({ label: 'Photo attachment', maxLength: 32, readOnly: true }),
        photo_clip: StringColumn({ label: 'Photo clip', maxLength: 40, readOnly: true }),
        intrusion: ReferenceColumn({ label: 'Security incident', referenceTable: 'x_bird_ops_intrusion' }),
        reviewed_here: BooleanColumn({ label: 'Reviewed in ServiceNow', default: false, readOnly: true }),
    },
})

export const x_bird_ops_review = Table({
    accessibleFrom: 'public',
    actions: { read: true, create: false, update: false, delete: false },
    allowWebServiceAccess: true,
    name: 'x_bird_ops_review',
    label: 'Bird ID Review',
    extends: 'task',
    autoNumber: { prefix: 'WHO', number: 1000, numberOfDigits: 7 },
    schema: {
        visit: ReferenceColumn({ label: 'Visit', referenceTable: 'x_bird_ops_visit', cascadeRule: 'cascade' }),
        best_guess: ReferenceColumn({ label: 'AI best guess', referenceTable: 'x_bird_ops_species', readOnly: true }),
        best_guess_confidence: DecimalColumn({ label: 'Best guess confidence', readOnly: true }),
        verdict: ChoiceColumn({
            label: 'Verdict',
            choices: { species: 'It is this species', not_a_bird: 'Not a bird' },
        }),
        confirmed_species: ReferenceColumn({ label: 'Confirmed species', referenceTable: 'x_bird_ops_species' }),
    },
})

export const x_bird_ops_intrusion = Table({
    accessibleFrom: 'public',
    actions: { read: true, create: false, update: false, delete: false },
    allowWebServiceAccess: true,
    name: 'x_bird_ops_intrusion',
    label: 'Feeder Security Incident',
    extends: 'task',
    autoNumber: { prefix: 'SQRL', number: 1000, numberOfDigits: 7 },
    schema: {
        visit: ReferenceColumn({ label: 'First breach', referenceTable: 'x_bird_ops_visit' }),
        suspect: ReferenceColumn({ label: 'Suspect', referenceTable: 'x_bird_ops_species' }),
        breach_count: IntegerColumn({ label: 'Breaches', default: 1 }),
        last_breach_at: DateTimeColumn({ label: 'Last breach' }),
        acknowledged_at: DateTimeColumn({ label: 'Acknowledged' }),
    },
})

/** One record: where the bird server is and how to read from it. */
export const x_bird_ops_connection = Table({
    accessibleFrom: 'package_private',
    allowWebServiceAccess: false,
    name: 'x_bird_ops_connection',
    label: 'Feeder Connection',
    schema: {
        address: StringColumn({ label: 'Address', mandatory: true, maxLength: 255 }),
        api_key: Password2Column({ label: 'API key', mandatory: true }),
        version: StringColumn({ label: 'Feed version', maxLength: 40, readOnly: true }),
        last_checked: DateTimeColumn({ label: 'Last checked', readOnly: true }),
        last_error: StringColumn({ label: 'Last problem', maxLength: 200, readOnly: true }),
    },
})
