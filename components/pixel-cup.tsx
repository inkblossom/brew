const rep = (ch: string, n: number) => ch.repeat(n)

// 22-col sprite. o outline, c cream, s shade, h highlight, l/L liquid light/dark, d accent
const ROWS = [
  ".." + rep("o", 14) + "......",
  "..o" + "lhhlllllllll" + "o......",
  "..o" + rep("L", 12) + "o......",
  "..o" + "hh" + rep("c", 8) + "ss" + "o" + "ooooo.",
  "..o" + "hh" + rep("c", 8) + "ss" + "o" + "ccsco.",
  "..o" + "hh" + rep("d", 8) + "ss" + "o" + "ccsco.",
  "..o" + "hh" + rep("d", 8) + "ss" + "o" + "ooooo.",
  "..o" + "hh" + rep("c", 8) + "ss" + "o" + "......",
  "..o" + "hh" + rep("c", 8) + "ss" + "o" + "......",
  "...o" + "hccccccsss".slice(0, 10) + "o" + rep(".", 7),
  "...." + rep("o", 10) + rep(".", 8),
  rep("o", 18) + "....",
  "o" + rep("s", 16) + "o" + "....",
  "." + rep("o", 16) + "." + "....",
]

const shade = (hex: string, amt: number) => {
  const n = parseInt(hex.slice(1), 16)
  const f = (v: number) => Math.max(0, Math.min(255, v + amt)).toString(16).padStart(2, "0")
  return `#${f(n >> 16)}${f((n >> 8) & 255)}${f(n & 255)}`
}

export function PixelCup({
  liquid,
  accent,
  steam = true,
  className,
}: {
  liquid: string
  accent: string
  steam?: boolean
  className?: string
}) {
  const fill: Record<string, string> = {
    o: "#3b2a1f",
    c: "#fff4dc",
    s: "#e2cba4",
    h: "#ffffff",
    l: shade(liquid, 25),
    L: liquid,
    d: accent,
  }
  const rects: React.ReactNode[] = []
  ROWS.forEach((row, y) =>
    [...row].forEach((ch, x) => {
      if (fill[ch]) rects.push(<rect key={`${x}-${y}`} x={x} y={y + 5} width={1} height={1} fill={fill[ch]} />)
    }),
  )
  return (
    <svg viewBox="0 0 22 19" shapeRendering="crispEdges" className={className} aria-hidden="true">
      {steam && (
        <g className="steam" fill="#ffffff" stroke="#d8c7a8" strokeWidth={0.15}>
          <rect x={5} y={3} width={1} height={1} />
          <rect x={6} y={2} width={1} height={1} />
          <rect x={5} y={1} width={1} height={1} />
          <rect x={9} y={3} width={1} height={1} />
          <rect x={10} y={2} width={1} height={1} />
          <rect x={9} y={1} width={1} height={1} />
          <rect x={12} y={3} width={1} height={1} />
          <rect x={11} y={2} width={1} height={1} />
        </g>
      )}
      <rect x={3} y={18} width={13} height={1} fill="#00000022" />
      {rects}
    </svg>
  )
}
