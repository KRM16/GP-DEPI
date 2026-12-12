import { ALL_TEMPLATES } from '../../data/templates';

/** Floating bar: switch layout in place, or print / save as PDF. */
export default function TemplateSwitcher({ value, onChange, isOwner }) {
  return (
    <div className="print:hidden fixed bottom-4 inset-x-0 z-[60] flex justify-center px-3 pointer-events-none">
      <div className="pointer-events-auto flex items-center gap-2 max-w-full rounded-2xl [color-scheme:dark] bg-slate-900/95 backdrop-blur text-slate-300 border border-slate-700/70 shadow-lg shadow-black/30 p-2 text-xs">
        <label className="flex items-center gap-2 min-w-0">
          <span className="font-semibold shrink-0">{isOwner ? 'Template' : 'Preview as'}</span>
          <select value={value} onChange={(e) => onChange(e.target.value)} className="min-w-0 rounded-lg border border-slate-700 bg-slate-800 text-slate-200 px-2 py-1.5 outline-none focus-visible:border-slate-400 cursor-pointer">
            {ALL_TEMPLATES.map((t) => <option key={t.id} value={t.id}>{t.title}</option>)}
          </select>
        </label>
        <button type="button" onClick={() => window.print()} className="shrink-0 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-100 px-3 py-1.5 transition cursor-pointer">
          Save PDF
        </button>
      </div>
    </div>
  );
}
