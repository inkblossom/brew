"use client"

import { useFavorites } from "@/lib/use-favorites"

export function FavoriteButton({ id }: { id: string }) {
  const { favorites, toggle } = useFavorites()
  const on = favorites.includes(id)
  return (
    <button className="pixel-btn" onClick={() => toggle(id)} aria-pressed={on}>
      {on ? "♥ Saved" : "♡ Save"}
    </button>
  )
}
