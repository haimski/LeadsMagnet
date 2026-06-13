import { useApp } from '../store'

export default function Toast() {
  const { toast } = useApp()
  return (
    <div className={`fixed bottom-20 left-1/2 -translate-x-1/2 bg-primary text-white px-6 py-3 rounded-full text-sm font-semibold z-[200] pointer-events-none transition-all duration-300 whitespace-nowrap
      ${toast ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
      {toast || ''}
    </div>
  )
}
