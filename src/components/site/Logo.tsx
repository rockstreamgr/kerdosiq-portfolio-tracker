import { Link } from "@tanstack/react-router";

import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex size-8 items-center justify-center rounded-[0.6rem] bg-primary text-primary-foreground",
        className,
      )}
    >
      <svg viewBox="0 0 32 32" className="size-full" fill="none">
        <path
          d="M6 21h5.5l3-8.5 4 7 3-5.5L26 9"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export function Logo() {
  return (
    <Link
      to="/"
      className="inline-flex items-center gap-2.5 rounded-md outline-hidden focus-visible:ring-3 focus-visible:ring-ring/40"
    >
      <LogoMark />
      <span className="font-display text-lg font-bold tracking-tight text-foreground">
        {SITE.name}
      </span>
    </Link>
  );
}
