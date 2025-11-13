const exports = [
  { label: 'Generate PDF Summary', description: 'Latest KPIs and field highlights', variant: 'primary' },
  { label: 'Export Excel Dataset', description: 'Detailed project-level metrics', variant: 'secondary' },
  { label: 'Download Full Impact Report', description: 'Narratives, dashboards and media assets', variant: 'secondary' },
]

export default function ImpactReports() {
  return (
    <section className="space-y-8">
      <header className="space-y-2">
        <h2 className="text-3xl font-semibold tracking-tight text-white">Impact Reports</h2>
        <p className="text-sm text-slate-400">
          Generate one-click exports for investors, carbon registries and community partners. Reports include verified metrics and
          storytelling assets.
        </p>
      </header>

      <div className="flex flex-wrap gap-4">
        {exports.map(action => (
          <button
            key={action.label}
            className={`inline-flex flex-col items-start rounded-2xl px-5 py-4 text-left text-sm font-semibold ring-1 ring-inset transition ${
              action.variant === 'primary'
                ? 'bg-emerald-500/20 text-emerald-100 ring-emerald-400/40 hover:bg-emerald-500/25'
                : 'bg-white/5 text-slate-100 ring-white/10 hover:bg-white/10'
            }`}
          >
            <span>{action.label}</span>
            <span className="mt-1 text-xs font-normal text-slate-400">{action.description}</span>
          </button>
        ))}
      </div>

      <article className="glass-card p-6 text-sm text-slate-400">
        No reports generated yet. Use the options above to prepare stakeholder-ready exports.
      </article>
    </section>
  )
}
