import Link from 'next/link'

import {sanityClient} from '../lib/sanity/client'
import {ALL_WORLDS_QUERY, STATS_QUERY} from '../lib/sanity/queries'
import {components, pack} from '../lib/pack'
import {GenerateButton} from '../components/GenerateButton'

const {EntryHero, EntryCard} = components

export const revalidate = 60

export default async function HomePage() {
  const [worlds, stats] = await Promise.all([
    sanityClient.fetch(ALL_WORLDS_QUERY),
    sanityClient.fetch(STATS_QUERY),
  ])

  const featured = worlds.slice(0, 6)

  return (
    <div>
      <EntryHero
        packName={pack.displayName}
        packTagline={pack.tagline ?? pack.description}
        totalCount={stats.totalCount}
        habitableCount={stats.habitableCount}
      />

      <section className="mx-auto max-w-5xl px-6 py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-mono text-2xl text-white">Featured worlds</h2>
            <p className="mt-1 text-sm text-white/50">
              {worlds.length} confirmed in your dataset. Sorted by distance from Earth.
            </p>
          </div>
          <div className="flex gap-3">
            <GenerateButton />
            <Link
              href="/worlds"
              className="rounded-full border border-white/15 px-4 py-2 text-sm text-white/80 hover:border-white/30 hover:text-white"
            >
              See all
            </Link>
          </div>
        </div>

        <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((world) => (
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
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-16">
        <div className="rounded-2xl border border-white/10 bg-stellar p-8">
          <h2 className="font-mono text-xl text-white">Three things to try</h2>
          <ol className="mt-4 grid grid-cols-1 gap-4 text-sm text-white/70 md:grid-cols-3">
            <li>
              <span className="font-mono text-xs uppercase tracking-widest text-accent">
                Publish
              </span>
              <p className="mt-2">
                Open your hosted Studio. Edit any world. Watch it re-render here.
              </p>
            </li>
            <li>
              <span className="font-mono text-xs uppercase tracking-widest text-accent">
                Generate
              </span>
              <p className="mt-2">
                Click Generate. Type a premise. Agent API drafts a new exoplanet that matches the
                schema.
              </p>
            </li>
            <li>
              <span className="font-mono text-xs uppercase tracking-widest text-accent">Chat</span>
              <p className="mt-2">
                Open the sidebar. Ask the Stargazer. Agent Context answers from your seeded data.
              </p>
            </li>
          </ol>
        </div>
      </section>
    </div>
  )
}
