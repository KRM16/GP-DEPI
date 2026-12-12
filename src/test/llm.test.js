import { describe, it, expect, vi, afterEach } from 'vitest';
import { generateJson, isLlmEnabled, parseJsonText } from '../services/llmService';

const ok = (obj) => ({ ok: true, status: 200, json: async () => ({ choices: [{ message: { content: JSON.stringify(obj) } }] }) });

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe('llmService (Groq)', () => {
  it('is disabled without key or proxy', () => {
    vi.stubEnv('VITE_GROQ_API_KEY', '');
    vi.stubEnv('VITE_AI_PROXY_URL', '');
    expect(isLlmEnabled()).toBe(false);
  });

  it('sends a Bearer key to Groq with a current model', async () => {
    vi.stubEnv('VITE_GROQ_API_KEY', 'k1');
    const fetchMock = vi.fn().mockResolvedValue(ok({ a: 1 }));
    vi.stubGlobal('fetch', fetchMock);
    await expect(generateJson({ system: 's', prompt: 'p' })).resolves.toEqual({ a: 1 });
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe('https://api.groq.com/openai/v1/chat/completions');
    expect(init.headers.Authorization).toBe('Bearer k1');
    expect(JSON.parse(init.body).model).toBe('openai/gpt-oss-120b');
  });

  it('uses the proxy (no key sent) when VITE_AI_PROXY_URL is set', async () => {
    vi.stubEnv('VITE_GROQ_API_KEY', '');
    vi.stubEnv('VITE_AI_PROXY_URL', '/api/ai');
    const fetchMock = vi.fn().mockResolvedValue(ok({ a: 2 }));
    vi.stubGlobal('fetch', fetchMock);
    await expect(generateJson({ system: 's', prompt: 'p' })).resolves.toEqual({ a: 2 });
    expect(fetchMock.mock.calls[0][0]).toBe('/api/ai');
    expect(fetchMock.mock.calls[0][1].headers.Authorization).toBeUndefined();
  });

  it('retries without optional params on 400, then tries the next model on 429', async () => {
    vi.stubEnv('VITE_GROQ_API_KEY', 'k');
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({ ok: false, status: 400 }) // gpt-oss-120b with json mode rejected
      .mockResolvedValueOnce({ ok: false, status: 429 }) // gpt-oss-120b bare: rate limited
      .mockResolvedValueOnce(ok({ done: true })); // gpt-oss-20b
    vi.stubGlobal('fetch', fetchMock);
    await expect(generateJson({ system: 's', prompt: 'p' })).resolves.toEqual({ done: true });
    expect(JSON.parse(fetchMock.mock.calls[1][1].body).response_format).toBeUndefined();
    expect(JSON.parse(fetchMock.mock.calls[2][1].body).model).toBe('openai/gpt-oss-20b');
  });

  it('stops immediately on auth errors', async () => {
    vi.stubEnv('VITE_GROQ_API_KEY', 'bad');
    const fetchMock = vi.fn().mockResolvedValue({ ok: false, status: 401 });
    vi.stubGlobal('fetch', fetchMock);
    await expect(generateJson({ system: 's', prompt: 'p' })).rejects.toThrow('401');
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('extracts JSON from fenced or chatty output', () => {
    expect(parseJsonText('```json\n{"a":1}\n```')).toEqual({ a: 1 });
    expect(parseJsonText('Sure! {"a":2} hope it helps')).toEqual({ a: 2 });
  });
});
