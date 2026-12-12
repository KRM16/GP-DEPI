/**
 * Optional serverless proxy for Vercel (file: api/ai.js -> POST /api/ai).
 * Keeps GROQ_API_KEY on the server so it is never shipped to the browser.
 * Set VITE_AI_PROXY_URL=/api/ai in the frontend env to use it.
 */
const GROQ_URL = 'https://api.groq.com/openai/v1/chat/completions';
const ALLOWED_MODELS = new Set(['openai/gpt-oss-120b', 'openai/gpt-oss-20b']);
const MAX_CHARS = 60000; // total prompt size guard
const MAX_OUTPUT_TOKENS = 4500;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // eslint-disable-next-line no-undef
  const key = process.env.GROQ_API_KEY;
  if (!key) return res.status(500).json({ error: 'GROQ_API_KEY is not configured on the server' });

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ error: 'Invalid JSON' });
    }
  }

  const { model, messages, temperature, max_completion_tokens, response_format, reasoning_effort } = body || {};
  if (!ALLOWED_MODELS.has(model)) return res.status(400).json({ error: 'Model not allowed' });
  if (!Array.isArray(messages) || messages.length === 0) return res.status(400).json({ error: 'messages required' });

  const size = messages.reduce((n, m) => n + String(m?.content || '').length, 0);
  if (size > MAX_CHARS) return res.status(413).json({ error: 'Prompt too large' });

  const payload = {
    model,
    messages: messages.map((m) => ({ role: m.role === 'system' ? 'system' : 'user', content: String(m.content || '') })),
    temperature: typeof temperature === 'number' ? Math.min(Math.max(temperature, 0), 1) : 0.4,
    max_completion_tokens: Math.min(Number(max_completion_tokens) || 2048, MAX_OUTPUT_TOKENS),
    ...(response_format?.type === 'json_object' && { response_format: { type: 'json_object' } }),
    ...(['low', 'medium', 'high'].includes(reasoning_effort) && { reasoning_effort }),
  };

  try {
    const upstream = await fetch(GROQ_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
      body: JSON.stringify(payload),
    });
    const text = await upstream.text();
    res.status(upstream.status).setHeader('Content-Type', 'application/json').send(text);
  } catch {
    res.status(502).json({ error: 'Upstream request failed' });
  }
}
