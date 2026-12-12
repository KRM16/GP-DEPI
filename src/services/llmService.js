/**
 * Thin client for Groq (OpenAI-compatible chat completions API) that returns parsed JSON.
 *
 * Two ways to call it:
 *  1) VITE_AI_PROXY_URL set  -> POST to your own backend (/api/ai), which holds GROQ_API_KEY. SAFE for production.
 *  2) VITE_GROQ_API_KEY set  -> call Groq directly from the browser. Fine for local dev / demos, but the key is
 *     bundled into the JS and visible to anyone who opens the site (Groq keys cannot be restricted by domain).
 */

const GROQ_URL = 'https://api.groq.com/openai/v1/chat/completions';
// Tried in order. (llama-3.3-70b-versatile / llama-3.1-8b-instant were retired by Groq on 2026-08-16.)
const DEFAULT_MODELS = ['openai/gpt-oss-120b', 'openai/gpt-oss-20b'];
const TIMEOUT_MS = 30000;

const getKey = () => import.meta.env.VITE_GROQ_API_KEY || '';
const getProxy = () => import.meta.env.VITE_AI_PROXY_URL || '';

export const isLlmEnabled = () => Boolean(getProxy() || getKey());

function modelList() {
  const custom = import.meta.env.VITE_GROQ_MODEL;
  return custom ? [custom, ...DEFAULT_MODELS.filter((m) => m !== custom)] : DEFAULT_MODELS;
}

/** Pull a JSON object out of the model text (handles ```json fences and chatter around the object). */
export function parseJsonText(text) {
  const cleaned = String(text).trim().replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '');
  try {
    return JSON.parse(cleaned);
  } catch {
    const start = cleaned.indexOf('{');
    const end = cleaned.lastIndexOf('}');
    if (start !== -1 && end > start) return JSON.parse(cleaned.slice(start, end + 1));
    throw new Error('Model did not return valid JSON');
  }
}

async function postChat(body, signal) {
  const proxy = getProxy();
  const url = proxy || GROQ_URL;
  const headers = { 'Content-Type': 'application/json' };
  if (!proxy) headers.Authorization = `Bearer ${getKey()}`;
  return fetch(url, { method: 'POST', headers, body: JSON.stringify(body), signal });
}

/**
 * Ask the model for a JSON object.
 * @param {{system: string, prompt: string, maxTokens?: number, signal?: AbortSignal}} opts
 */
export async function generateJson({ system, prompt, maxTokens = 2048, signal }) {
  if (!isLlmEnabled()) throw new Error('AI is not configured');

  const messages = [
    { role: 'system', content: system },
    { role: 'user', content: prompt },
  ];
  let lastError = new Error('No AI model available');

  for (const model of modelList()) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    signal?.addEventListener('abort', () => controller.abort(), { once: true });

    try {
      // Attempt 1: JSON mode + low reasoning effort. Attempt 2: bare request (some models reject extra options).
      const attempts = [
        { model, messages, temperature: 0.4, max_completion_tokens: maxTokens, response_format: { type: 'json_object' }, reasoning_effort: 'low' },
        { model, messages, temperature: 0.4, max_completion_tokens: maxTokens },
      ];

      for (let i = 0; i < attempts.length; i++) {
        const res = await postChat(attempts[i], controller.signal);

        if (res.ok) {
          const data = await res.json();
          const text = data?.choices?.[0]?.message?.content;
          if (!text) throw new Error('AI returned an empty response');
          return parseJsonText(text);
        }

        const err = new Error(`AI request failed (${res.status})`);
        err.status = res.status;
        lastError = err;

        // 400 on the first attempt = unsupported option -> retry bare. Anything else: stop retrying this model.
        if (res.status === 400 && i === 0) continue;
        break;
      }

      // Auth problems will not be fixed by another model; model-not-found (404) / rate limit (429) might.
      if (lastError.status === 401 || lastError.status === 403) throw lastError;
    } catch (err) {
      if (err?.name === 'AbortError' && signal?.aborted) throw err;
      lastError = err;
      if (err?.status === 401 || err?.status === 403) throw err;
    } finally {
      clearTimeout(timer);
    }
  }
  throw lastError;
}
