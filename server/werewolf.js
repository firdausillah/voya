// @ts-check
import { randomBytes, randomInt } from 'node:crypto'

/**
 * Server game Werewolf. Satu pintu (POST) dengan `action`.
 * Aturan utama: role rahasia hanya dikirim ke host dan ke pemiliknya sendiri.
 *
 * @typedef {'werewolf'|'villager'|'seer'|'guardian'|'hunter'|'witch'|'jester'} Role
 * @typedef {'village'|'wolves'|'jester'} Winner
 * @typedef {{ text: string, translation: string }} Bi
 * @typedef {{ id: string, key: string, name: string, phone: boolean, role: Role | null, alive: boolean,
 *             diedRound: number, cause: '' | 'night' | 'vote' | 'shot' | 'host', fresh: boolean }} Player
 * @typedef {{ opening: Bi[], nights: Bi[], deaths: Bi[], calm: Bi[], votes: Bi[], noVote: Bi[],
 *             endings: Record<Winner, Bi>, lines: Record<Role, Bi[]> }} Content
 * @typedef {{ kind: string, items: Bi[], reader: string | null }} Story
 * @typedef {{ rev: number, code: string, hostKey: string,
 *   config: { target: 'en' | 'id', level: string, max: number, reveal: boolean },
 *   content: Content, phase: 'lobby' | 'play' | 'over', time: 'cards' | 'night' | 'dawn' | 'day' | 'dusk',
 *   round: number, games?: number, players: Player[], roles: Partial<Record<Role, number>>, story: Story | null, news?: Story | null,
 *   used: Record<string, number>, reads: number, timerEndsAt: number, pendingHunter: string | null,
 *   potions: { heal: boolean, poison: boolean }, winner: Winner | null, history: string[] }} Room
 */

/** @type {Role[]} */
const ROLES = ['werewolf', 'villager', 'seer', 'guardian', 'hunter', 'witch', 'jester']
export const MIN_PLAYERS = 5
export const MAX_PLAYERS = 20
const MAX_BODY = 80_000
const MAX_HISTORY = 12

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
const cleanBi = (raw) => ({ text: str(raw?.text, 400), translation: str(raw?.translation, 400) })

/** @param {any} raw @param {number} max */
const cleanList = (raw, max) => (Array.isArray(raw) ? raw.slice(0, max).map(cleanBi).filter((b) => b.text) : [])

/** @param {any} raw @returns {Content} */
function cleanContent(raw) {
  /** @type {any} */
  const c = { endings: {}, lines: {} }
  for (const k of ['opening', 'nights', 'deaths', 'calm', 'votes', 'noVote']) {
    c[k] = cleanList(raw?.[k], 20)
    if (!c[k].length) throw new ApiError('badRequest')
  }
  for (const w of ['village', 'wolves', 'jester']) c.endings[w] = cleanBi(raw?.endings?.[w])
  for (const r of ROLES) c.lines[r] = cleanList(raw?.lines?.[r], 8)
  return c
}

/** @param {Room} room @param {unknown} raw */
function cleanName(room, raw) {
  const name = str(raw, 60).replace(/\s+/g, ' ').slice(0, 16).trim()
  if (!name) throw new ApiError('badName')
  if (room.players.some((p) => p.name.toLowerCase() === name.toLowerCase())) throw new ApiError('nameTaken')
  return name
}

/** @param {any} raw @param {number} total */
function cleanRoles(raw, total) {
  /** @type {Partial<Record<Role, number>>} */
  const roles = {}
  let sum = 0
  for (const r of ROLES) {
    const n = Number(raw?.[r] ?? 0)
    if (!Number.isInteger(n) || n < 0) throw new ApiError('badRoles')
    if (n) roles[r] = n
    sum += n
  }
  const wolves = roles.werewolf ?? 0
  if (total < MIN_PLAYERS) throw new ApiError('needPlayers')
  if (sum !== total || wolves < 1 || wolves * 2 >= total) throw new ApiError('badRoles')
  return roles
}

/* ---------------- Aturan game ---------------- */

