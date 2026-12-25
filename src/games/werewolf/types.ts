import type { Bi } from '../change-course/types'
import type { Level, TargetLang } from '../island-hopping/types'

/** Bentuk data dari server/werewolf.js. Kalau salah satu berubah, ubah juga yang lain. */

export type RoleId = 'werewolf' | 'villager' | 'seer' | 'guardian' | 'hunter' | 'witch' | 'jester'
export type Winner = 'village' | 'wolves' | 'jester'
export type RoleCounts = Partial<Record<RoleId, number>>
export type GameTime = 'cards' | 'night' | 'dawn' | 'day' | 'dusk'

/** Cerita dan contoh kalimat untuk satu permainan. `{name}` diisi server. */
export interface Content {
  opening: Bi[]
  nights: Bi[]
  deaths: Bi[]
  calm: Bi[]
  votes: Bi[]
  noVote: Bi[]
  endings: Record<Winner, Bi>
  lines: Record<RoleId, Bi[]>
}

/** `fact` = kalimat penegas dari server: ada yang jadi arwah, atau semua selamat. */
export type StoryItem = Bi & { fact?: 'ghost' | 'safe' }

export interface Story {
  kind: 'opening' | 'night' | 'death' | 'calm' | 'vote' | 'noVote' | 'ending'
  items: StoryItem[]
}

export interface PublicPlayer {
  name: string
  alive: boolean
  role: RoleId | null
}

export interface PublicView {
  rev: number
  now: number
  code: string
  config: { target: TargetLang; level: Level; max: number; reveal: boolean }
  phase: 'lobby' | 'play' | 'over'
  time: GameTime
  round: number
  games: number
  roles: RoleCounts
  timerEndsAt: number
  winner: Winner | null
  ending: Bi[] | null
  players: PublicPlayer[]
}

export interface PlayerView extends PublicView {
  me: { name: string; role: RoleId | null; alive: boolean; mates: string[]; lines: Bi[] }
  /** Arwah: cerita yang sedang dibacakan. Pemain lain: teks bantuan, selalu kosong saat malam. */
  story: Story | null
  /** Giliran pemain ini membacakan cerita. */
  reading: boolean
  reader: string | null
}

export interface HostPlayer extends PublicPlayer {
  id: string
  /** false = ditambahkan host karena tidak punya HP. */
  phone: boolean
  diedRound: number
  cause: '' | 'night' | 'vote' | 'shot' | 'host'
}

export interface HostView extends PublicView {
  players: HostPlayer[]
  story: Story | null
  reader: string | null
  pendingHunter: string | null
  potions: { heal: boolean; poison: boolean }
  suggestion: Winner | null
  canUndo: boolean
}

/** custom: host memilih sendiri role khususnya. */
export type RoleSet = 'basic' | 'full' | 'custom'

/** Suasana cerita: konyol untuk semua umur, atau tegang untuk remaja dan dewasa. */
export type Mood = 'funny' | 'mystery'

export interface WolfConfig {
  target: TargetLang
  level: Level
  players: number
  set: RoleSet
  /** Role khusus yang dipakai kalau set = custom. */
  specials: RoleId[]
  mood: Mood
  /** Role arwah langsung dibuka. */
  reveal: boolean
  timerOn: boolean
  timerMinutes: number
}
