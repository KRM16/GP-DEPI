// @vitest-environment jsdom
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ALL_TEMPLATES } from '../data/templates';
import PortfolioTemplates from './helpers/renderTemplate';

vi.mock('../AuthContext', () => ({ useAuth: () => ({ currentUser: null, githubUsername: '' }) }));

const project = (i) => ({
  id: i, repoName: `repo-${i}`, title: `Project ${i}`, headline: `Headline ${i}`, situation: `Situation ${i}`,
  task: `Task ${i}`, action: `Action ${i}`, result: `Result ${i}`, tags: ['Go', 'docker'], stars: i, forks: 0,
  githubUrl: 'https://github.com/u/x', liveUrl: i === 1 ? 'example.com' : null,
});

const base = (template, n) => ({
  template,
  developer: {
    username: 'u', name: 'Test Dev', avatar: '', bio: 'GitHub bio', summary: 'AI generated summary.', highlights: ['Strong A', 'Strong B', 'Strong C'],
    role: 'Backend Developer', location: 'Cairo', githubUrl: 'https://github.com/u', blog: 'dev.example.com', publicReposCount: 9,
  },
  projects: Array.from({ length: n }, (_, i) => project(i + 1)),
  stats: { totalStars: 3, totalForks: 0, languages: ['Go'], skills: ['Go', 'docker'] },
});

describe.each(ALL_TEMPLATES.map((t) => t.id))('template %s', (id) => {
  it('renders summary, highlights, skills and full STAR text', () => {
    render(<MemoryRouter><PortfolioTemplates portfolio={base(id, 2)} /></MemoryRouter>);
    expect(screen.getByText('AI generated summary.')).toBeTruthy();
    expect(screen.getByText('Strong B')).toBeTruthy();
    expect(screen.getAllByText('docker').length).toBeGreaterThan(0);
    expect(screen.getByText(/Situation 1/)).toBeTruthy();
    expect(screen.getAllByText(/Result 2/).length).toBeGreaterThan(0);
    // avatar fallback (no broken <img>) -> first letter
    expect(screen.getAllByText('T').length).toBeGreaterThan(0);
    cleanup();
  });

  it('shows only a preview of many projects and can expand to all', () => {
    render(<MemoryRouter><PortfolioTemplates portfolio={base(id, 15)} /></MemoryRouter>);
    expect(screen.queryByText(/Headline 15/)).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: /(\+9 projects|Show all 15 projects)/ }));
    expect(screen.getByText(/Headline 15/)).toBeTruthy();
    cleanup();
  });

  it('handles a portfolio with no projects and no summary', () => {
    const p = base(id, 0);
    p.developer.summary = '';
    p.developer.highlights = [];
    p.developer.bio = '';
    p.stats.skills = [];
    render(<MemoryRouter><PortfolioTemplates portfolio={p} /></MemoryRouter>);
    expect(screen.getByText(/No (public )?(repositories|projects)/i)).toBeTruthy();
    cleanup();
  });
});
