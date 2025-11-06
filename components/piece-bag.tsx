"use client"

import { useGameStore } from "@/lib/game-store"
import { DraggablePiece } from "./draggable-piece"
import { memo } from "react"

interface PieceBagProps {
  selectedPiece: number
  onSelectPiece: (idx: number) => void
}

export const PieceBag = memo(function PieceBag({ selectedPiece, onSelectPiece }: PieceBagProps) {
  const { bag } = useGameStore()

  return (
    <div className="flex gap-4 justify-center">
      {bag.map((piece, idx) => (
        <div
          key={idx}
          onClick={() => onSelectPiece(idx)}
          className={`cursor-pointer transition-all ${selectedPiece === idx ? "ring-2 ring-yellow-400 rounded-lg" : ""}`}
        >
          <DraggablePiece piece={piece} index={idx} />
        </div>
      ))}
    </div>
  )
})
