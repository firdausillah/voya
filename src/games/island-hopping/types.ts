export type Level = 'beginner' | 'intermediate' | 'advanced'

/** Bahasa yang dilatih. Terjemahan selalu memakai bahasa satunya. */
export type TargetLang = 'en' | 'id'

export function supportLang(target: TargetLang): TargetLang {
  return target === 'en' ? 'id' : 'en'
}

export type WordKind = 'concrete' | 'abstract'

export interface WordHint {
  /** Contoh kalimat dalam bahasa yang dilatih. */
  example: string
  /** Terjemahan contoh kalimat. */
  exampleTranslation: string
  /** Pembuka kalimat / pertanyaan pemantik. */
  starters: string[]
}

export interface StoryWord {
  word: string
  translation: string
  kind: WordKind
  partOfSpeech: string
  /** Kata kunci pencarian gambar (kosong untuk kata abstrak). */
  imageQuery: string
  hint: WordHint
}

/** Cerita pembuka + konteks yang terus tampil selama permainan. */
export interface StoryIntro {
  /** 3-4 kalimat pembuka dalam bahasa yang dilatih, diakhiri pancingan terbuka. */
  opening: string
  openingTranslation: string
  /** Tokoh utama, mis. "Lina, a brave princess". */
  hero: string
  /** Latar tempat, mis. "the Kingdom of Eldoria". */
  place: string
  /** Tujuan/masalah, mis. "save the village from a dragon". */
  goal: string
}

export interface ThemeIdea {
  title: string
  /** Judul dalam bahasa pendukung (terjemahan). */
  titleTranslation: string
  description: string
  emoji: string
}

export interface GameConfig {
  target: TargetLang
  players: number
  /** Berapa kali setiap pemain dapat giliran. */
  rounds: number
  level: Level
  timerOn: boolean
  timerMinutes: number
}

export const MIN_WORDS = 8
export const MAX_WORDS = 60
export const ROUND_OPTIONS = [1, 2, 3]

export interface WordPlan {
  /** Putaran yang benar-benar dipakai setelah batas min/maks. */
  rounds: number
  total: number
  /** Putaran terbesar yang masih <= MAX_WORDS. */
  maxRounds: number
  adjusted: 'none' | 'raised' | 'lowered'
}

/** Jumlah kata = pemain × putaran, dijaga di antara MIN_WORDS dan MAX_WORDS. */
export function wordPlan(players: number, requestedRounds: number): WordPlan {
  const p = Math.max(1, players)
  const maxRounds = Math.max(1, Math.floor(MAX_WORDS / p))
  const minRounds = Math.ceil(MIN_WORDS / p)
  let rounds = Math.max(1, requestedRounds)
  let adjusted: WordPlan['adjusted'] = 'none'
  if (rounds < minRounds) {
    rounds = minRounds
    adjusted = 'raised'
  }
  if (rounds > maxRounds) {
    rounds = maxRounds
    adjusted = 'lowered'
  }
  return { rounds, total: p * rounds, maxRounds, adjusted }
}

export const LEVELS: { id: Level; label: string; art: string }[] = [
  { id: 'beginner', label: 'Beginner', art: '/brand/level-beginner.webp' },
  { id: 'intermediate', label: 'Intermediate', art: '/brand/level-intermediate.webp' },
  { id: 'advanced', label: 'Advanced', art: '/brand/level-advanced.webp' },
]
