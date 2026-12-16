import { useEffect, useState } from 'react'
import Icon from './Icon'

/** Layar tunggu saat AI bekerja; teksnya berganti supaya tidak terasa macet. */
export default function LoadingScreen({ lines, label }: { lines: string[]; label?: string }) {
  const [line, setLine] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setLine((l) => l + 1), 2500)
    return () => clearInterval(id)
  }, [])
  return (
    <div className="page center-page">
      <img className="page-art bob" src="/brand/mascot-think.webp" width={656} height={1144} alt="" />
      <h1>{lines[Math.min(line, lines.length - 1)]}</h1>
      {label && <p className="lead"><Icon name="book" /> {label}</p>}
      <div className="dots">
        <span />
        <span />
        <span />
      </div>
    </div>
  )
}
