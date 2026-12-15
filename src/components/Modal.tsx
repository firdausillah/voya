import { useEffect } from 'react'
import type { ReactNode } from 'react'
import { useT } from '../i18n'
import Icon from './Icon'

export default function Modal(props: { title: ReactNode; onClose: () => void; children: ReactNode }) {
  const { onClose } = props
  const t = useT()
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h2>{props.title}</h2>
          <button className="icon-btn" onClick={onClose} aria-label={t.common.close}>
            <Icon name="x" />
          </button>
        </div>
        <div className="modal-body">{props.children}</div>
      </div>
    </div>
  )
}
