// Editorial policy: "how we make content" (AdSense push A1, 13 Dec 2026; user: "adsense ke according sara fix karna hoga").
// One page per language at /editorial-policy/: who writes, how topics are chosen, sources, fact checks, dates,
// use of AI, corrections, ads and independence, children. Linked from the footer and the About page.
// Keep it true: every promise here must match how the site is really made (see MY-PLANS traffic/CONTENT-QUALITY-RULES.md).

export const EDITORIAL = {
  en: {
    title: 'How we make content (editorial policy)',
    desc: 'How NextGrade writes, checks and updates its guides, calculators, festival dates, essays and stories: our sources, fact checks, use of AI, corrections and how ads are kept separate.',
    lead: 'NextGrade is written by a small team in India. This page explains, in plain words, how a page on nextgrade.in is made, where the facts come from, how we check them, and what we do when something is wrong.',
    sections: [
      ['Who writes NextGrade', [
        'Every page is written, checked and published by the NextGrade team. We are a small, independent team: no company, political party or religious group pays for or directs what we publish.',
        'We write in Hindi, English, Hinglish and Bengali. A page is written in the language first, not machine-translated word by word, and when a language version would be weak we leave it out rather than publish a poor page.',
      ]],
      ['How we choose what to write', [
        'We start from real questions people ask: what they search for, what readers write to us, and what changes in the year (exam dates, festival dates, tax rules). A page has to answer a real need, such as "how do I shrink a photo for a form", "when is Holi this year" or "how much tax do I pay on my salary".',
        'We do not make pages only to catch searches. We do not publish one copy of the same text for every city, number or code; one useful page with a search box or a clear list is better than hundreds of thin ones.',
      ]],
      ['Where the facts come from', [
        'Rules, dates and numbers come from official sources, and we link to them on the page: for example the Income Tax Department and CBDT for tax, RBI for banking rules, UIDAI for Aadhaar, Parivahan and state transport departments for vehicles, exam boards for date sheets, and the government holiday orders for holidays.',
        'Festival dates that follow the Hindu calendar are worked out with astronomical calculation (sunrise at New Delhi and the Lahiri ayanamsa, as a panchang does) and then compared with well-known panchangs. Islamic dates depend on the moon being seen, so we mark them as expected and tell readers to confirm locally.',
        'We do not copy text from news sites, government sites or other websites. We read the source, then explain it in our own words with our own examples.',
      ]],
      ['How we check a page before it goes live', [
        'Calculators are tested with worked examples that we also do by hand, and the page shows those examples so readers can check them too. Tools that work on files (PDF, photos, ID cards) are tested on real files, and the page only promises what the tool really does.',
        'Dates and rules are checked twice: once when the page is written, and again before it goes live. Pages that depend on a year say which year or which rule they follow, for example "rules as of FY 2026-27".',
      ]],
      ['Keeping pages up to date', [
        'Before every new year we re-check festival dates, tax slabs, holiday lists and fees, and we update or remove anything that has changed. When an official body announces a change during the year, we update the affected pages and change the date on them.',
      ]],
      ['How we use AI', [
        'We use AI tools to help with drafting, translation and building tools. AI does not decide facts. Every date, rule, number and calculation is checked against the official source or worked out by us before it is published, and a person from the team reads every page.',
      ]],
      ['Corrections', [
        'If you find a mistake, please tell us from the contact page. We read every message. When a mistake is real, we fix it, usually within a few days, and for important facts (tax, dates, fees) we fix it the same day we confirm it.',
        'We do not hide corrections: if a rule or date on a page changed, the page says what it follows now.',
      ]],
      ['Ads and independence', [
        'NextGrade is free, and ads help pay for it. Advertisers do not write, pay for or approve our content, and we do not publish paid posts or paid reviews. Ads are shown only on pages with real content, never on pages for children.',
        'Our tools work inside your browser: your PDFs, photos and ID cards are not uploaded to our server.',
      ]],
      ['Children', [
        'Pages for children (stories, letters, rhymes) are written to be safe and kind for every child, are checked by the team, and never carry ads.',
      ]],
    ],
    contactH: 'Questions about this policy?',
    contact: (c) => `Write to us from the <a href="${c}">contact page</a>. You can also read <a href="${c.replace('/contact/', '/about/')}">about NextGrade</a>.`,
    updated: 'Last updated: 13 December 2026',
    footer: 'How we make content',
  },
  hi: {
    title: 'हम कंटेंट कैसे बनाते हैं (संपादकीय नीति)',
    desc: 'NextGrade अपनी गाइड, कैलकुलेटर, त्योहारों की तारीख़ें, निबंध और कहानियाँ कैसे लिखता, जाँचता और अपडेट करता है: हमारे स्रोत, तथ्य-जाँच, AI का इस्तेमाल, गलती सुधार और विज्ञापन से दूरी।',
    lead: 'NextGrade भारत की एक छोटी टीम लिखती है। इस पेज पर सीधी भाषा में बताया गया है कि nextgrade.in का एक पेज कैसे बनता है, जानकारी कहाँ से आती है, हम उसे कैसे जाँचते हैं, और गलती मिलने पर क्या करते हैं।',
    sections: [
      ['NextGrade कौन लिखता है', [
        'हर पेज NextGrade टीम लिखती, जाँचती और छापती है। हम एक छोटी, स्वतंत्र टीम हैं: कोई कंपनी, राजनीतिक दल या धार्मिक संगठन हमें पैसे नहीं देता और न ही तय करता है कि हम क्या छापें।',
        'हम हिंदी, English, Hinglish और বাংলা में लिखते हैं। हर भाषा का पेज उसी भाषा में लिखा जाता है, शब्द-दर-शब्द मशीन अनुवाद नहीं। अगर किसी भाषा का पेज कमज़ोर बनता, तो हम उसे छापते ही नहीं।',
      ]],
      ['हम किस विषय पर लिखते हैं, यह कैसे तय होता है', [
        'हम असली सवालों से शुरू करते हैं: लोग क्या खोजते हैं, पाठक हमें क्या लिखते हैं, और साल में क्या बदलता है (परीक्षा की तारीख़ें, त्योहार, टैक्स के नियम)। हर पेज किसी असली ज़रूरत का जवाब देता है, जैसे "फ़ॉर्म के लिए फ़ोटो छोटी कैसे करें", "इस साल होली कब है" या "मेरी सैलरी पर कितना टैक्स लगेगा"।',
        'हम सिर्फ़ सर्च पकड़ने के लिए पेज नहीं बनाते। हर शहर, नंबर या कोड के लिए एक ही टेक्स्ट की कॉपी नहीं छापते; सैकड़ों पतले पेजों से एक अच्छा पेज, जिसमें सर्च बॉक्स या साफ़ सूची हो, बेहतर है।',
      ]],
      ['जानकारी कहाँ से आती है', [
        'नियम, तारीख़ें और आँकड़े आधिकारिक स्रोतों से लिए जाते हैं, और पेज पर उनका लिंक होता है: जैसे टैक्स के लिए आयकर विभाग और CBDT, बैंक के नियमों के लिए RBI, आधार के लिए UIDAI, गाड़ियों के लिए परिवहन (Parivahan) और राज्य परिवहन विभाग, डेट शीट के लिए परीक्षा बोर्ड, और छुट्टियों के लिए सरकारी आदेश।',
        'हिंदू पंचांग वाले त्योहारों की तारीख़ हम खगोल-गणित से निकालते हैं (नई दिल्ली का सूर्योदय और लाहिड़ी अयनांश, जैसे पंचांग करते हैं), फिर जाने-माने पंचांगों से मिलाते हैं। इस्लामी तारीख़ें चाँद दिखने पर तय होती हैं, इसलिए हम उन्हें "संभावित" लिखते हैं और स्थानीय पुष्टि की सलाह देते हैं।',
        'हम समाचार साइटों, सरकारी साइटों या किसी और वेबसाइट से टेक्स्ट कॉपी नहीं करते। स्रोत पढ़कर हम अपने शब्दों और अपने उदाहरणों से समझाते हैं।',
      ]],
      ['पेज छपने से पहले हम कैसे जाँचते हैं', [
        'कैलकुलेटर को हम ऐसे उदाहरणों से जाँचते हैं जिन्हें हाथ से भी हल किया गया हो, और वे उदाहरण पेज पर दिखाते हैं ताकि आप भी जाँच सकें। फ़ाइल वाले टूल (PDF, फ़ोटो, ID कार्ड) असली फ़ाइलों पर चलाकर देखे जाते हैं, और पेज पर सिर्फ़ वही लिखा जाता है जो टूल सच में करता है।',
        'तारीख़ें और नियम दो बार जाँचे जाते हैं: लिखते समय और छपने से पहले। जो पेज किसी साल पर टिके हैं, उन पर लिखा होता है कि वे किस साल या नियम के हिसाब से हैं, जैसे "वित्त वर्ष 2026-27 के नियम"।',
      ]],
      ['पेज अपडेट कैसे रहते हैं', [
        'हर नए साल से पहले हम त्योहारों की तारीख़ें, टैक्स स्लैब, छुट्टियों की सूची और फ़ीस दोबारा जाँचते हैं, और जो बदला है उसे अपडेट करते या हटा देते हैं। साल के बीच कोई सरकारी बदलाव आए, तो उससे जुड़े पेज अपडेट करके उन पर तारीख़ बदलते हैं।',
      ]],
      ['हम AI का इस्तेमाल कैसे करते हैं', [
        'लिखने के मसौदे, अनुवाद और टूल बनाने में हम AI टूल्स की मदद लेते हैं। लेकिन तथ्य AI तय नहीं करता। हर तारीख़, नियम, आँकड़ा और गणना छपने से पहले आधिकारिक स्रोत से मिलाई जाती है या हम ख़ुद निकालते हैं, और टीम का एक व्यक्ति हर पेज पढ़ता है।',
      ]],
      ['गलती सुधार', [
        'कोई गलती दिखे तो संपर्क पेज से हमें बताइए। हर संदेश पढ़ा जाता है। गलती सही निकली तो हम उसे आम तौर पर कुछ ही दिनों में ठीक करते हैं, और ज़रूरी बातों (टैक्स, तारीख़ें, फ़ीस) की गलती उसी दिन, जिस दिन पुष्टि हो।',
        'हम सुधार छुपाते नहीं: किसी पेज का नियम या तारीख़ बदली हो, तो पेज पर लिखा होता है कि अब वह किस नियम पर है।',
      ]],
      ['विज्ञापन और स्वतंत्रता', [
        'NextGrade मुफ़्त है, और विज्ञापन इसका ख़र्च चलाने में मदद करते हैं। विज्ञापन देने वाले हमारा कंटेंट न लिखते हैं, न उसके पैसे देते हैं, न उसे मंज़ूर करते हैं; हम पैसे लेकर पोस्ट या रिव्यू नहीं छापते। विज्ञापन सिर्फ़ असली कंटेंट वाले पेजों पर दिखते हैं, बच्चों के पेजों पर कभी नहीं।',
        'हमारे टूल आपके ब्राउज़र में ही चलते हैं: आपकी PDF, फ़ोटो और ID कार्ड हमारे सर्वर पर अपलोड नहीं होते।',
      ]],
      ['बच्चों के लिए', [
        'बच्चों के पेज (कहानियाँ, अक्षर, कविताएँ) हर बच्चे के लिए सुरक्षित और प्यार भरे ढंग से लिखे जाते हैं, टीम उन्हें जाँचती है, और उन पर कभी विज्ञापन नहीं होते।',
      ]],
    ],
    contactH: 'इस नीति पर कोई सवाल?',
    contact: (c) => `<a href="${c}">संपर्क पेज</a> से हमें लिखें। आप <a href="${c.replace('/contact/', '/about/')}">NextGrade के बारे में</a> भी पढ़ सकते हैं।`,
    updated: 'आख़िरी अपडेट: 13 दिसंबर 2026',
    footer: 'हम कंटेंट कैसे बनाते हैं',
  },
  hinglish: {
    title: 'Hum content kaise banate hain (editorial policy)',
    desc: 'NextGrade apni guides, calculators, tyohaaron ki dates, nibandh aur kahaniyan kaise likhta, check karta aur update karta hai: hamare source, fact-check, AI ka use, galti sudhaar aur ads se doori.',
    lead: 'NextGrade ko Bharat ki ek chhoti team likhti hai. Is page par seedhi bhasha mein bataya gaya hai ki nextgrade.in ka ek page kaise banta hai, jaankari kahan se aati hai, hum use kaise check karte hain, aur galti milne par kya karte hain.',
    sections: [
      ['NextGrade kaun likhta hai', [
        'Har page NextGrade team likhti, check karti aur publish karti hai. Hum ek chhoti, independent team hain: koi company, political party ya dharmik sanstha hamein paise nahi deti aur na hi tay karti hai ki hum kya chhaapein.',
        'Hum Hindi, English, Hinglish aur Bangla mein likhte hain. Har bhasha ka page usi bhasha mein likha jaata hai, shabd-dar-shabd machine translation nahi. Agar kisi bhasha ka page kamzor banta, to hum use chhaapte hi nahi.',
      ]],
      ['Kis topic par likhna hai, yeh kaise tay hota hai', [
        'Hum asli sawaalon se shuru karte hain: log kya search karte hain, readers hamein kya likhte hain, aur saal mein kya badalta hai (exam dates, tyohaar, tax ke niyam). Har page kisi asli zaroorat ka jawaab deta hai, jaise "form ke liye photo chhoti kaise karein", "is saal Holi kab hai" ya "meri salary par kitna tax lagega".',
        'Hum sirf search pakadne ke liye page nahi banaate. Har shehar, number ya code ke liye ek hi text ki copy nahi chhaapte; saikdon patle pages se ek achha page, jisme search box ya saaf list ho, behtar hai.',
      ]],
      ['Jaankari kahan se aati hai', [
        'Niyam, dates aur aankde official sources se liye jaate hain, aur page par unka link hota hai: jaise tax ke liye Income Tax Department aur CBDT, bank ke niyamon ke liye RBI, Aadhaar ke liye UIDAI, gaadiyon ke liye Parivahan aur state transport department, date sheet ke liye exam board, aur chhuttiyon ke liye sarkari order.',
        'Hindu panchang wale tyohaaron ki date hum khagol-ganit se nikaalte hain (New Delhi ka sooryoday aur Lahiri ayanamsa, jaise panchang karte hain), phir jaane-maane panchangon se milaate hain. Islamic dates chaand dikhne par tay hoti hain, isliye hum unhe "sambhavit" likhte hain aur local confirm karne ki salaah dete hain.',
        'Hum news sites, sarkari sites ya kisi aur website se text copy nahi karte. Source padh kar hum apne shabdon aur apne examples se samjhaate hain.',
      ]],
      ['Page live hone se pehle hum kaise check karte hain', [
        'Calculators ko hum aise examples se check karte hain jinhe haath se bhi hal kiya gaya ho, aur woh examples page par dikhaate hain taaki aap bhi check kar sakein. File wale tools (PDF, photo, ID card) asli files par chala kar dekhe jaate hain, aur page par sirf wahi likha jaata hai jo tool sach mein karta hai.',
        'Dates aur niyam do baar check hote hain: likhte waqt aur live hone se pehle. Jo pages kisi saal par tike hain, un par likha hota hai ki woh kis saal ya niyam ke hisaab se hain, jaise "FY 2026-27 ke niyam".',
      ]],
      ['Pages update kaise rehte hain', [
        'Har naye saal se pehle hum tyohaaron ki dates, tax slab, chhuttiyon ki list aur fees dobara check karte hain, aur jo badla hai use update karte ya hata dete hain. Saal ke beech koi sarkari badlaav aaye, to usse jude pages update karke un par date badalte hain.',
      ]],
      ['Hum AI ka use kaise karte hain', [
        'Draft likhne, translation aur tools banaane mein hum AI tools ki madad lete hain. Lekin facts AI tay nahi karta. Har date, niyam, aankda aur calculation publish hone se pehle official source se milaayi jaati hai ya hum khud nikaalte hain, aur team ka ek insaan har page padhta hai.',
      ]],
      ['Galti sudhaar', [
        'Koi galti dikhe to contact page se hamein bataiye. Har message padha jaata hai. Galti sahi nikli to hum use aam taur par kuch hi dinon mein theek karte hain, aur zaroori baaton (tax, dates, fees) ki galti usi din, jis din confirm ho.',
        'Hum sudhaar chhupaate nahi: kisi page ka niyam ya date badli ho, to page par likha hota hai ki ab woh kis niyam par hai.',
      ]],
      ['Ads aur azaadi', [
        'NextGrade free hai, aur ads iska kharcha chalaane mein madad karte hain. Advertisers hamara content na likhte hain, na uske paise dete hain, na use approve karte hain; hum paise lekar post ya review nahi chhaapte. Ads sirf asli content wale pages par dikhte hain, bachchon ke pages par kabhi nahi.',
        'Hamare tools aapke browser mein hi chalte hain: aapki PDF, photo aur ID card hamare server par upload nahi hote.',
      ]],
      ['Bachchon ke liye', [
        'Bachchon ke pages (kahaniyan, akshar, kavitayein) har bachche ke liye surakshit aur pyaar bhare dhang se likhe jaate hain, team unhe check karti hai, aur un par kabhi ads nahi hote.',
      ]],
    ],
    contactH: 'Is policy par koi sawaal?',
    contact: (c) => `<a href="${c}">Contact page</a> se hamein likhein. Aap <a href="${c.replace('/contact/', '/about/')}">NextGrade ke baare mein</a> bhi padh sakte hain.`,
    updated: 'Aakhri update: 13 December 2026',
    footer: 'Hum content kaise banate hain',
  },
  bn: {
    title: 'আমরা কীভাবে কনটেন্ট তৈরি করি (সম্পাদকীয় নীতি)',
    desc: 'NextGrade কীভাবে তার গাইড, ক্যালকুলেটর, উৎসবের তারিখ, রচনা আর গল্প লেখে, যাচাই করে ও আপডেট করে: আমাদের উৎস, তথ্য-যাচাই, AI-এর ব্যবহার, ভুল সংশোধন আর বিজ্ঞাপন থেকে দূরত্ব।',
    lead: 'NextGrade লেখে ভারতের একটি ছোট দল। এই পাতায় সহজ ভাষায় বলা আছে nextgrade.in-এর একটি পাতা কীভাবে তৈরি হয়, তথ্য কোথা থেকে আসে, আমরা কীভাবে তা যাচাই করি, আর ভুল পেলে কী করি।',
    sections: [
      ['NextGrade কে লেখে', [
        'প্রতিটি পাতা NextGrade দল লেখে, যাচাই করে ও প্রকাশ করে। আমরা একটি ছোট, স্বাধীন দল: কোনো কোম্পানি, রাজনৈতিক দল বা ধর্মীয় সংগঠন আমাদের টাকা দেয় না, আর আমরা কী প্রকাশ করব তাও ঠিক করে না।',
        'আমরা হিন্দি, English, Hinglish আর বাংলায় লিখি। প্রতিটি ভাষার পাতা সেই ভাষাতেই লেখা হয়, শব্দে শব্দে মেশিন অনুবাদ নয়। কোনো ভাষার পাতা দুর্বল হলে আমরা সেটি প্রকাশই করি না।',
      ]],
      ['কোন বিষয়ে লিখব, তা কীভাবে ঠিক হয়', [
        'আমরা শুরু করি আসল প্রশ্ন থেকে: মানুষ কী খোঁজে, পাঠক আমাদের কী লেখেন, আর বছরে কী বদলায় (পরীক্ষার তারিখ, উৎসব, করের নিয়ম)। প্রতিটি পাতা কোনো আসল প্রয়োজনের উত্তর দেয়, যেমন "ফর্মের জন্য ছবি ছোট করব কীভাবে", "এ বছর হোলি কবে" বা "আমার বেতনে কত কর লাগবে"।',
        'আমরা শুধু সার্চ ধরার জন্য পাতা বানাই না। প্রতিটি শহর, নম্বর বা কোডের জন্য একই লেখার কপি প্রকাশ করি না; শত শত পাতলা পাতার চেয়ে সার্চ বক্স বা পরিষ্কার তালিকাসহ একটি ভালো পাতা অনেক ভালো।',
      ]],
      ['তথ্য কোথা থেকে আসে', [
        'নিয়ম, তারিখ আর সংখ্যা নেওয়া হয় সরকারি উৎস থেকে, আর পাতায় তার লিংক থাকে: যেমন করের জন্য আয়কর বিভাগ ও CBDT, ব্যাংকের নিয়মের জন্য RBI, আধারের জন্য UIDAI, গাড়ির জন্য পরিবহণ (Parivahan) ও রাজ্য পরিবহণ দপ্তর, ডেট শিটের জন্য পরীক্ষা বোর্ড, আর ছুটির জন্য সরকারি আদেশ।',
        'হিন্দু পঞ্জিকা মেনে চলা উৎসবের তারিখ আমরা জ্যোতির্গণিত দিয়ে বের করি (নয়াদিল্লির সূর্যোদয় আর লাহিড়ী অয়নাংশ, যেমন পঞ্জিকা করে), তারপর পরিচিত পঞ্জিকার সঙ্গে মিলিয়ে দেখি। ইসলামি তারিখ চাঁদ দেখার ওপর নির্ভর করে, তাই আমরা সেগুলিকে "সম্ভাব্য" লিখি আর স্থানীয়ভাবে নিশ্চিত করতে বলি।',
        'আমরা সংবাদ সাইট, সরকারি সাইট বা অন্য কোনো ওয়েবসাইট থেকে লেখা কপি করি না। উৎস পড়ে আমরা নিজেদের ভাষায়, নিজেদের উদাহরণ দিয়ে বোঝাই।',
      ]],
      ['প্রকাশের আগে আমরা কীভাবে যাচাই করি', [
        'ক্যালকুলেটর আমরা এমন উদাহরণ দিয়ে যাচাই করি যা হাতেও কষে দেখা হয়েছে, আর সেই উদাহরণ পাতায় দেখাই যাতে আপনিও মিলিয়ে নিতে পারেন। ফাইলের টুল (PDF, ছবি, ID কার্ড) আসল ফাইলে চালিয়ে দেখা হয়, আর পাতায় শুধু সেটুকুই লেখা হয় যা টুলটি সত্যিই করে।',
        'তারিখ আর নিয়ম দু\'বার যাচাই হয়: লেখার সময় আর প্রকাশের আগে। যে পাতা কোনো বছরের ওপর নির্ভর করে, তাতে লেখা থাকে সেটি কোন বছর বা কোন নিয়ম মেনে, যেমন "২০২৬-২৭ অর্থবর্ষের নিয়ম"।',
      ]],
      ['পাতাগুলি কীভাবে হালনাগাদ থাকে', [
        'প্রতিটি নতুন বছরের আগে আমরা উৎসবের তারিখ, করের স্ল্যাব, ছুটির তালিকা আর ফি আবার যাচাই করি, আর যা বদলেছে তা আপডেট করি বা সরিয়ে দিই। বছরের মাঝে কোনো সরকারি পরিবর্তন এলে সংশ্লিষ্ট পাতা আপডেট করে তারিখ বদলে দিই।',
      ]],
      ['আমরা AI কীভাবে ব্যবহার করি', [
        'খসড়া লেখা, অনুবাদ আর টুল তৈরিতে আমরা AI টুলের সাহায্য নিই। কিন্তু তথ্য AI ঠিক করে না। প্রতিটি তারিখ, নিয়ম, সংখ্যা আর হিসাব প্রকাশের আগে সরকারি উৎসের সঙ্গে মেলানো হয় বা আমরা নিজেরা কষে দেখি, আর দলের একজন মানুষ প্রতিটি পাতা পড়েন।',
      ]],
      ['ভুল সংশোধন', [
        'কোনো ভুল চোখে পড়লে যোগাযোগ পাতা থেকে আমাদের জানান। প্রতিটি বার্তা পড়া হয়। ভুল সত্যি হলে আমরা সাধারণত কয়েক দিনের মধ্যে ঠিক করি, আর জরুরি বিষয়ের (কর, তারিখ, ফি) ভুল যেদিন নিশ্চিত হয় সেদিনই।',
        'আমরা সংশোধন লুকোই না: কোনো পাতার নিয়ম বা তারিখ বদলালে পাতায় লেখা থাকে এখন সেটি কোন নিয়ম মেনে চলছে।',
      ]],
      ['বিজ্ঞাপন আর স্বাধীনতা', [
        'NextGrade বিনামূল্যে, আর বিজ্ঞাপন এর খরচ চালাতে সাহায্য করে। বিজ্ঞাপনদাতারা আমাদের কনটেন্ট লেখেন না, তার জন্য টাকা দেন না, অনুমোদনও করেন না; আমরা টাকা নিয়ে পোস্ট বা রিভিউ প্রকাশ করি না। বিজ্ঞাপন দেখা যায় শুধু আসল কনটেন্টের পাতায়, শিশুদের পাতায় কখনও নয়।',
        'আমাদের টুল আপনার ব্রাউজারের ভেতরেই চলে: আপনার PDF, ছবি আর ID কার্ড আমাদের সার্ভারে আপলোড হয় না।',
      ]],
      ['শিশুদের জন্য', [
        'শিশুদের পাতা (গল্প, অক্ষর, ছড়া) প্রতিটি শিশুর জন্য নিরাপদ ও স্নেহভরা ভাবে লেখা হয়, দল সেগুলি যাচাই করে, আর তাতে কখনও বিজ্ঞাপন থাকে না।',
      ]],
    ],
    contactH: 'এই নীতি নিয়ে কোনো প্রশ্ন?',
    contact: (c) => `<a href="${c}">যোগাযোগ পাতা</a> থেকে আমাদের লিখুন। আপনি <a href="${c.replace('/contact/', '/about/')}">NextGrade সম্পর্কে</a>ও পড়তে পারেন।`,
    updated: 'শেষ আপডেট: ১৩ ডিসেম্বর ২০২৬',
    footer: 'আমরা কীভাবে কনটেন্ট তৈরি করি',
  },
};

export function editorialPage(L, { P, esc, T }) {
  const X = EDITORIAL[L.code] || EDITORIAL.en;
  const contact = P(L, '/contact/');
  const body = `<article class="wrap narrow article"><p class="crumbs"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › ${esc(X.title)}</p>
<h1>${esc(X.title)}</h1>
<p class="lead">${esc(X.lead)}</p>
${X.sections.map(([h, ps]) => `<h2>${esc(h)}</h2>${ps.map((p) => `<p>${esc(p)}</p>`).join('')}`).join('\n')}
<h2>${esc(X.contactH)}</h2><p>${X.contact(contact)}</p>
<p class="muted"><small>${esc(X.updated)}</small></p>
</article>`;
  return { title: X.title, desc: X.desc, body, footer: X.footer };
}
