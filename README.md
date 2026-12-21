# KerdosIQ Portfolio Tracker

Create a modern, light-themed, static marketing landing page for "KerdosIQ" — a privacy-first investment portfolio tracker for iOS and Android.

DESIGN & AESTHETIC (LIGHT MODE ONLY):
- Clean, bright, trustworthy fintech aesthetic inspired by Stripe / Linear / Apple product pages.
- NO dark mode. Use crisp pure white (#FFFFFF) and soft off-white/slate (#F8FAFC) backgrounds, deep charcoal typography (#0F172A) for maximum readability, muted slate (#475569) for body copy, subtle hairline borders (#E2E8F0), and refined emerald green (#059669) as the primary brand accent color (with soft emerald tints #ECFDF5 for badges and highlights).
- Generous whitespace, modern sans-serif typography (Inter or Plus Jakarta Sans), soft subtle shadows on cards, and responsive mobile-first layout.
- Add smooth, subtle scroll-reveal animations where appropriate, keeping the page ultra-fast and static (no database, no authentication required on this website).

NAVIGATION BAR:
- Sticky light header with subtle blur backdrop.
- Left: Clean minimalist KerdosIQ logo mark (an upward trend/pulse line inside a rounded emerald square) + "KerdosIQ" wordmark.
- Right: Simple anchor links ("How it works", "Security", "FAQ") and a clean pill button ("Get the App" scrolling to the store badges).

MAIN LANDING PAGE SECTIONS:
1. Hero Section:
   - Small pill badge at top: "Privacy-First Portfolio Tracker"
   - Headline (bold, large): "Track every investment. Never share a password."
   - Subheadline: "KerdosIQ brings all your brokers into one clear view with AI screenshot import and health scoring—without connecting to your bank or asking for broker logins."
   - Two prominent App Store & Google Play download buttons side-by-side. Configure them as clean, store-style badges pointing to placeholder URLs (`#app-store` and `#google-play`) with a subtle "Coming Soon" label so I can easily swap in the live store links later.
   - Right side / below on mobile: A crisp, realistic iPhone-style product mockup card built with pure Tailwind CSS showing a preview of the "Portfolio Health" score (e.g., 74 / Healthy, US Exposure 65%, Tech Look-through 38%, Broad global base, 0 broker logins connected).

2. Trust & Security Banner (Why KerdosIQ is different):
   - A clean 3-column grid highlighting the core competitive advantage:
     - "Zero Broker Credentials": No API keys, no bank logins, no third-party aggregators storing your passwords.
     - "Safe From Account Hacks": Because KerdosIQ is strictly read-only, even if you lose your phone, no one can touch or move your investments.
     - "You Own Your Data": Export, review every single row before saving, or permanently delete your account anytime with one tap.

3. How It Works (3 simple steps):
   - Step 1 — Snap or Upload: Take a screenshot of your trade or holdings from Revolut, Interactive Brokers (IBKR), or E*Trade (or enter trades manually).
   - Step 2 — AI Reads, You Review: Our AI extracts ticker, quantity, price, and currency. Nothing is saved until you verify every row. The image is processed once and never stored as a broker link.
   - Step 3 — Clear Portfolio Health: Instantly see your diversification score, real company & sector look-through exposure, and currency risk across all brokers.

4. Feature Highlights (Clean Bento Grid):
   - Card 1: "Multi-Broker View" — Combine Revolut, IBKR, E*Trade and more in one unified dashboard.
   - Card 2: "Portfolio Health Score" — Simple 0–100 score explaining concentration, diversification, and US/Tech exposure in plain language.
   - Card 3: "Multi-Currency & FX Aware" — Track EUR and USD holdings accurately with exchange rate support.
   - Card 4: "10 Languages Ready" — Built for international investors with full localization.

5. FAQ Section (Clean accordion):
   - "Why doesn't KerdosIQ connect directly to my broker?" -> Explain that direct logins require storing sensitive credentials or granting third-party access. Screenshot import keeps your brokerage accounts completely isolated and safe.
   - "Is my screenshot stored?" -> Explain that the image is read once to extract trade details and is not used to access any account.
   - "Which brokers are supported?" -> Revolut, Interactive Brokers (IBKR), E*Trade, plus unlimited manual entry for any broker.
   - "How do I delete my account and data?" -> Inside the app under Account Settings → Delete Account, or by visiting our /delete-account page.

6. Bottom Call-to-Action & Footer:
   - Clean light card: "Ready for peace-of-mind portfolio tracking?" with the two App Store & Google Play buttons again.
   - Footer with copyright "© 2026 KerdosIQ. All rights reserved.", support email placeholder (`support@kerdosiq.com`), and clear links to these dedicated routes:
     - `/privacy` (Privacy Policy)
     - `/terms` (Terms of Service)
     - `/delete-account` (Account & Data Deletion)

DEDICATED LEGAL ROUTES (Required for App Store & Google Play review):
Use React Router so each of these is a real, directly accessible URL with clean editorial typography, a "Back to Home" link, and "Last updated: December 2026":
1. `/privacy` — Clear, comprehensive Privacy Policy tailored for KerdosIQ (explicitly stating: email/name collected via Google/Apple Sign-in strictly for authentication; portfolio transactions entered by the user; uploaded screenshots processed solely to extract transaction rows and not sold or used for ads; no broker passwords or banking credentials ever collected; data encrypted in transit and at rest; GDPR-compliant user rights including export and deletion; contact `support@kerdosiq.com`).
2. `/terms` — Clean Terms of Service (clarifying KerdosIQ is for informational and portfolio tracking purposes only and does NOT constitute financial or investment advice; no brokerage execution; account responsibilities; subscription terms placeholder).
3. `/delete-account` — Dedicated Account & Data Deletion instructions page (explicitly required by Google Play and Apple App Store). Clearly show:
   - Option 1: In-app instant deletion (More → Account Settings → Delete Account).
   - Option 2: Request deletion via email (`support@kerdosiq.com`) from the registered email address.
   - State clearly what is permanently deleted (account profile, email, brokers, holdings, transactions, saved targets).

Make the code super clean, semantic, and ready to push to GitHub and deploy directly on Vercel with zero backend dependencies. Ensure there is a `vercel.json` SPA rewrite rule so direct navigation to `/privacy`, `/terms`, and `/delete-account` works on Vercel without returning 404.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/99ef4320-2a46-4ab3-a94f-fbf405512a1f).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
