import { C, STEPS } from '../constants/theme';

export default function Header({ step, setStep, activeCount, personas, onReset }) {
  return (
    <div style={{ background: C.navy, borderBottom: `3px solid ${C.gold}` }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 26px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '13px 0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 32, height: 32, borderRadius: 7, background: C.gold,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <i className="ti ti-users" style={{ fontSize: 17, color: C.navy }} aria-hidden="true" />
            </div>
            <div>
              <p style={{ margin: 0, color: '#fff', fontSize: 16, fontWeight: 700, fontFamily: 'Georgia,serif', letterSpacing: '-0.01em' }}>
                ReaderPulse
              </p>
              <p style={{
                margin: 0, color: 'rgba(255,255,255,0.38)', fontSize: 9,
                letterSpacing: '0.08em', textTransform: 'uppercase', fontFamily: 'sans-serif',
              }}>
                AI Audience Intelligence
              </p>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 7, alignItems: 'center' }}>
            {personas.length > 0 && (
              <button
                onClick={onReset}
                style={{
                  background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)',
                  color: 'rgba(255,255,255,0.6)', borderRadius: 7,
                  padding: '5px 11px', cursor: 'pointer', fontSize: 11, fontFamily: 'sans-serif',
                }}
              >
                <i className="ti ti-refresh" style={{ marginRight: 4 }} aria-hidden="true" />New
              </button>
            )}
            <div style={{
              background: 'rgba(200,136,10,0.1)', border: '1px solid rgba(200,136,10,0.22)',
              borderRadius: 7, padding: '5px 10px', fontSize: 10, color: C.gold, fontFamily: 'sans-serif',
            }}>
              <i className="ti ti-plug" style={{ marginRight: 3 }} aria-hidden="true" />
              {activeCount} connected
            </div>
          </div>
        </div>

        <div style={{ display: 'flex' }}>
          {STEPS.map((s, i) => (
            <button
              key={i}
              onClick={() => { if (i < step || personas.length > 0) setStep(i); }}
              style={{
                padding: '8px 15px', background: 'none', border: 'none',
                borderBottom: step === i ? `3px solid ${C.gold}` : '3px solid transparent',
                color: step === i ? C.gold : i < step ? 'rgba(255,255,255,0.5)' : 'rgba(255,255,255,0.22)',
                fontSize: 11, fontFamily: 'sans-serif', fontWeight: step === i ? 700 : 400,
                cursor: i <= step || personas.length > 0 ? 'pointer' : 'default',
                display: 'flex', alignItems: 'center', gap: 5,
              }}
            >
              <span style={{
                width: 16, height: 16, borderRadius: '50%', fontSize: 9, fontWeight: 700,
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                background: step === i ? C.gold : i < step ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.07)',
                color: step === i ? C.navy : 'inherit',
              }}>{i + 1}</span>
              {s}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
