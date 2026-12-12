// @vitest-environment jsdom
import { it, expect, vi } from 'vitest';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';

vi.mock('../AuthContext', () => ({
  useAuth: () => ({ currentUser: { uid: 'u' }, githubUsername: '', displayName: 'ahmed', logout: vi.fn() }),
}));
vi.mock('../services/githubService', async (orig) => ({
  ...(await orig()),
  fetchGitHubProfile: vi.fn().mockResolvedValue({ login: 'ahmed-zaki-dev', name: 'ahmed', avatar_url: '', bio: '', public_repos: 5 }),
  fetchGitHubRepos: vi.fn().mockResolvedValue([
    { id: 1, name: 'repo-a', language: 'JavaScript', stargazers_count: 0, forks_count: 0, topics: [] },
    { id: 2, name: 'repo-b', language: 'Python', stargazers_count: 0, forks_count: 0, topics: [] },
  ]),
}));
vi.mock('../services/portfolioService', async (orig) => ({
  ...(await orig()),
  loadRemote: vi.fn().mockResolvedValue(null),
  saveRemote: vi.fn().mockResolvedValue(false),
}));

const saved = {
  id: 'p', createdAt: '2026-01-01T00:00:00Z', updatedAt: '2026-01-01T00:00:00Z', template: 'terminal-neo',
  developer: { username: 'ahmed-zaki-dev', name: 'ahmed', avatar: '', bio: '', role: 'Backend Developer', githubUrl: 'https://github.com/ahmed-zaki-dev', publicReposCount: 5 },
  projects: [{ id: 2, repoName: 'repo-b', title: 'Repo B', headline: 'h', task: 't', action: 'a', result: 'r', tags: [], stars: 0, forks: 0, githubUrl: '#' }],
  stats: { totalStars: 0, totalForks: 0, languages: ['Python'] },
};

it('Customize works even when the GitHub username is unknown (email login)', async () => {
  localStorage.setItem('pg_portfolio_ahmed-zaki-dev', JSON.stringify(saved));
  window.scrollTo = () => {};
  const { default: PortfolioView } = await import('../components/PortfolioView');
  const { default: BuilderPage } = await import('../components/BuilderPage');
  render(
    <MemoryRouter initialEntries={['/portfolio/ahmed-zaki-dev']}>
      <Routes>
        <Route path="/portfolio/:username" element={<PortfolioView />} />
        <Route path="/builder" element={<BuilderPage />} />
      </Routes>
    </MemoryRouter>
  );
  fireEvent.click(await screen.findByText('Customize'));
  await waitFor(() => expect(screen.getByText('Portfolio Ready')).toBeTruthy());
  // restored choices: template + only repo-b selected
  expect(screen.getByDisplayValue(/Terminal Neo CLI/)).toBeTruthy();
  expect(screen.getByDisplayValue('Backend Developer')).toBeTruthy();
  expect(screen.getByText(/1 selected/)).toBeTruthy();
});
