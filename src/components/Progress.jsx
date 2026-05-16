import { C } from '../constants/theme';

export default function Progress({ pct, label }) {
  return (
    <div style={{
      position: 'fixed', inset: 0,
      background: 'rgba(10,18,34,0.93)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex: 9999,
    }}>
      <div style={{ textAlign: 'center', color: '#fff', maxWidth: 300, padding: '0 24px' }}>
        <div style={{
          width: 56, height: 56, borderRadius: '50%',
          border: `3px solid rgba(200,136,10,0.2)`,
          borderTop: `3px solid ${C.gold}`,
          animation: 'spin 0.9s linear infinite',
          margin: '0 auto 20px',
        }} />
        <h3 style={{ margin: '0 0 6px', fontSize: 18, fontFamily: 'Georgia,serif' }}>Building Personas</h3>
        <p style={{
          margin: '0 0 20px', color: 'rgba(255,255,255,0.5)',
          fontSize: 12, fontFamily: 'sans-serif', minHeight: 16,
        }}>{label}</p>
        <div style={{ background: 'rgba(255,255,255,0.1)', borderRadius: 20, height: 4, overflow: 'hidden' }}>
          <div style={{
            height: '100%', width: `${pct}%`,
            background: C.gold, borderRadius: 20, transition: 'width 0.5s ease',
          }} />
        </div>
        <p style={{ margin: '7px 0 0', color: 'rgba(255,255,255,0.3)', fontSize: 10, fontFamily: 'sans-serif' }}>
          {Math.round(pct)}%
        </p>
      </div>
    </div>
  );
}
