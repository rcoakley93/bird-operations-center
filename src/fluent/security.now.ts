import '@servicenow/sdk/global'
import { Acl, Role } from '@servicenow/sdk/core'

export const operatorRole = Role({
    $id: Now.ID['role-operator'],
    name: 'x_bird_ops.operator',
    description: 'Watches the feeder, reviews birds and handles security incidents',
})

export const opsAcl = Acl({
    $id: Now.ID['acl-rest-ops'],
    name: 'x_bird_ops_ops',
    type: 'rest_endpoint',
    operation: 'execute',
    roles: [operatorRole],
    adminOverrides: true,
})
