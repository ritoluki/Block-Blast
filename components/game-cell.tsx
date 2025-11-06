"use client"

interface GameCellProps {
  row: number
  col: number
  isFilled: boolean
  isGhost?: boolean
  ghostColor?: string
  isValidPlacement?: boolean
}

export function GameCell({ isFilled, isGhost, ghostColor, isValidPlacement }: GameCellProps) {
  return (
    <div
      className={`
        aspect-square rounded-sm transition-all duration-100
        ${isFilled ? "bg-gradient-to-br from-purple-500 to-purple-600 shadow-lg" : "bg-gray-800 hover:bg-gray-700"}
        ${
          isGhost
            ? isValidPlacement
              ? "ring-2 ring-green-400 ring-opacity-75 ring-inset"
              : "ring-2 ring-red-400 ring-opacity-75 ring-inset"
            : ""
        }
      `}
      style={
        isGhost && ghostColor
          ? {
              backgroundImage: `linear-gradient(135deg, ${ghostColor}44 0%, ${ghostColor}22 100%)`,
            }
          : undefined
      }
    />
  )
}
