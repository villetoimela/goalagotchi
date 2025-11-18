/**
 * Calculate XP earned from a savings entry
 * Formula: Base XP (10) + Amount-based XP (1 XP per €)
 */
export function calculateXP(amount: number): number {
  const baseXP = 10;
  const amountBasedXP = Math.floor(amount);
  return baseXP + amountBasedXP;
}

/**
 * Calculate XP required for a given level
 * Formula: level * 100
 */
export function getXPRequiredForLevel(level: number): number {
  return level * 100;
}

/**
 * Calculate new level and XP after gaining XP
 * Returns: { newLevel, newCurrentXP, newTotalXP, leveledUp }
 */
export function calculateLevelProgress(
  currentLevel: number,
  currentXP: number,
  totalXP: number,
  xpGained: number
): {
  newLevel: number;
  newCurrentXP: number;
  newTotalXP: number;
  leveledUp: boolean;
} {
  let newLevel = currentLevel;
  let newCurrentXP = currentXP + xpGained;
  const newTotalXP = totalXP + xpGained;
  let leveledUp = false;

  // Check if leveled up (can level up multiple times)
  while (newCurrentXP >= getXPRequiredForLevel(newLevel)) {
    newCurrentXP -= getXPRequiredForLevel(newLevel);
    newLevel += 1;
    leveledUp = true;
  }

  return {
    newLevel,
    newCurrentXP,
    newTotalXP,
    leveledUp,
  };
}

/**
 * Determine pet visual stage based on level
 */
export function getPetVisualStage(level: number): string {
  if (level === 1) return "egg";
  if (level >= 2 && level <= 5) return "hatchling";
  if (level >= 6 && level <= 10) return "young";
  if (level >= 11 && level <= 20) return "adult";
  return "evolved";
}
