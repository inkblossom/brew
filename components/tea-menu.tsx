"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"
import type { Tea } from "@/lib/teas"
import { useFavorites } from "@/lib/use-favorites"
import { PixelCup } from "./pixel-cup"

export function TeaMenu({ teas }: { teas: Tea[] }) {
  const router = useRouter()
  const { favorites, toggle } = useFavorites()
  const [onlyFavs, setOnlyFavs] = useState(false)
  const [hover, setHover] = useState<string | null>(null)
  const shown = onlyFavs ? teas.filter((t) => favorites.includes(t.id)) : teas
  const hovered = teas.find((t) => t.id === hover)

  return (
    <>
      <div className="mb-6 flex flex-wrap justify-center gap-3">
        <button
          className="pixel-btn pixel-btn-primary"
          onClick={() => router.push(`/tea/${teas[Math.floor(Math.random() * teas.length)].id}`)}
        >
          Surprise me
        </button>
        <button className="pixel-btn" aria-pressed={onlyFavs} onClick={() => setOnlyFavs((v) => !v)}>
          {onlyFavs ? "♥ Favorites only" : "♡ Favorites"}
        </button>
      </div>

      <p className="mb-6 min-h-8 text-center text-xl" aria-live="polite">
        {hovered ? `${hovered.name}: ${hovered.blurb}` : "Pick a cup to begin."}
      </p>

      {shown.length === 0 ? (
        <p className="pixel-box mx-auto max-w-md p-6 text-center">No favorites yet. Open a tea and tap Save.</p>
      ) : (
        <ul className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
          {shown.map((t) => (
            <li key={t.id} className="relative">
              <Link
                href={`/tea/${t.id}`}
                onMouseEnter={() => setHover(t.id)}
                onMouseLeave={() => setHover(null)}
                onFocus={() => setHover(t.id)}
                onBlur={() => setHover(null)}
                className="cup flex flex-col items-center"
              >
                <PixelCup liquid={t.colors.liquid} accent={t.colors.accent} className="w-4/5" />
                <span className="plank" />
                <span className="label-plate font-pixel text-[10px] leading-4">{t.name}</span>
              </Link>
              <button
                onClick={() => toggle(t.id)}
                aria-label={favorites.includes(t.id) ? `Remove ${t.name} from favorites` : `Save ${t.name}`}
                className="absolute right-2 top-2 text-xl"
              >
                {favorites.includes(t.id) ? "♥" : "♡"}
              </button>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
