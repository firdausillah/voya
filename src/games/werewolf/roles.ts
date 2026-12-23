import type { GameTime, RoleCounts, RoleId, RoleSet, Winner } from './types'

export const MIN_PLAYERS = 5
export const MAX_PLAYERS = 20
/** Di bawah jumlah ini role Lengkap terlalu ramai, jadi kembali ke Dasar. */
export const FULL_FROM = 8

export interface RoleInfo {
  id: RoleId
  emoji: string
  team: Winner
  set: RoleSet
}

export const ROLES: RoleInfo[] = [
  { id: 'werewolf', emoji: '🐺', team: 'wolves', set: 'basic' },
  { id: 'villager', emoji: '🧑‍🌾', team: 'village', set: 'basic' },
  { id: 'seer', emoji: '🔮', team: 'village', set: 'basic' },
  { id: 'guardian', emoji: '🛡️', team: 'village', set: 'basic' },
  { id: 'hunter', emoji: '🏹', team: 'village', set: 'full' },
  { id: 'witch', emoji: '🧪', team: 'village', set: 'full' },
  { id: 'jester', emoji: '🤡', team: 'jester', set: 'full' },
]

export const ROLE = Object.fromEntries(ROLES.map((r) => [r.id, r])) as Record<RoleId, RoleInfo>

/** Villager punya beberapa kostum supaya tidak membosankan. */
const VILLAGERS = ['farmer', 'noodles', 'fisher', 'student'].map((v) => `/brand/role-villager-${v}.webp`)

/** Kostum Villager tetap sama untuk satu pemain selama satu permainan, lalu berganti di permainan berikutnya. */
export function roleArt(id: RoleId, name = '', games = 0): string {
  if (id !== 'villager') return `/brand/role-${id}.webp`
  const sum = [...name].reduce((n, c) => (n * 31 + (c.codePointAt(0) ?? 0)) % 9973, 0)
  return VILLAGERS[(sum + games) % VILLAGERS.length]
}

export const WINNER_ART: Record<Winner, string> = {
  village: '/brand/scene-win-village.webp',
  wolves: '/brand/scene-win-wolves.webp',
  jester: '/brand/scene-win-jester.webp',
}

/** Suasana desa di layar kelas untuk tiap waktu. */
export const TIME_ART: Record<GameTime, string> = {
  cards: '/brand/scene-cards.webp',
  night: '/brand/scene-night.webp',
  dawn: '/brand/scene-dawn.webp',
  day: '/brand/scene-day.webp',
  dusk: '/brand/scene-dusk.webp',
}

export const SPECIALS: RoleId[] = ['seer', 'guardian', 'hunter', 'witch', 'jester']

/** Susunan awal: werewolf sekitar seperlima pemain, role khusus satu-satu, sisanya warga. */
export function suggestRoles(players: number, set: RoleSet): RoleCounts {
  const full = set === 'full' && players >= FULL_FROM
  const werewolf = players < 8 ? 1 : players < 12 ? 2 : players < 16 ? 3 : 4
  const specials: RoleCounts = full
    ? { seer: 1, guardian: 1, hunter: 1, witch: 1, jester: 1 }
    : { seer: 1, guardian: 1 }
  return withVillagers({ werewolf, ...specials }, players)
}

/** Villager selalu mengisi sisa kursi (bisa negatif kalau role lain kebanyakan). */
export function withVillagers(roles: RoleCounts, players: number): RoleCounts {
  const others = ROLES.reduce((n, r) => (r.id === 'villager' ? n : n + (roles[r.id] ?? 0)), 0)
  return { ...roles, villager: players - others }
}

export function rolesValid(roles: RoleCounts, players: number): boolean {
  const wolves = roles.werewolf ?? 0
  return players >= MIN_PLAYERS && wolves >= 1 && wolves * 2 < players && (roles.villager ?? 0) >= 0
}
