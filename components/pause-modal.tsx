"use client"

import { X } from "lucide-react"

interface PauseModalProps {
  onResume: () => void
  onRestart: () => void
  onReturnMenu: () => void
}

export function PauseModal({ onResume, onRestart, onReturnMenu }: PauseModalProps) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-gray-900 rounded-2xl p-8 max-w-sm w-full mx-4 border-2 border-gray-700">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold text-white">Paused</h2>
          <button onClick={onResume} className="p-2 hover:bg-gray-800 rounded-lg">
            <X className="w-6 h-6 text-white" />
          </button>
        </div>

        <div className="space-y-3">
          <button
            onClick={onResume}
            className="w-full py-3 bg-green-600 hover:bg-green-700 rounded-lg font-bold text-white transition-colors"
          >
            Resume Game
          </button>
          <button
            onClick={onRestart}
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-bold text-white transition-colors"
          >
            Restart Game
          </button>
          <button
            onClick={onReturnMenu}
            className="w-full py-3 bg-gray-700 hover:bg-gray-600 rounded-lg font-bold text-white transition-colors"
          >
            Return to Menu
          </button>
        </div>
      </div>
    </div>
  )
}
