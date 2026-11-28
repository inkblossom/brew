const rows = [
  "..oooooooooooo..",
  "..o" + "l".repeat(10) + "o..",
  "..o" + "c".repeat(10) + "ooo",
  "..o" + "c".repeat(10) + "o.o",
  "..o" + "ccc" + "dddd" + "ccc" + "o.o",
  "..o" + "c".repeat(10) + "ooo",
  "...o" + "c".repeat(8) + "o...",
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
  const palette: Record<string, string> = {
    o: "#4a3426",
    c: "#f6ead2",
    l: liquid,
    d: accent,
  }

  return (
    <svg
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={className}
      role="img"
      aria-label="Pixel illustration of a steaming cup of tea"
    >
      {steam && (
        <g className="steam" fill="#b4a98e">
          <rect x={5} y={2} width={1} height={1} />
          <rect x={6} y={1} width={1} height={1} />
          <rect x={7} y={0} width={1} height={1} />
          <rect x={8} y={2} width={1} height={1} />
          <rect x={9} y={0} width={1} height={1} />
        </g>
      )}
      <rect x={3} y={14} width={10} height={1} fill="#8c806c" />
      <rect x={4} y={13} width={8} height={1} fill="#d9c9aa" />
      {rows.map((row, y) =>
        [...row].map((character, x) =>
          palette[character] ? (
            <rect key={`${x}-${y}`} x={x} y={y + 4} width={1} height={1} fill={palette[character]} />
          ) : null,
        ),
      )}
    </svg>
  )
}
