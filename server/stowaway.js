// @ts-check
import { randomBytes, randomInt } from 'node:crypto'

/**
 * Server game Penumpang Gelap (Stowaway). Satu pintu (POST) dengan `action`.
 *
 * Aturan utama: selama permainan berjalan, tiap pemain hanya menerima katanya sendiri.
 * Siapa penyusupnya, kata pemain lain, dan pilihan suara tidak dikirim ke siapa pun,
 * termasuk host (layarnya bisa sedang tampil di proyektor) dan penyusup itu sendiri.
 *
 * @typedef {{ text: string, translation: string }} Bi
 * @typedef {{ id: string, a: Bi, b: Bi, hints: Bi[] }} Pair
 * @typedef {'crew' | 'stowaways' | 'stopped'} Winner
 * @typedef {'clue' | 'talk' | 'vote' | 'tie' | 'reveal' | 'guess'} Time
 * @typedef {{ id: string, key: string, name: string, alive: boolean, gone: boolean,
 *             stowaway: boolean, vote: string | null }} Player
 * @typedef {{ kind: 'out' | 'tie' | 'none', id: string | null, tally: Record<string, number> }} Result
 * @typedef {{ rev: number, code: string, hostKey: string,
 *   config: { target: 'en' | 'id', level: string, max: number, minutes: number },
 *   pairs: Pair[], nextPair: number,
 *   phase: 'lobby' | 'play' | 'over', time: Time, round: number, step: number,
 *   stowaways: number, word: { id: string, crew: Bi, stowaway: Bi, hints: Bi[] } | null,
 *   players: Player[], order: string[], turn: number,
 *   ballot: number, candidates: string[] | null, result: Result | null,
 *   wordOpen: boolean, timerEndsAt: number, winner: Winner | null }} Room
 */

export const MIN_PLAYERS = 4
export const MAX_PLAYERS = 12
const MAX_BODY = 40_000
const MAX_PAIRS = 20

/** Batas penyusup supaya awak tetap punya peluang: 4-6 → 1, 7-9 → 2, 10-12 → 3. @param {number} players */
export const maxStowaways = (players) => Math.max(1, Math.floor((players - 1) / 3))

class ApiError extends Error {
  /** @param {string} code @param {number} [status] */
  constructor(code, status = 400) {
    super(code)
    this.code = code
    this.status = status
  }
}

const secret = () => randomBytes(16).toString('hex')

