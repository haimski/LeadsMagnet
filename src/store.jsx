import { createContext, useContext, useState, useCallback } from 'react'

const AppCtx = createContext(null)

export function AppProvider({ children }) {
  const [leadData, setLeadData] = useState({})
  const [toast, setToast] = useState(null)

  const updateLead = useCallback((data) => {
    setLeadData(prev => ({ ...prev, ...data }))
  }, [])

  const showToast = useCallback((msg, duration = 3000) => {
    setToast(msg)
    setTimeout(() => setToast(null), duration)
  }, [])

  return (
    <AppCtx.Provider value={{ leadData, updateLead, toast, showToast }}>
      {children}
    </AppCtx.Provider>
  )
}

export const useApp = () => useContext(AppCtx)
