export class AudioManager {
  private audioContext: AudioContext | null = null
  private isEnabled = true

  initialize() {
    if (typeof window !== "undefined" && !this.audioContext) {
      this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
    }
  }

  setEnabled(enabled: boolean) {
    this.isEnabled = enabled
  }

  private playTone(frequency: number, duration: number, type: OscillatorType = "sine") {
    if (!this.isEnabled || !this.audioContext) return

    const now = this.audioContext.currentTime
    const osc = this.audioContext.createOscillator()
    const gain = this.audioContext.createGain()

    osc.connect(gain)
    gain.connect(this.audioContext.destination)

    osc.frequency.value = frequency
    osc.type = type

    gain.gain.setValueAtTime(0.1, now)
    gain.gain.exponentialRampToValueAtTime(0.01, now + duration)

    osc.start(now)
    osc.stop(now + duration)
  }

  playPlacePiece() {
    this.playTone(400, 0.1, "square")
  }

  playClear() {
    this.playTone(600, 0.15, "sine")
    setTimeout(() => this.playTone(800, 0.15, "sine"), 50)
  }

  playGameOver() {
    this.playTone(200, 0.3, "sine")
  }

  playCombo() {
    this.playTone(800, 0.1, "sine")
    setTimeout(() => this.playTone(1000, 0.1, "sine"), 50)
  }
}

export const audioManager = new AudioManager()
