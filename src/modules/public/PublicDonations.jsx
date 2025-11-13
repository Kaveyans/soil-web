const donations = [
  { wallet: '0xA1...f3B2', tx: '0xabc123...', date: '2025-11-10', amount: '250 USDC', project: 'Project Alpha' },
  { wallet: '0x7B...9C20', tx: '0xdef456...', date: '2025-11-09', amount: '500 USDC', project: 'Project Beta' },
]

export default function PublicDonations() {
  return (
    <section className="space-y-8">
      <header className="space-y-2">
        <h2 className="text-3xl font-semibold tracking-tight text-white">Donations (Blockchain-verified)</h2>
        <p className="text-sm text-slate-400">
          Every contribution is recorded on-chain and traceable back to the project it powers.
        </p>
      </header>

      <div className="glass-card overflow-hidden ring-1 ring-inset ring-white/10">
        <table className="min-w-full divide-y divide-white/5 text-sm">
          <thead className="bg-white/5 text-left text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
            <tr>
              <th className="px-6 py-4">Donor wallet</th>
              <th className="px-6 py-4">Tx Hash</th>
              <th className="px-6 py-4">Date</th>
              <th className="px-6 py-4">Amount</th>
              <th className="px-6 py-4">Project</th>
              <th className="px-6 py-4">Explorer</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {donations.map(donation => (
              <tr key={donation.tx} className="transition hover:bg-white/5">
                <td className="px-6 py-4 font-medium text-white">{donation.wallet}</td>
                <td className="px-6 py-4 text-slate-300">{donation.tx}</td>
                <td className="px-6 py-4 text-slate-300">{donation.date}</td>
                <td className="px-6 py-4 text-emerald-300">{donation.amount}</td>
                <td className="px-6 py-4 text-slate-300">{donation.project}</td>
                <td className="px-6 py-4">
                  <a
                    className="inline-flex items-center rounded-full bg-white/5 px-3 py-1 text-xs font-semibold text-slate-200 ring-1 ring-inset ring-white/10 transition hover:bg-white/10"
                    href={`https://polygonscan.com/tx/${donation.tx}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View on PolygonScan
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
