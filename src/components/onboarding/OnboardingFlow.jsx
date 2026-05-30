import { useState } from 'react'
import OnboardingScreen1 from './OnboardingScreen1.jsx'
import OnboardingScreen2 from './OnboardingScreen2.jsx'
import OnboardingScreen3 from './OnboardingScreen3.jsx'
import OnboardingScreen4 from './OnboardingScreen4.jsx'
import './onboarding.css'

const FLOW_PURPLE = '#6C5CF5'
const N150        = '#E8E8E8'

const PROGRESS = { 1: 8, 2: 33, 3: 66, 4: 100 }

/* ─── OnboardingFlow — parent shell + state ───────────────────── */
export default function OnboardingFlow({ onComplete }) {
  const [currentScreen,   setCurrentScreen]   = useState(1)
  const [contextName,     setContextName]     = useState('')
  const [selectedFolders, setSelectedFolders] = useState(['Documents', 'Design Projects'])

  const goNext = () => setCurrentScreen(s => s + 1)
  const goBack = () => setCurrentScreen(s => s - 1)

  function finish() {
    localStorage.setItem('onboardingComplete', 'true')
    onComplete()
  }

  const progress = PROGRESS[currentScreen]

  return (
    /* Fills the FloatingWindow content area — no position:fixed, no title bar */
    <div style={{
      width: '100%', height: '100%',
      display: 'flex', flexDirection: 'column',
      fontFamily: '"Segoe UI Variable", "Segoe UI", system-ui, sans-serif',
      backgroundColor: '#ffffff',
      overflow: 'hidden',
    }}>

      {/* Progress bar — 3px strip at very top */}
      <div style={{ height: 3, backgroundColor: N150, flexShrink: 0, position: 'relative' }}>
        <div style={{
          position: 'absolute', left: 0, top: 0, bottom: 0,
          width: `${progress}%`,
          backgroundColor: FLOW_PURPLE,
          transition: 'width 300ms cubic-bezier(0, 0, 0, 1)',
        }} />
      </div>

      {/* Screen content */}
      <div style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        {currentScreen === 1 && (
          <OnboardingScreen1 onNext={goNext} />
        )}
        {currentScreen === 2 && (
          <OnboardingScreen2
            contextName={contextName}
            setContextName={setContextName}
            onNext={goNext}
            onBack={goBack}
          />
        )}
        {currentScreen === 3 && (
          <OnboardingScreen3
            contextName={contextName}
            selectedFolders={selectedFolders}
            setSelectedFolders={setSelectedFolders}
            onNext={goNext}
            onBack={goBack}
          />
        )}
        {currentScreen === 4 && (
          <OnboardingScreen4
            contextName={contextName}
            selectedFolders={selectedFolders}
            onFinish={finish}
          />
        )}
      </div>
    </div>
  )
}
