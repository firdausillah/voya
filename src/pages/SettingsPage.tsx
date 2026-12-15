import { useState } from 'react'
import { testAiConnection } from '../lib/ai'
import type { AiProvider } from '../lib/ai'
import { testImageProvider } from '../lib/images'
import type { ImageProvider } from '../lib/images'
import { DEFAULT_GEMINI_MODEL, DEFAULT_GROQ_MODEL, clearSettings, getSettings, saveSettings } from '../lib/settings'
import type { Settings } from '../lib/settings'
import Icon from '../components/Icon'
import LangToggle from '../components/LangToggle'
import { useT } from '../i18n'

type TestState = { status: 'idle' | 'testing' | 'ok' | 'error'; message?: string }

function KeyField(props: {
  label: string
  hint: string
  value: string
  onChange: (v: string) => void
  required?: boolean
}) {
  const [show, setShow] = useState(false)
  const t = useT()
  return (
    <label className="field">
      <span className="field-label">
        {props.label} {props.required ? <em className="req">{t.settings.required}</em> : <em className="opt">{t.settings.optional}</em>}
      </span>
      <div className="key-input">
        <input
          type={show ? 'text' : 'password'}
          value={props.value}
          onChange={(e) => props.onChange(e.target.value)}
          placeholder={t.settings.pastePlaceholder}
          autoComplete="off"
          spellCheck={false}
        />
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => setShow((s) => !s)}>
          {show ? <><Icon name="eyeOff" /> {t.settings.hide}</> : <><Icon name="eye" /> {t.settings.show}</>}
        </button>
      </div>
      <span className="field-hint">{props.hint}</span>
    </label>
  )
}

function TestBadge({ state }: { state: TestState }) {
  const t = useT()
  if (state.status === 'idle') return null
  if (state.status === 'testing') return <span className="test-badge testing"><Icon name="timer" /> {t.settings.testing}</span>
  if (state.status === 'ok') return <span className="test-badge ok"><Icon name="check" /> {state.message}</span>
  return <span className="test-badge error"><Icon name="x" /> {state.message}</span>
}

