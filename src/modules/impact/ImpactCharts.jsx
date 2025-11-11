import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'

const data = Array.from({ length: 24 }, (_, i) => ({
  t: i,
  carbon: 10 + i * 3 + Math.sin(i / 2) * 2,
  water: 100 + i * 5 + Math.cos(i / 3) * 4,
  soil: 60 + Math.sin(i / 4) * 6,
}))

function ChartBlock({ title, keyName, color }) {
  return (
    <div className="card" style={{ gridColumn: 'span 6' }}>
      <div className="kpi-title">{title}</div>
      <div style={{ height: 260 }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="t" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey={keyName} stroke={color} strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default function ImpactCharts() {
  return (
    <div>
      <h2 className="section-title">Impact Charts</h2>
      <div className="grid">
        <ChartBlock title="Carbon Sequestration Over Time" keyName="carbon" color="#2563eb" />
        <ChartBlock title="Water Conservation Over Time" keyName="water" color="#22c55e" />
        <ChartBlock title="Soil Health Variation" keyName="soil" color="#f59e0b" />
      </div>
    </div>
  )
}