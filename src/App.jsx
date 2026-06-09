import { useState } from 'react'
import HomeScreen from './screens/HomeScreen'
import GoalSetupScreen from './screens/GoalSetupScreen'
import AutoSaveScreen from './screens/AutoSaveScreen'
import DashboardScreen from './screens/DashboardScreen'
import NudgeScreen from './screens/NudgeScreen'

export function formatINR(amount) {
  if (amount >= 10000000) return `₹${(amount/10000000).toFixed(1)}CR`
  if (amount >= 100000) return `₹${(amount/100000).toFixed(1)}L`
  if (amount >= 1000) return `₹${(amount/1000).toFixed(1)}K`
  return `₹${amount}`
}

export default function App() {
  const [screen, setScreen] = useState('home')
  const [navParams, setNavParams] = useState({})

  const [goalData, setGoalData] = useState({
    expense: 25000,
    retireAge: 45,
    corpus: 75,
    monthly: 2083,
    currentAge: 22,
  })

  const [savedAmount, setSavedAmount] = useState(0)
  const [transactions, setTransactions] = useState([])
  const [streak, setStreak] = useState(0)

  const handleNavigate = (newScreen, params = {}) => {
    setScreen(newScreen)
    setNavParams(params)
  }

  const screens = {
    home: <HomeScreen onNavigate={handleNavigate} goalData={goalData} savedAmount={savedAmount} streak={streak} />,
    goal: <GoalSetupScreen onNavigate={handleNavigate} goalData={goalData} setGoalData={setGoalData} />,
    autosave: <AutoSaveScreen onNavigate={handleNavigate} savedAmount={savedAmount} setSavedAmount={setSavedAmount} transactions={transactions} setTransactions={setTransactions} streak={streak} setStreak={setStreak} preselectedAmount={navParams?.preselectedAmount} />,
    dashboard: <DashboardScreen onNavigate={handleNavigate} goalData={goalData} savedAmount={savedAmount} transactions={transactions} streak={streak} />,
    nudge: <NudgeScreen onNavigate={handleNavigate} goalData={goalData} savedAmount={savedAmount} />,
  }

  const tabs = [
    { id: 'home', label: '01 HOME' },
    { id: 'goal', label: '02 GOAL' },
    { id: 'autosave', label: '03 AUTO-SAVE' },
    { id: 'dashboard', label: '04 DASHBOARD' },
    { id: 'nudge', label: '05 NUDGE' },
  ]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24, width: '100%' }}>
      <div style={{ display: 'flex', gap: 2, flexWrap: 'wrap', justifyContent: 'center', maxWidth: 520, padding: '0 16px' }}>
        {tabs.map(t => (
          <button key={t.id} onClick={() => handleNavigate(t.id)} style={{
            padding: '5px 12px',
            background: screen === t.id ? 'var(--accent)' : 'transparent',
            border: '1px solid',
            borderColor: screen === t.id ? 'var(--accent)' : 'var(--border-2)',
            color: screen === t.id ? '#000' : 'var(--text-2)',
            fontSize: 10,
            fontFamily: 'var(--font-mono)',
            fontWeight: 500,
            cursor: 'pointer',
            letterSpacing: '0.06em',
          }}>{t.label}</button>
        ))}
      </div>

      <div style={{
        width: 390,
        minHeight: 844,
        background: 'var(--bg)',
        border: '1px solid var(--border-2)',
        overflow: 'hidden',
        position: 'relative',
      }}>
        <StatusBar />
        {screens[screen]}
      </div>

      <span style={{
        fontSize: 10, color: 'var(--text-3)',
        fontFamily: 'var(--font-mono)', letterSpacing: '0.12em',
      }}>SMART AUTO-SAVE · FIRE GOAL TRACKER · PROTOTYPE</span>
    </div>
  )
}

function StatusBar() {
  return (
    <div style={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      padding: '14px 24px 0',
      fontSize: 11, fontWeight: 600, color: 'var(--text)',
      fontFamily: 'var(--font-mono)',
    }}>
      <span>9:41</span>
      <div style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
        <svg width="15" height="11" viewBox="0 0 15 11" fill="none">
          <rect x="0" y="4" width="3" height="7" rx="0" fill="currentColor" opacity="0.3"/>
          <rect x="4" y="2.5" width="3" height="8.5" rx="0" fill="currentColor" opacity="0.5"/>
          <rect x="8" y="1" width="3" height="10" rx="0" fill="currentColor" opacity="0.8"/>
          <rect x="12" y="0" width="3" height="11" rx="0" fill="currentColor"/>
        </svg>
        <svg width="25" height="12" viewBox="0 0 25 12" fill="none">
          <rect x="0.5" y="0.5" width="21" height="11" rx="0" stroke="currentColor" strokeOpacity="0.3"/>
          <rect x="2" y="2" width="16" height="8" rx="0" fill="currentColor"/>
          <path d="M23 4.5V7.5C23.8 7.2 24.5 6.4 24.5 6C24.5 5.6 23.8 4.8 23 4.5Z" fill="currentColor" opacity="0.3"/>
        </svg>
      </div>
    </div>
  )
}
