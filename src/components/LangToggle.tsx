import { setUiLang, useT, useUiLang } from '../i18n'
import type { UiLang } from '../i18n'

const LANGS: UiLang[] = ['id', 'en']

/** Pilihan bahasa tampilan (ID/EN). `full` = label panjang untuk halaman Pengaturan. */
export default function LangToggle({ full = false }: { full?: boolean }) {
  const lang = useUiLang()
  const t = useT()
  return (
    <div className={`lang-toggle ${full ? 'lang-toggle-full' : ''}`} role="group" aria-label={t.nav.uiLang}>
      {LANGS.map((l) => (
        <button
          key={l}
          type="button"
          className={lang === l ? 'active' : ''}
          aria-pressed={lang === l}
          onClick={() => setUiLang(l)}
          title={t.langName[l]}
        >
          {full ? t.langName[l] : t.langShort[l]}
        </button>
      ))}
    </div>
  )
}
