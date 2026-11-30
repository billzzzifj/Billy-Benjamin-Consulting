const fs = require('fs');
const path = require('path');

const recipient = 'rog3167@gmail.com';
const subject = 'live 60 FPS slab deflection caliper & storefront built for Signal Woodworks';
const body = `Hey Chris,

Read your VoyageATL feature and genuinely respect how you built Signal Woodworks in Atlanta combining woodworking and welded steel fabrication.

I noticed signalwoodworks.com isn't resolving online right now, leaving high-ticket dining and conference table buyers ($1,850-$5,400) with only a direct email address—so they can't check how your hidden steel C-channels prevent mid-span sag across 8-to-12-foot spans, verify room chair clearance, or configure hardwood species and steel finishes before reaching out.

I put together an interactive flagship prototype for Signal Woodworks so you can see how this looks live:

Private Preview Sandbox:
https://billy-benjamin-consulting.onrender.com/signalwoodworks

Key Mechanics Engineered:
1. Live 60 FPS Slab Span & Steel Deflection Caliper: Interactive beam simulation comparing unreinforced slabs against your flush-inlaid steel C-channel reinforcement across 60" to 144" spans and up to 800 lbs center load.
2. Dining & Conference Room Fit Calculator: Instant perimeter chair pull-out clearance gauge (36" walkaround benchmark) and seating capacity readout.
3. Atlanta Commission Drawer: Direct build configurator supporting Black Walnut, White Oak, and Ash selections, mill-scale vs powder-coat steel finishes, stamped steel maker plates, and $500-$1,250 build deposits.

If you'd like to put this live on signalwoodworks.com for your upcoming studio slots, happy to show you how we can plug it straight into your workflow.

Direct Touchpoints:
- Email: billybenjamin836@gmail.com
- LinkedIn: https://www.linkedin.com/in/billy-benjamin-b02265315
- Instagram: https://www.instagram.com/billybranddirector88/

Best,
Billy Benjamin
Founder & Principal Design Engineer
Billy Benjamin Consulting (billybenjaminconsulting.online)`;

const launchpadUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(recipient)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
fs.writeFileSync(path.resolve('scripts/signalwoodworks_launchpad_url.txt'), launchpadUrl, 'utf8');
console.log('[SUCCESS] Signal Woodworks Launchpad URL written.');
