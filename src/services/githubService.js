/**
 * GitHub API client for PortfolioGenie.
 * Fetches real data from the public GitHub REST API (unauthenticated: 60 req/hour/IP),
 * so responses are cached in sessionStorage for a few minutes.
 */

const API = 'https://api.github.com';
const CACHE_TTL_MS = 10 * 60 * 1000;
// GitHub usernames: alphanumeric or single hyphens, max 39 chars, no leading/trailing hyphen.
const USERNAME_RE = /^[a-z\d](?:[a-z\d]|-(?=[a-z\d])){0,38}$/i;

export function cleanUsername(username) {
  return (username || '').trim().replace(/^@/, '');
}

export function isValidGithubUsername(username) {
  return USERNAME_RE.test(cleanUsername(username));
}

function assertUsername(username) {
  const clean = cleanUsername(username);
  if (!clean) throw new Error('Please enter a GitHub username');
  if (!USERNAME_RE.test(clean)) throw new Error(`"${clean}" is not a valid GitHub username`);
  return clean;
}

function readCache(key) {
  try {
    const entry = JSON.parse(sessionStorage.getItem(key));
    if (entry && Date.now() - entry.t < CACHE_TTL_MS) return entry.d;
  } catch {
    /* no cache */
  }
  return null;
}

function writeCache(key, data) {
  try {
    sessionStorage.setItem(key, JSON.stringify({ t: Date.now(), d: data }));
  } catch {
    /* storage full / unavailable */
  }
}

async function ghFetch(path, { signal } = {}) {
  const cacheKey = `pg_gh_${path}`;
  const cached = readCache(cacheKey);
  if (cached) return cached;

  const res = await fetch(`${API}${path}`, {
    headers: { Accept: 'application/vnd.github+json' },
    signal,
  });

  if (!res.ok) {
    const err = new Error(`GitHub request failed (${res.status})`);
    err.status = res.status;
    throw err;
  }

  const data = await res.json();
  writeCache(cacheKey, data);
  return data;
}

function toFriendlyError(err, username) {
  if (err?.name === 'AbortError') return err;
  if (err?.status === 404) return new Error(`GitHub user not found: @${username}`);
  if (err?.status === 403 || err?.status === 429) {
    return new Error('GitHub API rate limit exceeded. Please wait a few minutes and try again.');
  }
  if (err?.status) return new Error(`Could not connect to GitHub (${err.status})`);
  return new Error('Network error while contacting GitHub. Check your connection.');
}

/** Fetch a public GitHub profile. */
export async function fetchGitHubProfile(username, { signal } = {}) {
  const clean = assertUsername(username);
  try {
    const data = await ghFetch(`/users/${clean}`, { signal });
    return {
      login: data.login,
      name: data.name || data.login,
      avatar_url: data.avatar_url,
      bio: data.bio || '',
      location: data.location || '',
      blog: data.blog || '',
      html_url: data.html_url,
      public_repos: data.public_repos || 0,
      followers: data.followers || 0,
      following: data.following || 0,
      company: data.company || '',
      created_at: data.created_at || '',
      twitter_username: data.twitter_username || '',
      public_gists: data.public_gists || 0,
      email: data.email || '',
    };
  } catch (err) {
    throw toFriendlyError(err, clean);
  }
}

/** Fetch public repositories (most recently updated first). */
export async function fetchGitHubRepos(username, { signal } = {}) {
  const clean = assertUsername(username);
  try {
    const repos = await ghFetch(`/users/${clean}/repos?sort=updated&per_page=100`, { signal });
    if (!Array.isArray(repos)) return [];

    return repos.map((r) => ({
      id: r.id,
      name: r.name,
      description: r.description || '',
      language: r.language || 'Other',
      stargazers_count: r.stargazers_count || 0,
      forks_count: r.forks_count || 0,
      html_url: r.html_url,
      homepage: r.homepage || '',
      updated_at: r.updated_at,
      topics: Array.isArray(r.topics) ? r.topics : [],
      fork: r.fork || false,
    }));
  } catch (err) {
    if (err?.status === 404) return [];
    throw toFriendlyError(err, clean);
  }
}

/** Decode a base64 string as UTF-8 (atob alone breaks on non-ASCII text). */
export function decodeBase64Utf8(b64) {
  const binary = atob(b64.replace(/\s/g, ''));
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
  return new TextDecoder('utf-8').decode(bytes);
}

/** Fetch the README of a repo (decoded text) or null. */
export async function fetchRepoReadme(username, repoName, { signal } = {}) {
  try {
    const user = assertUsername(username);
    if (!/^[\w.-]+$/.test(repoName || '')) return null;
    const data = await ghFetch(`/repos/${user}/${repoName}/readme`, { signal });
    return data?.content ? decodeBase64Utf8(data.content) : null;
  } catch {
    return null;
  }
}
