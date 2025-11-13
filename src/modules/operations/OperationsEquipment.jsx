const equipment = [
  { name: 'Drone X5', lastService: '30 Sep 2025', status: 'Active', battery: '86%', id: 'EQ-43A' },
  { name: 'Soil Probe SP-2', lastService: '14 Aug 2025', status: 'Idle', battery: 'N/A', id: 'EQ-27B' },
  { name: 'Weather Station WS-1', lastService: '20 Jul 2025', status: 'Active', battery: 'Solar', id: 'EQ-09C' },
]

const statusTone = {
  Active: 'text-emerald-300 bg-emerald-500/15 ring-emerald-400/40',
  Idle: 'text-amber-300 bg-amber-500/15 ring-amber-400/40',
  Service: 'text-sky-300 bg-sky-500/15 ring-sky-400/40',
}

export default function OperationsEquipment() {
  return (
    <section className="space-y-8">
      <header className="space-y-2">
        <h2 className="text-3xl font-semibold tracking-tight text-white">Equipment Tracking</h2>
        <p className="text-sm text-slate-400">
          Keep the fleet deployment-ready with live maintenance history, battery status, and operational assignments across
          restoration zones.
        </p>
      </header>

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {equipment.map(item => (
          <article key={item.name} className="glass-card flex flex-col gap-4 p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">Asset</p>
                <h3 className="mt-2 text-xl font-semibold text-white">{item.name}</h3>
              </div>
              <span className="rounded-full bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-slate-400">
                {item.id}
              </span>
            </div>
            <div className="space-y-3 text-sm text-slate-300">
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Status</span>
                <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${statusTone[item.status] ?? 'bg-white/10 text-white/80 ring-white/10'}`}>
                  {item.status}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Last maintenance</span>
                <span className="font-medium text-white">{item.lastService}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Power source</span>
                <span className="font-medium text-white">{item.battery}</span>
              </div>
            </div>
            <button className="mt-2 inline-flex w-full items-center justify-center rounded-2xl bg-white/5 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:bg-white/10">
              View maintenance log
            </button>
          </article>
        ))}
      </div>
    </section>
  )
}
