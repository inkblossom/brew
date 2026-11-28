import Link from "next/link"
import { notFound } from "next/navigation"
import { BrewTimer } from "@/components/brew-timer"
import { FavoriteButton } from "@/components/favorite-button"
import { PixelCup } from "@/components/pixel-cup"
import { TEAS, getTea } from "@/lib/teas"

export function generateStaticParams() {
  return TEAS.map((tea) => ({ id: tea.id }))
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const tea = getTea((await params).id)
  return { title: tea ? `${tea.name} · Tea Party` : "Tea Party" }
}

export default async function TeaPage({ params }: { params: Promise<{ id: string }> }) {
  const tea = getTea((await params).id)
  if (!tea) notFound()
  const brew = tea.brewing

  const stats = [
    { value: `${brew.temperature}°C`, label: "Water temperature" },
    { value: `${brew.teaAmount} g`, label: "Tea leaves" },
    { value: `${brew.waterAmount} mL`, label: "Water" },
    {
      value: brew.steepingTime < 60 ? `${brew.steepingTime} sec` : `${Math.round(brew.steepingTime / 60)} min`,
      label: tea.id === "matcha" ? "Whisking time" : "Steeping time",
    },
  ]

  return (
    <main className="site-shell tea-page">
      <header className="site-nav">
        <Link href="/" className="brand" aria-label="Tea Party home">
          <span className="brand-seal" aria-hidden="true">✳</span>
          <span>
            <span className="brand-name">tea party</span>
            <span className="brand-subtitle">a little tea journal</span>
          </span>
        </Link>
        <nav className="nav-links" aria-label="Main navigation">
          <Link href="/about">The tea guide</Link>
          <Link href="/">All teas</Link>
        </nav>
      </header>

      <Link href="/" className="breadcrumb">← <span>Back to the tea cabinet</span></Link>

      <section className="tea-profile-card" aria-labelledby="tea-name">
        <div className={`tea-profile-art profile-art-${tea.id}`}>
          <PixelCup liquid={tea.colors.liquid} accent={tea.colors.accent} className="profile-cup" />
        </div>
        <div className="tea-profile-copy">
          <span className="tea-category-label">{tea.category} · A closer look</span>
          <h1 id="tea-name" className="tea-name">{tea.name}</h1>
          <p className="tea-scientific">{tea.scientificName}</p>
          <p className="tea-description">{tea.description}</p>

          <dl className="tea-facts">
            <div>
              <dt>Scientific name</dt>
              <dd><em>{tea.scientificName}</em></dd>
            </div>
            <div>
              <dt>Origin</dt>
              <dd>{tea.origin}</dd>
            </div>
            <div>
              <dt>Tea family</dt>
              <dd>{tea.category === "Herbal" ? "Herbal infusion" : "Camellia sinensis"}</dd>
            </div>
            <div>
              <dt>Character</dt>
              <dd>{tea.blurb}</dd>
            </div>
          </dl>

          <div className="flavor-row" aria-label="Flavor profile">
            {tea.flavorProfile.map((flavor) => <span className="flavor-tag" key={flavor}>{flavor}</span>)}
          </div>
          <div className="profile-actions">
            <FavoriteButton id={tea.id} />
          </div>
        </div>
      </section>

      <section className="brewing-section" aria-labelledby="brewing-title">
        <div className="brewing-heading">
          <div>
            <p className="section-kicker">A small ritual</p>
            <h2 id="brewing-title" className="section-title">How to brew it</h2>
          </div>
          <p>A lovely place to start. Adjust to taste.</p>
        </div>
        <div className="brew-stats">
          {stats.map((stat) => (
            <div key={stat.label} className="brew-stat">
              <div className="brew-stat-value">{stat.value}</div>
              <div className="brew-stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
        <p className="brew-note">
          Brewing suggestions vary by harvest and preparation.
          {brew.infusions ? ` This tea may be infused ${brew.infusions} times.` : ""}
        </p>
      </section>

      <section className="timer-section" aria-labelledby="timer-title">
        <div className="timer-intro">
          <span className="eyebrow">Take a breath</span>
          <h2 id="timer-title">Let the leaves do their thing.</h2>
          <p>Settle in while your tea steeps. We’ll let you know when your cup is ready.</p>
        </div>
        <BrewTimer teaName={tea.name} seconds={brew.steepingTime} liquid={tea.colors.liquid} />
      </section>
    </main>
  )
}
