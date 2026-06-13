export default function RangeSlider({ value, onChange, min = 0, max = 100, suffix = '%' }) {
  return (
    <div>
      <div className="flex justify-between items-center mb-2">
        <span className="text-xs text-slate">{min}{suffix}</span>
        <span className="text-xl font-bold text-primary">{value}{suffix}</span>
        <span className="text-xs text-slate">{max}{suffix}</span>
      </div>
      {/* scaleX(-1) flips the slider visually to RTL: thumb starts on the right (min) and moves left (max) */}
      <div style={{ transform: 'scaleX(-1)' }}>
        <input type="range" min={min} max={max} value={value}
          onChange={e => onChange(Number(e.target.value))} />
      </div>
    </div>
  )
}
