const fs = require('fs');
const path = require('path');

const recipient = 'Info@beckwatchco.com';
const subject = 'live 60 FPS carved dial loupe & studio storefront built for Beck Watch Co.';
const body = `Hey Carlos,

Genuinely admire what you're building with Beck Watch Co. in Texas—especially milling and hand-carving the Ordine numerals and sector geometry straight out of solid metal blanks rather than gluing on applied markers.

I noticed beckwatchco.com is currently timing out / offline, which creates friction for collectors evaluating a $2,800 mechanical piece—especially when they can't inspect your 0.45mm dial trench relief, verify your 5-position Sellita SW200-1 regulation tolerances (-1/+3 s/day), or check 39mm lug-to-lug fit on their wrist before putting down a deposit.

I went ahead and built a working interactive flagship prototype for Beck Watch Co. so you can see how this looks live:

Private Preview Sandbox:
https://billy-benjamin-consulting.onrender.com/beckwatch

Key Mechanics Engineered:
1. Live 60 FPS Multi-Stage Carved Dial & Brass Reveal Caliper: Real-time 4 Hz (28,800 vph) sweeping dial canvas toggling Raw Steel, Instrument Black, and Porcelain Matte with grazing studio light angle controls and a 20x jeweler's loupe.
2. Sellita SW200-1 Timegrapher & 39mm Wrist-Span Caliper: Live beat-trace comparison showing Beck studio regulation vs factory tolerances, paired with a lug-to-lug (46.5mm) wrist circumference ratio calculator.
3. Texas Studio Allocation Drawer: Direct reservation suite supporting $750 build deposits or full $2,800 allocations, Horween Shell Cordovan vs steel bracelet selection, and 16-character caseback engraving.

If you'd like to put this live on beckwatchco.com for your next Ordine batch release, happy to walk through how we can plug it straight into your stack.

Direct Touchpoints:
- Email: billybenjamin836@gmail.com
- LinkedIn: https://www.linkedin.com/in/billy-benjamin-b02265315
- Instagram: https://www.instagram.com/billybranddirector88/

Best,
Billy Benjamin
Founder & Principal Design Engineer
Billy Benjamin Consulting (billybenjaminconsulting.online)`;

const launchpadUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(recipient)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
fs.writeFileSync(path.resolve('scripts/beckwatch_launchpad_url.txt'), launchpadUrl, 'utf8');
console.log('[SUCCESS] Beck Watch Launchpad URL written.');
