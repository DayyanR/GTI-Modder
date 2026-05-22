import { BODY_COLORS, RIM_COLORS, CALIPER_COLORS } from '../data/parts'

function ColorSwatch({ color, selected, onClick }) {
  return (
    <button
      className={`swatch${selected ? ' selected' : ''}`}
      style={{ '--swatch-color': color.hex }}
      onClick={() => onClick(color.hex)}
      title={color.label}
    >
      {selected && (
        <svg className="swatch-check" viewBox="0 0 10 10" fill="none">
          <polyline points="2,5 4.5,7.5 8,3" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </button>
  )
}

function ColorRow({ title, colors, selected, onSelect, children }) {
  return (
    <div className="color-row">
      <div className="color-row-header">
        <span className="color-row-title">{title}</span>
        <span className="color-selected-label" style={{ color: selected }}>
          ■ {colors.find((c) => c.hex === selected)?.label ?? 'Custom'}
        </span>
        {children}
      </div>
      <div className="swatch-grid">
        {colors.map((c) => (
          <ColorSwatch key={c.id} color={c} selected={selected === c.hex} onClick={onSelect} />
        ))}
        <label className="swatch swatch-custom" title="Custom colour">
          <input
            type="color"
            value={selected}
            onChange={(e) => onSelect(e.target.value)}
            style={{ opacity: 0, position: 'absolute', width: 0, height: 0 }}
          />
          <svg viewBox="0 0 16 16" fill="none" style={{ width: 14, height: 14 }}>
            <circle cx="8" cy="8" r="6.5" stroke="#666" strokeWidth="1" strokeDasharray="2 1.5" />
            <text x="8" y="12" textAnchor="middle" fontSize="9" fill="#666">+</text>
          </svg>
        </label>
      </div>
    </div>
  )
}

export default function ColorsPanel({ colors, onChange, matchRoof, setMatchRoof, matchMirrors, setMatchMirrors }) {
  const set = (key) => (val) => {
    const next = { ...colors, [key]: val }
    if (key === 'body') {
      if (matchRoof) next.roof = val
      if (matchMirrors) next.mirrors = val
    }
    onChange(next)
  }

  return (
    <div className="colors-panel">
      <ColorRow title="Body" colors={BODY_COLORS} selected={colors.body} onSelect={set('body')} />

      <ColorRow title="Roof" colors={BODY_COLORS} selected={colors.roof} onSelect={set('roof')}>
        <label className="match-toggle">
          <input
            type="checkbox"
            checked={matchRoof}
            onChange={(e) => {
              setMatchRoof(e.target.checked)
              if (e.target.checked) onChange({ ...colors, roof: colors.body })
            }}
          />
          <span>Match body</span>
        </label>
      </ColorRow>

      <ColorRow title="Wheels" colors={RIM_COLORS} selected={colors.rims} onSelect={set('rims')} />

      <ColorRow title="Brake Calipers" colors={CALIPER_COLORS} selected={colors.calipers} onSelect={set('calipers')} />

      <ColorRow title="Mirror Caps" colors={BODY_COLORS} selected={colors.mirrors} onSelect={set('mirrors')}>
        <label className="match-toggle">
          <input
            type="checkbox"
            checked={matchMirrors}
            onChange={(e) => {
              setMatchMirrors(e.target.checked)
              if (e.target.checked) onChange({ ...colors, mirrors: colors.body })
            }}
          />
          <span>Match body</span>
        </label>
      </ColorRow>
    </div>
  )
}
