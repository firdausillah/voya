import { useT } from '../i18n'
import Icon from '../components/Icon'

export default function Guide() {
  const t = useT()
  return (
    <div className="page narrow">
      <h1>
        <Icon name="book" /> {t.guide.title}
      </h1>
      {t.guide.body}
    </div>
  )
}
