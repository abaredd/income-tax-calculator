import { C } from '../utils/theme';

const s = { maxWidth: 760, margin: '0 auto', padding: '30px 16px' };
const h1 = { fontSize: 24, fontWeight: 800, marginBottom: 6, background: `linear-gradient(90deg, ${C.accent1}, ${C.accent2})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' };
const h2 = { fontSize: 16, fontWeight: 700, color: C.text, marginTop: 24, marginBottom: 8 };
const p = { fontSize: 14, color: C.muted, lineHeight: 1.8, marginBottom: 12 };

export default function Privacy() {
  return (
    <div style={s}>
      <h1 style={h1}>Privacy Policy</h1>
      <p style={{ ...p, fontSize: 12 }}>Last updated: July 2026</p>

      <h2 style={h2}>Information We Collect</h2>
      <p style={p}>
        TaxCalc India ("we", "our", "us") operates this website. We are committed to protecting your privacy.
        All tax calculations are performed entirely in your browser. We do not collect, store, or transmit any
        financial information, salary details, or deduction amounts you enter into the calculator.
      </p>

      <h2 style={h2}>Analytics & Cookies</h2>
      <p style={p}>
        We may use Google Analytics to understand how visitors interact with our website (pages visited, time spent,
        device type). This data is aggregated and anonymous. Google Analytics uses cookies — small text files stored
        on your device. You can opt out by adjusting your browser's cookie settings or using the
        Google Analytics Opt-out Browser Add-on.
      </p>

      <h2 style={h2}>Advertising</h2>
      <p style={p}>
        We may display advertisements through Google AdSense. Google may use cookies to serve ads based on your
        prior visits to this or other websites. You can opt out of personalized advertising by visiting
        Google's Ad Settings (adssettings.google.com).
      </p>

      <h2 style={h2}>Third-Party Links</h2>
      <p style={p}>
        Our website may contain links to third-party websites (mutual fund platforms, insurance providers, etc.).
        We are not responsible for the privacy practices of these external sites. We encourage you to read their
        privacy policies before providing any personal information.
      </p>

      <h2 style={h2}>Data Security</h2>
      <p style={p}>
        Since all calculations happen locally in your browser, your financial data never leaves your device.
        We implement standard security measures including HTTPS encryption for all pages.
      </p>

      <h2 style={h2}>Children's Privacy</h2>
      <p style={p}>
        Our service is not directed to individuals under the age of 18. We do not knowingly collect personal
        information from children.
      </p>

      <h2 style={h2}>Changes to This Policy</h2>
      <p style={p}>
        We may update this Privacy Policy from time to time. Changes will be posted on this page with an
        updated revision date.
      </p>

      <h2 style={h2}>Contact Us</h2>
      <p style={p}>
        If you have questions about this Privacy Policy, please contact us at: [your-email@example.com]
      </p>
    </div>
  );
}
