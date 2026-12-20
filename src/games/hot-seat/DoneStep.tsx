import { Link } from 'react-router-dom'
import Icon from '../../components/Icon'
import { useT } from '../../i18n'

export function DoneStep({ onAgain }: { onAgain: () => void }) {
  const td = useT().hotSeat.done
  return (
    <div className="step recap">
      <div className="step-head">
        <img className="page-art" src="/brand/mascot-celebrate.webp" width={851} height={1032} alt="" />
        <h1>{td.title}</h1>
        <p className="lead">{td.lead}</p>
      </div>
      <div className="step-actions">
        <Link className="btn btn-ghost" to="/"><Icon name="home" /> {td.menu}</Link>
        <button className="btn btn-primary btn-lg" onClick={onAgain}><Icon name="refresh" /> {td.again}</button>
      </div>
    </div>
  )
}
