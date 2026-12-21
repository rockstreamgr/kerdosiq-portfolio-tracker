import { createFileRoute, Link } from "@tanstack/react-router";

import { LegalPage } from "@/components/site/LegalPage";
import { SITE } from "@/lib/site";

const TITLE = "Terms of Service — KerdosIQ";
const DESCRIPTION =
  "The terms for using KerdosIQ. KerdosIQ is for information and portfolio tracking only and is not financial or investment advice.";

export const Route = createFileRoute("/terms")({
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
  component: TermsPage,
});

function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      summary="These terms govern your use of the KerdosIQ app and website. By creating an account or using KerdosIQ, you agree to them."
    >
      <h2>1. The service</h2>
      <p>
        KerdosIQ is a portfolio tracking tool. It lets you record holdings and transactions from
        your brokers — by screenshot import or manual entry — and shows you insights such as a
        portfolio health score, exposure and currency breakdowns.
      </p>

      <h2>2. Not financial or investment advice</h2>
      <p>
        KerdosIQ is provided <strong>for informational and portfolio tracking purposes only</strong>.
        Nothing in the app or on this website constitutes financial, investment, tax or legal
        advice, or a recommendation to buy, sell or hold any security. Scores and insights are
        general, automated calculations based on the data you provide. You are solely responsible
        for your investment decisions; consider consulting a qualified adviser.
      </p>

      <h2>3. No brokerage or trade execution</h2>
      <p>
        KerdosIQ is not a broker, dealer, bank or custodian. It does not execute trades, hold
        assets, or connect to your brokerage or bank accounts, and it never asks for your broker or
        banking credentials.
      </p>

      <h2>4. Your account</h2>
      <ul>
        <li>You sign in with Google or Apple and are responsible for keeping that account secure.</li>
        <li>You are responsible for activity that happens under your KerdosIQ account.</li>
        <li>You must be legally able to enter into these terms where you live.</li>
        <li>
          You can delete your account at any time — see{" "}
          <Link to="/delete-account">Account &amp; Data Deletion</Link>.
        </li>
      </ul>

      <h2>5. Your data and its accuracy</h2>
      <p>
        You own the portfolio data you add. KerdosIQ relies on the information you enter or confirm
        after a screenshot import, as well as third-party market and exchange-rate data. AI
        extraction can make mistakes, which is why every row is shown for your review before it is
        saved. We do not guarantee that prices, rates, scores or calculations are accurate, complete
        or current. Our handling of personal data is described in the{" "}
        <Link to="/privacy">Privacy Policy</Link>.
      </p>

      <h2>6. Acceptable use</h2>
      <ul>
        <li>Do not use KerdosIQ for anything unlawful.</li>
        <li>Do not upload content you have no right to use.</li>
        <li>Do not attempt to disrupt, reverse engineer or gain unauthorised access to the service.</li>
      </ul>

      <h2>7. Subscriptions</h2>
      <p>
        <strong>Placeholder — to be completed before launch.</strong> If KerdosIQ offers paid plans,
        this section will describe pricing, billing through the App Store or Google Play, renewal,
        cancellation and refunds.
      </p>

      <h2>8. Disclaimers and limitation of liability</h2>
      <p>
        KerdosIQ is provided “as is” and “as available”, without warranties of any kind to the
        extent permitted by law. To the extent permitted by law, KerdosIQ is not liable for
        investment losses or for indirect, incidental or consequential damages arising from your use
        of the service. Nothing in these terms limits rights you have under mandatory consumer law.
      </p>

      <h2>9. Termination</h2>
      <p>
        You may stop using KerdosIQ and delete your account at any time. We may suspend or end
        access if these terms are breached or if we discontinue the service.
      </p>

      <h2>10. Changes to these terms</h2>
      <p>
        We may update these terms from time to time. When we do, we will update the date at the top
        of this page. Continuing to use KerdosIQ after a change means you accept the updated terms.
      </p>

      <h2>11. Contact</h2>
      <p>
        Questions about these terms:{" "}
        <a href={`mailto:${SITE.supportEmail}`}>{SITE.supportEmail}</a>.
      </p>
    </LegalPage>
  );
}
