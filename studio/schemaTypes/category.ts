import {defineType, defineField} from 'sanity'
import {bnSlugify} from './bnSlugify'

// ক্যাটাগরি (বিভাগ) — আলাদা document, তাই এখান থেকেই নাম বদলানো/নতুন বিভাগ যোগ করা যাবে
export const category = defineType({
  name: 'category',
  title: 'ক্যাটাগরি',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'ক্যাটাগরির নাম',
      type: 'string',
      validation: (Rule) => Rule.required().max(60),
    }),
    defineField({
      name: 'slug',
      title: 'URL',
      type: 'slug',
      options: {source: 'title', maxLength: 60, slugify: bnSlugify},
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'order',
      title: 'ক্রম (ছোট সংখ্যা আগে দেখাবে)',
      type: 'number',
      initialValue: 100,
    }),
    defineField({
      name: 'description',
      title: 'সংক্ষিপ্ত বিবরণ',
      type: 'text',
      rows: 2,
    }),
  ],
  orderings: [
    {title: 'ক্রম অনুযায়ী', name: 'orderAsc', by: [{field: 'order', direction: 'asc'}]},
  ],
  preview: {
    select: {title: 'title', subtitle: 'slug.current'},
  },
})
