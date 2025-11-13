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
    <article className="glass-card flex flex-col gap-4 p-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Live Sensor Metric</p>
        <h3 className="mt-2 text-lg font-semibold text-white">{title}</h3>
      </div>
      <div className="h-60 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.2)" />
            <XAxis dataKey="t" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#111c32',
                borderRadius: '14px',
                border: '1px solid rgba(148,163,184,0.2)',
                color: '#e2e8f0',
              }}
            />
            <Line type="monotone" dataKey={dataKey} stroke={color} strokeWidth={2.5} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </article>
  )
}

export default function OperationsSensors() {
  return (
    <section className="space-y-8">
      <header className="space-y-2">
        <h2 className="text-3xl font-semibold tracking-tight text-white">Sensors Overview</h2>
        <p className="text-sm text-slate-400">
          Real-time telemetry from field sensors monitoring air quality, soil moisture, water conservation and microclimate
          variables across restoration sites.
        </p>
      </header>
      <div className="grid gap-6 xl:grid-cols-2">
        <ChartCard title="CO₂ ppm" dataKey="co2" color="#22c55e" />
        <ChartCard title="Temperature (°C)" dataKey="temp" color="#ef4444" />
        <ChartCard title="Humidity (%)" dataKey="hum" color="#38bdf8" />
        <ChartCard title="Pressure (hPa)" dataKey="press" color="#f97316" />
        <ChartCard title="Light (lux)" dataKey="light" color="#a855f7" />
      </div>
    </section>
  )
}