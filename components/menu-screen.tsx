"use client"

interface MenuScreenProps {
  onStartGame: () => void
  onResumeGame: () => void
  highScore: number
  hasSavedGame: boolean
}

export function MenuScreen({ onStartGame, onResumeGame, highScore, hasSavedGame }: MenuScreenProps) {
  return (
    <div className="relative w-full min-h-screen bg-gradient-to-b from-blue-600 via-blue-500 to-blue-700 overflow-hidden flex flex-col items-center justify-center px-4">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-white/10 rounded-sm animate-pulse"
            style={{
              width: Math.random() * 30 + 10 + "px",
              height: Math.random() * 30 + 10 + "px",
              left: Math.random() * 100 + "%",
              top: Math.random() * 100 + "%",
              animationDelay: Math.random() * 2 + "s",
            }}
          />
        ))}
      </div>

      {/* Content container */}
      <div className="relative z-10 flex flex-col items-center justify-center flex-1 max-w-md">
        <div className="mb-12 text-center">
          {/* Crown */}
          <div className="relative h-16 mb-2 flex justify-center items-end">
            <div className="text-5xl">👑</div>
          </div>

          {/* Main title with colorful letters */}
          <div className="mb-2">
            <h1
              className="text-7xl font-black"
              style={{
                backgroundImage:
                  "linear-gradient(to right, #FF9E35 0%, #3BA5F0 18%, #FF4C4C 35%, #FFD93D 52%, #FF6BB7 70%, #A855F7 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                filter: "drop-shadow(3px 3px 0px rgba(0,0,0,0.3))",
                textShadow: "4px 4px 0px rgba(0,0,0,0.2)",
              }}
            >
              BLOCK
            </h1>
          </div>

          {/* Subtitle */}
          <h2
            className="text-5xl font-black mb-1"
            style={{
              color: "#20D9D9",
              textShadow: "2px 2px 0px rgba(0,0,0,0.3)",
              filter: "drop-shadow(2px 2px 0px rgba(0,0,0,0.2))",
            }}
          >
            BLAST
          </h2>

          {/* Tagline */}
          <p className="text-cyan-200 text-sm font-bold tracking-widest">ADVENTURE MASTER</p>
        </div>

        {/* Game mode buttons */}
        <div className="w-full space-y-4 mb-8">
          <button
            onClick={onStartGame}
            className="w-full py-5 px-6 rounded-2xl font-bold text-white text-xl transition-all transform hover:scale-105 active:scale-95"
            style={{
              background: "linear-gradient(135deg, #10B981 0%, #06D6A0 100%)",
              boxShadow: "0 6px 0px #059669, 0 8px 12px rgba(0,0,0,0.3)",
            }}
            onMouseDown={(e) => {
              const target = e.currentTarget
              target.style.boxShadow = "0 2px 0px #059669, 0 3px 8px rgba(0,0,0,0.2)"
            }}
            onMouseUp={(e) => {
              const target = e.currentTarget
              target.style.boxShadow = "0 6px 0px #059669, 0 8px 12px rgba(0,0,0,0.3)"
            }}
          >
            Play Now
          </button>

          {/* Resume button - only show if game is saved */}
          {hasSavedGame && (
            <button
              onClick={onResumeGame}
              className="w-full py-5 px-6 rounded-2xl font-bold text-white text-xl transition-all transform hover:scale-105 active:scale-95"
              style={{
                background: "linear-gradient(135deg, #C94EED 0%, #A855F7 100%)",
                boxShadow: "0 6px 0px #7B3CD8, 0 8px 12px rgba(0,0,0,0.3)",
              }}
              onMouseDown={(e) => {
                const target = e.currentTarget
                target.style.boxShadow = "0 2px 0px #7B3CD8, 0 3px 8px rgba(0,0,0,0.2)"
              }}
              onMouseUp={(e) => {
                const target = e.currentTarget
                target.style.boxShadow = "0 6px 0px #7B3CD8, 0 8px 12px rgba(0,0,0,0.3)"
              }}
            >
              Resume
            </button>
          )}
        </div>

        {/* High score display */}
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 w-full text-center border border-white/20">
          <div className="text-white/70 text-sm font-semibold mb-2">HIGH SCORE</div>
          <div className="text-4xl font-black text-yellow-300">{highScore.toLocaleString()}</div>
        </div>
      </div>
    </div>
  )
}
