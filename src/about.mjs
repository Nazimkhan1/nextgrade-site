// About page (user 3 Dec 2026: "about us page ka content thora badhiya kar do").
// Home-page layout: hero box with badges + live counts as tiles, then why we built it, our principles,
// how we check facts, and the older sections from src/i18n/ui.mjs (data, what you'll find, how we write, ads).

const A = {
  hi: {
    badges: ['🇮🇳 भारत में बना', '🆓 हमेशा मुफ़्त', '🔒 बिना लॉग-इन', '🌐 4 भाषाएँ'],
    h1: 'NextGrade के बारे में',
    lead: 'रोज़ के काम, पढ़ाई और त्योहार — सब एक जगह, आपकी भाषा में, फ़ोन पर तुरंत। NextGrade (nextgrade.in) भारत में बनी एक छोटी, स्वतंत्र वेबसाइट है।',
    countsNav: 'NextGrade पर क्या-क्या है',
    counts: { tools: 'मुफ़्त टूल्स', calc: 'कैलकुलेटर', stories: 'कहानियाँ', study: 'निबंध और भाषण', fest: 'त्योहार गाइड', games: 'खेल' },
    whyH: 'हमने NextGrade क्यों बनाया',
    why: [
      'इंटरनेट पर छोटे-छोटे काम भी अक्सर मुश्किल हो जाते हैं — फ़ोटो को 50 KB करना हो, PDF छोटी करनी हो या EMI जाननी हो, तो साइट पहले साइन-अप माँगती है, फ़ाइल किसी अनजान सर्वर पर भेजती है, या सब कुछ अंग्रेज़ी में होता है।',
      'त्योहार की सही तारीख़, बच्चे के लिए निबंध या दादी को भेजने लायक शुभकामना ढूँढने के लिए भी दस अलग साइटें खोलनी पड़ती हैं।',
      'NextGrade इसीलिए बना: एक ऐसी जगह जहाँ ये सब काम <b>मुफ़्त</b>, <b>आपकी भाषा में</b> और <b>सस्ते फ़ोन व धीमे नेट पर भी</b> आसानी से हो जाएँ।',
    ],
    prinH: 'हमारे 6 उसूल',
    prin: [
      ['🆓', 'हमेशा मुफ़्त', 'कोई टूल, कहानी या कैलकुलेटर पैसे से नहीं खुलता। कोई "प्रो" प्लान नहीं।'],
      ['🔒', 'आपकी फ़ाइल आपके पास', 'PDF, फ़ोटो, आधार/PAN आपके ही ब्राउज़र में प्रोसेस होते हैं — हमारे सर्वर तक नहीं आते।'],
      ['🙅', 'बिना साइन-अप', 'ज़्यादातर चीज़ें बिना लॉग-इन चलती हैं। जहाँ लॉग-इन है, वहाँ भी वह पूरी तरह वैकल्पिक है।'],
      ['🌐', 'आपकी भाषा', 'हर पेज हिंदी, English, Hinglish और বাংলা में — अनुवाद मशीन वाला नहीं, पढ़ने लायक।'],
      ['⚡', 'हल्का और तेज़', 'पेज सस्ते फ़ोन और धीमे नेट पर भी जल्दी खुलें, इसलिए भारी डिज़ाइन और फ़ालतू पॉप-अप नहीं।'],
      ['✅', 'सही और साफ़ जानकारी', 'हर पेज पर लिखा होता है कि जानकारी किस साल या नियम की है, और कहाँ से ली गई है।'],
    ],
    checkH: 'हम जानकारी कैसे जाँचते हैं',
    check: [
      '<b>त्योहारों की तारीख़ें:</b> तिथि वाले त्योहारों (दिवाली, होली, जन्माष्टमी आदि) की तारीख़ हम खगोल-गणित से निकालते हैं — नई दिल्ली के सूर्योदय और लाहिड़ी अयनांश के हिसाब से, जैसे पंचांग करते हैं — और फिर जाने-माने पंचांगों से मिलाते हैं। जहाँ इलाक़े के हिसाब से तारीख़ बदलती है, वहाँ साफ़ लिखते हैं।',
      '<b>ईद और इस्लामी तारीख़ें:</b> ये चाँद दिखने पर तय होती हैं, इसलिए हम इन्हें "संभावित" लिखते हैं और स्थानीय मस्जिद या चाँद कमेटी से पुष्टि की सलाह देते हैं।',
      '<b>सरकारी छुट्टियाँ, टैक्स और योजनाएँ:</b> सीधे आधिकारिक स्रोत से — जैसे कार्मिक मंत्रालय (DoPT) का आदेश, आयकर विभाग, UIDAI, RBI। पेज पर उस साल या आदेश का नाम लिखा होता है।',
      '<b>हर साल दोबारा जाँच:</b> नया साल आने से पहले हम तारीख़ें, टैक्स स्लैब और नियम फिर से जाँचते हैं, और पुरानी जानकारी हटाते हैं।',
    ],
    fixH: 'गलती दिखे तो बताइए',
    fix: (c) => `कोई तारीख़, नियम या शब्द गलत लगे, या कोई नया टूल, कहानी या त्योहार चाहिए — तो <a href="${c}">संपर्क पेज</a> से हमें लिखें। हर ईमेल पढ़ा जाता है, और सही गलती हम आम तौर पर कुछ ही दिनों में ठीक कर देते हैं।`,
    cta: '✉️ हमें लिखें',
  },
  en: {
    badges: ['🇮🇳 Made in India', '🆓 Always free', '🔒 No login needed', '🌐 4 languages'],
    h1: 'About NextGrade',
    lead: 'Everyday tasks, study help and festivals — in one place, in your language, fast on your phone. NextGrade (nextgrade.in) is a small independent website made in India.',
    countsNav: 'What you will find on NextGrade',
    counts: { tools: 'free tools', calc: 'calculators', stories: 'stories', study: 'essays and speeches', fest: 'festival guides', games: 'games' },
    whyH: 'Why we built NextGrade',
    why: [
      'Small jobs on the internet are often harder than they should be. Shrink a photo to 50 KB, compress a PDF or work out an EMI, and the site asks you to sign up first, uploads your file to an unknown server, or works only in English.',
      'Finding the right date of a festival, an essay for your child or a wish to send to your grandmother can mean opening ten different websites.',
      'So we made NextGrade: one place where all of this is <b>free</b>, <b>in your language</b> and easy to use <b>even on a cheap phone and a slow connection</b>.',
    ],
    prinH: 'Our 6 principles',
    prin: [
      ['🆓', 'Always free', 'No tool, story or calculator sits behind a payment. There is no "pro" plan.'],
      ['🔒', 'Your file stays with you', 'PDFs, photos and Aadhaar/PAN cards are processed inside your own browser — they never reach our server.'],
      ['🙅', 'No sign-up', 'Most things work without a login. Where there is a login, it is completely optional.'],
      ['🌐', 'Your language', 'Every page in Hindi, English, Hinglish and Bengali — written to be read, not machine-translated.'],
      ['⚡', 'Light and fast', 'Pages are made to open quickly on a cheap phone and a slow network — no heavy design, no annoying pop-ups.'],
      ['✅', 'Correct and clear', 'Every page says which year or rule its information is from, and where it comes from.'],
    ],
    checkH: 'How we check our information',
    check: [
      '<b>Festival dates:</b> for festivals fixed by the lunar calendar (Diwali, Holi, Janmashtami and others) we calculate the date with astronomy — New Delhi sunrise and the Lahiri ayanamsa, the way a panchang does — and then compare it with well-known panchangs. Where the date differs by region, we say so.',
      '<b>Eid and Islamic dates:</b> these depend on the moon being sighted, so we mark them "expected" and suggest confirming with your local mosque or moon-sighting committee.',
      '<b>Government holidays, tax and schemes:</b> straight from the official source — such as the DoPT order, the Income Tax Department, UIDAI and RBI. The page names the year or order it follows.',
      '<b>Checked again every year:</b> before each new year we re-check dates, tax slabs and rules, and remove anything out of date.',
    ],
    fixH: 'Spotted a mistake? Tell us',
    fix: (c) => `If a date, rule or word looks wrong, or you want a new tool, story or festival, write to us from the <a href="${c}">contact page</a>. Every email is read, and we usually fix a real mistake within a few days.`,
    cta: '✉️ Write to us',
  },
  hinglish: {
    badges: ['🇮🇳 Bharat mein bana', '🆓 Hamesha free', '🔒 Bina login', '🌐 4 bhashayein'],
    h1: 'NextGrade ke baare mein',
    lead: 'Roz ke kaam, padhai aur tyohar — sab ek jagah, aapki bhasha mein, phone par turant. NextGrade (nextgrade.in) Bharat mein bani ek chhoti, independent website hai.',
    countsNav: 'NextGrade par kya-kya hai',
    counts: { tools: 'free tools', calc: 'calculators', stories: 'kahaniyan', study: 'nibandh aur bhashan', fest: 'tyohar guides', games: 'khel' },
    whyH: 'Humne NextGrade kyun banaya',
    why: [
      'Internet par chhote-chhote kaam bhi aksar mushkil ho jaate hain — photo ko 50 KB karna ho, PDF chhoti karni ho ya EMI jaanni ho, to site pehle sign-up maangti hai, file kisi anjaan server par bhejti hai, ya sab kuch English mein hota hai.',
      'Tyohar ki sahi tareekh, bachche ke liye nibandh ya dadi ko bhejne layak wish dhoondhne ke liye bhi das alag sites kholni padti hain.',
      'NextGrade isiliye bana: ek aisi jagah jahan ye sab kaam <b>free</b>, <b>aapki bhasha mein</b> aur <b>saste phone aur slow net par bhi</b> aasani se ho jaayein.',
    ],
    prinH: 'Hamare 6 usool',
    prin: [
      ['🆓', 'Hamesha free', 'Koi tool, kahani ya calculator paise se nahi khulta. Koi "pro" plan nahi.'],
      ['🔒', 'Aapki file aapke paas', 'PDF, photo, Aadhaar/PAN aapke hi browser mein process hote hain — hamare server tak nahi aate.'],
      ['🙅', 'Bina sign-up', 'Zyaadatar cheezein bina login chalti hain. Jahan login hai, wahan bhi wo poori tarah optional hai.'],
      ['🌐', 'Aapki bhasha', 'Har page Hindi, English, Hinglish aur Bangla mein — machine wala anuvaad nahi, padhne layak.'],
      ['⚡', 'Halka aur tez', 'Page saste phone aur slow net par bhi jaldi khulein, isliye bhaari design aur faltu pop-up nahi.'],
      ['✅', 'Sahi aur saaf jaankari', 'Har page par likha hota hai ki jaankari kis saal ya niyam ki hai, aur kahan se li gayi hai.'],
    ],
    checkH: 'Hum jaankari kaise check karte hain',
    check: [
      '<b>Tyoharon ki tareekh:</b> tithi wale tyoharon (Diwali, Holi, Janmashtami wagairah) ki tareekh hum astronomy ke hisaab se nikaalte hain — Nayi Dilli ke suryoday aur Lahiri ayanamsa se, jaise panchang karte hain — aur phir jaane-maane panchangon se milaate hain. Jahan ilaake ke hisaab se tareekh badalti hai, wahan saaf likhte hain.',
      '<b>Eid aur Islamic tareekh:</b> ye chaand dikhne par tay hoti hain, isliye hum inhe "sambhavit" likhte hain aur local masjid ya chaand committee se confirm karne ki salaah dete hain.',
      '<b>Sarkari chhuttiyan, tax aur yojanayein:</b> seedhe official source se — jaise DoPT ka order, Income Tax Department, UIDAI, RBI. Page par us saal ya order ka naam likha hota hai.',
      '<b>Har saal dobara check:</b> naya saal aane se pehle hum tareekhein, tax slab aur niyam phir se check karte hain, aur purani jaankari hata dete hain.',
    ],
    fixH: 'Galti dikhe to batayein',
    fix: (c) => `Koi tareekh, niyam ya shabd galat lage, ya koi naya tool, kahani ya tyohar chahiye — to <a href="${c}">contact page</a> se hamein likhein. Har email padha jaata hai, aur sahi galti hum aam taur par kuch hi dinon mein theek kar dete hain.`,
    cta: '✉️ Hamein likhein',
  },
  bn: {
    badges: ['🇮🇳 ভারতে তৈরি', '🆓 সবসময় ফ্রি', '🔒 লগইন ছাড়াই', '🌐 ৪টি ভাষা'],
    h1: 'NextGrade সম্পর্কে',
    lead: 'রোজকার কাজ, পড়াশোনা আর উৎসব — সব এক জায়গায়, তোমার ভাষায়, ফোনে সঙ্গে সঙ্গে। NextGrade (nextgrade.in) ভারতে তৈরি একটা ছোট, স্বাধীন ওয়েবসাইট।',
    countsNav: 'NextGrade-এ কী কী আছে',
    counts: { tools: 'ফ্রি টুলস', calc: 'ক্যালকুলেটর', stories: 'গল্প', study: 'রচনা আর বক্তৃতা', fest: 'উৎসবের গাইড', games: 'খেলা' },
    whyH: 'আমরা কেন NextGrade বানালাম',
    why: [
      'ইন্টারনেটে ছোট ছোট কাজও প্রায়ই কঠিন হয়ে যায় — ছবি ৫০ KB করা, PDF ছোট করা বা EMI জানা — সাইট আগে সাইন-আপ চায়, ফাইল কোনো অজানা সার্ভারে পাঠায়, নয়তো সবকিছু শুধু ইংরেজিতে।',
      'উৎসবের সঠিক তারিখ, বাচ্চার জন্য রচনা বা ঠাকুমাকে পাঠানোর মতো শুভেচ্ছা খুঁজতেও দশটা আলাদা সাইট খুলতে হয়।',
      'তাই NextGrade: এমন এক জায়গা যেখানে এসব কাজ <b>ফ্রি</b>, <b>তোমার ভাষায়</b> আর <b>সস্তা ফোন ও ধীর নেটেও</b> সহজে হয়ে যায়।',
    ],
    prinH: 'আমাদের ৬টি নীতি',
    prin: [
      ['🆓', 'সবসময় ফ্রি', 'কোনো টুল, গল্প বা ক্যালকুলেটর টাকা দিয়ে খুলতে হয় না। কোনো "প্রো" প্ল্যান নেই।'],
      ['🔒', 'তোমার ফাইল তোমার কাছে', 'PDF, ছবি, আধার/PAN তোমার নিজের ব্রাউজারেই প্রসেস হয় — আমাদের সার্ভারে আসে না।'],
      ['🙅', 'সাইন-আপ ছাড়াই', 'বেশিরভাগ জিনিস লগইন ছাড়াই চলে। যেখানে লগইন আছে, সেখানেও তা পুরোপুরি ঐচ্ছিক।'],
      ['🌐', 'তোমার ভাষা', 'প্রতিটা পেজ হিন্দি, English, Hinglish আর বাংলায় — মেশিনের অনুবাদ নয়, পড়ার মতো করে লেখা।'],
      ['⚡', 'হালকা আর দ্রুত', 'সস্তা ফোন আর ধীর নেটেও যেন পেজ তাড়াতাড়ি খোলে — তাই ভারী ডিজাইন আর বিরক্তিকর পপ-আপ নেই।'],
      ['✅', 'সঠিক আর পরিষ্কার তথ্য', 'প্রতিটা পেজে লেখা থাকে তথ্যটা কোন বছরের বা কোন নিয়মের, আর কোথা থেকে নেওয়া।'],
    ],
    checkH: 'আমরা কীভাবে তথ্য যাচাই করি',
    check: [
      '<b>উৎসবের তারিখ:</b> তিথি অনুযায়ী উৎসবের (দীপাবলি, হোলি, জন্মাষ্টমী ইত্যাদি) তারিখ আমরা জ্যোতির্বিজ্ঞানের হিসেবে বের করি — নয়াদিল্লির সূর্যোদয় আর লাহিড়ী অয়নাংশ ধরে, যেমন পঞ্জিকা করে — তারপর পরিচিত পঞ্জিকার সঙ্গে মিলিয়ে দেখি। অঞ্চলভেদে তারিখ আলাদা হলে তা পরিষ্কার লিখি। বাংলা পঞ্জিকার সঙ্গে তফাত থাকলে সেটাও জানাই।',
      '<b>ঈদ আর ইসলামি তারিখ:</b> এগুলো চাঁদ দেখার উপর নির্ভর করে, তাই আমরা "সম্ভাব্য" লিখি আর স্থানীয় মসজিদ বা চাঁদ কমিটি থেকে নিশ্চিত হতে বলি।',
      '<b>সরকারি ছুটি, ট্যাক্স আর প্রকল্প:</b> সরাসরি সরকারি উৎস থেকে — যেমন DoPT-র আদেশ, আয়কর বিভাগ, UIDAI, RBI। পেজে সেই বছর বা আদেশের নাম লেখা থাকে।',
      '<b>প্রতি বছর আবার যাচাই:</b> নতুন বছর আসার আগে আমরা তারিখ, ট্যাক্স স্ল্যাব আর নিয়ম আবার যাচাই করি, পুরনো তথ্য সরিয়ে দিই।',
    ],
    fixH: 'ভুল চোখে পড়লে জানাও',
    fix: (c) => `কোনো তারিখ, নিয়ম বা শব্দ ভুল মনে হলে, কিংবা নতুন টুল, গল্প বা উৎসব চাইলে — <a href="${c}">যোগাযোগ পেজ</a> থেকে আমাদের লেখো। প্রতিটা ইমেল পড়া হয়, আর সত্যিকারের ভুল আমরা সাধারণত কয়েক দিনের মধ্যেই ঠিক করে দিই।`,
    cta: '✉️ আমাদের লেখো',
  },
};

