import { C } from '../constants/theme';
import { ALL_SOURCES } from '../constants/sources';
import { Lbl } from '../components/ui';

export default function GenerateStep({ pubName, numP, activeIds, err, onGenerate }) {
  const activeCount = activeIds.length;

  return (
    <div style={{ maxWidth: 620 }}>
      <h2 style={{ margin: '0 0 5px', color: C.navy, fontSize: 21 }}>Ready to Generate</h2>
      <p style={{ margin: '0 0 18px', color: C.slate, fontSize: 13, fontFamily: 'sans-serif' }}>
        Claude will create {numP} original personas for {pubName}.
      </p>

      {err && (
        <div style={{
          background: '#FFF5F5', border: `1.5px solid ${C.crimson}`,
          borderRadius: 9, padding: '12px 16px', marginBottom: 16,
        }}>
          <p style={{ margin: '0 0 2px', fontWeight: 700, color: C.crimson, fontSize: 13, fontFamily: 'sans-serif' }}>
            Generation error
          </p>
          <p style={{ margin: 0, color: C.crimson, fontSize: 12, fontFamily: 'sans-serif' }}>{err}</p>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 18 }}>
        <div style={{ background: C.white, border: `1.5px solid ${C.border}`, borderRadius: 10, padding: '14px 16px' }}>
          <Lbl s={`Sources (${activeCount})`} />
          {activeCount === 0
            ? <p style={{ margin: '6px 0 0', color: '#bbb', fontSize: 12, fontFamily: 'sans-serif' }}>
                Generating from focus brief alone.
              </p>
            : activeIds.map(id => ALL_SOURCES[id] && (
                <div key={id} style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 6 }}>
                  <i className={`ti ${ALL_SOURCES[id].icon}`} style={{ fontSize: 12, color: ALL_SOURCES[id].color }} aria-hidden="true" />
                  <span style={{ fontSize: 12, color: C.navy, fontFamily: 'sans-serif' }}>{ALL_SOURCES[id].label}</span>
                  <span style={{ marginLeft: 'auto', color: C.teal, fontSize: 10, fontWeight: 700, fontFamily: 'sans-serif' }}>✓</span>
                </div>
              ))
          }
        </div>
        <div style={{ background: C.white, border: `1.5px solid ${C.border}`, borderRadius: 10, padding: '14px 16px' }}>
          <Lbl s="Parameters" />
          {[['Publication', pubName], ['Personas', `${numP}`], ['Model', 'Claude Sonnet 4']].map(([k, v]) => (
            <div key={k} style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6 }}>
              <span style={{ fontSize: 11, color: '#bbb', fontFamily: 'sans-serif' }}>{k}</span>
              <span style={{ fontSize: 11, color: C.navy, fontWeight: 600, fontFamily: 'sans-serif' }}>{v}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{
        background: C.navy, borderRadius: 12, padding: '20px 24px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div>
          <p style={{ margin: '0 0 3px', color: '#fff', fontSize: 16, fontFamily: 'Georgia,serif', fontWeight: 700 }}>
            Generate {numP} Personas
          </p>
          <p style={{ margin: 0, color: 'rgba(255,255,255,0.45)', fontSize: 11, fontFamily: 'sans-serif' }}>
            ~20–40 seconds via Claude API
          </p>
        </div>
        <button
          onClick={onGenerate}
          style={{
            background: C.gold, color: C.navy, border: 'none', borderRadius: 9,
            padding: '11px 22px', cursor: 'pointer', fontSize: 13, fontWeight: 700, fontFamily: 'sans-serif',
          }}
        >
          <i className="ti ti-sparkles" style={{ marginRight: 5 }} aria-hidden="true" />
          Generate Now
        </button>
      </div>
    </div>
  );
}
