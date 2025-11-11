import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'

const projects = [
  { id: 1, name: 'Project Alpha', pos: [12.9716, 77.5946], carbon: '12,340 tons', water: '320k L', soil: '78/100' },
  { id: 2, name: 'Project Beta', pos: [12.99, 77.58], carbon: '9,120 tons', water: '210k L', soil: '82/100' },
]

export default function ImpactMap() {
  return (
    <div>
      <h2 className="section-title">Interactive Map</h2>
      <div className="map-container">
        <MapContainer center={[12.9716, 77.5946]} zoom={11} style={{ height: '100%', width: '100%' }}>
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution="&copy; OpenStreetMap contributors" />
          {projects.map(p => (
            <Marker key={p.id} position={p.pos}>
              <Popup>
                <div style={{ fontWeight: 700 }}>{p.name}</div>
                <div className="subtitle">Carbon sequestration: {p.carbon}</div>
                <div className="subtitle">Water saved: {p.water}</div>
                <div className="subtitle">Soil health score: {p.soil}</div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  )
}