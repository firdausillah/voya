import { generateJson } from '../../lib/ai'
import { t } from '../../i18n'
import { supportLang } from './types'
import type { Level, StoryIntro, StoryWord, TargetLang, ThemeIdea, WordKind } from './types'

export const LANG_NAME: Record<TargetLang, string> = { en: 'English', id: 'Indonesian (Bahasa Indonesia)' }

export const LEVEL_GUIDE: Record<TargetLang, Record<Level, string>> = {
  en: {
    beginner:
      'Beginner (CEFR A1-A2): very common, everyday words; short simple example sentences (max ~10 words); simple sentence starters.',
    intermediate:
      'Intermediate (CEFR B1-B2): wider vocabulary including some less common words; example sentences may use compound sentences and varied tenses.',
    advanced:
      'Advanced (CEFR C1): rich and precise vocabulary, idiomatic collocations; example sentences may be complex and descriptive.',
  },
  id: {
    beginner:
      'Beginner (BIPA 1-2, about CEFR A1-A2): very common everyday Indonesian words; short simple sentences (max ~8 words) with basic affixes (ber-, me-); avoid slang and regional words.',
    intermediate:
      'Intermediate (BIPA 3-5, about CEFR B1-B2): wider vocabulary, common affixes (me-kan, di-, ter-, ke-an), compound sentences with conjunctions like "karena", "tetapi", "ketika".',
    advanced:
      'Advanced (BIPA 6-7, about CEFR C1): rich, precise vocabulary, natural collocations and idioms (ungkapan); complex, descriptive sentences in standard Indonesian.',
  },
}

/** Konteks permainan untuk AI, sesuai bahasa yang dilatih. */
function gameIntro(target: TargetLang) {
  const who =
    target === 'en'
      ? 'an English teacher in Indonesia whose students are Indonesian speakers learning English'
      : 'a teacher of Indonesian as a foreign language (BIPA) whose students are English speakers learning Indonesian'
  return `You help ${who} run "Island Hopping", a speaking game where students take turns adding one sentence to a shared story. Each student sees ONE word (with a picture if it is an object) and must say a sentence in ${LANG_NAME[target]} that uses the word and continues the story.`
}

/** Rasio yang disepakati: minimal 70% benda konkret, maksimal 30% abstrak. */
export const MAX_ABSTRACT_RATIO = 0.3

const THEME_SCHEMA = {
  type: 'OBJECT',
  properties: {
    themes: {
      type: 'ARRAY',
      items: {
        type: 'OBJECT',
        properties: {
          title: { type: 'STRING' },
          titleTranslation: { type: 'STRING' },
          description: { type: 'STRING' },
          emoji: { type: 'STRING' },
        },
        required: ['title', 'titleTranslation', 'description', 'emoji'],
      },
    },
  },
  required: ['themes'],
}

export async function suggestThemes(target: TargetLang, level: Level, avoid: string[] = []): Promise<ThemeIdea[]> {
  const support = LANG_NAME[supportLang(target)]
  const prompt = `${gameIntro(target)}

Suggest exactly 3 story themes for learners at this level: ${LEVEL_GUIDE[target][level]}

Rules:
- The 3 themes must be clearly different from each other in genre and setting (e.g., one adventure/fantasy, one everyday life, one mystery/sci-fi/funny).
- Each theme must be rich in concrete, picturable objects so a story can be built from them.
- Keep it fun and appropriate for a classroom.${target === 'id' ? '\n- Settings and details that feel natural in Indonesia are welcome, but not required.' : ''}
${avoid.length ? `- Do NOT suggest these or very similar themes: ${avoid.join('; ')}.` : ''}

For each theme give:
- title: short title in ${LANG_NAME[target]} (2-6 words), e.g. ${target === 'en' ? '"Medieval Kingdom and a Dragon"' : '"Kerajaan Kuno dan Seekor Naga"'}
- titleTranslation: ${support} translation of the title
- description: one short sentence in ${LANG_NAME[target]} that sets the scene (max 18 words)
- emoji: one fitting emoji`

  const result = await generateJson<{ themes: ThemeIdea[] }>(prompt, THEME_SCHEMA, { temperature: 1.2, timeoutMs: 20_000 })
  return (result.themes ?? []).filter((t) => t.title).slice(0, 3)
}

