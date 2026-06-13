import { Routes, Route } from 'react-router-dom'
import { AppProvider } from './store'
import Toast from './components/Toast'
import LandingScreen from './screens/LandingScreen'
import QuizScreen from './screens/QuizScreen'
import DashboardScreen from './screens/DashboardScreen'
import RecoScreen from './screens/RecoScreen'
import PrivacyPage from './screens/PrivacyPage'
import TermsPage from './screens/TermsPage'

export default function App() {
  return (
    <AppProvider>
      <div className="min-h-screen bg-pageBg font-assistant text-navy" dir="rtl">
        <Routes>
          <Route path="/" element={<LandingScreen />} />
          <Route path="/quiz" element={<QuizScreen />} />
          <Route path="/results" element={<DashboardScreen />} />
          <Route path="/plan" element={<RecoScreen />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
        </Routes>
        <Toast />
      </div>
    </AppProvider>
  )
}
