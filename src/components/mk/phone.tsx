import Image from "next/image";

/*
 * Real Finlio screens, captured from the app's own code at iPhone size with its sample month
 * (₹35,620 spent of ₹65,000). When the app changes, capture them again into public/app.
 */
export const SCREENS = {
  home: "Finlio’s Home tab: ₹35,620 spent in December and ₹29,380 left to spend",
  money: "The Money tab: a ₹65,000 monthly budget with ₹29,380 left, and two goals",
  analytics: "The Analytics tab: spending over six months and where it went",
  chat: "Finlio Chat answering how much you can save and whether you’re on track",
  goals: "Goals: a new bike at 68% and an emergency fund at 30%",
  add: "Adding a ₹420 Swiggy payment, with Food & dining already chosen",
} as const;

export type ScreenName = keyof typeof SCREENS;

/** The add sheet was captured in a shorter window, so its answer shows in a cropped phone. */
const HEIGHT: Partial<Record<ScreenName, number>> = { add: 1560 };

export function Phone({ screen, className = "", eager = false }: { screen: ScreenName; className?: string; eager?: boolean }) {
  return (
    <div className={`phone phone-${screen} ${className}`}>
      <Image
        src={`/app/${screen}.png`}
        alt={SCREENS[screen]}
        width={1179}
        height={HEIGHT[screen] ?? 2556}
        sizes="(min-width: 900px) 340px, 290px"
        preload={eager}
        draggable={false}
      />
      <span className="phone-status" aria-hidden><b>9:41</b><i /><b /></span>
    </div>
  );
}
