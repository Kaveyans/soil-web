const cards = [
  {
    title: 'Total Trees Planted',
    value: '1,2M',
    change: '+12.5%',
    icon: LeafIcon,
    accent: 'from-emerald-500/30 via-emerald-500/10 to-transparent',
  },
  {
    title: 'Total Projects',
    value: '42',
    change: '+2',
    icon: CubeIcon,
    accent: 'from-emerald-500/25 via-emerald-500/10 to-transparent',
  },
  {
    title: 'CO₂ Captured (YTD)',
    value: '8,470t',
    change: '+8.2%',
    icon: CloudIcon,
    accent: 'from-emerald-500/25 via-emerald-500/10 to-transparent',
  },
  {
    title: 'Water Saved (YTD)',
    value: '241M L',
    change: '+5.1%',
    icon: DropIcon,
    accent: 'from-sky-500/25 via-sky-500/10 to-transparent',
  },
  {
    title: 'Reforested Land',
    value: '1,800 Ha',
    change: '+150 Ha',
    icon: MapIcon,
    accent: 'from-lime-500/25 via-lime-500/10 to-transparent',
  },
  {
    title: 'Degraded Land Restored',
    value: '950 Ha',
    change: '+45 Ha',
    icon: ShieldIcon,
    accent: 'from-emerald-500/20 via-emerald-500/10 to-transparent',
  },
]

export default function OperationsHome() {
  return (
    <section className="space-y-8">
      <header className="space-y-2">
        <h2 className="text-3xl font-semibold tracking-tight text-white">Dashboard Home</h2>
        <p className="text-sm text-slate-400">
          Monitor Erthaloka’s reforestation progress, environmental KPIs, and on-ground operations in real time.
        </p>
      </header>

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map(card => (
          <article key={card.title} className="glass-card overflow-hidden">
            <div className={`h-1 w-full bg-gradient-to-r ${card.accent}`} />
            <div className="space-y-6 p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">{card.title}</p>
                  <p className="mt-3 text-4xl font-bold tracking-tight text-white">{card.value}</p>
                </div>
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-black/15 ring-1 ring-inset ring-white/10">
                  <card.icon className="h-7 w-7 text-emerald-300" />
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm font-semibold text-emerald-300">
                <span>{card.change}</span>
                <span className="text-xs font-medium uppercase tracking-wider text-slate-500">vs last period</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function LeafIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 21C7 21 3 17 3 12S7 3 12 3s9 4 9 9-4 9-9 9Z" />
      <path d="M12 7v10" />
      <path d="M9 10h6" />
    </svg>
  )
}

function CubeIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="m21 7-9-4-9 4 9 4 9-4v10l-9 4-9-4V7" />
      <path d="m3 7 9 4 9-4" />
      <path d="M12 11v10" />
    </svg>
  )
}

function CloudIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M5 17a4 4 0 0 1 .9-7.9 5.5 5.5 0 0 1 10.8-1.1 4.5 4.5 0 1 1 2.3 8.5H6.5A1.5 1.5 0 0 1 5 17Z" />
    </svg>
  )
}

function DropIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 21c-3.866 0-7-2.91-7-6.5C5 10 12 3 12 3s7 7 7 11.5c0 3.59-3.134 6.5-7 6.5Z" />
      <path d="M12 8v5" />
      <path d="M9.5 13.5s1 .5 2.5.5 2.5-.5 2.5-.5" />
    </svg>
  )
}

function MapIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="m9 3-6 3v15l6-3 6 3 6-3V3l-6 3-6-3Z" />
      <path d="M9 3v15" />
      <path d="M15 6v15" />
    </svg>
  )
}

function ShieldIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 3 4 7v6c0 5 3.58 9.17 8 10 4.42-.83 8-5 8-10V7l-8-4Z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  )
}