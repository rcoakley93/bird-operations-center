import '@servicenow/sdk/global'
import { RestApi } from '@servicenow/sdk/core'
import { postConnect } from '../server/feed'
import {
    getOverview,
    postClearDemo,
    postIntrusion,
    postReplay,
    postReview,
    postSamples,
} from '../server/ops'
import { opsAcl } from './security.now'

// The ACL is repeated on every route because a route without one gets the
// platform's default, which any internal user passes.
RestApi({
    $id: Now.ID['api-ops'],
    name: 'Bird Operations Screen',
    serviceId: 'ops',
    shortDescription: 'Used by the operations screen',
    consumes: 'application/json',
    produces: 'application/json',
    enforceAcl: [opsAcl],
    routes: [
        { $id: Now.ID['ops-overview'], name: 'Overview', method: 'GET', path: '/overview', script: getOverview, enforceAcl: [opsAcl] },
        { $id: Now.ID['ops-connect'], name: 'Connect the feeder', method: 'POST', path: '/connect', script: postConnect, enforceAcl: [opsAcl] },
        { $id: Now.ID['ops-replay'], name: 'Replay a visit', method: 'POST', path: '/replay', script: postReplay, enforceAcl: [opsAcl] },
        { $id: Now.ID['ops-samples'], name: 'Load sample visits', method: 'POST', path: '/samples', script: postSamples, enforceAcl: [opsAcl] },
        { $id: Now.ID['ops-clear'], name: 'Clear replays and samples', method: 'POST', path: '/clear', script: postClearDemo, enforceAcl: [opsAcl] },
        { $id: Now.ID['ops-review'], name: 'Decide a review', method: 'POST', path: '/review', script: postReview, enforceAcl: [opsAcl] },
        { $id: Now.ID['ops-intrusion'], name: 'Update a security incident', method: 'POST', path: '/intrusion', script: postIntrusion, enforceAcl: [opsAcl] },
    ],
})
