"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { formatTime } from "@/lib/teas"

function beep() {
  try {
    const Ctx = window.AudioContext || (window as any).webkitAudioContext
    const ctx = new Ctx()
    ;[660, 880, 990].forEach((f, i) => {
      const o = ctx.createOscillator()
      const g = ctx.createGain()
      o.type = "square"
      o.frequency.value = f
      g.gain.value = 0.06
      o.connect(g).connect(ctx.destination)
      o.start(ctx.currentTime + i * 0.2)
      o.stop(ctx.currentTime + i * 0.2 + 0.15)
    })
  } catch {}
}

const HEART = [
  ".XXX...XXX.",
  "XXXXX.XXXXX",
  "XXXXXXXXXXX",
  "XXXXXXXXXXX",
  "XXXXXXXXXXX",
  ".XXXXXXXXX.",
  "..XXXXXXX..",
  "...XXXXX...",
  "....XXX....",
  ".....X.....",
]

function HeartFill({ progress, liquid }: { progress: number; liquid: string }) {
  const rows = HEART.length
  const filled = Math.round((progress / 100) * rows)
  const on = (x: number, y: number) => HEART[y]?.[x] === "X"
  const cells: React.ReactNode[] = []
  for (let y = -1; y <= rows; y++)
    for (let x = -1; x <= 11; x++) {
      if (on(x, y)) {
        cells.push(<rect key={`${x},${y}`} x={x} y={y} width={1} height={1} fill={y >= rows - filled ? liquid : "#fff8f0"} />)
      } else if (on(x - 1, y) || on(x + 1, y) || on(x, y - 1) || on(x, y + 1)) {
        cells.push(<rect key={`${x},${y}`} x={x} y={y} width={1} height={1} fill="#3a2519" />)
      }
    }
  return (
    <svg viewBox="-1 -1 13 12" shapeRendering="crispEdges" className="w-full">
      {cells}
    </svg>
  )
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
      if ("Notification" in window && Notification.permission === "granted")
        new Notification("tea party", { body: `Your ${teaName} is ready!` })
    } catch {}
  }, [teaName])

  useEffect(() => {
    if (!running) return
    const id = setInterval(() => {
      const left = Math.max(0, Math.ceil((endRef.current - Date.now()) / 1000))
      setRemaining(left)
      if (left === 0) {
        clearInterval(id)
        finish()
      }
    }, 250)
    return () => clearInterval(id)
  }, [running, finish])

  const start = () => {
    try {
      if ("Notification" in window && Notification.permission === "default") Notification.requestPermission()
    } catch {}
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

  const progress = ((seconds - remaining) / seconds) * 100
  const started = remaining !== seconds

  return (
    <div className="pixel-box mx-auto flex max-w-md flex-col items-center gap-4 p-6 text-center">
      <h3 className="font-pixel text-sm">{teaName} Brewing</h3>
      <p className="text-lg opacity-70">
        {done ? "Your tea is ready!" : running ? "Your tea is in the making…" : "Ready when you are"}
      </p>

      <div className="relative w-28" aria-hidden>
        <HeartFill progress={progress} liquid={liquid} />
        {running && <div className="steam-text absolute left-0 right-0 -top-5 text-center text-xl">~ ~</div>}
      </div>

      <div className="font-pixel text-4xl" role="timer" aria-live="off">
        {formatTime(remaining)}
      </div>
      <div role="status" className="sr-only">
        {done ? `${teaName} is ready` : ""}
      </div>

      <div className="flex gap-3">
        {running ? (
          <button className="pixel-btn" onClick={() => setRunning(false)}>
            Pause
          </button>
        ) : (
          <button className="pixel-btn pixel-btn-primary" onClick={start}>
            {started && !done ? "Resume" : "Start Brewing"}
          </button>
        )}
        <button className="pixel-btn" onClick={reset}>
          Reset
        </button>
      </div>
    </div>
  )
}
