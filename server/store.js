// @ts-check
/**
 * Penyimpanan ruang. Setiap ruang punya nomor revisi; tulisan hanya diterima kalau
 * revisinya belum berubah, jadi 20 pemain yang masuk bersamaan tidak saling menimpa.
 *
 * @typedef {{ get(code: string): Promise<any | null>,
 *             put(code: string, oldRev: number, room: any): Promise<boolean>,
 *             del(code: string): Promise<void> }} Store
 */

/** Ruang terhapus sendiri setelah sekian detik tanpa aktivitas host/pemain. */
export const ROOM_TTL = 6 * 60 * 60

/** Untuk uji di laptop: data hilang saat server dev dimatikan. @returns {Store} */
export function memoryStore() {
  /** @type {Map<string, { rev: number, data: string, until: number }>} */
  const rooms = new Map()
  const live = (/** @type {string} */ code) => {
    const r = rooms.get(code)
    if (r && r.until < Date.now()) rooms.delete(code)
    return rooms.get(code)
  }
  return {
    async get(code) {
      const r = live(code)
      return r ? JSON.parse(r.data) : null
    },
    async put(code, oldRev, room) {
      if ((live(code)?.rev ?? 0) !== oldRev) return false
      rooms.set(code, { rev: room.rev, data: JSON.stringify(room), until: Date.now() + ROOM_TTL * 1000 })
      return true
    },
    async del(code) {
      rooms.delete(code)
    },
  }
}

const PUT_SCRIPT = `if (redis.call('HGET', KEYS[1], 'rev') or '0') ~= ARGV[1] then return 0 end
redis.call('HSET', KEYS[1], 'rev', ARGV[2], 'data', ARGV[3])
redis.call('EXPIRE', KEYS[1], ARGV[4])
return 1`

/** Upstash Redis lewat REST. Tiap game punya awalan kunci sendiri, jadi ruangnya tidak bisa saling dibuka. @param {string} url @param {string} token @param {string} [game] @returns {Store} */
export function redisStore(url, token, game = 'werewolf') {
  const key = (/** @type {string} */ code) => `voya:${game}:${code}`
  const run = async (/** @type {string[]} */ command) => {
    const res = await fetch(url, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(command),
      signal: AbortSignal.timeout(8000),
    })
    const body = /** @type {any} */ (await res.json())
    if (!res.ok || body.error) throw new Error(`Redis ${res.status}: ${body.error ?? ''}`)
    return body.result
  }
  return {
    async get(code) {
      const data = await run(['HGET', key(code), 'data'])
      return data ? JSON.parse(data) : null
    },
    async put(code, oldRev, room) {
      const ok = await run([
        'EVAL', PUT_SCRIPT, '1', key(code),
        String(oldRev), String(room.rev), JSON.stringify(room), String(ROOM_TTL),
      ])
      return ok === 1
    },
    async del(code) {
      await run(['DEL', key(code)])
    },
  }
}

/** Nama variabel dari integrasi Vercel bisa KV_* atau UPSTASH_*. @param {Record<string, string | undefined>} env @param {string} [game] */
export function storeFromEnv(env, game) {
  const url = env.KV_REST_API_URL ?? env.UPSTASH_REDIS_REST_URL
  const token = env.KV_REST_API_TOKEN ?? env.UPSTASH_REDIS_REST_TOKEN
  return url && token ? redisStore(url, token, game) : null
}
