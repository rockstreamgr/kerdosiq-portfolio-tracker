import { Globe, ShieldCheck } from "lucide-react";

const SCORE = 74;
const RING_RADIUS = 52;
const RING_LENGTH = 2 * Math.PI * RING_RADIUS;

const EXPOSURES = [
  { label: "US Exposure", value: 65 },
  { label: "Tech Look-through", value: 38 },
] as const;

/** iPhone-style preview of the Portfolio Health screen, drawn with Tailwind only. */
export function PhoneMockup() {
  return (
    <div
      role="img"
      aria-label="KerdosIQ app preview: Portfolio Health score 74 out of 100, Healthy. US exposure 65%, tech look-through 38%, broad global base, 0 broker logins connected."
      className="relative mx-auto w-[18.5rem] sm:w-[20rem]"
    >
      <div className="rounded-[3rem] bg-foreground p-2.5 shadow-float">
        <div className="relative overflow-hidden rounded-[2.4rem] bg-secondary">
          <div className="absolute top-2.5 left-1/2 h-6 w-24 -translate-x-1/2 rounded-full bg-foreground" />

          <div className="flex items-center justify-between px-7 pt-3.5 text-[0.6875rem] font-semibold text-foreground">
            <span>9:41</span>
            <span className="flex items-center gap-1">
              <span className="h-2 w-4 rounded-[3px] border border-foreground/60 p-px">
                <span className="block h-full w-3/4 rounded-[1px] bg-foreground" />
              </span>
            </span>
          </div>

          <div className="px-5 pt-9 pb-7">
            <p className="text-[0.6875rem] font-semibold tracking-wider text-muted-foreground uppercase">
              All brokers
            </p>
            <p className="mt-1 font-display text-xl font-bold tracking-tight text-foreground">
              Portfolio Health
            </p>

            <div className="mt-4 rounded-2xl border border-border bg-card p-5 shadow-card">
              <div className="relative mx-auto size-36">
                <svg viewBox="0 0 120 120" className="size-full -rotate-90">
                  <circle
                    cx="60"
                    cy="60"
                    r={RING_RADIUS}
                    fill="none"
                    strokeWidth="9"
                    className="stroke-accent"
                  />
                  <circle
                    cx="60"
                    cy="60"
                    r={RING_RADIUS}
                    fill="none"
                    strokeWidth="9"
                    strokeLinecap="round"
                    strokeDasharray={RING_LENGTH}
                    strokeDashoffset={RING_LENGTH * (1 - SCORE / 100)}
                    className="stroke-primary"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <p className="font-display text-4xl font-extrabold tracking-tight text-foreground">
                    {SCORE}
                    <span className="text-base font-semibold text-muted-foreground"> / 100</span>
                  </p>
                  <span className="mt-1 rounded-full bg-accent px-2.5 py-0.5 text-[0.6875rem] font-semibold text-accent-foreground">
                    Healthy
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-3 space-y-3 rounded-2xl border border-border bg-card p-4 shadow-card">
              {EXPOSURES.map((item) => (
                <div key={item.label}>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-muted-foreground">{item.label}</span>
                    <span className="font-semibold text-foreground">{item.value}%</span>
                  </div>
                  <div className="mt-1.5 h-1.5 rounded-full bg-secondary">
                    <div
                      className="h-full rounded-full bg-primary"
                      style={{ width: `${item.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-3 grid gap-2">
              <div className="flex items-center gap-2.5 rounded-xl border border-border bg-card px-3.5 py-2.5 text-xs font-medium text-foreground">
                <Globe className="size-4 shrink-0 text-primary" aria-hidden="true" />
                Broad global base
              </div>
              <div className="flex items-center gap-2.5 rounded-xl bg-accent px-3.5 py-2.5 text-xs font-semibold text-accent-foreground">
                <ShieldCheck className="size-4 shrink-0" aria-hidden="true" />0 broker logins
                connected
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
