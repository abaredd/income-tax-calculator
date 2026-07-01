import { C } from '../utils/theme';

const s = { maxWidth: 760, margin: '0 auto', padding: '30px 16px' };
const h1 = { fontSize: 24, fontWeight: 800, marginBottom: 6, background: `linear-gradient(90deg, ${C.accent1}, ${C.accent2})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' };
const h2 = { fontSize: 16, fontWeight: 700, color: C.text, marginTop: 24, marginBottom: 8 };
const p = { fontSize: 14, color: C.muted, lineHeight: 1.8, marginBottom: 12 };

export default function Disclaimer() {
  return (
    <div style={s}>
      <h1 style={h1}>Disclaimer</h1>
      <p style={{ ...p, fontSize: 12 }}>Last updated: July 2026</p>

      <div style={{ background: `${C.accent3}15`, border: `1px solid ${C.accent3}40`, borderRadius: 12, padding: 20, marginBottom: 20 }}>
        <p style={{ ...p, fontSize: 15, fontWeight: 600, color: C.accent3, marginBottom: 0 }}>
          ⚠️ This calculator is for informational and educational purposes only. It is NOT a substitute
          for professional tax advice.
        </p>
      </div>

      <h2 style={h2}>Approximate Values</h2>
      <p style={p}>
        The tax calculations provided by this tool are approximate estimates based on the tax slabs and deduction
        limits announced in the Union Budget 2025. Actual tax liability may vary based on your specific financial
        situation, employer's tax computation, applicable surcharges, and other factors not captured by this calculator.
      </p>

      <h2 style={h2}>Age Limitation</h2>
      <p style={p}>
        This calculator is designed for individuals below 60 years of age (non-senior citizens). Senior citizens
        (60-80 years) and super senior citizens (above 80 years) have different tax slabs under the Old Regime
        which are not covered by this calculator.
      </p>

      <h2 style={h2}>Not Covered</h2>
      <p style={p}>
        This calculator does not account for surcharge on high incomes (above ₹50 lakhs), capital gains tax,
        income from business/profession, Section 80G (donations), Section 80TTA/80TTB (savings account interest),
        agricultural income, or any other special provisions that may apply to your situation.
      </p>

      <h2 style={h2}>Consult a Professional</h2>
      <p style={p}>
        For accurate tax computation and filing, please consult a qualified Chartered Accountant (CA) or use
        the official Income Tax Department portal at incometax.gov.in.
      </p>

      <h2 style={h2}>No Liability</h2>
      <p style={p}>
        The creators and operators of this website shall not be held responsible for any decisions made based on
        the calculator's output, including but not limited to choosing between tax regimes, investment decisions,
        or tax filing amounts.
      </p>
    </div>
  );
}
