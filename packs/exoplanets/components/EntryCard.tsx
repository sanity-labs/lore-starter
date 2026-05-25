import Link from 'next/link'

export interface ExoplanetCardProps {
  slug: string
  name: string
  hostStarName?: string
  radiusEarths?: number
  distanceLightYears?: number
  habitableZone?: boolean
  tags?: string[]
}

export function EntryCard(props: ExoplanetCardProps) {
  const {slug, name, hostStarName, radiusEarths, distanceLightYears, habitableZone, tags} = props

  return (
    <Link
      href={`/worlds/${slug}`}
      className="group relative block overflow-hidden rounded-xl border border-white/10 bg-[#0c0f1f] p-5 transition hover:border-white/20 hover:bg-[#10142b]"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="font-mono text-lg text-white">{name}</h3>
          {hostStarName ? (
            <p className="mt-1 text-sm text-white/60">orbiting {hostStarName}</p>
          ) : null}
        </div>
        {habitableZone ? (
          <span className="rounded-full bg-[#f5c542]/15 px-2 py-0.5 text-[10px] uppercase tracking-wider text-[#f5c542]">
            habitable zone
          </span>
        ) : null}
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
        {radiusEarths != null ? (
          <>
            <dt className="text-white/40">Radius</dt>
            <dd className="text-right text-white/90">{radiusEarths.toFixed(2)} R⊕</dd>
          </>
        ) : null}
        {distanceLightYears != null ? (
          <>
            <dt className="text-white/40">Distance</dt>
            <dd className="text-right text-white/90">
              {distanceLightYears.toLocaleString()} ly
            </dd>
          </>
        ) : null}
      </dl>

      {tags && tags.length > 0 ? (
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {tags.slice(0, 3).map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-white/10 px-2 py-0.5 text-[10px] text-white/50"
            >
              {tag}
            </li>
          ))}
        </ul>
      ) : null}
    </Link>
  )
}
