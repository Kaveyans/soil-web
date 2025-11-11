const sdgs = [
  { code: 'SDG 2', title: 'Zero Hunger', desc: 'Supports local agriculture and food security.' },
  { code: 'SDG 6', title: 'Clean Water', desc: 'Conserves water resources and watershed health.' },
  { code: 'SDG 13', title: 'Climate Action', desc: 'Mitigates emissions through sequestration.' },
  { code: 'SDG 15', title: 'Life on Land', desc: 'Restores degraded land and biodiversity.' },
]

export default function ImpactSDG() {
  return (
    <div>
      <h2 className="section-title">UN SDG Contribution</h2>
      <div className="sdg-grid">
        {sdgs.map((s, i) => (
          <div key={i} className="card">
            <div style={{ fontWeight: 700 }}>{s.code}: {s.title}</div>
            <div className="subtitle" style={{ marginTop: 6 }}>{s.desc}</div>
          </div>
        ))}
      </div>
    </div>
  )
}