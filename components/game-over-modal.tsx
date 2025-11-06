"use client"

import { Crown, RotateCcw, Home } from "lucide-react"

interface GameOverModalProps {
  score: number
  highScore: number
  onRestart: () => void
  onReturnMenu: () => void
}

export function GameOverModal({ score, highScore, onRestart, onReturnMenu }: GameOverModalProps) {
  const isNewHighScore = score === highScore

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-gray-900 rounded-2xl p-8 max-w-sm w-full mx-4 border-2 border-gray-700 text-center">
        <h2 className="text-4xl font-bold text-white mb-4">Game Over</h2>

        <div className="mb-6">
          <div className="text-gray-400 text-sm mb-2">Your Score</div>
          <div className="text-5xl font-bold text-white mb-4">{score}</div>

          {isNewHighScore && (
            <div className="flex items-center justify-center gap-2 text-yellow-400 font-bold mb-4">
              <Crown className="w-5 h-5" />
              New High Score!
              <Crown className="w-5 h-5" />
            </div>
          )}

          <div className="text-gray-400 text-sm">Best Score</div>
          <div className="text-2xl font-bold text-yellow-400">{highScore}</div>
        </div>

        <div className="space-y-3">
          <button
            onClick={onRestart}
            className="w-full py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 rounded-lg font-bold text-white transition-all flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-5 h-5" />
            Play Again
          </button>
          <button
            onClick={onReturnMenu}
            className="w-full py-3 bg-gray-700 hover:bg-gray-600 rounded-lg font-bold text-white transition-colors flex items-center justify-center gap-2"
          >
            <Home className="w-5 h-5" />
            Main Menu
          </button>
        </div>
      </div>
    </div>
  )
}
