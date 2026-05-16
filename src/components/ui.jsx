import { C } from '../constants/theme';

export function Tag({ t }) {
  return (
    <span style={{
      background: C.lightGold,
      border: '1px solid #E0D0A0',
      borderRadius: 20,
      padding: '3px 10px',
      fontSize: 11,
      color: C.navy,
      fontFamily: 'sans-serif',
      whiteSpace: 'nowrap',
    }}>
      {t}
    </span>
  );
}

export function Lbl({ s }) {
  return (
    <p style={{
      margin: '0 0 3px',
      fontSize: 9,
      fontWeight: 700,
      color: '#bbb',
      textTransform: 'uppercase',
      letterSpacing: '0.07em',
      fontFamily: 'sans-serif',
    }}>
      {s}
    </p>
  );
}

export function NavBtn({ onClick, children, primary }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: '10px 22px',
        borderRadius: 9,
        border: primary ? 'none' : `1.5px solid ${C.border}`,
        background: primary ? C.navy : C.white,
        color: primary ? C.white : C.slate,
        cursor: 'pointer',
        fontSize: 13,
        fontWeight: primary ? 700 : 400,
        fontFamily: 'sans-serif',
      }}
    >
      {children}
    </button>
  );
}
