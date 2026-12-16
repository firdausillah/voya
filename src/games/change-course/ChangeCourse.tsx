import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import LoadingScreen from '../../components/LoadingScreen'
import { useT } from '../../i18n'
import { useImageSearch } from '../../lib/useImageSearch'
import PlayStep from './PlayStep'
import { generateScenes } from './sceneAi'
import { offlineScenes } from './sceneBank'
import SceneStep from './SceneStep'
import SetupStep from './SetupStep'
import { MAX_PLAYERS, MIN_PLAYERS } from './types'
import type { CourseConfig, Scene } from './types'

type Step = 'setup' | 'loading' | 'scene' | 'play'

const CONFIG_KEY = 'voya:change-course:config'
const DEFAULT_CONFIG: CourseConfig = { target: 'en', players: 2, level: 'beginner', timerOn: true, timerMinutes: 2 }

function loadConfig(): CourseConfig {
  try {
    const c: CourseConfig = { ...DEFAULT_CONFIG, ...JSON.parse(localStorage.getItem(CONFIG_KEY) ?? '{}') }
    return { ...c, players: Math.min(MAX_PLAYERS, Math.max(MIN_PLAYERS, c.players)) }
  } catch {
    return DEFAULT_CONFIG
  }
}

export default function ChangeCourse() {
  const t = useT()
  const [step, setStep] = useState<Step>('setup')
  const [config, setConfig] = useState<CourseConfig>(loadConfig)
  const [theme, setTheme] = useState('')
  const [source, setSource] = useState<'ai' | 'offline'>('offline')
  const [scenes, setScenes] = useState<Scene[]>([])
  const [index, setIndex] = useState(0)
  const [error, setError] = useState('')
  const [showTranslation, setShowTranslation] = useState(false)
  /** Naik tiap sesi baru atau saat kembali ke setup, supaya hasil AI lama diabaikan. */
  const session = useRef(0)
  const pending = useRef<Promise<Scene[]> | null>(null)
  const prefetched = useRef('')

  const bank = useMemo(() => offlineScenes(config.target, config.players), [config.target, config.players])
  const requests = useMemo(
    () => scenes.map((s) => (s.imageQuery ? { query: s.imageQuery, main: s.imagePlace || s.imageQuery } : null)),
    [scenes],
  )
  const { images, ensure, next: nextImage, reset: resetImages } = useImageSearch(requests)

  useEffect(() => {
    localStorage.setItem(CONFIG_KEY, JSON.stringify(config))
  }, [config])

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [step, index])

  // Gambar situasi sekarang + berikutnya, supaya pindah situasi terasa cepat.
  useEffect(() => {
    if (step !== 'scene' && step !== 'play') return
    void ensure(index)
    void ensure(index + 1)
  }, [step, index, ensure])

  const begin = (list: Scene[], at: number, from: 'ai' | 'offline') => {
    resetImages()
    setScenes(list)
    setIndex(at)
    setSource(from)
    setError('')
    setStep('scene')
  }

  const newSession = () => {
    pending.current = null
    return ++session.current
  }

  const toSetup = () => {
    newSession()
    setStep('setup')
  }

  const startAi = async (chosen: string) => {
    const id = newSession()
    setTheme(chosen)
    setError('')
    setStep('loading')
    try {
      const list = await generateScenes(config, chosen)
      if (id === session.current) begin(list, 0, 'ai')
    } catch (err) {
      if (id !== session.current) return
      setError((err as Error).message)
      setStep('setup')
    }
  }

  const startOffline = (at: number) => {
    newSession()
    begin(bank, at, 'offline')
  }

  /** Minta situasi tambahan; permintaan yang sedang berjalan dipakai ulang. */
  const fetchMore = useCallback(() => {
    if (pending.current) return pending.current
    const id = session.current
    const job = generateScenes(config, theme, scenes.map((s) => s.title.text))
      .then((more) => {
        if (id === session.current) setScenes((prev) => [...prev, ...more])
        return more
      })
      .finally(() => {
        if (id === session.current) pending.current = null
      })
    pending.current = job
    return job
  }, [config, theme, scenes])

  // Saat sampai di situasi terakhir dari AI, siapkan yang berikutnya di belakang layar.
  useEffect(() => {
    if (source !== 'ai' || (step !== 'scene' && step !== 'play') || index < scenes.length - 1) return
    const key = `${session.current}:${scenes.length}`
    if (prefetched.current === key) return
    prefetched.current = key
    fetchMore().catch(() => {
      /* dicoba lagi saat moderator meminta situasi baru */
    })
  }, [source, step, index, scenes.length, fetchMore])

  const nextScene = async () => {
    if (source === 'offline') {
      setIndex((i) => (i + 1) % scenes.length)
      setStep('scene')
      return
    }
    if (index + 1 >= scenes.length) {
      const id = session.current
      setStep('loading')
      try {
        await fetchMore()
      } catch (err) {
        if (id !== session.current) return
        setError((err as Error).message)
        toSetup()
        return
      }
      if (id !== session.current) return
    }
    setIndex(index + 1)
    setStep('scene')
  }

  const scene = scenes[index]
  const toggleTranslation = () => setShowTranslation((s) => !s)
  const changeImage = useCallback(() => void nextImage(index), [nextImage, index])

  if (step === 'loading') return <LoadingScreen lines={t.changeCourse.loading} label={theme} />

  if (step === 'scene' && scene) {
    return (
      <SceneStep
        scene={scene}
        image={images[index]}
        showTranslation={showTranslation}
        onToggleTranslation={toggleTranslation}
        onNextImage={changeImage}
        onAnother={nextScene}
        onBack={toSetup}
        onPlay={() => setStep('play')}
      />
    )
  }

  if (step === 'play' && scene) {
    return (
      <PlayStep
        key={index}
        scene={scene}
        config={config}
        image={images[index]}
        showTranslation={showTranslation}
        onToggleTranslation={toggleTranslation}
        onNextImage={changeImage}
        onNewScene={nextScene}
        onFinish={toSetup}
      />
    )
  }

  return (
    <SetupStep
      config={config}
      scenes={bank}
      initialTheme={theme}
      error={error}
      onChange={setConfig}
      onStart={startAi}
      onStartOffline={startOffline}
    />
  )
}