const WORD_ITEMS_SCHEMA = {
      type: 'ARRAY',
      items: {
        type: 'OBJECT',
        properties: {
          word: { type: 'STRING' },
          translation: { type: 'STRING' },
          kind: { type: 'STRING', enum: ['concrete', 'abstract'] },
          partOfSpeech: { type: 'STRING' },
          imageQuery: { type: 'STRING' },
          hint: {
            type: 'OBJECT',
            properties: {
              example: { type: 'STRING' },
              exampleTranslation: { type: 'STRING' },
              starters: { type: 'ARRAY', items: { type: 'STRING' } },
            },
            required: ['example', 'exampleTranslation', 'starters'],
          },
        },
        required: ['word', 'translation', 'kind', 'partOfSpeech', 'imageQuery', 'hint'],
      },
}

const WORDS_SCHEMA = {
  type: 'OBJECT',
  properties: { words: WORD_ITEMS_SCHEMA },
  required: ['words'],
}

const INTRO_SCHEMA = {
  type: 'OBJECT',
  properties: {
    opening: { type: 'STRING' },
    openingTranslation: { type: 'STRING' },
    hero: { type: 'STRING' },
    place: { type: 'STRING' },
    goal: { type: 'STRING' },
  },
  required: ['opening', 'openingTranslation', 'hero', 'place', 'goal'],
}

const STORY_SCHEMA = {
  type: 'OBJECT',
  properties: { intro: INTRO_SCHEMA, words: WORD_ITEMS_SCHEMA },
  required: ['intro', 'words'],
}

/**
 * Pastikan rasio konkret/abstrak sesuai aturan dan tidak ada kata ganda.
 * Kelebihan kata abstrak dibuang dari belakang.
 */
export function normalizeWords(raw: StoryWord[], exclude: string[] = []): StoryWord[] {
  const seen = new Set(exclude.map((w) => w.toLowerCase().trim()))
  const cleaned: StoryWord[] = []
  for (const w of raw) {
    const word = (w.word ?? '').trim()
    if (!word || seen.has(word.toLowerCase())) continue
    seen.add(word.toLowerCase())
    const imageQuery = (w.imageQuery ?? '').trim()
    const kind: WordKind = w.kind === 'concrete' ? 'concrete' : 'abstract'
    cleaned.push({
      word,
      translation: (w.translation ?? '').trim(),
      kind,
      partOfSpeech: (w.partOfSpeech ?? '').trim(),
      imageQuery: kind === 'concrete' ? imageQuery || word : '',
      hint: {
        example: w.hint?.example?.trim() ?? '',
        exampleTranslation: w.hint?.exampleTranslation?.trim() ?? '',
        starters: (w.hint?.starters ?? []).map((s) => s.trim()).filter(Boolean).slice(0, 3),
      },
    })
  }

  // Buang kata abstrak berlebih (dari belakang) sampai rasionya <= 30%.
  let abstractCount = cleaned.filter((w) => w.kind === 'abstract').length
  for (let i = cleaned.length - 1; i >= 0 && abstractCount / cleaned.length > MAX_ABSTRACT_RATIO; i--) {
    if (cleaned[i].kind === 'abstract') {
      cleaned.splice(i, 1)
      abstractCount--
    }
  }
  return cleaned
}

/** Minta sedikit lebih banyak dari target karena sebagian kata bisa terbuang. */
function withBuffer(target: number) {
  return target + Math.ceil(target * 0.15) + 2
}

/**
 * Pangkas daftar kata supaya pas `target`. Yang dibuang kata di bagian tengah,
 * supaya awal dan penutup cerita tetap ada. Rasio 70/30 tetap dijaga.
 */
