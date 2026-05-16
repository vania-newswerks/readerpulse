import { C } from '../constants/theme';

export default function SourceCard({ id, cfg, active, saved, onToggle, isOAuth }) {
  return (
    <div
      onClick={() => onToggle(id)}
      style={{
        border: active ? `2px solid ${cfg.color}` : `1.5px solid ${C.border}`,
        borderRadius: 10,
        padding: '10px 12px',
        cursor: 'pointer',
        background: active ? '#FEFCF5' : C.white,
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        gap: 10,
      }}
    >
      {active && (
        <div style={{
          position: 'absolute', top: 5, right: 6,
          background: C.teal, color: '#fff', borderRadius: 20,
          fontSize: 9, padding: '1px 6px', fontWeight: 700, fontFamily: 'sans-serif',
        }}>
          ✓
        </div>
      )}
      {!active && saved && (
        <div style={{
          position: 'absolute', top: 5, right: 6,
          background: '#6B3F1E', color: '#fff', borderRadius: 20,
          fontSize: 9, padding: '1px 6px', fontWeight: 700, fontFamily: 'sans-serif',
        }}>
          Saved
        </div>
      )}
      <div style={{
        width: 30, height: 30, borderRadius: 7,
        background: active ? cfg.color : '#EEE8DC',
        display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
      }}>
        <i className={`ti ${cfg.icon}`} style={{ fontSize: 15, color: active ? '#fff' : '#999' }} aria-hidden="true" />
      </div>
      <div>
        <p style={{ margin: 0, fontSize: 12, fontWeight: 600, color: C.navy, fontFamily: 'sans-serif', lineHeight: 1.3 }}>
          {cfg.label}
        </p>
        <p style={{ margin: 0, fontSize: 10, color: '#bbb', fontFamily: 'sans-serif' }}>
          {active ? 'Connected' : isOAuth ? 'Click to connect via OAuth' : 'Click to connect'}
        </p>
      </div>
    </div>
  );
}
