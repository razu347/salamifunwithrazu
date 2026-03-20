import { SPIN_SEGMENTS } from "./constants";

export const getRandomAmount = () => {
  const rand = Math.random();
  let cumulativeProbability = 0;

  for (const segment of SPIN_SEGMENTS) {
    cumulativeProbability += segment.probability;
    if (rand < cumulativeProbability) {
      return segment.amount;
    }
  }

  // Fallback to 1 Taka if something goes wrong
  return 1;
};

export const formatBanglaNumber = (num: number) => {
  const banglaDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  return num.toString().split("").map(d => banglaDigits[parseInt(d)] || d).join("");
};

export const canUserSpin = (spinCount: number, lastSpinAt?: number) => {
  if (spinCount < 2) return true;
  if (!lastSpinAt) return true;

  const now = Date.now();
  const diff = now - lastSpinAt;
  const cooldownMs = 3 * 60 * 60 * 1000;

  return diff >= cooldownMs;
};
