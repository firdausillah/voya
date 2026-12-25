import { BASICS, MAX_PLAYERS, MIN_PLAYERS, SPECIALS } from './roles'
import type { WolfConfig } from './types'

const CONFIG_KEY = 'voya:werewolf:config'
const DEFAULT_CONFIG: WolfConfig = {
  target: 'en',
  level: 'beginner',
  players: 8,
  set: 'basic',
  specials: BASICS,
  mood: 'funny',
  reveal: true,
  timerOn: true,
  timerMinutes: 3,
}

export function loadConfig(): WolfConfig {
  try {
    const c: WolfConfig = { ...DEFAULT_CONFIG, ...JSON.parse(localStorage.getItem(CONFIG_KEY) ?? '{}') }
    if (c.mood !== 'mystery') c.mood = 'funny'
    c.specials = Array.isArray(c.specials) ? SPECIALS.filter((id) => c.specials.includes(id)) : BASICS
    return { ...c, players: Math.min(MAX_PLAYERS, Math.max(MIN_PLAYERS, c.players)) }
  } catch {
    return DEFAULT_CONFIG
  }
}

export function saveConfig(config: WolfConfig) {
  try {
    localStorage.setItem(CONFIG_KEY, JSON.stringify(config))
  } catch {
    /* localStorage tidak tersedia */
  }
}
