import { TeaMenu } from "@/components/tea-menu"
import { TEAS } from "@/lib/teas"

export default function Home() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12">
      <header className="mb-10 text-center">
        <h1 className="font-pixel text-3xl sm:text-4xl">tea party</h1>
      </header>
      <TeaMenu teas={TEAS} />
    </main>
  )
}
