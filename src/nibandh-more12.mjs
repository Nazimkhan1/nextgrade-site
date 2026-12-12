/**
 * Essays batch 9 (13 Dec 2026, AdSense push A4): Naye Saal ke Sankalp (New Year resolutions). Own writing, 4 languages.
 * No hard facts beyond the calendar: 1 January 2027 is a Friday. Kept general so it works every year.
 */
const hiFrame = 'नीचे छोटे बच्चों के लिए 10 लाइनें और छोटा निबंध है, और बड़ी कक्षाओं के लिए शीर्षकों के साथ लंबा निबंध।';
const enFrame = 'Below are 10 lines and a short essay for young children, and a long essay with headings for higher classes.';
const hgFrame = 'Neeche chhote bachchon ke liye 10 lines aur chhota nibandh hai, aur badi kakshaon ke liye headings ke saath lamba nibandh.';
const bnFrame = 'নিচে ছোটদের জন্য ১০টি লাইন আর ছোট রচনা, আর বড় ক্লাসের জন্য শিরোনাম সহ বড় রচনা।';
const H = { hi: ['छोटा निबंध (कक्षा 1 से 4)', 'लंबा निबंध (कक्षा 5 से 10)'], en: ['Short essay (Classes 1 to 4)', 'Long essay (Classes 5 to 10)'], hinglish: ['Chhota nibandh (Class 1 se 4)', 'Lamba nibandh (Class 5 se 10)'], bn: ['ছোট রচনা (শ্রেণি ১ থেকে ৪)', 'বড় রচনা (শ্রেণি ৫ থেকে ১০)'] };
const sec = (l) => ({ shortH: H[l][0], longH: H[l][1] });

