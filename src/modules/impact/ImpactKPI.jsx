const kpis = [
  { title: 'CO₂ Captured', value: '74,210 t', delta: '+8.2%' },
  { title: 'Water Saved', value: '2.9M L', delta: '+5.1%' },
  { title: 'Soil Health Index', value: '81 / 100', delta: '+3.4' },
  { title: 'Vegetation Index', value: 'NDVI 0.72', delta: '+0.08' },
]

export default function ImpactKPI() {
  return (
    <section className="space-y-8">
      <header className="space-y-2">
        <h2 className="text-3xl font-semibold tracking-tight text-white">Impact KPIs</h2>
        <p className="text-sm text-slate-400">
          Quantify ecosystem health improvements, carbon capture and community benefits from Erthaloka&apos;s reforestation
          programs.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-4">
        {kpis.map(kpi => (
          <article key={kpi.title} className="glass-card space-y-4 p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">{kpi.title}</p>
            <p className="text-3xl font-semibold text-white">{kpi.value}</p>
            <span className="inline-flex items-center rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300 ring-1 ring-inset ring-emerald-400/40">
              {kpi.delta} vs last year
            </span>
          </article>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <article className="glass-card space-y-4 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">Impact Geography</p>
              <h3 className="mt-2 text-lg font-semibold text-white">Project Site Map</h3>
            </div>
            <span className="rounded-full bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-slate-400">
              Last updated 2h ago
            </span>
          </div>
          <div className="h-64 rounded-2xl bg-[radial-gradient(circle_at_20%_20%,rgba(34,197,94,0.4),transparent),radial-gradient(circle_at_80%_30%,rgba(59,130,246,0.35),transparent)] ring-1 ring-inset ring-white/10">
            <div className="flex h-full items-center justify-center text-slate-400">Interactive map coming soon</div>
          </div>
        </article>

        <article className="glass-card flex flex-col gap-6 p-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">Impact Reporting</p>
            <h3 className="mt-2 text-lg font-semibold text-white">General Report</h3>
            <p className="mt-2 text-sm text-slate-400">
              Export the latest climate, biodiversity and socio-economic metrics for partner distribution.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button className="inline-flex items-center gap-2 rounded-2xl bg-emerald-500/20 px-4 py-2 text-sm font-semibold text-emerald-200 ring-1 ring-inset ring-emerald-400/40 transition hover:bg-emerald-500/30">
              Export Excel
            </button>
            <button className="inline-flex items-center gap-2 rounded-2xl bg-white/5 px-4 py-2 text-sm font-semibold text-slate-200 ring-1 ring-inset ring-white/10 transition hover:bg-white/10">
              Export PDF
            </button>
          </div>
        </article>
      </div>
    </section>
  )
}
