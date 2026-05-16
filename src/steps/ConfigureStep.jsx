import { C } from '../constants/theme';
import { Lbl, NavBtn } from '../components/ui';

export default function ConfigureStep({ pubName, setPubName, numP, setNumP, focus, setFocus, onBack, onNext }) {
  return (
    <div style={{ maxWidth: 540 }}>
      <h2 style={{ margin: '0 0 5px', color: C.navy, fontSize: 21 }}>Configure Your Analysis</h2>
      <p style={{ margin: '0 0 20px', color: C.slate, fontSize: 13, fontFamily: 'sans-serif' }}>
        The richer your focus brief, the more accurate your personas.
      </p>

      <div style={{
        background: C.white, border: `1.5px solid ${C.border}`,
        borderRadius: 13, padding: 22, marginBottom: 14,
      }}>
        <div style={{ marginBottom: 16 }}>
          <Lbl s="Publication Name" />
          <input
            value={pubName}
            onChange={e => setPubName(e.target.value)}
            style={{
              width: '100%', boxSizing: 'border-box', padding: '9px 12px',
              border: `1.5px solid ${C.border}`, borderRadius: 8,
              fontSize: 15, fontFamily: 'Georgia,serif', marginTop: 4,
            }}
          />
        </div>
        <div style={{ marginBottom: 16 }}>
          <Lbl s="Number of Personas" />
          <div style={{ display: 'flex', gap: 7, marginTop: 4 }}>
            {[2, 3, 4, 5, 6].map(n => (
              <button
                key={n}
                onClick={() => setNumP(n)}
                style={{
                  width: 40, height: 40, borderRadius: 8, fontSize: 15, cursor: 'pointer',
                  fontFamily: 'sans-serif', fontWeight: 700,
                  background: numP === n ? C.navy : C.white,
                  color: numP === n ? C.white : C.slate,
                  border: numP === n ? 'none' : `1.5px solid ${C.border}`,
                }}
              >{n}</button>
            ))}
          </div>
        </div>
        <div>
          <Lbl s="Audience Focus Brief" />
          <textarea
            value={focus}
            onChange={e => setFocus(e.target.value)}
            rows={5}
            style={{
              width: '100%', boxSizing: 'border-box', padding: '9px 12px',
              border: `1.5px solid ${C.border}`, borderRadius: 8,
              fontSize: 13, fontFamily: 'Georgia,serif', resize: 'vertical',
              lineHeight: 1.6, marginTop: 4,
            }}
          />
        </div>
      </div>

      <div style={{ display: 'flex', gap: 9 }}>
        <NavBtn onClick={onBack}>← Back</NavBtn>
        <NavBtn primary onClick={onNext}>Preview & Generate →</NavBtn>
      </div>
    </div>
  );
}
