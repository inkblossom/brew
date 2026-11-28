import { TeaMenu } from "@/components/tea-menu"
import { PixelCup } from "@/components/pixel-cup"
import { TEAS } from "@/lib/teas"
import Link from "next/link"

export default function Home() {
  const featured = TEAS.find((tea) => tea.id === "green") ?? TEAS[0]

  return (
    <main className="site-shell">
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
          <a href="#collection">Explore the collection</a>
        </nav>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <span className="eyebrow">A collection of leaves & rituals</span>
          <h1 id="hero-title" className="hero-title">A little cup of <em>curiosity.</em></h1>
          <p className="hero-description">
            Wander through the world of tea. Meet the leaves, learn where they come from,
            and find just the right way to steep a quiet moment.
          </p>
          <a className="hero-note" href="#collection"><span aria-hidden="true">✳</span> Find your next favourite cup</a>
        </div>
        <div className="hero-art" aria-label="Illustration of a steaming cup of green tea">
          <PixelCup liquid={featured.colors.liquid} accent={featured.colors.accent} className="hero-cup" />
          <div className="hero-sticker">steep<br />slowly<br />♡</div>
        </div>
      </section>

      <section id="collection" className="collection" aria-labelledby="collection-title">
        <div className="collection-heading">
          <div>
            <p className="section-kicker">The tea cabinet</p>
            <h2 id="collection-title" className="section-title">Choose your cup</h2>
          </div>
          <span className="collection-count">{TEAS.length} little discoveries</span>
        </div>
        <TeaMenu teas={TEAS} />
      </section>

      <footer className="site-footer">
        <strong>tea party ♡</strong>
        <span>A slower way to get to know your tea.</span>
        <span>Made for curious sippers.</span>
      </footer>
    </main>
  )
}
