import { Link } from 'react-router-dom'
import { useT } from '../i18n'

export default function NotFound() {
  const t = useT()
  return (
    <div className="page center-page">
      <img className="page-art" src="/brand/mascot-confused.webp" width={758} height={1083} alt="" />
      <h1>{t.notFound.title}</h1>
      <p className="lead">{t.notFound.lead}</p>
      <Link to="/" className="btn btn-primary">
        {t.notFound.back}
      </Link>
    </div>
  )
}