/** @param {Room} room @returns {Winner | null} */
export function winnerOf(room) {
  if (room.phase !== 'play' || room.pendingHunter) return null
  if (room.players.some((p) => p.role === 'jester' && p.cause === 'vote')) return 'jester'
  const alive = room.players.filter((p) => p.alive)
  const wolves = alive.filter((p) => p.role === 'werewolf').length
  if (wolves === 0) return 'village'
  return wolves >= alive.length - wolves ? 'wolves' : null
}

/** @param {Room} room */
function remember(room) {
  const { history, content: _content, hostKey: _hostKey, ...rest } = room
  room.history = [...history, JSON.stringify(rest)].slice(-MAX_HISTORY)
}

/** Ambil cerita berikutnya dari kumpulan, berputar kalau habis. @param {Room} room @param {'opening'|'nights'|'deaths'|'calm'|'votes'|'noVote'} pool @param {string} [name] @returns {Bi} */
function take(room, pool, name = '') {
  const list = room.content[pool]
  const at = room.used[pool] ?? 0
  room.used[pool] = at + 1
  const item = list[at % list.length]
  const fill = (/** @type {string} */ s) => s.replaceAll('{name}', name)
  return { text: fill(item.text), translation: fill(item.translation) }
}

/**
 * Kalimat penegas yang mendahului cerita lucu, supaya semua tahu pasti apa yang terjadi.
 * Ditulis di sini, bukan oleh AI. Urutan: [English, Indonesia].
 * @type {Record<'death' | 'vote' | 'shot' | 'calm' | 'noVote', [string, string]>}
 */
const FACTS = {
  death: ['We lost {name} last night. {name} is a ghost now.', 'Kita kehilangan {name} tadi malam. {name} sekarang jadi arwah.'],
  vote: ['The village sent {name} away. {name} is a ghost now.', 'Warga mengeluarkan {name} dari desa. {name} sekarang jadi arwah.'],
  shot: ['The Hunter took {name} along. {name} is a ghost now too.', 'Hunter mengajak {name} ikut pergi. {name} sekarang jadi arwah juga.'],
  calm: ['Everyone is safe!', 'Semua orang selamat!'],
  noVote: ['Nobody left the village today.', 'Tidak ada yang keluar dari desa hari ini.'],
}

/** @param {Room} room @param {keyof typeof FACTS} kind */
function fact(room, kind, name = '') {
  const [en, id] = FACTS[kind].map((s) => s.replaceAll('{name}', name))
  /** @type {'safe' | 'ghost'} */
  const mark = name ? 'ghost' : 'safe'
  return room.config.target === 'id' ? { text: id, translation: en, fact: mark } : { text: en, translation: id, fact: mark }
}

/** Arwah bergiliran membaca; arwah baru hanya dipilih kalau belum ada arwah lain. @param {Room} room @param {string} kind @param {Bi[]} items */
function tell(room, kind, items) {
  const ghosts = room.players.filter((p) => !p.alive && p.phone)
  const older = ghosts.filter((p) => !p.fresh)
  const pool = older.length ? older : ghosts
  room.story = { kind, items, reader: pool.length ? pool[room.reads % pool.length].id : null }
  if (pool.length) room.reads++
}

/** @param {Room} room @param {unknown} id @param {Player['cause']} cause */
function kill(room, id, cause) {
  const p = room.players.find((x) => x.id === id)
  if (!p || !p.alive) throw new ApiError('badRequest')
  p.alive = false
  p.cause = cause
  p.diedRound = room.round
  p.fresh = true
  if (p.role === 'hunter' && cause !== 'host') room.pendingHunter = p.id
  return p
}

/** Kabar pagi, disusun dari semua korban malam ini (termasuk yang ditandai lewat daftar pemain). @param {Room} room */
function morningNews(room) {
  const items = room.players
    .filter((p) => p.fresh && !p.alive)
    .flatMap((p) => (p.cause === 'shot' ? [fact(room, 'shot', p.name)] : [fact(room, 'death', p.name), take(room, 'deaths', p.name)]))
  if (items.length) tell(room, 'death', items)
  else tell(room, 'calm', [fact(room, 'calm'), take(room, 'calm')])
}

/** @param {Room} room @param {Player} p */
function voteNews(room, p) {
  tell(room, 'vote', [fact(room, 'vote', p.name), take(room, 'votes', p.name)])
}

/** @param {Room} room */
function settle(room) {
  for (const p of room.players) p.fresh = false
}

