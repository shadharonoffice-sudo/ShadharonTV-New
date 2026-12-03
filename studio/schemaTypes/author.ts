import {defineType, defineField} from 'sanity'

// সংবাদ লেখক
export const author = defineType({
  name: 'author',
  title: 'লেখক',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'লেখকের নাম',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({name: 'role', title: 'পরিচয় / পদবি', type: 'string'}),
    defineField({
      name: 'photo',
      title: 'ছবি',
      type: 'image',
      options: {hotspot: true},
    }),
    defineField({name: 'bio', title: 'সংক্ষিপ্ত পরিচিতি', type: 'text', rows: 3}),
  ],
  preview: {
    select: {title: 'name', subtitle: 'role', media: 'photo'},
  },
})
