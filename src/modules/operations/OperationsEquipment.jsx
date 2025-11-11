const equipment = [
  { name: 'Drone X5', lastService: '2025-09-30', status: 'Active', battery: '86%' },
  { name: 'Soil Probe SP-2', lastService: '2025-08-14', status: 'Idle', battery: 'N/A' },
  { name: 'Weather Station WS-1', lastService: '2025-07-20', status: 'Active', battery: 'Solar' },
]

export default function OperationsEquipment() {
  return (
    <div>
      <h2 className="section-title">Equipment Tracking</h2>
      <div className="grid">
        {equipment.map((e, i) => (
          <div className="card" key={i} style={{ gridColumn: 'span 4' }}>
            <div className="kpi-title">Equipment name</div>
            <div className="kpi-value" style={{ marginBottom: 8 }}>{e.name}</div>
            <div className="subtitle">Last maintenance date: {e.lastService}</div>
            <div className="subtitle">Usage status: {e.status}</div>
            <div className="subtitle">Drone battery health: {e.battery}</div>
          </div>
        ))}
      </div>
    </div>
  )
}