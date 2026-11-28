const r = (ch: string, n: number) => ch.repeat(n)

// 16-column pixel grid. o = outline, c = cup, l = liquid, d = decoration
const ROWS = [
  "..oooooooooooo..",
  "..o" + r("l", 10) + "o..",
  "..o" + r("c", 10) + "ooo",
  "..o" + r("c", 10) + "o.o",
  "..o" + "ccc" + "dddd" + "ccc" + "o.o",
  "..o" + r("c", 10) + "ooo",
  "...o" + r("c", 8) + "o...",
  "....oooooooo....",
  ".oooooooooooooo.",
  "..oooooooooooo..",
]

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
  const fill: Record<string, string> = { o: "#4a3426", c: "#f6ead2", l: liquid, d: accent }
  const rects: React.ReactNode[] = []
  ROWS.forEach((row, y) =>
    [...row].forEach((ch, x) => {
      if (fill[ch])
        rects.push(<rect key={`${x}-${y}`} x={x} y={y + 4} width={1} height={1} fill={fill[ch]} />)
    }),
  )
  return (
    <svg viewBox="0 0 16 14" shapeRendering="crispEdges" className={className} aria-hidden="true">
      {steam && (
        <g className="steam" fill="#bfae94">
          <rect x={5} y={2} width={1} height={1} />
          <rect x={6} y={1} width={1} height={1} />
          <rect x={7} y={0} width={1} height={1} />
          <rect x={8} y={2} width={1} height={1} />
          <rect x={9} y={0} width={1} height={1} />
        </g>
      )}
      {rects}
    </svg>
  )
}
