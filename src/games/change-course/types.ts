import type { Level, TargetLang } from '../island-hopping/types'

/** Teks dalam bahasa yang dilatih + terjemahannya. */
export interface Bi {
  text: string
  translation: string
}

/** Satu situasi siap main. Tokoh pertama selalu yang membuka adegan. */
export interface Scene {
  title: Bi
  place: Bi
  /** Masalah yang membuat adegan bergerak. */
  problem: Bi
  roles: Bi[]
  /** Kalimat pembuka untuk tokoh pertama. */
  opening: Bi
  vocab: Bi[]
  /** Ide lanjutan saat pemain buntu. */
  ideas: Bi[]
  /** Kata kunci gambar latar, selalu bahasa Inggris. */
  imageQuery: string
  imagePlace: string
  /** Ilustrasi cadangan kalau tidak ada gambar dari internet. */
  art?: string
}

export interface CourseConfig {
  target: TargetLang
  /** Jumlah pemain di panggung, bukan jumlah peserta kelas. */
  players: number
  level: Level
  timerOn: boolean
  timerMinutes: number
}

export const MIN_PLAYERS = 2
export const MAX_PLAYERS = 6

export const ROLE_LETTERS = ['A', 'B', 'C', 'D', 'E', 'F']
