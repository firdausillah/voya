import type { Level, TargetLang } from '../island-hopping/types'
import type { Bi } from '../change-course/types'

export type { Bi }

/** Satu kartu pakar untuk satu giliran di kursi panas. */
export interface ExpertCard {
  /** Penanda untuk ingatan "sudah pernah keluar". */
  id: string
  /** Gelar pakar, misalnya "Professor of Pillow Science". */
  title: Bi
  /** Hasil penelitian sebagai pegangan pakar. Kosong kalau kartu dibuat tanpa AI. */
  findings: Bi[]
  /** Contoh pertanyaan untuk pembawa acara. */
  hostQuestions: Bi[]
}

export interface SeatConfig {
  target: TargetLang
  level: Level
  /** Durasi satu giliran, dari pembawa acara sampai tanya penonton. */
  minutes: number
}
