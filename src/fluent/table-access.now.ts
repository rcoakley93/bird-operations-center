import '@servicenow/sdk/global'
import { Acl } from '@servicenow/sdk/core'
import { operatorRole } from './security.now'

// Table access. The feeder connection holds a key, so it is for admins only.

Acl({
    $id: Now.ID['acl-species-read'],
    type: 'record',
    table: 'x_bird_ops_species',
    operation: 'read',
    roles: [operatorRole],
    adminOverrides: true,
})

Acl({
    $id: Now.ID['acl-species-create'],
    type: 'record',
    table: 'x_bird_ops_species',
    operation: 'create',
    roles: [operatorRole],
    adminOverrides: true,
})

Acl({
    $id: Now.ID['acl-species-write'],
    type: 'record',
    table: 'x_bird_ops_species',
    operation: 'write',
    roles: [operatorRole],
    adminOverrides: true,
})

Acl({
    $id: Now.ID['acl-species-delete'],
    type: 'record',
    table: 'x_bird_ops_species',
    operation: 'delete',
    roles: ['admin'],
    adminOverrides: true,
})

Acl({
    $id: Now.ID['acl-visit-read'],
    type: 'record',
    table: 'x_bird_ops_visit',
    operation: 'read',
    roles: [operatorRole],
    adminOverrides: true,
})

Acl({
    $id: Now.ID['acl-visit-create'],
    type: 'record',
    table: 'x_bird_ops_visit',
    operation: 'create',
    roles: [operatorRole],
    adminOverrides: true,
})

Acl({
    $id: Now.ID['acl-visit-write'],
    type: 'record',
    table: 'x_bird_ops_visit',
    operation: 'write',
    roles: [operatorRole],
    adminOverrides: true,
})

Acl({
    $id: Now.ID['acl-visit-delete'],
    type: 'record',
    table: 'x_bird_ops_visit',
    operation: 'delete',
    roles: ['admin'],
    adminOverrides: true,
})

Acl({
    $id: Now.ID['acl-review-read'],
    type: 'record',
    table: 'x_bird_ops_review',
    operation: 'read',
    roles: [operatorRole],
    adminOverrides: true,
})

Acl({
    $id: Now.ID['acl-review-create'],
    type: 'record',
    table: 'x_bird_ops_review',
    operation: 'create',
    roles: [operatorRole],
    adminOverrides: true,
})

Acl({
    $id: Now.ID['acl-review-write'],
    type: 'record',
    table: 'x_bird_ops_review',
    operation: 'write',
    roles: [operatorRole],
    adminOverrides: true,
})

Acl({
    $id: Now.ID['acl-review-delete'],
    type: 'record',
    table: 'x_bird_ops_review',
    operation: 'delete',
    roles: ['admin'],
    adminOverrides: true,
})

Acl({
    $id: Now.ID['acl-intrusion-read'],
    type: 'record',
    table: 'x_bird_ops_intrusion',
    operation: 'read',
    roles: [operatorRole],
    adminOverrides: true,
})

Acl({
    $id: Now.ID['acl-intrusion-create'],
    type: 'record',
    table: 'x_bird_ops_intrusion',
    operation: 'create',
    roles: [operatorRole],
    adminOverrides: true,
})

Acl({
    $id: Now.ID['acl-intrusion-write'],
    type: 'record',
    table: 'x_bird_ops_intrusion',
    operation: 'write',
    roles: [operatorRole],
    adminOverrides: true,
})

Acl({
    $id: Now.ID['acl-intrusion-delete'],
    type: 'record',
    table: 'x_bird_ops_intrusion',
    operation: 'delete',
    roles: ['admin'],
    adminOverrides: true,
})

Acl({
    $id: Now.ID['acl-connection-read'],
    type: 'record',
    table: 'x_bird_ops_connection',
    operation: 'read',
    roles: ['admin'],
    adminOverrides: true,
})

Acl({
    $id: Now.ID['acl-connection-create'],
    type: 'record',
    table: 'x_bird_ops_connection',
    operation: 'create',
    roles: ['admin'],
    adminOverrides: true,
})

Acl({
    $id: Now.ID['acl-connection-write'],
    type: 'record',
    table: 'x_bird_ops_connection',
    operation: 'write',
    roles: ['admin'],
    adminOverrides: true,
})

Acl({
    $id: Now.ID['acl-connection-delete'],
    type: 'record',
    table: 'x_bird_ops_connection',
    operation: 'delete',
    roles: ['admin'],
    adminOverrides: true,
})
