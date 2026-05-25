import {defineQuery} from 'next-sanity'

export const ALL_WORLDS_QUERY = defineQuery(`
  *[_type == "exoplanet"] | order(distanceLightYears asc) {
    _id,
    name,
    "slug": slug.current,
    radiusEarths,
    distanceLightYears,
    habitableZone,
    tags,
    "hostStarName": hostStar->name
  }
`)

export const WORLD_BY_SLUG_QUERY = defineQuery(`
  *[_type == "exoplanet" && slug.current == $slug][0] {
    _id,
    name,
    description,
    discoveryYear,
    orbitalPeriodDays,
    radiusEarths,
    massEarths,
    equilibriumTempK,
    distanceLightYears,
    habitableZone,
    tags,
    "hostStar": hostStar-> {
      name,
      spectralType,
      distanceLightYears
    },
    "discoveryMethod": discoveryMethod-> { name },
    "mission": mission-> { name }
  }
`)

export const STATS_QUERY = defineQuery(`
  {
    "totalCount": count(*[_type == "exoplanet"]),
    "habitableCount": count(*[_type == "exoplanet" && habitableZone == true])
  }
`)

export const WORLD_SLUGS_QUERY = defineQuery(`
  *[_type == "exoplanet" && defined(slug.current)][].slug.current
`)

export const AGENT_CONTEXT_QUERY = defineQuery(`
  *[_type == "exoplanet"] | order(_updatedAt desc) [0...50] {
    name,
    description,
    radiusEarths,
    massEarths,
    equilibriumTempK,
    distanceLightYears,
    habitableZone,
    "hostStar": hostStar->name,
    "discoveryMethod": discoveryMethod->name,
    "mission": mission->name,
    discoveryYear,
    tags
  }
`)
