import { useState } from 'react';
import { Link } from 'react-router-dom';
import Insights from './Insights';
import Avatar from './Avatar';
import { PROJECTS_PREVIEW, externalUrl, introText } from '../../utils/portfolioHelpers';

export default function TerminalTemplate({ portfolio, copied, onCopy, isOwner, builderLink }) {
  const { developer, projects, stats } = portfolio;
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? projects : projects.slice(0, PROJECTS_PREVIEW);
  const intro = introText(developer);
  const skills = stats.skills?.length ? stats.skills : stats.languages || [];

  return (
    <div className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-mono selection:bg-emerald-500 selection:text-black">
      {/* Top Control Bar */}
      <div className="sticky top-0 z-50 bg-[#161b22]/95 backdrop-blur border-b border-[#30363d] px-4 py-2.5 flex items-center justify-between text-xs">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-3 h-3 rounded-full bg-rose-500 inline-block shrink-0"></span>
          <span className="w-3 h-3 rounded-full bg-amber-500 inline-block shrink-0"></span>
          <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block shrink-0"></span>
          <span className="text-slate-400 ml-2 font-bold truncate">{developer.username}@terminal:~$</span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={onCopy}
            className="px-3 py-1.5 rounded bg-[#21262d] hover:bg-[#30363d] text-slate-300 text-xs font-mono transition cursor-pointer"
          >
            {copied ? '✓ Copied' : 'Share Link'}
          </button>
          <Link
            to={builderLink}
            className="px-3 py-1.5 rounded bg-emerald-500 text-slate-950 font-bold text-xs hover:bg-emerald-400 transition"
          >
            {isOwner ? 'Customize' : 'Build yours'}
          </Link>
        </div>
      </div>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8">
        {/* whoami */}
        <section className="bg-[#161b22] border border-[#30363d] rounded-xl p-6 shadow-xl space-y-3">
          <p className="text-emerald-400 font-bold">$ whoami --verbose</p>
          <div className="flex flex-col sm:flex-row items-start gap-5 pt-2">
            <Avatar
              src={developer.avatar}
              name={developer.name}
              className="w-20 h-20 rounded-xl border border-[#30363d] object-cover bg-slate-800 text-3xl text-emerald-400 shrink-0"
            />
            <div className="space-y-1.5 min-w-0">
              <h1 className="text-xl sm:text-2xl font-bold text-white break-words">
                {developer.name} <span className="text-slate-500 text-sm">(@{developer.username})</span>
              </h1>
              <p className="text-emerald-400 text-sm">{developer.role}</p>
              <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1 text-xs text-slate-400">
                {developer.location && <span>Location: {developer.location}</span>}
                <span>Repos: {developer.publicReposCount}</span>
                <span>Total Stars: {stats.totalStars}</span>
                <a href={developer.githubUrl} target="_blank" rel="noreferrer" className="text-emerald-400 hover:underline">
                  github/{developer.username}
                </a>
                {developer.blog && (
                  <a href={externalUrl(developer.blog)} target="_blank" rel="noreferrer" className="text-emerald-400 hover:underline">
                    website
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* summary */}
        {intro && (
          <section className="bg-[#161b22] border border-[#30363d] rounded-xl p-6 space-y-3">
            <p className="text-emerald-400 font-bold">$ cat summary.txt</p>
            <p className="text-sm text-slate-300 leading-relaxed">{intro}</p>
            {developer.highlights?.length > 0 && (
              <ul className="text-xs text-slate-400 space-y-1 pt-1">
                {developer.highlights.map((h) => (
                  <li key={h}>
                    <span className="text-amber-400">&gt;</span> {h}
                  </li>
                ))}
              </ul>
            )}
          </section>
        )}

        {/* skills */}
        {skills.length > 0 && (
          <section className="space-y-2">
            <p className="text-emerald-400 font-bold text-xs">$ ls ./skills</p>
            <div className="flex flex-wrap gap-1.5">
              {skills.map((s) => (
                <span key={s} className="px-2 py-0.5 rounded bg-[#21262d] border border-[#30363d] text-slate-300 text-[11px]">
                  {s}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* projects */}
        <section className="space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <p className="text-emerald-400 font-bold">$ cat showcase_projects.json</p>
            <span>{projects.length} {projects.length === 1 ? 'repository' : 'repositories'}</span>
          </div>

          {projects.length === 0 ? (
            <div className="p-8 border border-dashed border-[#30363d] rounded-xl text-center text-xs text-slate-500">
              No repositories showcased for this profile.
            </div>
          ) : (
            <div className="space-y-4">
              {visible.map((proj, idx) => (
                <article key={proj.id} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5 space-y-3">
                  <div className="flex items-center justify-between gap-3 border-b border-[#30363d] pb-2 text-xs">
                    <span className="text-amber-400 font-bold truncate">
                      [{idx + 1}] {proj.repoName}
                    </span>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="text-slate-400">★ {proj.stars}</span>
                      {proj.liveUrl && (
                        <a href={externalUrl(proj.liveUrl)} target="_blank" rel="noreferrer" className="text-amber-400 hover:underline">
                          [live]
                        </a>
                      )}
                      <a href={proj.githubUrl} target="_blank" rel="noreferrer" className="text-emerald-400 hover:underline">
                        [source]
                      </a>
                    </div>
                  </div>
                  {proj.headline && <p className="text-xs text-slate-200">{proj.headline}</p>}
                  <div className="bg-[#0d1117] p-3 rounded-lg border border-[#30363d] text-xs space-y-1.5 leading-relaxed">
                    {proj.situation && (
                      <p><span className="text-sky-400">Situation:</span> {proj.situation}</p>
                    )}
                    <p><span className="text-slate-500">Task:</span> {proj.task}</p>
                    <p><span className="text-emerald-400">Action:</span> {proj.action}</p>
                    <p><span className="text-amber-400">Result:</span> {proj.result}</p>
                  </div>
                  {proj.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {proj.tags.map((t) => (
                        <span key={t} className="px-2 py-0.5 rounded bg-[#21262d] text-slate-300 text-[10px]">
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </article>
              ))}

              {projects.length > PROJECTS_PREVIEW && (
                <button
                  type="button"
                  onClick={() => setShowAll((v) => !v)}
                  className="w-full py-2.5 rounded-lg border border-[#30363d] text-xs text-emerald-400 hover:bg-[#161b22] transition cursor-pointer"
                >
                  {showAll ? '$ less' : `$ more  (+${projects.length - PROJECTS_PREVIEW} projects)`}
                </button>
              )}
            </div>
          )}
        </section>

        <Insights portfolio={portfolio} dark />

        <footer className="pt-6 border-t border-[#30363d] text-center text-xs text-slate-500">
          Generated with <Link to="/" className="text-emerald-400 hover:underline">PortfolioGenie</Link>
        </footer>
      </main>
    </div>
  );
}
