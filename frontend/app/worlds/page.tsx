import {sanityClient} from '../../lib/sanity/client'
import {ALL_WORLDS_QUERY} from '../../lib/sanity/queries'
import {components} from '../../lib/pack'

const {EntryCard} = components

export const revalidate = 60

export const metadata = {
  title: 'All worlds / Lore',
}

export default async function WorldsPage() {
  const worlds = await sanityClient.fetch(ALL_WORLDS_QUERY)

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <header className="border-b border-white/10 pb-8">
        <p className="font-mono text-xs uppercase tracking-widest text-white/40">all entries</p>
        <h1 className="mt-2 font-mono text-3xl text-white">Worlds</h1>
        <p className="mt-2 text-sm text-white/50">
          {worlds.length} confirmed exoplanets in your dataset.
        </p>
      </header>

      <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {worlds.map((world) => (
          <li key={world._id}>
            <EntryCard
              slug={world.slug ?? ''}
              name={world.name ?? ''}
              hostStarName={world.hostStarName ?? undefined}
              radiusEarths={world.radiusEarths ?? undefined}
              distanceLightYears={world.distanceLightYears ?? undefined}
              habitableZone={world.habitableZone ?? false}
              tags={world.tags ?? []}
            />
          </li>
        ))}
      </ul>
    </div>
  )
}
