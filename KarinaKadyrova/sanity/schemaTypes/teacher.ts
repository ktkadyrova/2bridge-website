import { defineField, defineType } from 'sanity'

export const teacher = defineType({
  name: 'teacher',
  title: 'Teacher',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Full Name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'name',
        maxLength: 96,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
        name: 'photo',
        title: 'Photo',
        type: 'image',
        options: {
            hotspot: true,
        },
        fields: [
            {
                name: 'alt',
                type: 'string',
                title: 'Alternative Text',
            }
        ]
    }),
    defineField({
      name: 'languages',
      title: 'Languages',
      type: 'array',
      of: [{ type: 'string' }],
      options: {
        list: [
          { title: 'Armenian', value: 'Armenian' },
          { title: 'Russian', value: 'Russian' },
          { title: 'English', value: 'English' },
        ],
      },
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: 'subjects',
      title: 'Subjects',
      type: 'array',
      of: [{ type: 'string' }], 
      
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: 'price',
      title: 'Price (AMD per hour)',
      type: 'number',
      validation: (rule) => rule.required().min(0),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'array',
      of: [{type: 'block'}], 
    }),
    defineField({
      name: 'isPopular',
      title: 'Is Popular / Featured',
      type: 'boolean',
      initialValue: false,
    }),
  ],
  preview: {
    select: {
      title: 'name',
      media: 'photo',
      subtitle: 'subjects.0'
    },
  },
})
