import { useSyncExternalStore } from 'react'
import id from './id'
import en from './en'

/**
 * Bahasa tampilan (UI). Terpisah dari bahasa yang dilatih di dalam game.
 * Kamus `id` adalah sumber; `en` wajib punya kunci yang sama persis (dicek TypeScript).
 */
export type UiLang = 'id' | 'en'
export type Dict = typeof id

const DICTS: Record<UiLang, Dict> = { id, en }
const STORAGE_KEY = 'voya:ui-lang'

function initial(): UiLang {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored === 'id' || stored === 'en') return stored
  } catch {
    /* localStorage tidak tersedia */
  }
  return 'id'
}

let current: UiLang = initial()
const listeners = new Set<() => void>()

function apply(lang: UiLang) {
  if (typeof document !== 'undefined') document.documentElement.lang = lang
}
apply(current)

export function getUiLang(): UiLang {
  return current
}

export function setUiLang(lang: UiLang) {
  current = lang
  try {
    localStorage.setItem(STORAGE_KEY, lang)
  } catch {
    /* abaikan */
  }
  apply(lang)
  listeners.forEach((l) => l())
}

function subscribe(cb: () => void) {
  listeners.add(cb)
  return () => {
    listeners.delete(cb)
  }
}

export function useUiLang(): UiLang {
  return useSyncExternalStore(subscribe, getUiLang)
}

/** Kamus untuk komponen React (ikut berubah saat bahasa diganti). */
export function useT(): Dict {
  return DICTS[useUiLang()]
}

/** Kamus untuk kode di luar React (mis. pesan error di lib/). */
export function t(): Dict {
  return DICTS[current]
}
