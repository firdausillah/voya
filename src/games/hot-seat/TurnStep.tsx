import { useEffect, useState } from 'react'
import Icon from '../../components/Icon'
import { useFocusMode } from '../../components/useFocusMode'
import { useT } from '../../i18n'
import { ringBell } from '../change-course/bell'
import { BiText } from '../change-course/SceneView'
import { answerStarters, audienceIdeas, introLine } from './bank'
import type { ExpertCard, SeatConfig } from './types'

function fmt(sec: number) {
  return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`
}

/**
 * Satu giliran di kursi panas: kartu pakar, satu timer untuk seluruh giliran,
 * lalu bantuan untuk pembawa acara atau penonton.
 */
export default function TurnStep(props: {
  config: SeatConfig
  turn: number
  card: ExpertCard
  wrapped: boolean
  canSkip: boolean
  showTranslation: boolean
  onToggleTranslation: () => void
  onSkip: () => void
  onNext: () => void
  onFinish: () => void
}) {
  const { config, card, showTranslation: show } = props
  useFocusMode()
  const t = useT()
  const tt = t.hotSeat.turn
  const seconds = Math.max(30, Math.round(config.minutes * 60))
  const [left, setLeft] = useState(seconds)
  const [total, setTotal] = useState(seconds)
  const [running, setRunning] = useState(false)
  /** Bagian pembawa acara atau tanya penonton. Tidak memengaruhi timer. */
  const [audience, setAudience] = useState(false)
  const done = left <= 0

  useEffect(() => {
    if (!running || left <= 0) return
    const id = setTimeout(() => setLeft((l) => Math.max(0, l - 1)), 1000)
    return () => clearTimeout(id)
  }, [running, left])

  // Bel berbunyi tiap kali waktu habis, termasuk setelah ditambah 1 menit.
  useEffect(() => {
    if (done) ringBell()
  }, [done])

  const addMinute = () => {
    setTotal(Math.max(total, left + 60))
    setLeft(left + 60)
    setRunning(true)
  }

  return (
    <div className="play dock">
      <div className="play-top">
        <span className="play-progress">{tt.progress(props.turn)}</span>
        <div className={`dock-timer ${done ? 'done' : running ? 'running' : ''}`}>
          <div className="dock-timer-bar" style={{ width: `${(left / total) * 100}%` }} />
          <Icon name="timer" /> <span>{done ? tt.timeUp : fmt(left)}</span>
        </div>
      </div>

      {props.wrapped && (
        <div className="notice compact"><span className="notice-icon"><Icon name="info" /></span><span>{tt.wrapped}</span></div>
      )}

      {done && (
        <div className="dock-banner" role="status">
          <Icon name="bell" /> {tt.timeUp} {tt.nextExpert}
        </div>
      )}

      <section className="card dock-question">
        <span className="dock-kind">{tt.guest}</span>
        <h1><BiText value={card.title} show={show} /></h1>
      </section>

      <div className="dock-help">
        <section className="card seat-phase">
          {audience ? (
            <>
              <h2><Icon name="users" /> {tt.audience}</h2>
              <p className="muted small">{tt.audienceDesc}</p>
              <ul className="starters">
                {audienceIdeas(config.target).map((q) => <li key={q.text}><BiText value={q} show={show} /></li>)}
              </ul>
            </>
          ) : (
            <>
              <h2><Icon name="mic" /> {tt.host}</h2>
              <p className="seat-intro"><BiText value={introLine(card, config.target)} show={show} /></p>
              <h3>{tt.hostQuestions}</h3>
              <ul className="starters">
                {card.hostQuestions.map((q) => <li key={q.text}><BiText value={q} show={show} /></li>)}
              </ul>
            </>
          )}
        </section>

        <section className="card">
          {card.findings.length > 0 && (
            <>
              <h2><Icon name="scroll" /> {tt.findings}</h2>
              <ul className="starters">
                {card.findings.map((f) => <li key={f.text}><BiText value={f} show={show} /></li>)}
              </ul>
            </>
          )}
          <h2><Icon name="bulb" /> {tt.starters}</h2>
          <ul className="starters">
            {answerStarters(config.target).map((s) => <li key={s.text}><BiText value={s} show={show} /></li>)}
          </ul>
        </section>
      </div>

      <div className="controls">
        {!done && (
          <button className="btn btn-primary btn-lg" onClick={() => setRunning((r) => !r)}>
            <Icon name={running ? 'pause' : 'play'} /> {running ? tt.pause : left === total ? tt.begin : tt.resume}
          </button>
        )}
        <button className="btn btn-secondary" onClick={() => setAudience((a) => !a)}>
          <Icon name={audience ? 'mic' : 'users'} /> {audience ? tt.backToHost : tt.toAudience}
        </button>
        <button className="btn btn-ghost" onClick={addMinute}><Icon name="plus" /> {tt.addMinute}</button>
        <button className="btn btn-ghost" onClick={props.onToggleTranslation}>
          <Icon name={show ? 'eyeOff' : 'eye'} /> {show ? t.island.context.hideTranslation : t.island.context.showTranslation}
        </button>
        {props.canSkip && <button className="btn btn-ghost" onClick={props.onSkip}><Icon name="refresh" /> {tt.skip}</button>}
        <span className="spacer" />
        <button className="btn btn-ghost" onClick={props.onFinish}><Icon name="flag" /> {tt.finish}</button>
        <button className={`btn ${done ? 'btn-primary btn-lg' : 'btn-secondary'}`} onClick={props.onNext}>
          {tt.next} <Icon name="arrowRight" />
        </button>
      </div>
    </div>
  )
}
