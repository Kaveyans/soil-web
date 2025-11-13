const projects = [
  { name: 'Project Alpha', progress: '68%', timeline: '2023 → 2025', hectares: 420 },
  { name: 'Project Beta', progress: '54%', timeline: '2024 → 2026', hectares: 280 },
]

export default function PublicProjects() {
  return (
    <section className="space-y-8">
      <header className="space-y-2">
        <h2 className="text-3xl font-semibold tracking-tight text-white">Projects</h2>
        <p className="text-sm text-slate-400">See transformation stories unfolding across landscapes.</p>
      </header>

      <div className="grid gap-6 lg:grid-cols-2">
        {projects.map(project => (
          <article key={project.name} className="glass-card space-y-4 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">Reforestation site</p>
                <h3 className="mt-2 text-lg font-semibold text-white">{project.name}</h3>
              </div>
              <span className="rounded-full bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-slate-400">
                {project.timeline}
              </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">Before</p>
                <div className="h-36 rounded-2xl bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.35),transparent),#0f1729]" />
                <p className="text-xs text-slate-500">Drone images</p>
              </div>
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">After</p>
                <div className="h-36 rounded-2xl bg-[radial-gradient(circle_at_70%_30%,rgba(34,197,94,0.35),transparent),#11253c]" />
                <p className="text-xs text-slate-500">NDVI & soil health snapshots</p>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm text-slate-300">
              <span>Project progress</span>
              <span className="text-lg font-semibold text-white">{project.progress}</span>
            </div>
            <div className="flex items-center justify-between text-sm text-slate-400">
              <span>Area restored</span>
              <span className="font-medium text-slate-200">{project.hectares} Ha</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
