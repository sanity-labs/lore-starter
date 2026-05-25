import {defineType, defineField} from 'sanity'

export const hostStar = defineType({
  name: 'hostStar',
  title: 'Host star',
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
      name: 'spectralType',
      title: 'Spectral type',
      type: 'string',
      description: 'Examples: G2V, M5.5V, K0V.',
    }),
    defineField({
      name: 'temperatureK',
      title: 'Surface temperature (K)',
      type: 'number',
    }),
    defineField({
      name: 'massSolar',
      title: 'Mass (solar masses)',
      type: 'number',
    }),
    defineField({
      name: 'radiusSolar',
      title: 'Radius (solar radii)',
      type: 'number',
    }),
    defineField({
      name: 'distanceLightYears',
      title: 'Distance from Earth (light-years)',
      type: 'number',
    }),
    defineField({
      name: 'constellation',
      title: 'Constellation',
      type: 'string',
    }),
    defineField({
      name: 'notes',
      title: 'Notes',
      type: 'text',
      rows: 3,
    }),
  ],
  preview: {
    select: {title: 'name', subtitle: 'spectralType'},
  },
})
