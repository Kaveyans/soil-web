import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom'
import OperationsHome from './modules/operations/OperationsHome'
import OperationsSensors from './modules/operations/OperationsSensors'
import OperationsMap from './modules/operations/OperationsMap'
import OperationsTasks from './modules/operations/OperationsTasks'
import OperationsEquipment from './modules/operations/OperationsEquipment'

import ImpactKPI from './modules/impact/ImpactKPI'
import ImpactCharts from './modules/impact/ImpactCharts'
import ImpactSDG from './modules/impact/ImpactSDG'
import ImpactMap from './modules/impact/ImpactMap'
import ImpactReports from './modules/impact/ImpactReports'

import PublicHome from './modules/public/PublicHome'
import PublicDonations from './modules/public/PublicDonations'
import PublicProjects from './modules/public/PublicProjects'

import MRVDashboard from './modules/mrv/MRVDashboard'

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <header className="topbar">
          <div className="brand">Environmental Impact Platform</div>
          <nav className="nav">
            <NavLink to="/operations" end>Operations</NavLink>
            <NavLink to="/impact" end>Impact</NavLink>
            <NavLink to="/public" end>Public</NavLink>
            <NavLink to="/mrv" end>MRV</NavLink>
          </nav>
        </header>
        <main className="container">
          <Routes>
            {/* Operations */}
            <Route path="/operations" element={<OperationsHome />} />
            <Route path="/operations/sensors" element={<OperationsSensors />} />
            <Route path="/operations/map" element={<OperationsMap />} />
            <Route path="/operations/tasks" element={<OperationsTasks />} />
            <Route path="/operations/equipment" element={<OperationsEquipment />} />

            {/* Impact */}
            <Route path="/impact" element={<ImpactKPI />} />
            <Route path="/impact/charts" element={<ImpactCharts />} />
            <Route path="/impact/sdg" element={<ImpactSDG />} />
            <Route path="/impact/map" element={<ImpactMap />} />
            <Route path="/impact/reports" element={<ImpactReports />} />

            {/* Public */}
            <Route path="/public" element={<PublicHome />} />
            <Route path="/public/donations" element={<PublicDonations />} />
            <Route path="/public/projects" element={<PublicProjects />} />

            {/* MRV */}
            <Route path="/mrv" element={<MRVDashboard />} />

            {/* Default */}
            <Route path="*" element={<OperationsHome />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}