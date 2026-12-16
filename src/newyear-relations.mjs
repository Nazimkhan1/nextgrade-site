/**
 * Happy New Year wishes by relation — one page each at /wishes/happy-new-year/<slug>/ (16 Dec 2026, Wishes W6 in
 * my-plans/traffic/PLAN-WISHES-HUB-2026-12-15.md: New Year searches peak 25 Dec – 1 Jan; the birthday and anniversary
 * relation pages rank 7–9 and bring most wish clicks). Same shape as anniversary-relations.mjs. Our own text.
 * Every wish is a Hindi + English pair. The relation's group on /wishes/happy-new-year/ (wish-pairs.mjs, `group`)
 * is shown after these, so nothing is lost.
 */
const L4 = (hi, en, hinglish, bn) => ({ hi, en, hinglish, bn });

export const NYRELS = [
  {
    slug: 'patni', emoji: '💐', group: 'couple',
    name: L4('पत्नी', 'Wife', 'Wife', 'স্ত্রী'),
    title: L4('पत्नी के लिए नए साल की शुभकामनाएँ 2027 — 25+ हिंदी और English रोमांटिक विश | NextGrade', 'Happy New Year 2027 Wishes for Wife in Hindi and English — 25+ Romantic Messages | NextGrade', 'Wife ke liye Happy New Year Wishes 2027 — 25+ Hindi aur English Romantic | NextGrade', 'স্ত্রীর জন্য নতুন বছরের শুভেচ্ছা ২০২৭ — হিন্দি আর English-এ ২৫+ | NextGrade'),
    desc: L4('पत्नी को नए साल 2027 पर भेजने के लिए 25+ प्यार भरी शुभकामनाएँ, हर एक हिंदी और English में — रात 12 बजे के मैसेज, स्टेटस लाइनें, शायरी और अपना संदेश लिखने के टिप्स।', '25+ loving Happy New Year 2027 wishes for your wife, each in Hindi and English — midnight messages, status lines, shayari and tips for writing your own.', 'Wife ko New Year 2027 par bhejne ke liye 25+ pyaar bhari wishes, har ek Hindi aur English mein — raat 12 baje ke message, status lines, shayari aur apna message likhne ke tips.', 'স্ত্রীকে নতুন বছর ২০২৭-এ পাঠানোর জন্য ২৫+ ভালোবাসার শুভেচ্ছা, প্রতিটি হিন্দি আর English-এ — রাত ১২টার বার্তা, স্ট্যাটাস লাইন, শায়েরি আর নিজের বার্তা লেখার টিপস।'),
    intro: L4('साल की आख़िरी रात पत्नी सबसे ज़्यादा यह सुनना चाहती है कि पूरे साल उसकी मेहनत और साथ को आपने देखा। नीचे से कोई संदेश चुनें, उसमें इस साल की कोई एक याद जोड़ें और रात 12 बजे सबसे पहले उसे भेजें — या पास बैठकर पढ़कर सुनाएँ।', 'On the last night of the year, what a wife most wants to hear is that you noticed her effort and her company all year. Pick a message below, add one memory from this year, and send it to her first at midnight — or read it out sitting beside her.', 'Saal ki aakhri raat wife sabse zyada yeh sunna chahti hai ki poore saal uski mehnat aur saath ko aapne dekha. Neeche se koi message chunein, usmein is saal ki koi ek yaad jodein aur raat 12 baje sabse pehle use bhejein — ya paas baithkar padhkar sunayein.', 'বছরের শেষ রাতে স্ত্রী সবচেয়ে বেশি শুনতে চান যে সারা বছর তাঁর পরিশ্রম আর সঙ্গ আপনি খেয়াল করেছেন। নিচ থেকে একটি বার্তা বেছে নিন, এ বছরের একটা স্মৃতি যোগ করুন আর রাত ১২টায় সবার আগে তাঁকে পাঠান — বা পাশে বসে পড়ে শোনান।'),
    pairs: [
      ['इस साल की हर अच्छी चीज़ में तुम थीं। नए साल में भी हर दिन तुम्हारे साथ शुरू हो। हैप्पी न्यू ईयर, मेरी जान!', 'You were in every good thing this year. May every day of the new year also begin with you. Happy New Year, my love!'],
      ['घर तुमसे है, ख़ुशियाँ तुमसे हैं। 2027 में तुम्हें वो सब मिले जो तुम सबके लिए करती हो।', 'Our home is because of you, our joy is because of you. In 2027 may you get everything you do for everyone.'],
      ['साल बदलेगा, कैलेंडर बदलेगा, पर मेरा हमसफ़र वही रहेगा — तुम। नया साल मुबारक!', 'The year will change and the calendar will change, but my companion stays the same — you. Happy New Year!'],
      ['पिछले साल की हर मुश्किल में तुमने मेरा हाथ थामे रखा। शुक्रिया — और नया साल मुबारक।', 'Through every hard time last year you held my hand. Thank you — and Happy New Year.'],
      ['नए साल का मेरा सबसे पहला संकल्प: तुम्हें और ज़्यादा हँसाना। हैप्पी न्यू ईयर!', 'My very first resolution for the new year: to make you laugh even more. Happy New Year!'],
      ['रात के 12 बजे और मेरा पहला मैसेज सिर्फ़ तुम्हारे लिए — आई लव यू, हैप्पी न्यू ईयर! 🎆', 'It is midnight and my first message is only for you — I love you, Happy New Year! 🎆'],
      ['भगवान करे इस साल तुम्हारी सेहत अच्छी रहे और तुम्हारे सारे सपने पूरे हों।', 'May God keep you healthy this year and may all your dreams come true.'],
      ['तुम्हारे बिना कोई साल पूरा नहीं होता। तुम्हारे साथ हर साल त्योहार है।', 'No year is complete without you. With you, every year is a festival.'],
      ['2026 ने मुझे बहुत कुछ दिया, पर सबसे अच्छा तोहफ़ा अब भी तुम ही हो।', '2026 gave me a lot, but you are still the best gift of all.'],
      ['इस साल तुम्हारे लिए कम काम, ज़्यादा आराम और ढेर सारी घूमने की जगहें! ✈️', 'This year, less work for you, more rest and lots of places to travel! ✈️'],
      ['तुम्हारी मुस्कान मेरा सबसे बड़ा सुकून है। नए साल में भी यूँ ही मुस्कुराती रहना।', 'Your smile is my greatest peace. Keep smiling like this in the new year too.'],
      ['नया साल, पुराना प्यार — और हर दिन थोड़ा और ज़्यादा। हैप्पी न्यू ईयर!', 'A new year, the same old love — and a little more every day. Happy New Year!'],
      ['बच्चों की, घर की, सबकी फ़िक्र करने वाली मेरी पत्नी को नए साल की ढेर सारी शुभकामनाएँ।', 'Lots of New Year wishes to my wife, who looks after the children, the home and everyone.'],
      ['आने वाला हर साल हमें और क़रीब लाए, यही मेरी दुआ है।', 'My prayer is that every year ahead brings us even closer.'],
      ['तुम साथ हो तो कोई भी साल मुश्किल नहीं लगता। 2027 मुबारक हो, मेरी हमसफ़र।', 'With you beside me, no year feels hard. Happy 2027, my partner for life.'],
      ['नए साल पर मेरा वादा — तुम्हारी हर बात ध्यान से सुनूँगा, और चाय भी मैं बनाऊँगा! ☕', 'My New Year promise — I will listen to everything you say, and I will make the tea too! ☕'],
    ],
    status: [
      ['मेरा नया साल, मेरी पत्नी के साथ। 💑', 'My new year, with my wife. 💑'],
      ['2027 की शुरुआत उसके साथ जो हर दिन ख़ास बनाती है। ✨', 'Starting 2027 with the one who makes every day special. ✨'],
      ['साल बदला, साथी वही। हैप्पी न्यू ईयर! ❤️', 'New year, same partner. Happy New Year! ❤️'],
      ['मेरी सबसे अच्छी आदत: तुम। 🎆', 'My best habit: you. 🎆'],
    ],
    shayari: [
      ['नया साल आया है ख़ुशियों की बहार लेकर,\nहर पल तुम्हारे साथ बिताने का इक़रार लेकर।', 'The new year has come with a spring of joy, bringing the promise of spending every moment with you.'],
      ['कैलेंडर के पन्ने बदलेंगे, मौसम बदलेंगे,\nपर मेरी ज़िंदगी के रंग तुमसे ही चमकेंगे।', 'The calendar pages and the seasons will change, but the colours of my life will shine only because of you.'],
      ['बीते साल का हर लम्हा तुम्हारे नाम,\nआने वाले साल का हर सपना तुम्हारे नाम।', 'Every moment of the past year is yours, and every dream of the coming year is yours too.'],
    ],
    tips: L4(
      ['इस साल की कोई एक ख़ास याद लिखें — कोई यात्रा, कोई मुश्किल जो साथ मिलकर पार की, या कोई छोटी-सी बात।', 'रात 12 बजे सबसे पहला मैसेज उन्हें भेजें; अगर पास हैं तो पढ़कर सुनाएँ और साथ में कोई छोटा तोहफ़ा दें।', 'नए साल का कोई एक वादा जोड़ें जो आप सच में निभा सकें — जैसे हर रविवार साथ घूमना।'],
      ['Write one special memory from this year — a trip, a hard time you got through together, or a small moment.', 'Send her the very first message at midnight; if you are together, read it out and give a small gift with it.', 'Add one New Year promise you can really keep — like an outing together every Sunday.'],
      ['Is saal ki koi ek khaas yaad likhein — koi trip, koi mushkil jo saath milkar paar ki, ya koi chhoti-si baat.', 'Raat 12 baje sabse pehla message unhein bhejein; agar paas hain to padhkar sunayein aur saath mein koi chhota tohfa dein.', 'New Year ka koi ek vaada jodein jo aap sach mein nibha sakein — jaise har Sunday saath ghoomna.'],
      ['এ বছরের একটা বিশেষ স্মৃতি লিখুন — কোনো বেড়ানো, একসঙ্গে পেরোনো কোনো কঠিন সময়, বা ছোট্ট কোনো মুহূর্ত।', 'রাত ১২টায় সবার আগে তাঁকে বার্তা পাঠান; পাশে থাকলে পড়ে শোনান আর সঙ্গে ছোট একটা উপহার দিন।', 'নতুন বছরের এমন একটা প্রতিশ্রুতি যোগ করুন যা সত্যিই রাখতে পারবেন — যেমন প্রতি রবিবার একসঙ্গে বেড়ানো।'],
    ),
    faq: L4(
      [['पत्नी को नए साल पर क्या मैसेज भेजें?', 'प्यार और धन्यवाद वाला, जैसे: "इस साल की हर अच्छी चीज़ में तुम थीं। नए साल में भी हर दिन तुम्हारे साथ शुरू हो। हैप्पी न्यू ईयर, मेरी जान!" इसमें इस साल की अपनी कोई याद जोड़ दें।'], ['पत्नी को नए साल की विश कब भेजें?', 'रात ठीक 12 बजे सबसे पहले — 31 दिसंबर की रात। अगर आप दूर हैं, तो मैसेज के बाद वीडियो कॉल करें।']],
      [['What New Year message should I send my wife?', 'One with love and thanks, for example: "You were in every good thing this year. May every day of the new year also begin with you. Happy New Year, my love!" Add one memory of your own from this year.'], ['When should I wish my wife a Happy New Year?', 'First of all, right at midnight on 31 December. If you are apart, follow the message with a video call.']],
      [['Wife ko New Year par kya message bhejein?', 'Pyaar aur thank you wala, jaise: "Is saal ki har achhi cheez mein tum thi. Naye saal mein bhi har din tumhare saath shuru ho. Happy New Year, meri jaan!" Ismein is saal ki apni koi yaad jod dein.'], ['Wife ko New Year wish kab bhejein?', 'Raat theek 12 baje sabse pehle — 31 December ki raat. Agar aap door hain, to message ke baad video call karein.']],
      [['স্ত্রীকে নতুন বছরে কী বার্তা পাঠাব?', 'ভালোবাসা আর ধন্যবাদ মেশানো, যেমন: "এ বছরের প্রতিটা ভালো জিনিসে তুমি ছিলে। নতুন বছরের প্রতিটা দিনও তোমার সঙ্গে শুরু হোক। শুভ নববর্ষ!" এর সঙ্গে এ বছরের নিজের একটা স্মৃতি যোগ করুন।'], ['স্ত্রীকে কখন শুভেচ্ছা জানাব?', 'সবার আগে, ৩১ ডিসেম্বর রাত ঠিক ১২টায়। দূরে থাকলে বার্তার পর ভিডিও কল করুন।']],
    ),
  },
  {
    slug: 'pati', emoji: '🌹', group: 'couple',
    name: L4('पति', 'Husband', 'Husband', 'স্বামী'),
    title: L4('पति के लिए नए साल की शुभकामनाएँ 2027 — 25+ हिंदी और English रोमांटिक विश | NextGrade', 'Happy New Year 2027 Wishes for Husband in Hindi and English — 25+ Romantic Messages | NextGrade', 'Husband ke liye Happy New Year Wishes 2027 — 25+ Hindi aur English Romantic | NextGrade', 'স্বামীর জন্য নতুন বছরের শুভেচ্ছা ২০২৭ — হিন্দি আর English-এ ২৫+ | NextGrade'),
    desc: L4('पति को नए साल 2027 पर भेजने के लिए 25+ प्यार भरी शुभकामनाएँ, हर एक हिंदी और English में — रोमांटिक, थोड़ी मज़ेदार, स्टेटस लाइनें, शायरी और टिप्स।', '25+ loving Happy New Year 2027 wishes for your husband, each in Hindi and English — romantic, a little funny, status lines, shayari and tips.', 'Husband ko New Year 2027 par bhejne ke liye 25+ pyaar bhari wishes, har ek Hindi aur English mein — romantic, thodi funny, status lines, shayari aur tips.', 'স্বামীকে নতুন বছর ২০২৭-এ পাঠানোর জন্য ২৫+ ভালোবাসার শুভেচ্ছা, প্রতিটি হিন্দি আর English-এ — রোমান্টিক, একটু মজার, স্ট্যাটাস লাইন, শায়েরি আর টিপস।'),
    intro: L4('पति अक्सर कम कहते हैं, पर साल भर की उनकी भागदौड़ और फ़िक्र को कोई देख ले तो उन्हें सबसे अच्छा लगता है। नीचे से कोई संदेश चुनें, उसमें इस साल का कोई पल जोड़ें और रात 12 बजे भेजें — या सुबह उनकी चाय के साथ एक पर्ची पर लिख दें।', 'Husbands often say little, but it means the most to them when someone notices their running around and worry all year. Pick a message below, add a moment from this year, and send it at midnight — or write it on a note next to their morning tea.', 'Husband aksar kam kehte hain, par saal bhar ki unki bhaagdaud aur fikr ko koi dekh le to unhein sabse achha lagta hai. Neeche se koi message chunein, usmein is saal ka koi pal jodein aur raat 12 baje bhejein — ya subah unki chai ke saath ek parchi par likh dein.', 'স্বামীরা প্রায়ই কম বলেন, কিন্তু সারা বছরের ছোটাছুটি আর চিন্তা কেউ খেয়াল করলে সবচেয়ে ভালো লাগে। নিচ থেকে একটি বার্তা বেছে নিন, এ বছরের একটা মুহূর্ত যোগ করুন আর রাত ১২টায় পাঠান — বা সকালের চায়ের পাশে একটা চিরকুটে লিখে রাখুন।'),
    pairs: [
      ['इस साल हर मुश्किल में तुम मेरी ढाल बने। नए साल में तुम्हें हर ख़ुशी मिले। हैप्पी न्यू ईयर!', 'This year you were my shield in every difficulty. May you get every joy in the new year. Happy New Year!'],
      ['तुम्हारे साथ बीता हर साल मेरा सबसे अच्छा साल रहा है। 2027 भी ऐसा ही हो।', 'Every year with you has been my best year. May 2027 be the same.'],
      ['घर के लिए तुम्हारी मेहनत मैं हर दिन देखती हूँ। नए साल में थोड़ा आराम भी करना। ❤️', 'I see your hard work for our home every day. Rest a little in the new year too. ❤️'],
      ['रात के 12 बजे, और मेरा पहला मैसेज तुम्हारे लिए — हैप्पी न्यू ईयर, मेरे हमसफ़र!', 'It is midnight, and my first message is for you — Happy New Year, my partner for life!'],
      ['नए साल में भी तुम्हारी वही मुस्कान, वही परवाह और वही प्यार चाहिए। बस इतना ही।', 'In the new year I want the same smile, the same care and the same love from you. That is all.'],
      ['भगवान करे इस साल तुम्हें हर काम में कामयाबी मिले और सेहत हमेशा अच्छी रहे।', 'May God give you success in everything this year and keep you healthy always.'],
      ['साल बदले, पर तुम्हारा हाथ मेरे हाथ में यूँ ही रहे। नया साल मुबारक!', 'Let the years change, but may your hand stay in mine just like this. Happy New Year!'],
      ['तुम मेरी ताक़त भी हो और मेरा सुकून भी। 2027 तुम्हारे नाम हो।', 'You are my strength and my peace. May 2027 be yours.'],
      ['नए साल का संकल्प: तुम्हें कम डाँटना… शायद! 😄 हैप्पी न्यू ईयर!', 'New Year resolution: to scold you less… maybe! 😄 Happy New Year!'],
      ['तुम्हारे साथ हर सुबह नई लगती है, तो नया साल तो और भी ख़ास होगा।', 'With you every morning feels new, so the new year will be even more special.'],
      ['पिछले साल ने हमें बहुत कुछ सिखाया, और हर सबक में हम साथ रहे। शुक्रिया।', 'Last year taught us a lot, and we stayed together through every lesson. Thank you.'],
      ['इस साल हम ज़्यादा घूमेंगे, ज़्यादा हँसेंगे और कम फ़िक्र करेंगे — वादा करो! ✈️', 'This year we will travel more, laugh more and worry less — promise me! ✈️'],
      ['तुम्हारे बिना कोई जश्न पूरा नहीं होता। हैप्पी न्यू ईयर, मेरी जान!', 'No celebration is complete without you. Happy New Year, my love!'],
      ['मेरे सबसे अच्छे दोस्त और सबसे प्यारे हमसफ़र को नए साल की ढेर सारी शुभकामनाएँ।', 'Lots of New Year wishes to my best friend and dearest life partner.'],
      ['तुम्हारी हर ख़्वाहिश इस साल पूरी हो — और मेरी ख़्वाहिश तो तुम ही हो।', 'May every wish of yours come true this year — and my wish is only you.'],
      ['साल नया है, पर दिल वही है जो हर दिन तुम्हारे लिए धड़कता है।', 'The year is new, but the heart is the same one that beats for you every day.'],
    ],
    status: [
      ['मेरा हीरो, मेरा हमसफ़र — हैप्पी न्यू ईयर! 💑', 'My hero, my partner — Happy New Year! 💑'],
      ['नया साल, वही प्यारा साथ। ❤️', 'New year, the same sweet company. ❤️'],
      ['2027 की शुरुआत उनके साथ जो मेरी दुनिया हैं। ✨', 'Starting 2027 with the one who is my world. ✨'],
      ['साल बदला है, हम नहीं। 🎆', 'The year has changed, we have not. 🎆'],
    ],
    shayari: [
      ['हर साल की तरह ये साल भी तुम्हारे नाम,\nमेरी हर दुआ, मेरी हर सुबह-शाम।', 'Like every year, this year too is yours — every prayer of mine, every morning and evening.'],
      ['नए साल में नई ख़ुशियाँ आएँ तुम्हारे द्वार,\nबस यूँ ही बना रहे हमारा प्यार।', 'May new joys come to your door this new year, and may our love stay just like this.'],
      ['तुम साथ हो तो हर राह आसान है,\nतुम्हीं से मेरा हर नया साल जवान है।', 'With you beside me every road is easy; every new year of mine stays young because of you.'],
    ],
    tips: L4(
      ['उनकी किसी ख़ास मेहनत का ज़िक्र करें जो इस साल आपने देखी — नौकरी, घर, बच्चों या माता-पिता के लिए।', 'मैसेज के साथ कोई छोटा प्लान जोड़ें: "1 जनवरी को नाश्ता बाहर करेंगे।"', 'थोड़ा हल्का-फुल्का मज़ाक़ भी चलेगा, पर आख़िरी लाइन दिल से रखें।'],
      ['Mention one effort of his you saw this year — for work, the home, the children or his parents.', 'Add a small plan to the message: "Breakfast out on 1 January."', 'A little light teasing is fine, but keep the last line from the heart.'],
      ['Unki kisi khaas mehnat ka zikr karein jo is saal aapne dekhi — naukri, ghar, bachchon ya mata-pita ke liye.', 'Message ke saath koi chhota plan jodein: "1 January ko naashta bahar karenge."', 'Thoda halka-phulka mazaak bhi chalega, par aakhri line dil se rakhein.'],
      ['এ বছর তাঁর যে পরিশ্রম দেখেছেন তার কথা বলুন — কাজ, সংসার, সন্তান বা বাবা-মায়ের জন্য।', 'বার্তার সঙ্গে ছোট একটা পরিকল্পনা যোগ করুন: "১ জানুয়ারি বাইরে জলখাবার।"', 'একটু হালকা মজা চলবে, কিন্তু শেষ লাইনটা মন থেকে লিখুন।'],
    ),
    faq: L4(
      [['पति को नए साल पर क्या मैसेज भेजें?', 'धन्यवाद और प्यार वाला, जैसे: "इस साल हर मुश्किल में तुम मेरी ढाल बने। नए साल में तुम्हें हर ख़ुशी मिले। हैप्पी न्यू ईयर!"'], ['पति के लिए मज़ेदार न्यू ईयर विश कैसी हो?', 'हल्की और प्यारी, जैसे: "नए साल का संकल्प: तुम्हें कम डाँटना… शायद! 😄" — आख़िर में एक दिल से निकली लाइन ज़रूर जोड़ें।']],
      [['What New Year message should I send my husband?', 'One with thanks and love, for example: "This year you were my shield in every difficulty. May you get every joy in the new year. Happy New Year!"'], ['What is a funny New Year wish for a husband?', 'Light and sweet, like: "New Year resolution: to scold you less… maybe! 😄" — and end with one line from the heart.']],
      [['Husband ko New Year par kya message bhejein?', 'Thank you aur pyaar wala, jaise: "Is saal har mushkil mein tum meri dhaal bane. Naye saal mein tumhein har khushi mile. Happy New Year!"'], ['Husband ke liye funny New Year wish kaisi ho?', 'Halki aur pyaari, jaise: "New Year ka sankalp: tumhein kam daantna… shayad! 😄" — aakhir mein ek dil se nikli line zaroor jodein.']],
      [['স্বামীকে নতুন বছরে কী বার্তা পাঠাব?', 'ধন্যবাদ আর ভালোবাসা মেশানো, যেমন: "এ বছর প্রতিটা কঠিন সময়ে তুমি আমার ঢাল ছিলে। নতুন বছরে তোমার সব আনন্দ হোক। শুভ নববর্ষ!"'], ['স্বামীর জন্য মজার শুভেচ্ছা কেমন হবে?', 'হালকা আর মিষ্টি, যেমন: "নতুন বছরের প্রতিজ্ঞা: তোমাকে কম বকা… হয়তো! 😄" — শেষে মন থেকে একটা লাইন যোগ করুন।']],
    ),
  },
  {
    slug: 'dost', emoji: '🤝', group: 'friends',
    name: L4('दोस्त', 'Friends', 'Dost', 'বন্ধু'),
    title: L4('दोस्तों के लिए नए साल की शुभकामनाएँ 2027 — 30+ हिंदी और English विश (मज़ेदार और दिल से) | NextGrade', 'Happy New Year 2027 Wishes for Friends in Hindi and English — 30+ Funny and Heartfelt | NextGrade', 'Dost ke liye Happy New Year Wishes 2027 — 30+ Hindi aur English (Funny aur Dil se) | NextGrade', 'বন্ধুদের জন্য নতুন বছরের শুভেচ্ছা ২০২৭ — হিন্দি আর English-এ ৩০+ | NextGrade'),
    desc: L4('दोस्तों को नए साल 2027 पर भेजने के लिए 30+ शुभकामनाएँ, हर एक हिंदी और English में — मज़ेदार, दिल से, बेस्ट फ़्रेंड के लिए, ग्रुप के लिए, स्टेटस और शायरी।', '30+ Happy New Year 2027 wishes for friends, each in Hindi and English — funny, heartfelt, for a best friend, for the group, status lines and shayari.', 'Doston ko New Year 2027 par bhejne ke liye 30+ wishes, har ek Hindi aur English mein — funny, dil se, best friend ke liye, group ke liye, status aur shayari.', 'বন্ধুদের নতুন বছর ২০২৭-এ পাঠানোর জন্য ৩০+ শুভেচ্ছা, প্রতিটি হিন্দি আর English-এ — মজার, মন থেকে, প্রিয় বন্ধুর জন্য, গ্রুপের জন্য, স্ট্যাটাস আর শায়েরি।'),
    intro: L4('दोस्तों को नए साल की विश में थोड़ी मस्ती और थोड़ा प्यार दोनों चाहिए। बेस्ट फ़्रेंड के लिए कोई साझा याद जोड़ें, और ग्रुप के लिए छोटी, मज़ेदार लाइन चुनें। नीचे हर तरह की विश हिंदी और English दोनों में है।', 'A New Year wish for friends needs a little fun and a little love. For a best friend, add a shared memory; for the group, pick a short, funny line. Every kind of wish below is in both Hindi and English.', 'Doston ko New Year wish mein thodi masti aur thoda pyaar dono chahiye. Best friend ke liye koi saajha yaad jodein, aur group ke liye chhoti, mazedaar line chunein. Neeche har tarah ki wish Hindi aur English dono mein hai.', 'বন্ধুদের শুভেচ্ছায় একটু মজা আর একটু ভালোবাসা দুটোই চাই। প্রিয় বন্ধুর জন্য একটা যৌথ স্মৃতি যোগ করুন, আর গ্রুপের জন্য ছোট, মজার লাইন বাছুন। নিচে সব রকম শুভেচ্ছা হিন্দি আর English দুটোতেই আছে।'),
    pairs: [
      ['साल बदलेगा, पर हमारी दोस्ती और पागलपन वही रहेगा। हैप्पी न्यू ईयर यार! 🎉', 'The year will change, but our friendship and our madness stay the same. Happy New Year, buddy! 🎉'],
      ['2026 की सबसे अच्छी बात — तू मेरे साथ था। 2027 में भी रहना।', 'The best thing about 2026 — you were with me. Stay in 2027 too.'],
      ['नए साल में तेरी हर ख़्वाहिश पूरी हो — बस पार्टी मुझे देना मत भूलना! 😄', 'May every wish of yours come true in the new year — just do not forget my party! 😄'],
      ['मेरे बेस्ट फ़्रेंड को नया साल मुबारक — तू नहीं होता तो यह साल इतना मज़ेदार न होता।', 'Happy New Year to my best friend — without you this year would not have been this much fun.'],
      ['इस साल हम वो सारे प्लान पूरे करेंगे जो सिर्फ़ चैट में बने थे! ✈️', 'This year we will finish all the plans we only made in chat! ✈️'],
      ['मुश्किल वक़्त में साथ देने वाले दोस्त को दिल से हैप्पी न्यू ईयर।', 'A heartfelt Happy New Year to the friend who stood by me in hard times.'],
      ['नया साल, नई जगहें, पुरानी दोस्ती — इससे अच्छा कॉम्बो नहीं! 😎', 'A new year, new places, an old friendship — no better combo! 😎'],
      ['भगवान तुझे इस साल अच्छी नौकरी, अच्छी सेहत और ढेर सारी हँसी दे।', 'May God give you a good job, good health and lots of laughter this year.'],
      ['तू मेरा वो दोस्त है जिसे साल नहीं, ज़िंदगी भर के लिए रखना है। हैप्पी न्यू ईयर!', 'You are the friend I want to keep not for a year but for life. Happy New Year!'],
      ['रेज़ोल्यूशन वही पुराना: जिम जाएँगे… साथ में! 😂 नया साल मुबारक!', 'Same old resolution: we will go to the gym… together! 😂 Happy New Year!'],
      ['पिछले साल की सारी गॉसिप, सारी हँसी — सब याद रहेगी। 2027 में और बनाएँगे!', 'All of last year\'s gossip and laughter — I will remember it all. We will make more in 2027!'],
      ['दूर रहकर भी तू सबसे क़रीब है। नया साल मुबारक, मेरे यार।', 'Even far away you are the closest. Happy New Year, my friend.'],
      ['तेरी हर जीत पर सबसे ज़्यादा शोर मैं मचाऊँगा/मचाऊँगी — 2027 तेरा हो!', 'I will cheer the loudest at every win of yours — may 2027 be yours!'],
      ['नए साल में भी वही चाय, वही बातें और वही बेमतलब की हँसी चाहिए। ☕', 'In the new year too I want the same tea, the same talks and the same silly laughter. ☕'],
      ['सच्चे दोस्त कम मिलते हैं, और मुझे तू मिला। इस साल भी साथ रहना।', 'True friends are rare, and I found you. Stay with me this year too.'],
      ['हैप्पी न्यू ईयर! इस साल तेरी किस्मत तेरे WiFi से भी तेज़ चले! 🚀', 'Happy New Year! May your luck this year run even faster than your WiFi! 🚀'],
    ],
    status: [
      ['दोस्तों के साथ नया साल = सबसे अच्छा साल। 🎉', 'New year with friends = best year. 🎉'],
      ['2027: वही दोस्त, नए किस्से। 😎', '2027: same friends, new stories. 😎'],
      ['यारों के बिना कोई जश्न नहीं। 🥳', 'No celebration without my friends. 🥳'],
      ['दोस्ती का एक और साल — चीयर्स! 🥂', 'One more year of friendship — cheers! 🥂'],
    ],
    shayari: [
      ['नया साल आया, नई उम्मीद लाया,\nपर दोस्ती का रंग वही पुराना भाया।', 'The new year came with new hopes, but the old colour of friendship is still the one I love.'],
      ['मिलते रहें, हँसते रहें, यही दुआ है यार,\nहर साल यूँ ही चलता रहे हमारा प्यार।', 'Let us keep meeting and laughing, that is my prayer, friend — may our bond go on like this every year.'],
      ['ख़ुशियों की चाबी, मुस्कान का ताला,\nनए साल में भी साथ रहे दोस्त निराला।', 'The key to joy, the lock of smiles — may my one-of-a-kind friend stay with me this new year too.'],
    ],
    tips: L4(
      ['बेस्ट फ़्रेंड को निजी मैसेज भेजें, जिसमें इस साल की कोई मज़ेदार याद हो; ग्रुप में छोटी लाइन काफ़ी है।', 'ग्रुप में मज़ाक़ ऐसा रखें जिससे किसी को बुरा न लगे।', '1 जनवरी को मिलने या कॉल करने का प्लान जोड़ दें — विश से ज़्यादा याद रहता है।'],
      ['Send your best friend a private message with a funny memory from this year; a short line is enough for the group.', 'Keep group jokes ones that nobody will feel hurt by.', 'Add a plan to meet or call on 1 January — it is remembered longer than the wish.'],
      ['Best friend ko private message bhejein, jismein is saal ki koi mazedaar yaad ho; group mein chhoti line kaafi hai.', 'Group mein mazaak aisa rakhein jisse kisi ko bura na lage.', '1 January ko milne ya call karne ka plan jod dein — wish se zyada yaad rehta hai.'],
      ['প্রিয় বন্ধুকে এ বছরের কোনো মজার স্মৃতি দিয়ে আলাদা বার্তা পাঠান; গ্রুপে ছোট লাইনই যথেষ্ট।', 'গ্রুপে এমন মজা করুন যাতে কেউ কষ্ট না পায়।', '১ জানুয়ারি দেখা বা ফোন করার পরিকল্পনা যোগ করুন — শুভেচ্ছার চেয়ে বেশি মনে থাকে।'],
    ),
    faq: L4(
      [['बेस्ट फ़्रेंड को नए साल पर क्या लिखें?', 'कोई साझा याद और एक वादा, जैसे: "2026 की सबसे अच्छी बात — तू मेरे साथ था। 2027 में भी रहना।"'], ['दोस्तों के ग्रुप में कौन-सी न्यू ईयर विश भेजें?', 'छोटी और मज़ेदार, जैसे: "इस साल हम वो सारे प्लान पूरे करेंगे जो सिर्फ़ चैट में बने थे! ✈️"']],
      [['What should I write to my best friend for New Year?', 'A shared memory and a promise, for example: "The best thing about 2026 — you were with me. Stay in 2027 too."'], ['Which New Year wish should I send to a friends group?', 'Short and funny, like: "This year we will finish all the plans we only made in chat! ✈️"']],
      [['Best friend ko New Year par kya likhein?', 'Koi saajha yaad aur ek vaada, jaise: "2026 ki sabse achhi baat — tu mere saath tha. 2027 mein bhi rehna."'], ['Doston ke group mein kaunsi New Year wish bhejein?', 'Chhoti aur mazedaar, jaise: "Is saal hum wo saare plan poore karenge jo sirf chat mein bane the! ✈️"']],
      [['প্রিয় বন্ধুকে নতুন বছরে কী লিখব?', 'একটা যৌথ স্মৃতি আর একটা প্রতিশ্রুতি, যেমন: "২০২৬-এর সবচেয়ে ভালো ব্যাপার — তুই পাশে ছিলি। ২০২৭-এও থাকিস।"'], ['বন্ধুদের গ্রুপে কোন শুভেচ্ছা পাঠাব?', 'ছোট আর মজার, যেমন: "এ বছর চ্যাটে বানানো সব প্ল্যান সত্যি করব! ✈️"']],
    ),
  },
  {
    slug: 'boss', emoji: '💼', group: 'boss',
    name: L4('बॉस और सहकर्मी', 'Boss and Colleagues', 'Boss aur Colleagues', 'বস আর সহকর্মী'),
    title: L4('बॉस और सहकर्मियों के लिए नए साल की शुभकामनाएँ 2027 — 25+ हिंदी और English प्रोफ़ेशनल विश | NextGrade', 'Happy New Year 2027 Wishes for Boss and Colleagues in Hindi and English — 25+ Professional | NextGrade', 'Boss aur Colleagues ke liye Happy New Year Wishes 2027 — 25+ Hindi aur English Professional | NextGrade', 'বস আর সহকর্মীদের জন্য নতুন বছরের শুভেচ্ছা ২০২৭ — হিন্দি আর English-এ ২৫+ | NextGrade'),
    desc: L4('बॉस, मैनेजर, टीम और सहकर्मियों को नए साल 2027 पर भेजने के लिए 25+ आदर वाली, प्रोफ़ेशनल शुभकामनाएँ, हर एक हिंदी और English में — ईमेल, WhatsApp और ऑफ़िस ग्रुप के लिए।', '25+ respectful, professional Happy New Year 2027 wishes for your boss, manager, team and colleagues, each in Hindi and English — for email, WhatsApp and the office group.', 'Boss, manager, team aur colleagues ko New Year 2027 par bhejne ke liye 25+ aadar wali, professional wishes, har ek Hindi aur English mein — email, WhatsApp aur office group ke liye.', 'বস, ম্যানেজার, টিম আর সহকর্মীদের নতুন বছর ২০২৭-এ পাঠানোর জন্য ২৫+ সম্মানজনক, পেশাদার শুভেচ্ছা, প্রতিটি হিন্দি আর English-এ — ইমেল, WhatsApp আর অফিস গ্রুপের জন্য।'),
    intro: L4('बॉस या सहकर्मियों को नए साल की विश छोटी, आदर वाली और सकारात्मक होनी चाहिए — बिना ज़्यादा निजी बातों के। साल भर के सहयोग के लिए धन्यवाद दें और आने वाले साल में साथ मिलकर अच्छे काम की बात करें। नीचे की हर विश ईमेल और WhatsApp दोनों के लिए ठीक है।', 'A New Year wish for a boss or colleagues should be short, respectful and positive — without much personal talk. Thank them for the year\'s support and speak of good work together in the coming year. Every wish below suits both email and WhatsApp.', 'Boss ya colleagues ko New Year wish chhoti, aadar wali aur positive honi chahiye — bina zyada niji baaton ke. Saal bhar ke sahyog ke liye thank you dein aur aane wale saal mein saath milkar achhe kaam ki baat karein. Neeche ki har wish email aur WhatsApp dono ke liye theek hai.', 'বস বা সহকর্মীদের শুভেচ্ছা ছোট, সম্মানজনক আর ইতিবাচক হওয়া উচিত — বেশি ব্যক্তিগত কথা ছাড়া। সারা বছরের সহযোগিতার জন্য ধন্যবাদ দিন আর আগামী বছরে একসঙ্গে ভালো কাজের কথা বলুন। নিচের প্রতিটি শুভেচ্ছা ইমেল আর WhatsApp দুটোর জন্যই চলে।'),
    pairs: [
      ['सर/मैडम, पूरे साल के मार्गदर्शन के लिए धन्यवाद। आपको और आपके परिवार को नए साल की हार्दिक शुभकामनाएँ।', 'Sir/Madam, thank you for your guidance all year. Warm New Year wishes to you and your family.'],
      ['आपसे इस साल बहुत कुछ सीखा। 2027 आपके लिए सफलता और सेहत भरा हो।', 'I learned a lot from you this year. May 2027 bring you success and good health.'],
      ['पूरी टीम को नए साल की शुभकामनाएँ! मिलकर इस साल और बड़े लक्ष्य पूरे करेंगे।', 'New Year wishes to the whole team! Together we will reach even bigger goals this year.'],
      ['आपके सहयोग और भरोसे के लिए आभार। नया साल आपके लिए शुभ और सफल हो।', 'Grateful for your support and trust. May the new year be happy and successful for you.'],
      ['नए साल में नई ऊर्जा, नए प्रोजेक्ट और नई कामयाबियाँ — हैप्पी न्यू ईयर, टीम!', 'New energy, new projects and new wins in the new year — Happy New Year, team!'],
      ['एक बेहतरीन सहकर्मी के साथ काम करना ख़ुशी की बात है। आपको नया साल मुबारक!', 'Working with a great colleague like you is a pleasure. Happy New Year to you!'],
      ['आपके नेतृत्व में यह साल यादगार रहा। आने वाला साल और भी शानदार हो।', 'Under your leadership this year was memorable. May the coming year be even better.'],
      ['आपको और आपके परिवार को सुख, शांति और समृद्धि से भरे नववर्ष की शुभकामनाएँ।', 'Wishing you and your family a New Year full of happiness, peace and prosperity.'],
      ['डेडलाइन कम हों, छुट्टियाँ ज़्यादा — सभी साथियों को हैप्पी न्यू ईयर! 😄', 'Fewer deadlines, more holidays — Happy New Year to all my colleagues! 😄'],
      ['हर मुश्किल प्रोजेक्ट में साथ देने के लिए शुक्रिया। 2027 में भी ऐसे ही साथ चलेंगे।', 'Thank you for standing with me on every tough project. Let us keep going together in 2027.'],
      ['नया साल आपके करियर में नई ऊँचाइयाँ लेकर आए।', 'May the new year take your career to new heights.'],
      ['टीम के हर सदस्य की मेहनत को सलाम। नए साल की बहुत-बहुत बधाई!', 'A salute to every member of the team for their hard work. Many New Year wishes!'],
      ['आपकी सलाह ने मेरा काम बेहतर बनाया। नए साल में भी आपका मार्गदर्शन मिलता रहे।', 'Your advice made my work better. I hope to keep learning from you in the new year.'],
      ['नए साल पर हमारे सभी ग्राहकों, साथियों और टीम को धन्यवाद और शुभकामनाएँ।', 'This New Year, thanks and good wishes to all our customers, partners and team.'],
      ['आपके लिए यह साल कम तनाव और ज़्यादा उपलब्धियों वाला हो। हैप्पी न्यू ईयर!', 'May this year bring you less stress and more achievements. Happy New Year!'],
      ['साथ काम करने का एक और साल — धन्यवाद, और नए साल की शुभकामनाएँ।', 'One more year of working together — thank you, and Happy New Year.'],
    ],
    status: [
      ['नया साल, नए लक्ष्य, वही मेहनती टीम। 💼', 'New year, new goals, the same hard-working team. 💼'],
      ['2027: मिलकर आगे बढ़ेंगे। 🚀', '2027: we grow together. 🚀'],
      ['धन्यवाद 2026, स्वागत 2027। ✨', 'Thank you 2026, welcome 2027. ✨'],
      ['टीम के साथ हर साल बेहतर। 🎉', 'Every year is better with the team. 🎉'],
    ],
    shayari: [
      ['मेहनत की राह पर साथ चले हम,\nनए साल में और ऊँचे उड़ें हम।', 'We walked the road of hard work together; in the new year may we fly even higher.'],
      ['नई सुबह, नई उम्मीद, नया अंदाज़,\nनए साल में हो हर काम का आग़ाज़।', 'A new morning, new hope, a new style — may every task begin afresh in the new year.'],
      ['साथ मिलकर जो सपने देखे,\nनए साल में वो सारे पूरे हों।', 'May all the dreams we saw together come true in the new year.'],
    ],
    tips: L4(
      ['बॉस को "सर/मैडम" या उनके नाम के साथ "जी" लिखें, और इमोजी कम रखें।', 'ईमेल में 2–3 लाइन काफ़ी हैं: धन्यवाद, शुभकामना और आने वाले साल की एक सकारात्मक बात।', 'ऑफ़िस ग्रुप में हल्का मज़ाक़ चल सकता है, पर किसी एक व्यक्ति पर नहीं।'],
      ['Address your boss as "Sir/Madam" or by name with respect, and keep emojis few.', 'Two or three lines are enough in an email: thanks, a wish and one positive word about the coming year.', 'A light joke is fine in the office group, but never at one person\'s expense.'],
      ['Boss ko "Sir/Madam" ya unke naam ke saath "ji" likhein, aur emoji kam rakhein.', 'Email mein 2–3 line kaafi hain: thank you, shubhkamna aur aane wale saal ki ek positive baat.', 'Office group mein halka mazaak chal sakta hai, par kisi ek vyakti par nahi.'],
      ['বসকে "স্যার/ম্যাডাম" বা সম্মান দিয়ে নাম ধরে লিখুন, আর ইমোজি কম রাখুন।', 'ইমেলে ২–৩ লাইনই যথেষ্ট: ধন্যবাদ, শুভেচ্ছা আর আগামী বছরের একটা ইতিবাচক কথা।', 'অফিস গ্রুপে হালকা মজা চলে, কিন্তু কোনো একজনকে নিয়ে নয়।'],
    ),
    faq: L4(
      [['बॉस को नए साल की विश कैसे भेजें?', 'छोटी और आदर वाली: "सर/मैडम, पूरे साल के मार्गदर्शन के लिए धन्यवाद। आपको और आपके परिवार को नए साल की हार्दिक शुभकामनाएँ।" ईमेल हो या WhatsApp, यही ठीक है।'], ['ऑफ़िस ग्रुप में कौन-सी न्यू ईयर विश भेजें?', 'टीम वाली और सकारात्मक, जैसे: "पूरी टीम को नए साल की शुभकामनाएँ! मिलकर इस साल और बड़े लक्ष्य पूरे करेंगे।"']],
      [['How do I wish my boss a Happy New Year?', 'Short and respectful: "Sir/Madam, thank you for your guidance all year. Warm New Year wishes to you and your family." It works for email and WhatsApp alike.'], ['Which New Year wish should I send in the office group?', 'Team-minded and positive, like: "New Year wishes to the whole team! Together we will reach even bigger goals this year."']],
      [['Boss ko New Year wish kaise bhejein?', 'Chhoti aur aadar wali: "Sir/Madam, poore saal ke margdarshan ke liye dhanyavaad. Aapko aur aapke parivaar ko naye saal ki hardik shubhkamnayein." Email ho ya WhatsApp, yahi theek hai.'], ['Office group mein kaunsi New Year wish bhejein?', 'Team wali aur positive, jaise: "Poori team ko naye saal ki shubhkamnayein! Milkar is saal aur bade lakshya poore karenge."']],
      [['বসকে কীভাবে নতুন বছরের শুভেচ্ছা জানাব?', 'ছোট আর সম্মানজনক: "স্যার/ম্যাডাম, সারা বছরের পথনির্দেশের জন্য ধন্যবাদ। আপনাকে আর আপনার পরিবারকে নতুন বছরের আন্তরিক শুভেচ্ছা।" ইমেল বা WhatsApp দুটোতেই চলে।'], ['অফিস গ্রুপে কোন শুভেচ্ছা পাঠাব?', 'টিম নিয়ে আর ইতিবাচক, যেমন: "পুরো টিমকে নতুন বছরের শুভেচ্ছা! এ বছর একসঙ্গে আরও বড় লক্ষ্য ছোঁব।"']],
    ),
  },
];

