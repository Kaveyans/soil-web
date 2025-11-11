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
    <div>
      <h2 className="section-title">MRV Verification Platform</h2>
      <div className="grid">
        <div className="card" style={{ gridColumn: 'span 7' }}>
          <div className="kpi-title">Generated Reports</div>
          <table className="table" style={{ marginTop: 10 }}>
            <thead><tr><th>ID</th><th>Title</th><th>Date</th></tr></thead>
            <tbody>
              {reports.map((r, i) => (
                <tr key={i}><td>{r.id}</td><td>{r.title}</td><td>{r.date}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="card" style={{ gridColumn: 'span 5' }}>
          <div className="kpi-title">Blockchain Logs</div>
          <table className="table" style={{ marginTop: 10 }}>
            <thead><tr><th>Minted credit</th><th>Verification ID</th><th>Tx</th><th>Wallet</th><th>Date</th></tr></thead>
            <tbody>
              {logs.map((l, i) => (
                <tr key={i}><td>{l.credit}</td><td>{l.verificationId}</td><td>{l.tx}</td><td>{l.wallet}</td><td>{l.date}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="card" style={{ gridColumn: 'span 12' }}>
          <div className="kpi-title">Action Panel</div>
          <button className="button primary" style={{ marginTop: 8 }}>Mint Carbon Credit NFT</button>
        </div>
      </div>
    </div>
  )
}