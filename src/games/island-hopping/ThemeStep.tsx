import { useCallback, useEffect, useRef, useState } from 'react'
import { hasAiKey, useSettings } from '../../lib/settings'
import { offlineThemes, randomTheme } from './offlineBank'
import type { OfflineTheme } from './offlineBank'
import { suggestThemes } from './storyAi'
import { wordPlan } from './types'
import type { GameConfig, ThemeIdea } from './types'
import Icon from '../../components/Icon'
import { useT } from '../../i18n'

// Simpan saran terakhir supaya tidak memanggil AI lagi saat kembali ke halaman ini.
let cachedIdeas: { key: string; ideas: ThemeIdea[] } | null = null

export default function ThemeStep(props: {
  config: GameConfig
  initialTheme: string
  error?: string
  onBack: () => void
  onStart: (theme: string) => void
  onStartOffline: (theme: OfflineTheme) => void
}) {
  const settings = useSettings()
  const t = useT()
  const tt = t.island.theme
  const { target, level } = props.config
  const cacheKey = `${target}:${level}`
  const themes = offlineThemes(target)
  const aiReady = hasAiKey(settings)
  const [theme, setTheme] = useState(props.initialTheme)
  const [ideas, setIdeas] = useState<ThemeIdea[]>(() =>
    cachedIdeas && cachedIdeas.key === cacheKey ? cachedIdeas.ideas : [],
  )
  const [loading, setLoading] = useState(false)
  const [ideaError, setIdeaError] = useState('')
  const started = useRef(false)

  const loadIdeas = useCallback(
    async (avoid: string[]) => {
      setLoading(true)
      setIdeaError('')
      try {
        const next = await suggestThemes(target, level, avoid)
        cachedIdeas = { key: cacheKey, ideas: next }
        setIdeas(next)
      } catch (err) {
        setIdeaError((err as Error).message)
      } finally {
        setLoading(false)
      }
    },
    [target, level, cacheKey],
  )

  useEffect(() => {
    if (started.current) return
    started.current = true
    if (aiReady && ideas.length === 0) void loadIdeas([])
  }, [aiReady, ideas.length, loadIdeas])

  const canStart = theme.trim().length > 0 && aiReady
  const plan = wordPlan(props.config.players, props.config.rounds)
  const offlineCount = themes[0]?.words.length ?? 10
  const matchingOffline = themes.find((o) => o.title.toLowerCase() === theme.trim().toLowerCase())

  return (
    <div className="step">
      <div className="step-head">
        <span className="step-pill">{t.island.setup.step(2)}</span>
        <h1><Icon name="book" /> {tt.title}</h1>
        <p className="lead">{tt.lead}</p>
      </div>

      {props.error && (
        <div className="notice error">
          <span className="notice-icon"><Icon name="warning" /></span>
          <div>
            <strong>{props.error}</strong>
            <br />
            {tt.retry}
          </div>
        </div>
      )}

      <section className="card">
        <div className="theme-input">
          <input
            type="text"
            value={theme}
            onChange={(e) => setTheme(e.target.value)}
            placeholder={tt.placeholder[target]}
            maxLength={120}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && canStart) props.onStart(theme.trim())
            }}
          />
          <button className="btn btn-yellow dice" onClick={() => {
              if (aiReady) return setTheme(randomTheme(target, theme))
              const pool = themes.filter((o) => o.title !== theme)
              setTheme(pool[Math.floor(Math.random() * pool.length)].title)
            }} title={tt.dice} aria-label={tt.dice}>
            <Icon name="dice" />
          </button>
        </div>
        {!aiReady && (
          <p className="muted small">{tt.needAi}</p>
        )}
      </section>

      {aiReady && (
        <section className="card">
          <div className="card-head">
            <h2><Icon name="bulb" /> {tt.ideas}</h2>
            <button
              className="btn btn-ghost btn-sm"
              onClick={() => loadIdeas(ideas.map((i) => i.title))}
              disabled={loading}
            >
              <Icon name="refresh" /> {tt.moreIdeas}
            </button>
          </div>
          {ideaError && <p className="error-text">{ideaError}</p>}
          <div className="idea-grid">
            {loading
              ? [0, 1, 2].map((i) => <div key={i} className="idea skeleton" />)
              : ideas.map((idea) => (
                  <button
                    key={idea.title}
                    className={`idea ${theme === idea.title ? 'active' : ''}`}
                    onClick={() => setTheme(idea.title)}
                  >
                    <span className="idea-emoji">{idea.emoji}</span>
                    <strong>{idea.title}</strong>
                    <small className="idea-id">{idea.titleTranslation}</small>
                    <span className="idea-desc">{idea.description}</span>
                  </button>
                ))}
          </div>
        </section>
      )}

      <section className="card">
        <h2><Icon name="box" /> {tt.offline}</h2>
        <p className="muted small">{tt.offlineDesc(offlineCount)}</p>
        {plan.total > offlineCount && (
          <div className="notice compact">
            <span className="notice-icon"><Icon name="warning" /></span>
            <div>{tt.offlineShort(plan.total, props.config.players, plan.rounds, offlineCount)}</div>
          </div>
        )}
        <div className="offline-grid">
          {themes.map((o) => (
            <button key={o.title} className="offline-theme" onClick={() => props.onStartOffline(o)}>
              <img className="offline-art" src={o.art} alt="" />
              <span>
                <strong>{o.title}</strong>
                <small>{o.titleTranslation}</small>
              </span>
            </button>
          ))}
        </div>
      </section>

      <div className="step-actions">
        <button className="btn btn-ghost" onClick={props.onBack}>
          <Icon name="arrowLeft" /> {tt.back}
        </button>
        {matchingOffline && !aiReady ? (
          <button className="btn btn-primary btn-lg" onClick={() => props.onStartOffline(matchingOffline)}>
            {tt.start} <Icon name="play" />
          </button>
        ) : (
          <button className="btn btn-primary btn-lg" disabled={!canStart} onClick={() => props.onStart(theme.trim())}>
            {tt.start} <Icon name="play" />
          </button>
        )}
      </div>
    </div>
  )
}
