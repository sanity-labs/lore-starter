export interface ExoplanetHeroProps {
  packName: string
  packTagline: string
  totalCount: number
  habitableCount: number
}

export function EntryHero({packName, packTagline, totalCount, habitableCount}: ExoplanetHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-[#0c0f1f]">
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 30%, #f5c542 0px, transparent 1px), radial-gradient(circle at 80% 70%, #ffffff 0px, transparent 1px), radial-gradient(circle at 50% 50%, #ffffff 0px, transparent 1px)',
          backgroundSize: '120px 120px, 200px 200px, 80px 80px',
        }}
      />
      <div className="relative mx-auto max-w-5xl px-6 py-24">
        <p className="font-mono text-xs uppercase tracking-widest text-[#f5c542]">{packName}</p>
        <h1 className="mt-4 max-w-2xl font-mono text-5xl leading-tight text-white">
          {packTagline}
        </h1>
        <div className="mt-10 flex flex-wrap gap-8 text-sm text-white/60">
          <div>
            <span className="font-mono text-3xl text-white">{totalCount}</span>
            <span className="ml-2">confirmed worlds</span>
          </div>
          <div>
            <span className="font-mono text-3xl text-[#f5c542]">{habitableCount}</span>
            <span className="ml-2">inside a habitable zone</span>
          </div>
        </div>
      </div>
    </section>
  )
}
