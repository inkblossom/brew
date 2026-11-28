"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { formatTime } from "@/lib/teas"

function beep() {
  try {
    const Ctx = window.AudioContext || (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!Ctx) return
    const context = new Ctx()
    ;[660, 880, 990].forEach((frequency, index) => {
      const oscillator = context.createOscillator()
      const gain = context.createGain()
      oscillator.type = "sine"
      oscillator.frequency.value = frequency
      gain.gain.value = 0.045
      oscillator.connect(gain).connect(context.destination)
      oscillator.start(context.currentTime + index * 0.2)
      oscillator.stop(context.currentTime + index * 0.2 + 0.16)
    })
    window.setTimeout(() => void context.close(), 1100)
  } catch {
    // Audio is a convenience; the visual completion state still works without it.
  }
}

export function BrewTimer({
  teaName,
  seconds,
  liquid,
}: {
  teaName: string
  seconds: number
  liquid: string
}) {
  const [remaining, setRemaining] = useState(seconds)
  const [running, setRunning] = useState(false)
  const [done, setDone] = useState(false)
  const endRef = useRef(0)

  useEffect(() => {
    setRemaining(seconds)
    setRunning(false)
    setDone(false)
  }, [seconds])

  const finish = useCallback(() => {
    setRunning(false)
    setDone(true)
    beep()
    try {
      if ("Notification" in window && Notification.permission === "granted") {
        new Notification("Tea Party", { body: `Your ${teaName} is ready!` })
      }
    } catch {
      // Browser notifications may be unavailable or blocked.
    }
  }, [teaName])

  useEffect(() => {
    if (!running) return
    const interval = window.setInterval(() => {
      const left = Math.max(0, Math.ceil((endRef.current - Date.now()) / 1000))
      setRemaining(left)
      if (left === 0) {
        window.clearInterval(interval)
        finish()
      }
    }, 250)
    return () => window.clearInterval(interval)
  }, [running, finish])

  const start = () => {
    try {
      if ("Notification" in window && Notification.permission === "default") {
        void Notification.requestPermission()
      }
    } catch {
      // Notifications are optional.
    }
    const from = done || remaining === 0 ? seconds : remaining
    endRef.current = Date.now() + from * 1000
    setRemaining(from)
    setDone(false)
    setRunning(true)
  }

  const reset = () => {
    setRunning(false)
    setDone(false)
    setRemaining(seconds)
  }

  const progress = Math.min(100, Math.max(0, ((seconds - remaining) / seconds) * 100))
  const started = remaining !== seconds

  return (
    <div className="brew-timer-card">
      <div className="timer-cup" aria-hidden="true">
        <div className="timer-cup-fill" style={{ height: `${progress}%`, background: liquid }} />
        <span className="timer-cup-icon">{done ? "✓" : "☕"}</span>
      </div>
      <div className="timer-status" role="status" aria-live="polite">
        {done ? "Your tea is ready — enjoy ♡" : running ? "A little moment of calm…" : "Ready when you are"}
      </div>
      <div className="timer-display" role="timer" aria-live="off">{formatTime(remaining)}</div>
      <div className="timer-controls">
        {running ? (
          <button type="button" className="pixel-btn" onClick={() => setRunning(false)}>Pause</button>
        ) : (
          <button type="button" className="pixel-btn pixel-btn-primary" onClick={start}>
            {started && !done ? "Resume steeping" : "Start steeping"}
          </button>
        )}
        <button type="button" className="action-button action-button-secondary" onClick={reset}>Reset</button>
      </div>
    </div>
  )
}
