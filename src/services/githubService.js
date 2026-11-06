/**
 * GitHub API Client for PortfolioGenie
 * Strictly fetches real data from GitHub Public REST API without altering or fabricating information.
 */

/**
 * Fetch real public GitHub profile for a user
 */
export async function fetchGitHubProfile(username) {
  if (!username || !username.trim()) {
    throw new Error('Please enter a GitHub username');
  }

  const cleanUser = username.trim().replace(/^@/, '');

  const res = await fetch(`https://api.github.com/users/${cleanUser}`, {
    headers: {
      'Accept': 'application/vnd.github.v3+json'
    }
  });

  if (!res.ok) {
    if (res.status === 404) {
      throw new Error(`GitHub user not found: @${cleanUser}`);
    }
    if (res.status === 403) {
      throw new Error('GitHub API rate limit exceeded. Please wait a few minutes or try again.');
    }
    throw new Error(`Could not connect to GitHub (${res.status})`);
  }

  const data = await res.json();

  // Return exact data from GitHub
  return {
    login: data.login,
    name: data.name || data.login,
    avatar_url: data.avatar_url, // Exact GitHub avatar URL
    bio: data.bio || '',
    location: data.location || '',
    blog: data.blog || '',
    html_url: data.html_url,
    public_repos: data.public_repos || 0,
    followers: data.followers || 0,
    following: data.following || 0,
    company: data.company || '',
    email: data.email || ''
  };
}

/**
 * Fetch real public repositories for a user
 */
export async function fetchGitHubRepos(username) {
  if (!username || !username.trim()) return [];

  const cleanUser = username.trim().replace(/^@/, '');

  const res = await fetch(`https://api.github.com/users/${cleanUser}/repos?sort=updated&per_page=100`, {
    headers: {
      'Accept': 'application/vnd.github.v3+json'
    }
  });

  if (!res.ok) {
    if (res.status === 404) return [];
    if (res.status === 403) {
      throw new Error('GitHub API rate limit exceeded');
    }
    return [];
  }

  const repos = await res.json();

  if (!Array.isArray(repos)) {
    return [];
  }

  // Map only real repositories - if user has 0 repos, returns []
  return repos.map(r => ({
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
    fork: r.fork || false
  }));
}

/**
 * Fetch README content for a specific repo
 */
export async function fetchRepoReadme(username, repoName) {
  try {
    const res = await fetch(`https://api.github.com/repos/${username}/${repoName}/readme`, {
      headers: {
        'Accept': 'application/vnd.github.v3+json'
      }
    });
    if (!res.ok) return null;
    const data = await res.json();
    if (data.content) {
      const decoded = atob(data.content.replace(/\s/g, ''));
      return decoded;
    }
    return null;
  } catch {
    return null;
  }
}
