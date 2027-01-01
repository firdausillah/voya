import type { Level, TargetLang } from '../island-hopping/types'
import type { Bi, Kind, SpeakCard } from './types'
import { DARES } from './bankDare.ts'
import { TRUTHS } from './bankTruth.ts'

function bi(en: string, id: string, target: TargetLang): Bi {
  return target === 'en' ? { text: en, translation: id } : { text: id, translation: en }
}

/** Pecah "english = indonesia | …" jadi daftar dua bahasa. */
function parseList(list: string, target: TargetLang): Bi[] {
  return list.split(' | ').map((item) => {
    const [en, id = ''] = item.split(' = ')
    return bi(en, id, target)
  })
}

/** Semua kartu siap pakai untuk satu jenis, bahasa, dan level. Penandanya sama untuk kedua bahasa. */
export function bankCards(kind: Kind, target: TargetLang, level: Level): SpeakCard[] {
  return (kind === 'truth' ? TRUTHS : DARES)[level].map(([en, id, starters, words]) => ({
    id: `bank:${en}`,
    kind,
    text: bi(en, id, target),
    starters: parseList(starters, target),
    words: parseList(words, target),
  }))
}
