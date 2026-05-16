import { useState } from 'react';
import { C } from '../constants/theme';
import PersonaCard from '../components/PersonaCard';

export default function ReviewStep({ personas, pubName }) {
  const [tab, setTab] = useState('cards');

  return (
    <div>
      <div style={{
        display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between',
        marginBottom: 18, flexWrap: 'wrap', gap: 10,
      }}>
        <div>
          <h2 style={{ margin: '0 0 3px', color: C.navy, fontSize: 21 }}>{personas.length} Audience Personas</h2>
          <p style={{ margin: 0, color: C.slate, fontSize: 12, fontFamily: 'sans-serif' }}>
            {pubName} · {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
          </p>
        </div>
        <div style={{ display: 'flex', gap: 7 }}>
          <div style={{
            display: 'flex', background: C.white,
            border: `1.5px solid ${C.border}`, borderRadius: 7, overflow: 'hidden',
          }}>
            {['cards', 'table'].map(t => (
              <button
                key={t}
                onClick={() => setTab(t)}
                style={{
                  padding: '6px 12px', border: 'none', cursor: 'pointer',
                  fontSize: 11, fontFamily: 'sans-serif',
                  background: tab === t ? C.navy : 'transparent',
                  color: tab === t ? C.white : C.slate,
                }}
              >{t === 'cards' ? 'Cards' : 'Table'}</button>
            ))}
          </div>
        </div>
      </div>

      {tab === 'cards' && (
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 14,
        }}>
          {personas.map(p => <PersonaCard key={p.id} p={p} />)}
        </div>
      )}

      {tab === 'table' && (
        <div style={{
          background: C.white, border: `1.5px solid ${C.border}`,
          borderRadius: 11, overflow: 'auto',
        }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: 'sans-serif', fontSize: 11 }}>
            <thead>
              <tr style={{ background: C.navy }}>
                {['Archetype', 'Name', 'Age / Location', 'Type', 'Income', 'Channel', 'Share'].map(h => (
                  <th key={h} style={{
                    padding: '9px 12px', color: 'rgba(255,255,255,0.55)', fontWeight: 600,
                    textAlign: 'left', fontSize: 9, textTransform: 'uppercase',
                    letterSpacing: '0.05em', whiteSpace: 'nowrap',
                  }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {personas.map((p, i) => (
                <tr key={p.id} style={{
                  background: i % 2 === 0 ? C.white : C.lightGold,
                  borderBottom: `1px solid ${C.border}`,
                }}>
                  <td style={{ padding: '9px 12px' }}>
                    <span style={{
                      background: p.colorAccent, color: '#fff', borderRadius: 20,
                      padding: '2px 8px', fontSize: 9, fontWeight: 700, whiteSpace: 'nowrap',
                    }}>{p.archetype}</span>
                  </td>
                  <td style={{ padding: '9px 12px', fontWeight: 600, color: C.navy, whiteSpace: 'nowrap' }}>{p.name}</td>
                  <td style={{ padding: '9px 12px', color: C.slate }}>{p.age} · {p.location}</td>
                  <td style={{ padding: '9px 12px', color: C.slate }}>{p.personaType}</td>
                  <td style={{ padding: '9px 12px', color: C.slate, whiteSpace: 'nowrap' }}>{p.income}</td>
                  <td style={{ padding: '9px 12px', color: C.slate }}>{p.preferredChannel}</td>
                  <td style={{ padding: '9px 12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                      <div style={{ width: 46, height: 4, background: '#EEE8DC', borderRadius: 10, overflow: 'hidden' }}>
                        <div style={{ height: '100%', width: `${p.audienceShare}%`, background: p.colorAccent, borderRadius: 10 }} />
                      </div>
                      <span style={{ fontWeight: 700, color: C.navy }}>{p.audienceShare}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
