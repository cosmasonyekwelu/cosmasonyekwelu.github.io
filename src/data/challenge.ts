export type SprintDayStatus = "shipped" | "building" | "scheduled";

export interface SprintProductSlot {
  day: number;
  status: SprintDayStatus;
  title: string;
  lane: "AI Agent" | "Dev Tool" | "Trading" | "SME Ops" | "TBD";
  url?: string;
}

/**
 * Update this single file during your "100 Days of Building with AI" public challenge.
 * Flip any day's `status` to `"shipped"` (or `"building"`), fill in its `title` and `url`,
 * and increment `completedDays` — the progress bar, KPI counters, and 30-day grid update automatically.
 */
export const challengeConfig = {
  name: "100 Days of Building with AI",
  sprintName: "Opening Sprint: 30 Products in 30 Days",
  launchIso: "2027-01-01T00:00:00+01:00", // Jan 1, 2027 · 00:00 Lagos (WAT)
  launchDisplay: "January 1, 2027",
  totalDays: 100,
  completedDays: 0,
  sprintTarget: 30,
  manifesto:
    "Shipping small, sharp, real-world software every single day in public—starting with 30 focused AI products in 30 consecutive days. Every build documented on X and Substack.",
  followUrl: "https://x.com/CosmasOnyekwelu",
  newsletterUrl: "https://cosmasonyekwelu.substack.com",
  sprintSlots: Array.from({ length: 30 }, (_, i): SprintProductSlot => {
    const day = i + 1;
    const laneCycle: SprintProductSlot["lane"][] = [
      "AI Agent",
      "SME Ops",
      "Trading",
      "Dev Tool",
    ];
    return {
      day,
      status: "scheduled",
      title: `Product #${String(day).padStart(2, "0")} — Queued for Jan ${day}, 2027`,
      lane: day <= 4 ? laneCycle[day - 1] : "TBD",
    };
  }),
};
