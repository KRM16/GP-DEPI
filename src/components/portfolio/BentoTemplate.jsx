import { useState } from 'react';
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
  Layers,
  Smartphone,
  TrendingUp,
} from 'lucide-react';
import GithubIcon from '../icons/GithubIcon';
import Insights from './Insights';
import Avatar from './Avatar';
import { PROJECTS_PREVIEW, externalUrl, introText } from '../../utils/portfolioHelpers';

/**
 * One bento layout, four visual identities. Every class string is written out in full
 * so Tailwind can see it at build time.
 */
const THEMES = {
  'bento-architect': {
    page: 'bg-[#0b1329] selection:bg-amber-400',
    hero: 'from-slate-900 to-[#131d45]',
    glow: 'bg-blue-600/10',
    accentText: 'text-amber-400',
    accentBtn: 'bg-amber-400 hover:bg-amber-500 text-slate-950',
    avatarBorder: 'border-amber-400/80 text-amber-400',
    chip: 'bg-slate-800 text-slate-300 border-slate-700',
    sectionTitle: 'STAR Case Studies & Projects',
    kicker: 'Case Study',
    labels: { situation: 'Context', task: 'Scope & Objective', action: 'Architecture & Execution', result: 'Outcome' },
    Icon: Layers,
    card: 'default',
  },
  'ai-engineer': {
    page: 'bg-[#0d0a1f] selection:bg-purple-400',
    hero: 'from-[#1a1033] to-[#2d1b69]',
    glow: 'bg-purple-600/15',
    accentText: 'text-purple-300',
    accentBtn: 'bg-purple-400 hover:bg-purple-300 text-slate-950',
    avatarBorder: 'border-purple-400/80 text-purple-300',
    chip: 'bg-purple-950/70 text-purple-200 border-purple-800/60',
    sectionTitle: 'AI & ML Projects',
    kicker: 'Project',
    labels: { situation: 'Problem', task: 'Objective', action: 'Approach & Stack', result: 'Outcome' },
    Icon: Cpu,
    card: 'default',
  },
  'mobile-craft': {
    page: 'bg-[#12080f] selection:bg-rose-400',
    hero: 'from-[#1f0d18] to-[#4a1230]',
    glow: 'bg-rose-600/15',
    accentText: 'text-rose-300',
    accentBtn: 'bg-rose-400 hover:bg-rose-300 text-slate-950',
    avatarBorder: 'border-rose-400/80 text-rose-300',
    chip: 'bg-rose-950/60 text-rose-200 border-rose-900/60',
    sectionTitle: 'Apps & Mobile Work',
    kicker: 'App',
    labels: { situation: 'Product', task: 'What was built', action: 'Tech & Architecture', result: 'Status' },
    Icon: Smartphone,
    card: 'phone',
  },
  'product-engineer': {
    page: 'bg-[#140d05] selection:bg-orange-400',
    hero: 'from-[#1c1208] to-[#4a2a0a]',
    glow: 'bg-orange-500/15',
    accentText: 'text-orange-300',
    accentBtn: 'bg-orange-400 hover:bg-orange-300 text-slate-950',
    avatarBorder: 'border-orange-400/80 text-orange-300',
    chip: 'bg-orange-950/50 text-orange-200 border-orange-900/60',
    sectionTitle: 'Product & Impact',
    kicker: 'Product',
    labels: { situation: 'Business context', task: 'What was built', action: 'How it was built', result: 'Impact' },
    Icon: TrendingUp,
    card: 'impact',
  },
};

