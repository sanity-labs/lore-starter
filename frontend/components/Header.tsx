import Link from 'next/link'

export function Header({packName}: {packName: string}) {
  return (
    <header className="sticky top-0 z-10 border-b border-white/10 bg-background/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="font-mono text-sm text-white">
          <span className="text-white/40">lore /</span> {packName.toLowerCase()}
        </Link>
        <nav className="flex items-center gap-6 text-sm">
          <Link href="/worlds" className="text-white/70 hover:text-white">
            Worlds
          </Link>
          <a
            href="https://github.com/sanity-labs/lore"
            target="_blank"
            rel="noreferrer"
            className="text-white/70 hover:text-white"
          >
            Source
          </a>
        </nav>
      </div>
    </header>
  )
}
