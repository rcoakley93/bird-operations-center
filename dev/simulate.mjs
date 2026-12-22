/** Bundles the app's server code against the stand-in Glide API and wires it up like an instance would. */
import { build } from 'esbuild'
import { fileURLToPath } from 'node:url'

const at = (p) => fileURLToPath(new URL(p, import.meta.url))

export async function loadApp() {
    const result = await build({
        stdin: {
            contents: ['feed', 'ops', 'triage', 'reviews', 'actions']
                .map((m) => `export * as ${m} from './src/server/${m}'`)
                .concat(`export * as glide from './dev/glide.mjs'`)
                .join('\n'),
            resolveDir: at('..'),
        },
        alias: { '@servicenow/glide': at('./glide.mjs') },
        bundle: true,
        format: 'esm',
        platform: 'node',
        write: false,
    })
    const code = Buffer.from(result.outputFiles[0].contents).toString('base64')
    // Each call gets its own copy, so tests cannot leak data into each other
    const app = await import(`data:text/javascript;base64,${code}#${Math.random()}`)

    // Mirrors the business rules in src/fluent/logic.now.ts
    app.glide.db.rules = [
        { table: 'x_bird_ops_visit', when: 'after', on: ['insert', 'update'], run: app.triage.triageVisit },
        { table: 'x_bird_ops_review', when: 'before', on: ['update'], changes: 'verdict', run: app.reviews.checkVerdict },
        { table: 'x_bird_ops_review', when: 'after', on: ['update'], changes: 'verdict', run: app.reviews.applyVerdict },
    ]
    return app
}

/** Mirrors the routes in src/fluent/api.now.ts */
export function routes(app) {
    const { feed, ops } = app
    return {
        'POST feed/species': feed.postSpecies,
        'POST feed/visits': feed.postVisits,
        'POST feed/photo': feed.postPhoto,
        'GET feed/corrections': feed.listCorrections,
        'POST feed/corrections': feed.ackCorrections,
        'GET ops/overview': ops.getOverview,
        'POST ops/replay': ops.postReplay,
        'POST ops/samples': ops.postSamples,
        'POST ops/clear': ops.postClearDemo,
        'POST ops/review': ops.postReview,
        'POST ops/intrusion': ops.postIntrusion,
    }
}

export function call(app, route, data, queryParams = {}) {
    const handler = routes(app)[route]
    if (!handler) return { status: 404, body: { error: { message: 'no such route' } } }
    const response = { status: 200, body: undefined }
    handler(
        { body: { data }, queryParams },
        { setBody: (b) => (response.body = b), setStatus: (s) => (response.status = s) }
    )
    return response
}
