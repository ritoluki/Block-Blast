"use client"

import type React from "react"

import { useState, useRef, memo } from "react"
import type { Piece } from "@/lib/game-types"

interface DraggablePieceProps {
  piece: Piece
  index: number
}

export const DraggablePiece = memo(function DraggablePiece({ piece, index }: DraggablePieceProps) {
  const [isDragging, setIsDragging] = useState(false)
  const dragRef = useRef<HTMLDivElement>(null)

  const handleDragStart = (e: React.DragEvent) => {
    setIsDragging(true)
    e.dataTransfer!.effectAllowed = "move"
    e.dataTransfer!.setData("pieceIndex", index.toString())
  }

  const handleDragEnd = () => {
    setIsDragging(false)
  }

  // Calculate bounding box for piece visualization
  const minRow = Math.min(...piece.shape.map(([r]) => r))
  const minCol = Math.min(...piece.shape.map(([, c]) => c))
  const maxRow = Math.max(...piece.shape.map(([r]) => r))
  const maxCol = Math.max(...piece.shape.map(([, c]) => c))
  const height = maxRow - minRow + 1
  const width = maxCol - minCol + 1

  return (
    <div
      ref={dragRef}
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      className={`
        p-2 bg-gray-800 rounded-lg cursor-grab transition-all
        ${isDragging ? "opacity-50 scale-95" : "hover:bg-gray-700"}
        active:cursor-grabbing
      `}
    >
      <div
        className="grid gap-0.5"
        style={{
          gridTemplateColumns: `repeat(${width}, 1fr)`,
          width: `${width * 24}px`,
          height: `${height * 24}px`,
        }}
      >
        {Array.from({ length: height * width }).map((_, idx) => {
          const r = Math.floor(idx / width)
          const c = idx % width
          const hasCell = piece.shape.some(([sr, sc]) => sr - minRow === r && sc - minCol === c)
          return (
            <div
              key={idx}
              className={`
                aspect-square rounded-sm transition-all
                ${hasCell ? "bg-gradient-to-br to-opacity-90" : "bg-gray-700"}
              `}
              style={
                hasCell
                  ? {
                      backgroundImage: `linear-gradient(135deg, ${piece.color} 0%, ${piece.color}dd 100%)`,
                    }
                  : undefined
              }
            />
          )
        })}
      </div>
    </div>
  )
})
