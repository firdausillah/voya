import { useCallback, useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { hasAiKey, useSettings } from '../../lib/settings'
import type { OfflineTheme } from './offlineBank'
import IntroStep from './IntroStep'
import PlayStep from './PlayStep'
import RecapStep from './RecapStep'
import SetupStep from './SetupStep'
import ThemeStep from './ThemeStep'
import { generateMoreWords, generateStory } from './storyAi'
import { MAX_WORDS, wordPlan } from './types'
import type { GameConfig, StoryIntro, StoryWord } from './types'
import { useWordImages } from './useWordImages'
import Icon from '../../components/Icon'
import { useT } from '../../i18n'

type Step = 'setup' | 'theme' | 'loading' | 'intro' | 'play' | 'recap'

const CONFIG_KEY = 'voya:island-hopping:config'
/** Kunci lama dari masa "Chain Story", dibaca sekali supaya pengaturan tidak hilang. */
const OLD_CONFIG_KEY = 'speaking-class:chain-story:config'

const DEFAULT_CONFIG: GameConfig = { target: 'en', players: 5, rounds: 2, level: 'beginner', timerOn: false, timerMinutes: 1 }

function loadConfig(): GameConfig {
  try {
    const raw = localStorage.getItem(CONFIG_KEY) ?? localStorage.getItem(OLD_CONFIG_KEY) ?? '{}'
    return { ...DEFAULT_CONFIG, ...JSON.parse(raw) }
  } catch {
    return DEFAULT_CONFIG
  }
}

function LoadingScreen({ theme }: { theme: string }) {
  const t = useT()
  const lines = t.island.loading
  const [line, setLine] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setLine((l) => l + 1), 2500)
    return () => clearInterval(id)
  }, [])
  return (
    <div className="page center-page">
      <img className="page-art bob" src="/brand/mascot-think.webp" width={656} height={1144} alt="" />
      <h1>{lines[Math.min(line, lines.length - 1)]}</h1>
      <p className="lead"><Icon name="book" /> {theme}</p>
      <div className="dots">
        <span />
        <span />
        <span />
      </div>
    </div>
  )
}

export default function IslandHopping() {
  const navigate = useNavigate()
  const settings = useSettings()
  const [step, setStep] = useState<Step>('setup')
  const [config, setConfig] = useState<GameConfig>(loadConfig)
  const [theme, setTheme] = useState('')
  const [source, setSource] = useState<'ai' | 'offline'>('ai')
  const [words, setWords] = useState<StoryWord[]>([])
  const [intro, setIntro] = useState<StoryIntro | null>(null)
  const [index, setIndex] = useState(0)
  const [error, setError] = useState('')
  const [loadingMore, setLoadingMore] = useState(false)
  const [moreError, setMoreError] = useState('')
  const [gameId, setGameId] = useState(0)
  const requestId = useRef(0)

  const { images, ensure, next, reset: resetImages } = useWordImages(words, config.target)

  useEffect(() => {
    localStorage.setItem(CONFIG_KEY, JSON.stringify(config))
  }, [config])

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [step])

  const beginGame = useCallback((t: string, story: StoryIntro, list: StoryWord[], src: 'ai' | 'offline') => {
    resetImages()
    setTheme(t)
    setIntro(story)
    setWords(list)
    setSource(src)
    setIndex(0)
    setMoreError('')
    setGameId((g) => g + 1)
    setStep(story.opening ? 'intro' : 'play')
  }, [resetImages])

  const startAi = useCallback(
    async (t: string) => {
      const id = ++requestId.current
      setTheme(t)
      setError('')
      setStep('loading')
      try {
        const story = await generateStory(config.target, t, config.level, wordPlan(config.players, config.rounds).total)
        if (id !== requestId.current) return
        beginGame(t, story.intro, story.words, 'ai')
      } catch (err) {
        if (id !== requestId.current) return
        setError((err as Error).message)
        setStep('theme')
      }
    },
    [config.target, config.level, config.players, config.rounds, beginGame],
  )

  const startOffline = useCallback(
    (t: OfflineTheme) => {
      setError('')
      beginGame(t.title, t.intro, t.words, 'offline')
    },
    [beginGame],
  )

  const addMore = useCallback(async () => {
    setLoadingMore(true)
    setMoreError('')
    try {
      const more = await generateMoreWords(config.target, theme, config.level, Math.min(config.players, MAX_WORDS), words.map((w) => w.word), intro ?? undefined)
      setWords((prev) => [...prev, ...more])
      setIndex((i) => i + 1)
    } catch (err) {
      setMoreError((err as Error).message)
    } finally {
      setLoadingMore(false)
    }
  }, [config.target, theme, config.level, config.players, words, intro])

  const replay = () => {
    if (source === 'offline') {
      if (intro) beginGame(theme, intro, [...words], 'offline')
    } else {
      void startAi(theme)
    }
  }

  switch (step) {
    case 'setup':
      return <SetupStep config={config} onChange={setConfig} onNext={() => setStep('theme')} />
    case 'theme':
      return (
        <ThemeStep
          config={config}
          initialTheme={theme}
          error={error}
          onBack={() => setStep('setup')}
          onStart={startAi}
          onStartOffline={startOffline}
        />
      )
    case 'loading':
      return <LoadingScreen theme={theme} />
    case 'intro':
      return intro ? (
        <IntroStep theme={theme} intro={intro} target={config.target} onStart={() => setStep('play')} onBack={() => setStep('theme')} />
      ) : null
    case 'play':
      return (
        <PlayStep
          key={gameId}
          theme={theme}
          intro={intro}
          config={config}
          words={words}
          index={index}
          images={images}
          ensureImage={ensure}
          nextImage={next}
          canAddMore={source === 'ai' && hasAiKey(settings)}
          loadingMore={loadingMore}
          moreError={moreError}
          onNext={() => setIndex((i) => Math.min(i + 1, words.length - 1))}
          onAddMore={addMore}
          onFinish={() => setStep('recap')}
        />
      )
    case 'recap':
      return (
        <RecapStep
          theme={theme}
          intro={intro}
          config={config}
          words={words.slice(0, index + 1)}
          images={images}
          onReplay={replay}
          onNewTheme={() => setStep('theme')}
          onMenu={() => navigate('/')}
        />
      )
  }
}
