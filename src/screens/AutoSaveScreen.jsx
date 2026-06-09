import { useState } from 'react'

export default function AutoSaveScreen({ onNavigate, savedAmount, setSavedAmount, transactions, setTransactions, streak, setStreak, preselectedAmount }) {
  const [selected, setSelected] = useState(preselectedAmount || 1)
  const [sent, setSent] = useState(false)

  const handleSend = () => {
    setSavedAmount(prev => prev + selected)
    setTransactions(prev => [{
      date: new Date().toLocaleDateString('en-IN', { day:'2-digit', month:'short' }).toUpperCase(),
      type: 'TEST SAVE',
      amt: `+₹${selected}`
    }, ...prev])
    setStreak(prev => prev + 1)
    
    setSent(true)
    setTimeout(() => onNavigate('dashboard'), 1800)
  }

  const amounts = [1, 500, 1000, 2000]

  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '16px 24px', borderBottom: '1px solid var(--border)',
      }}>
        <button onClick={() => onNavigate('goal')} style={{
          background: 'none', border: 'none', color: 'var(--text-2)',
          fontFamily: 'var(--font-mono)', fontSize: 10, cursor: 'pointer', letterSpacing: '0.08em',
        }}>← BACK</button>
        <div style={{ display: 'flex', gap: 3 }}>
          {[1,2,3].map(i => (
            <div key={i} style={{ width: i <= 2 ? 24 : 8, height: 2, background: i <= 2 ? 'var(--accent)' : 'var(--bg-3)' }} />
          ))}
        </div>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-2)' }}>02 / 03</span>
      </div>

      {!sent ? (
        <>
          <div style={{ padding: '32px 24px 0', borderBottom: '1px solid var(--border)' }}>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-2)', letterSpacing: '0.12em', marginBottom: 8 }}>NO COMMITMENT YET</p>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 60, lineHeight: 0.9, marginBottom: 32 }}>
              START<br/>WITH<br/>₹1
            </h1>
          </div>

          <div style={{ padding: '24px', borderBottom: '1px solid var(--border)' }}>
            <p style={{ fontSize: 13, color: 'var(--text-2)', lineHeight: 1.8, fontFamily: 'var(--font)' }}>
              Before setting up auto-debit, send ₹1 to your goal. See how it works. No UPI mandate, no commitment. Just ₹1 — instant, reversible.
            </p>
          </div>

          <div style={{ padding: '24px', borderBottom: '1px solid var(--border)' }}>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--text-2)', letterSpacing: '0.1em', marginBottom: 14 }}>CHOOSE TEST AMOUNT</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 1, background: 'var(--border)' }}>
              {amounts.map(amt => (
                <button key={amt} onClick={() => setSelected(amt)} style={{
                  padding: '16px 8px',
                  background: selected === amt ? 'var(--accent)' : 'var(--bg)',
                  border: 'none', cursor: 'pointer',
                  color: selected === amt ? '#000' : 'var(--text-2)',
                  fontFamily: 'var(--font-display)', fontSize: 20,
                  letterSpacing: '0.02em',
                }}>₹{amt >= 1000 ? amt/1000+'K' : amt}</button>
              ))}
            </div>
          </div>

          <div style={{ borderBottom: '1px solid var(--border)' }}>
            {[
              ['01', 'PROVES IT WORKS', 'See the product work before any real commitment'],
              ['02', 'YOUR MONEY', 'Stays in your goal — never with us'],
              ['03', 'FULL CONTROL', 'Cancel anytime, refund in seconds'],
            ].map(([num, title, body]) => (
              <div key={num} style={{ display: 'flex', gap: 16, padding: '16px 24px', borderBottom: '1px solid var(--border)' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--text-3)', marginTop: 2, minWidth: 16 }}>{num}</span>
                <div>
                  <p style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--accent)', letterSpacing: '0.08em', marginBottom: 4 }}>{title}</p>
                  <p style={{ fontSize: 12, color: 'var(--text-2)', lineHeight: 1.6 }}>{body}</p>
                </div>
              </div>
            ))}
          </div>

          <div style={{ padding: '24px' }}>
            <button onClick={handleSend} style={{
              width: '100%', padding: '18px',
              background: 'var(--accent)', border: 'none',
              color: '#000', fontSize: 13,
              fontFamily: 'var(--font-mono)', fontWeight: 500,
              cursor: 'pointer', letterSpacing: '0.1em',
              display: 'flex', justifyContent: 'space-between',
            }}>
              <span>SEND ₹{selected} TO MY GOAL</span>
              <span>→</span>
            </button>
          </div>
        </>
      ) : (
        <div style={{ padding: '80px 24px', textAlign: 'center' }}>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--text-2)', letterSpacing: '0.12em', marginBottom: 20 }}>TRANSACTION CONFIRMED</p>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 72, color: 'var(--green)', lineHeight: 0.9, marginBottom: 24 }}>
            ₹{selected}<br/>SENT.
          </h1>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-2)', letterSpacing: '0.08em' }}>YOUR FIRE JOURNEY STARTS NOW</p>
        </div>
      )}
    </div>
  )
}
