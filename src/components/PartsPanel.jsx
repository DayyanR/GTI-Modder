import { BODY_KITS, RIMS, EXHAUSTS, INTAKES } from '../data/parts'

function PartGroup({ title, options, selected, onSelect }) {
  return (
    <div className="part-group">
      <h3 className="part-group-title">{title}</h3>
      <div className="part-list">
        {options.map((opt) => (
          <button
            key={opt.id}
            className={`part-btn${selected === opt.id ? ' active' : ''}`}
            onClick={() => onSelect(opt.id)}
          >
            <span className="part-name">
              {opt.label}
              {opt.badge && <span className="part-badge">{opt.badge}</span>}
              {opt.size && <span className="part-size">{opt.size}</span>}
            </span>
            <span className="part-desc">{opt.description}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

export default function PartsPanel({ parts, onChange }) {
  const set = (key) => (val) => onChange({ ...parts, [key]: val })

  return (
    <div className="parts-panel">
      <PartGroup
        title="Body Kit"
        options={BODY_KITS}
        selected={parts.bodyKit}
        onSelect={set('bodyKit')}
      />
      <PartGroup
        title="Wheels"
        options={RIMS}
        selected={parts.rims}
        onSelect={set('rims')}
      />
      <PartGroup
        title="Exhaust"
        options={EXHAUSTS}
        selected={parts.exhaust}
        onSelect={set('exhaust')}
      />
      <PartGroup
        title="Intake"
        options={INTAKES}
        selected={parts.intake}
        onSelect={set('intake')}
      />
    </div>
  )
}
