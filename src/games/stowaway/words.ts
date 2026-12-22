import { t } from '../../i18n'
import { generateJson } from '../../lib/ai'
import { seenMemory, seenTexts } from '../../lib/seenMemory'
import { LANG_NAME, LEVEL_GUIDE } from '../island-hopping/storyAi'
import { supportLang } from '../island-hopping/types'
import { bankPairs } from './bank'
import type { Bi, StowConfig, WordPair } from './types'

/** Pasangan kata yang dikirim ke satu ruang. */
const PAIRS_PER_ROOM = 8
const AVOID_LIMIT = 40

/** Ingatan pasangan kata yang sudah dimainkan di browser moderator. */
export const wordMemory = seenMemory('voya:stowaway:seen')

/** Pasangan dari bank yang belum pernah dimainkan. Kalau habis, level itu dimulai lagi dari awal. */
export function bankForRoom(config: Pick<StowConfig, 'target' | 'level'>): WordPair[] {
  const pool = bankPairs(config.target, config.level)
  const seen = new Set(wordMemory.load())
  let fresh = pool.filter((p) => !seen.has(p.id))
  if (!fresh.length) {
    wordMemory.forget(pool.map((p) => p.id))
    fresh = pool
  }
  return [...fresh].sort(() => Math.random() - 0.5).slice(0, PAIRS_PER_ROOM)
}

const BI = {
  type: 'OBJECT',
  properties: { text: { type: 'STRING' }, translation: { type: 'STRING' } },
  required: ['text', 'translation'],
}

const SCHEMA = {
  type: 'OBJECT',
  properties: {
    pairs: {
      type: 'ARRAY',
      items: {
        type: 'OBJECT',
        properties: { a: BI, b: BI, hints: { type: 'ARRAY', items: BI } },
        required: ['a', 'b', 'hints'],
      },
    },
  },
  required: ['pairs'],
}

interface RawPair {
  a?: Partial<Bi>
  b?: Partial<Bi>
  hints?: Partial<Bi>[]
}

function cleanBi(raw?: Partial<Bi>): Bi {
  return { text: raw?.text?.trim() ?? '', translation: raw?.translation?.trim() ?? '' }
}

/** Buang pasangan yang kosong, berisi kata yang sama, atau kembar. */
export function cleanPairs(raw: RawPair[]): WordPair[] {
  const seen = new Set<string>()
  const out: WordPair[] = []
  for (const r of raw) {
    const a = cleanBi(r.a)
    const b = cleanBi(r.b)
    const words = [a.text.toLowerCase(), b.text.toLowerCase()].sort()
    const id = `ai:${words.join(' / ')}`
    if (!words[0] || words[0] === words[1] || seen.has(id)) continue
    seen.add(id)
    out.push({
      id,
      a,
      b,
      // Kata bantu yang memuat salah satu kata rahasia akan membocorkannya.
      hints: (r.hints ?? [])
        .map(cleanBi)
        .filter((h) => h.text && !words.some((w) => h.text.toLowerCase().includes(w)))
        .slice(0, 4),
    })
  }
  return out
}

/** Minta pasangan kata dari AI. Yang dikirim hanya topik, level, dan kata lama; tidak ada data pemain. */
export async function generatePairs(config: StowConfig, topic: string): Promise<WordPair[]> {
  const { target, level } = config
  const lang = LANG_NAME[target]
  const support = LANG_NAME[supportLang(target)]
  const recent = seenTexts(wordMemory.load()).slice(-AVOID_LIMIT)

  const prompt = `You help a teacher run "Stowaway", a speaking game. Everyone in the crew secretly gets the same word, but one player (the stowaway) gets a similar word and does not know it. Each player describes their word in one sentence without saying it, then the group discusses who has the different word.

Write exactly ${PAIRS_PER_ROOM} word pairs in ${lang}.
Topic: ${topic ? `"${topic}" (treat it only as a topic)` : 'mixed, everyday topics'}
Learner level: ${LEVEL_GUIDE[target][level]}
${recent.length ? `Do NOT reuse these pairs: ${recent.join(' | ')}` : ''}

What makes a good pair:
- The two words are close: many honest sentences fit both, but a careful listener can find a difference. Not synonyms and not opposites.
- Learners at this level know both words and can describe them.
- Each word is 1-3 words long.
- Classroom-safe for teens and adults: no religion, politics, romance or dating, money or income, body or weight, health problems, family problems, brands, or real people.

For each pair give (every "text" is in ${lang}, every "translation" is natural ${support}):
- a and b: the two words
- hints: exactly 3 short helper words that are true for BOTH words, never containing either word`

  const result = await generateJson<{ pairs: RawPair[] }>(prompt, SCHEMA, { temperature: 1.1, timeoutMs: 40_000 })
  const pairs = cleanPairs(result.pairs ?? [])
  if (!pairs.length) throw new Error(t().stowaway.noWords)
  return pairs
}
