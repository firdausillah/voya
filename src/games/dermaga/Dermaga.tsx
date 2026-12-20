import { useEffect, useRef, useState } from 'react'
import LoadingScreen from '../../components/LoadingScreen'
import { useT } from '../../i18n'
import { bankQuestions } from './bank'
import { forgetSeen, loadSeen, pickQuestion, rememberSeen, seenTexts } from './memory'
import { generateQuestions } from './questionAi'
import { DoneStep, RetellStep } from './EndSteps'
import RoundStep from './RoundStep'
import SetupStep from './SetupStep'
import { MAX_ROUNDS, MIN_ROUNDS } from './types'
import type { DockConfig, Question } from './types'

type Step = 'setup' | 'loading' | 'round' | 'retell' | 'done'

/** Pertanyaan yang benar-benar dipakai di satu ronde (yang dilewati tidak dihitung). */
export interface Asked {
  round: number
  question: Question
}

const CONFIG_KEY = 'voya:dermaga:config'
const DEFAULT_CONFIG: DockConfig = { target: 'en', level: 'beginner', rounds: 4, minutes: 3, retell: true }

function loadConfig(): DockConfig {
  try {
    const c: DockConfig = { ...DEFAULT_CONFIG, ...JSON.parse(localStorage.getItem(CONFIG_KEY) ?? '{}') }
    return { ...c, rounds: Math.min(MAX_ROUNDS, Math.max(MIN_ROUNDS, c.rounds)) }
  } catch {
    return DEFAULT_CONFIG
  }
}

export default function Dermaga() {
  const t = useT()
  const [step, setStep] = useState<Step>('setup')
  const [config, setConfig] = useState<DockConfig>(loadConfig)
  const [topic, setTopic] = useState('')
  const [error, setError] = useState('')
  const [round, setRound] = useState(1)
  const [current, setCurrent] = useState<Question | null>(null)
  const [asked, setAsked] = useState<Asked[]>([])
  const [wrapped, setWrapped] = useState(false)
  const [showTranslation, setShowTranslation] = useState(false)
  /** Pertanyaan dari AI yang belum dipakai. Kalau habis, diambil dari bank siap pakai. */
  const queue = useRef<Question[]>([])
  /** Semua pertanyaan yang sudah tampil di sesi ini, termasuk yang dilewati. */
  const used = useRef(new Set<string>())
  /** Naik tiap sesi baru, supaya hasil AI yang terlambat diabaikan. */
  const session = useRef(0)

  useEffect(() => {
    localStorage.setItem(CONFIG_KEY, JSON.stringify(config))
  }, [config])

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [step, round])

  const draw = (lastKind?: Question['kind']): Question | null => {
    while (queue.current.length) {
      const q = queue.current.shift()
      if (q && !used.current.has(q.id)) return q
    }
    const pool = bankQuestions(config.target, config.level)
    const pick = pickQuestion(pool, new Set(loadSeen()), used.current, lastKind)
    if (pick.wrapped) {
      // Bank level ini sudah habis keluar semua: mulai lagi dari awal.
      forgetSeen(pool.map((q) => q.id))
      setWrapped(true)
    }
    return pick.question
  }

  const show = (question: Question, at: number) => {
    used.current.add(question.id)
    rememberSeen(question.id)
    setCurrent(question)
    setRound(at)
    setAsked((list) => [...list.filter((a) => a.round !== at), { round: at, question }])
  }

  const begin = (questions: Question[]) => {
    queue.current = questions
    used.current = new Set()
    setAsked([])
    setWrapped(false)
    setError('')
    const first = draw()
    if (!first) return
    show(first, 1)
    setStep('round')
  }

  const startAi = async () => {
    const id = ++session.current
    setError('')
    setStep('loading')
    try {
      const questions = await generateQuestions(config, topic.trim(), seenTexts(loadSeen()))
      if (id === session.current) begin(questions)
    } catch (err) {
      if (id !== session.current) return
      setError((err as Error).message)
      setStep('setup')
    }
  }

  const startBank = () => {
    ++session.current
    begin([])
  }

  const skip = () => {
    const next = draw(current?.kind)
    if (next) show(next, round)
  }

  const finish = () => setStep(config.retell && asked.length ? 'retell' : 'done')

  const nextRound = () => {
    if (round >= config.rounds) return finish()
    const next = draw(current?.kind)
    if (next) show(next, round + 1)
  }

  const toSetup = () => {
    ++session.current
    setStep('setup')
  }

  const toggleTranslation = () => setShowTranslation((s) => !s)

  if (step === 'loading') return <LoadingScreen lines={t.dermaga.loading} label={topic} />

  if (step === 'round' && current) {
    return (
      <RoundStep
        key={`${round}:${current.id}`}
        config={config}
        round={round}
        question={current}
        wrapped={wrapped}
        showTranslation={showTranslation}
        onToggleTranslation={toggleTranslation}
        onSkip={skip}
        onNext={nextRound}
        onFinish={finish}
      />
    )
  }

  if (step === 'retell') {
    return (
      <RetellStep
        asked={asked}
        target={config.target}
        showTranslation={showTranslation}
        onToggleTranslation={toggleTranslation}
        onFinish={() => setStep('done')}
      />
    )
  }

  if (step === 'done') return <DoneStep onAgain={toSetup} />

  return (
    <SetupStep
      config={config}
      topic={topic}
      error={error}
      onChange={setConfig}
      onTopic={setTopic}
      onStartAi={startAi}
      onStartBank={startBank}
    />
  )
}
