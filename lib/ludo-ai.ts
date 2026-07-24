export type PlayerColor = "red" | "green" | "yellow" | "blue";

export interface Pawn {
  id: number;
  color: PlayerColor;
  step: number; // -1: Yard, 0-50: Main Track, 51-56: Home Stretch, 57: Finished
}

const COLOR_TRACK_OFFSET: Record<PlayerColor, number> = {
  red: 0,
  green: 13,
  yellow: 26,
  blue: 39,
};

const SAFE_INDICES = [0, 8, 13, 21, 26, 34, 39, 47];

/**
 * Intelligent AI Algorithm for Ludo decision making.
 */
export function getBestLudoMove(
  validPawns: Pawn[],
  allPawns: Pawn[],
  diceVal: number,
  difficulty: "easy" | "hard"
): Pawn | null {
  if (validPawns.length === 0) return null;

  // EASY MODE: Pure random choice
  if (difficulty === "easy") {
    const randomIndex = Math.floor(Math.random() * validPawns.length);
    return validPawns[randomIndex];
  }

  // HARD MODE: Strategic heuristic evaluation
  let bestPawn: Pawn | null = null;
  let highestScore = -Infinity;

  for (const pawn of validPawns) {
    let score = 0;
    const currentStep = pawn.step;
    const nextStep = currentStep === -1 ? 0 : currentStep + diceVal;

    // 1. Victory Goal
    if (nextStep === 56) score += 1200;

    // 2. Yard Exit on 6
    if (currentStep === -1 && diceVal === 6) score += 800;

    // 3. Capturing an opponent
    if (nextStep >= 0 && nextStep <= 50) {
      const targetGlobalIdx = (COLOR_TRACK_OFFSET[pawn.color] + nextStep) % 52;
      const isSafe = SAFE_INDICES.includes(targetGlobalIdx);

      if (!isSafe) {
        const victim = allPawns.find((p) => {
          if (p.color === pawn.color || p.step < 0 || p.step > 50) return false;
          return (COLOR_TRACK_OFFSET[p.color] + p.step) % 52 === targetGlobalIdx;
        });

        if (victim) score += 1000;
      } else {
        score += 350; // Landing on safe star
      }
    }

    // 4. Safe Home Stretch Advancement
    if (nextStep >= 51) score += 600;

    // 5. Track Advancement Weight
    score += nextStep * 15;

    if (score > highestScore) {
      highestScore = score;
      bestPawn = pawn;
    }
  }

  return bestPawn || validPawns[0];
}