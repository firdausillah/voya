import { useMemo } from 'react'
import { useImageSearch } from '../../lib/useImageSearch'
import type { StoryWord, TargetLang } from './types'

export { currentImage } from '../../lib/useImageSearch'
export type { ImageState as WordImageState } from '../../lib/useImageSearch'

/** Gambar untuk tiap kata cerita; kata abstrak tidak dicarikan gambar. */
export function useWordImages(words: StoryWord[], target: TargetLang) {
  const items = useMemo(
    () =>
      words.map((w) => {
        if (w.kind !== 'concrete') return null
        // Kata utama untuk mencocokkan deskripsi gambar selalu bahasa Inggris.
        const main = target === 'en' ? w.word : w.translation
        return { query: w.imageQuery || main, main }
      }),
    [words, target],
  )
  return useImageSearch(items)
}
