import type { IncomingMessage, ServerResponse } from 'node:http'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import type { Plugin } from 'vite'
import { memoryStore } from './server/store.js'
import { handle } from './server/werewolf.js'

/** Menjalankan api/werewolf di laptop dengan penyimpanan sementara, tanpa database. */
function localApi(): Plugin {
  const store = memoryStore()
  const middleware = async (req: IncomingMessage, res: ServerResponse) => {
    const chunks: Uint8Array[] = []
    for await (const chunk of req) chunks.push(chunk)
    const body = req.method === 'POST' ? Buffer.concat(chunks) : '{}'
    const reply = await handle(store, new Request('http://local/api/werewolf', { method: 'POST', body }))
    res.writeHead(reply.status, Object.fromEntries(reply.headers))
    res.end(await reply.text())
  }
  return {
    name: 'voya-local-api',
    configureServer: (server) => void server.middlewares.use('/api/werewolf', middleware),
    configurePreviewServer: (server) => void server.middlewares.use('/api/werewolf', middleware),
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), localApi()],
})
