"use client"

import { useEffect, useState } from "react"
import { useGameStore } from "@/lib/game-store"
import { GameBoard } from "./game-board"
import { PieceBag } from "./piece-bag"
import { GameHUD } from "./game-hud"
import { PauseModal } from "./pause-modal"
import { GameOverModal } from "./game-over-modal"

interface GameContainerProps {
  onReturnMenu: () => void
  highScore: number
  onHighScoreUpdate: (score: number) => void
}

export function GameContainer({ onReturnMenu, highScore, onHighScoreUpdate }: GameContainerProps) {
  const { score, gameOver, paused, initGame, updateHighScore, togglePause, saveGame } = useGameStore()

  const [selectedPiece, setSelectedPiece] = useState(0)

  useEffect(() => {
    if (score > highScore) {
      updateHighScore(score)
      onHighScoreUpdate(score)
    }
  }, [score, highScore, updateHighScore, onHighScoreUpdate])

  useEffect(() => {
    if (gameOver) {
      setTimeout(() => {
        localStorage.removeItem("bb:savedgame")
      }, 500)
    }
  }, [gameOver])

  useEffect(() => {
    if (paused && !gameOver) {
      saveGame()
    }
  }, [paused, gameOver, saveGame])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case " ":
        case "Escape":
          e.preventDefault()
          togglePause()
          break
        case "1":
        case "2":
        case "3":
          e.preventDefault()
          const idx = Number.parseInt(e.key) - 1
          setSelectedPiece(idx)
          break
        default:
          break
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [togglePause])

  return (
    <div className="relative w-full max-w-lg bg-gray-900 rounded-2xl p-6 shadow-2xl">
      {/* HUD */}
      <GameHUD score={score} highScore={Math.max(score, highScore)} />

      {/* Game Board - 8x8 grid */}
      <div className="mt-6 bg-gray-800 rounded-lg p-4" style={{ aspectRatio: "1/1", maxWidth: "100%" }}>
        <GameBoard />
      </div>

      {/* Piece Bag - exactly 3 pieces */}
      <div className="mt-6">
        <PieceBag selectedPiece={selectedPiece} onSelectPiece={setSelectedPiece} />
      </div>

      {/* Keyboard Help */}
      <div className="mt-4 text-xs text-gray-500 text-center">
        Press <kbd className="bg-gray-800 px-2 py-1 rounded">Space</kbd> to pause •
        <kbd className="bg-gray-800 px-2 py-1 rounded">1-3</kbd> to select piece
      </div>

      {/* Modals */}
      {paused && <PauseModal onResume={togglePause} onRestart={initGame} onReturnMenu={onReturnMenu} />}
      {gameOver && (
        <GameOverModal
          score={score}
          highScore={Math.max(score, highScore)}
          onRestart={initGame}
          onReturnMenu={onReturnMenu}
        />
      )}
    </div>
  )
}
