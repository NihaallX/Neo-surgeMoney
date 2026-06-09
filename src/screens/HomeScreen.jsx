import { formatINR } from '../App'

export default function HomeScreen({ onNavigate, goalData, savedAmount, streak }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '16px 24px',
        borderBottom: '1px solid var(--border)',
      }}>
        <span style={{ fontFamily: 'var(--font-display)', fontSize: 18, letterSpacing: '0.04em' }}>NEO©</span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-2)', letterSpacing: '0.1em' }}>SURGE MONEY</span>
      </div>

      <div style={{ padding: '40px 24px 0', borderBottom: '1px solid var(--border)' }}>
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-2)', letterSpacing: '0.12em', marginBottom: 8 }}>APR 2026 · SAVINGS DASHBOARD</p>
        <h1 style={{
          fontFamily: 'var(--font-display)', fontSize: 80,
          lineHeight: 0.9, letterSpacing: '0.02em',
          marginBottom: 32,
        }}>
          YOUR<br/>FIRE<br/>NUMBER
        </h1>
        <div style={{ display: 'flex', justifyContent: 'flex-end', paddingBottom: 32 }}>
          <p style={{ fontSize: 13, color: 'var(--text-2)', lineHeight: 1.7, maxWidth: 200, fontFamily: 'var(--font)' }}>
            Product-oriented saving. Set your goal, auto-save small, retire on your terms.
          </p>
        </div>
      </div>

      <div style={{
        display: 'grid', gridTemplateColumns: '1fr 1fr',
        borderBottom: '1px solid var(--border)',
      }}>
        {[
          { label: 'SAVED THIS MONTH', value: formatINR(savedAmount), color: 'var(--accent)' },
          { label: 'TARGET CORPUS', value: goalData.corpus >= 100 ? `₹${(goalData.corpus/100).toFixed(1)}CR` : `₹${goalData.corpus}L`, color: 'var(--text)' },
          { label: 'MONTHS TO FIRE', value: `${Math.round((goalData.corpus * 100000 - savedAmount) / goalData.monthly)}`, color: 'var(--text)' },
          { label: 'STREAK', value: `${streak} DAYS`, color: 'var(--green)' },
        ].map(({ label, value, color }, i) => (
          <div key={label} style={{
            padding: '20px',
            borderRight: i % 2 === 0 ? '1px solid var(--border)' : 'none',
            borderBottom: i < 2 ? '1px solid var(--border)' : 'none',
          }}>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--text-2)', letterSpacing: '0.1em', marginBottom: 10 }}>{label}</p>
            <p style={{ fontFamily: 'var(--font-display)', fontSize: 28, color, letterSpacing: '0.02em' }}>{value}</p>
          </div>
        ))}
      </div>

      <div style={{ padding: '24px', borderBottom: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--text-2)', letterSpacing: '0.12em' }}>MONTHLY ACTIVITY</p>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--text-2)' }}>JAN — APR</p>
        </div>
        <div style={{ display: 'flex', gap: 6, alignItems: 'flex-end', height: 60 }}>
          {[
            { m: 'JAN', h: 30 }, { m: 'FEB', h: 45 }, { m: 'MAR', h: 38 }, { m: 'APR', h: 60 }
          ].map(({ m, h }, i) => (
            <div key={m} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
              <div style={{
                width: '100%', height: h,
                background: i === 3 ? 'var(--accent)' : 'var(--bg-3)',
              }} />
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: 8, color: i === 3 ? 'var(--accent)' : 'var(--text-3)' }}>{m}</p>
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding: '24px' }}>
        <button onClick={() => onNavigate('goal')} style={{
          width: '100%', padding: '18px',
          background: 'var(--accent)', border: 'none',
          color: '#000', fontSize: 13,
          fontFamily: 'var(--font-mono)', fontWeight: 500,
          cursor: 'pointer', letterSpacing: '0.1em',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        }}>
          <span>SET MY FIRE GOAL</span>
          <span>→</span>
        </button>
      </div>

      <BottomNav active="home" onNavigate={onNavigate} />
    </div>
  )
}

export function BottomNav({ active, onNavigate }) {
  const items = [
    { id: 'home', label: 'HOME' },
    { id: 'dashboard', label: 'GOALS' },
    { id: 'nudge', label: 'INSIGHTS' },
  ]
  return (
    <div style={{
      display: 'flex',
      borderTop: '1px solid var(--border)',
    }}>
      {items.map(({ id, label }, i) => (
        <button key={id} onClick={() => onNavigate(id)} style={{
          flex: 1, padding: '16px 8px',
          background: active === id ? 'var(--bg-2)' : 'transparent',
          border: 'none',
          borderRight: i < items.length - 1 ? '1px solid var(--border)' : 'none',
          color: active === id ? 'var(--accent)' : 'var(--text-3)',
          fontFamily: 'var(--font-mono)', fontSize: 9,
          cursor: 'pointer', letterSpacing: '0.1em',
        }}>{label}</button>
      ))}
    </div>
  )
}
