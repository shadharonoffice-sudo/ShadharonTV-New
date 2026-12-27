/* =====================================================================
   হোম পেজের সব তথ্য এই ফাইলে। শুধু এই ফাইলটাই আপনি বদলাবেন।

   ছবি:   ছবির ফাইল সংশ্লিষ্ট ফোল্ডারে রেখে এখানে পথ লিখুন।
            images/hero/      -> উপরের বড় স্লাইডার (মাপ 1600x500, JPG/WEBP)
            images/singers/   -> শিল্পীর ছবি (মাপ 600x750, JPG/WEBP)
            images/videos/    -> ভিডিওর নিজস্ব থাম্বনেইল (ঐচ্ছিক, 800x500)
            audio/            -> নিজের MP3 ফাইল
          যেমন: img: 'images/singers/rafi.jpg'
   YouTube: yt: 'https://www.youtube.com/watch?v=XXXXXXXXXXX' বা
                'https://youtu.be/XXXXXXXXXXX' বসান। থাম্বনেইল নিজে আসবে,
                কার্ডে চাপ দিলে ভিডিও পপআপে চলবে।
   নতুন কার্ড: নিচের মতো এক লাইন কপি করে যোগ করুন (শেষে কমা দিন)।
   ===================================================================== */
function ph(n){var a=[];for(var i=0;i<n;i++)a.push({name:'NAME',desc:'Short Description',yt:'',img:'',src:''});return a}

