import { LEVELS, MAX_WORDS, MIN_WORDS, ROUND_OPTIONS, wordPlan } from './types'
import type { GameConfig, TargetLang } from './types'
import Icon from '../../components/Icon'
import { useT } from '../../i18n'

const TARGETS: TargetLang[] = ['en', 'id']

export default function SetupStep(props: {
  config: GameConfig
  onChange: (c: GameConfig) => void
  onNext: () => void
}) {
  const { config, onChange } = props
  const set = (patch: Partial<GameConfig>) => onChange({ ...config, ...patch })
  const plan = wordPlan(config.players, config.rounds)
  const t = useT()
  const ts = t.island.setup

  return (
    <div className="step">
      <div className="step-head">
        <span className="step-pill">{ts.step(1)}</span>
        <h1><Icon name="pin" /> {t.island.name}</h1>
        <p className="lead">{ts.lead}</p>
      </div>

      <section className="card">
        <h2><Icon name="globe" /> {ts.target}</h2>
        <p className="muted small">{ts.targetDesc}</p>
        <div className="choice-grid choice-grid-2">
          {TARGETS.map((lang) => (
            <button
              key={lang}
              className={`choice choice-lang ${config.target === lang ? 'active' : ''}`}
              onClick={() => set({ target: lang })}
              aria-pressed={config.target === lang}
            >
              <span className="lang-badge">{t.langShort[lang]}</span>
              <strong>{ts.targets[lang].label}</strong>
              <small>{ts.targets[lang].desc}</small>
            </button>
          ))}
        </div>
      </section>

      <section className="card">
        <h2><Icon name="users" /> {ts.players}</h2>
        <div className="stepper">
          <button className="btn btn-round" onClick={() => set({ players: Math.max(1, config.players - 1) })} aria-label={ts.minus}>
            −
          </button>
          <input
            type="number"
            min={1}
            max={60}
            value={config.players}
            onChange={(e) => set({ players: Math.min(60, Math.max(1, Number(e.target.value) || 1)) })}
            aria-label={ts.players}
          />
          <button className="btn btn-round" onClick={() => set({ players: Math.min(60, config.players + 1) })} aria-label={ts.plus}>
            +
          </button>
        </div>
      </section>

      <section className="card">
        <h2><Icon name="repeat" /> {ts.rounds}</h2>
        <p className="muted small">{ts.roundsDesc}</p>
        <div className="chips">
          {ROUND_OPTIONS.map((r) => (
            <button
              key={r}
              className={`chip chip-lg ${plan.rounds === r ? 'active' : ''}`}
              onClick={() => set({ rounds: r })}
              disabled={r > plan.maxRounds}
              title={r > plan.maxRounds ? ts.maxWords(MAX_WORDS) : undefined}
            >
              {ts.roundChip(r)}
            </button>
          ))}
        </div>
        <div className="plan-summary">
          <span className="plan-total">{ts.words(plan.total)}</span>
          <span>{ts.planDetail(config.players, plan.rounds)}</span>
        </div>
        {plan.adjusted === 'raised' && (
          <p className="muted small"><Icon name="info" /> {ts.raised(MIN_WORDS)}</p>
        )}
        {plan.adjusted === 'lowered' && (
          <p className="muted small"><Icon name="info" /> {ts.lowered(MAX_WORDS)}</p>
        )}
      </section>

      <section className="card">
        <h2><Icon name="target" /> {ts.level}</h2>
        <div className="choice-grid">
          {LEVELS.map((l) => (
            <button
              key={l.id}
              className={`choice ${config.level === l.id ? 'active' : ''}`}
              onClick={() => set({ level: l.id })}
            >
              <img className="choice-art" src={l.art} alt="" />
              <strong>{l.label}</strong>
              <small>{ts.levels[l.id]}</small>
            </button>
          ))}
        </div>
      </section>

      <section className="card">
        <h2><Icon name="timer" /> {ts.timer}</h2>
        <label className="switch-row">
          <span className={`switch ${config.timerOn ? 'on' : ''}`}>
            <input type="checkbox" checked={config.timerOn} onChange={(e) => set({ timerOn: e.target.checked })} />
            <span className="knob" />
          </span>
          <span>{config.timerOn ? ts.timerOn : ts.timerOff}</span>
        </label>
        {config.timerOn && (
          <div className="timer-setup">
            <label>
              {ts.duration}
              <input
                type="number"
                min={0.25}
                max={30}
                step={0.25}
                value={config.timerMinutes}
                onChange={(e) => set({ timerMinutes: Math.min(30, Math.max(0.25, Number(e.target.value) || 1)) })}
              />
              {ts.minutesUnit}
            </label>
            <div className="chips">
              {[0.5, 1, 2, 3].map((m) => (
                <button
                  key={m}
                  className={`chip ${config.timerMinutes === m ? 'active' : ''}`}
                  onClick={() => set({ timerMinutes: m })}
                >
                  {m < 1 ? ts.seconds(m * 60) : ts.minutes(m)}
                </button>
              ))}
            </div>
          </div>
        )}
      </section>

      <div className="step-actions">
        <button className="btn btn-primary btn-lg" onClick={props.onNext}>
          {ts.next} <Icon name="arrowRight" />
        </button>
      </div>
    </div>
  )
}
