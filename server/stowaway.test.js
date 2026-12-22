// @ts-nocheck: berkas uji, dijalankan dengan `npm test`.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { handle, maxStowaways } from './stowaway.js'
import { memoryStore, storeFromEnv } from './store.js'

const bi = (text) => ({ text, translation: `${text}-tr` })
const PAIRS = [{ id: 'bank:coffee', a: bi('COFFEE'), b: bi('TEA'), hints: [bi('hot'), bi('cup')] }]

/** Ruang uji: moderator, pemain, dan jalan pintas untuk melihat isi penyimpanan. */
async function setup(players, config = {}) {
  const store = memoryStore()
  const raw = async (body) => {
    const res = await handle(store, new Request('http://x/', { method: 'POST', body: JSON.stringify(body) }))
    return res.json()
  }
  const ok = async (body) => {
    const data = await raw(body)
    assert.equal(data.error, undefined, `${body.action}: ${data.error}`)
    return data
  }
  const made = await ok({ action: 'create', config, pairs: PAIRS })
  const code = made.view.code
  const people = await Promise.all(
    Array.from({ length: players }, (_, i) => ok({ action: 'join', code, name: `P${i}` })),
  )
  const auth = { code, hostKey: made.key }
  const room = () => store.get(code)
  const host = async (action, data = {}) => (await ok({ ...auth, step: (await room()).step, ...data, action })).view
  const hostRaw = async (action, data = {}) => raw({ ...auth, step: (await room()).step, ...data, action })
  const view = async (p) => (await ok({ action: 'view', role: 'player', code, id: p.id, key: p.key })).view
  const cast = async (p, target, ballot) =>
    raw({ action: 'cast', code, id: p.id, key: p.key, target, ballot: ballot ?? (await room()).ballot })
  const startVote = async () => {
    await host('talk')
    await host('vote')
  }
  /** Semua yang hidup memilih `target`; target memilih orang lain. */
  const allVote = async (target) => {
    const alive = (await room()).players.filter((p) => p.alive)
    const other = alive.find((p) => p.id !== target)
    await Promise.all(alive.map((p) => cast(p, p.id === target ? other.id : target)))
  }
  const find = async (stowaway) => (await room()).players.filter((p) => p.alive && p.stowaway === stowaway)
  return { store, raw, ok, code, people, auth, room, host, hostRaw, view, cast, startVote, allVote, find }
}

test('batas jumlah penyusup', () => {
  assert.deepEqual([4, 6, 7, 9, 10, 12].map(maxStowaways), [1, 1, 2, 2, 3, 3])
})

test('susunan yang tidak sah ditolak', async () => {
  const three = await setup(3)
  assert.equal((await three.hostRaw('deal', { stowaways: 1 })).error, 'needPlayers')
  const g = await setup(6)
  for (const n of [0, 2, 1.5, -1, 'x', undefined]) assert.equal((await g.hostRaw('deal', { stowaways: n })).error, 'badCount')
})

test('kata dan penyusup tidak bocor selama permainan berjalan', async () => {
  const g = await setup(7)
  await g.host('deal', { stowaways: 2 })
  const { word, players } = await g.room()
  assert.equal(players.filter((p) => p.stowaway).length, 2)

  const check = async (stage) => {
    const hostSees = JSON.stringify((await g.ok({ ...g.auth, action: 'view', role: 'host' })).view)
    const publicSees = JSON.stringify((await g.ok({ action: 'view', code: g.code })).view)
    for (const s of [hostSees, publicSees]) assert(!/COFFEE|TEA|coffee/.test(s), `${stage}: kata bocor`)
    for (const p of g.people) {
      const secret = (await g.room()).players.find((x) => x.id === p.id)
      const v = await g.view(p)
      const mine = secret.stowaway ? word.stowaway.text : word.crew.text
      const other = secret.stowaway ? word.crew.text : word.stowaway.text
      assert.equal(v.me.word.text, mine)
      const text = JSON.stringify(v)
      assert(!text.includes(other), `${stage}: kata lain bocor`)
      for (const field of ['"key":', '"hostKey":', '"vote":']) assert(!text.includes(field), `${stage}: ${field} bocor`)
      for (const q of v.players) if (q.alive) assert.equal(q.stowaway, null, `${stage}: penyusup bocor`)
      assert(!('stowaway' in v.me), 'penyusup tidak boleh tahu perannya')
    }
  }
  await check('clue')
  await g.startVote()
  await g.cast(g.people[0], g.people[1].id)
  await check('vote')
  await g.allVote((await g.find(false))[0].id)
  await check('reveal')
})

