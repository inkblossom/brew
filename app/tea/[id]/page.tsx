import Link from "next/link"
import { notFound } from "next/navigation"
import { BrewTimer } from "@/components/brew-timer"
import { FavoriteButton } from "@/components/favorite-button"
import { PixelCup } from "@/components/pixel-cup"
import { TEAS, getTea } from "@/lib/teas"

export function generateStaticParams() {
  return TEAS.map((t) => ({ id: t.id }))
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const tea = getTea((await params).id)
  return { title: tea ? `${tea.name} · Tea Party` : "Tea Party" }
}

export default async function TeaPage({ params }: { params: Promise<{ id: string }> }) {
  const tea = getTea((await params).id)
  if (!tea) notFound()
  const b = tea.brewing

  const stats = [
    [`${b.temperature}°C`, "Water temperature"],
    [`${b.teaAmount} g`, "Tea"],
    [`${b.waterAmount} mL`, "Water"],
    [
      b.steepingTime < 60 ? `${b.steepingTime} sec` : `${Math.round(b.steepingTime / 60)} min`,
      tea.id === "matcha" ? "Whisking time" : "Steeping time",
    ],
  ]

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <Link href="/" className="mb-6 inline-block underline">
        ← Back to the tea menu
      </Link>

      <section className="pixel-box mb-8 grid gap-6 p-6 sm:grid-cols-[160px_1fr]">
        <PixelCup liquid={tea.colors.liquid} accent={tea.colors.accent} className="w-full" />
        <div>
          <h1 className="font-pixel mb-1 text-xl">{tea.name}</h1>
          <p className="mb-4 text-sm uppercase tracking-widest opacity-70">{tea.scientificName}</p>
          <dl className="space-y-2">
            <div><dt className="inline font-bold">Scientific name: </dt><dd className="inline italic">{tea.scientificName}</dd></div>
            <div><dt className="inline font-bold">Origin: </dt><dd className="inline">{tea.origin}</dd></div>
            <div><dt className="inline font-bold">Type: </dt><dd className="inline">{tea.category}</dd></div>
            <div><dt className="inline font-bold">Description: </dt><dd className="inline">{tea.description}</dd></div>
            <div><dt className="inline font-bold">Flavor profile: </dt><dd className="inline">{tea.flavorProfile.join(", ")}</dd></div>
          </dl>
          <div className="mt-4">
            <FavoriteButton id={tea.id} />
          </div>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="font-pixel mb-4 text-base">Brewing instructions</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {stats.map(([v, l]) => (
            <div key={l} className="pixel-box p-4 text-center">
              <div className="font-pixel text-lg">{v}</div>
              <div className="mt-1 text-base opacity-70">{l}</div>
            </div>
          ))}
        </div>
        <p className="mt-3 text-base opacity-70">
          Illustrative starting recipe; recommended parameters vary by variety.
          {b.infusions ? ` Typically ${b.infusions} infusions.` : ""}
        </p>
      </section>

      <BrewTimer teaName={tea.name} seconds={b.steepingTime} liquid={tea.colors.liquid} />
    </main>
  )
}
