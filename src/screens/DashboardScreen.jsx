import { BottomNav } from './HomeScreen'
import { formatINR } from '../App'

function ProgressRing({ pct }) {
  const r = 68, c = 2 * Math.PI * r
  const dash = (pct / 100) * c
  return (
    <svg width="176" height="176" viewBox="0 0 176 176">
      <circle cx="88" cy="88" r={r} fill="none" stroke="#1C1C1C" strokeWidth="2"/>
      <circle cx="88" cy="88" r={r} fill="none" stroke="#FFE500" strokeWidth="2"
        strokeDasharray={`${dash} ${c}`} strokeLinecap="butt"
        transform="rotate(-90 88 88)"
      />
      <text x="88" y="78" textAnchor="middle" fill="#FFFFFF" fontSize="36" fontFamily="Anton" letterSpacing="1">{pct}%</text>
      <text x="88" y="98" textAnchor="middle" fill="#555555" fontSize="9" fontFamily="DM Mono, monospace" letterSpacing="2">OF FIRE GOAL</text>
    </svg>
  )
}

export default function DashboardScreen({ onNavigate, goalData, savedAmount, transactions, streak }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '16px 24px', borderBottom: '1px solid var(--border)',
      }}>
        <span style={{ fontFamily: 'var(--font-display)', fontSize: 16, letterSpacing: '0.04em' }}>RETIRE AT {goalData.retireAge}</span>
        <span style={{
          fontFamily: 'var(--font-mono)', fontSize: 9, color: '#000',
          background: 'var(--accent)', padding: '3px 10px', letterSpacing: '0.08em',
        }}>ACTIVE</span>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', padding: '32px 24px', borderBottom: '1px solid var(--border)' }}>
        <ProgressRing pct={Math.min(Math.round((savedAmount / (goalData.corpus * 100000)) * 100), 100)} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', borderBottom: '1px solid var(--border)' }}>
        {[
          { label: 'SAVED', value: formatINR(savedAmount), color: 'var(--accent)' },
          { label: 'TARGET', value: `₹${goalData.corpus}L`, color: 'var(--text)' },
          { label: 'MONTHLY', value: `₹${goalData.monthly.toLocaleString('en-IN')}`, color: 'var(--green)' },
        ].map(({ label, value, color }, i) => (
          <div key={label} style={{
            padding: '18px 14px', textAlign: 'center',
            borderRight: i < 2 ? '1px solid var(--border)' : 'none',
          }}>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: 8, color: 'var(--text-2)', letterSpacing: '0.1em', marginBottom: 8 }}>{label}</p>
            <p style={{ fontFamily: 'var(--font-display)', fontSize: 22, color }}>{value}</p>
          </div>
        ))}
      </div>

      <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border)', background: 'var(--bg-1)' }}>
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--text-2)', letterSpacing: '0.1em' }}>
          AT THIS RATE → FIRE IN <span style={{ color: 'var(--accent)' }}>{goalData.retireAge - goalData.currentAge} YEARS</span> · AGE <span style={{ color: 'var(--accent)' }}>{goalData.retireAge}</span>
        </p>
      </div>

      <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--text-2)', letterSpacing: '0.1em' }}>SAVING STREAK</p>
          <p style={{ fontFamily: 'var(--font-display)', fontSize: 20, color: 'var(--accent)' }}>{streak} DAYS</p>
        </div>
        <div style={{ display: 'flex', gap: 3 }}>
          {['M','T','W','T','F','S','S'].map((d, i) => (
            <div key={i} style={{ flex: 1 }}>
              <div style={{ height: 3, background: i < streak ? 'var(--accent)' : 'var(--bg-3)', marginBottom: 6 }} />
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: 8, color: i < streak ? 'var(--accent)' : 'var(--text-3)', textAlign: 'center' }}>{d}</p>
            </div>
          ))}
        </div>
      </div>

      <div style={{ borderBottom: '1px solid var(--border)' }}>
        {transactions.length > 0 ? transactions.map(({ date, type, amt }, i) => (
          <div key={i} style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            padding: '14px 24px',
            borderBottom: i < transactions.length - 1 ? '1px solid var(--border)' : 'none',
          }}>
            <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--text-3)', minWidth: 48 }}>{date}</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-2)', letterSpacing: '0.06em' }}>{type}</span>
            </div>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 16, color: 'var(--green)' }}>{amt}</span>
          </div>
        )) : (
          <div style={{ padding: '14px 24px', textAlign: 'center' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-3)' }}>No transactions yet</span>
          </div>
        )}
      </div>

      <div style={{ padding: '20px 24px' }}>
        <button onClick={() => onNavigate('nudge')} style={{
          width: '100%', padding: '16px',
          background: 'none', border: '1px solid var(--border-2)',
          color: 'var(--text-2)', fontSize: 12,
          fontFamily: 'var(--font-mono)', cursor: 'pointer',
          letterSpacing: '0.1em',
          display: 'flex', justifyContent: 'space-between',
        }}>
          <span>VIEW SPENDING INSIGHTS</span>
          <span>→</span>
        </button>
      </div>

      <BottomNav active="dashboard" onNavigate={onNavigate} />
    </div>
  )
}
