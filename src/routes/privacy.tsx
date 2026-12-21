import { createFileRoute, Link } from "@tanstack/react-router";

import { LegalPage } from "@/components/site/LegalPage";
import { SITE } from "@/lib/site";

const TITLE = "Privacy Policy — KerdosIQ";
const DESCRIPTION =
  "What KerdosIQ collects, why, and how you can export or delete it. We never collect broker passwords or banking credentials.";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PrivacyPage,
});

function SupportEmail() {
  return <a href={`mailto:${SITE.supportEmail}`}>{SITE.supportEmail}</a>;
}

function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      summary="KerdosIQ is built so that tracking your investments never requires handing over access to them. This policy explains what we collect, why, and the control you have over it."
    >
      <h2>1. Who we are</h2>
      <p>
        KerdosIQ (“KerdosIQ”, “we”, “us”) provides a portfolio tracking app for iOS and Android and
        this website. This policy covers both. If you have any question about it, contact us at{" "}
        <SupportEmail />.
      </p>

      <h2>2. Information we collect</h2>
      <h3>Account information</h3>
      <p>
        When you sign in with Google or Apple, we receive your <strong>email address</strong> and{" "}
        <strong>name</strong>. We use them strictly for authentication: to create your account,
        recognise you when you sign in, and contact you about your account.
      </p>
      <h3>Portfolio data you enter</h3>
      <p>
        We store the portfolio transactions you choose to add — for example broker names, tickers,
        quantities, prices, currencies, dates and any targets you save — so we can show your
        holdings and calculate your portfolio health.
      </p>
      <h3>Screenshots you upload</h3>
      <p>
        When you import a screenshot, it is processed <strong>solely to extract transaction rows</strong>{" "}
        (ticker, quantity, price and currency) for you to review. Nothing is saved to your portfolio
        until you confirm each row. Screenshots are not sold, are not used for advertising, and are
        never used to access any account.
      </p>

      <h2>3. What we never collect</h2>
      <ul>
        <li>Broker usernames or passwords.</li>
        <li>Banking credentials, card numbers or API keys.</li>
        <li>Any access that would let us, or anyone else, trade or move your investments.</li>
      </ul>
      <p>
        KerdosIQ is read-only by design. It does not connect to your broker or bank and does not use
        third-party account aggregators.
      </p>

      <h2>4. How we use your information</h2>
      <ul>
        <li>To sign you in and keep your account secure.</li>
        <li>To display your holdings and calculate health, exposure and currency insights.</li>
        <li>To extract transaction rows from the screenshots you upload.</li>
        <li>To respond to support requests and send essential service messages.</li>
      </ul>
      <p>We do not sell your personal data and we do not use it for advertising.</p>

      <h2>5. Legal bases (GDPR)</h2>
      <p>
        We process your data to perform our contract with you (providing the app), on the basis of
        our legitimate interests (keeping the service secure and reliable), and to comply with legal
        obligations. Where we rely on consent, you can withdraw it at any time.
      </p>

      <h2>6. Sharing</h2>
      <p>
        We share data only with service providers that help us run KerdosIQ — such as sign-in,
        hosting and the AI processing that reads your screenshots — and only as needed to provide
        the service on our behalf. We may also disclose information when the law requires it.
      </p>

      <h2>7. Security</h2>
      <p>
        Your data is <strong>encrypted in transit and at rest</strong>. Because we never hold broker
        or banking credentials, there is nothing in KerdosIQ that could be used to access your
        investment accounts.
      </p>

      <h2>8. Retention</h2>
      <p>
        We keep your account and portfolio data for as long as your account exists. When you delete
        your account, the data is permanently deleted as described on our{" "}
        <Link to="/delete-account">Account &amp; Data Deletion</Link> page.
      </p>

      <h2>9. Your rights</h2>
      <p>Under the GDPR and similar laws, you have the right to:</p>
      <ul>
        <li>
          <strong>Access and export</strong> the data we hold about you.
        </li>
        <li>
          <strong>Correct</strong> inaccurate data.
        </li>
        <li>
          <strong>Delete</strong> your account and data, in the app or by email.
        </li>
        <li>
          <strong>Restrict or object</strong> to certain processing.
        </li>
        <li>
          <strong>Lodge a complaint</strong> with your local data protection authority.
        </li>
      </ul>
      <p>
        To exercise any of these rights, email <SupportEmail /> from your registered email address.
      </p>

      <h2>10. This website</h2>
      <p>
        This website has no accounts and no sign-in. It uses a privacy-friendly analytics service
        provided by Lovable, which uses no cookies, stores nothing on your device, doesn’t keep IP
        addresses and doesn’t identify visitors. Lovable collects this data for us.{" "}
        <a href="https://lovable.dev/privacy" target="_blank" rel="noreferrer">
          Lovable’s privacy policy
        </a>{" "}
        explains how it handles it.
      </p>
      <p>
        It records the pages visited, where visitors came from, their country, browser, operating
        system and device type, how long they stay, how fast pages load, errors, and which buttons
        and links are clicked. Detailed data is kept for 90 days and daily summaries for a year.
      </p>
      <p>
        We record clicks and other actions for every visitor, unless your browser sends a Global
        Privacy Control signal. We count basic visit statistics for every visitor: pages visited,
        time on page, page speed and errors. This uses no cookies and doesn’t identify you.
      </p>
      <p>
        Our hosting provider sets one strictly necessary cookie. It makes sure every page you load
        comes from the same version of the site. It holds no information about you and expires
        within 7 days.
      </p>
      <p>
        This website also loads its typefaces from Google Fonts, so your browser requests the font
        files from Google when a page loads.
      </p>

      <h2>11. Children</h2>
      <p>
        KerdosIQ is not directed to children, and we do not knowingly collect personal data from
        them.
      </p>

      <h2>12. Changes to this policy</h2>
      <p>
        If we make material changes, we will update the date at the top of this page and, where
        appropriate, notify you in the app.
      </p>

      <h2>13. Contact</h2>
      <p>
        Questions or requests: <SupportEmail />.
      </p>
    </LegalPage>
  );
}
