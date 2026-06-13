export default function CheckboxGroup({ options, values, onChange }) {
  const toggle = (val) => {
    if (values.includes(val)) onChange(values.filter(v => v !== val))
    else onChange([...values, val])
  }
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
      {options.map(opt => {
        const checked = values.includes(opt)
        return (
          <label key={opt}
            className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border cursor-pointer transition-all text-sm font-medium select-none
              ${checked
                ? 'border-primary bg-primary-light text-navy'
                : 'border-borderClr bg-white text-slate hover:border-primary hover:bg-primary-light'}`}>
            <input type="checkbox" checked={checked} onChange={() => toggle(opt)} className="hidden" />
            <span className={`w-4 h-4 rounded border-2 flex-shrink-0 flex items-center justify-center transition-colors
              ${checked ? 'border-primary bg-primary' : 'border-borderClr'}`}>
              {checked && <span className="text-white text-xs font-bold leading-none">✓</span>}
            </span>
            <span className="leading-tight">{opt}</span>
          </label>
        )
      })}
    </div>
  )
}
