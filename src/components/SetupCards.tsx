import { LEVELS } from '../games/island-hopping/types'
import type { Level, TargetLang } from '../games/island-hopping/types'
import { useT } from '../i18n'
import Icon from './Icon'

/** Kartu pengaturan yang dipakai bersama oleh semua game. */

const TARGETS: TargetLang[] = ['en', 'id']

export function TargetCard(props: { value: TargetLang; onChange: (v: TargetLang) => void }) {
  const t = useT()
  const ts = t.island.setup
  return (
    <section className="card">
      <h2><Icon name="globe" /> {ts.target}</h2>
      <p className="muted small">{ts.targetDesc}</p>
      <div className="choice-grid choice-grid-2">
        {TARGETS.map((lang) => (
          <button
            key={lang}
            className={`choice choice-lang ${props.value === lang ? 'active' : ''}`}
            onClick={() => props.onChange(lang)}
            aria-pressed={props.value === lang}
          >
            <span className="lang-badge">{t.langShort[lang]}</span>
            <strong>{ts.targets[lang].label}</strong>
            <small>{ts.targets[lang].desc}</small>
          </button>
        ))}
      </div>
    </section>
  )
}

export function PlayersCard(props: {
  title: string
  desc?: string
  min: number
  max: number
  value: number
  onChange: (v: number) => void
}) {
  const ts = useT().island.setup
  const set = (n: number) => props.onChange(Math.min(props.max, Math.max(props.min, n)))
  return (
    <section className="card">
      <h2><Icon name="users" /> {props.title}</h2>
      {props.desc && <p className="muted small">{props.desc}</p>}
      <div className="stepper">
        <button className="btn btn-round" onClick={() => set(props.value - 1)} aria-label={ts.minus}>
          −
        </button>
        <input
          type="number"
          min={props.min}
          max={props.max}
          value={props.value}
          onChange={(e) => set(Number(e.target.value) || props.min)}
          aria-label={props.title}
        />
        <button className="btn btn-round" onClick={() => set(props.value + 1)} aria-label={ts.plus}>
          +
        </button>
      </div>
    </section>
  )
}

export function LevelCard(props: { value: Level; onChange: (v: Level) => void }) {
  const ts = useT().island.setup
  return (
    <section className="card">
      <h2><Icon name="target" /> {ts.level}</h2>
      <div className="choice-grid">
        {LEVELS.map((l) => (
          <button
            key={l.id}
            className={`choice ${props.value === l.id ? 'active' : ''}`}
            onClick={() => props.onChange(l.id)}
          >
            <img className="choice-art" src={l.art} alt="" />
            <strong>{l.label}</strong>
            <small>{ts.levels[l.id]}</small>
          </button>
        ))}
      </div>
    </section>
  )
}

export interface TimerValue {
  timerOn: boolean
  timerMinutes: number
}

export function TimerCard(props: TimerValue & { title: string; onChange: (patch: Partial<TimerValue>) => void }) {
  const ts = useT().island.setup
  return (
    <section className="card">
      <h2><Icon name="timer" /> {props.title}</h2>
      <label className="switch-row">
        <span className={`switch ${props.timerOn ? 'on' : ''}`}>
          <input type="checkbox" checked={props.timerOn} onChange={(e) => props.onChange({ timerOn: e.target.checked })} />
          <span className="knob" />
        </span>
        <span>{props.timerOn ? ts.timerOn : ts.timerOff}</span>
      </label>
      {props.timerOn && (
        <div className="timer-setup">
          <label>
            {ts.duration}
            <input
              type="number"
              min={0.25}
              max={30}
              step={0.25}
              value={props.timerMinutes}
              onChange={(e) => props.onChange({ timerMinutes: Math.min(30, Math.max(0.25, Number(e.target.value) || 1)) })}
            />
            {ts.minutesUnit}
          </label>
          <div className="chips">
            {[0.5, 1, 2, 3].map((m) => (
              <button
                key={m}
                className={`chip ${props.timerMinutes === m ? 'active' : ''}`}
                onClick={() => props.onChange({ timerMinutes: m })}
              >
                {m < 1 ? ts.seconds(m * 60) : ts.minutes(m)}
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
