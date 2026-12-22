import '@servicenow/sdk/global'
import { RestApi } from '@servicenow/sdk/core'
import { ackCorrections, listCorrections, postPhoto, postSpecies, postVisits } from '../server/feed'
import {
    getOverview,
    postClearDemo,
    postIntrusion,
    postReplay,
    postReview,
    postSamples,
} from '../server/ops'
import { feedAcl, opsAcl } from './security.now'

// Two services on purpose: the API key policy goes on the feed alone, so it
// cannot get in the way of the browser session the operations screen uses.
//
// The ACL is repeated on every route because a route without one gets the
// platform's default, which any internal user passes.
RestApi({
    $id: Now.ID['api-feed'],
    name: 'Bird Operations Feed',
    serviceId: 'feed',
    shortDescription: 'Used by the bird server to send visits and collect corrections',
    consumes: 'application/json',
    produces: 'application/json',
    enforceAcl: [feedAcl],
    routes: [
        { $id: Now.ID['feed-species'], name: 'Send species', method: 'POST', path: '/species', script: postSpecies, enforceAcl: [feedAcl] },
        { $id: Now.ID['feed-visits'], name: 'Send a day of visits', method: 'POST', path: '/visits', script: postVisits, enforceAcl: [feedAcl] },
        { $id: Now.ID['feed-photo'], name: 'Send a photo', method: 'POST', path: '/photo', script: postPhoto, enforceAcl: [feedAcl] },
        { $id: Now.ID['feed-corrections'], name: 'List corrections', method: 'GET', path: '/corrections', script: listCorrections, enforceAcl: [feedAcl] },
        { $id: Now.ID['feed-ack'], name: 'Report corrections applied', method: 'POST', path: '/corrections', script: ackCorrections, enforceAcl: [feedAcl] },
    ],
})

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
        { $id: Now.ID['ops-replay'], name: 'Replay a visit', method: 'POST', path: '/replay', script: postReplay, enforceAcl: [opsAcl] },
        { $id: Now.ID['ops-samples'], name: 'Load sample visits', method: 'POST', path: '/samples', script: postSamples, enforceAcl: [opsAcl] },
        { $id: Now.ID['ops-clear'], name: 'Clear replays and samples', method: 'POST', path: '/clear', script: postClearDemo, enforceAcl: [opsAcl] },
        { $id: Now.ID['ops-review'], name: 'Decide a review', method: 'POST', path: '/review', script: postReview, enforceAcl: [opsAcl] },
        { $id: Now.ID['ops-intrusion'], name: 'Update a security incident', method: 'POST', path: '/intrusion', script: postIntrusion, enforceAcl: [opsAcl] },
    ],
})
