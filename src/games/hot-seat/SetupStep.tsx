import { useState } from 'react'
import { LevelCard, TargetCard } from '../../components/SetupCards'
import Icon from '../../components/Icon'
import { hasAiKey, useSettings } from '../../lib/settings'
import { useT } from '../../i18n'
import { cardMemory } from './memory'
import type { SeatConfig } from './types'

const MINUTE_CHIPS = [2, 3, 5]

export default function SetupStep(props: {
  config: SeatConfig
  field: string
  error: string
  onChange: (c: SeatConfig) => void
  onField: (field: string) => void
  onStartAi: () => void
  onStartOffline: () => void
}) {
  const { config, onChange } = props
  const set = (patch: Partial<SeatConfig>) => onChange({ ...config, ...patch })
  const t = useT()
  const th = t.hotSeat
  const ts = th.setup
  const aiReady = hasAiKey(useSettings())
  const [seen, setSeen] = useState(() => cardMemory.load().length)
  const [cleared, setCleared] = useState(false)
  const start = () => (aiReady ? props.onStartAi() : props.onStartOffline())

  const reset = () => {
    if (!window.confirm(ts.memoryConfirm)) return
    cardMemory.reset()
    setSeen(0)
    setCleared(true)
  }

  return (
    <div className="step">
      <div className="step-head">
        <img className="dock-head-art" src="/brand/game-hot-seat.webp" alt="" />
        <h1>{th.name}</h1>
        <p className="lead">{th.lead}</p>
      </div>

      <ol className="how-to">
        {th.howTo.map((line, i) => (
          <li key={line}><span className="step-num">{i + 1}</span> <span>{line}</span></li>
        ))}
      </ol>

      {props.error && (
        <div className="notice error">
          <span className="notice-icon"><Icon name="warning" /></span>
          <div><strong>{props.error}</strong> {ts.retry}</div>
        </div>
      )}

      <TargetCard value={config.target} onChange={(target) => set({ target })} />
      <LevelCard value={config.level} onChange={(level) => set({ level })} />

      <section className="card">
        <h2><Icon name="timer" /> {ts.duration}</h2>
        <p className="muted small">{ts.durationDesc}</p>
        <div className="timer-setup">
          <label>
            <input
              type="number"
              min={0.5}
              max={30}
              step={0.5}
              value={config.minutes}
              onChange={(e) => set({ minutes: Math.min(30, Math.max(0.5, Number(e.target.value) || 3)) })}
              aria-label={ts.duration}
            />
            {t.island.setup.minutesUnit}
          </label>
          <div className="chips">
            {MINUTE_CHIPS.map((m) => (
              <button key={m} className={`chip ${config.minutes === m ? 'active' : ''}`} onClick={() => set({ minutes: m })}>
                {ts.minutes(m)}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="card">
        <h2><Icon name="sparkle" /> {ts.field}</h2>
        <p className="muted small">{aiReady ? ts.fieldDesc : ts.fieldNoAi}</p>
        <input
          className="dock-topic"
          type="text"
          disabled={!aiReady}
          value={aiReady ? props.field : ''}
          onChange={(e) => props.onField(e.target.value)}
          placeholder={ts.placeholder[config.target]}
          aria-label={ts.field}
          maxLength={80}
          onKeyDown={(e) => {
            if (e.key === 'Enter') start()
          }}
        />
      </section>

      <section className="card">
        <h2><Icon name="scroll" /> {ts.memory}</h2>
        <p className="muted small" aria-live="polite">
          {cleared && !seen ? ts.memoryDone : seen ? ts.memoryCount(seen) : ts.memoryEmpty}
        </p>
        <button className="btn btn-ghost btn-sm" onClick={reset} disabled={!seen}>
          <Icon name="trash" /> {ts.memoryReset}
        </button>
      </section>

      <div className="step-actions">
        {aiReady && (
          <button className="btn btn-secondary" onClick={props.onStartOffline}>
            <Icon name="box" /> {ts.startBank}
          </button>
        )}
        <button className="btn btn-primary btn-lg" onClick={start}>
          {aiReady ? ts.startAi : ts.start} <Icon name="play" />
        </button>
      </div>
    </div>
  )
}
