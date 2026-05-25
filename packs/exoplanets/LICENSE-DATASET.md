# Exoplanets dataset attribution

The astronomical data in this pack is sourced from the NASA Exoplanet Archive.

> This research has made use of the NASA Exoplanet Archive, which is operated by the California Institute of Technology, under contract with the National Aeronautics and Space Administration under the Exoplanet Exploration Program.

URL: https://exoplanetarchive.ipac.caltech.edu/

## License

NASA Exoplanet Archive data is in the public domain. Use it however you like. Credit is appreciated, not required.

## Descriptions and curation

The handcrafted descriptions in `seed.json`, the prompts in `prompts/`, and the React components in `components/` are MIT licensed under the parent repository.

## What changes if you re-fetch

The `dataset/fetch.ts` script pulls the latest pscomppars table from NASA and rebuilds `seed.json`. It does not regenerate descriptions. Worlds added by fetching will have empty `description` fields. You can fill them in by hand or use the Agent API `transform` action to draft them.