const BN_DIGITS = '০১২৩৪৫৬৭৮৯';
const num = (code, n) => {
  const s = n >= 10 ? `${Math.floor(n / 5) * 5}+` : String(n);
  return code === 'bn' ? s.replace(/\d/g, (d) => BN_DIGITS[d]) : s;
};

// old = T.about.html(contact): sections in order [lead, whatWeDo, info, data, find, write, ads, fix].
// We keep data, find, write and ads; the rest is replaced by the new sections above.
const oldSections = (html) => {
  const parts = html.split(/(?=<h2>)/);
  return { data: parts[3], find: parts[4], write: parts[5], ads: parts[6] };
};

export function aboutPage(L, { T, P, esc, counts, site }) {
  const X = A[L.code];
  const contact = P(L, '/contact/');
  const old = oldSections(T.about.html(contact));
  const tile = (href, emoji, cls, n, label) => `<a class="tile" href="${P(L, href)}"><i class="${cls}" aria-hidden="true">${emoji}</i><b>${esc(num(L.code, n))}</b> ${esc(label)}</a>`;
  const sec = (id, html) => `<section id="${id}" class="ab-sec">${html}</section>`;
  const css = `<style>
.ab-sec { margin: 0; padding: 12px 0; }
.ab-sec > h2 { margin: 18px 0 10px; }
.ab-col { margin: 0 auto; }
.ab-sec p, .ab-sec li { line-height: 1.7; }
.ab-prin .card { display: grid; gap: 6px; }
.ab-prin .card p { display: block; -webkit-line-clamp: unset; overflow: visible; }
.ab-check { padding-left: 20px; }
.ab-check li { margin: 8px 0; }
.ab-cta { display: inline-block; margin-top: 6px; padding: 12px 22px; border-radius: 999px; background: var(--brand); color: #fff; font-weight: 700; text-decoration: none; }
.ab-cta:hover { filter: brightness(1.08); }
.hero-box .tile b { font-size: 20px; color: var(--text); }
</style>`;
  const body = `${css}<div class="wrap">
<p class="crumbs"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › ${esc(T.about.title)}</p>
<div class="hero-box"><section class="hero">
<ul class="hero-badges">${X.badges.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
<h1>${esc(X.h1)}</h1>
<p class="lead">${esc(X.lead)}</p>
<nav class="tiles" aria-label="${esc(X.countsNav)}">${tile('/tools/', '🧰', 'c-o', counts.tools, X.counts.tools)}${tile('/calculator/', '🧮', 'c-b', counts.calc, X.counts.calc)}${tile('/kahani/', '📚', 'c-g', counts.stories, X.counts.stories)}${tile('/nibandh/', '📝', 'c-p', counts.study, X.counts.study)}${tile('/festivals/', '🪔', 'c-r', counts.fest, X.counts.fest)}${tile('/games/', '🎮', 'c-o', counts.games, X.counts.games)}</nav>
</section></div>
<div class="narrow ab-col">
${sec('why', `<h2>${esc(X.whyH)}</h2>${X.why.map((p) => `<p>${p}</p>`).join('')}`)}
</div>
${sec('principles', `<h2>${esc(X.prinH)}</h2><div class="grid ab-prin">${X.prin.map(([e, h, p]) => `<div class="card"><span class="emoji" aria-hidden="true">${e}</span><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`).join('')}</div>`)}
<div class="narrow ab-col">
${sec('check', `<h2>${esc(X.checkH)}</h2><ul class="ab-check">${X.check.map((p) => `<li>${p}</li>`).join('')}</ul>`)}
${sec('write', old.write)}
${sec('data', old.data)}
${sec('find', old.find)}
${sec('ads', old.ads)}
${sec('fix', `<h2>${esc(X.fixH)}</h2><p>${X.fix(contact)}</p><p><a class="ab-cta" href="${contact}">${esc(X.cta)}</a></p>`)}
</div>
</div>`;
  const url = `${site}${P(L, '/about/')}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: X.h1,
    url,
    inLanguage: L.html,
    mainEntity: {
      '@type': 'Organization',
      name: 'NextGrade',
      url: `${site}/`,
      logo: `${site}/icons/icon-512.png`,
      description: X.lead,
      areaServed: 'IN',
      knowsLanguage: ['hi', 'en', 'bn'],
      contactPoint: { '@type': 'ContactPoint', contactType: 'customer support', url: `${site}${contact}` },
    },
  };
  return { body, jsonLd };
}
