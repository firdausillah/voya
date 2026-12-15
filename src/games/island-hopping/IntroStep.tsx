import { useEffect } from 'react'
import { ContextStrip, OpeningText } from './StoryContext'
import type { StoryIntro } from './types'
import Icon from '../../components/Icon'
import { useFocusMode } from '../../components/useFocusMode'
import { useT } from '../../i18n'
import { supportLang } from './types'
import type { TargetLang } from './types'

export default function IntroStep(props: { theme: string; intro: StoryIntro; target: TargetLang; onStart: () => void; onBack: () => void }) {
  useFocusMode()
  const t = useT()
  const { onStart } = props

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') onStart()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onStart])

  return (
    <div className="step intro-step">
      <div className="step-head">
        <span className="step-pill"><Icon name="scroll" /> {t.island.intro.pill}</span>
        <h1>{props.theme}</h1>
        <p className="muted">{t.island.intro.desc}</p>
      </div>

      <section className="card intro-card">
        <OpeningText intro={props.intro} support={supportLang(props.target)} big />
      </section>

      <ContextStrip intro={props.intro} />

      <div className="step-actions">
        <button className="btn btn-ghost" onClick={props.onBack}>
          <Icon name="arrowLeft" /> {t.island.intro.changeTheme}
        </button>
        <button className="btn btn-primary btn-lg" onClick={onStart}>
          {t.island.intro.startFirst} <Icon name="arrowRight" />
        </button>
      </div>
    </div>
  )
}
