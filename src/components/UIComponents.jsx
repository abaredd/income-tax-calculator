import { useState } from 'react';
import { C } from '../utils/theme';
import { fmt } from '../utils/taxCalc';

export function Field({ label, value, onChange, placeholder, max, hint }) {
  return (
    <div>
      <label style={{ display: 'block', fontSize: 12, color: C.muted, marginBottom: 4, fontWeight: 500 }}>{label}</label>
      <input
        type="number"
        inputMode="numeric"
        style={{
          width: '100%', padding: '10px 12px', borderRadius: 8,
          border: `1px solid ${C.border}`, background: C.inputBg, color: C.text,
          fontSize: 15, fontWeight: 600, outline: 'none', boxSizing: 'border-box',
          transition: 'border-color 0.2s',
        }}
        value={value || ''}
        onChange={(e) => {
          const v = Number(e.target.value) || 0;
          onChange(max ? Math.min(v, max) : v);
        }}
        placeholder={placeholder || '0'}
        onFocus={(e) => (e.target.style.borderColor = C.accent1)}
        onBlur={(e) => (e.target.style.borderColor = C.border)}
      />
      {hint && <div style={{ fontSize: 11, color: C.muted, marginTop: 3 }}>{hint}</div>}
    </div>
  );
}

export function Section({ icon, title, color, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div style={{ background: C.card, borderRadius: 12, marginBottom: 8, border: `1px solid ${C.border}`, overflow: 'hidden' }}>
      <button
        style={{
          background: 'none', border: 'none', color: C.text, cursor: 'pointer',
          width: '100%', textAlign: 'left', padding: '12px 16px',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          fontSize: 14, fontWeight: 600, borderRadius: 10, borderLeft: `3px solid ${color}`,
          transition: 'background 0.15s',
        }}
        onClick={() => setOpen(!open)}
        onMouseEnter={(e) => (e.currentTarget.style.background = C.cardAlt)}
        onMouseLeave={(e) => (e.currentTarget.style.background = 'none')}
      >
        <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 18 }}>{icon}</span> {title}
        </span>
        <span style={{ fontSize: 18, transform: open ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.25s', color: C.muted }}>▾</span>
      </button>
      {open && <div style={{ padding: '4px 18px 18px' }}>{children}</div>}
    </div>
  );
}

export function SlabTable({ breakdown, accent }) {
  return (
    <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '0 3px', fontSize: 13 }}>
      <thead>
        <tr>
          <th style={{ padding: '8px 10px', textAlign: 'left', color: C.muted, fontWeight: 600, fontSize: 11, textTransform: 'uppercase', letterSpacing: 0.5 }}>Tax Slab</th>
          <th style={{ padding: '8px 10px', textAlign: 'left', color: C.muted, fontWeight: 600, fontSize: 11, textTransform: 'uppercase', letterSpacing: 0.5 }}>Rate</th>
          <th style={{ padding: '8px 10px', textAlign: 'right', color: C.muted, fontWeight: 600, fontSize: 11, textTransform: 'uppercase', letterSpacing: 0.5 }}>Slab Value</th>
          <th style={{ padding: '8px 10px', textAlign: 'right', color: C.muted, fontWeight: 600, fontSize: 11, textTransform: 'uppercase', letterSpacing: 0.5 }}>Tax</th>
        </tr>
      </thead>
      <tbody>
        {breakdown.map((r, i) => (
          <tr key={i}>
            <td style={{ padding: '8px 10px', background: C.cardAlt, borderRadius: '6px 0 0 6px', color: C.text }}>{r.label}</td>
            <td style={{ padding: '8px 10px', background: C.cardAlt, color: accent, fontWeight: 700 }}>{(r.rate * 100).toFixed(0)}%</td>
            <td style={{ padding: '8px 10px', background: C.cardAlt, textAlign: 'right' }}>{fmt(r.slabValue)}</td>
            <td style={{ padding: '8px 10px', background: C.cardAlt, borderRadius: '0 6px 6px 0', textAlign: 'right', fontWeight: 700, color: r.tax > 0 ? C.orange : C.muted }}>{fmt(r.tax)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function SummaryRow({ label, oldVal, newVal, highlight }) {
  return (
    <tr>
      <td style={{ padding: '8px 10px', background: C.cardAlt, borderRadius: '6px 0 0 6px', fontWeight: highlight ? 800 : 500, color: highlight ? C.white : C.text }}>{label}</td>
      <td style={{ padding: '8px 10px', background: C.cardAlt, textAlign: 'right', fontWeight: highlight ? 800 : 500, color: highlight ? C.accent1 : C.text }}>{fmt(oldVal)}</td>
      <td style={{ padding: '8px 10px', background: C.cardAlt, borderRadius: '0 6px 6px 0', textAlign: 'right', fontWeight: highlight ? 800 : 500, color: highlight ? C.accent2 : C.text }}>{fmt(newVal)}</td>
    </tr>
  );
}
