const tasks = [
  { name: 'Site Survey - Block A', user: 'Anika', deadline: '2025-11-20', status: 'In Progress', notes: 'Drone imagery pending' },
  { name: 'Soil Sampling', user: 'Rahul', deadline: '2025-11-18', status: 'Completed', notes: 'Samples logged' },
  { name: 'Irrigation Line Repair', user: 'Meera', deadline: '2025-11-22', status: 'At Risk', notes: 'Parts delayed' },
]

const statusStyles = {
  Completed: 'bg-emerald-500/15 text-emerald-300 ring-emerald-400/40',
  'In Progress': 'bg-sky-500/15 text-sky-300 ring-sky-400/40',
  'At Risk': 'bg-rose-500/15 text-rose-300 ring-rose-400/40',
}

function StatusBadge({ status }) {
  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${statusStyles[status] ?? 'bg-slate-700/40 text-slate-300 ring-slate-500/30'}`}>
      {status}
    </span>
  )
}

export default function OperationsTasks() {
  return (
    <section className="space-y-8">
      <header className="space-y-2">
        <h2 className="text-3xl font-semibold tracking-tight text-white">Tasks Manager</h2>
        <p className="text-sm text-slate-400">
          Coordinate restoration activities across teams, track blockers, and keep stakeholders updated on execution progress.
        </p>
      </header>

      <div className="glass-card overflow-hidden ring-1 ring-inset ring-white/10">
        <table className="min-w-full divide-y divide-white/5 text-sm">
          <thead className="bg-white/5 text-left text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
            <tr>
              <th className="px-6 py-4">Task Name</th>
              <th className="px-6 py-4">Assigned User</th>
              <th className="px-6 py-4">Deadline</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Site Update Notes</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {tasks.map(task => (
              <tr key={task.name} className="transition hover:bg-white/5">
                <td className="px-6 py-4 text-base font-medium text-white">{task.name}</td>
                <td className="px-6 py-4 text-slate-300">{task.user}</td>
                <td className="px-6 py-4 text-slate-300">{task.deadline}</td>
                <td className="px-6 py-4">
                  <StatusBadge status={task.status} />
                </td>
                <td className="px-6 py-4 text-slate-400">{task.notes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
