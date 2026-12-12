import { describe, it, expect } from 'vitest';
import {
  cleanProjectTitle,
  synthesizeProjectCaseStudy,
  generateFullPortfolio,
  askAiCopilot,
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

describe('cleanProjectTitle', () => {
  it('title-cases and keeps acronyms', () => {
    expect(cleanProjectTitle('my-cool_api')).toBe('My Cool API');
  });
});

describe('synthesizeProjectCaseStudy', () => {
  it('uses only real data', async () => {
    const p = await synthesizeProjectCaseStudy(repo);
    expect(p.result).toBe('3 GitHub stars');
    expect(p.tags).toEqual(['Go', 'rest', 'docker']);
    expect(p.liveUrl).toBeNull();
  });

  it('does not invent metrics when there are none', async () => {
    const p = await synthesizeProjectCaseStudy({ ...repo, stargazers_count: 0, forks_count: 0 });
    expect(p.result).toBe('Last updated January 2026');
    expect(p.result).not.toMatch(/0 GitHub stars/);
  });
});

describe('generateFullPortfolio', () => {
  it('aggregates stats from the selected repos only', async () => {
    const portfolio = await generateFullPortfolio({
      profile: { login: 'u', name: 'U', public_repos: 9 },
      selectedRepos: [repo, { ...repo, id: 2, stargazers_count: 2, language: 'Other' }],
    });
    expect(portfolio.stats.totalStars).toBe(5);
    expect(portfolio.stats.languages).toEqual(['Go']);
    expect(portfolio.developer.publicReposCount).toBe(9);
  });
});

describe('askAiCopilot', () => {
  const currentPortfolio = {
    developer: { role: 'Full-Stack Engineer', publicReposCount: 4 },
    stats: { languages: ['Go', 'TypeScript'] },
  };

  it('sets the role from the message instead of appending text', async () => {
    const r = await askAiCopilot({ message: 'Change my role to backend developer.', currentPortfolio });
    expect(r.newRole).toBe('Backend Developer');
  });

  it('builds a bio from real stats', async () => {
    const r = await askAiCopilot({ message: 'polish my bio', currentPortfolio });
    expect(r.newBio).toContain('Go and TypeScript');
  });
});
