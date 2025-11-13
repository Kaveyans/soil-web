import { BrowserRouter, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { useMemo, useState } from 'react'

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

const navigation = [
  {
    id: 'operations',
    label: 'Operations',
    icon: OperationsIcon,
    base: '/operations',
    items: [
      { label: 'Dashboard Home', to: '/operations', end: true },
      { label: 'Sensors', to: '/operations/sensors' },
      { label: 'Map View', to: '/operations/map' },
      { label: 'Tasks Manager', to: '/operations/tasks' },
      { label: 'Equipment Tracking', to: '/operations/equipment' },
    ],
  },
  {
    id: 'impact',
    label: 'Impact',
    icon: ImpactIcon,
    base: '/impact',
    items: [
      { label: 'Overview', to: '/impact' },
      { label: 'Charts', to: '/impact/charts' },
      { label: 'SDG Alignment', to: '/impact/sdg' },
      { label: 'Impact Map', to: '/impact/map' },
      { label: 'Reports', to: '/impact/reports' },
    ],
  },
  {
    id: 'public',
    label: 'Public Portal',
    icon: PublicIcon,
    base: '/public',
    items: [
      { label: 'Welcome', to: '/public' },
      { label: 'Donations', to: '/public/donations' },
      { label: 'Projects', to: '/public/projects' },
    ],
  },
  {
    id: 'mrv',
    label: 'MRV Platform',
    icon: MRVIcon,
    base: '/mrv',
    items: [{ label: 'Dashboard', to: '/mrv' }],
  },
]

function Layout({ children }) {
  const location = useLocation()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const activeSection = useMemo(
    () => navigation.find(section => location.pathname.startsWith(section.base)) ?? navigation[0],
    [location.pathname],
  )

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-dashboard-bg via-[#0b1120] to-[#111c2f] text-slate-100">
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-72 transform border-r border-white/5 bg-dashboard-surface/95 backdrop-blur transition-transform duration-300 ease-out lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center gap-3 px-6 py-8 text-lg font-semibold">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-400/40">
              <span className="text-2xl">🌍</span>
            </div>
            <div className="leading-tight">
              <div className="text-sm font-semibold uppercase tracking-wide text-slate-400">Erthaloka</div>
              <div className="text-base font-bold text-white">Impact Platform</div>
            </div>
          </div>

          <nav className="flex-1 space-y-8 overflow-y-auto px-6 pb-8">
            {navigation.map(section => (
              <div key={section.id}>
                <div className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                  <section.icon className="h-4 w-4 text-emerald-400" />
                  {section.label}
                </div>
                <div className="space-y-1">
                  {section.items.map(item => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.end}
                      onClick={() => setSidebarOpen(false)}
                      className={({ isActive }) =>
                        `nav-link ${
                          isActive
                            ? 'bg-emerald-500/10 text-emerald-300 ring-1 ring-inset ring-emerald-400/30'
                            : 'text-slate-400 hover:bg-dashboard-surface-light/70 hover:text-white'
                        }`
                      }
                    >
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-black/10 text-sm text-emerald-300">
                        {item.label.slice(0, 2).toUpperCase()}
                      </span>
                      <span>{item.label}</span>
                    </NavLink>
                  ))}
                </div>
              </div>
            ))}
          </nav>
        </div>
      </aside>

      <div className="flex flex-1 flex-col lg:pl-0">
        <header className="flex h-20 items-center justify-between border-b border-white/5 bg-dashboard-bg/80 px-6 backdrop-blur lg:px-10">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(value => !value)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-dashboard-surface-light/80 text-slate-300 ring-1 ring-inset ring-slate-800/50 transition hover:text-white lg:hidden"
            >
              <span className="sr-only">Toggle navigation</span>
              <MenuIcon className="h-5 w-5" />
            </button>
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">Dashboard</div>
              <h1 className="text-2xl font-semibold text-white">{activeSection?.label ?? 'Operations'}</h1>
            </div>
          </div>
          <div className="flex items-center gap-4 text-slate-300">
            <button className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-dashboard-surface-light/80 ring-1 ring-inset ring-slate-800/50 transition hover:text-white">
              <BellIcon className="h-5 w-5" />
              <span className="absolute -right-1 -top-1 inline-flex h-3.5 w-3.5 items-center justify-center rounded-full bg-emerald-400 text-[10px] font-bold text-black">
                3
              </span>
            </button>
            <div className="flex items-center gap-3 rounded-2xl bg-dashboard-surface-light/80 px-3 py-2 ring-1 ring-inset ring-slate-800/50">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-300">
                <span className="text-sm font-semibold">AN</span>
              </div>
              <div className="text-sm">
                <div className="font-semibold text-white">Anika Malhotra</div>
                <div className="text-slate-500">Operations Lead</div>
              </div>
              <ChevronDownIcon className="h-4 w-4 text-slate-500" />
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto px-6 py-8 lg:px-10 lg:py-12">{children}</main>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <RoutesWrapper />
    </BrowserRouter>
  )
}

function RoutesWrapper() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<OperationsHome />} />

        <Route path="/operations" element={<OperationsHome />} />
        <Route path="/operations/sensors" element={<OperationsSensors />} />
        <Route path="/operations/map" element={<OperationsMap />} />
        <Route path="/operations/tasks" element={<OperationsTasks />} />
        <Route path="/operations/equipment" element={<OperationsEquipment />} />

        <Route path="/impact" element={<ImpactKPI />} />
        <Route path="/impact/charts" element={<ImpactCharts />} />
        <Route path="/impact/sdg" element={<ImpactSDG />} />
        <Route path="/impact/map" element={<ImpactMap />} />
        <Route path="/impact/reports" element={<ImpactReports />} />

        <Route path="/public" element={<PublicHome />} />
        <Route path="/public/donations" element={<PublicDonations />} />
        <Route path="/public/projects" element={<PublicProjects />} />

        <Route path="/mrv" element={<MRVDashboard />} />
        <Route path="*" element={<OperationsHome />} />
      </Routes>
    </Layout>
  )
}

function MenuIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  )
}

function BellIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M15 19a3 3 0 1 1-6 0" />
      <path d="M18 10a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
    </svg>
  )
}

function ChevronDownIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  )
}

function OperationsIcon(props) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="2.5" y="2.5" width="6" height="6" rx="1.5" />
      <rect x="11.5" y="2.5" width="6" height="6" rx="1.5" />
      <rect x="2.5" y="11.5" width="6" height="6" rx="1.5" />
      <path d="M13 11.5h2.25A2.75 2.75 0 0 1 18 14.25v3.25" />
      <path d="M11.5 13A2.5 2.5 0 0 1 14 15.5V18" />
    </svg>
  )
}

function ImpactIcon(props) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M3 3h14v14H3z" />
      <path d="M6 12 9.2 8.8a1 1 0 0 1 1.6.2L13 12l2-3" />
      <path d="M6 15h8" />
    </svg>
  )
}

function PublicIcon(props) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M10 2a8 8 0 1 0 8 8" />
      <path d="M2 10h16" />
      <path d="M10 2c2.21 2.22 3.5 4.97 3.5 8s-1.29 5.78-3.5 8c-2.21-2.22-3.5-4.97-3.5-8S7.79 4.22 10 2Z" />
    </svg>
  )
}

function MRVIcon(props) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M3 3h14v14H3z" />
      <path d="M6 15v-5l2.5 2.5L11 10l3 3v2" />
      <path d="M6 6h8" />
    </svg>
  )
}