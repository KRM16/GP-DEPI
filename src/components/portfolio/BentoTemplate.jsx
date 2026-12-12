import { Link } from 'react-router-dom';
import {
  ExternalLink,
  MapPin,
  Globe,
  Star,
  GitFork,
  CheckCircle2,
  Copy,
  Check,
  Sparkles,
  Cpu,
  Layers
} from 'lucide-react';
import GithubIcon from '../icons/GithubIcon';

export default function BentoTemplate({ portfolio, copied, onCopy, isOwner, builderLink }) {
  const { developer, projects, stats, template } = portfolio;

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
            onClick={onCopy}
            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 flex items-center gap-1.5 transition font-medium cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Link Copied!' : 'Share Portfolio'}</span>
          </button>
          <Link
            to={builderLink}
            className="px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold transition flex items-center gap-1"
          >
            <Sparkles className="w-3.5 h-3.5 fill-current" />
            <span>{isOwner ? 'Customize' : 'Build yours'}</span>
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
