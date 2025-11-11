export default function PublicProjects() {
  const projects = [
    { name: 'Project Alpha', progress: '68%', timeline: '2023 → 2025' },
    { name: 'Project Beta', progress: '54%', timeline: '2024 → 2026' },
  ]
  return (
    <div>
      <h2 className="section-title">Projects</h2>
      <div className="grid">
        {projects.map((p, i) => (
          <div className="card" key={i} style={{ gridColumn: 'span 6' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div>
                <div className="kpi-title">Before</div>
                <div style={{ height: 140, background: '#e2e8f0', borderRadius: 8 }} />
                <div className="subtitle" style={{ marginTop: 6 }}>Drone images</div>
              </div>
              <div>
                <div className="kpi-title">After</div>
                <div style={{ height: 140, background: '#c8e6c9', borderRadius: 8 }} />
                <div className="subtitle" style={{ marginTop: 6 }}>NDVI & soil health snapshots</div>
              </div>
            </div>
            <div className="subtitle" style={{ marginTop: 10 }}>Project progress: {p.progress}</div>
            <div className="subtitle">Regeneration timeline: {p.timeline}</div>
          </div>
        ))}
      </div>
    </div>
  )
}