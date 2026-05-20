import React from 'react';

// ── Card ───────────────────────────────────────────────────────────────────
export function Card({ children, style }) {
  return (
    <div style={{
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: 14,
      padding: '1.1rem 1.25rem',
      ...style,
    }}>{children}</div>
  );
}

// ── Section label ──────────────────────────────────────────────────────────
export function Label({ children, style }) {
  return (
    <div style={{
      fontSize: 10,
      color: 'var(--text3)',
      letterSpacing: '0.12em',
      textTransform: 'uppercase',
      fontFamily: 'var(--font-mono)',
      marginBottom: 10,
      ...style,
    }}>{children}</div>
  );
}

// ── Severity badge ─────────────────────────────────────────────────────────
const SEV = {
  P1: { bg:'rgba(239,68,68,0.15)',  color:'#ef4444', border:'rgba(239,68,68,0.3)'  },
  P2: { bg:'rgba(245,158,11,0.15)', color:'#f59e0b', border:'rgba(245,158,11,0.3)' },
  P3: { bg:'rgba(34,197,94,0.15)',  color:'#22c55e', border:'rgba(34,197,94,0.3)'  },
};
export function SevBadge({ sev, large }) {
  const s = SEV[sev] || SEV.P3;
  return (
    <span style={{
      padding: large ? '5px 16px' : '2px 9px',
      borderRadius: 20,
      fontSize: large ? 14 : 10,
      fontWeight: 600,
      fontFamily: 'var(--font-mono)',
      background: s.bg,
      color: s.color,
      border: `1px solid ${s.border}`,
    }}>{sev}</span>
  );
}

// ── Priority badge ─────────────────────────────────────────────────────────
const PRI = {
  immediate:  { bg:'rgba(239,68,68,0.12)',  color:'#ef4444'  },
  'short-term':{ bg:'rgba(245,158,11,0.12)', color:'#f59e0b' },
  monitor:    { bg:'rgba(34,197,94,0.12)',  color:'#22c55e'  },
};
export function PriBadge({ pri }) {
  const s = PRI[pri] || PRI.monitor;
  return (
    <span style={{
      padding: '2px 8px', borderRadius: 20, fontSize: 10,
      fontFamily: 'var(--font-mono)', background: s.bg, color: s.color,
      marginLeft: 8,
    }}>{pri}</span>
  );
}

// ── Avatar circle ──────────────────────────────────────────────────────────
export function Avatar({ initials, color, size = 30 }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%',
      background: color + '22', border: `1px solid ${color}55`,
      color: color, fontSize: size * 0.35, fontWeight: 600,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      flexShrink: 0,
    }}>{initials}</div>
  );
}

// ── Timeline dot ───────────────────────────────────────────────────────────
export function TlDot({ color }) {
  return <div style={{ width: 8, height: 8, borderRadius: '50%', background: color, flexShrink: 0, marginTop: 4 }} />;
}

// ── Thin button ────────────────────────────────────────────────────────────
export function Btn({ children, onClick, accent, style }) {
  const [hov, setHov] = React.useState(false);
  return (
    <button onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        padding: '7px 16px', borderRadius: 8, fontSize: 12, fontWeight: 600,
        cursor: 'pointer', transition: 'all 0.15s',
        border: accent ? '1px solid var(--accent)' : '1px solid var(--border2)',
        background: hov
          ? (accent ? 'rgba(124,106,247,0.25)' : 'var(--surface2)')
          : (accent ? 'rgba(124,106,247,0.1)' : 'transparent'),
        color: accent ? 'var(--accent2)' : 'var(--text2)',
        ...style,
      }}>{children}</button>
  );
}
