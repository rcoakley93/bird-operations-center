import '@servicenow/sdk/global'
import { BusinessRule, Property, ScheduledScript, Sla, UiAction } from '@servicenow/sdk/core'
import { pullFeed } from '../server/feed'
import { triageVisit } from '../server/triage'
import { applyVerdict, checkVerdict } from '../server/reviews'
import { acknowledge, confirmBestGuess, markNotABird, resolve } from '../server/actions'
import { operatorRole } from './security.now'

Property({
    $id: Now.ID['prop-alert-window'],
    name: 'x_bird_ops.alert_window_hours',
    type: 'integer',
    value: 24,
    description:
        'Only visits newer than this open reviews and security incidents, so loading old visits does not flood the queues.',
})

ScheduledScript({
    $id: Now.ID['job-pull'],
    name: 'Fetch visits from the bird feeder',
    frequency: 'periodically',
    executionInterval: Duration({ minutes: 1 }),
    script: pullFeed,
})

BusinessRule({
    $id: Now.ID['br-triage'],
    name: 'Triage bird visit',
    table: 'x_bird_ops_visit',
    when: 'after',
    action: ['insert', 'update'],
    order: 100,
    script: triageVisit,
    description: 'Opens a review for an unidentified bird and a P1 security incident for a squirrel.',
})

BusinessRule({
    $id: Now.ID['br-check-verdict'],
    name: 'Check review verdict',
    table: 'x_bird_ops_review',
    when: 'before',
    action: ['update'],
    order: 100,
    filterCondition: 'verdictCHANGES',
    script: checkVerdict,
})

BusinessRule({
    $id: Now.ID['br-apply-verdict'],
    name: 'Apply review verdict to visit',
    table: 'x_bird_ops_review',
    when: 'after',
    action: ['update'],
    order: 100,
    filterCondition: 'verdictCHANGES',
    script: applyVerdict,
})

Sla({
    $id: Now.ID['sla-respond'],
    name: 'Squirrel response: 2 minutes',
    table: 'x_bird_ops_intrusion',
    target: 'response',
    duration: Duration({ minutes: 2 }),
    scheduleSource: 'no_schedule',
    conditions: { start: 'active=true^state=1', stop: 'stateIN2,3,4,7' },
    whenTo: { cancel: 'never' },
})

Sla({
    $id: Now.ID['sla-resolve'],
    name: 'Squirrel eviction: 15 minutes',
    table: 'x_bird_ops_intrusion',
    target: 'resolution',
    duration: Duration({ minutes: 15 }),
    scheduleSource: 'no_schedule',
    conditions: { start: 'active=true', stop: 'stateIN3,4,7' },
    whenTo: { cancel: 'never' },
})

UiAction({
    $id: Now.ID['ua-confirm'],
    name: 'Confirm AI guess',
    actionName: 'x_bird_ops_confirm',
    table: 'x_bird_ops_review',
    condition: 'current.active && !current.best_guess.nil()',
    form: { showButton: true, style: 'primary' },
    showUpdate: true,
    roles: [operatorRole],
    order: 100,
    script: confirmBestGuess,
})

UiAction({
    $id: Now.ID['ua-not-a-bird'],
    name: 'Not a bird',
    actionName: 'x_bird_ops_not_a_bird',
    table: 'x_bird_ops_review',
    condition: 'current.active',
    form: { showButton: true },
    showUpdate: true,
    roles: [operatorRole],
    order: 110,
    script: markNotABird,
})

UiAction({
    $id: Now.ID['ua-acknowledge'],
    name: 'Acknowledge',
    actionName: 'x_bird_ops_ack',
    table: 'x_bird_ops_intrusion',
    condition: 'current.state == 1',
    form: { showButton: true, style: 'primary' },
    showUpdate: true,
    roles: [operatorRole],
    order: 100,
    script: acknowledge,
})

UiAction({
    $id: Now.ID['ua-resolve'],
    name: 'Squirrel evicted',
    actionName: 'x_bird_ops_resolve',
    table: 'x_bird_ops_intrusion',
    condition: 'current.active',
    form: { showButton: true },
    showUpdate: true,
    roles: [operatorRole],
    order: 110,
    script: resolve,
})
