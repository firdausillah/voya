import { useEffect, useRef, useState } from 'react'
import { useT } from '../i18n'
import Icon from './Icon'

export function beep() {
  try {
    const ctx = new AudioContext()
    const tones = [880, 660, 880]
    tones.forEach((freq, i) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'triangle'
      osc.frequency.value = freq
      const start = ctx.currentTime + i * 0.22
      gain.gain.setValueAtTime(0.0001, start)
      gain.gain.exponentialRampToValueAtTime(0.3, start + 0.02)
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.2)
      osc.connect(gain).connect(ctx.destination)
      osc.start(start)
      osc.stop(start + 0.21)
    })
    setTimeout(() => ctx.close(), 1200)
  } catch {
    /* audio tidak tersedia */
  }
}

function fmt(sec: number) {
  const m = Math.floor(sec / 60)
  const s = sec % 60
  return `${m}:${s.toString().padStart(2, '0')}`
}

/**
 * Hitung mundur per giliran. Pasang dengan `key` yang berubah tiap giliran
 * supaya otomatis mulai ulang.
 */
export default function Timer({
  seconds,
  warnAt = 10,
  warnLabel,
}: {
  seconds: number
  /** Sisa detik saat timer mulai memperingatkan. */
  warnAt?: number
  warnLabel?: string
}) {
  const [left, setLeft] = useState(seconds)
  const [running, setRunning] = useState(true)
  const beeped = useRef(false)
  const t = useT()

  useEffect(() => {
    if (!running || left <= 0) return
    const id = setTimeout(() => setLeft((l) => Math.max(0, l - 1)), 1000)
    return () => clearTimeout(id)
  }, [running, left])

  useEffect(() => {
    if (left === 0 && !beeped.current) {
      beeped.current = true
      beep()
    }
  }, [left])

  const pct = seconds > 0 ? (left / seconds) * 100 : 0
  const state = left === 0 ? 'done' : left <= warnAt ? 'warn' : 'ok'

  return (
    <div className={`timer timer-${state}`}>
      <div className="timer-bar" style={{ width: `${pct}%` }} />
      <span className="timer-text"><Icon name="timer" /> {left === 0 ? t.timer.done : fmt(left)}{state === 'warn' && warnLabel ? ` · ${warnLabel}` : ''}</span>
      {left > 0 && (
        <button className="icon-btn" onClick={() => setRunning((r) => !r)} title={running ? t.timer.pause : t.timer.resume} aria-label={running ? t.timer.pause : t.timer.resume}>
          <Icon name={running ? 'pause' : 'play'} />
        </button>
      )}
      <button
        className="icon-btn"
        onClick={() => {
          beeped.current = false
          setLeft(seconds)
          setRunning(true)
        }}
        title={t.timer.reset}
        aria-label={t.timer.reset}
      >
        <Icon name="reset" />
      </button>
    </div>
  )
}
