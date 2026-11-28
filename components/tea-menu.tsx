"use client"

import Link from "next/link"
import { useState } from "react"
import type { Tea } from "@/lib/teas"
import { PixelCup } from "./pixel-cup"

export function TeaMenu({ teas }: { teas: Tea[] }) {
  const [hover, setHover] = useState<string | null>(null)
  const hovered = teas.find((t) => t.id === hover)

  return (
    <>
      <p className="mb-8 min-h-8 text-center text-xl" aria-live="polite">
        {hovered ? `${hovered.name}: ${hovered.blurb}` : "Pick a cup to begin."}
      </p>

      <ul className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
        {teas.map((t) => (
          <li key={t.id}>
            <Link
              href={`/tea/${t.id}`}
              onMouseEnter={() => setHover(t.id)}
              onMouseLeave={() => setHover(null)}
              onFocus={() => setHover(t.id)}
              onBlur={() => setHover(null)}
              className="cup"
            >
              <PixelCup liquid={t.colors.liquid} accent={t.colors.accent} className="w-full" />
              <span className="label-plate font-pixel text-sm">{t.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  )
}
