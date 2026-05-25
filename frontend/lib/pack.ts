/**
 * Active pack loader.
 *
 * The frontend imports schema, components, manifest, and prompts from one
 * place. To switch packs, change the import paths below to point at the
 * desired pack workspace. The LORE_PACK env var exists for runtime checks
 * and display, but the imports themselves are static for tree-shaking.
 */

import {schemaTypes} from '@lore/exoplanets/schema'
import * as components from '@lore/exoplanets/components'
import manifest from '@lore/exoplanets/manifest'

export const pack = {
  name: manifest.name,
  displayName: manifest.displayName,
  description: manifest.description,
  tagline: manifest.tagline,
  rootRoute: manifest.rootRoute,
  themeColor: manifest.themeColor,
  accentColor: manifest.accentColor,
  agentContext: manifest.agentContext,
  source: manifest.source,
}

export {schemaTypes, components}

if (process.env.LORE_PACK && process.env.LORE_PACK !== manifest.name) {
  // eslint-disable-next-line no-console
  console.warn(
    `LORE_PACK=${process.env.LORE_PACK} but the frontend is built against pack "${manifest.name}". ` +
      `Edit lib/pack.ts to switch packs.`,
  )
}
