import Link from "next/link"

const notes = [
  { title: "Know your leaves", body: "Meet the tea plant, discover herbal infusions, and learn what makes each cup different." },
  { title: "Follow the flavour", body: "Explore where a tea comes from and the aromas, textures, and tastes you might find in the cup." },
  { title: "Brew with care", body: "Use a simple starting recipe for water temperature, leaf quantity, and steeping time." },
]

export default function AboutPage() {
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
          <Link href="/">The tea cabinet</Link>
        </nav>
      </header>

      <Link href="/" className="breadcrumb">← <span>Back to the tea cabinet</span></Link>

      <section className="about-hero">
        <span className="eyebrow">A note from the tea table</span>
        <h1 className="about-title">A little more about <em>tea party.</em></h1>
        <p className="about-intro">
          A small, cosy corner of the internet for people who like to know what’s in their cup.
          Explore the plants, places, flavours, and tiny rituals behind a good brew.
        </p>
        <div className="about-stamp" aria-hidden="true">steep<br />slowly<br />♡</div>
      </section>

      <section className="about-notes" aria-label="What you can discover">
        {notes.map((note, index) => (
          <article className="about-note" key={note.title}>
            <span className="about-note-number">0{index + 1}</span>
            <h2>{note.title}</h2>
            <p>{note.body}</p>
          </article>
        ))}
      </section>

      <section className="about-bottom">
        <div>
          <p className="section-kicker">Your next cup is waiting</p>
          <h2 className="section-title">Ready to put the kettle on?</h2>
        </div>
        <Link href="/" className="pixel-btn pixel-btn-primary">Explore the tea cabinet ↗</Link>
      </section>

      <footer className="site-footer">
        <strong>tea party ♡</strong>
        <span>A slower way to get to know your tea.</span>
        <span>Made for curious sippers.</span>
      </footer>
    </main>
  )
}
