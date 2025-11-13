import CountUp from 'react-countup'

export default function PublicHome() {
  return (
    <section className="space-y-8">
      <header className="space-y-2">
        <h2 className="text-3xl font-semibold tracking-tight text-white">Public Transparency Portal</h2>
        <p className="text-sm text-slate-400">
          Celebrate collective progress with live counters shared with supporters, donors and the global community.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-3">
        {metrics.map(metric => (
          <article key={metric.label} className="glass-card space-y-4 p-6 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">{metric.label}</p>
            <p className="text-4xl font-semibold text-white">
              <CountUp end={metric.value} duration={2.2} separator="," suffix={metric.suffix} />
            </p>
            <p className="text-xs text-slate-500">{metric.caption}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

const metrics = [
  { label: 'Total Trees Planted', value: 1254300, suffix: '', caption: 'Across all partner landscapes' },
  { label: 'CO₂ Sequestered', value: 74210, suffix: ' tons', caption: 'Verified through MRV partners' },
  { label: 'Water Saved', value: 2900000, suffix: ' L', caption: 'Calculated year-to-date' },
]