/** @param {Room} room @param {string[]} times */
function need(room, ...times) {
  if (room.phase !== 'play' || !times.includes(room.time)) throw new ApiError('outdated', 409)
}

/** @param {unknown} seconds */
const endsAt = (seconds) => {
  const s = Number(seconds)
  return s > 0 ? Date.now() + Math.min(s, 3600) * 1000 : 0
}

/** Semua tombol host. @type {Record<string, (room: Room, body: any) => void>} */
const HOST_ACTIONS = {
  content(room, body) {
    room.content = cleanContent(body.content)
  },
  add(room, body) {
    if (room.phase !== 'lobby') throw new ApiError('started')
    if (room.players.length >= MAX_PLAYERS) throw new ApiError('roomFull')
    room.players.push(newPlayer(cleanName(room, body.name), false))
    room.config.max = Math.max(room.config.max, room.players.length)
  },
  kick(room, body) {
    if (room.phase !== 'lobby') throw new ApiError('started')
    room.players = room.players.filter((p) => p.id !== body.id)
  },
  deal(room, body) {
    if (room.phase !== 'lobby') throw new ApiError('outdated', 409)
    const roles = cleanRoles(body.roles, room.players.length)
    const deck = shuffle(ROLES.flatMap((r) => /** @type {Role[]} */ (Array(roles[r] ?? 0).fill(r))))
    room.players.forEach((p, i) => {
      p.role = deck[i]
    })
    Object.assign(room, { roles, phase: 'play', time: 'cards', round: 0, history: [] })
    room.games = (room.games ?? 0) + 1
    tell(room, 'opening', [take(room, 'opening')])
  },
  night(room) {
    need(room, 'cards', 'day', 'dusk')
    if (room.pendingHunter) throw new ApiError('hunterFirst')
    remember(room)
    settle(room)
    room.round++
    room.time = 'night'
    room.timerEndsAt = 0
    tell(room, 'night', [take(room, 'nights')])
  },
  morning(room, body) {
    need(room, 'night')
    const ids = [...new Set(Array.isArray(body.dead) ? body.dead : [])]
    remember(room)
    room.time = 'dawn'
    for (const id of ids) kill(room, id, 'night')
    // Yang ditandai lewat daftar pemain selama malam ikut dihitung.
    const hunter = room.players.find((p) => p.fresh && !p.alive && p.role === 'hunter')
    if (hunter) room.pendingHunter = hunter.id
    morningNews(room)
  },
  day(room, body) {
    need(room, 'dawn')
    remember(room)
    settle(room)
    room.time = 'day'
    // Kabar pagi tetap bisa dibaca pemain selama diskusi.
    room.news = room.story
    room.story = null
    room.timerEndsAt = endsAt(body.seconds)
  },
  timer(room, body) {
    need(room, 'day')
    room.timerEndsAt = endsAt(body.seconds)
  },
  vote(room, body) {
    need(room, 'day')
    if (room.pendingHunter) throw new ApiError('hunterFirst')
    remember(room)
    // Host menandai lewat daftar pemain, lalu menekan "Tidak ada yang keluar": anggap itu hasil voting.
    const marked = body.id ? undefined : room.players.find((p) => p.fresh && p.cause === 'host')
    settle(room)
    room.time = 'dusk'
    room.timerEndsAt = 0
    if (marked) marked.alive = true
    const out = marked?.id ?? body.id
    if (out) voteNews(room, kill(room, out, 'vote'))
    else tell(room, 'noVote', [fact(room, 'noVote'), take(room, 'noVote')])
  },
  shot(room, body) {
    if (room.phase !== 'play' || !room.pendingHunter) throw new ApiError('outdated', 409)
    remember(room)
    room.pendingHunter = null
    if (body.id) {
      const line = fact(room, 'shot', kill(room, body.id, 'shot').name)
      if (room.story) room.story.items.push(line)
      else tell(room, 'death', [line])
    }
  },
  mark(room, body) {
    if (room.phase !== 'play') throw new ApiError('outdated', 409)
    const p = room.players.find((x) => x.id === body.id)
    if (!p) throw new ApiError('badRequest')
    remember(room)
    if (p.alive) {
      if (room.time === 'night') {
        // Korban malam ini: dirahasiakan sampai kabar pagi, dan Hunter baru beraksi saat itu.
        Object.assign(p, { alive: false, cause: 'night', diedRound: room.round, fresh: true })
      } else if (room.time === 'dawn') {
        kill(room, p.id, 'night')
        morningNews(room)
      } else if (room.time === 'dusk' && room.story?.kind === 'noVote') {
        voteNews(room, kill(room, p.id, 'vote'))
      } else {
        kill(room, p.id, 'host')
        p.fresh = room.time === 'day'
      }
    } else {
      const wasNews = p.fresh && room.time === 'dawn'
      Object.assign(p, { alive: true, cause: '', diedRound: 0, fresh: false })
      if (room.pendingHunter === p.id) room.pendingHunter = null
      if (wasNews) morningNews(room)
    }
  },
  potion(room, body) {
    if (body.potion !== 'heal' && body.potion !== 'poison') throw new ApiError('badRequest')
    const potion = /** @type {'heal' | 'poison'} */ (body.potion)
    room.potions[potion] = !room.potions[potion]
  },
  finish(room, body) {
    if (room.phase !== 'play') throw new ApiError('outdated', 409)
    if (!['village', 'wolves', 'jester'].includes(body.winner)) throw new ApiError('badRequest')
    remember(room)
    settle(room)
    const winner = /** @type {Winner} */ (body.winner)
    Object.assign(room, { phase: 'over', winner, timerEndsAt: 0, pendingHunter: null })
    tell(room, 'ending', [room.content.endings[winner]])
  },
  undo(room) {
    const last = room.history.pop()
    if (!last) throw new ApiError('outdated', 409)
    const { rev: _rev, ...old } = JSON.parse(last)
    Object.assign(room, old)
  },
  again(room) {
    for (const p of room.players) Object.assign(p, { role: null, alive: true, cause: '', diedRound: 0, fresh: false })
    Object.assign(room, freshGame())
  },
}

