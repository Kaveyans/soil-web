export default function ImpactKPI() {
  const kpis = [
    { title: 'CO₂ Captured', value: '74,210 tons' },
    { title: 'Water Saved', value: '2.9M L' },
    { title: 'Soil Health Index', value: '81/100' },
    { title: 'Vegetation Index / Erosion Reduced', value: 'NDVI: 0.72 / ↓ 38%' },
  ]
  return (
    <div>
      <h2 className="section-title">Impact KPIs</h2>
      <div className="grid">
        {kpis.map((k, i) => (
          <div className="card" key={i} style={{ gridColumn: 'span 3' }}>
            <div className="kpi-title">{k.title}</div>
            <div className="kpi-value">{k.value}</div>
          </div>
        ))}
        <div className="card" style={{ gridColumn: 'span 6' }}>
          <div className="kpi-title">Project Site Map</div>
          <div className="subtitle">Map placeholder</div>
          <div className="map-container"></div>
        </div>
        <div className="card" style={{ gridColumn: 'span 6' }}>
          <div className="kpi-title">General Report</div>
          <div className="actions" style={{ marginTop: 8 }}>
            <button className="button">Export Excel</button>
            <button className="button">Export PDF</button>
          </div>
        </div>
      </div>
    </div>
  )
}