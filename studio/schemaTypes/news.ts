import {defineType, defineField} from 'sanity'
import {bnSlugify} from './bnSlugify'

// ========================================
// সংবাদ (News) Schema
// ========================================

export const news = defineType({
  name: 'news',
  title: 'সংবাদ',
  type: 'document',

  groups: [
    {name: 'content', title: 'সংবাদ', default: true},
    {name: 'seo', title: 'SEO'},
    {name: 'settings', title: 'সেটিং / ট্র্যাশ'},
  ],

  fields: [
    // শিরোনাম
    defineField({
      name: 'title',
      title: 'সংবাদের শিরোনাম',
      type: 'string',
      group: 'content',
      validation: (Rule) => Rule.required().max(150),
    }),

    // URL (slug) — শিরোনাম থেকে নিজে নিজে ইংরেজি অক্ষরে তৈরি হয়
    defineField({
      name: 'slug',
      title: 'সংবাদের URL',
      type: 'slug',
      group: 'content',
      options: {source: 'title', maxLength: 96, slugify: bnSlugify},
      validation: (Rule) => Rule.required(),
    }),

    // ক্যাটাগরি (আলাদা document থেকে বেছে নেওয়া হয়)
    defineField({
      name: 'category',
      title: 'সংবাদের বিভাগ',
      type: 'reference',
      group: 'content',
      to: [{type: 'category'}],
      options: {disableNew: false},
      validation: (Rule) => Rule.required(),
    }),

    // ছবি + alt + ক্যাপশন
    defineField({
      name: 'image',
      title: 'সংবাদের ছবি',
      type: 'image',
      group: 'content',
      options: {hotspot: true},
      fields: [
        defineField({name: 'alt', title: 'ছবির বিবরণ (SEO)', type: 'string'}),
        defineField({name: 'caption', title: 'ছবির ক্যাপশন', type: 'string'}),
      ],
      validation: (Rule) => Rule.required(),
    }),

    // সংক্ষিপ্ত বিবরণ
    defineField({
      name: 'subtitle',
      title: 'সংক্ষিপ্ত বিবরণ',
      type: 'text',
      group: 'content',
      rows: 3,
      validation: (Rule) => Rule.max(500),
    }),

    // বিস্তারিত — সাধারণ লেখা, প্রতি লাইন = একটি অনুচ্ছেদ
    defineField({
      name: 'body',
      title: 'সংবাদের বিস্তারিত',
      type: 'text',
      group: 'content',
      rows: 15,
      description: 'নতুন অনুচ্ছেদের জন্য Enter চাপুন।',
      validation: (Rule) => Rule.required(),
    }),

    // বাংলা তারিখ (পেজে দেখানোর জন্য)
    defineField({
      name: 'date',
      title: 'প্রকাশের তারিখ',
      type: 'string',
      group: 'content',
      initialValue: () =>
        new Date().toLocaleDateString('bn-BD', {
          day: 'numeric',
          month: 'long',
          year: 'numeric',
        }),
      validation: (Rule) => Rule.required(),
    }),

    // আসল সময় (সাজানোর জন্য)
    defineField({
      name: 'publishedAt',
      title: 'প্রকাশের সময়',
      type: 'datetime',
      group: 'content',
      initialValue: () => new Date().toISOString(),
      validation: (Rule) => Rule.required(),
    }),

    // সূত্র
    defineField({
      name: 'source',
      title: 'সংবাদের সূত্র',
      type: 'string',
      group: 'content',
    }),

    // লেখক (আলাদা document থেকে)
    defineField({
      name: 'author',
      title: 'লেখক',
      type: 'reference',
      group: 'content',
      to: [{type: 'author'}],
    }),

    // পুরোনো ফরম্যাটের লেখক তথ্য (পুরোনো সংবাদ import-এর জন্য রাখা হয়েছে)
    defineField({
      name: 'meta_information',
      title: 'লেখক ও অতিরিক্ত তথ্য',
      type: 'object',
      group: 'content',
      description: 'উপরে "লেখক" বেছে নিলে এখানে লেখকের নাম দিতে হবে না। শুধু পড়ার সময় দিন।',
      fields: [
        defineField({name: 'author', title: 'লেখকের নাম (ঐচ্ছিক)', type: 'string'}),
        defineField({name: 'role', title: 'লেখকের পরিচয় (ঐচ্ছিক)', type: 'string'}),
        defineField({
          name: 'reading_time',
          title: 'পড়ার সময়',
          type: 'string',
          initialValue: '১ মিনিট',
        }),
      ],
    }),

    // SEO
    defineField({
      name: 'seo',
      title: 'SEO',
      type: 'object',
      group: 'seo',
      description: 'ফাঁকা রাখলে শিরোনাম ও সংক্ষিপ্ত বিবরণ ব্যবহার হবে।',
      fields: [
        defineField({
          name: 'metaTitle',
          title: 'Meta Title (সর্বোচ্চ ৭০ অক্ষর)',
          type: 'string',
          validation: (Rule) => Rule.max(70),
        }),
        defineField({
          name: 'metaDescription',
          title: 'Meta Description (সর্বোচ্চ ১৬০ অক্ষর)',
          type: 'text',
          rows: 3,
          validation: (Rule) => Rule.max(160),
        }),
      ],
    }),

    // ট্র্যাশ — চিহ্ন দিলে সংবাদ ওয়েবসাইট থেকে সরে যায়, কিন্তু Sanity-তে থেকে যায়
    defineField({
      name: 'trashed',
      title: 'ট্র্যাশে পাঠান',
      type: 'boolean',
      group: 'settings',
      initialValue: false,
      description:
        'চালু করে Publish করলে সংবাদটি ওয়েবসাইট থেকে সরে যাবে, কিন্তু মুছে যাবে না। পরে বন্ধ করে আবার Publish করলে ফিরে আসবে।',
    }),
  ],

  orderings: [
    {
      title: 'সর্বশেষ সংবাদ',
      name: 'publishedAtDesc',
      by: [{field: 'publishedAt', direction: 'desc'}],
    },
    {
      title: 'পুরোনো সংবাদ',
      name: 'publishedAtAsc',
      by: [{field: 'publishedAt', direction: 'asc'}],
    },
    {
      title: 'শিরোনাম অনুযায়ী',
      name: 'titleAsc',
      by: [{field: 'title', direction: 'asc'}],
    },
  ],

  preview: {
    select: {
      title: 'title',
      media: 'image',
      category: 'category.title',
      date: 'date',
      trashed: 'trashed',
    },
    prepare({title, media, category, date, trashed}) {
      return {
        title: title || 'শিরোনাম নেই',
        media,
        subtitle: [trashed ? '🗑 ট্র্যাশে' : null, category, date].filter(Boolean).join(' • '),
      }
    },
  },
})