/** @param {string} name @param {boolean} phone @returns {Player} */
const newPlayer = (name, phone) => ({
  id: randomBytes(4).toString('hex'),
  key: secret(),
  name,
  phone,
  role: null,
  alive: true,
  diedRound: 0,
  cause: '',
  fresh: false,
})

const freshGame = () => ({
  phase: /** @type {const} */ ('lobby'),
  time: /** @type {const} */ ('cards'),
  round: 0,
  roles: {},
  story: null,
  news: null,
  reads: 0,
  timerEndsAt: 0,
  pendingHunter: null,
  potions: { heal: false, poison: false },
  winner: null,
  history: [],
})

/* ---------------- Yang boleh dilihat tiap layar ---------------- */

/** @param {Room} room */
function publicView(room) {
  const over = room.phase === 'over'
  const ending = over && room.story ? room.story.items : null
  return {
    rev: room.rev,
    now: Date.now(),
    code: room.code,
    config: room.config,
    phase: room.phase,
    time: room.time,
    round: room.round,
    /** Permainan ke berapa di ruang ini; dipakai untuk mengganti kostum Villager. */
    games: room.games ?? 0,
    roles: room.roles,
    timerEndsAt: room.timerEndsAt,
    winner: room.winner,
    ending,
    players: room.players.map((p) => {
      // Korban malam ini baru diumumkan setelah ceritanya dibacakan.
      const secretDeath = p.fresh && (room.time === 'night' || room.time === 'dawn')
      const alive = p.alive || secretDeath
      return {
        name: p.name,
        alive,
        role: over || (!alive && room.config.reveal) ? p.role : null,
      }
    }),
  }
}

/** Teks bantuan untuk pemain yang masih bermain. Malam hari kosong, supaya tidak ada alasan membuka mata. @param {Room} room @returns {Story | null} */
function subtitles(room) {
  if (room.phase !== 'play' || room.time === 'night') return null
  if (room.time !== 'day' || !room.news) return room.story
  return { ...room.news, items: [...room.news.items, ...(room.story?.items ?? [])] }
}

