import { SpinSegment } from "./types";

export const SPIN_SEGMENTS: SpinSegment[] = [
  { amount: 1, label: "১ টাকা", color: "#059669", probability: 0.3 },
  { amount: 3, label: "৩ টাকা", color: "#10b981", probability: 0.25 },
  { amount: 5, label: "৫ টাকা", color: "#34d399", probability: 0.2 },
  { amount: 7, label: "৭ টাকা", color: "#6ee7b7", probability: 0.15 },
  { amount: 10, label: "১০ টাকা", color: "#fbbf24", probability: 0.05 },
  { amount: 20, label: "২০ টাকা", color: "#f59e0b", probability: 0.03 },
  { amount: 50, label: "৫০ টাকা", color: "#d97706", probability: 0.015 },
  { amount: 100, label: "১০০ টাকা", color: "#b45309", probability: 0.004 },
  { amount: 200, label: "২০০ টাকা", color: "#92400e", probability: 0.001 },
];

export const SPIN_LIMIT = 2;
export const SPIN_COOLDOWN_HOURS = 3;
export const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || "razu-salami-fun"; // Fallback for dev
