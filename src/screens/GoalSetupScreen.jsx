import { useState } from 'react'

export default function GoalSetupScreen({ onNavigate, goalData, setGoalData }) {
  const [expenseStr, setExpenseStr] = useState(String(goalData.expense))
  const [currentAge, setCurrentAge] = useState(goalData.currentAge)
  const [retireAge, setRetireAge] = useState(goalData.retireAge)
  const expenseNum = parseInt(expenseStr, 10) || 0
  const yearsToFIRE = retireAge - currentAge
  const corpus = Math.round((expenseNum * 12 * 25) / 100000)
  const monthly = Math.round((corpus * 100000) / (yearsToFIRE * 12))

  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '16px 24px', borderBottom: '1px solid var(--border)',
      }}>
        <button onClick={() => onNavigate('home')} style={{
          background: 'none', border: 'none', color: 'var(--text-2)',
          fontFamily: 'var(--font-mono)', fontSize: 10, cursor: 'pointer',
          letterSpacing: '0.08em',
        }}>← BACK</button>
        <div style={{ display: 'flex', gap: 3 }}>
          {[1,2,3].map(i => (
            <div key={i} style={{
              width: i === 1 ? 24 : 8, height: 2,
              background: i === 1 ? 'var(--accent)' : 'var(--bg-3)',
            }} />
          ))}
        </div>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-2)' }}>01 / 03</span>
      </div>

      <div style={{ padding: '32px 24px 0', borderBottom: '1px solid var(--border)' }}>
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-2)', letterSpacing: '0.12em', marginBottom: 8 }}>DEFINE YOUR GOAL</p>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 60, lineHeight: 0.9, marginBottom: 32 }}>
          SET YOUR<br/>FIRE GOAL
        </h1>
      </div>

      <div style={{ padding: '28px 24px', borderBottom: '1px solid var(--border)' }}>
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--text-2)', letterSpacing: '0.1em', marginBottom: 12 }}>MONTHLY EXPENSES TODAY</p>
        <div style={{
          display: 'flex', alignItems: 'baseline', gap: 6,
          borderBottom: '1px solid var(--border-2)', paddingBottom: 12,
        }}>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: 28, color: 'var(--text-2)' }}>₹</span>
          <input
            type="text" inputMode="numeric" value={expenseStr}
            onChange={e => {
              const val = e.target.value.replace(/[^0-9]/g, '')
              setExpenseStr(val)
            }}
            style={{
              background: 'none', border: 'none', outline: 'none',
              fontFamily: 'var(--font-display)', fontSize: 52,
              color: 'var(--text)', width: '100%', letterSpacing: '0.02em',
            }}
          />
        </div>
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--text-3)', marginTop: 8 }}>INCLUDE RENT · FOOD · SUBSCRIPTIONS · TRANSPORT</p>
      </div>

      <div style={{ padding: '28px 24px', borderBottom: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 16 }}>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--text-2)', letterSpacing: '0.1em' }}>YOUR CURRENT AGE</p>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: 44, color: 'var(--text)', lineHeight: 1 }}>{currentAge}</span>
        </div>
        <input
          type="range" min="18" max="40" value={currentAge}
          onChange={e => setCurrentAge(Number(e.target.value))}
          style={{ width: '100%', marginBottom: 8 }}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 8, color: 'var(--text-3)' }}>18 — YOUNG</span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 8, color: 'var(--text-3)' }}>40 — LATE START</span>
        </div>
      </div>

      <div style={{ padding: '28px 24px', borderBottom: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 16 }}>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--text-2)', letterSpacing: '0.1em' }}>TARGET RETIREMENT AGE</p>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: 44, color: 'var(--accent)', lineHeight: 1 }}>{retireAge}</span>
        </div>
        <input
          type="range" min="35" max="60" value={retireAge}
          onChange={e => setRetireAge(Number(e.target.value))}
          style={{ width: '100%', marginBottom: 8 }}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 8, color: 'var(--text-3)' }}>35 — EARLY</span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 8, color: 'var(--text-3)' }}>60 — STANDARD</span>
        </div>
      </div>

      <div style={{ borderBottom: '1px solid var(--border)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
          <div style={{ padding: '20px', borderRight: '1px solid var(--border)' }}>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--text-2)', letterSpacing: '0.08em', marginBottom: 10 }}>CORPUS NEEDED</p>
            <p style={{ fontFamily: 'var(--font-display)', fontSize: 32, color: 'var(--accent)' }}>₹{corpus}L</p>
          </div>
          <div style={{ padding: '20px' }}>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--text-2)', letterSpacing: '0.08em', marginBottom: 10 }}>SAVE MONTHLY</p>
            <p style={{ fontFamily: 'var(--font-display)', fontSize: 32, color: 'var(--green)' }}>₹{Math.round(monthly/100)*100}</p>
          </div>
        </div>
        <div style={{ padding: '12px 20px', borderTop: '1px solid var(--border)', background: 'var(--bg-1)' }}>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--text-2)', letterSpacing: '0.06em' }}>
            {yearsToFIRE} YEARS FROM NOW · BASED ON 25× ANNUAL EXPENSES (4% SWR)
          </p>
        </div>
      </div>

      <div style={{ padding: '24px' }}>
        <button onClick={() => {
          setGoalData({ ...goalData, expense: expenseNum, currentAge, retireAge, corpus, monthly })
          onNavigate('autosave')
        }} style={{
          width: '100%', padding: '18px',
          background: 'var(--accent)', border: 'none',
          color: '#000', fontSize: 13,
          fontFamily: 'var(--font-mono)', fontWeight: 500,
          cursor: 'pointer', letterSpacing: '0.1em',
          display: 'flex', justifyContent: 'space-between',
        }}>
          <span>THIS LOOKS RIGHT</span>
          <span>→</span>
        </button>
      </div>
    </div>
  )
}
