import type { Bi } from '../change-course/types'
import type { Level, TargetLang } from '../island-hopping/types'

export type { Bi }

/** Bentuk data dari server/stowaway.js. Kalau salah satu berubah, ubah juga yang lain. */

export interface WordPair {
  id: string
  a: Bi
  b: Bi
  /** Kata bantu yang cocok untuk kedua kata. */
  hints: Bi[]
}

export type Winner = 'crew' | 'stowaways' | 'stopped'
export type RoundTime = 'clue' | 'talk' | 'vote' | 'tie' | 'reveal' | 'guess'

export interface SeatPlayer {
  id: string
  name: string
  alive: boolean
  /** Dikeluarkan moderator karena pulang atau HP-nya mati. */
  gone: boolean
  voted: boolean
  /** null selama masih rahasia. */
  stowaway: boolean | null
}

export interface PublicView {
  rev: number
  now: number
  code: string
  config: { target: TargetLang; level: Level; max: number; minutes: number }
  phase: 'lobby' | 'play' | 'over'
  time: RoundTime
  round: number
  step: number
  stowaways: number
  timerEndsAt: number
  speaker: string | null
  lastSpeaker: boolean
  ballot: number
  candidates: string[] | null
  result: { kind: 'out' | 'tie' | 'none'; id: string | null; tally: Record<string, number> } | null
  winner: Winner | null
  crewWord: Bi | null
  stowawayWord: Bi | null
  wordId: string | null
  players: SeatPlayer[]
}

export interface PlayerView extends PublicView {
  me: { id: string; word: Bi | null; hints: Bi[] }
}

export interface HostView extends PublicView {
  /** Pasangan kata yang belum dipakai di ruang ini. */
  pairsLeft: number
}

export interface StowConfig {
  target: TargetLang
  level: Level
  players: number
  /** Durasi diskusi. */
  minutes: number
}

export const MIN_PLAYERS = 4
export const MAX_PLAYERS = 12

/** Sama dengan maxStowaways di server/stowaway.js. */
export const maxStowaways = (players: number) => Math.max(1, Math.floor((players - 1) / 3))
