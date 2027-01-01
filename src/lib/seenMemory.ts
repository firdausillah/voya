/**
 * Ingatan "sudah pernah keluar" untuk game yang memakai bank konten (Dermaga, Hot Seat, Truth or Dare).
 * Disimpan di browser moderator, isinya hanya penanda konten, tanpa data pemain.
 */
export interface SeenMemory {
  load: () => string[]
  remember: (id: string) => void
  /** Lupakan sebagian penanda, misalnya saat bank satu level sudah habis terpakai. */
  forget: (ids: string[]) => void
  reset: () => void
}

/** Cukup untuk berbulan-bulan sesi; yang paling lama dibuang lebih dulu. */
const MAX_SEEN = 500

export function seenMemory(key: string, max = MAX_SEEN): SeenMemory {
  const load = (): string[] => {
    try {
      const raw: unknown = JSON.parse(localStorage.getItem(key) ?? '[]')
      return Array.isArray(raw) ? raw.filter((x): x is string => typeof x === 'string') : []
    } catch {
      return []
    }
  }
  return {
    load,
    remember: (id) => {
      const seen = load().filter((s) => s !== id)
      seen.push(id)
      localStorage.setItem(key, JSON.stringify(seen.slice(-max)))
    },
    forget: (ids) => {
      const drop = new Set(ids)
      localStorage.setItem(key, JSON.stringify(load().filter((s) => !drop.has(s))))
    },
    reset: () => localStorage.removeItem(key),
  }
}

/** Teks konten dari penandanya, untuk dikirim ke AI sebagai daftar yang dihindari. */
export function seenTexts(seen: string[]): string[] {
  return seen.map((s) => s.replace(/^(bank|ai):/, ''))
}

/**
 * Pilih satu isi bank yang belum pernah keluar dan belum dipakai di sesi ini,
 * diutamakan yang lolos `prefer` kalau ada. Kalau semua sudah pernah keluar,
 * mulai dari awal lagi (`wrapped`), tetap tanpa mengulang yang dipakai di sesi ini.
 */
export function pickFresh<T extends { id: string }>(
  pool: T[],
  seen: ReadonlySet<string>,
  used: ReadonlySet<string>,
  prefer: (item: T) => boolean = () => true,
  random: () => number = Math.random,
): { item: T | null; wrapped: boolean } {
  const fresh = pool.filter((x) => !used.has(x.id) && !seen.has(x.id))
  const wrapped = fresh.length === 0
  const candidates = wrapped ? pool.filter((x) => !used.has(x.id)) : fresh
  const preferred = candidates.filter(prefer)
  const list = preferred.length ? preferred : candidates
  if (!list.length) return { item: null, wrapped }
  return { item: list[Math.floor(random() * list.length)], wrapped }
}
