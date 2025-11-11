export default function ImpactReports() {
  return (
    <div>
      <h2 className="section-title">Reports</h2>
      <div className="actions" style={{ marginBottom: 12 }}>
        <button className="button">Generate PDF</button>
        <button className="button">Export Excel</button>
        <button className="button">Download Full Impact Report</button>
      </div>
      <div className="card">
        <div className="subtitle">No reports generated yet. Use buttons above to create exports.</div>
      </div>
    </div>
  )
}