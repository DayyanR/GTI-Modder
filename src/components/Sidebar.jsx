import { useState } from 'react'
import PartsPanel from './PartsPanel'
import ColorsPanel from './ColorsPanel'
import { GENERATIONS } from '../data/generations'

export default function Sidebar({
  generation,
  parts,
  setParts,
  colors,
  setColors,
  matchRoof,
  setMatchRoof,
  matchMirrors,
  setMatchMirrors,
}) {
  const [activeTab, setActiveTab] = useState('parts')
  const gen = GENERATIONS[generation]

  return (
    <aside className="sidebar">
      {/* Generation info card */}
      <div className="gen-card">
        <div className="gen-card-header">
          <span className="gen-card-model">Golf GTI {gen.label}</span>
          <span className="gen-card-years">{gen.years}</span>
        </div>
        <div className="gen-card-stats">
          <div className="stat">
            <span className="stat-val">{gen.power}</span>
            <span className="stat-key">Power</span>
          </div>
          <div className="stat">
            <span className="stat-val">{gen.torque}</span>
            <span className="stat-key">Torque</span>
          </div>
          <div className="stat">
            <span className="stat-val">{gen.engine}</span>
            <span className="stat-key">Engine</span>
          </div>
        </div>
      </div>

      {/* Tab switcher */}
      <div className="tab-bar">
        <button
          className={`tab-btn${activeTab === 'parts' ? ' active' : ''}`}
          onClick={() => setActiveTab('parts')}
        >
          Parts
        </button>
        <button
          className={`tab-btn${activeTab === 'colors' ? ' active' : ''}`}
          onClick={() => setActiveTab('colors')}
        >
          Colours
        </button>
      </div>

      {/* Panel content */}
      <div className="panel-scroll">
        {activeTab === 'parts' ? (
          <PartsPanel parts={parts} onChange={setParts} />
        ) : (
          <ColorsPanel
            colors={colors}
            onChange={setColors}
            matchRoof={matchRoof}
            setMatchRoof={setMatchRoof}
            matchMirrors={matchMirrors}
            setMatchMirrors={setMatchMirrors}
          />
        )}
      </div>
    </aside>
  )
}
