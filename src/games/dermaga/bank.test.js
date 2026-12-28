// Kata bantu pertanyaan siap pakai, dijalankan dengan `npm test`.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { bankQuestions } from './bank.ts'
import { WORDS } from './bankWords.ts'

const LEVELS = ['beginner', 'intermediate', 'advanced']

test('tiap pertanyaan punya enam kata bantu lengkap dengan artinya', () => {
  for (const target of ['en', 'id']) {
    for (const q of LEVELS.flatMap((l) => bankQuestions(target, l))) {
      assert.equal(q.words.length, 6, q.id)
      assert.equal(new Set(q.words.map((w) => w.text)).size, 6, `kembar: ${q.id}`)
      for (const w of q.words) assert.ok(w.text && w.translation && !/[=|]/.test(w.text + w.translation), q.id)
    }
  }
})

test('tidak ada kata bantu yang pertanyaannya sudah hilang', () => {
  const ids = LEVELS.flatMap((l) => bankQuestions('en', l)).map((q) => q.text.text)
  assert.deepEqual(Object.keys(WORDS).filter((k) => !ids.includes(k)), [])
})
