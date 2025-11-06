import { create } from "zustand"
import { GameEngine, calculateScore } from "./game-engine"
import { generateInitialBag } from "./piece-generator"
import type { Piece } from "./game-types"

interface GameStoreState {
  // Game state
  board: (0 | 1)[][]
  score: number
  highScore: number
  streak: number
  bag: Piece[]
  gameOver: boolean
  paused: boolean
  engine: GameEngine
  hasSavedGame: boolean

  // Settings
  soundEnabled: boolean
  vibrationEnabled: boolean

  // Actions
  initGame: () => void
  placePiece: (pieceIndex: number, row: number, col: number) => boolean
  resetGame: () => void
  togglePause: () => void
  toggleSound: () => void
  toggleVibration: () => void
  updateHighScore: (score: number) => void
  saveGame: () => void
  loadGame: () => boolean
  clearSavedGame: () => void
}

export const useGameStore = create<GameStoreState>((set, get) => {
  const engine = new GameEngine()

  // Load settings from localStorage
  const loadSettings = () => {
    const soundSaved = localStorage.getItem("bb:sound")
    const vibrationSaved = localStorage.getItem("bb:vibration")
    return {
      soundEnabled: soundSaved === null ? true : soundSaved === "true",
      vibrationEnabled: vibrationSaved === null ? true : vibrationSaved === "true",
    }
  }

  const settings = loadSettings()

  // Check if there is a saved game
  const checkSavedGame = () => {
    return localStorage.getItem("bb:savedgame") !== null
  }

  return {
    board: engine.getBoard(),
    score: 0,
    highScore: 0,
    streak: 0,
    bag: generateInitialBag(),
    gameOver: false,
    paused: false,
    engine,
    hasSavedGame: checkSavedGame(),
    soundEnabled: settings.soundEnabled,
    vibrationEnabled: settings.vibrationEnabled,

    initGame: () => {
      set({
        board: engine.getBoard(),
        score: 0,
        streak: 0,
        bag: generateInitialBag(),
        gameOver: false,
        paused: false,
      })
    },

    placePiece: (pieceIndex: number, row: number, col: number) => {
      const state = get()
      if (state.gameOver || state.paused || !state.bag[pieceIndex]) {
        return false
      }

      const piece = state.bag[pieceIndex]

      if (!state.engine.canPlace(piece, row, col)) {
        return false
      }

      // Place the piece
      state.engine.placePiece(piece, row, col)

      const { clearedRows, clearedCols } = state.engine.clearLines()
      const scoreGain = calculateScore({
        clearedRows: clearedRows.length,
        clearedCols: clearedCols.length,
      })

      const newScore = state.score + scoreGain

      const newBag = state.bag.filter((_, i) => i !== pieceIndex)

      // If batch is empty, generate new 3 pieces
      if (newBag.length === 0) {
        newBag.push(...generateInitialBag())
      }

      // Check for game over - no valid moves with remaining pieces
      const hasMove = state.engine.hasAnyValidMove(newBag)
      const newGameOver = !hasMove

      set({
        board: state.engine.getBoard(),
        score: newScore,
        streak: state.streak + 1,
        bag: newBag,
        gameOver: newGameOver,
      })

      // Haptic feedback
      if (state.vibrationEnabled && navigator.vibrate) {
        navigator.vibrate(30)
      }

      return true
    },

    resetGame: () => {
      const engine = new GameEngine()
      set({
        board: engine.getBoard(),
        score: 0,
        streak: 0,
        bag: generateInitialBag(),
        gameOver: false,
        paused: false,
        engine,
        hasSavedGame: false,
      })
    },

    togglePause: () => {
      set((state) => ({ paused: !state.paused }))
    },

    toggleSound: () => {
      set((state) => {
        const newValue = !state.soundEnabled
        localStorage.setItem("bb:sound", newValue.toString())
        return { soundEnabled: newValue }
      })
    },

    toggleVibration: () => {
      set((state) => {
        const newValue = !state.vibrationEnabled
        localStorage.setItem("bb:vibration", newValue.toString())
        return { vibrationEnabled: newValue }
      })
    },

    updateHighScore: (score: number) => {
      set((state) => {
        if (score > state.highScore) {
          localStorage.setItem("bb:highscore", score.toString())
          return { highScore: score }
        }
        return {}
      })
    },

    saveGame: () => {
      const state = get()
      localStorage.setItem(
        "bb:savedgame",
        JSON.stringify({
          board: state.board,
          score: state.score,
          streak: state.streak,
          bag: state.bag,
        }),
      )
    },

    loadGame: () => {
      try {
        const saved = localStorage.getItem("bb:savedgame")
        if (!saved) return false

        const { board, score, streak, bag } = JSON.parse(saved)
        const newEngine = new GameEngine()

        // Restore board state
        for (let r = 0; r < 8; r++) {
          for (let c = 0; c < 8; c++) {
            if (board[r][c]) {
              newEngine.placePiece({ cells: [[0, 0]] }, r, c)
            }
          }
        }

        set({
          board: newEngine.getBoard(),
          score,
          streak,
          bag,
          gameOver: false,
          paused: false,
          engine: newEngine,
          hasSavedGame: true,
        })
        return true
      } catch {
        return false
      }
    },

    clearSavedGame: () => {
      localStorage.removeItem("bb:savedgame")
      set({ hasSavedGame: false })
    },
  }
})
