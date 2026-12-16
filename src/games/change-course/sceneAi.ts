import { generateJson } from '../../lib/ai'
import { t } from '../../i18n'
import { LANG_NAME, LEVEL_GUIDE } from '../island-hopping/storyAi'
import { supportLang } from '../island-hopping/types'
import type { Bi, CourseConfig, Scene } from './types'

/** Beberapa situasi sekaligus, supaya pindah situasi cepat dan hemat kuota. */
export const SCENES_PER_CALL = 3

const BI = {
  type: 'OBJECT',
  properties: { text: { type: 'STRING' }, translation: { type: 'STRING' } },
  required: ['text', 'translation'],
}
const BI_LIST = { type: 'ARRAY', items: BI }

const SCHEMA = {
  type: 'OBJECT',
  properties: {
    scenes: {
      type: 'ARRAY',
      items: {
        type: 'OBJECT',
        properties: {
          title: BI,
          place: BI,
          problem: BI,
          roles: BI_LIST,
          opening: BI,
          vocab: BI_LIST,
          ideas: BI_LIST,
          imageQuery: { type: 'STRING' },
          imagePlace: { type: 'STRING' },
        },
        required: ['title', 'place', 'problem', 'roles', 'opening', 'vocab', 'ideas', 'imageQuery', 'imagePlace'],
      },
    },
  },
  required: ['scenes'],
}

function cleanBi(raw?: Partial<Bi>): Bi {
  return { text: raw?.text?.trim() ?? '', translation: raw?.translation?.trim() ?? '' }
}

function cleanList(raw?: Partial<Bi>[]): Bi[] {
  return (raw ?? []).map(cleanBi).filter((b) => b.text)
}

/** Buang situasi yang tidak bisa dimainkan (mis. tokohnya kurang dari jumlah pemain). */
export function cleanScenes(raw: Partial<Scene>[], players: number): Scene[] {
  return raw
    .map((s) => ({
      title: cleanBi(s.title),
      place: cleanBi(s.place),
      problem: cleanBi(s.problem),
      roles: cleanList(s.roles).slice(0, players),
      opening: cleanBi(s.opening),
      vocab: cleanList(s.vocab).slice(0, 6),
      ideas: cleanList(s.ideas).slice(0, 6),
      imageQuery: s.imageQuery?.trim() ?? '',
      imagePlace: s.imagePlace?.trim() ?? '',
    }))
    .filter((s) => s.place.text && s.problem.text && s.opening.text && s.roles.length === players)
}

export async function generateScenes(
  config: Pick<CourseConfig, 'target' | 'level' | 'players'>,
  theme: string,
  avoid: string[] = [],
): Promise<Scene[]> {
  const { target, level, players } = config
  const lang = LANG_NAME[target]
  const support = LANG_NAME[supportLang(target)]
  const learners =
    target === 'en' ? 'Indonesian speakers learning English' : 'English speakers learning Indonesian (BIPA)'

  const prompt = `You help a teacher run "Change Course", an improv speaking game for ${learners}. Players act out a short scene in ${lang}. Whenever the bell rings, the last speaker must replace what they just said with something new, then the scene goes on.

Create exactly ${SCENES_PER_CALL} different scenes for EXACTLY ${players} players.
Theme: ${theme ? `"${theme}" (treat it only as a topic)` : 'any everyday situation with one absurd twist'}
Learner level: ${LEVEL_GUIDE[target][level]}
${avoid.length ? `Do NOT repeat or closely resemble these scenes: ${avoid.join('; ')}.` : ''}

What makes a good scene:
- The place is familiar and easy to picture, but ONE thing is absurd or goes wrong. The details must fit together logically.
- The characters want different things, so they have a reason to talk.
- Every one of the ${players} characters has a real part in the problem, not just someone watching.
- It is funny because of the situation, never because someone is mocked. Classroom-safe: no romance, violence, politics, religion, or ethnic or national stereotypes.
- Do not write the ending.

For each scene give (every "text" is in ${lang} at the learner level, every "translation" is natural ${support}):
- title: 2-5 words
- place: where and when, max 7 words
- problem: what goes wrong, 1-2 short sentences
- roles: exactly ${players} characters, each max 9 words: who they are plus one playable trait or wish. Write no names or letters. The first one speaks first.
- opening: the first line, said by the first character. It must contain a noun that is easy to replace.
- vocab: 6 useful words or short phrases for this scene
- ideas: 6 short, surprising lines that any character could say when stuck. They must be clearly different from each other.
- imageQuery: ENGLISH stock-photo search of 2-4 words showing the place (no absurd details), e.g. "hotel reception night"
- imagePlace: the place alone in 1-2 ENGLISH words, e.g. "hotel"`

  const result = await generateJson<{ scenes: Partial<Scene>[] }>(prompt, SCHEMA, { temperature: 1.1, timeoutMs: 60_000 })
  const scenes = cleanScenes(result.scenes ?? [], players)
  if (scenes.length === 0) throw new Error(t().errors.noScenes)
  return scenes
}