export function fitToTarget(words: StoryWord[], target: number): StoryWord[] {
  const list = [...words]
  const removeFromMiddle = (kind: StoryWord['kind']) => {
    const mid = Math.floor(list.length / 2)
    for (let d = 0; d < list.length; d++) {
      for (const i of [mid + d, mid - d]) {
        if (i > 0 && i < list.length - 1 && list[i].kind === kind) {
          list.splice(i, 1)
          return true
        }
      }
    }
    return false
  }
  const allowedAbstract = Math.floor(target * MAX_ABSTRACT_RATIO)
  while (list.length > target && list.filter((w) => w.kind === 'abstract').length > allowedAbstract) {
    if (!removeFromMiddle('abstract')) break
  }
  while (list.length > target) {
    if (!removeFromMiddle('concrete') && !removeFromMiddle('abstract')) list.splice(list.length - 2, 1)
  }
  return list
}

function wordsPrompt(target: TargetLang, theme: string, level: Level, count: number, previous: string[], intro?: StoryIntro) {
  const abstractMax = Math.floor(count * MAX_ABSTRACT_RATIO)
  const concreteMin = count - abstractMax
  const lang = LANG_NAME[target]
  const support = LANG_NAME[supportLang(target)]
  const examples =
    target === 'en'
      ? { concrete: 'castle, sword, horse, crown', abstract: 'courage, escape, brave, suddenly', starters: '"Inside the castle, there was…", "Who lived in the castle?"' }
      : { concrete: 'kastil, pedang, kuda, mahkota', abstract: 'keberanian, kabur, berani, tiba-tiba', starters: '"Di dalam kastil, ada…", "Siapa yang tinggal di kastil?"' }
  return `Story theme: "${theme}"
Language being practiced: ${lang}. Translations are in ${support}.
Learner level: ${LEVEL_GUIDE[target][level]}
${intro ? `Story context (keep everything consistent with it): main character: ${intro.hero}; setting: ${intro.place}; goal/problem: ${intro.goal}.\nOpening already read to the class: "${intro.opening}"` : ''}

Create exactly ${count} words, ordered so that they follow a natural story arc (setting → characters → problem → adventure → ending). Each word should feel like a natural next step after the previous one.
${previous.length ? `The story has already used these words, so CONTINUE the story from where they left off and do NOT repeat any of them: ${previous.join(', ')}.` : ''}

Word mix rules (very important):
- At least ${concreteMin} words must have kind "concrete": tangible nouns that can be shown clearly in a stock photo or illustration (e.g., ${examples.concrete}).
- At most ${abstractMax} words may have kind "abstract": abstract nouns, verbs, or adjectives that cannot be photographed clearly (e.g., ${examples.abstract}). Spread them out; never put two abstract words next to each other.
- No duplicate words. Use single words or very short compounds (max 2 words).
- Choose vocabulary appropriate for the learner level.

For each word provide:
- word: the word in ${lang} (lowercase unless it is a proper noun)${target === 'id' ? '; use standard Indonesian (KBBI), not slang' : ''}
- translation: the ${support} translation (short, natural)
- kind: "concrete" or "abstract"
- partOfSpeech: one English label: noun, verb, adjective, adverb, pronoun, preposition, conjunction, or interjection
- imageQuery: for concrete words, an ENGLISH stock-photo search query of 2-4 words that shows the object clearly and fits the theme (e.g., "medieval stone castle", "golden royal crown"). Always English, even when practicing Indonesian. For abstract words, an empty string.
- hint.example: one example sentence in ${lang} that uses the word and fits this story${intro ? ' (use the main character when natural)' : ''}, at the learner level
- hint.exampleTranslation: ${support} translation of the example sentence
- hint.starters: 2 short sentence starters or guiding questions in ${lang} that help a student make their OWN sentence with the word (e.g., ${examples.starters})`
}


