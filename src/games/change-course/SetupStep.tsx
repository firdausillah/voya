import { useState } from 'react'
import { LevelCard, PlayersCard, TargetCard, TimerCard } from '../../components/SetupCards'
import Icon from '../../components/Icon'
import { hasAiKey, useSettings } from '../../lib/settings'
import { useT } from '../../i18n'
import { randomTheme } from '../island-hopping/offlineBank'
import { MAX_PLAYERS, MIN_PLAYERS } from './types'
import type { CourseConfig, Scene } from './types'

export default function SetupStep(props: {
  config: CourseConfig
  scenes: Scene[]
  initialTheme: string
  error: string
  onChange: (c: CourseConfig) => void
  onStart: (theme: string) => void
  /** Mulai dari situasi siap pakai tertentu. */
  onStartOffline: (index: number) => void
}) {
  const { config, onChange } = props
  const set = (patch: Partial<CourseConfig>) => onChange({ ...config, ...patch })
  const t = useT()
  const tc = t.changeCourse.setup
  const aiReady = hasAiKey(useSettings())
  const [theme, setTheme] = useState(props.initialTheme)
  const startRandom = () => props.onStartOffline(Math.floor(Math.random() * props.scenes.length))

  return (
    <div className="step">
      <div className="step-head">
        <h1><Icon name="bell" /> {t.changeCourse.name}</h1>
        <p className="lead">{tc.lead}</p>
      </div>

      <ol className="how-to">
        {tc.howTo.map((line, i) => (
          <li key={line}><span className="step-num">{i + 1}</span> <span>{line}</span></li>
        ))}
      </ol>

      {props.error && (
        <div className="notice error">
          <span className="notice-icon"><Icon name="warning" /></span>
          <div><strong>{props.error}</strong> {tc.retry}</div>
        </div>
      )}

      <TargetCard value={config.target} onChange={(target) => set({ target })} />
      <PlayersCard
        title={tc.players}
        desc={tc.playersDesc}
        min={MIN_PLAYERS}
        max={MAX_PLAYERS}
        value={config.players}
        onChange={(players) => set({ players })}
      />
      <LevelCard value={config.level} onChange={(level) => set({ level })} />
      <p className="muted bell-rule"><Icon name="bell" /> {tc.bellRule[config.level]}</p>
      <TimerCard title={tc.timer} timerOn={config.timerOn} timerMinutes={config.timerMinutes} onChange={set} />

      <section className="card">
        <h2><Icon name="sparkle" /> {tc.theme}</h2>
        {aiReady ? (
          <>
            <p className="muted small">{tc.themeDesc}</p>
            <div className="theme-input">
              <input
                type="text"
                value={theme}
                onChange={(e) => setTheme(e.target.value)}
                placeholder={tc.placeholder[config.target]}
                aria-label={tc.theme}
                maxLength={120}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') props.onStart(theme.trim())
                }}
              />
              <button
                className="btn btn-yellow dice"
                onClick={() => setTheme(randomTheme(config.target, theme))}
                title={t.island.theme.dice}
                aria-label={t.island.theme.dice}
              >
                <Icon name="dice" />
              </button>
            </div>
          </>
        ) : (
          <p className="muted small">{tc.needAi}</p>
        )}
      </section>

      <section className="card">
        <h2><Icon name="box" /> {tc.offline}</h2>
        <p className="muted small">{tc.offlineDesc}</p>
        <div className="offline-grid">
          {props.scenes.map((s, i) => (
            <button key={s.title.text} className="offline-theme" onClick={() => props.onStartOffline(i)}>
              <img className="offline-art" src={s.art} alt="" />
              <span>
                <strong>{s.title.text}</strong>
                <small>{s.title.translation}</small>
              </span>
            </button>
          ))}
        </div>
      </section>

      <div className="step-actions">
        <button className="btn btn-primary btn-lg" onClick={() => (aiReady ? props.onStart(theme.trim()) : startRandom())}>
          {aiReady ? tc.start : tc.startOffline} <Icon name="play" />
        </button>
      </div>
    </div>
  )
}
