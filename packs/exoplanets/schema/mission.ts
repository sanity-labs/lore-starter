import {defineType, defineField} from 'sanity'

export const mission = defineType({
  name: 'mission',
  title: 'Mission or facility',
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
      name: 'operator',
      title: 'Operator',
      type: 'string',
      description: 'NASA, ESA, ground-based consortium, etc.',
    }),
    defineField({
      name: 'kind',
      title: 'Kind',
      type: 'string',
      options: {
        list: [
          {title: 'Space telescope', value: 'space'},
          {title: 'Ground-based observatory', value: 'ground'},
          {title: 'Survey consortium', value: 'survey'},
        ],
      },
    }),
    defineField({
      name: 'launchYear',
      title: 'Launch or first-light year',
      type: 'number',
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
    }),
  ],
  preview: {
    select: {title: 'name', subtitle: 'operator'},
  },
})
