import { NavLink, Link } from 'react-router-dom'

const TABS = [
  { to: '/', label: 'Keşfet', key: 'discover' },
  { to: '/listem', label: 'Listem', key: 'library' },
  { to: '/favoriler', label: 'Favoriler', key: 'favorites' },
]

function Navbar({ counts }) {
  return (
    <header className="sticky top-0 z-10 bg-slate-950/90 backdrop-blur border-b border-slate-800">
      <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between gap-4 flex-wrap">
        <Link to="/" className="text-xl font-bold">
          <span className="text-yellow-400">★</span> Film Takip
        </Link>

        <nav className="flex gap-2">
          {TABS.map((tab) => (
            <NavLink
              key={tab.key}
              to={tab.to}
              end={tab.to === '/'}
              className={({ isActive }) =>
                `px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-yellow-400 text-slate-900'
                    : 'text-slate-300 hover:bg-slate-800'
                }`
              }
            >
              {tab.label}
              {counts[tab.key] > 0 && (
                <span className="ml-2 text-xs opacity-70">
                  {counts[tab.key]}
                </span>
              )}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}

export default Navbar