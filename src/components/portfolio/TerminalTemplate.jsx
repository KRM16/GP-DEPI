import { Link } from 'react-router-dom';

export default function TerminalTemplate({ portfolio, copied, onCopy, isOwner, builderLink }) {
  const { developer, projects, stats } = portfolio;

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
            onClick={onCopy}
            className="px-3 py-1.5 rounded bg-[#21262d] hover:bg-[#30363d] text-slate-300 text-xs font-mono transition"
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
