import { describe, it, expect, vi, afterEach } from 'vitest';
import {
  isValidGithubUsername,
  cleanUsername,
  decodeBase64Utf8,
  fetchGitHubProfile,
  fetchGitHubRepos,
} from '../services/githubService';

afterEach(() => vi.restoreAllMocks());

describe('username validation', () => {
  it('accepts real usernames and strips @', () => {
    expect(cleanUsername('  @octocat ')).toBe('octocat');
    expect(isValidGithubUsername('octo-cat')).toBe(true);
  });

  it('rejects path-injection style input', () => {
    expect(isValidGithubUsername('../admin')).toBe(false);
    expect(isValidGithubUsername('a/b')).toBe(false);
    expect(isValidGithubUsername('-bad')).toBe(false);
    expect(isValidGithubUsername('')).toBe(false);
  });
});

describe('decodeBase64Utf8', () => {
  it('decodes non-ASCII text correctly', () => {
    const bytes = new TextEncoder().encode('مرحبا ✓');
    const b64 = btoa(String.fromCharCode(...bytes));
    expect(decodeBase64Utf8(b64)).toBe('مرحبا ✓');
  });
});

describe('API calls', () => {
  it('maps 404 to a friendly error', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 404 }));
    await expect(fetchGitHubProfile('nobody-here-xyz')).rejects.toThrow('GitHub user not found');
  });

  it('maps 403 to a rate-limit error for repos too', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 403 }));
    await expect(fetchGitHubRepos('someone-else')).rejects.toThrow('rate limit');
  });

  it('returns [] when the user has no repos endpoint (404)', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 404 }));
    await expect(fetchGitHubRepos('ghost-user-1')).resolves.toEqual([]);
  });
});
