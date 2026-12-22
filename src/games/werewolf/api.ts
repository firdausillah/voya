import { useCallback, useEffect, useRef, useState } from 'react'

/** Yang dibutuhkan penghubung ini dari tampilan ruang game apa pun. */
interface RoomView {
  rev: number
  now: number
  code: string
}

/** Galat dari server; `code` punya pesannya di kamus (werewolf.errors). */
export class RoomError extends Error {
  code: string
  constructor(code: string) {
    super(code)
    this.code = code
  }
}

export async function callServer<T>(body: object, path = '/api/werewolf'): Promise<T> {
  let res: Response
  try {
    res = await fetch(path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(12_000),
    })
  } catch {
    throw new RoomError('offline')
  }
  const data = await res.json().catch(() => null)
  if (!data) throw new RoomError('server')
  if (data.error) throw new RoomError(data.error)
  return data as T
}

/** Galat yang tidak akan beres dengan mencoba lagi. */
const FINAL = new Set(['roomNotFound', 'removed', 'forbidden', 'noDb'])

/**
 * Menjaga tampilan ruang tetap baru dengan bertanya ke server secara berkala.
 * Berhenti saat layar disembunyikan (hemat baterai dan kuota), lalu langsung mengejar saat dibuka lagi.
 */
export function useRoom<V extends RoomView>(auth: object | null, intervalMs: number, path?: string) {
  const [view, setView] = useState<V | null>(null)
  const [error, setError] = useState('')
  /** Selisih jam server dan jam perangkat, untuk timer. */
  const [clock, setClock] = useState(0)
  const latest = useRef<V | null>(null)
  const key = auth ? JSON.stringify(auth) : ''

  const accept = useCallback((next: V) => {
    // Jawaban lama yang datang terlambat tidak boleh menimpa yang baru.
    if (latest.current && next.code === latest.current.code && next.rev < latest.current.rev) return
    latest.current = next
    setView(next)
    setClock(next.now - Date.now())
  }, [])

  useEffect(() => {
    latest.current = null
    setView(null)
    setError('')
    if (!key) return
    let stopped = false
    let timer: ReturnType<typeof setTimeout> | undefined
    let busy = false
    const poll = async () => {
      if (busy || stopped) return
      clearTimeout(timer)
      if (document.hidden) return
      busy = true
      try {
        const res = await callServer<{ view?: V }>({ ...JSON.parse(key), action: 'view', since: latest.current?.rev }, path)
        if (stopped) return
        if (res.view) accept(res.view)
        setError('')
      } catch (err) {
        if (stopped) return
        const code = (err as RoomError).code
        setError(code)
        if (FINAL.has(code)) stopped = true
      } finally {
        busy = false
      }
      if (!stopped) timer = setTimeout(poll, intervalMs)
    }
    void poll()
    document.addEventListener('visibilitychange', poll)
    return () => {
      stopped = true
      clearTimeout(timer)
      document.removeEventListener('visibilitychange', poll)
    }
  }, [key, intervalMs, path, accept])

  return { view, error, clock, accept }
}

/* ---------------- Ingatan di perangkat, supaya refresh tidak mengeluarkan siapa pun ---------------- */

export interface HostSession {
  code: string
  hostKey: string
  theme: string
  /** Cerita AI belum dibuat untuk permainan ini. */
  wantsAi: boolean
}

export interface PlayerSession {
  code: string
  id: string
  key: string
}

function read<T>(key: string): T | null {
  try {
    return JSON.parse(localStorage.getItem(key) ?? 'null') as T | null
  } catch {
    return null
  }
}

function write(key: string, value: object | null) {
  try {
    if (value) localStorage.setItem(key, JSON.stringify(value))
    else localStorage.removeItem(key)
  } catch {
    /* localStorage tidak tersedia */
  }
}

export const sessionStore = <T extends object>(key: string) => ({
  get: () => read<T>(key),
  set: (s: T | null) => write(key, s),
})

export const hostSession = sessionStore<HostSession>('voya:werewolf:host')
export const playerSession = sessionStore<PlayerSession>('voya:werewolf:player')
