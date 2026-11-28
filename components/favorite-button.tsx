"use client"

import { useFavorites } from "@/lib/use-favorites"

export function FavoriteButton({ id }: { id: string }) {
  const { favorites, toggle } = useFavorites()
  const isSaved = favorites.includes(id)

  return (
    <button
      type="button"
      className="action-button action-button-secondary"
      onClick={() => toggle(id)}
      aria-pressed={isSaved}
    >
      <span aria-hidden="true">{isSaved ? "♥" : "♡"}</span>
      {isSaved ? "Saved to your shelf" : "Save to your shelf"}
    </button>
  )
}
