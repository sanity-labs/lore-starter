import {defineType, defineField} from 'sanity'

export const exoplanet = defineType({
  name: 'exoplanet',
  title: 'Exoplanet',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {source: 'name', maxLength: 96},
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 4,
      description: 'A short, evocative paragraph. What is interesting about this world?',
    }),
    defineField({
      name: 'hostStar',
      title: 'Host star',
      type: 'reference',
      to: [{type: 'hostStar'}],
    }),
    defineField({
      name: 'discoveryMethod',
      title: 'Discovery method',
      type: 'reference',
      to: [{type: 'discoveryMethod'}],
    }),
    defineField({
      name: 'mission',
      title: 'Discovery mission or facility',
      type: 'reference',
      to: [{type: 'mission'}],
    }),
    defineField({
      name: 'discoveryYear',
      title: 'Discovery year',
      type: 'number',
      validation: (r) => r.min(1990).max(new Date().getFullYear()),
    }),
    defineField({
      name: 'orbitalPeriodDays',
      title: 'Orbital period (days)',
      type: 'number',
    }),
    defineField({
      name: 'radiusEarths',
      title: 'Radius (Earth radii)',
      type: 'number',
    }),
    defineField({
      name: 'massEarths',
      title: 'Mass (Earth masses)',
      type: 'number',
    }),
    defineField({
      name: 'equilibriumTempK',
      title: 'Equilibrium temperature (K)',
      type: 'number',
    }),
    defineField({
      name: 'distanceLightYears',
      title: 'Distance from Earth (light-years)',
      type: 'number',
    }),
    defineField({
      name: 'habitableZone',
      title: 'Inside the habitable zone',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'tags',
      title: 'Tags',
      type: 'array',
      of: [{type: 'string'}],
      options: {layout: 'tags'},
    }),
  ],
  preview: {
    select: {
      title: 'name',
      host: 'hostStar.name',
      method: 'discoveryMethod.name',
    },
    prepare: ({title, host, method}) => ({
      title,
      subtitle: [host, method].filter(Boolean).join(' / '),
    }),
  },
})
