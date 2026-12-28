import { useEffect, useState } from 'react'
import Icon from '../../components/Icon'
import { useFocusMode } from '../../components/useFocusMode'
import { useT } from '../../i18n'
import { ringBell } from '../change-course/bell'
import { BiText } from '../change-course/SceneView'
import type { DockConfig, Question } from './types'

function fmt(sec: number) {
  return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`
}

/** Satu ronde: pertanyaan untuk seluruh kelas dan timer yang mulai setelah moderator siap. */
export default function RoundStep(props: {
  config: DockConfig
  round: number
  question: Question
  wrapped: boolean
  showTranslation: boolean
  onToggleTranslation: () => void
  onSkip: () => void
  onNext: () => void
  onFinish: () => void
}) {
  const { config, round, question: q, showTranslation: show } = props
  useFocusMode()
  const t = useT()
  const td = t.dermaga
  const tr = td.round
  const seconds = Math.max(30, Math.round(config.minutes * 60))
  const [left, setLeft] = useState(seconds)
  const [total, setTotal] = useState(seconds)
  const [running, setRunning] = useState(false)
  const done = left <= 0
  const last = round >= config.rounds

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
    <div className="play dock dock-round">
      <div className="play-top">
        <span className="play-progress">{tr.progress(round, config.rounds)}</span>
        <div className={`dock-timer ${done ? 'done' : running ? 'running' : ''}`}>
          <div className="dock-timer-bar" style={{ width: `${(left / total) * 100}%` }} />
          <Icon name="timer" /> <span>{done ? tr.timeUp : fmt(left)}</span>
        </div>
      </div>

      {props.wrapped && round === 1 && (
        <div className="notice compact"><span className="notice-icon"><Icon name="info" /></span><span>{tr.wrapped}</span></div>
      )}

      {done && (
        <div className="dock-banner" role="status">
          <Icon name="bell" /> {last ? tr.timeUp : `${tr.timeUp} ${tr.switchPartner}`}
        </div>
      )}

      <section className="card dock-question">
        <span className="dock-kind">{td.kinds[q.kind]}</span>
        <h1><BiText value={q.text} show={show} /></h1>
      </section>

      <div className="dock-help-intro">
        <strong><Icon name="info" /> {tr.helpTitle}</strong> <span>{tr.helpDesc}</span>
      </div>
      <div className="dock-help">
        {q.followUps.length > 0 && (
          <section className="card">
            <h2><Icon name="mic" /> {tr.followUps}</h2>
            <ul className="starters">
              {q.followUps.map((f) => <li key={f.text}><BiText value={f} show={show} /></li>)}
            </ul>
          </section>
        )}
        {q.starter.text && (
          <section className="card">
            <h2><Icon name="bulb" /> {tr.starter}</h2>
            <p className="dock-starter"><BiText value={q.starter} show={show} /></p>
          </section>
        )}
        {q.words.length > 0 && (
          <section className="card dock-words">
            <h2><Icon name="book" /> {tr.words}</h2>
            <ul>
              {q.words.map((w) => <li key={w.text}><b>{w.text}</b> <span>{w.translation}</span></li>)}
            </ul>
          </section>
        )}
      </div>

      <div className="controls">
        {!done && (
          <button className="btn btn-primary btn-lg" onClick={() => setRunning((r) => !r)}>
            <Icon name={running ? 'pause' : 'play'} /> {running ? tr.pause : left === total ? tr.begin : tr.resume}
          </button>
        )}
        <button className="btn btn-secondary" onClick={addMinute}><Icon name="plus" /> {tr.addMinute}</button>
        <button className="btn btn-ghost" onClick={props.onToggleTranslation}>
          <Icon name={show ? 'eyeOff' : 'eye'} /> {show ? t.island.context.hideTranslation : t.island.context.showTranslation}
        </button>
        <button className="btn btn-ghost" onClick={props.onSkip}><Icon name="refresh" /> {tr.skip}</button>
        <span className="spacer" />
        {!last && <button className="btn btn-ghost" onClick={props.onFinish}><Icon name="flag" /> {tr.finish}</button>}
        <button className={`btn ${done ? 'btn-primary btn-lg' : 'btn-secondary'}`} onClick={last ? props.onFinish : props.onNext}>
          {last ? (config.retell ? tr.toRetell : tr.finish) : tr.next} <Icon name="arrowRight" />
        </button>
      </div>
    </div>
  )
}
