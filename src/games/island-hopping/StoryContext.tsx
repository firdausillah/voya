import { useState } from 'react'
import type { StoryIntro, TargetLang } from './types'
import Icon from '../../components/Icon'
import { useT } from '../../i18n'

/** Kartu tokoh / tempat / tujuan. `compact` = strip kecil di layar main. */
export function ContextStrip({ intro, compact = false }: { intro: StoryIntro; compact?: boolean }) {
  const t = useT()
  const items = [
    { icon: 'person' as const, label: t.island.context.hero, value: intro.hero },
    { icon: 'pin' as const, label: t.island.context.place, value: intro.place },
    { icon: 'target' as const, label: t.island.context.goal, value: intro.goal },
  ].filter((i) => i.value)
  if (items.length === 0) return null

  return (
    <div className={compact ? 'context-strip' : 'context-cards'}>
      {items.map((i) => (
        <div key={i.label} className="context-item" title={i.label}>
          <span className="context-icon"><Icon name={i.icon} /></span>
          <span className="context-text">
            {!compact && <small>{i.label}</small>}
            <span>{i.value}</span>
          </span>
        </div>
      ))}
    </div>
  )
}

/** Teks cerita pembuka + terjemahan yang bisa dibuka-tutup. */
export function OpeningText({ intro, support, big = false }: { intro: StoryIntro; support: TargetLang; big?: boolean }) {
  const t = useT()
  const [showTranslation, setShowTranslation] = useState(false)
  return (
    <div className={`opening ${big ? 'opening-big' : ''}`}>
      <p className="opening-text">{intro.opening}</p>
      {intro.openingTranslation && (
        <>
          <button className="btn btn-ghost btn-sm" onClick={() => setShowTranslation((s) => !s)}>
            {showTranslation ? <><Icon name="eyeOff" /> {t.island.context.hideTranslation}</> : <><Icon name="eye" /> {t.island.context.showTranslation}</>}
          </button>
          {showTranslation && (
            <p className="opening-translation">
              <span className="lang-tag">{t.langShort[support]}</span> {intro.openingTranslation}
            </p>
          )}
        </>
      )}
    </div>
  )
}
