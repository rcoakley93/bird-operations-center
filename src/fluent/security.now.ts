import '@servicenow/sdk/global'
import { Acl, Role } from '@servicenow/sdk/core'

export const operatorRole = Role({
    $id: Now.ID['role-operator'],
    name: 'x_bird_ops.operator',
    description: 'Watches the feeder, reviews birds and handles security incidents',
})

/** For the account behind the bird server's API key. Grants the feed endpoints and nothing else. */
export const feedRole = Role({
    $id: Now.ID['role-feed'],
    name: 'x_bird_ops.feed',
    description: 'Lets the bird server send visits and collect corrections',
})

export const feedAcl = Acl({
    $id: Now.ID['acl-rest-feed'],
    name: 'x_bird_ops_feed',
    type: 'rest_endpoint',
    operation: 'execute',
    roles: [feedRole],
    adminOverrides: true,
})

export const opsAcl = Acl({
    $id: Now.ID['acl-rest-ops'],
    name: 'x_bird_ops_ops',
    type: 'rest_endpoint',
    operation: 'execute',
    roles: [operatorRole],
    adminOverrides: true,
})
