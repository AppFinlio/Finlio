/** Finlio's prices in rupees, for the landing page and /pricing. Keep them the same as the app's src/lib/plans.ts. */
export type Billing = "monthly" | "yearly";
export type Members = "2" | "4" | "6";

export const PRO = { monthly: 199, yearly: 1599 };

export const FAMILY: Record<Members, { monthly: number; yearly: number }> = {
  "2": { monthly: 299, yearly: 2399 },
  "4": { monthly: 399, yearly: 3199 },
  "6": { monthly: 499, yearly: 3999 },
};
