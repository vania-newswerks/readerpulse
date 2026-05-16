import { useState } from 'react';
import { C } from '../constants/theme';
import { SOURCE_GROUPS, ALL_SOURCES } from '../constants/sources';
import SourceCard from '../components/SourceCard';
import { Tag, NavBtn } from '../components/ui';

export default function ConnectStep({ conn, onToggle, activeIds, onNext }) {
  const [grp, setGrp] = useState(Object.keys(SOURCE_GROUPS)[0]);
  const activeCount = activeIds.length;

  return (
    <div>
      <h2 style={{ margin: '0 0 6px', color: C.navy, fontSize: 21 }}>Connect Your Data Sources</h2>
      <p style={{ margin: '0 0 20px', color: C.slate, fontSize: 13, fontFamily: 'sans-serif' }}>
        Connect any sources you have. The more context, the sharper the personas. Credentials stay in this session only.
      </p>

      {/* group tabs */}
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 14 }}>
        {Object.keys(SOURCE_GROUPS).map(g => {
          const gc = Object.keys(SOURCE_GROUPS[g]).filter(id => conn[id]).length;
          return (
            <button
              key={g}
              onClick={() => setGrp(g)}
              style={{
                padding: '5px 12px', borderRadius: 20,
                border: `1.5px solid ${grp === g ? C.navy : C.border}`,
                background: grp === g ? C.navy : C.white,
                color: grp === g ? C.white : C.slate,
                fontSize: 11, fontFamily: 'sans-serif', cursor: 'pointer',
                fontWeight: grp === g ? 700 : 400,
                display: 'flex', alignItems: 'center', gap: 4,
              }}
            >
              {g}
              {gc > 0 && (
                <span style={{
                  background: C.gold, color: C.navy, borderRadius: 10,
                  fontSize: 9, padding: '0px 5px', fontWeight: 800,
                }}>{gc}</span>
              )}
            </button>
          );
        })}
      </div>

      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
        gap: 8, marginBottom: 20,
      }}>
        {Object.entries(SOURCE_GROUPS[grp]).map(([id, cfg]) => (
          <SourceCard
            key={id}
            id={id}
            cfg={cfg}
            active={!!conn[id]}
            saved={false}
            onToggle={onToggle}
            isOAuth={cfg.authType === 'oauth'}
          />
        ))}
      </div>

      <div style={{
        background: C.white, border: `1.5px solid ${C.border}`, borderRadius: 11,
        padding: '14px 18px', display: 'flex', alignItems: 'center',
        justifyContent: 'space-between', flexWrap: 'wrap', gap: 10,
      }}>
        <div>
          <p style={{ margin: '0 0 4px', fontWeight: 700, color: C.navy, fontFamily: 'sans-serif', fontSize: 13 }}>
            {activeCount > 0
              ? `${activeCount} source${activeCount !== 1 ? 's' : ''} active`
              : 'No sources connected yet — you can still generate from your focus brief'}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
            {activeIds.map(id => ALL_SOURCES[id] && <Tag key={id} t={ALL_SOURCES[id].label} />)}
          </div>
        </div>
        <NavBtn primary onClick={onNext}>
          Configure <i className="ti ti-arrow-right" style={{ marginLeft: 4 }} aria-hidden="true" />
        </NavBtn>
      </div>
    </div>
  );
}
