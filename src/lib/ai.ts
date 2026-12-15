import { DEFAULT_GEMINI_MODEL, DEFAULT_GROQ_MODEL, getSettings } from './settings'
import { t } from '../i18n'
import type { Settings } from './settings'

/**
 * Layanan AI bersama untuk semua game.
 *
 * Semua game cukup memanggil generateJson(prompt, schema) dan menerima objek yang
 * sudah ter-parse. Di belakang layar ada dua penyedia:
 *  - Google Gemini (utama)
 *  - Groq (cadangan, opsional)
 * Kalau satu model sibuk/macet, otomatis pindah ke model atau penyedia berikutnya.
 */

export class AiError extends Error {}

/** Galat yang mungkin beres kalau dicoba dengan model/penyedia lain. */
class RetryableError extends AiError {}

export type AiProvider = 'gemini' | 'groq'

const PROVIDER_NAME: Record<AiProvider, string> = { gemini: 'Gemini', groq: 'Groq' }

const DEFAULT_TIMEOUT_MS = 45_000
const RETRY_DELAY_MS = 2_500

/** Model Gemini yang cepat, dicoba berurutan. */
const GEMINI_FAST = ['gemini-flash-lite-latest', 'gemini-3.5-flash-lite', 'gemini-3.1-flash-lite']
/** Model Gemini yang lebih pintar tapi sering lambat; dicoba paling akhir. */
const GEMINI_SLOW = 'gemini-flash-latest'
/** Model Groq cadangan, dicoba berurutan (model bisa saja dipensiunkan Groq). */
const GROQ_MODELS = ['openai/gpt-oss-120b', 'llama-3.3-70b-versatile', 'openai/gpt-oss-20b']

const RETRYABLE_STATUS = new Set([404, 408, 409, 429, 500, 502, 503, 504])

interface CallInput {
  key: string
  model: string
  prompt: string
  schema: object
  temperature: number
  timeoutMs: number
}

function friendlyMessage(provider: AiProvider, status: number, raw: string): string {
  const name = PROVIDER_NAME[provider]
  const msg = raw.toLowerCase()
  if (status === 401 || msg.includes('api key not valid') || msg.includes('api_key_invalid') || msg.includes('invalid api key')) {
    return t().errors.aiInvalidKey(name)
  }
  if (status === 429 || msg.includes('quota') || msg.includes('rate limit')) {
    return t().errors.aiQuota(name)
  }
  if (status === 404) {
    return t().errors.aiModelMissing(name)
  }
  if (status === 403) {
    return t().errors.aiForbidden(name)
  }
  if (status >= 500) {
    return t().errors.aiBusy(name)
  }
  return `${t().errors.aiFailedStatus(name, status)} ${raw}`.trim()
}

async function fetchWithTimeout(provider: AiProvider, url: string, init: RequestInit, timeoutMs: number) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  try {
    return await fetch(url, { ...init, signal: controller.signal })
  } catch (err) {
    if ((err as Error).name === 'AbortError') {
      throw new RetryableError(t().errors.aiTimeout(PROVIDER_NAME[provider]))
    }
    throw new RetryableError(t().errors.aiOffline(PROVIDER_NAME[provider]))
  } finally {
    clearTimeout(timer)
  }
}

async function readError(provider: AiProvider, res: Response): Promise<AiError> {
  let raw = ''
  let code = ''
  try {
    const body = await res.json()
    raw = body?.error?.message ?? ''
    code = body?.error?.code ?? ''
  } catch {
    /* abaikan */
  }
  const message = friendlyMessage(provider, res.status, raw)
  // Groq: model tidak berhasil membuat JSON yang valid → coba model lain.
  const retryable = RETRYABLE_STATUS.has(res.status) || code === 'json_validate_failed' || code === 'model_decommissioned'
  return retryable ? new RetryableError(message) : new AiError(message)
}

function parseJson<T>(provider: AiProvider, text: string | undefined): T {
  if (!text) throw new RetryableError(t().errors.aiEmpty(PROVIDER_NAME[provider]))
  const cleaned = text.trim().replace(/^```(?:json)?\s*/i, '').replace(/```$/, '')
  try {
    return JSON.parse(cleaned) as T
  } catch {
    throw new RetryableError(t().errors.aiUnreadable(PROVIDER_NAME[provider]))
  }
}

/* ---------------- Gemini ---------------- */

async function callGemini<T>(input: CallInput): Promise<T> {
  const res = await fetchWithTimeout(
    'gemini',
    `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(input.model)}:generateContent`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': input.key },
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: input.prompt }] }],
        generationConfig: {
          responseMimeType: 'application/json',
          responseSchema: input.schema,
          temperature: input.temperature,
        },
      }),
    },
    input.timeoutMs,
  )
  if (!res.ok) throw await readError('gemini', res)
  const data = await res.json()
  const parts: { text?: string; thought?: boolean }[] = data?.candidates?.[0]?.content?.parts ?? []
  return parseJson<T>(
    'gemini',
    parts
      .filter((p) => !p.thought)
      .map((p) => p.text ?? '')
      .join(''),
  )
}

/* ---------------- Groq ---------------- */

/** Skema gaya Gemini (type: 'OBJECT') → JSON Schema biasa (type: 'object'). */
function toJsonSchema(node: unknown): unknown {
  if (Array.isArray(node)) return node.map(toJsonSchema)
  if (!node || typeof node !== 'object') return node
  const out: Record<string, unknown> = {}
  for (const [k, v] of Object.entries(node)) {
    out[k] = k === 'type' && typeof v === 'string' ? v.toLowerCase() : toJsonSchema(v)
  }
  return out
}

