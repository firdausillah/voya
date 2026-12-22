// Fungsi Vercel untuk Penumpang Gelap. Databasenya sama dengan Werewolf, tapi ruangnya disimpan terpisah.
import { storeFromEnv } from '../server/store.js'
import { handle } from '../server/stowaway.js'

const store = storeFromEnv(process.env, 'stowaway')

/** @param {Request} request */
export function POST(request) {
  return handle(store, request)
}