export default function SettingsPage() {
  const [form, setForm] = useState<Settings>(() => getSettings())
  const [saved, setSaved] = useState(false)
  const [tests, setTests] = useState<Record<string, TestState>>({})
  const t = useT()

  const update = (patch: Partial<Settings>) => {
    setForm((f) => ({ ...f, ...patch }))
    setSaved(false)
  }

  const save = () => {
    saveSettings(form)
    setForm(getSettings())
    setSaved(true)
  }

  const runTest = async (id: AiProvider | ImageProvider) => {
    save()
    setTests((prev) => ({ ...prev, [id]: { status: 'testing' } }))
    try {
      if (id === 'gemini' || id === 'groq') {
        const model = await testAiConnection(id)
        const name = id === 'gemini' ? 'Gemini' : 'Groq'
        setTests((prev) => ({ ...prev, [id]: { status: 'ok', message: t.settings.aiConnected(name, model) } }))
      } else {
        const n = await testImageProvider(id)
        setTests((prev) => ({ ...prev, [id]: { status: 'ok', message: t.settings.imgConnected(n) } }))
      }
    } catch (err) {
      setTests((prev) => ({ ...prev, [id]: { status: 'error', message: (err as Error).message } }))
    }
  }

  const reset = () => {
    if (!confirm(t.settings.confirmReset)) return
    clearSettings()
    setForm(getSettings())
    setTests({})
    setSaved(false)
  }

  return (
    <div className="page narrow">
      <h1><Icon name="settings" /> {t.settings.title}</h1>
      <p className="lead">{t.settings.lead}</p>

      <section className="card">
        <h2><Icon name="globe" /> {t.settings.langTitle}</h2>
        <p className="muted">{t.settings.langDesc}</p>
        <LangToggle full />
      </section>

      <section className="card">
        <h2><Icon name="robot" /> {t.settings.aiMain}</h2>
        <p className="muted">{t.settings.aiMainDesc}</p>
        <KeyField
          label="Gemini API key"
          hint={t.settings.geminiHint}
          value={form.geminiKey}
          onChange={(v) => update({ geminiKey: v })}
        />
        <label className="field">
          <span className="field-label">
            {t.settings.model} <em className="opt">{t.settings.optional}</em>
          </span>
          <input
            type="text"
            value={form.geminiModel}
            onChange={(e) => update({ geminiModel: e.target.value })}
            placeholder={DEFAULT_GEMINI_MODEL}
            spellCheck={false}
          />
          <span className="field-hint">{t.settings.geminiModelHint(DEFAULT_GEMINI_MODEL)}</span>
        </label>
        <div className="row">
          <button className="btn btn-secondary btn-sm" onClick={() => runTest('gemini')} disabled={!form.geminiKey}>
            <Icon name="plug" /> {t.settings.testConnection}
          </button>
          <TestBadge state={tests.gemini ?? { status: 'idle' }} />
        </div>
      </section>

      <section className="card">
        <h2><Icon name="bolt" /> {t.settings.aiBackup}</h2>
        <p className="muted">{t.settings.aiBackupDesc}</p>
        <KeyField
          label="Groq API key"
          hint={t.settings.groqHint}
          value={form.groqKey}
          onChange={(v) => update({ groqKey: v })}
        />
        <label className="field">
          <span className="field-label">
            {t.settings.model} <em className="opt">{t.settings.optional}</em>
          </span>
          <input
            type="text"
            value={form.groqModel}
            onChange={(e) => update({ groqModel: e.target.value })}
            placeholder={DEFAULT_GROQ_MODEL}
            spellCheck={false}
          />
          <span className="field-hint">{t.settings.groqModelHint(DEFAULT_GROQ_MODEL)}</span>
        </label>
        <div className="row">
          <button className="btn btn-secondary btn-sm" onClick={() => runTest('groq')} disabled={!form.groqKey}>
            <Icon name="plug" /> {t.settings.testConnection}
          </button>
          <TestBadge state={tests.groq ?? { status: 'idle' }} />
        </div>
      </section>

      <section className="card">
        <h2><Icon name="image" /> {t.settings.images}</h2>
        <p className="muted">{t.settings.imagesDesc}</p>
        <KeyField
          label="Pixabay API key"
          hint={t.settings.pixabayHint}
          value={form.pixabayKey}
          onChange={(v) => update({ pixabayKey: v })}
        />
        <div className="row">
          <button className="btn btn-secondary btn-sm" onClick={() => runTest('pixabay')} disabled={!form.pixabayKey}>
            <Icon name="plug" /> {t.settings.testProvider('Pixabay')}
          </button>
          <TestBadge state={tests.pixabay ?? { status: 'idle' }} />
        </div>
        <KeyField
          label="Pexels API key"
          hint={t.settings.pexelsHint}
          value={form.pexelsKey}
          onChange={(v) => update({ pexelsKey: v })}
        />
        <div className="row">
          <button className="btn btn-secondary btn-sm" onClick={() => runTest('pexels')} disabled={!form.pexelsKey}>
            <Icon name="plug" /> {t.settings.testProvider('Pexels')}
          </button>
          <TestBadge state={tests.pexels ?? { status: 'idle' }} />
        </div>
      </section>

      <div className="row sticky-actions">
        <button className="btn btn-primary" onClick={save}>
          <Icon name="save" /> {t.settings.save}
        </button>
        {saved && <span className="test-badge ok">{t.settings.saved}</span>}
        <span className="spacer" />
        <button className="btn btn-ghost btn-sm danger" onClick={reset}>
          <Icon name="trash" /> {t.settings.clearAll}
        </button>
      </div>
    </div>
  )
}
