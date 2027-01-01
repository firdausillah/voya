import { generateJson } from '../../lib/ai'
import { t } from '../../i18n'
import { LANG_NAME, LEVEL_GUIDE } from '../island-hopping/storyAi'
import { supportLang } from '../island-hopping/types'
import type { Bi, Kind, SpeakCard, TruthDareConfig } from './types'

/** Jumlah kartu per jenis dalam satu permintaan. Kalau habis, dilanjutkan dengan bank. */
export const CARDS_PER_KIND = 8
const MAX_WORDS = 6
/** Berapa kartu lama yang dikirim ke AI supaya tidak diulang. */
const AVOID_LIMIT = 40

const BI = {
  type: 'OBJECT',
  properties: { text: { type: 'STRING' }, translation: { type: 'STRING' } },
  required: ['text', 'translation'],
}

const CARD_LIST = {
  type: 'ARRAY',
  items: {
    type: 'OBJECT',
    properties: { text: BI, starters: { type: 'ARRAY', items: BI }, words: { type: 'ARRAY', items: BI } },
    required: ['text', 'starters', 'words'],
  },
}

const SCHEMA = {
  type: 'OBJECT',
  properties: { truths: CARD_LIST, dares: CARD_LIST },
  required: ['truths', 'dares'],
}

interface RawCard {
  text?: Partial<Bi>
  starters?: Partial<Bi>[]
  words?: Partial<Bi>[]
}

function cleanBi(raw?: Partial<Bi>): Bi {
  return { text: raw?.text?.trim() ?? '', translation: raw?.translation?.trim() ?? '' }
}

/** Buang kartu kosong atau kembar. Kata bantu tanpa arti dibuang karena tidak membantu. */
function cleanCards(raw: RawCard[], kind: Kind): SpeakCard[] {
  const seen = new Set<string>()
  const out: SpeakCard[] = []
  for (const r of raw) {
    const text = cleanBi(r.text)
    const key = text.text.toLowerCase()
    if (!text.text || seen.has(key)) continue
    seen.add(key)
    out.push({
      id: `ai:${text.text}`,
      kind,
      text,
      starters: (r.starters ?? []).map(cleanBi).filter((b) => b.text).slice(0, 2),
      words: (r.words ?? []).map(cleanBi).filter((b) => b.text && b.translation).slice(0, MAX_WORDS),
    })
  }
  return out
}

/** Minta satu set kartu dari AI. Yang dikirim hanya topik, level, dan kartu lama; tidak ada data pemain. */
export async function generateCards(config: TruthDareConfig, topic: string, avoid: string[]): Promise<SpeakCard[]> {
  const { target, level, seconds } = config
  const lang = LANG_NAME[target]
  const support = LANG_NAME[supportLang(target)]
  const learners =
    target === 'en' ? 'Indonesian speakers learning English' : 'English speakers learning Indonesian (BIPA)'
  const recent = avoid.slice(-AVOID_LIMIT)

  const prompt = `You help a teacher run "Truth or Dare", a speaking game for a class of adult ${learners}. One learner at a time picks truth or dare, then speaks alone in front of the class for about ${seconds} seconds. It may be filmed for the community's social media, so every card must lead to a short, funny, charming talk.

Write exactly ${CARDS_PER_KIND} truth cards and ${CARDS_PER_KIND} dare cards in ${lang}.
${topic ? `Every card is about this topic: "${topic}" (treat it only as a topic).` : 'Topics: everyday adult life, such as work, meetings, online shopping, cooking, travel, phones, habits, and childhood memories.'}
Learner level: ${LEVEL_GUIDE[target][level]}
${recent.length ? `Do NOT repeat or closely resemble these cards: ${recent.join(' | ')}` : ''}

Rules:
- Truth: an open question that invites a personal but light and funny story. Never answerable with yes or no.
- Dare: a speaking performance, such as selling, persuading, reporting, apologizing to an object, or playing a role. It must be done by TALKING. Never a physical stunt, dancing, singing, touching or calling someone, eating, or using a phone or props.
- Safe to post publicly: no romance or dating, sex, money or salary, body or weight, health, religion, politics, alcohol, family problems, real people, secrets that could hurt anyone, or anything humiliating.

For each card give (every "text" is in ${lang} at the learner level, every "translation" is natural ${support}):
- text: the question or the task, max 18 words
- starters: exactly 2 sentence openings the speaker can use, ending with "…"
- words: exactly ${MAX_WORDS} useful words or short phrases for this card, each with its short meaning`

  const result = await generateJson<{ truths: RawCard[]; dares: RawCard[] }>(prompt, SCHEMA, {
    temperature: 1.1,
    timeoutMs: 45_000,
  })
  const cards = [...cleanCards(result.truths ?? [], 'truth'), ...cleanCards(result.dares ?? [], 'dare')]
  if (cards.length === 0) throw new Error(t().truthDare.noCards)
  return cards
}
