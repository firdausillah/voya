import { useState } from 'react'
import { LevelCard, TargetCard } from '../../components/SetupCards'
import Icon from '../../components/Icon'
import { hasAiKey, useSettings } from '../../lib/settings'
import { useT } from '../../i18n'
import { cardMemory } from './memory'
import type { TruthDareConfig } from './types'

const SECOND_CHIPS = [30, 60, 90, 120]

export default function SetupStep(props: {
  config: TruthDareConfig
  topic: string
  error: string
  onChange: (c: TruthDareConfig) => void
  onTopic: (topic: string) => void
  onStartAi: () => void
  onStartOffline: () => void
}) {
  const { config, onChange } = props
  const set = (patch: Partial<TruthDareConfig>) => onChange({ ...config, ...patch })
  const t = useT()
  const th = t.truthDare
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
        <img className="dock-head-art" src="/brand/game-truth-dare.webp" alt="" />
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
          <div className="chips">
            {SECOND_CHIPS.map((s) => (
              <button key={s} aria-pressed={config.seconds === s} className={`chip ${config.seconds === s ? 'active' : ''}`} onClick={() => set({ seconds: s })}>
                {ts.seconds(s)}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="card">
        <h2><Icon name="sparkle" /> {ts.topic}</h2>
        <p className="muted small">{aiReady ? ts.topicDesc : ts.topicNoAi}</p>
        <input
          className="dock-topic"
          type="text"
          disabled={!aiReady}
          value={aiReady ? props.topic : ''}
          onChange={(e) => props.onTopic(e.target.value)}
          placeholder={ts.placeholder[config.target]}
          aria-label={ts.topic}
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
