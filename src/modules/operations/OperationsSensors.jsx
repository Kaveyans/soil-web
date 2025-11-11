import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const data = Array.from({ length: 20 }, (_, i) => ({
  t: i,
  co2: 380 + Math.round(Math.sin(i / 2) * 15 + Math.random() * 10),
  temp: 22 + Math.sin(i / 3) * 2,
  hum: 55 + Math.cos(i / 4) * 10,
  press: 1012 + Math.sin(i / 5) * 4,
  light: 450 + Math.cos(i / 2) * 120,
}))

function ChartCard({ title, dataKey, color }) {
  return (
    <div className="card" style={{ gridColumn: 'span 6' }}>
      <div className="kpi-title">{title}</div>
      <div style={{ height: 220 }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="t" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey={dataKey} stroke={color} strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default function OperationsSensors() {
  return (
    <div>
      <h2 className="section-title">Sensors</h2>
      <div className="grid">
        <ChartCard title="CO₂ ppm" dataKey="co2" color="#2563eb" />
        <ChartCard title="Temperature (°C)" dataKey="temp" color="#ef4444" />
        <ChartCard title="Humidity (%)" dataKey="hum" color="#22c55e" />
        <ChartCard title="Pressure (hPa)" dataKey="press" color="#f59e0b" />
        <ChartCard title="Light (lux)" dataKey="light" color="#7c3aed" />
      </div>
    </div>
  )
}