# Shadharon TV — Sanity Studio

এই ফোল্ডারটি Shadharon TV-এর Sanity Studio। এটি `ivltg9o7` project-এর `production` dataset ব্যবহার করে।

## চালু করা

```powershell
npm install
npm run dev
```

তারপর টার্মিনালে দেখানো localhost ঠিকানাটি ব্রাউজারে খুলুন (সাধারণত http://localhost:3333)।

## Build পরীক্ষা

```powershell
npm run build
```

## Sanity-তে থাকা সংবাদ পরীক্ষা (শুধু পড়বে)

```powershell
npm run test:sanity
```

এই কমান্ড সর্বশেষ ৫টি `news` document পড়বে; কোনো ডেটা তৈরি, সম্পাদনা বা মুছে ফেলবে না।

## গুরুত্বপূর্ণ

- `schemaTypes/news.ts`-এ বর্তমান সংবাদ Schema রাখা হয়েছে।
- `schemaTypes/index.ts`-এ সব Schema register করতে হবে।
- `sanity.config.ts` ও `sanity.cli.ts`-এ project ID এবং dataset সেট করা আছে।
- `node_modules/` এবং `.sanity/` ZIP বা GitHub-এ রাখার প্রয়োজন নেই। `npm install` এগুলো আবার তৈরি করবে।
- এই Studio-তে Publish করলে `production` dataset-এর কনটেন্ট বদলাতে পারে। তাই বাস্তব সংবাদ Publish করার আগে যাচাই করুন।
- এই পরিবর্তনে কোনো সংবাদ document বা dataset পরিবর্তন করা হয়নি।
