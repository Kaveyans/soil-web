const sdgs = [
  { code: 'SDG 2', title: 'Zero Hunger', desc: 'Supports local agriculture and food security.' },
  { code: 'SDG 6', title: 'Clean Water', desc: 'Conserves water resources and watershed health.' },
  { code: 'SDG 13', title: 'Climate Action', desc: 'Mitigates emissions through sequestration.' },
  { code: 'SDG 15', title: 'Life on Land', desc: 'Restores degraded land and biodiversity.' },
]

export default function ImpactSDG() {
  return (
    <section className="space-y-8">
      <header className="space-y-2">
        <h2 className="text-3xl font-semibold tracking-tight text-white">UN SDG Contribution</h2>
        <p className="text-sm text-slate-400">
          Erthaloka&apos;s restoration roadmap aligns with UN Sustainable Development Goals to maximise climate and community
          outcomes.
        </p>
      </header>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {sdgs.map(goal => (
          <article key={goal.code} className="glass-card h-full space-y-3 p-6">
            <span className="inline-flex items-center rounded-2xl bg-emerald-500/15 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-emerald-200 ring-1 ring-inset ring-emerald-400/30">
              {goal.code}
            </span>
            <h3 className="text-lg font-semibold text-white">{goal.title}</h3>
            <p className="text-sm text-slate-400">{goal.desc}</p>
          </article>
        ))}
      </div>
    </section>
  )
}