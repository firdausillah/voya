import { useSyncExternalStore } from 'react'

/**
 * Pengaturan tingkat aplikasi (dipakai bersama oleh semua game).
 * API key disimpan hanya di browser ini (localStorage), tidak dikirim ke server mana pun
 * selain langsung ke penyedia API-nya masing-masing.
 */
export interface Settings {
  geminiKey: string
  geminiModel: string
  /** Groq: penyedia AI cadangan (opsional). */
  groqKey: string
  groqModel: string
  pixabayKey: string
  pexelsKey: string
}

export const DEFAULT_GEMINI_MODEL = 'gemini-flash-lite-latest'

export const DEFAULT_GROQ_MODEL = 'openai/gpt-oss-120b'

/** Model default lama yang ternyata sering sibuk; otomatis diganti ke default baru. */
const OLD_DEFAULT_MODELS = ['gemini-flash-latest']

const STORAGE_KEY = 'voya:settings'
/** Kunci lama dari masa "speaking-class"; dibaca sekali supaya API key yang sudah diisi tidak hilang. */
const OLD_STORAGE_KEY = 'speaking-class:settings'

const DEFAULTS: Settings = {
  geminiKey: '',
  geminiModel: DEFAULT_GEMINI_MODEL,
  groqKey: '',
  groqModel: DEFAULT_GROQ_MODEL,
  pixabayKey: '',
  pexelsKey: '',
}

let cache: Settings | null = null
const listeners = new Set<() => void>()

function load(): Settings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) ?? localStorage.getItem(OLD_STORAGE_KEY)
    const stored: Settings = { ...DEFAULTS, ...(raw ? JSON.parse(raw) : {}) }
    if (OLD_DEFAULT_MODELS.includes(stored.geminiModel)) stored.geminiModel = DEFAULT_GEMINI_MODEL
    return stored
  } catch {
    return { ...DEFAULTS }
  }
}

export function getSettings(): Settings {
  if (!cache) cache = load()
  return cache
}

export function saveSettings(next: Settings) {
  cache = {
    geminiKey: next.geminiKey.trim(),
    geminiModel: next.geminiModel.trim() || DEFAULT_GEMINI_MODEL,
    groqKey: next.groqKey.trim(),
    groqModel: next.groqModel.trim() || DEFAULT_GROQ_MODEL,
    pixabayKey: next.pixabayKey.trim(),
    pexelsKey: next.pexelsKey.trim(),
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cache))
  localStorage.removeItem(OLD_STORAGE_KEY)
  listeners.forEach((l) => l())
}

export function clearSettings() {
  localStorage.removeItem(STORAGE_KEY)
  localStorage.removeItem(OLD_STORAGE_KEY)
  cache = { ...DEFAULTS }
  listeners.forEach((l) => l())
}

function subscribe(cb: () => void) {
  listeners.add(cb)
  return () => {
    listeners.delete(cb)
  }
}

export function useSettings(): Settings {
  return useSyncExternalStore(subscribe, getSettings)
}

export function hasAiKey(s: Settings = getSettings()) {
  return s.geminiKey.length > 0 || s.groqKey.length > 0
}

export function hasImageKey(s: Settings = getSettings()) {
  return s.pixabayKey.length > 0 || s.pexelsKey.length > 0
}