/** @param {Room} room @param {Player} me */
function playerView(room, me) {
  // Korban malam ini baru tahu saat pagi; dia masih bisa dipanggil malam ini.
  const ghost = !me.alive && !(me.fresh && room.time === 'night')
  const story = ghost ? room.story : subtitles(room)
  return {
    ...publicView(room),
    me: {
      name: me.name,
      role: me.role,
      alive: !ghost,
      mates:
        me.role === 'werewolf' ? room.players.filter((p) => p.role === 'werewolf' && p !== me).map((p) => p.name) : [],
      lines: me.role ? room.content.lines[me.role] : [],
    },
    story: story && { kind: story.kind, items: story.items },
    reading: ghost && room.story?.reader === me.id,
    reader: ghost ? (room.players.find((p) => p.id === room.story?.reader)?.name ?? null) : null,
  }
}

/** @param {Room} room */
function hostView(room) {
  return {
    ...publicView(room),
    players: room.players.map(({ key: _key, ...p }) => p),
    story: room.story && { kind: room.story.kind, items: room.story.items },
    reader: room.players.find((p) => p.id === room.story?.reader)?.name ?? null,
    pendingHunter: room.pendingHunter,
    potions: room.potions,
    suggestion: winnerOf(room),
    canUndo: room.history.length > 0,
  }
}

/* ---------------- Pintu masuk ---------------- */

/** @param {import('./store.js').Store} store @param {string} code @returns {Promise<Room>} */
async function load(store, code) {
  if (!/^\d{4}$/.test(code)) throw new ApiError('roomNotFound', 404)
  const room = await store.get(code)
  if (!room) throw new ApiError('roomNotFound', 404)
  return room
}

/** Ubah ruang dengan aman; diulang kalau ada yang menulis lebih dulu. @param {import('./store.js').Store} store @param {string} code @param {(room: Room) => any} change */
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

/** @param {import('./store.js').Store} store @param {any} body */
async function create(store, body) {
  const max = Math.min(MAX_PLAYERS, Math.max(MIN_PLAYERS, Math.round(Number(body.config?.max)) || MIN_PLAYERS))
  /** @type {Room} */
  const room = {
    rev: 1,
    code: '',
    hostKey: secret(),
    config: {
      target: body.config?.target === 'id' ? 'id' : 'en',
      level: str(body.config?.level, 20) || 'beginner',
      max,
      reveal: body.config?.reveal !== false,
    },
    content: cleanContent(body.content),
    players: [],
    used: {},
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
      if (r.phase !== 'lobby') throw new ApiError('started')
      if (r.players.length >= r.config.max) throw new ApiError('roomFull')
      const p = newPlayer(cleanName(r, body.name), true)
      r.players.push(p)
      return p
    })
    return { id: result.id, key: result.key, view: playerView(room, result) }
  }

  const isHost = (/** @type {Room} */ r) => {
    if (!body.hostKey || body.hostKey !== r.hostKey) throw new ApiError('forbidden', 403)
  }
  const whoAmI = (/** @type {Room} */ r) => {
    const p = r.players.find((x) => x.id === body.id && x.key === body.key)
    if (!p) throw new ApiError('removed', 403)
    return p
  }

  if (action === 'view') {
    const room = await load(store, code)
    if (body.role === 'host') isHost(room)
    const me = body.role === 'player' ? whoAmI(room) : null
    if (body.since === room.rev) return { unchanged: true, now: Date.now() }
    return { view: body.role === 'host' ? hostView(room) : me ? playerView(room, me) : publicView(room) }
  }

  if (action === 'leave') {
    await update(store, code, (r) => {
      const me = whoAmI(r)
      if (r.phase === 'lobby') r.players = r.players.filter((p) => p !== me)
    })
    return { ok: true }
  }

  if (action === 'close') {
    isHost(await load(store, code))
    await store.del(code)
    return { ok: true }
  }

  if (!Object.hasOwn(HOST_ACTIONS, action)) throw new ApiError('badRequest')
  const { room } = await update(store, code, (r) => {
    isHost(r)
    // Host menekan tombol saat layarnya sudah usang (mis. klik dua kali).
    if (typeof body.rev === 'number' && body.rev !== r.rev && !['content', 'add', 'kick', 'potion'].includes(action)) {
      if (r.phase !== 'lobby') throw new ApiError('outdated', 409)
    }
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
    console.error('[werewolf]', err)
    return reply({ error: 'server' }, 500)
  }
}
