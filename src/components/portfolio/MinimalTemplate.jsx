import { Link } from 'react-router-dom';

export default function MinimalTemplate({ portfolio, copied, onCopy, isOwner, builderLink }) {
  const { developer, projects, stats } = portfolio;

  return (
    <div className="min-h-screen bg-[#fafafa] text-slate-900 font-sans selection:bg-slate-900 selection:text-white">
      {/* Top Minimal Bar */}
      <div className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-slate-200 px-6 py-3 flex items-center justify-between text-xs">
        <Link to="/" className="font-serif font-bold text-sm tracking-tight">
          {developer.name}
        </Link>
        <div className="flex items-center gap-3">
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
