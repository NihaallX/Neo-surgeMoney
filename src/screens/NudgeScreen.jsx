import { BottomNav } from './HomeScreen'

export default function NudgeScreen({ onNavigate, goalData, savedAmount }) {
  const nudges = [
    { num: '01', tag: 'STREAK', title: 'KEEP IT ALIVE', body: '4-day saving streak. One more day and you unlock Consistent Saver.', cta: 'SAVE ₹500 NOW', color: 'var(--accent)', preselectedAmount: 500 },
    { num: '02', tag: 'OVERSPEND', title: 'FOOD SPEND UP', body: '₹3,200 on food this week — ₹400 above average. Redirect it instead.', cta: 'SAVE ₹400 INSTEAD', color: 'var(--red)', preselectedAmount: 400 },
    { num: '03', tag: 'MILESTONE', title: '1% CLOSER', body: savedAmount > 0 ? `Portfolio crossed ₹${savedAmount.toLocaleString('en-IN')}. Keep going.` : 'Make your first save to unlock insights.', cta: 'SEE TRAJECTORY', color: 'var(--green)' },
  ]

  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '16px 24px', borderBottom: '1px solid var(--border)',
      }}>
        <span style={{ fontFamily: 'var(--font-display)', fontSize: 16, letterSpacing: '0.04em' }}>INSIGHTS</span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-2)' }}>THIS WEEK</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', borderBottom: '1px solid var(--border)' }}>
        {[
          { label: 'SAVED', value: '₹1,200', color: 'var(--green)' },
          { label: 'SPENT', value: '₹18.4K', color: 'var(--red)' },
          { label: 'NO-SPEND', value: '3 DAYS', color: 'var(--text)' },
        ].map(({ label, value, color }, i) => (
          <div key={label} style={{
            padding: '18px 14px', textAlign: 'center',
            borderRight: i < 2 ? '1px solid var(--border)' : 'none',
          }}>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: 8, color: 'var(--text-2)', letterSpacing: '0.1em', marginBottom: 8 }}>{label}</p>
            <p style={{ fontFamily: 'var(--font-display)', fontSize: 20, color }}>{value}</p>
          </div>
        ))}
      </div>

      {nudges.map(({ num, tag, title, body, cta, color, preselectedAmount }, i) => (
        <div key={num} style={{ padding: '20px 24px', borderBottom: '1px solid var(--border)', borderLeft: `2px solid ${color}` }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
            <div>
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--text-3)', letterSpacing: '0.1em', marginBottom: 4 }}>{num} · {tag}</p>
              <p style={{ fontFamily: 'var(--font-display)', fontSize: 24, color, letterSpacing: '0.02em' }}>{title}</p>
            </div>
          </div>
          <p style={{ fontSize: 12, color: 'var(--text-2)', lineHeight: 1.7, marginBottom: 14 }}>{body}</p>
          <button onClick={() => onNavigate('autosave', preselectedAmount ? { preselectedAmount } : {})} style={{
            background: 'none', border: `1px solid ${color}`,
            color, fontFamily: 'var(--font-mono)', fontSize: 9,
            padding: '8px 14px', cursor: 'pointer', letterSpacing: '0.1em',
            display: 'flex', gap: 8, alignItems: 'center',
          }}>
            <span>{cta}</span><span>→</span>
          </button>
        </div>
      ))}

      <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border)' }}>
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--text-2)', letterSpacing: '0.1em', marginBottom: 16 }}>SPEND BREAKDOWN</p>
        {[
          { cat: 'FOOD', pct: 34, amt: '₹6,240', color: 'var(--red)' },
          { cat: 'TRANSPORT', pct: 18, amt: '₹3,312', color: 'var(--text-2)' },
          { cat: 'ENTERTAINMENT', pct: 12, amt: '₹2,208', color: 'var(--text-2)' },
          { cat: 'SAVINGS', pct: 7, amt: '₹1,200', color: 'var(--green)' },
        ].map(({ cat, pct, amt, color }) => (
          <div key={cat} style={{ marginBottom: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--text-2)', letterSpacing: '0.08em' }}>{cat}</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color }}>{amt}</span>
            </div>
            <div style={{ height: 2, background: 'var(--bg-3)' }}>
              <div style={{ height: '100%', width: `${pct}%`, background: color }} />
            </div>
          </div>
        ))}
      </div>

      <BottomNav active="nudge" onNavigate={onNavigate} />
    </div>
  )
}
