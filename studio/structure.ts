import type {StructureResolver} from 'sanity/structure'

// ড্যাশবোর্ডের বাঁ পাশের মেনু — শুধু সংবাদ ব্যবস্থাপনার অপশন
const NOT_DRAFT = '!(_id in path("drafts.**"))'

export const structure: StructureResolver = (S) =>
   S.list()
    .id('root')
    .title('সংবাদ ব্যবস্থাপনা')
    .items([
      S.listItem()
        .id('add-news')
        .title('➕ নতুন সংবাদ লিখুন')
        .child(S.editor().id('add-news-editor').schemaType('news').documentId(crypto.randomUUID())),

      S.divider(),

      S.listItem()
        .id('all-news')
        .title('সব সংবাদ')
        .child(
          S.documentList()
            .id('all-news-list')
            .title('সব সংবাদ')
            .schemaType('news')
            .filter('_type == "news" && trashed != true')
            .defaultOrdering([{field: 'publishedAt', direction: 'desc'}])
        ),

      S.listItem()
        .id('published-news')
        .title('প্রকাশিত')
        .child(
          S.documentList()
            .id('published-news-list')
            .title('প্রকাশিত সংবাদ')
            .schemaType('news')
            .filter(`_type == "news" && ${NOT_DRAFT} && trashed != true`)
            .defaultOrdering([{field: 'publishedAt', direction: 'desc'}])
        ),

      S.listItem()
        .id('draft-news')
        .title('ড্রাফট')
        .child(
          S.documentList()
            .id('draft-news-list')
            .title('ড্রাফট সংবাদ')
            .schemaType('news')
            .filter('_type == "news" && _id in path("drafts.**")')
        ),

      S.listItem()
        .id('trash-news')
        .title('🗑 ট্র্যাশ')
        .child(
          S.documentList()
            .id('trash-news-list')
            .title('ট্র্যাশে থাকা সংবাদ')
            .schemaType('news')
            .filter('_type == "news" && trashed == true')
        ),

      S.divider(),

      S.listItem()
        .id('categories')
        .title('ক্যাটাগরি')
        .child(
          S.documentList()
            .id('category-list')
            .title('ক্যাটাগরি')
            .schemaType('category')
            .filter('_type == "category"')
            .defaultOrdering([{field: 'order', direction: 'asc'}])
        ),

      S.listItem()
        .id('authors')
        .title('লেখক')
        .child(S.documentList().id('author-list').title('লেখক').schemaType('author').filter('_type == "author"')),
    ])
