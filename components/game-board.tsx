"use client"

import type React from "react"

import { useMemo, useState, useRef, useCallback, useEffect } from "react"
import { useGameStore } from "@/lib/game-store"
import { GameCell } from "./game-cell"
import { BOARD_WIDTH, BOARD_HEIGHT } from "@/lib/game-types"
import { audioManager } from "@/lib/audio-manager"

interface GhostPosition {
  row: number
  col: number
  pieceIndex: number
  isValid: boolean
}

export function GameBoard() {
  const { board, bag, placePiece, engine } = useGameStore()
  const [ghostPosition, setGhostPosition] = useState<GhostPosition | null>(null)
  const boardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    audioManager.initialize()
  }, [])

  const rows = useMemo(() => {
    return Array.from({ length: BOARD_HEIGHT })
  }, [])

  const handleDragOver = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault()
      e.dataTransfer.dropEffect = "move"

      if (!boardRef.current || !bag[0]) return

      const rect = boardRef.current.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top

      const cellSize = rect.width / BOARD_WIDTH
      const col = Math.floor(x / cellSize)
      const row = Math.floor(y / cellSize)

      const pieceIndex = Number.parseInt(e.dataTransfer.getData("pieceIndex") || "0", 10)
      if (!bag[pieceIndex]) return

      const isValid = engine.canPlace(bag[pieceIndex], row, col)

      setGhostPosition({ row, col, pieceIndex, isValid })
    },
    [bag, engine],
  )

  const handleDragLeave = useCallback(() => {
    setGhostPosition(null)
  }, [])

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault()

      if (!boardRef.current) return

      const rect = boardRef.current.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top

      const cellSize = rect.width / BOARD_WIDTH
      const col = Math.floor(x / cellSize)
      const row = Math.floor(y / cellSize)

      const pieceIndex = Number.parseInt(e.dataTransfer.getData("pieceIndex") || "0", 10)

      if (placePiece(pieceIndex, row, col)) {
        audioManager.playClear()
      } else {
        // Invalid placement - piece returns to bag
      }

      setGhostPosition(null)
    },
    [placePiece],
  )

  return (
    <div
      ref={boardRef}
      className="grid gap-0.5 bg-gray-950 p-2 rounded-lg cursor-grab active:cursor-grabbing"
      style={{
        gridTemplateColumns: `repeat(${BOARD_WIDTH}, 1fr)`,
        aspectRatio: "1/1",
      }}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {rows.map((_, rowIdx) =>
        Array.from({ length: BOARD_WIDTH }).map((_, colIdx) => {
          const isGhost = ghostPosition?.row === rowIdx && ghostPosition?.col === colIdx
          const piece = ghostPosition && bag[ghostPosition.pieceIndex]
          const isInGhostShape = piece
            ? piece.shape.some(([dr, dc]) => ghostPosition.row + dr === rowIdx && ghostPosition.col + dc === colIdx)
            : false

          return (
            <GameCell
              key={`${rowIdx}-${colIdx}`}
              row={rowIdx}
              col={colIdx}
              isFilled={board[rowIdx][colIdx] === 1}
              isGhost={isInGhostShape}
              ghostColor={piece?.color}
              isValidPlacement={ghostPosition?.isValid}
            />
          )
        }),
      )}
    </div>
  )
}
