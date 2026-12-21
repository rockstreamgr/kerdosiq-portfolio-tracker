import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Camera,
  Coins,
  Database,
  Gauge,
  Globe,
  KeyRound,
  Languages,
  Layers,
  ListChecks,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";

import { PhoneMockup } from "@/components/site/PhoneMockup";
import { Reveal } from "@/components/site/Reveal";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { StoreBadges } from "@/components/site/StoreBadges";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const TITLE = "KerdosIQ — Track every investment. Never share a password.";
const DESCRIPTION =
  "KerdosIQ brings all your brokers into one clear view with AI screenshot import and health scoring — without connecting to your bank or asking for broker logins.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LandingPage,
});

type IconItem = { icon: LucideIcon; title: string; body: string };

const TRUST: IconItem[] = [
  {
    icon: KeyRound,
    title: "Zero Broker Credentials",
    body: "No API keys, no bank logins, no third-party aggregators storing your passwords.",
  },
  {
    icon: ShieldCheck,
    title: "Safe From Account Hacks",
    body: "Because KerdosIQ is strictly read-only, even if you lose your phone, no one can touch or move your investments.",
  },
  {
    icon: Database,
    title: "You Own Your Data",
    body: "Export, review every single row before saving, or permanently delete your account anytime with one tap.",
  },
];

const STEPS: IconItem[] = [
  {
    icon: Camera,
    title: "Snap or Upload",
    body: "Take a screenshot of your trade or holdings from Revolut, Interactive Brokers (IBKR), or E*Trade — or enter trades manually.",
  },
  {
    icon: ListChecks,
    title: "AI Reads, You Review",
    body: "Our AI extracts ticker, quantity, price, and currency. Nothing is saved until you verify every row. The image is processed once and never stored as a broker link.",
  },
  {
    icon: Gauge,
    title: "Clear Portfolio Health",
    body: "Instantly see your diversification score, real company & sector look-through exposure, and currency risk across all brokers.",
  },
];

const FAQS: { question: string; answer: ReactNode }[] = [
  {
    question: "Why doesn't KerdosIQ connect directly to my broker?",
    answer:
      "Direct logins require storing sensitive credentials or granting a third party access to your account. Screenshot import keeps your brokerage accounts completely isolated and safe — KerdosIQ never holds anything that could be used to sign in or move money.",
  },
  {
    question: "Is my screenshot stored?",
    answer:
      "The image is read once to extract your trade details, and it is not used to access any account. You review every extracted row before anything is saved to your portfolio.",
  },
  {
    question: "Which brokers are supported?",
    answer:
      "Revolut, Interactive Brokers (IBKR), and E*Trade, plus unlimited manual entry for any broker.",
  },
  {
    question: "How do I delete my account and data?",
    answer: (
      <>
        Inside the app under Account Settings → Delete Account, or by visiting our{" "}
        <Link
          to="/delete-account"
          className="font-medium text-primary-strong underline underline-offset-4"
        >
          /delete-account
        </Link>{" "}
        page.
      </>
    ),
  },
];

function SectionHeading({
  eyebrow,
  title,
  lead,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
}) {
  return (
    <Reveal className="mx-auto max-w-2xl text-center">
      <p className="text-sm font-semibold tracking-wide text-primary-strong">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-bold text-balance text-foreground sm:text-4xl">{title}</h2>
      {lead ? <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{lead}</p> : null}
    </Reveal>
  );
}

function IconTile({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span className="inline-flex size-11 items-center justify-center rounded-xl bg-accent text-accent-foreground">
      <Icon className="size-5" aria-hidden="true" />
    </span>
  );
}

function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-border bg-background px-3 py-1.5 text-sm font-medium text-foreground shadow-card">
      {children}
    </span>
  );
}

function BentoCard({
  icon,
  title,
  body,
  className,
  delay,
  children,
}: IconItem & { className: string; delay: number; children: ReactNode }) {
  return (
    <Reveal delay={delay} className={className}>
      <article className="flex h-full flex-col rounded-3xl border border-border bg-card p-7 shadow-card sm:p-8">
        <IconTile icon={icon} />
        <h3 className="mt-5 text-xl font-bold text-foreground">{title}</h3>
        <p className="mt-2 leading-relaxed text-muted-foreground">{body}</p>
        <div className="mt-auto pt-7">{children}</div>
      </article>
    </Reveal>
  );
}

