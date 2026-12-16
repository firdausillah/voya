import { useEffect, useState } from 'react'
import Icon from '../../components/Icon'
import { useT } from '../../i18n'
import { currentImage } from '../../lib/useImageSearch'
import type { ImageState } from '../../lib/useImageSearch'
import { ROLE_LETTERS } from './types'
import type { Bi, Scene } from './types'

/** Teks dalam bahasa yang dilatih, dengan terjemahan di bawahnya kalau dinyalakan. */
export function BiText({ value, show }: { value: Bi; show: boolean }) {
  return (
    <>
      {value.text}
      {show && value.translation && <small className="bi-translation">{value.translation}</small>}
    </>
  )
}

/** Gambar latar tempat; kalau tidak ada gambar dari internet, pakai ilustrasi cadangan. */
function SceneImage(props: { scene: Scene; image?: ImageState; onNextImage: () => void }) {
  const { scene, image, onNextImage } = props
  const t = useT()
  const [failed, setFailed] = useState('')
  const img = currentImage(image)

  // Kalau URL gambar gagal dimuat, otomatis ganti ke kandidat berikutnya.
  useEffect(() => {
    if (img && failed === img.url) onNextImage()
  }, [failed, img, onNextImage])

  if (img) {
    return (
      <div className="scene-image">
        <img src={img.url} alt={scene.place.text} onError={() => setFailed(img.url)} />
        <a className="credit" href={img.pageUrl} target="_blank" rel="noreferrer">
          <Icon name="image" /> {img.credit} · {img.source}
        </a>
      </div>
    )
  }
  return (
    <div className="scene-image scene-image-fallback">
      {image?.status === 'loading' ? (
        <div className="img-placeholder"><span className="spinner" /> {t.island.play.searchingImage}</div>
      ) : (
        <img src={scene.art ?? '/brand/mascot-think.webp'} alt="" />
      )}
    </div>
  )
}

/** Gambar + tempat, masalah, dan tokoh. Dipakai di kartu situasi dan selama bermain. */
export default function SceneView(props: {
  scene: Scene
  image?: ImageState
  onNextImage: () => void
  showTranslation: boolean
  compact?: boolean
}) {
  const { scene, showTranslation: show } = props
  return (
    <div className={`scene ${props.compact ? 'scene-compact' : ''}`}>
      <SceneImage key={scene.title.text} scene={scene} image={props.image} onNextImage={props.onNextImage} />
      <div className="scene-info">
        <p className="scene-place"><Icon name="pin" /> <span><BiText value={scene.place} show={show} /></span></p>
        <p className="scene-problem"><BiText value={scene.problem} show={show} /></p>
        <ul className="scene-roles">
          {scene.roles.map((role, i) => (
            <li key={role.text}>
              <b>{ROLE_LETTERS[i]}</b>
              <span><BiText value={role} show={show} /></span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
