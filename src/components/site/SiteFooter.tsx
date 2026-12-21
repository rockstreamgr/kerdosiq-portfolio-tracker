import { Link } from "@tanstack/react-router";

import { SITE } from "@/lib/site";

import { Logo } from "./Logo";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <Logo />
          <p className="mt-3 text-sm text-muted-foreground">
            © 2026 {SITE.name}. All rights reserved.
          </p>
        </div>
        <nav
          aria-label="Footer"
          className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-muted-foreground"
        >
          <Link to="/privacy" className="transition-colors hover:text-foreground">
            Privacy Policy
          </Link>
          <Link to="/terms" className="transition-colors hover:text-foreground">
            Terms of Service
          </Link>
          <Link to="/delete-account" className="transition-colors hover:text-foreground">
            Account &amp; Data Deletion
          </Link>
          <a
            href={`mailto:${SITE.supportEmail}`}
            className="transition-colors hover:text-foreground"
          >
            {SITE.supportEmail}
          </a>
        </nav>
      </div>
    </footer>
  );
}
