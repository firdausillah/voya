import type { Level, TargetLang } from '../island-hopping/types'
import type { Bi } from '../change-course/types'

export type { Bi }

export type Kind = 'truth' | 'dare'

/** Satu tantangan berbicara untuk satu orang. */
export interface SpeakCard {
  /** Penanda untuk ingatan "sudah pernah keluar". */
  id: string
  kind: Kind
  text: Bi
  /** Pembuka kalimat. Boleh kosong kalau AI tidak memberikannya. */
  starters: Bi[]
  /** Kata bantu dengan artinya. Boleh kosong kalau AI tidak memberikannya. */
  words: Bi[]
}

export interface TruthDareConfig {
  target: TargetLang
  level: Level
  /** Waktu bicara per kartu. */
  seconds: number
}
