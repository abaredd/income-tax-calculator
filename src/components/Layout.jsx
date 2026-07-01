import { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { C } from '../utils/theme';
import AdSlot from './AdSlot';

export default function Layout() {
  const { pathname } = useLocation();
  const [cookieAccepted, setCookieAccepted] = useState(
    () => typeof window !== 'undefined' && window.localStorage?.getItem('cookie_consent') === 'yes'
  );

  const acceptCookies = () => {
    window.localStorage?.setItem('cookie_consent', 'yes');
    setCookieAccepted(true);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: `linear-gradient(135deg, ${C.bg} 0%, #1a1a3e 100%)` }}>

      {/* Top Nav */}
      <nav style={{ background: C.card, borderBottom: `1px solid ${C.border}`, padding: '10px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 8, color: C.text, textDecoration: 'none', fontWeight: 800, fontSize: 18 }}>
          <span style={{ background: C.accent1, color: '#fff', width: 32, height: 32, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>₹</span>
          TaxCalc India
        </Link>
        <div style={{ display: 'flex', gap: 16, fontSize: 13 }}>
          <Link to="/" style={{ color: pathname === '/' ? C.accent1 : C.muted, fontWeight: pathname === '/' ? 700 : 400 }}>Calculator</Link>
          <Link to="/disclaimer" style={{ color: pathname === '/disclaimer' ? C.accent1 : C.muted, fontWeight: pathname === '/disclaimer' ? 700 : 400 }}>Disclaimer</Link>
          <Link to="/privacy" style={{ color: pathname === '/privacy' ? C.accent1 : C.muted, fontWeight: pathname === '/privacy' ? 700 : 400 }}>Privacy</Link>
          <Link to="/terms" style={{ color: pathname === '/terms' ? C.accent1 : C.muted, fontWeight: pathname === '/terms' ? 700 : 400 }}>Terms</Link>
        </div>
      </nav>

      {/* Top Ad Slot */}
      <AdSlot position="top" />

      {/* Main Content */}
      <main style={{ flex: 1, padding: '0 12px' }}>
        <Outlet />
      </main>

      {/* Bottom Ad Slot */}
      <AdSlot position="bottom" />

      {/* Footer */}
      <footer style={{ background: C.card, borderTop: `1px solid ${C.border}`, padding: '24px 20px', textAlign: 'center' }}>
        <div style={{ maxWidth: 960, margin: '0 auto' }}>
          <div style={{ fontSize: 13, color: C.muted, marginBottom: 8 }}>
            <Link to="/" style={{ color: C.muted, marginRight: 16 }}>Calculator</Link>
            <Link to="/disclaimer" style={{ color: C.muted, marginRight: 16 }}>Disclaimer</Link>
            <Link to="/privacy" style={{ color: C.muted, marginRight: 16 }}>Privacy Policy</Link>
            <Link to="/terms" style={{ color: C.muted }}>Terms of Use</Link>
          </div>
          <p style={{ fontSize: 11, color: C.muted, lineHeight: 1.8 }}>
            © {new Date().getFullYear()} TaxCalc India. For informational purposes only. Not professional tax advice.<br />
            Consult a qualified Chartered Accountant for personalized tax planning.
          </p>
        </div>
      </footer>

      {/* Cookie Consent Banner */}
      {!cookieAccepted && (
        <div style={{
          position: 'fixed', bottom: 0, left: 0, right: 0, background: C.card, borderTop: `2px solid ${C.accent1}`,
          padding: '14px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          flexWrap: 'wrap', gap: 10, zIndex: 9999,
        }}>
          <p style={{ fontSize: 13, color: C.muted, flex: 1, minWidth: 200 }}>
            We use cookies to improve your experience and show relevant ads. By continuing, you agree to our{' '}
            <Link to="/privacy" style={{ color: C.accent1 }}>Privacy Policy</Link>.
          </p>
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={acceptCookies} style={{
              background: C.accent1, color: '#fff', border: 'none', padding: '8px 20px',
              borderRadius: 6, fontWeight: 600, fontSize: 13, cursor: 'pointer',
            }}>Accept All</button>
            <button onClick={acceptCookies} style={{
              background: 'transparent', color: C.muted, border: `1px solid ${C.border}`, padding: '8px 16px',
              borderRadius: 6, fontWeight: 500, fontSize: 13, cursor: 'pointer',
            }}>Essential Only</button>
          </div>
        </div>
      )}
    </div>
  );
}
