import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'

const projects = [
  { id: 1, name: 'Project Alpha', pos: [12.9716, 77.5946], carbon: '12,340 tons', water: '320k L', soil: '78/100' },
  { id: 2, name: 'Project Beta', pos: [12.99, 77.58], carbon: '9,120 tons', water: '210k L', soil: '82/100' },
]

export default function ImpactMap() {
  return (
    <section className="space-y-8">
      <header className="space-y-2">
        <h2 className="text-3xl font-semibold tracking-tight text-white">Interactive Map</h2>
        <p className="text-sm text-slate-400">
          Explore where impact is unfolding. Each project site tracks carbon, water and soil health improvements.
        </p>
      </header>

      <div className="glass-card overflow-hidden ring-1 ring-inset ring-white/10">
        <div className="h-[28rem] w-full">
          <MapContainer center={[12.9716, 77.5946]} zoom={11} className="h-full w-full">
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution="&copy; OpenStreetMap contributors" />
            {projects.map(project => (
              <Marker key={project.id} position={project.pos}>
                <Popup>
                  <div className="font-semibold text-slate-800">{project.name}</div>
                  <div className="text-sm text-slate-500">Carbon sequestration: {project.carbon}</div>
                  <div className="text-sm text-slate-500">Water saved: {project.water}</div>
                  <div className="text-sm text-slate-500">Soil health score: {project.soil}</div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>
      </div>
    </section>
  )
}
