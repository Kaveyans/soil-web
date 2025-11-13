import { MapContainer, TileLayer, Marker, Popup, LayerGroup, Circle } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import { useState } from 'react'

const sensors = [
  { id: 1, pos: [12.97, 77.59], name: 'Sensor A' },
  { id: 2, pos: [12.98, 77.6], name: 'Sensor B' },
  { id: 3, pos: [12.99, 77.58], name: 'Sensor C' },
]

const layerOptions = [
  { key: 'soil', label: 'Soil Health Index', color: 'bg-emerald-500/20 text-emerald-300 ring-emerald-400/40' },
  { key: 'water', label: 'Water Conservation Map', color: 'bg-sky-500/20 text-sky-300 ring-sky-400/40' },
  { key: 'carbon', label: 'Carbon Sequestration Over Time', color: 'bg-amber-500/20 text-amber-300 ring-amber-400/40' },
]

export default function OperationsMap() {
  const [layers, setLayers] = useState({ soil: true, water: true, carbon: true })

  return (
    <section className="space-y-8">
      <header className="space-y-2">
        <h2 className="text-3xl font-semibold tracking-tight text-white">Spatial Intelligence</h2>
        <p className="text-sm text-slate-400">
          Overlay soil health, water conservation and carbon sequestration insights to coordinate on-ground operations and site
          visits.
        </p>
      </header>

      <div className="flex flex-wrap gap-3">
        {layerOptions.map(option => (
          <button
            key={option.key}
            type="button"
            onClick={() => setLayers({ ...layers, [option.key]: !layers[option.key] })}
            className={`inline-flex items-center gap-2 rounded-2xl px-4 py-2 text-sm font-semibold ring-1 ring-inset transition ${
              layers[option.key]
                ? option.color
                : 'bg-black/20 text-slate-400 ring-white/10 hover:text-white hover:bg-black/30'
            }`}
          >
            <span
              className={`h-2.5 w-2.5 rounded-full ${
                layers[option.key] ? 'bg-white/80' : 'bg-white/30'
              }`}
            ></span>
            {option.label}
          </button>
        ))}
      </div>

      <div className="glass-card overflow-hidden ring-1 ring-inset ring-white/10">
        <div className="h-[28rem] w-full">
          <MapContainer center={[12.97, 77.59]} zoom={12} className="h-full w-full">
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution="&copy; OpenStreetMap contributors" />
            {sensors.map(s => (
              <Marker key={s.id} position={s.pos}>
                <Popup>
                  <div className="font-semibold text-slate-800">{s.name}</div>
                  <div className="text-sm text-slate-500">CO₂: 392 ppm • Temp: 24°C</div>
                </Popup>
              </Marker>
            ))}

            {layers.soil && (
              <LayerGroup>
                <Circle center={[12.97, 77.59]} radius={800} color="#22c55e" />
              </LayerGroup>
            )}
            {layers.water && (
              <LayerGroup>
                <Circle center={[12.99, 77.58]} radius={600} color="#38bdf8" />
              </LayerGroup>
            )}
            {layers.carbon && (
              <LayerGroup>
                <Circle center={[12.98, 77.6]} radius={700} color="#f59e0b" />
              </LayerGroup>
            )}
          </MapContainer>
        </div>
      </div>
    </section>
  )
}