function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0 bg-hero" aria-hidden="true" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 pt-14 pb-20 sm:px-8 sm:pt-20 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-10 lg:pb-28">
            <div className="animate-fade-up">
              <span className="inline-flex items-center gap-2 rounded-full border border-primary-soft bg-accent px-3.5 py-1.5 text-sm font-semibold text-accent-foreground">
                <ShieldCheck className="size-4" aria-hidden="true" />
                Privacy-First Portfolio Tracker
              </span>
              <h1 className="mt-6 text-[2.6rem] leading-[1.05] font-extrabold text-balance text-foreground sm:text-6xl">
                Track every investment.{" "}
                <span className="text-primary">Never share a password.</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
                KerdosIQ brings all your brokers into one clear view with AI screenshot import and
                health scoring—without connecting to your bank or asking for broker logins.
              </p>
              <StoreBadges id="get-the-app" className="mt-9" />
            </div>

            <div className="animate-fade-up [animation-delay:150ms]">
              <PhoneMockup />
            </div>
          </div>
        </section>

        {/* Trust & security */}
        <section
          id="security"
          className="scroll-mt-16 border-y border-border bg-secondary py-20 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <SectionHeading
              eyebrow="Why KerdosIQ is different"
              title="Your brokers stay locked. Your portfolio stays clear."
            />
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {TRUST.map((item, index) => (
                <Reveal key={item.title} delay={index * 90}>
                  <article className="h-full rounded-2xl border border-border bg-card p-7 shadow-card">
                    <IconTile icon={item.icon} />
                    <h3 className="mt-5 text-lg font-bold text-foreground">{item.title}</h3>
                    <p className="mt-2 leading-relaxed text-muted-foreground">{item.body}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="scroll-mt-16 py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <SectionHeading
              eyebrow="How it works"
              title="From screenshot to clarity in three steps"
            />
            <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
              {STEPS.map((step, index) => (
                <li key={step.title}>
                  <Reveal delay={index * 90} className="relative">
                    {index < STEPS.length - 1 ? (
                      <span
                        aria-hidden="true"
                        className="absolute top-5.5 left-16 hidden h-px w-[calc(100%-2rem)] bg-border md:block"
                      />
                    ) : null}
                    <IconTile icon={step.icon} />
                    <p className="mt-6 text-sm font-semibold text-primary-strong">
                      Step {index + 1}
                    </p>
                    <h3 className="mt-1 text-xl font-bold text-foreground">{step.title}</h3>
                    <p className="mt-2 leading-relaxed text-muted-foreground">{step.body}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Features */}
        <section className="border-y border-border bg-secondary py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <SectionHeading
              eyebrow="Features"
              title="Everything you need to understand what you own"
            />
            <div className="mt-12 grid gap-5 md:grid-cols-6">
              <BentoCard
                className="md:col-span-4"
                delay={0}
                icon={Layers}
                title="Multi-Broker View"
                body="Combine Revolut, IBKR, E*Trade and more in one unified dashboard."
              >
                <div className="flex flex-wrap items-center gap-2">
                  <Chip>Revolut</Chip>
                  <Chip>IBKR</Chip>
                  <Chip>E*Trade</Chip>
                  <span className="px-1 text-muted-foreground" aria-hidden="true">
                    →
                  </span>
                  <span className="inline-flex items-center rounded-full bg-primary px-3 py-1.5 text-sm font-semibold text-primary-foreground">
                    One dashboard
                  </span>
                </div>
              </BentoCard>

              <BentoCard
                className="md:col-span-2"
                delay={90}
                icon={Gauge}
                title="Portfolio Health Score"
                body="Simple 0–100 score explaining concentration, diversification, and US/Tech exposure in plain language."
              >
                <div aria-hidden="true">
                  <div className="h-2 rounded-full bg-accent">
                    <div className="h-full w-[74%] rounded-full bg-primary" />
                  </div>
                  <div className="mt-2 flex justify-between text-xs font-medium text-muted-foreground">
                    <span>0</span>
                    <span>100</span>
                  </div>
                </div>
              </BentoCard>

              <BentoCard
                className="md:col-span-2"
                delay={0}
                icon={Coins}
                title="Multi-Currency & FX Aware"
                body="Track EUR and USD holdings accurately with exchange rate support."
              >
                <div className="flex flex-wrap items-center gap-2">
                  <Chip>€ EUR</Chip>
                  <Chip>$ USD</Chip>
                </div>
              </BentoCard>

              <BentoCard
                className="md:col-span-4"
                delay={90}
                icon={Languages}
                title="10 Languages Ready"
                body="Built for international investors with full localization."
              >
                <div className="flex items-center gap-3 text-accent-foreground">
                  <Globe className="size-9" aria-hidden="true" />
                  <p className="font-display text-4xl font-extrabold tracking-tight">
                    10
                    <span className="ml-2 text-base font-semibold text-muted-foreground">
                      languages
                    </span>
                  </p>
                </div>
              </BentoCard>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-16 py-20 sm:py-28">
          <div className="mx-auto max-w-3xl px-5 sm:px-8">
            <SectionHeading eyebrow="FAQ" title="Questions, answered" />
            <Reveal className="mt-10">
              <Accordion
                type="single"
                collapsible
                className="rounded-2xl border border-border bg-card px-6 shadow-card"
              >
                {FAQS.map((faq) => (
                  <AccordionItem
                    key={faq.question}
                    value={faq.question}
                    className="border-border last:border-b-0"
                  >
                    <AccordionTrigger className="py-5 text-base font-semibold text-foreground hover:no-underline">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-base leading-relaxed text-muted-foreground">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </Reveal>
          </div>
        </section>

        {/* Bottom call to action */}
        <section className="px-5 pb-20 sm:px-8 sm:pb-28">
          <Reveal className="mx-auto max-w-6xl">
            <div className="relative overflow-hidden rounded-[2rem] border border-border bg-secondary px-6 py-14 text-center shadow-card sm:px-12 sm:py-20">
              <div className="pointer-events-none absolute inset-0 bg-hero" aria-hidden="true" />
              <div className="relative">
                <h2 className="mx-auto max-w-2xl text-3xl font-bold text-balance text-foreground sm:text-4xl">
                  Ready for peace-of-mind portfolio tracking?
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
                  All your brokers in one clear view. Zero logins shared.
                </p>
                <StoreBadges className="mt-9 flex flex-col items-center" />
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
