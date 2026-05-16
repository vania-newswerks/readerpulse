import { useState } from 'react';
import { C } from '../constants/theme';

function Modal({ title, icon, iconBg, iconColor = '#fff', children }) {
  return (
    <div style={{
      position: 'fixed', inset: 0,
      background: 'rgba(15,28,49,0.7)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex: 999, padding: 20,
    }}>
      <div style={{
        background: C.white, borderRadius: 16, padding: 26,
        width: '100%', maxWidth: 440, maxHeight: '88vh', overflowY: 'auto',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 11, marginBottom: 18 }}>
          <div style={{
            width: 34, height: 34, borderRadius: 8, background: iconBg,
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
          }}>
            <i className={`ti ${icon}`} style={{ fontSize: 17, color: iconColor }} aria-hidden="true" />
          </div>
          <h3 style={{ margin: 0, color: C.navy, fontSize: 16, fontFamily: 'Georgia,serif' }}>{title}</h3>
        </div>
        {children}
      </div>
    </div>
  );
}

function ModalFoot({ onClose, onSave, showRemove, onRemove }) {
  return (
    <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
      <button onClick={onClose} style={{
        padding: '8px 16px', borderRadius: 8, border: `1.5px solid ${C.border}`,
        background: C.white, cursor: 'pointer', fontSize: 13, fontFamily: 'sans-serif',
      }}>Cancel</button>
      {showRemove && (
        <button onClick={onRemove} style={{
          padding: '8px 16px', borderRadius: 8, border: `1.5px solid ${C.crimson}`,
          color: C.crimson, background: C.white, cursor: 'pointer', fontSize: 13, fontFamily: 'sans-serif',
        }}>Remove</button>
      )}
      <button onClick={onSave} style={{
        padding: '8px 16px', borderRadius: 8, border: 'none',
        background: C.navy, color: C.white, cursor: 'pointer',
        fontSize: 13, fontWeight: 700, fontFamily: 'sans-serif',
      }}>Save & Connect</button>
    </div>
  );
}

export default function CredModal({ id, cfg, saved, onSave, onClose }) {
  const [v, setV] = useState({ ...saved });

  // File upload source
  if (id === 'survey') {
    return (
      <Modal title="Upload First-Party Data" icon="ti-upload" iconBg={C.teal}>
        <div style={{
          border: `2px dashed ${C.border}`, borderRadius: 10,
          padding: '20px 16px', textAlign: 'center',
          background: C.lightGold, marginBottom: 16,
        }}>
          <p style={{ margin: '0 0 8px', color: C.slate, fontSize: 13, fontFamily: 'sans-serif' }}>
            CSV, JSON, or XLSX — survey results, focus groups, CRM exports
          </p>
          <input type="file" accept=".csv,.json,.txt,.xlsx" />
        </div>
        <ModalFoot onClose={onClose} onSave={() => onSave({ uploaded: true })} />
      </Modal>
    );
  }

  // OAuth source — show simplified UI since OAuth handles auth
  if (cfg.authType === 'oauth') {
    return (
      <Modal title={`Connect ${cfg.label}`} icon={cfg.icon} iconBg={cfg.color}>
        <div style={{
          background: C.lightGold, borderRadius: 10, padding: '16px 18px',
          marginBottom: 16, textAlign: 'center',
        }}>
          <i className="ti ti-lock-open" style={{ fontSize: 28, color: cfg.color, marginBottom: 8, display: 'block' }} />
          <p style={{ margin: '0 0 4px', fontSize: 14, fontWeight: 600, color: C.navy, fontFamily: 'sans-serif' }}>
            Connect with OAuth
          </p>
          <p style={{ margin: 0, fontSize: 12, color: C.slate, fontFamily: 'sans-serif' }}>
            You'll be redirected to {cfg.label} to authorize read-only access.
          </p>
        </div>
        {cfg.fields.length > 0 && cfg.fields.map(f => (
          <div key={f} style={{ marginBottom: 12 }}>
            <label style={{
              display: 'block', fontSize: 10, fontWeight: 700, color: C.slate,
              marginBottom: 3, textTransform: 'uppercase', letterSpacing: '0.05em', fontFamily: 'sans-serif',
            }}>{f}</label>
            <input
              type="text"
              value={v[f] || ''}
              onChange={e => setV(x => ({ ...x, [f]: e.target.value }))}
              style={{
                width: '100%', boxSizing: 'border-box', padding: '8px 11px',
                border: `1.5px solid ${C.border}`, borderRadius: 8,
                fontSize: 13, fontFamily: 'sans-serif', background: v[f] ? '#FDFAF2' : '#fff',
              }}
            />
          </div>
        ))}
        <ModalFoot onClose={onClose} onSave={() => onSave(v)} showRemove={Object.keys(saved).length > 0} onRemove={() => onSave(null)} />
      </Modal>
    );
  }

  // API key source
  return (
    <Modal title={`Connect ${cfg.label}`} icon={cfg.icon} iconBg={cfg.color}>
      {Object.keys(saved).length > 0 && (
        <p style={{
          margin: '0 0 14px', fontSize: 11, color: C.teal, fontFamily: 'sans-serif',
          background: '#F0FAF5', padding: '7px 10px', borderRadius: 7,
        }}>
          ✓ Pre-filled from saved credentials
        </p>
      )}
      {cfg.fields.map(f => (
        <div key={f} style={{ marginBottom: 12 }}>
          <label style={{
            display: 'block', fontSize: 10, fontWeight: 700, color: C.slate,
            marginBottom: 3, textTransform: 'uppercase', letterSpacing: '0.05em', fontFamily: 'sans-serif',
          }}>{f}</label>
          <input
            type={/key|token|secret|password/i.test(f) ? 'password' : 'text'}
            value={v[f] || ''}
            onChange={e => setV(x => ({ ...x, [f]: e.target.value }))}
            style={{
              width: '100%', boxSizing: 'border-box', padding: '8px 11px',
              border: `1.5px solid ${C.border}`, borderRadius: 8,
              fontSize: 13, fontFamily: 'sans-serif', background: v[f] ? '#FDFAF2' : '#fff',
            }}
          />
        </div>
      ))}
      <p style={{
        margin: '10px 0 14px', fontSize: 11, color: '#bbb', fontFamily: 'sans-serif',
        display: 'flex', alignItems: 'center', gap: 6,
      }}>
        <i className="ti ti-lock" style={{ fontSize: 13, color: C.gold }} aria-hidden="true" />
        Credentials are stored in your browser session only
      </p>
      <ModalFoot onClose={onClose} onSave={() => onSave(v)} showRemove={Object.keys(saved).length > 0} onRemove={() => onSave(null)} />
    </Modal>
  );
}
