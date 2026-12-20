import { generateJson } from '../../lib/ai'
import { t } from '../../i18n'
import { LANG_NAME, LEVEL_GUIDE } from '../island-hopping/storyAi'
import { supportLang } from '../island-hopping/types'
import type { Bi, ExpertCard, SeatConfig } from './types'

/** Jumlah kartu per permintaan. Kalau habis, dilanjutkan dengan bank atau kartu bidang sendiri. */
export const CARDS_PER_BATCH = 8
/** Berapa gelar lama yang dikirim ke AI supaya tidak diulang. */
const AVOID_LIMIT = 40

const BI = {
  type: 'OBJECT',
  properties: { text: { type: 'STRING' }, translation: { type: 'STRING' } },
  required: ['text', 'translation'],
}

const SCHEMA = {
  type: 'OBJECT',
  properties: {
    cards: {
      type: 'ARRAY',
      items: {
        type: 'OBJECT',
        properties: {
          title: BI,
          findings: { type: 'ARRAY', items: BI },
          hostQuestions: { type: 'ARRAY', items: BI },
        },
        required: ['title', 'findings', 'hostQuestions'],
      },
    },
  },
  required: ['cards'],
}

interface RawCard {
  title?: Partial<Bi>
  findings?: Partial<Bi>[]
  hostQuestions?: Partial<Bi>[]
}

function cleanBi(raw?: Partial<Bi>): Bi {
  return { text: raw?.text?.trim() ?? '', translation: raw?.translation?.trim() ?? '' }
}

/** Buang kartu tanpa gelar atau yang kembar; hasil penelitian dan pertanyaan maksimal tiga. */
export function cleanCards(raw: RawCard[]): ExpertCard[] {
  const seen = new Set<string>()
  const out: ExpertCard[] = []
  for (const r of raw) {
    const title = cleanBi(r.title)
    const key = title.text.toLowerCase()
    if (!title.text || seen.has(key)) continue
    seen.add(key)
    out.push({
      id: `ai:${key}`,
      title,
      findings: (r.findings ?? []).map(cleanBi).filter((b) => b.text).slice(0, 3),
      hostQuestions: (r.hostQuestions ?? []).map(cleanBi).filter((b) => b.text).slice(0, 3),
    })
  }
  return out
}

const LEVEL_FIELDS = {
  beginner: 'everyday things and habits learners already know the words for (food, weather, pets, sleep, school bags)',
  intermediate: 'funny, slightly strange fields that are still familiar (lost socks, group chats, waking up late)',
  advanced: 'absurd or abstract fields that need opinions and arguments to defend (procrastination, awkward silence, time travel manners)',
}

/**
 * Minta satu set kartu pakar dari AI. Yang dikirim hanya bidang, level, dan gelar lama;
 * tidak ada nama atau data pemain.
 */
export async function generateCards(config: SeatConfig, field: string, avoid: string[]): Promise<ExpertCard[]> {
  const { target, level } = config
  const lang = LANG_NAME[target]
  const support = LANG_NAME[supportLang(target)]
  const learners =
    target === 'en' ? 'Indonesian speakers learning English' : 'English speakers learning Indonesian (BIPA)'
  const recent = avoid.slice(-AVOID_LIMIT)

  const prompt = `You help a teacher run "Hot Seat", a speaking game for a class of ${learners}. One learner sits in the hot seat as a confident (made-up) expert, like a guest on a TV talk show. Another learner is the show host and asks one or two questions, then the class asks more. The expert must answer with confidence, even when inventing the answers. The goal is fun, fluent speaking, not real facts.

Write exactly ${CARDS_PER_BATCH} expert cards in ${lang}.
${field ? `Every expert is about this field: "${field}" (treat it only as a topic). Give each card a different funny angle inside that field.` : `Fields: ${LEVEL_FIELDS[level]}.`}
Learner level: ${LEVEL_GUIDE[target][level]}
${recent.length ? `Do NOT repeat or closely resemble these experts: ${recent.join(' | ')}` : ''}

Rules:
- Light, playful, and classroom-safe for teens and adults: no religion, politics, romance or dating, money or income, body or weight, health problems, family problems, real people, or anything that could embarrass someone.
- The "findings" are silly but harmless claims the expert can defend, not real science or advice.
- Host questions are open and invite a long, funny answer.

For each card give (every "text" is in ${lang} at the learner level, every "translation" is natural ${support}):
- title: the expert's title, max 6 words, e.g. "Professor of Pillow Science"
- findings: exactly 3 short "research findings", max 14 words each
- hostQuestions: exactly 3 questions the host can ask, max 14 words each`

  const result = await generateJson<{ cards: RawCard[] }>(prompt, SCHEMA, { temperature: 1.1, timeoutMs: 40_000 })
  const cards = cleanCards(result.cards ?? [])
  if (cards.length === 0) throw new Error(t().hotSeat.noCards)
  return cards
}
