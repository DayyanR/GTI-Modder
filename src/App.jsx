import { useState } from 'react'
import CarScene from './components/CarScene'
import Sidebar from './components/Sidebar'
import GenerationPicker from './components/GenerationPicker'

const DEFAULT_PARTS = {
  bodyKit: 'stock',
  rims: 'stock',
  exhaust: 'stock',
  intake: 'stock',
}

const DEFAULT_COLORS = {
  body: '#C0392B',      // Tornado Red
  roof: '#C0392B',
  rims: '#B8B8B8',      // Brushed Silver
  calipers: '#CC0000',  // GTI Red
  mirrors: '#C0392B',
}

export default function App() {
  const [generation, setGeneration] = useState('mk7')
  const [parts, setParts] = useState(DEFAULT_PARTS)
  const [colors, setColors] = useState(DEFAULT_COLORS)
  const [matchRoof, setMatchRoof] = useState(true)
  const [matchMirrors, setMatchMirrors] = useState(true)
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const handleGenChange = (id) => {
    setGeneration(id)
  }

  return (
    <div className="app">
      {/* Top nav */}
      <header className="navbar">
        <div className="navbar-brand">
          <span className="brand-gti">GTI</span>
          <span className="brand-config">Configurator</span>
        </div>

        <GenerationPicker current={generation} onChange={handleGenChange} />

        <div className="navbar-right">
          <span className="hint-text">Drag to rotate · Scroll to zoom</span>
          <button
            className={`sidebar-toggle${sidebarOpen ? ' open' : ''}`}
            onClick={() => setSidebarOpen((v) => !v)}
            title="Toggle customiser panel"
          >
            <svg viewBox="0 0 20 20" fill="none" width="18" height="18">
              <rect x="2" y="4" width="16" height="2" rx="1" fill="currentColor" />
              <rect x="2" y="9" width="10" height="2" rx="1" fill="currentColor" />
              <rect x="2" y="14" width="13" height="2" rx="1" fill="currentColor" />
            </svg>
          </button>
        </div>
      </header>

      {/* Main layout */}
      <main className="main">
        {/* 3-D canvas fills the background */}
        <div className="canvas-wrap">
          <CarScene colors={colors} parts={parts} generation={generation} />
        </div>

        {/* Slide-in customiser sidebar */}
        <div className={`sidebar-wrap${sidebarOpen ? ' visible' : ''}`}>
          <Sidebar
            generation={generation}
            parts={parts}
            setParts={setParts}
            colors={colors}
            setColors={setColors}
            matchRoof={matchRoof}
            setMatchRoof={setMatchRoof}
            matchMirrors={matchMirrors}
            setMatchMirrors={setMatchMirrors}
          />
        </div>
      </main>
    </div>
  )
}
