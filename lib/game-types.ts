// Game types and constants
export type CellState = 0 | 1 // 0 = empty, 1 = filled
export type GameMode = "classic" | "adventure"

export interface Piece {
  id: string
  shape: [number, number][] // Relative coordinates
  color: string
}

export interface GameState {
  board: CellState[][]
  score: number
  streak: number
  bag: Piece[]
  gameOver: boolean
  paused: boolean
}

export interface GameStats {
  score: number
  cleared: number
  combo: number
  streak: number
}

export const BOARD_WIDTH = 8
export const BOARD_HEIGHT = 8
export const PIECE_COLORS = ["#FF6B35", "#A855F7", "#22C55E", "#3B82F6", "#FBBF24"]
export const PIECES_PER_BATCH = 3

// Predefined piece templates
export const PIECE_TEMPLATES: Record<string, Piece> = {
  single: {
    id: "single",
    shape: [[0, 0]],
    color: PIECE_COLORS[0],
  },
  domino_h: {
    id: "domino_h",
    shape: [
      [0, 0],
      [0, 1],
    ],
    color: PIECE_COLORS[1],
  },
  domino_v: {
    id: "domino_v",
    shape: [
      [0, 0],
      [1, 0],
    ],
    color: PIECE_COLORS[2],
  },
  tromino_i: {
    id: "tromino_i",
    shape: [
      [0, 0],
      [0, 1],
      [0, 2],
    ],
    color: PIECE_COLORS[3],
  },
  tromino_l: {
    id: "tromino_l",
    shape: [
      [0, 0],
      [0, 1],
      [1, 1],
    ],
    color: PIECE_COLORS[4],
  },
  tetromino_i: {
    id: "tetromino_i",
    shape: [
      [0, 0],
      [0, 1],
      [0, 2],
      [0, 3],
    ],
    color: PIECE_COLORS[0],
  },
  tetromino_l: {
    id: "tetromino_l",
    shape: [
      [0, 0],
      [0, 1],
      [0, 2],
      [1, 2],
    ],
    color: PIECE_COLORS[1],
  },
  tetromino_o: {
    id: "tetromino_o",
    shape: [
      [0, 0],
      [0, 1],
      [1, 0],
      [1, 1],
    ],
    color: PIECE_COLORS[2],
  },
  tetromino_t: {
    id: "tetromino_t",
    shape: [
      [0, 0],
      [0, 1],
      [0, 2],
      [1, 1],
    ],
    color: PIECE_COLORS[3],
  },
}
