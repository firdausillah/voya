import { useEffect, useRef, useState } from 'react'
import LoadingScreen from '../../components/LoadingScreen'
import { useT } from '../../i18n'
import { bankCards } from './bank'
import { generateCards } from './cardAi'
import CardStep from './CardStep'
import { cardMemory, pickFresh, seenTexts } from './memory'
import PickStep from './PickStep'
import SetupStep from './SetupStep'
import type { Kind, SpeakCard, TruthDareConfig } from './types'

type Step = 'setup' | 'loading' | 'pick' | 'card'

/** Catatan kecil di atas kartu: bank sudah berputar dari awal, atau kartu AI sudah habis. */
export type CardNote = '' | 'wrapped' | 'aiEmpty'

const CONFIG_KEY = 'voya:truthdare:config'
const DEFAULT_CONFIG: TruthDareConfig = { target: 'en', level: 'beginner', seconds: 60 }

function loadConfig(): TruthDareConfig {
  try {
    return { ...DEFAULT_CONFIG, ...JSON.parse(localStorage.getItem(CONFIG_KEY) ?? '{}') }
  } catch {
    return DEFAULT_CONFIG
  }
}

export default function TruthDare() {
  const t = useT()
  const [step, setStep] = useState<Step>('setup')
  const [config, setConfig] = useState<TruthDareConfig>(loadConfig)
  const [topic, setTopic] = useState('')
  const [error, setError] = useState('')
  const [turn, setTurn] = useState(1)
  const [current, setCurrent] = useState<SpeakCard | null>(null)
  const [note, setNote] = useState<CardNote>('')
  const [showTranslation, setShowTranslation] = useState(false)
  /** Kartu dari AI yang belum dipakai. Kalau satu jenis habis, diambil dari bank. */
  const queue = useRef<SpeakCard[]>([])
  const fromAi = useRef(false)
  /** Semua kartu yang sudah tampil di sesi ini, termasuk yang diganti. */
  const used = useRef(new Set<string>())
  /** Naik tiap sesi baru, supaya hasil AI yang terlambat diabaikan. */
  const session = useRef(0)

  useEffect(() => {
    localStorage.setItem(CONFIG_KEY, JSON.stringify(config))
  }, [config])

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [step, current])

  const draw = (kind: Kind): { card: SpeakCard | null; note: CardNote } => {
    const at = queue.current.findIndex((c) => c.kind === kind)
    if (at >= 0) return { card: queue.current.splice(at, 1)[0], note: '' }
    const pool = bankCards(kind, config.target, config.level)
    let pick = pickFresh(pool, new Set(cardMemory.load()), used.current)
    if (!pick.item) {
      // Semua kartu jenis ini sudah dipakai di sesi panjang ini: boleh dipakai lagi, kecuali yang sedang tampil.
      pool.forEach((c) => c.id !== current?.id && used.current.delete(c.id))
      pick = { ...pickFresh(pool, new Set(), used.current), wrapped: true }
    }
    if (pick.wrapped) cardMemory.forget(pool.map((c) => c.id))
    return { card: pick.item, note: pick.wrapped ? 'wrapped' : fromAi.current ? 'aiEmpty' : '' }
  }

  const show = (kind: Kind) => {
    const next = draw(kind)
    if (!next.card) return
    used.current.add(next.card.id)
    cardMemory.remember(next.card.id)
    setNote(next.note)
    setCurrent(next.card)
    setStep('card')
  }

  const begin = (cards: SpeakCard[]) => {
    queue.current = cards
    fromAi.current = cards.length > 0
    used.current = new Set()
    setError('')
    setTurn(1)
    setStep('pick')
  }

  const startAi = async () => {
    const id = ++session.current
    setError('')
    setStep('loading')
    try {
      const cards = await generateCards(config, topic.trim(), seenTexts(cardMemory.load()))
      if (id === session.current) begin(cards)
    } catch (err) {
      if (id !== session.current) return
      setError((err as Error).message)
      setStep('setup')
    }
  }

  if (step === 'loading') return <LoadingScreen lines={t.truthDare.loading} label={topic.trim()} />

  if (step === 'pick') return <PickStep turn={turn} onPick={show} onSetup={() => setStep('setup')} />

  if (step === 'card' && current) {
    return (
      <CardStep
        key={current.id}
        seconds={config.seconds}
        turn={turn}
        card={current}
        note={note}
        showTranslation={showTranslation}
        onToggleTranslation={() => setShowTranslation((s) => !s)}
        onSkip={() => show(current.kind)}
        onNext={() => {
          setTurn(turn + 1)
          setStep('pick')
        }}
      />
    )
  }

  return (
    <SetupStep
      config={config}
      topic={topic}
      error={error}
      onChange={setConfig}
      onTopic={setTopic}
      onStartAi={startAi}
      onStartOffline={() => begin([])}
    />
  )
}
