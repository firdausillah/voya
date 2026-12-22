import type { IncomingMessage, ServerResponse } from 'node:http'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import type { Plugin } from 'vite'
import { memoryStore } from './server/store.js'
import { handle as stowaway } from './server/stowaway.js'
import { handle as werewolf } from './server/werewolf.js'

/** Menjalankan satu fungsi api/ di laptop dengan penyimpanan sementara, tanpa database. */
function localApi(path: string, handle: typeof werewolf): Plugin {
  const store = memoryStore()
  const middleware = async (req: IncomingMessage, res: ServerResponse) => {
    const chunks: Uint8Array[] = []
    for await (const chunk of req) chunks.push(chunk)
    const body = req.method === 'POST' ? Buffer.concat(chunks) : '{}'
    const reply = await handle(store, new Request(`http://local${path}`, { method: 'POST', body }))
    res.writeHead(reply.status, Object.fromEntries(reply.headers))
    res.end(await reply.text())
  }
  return {
    name: `voya-local-api:${path}`,
    configureServer: (server) => void server.middlewares.use(path, middleware),
    configurePreviewServer: (server) => void server.middlewares.use(path, middleware),
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), localApi('/api/werewolf', werewolf), localApi('/api/stowaway', stowaway)],
})
