import {defineType, defineField} from 'sanity'

export const discoveryMethod = defineType({
  name: 'discoveryMethod',
  title: 'Discovery method',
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
      name: 'shortDescription',
      title: 'Short description',
      type: 'text',
      rows: 2,
      description: 'One or two sentences. What does this method detect?',
    }),
    defineField({
      name: 'description',
      title: 'Full description',
      type: 'text',
      rows: 5,
    }),
    defineField({
      name: 'firstUsed',
      title: 'First successful detection year',
      type: 'number',
    }),
  ],
  preview: {
    select: {title: 'name', subtitle: 'shortDescription'},
  },
})