test('bukan host dan bukan pemiliknya ditolak', async () => {
  const g = await setup(4)
  assert.equal((await g.raw({ code: g.code, action: 'deal', stowaways: 1 })).error, 'forbidden')
  assert.equal((await g.raw({ code: g.code, action: 'view', role: 'host', hostKey: 'x' })).error, 'forbidden')
  const [a, b] = g.people
  assert.equal((await g.raw({ code: g.code, action: 'view', role: 'player', id: a.id, key: b.key })).error, 'removed')
  assert.equal((await g.raw({ code: g.code, action: 'end' })).error, 'forbidden')
})

test('12 pemain memilih bersamaan: semua suara terhitung sekali', async () => {
  const g = await setup(12)
  await g.host('deal', { stowaways: 1 })
  await g.startVote()
  const target = (await g.find(false))[0].id
  await g.allVote(target)
  const { result, time } = await g.room()
  assert.equal(time, 'reveal')
  assert.equal(result.id, target)
  assert.equal(result.tally[target], 11)
  assert.equal(Object.values(result.tally).reduce((a, b) => a + b), 12)
})

test('suara ganda, diri sendiri, terlambat, dan dari yang sudah keluar ditolak', async () => {
  const g = await setup(6)
  await g.host('deal', { stowaways: 1 })
  const [a, b, c] = g.people
  assert.equal((await g.cast(a, b.id)).error, 'voteClosed')
  await g.startVote()
  const first = (await g.room()).ballot
  assert.equal((await g.cast(a, a.id)).error, 'badRequest')
  assert.equal((await g.cast(a, 'zzz')).error, 'badRequest')
  assert.equal((await g.cast(a, b.id)).error, undefined)
  assert.equal((await g.cast(a, c.id)).error, 'alreadyVoted')
  await g.host('close')
  assert.equal((await g.cast(c, b.id)).error, 'voteClosed')

  // b keluar: tidak bisa memilih atau dipilih lagi.
  const r = await g.room()
  if (r.time === 'reveal') {
    await g.host('round')
    await g.startVote()
    assert.equal((await g.cast(b, a.id)).error, 'cannotVote')
    assert.equal((await g.cast(a, b.id)).error, 'badRequest')
    assert.equal((await g.cast(c, a.id, first)).error, 'voteClosed')
  }
})

test('seri: voting ulang sekali di antara yang seri, lalu tidak ada yang keluar', async () => {
  const g = await setup(4)
  await g.host('deal', { stowaways: 1 })
  await g.startVote()
  const [a, b, c, d] = g.people
  const tie = async () => {
    await g.cast(a, b.id)
    await g.cast(b, a.id)
    await g.cast(c, a.id)
    await g.cast(d, b.id)
  }
  await tie()
  let r = await g.room()
  assert.equal(r.time, 'tie')
  assert.deepEqual([...r.candidates].sort(), [a.id, b.id].sort())
  await g.host('revote')
  assert.equal((await g.cast(a, c.id)).error, 'badRequest')
  await tie()
  r = await g.room()
  assert.equal(r.time, 'reveal')
  assert.equal(r.result.kind, 'none')
  assert.equal(r.players.filter((p) => p.alive).length, 4)
  await g.host('round')
  assert.equal((await g.room()).round, 2)
})

test('voting ditutup tanpa suara: tidak ada yang keluar', async () => {
  const g = await setup(4)
  await g.host('deal', { stowaways: 1 })
  await g.startVote()
  await g.host('close')
  assert.equal((await g.room()).result.kind, 'none')
})

for (const right of [true, false]) {
  test(`penyusup terakhir tertangkap, tebakan ${right ? 'benar' : 'salah'}`, async () => {
    const g = await setup(5)
    await g.host('deal', { stowaways: 1 })
    await g.startVote()
    await g.allVote((await g.find(true))[0].id)
    assert.equal((await g.room()).time, 'guess')
    assert.equal((await g.hostRaw('judge', { right })).error, 'badRequest', 'kata harus dibuka dulu')
    const { word } = await g.room()
    const before = (await g.ok({ action: 'view', code: g.code })).view
    assert.equal(before.crewWord, null)
    assert.equal((await g.host('open')).crewWord.text, word.crew.text)
    const end = await g.host('judge', { right })
    assert.equal(end.winner, right ? 'stowaways' : 'crew')
    assert.equal(end.stowawayWord.text, word.stowaway.text)
  })
}

