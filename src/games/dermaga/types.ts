import type { Level, TargetLang } from '../island-hopping/types'
import type { Bi } from '../change-course/types'

export type { Bi }

/** Jenis pertanyaan, diputar bergantian supaya obrolan tidak monoton. */
export type QuestionKind = 'me' | 'habit' | 'story' | 'choice' | 'imagine' | 'opinion'
export const KINDS: QuestionKind[] = ['me', 'habit', 'story', 'choice', 'imagine', 'opinion']

/** Satu pertanyaan pemantik. */
export interface Question {
  /** Penanda untuk ingatan "sudah pernah keluar". */
  id: string
  kind: QuestionKind
  text: Bi
  /** Pertanyaan lanjutan kalau obrolan cepat habis. */
  followUps: Bi[]
  /** Pembuka jawaban. */
  starter: Bi
  /** Kata bantu untuk bertanya dan menjawab; artinya selalu ditampilkan. */
  words: Bi[]
}

export interface DockConfig {
  target: TargetLang
  level: Level
  rounds: number
  minutes: number
  /** Cerita ulang jawaban pasangan di akhir sesi. */
  retell: boolean
}

export const MIN_ROUNDS = 1
export const MAX_ROUNDS = 10
