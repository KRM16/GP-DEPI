import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ExternalLink, 
  MapPin, 
  Mail, 
  Globe, 
  Star, 
  GitFork, 
  CheckCircle2, 
  TrendingUp, 
  Copy, 
  Check, 
  Terminal, 
  Sparkles, 
  Cpu, 
  Layers,
  Smartphone,
  FolderGit2
} from 'lucide-react';
import { fetchGitHubProfile, fetchGitHubRepos } from '../services/githubService';
import { generateFullPortfolio } from '../services/aiService';

function GithubIcon({ className = "w-4 h-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.1 9 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3 .17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

export default function PortfolioView() {
  const { username } = useParams();
  const [portfolio, setPortfolio] = useState(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    async function loadPortfolio() {
      setLoading(true);
      setErrorMsg('');

      let targetUser = username;

      // If no username in URL, check latest portfolio from localStorage
      if (!targetUser) {
        const latest = localStorage.getItem('pg_latest_portfolio');
        if (latest) {
          try {
            setPortfolio(JSON.parse(latest));
            setLoading(false);
            return;
          } catch (e) {
            console.error(e);
          }
        }
        setErrorMsg('No developer specified to view portfolio.');
        setLoading(false);
        return;
      }

      const cleanUser = targetUser.trim().replace(/^@/, '');

      // 1. Check if user already generated and saved this portfolio in localStorage
      const saved = localStorage.getItem(`pg_portfolio_${cleanUser}`);
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          setPortfolio(parsed);
          setLoading(false);
          return;
        } catch (e) {
          console.error(e);
        }
      }

      // 2. Otherwise dynamically fetch from GitHub API directly
      try {
        const profile = await fetchGitHubProfile(cleanUser);
        const repos = await fetchGitHubRepos(cleanUser);
        const selected = repos.slice(0, 4); // actual repos only
        const generated = await generateFullPortfolio({
          profile,
          selectedRepos: selected,
          template: 'bento-architect',
          primaryRole: 'Software Engineer'
        });
        setPortfolio(generated);
      } catch (err) {
        console.error('Failed to load portfolio:', err);
        setErrorMsg(err.message || 'Could not fetch GitHub profile.');
      } finally {
        setLoading(false);
      }
    }

    loadPortfolio();
  }, [username]);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center font-mono">
        <Sparkles className="w-8 h-8 text-amber-400 animate-spin mb-4" />
        <h2 className="text-base font-bold">Assembling Portfolio Architecture...</h2>
        <p className="text-xs text-slate-400 mt-1">Reading real GitHub commits and repositories</p>
      </div>
    );
  }

  if (errorMsg || !portfolio) {
    return (
      <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center p-4 text-center">
        <h2 className="text-xl font-bold text-white mb-2">Portfolio Not Found</h2>
        <p className="text-sm text-slate-400 mb-6">{errorMsg || 'Account data could not be retrieved.'}</p>
        <Link to="/builder" className="px-5 py-2.5 bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold text-xs rounded-xl">
          Open Studio to Generate
        </Link>
      </div>
    );
  }

  const { developer, projects, stats, template } = portfolio;

  // -------------------------------------------------------------
  // TEMPLATE 1: Terminal Neo CLI
  // -------------------------------------------------------------
  if (template === 'terminal-neo') {
    return (
      <div className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-mono selection:bg-emerald-500 selection:text-black">
        {/* Top Control Bar */}
        <div className="sticky top-0 z-50 bg-[#161b22]/95 backdrop-blur border-b border-[#30363d] px-4 py-2.5 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-rose-500 inline-block"></span>
            <span className="w-3 h-3 rounded-full bg-amber-500 inline-block"></span>
            <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block"></span>
            <span className="text-slate-400 ml-2 font-bold">{developer.username}@terminal:~$</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyLink}
              className="px-3 py-1.5 rounded bg-[#21262d] hover:bg-[#30363d] text-slate-300 text-xs font-mono transition"
            >
              {copied ? '✓ Copied' : 'Share Link'}
            </button>
            <Link
              to="/builder"
              className="px-3 py-1.5 rounded bg-emerald-500 text-slate-950 font-bold text-xs hover:bg-emerald-400 transition"
            >
              Studio
            </Link>
          </div>
        </div>

        <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8">
          {/* Header Command */}
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6 shadow-xl space-y-3">
            <p className="text-emerald-400 font-bold">
              developer@cloud:~$ whoami --verbose
            </p>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 pt-2">
              <img
                src={developer.avatar}
                alt={developer.name}
                className="w-20 h-20 rounded-xl border border-[#30363d] object-cover bg-slate-800"
              />
              <div className="space-y-1">
                <h1 className="text-xl sm:text-2xl font-bold text-white">
                  {developer.name} <span className="text-slate-500 text-sm">(@{developer.username})</span>
                </h1>
                <p className="text-emerald-400 text-sm">{developer.role}</p>
                {developer.bio && <p className="text-xs text-slate-400 max-w-xl">{developer.bio}</p>}
                <div className="flex flex-wrap gap-4 pt-1 text-xs text-slate-400">
                  <span>Repos: {developer.publicReposCount}</span>
                  <span>·</span>
                  <span>Total Stars: {stats.totalStars}</span>
                  <span>·</span>
                  <a href={developer.githubUrl} target="_blank" rel="noreferrer" className="text-emerald-400 hover:underline">
                    github/{developer.username}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Projects Command */}
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <p className="text-emerald-400 font-bold">developer@cloud:~$ cat showcase_projects.json</p>
              <span>{projects.length} repositories loaded</span>
            </div>

            {projects.length === 0 ? (
              <div className="p-8 border border-dashed border-[#30363d] rounded-xl text-center text-xs text-slate-500">
                No repositories showcased for this profile.
              </div>
            ) : (
              <div className="space-y-4">
                {projects.map((proj, idx) => (
                  <div key={proj.id} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5 space-y-3">
                    <div className="flex items-center justify-between border-b border-[#30363d] pb-2 text-xs">
                      <span className="text-amber-400 font-bold">
                        [{idx + 1}] {proj.repoName}
                      </span>
                      <div className="flex items-center gap-3">
                        <span className="text-slate-400">★ {proj.stars}</span>
                        <a href={proj.githubUrl} target="_blank" rel="noreferrer" className="text-emerald-400 hover:underline">
                          [view source]
                        </a>
                      </div>
                    </div>
                    {proj.headline && <p className="text-xs text-slate-300">{proj.headline}</p>}
                    <div className="bg-[#0d1117] p-3 rounded-lg border border-[#30363d] text-xs space-y-1">
                      <p><span className="text-slate-500">Task:</span> {proj.task}</p>
                      <p><span className="text-emerald-400">Action:</span> {proj.action}</p>
                      <p><span className="text-amber-400">Metrics:</span> {proj.result}</p>
                    </div>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {proj.tags.map(t => (
                        <span key={t} className="px-2 py-0.5 rounded bg-[#21262d] text-slate-300 text-[10px]">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
    );
  }

  // -------------------------------------------------------------
  // TEMPLATE 2: Clean Minimalist
  // -------------------------------------------------------------
  if (template === 'modern-minimalist') {
    return (
      <div className="min-h-screen bg-[#fafafa] text-slate-900 font-sans selection:bg-slate-900 selection:text-white">
        {/* Top Minimal Bar */}
        <div className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-slate-200 px-6 py-3 flex items-center justify-between text-xs">
          <Link to="/" className="font-serif font-bold text-sm tracking-tight">
            {developer.name}
          </Link>
          <div className="flex items-center gap-3">
            <button
              onClick={handleCopyLink}
              className="text-slate-600 hover:text-slate-900 font-medium transition cursor-pointer"
            >
              {copied ? '✓ Copied' : 'Share'}
            </button>
            <Link
              to="/builder"
              className="px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-medium hover:bg-slate-800 transition"
            >
              Studio
            </Link>
          </div>
        </div>

        <main className="max-w-4xl mx-auto px-6 py-16 space-y-16">
          {/* Header */}
          <section className="space-y-4 border-b border-slate-200 pb-12">
            <div className="flex items-center gap-6">
              <img
                src={developer.avatar}
                alt={developer.name}
                className="w-20 h-20 rounded-full object-cover border border-slate-300 shadow-xs"
              />
              <div>
                <h1 className="text-3xl font-serif font-bold text-slate-900">
                  {developer.name}
                </h1>
                <p className="text-sm font-medium text-slate-600 mt-0.5">
                  {developer.role} · @{developer.username}
                </p>
              </div>
            </div>
            {developer.bio && (
              <p className="text-sm font-serif italic text-slate-700 leading-relaxed max-w-2xl pt-2">
                "{developer.bio}"
              </p>
            )}
            <div className="flex flex-wrap gap-6 pt-2 text-xs text-slate-500 font-mono">
              {developer.location && <span>Location: {developer.location}</span>}
              <span>Repos: {developer.publicReposCount}</span>
              <span>Stars: {stats.totalStars}</span>
              <a href={developer.githubUrl} target="_blank" rel="noreferrer" className="underline hover:text-slate-900">
                GitHub Profile
              </a>
            </div>
          </section>

          {/* Projects */}
          <section className="space-y-8">
            <h2 className="text-lg font-serif font-bold tracking-tight text-slate-900">
              Selected Works &amp; Architecture
            </h2>

            {projects.length === 0 ? (
              <p className="text-xs text-slate-400">No projects showcase available.</p>
            ) : (
              <div className="space-y-8">
                {projects.map((proj) => (
                  <article key={proj.id} className="border-b border-slate-200 pb-8 space-y-3">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="text-xl font-bold text-slate-900">
                        {proj.title}
                      </h3>
                      <a href={proj.githubUrl} target="_blank" rel="noreferrer" className="text-xs font-mono underline text-slate-500 hover:text-slate-900">
                        View Code →
                      </a>
                    </div>
                    {proj.headline && <p className="text-sm text-slate-600 leading-relaxed">{proj.headline}</p>}
                    <div className="bg-white p-4 rounded-lg border border-slate-200 space-y-2 text-xs">
                      <p><b className="text-slate-900 font-mono">Scope:</b> {proj.task}</p>
                      <p><b className="text-slate-900 font-mono">Implementation:</b> {proj.action}</p>
                    </div>
                    <div className="flex flex-wrap gap-2 pt-1 font-mono text-[11px] text-slate-500">
                      {proj.tags.map(t => (
                        <span key={t} className="px-2 py-0.5 rounded bg-slate-100 text-slate-700">{t}</span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </main>
      </div>
    );
  }

  // -------------------------------------------------------------
  // TEMPLATE 3 (DEFAULT & BENTO ARCHITECT / AI / MOBILE / PRODUCT)
  // -------------------------------------------------------------
  return (
    <div className="min-h-screen bg-[#0b1329] text-slate-100 font-sans selection:bg-amber-400 selection:text-slate-950">
      
      {/* PortfolioGenie Control Bar */}
      <div className="sticky top-0 z-50 bg-[#0f172a]/90 backdrop-blur-md border-b border-slate-800 px-4 py-2.5 flex items-center justify-between text-xs">
        <div className="flex items-center gap-2">
          <Link to="/" className="flex items-center gap-1.5 font-bold text-white hover:text-amber-400 transition">
            <span className="w-5 h-5 rounded bg-amber-400 text-slate-950 font-black flex items-center justify-center text-[10px]">
              PG
            </span>
            <span className="hidden sm:inline">PortfolioGenie</span>
          </Link>
          <span className="text-slate-600 hidden sm:inline">•</span>
          <span className="font-mono text-slate-400 text-[11px]">
            @{developer.username} · {template}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleCopyLink}
            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 flex items-center gap-1.5 transition font-medium cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Link Copied!' : 'Share Portfolio'}</span>
          </button>
          <Link
            to="/builder"
            className="px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold transition flex items-center gap-1"
          >
            <Sparkles className="w-3.5 h-3.5 fill-current" />
            <span>Customize</span>
          </Link>
        </div>
      </div>

      {/* Main Container */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Developer Profile Header Card */}
        <section className="bg-gradient-to-br from-slate-900 to-[#131d45] border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl mb-8 relative overflow-hidden">
          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
              {developer.avatar ? (
                <img
                  src={developer.avatar}
                  alt={developer.name}
                  className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover border-2 border-amber-400/80 shadow-lg bg-slate-800"
                />
              ) : (
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-slate-800 border-2 border-amber-400/80 flex items-center justify-center font-bold text-2xl text-amber-400">
                  {developer.name?.charAt(0) || 'D'}
                </div>
              )}
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                    {developer.name}
                  </h1>
                </div>
                <p className="text-sm sm:text-base font-semibold text-amber-400 font-mono">
                  {developer.role}
                </p>
                {developer.bio && (
                  <p className="mt-2 text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
                    {developer.bio}
                  </p>
                )}
                <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-slate-400 font-mono">
                  {developer.location && (
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-500" />
                      {developer.location}
                    </span>
                  )}
                  {developer.githubUrl && (
                    <a
                      href={developer.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1 text-slate-300 hover:text-white transition"
                    >
                      <GithubIcon className="w-3.5 h-3.5" />
                      github/{developer.username}
                    </a>
                  )}
                  {developer.blog && (
                    <a
                      href={developer.blog.startsWith('http') ? developer.blog : `https://${developer.blog}`}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1 text-slate-300 hover:text-white transition"
                    >
                      <Globe className="w-3.5 h-3.5" />
                      {developer.blog}
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Real Stats Pill */}
            <div className="flex md:flex-col gap-3 shrink-0 bg-slate-950/60 p-4 rounded-2xl border border-slate-800 font-mono text-xs">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span className="text-slate-300">{developer.publicReposCount} Public Repos on Git</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                <span className="text-slate-300">{stats.totalStars} Stars on GitHub</span>
              </div>
              {stats.languages && stats.languages.length > 0 && (
                <div className="flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-blue-400" />
                  <span className="text-slate-300">{stats.languages.slice(0, 3).join(', ')}</span>
                </div>
              )}
            </div>
          </div>

          <div className="absolute top-0 right-0 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>
        </section>

        {/* Section Title */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight flex items-center gap-2">
              <Layers className="w-5 h-5 text-amber-400" />
              <span>STAR Case Studies &amp; Projects</span>
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Derived from real GitHub repositories for @{developer.username}
            </p>
          </div>
          <span className="text-xs font-mono text-slate-500">
            {projects.length} Repositories
          </span>
        </div>

        {/* Real Projects Grid */}
        {projects.length === 0 ? (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-10 text-center text-slate-400 text-sm">
            <p>No public repositories found or selected for this profile.</p>
          </div>
        ) : (
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
            {projects.map((proj, idx) => (
              <article 
                key={proj.id}
                className="bg-slate-900 border border-slate-800 hover:border-slate-700 transition rounded-2xl p-6 sm:p-7 flex flex-col justify-between shadow-xl"
              >
                <div>
                  {/* Header */}
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div>
                      <span className="text-[11px] font-mono text-amber-400 font-semibold uppercase tracking-wider block">
                        Case Study 0{idx + 1}
                      </span>
                      <h3 className="text-lg sm:text-xl font-bold text-white mt-1 leading-snug">
                        {proj.title}
                      </h3>
                    </div>

                    <div className="flex items-center gap-2">
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition"
                        title="GitHub Repository"
                      >
                        <GithubIcon className="w-4 h-4" />
                      </a>
                      {proj.liveUrl && (
                        <a
                          href={proj.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="p-2 rounded-lg bg-amber-400 text-slate-950 font-bold hover:bg-amber-500 transition"
                          title="Live Demo"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Headline */}
                  <p className="text-xs sm:text-sm text-slate-400 mb-4 leading-relaxed font-normal">
                    {proj.headline}
                  </p>

                  {/* STAR Breakdown */}
                  <div className="bg-slate-950/80 rounded-xl p-4 border border-slate-800/80 space-y-2.5 text-xs font-mono mb-5">
                    <div>
                      <span className="text-slate-500 block text-[10px] uppercase font-bold tracking-wider">
                        ■ Scope &amp; Objective (Situation &amp; Task):
                      </span>
                      <p className="text-slate-300 mt-0.5 leading-relaxed font-sans text-xs">
                        {proj.task}
                      </p>
                    </div>
                    <div className="pt-2 border-t border-slate-900">
                      <span className="text-indigo-400 block text-[10px] uppercase font-bold tracking-wider">
                        ■ Architecture &amp; Execution (Action):
                      </span>
                      <p className="text-slate-300 mt-0.5 leading-relaxed font-sans text-xs">
                        {proj.action}
                      </p>
                    </div>
                  </div>

                  {/* Tech Pills */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {proj.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md bg-slate-800 text-slate-300 text-[11px] font-mono border border-slate-700/60"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Real Metrics Footer */}
                <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs font-mono">
                  <div className="flex items-center gap-1.5 text-amber-400 font-semibold">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <span>{proj.stars} stars</span>
                  </div>
                  <div className="flex items-center gap-1 text-slate-400">
                    <GitFork className="w-3.5 h-3.5" />
                    <span>{proj.forks} forks</span>
                  </div>
                </div>
              </article>
            ))}
          </section>
        )}

        {/* Footer */}
        <footer className="pt-8 border-t border-slate-800 text-center text-xs text-slate-500 font-mono">
          <p>
            Generated with <Link to="/" className="text-amber-400 font-bold hover:underline">PortfolioGenie</Link> — Real GitHub verifiable engineering data.
          </p>
        </footer>

      </main>
    </div>
  );
}
