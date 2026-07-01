import { C } from '../utils/theme';

/**
 * Google AdSense Ad Slot Component
 *
 * HOW TO ACTIVATE:
 * 1. Sign up at https://adsense.google.com
 * 2. Get your publisher ID (ca-pub-XXXXXXXXXXXXXXXX)
 * 3. Add it to the <script> tag in index.html (uncomment the line)
 * 4. Create ad units in your AdSense dashboard
 * 5. Replace data-ad-client and data-ad-slot below with your values
 * 6. Remove the placeholder div and uncomment the <ins> tag
 */
export default function AdSlot({ position = 'top' }) {
  // During development / before AdSense approval, show a placeholder
  const isDevMode = true; // Set to false after AdSense is set up

  if (isDevMode) {
    return (
      <div style={{
        maxWidth: 960, margin: '8px auto', padding: '8px 12px',
        background: `${C.border}40`, borderRadius: 8,
        textAlign: 'center', fontSize: 11, color: `${C.muted}60`,
        border: `1px dashed ${C.border}`,
      }}>
        Ad Space — {position === 'top' ? 'Leaderboard (728×90)' : 'Banner (468×60)'}
      </div>
    );
  }

  // After AdSense approval, use this:
  // return (
  //   <div style={{ maxWidth: 960, margin: '8px auto', textAlign: 'center' }}>
  //     <ins className="adsbygoogle"
  //       style={{ display: 'block' }}
  //       data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
  //       data-ad-slot="XXXXXXXXXX"
  //       data-ad-format="auto"
  //       data-full-width-responsive="true"
  //     />
  //   </div>
  // );
}
