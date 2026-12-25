// Aturan susunan role, dijalankan dengan `npm test`.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { MAX_PLAYERS, MIN_PLAYERS, SPECIALS, roleWarnings, rolesValid, suggestRoles } from './roles.ts'

const total = (roles) => Object.values(roles).reduce((a, b) => a + b, 0)
const everyCustom = Array.from({ length: 2 ** SPECIALS.length }, (_, bits) => SPECIALS.filter((_, i) => bits & (1 << i)))

test('Dasar dan Lengkap selalu sah dan tanpa peringatan', () => {
  for (let n = MIN_PLAYERS; n <= MAX_PLAYERS; n++) {
    for (const set of ['basic', 'full']) {
      const roles = suggestRoles(n, set)
      assert.ok(rolesValid(roles, n), `${set} ${n}`)
      assert.deepEqual(roleWarnings(roles, n), [], `${set} ${n}`)
    }
  }
  assert.equal(suggestRoles(7, 'full').witch, undefined)
  assert.equal(suggestRoles(8, 'full').witch, 1)
})

test('Atur sendiri: semua kombinasi pas dengan jumlah pemain; yang tidak sah selalu diberi tahu', () => {
  for (let n = MIN_PLAYERS; n <= MAX_PLAYERS; n++) {
    for (const picked of everyCustom) {
      const roles = suggestRoles(n, 'custom', picked)
      assert.equal(total(roles), n)
      for (const id of SPECIALS) assert.equal(roles[id] ?? 0, picked.includes(id) ? 1 : 0)
      assert.equal(rolesValid(roles, n), !roleWarnings(roles, n).includes('tooMany'), `${n}: ${picked}`)
    }
  }
})

test('peringatan muncul di susunan yang berat sebelah', () => {
  const warn = (n, ...picked) => roleWarnings(suggestRoles(n, 'custom', picked), n)
  assert.deepEqual(warn(5, ...SPECIALS), ['tooMany'])
  assert.deepEqual(warn(6, ...SPECIALS), ['fewVillagers', 'earlyJester'])
  assert.deepEqual(warn(6, 'jester'), ['earlyJester'])
  assert.deepEqual(warn(7, 'jester', 'witch'), [])
  assert.deepEqual(warn(5, 'seer', 'witch', 'hunter'), ['fewVillagers'])
})
