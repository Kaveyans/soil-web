import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'

const data = Array.from({ length: 24 }, (_, i) => ({
  t: i,
  carbon: 10 + i * 3 + Math.sin(i / 2) * 2,
  water: 100 + i * 5 + Math.cos(i / 3) * 4,
  soil: 60 + Math.sin(i / 4) * 6,
}))

function ChartBlock({ title, keyName, color }) {
  return (
    <article className="glass-card flex flex-col gap-4 p-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Impact Trend</p>
        <h3 className="mt-2 text-lg font-semibold text-white">{title}</h3>
      </div>
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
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
            <Legend />
            <Line type="monotone" dataKey={keyName} stroke={color} strokeWidth={2.5} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </article>
  )
}

export default function ImpactCharts() {
  return (
    <section className="space-y-8">
      <header className="space-y-2">
        <h2 className="text-3xl font-semibold tracking-tight text-white">Impact Analytics</h2>
        <p className="text-sm text-slate-400">
          Visualise the impact of Erthaloka interventions with time-series insights tracking natural capital gains and ecosystem
          resilience.
        </p>
      </header>
      <div className="grid gap-6 xl:grid-cols-2">
        <ChartBlock title="Carbon Sequestration Over Time" keyName="carbon" color="#22c55e" />
        <ChartBlock title="Water Conservation Over Time" keyName="water" color="#38bdf8" />
        <ChartBlock title="Soil Health Variation" keyName="soil" color="#f97316" />
      </div>
    </section>
  )
}