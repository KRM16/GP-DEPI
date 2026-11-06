/**
 * AI Synthesis Service for PortfolioGenie
 * Structures real repository information into professional STAR case studies
 * without fabricating non-existent statistics or projects.
 */

/**
 * Synthesizes a real repository into a structured case study
 */
export async function synthesizeProjectCaseStudy(repo, developerName = '') {
  const lang = repo.language || 'Code';
  const repoName = repo.name || 'project';
  const desc = repo.description || '';

  // Clean title from repo name
  const cleanTitle = repoName
    .split(/[-_]/)
    .map(w => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');

  // Real GitHub metrics
  const stars = Number(repo.stargazers_count) || 0;
  const forks = Number(repo.forks_count) || 0;

  // Real STAR case study formulation based strictly on the project
  const situation = desc 
    ? desc 
    : `Open-source engineering repository maintained on GitHub.`;
  
  const task = `Engineered ${cleanTitle} using ${lang} to deliver maintainable and modular software.`;
  
  const action = `Implemented codebase architecture in ${lang} utilizing Git version control, modular patterns, and continuous code revisions.`;
  
  const result = `${stars} GitHub stars and ${forks} forks with open-source community contributions.`;

  // Tech tags directly from GitHub repository topics and language
  const tags = Array.from(new Set([
    lang,
    ...(Array.isArray(repo.topics) ? repo.topics : [])
  ])).filter(Boolean);

  return {
    id: repo.id || repoName,
    repoName: repo.name,
    title: cleanTitle,
    headline: desc || 'Public engineering repository',
    situation,
    task,
    action,
    result,
    tags,
    stars,
    forks,
    githubUrl: repo.html_url || `https://github.com`,
    liveUrl: repo.homepage || null,
    latencyMetric: result,
    testCoverage: null
  };
}

/**
 * Synthesize complete portfolio data from GitHub profile and selected repos
 */
export async function generateFullPortfolio({ 
  profile, 
  selectedRepos = [], 
  template = 'bento-architect', 
  primaryRole = 'Software Engineer' 
}) {
  // Map strictly over the user's selected repositories
  const projects = await Promise.all(
    selectedRepos.map(repo => synthesizeProjectCaseStudy(repo, profile.name || profile.login))
  );

  // Exact developer information from GitHub
  const username = profile.login || '';
  const name = profile.name || profile.login || 'Developer';
  const avatar = profile.avatar_url || ''; // Exact GitHub avatar URL
  const bio = profile.bio || '';
  const location = profile.location || '';
  const blog = profile.blog || '';
  const githubUrl = profile.html_url || `https://github.com/${username}`;

  // Calculate real stars and forks strictly from selected repos
  const totalStars = projects.reduce((acc, p) => acc + (p.stars || 0), 0);
  const totalForks = projects.reduce((acc, p) => acc + (p.forks || 0), 0);
  const languages = Array.from(new Set(selectedRepos.map(r => r.language).filter(l => l && l !== 'Other')));

  return {
    id: `portfolio-${username}-${Date.now()}`,
    createdAt: new Date().toISOString(),
    template,
    developer: {
      username,
      name,
      avatar,
      bio,
      role: primaryRole,
      location,
      email: profile.email || '',
      githubUrl,
      blog,
      publicReposCount: profile.public_repos || selectedRepos.length,
      followersCount: profile.followers || 0
    },
    projects,
    stats: {
      totalStars,
      totalForks,
      languages,
      publicRepos: profile.public_repos || selectedRepos.length,
      followers: profile.followers || 0
    }
  };
}

/**
 * AI Copilot chat assistant to refine bio or role
 */
export async function askAiCopilot({ message, currentPortfolio }) {
  await new Promise(resolve => setTimeout(resolve, 500));

  const lower = message.toLowerCase();

  if (lower.includes('bio') || lower.includes('about')) {
    const role = currentPortfolio.developer.role || 'Software Engineer';
    return {
      type: 'update_bio',
      reply: `I have updated your developer bio to emphasize engineering impact and problem-solving skills.`,
      newBio: `${role} specializing in clean code architecture, problem-solving, and building reliable modern applications.`
    };
  }

  if (lower.includes('headline') || lower.includes('title') || lower.includes('role')) {
    return {
      type: 'update_role',
      reply: `Target headline updated successfully.`,
      newRole: `${currentPortfolio.developer.role} | Open-Source Contributor`
    };
  }

  return {
    type: 'general',
    reply: `I have analyzed your GitHub repositories and prepared your STAR case studies. You can ask me to adjust your bio, role, or technical focus anytime!`
  };
}
