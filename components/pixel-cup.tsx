// Procedural 3/4-view pixel teacup: saucer, handle, bowl, latte-art heart, flower.
// Every colour is derived from the tea's liquid + accent colours.
type Shape = [number, number][]

const OUT = "#3b2a1f"
const W = 32
const H = 27

const rgb = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16))
const mix = (a: string, b: string, t: number) => {
  const A = rgb(a)
  const B = rgb(b)
  return "#" + A.map((v, i) => Math.round(v * (1 - t) + B[i] * t).toString(16).padStart(2, "0")).join("")
}
const white = (c: string, t: number) => mix(c, "#ffffff", t)

const ellipse = (cx: number, cy: number, rx: number, ry: number): Shape => {
  const s: Shape = []
  for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++)
    for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++)
      if (((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1) s.push([x, y])
  return s
}

function build(liquid: string, accent: string) {
  const g = new Map<string, string>()
  const k = (x: number, y: number) => `${x},${y}`
  const fill = (s: Shape, c: string) => s.forEach(([x, y]) => g.set(k(x, y), c))
  const paint = (s: Shape, c: string) => {
    fill(s, c)
    const own = new Set(s.map(([x, y]) => k(x, y)))
    s.forEach(([x, y]) =>
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dx, dy]) => {
        if (!own.has(k(x + dx, y + dy))) g.set(k(x + dx, y + dy), OUT)
      }),
    )
  }

  const cup = white(accent, 0.78)
  const shade = white(accent, 0.6)
  const stripe = white(accent, 0.42)
  const CX = 15

  // saucer
  paint(ellipse(CX, 22, 13, 4), white(accent, 0.86))
  fill(ellipse(CX, 21, 9, 2.4), white(accent, 0.7))

  // handle (ring, left side)
  const hole = new Set(ellipse(6, 15, 2.3, 2.3).map(([x, y]) => k(x, y)))
  paint(ellipse(6, 15, 4.2, 4.2).filter(([x, y]) => !hole.has(k(x, y))), shade)

  // bowl
  const hw = [9, 9, 9, 8, 8, 8, 7, 7, 6, 6, 5]
  const body: Shape = []
  hw.forEach((w, i) => {
    for (let x = CX - w; x <= CX + w; x++) body.push([x, 10 + i])
  })
  paint(body, cup)
  hw.forEach((w, i) => {
    fill([[CX + w, 10 + i], [CX + w - 1, 10 + i]], shade)
    if (i === 7 || i === 8) for (let x = CX - w + 1; x <= CX + w - 1; x++) g.set(k(x, 10 + i), stripe)
  })
  ;[11, 15, 19].forEach((x) =>
    fill([[x, 13], [x, 14], [x, 15], [x - 1, 14], [x + 1, 14]], "#fffaf2"),
  )

  // rim, tea surface, latte-art heart
  paint(ellipse(CX, 10, 9, 3), white(accent, 0.9))
  fill(ellipse(CX, 10, 7, 2), liquid)
  fill([[11, 9], [12, 9]], white(liquid, 0.4))
  const heart: Shape = [
    [-2, -1], [-1, -1], [1, -1], [2, -1],
    [-2, 0], [-1, 0], [0, 0], [1, 0], [2, 0],
    [-1, 1], [0, 1], [1, 1],
  ].map(([dx, dy]) => [CX + dx, 10 + dy])
  fill(heart, "#fff6e6")

  // flower on the saucer
  const petal = ["#ffffff", "#f7b7d2", "#ffd770"][parseInt(liquid.slice(1), 16) % 3]
  paint([[25, 23], [24, 24], [26, 24], [25, 25], [24, 23], [26, 23]], petal)
  fill([[25, 24]], "#ff9f45")

  return g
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
  const grid = build(liquid, accent)
  return (
    <svg viewBox={`0 0 ${W} ${H}`} shapeRendering="crispEdges" className={className} aria-hidden="true">
      {steam && (
        <g className="steam" fill="#ffffff" opacity={0.9}>
          {[[11, 5], [10, 3], [11, 1], [15, 4], [16, 2], [19, 5], [20, 3], [19, 1]].map(([x, y]) => (
            <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} />
          ))}
        </g>
      )}
      {[...grid].map(([key, c]) => {
        const [x, y] = key.split(",").map(Number)
        return <rect key={key} x={x} y={y} width={1} height={1} fill={c} />
      })}
    </svg>
  )
}
