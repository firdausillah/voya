import { useEffect, useRef, useState } from 'react'
import LoadingScreen from '../../components/LoadingScreen'
import { useT } from '../../i18n'
import { bankCards, customCard } from './bank'
import { generateCards } from './cardAi'
import { cardMemory, pickFresh, seenTexts } from './memory'
import { DoneStep } from './DoneStep'
import SetupStep from './SetupStep'
import TurnStep from './TurnStep'
import type { ExpertCard, SeatConfig } from './types'

type Step = 'setup' | 'loading' | 'turn' | 'done'

const CONFIG_KEY = 'voya:hotseat:config'
const DEFAULT_CONFIG: SeatConfig = { target: 'en', level: 'beginner', minutes: 3 }

function loadConfig(): SeatConfig {
  try {
    return { ...DEFAULT_CONFIG, ...JSON.parse(localStorage.getItem(CONFIG_KEY) ?? '{}') }
  } catch {
    return DEFAULT_CONFIG
  }
}

export default function HotSeat() {
  const t = useT()
  const [step, setStep] = useState<Step>('setup')
  const [config, setConfig] = useState<SeatConfig>(loadConfig)
  const [field, setField] = useState('')
  const [error, setError] = useState('')
  const [turn, setTurn] = useState(1)
  const [current, setCurrent] = useState<ExpertCard | null>(null)
  /** Giliran saat bank level ini habis dan dimulai lagi dari awal, untuk pemberitahuan. */
  const [wrappedTurn, setWrappedTurn] = useState(0)
  const [showTranslation, setShowTranslation] = useState(false)
  /** Kartu dari AI yang belum dipakai. Kalau habis, diambil dari bank atau bidang sendiri. */
  const queue = useRef<ExpertCard[]>([])
  /** Semua kartu yang sudah tampil di sesi ini, termasuk yang diganti. */
  const used = useRef(new Set<string>())
  /** Bidang sendiri yang dipakai sesi ini; kosong berarti pakai bank. */
  const activeField = useRef('')
  /** Naik tiap sesi baru, supaya hasil AI yang terlambat diabaikan. */
  const session = useRef(0)

  useEffect(() => {
    localStorage.setItem(CONFIG_KEY, JSON.stringify(config))
  }, [config])

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [step, turn])

  const draw = (): { card: ExpertCard | null; wrapped: boolean } => {
    while (queue.current.length) {
      const c = queue.current.shift()
      if (c && !used.current.has(c.id)) return { card: c, wrapped: false }
    }
    if (activeField.current) return { card: customCard(activeField.current, config.target), wrapped: false }
    const pool = bankCards(config.target, config.level)
    let pick = pickFresh(pool, new Set(cardMemory.load()), used.current)
    if (!pick.item) {
      // Semua kartu sudah dipakai di sesi panjang ini: boleh dipakai lagi.
      used.current = new Set()
      pick = pickFresh(pool, new Set(), used.current)
    }
    // Bank level ini sudah habis keluar semua: mulai lagi dari awal.
    if (pick.wrapped) cardMemory.forget(pool.map((c) => c.id))
    return { card: pick.item, wrapped: pick.wrapped }
  }

  const show = (at: number) => {
    const { card, wrapped } = draw()
    if (!card) return
    used.current.add(card.id)
    if (!card.id.startsWith('custom:')) cardMemory.remember(card.id)
    if (wrapped) setWrappedTurn(at)
    setCurrent(card)
    setTurn(at)
    setStep('turn')
  }

  const begin = (cards: ExpertCard[], ownField: string) => {
    queue.current = cards
    used.current = new Set()
    activeField.current = ownField
    setWrappedTurn(0)
    setError('')
    show(1)
  }

  const startAi = async () => {
    const id = ++session.current
    const own = field.trim()
    setError('')
    setStep('loading')
    try {
      const cards = await generateCards(config, own, seenTexts(cardMemory.load()))
      if (id === session.current) begin(cards, own)
    } catch (err) {
      if (id !== session.current) return
      setError((err as Error).message)
      setStep('setup')
    }
  }

  /** Tanpa AI. `withField` memakai bidang yang diketik moderator kalau ada. */
  const startOffline = (withField: boolean) => {
    ++session.current
    begin([], withField ? field.trim() : '')
  }

  const toSetup = () => {
    ++session.current
    setStep('setup')
  }

  if (step === 'loading') return <LoadingScreen lines={t.hotSeat.loading} label={field.trim()} />

  if (step === 'turn' && current) {
    return (
      <TurnStep
        key={`${turn}:${current.id}`}
        config={config}
        turn={turn}
        card={current}
        wrapped={wrappedTurn === turn}
        // Bidang sendiri tanpa sisa kartu AI selalu memberi kartu yang sama, jadi tidak bisa diganti.
        canSkip={!current.id.startsWith('custom:')}
        showTranslation={showTranslation}
        onToggleTranslation={() => setShowTranslation((s) => !s)}
        onSkip={() => show(turn)}
        onNext={() => show(turn + 1)}
        onFinish={() => setStep('done')}
      />
    )
  }

  if (step === 'done') return <DoneStep onAgain={toSetup} />

  return (
    <SetupStep
      config={config}
      field={field}
      error={error}
      onChange={setConfig}
      onField={setField}
      onStartAi={startAi}
      onStartOffline={startOffline}
    />
  )
}
