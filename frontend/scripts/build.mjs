// The browser build and the build that draws the pages do not depend on each other, so they run side by side.
import { spawn } from 'node:child_process'
const run = (...args) => new Promise((done, fail) => {
  spawn(process.execPath, args, { stdio: 'inherit' }).on('close', (code) => (code ? fail(new Error(`Failed: ${args.join(' ')}`)) : done()))
})
const vite = 'node_modules/vite/bin/vite.js'
await run('scripts/icons.mjs')
await Promise.all([run(vite, 'build', '--logLevel', 'warn'), run(vite, 'build', '--ssr', 'src/entry-server.js', '--logLevel', 'warn')])
await run('scripts/prerender.mjs')
