import { GENERATIONS } from '../data/generations'

export default function GenerationPicker({ current, onChange }) {
  return (
    <div className="gen-picker">
      {Object.values(GENERATIONS).map((gen) => (
        <button
          key={gen.id}
          className={`gen-btn${current === gen.id ? ' active' : ''}`}
          onClick={() => onChange(gen.id)}
        >
          <span className="gen-label">{gen.label}</span>
          <span className="gen-years">{gen.years}</span>
        </button>
      ))}
    </div>
  )
}
