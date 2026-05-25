/**
 * Refresh the exoplanets seed from the NASA Exoplanet Archive.
 *
 * Run: pnpm --filter=@lore/exoplanets fetch
 *
 * The handcrafted seed in seed.json is what ships with the pack. This fetcher
 * is for maintainers who want to regenerate a larger seed (up to ~500 entries)
 * from the live catalog. The output replaces seed.json.
 *
 * Source: NASA Exoplanet Archive TAP service, table `pscomppars` (Planetary
 * Systems Composite Parameters), which has consolidated values per planet.
 */

import {writeFile} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'
import {dirname, resolve} from 'node:path'

const __dirname = dirname(fileURLToPath(import.meta.url))

const TAP = 'https://exoplanetarchive.ipac.caltech.edu/TAP/sync'

const COLUMNS = [
  'pl_name',
  'hostname',
  'discoverymethod',
  'disc_year',
  'disc_facility',
  'pl_orbper',
  'pl_rade',
  'pl_masse',
  'pl_eqt',
  'sy_dist',
  'st_spectype',
  'st_teff',
  'st_mass',
  'st_rad',
].join(',')

const LIMIT = 500

interface RawRow {
  pl_name: string
  hostname: string
  discoverymethod: string
  disc_year: number
  disc_facility: string
  pl_orbper: number | null
  pl_rade: number | null
  pl_masse: number | null
  pl_eqt: number | null
  sy_dist: number | null // parsecs
  st_spectype: string | null
  st_teff: number | null
  st_mass: number | null
  st_rad: number | null
}

const PARSEC_TO_LY = 3.26156

function slugify(s: string): string {
  return s
    .toLowerCase()
    .replace(/\+/g, '-')
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
}

async function main() {
  const query = `select+top+${LIMIT}+${COLUMNS}+from+pscomppars+where+default_flag=1+order+by+disc_year+desc`
  const url = `${TAP}?query=${query}&format=json`

  console.log(`Fetching from ${url}`)
  const res = await fetch(url)
  if (!res.ok) throw new Error(`NASA TAP returned ${res.status}`)
  const rows = (await res.json()) as RawRow[]

  const methods = new Map<string, object>()
  const missions = new Map<string, object>()
  const stars = new Map<string, object>()
  const planets: object[] = []

  for (const row of rows) {
    if (!row.pl_name || !row.hostname) continue

    const methodSlug = slugify(row.discoverymethod ?? 'unknown')
    if (!methods.has(methodSlug)) {
      methods.set(methodSlug, {
        _id: `method-${methodSlug}`,
        _type: 'discoveryMethod',
        name: row.discoverymethod,
        slug: {_type: 'slug', current: methodSlug},
      })
    }

    const missionSlug = slugify(row.disc_facility ?? 'unknown')
    if (!missions.has(missionSlug)) {
      missions.set(missionSlug, {
        _id: `mission-${missionSlug}`,
        _type: 'mission',
        name: row.disc_facility,
        slug: {_type: 'slug', current: missionSlug},
      })
    }

    const starSlug = slugify(row.hostname)
    if (!stars.has(starSlug)) {
      stars.set(starSlug, {
        _id: `hostStar-${starSlug}`,
        _type: 'hostStar',
        name: row.hostname,
        slug: {_type: 'slug', current: starSlug},
        spectralType: row.st_spectype ?? undefined,
        temperatureK: row.st_teff ?? undefined,
        massSolar: row.st_mass ?? undefined,
        radiusSolar: row.st_rad ?? undefined,
        distanceLightYears: row.sy_dist != null ? +(row.sy_dist * PARSEC_TO_LY).toFixed(2) : undefined,
      })
    }

    const planetSlug = slugify(row.pl_name)
    planets.push({
      _id: `exoplanet-${planetSlug}`,
      _type: 'exoplanet',
      name: row.pl_name,
      slug: {_type: 'slug', current: planetSlug},
      hostStar: {_type: 'reference', _ref: `hostStar-${starSlug}`},
      discoveryMethod: {_type: 'reference', _ref: `method-${methodSlug}`},
      mission: {_type: 'reference', _ref: `mission-${missionSlug}`},
      discoveryYear: row.disc_year ?? undefined,
      orbitalPeriodDays: row.pl_orbper ?? undefined,
      radiusEarths: row.pl_rade ?? undefined,
      massEarths: row.pl_masse ?? undefined,
      equilibriumTempK: row.pl_eqt ?? undefined,
      distanceLightYears: row.sy_dist != null ? +(row.sy_dist * PARSEC_TO_LY).toFixed(2) : undefined,
    })
  }

  const out = [
    ...methods.values(),
    ...missions.values(),
    ...stars.values(),
    ...planets,
  ]

  const outPath = resolve(__dirname, 'seed.json')
  await writeFile(outPath, JSON.stringify(out, null, 2))
  console.log(`Wrote ${out.length} documents to ${outPath}`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
