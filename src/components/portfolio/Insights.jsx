/** Extra GitHub-based details shared by all templates. Renders nothing when there is no data. */
export default function Insights({ portfolio, dark = false }) {
  const { developer, stats } = portfolio;
  const langs = stats.languageBreakdown || [];
  const groups = developer.skillGroups || [];
  const facts = [
    ['On GitHub since', developer.memberSince],
    ['Company', developer.company],
    ['Followers', developer.followersCount],
    ['Following', developer.followingCount],
    ['Public gists', developer.gistsCount],
    ['X / Twitter', developer.twitter && `@${developer.twitter}`],
    ['Email', developer.email],
  ].filter(([, v]) => v);
  if (!developer.about && !langs.length && !groups.length && !facts.length) return null;

  const card = `rounded-2xl border p-5 ${dark ? 'bg-slate-900/70 border-slate-700 text-slate-300' : 'bg-white border-slate-200 text-slate-700'}`;
  const head = `text-sm font-bold mb-3 ${dark ? 'text-white' : 'text-slate-900'}`;

  return (
    <section className="grid md:grid-cols-2 gap-4 text-sm font-sans text-left">
      {developer.about && (
        <div className={`${card} md:col-span-2`}>
          <h2 className={head}>About</h2>
          <p dir="auto" className="leading-relaxed whitespace-pre-line max-w-prose">{developer.about}</p>
        </div>
      )}
      {groups.length > 0 && (
        <div className={card}>
          <h2 className={head}>Areas of work</h2>
          <dl className="space-y-2">
            {groups.map((g) => (
              <div key={g.name}>
                <dt className="font-semibold">{g.name}</dt>
                <dd className="text-xs opacity-80">{g.items.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
      {langs.length > 0 && (
        <div className={card}>
          <h2 className={head}>Languages across repositories</h2>
          <ul className="space-y-2 text-xs">
            {langs.map((l) => (
              <li key={l.name}>
                <div className="flex justify-between"><span>{l.name}</span><span>{l.percent}%</span></div>
                <div className="h-1.5 mt-1 rounded-full bg-slate-500/20">
                  <div className="h-full rounded-full bg-sky-500" style={{ width: `${l.percent}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
      {facts.length > 0 && (
        <dl className={`${card} md:col-span-2 flex flex-wrap gap-x-8 gap-y-3`}>
          {facts.map(([k, v]) => (
            <div key={k}><dt className="text-xs opacity-70">{k}</dt><dd className="font-semibold break-all">{v}</dd></div>
          ))}
        </dl>
      )}
    </section>
  );
}