// page words around the lists (4 languages)
export const NYREL_UI = {
  hi: { wishesH: (n) => `${n} के लिए नए साल की शुभकामनाएँ (हिंदी + English)`, wishesNav: 'शुभकामनाएँ', wishesP: 'हर संदेश हिंदी और English दोनों में — "दोनों कॉपी करें" दबाएँ या सीधे WhatsApp पर भेजें। नाम जोड़ना न भूलें।', statusH: 'स्टेटस के लिए छोटी लाइनें', shayariH: 'नए साल की शायरी', tipsH: 'अपना संदेश लिखने के टिप्स', cta: 'नाम के साथ नए साल का कार्ड बनाएँ', otherH: 'दूसरों के लिए नए साल की शुभकामनाएँ', allLink: 'सभी न्यू ईयर विश (120+)' },
  en: { wishesH: (n) => `Happy New Year wishes for ${n.toLowerCase()} (Hindi + English)`, wishesNav: 'Wishes', wishesP: 'Every message in both Hindi and English — press "Copy both" or send it straight on WhatsApp. Do not forget to add the name.', statusH: 'Short lines for status', shayariH: 'New Year shayari', tipsH: 'Tips for writing your own message', cta: 'Make a New Year card with a name', otherH: 'New Year wishes for others', allLink: 'All New Year wishes (120+)' },
  hinglish: { wishesH: (n) => `${n} ke liye Happy New Year Wishes (Hindi + English)`, wishesNav: 'Wishes', wishesP: 'Har message Hindi aur English dono mein — "Dono copy karein" dabayein ya seedha WhatsApp par bhejein. Naam jodna na bhoolein.', statusH: 'Status ke liye chhoti lines', shayariH: 'New Year shayari', tipsH: 'Apna message likhne ke tips', cta: 'Naam ke saath New Year card banayein', otherH: 'Doosron ke liye New Year wishes', allLink: 'Saari New Year wishes (120+)' },
  bn: { wishesH: (n) => `${n}-র জন্য নতুন বছরের শুভেচ্ছা (হিন্দি + English)`, wishesNav: 'শুভেচ্ছা', wishesP: 'প্রতিটি বার্তা হিন্দি আর English দুটোতেই — "দুটোই কপি করুন" টিপুন বা সরাসরি WhatsApp-এ পাঠান। নাম যোগ করতে ভুলবেন না।', statusH: 'স্ট্যাটাসের জন্য ছোট লাইন', shayariH: 'নতুন বছরের শায়েরি', tipsH: 'নিজের বার্তা লেখার টিপস', cta: 'নাম দিয়ে নতুন বছরের কার্ড বানান', otherH: 'অন্যদের জন্য নতুন বছরের শুভেচ্ছা', allLink: 'সব নতুন বছরের শুভেচ্ছা (১২০+)' },
};

