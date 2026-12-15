import { useCallback, useEffect, useState } from 'react'
import type { CSSProperties } from 'react'
import Modal from '../../components/Modal'
import Timer from '../../components/Timer'
import { hasImageKey, useSettings } from '../../lib/settings'
import { ContextStrip, OpeningText } from './StoryContext'
import type { GameConfig, StoryIntro, StoryWord } from './types'
import { currentImage } from './useWordImages'
import type { WordImageState } from './useWordImages'
import Icon from '../../components/Icon'
import { useFocusMode } from '../../components/useFocusMode'
import { useT } from '../../i18n'
import { supportLang } from './types'

const PRELOAD_AHEAD = 3
const CARD_COLORS = ['var(--ocean)', 'var(--turquoise)', 'var(--sun)']

export default function PlayStep(props: {
  theme: string
  intro: StoryIntro | null
  config: GameConfig
  words: StoryWord[]
  index: number
  images: Record<number, WordImageState>
  ensureImage: (i: number) => void
  nextImage: (i: number) => void
  canAddMore: boolean
  loadingMore: boolean
  moreError: string
  onNext: () => void
  onAddMore: () => void
  onFinish: () => void
}) {
  const { words, index, ensureImage, nextImage } = props
  const settings = useSettings()
  const imagesOn = hasImageKey(settings)
  useFocusMode()
  const t = useT()
  const tp = t.island.play
  const support = supportLang(props.config.target)
  const supportTag = <span className="lang-tag">{t.langShort[support]}</span>
  const [hintOpen, setHintOpen] = useState(false)
  const [introOpen, setIntroOpen] = useState(false)
  const [showTranslation, setShowTranslation] = useState(true)
  const [imgFailed, setImgFailed] = useState<string>('')

  const word = words[index]
  const isLast = index >= words.length - 1
  const player = (index % props.config.players) + 1
  const round = Math.floor(index / props.config.players) + 1
  const totalRounds = Math.ceil(words.length / props.config.players)
  const imgState = props.images[index]
  const img = currentImage(imgState)

  // Muat gambar kata sekarang + beberapa kata berikutnya.
  useEffect(() => {
    for (let i = index; i < Math.min(words.length, index + 1 + PRELOAD_AHEAD); i++) ensureImage(i)
  }, [index, words.length, ensureImage])

  const goNext = useCallback(() => {
    if (isLast) return
    setHintOpen(false)
    setIntroOpen(false)
    props.onNext()
  }, [isLast, props])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement
      if (target && ['INPUT', 'TEXTAREA'].includes(target.tagName)) return
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault()
        goNext()
      } else if (e.key.toLowerCase() === 'h') {
        setIntroOpen(false)
        setHintOpen((o) => !o)
      } else if (e.key.toLowerCase() === 'p' && props.intro?.opening) {
        setHintOpen(false)
        setIntroOpen((o) => !o)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [goNext, props.intro])

  // Kalau URL gambar gagal dimuat, otomatis ganti ke kandidat berikutnya.
  useEffect(() => {
    if (img && imgFailed === img.url) nextImage(index)
  }, [imgFailed, img, index, nextImage])

  if (!word) return null

  const accent = CARD_COLORS[index % CARD_COLORS.length]
  const showImageArea = word.kind === 'concrete' && imagesOn
  const textOnly = !showImageArea || !img

  return (
    <div className="play">
      <div className="play-top">
        <div className="play-theme" title={props.theme}>
          <Icon name="book" /> {props.theme}
        </div>
        <div className="play-progress">
          {tp.progress(round, totalRounds, index + 1, words.length)}
        </div>
      </div>

      {props.intro && <ContextStrip intro={props.intro} compact />}

      <div className="turn-banner">
        <Icon name="mic" /> {tp.turn(player)}
      </div>

      {isLast && (
        <div className="final-note">
          <Icon name="flag" /> {tp.lastWord} {props.canAddMore ? tp.lastWordMore : tp.lastWordEnd}
        </div>
      )}

      {props.config.timerOn && <Timer key={`timer-${index}`} seconds={Math.round(props.config.timerMinutes * 60)} />}

      <div className={`word-card ${textOnly ? 'text-only' : ''}`} key={`card-${index}`} style={{ '--accent': accent } as CSSProperties}>
        {showImageArea && (
          <div className="word-image">
            {img ? (
              <>
                <img src={img.url} alt={word.word} onError={() => setImgFailed(img.url)} />
                <a className="credit" href={img.pageUrl} target="_blank" rel="noreferrer">
                  <Icon name="image" /> {img.credit} · {img.source}
                </a>
              </>
            ) : imgState?.status === 'loading' || !imgState ? (
              <div className="img-placeholder">
                <span className="spinner" /> {tp.searchingImage}
              </div>
            ) : imgState.status === 'error' ? (
              <div className="img-placeholder"><Icon name="warning" /> {imgState.error}</div>
            ) : imgState.candidates.length === 0 ? (
              <div className="img-placeholder"><Icon name="image" /> {tp.imageNotFound}</div>
            ) : null}
          </div>
        )}
        <div className="word-text">
          {word.kind === 'abstract' && <span className="kind-tag"><Icon name="sparkle" /> {tp.specialWord}</span>}
          <div className="word">{word.word}</div>
          <div className="word-meta">
            <span className="pos">{t.pos[word.partOfSpeech.toLowerCase()] ?? word.partOfSpeech}</span>
            {showTranslation && <span className="translation">{supportTag} {word.translation}</span>}
          </div>
        </div>
      </div>

      <div className="controls">
        <button className="btn btn-yellow" onClick={() => setHintOpen(true)}>
          <Icon name="bulb" /> {tp.hint}
        </button>
        {showImageArea && (
          <button
            className="btn btn-secondary"
            onClick={() => props.nextImage(index)}
            disabled={!imgState || imgState.busy || imgState.status === 'loading' || imgState.candidates.length === 0}
          >
            {imgState?.busy ? <><Icon name="timer" /> {tp.searching}</> : img ? <><Icon name="refresh" /> {tp.changeImage}</> : <><Icon name="image" /> {tp.showImage}</>}
          </button>
        )}
        {props.intro?.opening && (
          <button className="btn btn-ghost" onClick={() => setIntroOpen(true)}>
            <Icon name="scroll" /> {tp.opening}
          </button>
        )}
        <button className="btn btn-ghost" onClick={() => setShowTranslation((s) => !s)}>
          {showTranslation ? <><Icon name="eyeOff" /> {tp.hideMeaning}</> : <><Icon name="eye" /> {tp.showMeaning}</>}
        </button>
        <span className="spacer" />
        <button className="btn btn-ghost" onClick={props.onFinish}>
          <Icon name="flag" /> {tp.finish}
        </button>
        {!isLast ? (
          <button className="btn btn-primary btn-lg" onClick={goNext}>
            {tp.next} <Icon name="arrowRight" />
          </button>
        ) : props.canAddMore ? (
          <button className="btn btn-primary btn-lg" onClick={props.onAddMore} disabled={props.loadingMore}>
            {props.loadingMore ? <><Icon name="timer" /> {tp.makingWords}</> : <><Icon name="plus" /> {tp.addRound}</>}
          </button>
        ) : (
          <button className="btn btn-primary btn-lg" onClick={props.onFinish}>
            {tp.recap} <Icon name="flag" />
          </button>
        )}
      </div>
      {props.moreError && <p className="center error-text">{props.moreError}</p>}

      {introOpen && props.intro && (
        <Modal title={<><Icon name="scroll" /> {t.island.intro.pill}</>} onClose={() => setIntroOpen(false)}>
          <OpeningText intro={props.intro} support={support} />
          <ContextStrip intro={props.intro} />
        </Modal>
      )}

      {hintOpen && (
        <Modal title={<><Icon name="bulb" /> {tp.hintFor} <span className="hl">{word.word}</span></>} onClose={() => setHintOpen(false)}>
          <div className="hint-block">
            <h3>{tp.example}</h3>
            <p className="hint-example">“{word.hint.example}”</p>
            <p className="muted">{supportTag} {word.hint.exampleTranslation}</p>
          </div>
          {word.hint.starters.length > 0 && (
            <div className="hint-block">
              <h3>{tp.startWith}</h3>
              <ul className="starters">
                {word.hint.starters.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          )}
          <p className="muted small">{tp.tip}</p>
        </Modal>
      )}
    </div>
  )
}
