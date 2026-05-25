import type {SchemaTypeDefinition} from 'sanity'

import {exoplanet} from './exoplanet'
import {hostStar} from './hostStar'
import {discoveryMethod} from './discoveryMethod'
import {mission} from './mission'

/**
 * Schema types for the exoplanets pack.
 *
 * Consumed by:
 * - the Lore setup playbook, which passes this array to the MCP `deploy_schema` tool
 * - the frontend, which imports the types for type-safe queries
 */
export const schemaTypes: SchemaTypeDefinition[] = [exoplanet, hostStar, discoveryMethod, mission]

export {exoplanet, hostStar, discoveryMethod, mission}
