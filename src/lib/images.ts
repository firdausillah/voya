import { getSettings } from './settings'
import { t } from '../i18n'

/**
 * Layanan pencarian gambar bersama: Pixabay (utama) dan Pexels (cadangan).
 */

export type ImageProvider = 'pixabay' | 'pexels'

export interface ImageCandidate {
  url: string
  source: 'Pixabay' | 'Pexels'
  credit: string
  pageUrl: string
}

export class ImageError extends Error {}

/** Kandidat + teks deskripsi (tag Pixabay / alt Pexels) untuk menilai relevansi. */
type RawCandidate = ImageCandidate & { matchText: string }

interface PixabayHit {
  tags: string
  webformatURL: string
  largeImageURL?: string
  user: string
  pageURL: string
}

interface PexelsPhoto {
  alt?: string
  src: { large: string; medium: string }
  photographer: string
  url: string
}

async function searchPixabay(query: string, key: string): Promise<RawCandidate[]> {
  const url = new URL('https://pixabay.com/api/')
  url.searchParams.set('key', key)
  url.searchParams.set('q', query.slice(0, 100))
  url.searchParams.set('image_type', 'all')
  url.searchParams.set('safesearch', 'true')
  url.searchParams.set('per_page', '20')
  const res = await fetch(url)
  if (!res.ok) {
    if (res.status === 400 || res.status === 401) throw new ImageError(t().errors.imgInvalidKey('Pixabay'))
    if (res.status === 429) throw new ImageError(t().errors.imgQuota('Pixabay'))
    throw new ImageError(t().errors.imgFailed('Pixabay', res.status))
  }
  const data = (await res.json()) as { hits?: PixabayHit[] }
  return (data.hits ?? []).map((h) => ({
    url: h.webformatURL,
    source: 'Pixabay',
    credit: h.user,
    pageUrl: h.pageURL,
    matchText: h.tags ?? '',
  }))
}

async function searchPexels(query: string, key: string): Promise<RawCandidate[]> {
  const url = new URL('https://api.pexels.com/v1/search')
  url.searchParams.set('query', query)
  url.searchParams.set('per_page', '20')
  const res = await fetch(url, { headers: { Authorization: key } })
  if (!res.ok) {
    if (res.status === 401 || res.status === 403) throw new ImageError(t().errors.imgInvalidKey('Pexels'))
    if (res.status === 429) throw new ImageError(t().errors.imgQuota('Pexels'))
    throw new ImageError(t().errors.imgFailed('Pexels', res.status))
  }
  const data = (await res.json()) as { photos?: PexelsPhoto[] }
  return (data.photos ?? []).map((p) => ({
    url: p.src.large,
    source: 'Pexels',
    credit: p.photographer,
    pageUrl: p.url,
    matchText: p.alt ?? '',
  }))
}

/** Penyedia yang tersedia sesuai key yang diisi, urut dari yang diutamakan. */
export function availableProviders(): ImageProvider[] {
  const s = getSettings()
  const list: ImageProvider[] = []
  if (s.pixabayKey) list.push('pixabay')
  if (s.pexelsKey) list.push('pexels')
  return list
}

const STOP_WORDS = new Set(['a', 'an', 'the', 'of', 'in', 'on', 'with', 'and', 'old', 'big', 'small'])

function words(text: string): string[] {
  return text
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length > 1 && !STOP_WORDS.has(w))
}

/** Cocok kalau sama persis, atau bentuk jamak/tunggal sederhana (torch/torches). */
function sameWord(a: string, b: string) {
  return a === b || a === `${b}s` || b === `${a}s` || a === `${b}es` || b === `${a}es`
}

/**
 * Urutkan ulang hasil berdasarkan relevansi, bukan popularitas:
 * gambar yang deskripsinya memuat kata utama didahulukan; gambar yang sama sekali
 * tidak nyambung dibuang kalau masih ada yang nyambung.
 */
function rankByRelevance(list: RawCandidate[], mainWord: string, query: string): ImageCandidate[] {
  const main = words(mainWord)
  const extra = words(query).filter((w) => !main.some((m) => sameWord(m, w)))
  const scored = list.map((c, i) => {
    const text = words(c.matchText)
    const hasMain = main.length > 0 && main.every((m) => text.some((t) => sameWord(t, m)))
    const extraHits = extra.filter((e) => text.some((t) => sameWord(t, e))).length
    return { c, i, score: (hasMain ? 10 : 0) + extraHits }
  })
  const relevant = scored.filter((x) => x.score > 0)
  const pool = relevant.length >= 2 ? relevant : scored
  return pool
    .sort((a, b) => b.score - a.score || a.i - b.i)
    .slice(0, 12)
    .map(({ c }) => ({ url: c.url, source: c.source, credit: c.credit, pageUrl: c.pageUrl }))
}

/**
 * Cari gambar di satu penyedia. Kalau kata kunci lengkap tidak memberi hasil yang
 * nyambung, coba lagi dengan kata utamanya saja.
 */
export async function searchImages(
  provider: ImageProvider,
  query: string,
  mainWord?: string,
): Promise<ImageCandidate[]> {
  const s = getSettings()
  const run = (q: string) =>
    provider === 'pixabay' ? searchPixabay(q, s.pixabayKey) : searchPexels(q, s.pexelsKey)
  const word = mainWord || query
  const first = await run(query)
  const hasMatch = (list: RawCandidate[]) =>
    list.some((c) => words(word).every((m) => words(c.matchText).some((t) => sameWord(t, m))))
  if ((first.length > 0 && hasMatch(first)) || word.toLowerCase() === query.toLowerCase()) {
    return rankByRelevance(first, word, query)
  }
  const second = await run(word)
  return rankByRelevance(second.length ? [...second, ...first] : first, word, query)
}

export function preloadImage(url: string) {
  const img = new Image()
  img.src = url
}

/** Dipakai di halaman Pengaturan untuk mengecek key. */
export async function testImageProvider(provider: ImageProvider): Promise<number> {
  const results = await searchImages(provider, 'cat')
  return results.length
}