window.DATA = {
  /* উপরের স্লাইডার */
  hero: [
    { title: '১০ জন বিজয়ী ১০ লাখ টাকা নগদ পুরস্কার ', desc: 'এখনই রেজিস্ট্রেশন করুন Session 4', img: 'images/hero/hero-gane-gane-4.png', link: 'https://shadharontv.com/registration.html' },
    { title: 'এখনই রেজিস্ট্রেশন করুন Session 4!', desc: 'আয়োজনে: সাধারণ টিভি', img: 'images/hero/hero-gane-gane-4.png', link: 'https://shadharontv.com/registration.html' },
    { title: '১০ জন বিজয়ী ১০ লাখ টাকা নগদ পুরস্কার', desc: 'এখনই রেজিস্ট্রেশন করুন Session 4', img: 'images/hero/hero-gane-gane-4.png', link: 'https://shadharontv.com/registration.html' }
  ],
  /* type: 'video' = YouTube ভিডিও, 'playlist' = YouTube Playlist (কার্ডে চাপলে playlist.html পেজ খোলে), 'singer' = শিল্পী, 'audio' = গান */
  sections: [
    
      
      /* ----------------Session 3 Playlist ------------------*/
    { id: 's3',       title: 'Akash Jowardar',  type: 'video',  more: '#s3',       items: [
       { name: 'Akash Joarddar',  desc: 'Lyricist & Tune', img: '', yt: 'https://youtu.be/IQIUn7vrfOA?si=2GMiOzPivN_WQD0M', src: '' },
       { name: 'Akash Joarddar',  desc: 'Lyricist & Tune', img: '', yt: 'https://youtu.be/0pFxN5_8-Os?si=3A6MDCu4Xvi891nc', src: '' },
       { name: 'Akash Joarddar',  desc: 'Lyricist & Tune', img: '', yt: 'https://youtu.be/oHQVgssu2Ko?si=dPd3RzCbH025SjeQ', src: '' },
       { name: 'Akash Joarddar',  desc: 'Lyricist & Tune', img: '', yt: 'https://youtu.be/5RS7E-FPydc?si=r3EftMYWhKjJVeAn', src: '' },
       { name: 'Akash Joarddar',  desc: 'Lyricist & Tune', img: '', yt: 'https://youtu.be/PLLk12Yl1ns?si=2SMDQXnxPY4rfdxo', src: '' },
       { name: 'Akash Joarddar',  desc: 'Lyricist & Tune', img: '', yt: 'https://youtu.be/HmEmwStuvaA?si=d0G5ZjZ79Y3Ney5Y', src: '' },
       { name: 'Akash Joarddar',  desc: 'Lyricist & Tune', img: '', yt: 'https://youtu.be/qvaJEUZHjSE?si=3JaGzom8EISQh2Tg', src: '' },
       { name: 'Akash Joarddar',  desc: 'Lyricist & Tune', img: '', yt: 'https://youtu.be/f8HPC-VM2nc?si=-65hUlIOnp1ZUA6Q', src: '' },
       { name: 'Akash Joarddar',  desc: 'Lyricist & Tune', img: '', yt: 'https://youtu.be/vIlJea8J-o4?si=WIA4hF0gEndOaKVt', src: '' },
       { name: 'Akash Joarddar',  desc: 'Lyricist & Tune', img: '', yt: 'https://youtu.be/6u9OGj9UnCA?si=wOKkT4KVuXNrER-X', src: '' },
       { name: 'Akash Joarddar',  desc: 'Lyricist & Tune', img: '', yt: 'https://youtu.be/TbAMNzEpev0?si=83o3YPcIStUvrqof', src: '' },
       { name: 'Akash Joarddar',  desc: 'Lyricist & Tune', img: '', yt: 'https://youtu.be/FAde3DylS0c?si=JUgMsi_32W3KAnzo', src: '' },
     ],
     /* দ্বিতীয় লাইন (একই সেকশনে নিচে)। এখানেও আলাদা ভিডিও দিন, এক লাইন কপি করে যোগ করুন। */
     title2: '',   /* চাইলে দ্বিতীয় লাইনের নাম লিখুন, খালি থাকলে নাম দেখাবে না */
     items2: [
       { name: 'Akash Joarddar',  desc: 'Lyricist & Tune', img: '', yt: 'https://youtu.be/giBIh_nNJhg?si=1J0ok5c0DhC-4In7', src: '' },
       { name: 'Akash Joarddar',  desc: 'Lyricist & Tune', img: '', yt: 'https://youtu.be/sLzOxqWrDUI?si=WvN_IkhXsEM7SU4s', src: '' },
       { name: 'Akash Joarddar',  desc: 'Lyricist & Tune', img: '', yt: 'https://youtu.be/ZlE9Yz90Wj8?si=ye2sQIkbv6cDbzID', src: '' },
       { name: 'Akash Joarddar',  desc: 'Lyricist & Tune', img: '', yt: 'https://youtu.be/2A9wjkPx6f0?si=B0LWtzJPceeS_6cl', src: '' },
       { name: 'Akash Joarddar',  desc: 'Lyricist & Tune', img: '', yt: 'https://youtu.be/J1OQVpWx8ac?si=iQoDvdHJgksnLmot', src: '' },
       { name: 'Akash Joarddar',  desc: 'Lyricist & Tune', img: '', yt: 'https://youtu.be/bmiOOTDYlxs?si=33AppR9yc6mgGNyt', src: '' },
       { name: 'Akash Joarddar',  desc: 'Lyricist & Tune', img: '', yt: 'https://youtu.be/BQqVtOrZyT4?si=I-q1ner4Gk4I_zPp', src: '' },
       { name: 'Akash Joarddar',  desc: 'Lyricist & Tune', img: '', yt: 'https://youtu.be/ns1qPrPbMXc?si=IYY26FZVf28Tcmct', src: '' },
       { name: 'Akash Joarddar',  desc: 'Lyricist & Tune', img: '', yt: 'https://youtu.be/oV_dKHNvEUc?si=V2opLrt04x_K08NL', src: '' },
       { name: 'Akash Joarddar',  desc: 'Lyricist & Tune', img: '', yt: 'https://youtu.be/u78YFsXjMtc?si=p2jvlKfqRy-t752o', src: '' }
     ] },

     /* ----------------Session 3 Top List ------------------*/
    { id: 's3top',    title: 'Top List',  type: 'singer', more: '#s3top',    items: [
       { name: 'Mayare Mayare Maya Lagaico', desc: 'JASIKA DIYA', img: '', yt: 'https://youtu.be/PeLQ6WkV4yw?si=pW8nW1Z3-YryanqT', src: '' },
       { name: 'O Priya Tumi Kothay',  desc: 'TORIKUL ISLAM', img: '', yt: 'https://www.youtube.com/watch?v=hcuPDUwX1aA&list=PLQ9rvcwmz_OdCTKvRmlt-gg3rIUAQOZ_L&index=11', src: '' },
       { name: 'এর বেশি ভালোবাসা যায় না', desc: 'TAMAL MANDOL', img: '', yt: 'https://youtu.be/Yb8IZ-D0noI?si=NA9l6nLdEJVzC8FH', src: '' },
       { name: 'কেনো রে চলে গাড়ি অচেনা স্টেশনে', desc: 'AN PAVEL', img: '', yt: 'https://youtu.be/S9JOxFVV45c?si=e5x7AEPsJYksqnOw', src: '' },
       { name: 'যে জন প্রেমের ভাব জানে না',  desc: 'SANJINA AKTER SHILPI', img: '', yt: 'https://youtu.be/n-c_wu7wUiw?si=KuvTy-NqD03jtZP9', src: '' },
       { name: 'রুই কাতলা ইলিশ তো নয়',  desc: 'TORIKUL ISLAM BABU', img: '', yt: 'https://youtu.be/dCQ5DEE0GhQ?si=9wm3y6v4RAFhDVwA', src: '' },
       { name: 'আমার মন্দ স্বভাব জেনেও তুমি', desc: 'RUBEL BAUL', img: '', yt: 'https://youtu.be/QhjLcmXeraA?si=5udY3FfpZb-AygtO', src: '' },
       { name: 'একটা কিছু করো গুরু একটা কিছু',  desc: 'SHOHEL RANA', img: '', yt: 'https://youtu.be/4WujHsFflN0?si=k9fIDRYiYG7OQJMW', src: '' },
       { name: 'কখনো কি আয়নাতে মুখ দেখনি',       desc: 'SHOHEL ARMAN', img: '', yt: 'https://youtu.be/D1B_tHVCTzU?si=Lv_kimv6sss1Z8lZ', src: '' }
     ] },
    /* ===================== Trending Songs (ছোট বর্গ ছবি + গান + শিল্পী, ৩ কলাম × ৪ সারি) =====================
       type: 'songlist'। প্রতিটি লাইন একটি গান:  name = গানের নাম,  desc = শিল্পীর নাম,  yt = YouTube লিংক,  img = নিজের ছবি (খালি রাখলে YouTube থেকে আসবে)।
       - yt-তে ভিডিও লিংক দিলে চাপলে সেকশনের ভেতরেই প্লেয়ার খুলে গান চলবে (পপআপ নেই)।
       - yt-তে Playlist লিংক (…/playlist?list=…) দিলে চাপলে playlist.html পেজ খুলবে।
       - একসাথে ১২টি দেখায় (কম্পিউটারে ৩×৪), তীর বোতামে পরের/আগের পাতা, "View All" চাপলে সব একসাথে।
       - more: '#audio' (বা খালি) থাকলে View All সব গান খুলবে; অন্য পেজের লিংক (যেমন 'playlist.html') দিলে সেই পেজে নেবে।
       - নতুন গান যোগ: নিচের একটি লাইন কপি করে নাম, শিল্পী আর লিংক বদলান (শেষে কমা)। */
    { id: 'audio', title: 'Trending Songs', type: 'songlist', more: '#audio', items: [
       { name: 'Mayare Mayare Maya Lagaico', desc: 'JASIKA DIYA', img: '', yt: 'https://youtu.be/PeLQ6WkV4yw?si=pW8nW1Z3-YryanqT', src: '' },
       { name: 'O Priya Tumi Kothay',  desc: 'TORIKUL ISLAM', img: '', yt: 'https://www.youtube.com/watch?v=hcuPDUwX1aA&list=PLQ9rvcwmz_OdCTKvRmlt-gg3rIUAQOZ_L&index=11', src: '' },
       { name: 'এর বেশি ভালোবাসা যায় না', desc: 'TAMAL MANDOL', img: '', yt: 'https://youtu.be/Yb8IZ-D0noI?si=NA9l6nLdEJVzC8FH', src: '' },
       { name: 'কেনো রে চলে গাড়ি অচেনা স্টেশনে', desc: 'AN PAVEL', img: '', yt: 'https://youtu.be/S9JOxFVV45c?si=e5x7AEPsJYksqnOw', src: '' },
       { name: 'যে জন প্রেমের ভাব জানে না',  desc: 'SANJINA AKTER SHILPI', img: '', yt: 'https://youtu.be/n-c_wu7wUiw?si=KuvTy-NqD03jtZP9', src: '' },
       { name: 'রুই কাতলা ইলিশ তো নয়',  desc: 'TORIKUL ISLAM BABU', img: '', yt: 'https://youtu.be/dCQ5DEE0GhQ?si=9wm3y6v4RAFhDVwA', src: '' },
       { name: 'আমার মন্দ স্বভাব জেনেও তুমি', desc: 'RUBEL BAUL', img: '', yt: 'https://youtu.be/QhjLcmXeraA?si=5udY3FfpZb-AygtO', src: '' },
       { name: 'একটা কিছু করো গুরু একটা কিছু',  desc: 'SHOHEL RANA', img: '', yt: 'https://youtu.be/4WujHsFflN0?si=k9fIDRYiYG7OQJMW', src: '' },
       { name: 'কখনো কি আয়নাতে মুখ দেখনি',       desc: 'SHOHEL ARMAN', img: '', yt: 'https://youtu.be/D1B_tHVCTzU?si=Lv_kimv6sss1Z8lZ', src: '' }
     ] },

    /* ===================== ক্যাটাগরি অনুযায়ী সংবাদ সেকশন =====================
       সংবাদ আসে data/news.json থেকে নিজে নিজে। শুধু category-র নাম বদলালেই সেকশনের সংবাদ বদলে যাবে।
       এখন যে ক্যাটাগরিগুলো আছে (সংখ্যা = কয়টি সংবাদ):
         জাতীয় (42) | বিনোদন (11) | আন্তর্জাতিক (8) | খেলা (5) | রাজনীতি (2) | লাইফস্টাইল (2) | প্রযুক্তি (1) | প্রবাসী সংবাদ (1) | স্বাস্থ্য (1) | বিজ্ঞান ও তথ্যপ্রযুক্তি (1)
       - category: 'জাতীয়'                      → শুধু জাতীয় সংবাদ
       - category: ['খেলা', 'বিনোদন']             → দুই ক্যাটাগরি একসাথে
       - category: 'সব'  (বা লাইনটাই বাদ)          → সব ক্যাটাগরির সর্বশেষ সংবাদ
       - count: কয়টি সংবাদ দেখাবে        - skip: প্রথম কয়টি বাদ দেবে (একই ক্যাটাগরির দুই সেকশনে আলাদা সংবাদ দেখাতে)
       - title না দিলে নিজে বসবে (যেমন "জাতীয় সংবাদ"); more না দিলে "More Info" সেই ক্যাটাগরির পেজে নেবে।
       - প্রতিটি সেকশনের id আলাদা হতে হবে (news-1, news-2, news-3 ...)।
       নতুন নিউজ সেকশন চাইলে নিচের এক লাইন কপি করে category বদলান। */
    { id: 'news-1',   title: 'জাতীয় সংবাদ',    type: 'news', category: 'জাতীয়',  count: 15 },
    { id: 'news-2',   title: 'বিনোদন সংবাদ',    type: 'news', category: 'বিনোদন', count: 15 },
  

/* --------------Session 3 Audio---------------- */
     /*
    { id: 'audio',    title: 'Session 3 Audio',     type: 'audio',  more: '#audio',    items: ph(8) },
*/

     /* --------------TOP SINGER---------------- */
    { id: 'singer',   title: 'Top Singer',  type: 'singer', more: '#singer',   items: [
       { name: 'JASIKA DIYA', desc: 'DHAKA', img: 'images/singers/JASIKA-DIYA.png', yt: '', src: '' },
       { name: 'AIVEE RAHMAN',  desc: 'DHAKA', img: 'images/singers/AIVEE-RAHMAN.png', yt: '', src: '' },
       { name: 'ANET HIUBURT', desc: 'DHAKA', img: 'images/singers/ANET-HIUBURT.png', yt: '', src: '' },
       { name: 'REDHOWN',  desc: 'DHAKA', img: 'images/singers/REDHOWN.png', yt: '', src: '' },
       { name: 'RUBEL BAUL', desc: 'BRAHAMANBARIA', img: 'images/singers/Rubel-Baul.png', yt: '', src: '' },
       { name: 'SANJINA AKTER',  desc: 'DHAKA', img: 'images/singers/Sanjina-Akter.png', yt: '', src: '' },
       { name: 'SHOHEL ARMAN', desc: 'NARAYANGANJ', img: 'images/singers/Shohel-Arman.png', yt: '', src: '' },
       { name: 'TAMAL MONDOL',  desc: 'BARISHAL', img: 'images/singers/Tamal-Mandol.png', yt: '', src: '' },
     ] },

    /* ---------------Top Play list---------------- */
    { id: 'top-play', title: 'Top Play list',       type: 'playlist',  more: '#top-play', items: [
       { name: 'Mayare Mayare Maya Lagaico', desc: 'JASIKA DIYA', img: '', yt: 'https://youtube.com/playlist?list=PLQ9rvcwmz_OdANMJJr4PHckaSQWT9TlnK&si=j4UAi4HZSmsVZkho', src: '' },
       { name: 'O Priya Tumi Kothay',  desc: 'TORIKUL ISLAM', img: '', yt: 'https://www.youtube.com/watch?v=hcuPDUwX1aA&list=PLQ9rvcwmz_OdCTKvRmlt-gg3rIUAQOZ_L&index=11', src: '' },
       { name: 'এর বেশি ভালোবাসা যায় না', desc: 'TAMAL MANDOL', img: '', yt: 'https://youtube.com/playlist?list=PLQ9rvcwmz_OckZ0PySSvfMl5s8u74AlaA&si=YJvgwTfhjQQomTX4', src: '' },
       { name: 'কেনো রে চলে গাড়ি অচেনা স্টেশনে', desc: 'AN PAVEL', img: '', yt: 'https://youtube.com/playlist?list=PLQ9rvcwmz_OculgkF1UuzwPvzivQyproL&si=bH4WXtgDl-mU-yKV', src: '' },
       { name: 'যে জন প্রেমের ভাব জানে না',  desc: 'SANJINA AKTER SHILPI', img: '', yt: 'https://youtube.com/playlist?list=PLQ9rvcwmz_OfcvJbCXd1gqzl8ddVu2Dg3&si=kagozJv-k-8ZzC_-', src: '' },
       { name: 'রুই কাতলা ইলিশ তো নয়',  desc: 'TORIKUL ISLAM BABU', img: '', yt: 'https://youtube.com/playlist?list=PLQ9rvcwmz_OfX_FtUmLLkUEn3MoE2YuU-&si=Jwo1omO3lkgEkrpE', src: '' },
       { name: 'আমার মন্দ স্বভাব জেনেও তুমি', desc: 'RUBEL BAUL', img: '', yt: 'https://youtube.com/playlist?list=PLQ9rvcwmz_OfKPpyGNjN3MCZn3p84kVhd&si=0YsgBpNTKI-ATeKZ', src: '' },
       { name: 'একটা কিছু করো গুরু একটা কিছু',  desc: 'SHOHEL RANA', img: '', yt: 'https://youtube.com/playlist?list=PLQ9rvcwmz_OeMAi28Dq3y4E4PKKfetE1y&si=Uiy7JhpjWmd_Htff', src: '' },
       { name: 'কখনো কি আয়নাতে মুখ দেখনি',       desc: 'SHOHEL ARMAN', img: '', yt: 'https://youtube.com/playlist?list=PLQ9rvcwmz_Ocv7emV3g0DJilePdeGb0GR&si=S2VhrO9i9fh-w8X-', src: '' }
     ],
     /* ===== Top Play list: দ্বিতীয় লাইন =====
        পরে Playlist বাড়াতে চাইলে নিচের [ ] এর ভেতরে এক লাইন কপি করে বসান (শেষে কমা দিন, শেষ লাইনে কমা লাগবে না)।
        একটিও কার্ড দিলেই দ্বিতীয় লাইন নিজে দেখা যাবে। ছবি, গানের সংখ্যা ও তালিকা YouTube থেকে নিজে আসবে।
        উদাহরণ (আগে // তুলে দিন):
        // { name: 'Playlist-এর নাম', desc: 'শিল্পীর নাম', img: '', yt: 'https://youtube.com/playlist?list=PLxxxxxxxxxxxx', src: '' },
        name বা desc খালি রাখলে YouTube-এর Playlist নাম ও চ্যানেলের নাম বসবে। */
     title2: '',    /* চাইলে দ্বিতীয় লাইনের নাম লিখুন */
     items2: [
      { name: '', desc: '', img: '', yt: 'https://youtube.com/playlist?list=PLQ9rvcwmz_Odf2edmjO13tWEW3Du0hF84&si=sEbI_J3k9Qlf25Q4', src: '' },
      { name: '', desc: '', img: '', yt: 'https://youtube.com/playlist?list=PLQ9rvcwmz_Odcb5z8jNWa3-6Nrm5q0mQn&si=QtviOPWIQM5RgJNG', src: '' },
      { name: '', desc: '', img: '', yt: 'https://youtube.com/playlist?list=PLQ9rvcwmz_OcP_Nxijl_wkW47-6A_a_z7&si=-rbAFXWHMUw5L5ea', src: '' },
      { name: '', desc: '', img: '', yt: 'https://youtube.com/playlist?list=PLQ9rvcwmz_OeSQEwFY8D3ZgRYzl8PwvgA&si=aJySgJ9pCu2ArT_2', src: '' },
      { name: '', desc: '', img: '', yt: 'https://youtube.com/playlist?list=PLQ9rvcwmz_OfXQ_Uk7JS0FNwlyTtYHBde&si=6OQJSoQMOQNRVHRs', src: '' },
      { name: '', desc: '', img: '', yt: 'https://youtube.com/playlist?list=PLQ9rvcwmz_OcQId5PkTYlp46N0F7-_RRM&si=vpHHDOyaEvUJ2xzf', src: '' },
      { name: '', desc: '', img: '', yt: 'https://youtube.com/playlist?list=PLQ9rvcwmz_OeAw8mRfvaRpYD3ks2IcnvF&si=Aezm4FPRdzIo4F8H', src: '' },
      { name: '', desc: '', img: '', yt: 'https://youtube.com/playlist?list=PLQ9rvcwmz_OeVA9-Q6aeTar14LXK_L-x-&si=pPvGeulM-nC9Gevi', src: '' },
      /* ভুল/অসম্পূর্ণ লিংক (Playlist ID ছোট) — সঠিক লিংক পেলে এই লাইন চালু করুন:
         { name: 'Playlist-এর নাম', desc: 'শিল্পীর নাম', img: '', yt: 'https://youtube.com/playlist?list=PLR_eecKSvoYg&si=4oL62cjZ4qcar0a9', src: '' } */
      /* ভুল/অসম্পূর্ণ লিংক (Playlist ID ছোট) — সঠিক লিংক পেলে এই লাইন চালু করুন:
         { name: 'Playlist-এর নাম', desc: 'শিল্পীর নাম', img: '', yt: 'https://youtube.com/playlist?list=PLAo4DcfIi_zM&si=uEOnTWAxke_czDJk', src: '' } */



     ] },





    /* সাধারণ প্রশ্ন — লেখা বদলাতে চাইলে q আর a বদলান, নতুন প্রশ্ন যোগ করতে এক লাইন কপি করুন */
    { id: 'faq', title: 'সাধারণ প্রশ্ন (FAQ)', type: 'faq',
      items: [
        { q: 'রেজিস্ট্রেশন ফি কত?', a: 'গানের রেজিস্ট্রেশন ফি ৫১০ টাকা। বিকাশ, নগদ বা রকেটে Send Money (Personal) করতে হয়।' },
        { q: 'অডিশন কোথায় হবে?', a: 'ঢাকায় সাধারণ টিভির নিজস্ব স্টুডিও ফ্লোরে। ৮টি বিভাগের প্রতিযোগীরাই ৩টি ভাগে ঢাকায় এসে অডিশন দেবেন।' },
        { q: 'অডিশনে কয়টি গান প্রস্তুত রাখতে হবে?', a: 'অন্তত ৩টি ভিন্ন ধরনের (যেমন ফোক, ক্লাসিক্যাল, আধুনিক) গানের সম্পূর্ণ প্রস্তুতি নিয়ে আসতে হবে। বিচারক প্যানেল প্রয়োজনে ৩টি গানই শুনতে পারেন।' },
        { q: 'অডিশনের তারিখ ও সময় কীভাবে জানব?', a: 'রেজিস্ট্রেশন সম্পন্ন করলে অডিশনের নির্দিষ্ট তারিখ ও সময় SMS এবং কলের মাধ্যমে সরাসরি জানিয়ে দেওয়া হবে।' },
        { q: 'প্রবাসীরা কি অংশ নিতে পারবেন?', a: 'হ্যাঁ। রেজিস্ট্রেশন ফরমে "প্রবাসে" বেছে নিয়ে বিশ্বের যেকোনো প্রান্ত থেকে রেজিস্ট্রেশন করা যায়।' },
        { q: 'অভিনয় অডিশনের ভিডিও কেমন হবে?', a: 'সর্বোচ্চ ১ মিনিটের ভিডিও। প্রথম ১০ সেকেন্ডে নিজের পরিচয় দিন, বাকি ৫০ সেকেন্ডে অভিনয়। কোনো ফিল্টার ব্যবহার করা যাবে না।' },
        { q: 'কীভাবে যোগাযোগ করব?', a: 'WhatsApp/Call: +880 1757331663। ইমেইল: shadharontvnews@gmail.com।' }
      ] },
  
  /* কীভাবে অংশ নেবেন — ফি বদলালে শুধু এখানের লেখা বদলান */
    { id: 'join', title: 'কীভাবে অংশ নেবেন', type: 'steps', more: 'registration.html',
      items: [
        { name: 'ফরম পূরণ করুন',   desc: 'সঠিক তথ্য দিয়ে গান বা অভিনয়ের রেজিস্ট্রেশন ফরম পূরণ করুন।' },
        { name: 'ফি পাঠান',          desc: 'বিকাশ, নগদ বা রকেটে ফি পাঠিয়ে TrxID ফরমে দিন। অভিনয় ৫১০ টাকা।' },
        { name: 'গান বা ভিডিও দিন', desc: 'ফরম জমা দিয়ে আপনার গান অথবা অভিনয়ের ভিডিও পাঠান।' },
        { name: 'অডিশনের ডাক',     desc: 'অডিশনের তারিখ ও সময় SMS এবং কলের মাধ্যমে জানিয়ে দেওয়া হবে।' }
      ],
     links: [['গানের রেজিস্ট্রেশন', 'song.html']] },
  
    ]
  /* উদাহরণ (ph(8)-এর জায়গায় এভাবে লিখবেন):
     items: [
       { name: 'শিল্পীর নাম', desc: 'সংক্ষিপ্ত পরিচিতি', img: 'images/singers/a.jpg', yt: '', src: '' },
       { name: 'গানের নাম',  desc: 'শিল্পী', img: 'images/videos/s1.jpg', yt: 'https://youtu.be/XXXXXXXXXXX', src: '' },
       { name: 'অডিও',       desc: 'নিজের গান', img: '', yt: '', src: 'audio/song1.mp3' }
     ] */
};
