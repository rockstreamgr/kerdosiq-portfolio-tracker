import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";

import { SITE } from "@/lib/site";

import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

type LegalPageProps = {
  title: string;
  summary: string;
  children: ReactNode;
};

/** Shared shell for /privacy, /terms and /delete-account. */
export function LegalPage({ title, summary, children }: LegalPageProps) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader minimal />
      <main className="flex-1">
        <article className="mx-auto max-w-2xl px-5 py-14 sm:px-8 sm:py-20">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary-strong hover:underline"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to Home
          </Link>
          <header className="mt-8 border-b border-border pb-8">
            <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
              {title}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{summary}</p>
            <p className="mt-6 text-sm font-medium text-muted-foreground">
              Last updated: {SITE.lastUpdated}
            </p>
          </header>
          <div className="legal-prose">{children}</div>
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}
