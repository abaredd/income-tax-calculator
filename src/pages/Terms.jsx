import { C } from '../utils/theme';

const s = { maxWidth: 760, margin: '0 auto', padding: '30px 16px' };
const h1 = { fontSize: 24, fontWeight: 800, marginBottom: 6, background: `linear-gradient(90deg, ${C.accent1}, ${C.accent2})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' };
const h2 = { fontSize: 16, fontWeight: 700, color: C.text, marginTop: 24, marginBottom: 8 };
const p = { fontSize: 14, color: C.muted, lineHeight: 1.8, marginBottom: 12 };

export default function Terms() {
  return (
    <div style={s}>
      <h1 style={h1}>Terms of Use</h1>
      <p style={{ ...p, fontSize: 12 }}>Last updated: July 2026</p>

      <h2 style={h2}>Acceptance of Terms</h2>
      <p style={p}>
        By accessing and using TaxCalc India ("the website"), you agree to be bound by these Terms of Use.
        If you do not agree to these terms, please do not use the website.
      </p>

      <h2 style={h2}>Purpose & Use</h2>
      <p style={p}>
        This website provides a free income tax calculator for informational and educational purposes only.
        The calculator is designed to help Indian taxpayers estimate their tax liability under the Old and
        New Tax Regimes for FY 2025-26.
      </p>

      <h2 style={h2}>No Professional Advice</h2>
      <p style={p}>
        The information and calculations provided by this website do not constitute professional tax, financial,
        or legal advice. The results are approximate and may not reflect your exact tax liability. Always consult
        a qualified Chartered Accountant (CA) or tax professional for personalized tax planning and filing.
      </p>

      <h2 style={h2}>Accuracy</h2>
      <p style={p}>
        While we strive to keep the calculator up-to-date with the latest tax slabs, deduction limits, and rules,
        we make no warranties about the completeness, accuracy, or reliability of the calculations. Tax laws and
        regulations may change, and the calculator may not immediately reflect such changes.
      </p>

      <h2 style={h2}>Limitation of Liability</h2>
      <p style={p}>
        TaxCalc India shall not be held liable for any loss or damage arising from the use of this calculator,
        including but not limited to incorrect tax estimates, missed deductions, or penalties resulting from
        reliance on the calculator's output.
      </p>

      <h2 style={h2}>Intellectual Property</h2>
      <p style={p}>
        All content, design, and code on this website are the property of TaxCalc India and are protected by
        applicable intellectual property laws. You may not reproduce, distribute, or create derivative works
        without prior written consent.
      </p>

      <h2 style={h2}>Changes to Terms</h2>
      <p style={p}>
        We reserve the right to modify these Terms of Use at any time. Continued use of the website after
        changes constitutes acceptance of the updated terms.
      </p>

      <h2 style={h2}>Governing Law</h2>
      <p style={p}>
        These terms shall be governed by and construed in accordance with the laws of India. Any disputes
        arising from the use of this website shall be subject to the exclusive jurisdiction of the courts
        in Hyderabad, Telangana.
      </p>
    </div>
  );
}
