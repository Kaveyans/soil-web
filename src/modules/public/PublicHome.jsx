import CountUp from 'react-countup'

export default function PublicHome() {
  return (
    <div>
      <h2 className="section-title">Public Transparency Portal</h2>
      <div className="grid">
        <div className="card" style={{ gridColumn: 'span 4', textAlign: 'center' }}>
          <div className="kpi-title">Total Trees Planted</div>
          <div className="kpi-value"><CountUp end={125430} duration={2.2} separator="," /></div>
        </div>
        <div className="card" style={{ gridColumn: 'span 4', textAlign: 'center' }}>
          <div className="kpi-title">CO₂ Sequestered</div>
          <div className="kpi-value"><CountUp end={74210} duration={2.2} separator="," /> tons</div>
        </div>
        <div className="card" style={{ gridColumn: 'span 4', textAlign: 'center' }}>
          <div className="kpi-title">Water Saved</div>
          <div className="kpi-value"><CountUp end={2900000} duration={2.2} separator="," /> L</div>
        </div>
      </div>
    </div>
  )
}