async function callGroq<T>(input: CallInput): Promise<T> {
  const isReasoning = input.model.startsWith('openai/gpt-oss')
  const res = await fetchWithTimeout(
    'groq',
    'https://api.groq.com/openai/v1/chat/completions',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${input.key}` },
      body: JSON.stringify({
        model: input.model,
        messages: [
          {
            role: 'system',
            content:
              'You always reply with ONE valid JSON object that follows the JSON Schema given by the user. No markdown, no explanations.',
          },
          {
            role: 'user',
            content: `${input.prompt}\n\nReturn ONLY a JSON object that matches this JSON Schema:\n${JSON.stringify(toJsonSchema(input.schema))}`,
          },
        ],
        response_format: { type: 'json_object' },
        temperature: Math.min(input.temperature, 1.2),
        max_completion_tokens: 12_000,
        ...(isReasoning ? { reasoning_effort: 'low' } : {}),
      }),
    },
    input.timeoutMs,
  )
  if (!res.ok) throw await readError('groq', res)
  const data = await res.json()
  return parseJson<T>('groq', data?.choices?.[0]?.message?.content)
}

/* ---------------- Rencana percobaan ---------------- */

interface Attempt {
  provider: AiProvider
  model: string
  delayBeforeMs?: number
}

const unique = (list: string[]) => [...new Set(list.filter(Boolean))]

/**
 * Urutan percobaan:
 *  1. Gemini (model pilihan + model cepat)
 *  2. Groq (kalau key diisi)
 *  3. Gemini sekali lagi setelah jeda singkat (lonjakan beban biasanya cepat reda)
 *  4. Gemini model yang lebih lambat
 */
function buildAttempts(s: Settings): Attempt[] {
  const attempts: Attempt[] = []
  const gemini = s.geminiKey ? unique([s.geminiModel || DEFAULT_GEMINI_MODEL, ...GEMINI_FAST]) : []
  const groq = s.groqKey ? unique([s.groqModel || DEFAULT_GROQ_MODEL, ...GROQ_MODELS]) : []

  gemini.forEach((model) => attempts.push({ provider: 'gemini', model }))
  groq.forEach((model) => attempts.push({ provider: 'groq', model }))
  if (gemini.length) {
    gemini.forEach((model, i) => attempts.push({ provider: 'gemini', model, delayBeforeMs: i === 0 ? RETRY_DELAY_MS : 0 }))
    if (!gemini.includes(GEMINI_SLOW)) attempts.push({ provider: 'gemini', model: GEMINI_SLOW })
  }
  return attempts
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))

export async function generateJson<T>(
  prompt: string,
  schema: object,
  options: { temperature?: number; /** Batas waktu per percobaan. */ timeoutMs?: number } = {},
): Promise<T> {
  const s = getSettings()
  if (!s.geminiKey && !s.groqKey) {
    throw new AiError(t().errors.aiNoKey)
  }

  const attempts = buildAttempts(s)
  const blocked = new Set<AiProvider>()
  const fatal: AiError[] = []
  let lastError: Error | null = null

  for (const a of attempts) {
    if (blocked.has(a.provider)) continue
    if (a.delayBeforeMs) await sleep(a.delayBeforeMs)
    const input: CallInput = {
      key: a.provider === 'gemini' ? s.geminiKey : s.groqKey,
      model: a.model,
      prompt,
      schema,
      temperature: options.temperature ?? 1,
      timeoutMs: options.timeoutMs ?? DEFAULT_TIMEOUT_MS,
    }
    try {
      return a.provider === 'gemini' ? await callGemini<T>(input) : await callGroq<T>(input)
    } catch (err) {
      lastError = err as Error
      if (!(err instanceof RetryableError)) {
        // Key salah/akses ditolak: penyedia ini tidak akan berhasil, tapi penyedia lain masih bisa.
        blocked.add(a.provider)
        fatal.push(err as AiError)
      }
    }
  }

  // Utamakan pesan yang bisa ditindaklanjuti (mis. key salah) daripada "server sibuk".
  throw fatal[0] ?? lastError ?? new AiError(t().errors.aiFailed)
}

/** Dipakai di halaman Pengaturan untuk mengecek key satu penyedia saja. */
export async function testAiConnection(provider: AiProvider): Promise<string> {
  const s = getSettings()
  const models =
    provider === 'gemini'
      ? unique([s.geminiModel || DEFAULT_GEMINI_MODEL, ...GEMINI_FAST])
      : unique([s.groqModel || DEFAULT_GROQ_MODEL, ...GROQ_MODELS])
  const key = provider === 'gemini' ? s.geminiKey : s.groqKey
  const schema = { type: 'OBJECT', properties: { ok: { type: 'BOOLEAN' } }, required: ['ok'] }

  let lastError: Error | null = null
  for (const model of models) {
    try {
      const input: CallInput = { key, model, prompt: 'Reply with {"ok": true}.', schema, temperature: 0, timeoutMs: 15_000 }
      const result =
        provider === 'gemini' ? await callGemini<{ ok: boolean }>(input) : await callGroq<{ ok: boolean }>(input)
      if (typeof result?.ok !== 'boolean') throw new RetryableError(t().errors.testMismatch)
      return model
    } catch (err) {
      lastError = err as Error
      if (!(err instanceof RetryableError)) throw err
    }
  }
  throw lastError ?? new AiError(t().errors.testFailed)
}
