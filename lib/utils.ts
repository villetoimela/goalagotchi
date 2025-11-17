import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Format a number as currency
 */
export function formatCurrency(amount: number, currency: string = "EUR"): string {
  return new Intl.NumberFormat("fi-FI", {
    style: "currency",
    currency,
  }).format(amount);
}

/**
 * Format a date to a localized string
 */
export function formatDate(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return new Intl.DateTimeFormat("fi-FI").format(d);
}

/**
 * Calculate XP based on savings amount and streak
 */
export function calculateXP(params: {
  amount: number;
  monthlyTarget: number;
  streakMonths: number;
  weeklyEntries: number;
}): number {
  const { amount, monthlyTarget, streakMonths, weeklyEntries } = params;

  let xp = 0;

  // Base XP for hitting monthly target
  if (amount >= monthlyTarget) {
    xp += 150;
    // Bonus XP for exceeding target
    xp += amount - monthlyTarget;
  }

  // Streak multiplier
  const streakMultiplier = 1 + (streakMonths * 0.1);
  xp *= streakMultiplier;

  // Combo bonus for frequent entries
  if (weeklyEntries >= 3) {
    xp += 25;
  }

  return Math.round(xp);
}

/**
 * Calculate level from total XP
 */
export function calculateLevel(totalXP: number): number {
  // Level curve: Level 1 = 0 XP, Level 2 = 300 XP, Level 3 = 800 XP
  // Formula: XP needed = (level^2 * 100) + (level * 50)
  let level = 1;
  let xpForNextLevel = 0;

  while (totalXP >= xpForNextLevel) {
    level++;
    xpForNextLevel = (level * level * 100) + (level * 50);
  }

  return level - 1;
}

/**
 * Get XP needed for next level
 */
export function getXPForNextLevel(currentLevel: number): number {
  const nextLevel = currentLevel + 1;
  return (nextLevel * nextLevel * 100) + (nextLevel * 50);
}
