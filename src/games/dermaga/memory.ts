import type { Question, QuestionKind } from './types'

/**
 * Ingatan pertanyaan yang sudah pernah keluar. Disimpan di browser moderator,
 * isinya hanya penanda pertanyaan, tanpa data pemain.
 */
const SEEN_KEY = 'voya:dermaga:seen'
/** Cukup untuk berbulan-bulan sesi; yang paling lama dibuang lebih dulu. */
const MAX_SEEN = 500

export function loadSeen(): string[] {
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(SEEN_KEY) ?? '[]')
    return Array.isArray(raw) ? raw.filter((x): x is string => typeof x === 'string') : []
  } catch {
    return []
  }
}

export function rememberSeen(id: string) {
  const seen = loadSeen().filter((s) => s !== id)
  seen.push(id)
  localStorage.setItem(SEEN_KEY, JSON.stringify(seen.slice(-MAX_SEEN)))
}

/** Lupakan sebagian penanda, misalnya saat bank satu level sudah habis terpakai. */
export function forgetSeen(ids: string[]) {
  const drop = new Set(ids)
  localStorage.setItem(SEEN_KEY, JSON.stringify(loadSeen().filter((s) => !drop.has(s))))
}

/** Teks pertanyaan dari penandanya, untuk dikirim ke AI sebagai daftar yang dihindari. */
export function seenTexts(seen: string[]): string[] {
  return seen.map((s) => s.replace(/^(bank|ai):/, ''))
}

export function resetSeen() {
  localStorage.removeItem(SEEN_KEY)
}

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
  const fresh = pool.filter((q) => !used.has(q.id) && !seen.has(q.id))
  const wrapped = fresh.length === 0
  const candidates = wrapped ? pool.filter((q) => !used.has(q.id)) : fresh
  const varied = candidates.filter((q) => q.kind !== lastKind)
  const list = varied.length ? varied : candidates
  if (!list.length) return { question: null, wrapped }
  return { question: list[Math.floor(random() * list.length)], wrapped }
}
