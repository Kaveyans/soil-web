const reports = [
  { id: 'RPT-001', title: 'CO₂ Sequestration Report - Q3', date: '2025-10-30' },
  { id: 'RPT-002', title: 'Field Summary - Zone East', date: '2025-11-05' },
]
const logs = [
  { credit: 'CR-1001', verificationId: 'VER-7902', tx: '0xaaa...', wallet: '0xA1...f3B2', date: '2025-11-01' },
  { credit: 'CR-1002', verificationId: 'VER-7903', tx: '0xbbb...', wallet: '0x7B...9C20', date: '2025-11-02' },
]

export default function MRVDashboard() {
  return (
    <section className="space-y-8">
      <header className="space-y-2">
        <h2 className="text-3xl font-semibold tracking-tight text-white">MRV Verification Platform</h2>
        <p className="text-sm text-slate-400">
          Manage measurement, reporting and verification workflows with on-chain audit trails.
        </p>
      </header>

      <div className="grid gap-6 xl:grid-cols-12">
        <article className="glass-card xl:col-span-7">
          <header className="flex items-center justify-between border-b border-white/5 px-6 py-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">Generated Reports</p>
              <h3 className="mt-1 text-lg font-semibold text-white">Latest submissions</h3>
            </div>
            <span className="text-xs text-slate-500">Synced 5 mins ago</span>
          </header>
          <table className="min-w-full divide-y divide-white/5 text-sm">
            <thead className="bg-white/5 text-left text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
              <tr>
                <th className="px-6 py-4">ID</th>
                <th className="px-6 py-4">Title</th>
                <th className="px-6 py-4">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {reports.map(report => (
                <tr key={report.id} className="transition hover:bg-white/5">
                  <td className="px-6 py-4 font-semibold text-white">{report.id}</td>
                  <td className="px-6 py-4 text-slate-300">{report.title}</td>
                  <td className="px-6 py-4 text-slate-400">{report.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </article>

        <article className="glass-card xl:col-span-5">
          <header className="flex items-center justify-between border-b border-white/5 px-6 py-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">Blockchain Logs</p>
              <h3 className="mt-1 text-lg font-semibold text-white">Minted carbon credits</h3>
            </div>
          </header>
          <table className="min-w-full divide-y divide-white/5 text-sm">
            <thead className="bg-white/5 text-left text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
              <tr>
                <th className="px-4 py-3">Credit</th>
                <th className="px-4 py-3">Verification ID</th>
                <th className="px-4 py-3">Tx</th>
                <th className="px-4 py-3">Wallet</th>
                <th className="px-4 py-3">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {logs.map(log => (
                <tr key={log.credit} className="transition hover:bg-white/5">
                  <td className="px-4 py-3 font-semibold text-emerald-300">{log.credit}</td>
                  <td className="px-4 py-3 text-slate-300">{log.verificationId}</td>
                  <td className="px-4 py-3 text-slate-400">{log.tx}</td>
                  <td className="px-4 py-3 text-slate-400">{log.wallet}</td>
                  <td className="px-4 py-3 text-slate-400">{log.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </article>

        <article className="glass-card xl:col-span-12 p-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">Action Panel</p>
              <h3 className="mt-2 text-lg font-semibold text-white">Mint new carbon credit NFT</h3>
              <p className="mt-1 text-sm text-slate-400">
                Connect MRV evidence and verification identifiers in a single, traceable issuance.
              </p>
            </div>
            <button className="inline-flex items-center justify-center rounded-2xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-black transition hover:bg-emerald-400">
              Mint Carbon Credit NFT
            </button>
          </div>
        </article>
      </div>
    </section>
  )
}