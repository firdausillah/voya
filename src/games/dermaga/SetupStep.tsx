import { useState } from 'react'
import { LevelCard, PlayersCard, TargetCard } from '../../components/SetupCards'
import Icon from '../../components/Icon'
import { hasAiKey, useSettings } from '../../lib/settings'
import { useT } from '../../i18n'
import { loadSeen, resetSeen } from './memory'
import { MAX_ROUNDS, MIN_ROUNDS } from './types'
import type { DockConfig } from './types'

const MINUTE_CHIPS = [2, 3, 5]

export default function SetupStep(props: {
  config: DockConfig
  topic: string
  error: string
  onChange: (c: DockConfig) => void
  onTopic: (topic: string) => void
  onStartAi: () => void
  onStartBank: () => void
}) {
  const { config, onChange } = props
  const set = (patch: Partial<DockConfig>) => onChange({ ...config, ...patch })
  const t = useT()
  const td = t.dermaga
  const ts = td.setup
  const aiReady = hasAiKey(useSettings())
  const [seen, setSeen] = useState(() => loadSeen().length)
  const [cleared, setCleared] = useState(false)

  const reset = () => {
    if (!window.confirm(ts.memoryConfirm)) return
    resetSeen()
    setSeen(0)
    setCleared(true)
  }

  return (
    <div className="step">
      <div className="step-head">
        <img className="dock-head-art" src="/brand/game-dermaga.webp" alt="" />
        <h1>{td.name}</h1>
        <p className="lead">{td.lead}</p>
      </div>

      <ol className="how-to">
        {td.howTo.map((line, i) => (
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
      <PlayersCard
        title={ts.rounds}
        desc={ts.roundsDesc}
        min={MIN_ROUNDS}
        max={MAX_ROUNDS}
        value={config.rounds}
        onChange={(rounds) => set({ rounds })}
      />

      <section className="card">
        <h2><Icon name="timer" /> {ts.duration}</h2>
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
        <h2><Icon name="sparkle" /> {ts.topic}</h2>
        {aiReady ? (
          <>
            <p className="muted small">{ts.topicDesc}</p>
            <input
              className="dock-topic"
              type="text"
              value={props.topic}
              onChange={(e) => props.onTopic(e.target.value)}
              placeholder={ts.placeholder[config.target]}
              aria-label={ts.topic}
              maxLength={120}
              onKeyDown={(e) => {
                if (e.key === 'Enter') props.onStartAi()
              }}
            />
          </>
        ) : (
          <p className="muted small">{ts.needAi}</p>
        )}
      </section>

      <section className="card">
        <h2><Icon name="repeat" /> {ts.retell}</h2>
        <p className="muted small">{ts.retellDesc}</p>
        <label className="switch-row">
          <span className={`switch ${config.retell ? 'on' : ''}`}>
            <input type="checkbox" checked={config.retell} onChange={(e) => set({ retell: e.target.checked })} />
            <span className="knob" />
          </span>
          <span>{config.retell ? ts.retellOn : ts.retellOff}</span>
        </label>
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
          <button className="btn btn-secondary" onClick={props.onStartBank}>
            <Icon name="box" /> {ts.startBank}
          </button>
        )}
        <button className="btn btn-primary btn-lg" onClick={aiReady ? props.onStartAi : props.onStartBank}>
          {aiReady ? ts.startAi : ts.start} <Icon name="play" />
        </button>
      </div>
    </div>
  )
}
