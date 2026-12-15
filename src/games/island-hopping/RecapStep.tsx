import { OpeningText } from './StoryContext'
import type { GameConfig, StoryIntro, StoryWord } from './types'
import { currentImage } from './useWordImages'
import type { WordImageState } from './useWordImages'
import Icon from '../../components/Icon'
import { useT } from '../../i18n'
import { supportLang } from './types'

export default function RecapStep(props: {
  theme: string
  intro: StoryIntro | null
  config: GameConfig
  words: StoryWord[]
  images: Record<number, WordImageState>
  onReplay: () => void
  onNewTheme: () => void
  onMenu: () => void
}) {
  const concrete = props.words.filter((w) => w.kind === 'concrete').length
  const t = useT()
  const tr = t.island.recap

  return (
    <div className="step recap">
      <div className="step-head">
        <img className="page-art" src="/brand/mascot-celebrate.webp" width={851} height={1032} alt="" />
        <h1>{tr.title}</h1>
        <p className="lead">
          <Icon name="book" /> <strong>{props.theme}</strong> · {tr.summary(props.words.length, concrete, props.words.length - concrete)}
        </p>
        <p className="muted">{tr.retell}</p>
      </div>

      {props.intro?.opening && (
        <section className="card recap-opening">
          <h2><Icon name="scroll" /> {tr.opening}</h2>
          <OpeningText intro={props.intro} support={supportLang(props.config.target)} />
        </section>
      )}

      <div className="recap-grid">
        {props.words.map((w, i) => {
          const img = currentImage(props.images[i])
          return (
            <div key={`${w.word}-${i}`} className={`recap-card ${img ? '' : 'no-img'}`}>
              <span className="recap-num">{i + 1}</span>
              {img ? <img src={img.url} alt={w.word} loading="lazy" /> : <div className="recap-noimg"><Icon name="sparkle" /></div>}
              <div className="recap-body">
                <strong>{w.word}</strong>
                <span>{w.translation}</span>
                <small>{tr.player((i % props.config.players) + 1)}</small>
              </div>
            </div>
          )
        })}
      </div>

      <div className="step-actions">
        <button className="btn btn-ghost" onClick={props.onMenu}>
          <Icon name="home" /> {tr.menu}
        </button>
        <button className="btn btn-secondary" onClick={props.onNewTheme}>
          <Icon name="sparkle" /> {tr.newTheme}
        </button>
        <button className="btn btn-primary btn-lg" onClick={props.onReplay}>
          <Icon name="repeat" /> {tr.replay}
        </button>
      </div>
    </div>
  )
}
