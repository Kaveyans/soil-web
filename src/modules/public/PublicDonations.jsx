const donations = [
  { wallet: '0xA1...f3B2', tx: '0xabc123...', date: '2025-11-10', amount: '250 USDC', project: 'Project Alpha' },
  { wallet: '0x7B...9C20', tx: '0xdef456...', date: '2025-11-09', amount: '500 USDC', project: 'Project Beta' },
]

export default function PublicDonations() {
  return (
    <div>
      <h2 className="section-title">Donations (Blockchain-verified)</h2>
      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>Donor wallet</th><th>Tx Hash</th><th>Date</th><th>Amount</th><th>Project</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {donations.map((d, i) => (
              <tr key={i}>
                <td>{d.wallet}</td>
                <td>{d.tx}</td>
                <td>{d.date}</td>
                <td>{d.amount}</td>
                <td>{d.project}</td>
                <td><a className="button" href={`https://polygonscan.com/tx/${d.tx}`} target="_blank">View on PolygonScan</a></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}