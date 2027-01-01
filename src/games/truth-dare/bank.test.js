// Kartu Truth or Dare siap pakai, dijalankan dengan `npm test`.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { bankCards } from './bank.ts'

const LEVELS = ['beginner', 'intermediate', 'advanced']
const KINDS = ['truth', 'dare']
const all = (target) => KINDS.flatMap((k) => LEVELS.flatMap((l) => bankCards(k, target, l)))

test('ada 25 kartu untuk tiap jenis dan level, tanpa kembar', () => {
  for (const k of KINDS) for (const l of LEVELS) assert.equal(bankCards(k, 'en', l).length, 25, `${k} ${l}`)
  assert.equal(new Set(all('en').map((c) => c.text.text)).size, 150)
  assert.equal(new Set(all('id').map((c) => c.text.text)).size, 150)
})

test('tiap kartu punya dua pembuka dan lima kata bantu, lengkap dengan artinya', () => {
  for (const c of [...all('en'), ...all('id')]) {
    assert.equal(c.starters.length, 2, c.id)
    assert.equal(c.words.length, 5, c.id)
    assert.equal(new Set(c.words.map((w) => w.text)).size, 5, `kata kembar: ${c.id}`)
    for (const b of [c.text, ...c.starters, ...c.words]) {
      assert.ok(b.text.trim() && b.translation.trim(), c.id)
      assert.ok(!/[=|]/.test(b.text + b.translation), `salah pisah: ${c.id}`)
      assert.notEqual(b.text, b.translation, `arti sama dengan katanya: ${c.id}`)
    }
  }
})
