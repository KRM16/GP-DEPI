/**
 * Portfolio synthesis service for PortfolioGenie.
 *
 * NOTE: this is currently rule-based (no LLM). It only uses data that really exists on
 * GitHub (description, language, topics, stars, forks, last update) and never invents
 * metrics. To plug in a real LLM, call it from a backend function (never ship an API key
 * in the browser) and keep the same return shape.
 */

const SPECIAL_WORDS = { api: 'API', ui: 'UI', ux: 'UX', ai: 'AI', ml: 'ML', cli: 'CLI', js: 'JS', css: 'CSS', html: 'HTML' };

export function cleanProjectTitle(repoName = 'project') {
  return repoName
    .split(/[-_.]+/)
    .filter(Boolean)
    .map((w) => SPECIAL_WORDS[w.toLowerCase()] || w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

function formatMonthYear(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
}

function joinList(items) {
  if (items.length <= 1) return items.join('');
  return `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`;
}

/** Turn one real repository into a structured case study. */
export async function synthesizeProjectCaseStudy(repo) {
  const hasLang = repo.language && repo.language !== 'Other';
  const lang = hasLang ? repo.language : '';
  const repoName = repo.name || 'project';
  const desc = (repo.description || '').trim();
  const title = cleanProjectTitle(repoName);
  const topics = Array.isArray(repo.topics) ? repo.topics : [];

  const stars = Number(repo.stargazers_count) || 0;
  const forks = Number(repo.forks_count) || 0;
  const updated = formatMonthYear(repo.updated_at);

  const situation = desc || 'Public repository on GitHub (no description provided).';
  const task = `Built ${title}${lang ? ` in ${lang}` : ''}${repo.fork ? ' (a fork with my own changes)' : ''}.`;
  const action = topics.length
    ? `Technologies and topics: ${joinList(topics.slice(0, 6))}.`
    : lang
      ? `Implemented in ${lang}; source code is public and versioned with Git.`
      : 'Source code is public and versioned with Git.';

  const resultParts = [];
  if (stars > 0) resultParts.push(`${stars} GitHub star${stars === 1 ? '' : 's'}`);
  if (forks > 0) resultParts.push(`${forks} fork${forks === 1 ? '' : 's'}`);
  const result = resultParts.length
    ? resultParts.join(' and ')
    : updated
      ? `Last updated ${updated}`
      : 'Public repository';

  const tags = Array.from(new Set([lang, ...topics])).filter(Boolean);

  return {
    id: repo.id || repoName,
    repoName,
    title,
    headline: desc || 'Public engineering repository',
    situation,
    task,
    action,
    result,
    tags,
    stars,
    forks,
    githubUrl: repo.html_url || 'https://github.com',
    liveUrl: repo.homepage || null,
  };
}

/** Build the complete portfolio object from a GitHub profile and the selected repos. */
export async function generateFullPortfolio({
  profile,
  selectedRepos = [],
  template = 'bento-architect',
  primaryRole = 'Software Engineer',
}) {
  const projects = await Promise.all(selectedRepos.map((repo) => synthesizeProjectCaseStudy(repo)));

  const username = profile.login || '';
  const now = new Date().toISOString();

  const totalStars = projects.reduce((acc, p) => acc + p.stars, 0);
  const totalForks = projects.reduce((acc, p) => acc + p.forks, 0);
  const languages = Array.from(
    new Set(selectedRepos.map((r) => r.language).filter((l) => l && l !== 'Other'))
  );

  return {
    id: `portfolio-${username}-${Date.now()}`,
    createdAt: now,
    updatedAt: now,
    template,
    developer: {
      username,
      name: profile.name || username || 'Developer',
      avatar: profile.avatar_url || '',
      bio: profile.bio || '',
      role: primaryRole,
      location: profile.location || '',
      email: profile.email || '',
      githubUrl: profile.html_url || `https://github.com/${username}`,
      blog: profile.blog || '',
      publicReposCount: profile.public_repos || selectedRepos.length,
      followersCount: profile.followers || 0,
    },
    projects,
    stats: {
      totalStars,
      totalForks,
      languages,
      publicRepos: profile.public_repos || selectedRepos.length,
      followers: profile.followers || 0,
    },
  };
}

function titleCase(text) {
  return text.replace(/\b\w/g, (c) => c.toUpperCase());
}

/**
 * Simple rule-based copilot to refine bio or role.
 * Returns { type, reply, newBio?, newRole? }.
 */
export async function askAiCopilot({ message, currentPortfolio }) {
  await new Promise((resolve) => setTimeout(resolve, 400));

  const text = message.trim();
  const lower = text.toLowerCase();
  const { developer, stats } = currentPortfolio;
  const role = developer.role || 'Software Engineer';

  // "Refocus target role on senior distributed systems."  ->  role
  if (/(headline|title|role)/.test(lower)) {
    const match = text.match(/\b(?:on|as|to)\s+(.+?)[.!?]*$/i);
    const focus = match ? titleCase(match[1].trim()) : '';
    if (focus && focus.length <= 60) {
      return { type: 'update_role', reply: `Target role updated to "${focus}".`, newRole: focus };
    }
    return {
      type: 'general',
      reply: 'Tell me the role you want, e.g. "Change my role to Backend Developer".',
    };
  }

  if (/(bio|about)/.test(lower)) {
    const langs = (stats.languages || []).slice(0, 3);
    const stack = langs.length ? ` working with ${joinList(langs)}` : '';
    const repos = developer.publicReposCount
      ? ` ${developer.publicReposCount} public repositories on GitHub.`
      : '';
    return {
      type: 'update_bio',
      reply: 'I rewrote your bio using the languages and repository count from your GitHub profile.',
      newBio: `${role}${stack}.${repos}`.replace('..', '.').trim(),
    };
  }

  return {
    type: 'general',
    reply:
      'I can currently update your bio ("polish my bio") or your target role ("change my role to Backend Developer").',
  };
}