// "more for New Year" links at the end of each page
export const NYREL_NEXT = {
  hi: ['नए साल के लिए और', [['/festivals/new-year/', '🎆 नया साल 2027 कब है — काउंटडाउन'], ['/celebrate/new-year/', '✨ नाम के साथ एनिमेटेड न्यू ईयर विश'], ['/speech/new-year/', '🎤 नए साल पर भाषण'], ['/naam-wali-image/new-year/', '🖼️ नाम वाली न्यू ईयर इमेज']]],
  en: ['More for New Year', [['/festivals/new-year/', '🎆 New Year 2027 — date and countdown'], ['/celebrate/new-year/', '✨ Animated New Year wish with a name'], ['/speech/new-year/', '🎤 New Year speech'], ['/naam-wali-image/new-year/', '🖼️ New Year image with a name']]],
  hinglish: ['New Year ke liye aur', [['/festivals/new-year/', '🎆 Naya saal 2027 kab hai — countdown'], ['/celebrate/new-year/', '✨ Naam ke saath animated New Year wish'], ['/speech/new-year/', '🎤 New Year speech'], ['/naam-wali-image/new-year/', '🖼️ Naam wali New Year image']]],
  bn: ['নতুন বছরের জন্য আরও', [['/festivals/new-year/', '🎆 নতুন বছর ২০২৭ — তারিখ আর কাউন্টডাউন'], ['/celebrate/new-year/', '✨ নাম দিয়ে অ্যানিমেটেড শুভেচ্ছা'], ['/speech/new-year/', '🎤 নতুন বছরের ভাষণ'], ['/naam-wali-image/new-year/', '🖼️ নাম লেখা নতুন বছরের ছবি']]],
};
