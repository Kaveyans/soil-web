export default function OperationsHome() {
  const kpis = [
    { title: 'Total Trees Planted', value: '125,430' },
    { title: 'Water Saved', value: '2.9M L' },
    { title: 'Land Restored', value: '1,240 ha' },
    { title: 'Reforested Forest Area', value: '860 ha' },
    { title: 'Degraded Land → Restored', value: '380 ha' },
    { title: 'CO₂ Captured (tons)', value: '74,210' },
  ]
  return (
    <div>
      <h2 className="section-title">Operations Dashboard</h2>
      <div className="grid">
        {kpis.map((k, i) => (
          <div className="card" key={i} style={{ gridColumn: 'span 3' }}>
            <div className="kpi-title">{k.title}</div>
            <div className="kpi-value">{k.value}</div>
          </div>
        ))}
      </div>

      <div className="grid" style={{ marginTop: 16 }}>
        <div className="card" style={{ gridColumn: 'span 12' }}>
          <div className="subtitle">Navigate:</div>
          <div className="actions" style={{ marginTop: 8 }}>
            <a className="button" href="/operations/sensors">Sensors</a>
            <a className="button" href="/operations/map">Map View</a>
            <a className="button" href="/operations/tasks">Tasks Manager</a>
            <a className="button" href="/operations/equipment">Equipment Tracking</a>
          </div>
        </div>
      </div>
    </div>
  )
}