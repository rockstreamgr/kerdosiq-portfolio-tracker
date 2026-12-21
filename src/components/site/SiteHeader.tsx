import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { Logo } from "./Logo";

const ANCHORS = [
  { hash: "how-it-works", label: "How it works" },
  { hash: "security", label: "Security" },
  { hash: "faq", label: "FAQ" },
] as const;

/** Sticky top bar. The legal pages use the `minimal` variant with a back link. */
export function SiteHeader({ minimal = false }: { minimal?: boolean }) {
  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Logo />
        {minimal ? (
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to Home
          </Link>
        ) : (
          <nav aria-label="Main" className="flex items-center gap-1 sm:gap-2">
            {ANCHORS.map((anchor) => (
              <Link
                key={anchor.hash}
                to="/"
                hash={anchor.hash}
                className="hidden rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground md:inline-flex"
              >
                {anchor.label}
              </Link>
            ))}
            <Link
              to="/"
              hash="get-the-app"
              className="ml-1 inline-flex h-9 items-center rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground shadow-card transition-colors hover:bg-primary-strong"
            >
              Get the App
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
