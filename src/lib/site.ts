/**
 * Site-wide constants. Swap the store URLs for the live listings at launch
 * and set `comingSoon` to false to hide the "Coming Soon" label.
 */
export const SITE = {
  name: "KerdosIQ",
  supportEmail: "support@kerdosiq.com",
  lastUpdated: "December 2026",
  stores: {
    comingSoon: true,
    appStoreUrl: "#app-store",
    googlePlayUrl: "#google-play",
  },
} as const;