function cleanIntro(raw: Partial<StoryIntro> | undefined): StoryIntro {
  return {
    opening: raw?.opening?.trim() ?? '',
    openingTranslation: raw?.openingTranslation?.trim() ?? '',
    hero: raw?.hero?.trim() ?? '',
    place: raw?.place?.trim() ?? '',
    goal: raw?.goal?.trim() ?? '',
  }
}

/** Satu panggilan AI: cerita pembuka + daftar kata, supaya keduanya selaras. */
export async function generateStory(
  target: TargetLang,
  theme: string,
  level: Level,
  count: number,
): Promise<{ intro: StoryIntro; words: StoryWord[] }> {
  const lang = LANG_NAME[target]
  const support = LANG_NAME[supportLang(target)]
  const ex =
    target === 'en'
      ? { hook: '"But then, something strange happened…"', hero: '"Lina, a brave princess"', place: '"the Kingdom of Eldoria"', goal: '"save the village from a dragon"' }
      : { hook: '"Tetapi kemudian, sesuatu yang aneh terjadi…"', hero: '"Lina, putri yang pemberani"', place: '"Kerajaan Eldoria"', goal: '"menyelamatkan desa dari naga"' }
  const prompt = `${gameIntro(target)}

First, write an OPENING for the story that the teacher reads aloud before player 1 starts. It sets the context so every student's sentence stays connected.
- intro.opening: 3-4 short sentences in ${lang} at the learner level. Introduce the main character (give them a simple name), the setting, and the problem or goal. End with an open hook that invites the next sentence (e.g., ${ex.hook}). Do NOT solve the problem, and do NOT use any of the words from the word list below.
- intro.openingTranslation: natural ${support} translation of the opening
- intro.hero: the main character in max 5 words, in ${lang} (e.g., ${ex.hero})
- intro.place: the setting in max 5 words, in ${lang} (e.g., ${ex.place})
- intro.goal: the goal or problem in max 7 words, in ${lang} (e.g., ${ex.goal})

Then create the word list. The words continue the story right after the opening.
${wordsPrompt(target, theme, level, withBuffer(count), [])}`

  const result = await generateJson<{ intro: StoryIntro; words: StoryWord[] }>(prompt, STORY_SCHEMA, {
    temperature: 1,
    timeoutMs: 75_000,
  })
  const intro = cleanIntro(result.intro)
  const openingWords = new Set(intro.opening.toLowerCase().match(/[a-z]+/g) ?? [])
  // Kata yang sudah disebut di pembuka dibuang (AI diminta membuat kata cadangan).
  // Kalau jadi kurang dari target, kata itu dipakai lagi di posisi aslinya.
  const raw = result.words ?? []
  const withoutOpening = normalizeWords(raw.filter((w) => !openingWords.has(w.word?.toLowerCase())))
  let words = withoutOpening.length >= count ? withoutOpening : normalizeWords(raw)
  if (words.length === 0) {
    throw new Error(t().errors.noWords)
  }
  // Jarang terjadi: kalau kurang dari target, minta tambahan sekali supaya giliran tetap adil.
  if (words.length < count) {
    try {
      const extra = await generateMoreWords(target, theme, level, count - words.length, words.map((w) => w.word), intro)
      words = [...words, ...extra]
    } catch {
      /* tetap main dengan kata yang ada */
    }
  }
  return { intro, words: fitToTarget(words, count) }
}

/** Tambahan kata untuk melanjutkan cerita yang sedang berjalan. */
export async function generateMoreWords(
  target: TargetLang,
  theme: string,
  level: Level,
  count: number,
  previous: string[],
  intro?: StoryIntro,
): Promise<StoryWord[]> {
  const prompt = `${gameIntro(target)}\n\n${wordsPrompt(target, theme, level, withBuffer(count), previous, intro)}`
  const result = await generateJson<{ words: StoryWord[] }>(prompt, WORDS_SCHEMA, { temperature: 1, timeoutMs: 60_000 })
  const words = normalizeWords(result.words ?? [], previous)
  if (words.length === 0) {
    throw new Error(t().errors.noMoreWords)
  }
  return fitToTarget(words, count)
}
