/**
 * npm run simulate: the operations screen and API on localhost, with no ServiceNow instance.
 * It can be connected to a feeder. Set FEEDER_URL to send its requests to a bird
 * server on this computer instead of the address in the key.
 */
import { spawnSync } from 'node:child_process'
import { build } from 'esbuild'
import { createServer } from 'node:http'
import { fileURLToPath } from 'node:url'
import { call, loadApp } from './simulate.mjs'

const port = Number(process.env.PORT || 8790)
const app = await loadApp()
const { db } = app.glide

// The app's requests are synchronous, as on an instance. Headers go in through
// stdin so the key does not show up in the process list.
db.answer = ({ url, headers }) => {
    const { pathname, search, origin } = new URL(url)
    const config = Object.entries(headers).map(([k, v]) => `header = "${k}: ${v}"`).join('\n')
    const target = (process.env.FEEDER_URL || origin) + pathname + search
    const { stdout } = spawnSync('curl', ['-s', '-m', '20', '-w', '%{http_code}', '-K', '-', target], {
        input: config,
        maxBuffer: 64e6,
    })
    return { status: Number(stdout.subarray(-3)), body: stdout.subarray(0, -3) }
}
setInterval(() => app.feed.pullFeed(), Number(process.env.PULL_SECONDS || 60) * 1000)

const client = await build({
    entryPoints: [fileURLToPath(new URL('../src/client/main.tsx', import.meta.url))],
    bundle: true,
    outdir: 'out',
    write: false,
    define: { 'process.env.NODE_ENV': '"development"' },
})
const file = (ext) => client.outputFiles.find((f) => f.path.endsWith(ext)).text
const PAGE = `<!doctype html><title>Bird Operations Center (simulated)</title>
<meta name="viewport" content="width=device-width, initial-scale=1"><link rel="stylesheet" href="/main.css">
<div id="root"></div><script src="/main.js"></script>`

createServer(async (req, res) => {
    const url = new URL(req.url, 'http://localhost')
    const send = (status, type, body) => res.writeHead(status, { 'Content-Type': type }).end(body)
    if (url.pathname === '/') return send(200, 'text/html', PAGE)
    if (url.pathname === '/main.js') return send(200, 'text/javascript', file('.js'))
    if (url.pathname === '/main.css') return send(200, 'text/css', file('.css'))
    if (url.pathname === '/sys_attachment.do') {
        const photo = db.attachments[url.searchParams.get('sys_id')]
        return photo ? send(200, photo.type, photo.content) : send(404, 'text/plain', 'not found')
    }
    const route = url.pathname.match(/^\/api\/x_bird_ops\/(ops)\/(\w+)$/)
    if (!route) return send(404, 'text/plain', 'not found')
    let body = ''
    for await (const chunk of req) body += chunk
    const query = Object.fromEntries([...url.searchParams].map(([k, v]) => [k, [v]]))
    const out = call(app, `${req.method} ${route[1]}/${route[2]}`, body ? JSON.parse(body) : undefined, query)
    send(out.status, 'application/json', JSON.stringify({ result: out.body }))
}).listen(port, '127.0.0.1', () => console.log(`http://127.0.0.1:${port}`))
