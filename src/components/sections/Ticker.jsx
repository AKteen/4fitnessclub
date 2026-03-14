const items = [
  'STRENGTH TRAINING', 'CARDIO', 'YOGA', 'ZUMBA',
  'CROSSFIT', 'MMA', 'PERSONAL TRAINING', 'SPIN CLASS',
  'STRENGTH TRAINING', 'CARDIO', 'YOGA', 'ZUMBA',
  'CROSSFIT', 'MMA', 'PERSONAL TRAINING', 'SPIN CLASS',
]

export default function Ticker() {
  return (
    <div style={{
      backgroundColor: '#FFE500',
      padding: '14px 0',
      overflow: 'hidden',
      whiteSpace: 'nowrap',
    }}>
      <div style={{
        display: 'inline-flex',
        animation: 'ticker 18s linear infinite',
        width: 'max-content',
      }}>
        {items.map((item, i) => (
          <div key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: '24px', padding: '0 16px' }}>
            <span style={{
              fontFamily: "'Bebas Neue', Impact, sans-serif",
              color: '#000',
              fontSize: '20px',
              letterSpacing: '0.15em',
              whiteSpace: 'nowrap',
            }}>
              {item}
            </span>
            <span style={{
              width: '6px',
              height: '6px',
              backgroundColor: '#000',
              borderRadius: '50%',
              display: 'inline-block',
              flexShrink: 0,
            }} />
          </div>
        ))}
      </div>

      <style>{`
        @keyframes ticker {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  )
}