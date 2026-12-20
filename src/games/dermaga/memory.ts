import { pickFresh, seenMemory } from '../../lib/seenMemory'
import type { Question, QuestionKind } from './types'

export { seenTexts } from '../../lib/seenMemory'

/** Ingatan pertanyaan Dermaga yang sudah pernah keluar di browser ini. */
const memory = seenMemory('voya:dermaga:seen')

export const loadSeen = memory.load
export const rememberSeen = memory.remember
export const forgetSeen = memory.forget
export const resetSeen = memory.reset

/**
 * Pilih satu pertanyaan dari bank: belum pernah keluar, belum dipakai di sesi ini,
 * dan jenisnya berbeda dari pertanyaan sebelumnya kalau bisa.
 * Kalau semua sudah pernah keluar, mulai dari awal lagi (`wrapped`).
 */
export function pickQuestion(
  pool: Question[],
  seen: ReadonlySet<string>,
  used: ReadonlySet<string>,
  lastKind?: QuestionKind,
  random: () => number = Math.random,
): { question: Question | null; wrapped: boolean } {
  const { item, wrapped } = pickFresh(pool, seen, used, (q) => q.kind !== lastKind, random)
  return { question: item, wrapped }
}
