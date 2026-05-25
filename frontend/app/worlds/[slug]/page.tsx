import {notFound} from 'next/navigation'

import {sanityClient} from '../../../lib/sanity/client'
import {WORLD_BY_SLUG_QUERY, WORLD_SLUGS_QUERY} from '../../../lib/sanity/queries'
import {components} from '../../../lib/pack'

const {EntryDetail} = components

export const revalidate = 60

export async function generateStaticParams() {
  const slugs = await sanityClient.fetch(WORLD_SLUGS_QUERY)
  return slugs.filter(Boolean).map((slug) => ({slug: slug as string}))
}

interface PageProps {
  params: Promise<{slug: string}>
}

export async function generateMetadata({params}: PageProps) {
  const {slug} = await params
  const world = await sanityClient.fetch(WORLD_BY_SLUG_QUERY, {slug})
  if (!world) return {title: 'Not found / Lore'}
  return {
    title: `${world.name} / Lore`,
    description: world.description ?? undefined,
  }
}

export default async function WorldPage({params}: PageProps) {
  const {slug} = await params
  const world = await sanityClient.fetch(WORLD_BY_SLUG_QUERY, {slug})

  if (!world) notFound()

  return (
    <EntryDetail
      name={world.name ?? ''}
      description={world.description ?? undefined}
      hostStar={
        world.hostStar
          ? {
              name: world.hostStar.name ?? '',
              spectralType: world.hostStar.spectralType ?? undefined,
              distanceLightYears: world.hostStar.distanceLightYears ?? undefined,
            }
          : undefined
      }
      discoveryMethod={world.discoveryMethod ? {name: world.discoveryMethod.name ?? ''} : undefined}
      mission={world.mission ? {name: world.mission.name ?? ''} : undefined}
      discoveryYear={world.discoveryYear ?? undefined}
      orbitalPeriodDays={world.orbitalPeriodDays ?? undefined}
      radiusEarths={world.radiusEarths ?? undefined}
      massEarths={world.massEarths ?? undefined}
      equilibriumTempK={world.equilibriumTempK ?? undefined}
      distanceLightYears={world.distanceLightYears ?? undefined}
      habitableZone={world.habitableZone ?? false}
      tags={world.tags ?? []}
    />
  )
}