export const moreEssays12 = [
  {
    slug: 'naye-saal-ke-sankalp', emoji: '🎯',
    links: [
      ['/nibandh/new-year/', { hi: '🎉 नया साल — निबंध', en: '🎉 Essay on New Year', hinglish: '🎉 Naya saal — nibandh', bn: '🎉 নববর্ষ — রচনা' }],
      ['/nibandh/samay-ka-mahatva/', { hi: '⏰ समय का महत्व — निबंध', en: '⏰ Essay on value of time', hinglish: '⏰ Samay ka mahatva — nibandh', bn: '⏰ সময়ের মূল্য — রচনা' }],
      ['/nibandh/anushasan/', { hi: '📏 अनुशासन — निबंध', en: '📏 Essay on discipline', hinglish: '📏 Anushasan — nibandh', bn: '📏 শৃঙ্খলা — রচনা' }],
      ['/nibandh/mobile-phone/', { hi: '📱 मोबाइल फ़ोन — निबंध', en: '📱 Essay on mobile phone', hinglish: '📱 Mobile phone — nibandh', bn: '📱 মোবাইল ফোন — রচনা' }],
    ],
    hi: {
      title: 'नए साल के संकल्प पर निबंध — 10 लाइनें, छोटा और लंबा निबंध | NextGrade',
      desc: 'नए साल के संकल्प पर हिंदी निबंध: 10 आसान लाइनें, छोटा और लंबा निबंध — संकल्प क्या है, अच्छे संकल्प के उदाहरण, संकल्प टूटते क्यों हैं और उन्हें पूरे साल कैसे निभाएँ।',
      h1: '🎯 नए साल के संकल्प पर निबंध',
      lead: `नया साल हमें एक नई शुरुआत का मौक़ा देता है। इस दिन बहुत-से लोग अपने आप से कोई अच्छा वादा करते हैं, जिसे संकल्प कहते हैं। ${hiFrame}`,
      lines: [
        'नए साल के पहले दिन अपने आप से किया गया अच्छा वादा संकल्प कहलाता है।',
        'संकल्प हमें बेहतर इंसान बनने की राह दिखाता है।',
        'संकल्प छोटा और साफ़ होना चाहिए, जैसे "रोज़ 20 मिनट किताब पढ़ूँगा"।',
        'रोज़ समय पर उठना एक अच्छा संकल्प है।',
        'मोबाइल कम चलाना और बाहर खेलना भी अच्छा संकल्प है।',
        'बड़ों का आदर और घर के काम में मदद करने का संकल्प ले सकते हैं।',
        'संकल्प को डायरी में लिखने से वह याद रहता है।',
        'कभी चूक हो जाए तो हार न मानकर अगले दिन फिर शुरू करें।',
        'दोस्त के साथ मिलकर संकल्प निभाना आसान होता है।',
        'सच्चा संकल्प वही है जो पूरे साल निभाया जाए।',
      ],
      ...sec('hi'),
      short: [
        'हर साल 1 जनवरी को नया साल शुरू होता है। इस दिन हम पिछले साल की बातों को याद करते हैं और सोचते हैं कि नए साल में क्या अच्छा करेंगे। अपने आप से किए गए ऐसे पक्के वादे को संकल्प कहते हैं। जैसे — रोज़ समय पर होमवर्क करना, सुबह जल्दी उठना, मोबाइल कम देखना या रोज़ एक कहानी पढ़ना।',
        'संकल्प लेना आसान है, पर उसे निभाना मुश्किल। इसलिए संकल्प छोटा रखें और उसे काग़ज़ पर लिखकर कमरे में लगा दें। मम्मी-पापा या दोस्त को बताएँ, ताकि वे याद दिलाएँ। अगर किसी दिन भूल जाएँ, तो दुखी न हों, अगले दिन से फिर शुरू करें। छोटे-छोटे अच्छे काम मिलकर ही हमें बड़ा और अच्छा इंसान बनाते हैं।',
      ],
      long: [
        { h: 'प्रस्तावना', p: ['नया साल केवल कैलेंडर बदलने का दिन नहीं है, बल्कि अपने आप को बदलने का एक अवसर भी है। 31 दिसंबर की रात जब घड़ी बारह बजाती है, तो लोग खुशियाँ मनाते हैं, एक-दूसरे को शुभकामनाएँ देते हैं और मन ही मन तय करते हैं कि आने वाला साल पिछले साल से बेहतर होगा। इसी तय की गई बात को, जो हम पूरे मन से अपने आप से कहते हैं, संकल्प कहा जाता है।'] },
        { h: 'संकल्प क्या है और क्यों ज़रूरी है', p: ['संकल्प एक दृढ़ निश्चय है — कोई अच्छी आदत अपनाने या कोई बुरी आदत छोड़ने का। जीवन में दिशा के बिना मेहनत बिखर जाती है। संकल्प हमें दिशा देता है। जब हम लिखकर तय करते हैं कि इस साल रोज़ एक घंटा पढ़ाई ज़्यादा करेंगे या रोज़ व्यायाम करेंगे, तो हमारा मन उस लक्ष्य की ओर चलने लगता है। संकल्प से आत्म-अनुशासन बढ़ता है, और यही अनुशासन पढ़ाई, खेल और आगे चलकर नौकरी में सफलता दिलाता है।'] },
        { h: 'अच्छे संकल्पों के उदाहरण', p: ['विद्यार्थी के लिए अच्छे संकल्प हो सकते हैं: रोज़ समय पर उठना, होमवर्क उसी दिन पूरा करना, हर हफ़्ते एक नई किताब पढ़ना, मोबाइल और टीवी का समय तय करना, रोज़ आधा घंटा खेलना या व्यायाम करना, जंक फ़ूड कम खाना, पानी बचाना, पेड़ लगाना और घर के कामों में माता-पिता की मदद करना। बड़े लोग बचत करने, सेहत सुधारने, परिवार के साथ ज़्यादा समय बिताने या कोई नया हुनर सीखने का संकल्प ले सकते हैं।'] },
        { h: 'संकल्प टूटते क्यों हैं', p: ['अक्सर जनवरी के पहले हफ़्ते में जोश बहुत होता है, लेकिन फ़रवरी आते-आते संकल्प भूल जाते हैं। इसके कई कारण हैं: संकल्प बहुत बड़ा या धुँधला होना, जैसे "मैं बहुत पढ़ूँगा"; एक साथ बहुत सारे संकल्प ले लेना; और एक दिन चूक होने पर पूरा संकल्प छोड़ देना। सच यह है कि आदत बनने में समय लगता है, और बीच-बीच में चूक होना स्वाभाविक है।'] },
        { h: 'संकल्प को पूरे साल कैसे निभाएँ', p: ['पहला, संकल्प छोटा, साफ़ और गिनने लायक़ रखें — "रोज़ रात 9 बजे 20 मिनट पढ़ूँगा" बेहतर है "ज़्यादा पढ़ूँगा" से। दूसरा, एक या दो संकल्प ही लें। तीसरा, उसे डायरी या चार्ट पर लिखें और हर दिन पूरा होने पर निशान लगाएँ; निशानों की लंबी कतार देखकर मन ख़ुश होता है। चौथा, किसी दोस्त या परिवार के सदस्य को साथी बनाएँ। पाँचवाँ, हर महीने के आख़िर में देखें कि कितना हुआ, और ज़रूरत हो तो संकल्प को थोड़ा बदल लें। चूक हो जाए तो अपने आप को कोसें नहीं, अगले दिन फिर शुरू करें।'] },
        { h: 'समाज के लिए संकल्प', p: ['संकल्प केवल अपने लिए नहीं, दूसरों के लिए भी हो सकते हैं। हम कचरा कूड़ेदान में डालने, प्लास्टिक कम इस्तेमाल करने, बिजली-पानी बचाने, किसी ज़रूरतमंद बच्चे को पढ़ाने या बुज़ुर्गों का हाल पूछने का संकल्प ले सकते हैं। जब हर व्यक्ति एक छोटा अच्छा काम करता है, तो पूरा समाज बेहतर बनता है।'] },
        { h: 'उपसंहार', p: ['नया साल हर बार हमें एक ख़ाली पन्ना देता है। उस पर क्या लिखा जाएगा, यह हमारे संकल्प और मेहनत पर निर्भर है। संकल्प बड़ा होना ज़रूरी नहीं, सच्चा होना ज़रूरी है। अगर हम एक छोटा-सा अच्छा संकल्प लेकर उसे पूरे साल निभा लें, तो साल के आख़िर में हम सचमुच पहले से बेहतर इंसान होंगे।'] },
      ],
      faq: [
        ['संकल्प का क्या अर्थ है?', 'किसी अच्छे काम को करने या बुरी आदत छोड़ने का दृढ़ निश्चय। नए साल पर लिया गया ऐसा निश्चय "नए साल का संकल्प" कहलाता है।'],
        ['विद्यार्थी के लिए सबसे अच्छा संकल्प कौन-सा है?', 'जो छोटा और रोज़ निभाने लायक़ हो, जैसे रोज़ तय समय पर पढ़ना, समय पर सोना-उठना, या मोबाइल का समय तय करना।'],
        ['संकल्प टूट जाए तो क्या करें?', 'हार न मानें। संकल्प को थोड़ा छोटा करें और अगले दिन से फिर शुरू करें। आदत धीरे-धीरे बनती है।'],
      ],
    },
    en: {
      title: 'Essay on New Year Resolutions — 10 Lines, Short and Long Essay | NextGrade',
      desc: 'Essay on New Year resolutions in English: 10 easy lines, a short and a long essay — what a resolution is, good examples for students, why resolutions fail and how to keep them all year.',
      h1: '🎯 Essay on New Year Resolutions',
      lead: `A new year gives us a chance to start fresh. On this day many people make a promise to themselves to do something good; this promise is called a resolution. ${enFrame}`,
      lines: [
        'A promise we make to ourselves at the start of the new year is called a resolution.',
        'A resolution shows us the way to become a better person.',
        'A resolution should be small and clear, like "I will read for 20 minutes every day".',
        'Waking up on time every day is a good resolution.',
        'Using the phone less and playing outside is also a good resolution.',
        'We can resolve to respect elders and help with housework.',
        'Writing a resolution in a diary helps us remember it.',
        'If we slip one day, we should not give up but start again the next day.',
        'Keeping a resolution with a friend makes it easier.',
        'A true resolution is one we keep for the whole year.',
      ],
      ...sec('en'),
      short: [
        'The new year begins on 1 January every year. On this day we remember the past year and think about what good things we will do in the new one. A firm promise we make to ourselves is called a resolution — for example, finishing homework on time, getting up early, watching less screen or reading one story every day.',
        'Making a resolution is easy; keeping it is hard. So keep it small, write it on paper and put it up in your room. Tell your parents or a friend so they can remind you. If you forget one day, do not feel sad; start again the next day. Small good deeds, added together, make us better people.',
      ],
      long: [
        { h: 'Introduction', p: ['The new year is not only a change of calendar; it is also a chance to change ourselves. When the clock strikes twelve on the night of 31 December, people celebrate, wish each other well and quietly decide that the coming year will be better than the last. This decision, made with a full heart, is called a resolution.'] },
        { h: 'What a resolution is and why it matters', p: ['A resolution is a firm decision to take up a good habit or give up a bad one. Without direction, hard work gets scattered; a resolution gives it direction. When we write down that this year we will study one extra hour a day or exercise every morning, our mind starts moving towards that goal. Resolutions build self-discipline, and self-discipline brings success in studies, sport and, later, at work.'] },
        { h: 'Examples of good resolutions', p: ['Good resolutions for a student can be: getting up on time, finishing homework the same day, reading a new book every week, fixing a time limit for phone and TV, playing or exercising for half an hour daily, eating less junk food, saving water, planting a tree and helping parents at home. Adults may resolve to save money, improve their health, spend more time with family or learn a new skill.'] },
        { h: 'Why resolutions fail', p: ['In the first week of January the enthusiasm is high, but by February many resolutions are forgotten. There are reasons: the resolution is too big or too vague, like "I will study a lot"; we take too many at once; and when we slip for one day we drop the whole thing. The truth is that habits take time to form, and slipping now and then is normal.'] },
        { h: 'How to keep a resolution all year', p: ['First, keep it small, clear and countable — "I will read for 20 minutes at 9 every night" is better than "I will read more". Second, choose only one or two. Third, write it in a diary or on a chart and tick each day you keep it; a long row of ticks feels good. Fourth, make a friend or family member your partner. Fifth, at the end of each month, check how it went and adjust the resolution if needed. If you slip, do not blame yourself — begin again the next day.'] },
        { h: 'Resolutions for society', p: ['Resolutions need not be only for ourselves. We can resolve to put rubbish in the bin, use less plastic, save electricity and water, teach a child who needs help or check on elderly neighbours. When every person does one small good thing, the whole society becomes better.'] },
        { h: 'Conclusion', p: ['Every new year hands us a blank page. What gets written on it depends on our resolutions and our effort. A resolution does not have to be big; it has to be honest. If we take one small good resolution and keep it all year, by the end of the year we will truly be better than before.'] },
      ],
      faq: [
        ['What does resolution mean?', 'A firm decision to do something good or give up a bad habit. One made at the start of the year is called a New Year resolution.'],
        ['What is the best resolution for a student?', 'One that is small and can be kept daily, such as studying at a fixed time, sleeping and waking on time, or limiting screen time.'],
        ['What if I break my resolution?', 'Do not give up. Make it a little smaller and start again the next day. Habits form slowly.'],
      ],
    },
    hinglish: {
      title: 'Naye Saal ke Sankalp par Nibandh — 10 Lines, Chhota aur Lamba | NextGrade',
      desc: 'Naye saal ke sankalp (New Year resolutions) par nibandh: 10 aasaan lines, chhota aur lamba nibandh — sankalp kya hai, achhe sankalp ke examples, sankalp tootte kyun hain aur unhe poore saal kaise nibhaayein.',
      h1: '🎯 Naye Saal ke Sankalp par Nibandh',
      lead: `Naya saal humein ek nayi shuruaat ka mauka deta hai. Is din bahut-se log apne aap se koi achha vaada karte hain, jise sankalp kehte hain. ${hgFrame}`,
      lines: [
        'Naye saal ke pehle din apne aap se kiya gaya achha vaada sankalp kehlaata hai.',
        'Sankalp humein behtar insaan banne ki raah dikhaata hai.',
        'Sankalp chhota aur saaf hona chahiye, jaise "roz 20 minute kitaab padhunga".',
        'Roz samay par uthna ek achha sankalp hai.',
        'Mobile kam chalaana aur bahar khelna bhi achha sankalp hai.',
        'Badon ka aadar aur ghar ke kaam mein madad karne ka sankalp le sakte hain.',
        'Sankalp ko diary mein likhne se woh yaad rehta hai.',
        'Kabhi chook ho jaaye to haar na maan kar agle din phir shuru karein.',
        'Dost ke saath mil kar sankalp nibhaana aasaan hota hai.',
        'Sachcha sankalp wahi hai jo poore saal nibhaaya jaaye.',
      ],
      ...sec('hinglish'),
      short: [
        'Har saal 1 January ko naya saal shuru hota hai. Is din hum pichhle saal ki baatein yaad karte hain aur sochte hain ki naye saal mein kya achha karenge. Apne aap se kiye gaye aise pakke vaade ko sankalp kehte hain. Jaise — roz samay par homework karna, subah jaldi uthna, mobile kam dekhna ya roz ek kahani padhna.',
        'Sankalp lena aasaan hai, par use nibhaana mushkil. Isliye sankalp chhota rakhein aur use kaagaz par likh kar kamre mein laga dein. Mummy-papa ya dost ko batayein, taaki woh yaad dilaayein. Agar kisi din bhool jaayein, to dukhi na hon, agle din se phir shuru karein. Chhote-chhote achhe kaam mil kar hi humein bada aur achha insaan banaate hain.',
      ],
      long: [
        { h: 'Prastavana', p: ['Naya saal sirf calendar badalne ka din nahi hai, balki apne aap ko badalne ka ek mauka bhi hai. 31 December ki raat jab ghadi barah bajaati hai, to log khushiyan manaate hain, ek-doosre ko shubhkaamnayein dete hain aur mann hi mann tay karte hain ki aane wala saal pichhle saal se behtar hoga. Isi tay ki gayi baat ko, jo hum poore mann se apne aap se kehte hain, sankalp kaha jaata hai.'] },
        { h: 'Sankalp kya hai aur kyun zaroori hai', p: ['Sankalp ek pakka nishchay hai — koi achhi aadat apnaane ya koi buri aadat chhodne ka. Zindagi mein disha ke bina mehnat bikhar jaati hai. Sankalp humein disha deta hai. Jab hum likh kar tay karte hain ki is saal roz ek ghanta padhai zyada karenge ya roz vyayam karenge, to hamara mann us lakshya ki taraf chalne lagta hai. Sankalp se self-discipline badhta hai, aur yahi anushasan padhai, khel aur aage chal kar naukri mein safalta dilaata hai.'] },
        { h: 'Achhe sankalpon ke examples', p: ['Vidyarthi ke liye achhe sankalp ho sakte hain: roz samay par uthna, homework usi din poora karna, har hafte ek nayi kitaab padhna, mobile aur TV ka samay tay karna, roz aadha ghanta khelna ya vyayam karna, junk food kam khaana, paani bachaana, ped lagaana aur ghar ke kaamon mein mata-pita ki madad karna. Bade log bachat karne, sehat sudhaarne, parivaar ke saath zyada samay bitaane ya koi naya hunar seekhne ka sankalp le sakte hain.'] },
        { h: 'Sankalp tootte kyun hain', p: ['Aksar January ke pehle hafte mein josh bahut hota hai, lekin February aate-aate sankalp bhool jaate hain. Iske kai kaaran hain: sankalp bahut bada ya dhundhla hona, jaise "main bahut padhunga"; ek saath bahut saare sankalp le lena; aur ek din chook hone par poora sankalp chhod dena. Sach yeh hai ki aadat banne mein samay lagta hai, aur beech-beech mein chook hona swabhavik hai.'] },
        { h: 'Sankalp ko poore saal kaise nibhaayein', p: ['Pehla, sankalp chhota, saaf aur ginne laayak rakhein — "roz raat 9 baje 20 minute padhunga" behtar hai "zyada padhunga" se. Doosra, ek ya do sankalp hi lein. Teesra, use diary ya chart par likhein aur har din poora hone par nishaan lagaayein; nishaanon ki lambi kataar dekh kar mann khush hota hai. Chautha, kisi dost ya parivaar ke sadasya ko saathi banaayein. Paanchva, har mahine ke aakhir mein dekhein ki kitna hua, aur zaroorat ho to sankalp ko thoda badal lein. Chook ho jaaye to apne aap ko kosein nahi, agle din phir shuru karein.'] },
        { h: 'Samaaj ke liye sankalp', p: ['Sankalp sirf apne liye nahi, doosron ke liye bhi ho sakte hain. Hum kachra koodedaan mein daalne, plastic kam istemaal karne, bijli-paani bachaane, kisi zaroorat-mand bachche ko padhaane ya buzurgon ka haal poochhne ka sankalp le sakte hain. Jab har vyakti ek chhota achha kaam karta hai, to poora samaaj behtar banta hai.'] },
        { h: 'Upsanhar', p: ['Naya saal har baar humein ek khaali panna deta hai. Us par kya likha jaayega, yeh hamare sankalp aur mehnat par nirbhar hai. Sankalp bada hona zaroori nahi, sachcha hona zaroori hai. Agar hum ek chhota-sa achha sankalp le kar use poore saal nibha lein, to saal ke aakhir mein hum sach mein pehle se behtar insaan honge.'] },
      ],
      faq: [
        ['Sankalp ka kya matlab hai?', 'Kisi achhe kaam ko karne ya buri aadat chhodne ka pakka nishchay. Naye saal par liya gaya aisa nishchay "naye saal ka sankalp" kehlaata hai.'],
        ['Vidyarthi ke liye sabse achha sankalp kaun-sa hai?', 'Jo chhota aur roz nibhaane laayak ho, jaise roz tay samay par padhna, samay par sona-uthna, ya mobile ka samay tay karna.'],
        ['Sankalp toot jaaye to kya karein?', 'Haar na maanein. Sankalp ko thoda chhota karein aur agle din se phir shuru karein. Aadat dheere-dheere banti hai.'],
      ],
    },
    bn: {
      title: 'নববর্ষের সংকল্প রচনা — ১০ লাইন, ছোট ও বড় রচনা | NextGrade',
      desc: 'নতুন বছরের সংকল্প নিয়ে বাংলা রচনা: ১০টি সহজ লাইন, ছোট আর বড় রচনা — সংকল্প কী, ছাত্রছাত্রীদের জন্য ভালো সংকল্পের উদাহরণ, সংকল্প কেন ভাঙে আর সারা বছর কীভাবে রাখা যায়।',
      h1: '🎯 নববর্ষের সংকল্প রচনা',
      lead: `নতুন বছর আমাদের নতুন করে শুরু করার সুযোগ দেয়। এই দিনে অনেকে নিজের কাছে ভালো কিছু করার প্রতিজ্ঞা করে, একে সংকল্প বলে। ${bnFrame}`,
      lines: [
        'নতুন বছরের প্রথম দিনে নিজের কাছে করা ভালো প্রতিজ্ঞাকে সংকল্প বলে।',
        'সংকল্প আমাদের ভালো মানুষ হওয়ার পথ দেখায়।',
        'সংকল্প ছোট আর পরিষ্কার হওয়া উচিত, যেমন "রোজ ২০ মিনিট বই পড়ব"।',
        'রোজ সময়মতো ঘুম থেকে ওঠা একটি ভালো সংকল্প।',
        'মোবাইল কম দেখা আর বাইরে খেলাও ভালো সংকল্প।',
        'বড়দের সম্মান করা আর বাড়ির কাজে সাহায্যের সংকল্প নেওয়া যায়।',
        'সংকল্প ডায়েরিতে লিখে রাখলে মনে থাকে।',
        'কোনো দিন ভুল হলে হাল না ছেড়ে পরদিন আবার শুরু করো।',
        'বন্ধুর সঙ্গে মিলে সংকল্প রাখা সহজ হয়।',
        'সত্যিকারের সংকল্প সেটাই, যা সারা বছর রাখা যায়।',
      ],
      ...sec('bn'),
      short: [
        'প্রতি বছর ১ জানুয়ারি নতুন বছর শুরু হয়। এই দিনে আমরা পুরোনো বছরের কথা মনে করি আর ভাবি নতুন বছরে কী ভালো কাজ করব। নিজের কাছে করা এমন পাকা প্রতিজ্ঞাকে সংকল্প বলে। যেমন — রোজ সময়মতো হোমওয়ার্ক করা, ভোরে ওঠা, মোবাইল কম দেখা বা রোজ একটা গল্প পড়া।',
        'সংকল্প নেওয়া সহজ, রাখা কঠিন। তাই সংকল্প ছোট রাখো আর কাগজে লিখে ঘরে টাঙিয়ে দাও। মা-বাবা বা বন্ধুকে বলো, যাতে তারা মনে করিয়ে দেয়। কোনো দিন ভুলে গেলে মন খারাপ কোরো না, পরদিন থেকে আবার শুরু করো। ছোট ছোট ভালো কাজ মিলেই আমরা বড় আর ভালো মানুষ হই।',
      ],
      long: [
        { h: 'ভূমিকা', p: ['নতুন বছর শুধু ক্যালেন্ডার বদলানোর দিন নয়, নিজেকে বদলানোরও একটা সুযোগ। ৩১ ডিসেম্বরের রাতে ঘড়িতে বারোটা বাজলে মানুষ আনন্দ করে, একে অপরকে শুভেচ্ছা জানায় আর মনে মনে ঠিক করে যে আসছে বছরটা আগের চেয়ে ভালো হবে। মন থেকে নিজের কাছে করা এই সিদ্ধান্তকেই সংকল্প বলে।'] },
        { h: 'সংকল্প কী আর কেন দরকার', p: ['সংকল্প হলো দৃঢ় সিদ্ধান্ত — কোনো ভালো অভ্যাস গড়ার বা কোনো খারাপ অভ্যাস ছাড়ার। দিশা ছাড়া পরিশ্রম ছড়িয়ে যায়; সংকল্প তাকে দিশা দেয়। যখন আমরা লিখে ঠিক করি যে এ বছর রোজ এক ঘণ্টা বেশি পড়ব বা রোজ ব্যায়াম করব, তখন মন সেই লক্ষ্যের দিকে চলতে শুরু করে। সংকল্প থেকে আত্মসংযম বাড়ে, আর এই শৃঙ্খলাই পড়াশোনা, খেলা আর পরে কাজের জীবনে সাফল্য আনে।'] },
        { h: 'ভালো সংকল্পের উদাহরণ', p: ['ছাত্রছাত্রীদের জন্য ভালো সংকল্প হতে পারে: সময়মতো ঘুম থেকে ওঠা, সেদিনের হোমওয়ার্ক সেদিনই শেষ করা, প্রতি সপ্তাহে একটা নতুন বই পড়া, মোবাইল আর টিভির সময় বেঁধে দেওয়া, রোজ আধ ঘণ্টা খেলা বা ব্যায়াম, জাঙ্ক ফুড কম খাওয়া, জল বাঁচানো, গাছ লাগানো আর বাড়ির কাজে মা-বাবাকে সাহায্য করা। বড়রা টাকা জমানো, স্বাস্থ্যের যত্ন, পরিবারের সঙ্গে বেশি সময় কাটানো বা নতুন কিছু শেখার সংকল্প নিতে পারেন।'] },
        { h: 'সংকল্প কেন ভাঙে', p: ['জানুয়ারির প্রথম সপ্তাহে উৎসাহ থাকে অনেক, কিন্তু ফেব্রুয়ারি আসতে আসতে অনেক সংকল্প ভুলে যাই। এর কারণ: সংকল্প খুব বড় বা অস্পষ্ট, যেমন "আমি অনেক পড়ব"; একসঙ্গে অনেক সংকল্প নেওয়া; আর এক দিন ভুল হলে পুরো সংকল্পটাই ছেড়ে দেওয়া। আসলে অভ্যাস গড়তে সময় লাগে, মাঝে মাঝে ভুল হওয়া স্বাভাবিক।'] },
        { h: 'সারা বছর সংকল্প কীভাবে রাখবে', p: ['প্রথমত, সংকল্প ছোট, পরিষ্কার আর গোনা যায় এমন রাখো — "রোজ রাত ৯টায় ২০ মিনিট পড়ব" "বেশি পড়ব"-র চেয়ে ভালো। দ্বিতীয়ত, একটা বা দুটো সংকল্পই নাও। তৃতীয়ত, ডায়েরি বা চার্টে লিখে প্রতিদিন রাখতে পারলে টিক দাও; টিকের লম্বা সারি দেখলে মন ভালো হয়। চতুর্থত, কোনো বন্ধু বা পরিবারের কাউকে সঙ্গী করো। পঞ্চমত, প্রতি মাসের শেষে দেখো কতটা হলো, দরকার হলে সংকল্প একটু বদলে নাও। ভুল হলে নিজেকে দোষ দিয়ো না, পরদিন আবার শুরু করো।'] },
        { h: 'সমাজের জন্য সংকল্প', p: ['সংকল্প শুধু নিজের জন্য নয়, অন্যদের জন্যও হতে পারে। ময়লা ডাস্টবিনে ফেলা, প্লাস্টিক কম ব্যবহার, বিদ্যুৎ-জল বাঁচানো, দরকারি কোনো শিশুকে পড়ানো বা বয়স্ক প্রতিবেশীর খোঁজ নেওয়ার সংকল্প নেওয়া যায়। প্রত্যেকে একটা ছোট ভালো কাজ করলে পুরো সমাজ ভালো হয়ে ওঠে।'] },
        { h: 'উপসংহার', p: ['প্রতিটি নতুন বছর আমাদের হাতে একটা সাদা পাতা তুলে দেয়। তাতে কী লেখা হবে, তা নির্ভর করে আমাদের সংকল্প আর পরিশ্রমের ওপর। সংকল্প বড় হওয়া জরুরি নয়, সৎ হওয়া জরুরি। একটা ছোট ভালো সংকল্প নিয়ে সারা বছর রাখতে পারলে বছরের শেষে আমরা সত্যিই আগের চেয়ে ভালো মানুষ হব।'] },
      ],
      faq: [
        ['সংকল্প মানে কী?', 'কোনো ভালো কাজ করার বা খারাপ অভ্যাস ছাড়ার দৃঢ় সিদ্ধান্ত। বছরের শুরুতে নেওয়া এমন সিদ্ধান্তকে নববর্ষের সংকল্প বলে।'],
        ['ছাত্রছাত্রীদের জন্য সবচেয়ে ভালো সংকল্প কোনটা?', 'যেটা ছোট আর রোজ রাখা যায়, যেমন নির্দিষ্ট সময়ে পড়া, সময়মতো ঘুমোনো-ওঠা বা মোবাইলের সময় বেঁধে দেওয়া।'],
        ['সংকল্প ভেঙে গেলে কী করব?', 'হাল ছেড়ো না। সংকল্পটা একটু ছোট করে পরদিন থেকে আবার শুরু করো। অভ্যাস ধীরে ধীরে গড়ে ওঠে।'],
      ],
    },
  },
];
