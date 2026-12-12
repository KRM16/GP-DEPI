import { describe, it, expect, vi, afterEach } from 'vitest';
import {
  cleanProjectTitle,
  synthesizeProjectCaseStudy,
  generateFullPortfolio,
  askAiCopilot,
  buildRuleBasedSummary,
  computeTopSkills,
} from '../services/aiService';

const repo = {
  id: 1,
  name: 'my-cool_api',
  description: 'A tiny REST API',
  language: 'Go',
  stargazers_count: 3,
  forks_count: 0,
  html_url: 'https://github.com/u/my-cool_api',
  homepage: '',
  topics: ['rest', 'docker'],
  updated_at: '2026-01-15T00:00:00Z',
};

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('cleanProjectTitle', () => {
  it('title-cases and keeps acronyms', () => {
    expect(cleanProjectTitle('my-cool_api')).toBe('My Cool API');
  });
});

describe('synthesizeProjectCaseStudy (rule-based)', () => {
  it('uses only real data', async () => {
    const p = await synthesizeProjectCaseStudy(repo);
    expect(p.result).toBe('3 GitHub stars');
    expect(p.tags).toEqual(['Go', 'rest', 'docker']);
    expect(p.liveUrl).toBeNull();
  });

  it('does not invent metrics when there are none', async () => {
    const p = await synthesizeProjectCaseStudy({ ...repo, stargazers_count: 0, forks_count: 0 });
    expect(p.result).toBe('Last updated January 2026');
  });
});

describe('summary + skills', () => {
  it('builds a factual summary', () => {
    const s = buildRuleBasedSummary({
      name: 'Sara',
      role: 'AI / ML Engineer',
      location: 'Cairo',
      languages: ['Python', 'Go'],
      projects: [{ title: 'Vision Lab' }],
      publicRepos: 5,
    });
    expect(s).toContain('Sara is an AI / ML Engineer based in Cairo');
    expect(s).toContain('Python and Go');
    expect(s).toContain('5 public repositories');
    expect(s).toContain('Vision Lab');
  });

  it('ranks skills by frequency', () => {
    expect(computeTopSkills([{ tags: ['Go', 'docker'] }, { tags: ['Go'] }, { tags: ['rust'] }])[0]).toBe('Go');
  });
});

describe('generateFullPortfolio (no AI key)', () => {
  it('has no limit on the number of repos and adds summary + skills', async () => {
    const many = Array.from({ length: 25 }, (_, i) => ({ ...repo, id: i + 1, name: `repo-${i + 1}` }));
    const portfolio = await generateFullPortfolio({
      profile: { login: 'u', name: 'U', public_repos: 40, location: 'Cairo' },
      selectedRepos: many,
    });
    expect(portfolio.projects).toHaveLength(25);
    expect(portfolio.aiGenerated).toBe(false);
    expect(portfolio.developer.summary).toContain('U is a Software Engineer');
    expect(portfolio.stats.skills).toEqual(expect.arrayContaining(['Go', 'rest', 'docker']));
    expect(portfolio.stats.totalStars).toBe(75);
  });
});

describe('askAiCopilot (rule-based)', () => {
  const currentPortfolio = {
    developer: { name: 'A', role: 'Full-Stack Engineer', publicReposCount: 4 },
    stats: { languages: ['Go', 'TypeScript'] },
    projects: [],
  };

  it('sets the role from the message', async () => {
    const r = await askAiCopilot({ message: 'Change my role to backend developer.', currentPortfolio });
    expect(r.newRole).toBe('Backend Developer');
  });

  it('rewrites the summary from real stats', async () => {
    const r = await askAiCopilot({ message: 'rewrite my summary', currentPortfolio });
    expect(r.type).toBe('update_bio');
    expect(r.newBio).toContain('Go and TypeScript');
  });
});

describe('with AI enabled (Groq mocked)', () => {
  const groqReply = (obj) => ({
    ok: true,
    status: 200,
    json: async () => ({ choices: [{ message: { content: JSON.stringify(obj) } }] }),
  });

  it('uses AI text for projects and summary, in batches', async () => {
    vi.stubEnv('VITE_GROQ_API_KEY', 'test');
    const fetchMock = vi.fn().mockImplementation(async (url, init) => {
      if (String(url).includes('api.github.com')) return { ok: false, status: 404 };
      const user = JSON.parse(init.body).messages[1].content;
      if (user.startsWith('Projects:')) {
        const names = JSON.parse(user.slice('Projects:\n'.length)).map((p) => p.name);
        return groqReply({
          projects: names.map((name) => ({ name, headline: `H-${name}`, situation: 'S', task: 'T', action: 'A', result: 'R' })),
        });
      }
      return groqReply({ summary: 'AI summary text.', highlights: ['One', 'Two', 'Three'] });
    });
    vi.stubGlobal('fetch', fetchMock);

    const repos = Array.from({ length: 7 }, (_, i) => ({ ...repo, id: 100 + i, name: `ai-repo-${i}` }));
    const portfolio = await generateFullPortfolio({ profile: { login: 'u', name: 'U' }, selectedRepos: repos });

    expect(portfolio.aiGenerated).toBe(true);
    expect(portfolio.developer.summary).toBe('AI summary text.');
    expect(portfolio.developer.highlights).toEqual(['One', 'Two', 'Three']);
    expect(portfolio.projects[3].headline).toBe('H-ai-repo-3');
    // 7 repos with chunks of 5 => 2 project calls + 1 summary call
    const groqCalls = fetchMock.mock.calls.filter(([u]) => String(u).includes('groq.com'));
    expect(groqCalls).toHaveLength(3);
    expect(groqCalls[0][1].headers.Authorization).toBe('Bearer test');
  });

  it('falls back to rule-based text when the AI fails', async () => {
    vi.stubEnv('VITE_GROQ_API_KEY', 'test');
    vi.stubGlobal('fetch', vi.fn().mockImplementation(async (url) =>
      String(url).includes('api.github.com') ? { ok: false, status: 404 } : { ok: false, status: 500 }
    ));
    const portfolio = await generateFullPortfolio({
      profile: { login: 'u', name: 'U' },
      selectedRepos: [{ ...repo, id: 900, name: 'fallback-repo' }],
    });
    expect(portfolio.aiGenerated).toBe(false);
    expect(portfolio.projects[0].result).toBe('3 GitHub stars');
    expect(portfolio.developer.summary).toContain('U is a Software Engineer');
  });

  it('assistant applies the AI summary', async () => {
    vi.stubEnv('VITE_GROQ_API_KEY', 'test');
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(groqReply({ reply: 'تمام', newBio: 'Frontend dev.', newRole: null })));
    const r = await askAiCopilot({
      message: 'اكتب summary',
      currentPortfolio: { developer: { name: 'A', role: 'R', publicReposCount: 1 }, stats: { languages: [] }, projects: [] },
    });
    expect(r).toMatchObject({ type: 'update_bio', newBio: 'Frontend dev.', reply: 'تمام' });
  });
});
