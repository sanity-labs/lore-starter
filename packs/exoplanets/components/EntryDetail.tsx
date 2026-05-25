export interface ExoplanetDetailProps {
  name: string
  description?: string
  hostStar?: {name: string; spectralType?: string; distanceLightYears?: number}
  discoveryMethod?: {name: string}
  mission?: {name: string}
  discoveryYear?: number
  orbitalPeriodDays?: number
  radiusEarths?: number
  massEarths?: number
  equilibriumTempK?: number
  distanceLightYears?: number
  habitableZone?: boolean
  tags?: string[]
}

function Stat({label, value, unit}: {label: string; value?: number | string; unit?: string}) {
  if (value == null) return null
  const display = typeof value === 'number' ? value.toLocaleString() : value
  return (
    <div className="border-b border-white/5 py-3">
      <dt className="text-xs uppercase tracking-wider text-white/40">{label}</dt>
      <dd className="mt-1 font-mono text-lg text-white">
        {display}
        {unit ? <span className="ml-1 text-sm text-white/40">{unit}</span> : null}
      </dd>
    </div>
  )
}

export function EntryDetail(props: ExoplanetDetailProps) {
  const {
    name,
    description,
    hostStar,
    discoveryMethod,
    mission,
    discoveryYear,
    orbitalPeriodDays,
    radiusEarths,
    massEarths,
    equilibriumTempK,
    distanceLightYears,
    habitableZone,
    tags,
  } = props

  return (
    <article className="mx-auto max-w-3xl px-6 py-12">
      <header className="border-b border-white/10 pb-8">
        <p className="font-mono text-xs uppercase tracking-widest text-white/40">exoplanet</p>
        <h1 className="mt-2 font-mono text-4xl text-white">{name}</h1>
        {hostStar ? (
          <p className="mt-2 text-white/60">
            orbiting <span className="text-white/90">{hostStar.name}</span>
            {hostStar.spectralType ? ` (${hostStar.spectralType})` : null}
          </p>
        ) : null}
        {habitableZone ? (
          <p className="mt-4 inline-block rounded-full bg-[#f5c542]/15 px-3 py-1 text-xs uppercase tracking-wider text-[#f5c542]">
            Inside the habitable zone
          </p>
        ) : null}
      </header>

      {description ? (
        <section className="prose prose-invert max-w-none py-8 text-lg leading-relaxed text-white/80">
          <p>{description}</p>
        </section>
      ) : null}

      <section>
        <h2 className="font-mono text-xs uppercase tracking-widest text-white/40">Physical</h2>
        <dl className="mt-2">
          <Stat label="Radius" value={radiusEarths} unit="R⊕" />
          <Stat label="Mass" value={massEarths} unit="M⊕" />
          <Stat label="Equilibrium temperature" value={equilibriumTempK} unit="K" />
          <Stat label="Distance from Earth" value={distanceLightYears} unit="ly" />
        </dl>
      </section>

      <section className="mt-8">
        <h2 className="font-mono text-xs uppercase tracking-widest text-white/40">Orbit</h2>
        <dl className="mt-2">
          <Stat label="Orbital period" value={orbitalPeriodDays} unit="days" />
        </dl>
      </section>

      <section className="mt-8">
        <h2 className="font-mono text-xs uppercase tracking-widest text-white/40">Discovery</h2>
        <dl className="mt-2">
          <Stat label="Year" value={discoveryYear} />
          <Stat label="Method" value={discoveryMethod?.name} />
          <Stat label="Mission" value={mission?.name} />
        </dl>
      </section>

      {tags && tags.length > 0 ? (
        <section className="mt-8">
          <h2 className="font-mono text-xs uppercase tracking-widest text-white/40">Tags</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-white/10 px-3 py-1 text-sm text-white/70"
              >
                {tag}
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </article>
  )
}
