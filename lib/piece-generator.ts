import { type Piece, PIECE_TEMPLATES, PIECE_COLORS } from "./game-types"

export function generateRandomPiece(emptyPercentage: number): Piece {
  // Weighted distribution: favor smaller pieces when board is getting full
  let weights: [string, number][] = [
    ["single", 0.15],
    ["domino_h", 0.15],
    ["domino_v", 0.15],
    ["tromino_i", 0.12],
    ["tromino_l", 0.12],
    ["tetromino_i", 0.08],
    ["tetromino_l", 0.08],
    ["tetromino_o", 0.08],
    ["tetromino_t", 0.07],
  ]

  // If board is getting crowded (less than 40% empty), boost small pieces
  if (emptyPercentage < 40) {
    weights = weights.map(([key, weight]) => {
      if (["single", "domino_h", "domino_v"].includes(key)) {
        return [key, weight * 1.5]
      }
      return [key, weight]
    })

    // Normalize weights
    const total = weights.reduce((sum, [, w]) => sum + w, 0)
    weights = weights.map(([key, w]) => [key, w / total])
  }

  // Random selection based on weights
  let random = Math.random()
  for (const [key, weight] of weights) {
    random -= weight
    if (random <= 0) {
      const template = PIECE_TEMPLATES[key]
      return {
        ...template,
        color: PIECE_COLORS[Math.floor(Math.random() * PIECE_COLORS.length)],
      }
    }
  }

  return PIECE_TEMPLATES.single
}

export function generateInitialBag(): Piece[] {
  return Array.from({ length: 3 }, () => generateRandomPiece(100))
}
