import { Link } from 'react-router-dom'
import Icon from '../../components/Icon'
import { useFocusMode } from '../../components/useFocusMode'
import { useT } from '../../i18n'
import type { Kind } from './types'

/** Peserta yang maju memilih Truth atau Dare. Siapa yang maju ditentukan moderator. */
export default function PickStep(props: { turn: number; onPick: (kind: Kind) => void; onSetup: () => void }) {
  useFocusMode()
  const tp = useT().truthDare.pick
  return (
    <div className="play td-pick">
      <div className="play-top"><span className="play-progress">{tp.progress(props.turn)}</span></div>
      <h1>{tp.title}</h1>
      <div className="td-choices">
        <button className="td-choice truth" onClick={() => props.onPick('truth')}>
          <Icon name="mic" /> <b>Truth</b> <span>{tp.truth}</span>
        </button>
        <button className="td-choice dare" onClick={() => props.onPick('dare')}>
          <Icon name="bolt" /> <b>Dare</b> <span>{tp.dare}</span>
        </button>
      </div>
      <div className="controls">
        <button className="btn btn-ghost" onClick={props.onSetup}><Icon name="settings" /> {tp.setup}</button>
        <span className="spacer" />
        <Link className="btn btn-ghost" to="/"><Icon name="flag" /> {tp.finish}</Link>
      </div>
    </div>
  )
}
