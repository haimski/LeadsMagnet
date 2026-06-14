export default function RadioGroup({ name, options, value, onChange, error }) {
  return (
    <div>
      <div className="flex flex-col gap-2.5">
        {options.map(opt => {
          const optVal = typeof opt === 'string' ? opt : opt.value
          const optLabel = typeof opt === 'string' ? opt : opt.label
          const checked = value === optVal
          return (
            <label key={optVal}
              className={`flex items-center justify-between px-4 py-3.5 rounded-xl border-2 cursor-pointer transition-all text-sm font-medium select-none
                ${checked
                  ? 'border-primary bg-white text-navy shadow-card'
                  : 'border-borderClr bg-white text-navy hover:border-primary/50 hover:shadow-sm'}`}>
              <input type="radio" name={name} value={optVal} checked={checked}
                onChange={() => onChange(optVal)} className="hidden" />
              <span className="leading-tight">{optLabel}</span>
              <span className={`w-6 h-6 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-all
                ${checked ? 'border-primary bg-primary' : 'border-borderClr'}`}>
                {checked && (
                  <svg viewBox="0 0 12 10" className="w-3 h-3 fill-white">
                    <path d="M1 5l3.5 3.5L11 1" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                )}
              </span>
            </label>
          )
        })}
      </div>
      {error && <p className="text-danger text-xs mt-1.5">{error}</p>}
    </div>
  )
}
