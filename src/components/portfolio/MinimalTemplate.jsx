import { useState } from 'react';
import { Link } from 'react-router-dom';
import Insights from './Insights';
import Avatar from './Avatar';
import { PROJECTS_PREVIEW, externalUrl, introText } from '../../utils/portfolioHelpers';

export default function MinimalTemplate({ portfolio, copied, onCopy, isOwner, builderLink }) {
  const { developer, projects, stats } = portfolio;
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? projects : projects.slice(0, PROJECTS_PREVIEW);
  const intro = introText(developer);
  const skills = stats.skills?.length ? stats.skills : stats.languages || [];

  return (
    <div className="min-h-screen bg-[#fafafa] text-slate-900 font-sans selection:bg-slate-900 selection:text-white">
      {/* Top Minimal Bar */}
      <div className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-slate-200 px-6 py-3 flex items-center justify-between text-sm">
        <Link to="/" className="font-serif font-bold text-sm tracking-tight truncate">
          {developer.name}
        </Link>
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={onCopy}
            className="text-slate-600 hover:text-slate-900 font-medium transition cursor-pointer"
          >
            {copied ? '✓ Copied' : 'Share'}
          </button>
          <Link
            to={builderLink}
            className="px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-medium hover:bg-slate-800 transition"
          >
            {isOwner ? 'Customize' : 'Build yours'}
          </Link>
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-6 py-16 space-y-14">
        {/* Header */}
        <section className="space-y-5 border-b border-slate-200 pb-12">
          <div className="flex items-center gap-6">
            <Avatar
              src={developer.avatar}
              name={developer.name}
              className="w-20 h-20 rounded-full object-cover border border-slate-300 shadow-xs bg-slate-100 text-2xl text-slate-600 shrink-0"
            />
            <div className="min-w-0">
              <h1 className="text-3xl font-serif font-bold text-slate-900 break-words">{developer.name}</h1>
              <p className="text-sm font-medium text-slate-600 mt-0.5">
                {developer.role} · @{developer.username}
              </p>
            </div>
          </div>

          {intro && (
            <p className="text-base font-serif text-slate-700 leading-relaxed max-w-2xl">{intro}</p>
          )}

          {developer.highlights?.length > 0 && (
            <ul className="grid sm:grid-cols-3 gap-3 pt-1">
              {developer.highlights.map((h) => (
                <li key={h} className="text-xs text-slate-600 border-l-2 border-slate-900 pl-3 leading-snug">
                  {h}
                </li>
              ))}
            </ul>
          )}

          <div className="flex flex-wrap gap-x-6 gap-y-1 pt-1 text-xs text-slate-500 font-mono">
            {developer.location && <span>{developer.location}</span>}
            <span>{developer.publicReposCount} repos</span>
            <span>{stats.totalStars} stars</span>
            <a href={developer.githubUrl} target="_blank" rel="noreferrer" className="underline hover:text-slate-900">
              GitHub
            </a>
            {developer.blog && (
              <a href={externalUrl(developer.blog)} target="_blank" rel="noreferrer" className="underline hover:text-slate-900">
                Website
              </a>
            )}
          </div>
        </section>

        {/* Skills */}
        {skills.length > 0 && (
          <section className="space-y-3">
            <h2 className="text-lg font-serif font-bold tracking-tight text-slate-900">Skills</h2>
            <div className="flex flex-wrap gap-2 font-mono text-[11px]">
              {skills.map((s) => (
                <span key={s} className="px-2.5 py-1 rounded bg-white border border-slate-200 text-slate-700">
                  {s}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Projects */}
        <section className="space-y-8">
          <h2 className="text-lg font-serif font-bold tracking-tight text-slate-900">
            Selected Work <span className="text-slate-400 font-sans text-sm font-normal">({projects.length})</span>
          </h2>

          {projects.length === 0 ? (
            <p className="text-xs text-slate-400">No projects showcase available.</p>
          ) : (
            <div className="space-y-8">
              {visible.map((proj) => (
                <article key={proj.id} className="border-b border-slate-200 pb-8 space-y-3">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-xl font-bold text-slate-900 break-words">{proj.title}</h3>
                    <div className="flex gap-3 shrink-0 text-xs font-mono">
                      {proj.liveUrl && (
                        <a href={externalUrl(proj.liveUrl)} target="_blank" rel="noreferrer" className="underline text-slate-700 hover:text-slate-900">
                          Live ↗
                        </a>
                      )}
                      <a href={proj.githubUrl} target="_blank" rel="noreferrer" className="underline text-slate-500 hover:text-slate-900">
                        Code →
                      </a>
                    </div>
                  </div>
                  {proj.headline && <p className="text-sm text-slate-600 leading-relaxed">{proj.headline}</p>}
                  <dl className="bg-white p-4 rounded-lg border border-slate-200 space-y-2 text-xs leading-relaxed">
                    {proj.situation && (
                      <div><dt className="inline font-mono font-bold text-slate-900">Context: </dt><dd className="inline text-slate-700">{proj.situation}</dd></div>
                    )}
                    <div><dt className="inline font-mono font-bold text-slate-900">Scope: </dt><dd className="inline text-slate-700">{proj.task}</dd></div>
                    <div><dt className="inline font-mono font-bold text-slate-900">Implementation: </dt><dd className="inline text-slate-700">{proj.action}</dd></div>
                    <div><dt className="inline font-mono font-bold text-slate-900">Outcome: </dt><dd className="inline text-slate-700">{proj.result}</dd></div>
                  </dl>
                  {proj.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-1 font-mono text-[11px] text-slate-500">
                      {proj.tags.map((t) => (
                        <span key={t} className="px-2 py-0.5 rounded bg-slate-100 text-slate-700">{t}</span>
                      ))}
                    </div>
                  )}
                </article>
              ))}

              {projects.length > PROJECTS_PREVIEW && (
                <button
                  type="button"
                  onClick={() => setShowAll((v) => !v)}
                  className="w-full py-2.5 rounded-lg border border-slate-300 text-xs font-medium text-slate-700 hover:bg-white transition cursor-pointer"
                >
                  {showAll ? 'Show fewer projects' : `Show all ${projects.length} projects`}
                </button>
              )}
            </div>
          )}
        </section>

        <Insights portfolio={portfolio} />

        <footer className="pt-6 border-t border-slate-200 text-center text-xs text-slate-400">
          Generated with <Link to="/" className="underline hover:text-slate-700">PortfolioGenie</Link>
        </footer>
      </main>
    </div>
  );
}
