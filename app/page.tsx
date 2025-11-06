"use client"

import { useState, useEffect } from "react"
import { GameContainer } from "@/components/game-container"
import { MenuScreen } from "@/components/menu-screen"
import { useGameStore } from "@/lib/game-store"

export default function Home() {
  const [gameState, setGameState] = useState<"menu" | "playing">("menu")
  const [highScore, setHighScore] = useState(0)
  const { hasSavedGame, loadGame, initGame, clearSavedGame } = useGameStore()

  useEffect(() => {
    // Load high score from localStorage
    const saved = localStorage.getItem("bb:highscore")
    if (saved) setHighScore(Number.parseInt(saved, 10))
  }, [])

  const handleStartGame = () => {
    clearSavedGame()
    initGame()
    setGameState("playing")
  }

  const handleResumeGame = () => {
    loadGame()
    setGameState("playing")
  }

  const handleReturnMenu = () => {
    setGameState("menu")
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-600 via-blue-500 to-blue-400 flex items-center justify-center p-4">
      {gameState === "menu" ? (
        <MenuScreen
          onStartGame={handleStartGame}
          onResumeGame={handleResumeGame}
          highScore={highScore}
          hasSavedGame={hasSavedGame}
        />
      ) : (
        <GameContainer onReturnMenu={handleReturnMenu} highScore={highScore} onHighScoreUpdate={setHighScore} />
      )}
    </main>
  )
}
