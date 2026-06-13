export default function RadioGroup({ name, options, value, onChange, error }) {
  return (
    <div>
      <div className="grid grid-cols-2 gap-2">
        {options.map(opt => {
          const optVal = typeof opt === 'string' ? opt : opt.value
          const optLabel = typeof opt === 'string' ? opt : opt.label
          const checked = value === optVal
          return (
            <label key={optVal}
              className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border cursor-pointer transition-all text-sm font-medium select-none
                ${checked
                  ? 'border-primary bg-primary-light text-navy'
                  : 'border-borderClr bg-white text-slate hover:border-primary hover:bg-primary-light'}`}>
              <input type="radio" name={name} value={optVal} checked={checked}
                onChange={() => onChange(optVal)} className="hidden" />
              <span className={`w-4 h-4 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-colors
                ${checked ? 'border-primary bg-primary' : 'border-borderClr'}`}>
                {checked && <span className="w-1.5 h-1.5 rounded-full bg-white block" />}
              </span>
              <span className="leading-tight">{optLabel}</span>
            </label>
          )
        })}
      </div>
      {error && <p className="text-danger text-xs mt-1">{error}</p>}
    </div>
  )
}
