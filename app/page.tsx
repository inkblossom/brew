import { TeaMenu } from "@/components/tea-menu"
import { TEAS } from "@/lib/teas"

export default function Home() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12">
      <header className="mb-10 text-center">
        <h1 className="font-pixel mb-4 text-2xl sm:text-3xl">Tea Party</h1>
        <p className="text-xl opacity-80">Learn about tea, discover its origins, and brew the perfect cup.</p>
      </header>
      <TeaMenu teas={TEAS} />
    </main>
  )
}