test('penyusup menang saat jumlahnya sama dengan awak', async () => {
  const g = await setup(4)
  await g.host('deal', { stowaways: 1 })
  for (let i = 0; i < 2; i++) {
    assert.equal((await g.room()).phase, 'play')
    await g.startVote()
    await g.allVote((await g.find(false))[0].id)
    if (i === 0) await g.host('round')
  }
  const r = await g.room()
  assert.equal(r.phase, 'over')
  assert.equal(r.winner, 'stowaways')
})

test('dua penyusup: yang pertama tertangkap, permainan lanjut', async () => {
  const g = await setup(7)
  await g.host('deal', { stowaways: 2 })
  await g.startVote()
  await g.allVote((await g.find(true))[0].id)
  assert.equal((await g.room()).time, 'reveal')
})

test('klik ganda dari layar usang ditolak', async () => {
  const g = await setup(4)
  await g.host('deal', { stowaways: 1 })
  const { step } = await g.room()
  await g.host('next')
  assert.equal((await g.raw({ ...g.auth, action: 'next', step })).error, 'outdated')
})

test('pemain pulang: giliran, voting, dan pemenang tetap benar', async () => {
  const g = await setup(6)
  await g.host('deal', { stowaways: 1 })
  await g.host('next')
  let r = await g.room()
  const speaker = r.order[1]
  const past = r.order[0]
  const isCrew = !r.players.find((p) => p.id === past).stowaway
  const v = await g.host('remove', { target: past })
  if (isCrew) assert.equal(v.speaker, speaker, 'giliran tidak boleh meloncat')
  else assert.equal(v.winner, 'crew')

  const h = await setup(6)
  await h.host('deal', { stowaways: 1 })
  await h.startVote()
  await h.cast(h.people[0], h.people[1].id)
  const gone = (await h.find(false))[0].id
  await h.host('remove', { target: gone })
  r = await h.room()
  assert.equal(r.time, 'talk')
  assert(r.players.every((p) => p.vote === null))
  const key = h.people.find((p) => p.id === gone)
  assert.equal((await h.raw({ action: 'view', role: 'player', code: h.code, id: key.id, key: key.key })).error, 'removed')
  assert.equal((await h.host('remove', { target: (await h.find(true))[0].id })).winner, 'crew')
})

test('main lagi: rahasia lama hilang, yang pulang tidak ikut', async () => {
  const g = await setup(5)
  await g.host('deal', { stowaways: 1 })
  await g.host('remove', { target: (await g.find(false))[0].id })
  await g.host('stop')
  const lobby = await g.host('again', { pairs: PAIRS })
  assert.equal(lobby.phase, 'lobby')
  assert.equal(lobby.players.length, 4)
  assert.equal(lobby.crewWord, null)
  assert(lobby.players.every((p) => p.stowaway === null && p.alive))
  await g.host('deal', { stowaways: 1 })
})

test('ruang penuh, nama kembar, dan masuk setelah mulai ditolak', async () => {
  const g = await setup(4, { max: 5 })
  assert.equal((await g.raw({ action: 'join', code: g.code, name: 'p0' })).error, 'nameTaken')
  await g.ok({ action: 'join', code: g.code, name: 'Lima' })
  assert.equal((await g.raw({ action: 'join', code: g.code, name: 'Enam' })).error, 'roomFull')
  await g.host('deal', { stowaways: 1 })
  assert.equal((await g.raw({ action: 'join', code: g.code, name: 'Telat' })).error, 'started')
})

test('kunci database tiap game terpisah', async () => {
  const keys = []
  const real = globalThis.fetch
  globalThis.fetch = async (_url, init) => {
    keys.push(JSON.parse(init.body)[1])
    return Response.json({ result: null })
  }
  try {
    const env = { KV_REST_API_URL: 'http://x', KV_REST_API_TOKEN: 't' }
    await storeFromEnv(env).get('1234')
    await storeFromEnv(env, 'stowaway').get('1234')
  } finally {
    globalThis.fetch = real
  }
  assert.deepEqual(keys, ['voya:werewolf:1234', 'voya:stowaway:1234'])
})