/** @template T @param {T[]} list */
function shuffle(list) {
  const out = [...list]
  for (let i = out.length - 1; i > 0; i--) {
    const j = randomInt(i + 1)
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

/* ---------------- Memeriksa masukan ---------------- */

/** @param {unknown} v @param {number} max */
const str = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

/** @param {any} raw @returns {Bi} */
const cleanBi = (raw) => ({ text: str(raw?.text, 60), translation: str(raw?.translation, 60) })

/** @param {any} raw @returns {Pair[]} */
function cleanPairs(raw) {
  const pairs = (Array.isArray(raw) ? raw.slice(0, MAX_PAIRS) : [])
    .map((p) => ({
      id: str(p?.id, 120),
      a: cleanBi(p?.a),
      b: cleanBi(p?.b),
      hints: (Array.isArray(p?.hints) ? p.hints.slice(0, 4) : []).map(cleanBi).filter((/** @type {Bi} */ h) => h.text),
    }))
    .filter((p) => p.a.text && p.b.text && p.a.text.toLowerCase() !== p.b.text.toLowerCase())
  if (!pairs.length) throw new ApiError('badRequest')
  return pairs
}

/** @param {Room} room @param {unknown} raw */
function cleanName(room, raw) {
  const name = str(raw, 60).replace(/\s+/g, ' ').slice(0, 16).trim()
  if (!name) throw new ApiError('badName')
  if (room.players.some((p) => p.name.toLowerCase() === name.toLowerCase())) throw new ApiError('nameTaken')
  return name
}

/* ---------------- Aturan game ---------------- */

/** @param {Room} room */
const living = (room) => room.players.filter((p) => p.alive)

/** Pindah tahap. `step` membuat klik ganda dari layar yang sudah usang ditolak. @param {Room} room @param {Time} time */
function go(room, time) {
  room.time = time
  room.step++
  room.timerEndsAt = 0
}

/** @param {Room} room @param {Winner} winner */
function finish(room, winner) {
  room.phase = 'over'
  room.winner = winner
  room.step++
  room.timerEndsAt = 0
}

/** Penyusup menang begitu jumlahnya sama dengan awak. @param {Room} room */
function stowawaysWin(room) {
  const alive = living(room)
  const hidden = alive.filter((p) => p.stowaway).length
  return hidden > 0 && hidden >= alive.length - hidden
}

/** @param {Room} room */
function clearVotes(room) {
  for (const p of room.players) p.vote = null
}

/** @param {Room} room */
function startRound(room) {
  room.round++
  // Pembicara pertama berganti tiap ronde.
  room.order = shuffle(living(room).map((p) => p.id))
  room.turn = 0
  room.result = null
  room.candidates = null
  clearVotes(room)
  go(room, 'clue')
}

/** Nomor surat suara naik, jadi suara yang terlambat dari voting sebelumnya tidak ikut terhitung. @param {Room} room @param {string[] | null} candidates */
function openVote(room, candidates) {
  clearVotes(room)
  room.candidates = candidates
  room.ballot++
  go(room, 'vote')
}

/** Hitung suara, lalu tentukan siapa yang keluar. @param {Room} room */
function closeVote(room) {
  /** @type {Record<string, number>} */
  const tally = {}
  for (const p of living(room)) if (p.vote) tally[p.vote] = (tally[p.vote] ?? 0) + 1
  clearVotes(room)
  const top = Math.max(0, ...Object.values(tally))
  const leaders = Object.keys(tally).filter((id) => tally[id] === top)

  if (leaders.length > 1 && !room.candidates) {
    room.result = { kind: 'tie', id: null, tally }
    room.candidates = leaders
    return go(room, 'tie')
  }
  room.candidates = null
  const out = leaders.length === 1 ? room.players.find((p) => p.id === leaders[0]) : undefined
  room.result = { kind: out ? 'out' : 'none', id: out?.id ?? null, tally }
  if (out) out.alive = false

  if (!living(room).some((p) => p.stowaway)) return go(room, 'guess')
  go(room, 'reveal')
  if (stowawaysWin(room)) finish(room, 'stowaways')
}

/** @param {Room} room @param {...Time} times */
function need(room, ...times) {
  if (room.phase !== 'play' || !times.includes(room.time)) throw new ApiError('outdated', 409)
}

/** @param {Room} room */
function needLobby(room) {
  if (room.phase !== 'lobby') throw new ApiError('started')
}

/** Tombol host. @type {Record<string, (room: Room, body: any) => void>} */
const HOST_ACTIONS = {
  kick(room, body) {
    needLobby(room)
    room.players = room.players.filter((p) => p.id !== body.target)
  },
  deal(room, body) {
    needLobby(room)
    const total = room.players.length
    if (total < MIN_PLAYERS) throw new ApiError('needPlayers')
    const count = Number(body.stowaways)
    if (!Number.isInteger(count) || count < 1 || count > maxStowaways(total)) throw new ApiError('badCount')
    const pair = room.pairs[room.nextPair % room.pairs.length]
    room.nextPair++
    const [crew, stowaway] = shuffle([pair.a, pair.b])
    room.word = { id: pair.id, crew, stowaway, hints: pair.hints }
    room.stowaways = count
    const hidden = new Set(shuffle(room.players.map((p) => p.id)).slice(0, count))
    for (const p of room.players) p.stowaway = hidden.has(p.id)
    room.phase = 'play'
    startRound(room)
  },
  next(room) {
    need(room, 'clue')
    if (room.turn >= room.order.length - 1) throw new ApiError('outdated', 409)
    room.turn++
    room.step++
  },
  talk(room) {
    need(room, 'clue')
    go(room, 'talk')
    room.timerEndsAt = Date.now() + room.config.minutes * 60_000
  },
  minute(room) {
    need(room, 'talk')
    room.timerEndsAt = Math.max(room.timerEndsAt, Date.now()) + 60_000
  },
  vote(room) {
    need(room, 'talk')
    openVote(room, null)
  },
  revote(room) {
    need(room, 'tie')
    openVote(room, room.candidates)
  },
  close(room) {
    need(room, 'vote')
    closeVote(room)
  },
  round(room) {
    need(room, 'reveal')
    startRound(room)
  },
  open(room) {
    need(room, 'guess')
    room.wordOpen = true
    room.step++
  },
  judge(room, body) {
    need(room, 'guess')
    if (!room.wordOpen || typeof body.right !== 'boolean') throw new ApiError('badRequest')
    finish(room, body.right ? 'stowaways' : 'crew')
  },
  /** Pemain pulang atau HP-nya mati. */
  remove(room, body) {
    need(room, 'clue', 'talk', 'vote', 'tie', 'reveal')
    const p = room.players.find((x) => x.id === body.target && x.alive)
    if (!p) throw new ApiError('badRequest')
    p.alive = false
    p.gone = true
    if (!living(room).some((x) => x.stowaway)) return finish(room, 'crew')
    if (stowawaysWin(room)) return finish(room, 'stowaways')
    if (room.time === 'clue') {
      const at = room.order.indexOf(p.id)
      room.order = room.order.filter((id) => id !== p.id)
      if (at < room.turn) room.turn--
      room.turn = Math.min(room.turn, room.order.length - 1)
      room.step++
    } else if (room.time === 'vote' || room.time === 'tie') {
      // Pilihannya berubah, jadi voting dibatalkan dan dibuka lagi oleh host.
      clearVotes(room)
      room.candidates = null
      room.result = null
      go(room, 'talk')
    }
  },
  stop(room) {
    if (room.phase !== 'play') throw new ApiError('outdated', 409)
    finish(room, 'stopped')
  },
  again(room, body) {
    if (room.phase !== 'over') throw new ApiError('outdated', 409)
    if (body.pairs) {
      room.pairs = cleanPairs(body.pairs)
      room.nextPair = 0
    }
    room.players = room.players.filter((p) => !p.gone)
    for (const p of room.players) Object.assign(p, { alive: true, stowaway: false, vote: null })
    Object.assign(room, freshGame(), { step: room.step + 1, ballot: room.ballot })
  },
}

const freshGame = () => ({
  phase: /** @type {const} */ ('lobby'),
  time: /** @type {const} */ ('clue'),
  round: 0,
  step: 0,
  stowaways: 0,
  word: null,
  order: [],
  turn: 0,
  ballot: 0,
  candidates: null,
  result: null,
  wordOpen: false,
  timerEndsAt: 0,
  winner: null,
})

/** Satu suara per pemain, tidak bisa diubah. @param {Room} room @param {Player} me @param {any} body */
function castVote(room, me, body) {
  if (room.phase !== 'play' || room.time !== 'vote' || body.ballot !== room.ballot) throw new ApiError('voteClosed', 409)
  if (!me.alive) throw new ApiError('cannotVote', 403)
  if (me.vote) throw new ApiError('alreadyVoted', 409)
  const target = room.players.find((p) => p.id === body.target)
  if (!target?.alive || target === me) throw new ApiError('badRequest')
  if (room.candidates && !room.candidates.includes(target.id)) throw new ApiError('badRequest')
  me.vote = target.id
  if (living(room).every((p) => p.vote)) closeVote(room)
}

/* ---------------- Yang boleh dilihat tiap layar ---------------- */

/** Aman untuk semua orang. Jangan tambahkan kata, penyusup, atau pilihan suara di sini. @param {Room} room */
function publicView(room) {
  const over = room.phase === 'over'
  const playing = room.phase === 'play'
  return {
    rev: room.rev,
    now: Date.now(),
    code: room.code,
    config: room.config,
    phase: room.phase,
    time: room.time,
    round: room.round,
    step: room.step,
    stowaways: room.stowaways,
    timerEndsAt: room.timerEndsAt,
    speaker: playing && room.time === 'clue' ? room.order[room.turn] : null,
    lastSpeaker: room.turn >= room.order.length - 1,
    ballot: room.ballot,
    candidates: room.candidates,
    result: room.result,
    winner: room.winner,
    /** Kata awak dibuka setelah penyusup terakhir menebak. */
    crewWord: over || room.wordOpen ? (room.word?.crew ?? null) : null,
    stowawayWord: over ? (room.word?.stowaway ?? null) : null,
    wordId: over ? (room.word?.id ?? null) : null,
    players: room.players.map((p) => ({
      id: p.id,
      name: p.name,
      alive: p.alive,
      gone: p.gone,
      voted: playing && room.time === 'vote' && p.vote !== null,
      stowaway: over || (playing && !p.alive) ? p.stowaway : null,
    })),
  }
}

/** @param {Room} room @param {Player} me */
function playerView(room, me) {
  const word = room.word && room.phase !== 'lobby' ? (me.stowaway ? room.word.stowaway : room.word.crew) : null
  return { ...publicView(room), me: { id: me.id, word, hints: word ? (room.word?.hints ?? []) : [] } }
}

/** @param {Room} room */
function hostView(room) {
  return { ...publicView(room), pairsLeft: Math.max(0, room.pairs.length - room.nextPair) }
}

/* ---------------- Pintu masuk ---------------- */

/** @param {import('./store.js').Store} store @param {string} code @returns {Promise<Room>} */
async function load(store, code) {
  if (!/^\d{4}$/.test(code)) throw new ApiError('roomNotFound', 404)
  const room = await store.get(code)
  if (!room) throw new ApiError('roomNotFound', 404)
  return room
}

/** Ubah ruang dengan aman; diulang kalau ada yang menulis lebih dulu. @template T @param {import('./store.js').Store} store @param {string} code @param {(room: Room) => T} change */
async function update(store, code, change) {
  for (let i = 0; i < 12; i++) {
    const room = await load(store, code)
    const old = room.rev
    const result = change(room)
    room.rev = old + 1
    if (await store.put(code, old, room)) return { room, result }
    await new Promise((r) => setTimeout(r, 20 + randomInt(60 * (i + 1))))
  }
  throw new ApiError('busy', 503)
}

/** @param {unknown} v @param {number} min @param {number} max @param {number} fallback */
const clamp = (v, min, max, fallback) => Math.min(max, Math.max(min, Number(v) || fallback))

/** @param {import('./store.js').Store} store @param {any} body */
async function create(store, body) {
  /** @type {Room} */
  const room = {
    rev: 1,
    code: '',
    hostKey: secret(),
    config: {
      target: body.config?.target === 'id' ? 'id' : 'en',
      level: str(body.config?.level, 20) || 'beginner',
      max: Math.round(clamp(body.config?.max, MIN_PLAYERS, MAX_PLAYERS, MAX_PLAYERS)),
      minutes: clamp(body.config?.minutes, 0.5, 15, 2),
    },
    pairs: shuffle(cleanPairs(body.pairs)),
    nextPair: 0,
    players: [],
    ...freshGame(),
  }
  for (let i = 0; i < 20; i++) {
    room.code = String(randomInt(1000, 10000))
    if (await store.put(room.code, 0, room)) return { key: room.hostKey, view: hostView(room) }
  }
  throw new ApiError('busy', 503)
}

/** @param {import('./store.js').Store} store @param {any} body */
async function route(store, body) {
  const action = str(body?.action, 20)
  const code = str(body?.code, 10)
  if (action === 'create') return create(store, body)

  if (action === 'join') {
    const { room, result } = await update(store, code, (r) => {
      needLobby(r)
      if (r.players.length >= r.config.max) throw new ApiError('roomFull')
      /** @type {Player} */
      const p = {
        id: randomBytes(4).toString('hex'),
        key: secret(),
        name: cleanName(r, body.name),
        alive: true,
        gone: false,
        stowaway: false,
        vote: null,
      }
      r.players.push(p)
      return p
    })
    return { id: result.id, key: result.key, view: playerView(room, result) }
  }

  const checkHost = (/** @type {Room} */ r) => {
    if (typeof body.hostKey !== 'string' || body.hostKey !== r.hostKey) throw new ApiError('forbidden', 403)
  }
  const whoAmI = (/** @type {Room} */ r) => {
    const p = r.players.find((x) => x.id === body.id && x.key === body.key)
    if (!p || p.gone) throw new ApiError('removed', 403)
    return p
  }

  if (action === 'view') {
    const room = await load(store, code)
    if (body.role === 'host') checkHost(room)
    const me = body.role === 'player' ? whoAmI(room) : null
    if (body.since === room.rev) return { unchanged: true, now: Date.now() }
    return { view: body.role === 'host' ? hostView(room) : me ? playerView(room, me) : publicView(room) }
  }

  if (action === 'cast') {
    const { room, result } = await update(store, code, (r) => {
      const me = whoAmI(r)
      castVote(r, me, body)
      return me
    })
    return { view: playerView(room, result) }
  }

  if (action === 'leave') {
    await update(store, code, (r) => {
      const me = whoAmI(r)
      if (r.phase !== 'play') r.players = r.players.filter((p) => p !== me)
    })
    return { ok: true }
  }

  if (action === 'end') {
    checkHost(await load(store, code))
    await store.del(code)
    return { ok: true }
  }

  if (!Object.hasOwn(HOST_ACTIONS, action)) throw new ApiError('badRequest')
  const { room } = await update(store, code, (r) => {
    checkHost(r)
    // Host menekan tombol saat layarnya sudah usang (mis. klik dua kali).
    if (!['kick', 'remove', 'minute'].includes(action) && body.step !== r.step) throw new ApiError('outdated', 409)
    HOST_ACTIONS[action](r, body)
  })
  return { view: hostView(room) }
}

/** @param {import('./store.js').Store | null} store @param {Request} request @returns {Promise<Response>} */
export async function handle(store, request) {
  const reply = (/** @type {any} */ data, status = 200) =>
    Response.json(data, { status, headers: { 'Cache-Control': 'no-store' } })
  try {
    if (!store) throw new ApiError('noDb', 503)
    const raw = await request.text()
    if (raw.length > MAX_BODY) throw new ApiError('badRequest', 413)
    let body
    try {
      body = JSON.parse(raw)
    } catch {
      throw new ApiError('badRequest')
    }
    return reply(await route(store, body))
  } catch (err) {
    if (err instanceof ApiError) return reply({ error: err.code }, err.status)
    console.error('[stowaway]', err)
    return reply({ error: 'server' }, 500)
  }
}
