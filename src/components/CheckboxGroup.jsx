export default function CheckboxGroup({ options, values, onChange }) {
  const toggle = (val) => {
    if (values.includes(val)) onChange(values.filter(v => v !== val))
    else onChange([...values, val])
  }
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
      {options.map(opt => {
        const checked = values.includes(opt)
        return (
          <label key={opt}
            className={`flex items-center justify-between px-4 py-3 rounded-xl border-2 cursor-pointer transition-all text-sm font-medium select-none
              ${checked
                ? 'border-primary bg-white text-navy shadow-card'
                : 'border-borderClr bg-white text-navy hover:border-primary/50 hover:shadow-sm'}`}>
            <input type="checkbox" checked={checked} onChange={() => toggle(opt)} className="hidden" />
            <span className="leading-tight">{opt}</span>
            <span className={`w-5 h-5 rounded border-2 flex-shrink-0 flex items-center justify-center transition-all
              ${checked ? 'border-primary bg-primary' : 'border-borderClr'}`}>
              {checked && (
                <svg viewBox="0 0 12 10" className="w-3 h-3">
                  <path d="M1 5l3.5 3.5L11 1" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </span>
          </label>
        )
      })}
    </div>
  )
}
