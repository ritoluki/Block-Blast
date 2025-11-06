"use client"

import { useGameStore } from "@/lib/game-store"
import { Crown, Volume2, VolumeX, Pause, Play } from "lucide-react"
import { memo } from "react"

interface GameHUDProps {
  score: number
  highScore: number
}

export const GameHUD = memo(function GameHUD({ score, highScore }: GameHUDProps) {
  const { paused, togglePause, soundEnabled, toggleSound } = useGameStore()

  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <Crown className="w-5 h-5 text-yellow-400" />
        <div>
          <div className="text-xs text-gray-400">Best</div>
          <div className="text-lg font-bold text-white">{highScore}</div>
        </div>
      </div>

      <div className="text-center">
        <div className="text-4xl font-bold text-white">{score}</div>
      </div>

      <div className="flex gap-2">
        <button
          onClick={toggleSound}
          className="p-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors"
          title={soundEnabled ? "Mute" : "Unmute"}
          aria-label={soundEnabled ? "Mute sound" : "Unmute sound"}
        >
          {soundEnabled ? <Volume2 className="w-5 h-5 text-white" /> : <VolumeX className="w-5 h-5 text-gray-400" />}
        </button>
        <button
          onClick={togglePause}
          className="px-3 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold text-white transition-colors flex items-center gap-1"
          title={paused ? "Resume game" : "Pause game"}
          aria-label={paused ? "Resume game" : "Pause game"}
        >
          {paused ? (
            <>
              <Play className="w-4 h-4" />
              <span className="hidden sm:inline">Resume</span>
            </>
          ) : (
            <>
              <Pause className="w-4 h-4" />
              <span className="hidden sm:inline">Pause</span>
            </>
          )}
        </button>
      </div>
    </div>
  )
})
