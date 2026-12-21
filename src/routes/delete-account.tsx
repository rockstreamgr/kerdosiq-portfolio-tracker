import { createFileRoute } from "@tanstack/react-router";
import { Mail, Smartphone } from "lucide-react";

import { LegalPage } from "@/components/site/LegalPage";
import { SITE } from "@/lib/site";

const TITLE = "Account & Data Deletion — KerdosIQ";
const DESCRIPTION =
  "How to permanently delete your KerdosIQ account and all associated data, in the app or by email.";

export const Route = createFileRoute("/delete-account")({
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
  component: DeleteAccountPage,
});

const DELETED = [
  "Your account profile",
  "Your email address",
  "Your brokers",
  "Your holdings",
  "Your transactions",
  "Your saved targets",
] as const;

function DeleteAccountPage() {
  const mailto = `mailto:${SITE.supportEmail}?subject=${encodeURIComponent("Delete my KerdosIQ account")}`;

  return (
    <LegalPage
      title="Account & Data Deletion"
      summary="You can permanently delete your KerdosIQ account and all of its data at any time. There are two ways to do it."
    >
      <div className="mt-10 grid gap-5">
        <section className="rounded-2xl border border-border bg-card p-6 shadow-card sm:p-7">
          <div className="flex items-center gap-3">
            <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground">
              <Smartphone className="size-5" aria-hidden="true" />
            </span>
            <p className="!mt-0 text-sm font-semibold text-primary-strong">Option 1 · Instant</p>
          </div>
          <h2 className="!mt-4">Delete your account in the app</h2>
          <ol>
            <li>Open KerdosIQ on your phone and sign in.</li>
            <li>
              Go to <strong>More → Account Settings → Delete Account</strong>.
            </li>
            <li>Confirm. Your account and data are deleted immediately.</li>
          </ol>
        </section>

        <section className="rounded-2xl border border-border bg-card p-6 shadow-card sm:p-7">
          <div className="flex items-center gap-3">
            <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground">
              <Mail className="size-5" aria-hidden="true" />
            </span>
            <p className="!mt-0 text-sm font-semibold text-primary-strong">Option 2 · By email</p>
          </div>
          <h2 className="!mt-4">Request deletion by email</h2>
          <p>
            Email <a href={mailto}>{SITE.supportEmail}</a>{" "}
            <strong>from your registered email address</strong> and ask us to delete your account.
            Sending the request from the address you signed up with lets us verify that the account
            is yours.
          </p>
        </section>
      </div>

      <h2>What is permanently deleted</h2>
      <p>Deleting your account permanently removes:</p>
      <ul>
        {DELETED.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <p>
        <strong>Deletion is permanent and cannot be undone.</strong> If you want a copy of your
        data, export it from the app first.
      </p>

      <h2>Your broker accounts are not affected</h2>
      <p>
        KerdosIQ never connects to your broker or bank, so deleting your KerdosIQ account changes
        nothing at your broker. Your investments stay exactly where they are.
      </p>

      <h2>Need help?</h2>
      <p>
        Contact <a href={`mailto:${SITE.supportEmail}`}>{SITE.supportEmail}</a>.
      </p>
    </LegalPage>
  );
}
