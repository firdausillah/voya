import type { Level, TargetLang } from '../island-hopping/types'

/** Perintah yang muncul saat bel ditekan, dalam dua bahasa. */
export type BellCall = Record<TargetLang, string>

const WORD: BellCall = { en: 'Change a word!', id: 'Ganti satu kata!' }
const SENTENCE: BellCall = { en: 'New sentence!', id: 'Ganti kalimat!' }
const EMOTIONS: BellCall[] = [
  { en: 'Say it angrily!', id: 'Ucapkan dengan marah!' },
  { en: 'Say it sadly!', id: 'Ucapkan dengan sedih!' },
  { en: 'Say it nervously!', id: 'Ucapkan dengan gugup!' },
  { en: 'Say it proudly!', id: 'Ucapkan dengan bangga!' },
  { en: 'Whisper it!', id: 'Ucapkan sambil berbisik!' },
]

/**
 * Pemula selalu mengganti satu kata, menengah satu kalimat.
 * Mahir: kalimat baru, kadang emosinya yang diganti.
 */
export function nextCall(level: Level, previous?: BellCall): BellCall {
  if (level === 'beginner') return WORD
  if (level === 'intermediate' || Math.random() < 0.6) return SENTENCE
  const pool = EMOTIONS.filter((e) => e !== previous)
  return pool[Math.floor(Math.random() * pool.length)]
}

let audio: AudioContext | null = null

/** Bunyi bel meja: dua nada tinggi yang memudar. Dibuat lewat kode, tanpa file. */
export function ringBell() {
  try {
    audio ??= new AudioContext()
    if (audio.state === 'suspended') void audio.resume()
    const now = audio.currentTime
    const partials: [number, number, number][] = [
      [1760, 0.35, 0.9],
      [2637, 0.2, 0.6],
      [4186, 0.1, 0.3],
    ]
    for (const [freq, volume, length] of partials) {
      const osc = audio.createOscillator()
      const gain = audio.createGain()
      osc.frequency.value = freq
      gain.gain.setValueAtTime(0.0001, now)
      gain.gain.exponentialRampToValueAtTime(volume, now + 0.005)
      gain.gain.exponentialRampToValueAtTime(0.0001, now + length)
      osc.connect(gain).connect(audio.destination)
      osc.start(now)
      osc.stop(now + length)
    }
  } catch {
    /* audio tidak tersedia; perintah di layar tetap muncul */
  }
}
