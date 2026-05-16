import { useState } from 'react';
import { C } from '../constants/theme';
import { Tag, Lbl } from './ui';
import AvatarSVG from './AvatarSVG';

export default function PersonaCard({ p }) {
  const [open, setOpen] = useState(false);
  const ac = p.colorAccent;

  return (
    <div style={{
      background: C.white, border: `1.5px solid ${C.border}`, borderRadius: 16,
      overflow: 'hidden', display: 'flex', flexDirection: 'column',
    }}>
      {/* header band */}
      <div style={{ background: ac, padding: '16px 18px 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
          <div>
            <p style={{
              margin: '0 0 1px', fontSize: 9, color: 'rgba(255,255,255,0.6)',
              textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 700, fontFamily: 'sans-serif',
            }}>{p.archetype}</p>
            <h3 style={{ margin: 0, color: '#fff', fontSize: 18, fontFamily: 'Georgia,serif' }}>{p.name}</h3>
            <p style={{ margin: '3px 0 0', color: 'rgba(255,255,255,0.75)', fontSize: 11, fontFamily: 'sans-serif' }}>
              {p.age} · {p.location}
            </p>
          </div>
          <div style={{
            background: 'rgba(0,0,0,0.22)', borderRadius: 50,
            width: 48, height: 48, display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center', flexShrink: 0,
          }}>
            <span style={{ color: '#fff', fontSize: 15, fontWeight: 800, lineHeight: 1, fontFamily: 'sans-serif' }}>
              {p.audienceShare}%
            </span>
            <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: 8, fontFamily: 'sans-serif' }}>share</span>
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <AvatarSVG seed={p.name + p.personaType} size={82} />
        </div>
      </div>

      {/* body */}
      <div style={{ padding: '14px 16px', flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '7px 12px' }}>
          {[
            ['Occupation', p.occupation],
            ['Education', p.education],
            ['Income', p.income],
            ['Reads THT', p.readingFrequency],
            ['Reaches via', p.preferredChannel],
            ['Type', p.personaType],
          ].map(([k, v]) => (
            <div key={k}>
              <Lbl s={k} />
              <p style={{ margin: 0, fontSize: 11, color: C.navy, fontWeight: 500, fontFamily: 'sans-serif', lineHeight: 1.4 }}>
                {v || '—'}
              </p>
            </div>
          ))}
        </div>

        <div>
          <Lbl s="Top Interests" />
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
            {(p.topInterests || []).map(t => <Tag key={t} t={t} />)}
          </div>
        </div>

        <div>
          <Lbl s="Discovery Path" />
          <p style={{ margin: 0, fontSize: 11, color: C.slate, fontFamily: 'sans-serif' }}>{p.discoveryPath}</p>
        </div>

        <div style={{
          background: C.lightGold, borderRadius: 8, padding: '9px 11px',
          borderLeft: `3px solid ${ac}`,
        }}>
          <Lbl s="Why They Read" />
          <p style={{ margin: 0, fontSize: 11, color: C.slate, lineHeight: 1.6, fontFamily: 'sans-serif' }}>{p.whyTheyRead}</p>
        </div>

        <div style={{ borderTop: `1px solid ${C.border}`, paddingTop: 8 }}>
          <button
            onClick={() => setOpen(!open)}
            style={{
              display: 'flex', alignItems: 'center', gap: 5,
              background: 'none', border: 'none', cursor: 'pointer', padding: 0,
              color: ac, fontSize: 10, fontWeight: 700, fontFamily: 'sans-serif',
              textTransform: 'uppercase', letterSpacing: '0.06em',
            }}
          >
            <i className={`ti ti-chevron-${open ? 'up' : 'down'}`} style={{ fontSize: 11 }} aria-hidden="true" />
            {open ? 'Hide Story' : 'Read Their Story'}
          </button>
          {open && (
            <p style={{ margin: '7px 0 0', fontSize: 11, color: C.slate, lineHeight: 1.7, fontFamily: 'sans-serif' }}>
              {p.story}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