function ProjectCard({ proj, idx, theme }) {
  const { labels, accentText, chip } = theme;
  const rounded = theme.card === 'phone' ? 'rounded-[28px]' : 'rounded-2xl';

  return (
    <article
      className={`bg-slate-900 border border-slate-800 hover:border-slate-600 transition ${rounded} p-6 flex flex-col justify-between gap-4`}
    >
      <div>
        {theme.card === 'phone' && <div className="mx-auto mb-4 h-1.5 w-16 rounded-full bg-slate-700" aria-hidden="true" />}

        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="min-w-0">
            <span className={`text-[11px] font-mono ${accentText} font-semibold uppercase tracking-wider`}>
              {theme.kicker} {String(idx + 1).padStart(2, '0')}
            </span>
            <h3 className="text-lg sm:text-xl font-bold text-white mt-1 leading-snug break-words">{proj.title}</h3>
          </div>

          <div className="flex items-center gap-2 shrink-0">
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
                href={externalUrl(proj.liveUrl)}
                target="_blank"
                rel="noreferrer"
                className={`p-2 rounded-lg font-bold transition ${theme.accentBtn}`}
                title="Live Demo"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>

        {proj.headline && <p className="text-xs sm:text-sm text-slate-400 mb-4 leading-relaxed">{proj.headline}</p>}

        {/* Impact variant: result first, highlighted */}
        {theme.card === 'impact' && (
          <div className="mb-3 rounded-xl border border-orange-500/30 bg-orange-500/10 p-3">
            <span className="block text-[10px] uppercase font-bold tracking-wider text-orange-300">{labels.result}</span>
            <p className="mt-0.5 text-sm text-orange-50 leading-relaxed">{proj.result}</p>
          </div>
        )}

        {/* STAR breakdown */}
        <div className="bg-slate-950/80 rounded-xl p-4 border border-slate-800/80 space-y-2.5 text-xs">
          {proj.situation && (
            <div>
              <span className="text-slate-500 block text-[10px] uppercase font-bold tracking-wider">■ {labels.situation}</span>
              <p className="text-slate-300 mt-0.5 leading-relaxed">{proj.situation}</p>
            </div>
          )}
          <div className="pt-2 border-t border-slate-900">
            <span className="text-slate-500 block text-[10px] uppercase font-bold tracking-wider">■ {labels.task}</span>
            <p className="text-slate-300 mt-0.5 leading-relaxed">{proj.task}</p>
          </div>
          <div className="pt-2 border-t border-slate-900">
            <span className={`${accentText} block text-[10px] uppercase font-bold tracking-wider`}>■ {labels.action}</span>
            <p className="text-slate-300 mt-0.5 leading-relaxed">{proj.action}</p>
          </div>
          {theme.card !== 'impact' && (
            <div className="pt-2 border-t border-slate-900">
              <span className="text-emerald-400 block text-[10px] uppercase font-bold tracking-wider">■ {labels.result}</span>
              <p className="text-slate-300 mt-0.5 leading-relaxed">{proj.result}</p>
            </div>
          )}
        </div>

        {/* Tech pills */}
        {proj.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-4">
            {proj.tags.map((tag) => (
              <span key={tag} className={`px-2.5 py-1 rounded-md text-[11px] font-mono border ${chip}`}>
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Real metrics */}
      <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs font-mono">
        <div className={`flex items-center gap-1.5 ${accentText} font-semibold`}>
          <Star className="w-3.5 h-3.5 fill-current" />
          <span>{proj.stars} stars</span>
        </div>
        <div className="flex items-center gap-1 text-slate-400">
          <GitFork className="w-3.5 h-3.5" />
          <span>{proj.forks} forks</span>
        </div>
      </div>
    </article>
  );
}

export default function BentoTemplate({ portfolio, copied, onCopy, isOwner, builderLink }) {
  const { developer, projects, stats, template } = portfolio;
  const theme = THEMES[template] || THEMES['bento-architect'];
  const SectionIcon = theme.Icon;
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? projects : projects.slice(0, PROJECTS_PREVIEW);
  const intro = introText(developer);
  const skills = stats.skills?.length ? stats.skills : stats.languages || [];

  return (
    <div className={`min-h-screen ${theme.page} text-slate-100 font-sans selection:text-slate-950`}>
      {/* PortfolioGenie control bar */}
      <div className="sticky top-0 z-50 bg-[#0f172a]/90 backdrop-blur-md border-b border-slate-800 px-4 py-2.5 flex items-center justify-between text-xs">
        <div className="flex items-center gap-2 min-w-0">
          <Link to="/" className="flex items-center gap-1.5 font-bold text-white hover:text-amber-400 transition shrink-0">
            <span className="w-5 h-5 rounded bg-amber-400 text-slate-950 font-black flex items-center justify-center text-[10px]">PG</span>
            <span className="hidden sm:inline">PortfolioGenie</span>
          </Link>
          <span className="text-slate-600 hidden sm:inline">•</span>
          <span className="font-mono text-slate-400 text-[11px] truncate">
            @{developer.username} · {template}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={onCopy}
            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 flex items-center gap-1.5 transition cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Link Copied!' : 'Share Portfolio'}</span>
          </button>
          <Link to={builderLink} className={`px-3 py-1.5 rounded-lg font-bold transition flex items-center gap-1 ${theme.accentBtn}`}>
            <Sparkles className="w-3.5 h-3.5 fill-current" />
            <span>{isOwner ? 'Customize' : 'Build yours'}</span>
          </Link>
        </div>
      </div>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        {/* Hero card */}
        <section className={`relative overflow-hidden bg-gradient-to-br ${theme.hero} border border-slate-800 rounded-3xl p-6 sm:p-10`}>
          <div className="relative z-10 flex flex-col md:flex-row items-start justify-between gap-8">
            <div className="flex flex-col sm:flex-row items-start gap-5 min-w-0">
              <Avatar
                src={developer.avatar}
                name={developer.name}
                className={`w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover border-2 bg-slate-800 text-4xl shrink-0 ${theme.avatarBorder}`}
              />
              <div className="min-w-0">
                <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight break-words">{developer.name}</h1>
                <p className={`text-sm sm:text-base font-semibold font-mono ${theme.accentText}`}>{developer.role}</p>

                {intro && <p className="mt-3 text-sm text-slate-300 max-w-2xl leading-relaxed">{intro}</p>}

                {developer.highlights?.length > 0 && (
                  <ul className="mt-3 space-y-1.5">
                    {developer.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2 text-xs text-slate-300">
                        <CheckCircle2 className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${theme.accentText}`} />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-400 font-mono">
                  {developer.location && (
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-500" />
                      {developer.location}
                    </span>
                  )}
                  {developer.githubUrl && (
                    <a href={developer.githubUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-slate-300 hover:text-white transition">
                      <GithubIcon className="w-3.5 h-3.5" />
                      github/{developer.username}
                    </a>
                  )}
                  {developer.blog && (
                    <a href={externalUrl(developer.blog)} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-slate-300 hover:text-white transition">
                      <Globe className="w-3.5 h-3.5" />
                      {developer.blog}
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Real stats */}
            <div className="flex md:flex-col flex-wrap gap-3 shrink-0 bg-slate-950/60 p-4 rounded-2xl border border-slate-800 text-xs font-mono">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span className="text-slate-300">{developer.publicReposCount} Public Repos</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                <span className="text-slate-300">{stats.totalStars} Stars (showcased)</span>
              </div>
              {stats.languages?.length > 0 && (
                <div className="flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-blue-400" />
                  <span className="text-slate-300">{stats.languages.slice(0, 3).join(', ')}</span>
                </div>
              )}
            </div>
          </div>
          <div className={`absolute top-0 right-0 w-80 h-80 ${theme.glow} rounded-full blur-3xl pointer-events-none`} />
        </section>

        {/* Skills */}
        {skills.length > 0 && (
          <section className="bg-slate-900/70 border border-slate-800 rounded-2xl p-5">
            <h2 className={`text-xs font-mono font-bold uppercase tracking-wider ${theme.accentText}`}>Core skills</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {skills.map((s) => (
                <span key={s} className={`px-2.5 py-1 rounded-md text-xs font-mono border ${theme.chip}`}>
                  {s}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Projects */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight flex items-center gap-2">
                <SectionIcon className={`w-5 h-5 ${theme.accentText}`} />
                <span>{theme.sectionTitle}</span>
              </h2>
              <p className="text-xs text-slate-400 mt-1">Derived from real GitHub repositories for @{developer.username}</p>
            </div>
            <span className="text-xs font-mono text-slate-500">
              {projects.length} {projects.length === 1 ? 'Repository' : 'Repositories'}
            </span>
          </div>

          {projects.length === 0 ? (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-10 text-center text-slate-400 text-sm">
              <p>No public repositories found or selected for this profile.</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {visible.map((proj, idx) => (
                  <ProjectCard key={proj.id} proj={proj} idx={idx} theme={theme} />
                ))}
              </div>

              {projects.length > PROJECTS_PREVIEW && (
                <button
                  type="button"
                  onClick={() => setShowAll((v) => !v)}
                  className="mt-6 w-full py-3 rounded-xl border border-slate-700 text-sm text-slate-300 hover:bg-slate-900 transition cursor-pointer"
                >
                  {showAll ? 'Show fewer projects' : `Show all ${projects.length} projects`}
                </button>
              )}
            </>
          )}
        </section>

        <Insights portfolio={portfolio} dark />

        <footer className="pt-8 border-t border-slate-800 text-center text-xs text-slate-500 font-mono">
          <p>
            Generated with <Link to="/" className="text-amber-400 font-bold hover:underline">PortfolioGenie</Link>
          </p>
        </footer>
      </main>
    </div>
  );
}
