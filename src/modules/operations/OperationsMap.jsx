import { MapContainer, TileLayer, Marker, Popup, LayerGroup, Circle } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import { useState } from 'react'

const sensors = [
  { id: 1, pos: [12.97, 77.59], name: 'Sensor A' },
  { id: 2, pos: [12.98, 77.6], name: 'Sensor B' },
  { id: 3, pos: [12.99, 77.58], name: 'Sensor C' },
]

export default function OperationsMap() {
  const [layers, setLayers] = useState({ soil: true, water: true, carbon: true })
  return (
    <div>
      <h2 className="section-title">Map View</h2>
      <div className="actions" style={{ marginBottom: 12 }}>
        <label><input type="checkbox" checked={layers.soil} onChange={e => setLayers({ ...layers, soil: e.target.checked })} /> Soil Health Index</label>
        <label><input type="checkbox" checked={layers.water} onChange={e => setLayers({ ...layers, water: e.target.checked })} /> Water Conservation Map</label>
        <label><input type="checkbox" checked={layers.carbon} onChange={e => setLayers({ ...layers, carbon: e.target.checked })} /> Carbon Sequestration Over Time</label>
      </div>
      <div className="map-container">
        <MapContainer center={[12.97, 77.59]} zoom={12} style={{ height: '100%', width: '100%' }}>
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution="&copy; OpenStreetMap contributors" />
          {sensors.map(s => (
            <Marker key={s.id} position={s.pos}>
              <Popup>
                <div style={{ fontWeight: 600 }}>{s.name}</div>
                <div className="subtitle">CO₂: 392 ppm • Temp: 24°C</div>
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
              <Circle center={[12.99, 77.58]} radius={600} color="#2563eb" />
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
  )
}