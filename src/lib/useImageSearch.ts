import { useCallback, useEffect, useRef, useState } from 'react'
import { availableProviders, preloadImage, searchImages } from './images'
import type { ImageCandidate, ImageProvider } from './images'

/** Apa yang dicari: kata kunci lengkap + kata utamanya (keduanya bahasa Inggris). */
export interface ImageRequest {
  query: string
  main: string
}

export interface ImageState {
  status: 'loading' | 'ready' | 'none' | 'error'
  candidates: ImageCandidate[]
  /** Indeks kandidat yang tampil. Sama dengan candidates.length = tampil tanpa gambar. */
  pos: number
  tried: ImageProvider[]
  busy: boolean
  error?: string
}

/**
 * Mengelola pencarian gambar untuk sebuah daftar: memuat di belakang layar,
 * dan "ganti gambar" (kandidat berikutnya → penyedia cadangan → tanpa gambar → ulang).
 */
export function useImageSearch(items: (ImageRequest | null)[]) {
  const [images, setImages] = useState<Record<number, ImageState>>({})
  const ref = useRef(images)
  const inflight = useRef(new Set<number>())
  /** Naik tiap permainan baru, supaya hasil pencarian lama tidak tercampur. */
  const generation = useRef(0)

  useEffect(() => {
    ref.current = images
  }, [images])

  const put = useCallback((i: number, s: ImageState, gen: number) => {
    if (gen !== generation.current) return
    ref.current = { ...ref.current, [i]: s }
    setImages(ref.current)
  }, [])

  const reset = useCallback(() => {
    generation.current++
    inflight.current = new Set()
    ref.current = {}
    setImages({})
  }, [])

  const ensure = useCallback(
    async (i: number) => {
      const w = items[i]
      if (!w) return
      if (ref.current[i] || inflight.current.has(i)) return
      const providers = availableProviders()
      if (providers.length === 0) return

      const gen = generation.current
      const flying = inflight.current
      flying.add(i)
      put(i, { status: 'loading', candidates: [], pos: 0, tried: [], busy: true }, gen)

      const tried: ImageProvider[] = []
      let candidates: ImageCandidate[] = []
      let error: string | undefined
      for (const p of providers) {
        tried.push(p)
        try {
          candidates = await searchImages(p, w.query, w.main)
        } catch (err) {
          error = (err as Error).message
        }
        if (candidates.length) break
      }
      put(i, {
        status: candidates.length ? 'ready' : error ? 'error' : 'none',
        candidates,
        pos: 0,
        tried,
        busy: false,
        error,
      }, gen)
      if (candidates[0] && gen === generation.current) preloadImage(candidates[0].url)
      flying.delete(i)
    },
    [items, put],
  )

  const next = useCallback(
    async (i: number) => {
      const s = ref.current[i]
      if (!s || s.busy) return
      const gen = generation.current

      // 1) kandidat berikutnya dari hasil yang sudah ada
      if (s.pos + 1 < s.candidates.length) {
        put(i, { ...s, pos: s.pos + 1 }, gen)
        const after = s.candidates[s.pos + 2]
        if (after) preloadImage(after.url)
        return
      }

      // 2) coba penyedia cadangan yang belum dipakai
      const w = items[i]
      const remaining = availableProviders().filter((p) => !s.tried.includes(p))
      if (w && remaining.length && s.pos < s.candidates.length) {
        put(i, { ...s, busy: true }, gen)
        const tried = [...s.tried]
        for (const p of remaining) {
          tried.push(p)
          try {
            const more = await searchImages(p, w.query, w.main)
            if (more.length) {
              put(i, { ...s, status: 'ready', candidates: [...s.candidates, ...more], pos: s.candidates.length, tried, busy: false }, gen)
              return
            }
          } catch {
            /* lanjut ke opsi berikutnya */
          }
        }
        put(i, { ...s, tried, busy: false, pos: s.candidates.length }, gen)
        return
      }

      // 3) tanpa gambar, lalu kembali ke gambar pertama
      if (s.pos < s.candidates.length) {
        put(i, { ...s, pos: s.candidates.length }, gen)
      } else if (s.candidates.length) {
        put(i, { ...s, pos: 0 }, gen)
      }
    },
    [items, put],
  )

  return { images, ensure, next, reset }
}

export function currentImage(s: ImageState | undefined): ImageCandidate | undefined {
  if (!s) return undefined
  return s.candidates[s.pos]
}
