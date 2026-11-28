"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useMemo, useState } from "react"
import type { Tea } from "@/lib/teas"
import { useFavorites } from "@/lib/use-favorites"
import { PixelCup } from "./pixel-cup"

type Filter = "all" | "true-tea" | "herbal" | "favorites"

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All teas" },
  { id: "true-tea", label: "From the tea plant" },
  { id: "herbal", label: "Herbal infusions" },
  { id: "favorites", label: "♡ Favourites" },
]

export function TeaMenu({ teas }: { teas: Tea[] }) {
  const router = useRouter()
  const { favorites, toggle } = useFavorites()
  const [filter, setFilter] = useState<Filter>("all")
  const [search, setSearch] = useState("")

  const shown = useMemo(() => {
    const query = search.trim().toLowerCase()
    return teas.filter((tea) => {
      const matchesFilter =
        filter === "all" ||
        (filter === "true-tea" && tea.category !== "Herbal") ||
        (filter === "herbal" && tea.category === "Herbal") ||
        (filter === "favorites" && favorites.includes(tea.id))
      const matchesSearch =
        !query ||
        tea.name.toLowerCase().includes(query) ||
        tea.category.toLowerCase().includes(query) ||
        tea.origin.toLowerCase().includes(query)
      return matchesFilter && matchesSearch
    })
  }, [teas, filter, favorites, search])

  const surpriseMe = () => {
    if (teas.length === 0) return
    const pool = shown.length > 0 ? shown : teas
    const pick = pool[Math.floor(Math.random() * pool.length)]
    router.push(`/tea/${pick.id}`)
  }

  return (
    <div>
      <div className="collection-tools">
        <div className="filter-list" role="group" aria-label="Filter teas">
          {FILTERS.map((item) => (
            <button
              key={item.id}
              type="button"
              className="filter-pill"
              aria-pressed={filter === item.id}
              onClick={() => setFilter(item.id)}
            >
              {item.label}
              {item.id === "favorites" && favorites.length > 0 ? ` · ${favorites.length}` : ""}
            </button>
          ))}
        </div>
        <input
          className="tea-search"
          type="search"
          placeholder="Search teas or origins…"
          aria-label="Search teas or origins"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>

      <div className="tea-grid">
        {shown.length === 0 ? (
          <div className="empty-state">
            <p>{filter === "favorites" && favorites.length === 0 ? "Your tea shelf is empty for now." : "No teas found. Try another search."}</p>
            <button type="button" className="pixel-btn pixel-btn-primary" onClick={() => { setFilter("all"); setSearch("") }}>
              Browse all teas
            </button>
          </div>
        ) : shown.map((tea, index) => {
          const isFavorite = favorites.includes(tea.id)
          return (
            <article className="tea-card" key={tea.id}>
              <Link href={`/tea/${tea.id}`} className="tea-card-link">
                <div className={`tea-art tea-art-${tea.id}`}>
                  <span className="tea-number">{String(index + 1).padStart(2, "0")}</span>
                  <PixelCup liquid={tea.colors.liquid} accent={tea.colors.accent} className="menu-cup" />
                </div>
                <div className="tea-card-copy">
                  <span className="tea-card-category">{tea.category} tea</span>
                  <h3 className="tea-card-name">{tea.name}</h3>
                  <p className="tea-card-blurb">{tea.blurb}</p>
                  <span className="tea-card-arrow">Discover this tea ↗</span>
                </div>
              </Link>
              <button
                type="button"
                className="tea-save"
                onClick={() => toggle(tea.id)}
                aria-label={isFavorite ? `Remove ${tea.name} from favourites` : `Save ${tea.name} to favourites`}
                aria-pressed={isFavorite}
                title={isFavorite ? "Remove from favourites" : "Save to favourites"}
              >
                {isFavorite ? "♥" : "♡"}
              </button>
            </article>
          )
        })}
      </div>

      <div className="mt-6 flex justify-center">
        <button type="button" className="pixel-btn pixel-btn-primary" onClick={surpriseMe}>
          Surprise me with a tea ↗
        </button>
      </div>
    </div>
  )
}
