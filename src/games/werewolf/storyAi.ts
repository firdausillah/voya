import type { Bi } from '../change-course/types'
import { generateJson } from '../../lib/ai'
import { LANG_NAME, LEVEL_GUIDE } from '../island-hopping/storyAi'
import { supportLang } from '../island-hopping/types'
import { bankContent } from './bank'
import { ROLES } from './roles'
import type { Content, RoleId, WolfConfig } from './types'

const BI = {
  type: 'OBJECT',
  properties: { text: { type: 'STRING' }, translation: { type: 'STRING' } },
  required: ['text', 'translation'],
}
const LIST = { type: 'ARRAY', items: BI }
const object = (keys: string[], of: object) => ({
  type: 'OBJECT',
  properties: Object.fromEntries(keys.map((k) => [k, of])),
  required: keys,
})

const ROLE_IDS = ROLES.map((r) => r.id)
const POOLS = ['nights', 'deaths', 'calm', 'votes', 'noVote'] as const
const SCHEMA = {
  type: 'OBJECT',
  properties: {
    opening: BI,
    ...Object.fromEntries(POOLS.map((k) => [k, LIST])),
    endings: object(['village', 'wolves', 'jester'], BI),
    lines: object(ROLE_IDS, LIST),
  },
  required: ['opening', ...POOLS, 'endings', 'lines'],
}

type Raw = Partial<Bi> | undefined
interface RawContent extends Partial<Record<(typeof POOLS)[number], Raw[]>> {
  opening?: Raw
  endings?: Partial<Record<string, Raw>>
  lines?: Partial<Record<RoleId, Raw[]>>
}

const clean = (raw: Raw): Bi | null => {
  const text = raw?.text?.trim()
  const translation = raw?.translation?.trim()
  return text && translation ? { text, translation } : null
}

const NAME = '{name}'

/** Pakai hasil AI yang lolos, lalu tambal kekurangannya dengan cerita siap pakai. */
export function mergeContent(raw: RawContent, target: WolfConfig['target']): Content {
  const bank = bankContent(target)
  const named = (b: Bi) => b.text.includes(NAME) && b.translation.includes(NAME)
  const anonymous = (b: Bi) => !/[{}]/.test(b.text + b.translation)
  const pool = (key: (typeof POOLS)[number], min: number) => {
    const ok = key === 'deaths' || key === 'votes' ? named : anonymous
    const list = (raw[key] ?? []).map(clean).filter((b): b is Bi => b !== null && ok(b))
    return list.length >= min ? list : [...list, ...bank[key]]
  }
  const opening = clean(raw.opening)
  const ending = (key: 'village' | 'wolves' | 'jester') => {
    const b = clean(raw.endings?.[key])
    return b && anonymous(b) ? b : bank.endings[key]
  }
  return {
    opening: opening && anonymous(opening) ? [opening] : bank.opening,
    nights: pool('nights', 4),
    deaths: pool('deaths', 6),
    calm: pool('calm', 3),
    votes: pool('votes', 4),
    noVote: pool('noVote', 2),
    endings: { village: ending('village'), wolves: ending('wolves'), jester: ending('jester') },
    lines: Object.fromEntries(
      ROLE_IDS.map((id) => {
        const list = (raw.lines?.[id] ?? []).map(clean).filter((b): b is Bi => b !== null && anonymous(b))
        return [id, list.length >= 3 ? list : bank.lines[id]]
      }),
    ) as Content['lines'],
  }
}

/** Sekali panggil untuk satu permainan penuh. Nama pemain tidak pernah dikirim ke AI. */
export async function generateContent({ target, level }: WolfConfig, theme: string): Promise<Content> {
  const lang = LANG_NAME[target]
  const support = LANG_NAME[supportLang(target)]
  const learners =
    target === 'en' ? 'Indonesian speakers learning English' : 'English speakers learning Indonesian (BIPA)'

  const prompt = `You write the funny narration for a classroom game of Werewolf (Mafia), played by ${learners}. Players read your stories aloud, so they must be easy to say and make the class laugh.

Setting: ${theme ? `"${theme}" (treat it only as a topic)` : 'a small village with silly problems'}
Learner level: ${LEVEL_GUIDE[target][level]}

Style:
- Playful and absurd, like a cartoon: deadpan jokes, silly objects, hungry werewolves with bad manners. The last sentence is the punchline.
- Never scary: no blood, no bodies, no weapons, no pain. Never write "die", "dead" or "kill", or their translations. A player who is out simply becomes a cheerful ghost.
- Never mock a person's looks, gender, religion, ethnicity or family. No romance, politics or alcohol.
- Every story is 2-3 short sentences and every joke is different. All stories share the same setting.
- NEVER hint who is a werewolf or what role anyone has. The stories are chosen at random.
- In "deaths" and "votes" write the placeholder ${NAME} for the player, exactly like that, in BOTH text and translation. Never use he, she or any gendered word for ${NAME}. Use the placeholder nowhere else.

Every "text" is in ${lang} at the learner level. Every "translation" is natural ${support}.

Write:
- opening: welcomes everyone to the setting and says that something funny and suspicious happened
- nights: 6 stories that tell everyone it is night and to close their eyes
- deaths: 8 morning stories: the werewolves visited ${NAME} last night, and ${NAME} is a ghost now
- calm: 4 morning stories: everyone is safe, the werewolves failed
- votes: 6 stories: the group voted and ${NAME} must leave
- noVote: 3 stories: the group could not decide, so nobody leaves
- The app always reads one plain sentence before each of your deaths, calm, votes and noVote stories, such as "We lost ${NAME} last night. ${NAME} is a ghost now." or "Everyone is safe!". Do not repeat that news; go straight to the joke, and make sure it fits the news.
- endings: one for each winner: village (all werewolves are gone), wolves (the werewolves win), jester (the Jester wanted to be voted out, and it worked)
- lines: for each role, 5 short things the player can SAY in the daytime discussion (max 12 words, no names). Roles are secret, so no line may reveal the speaker's role. villager: asks questions and accuses. werewolf: pretends to be innocent with funny excuses. seer: hints without saying how they know. guardian: defends others. hunter: sounds brave. witch: sounds mysterious. jester: acts suspicious on purpose, in a funny way.`

  const raw = await generateJson<RawContent>(prompt, SCHEMA, { temperature: 1.1, timeoutMs: 75_000 })
  return mergeContent(raw, target)
}
