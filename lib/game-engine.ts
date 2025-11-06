import { BOARD_WIDTH, BOARD_HEIGHT, type CellState, type Piece } from "./game-types"

export class GameEngine {
  private board: CellState[][] = []

  constructor() {
    this.resetBoard()
  }

  private resetBoard() {
    this.board = Array(BOARD_HEIGHT)
      .fill(null)
      .map(() => Array(BOARD_WIDTH).fill(0))
  }

  getBoard(): CellState[][] {
    return this.board.map((row) => [...row])
  }

  canPlace(piece: Piece, startRow: number, startCol: number): boolean {
    if (startRow < 0 || startCol < 0) return false

    for (const [dr, dc] of piece.shape) {
      const r = startRow + dr
      const c = startCol + dc

      if (r >= BOARD_HEIGHT || c >= BOARD_WIDTH) return false
      if (this.board[r] && this.board[r][c] === 1) return false
    }

    return true
  }

  placePiece(piece: Piece, startRow: number, startCol: number): void {
    for (const [dr, dc] of piece.shape) {
      const r = startRow + dr
      const c = startCol + dc
      if (r >= 0 && r < BOARD_HEIGHT && c >= 0 && c < BOARD_WIDTH) {
        this.board[r][c] = 1
      }
    }
  }

  clearLines(): { clearedRows: number[]; clearedCols: number[]; cellsCleared: number } {
    const clearedRows: number[] = []
    const clearedCols: number[] = []

    // Check rows
    for (let r = 0; r < BOARD_HEIGHT; r++) {
      if (this.board[r].every((cell) => cell === 1)) {
        clearedRows.push(r)
      }
    }

    // Check columns
    for (let c = 0; c < BOARD_WIDTH; c++) {
      let isFull = true
      for (let r = 0; r < BOARD_HEIGHT; r++) {
        if (this.board[r][c] === 0) {
          isFull = false
          break
        }
      }
      if (isFull) {
        clearedCols.push(c)
      }
    }

    // Clear lines
    for (const row of clearedRows) {
      this.board[row].fill(0)
    }

    for (const col of clearedCols) {
      for (let r = 0; r < BOARD_HEIGHT; r++) {
        this.board[r][col] = 0
      }
    }

    const cellsCleared = clearedRows.length * BOARD_WIDTH + clearedCols.length * BOARD_HEIGHT

    return { clearedRows, clearedCols, cellsCleared }
  }

  // Check if any valid move exists
  hasAnyValidMove(bag: Piece[]): boolean {
    for (const piece of bag) {
      for (let r = 0; r < BOARD_HEIGHT; r++) {
        for (let c = 0; c < BOARD_WIDTH; c++) {
          if (this.canPlace(piece, r, c)) {
            return true
          }
        }
      }
    }
    return false
  }

  // Get filled cell count
  getFilledCount(): number {
    return this.board.reduce((sum, row) => sum + row.filter((c) => c === 1).length, 0)
  }

  // Get empty cell count
  getEmptyCount(): number {
    return BOARD_WIDTH * BOARD_HEIGHT - this.getFilledCount()
  }

  // Reset the game
  reset(): void {
    this.resetBoard()
  }
}

export function calculateScore(stats: {
  clearedRows: number
  clearedCols: number
}): number {
  let score = 0

  // Each cleared line = all cells in that line × 10 points
  const totalClearedCells = stats.clearedRows * BOARD_WIDTH + stats.clearedCols * BOARD_HEIGHT
  score += totalClearedCells * 10

  // Combo bonus for clearing multiple lines at once
  const totalLines = stats.clearedRows + stats.clearedCols
  if (totalLines > 1) {
    score += (totalLines - 1) * 50 // Bonus for each additional line beyond first
  }

  return score
}
