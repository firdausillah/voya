// Fungsi Vercel. Databasenya Upstash Redis; tanpa itu game membalas pesan "noDb".
import { storeFromEnv } from '../server/store.js'
import { handle } from '../server/werewolf.js'

const store = storeFromEnv(process.env)

/** @param {Request} request */
export function POST(request) {
  return handle(store, request)
}
