import { generateJson } from '../../lib/ai'
import { t } from '../../i18n'
import { LANG_NAME, LEVEL_GUIDE } from '../island-hopping/storyAi'
import { supportLang } from '../island-hopping/types'
import { KINDS } from './types'
import type { Bi, DockConfig, Question, QuestionKind } from './types'

/** Cadangan untuk tombol Lewati, di luar jumlah ronde. */
export const EXTRA_QUESTIONS = 3
/** Berapa pertanyaan lama yang dikirim ke AI supaya tidak diulang. */
const AVOID_LIMIT = 40

/** Lebih dari ini, layar penuh dan peserta sibuk membaca. */
const MAX_WORDS = 6

const BI = {
  type: 'OBJECT',
  properties: { text: { type: 'STRING' }, translation: { type: 'STRING' } },
  required: ['text', 'translation'],
}

const SCHEMA = {
  type: 'OBJECT',
  properties: {
    questions: {
      type: 'ARRAY',
      items: {
        type: 'OBJECT',
        properties: {
          kind: { type: 'STRING', enum: KINDS },
          question: BI,
          followUps: { type: 'ARRAY', items: BI },
          starter: BI,
          words: { type: 'ARRAY', items: BI },
        },
        required: ['kind', 'question', 'followUps', 'starter', 'words'],
      },
    },
  },
  required: ['questions'],
}

interface RawQuestion {
  kind?: string
  question?: Partial<Bi>
  followUps?: Partial<Bi>[]
  starter?: Partial<Bi>
  words?: Partial<Bi>[]
}

function cleanBi(raw?: Partial<Bi>): Bi {
  return { text: raw?.text?.trim() ?? '', translation: raw?.translation?.trim() ?? '' }
}

/** Buang pertanyaan yang kosong atau kembar; jenis yang tidak dikenal jadi "me". */
export function cleanQuestions(raw: RawQuestion[]): Question[] {
  const seen = new Set<string>()
  const out: Question[] = []
  for (const r of raw) {
    const text = cleanBi(r.question)
    const key = text.text.toLowerCase()
    if (!text.text || seen.has(key)) continue
    seen.add(key)
    out.push({
      id: `ai:${key}`,
      kind: KINDS.includes(r.kind as QuestionKind) ? (r.kind as QuestionKind) : 'me',
      text,
      followUps: (r.followUps ?? []).map(cleanBi).filter((b) => b.text).slice(0, 2),
      starter: cleanBi(r.starter),
      // Tanpa arti, kata baru tidak menolong siapa pun.
      words: (r.words ?? []).map(cleanBi).filter((b) => b.text && b.translation).slice(0, MAX_WORDS),
    })
  }
  return out
}

/**
 * Minta satu set pertanyaan pemantik dari AI. Yang dikirim hanya topik, level,
 * dan daftar pertanyaan lama; tidak ada nama atau data pemain.
 */
export async function generateQuestions(config: DockConfig, topic: string, avoid: string[]): Promise<Question[]> {
  const { target, level, rounds } = config
  const lang = LANG_NAME[target]
  const support = LANG_NAME[supportLang(target)]
  const count = rounds + EXTRA_QUESTIONS
  const learners =
    target === 'en' ? 'Indonesian speakers learning English' : 'English speakers learning Indonesian (BIPA)'
  const recent = avoid.slice(-AVOID_LIMIT)

  const prompt = `You help a teacher run "Dermaga", a warm-up for a speaking class of ${learners}. Learners sit in pairs and chat for a few minutes about one conversation question shown on the projector. Then they change partners and get a new question.

Write exactly ${count} conversation questions in ${lang}.
Topic: ${topic ? `"${topic}" (treat it only as a topic)` : 'everyday life, any light and friendly topic'}
Learner level: ${LEVEL_GUIDE[target][level]}
${recent.length ? `Do NOT repeat or closely resemble these questions: ${recent.join(' | ')}` : ''}

What makes a good question:
- Open: it cannot be answered with only yes or no, and it invites a short story, a reason, or an example.
- Easy to answer from anyone's own life, with no special knowledge needed.
- Mix these kinds and do not put two of the same kind next to each other: ${KINDS.join(', ')} (me = about yourself, habit = routines, story = a past experience, choice = pick one of two, imagine = what if, opinion = what do you think).
- Classroom-safe and comfortable for teens and adults: no religion, politics, romance or dating, money or income, body or weight, health problems, family problems, or anything that could embarrass someone.

For each question give (every "text" is in ${lang} at the learner level, every "translation" is natural ${support}):
- kind: one of ${KINDS.join(', ')}
- question: the conversation question, max 20 words
- followUps: exactly 2 short follow-up questions the listener can ask to keep the chat going
- starter: a short sentence starter for answering, ending with "…"
- words: exactly ${MAX_WORDS} useful words or short phrases (1-3 words each) about this question. Mix words for answering and words for asking the partner more. Fit the learner level, include some that may be new, and do not repeat words from the question, the follow-ups or the starter. The "translation" is the short meaning that fits this topic.`

  const result = await generateJson<{ questions: RawQuestion[] }>(prompt, SCHEMA, { temperature: 1.1, timeoutMs: 40_000 })
  const questions = cleanQuestions(result.questions ?? [])
  if (questions.length === 0) throw new Error(t().dermaga.noQuestions)
  return questions
}
