import { MAX_WORDS, MIN_WORDS, ROUND_OPTIONS, wordPlan } from './types'
import type { GameConfig } from './types'
import { LevelCard, PlayersCard, TargetCard, TimerCard } from '../../components/SetupCards'
import Icon from '../../components/Icon'
import { useT } from '../../i18n'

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

      <TargetCard value={config.target} onChange={(target) => set({ target })} />

      <PlayersCard title={ts.players} min={1} max={60} value={config.players} onChange={(players) => set({ players })} />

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

      <LevelCard value={config.level} onChange={(level) => set({ level })} />

      <TimerCard title={ts.timer} timerOn={config.timerOn} timerMinutes={config.timerMinutes} onChange={set} />

      <div className="step-actions">
        <button className="btn btn-primary btn-lg" onClick={props.onNext}>
          {ts.next} <Icon name="arrowRight" />
        </button>
      </div>
    </div>
  )
}
