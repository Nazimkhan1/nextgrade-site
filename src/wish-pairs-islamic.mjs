// Hindi–English wish pairs for Shaban Mubarak and Shab-e-Barat (13 Dec 2026, plan
// my-plans/traffic/PLAN-15-PAGES-2026-12-13.md) — same format as wish-pairs.mjs. Own text.
const H = (hi, en, hinglish, bn) => ({ hi, en, hinglish, bn });
const FAM = H('👨‍👩‍👧 परिवार के लिए', '👨‍👩‍👧 For family', '👨‍👩‍👧 Parivaar ke liye', '👨‍👩‍👧 পরিবারের জন্য');
const FRI = H('🤝 दोस्तों के लिए', '🤝 For friends', '🤝 Doston ke liye', '🤝 বন্ধুদের জন্য');
const DUA = H('🤲 दुआ वाले संदेश', '🤲 Messages with a dua', '🤲 Dua wale messages', '🤲 দোয়ার বার্তা');
const SHORT = H('✨ छोटी शुभकामनाएँ (स्टेटस)', '✨ Short wishes (status)', '✨ Chhoti wishes (status)', '✨ ছোট শুভেচ্ছা (স্ট্যাটাস)');

export const PAIRS_ISLAMIC = {
  // 16 Dec 2026: Rajab 1448 is on now (GSC: "rajab mubarak" 567 imp @ 9, "rajab ka chand mubarak" 233); Jumma = every Friday
  'rajab-mubarak': [
    ["chand", H('🌙 रजब का चाँद मुबारक', '🌙 Rajab moon Mubarak', '🌙 Rajab ka chaand mubarak', '🌙 রজবের চাঁদ মুবারক'), [
      ["रजब का चाँद मुबारक! अल्लाह यह महीना आपके लिए रहमत और बरकत वाला बनाए।","Rajab moon Mubarak! May Allah make this month full of mercy and barakah for you."],
      ["रजब का चाँद नज़र आ गया — आपको और आपके घर वालों को रजब मुबारक।","The Rajab moon has been sighted — Rajab Mubarak to you and your family."],
      ["नया चाँद, नई उम्मीद — रजब मुबारक हो!","A new moon, new hope — Rajab Mubarak!"],
      ["रजब आया है, रमज़ान की ख़ुशबू साथ लाया है। रजब मुबारक।","Rajab is here, bringing the fragrance of Ramadan with it. Rajab Mubarak."],
      ["चाँद की पहली रौशनी आपके घर में सुकून और ख़ुशियाँ लाए। रजब मुबारक।","May the first light of the moon bring peace and joy to your home. Rajab Mubarak."],
      ["रजब, शाबान, फिर रमज़ान — मुबारक हो ये मुबारक महीनों का सफ़र!","Rajab, Shaban, then Ramadan — blessings on this journey of blessed months!"],
    ]],
    ["family", FAM, [
      ["अम्मी-अब्बू, रजब मुबारक! अल्लाह आपको सेहत और लंबी उम्र दे।","Ammi and Abbu, Rajab Mubarak! May Allah give you health and a long life."],
      ["इस रजब हमारे घर में मोहब्बत, बरकत और सुकून बना रहे। आमीन।","This Rajab, may love, barakah and peace stay in our home. Ameen."],
      ["पूरे परिवार को रजब का महीना मुबारक हो। अल्लाह सबकी हिफ़ाज़त करे।","Blessings of the month of Rajab to the whole family. May Allah protect everyone."],
      ["आज से रमज़ान की उल्टी गिनती शुरू — चलो सब मिलकर नेक काम बढ़ाएँ। रजब मुबारक!","The countdown to Ramadan starts now — let us all do more good together. Rajab Mubarak!"],
      ["बच्चों को रजब मुबारक! इस महीने रोज़ एक अच्छा काम करना है।","Rajab Mubarak, kids! This month, do one good deed every day."],
      ["अल्लाह हमारे घर के हर सदस्य की दुआ क़बूल करे। रजब मुबारक।","May Allah accept the duas of every member of our home. Rajab Mubarak."],
    ]],
    ["friends", FRI, [
      ["दोस्त, रजब मुबारक! इस महीने दुआओं में मुझे भी याद रखना।","Friend, Rajab Mubarak! Remember me in your duas this month."],
      ["भाई, रजब मुबारक हो! अल्लाह तुम्हारी हर नेक ख़्वाहिश पूरी करे।","Brother, Rajab Mubarak! May Allah fulfil every good wish of yours."],
      ["रजब मुबारक, यार! इस बार रमज़ान की तैयारी अभी से शुरू करते हैं।","Rajab Mubarak, buddy! This time let us start preparing for Ramadan right now."],
      ["तुम्हें और तुम्हारे घर वालों को रजब का महीना मुबारक।","Blessings of the month of Rajab to you and your family."],
      ["अल्लाह इस महीने तुम्हारी परेशानियाँ दूर करे और रोज़ी में बरकत दे।","May Allah remove your troubles this month and bless your livelihood."],
      ["दूर हो पर दुआओं में पास हो — रजब मुबारक, मेरे दोस्त।","Far away but close in my duas — Rajab Mubarak, my friend."],
    ]],
    ["dua", DUA, [
      ["या अल्लाह, रजब और शाबान में हमें बरकत दे और सेहत के साथ रमज़ान तक पहुँचा। आमीन।","O Allah, bless us in Rajab and Shaban and let us reach Ramadan in good health. Ameen."],
      ["अल्लाह हमारे गुनाह माफ़ करे और दिलों को नेकी की तरफ़ फेर दे।","May Allah forgive our sins and turn our hearts towards goodness."],
      ["इस मुबारक महीने में अल्लाह हर बीमार को शिफ़ा और हर परेशान को सुकून दे।","In this blessed month, may Allah heal every sick person and give peace to every troubled heart."],
      ["अल्लाह हमें नमाज़ की पाबंदी और सच्चाई की राह पर चलने की तौफ़ीक़ दे।","May Allah help us pray regularly and walk the path of truth."],
      ["या अल्लाह, हमारे वालिदैन को सेहत, सुकून और लंबी उम्र अता फ़रमा।","O Allah, grant our parents health, peace and a long life."],
      ["अल्लाह हमारी हर जायज़ दुआ क़बूल करे। रजब मुबारक, आमीन।","May Allah accept every rightful dua of ours. Rajab Mubarak, Ameen."],
    ]],
    ["meraj", H('🌌 शब-ए-मेराज (27 रजब)', '🌌 Shab-e-Meraj (27 Rajab)', '🌌 Shab-e-Meraj (27 Rajab)', '🌌 শবে মেরাজ (২৭ রজব)'), [
      ["27 रजब की रात शब-ए-मेराज मुबारक हो — दुआओं में हमें भी याद रखिए।","Blessings for Shab-e-Meraj on the night of 27 Rajab — remember us in your duas."],
      ["शब-ए-मेराज की मुबारक रात आपके घर में नूर और सुकून लाए।","May the blessed night of Shab-e-Meraj bring light and peace to your home."],
      ["इस रजब की सबसे ख़ास रात — शब-ए-मेराज — आप सबको मुबारक।","The most special night of this Rajab — Shab-e-Meraj — blessings to you all."],
    ]],
    ["short", SHORT, [
      ["रजब मुबारक! 🌙","Rajab Mubarak! 🌙"],
      ["चाँद मुबारक — रजब आ गया। ✨","Chaand Mubarak — Rajab is here. ✨"],
      ["रजब से रमज़ान तक — दुआओं का सफ़र। 🤲","From Rajab to Ramadan — a journey of duas. 🤲"],
      ["मुबारक महीनों की शुरुआत: रजब मुबारक! 🌙","The blessed months begin: Rajab Mubarak! 🌙"],
      ["बरकत वाला रजब मुबारक हो। 🕌","A Rajab full of barakah to you. 🕌"],
      ["रजब मुबारक — सबको दुआओं में याद रखें। 🤍","Rajab Mubarak — keep everyone in your duas. 🤍"],
    ]],
  ],
  'jumma-mubarak': [
    ["morning", H('🌅 जुम्मे की सुबह', '🌅 Friday morning', '🌅 Jumme ki subah', '🌅 জুম্মার সকাল'), [
      ["जुम्मा मुबारक! आपकी सुबह नूर से और दिन बरकत से भरा हो।","Jumma Mubarak! May your morning be full of light and your day full of barakah."],
      ["जुम्मे की सुबह, दुआओं के साथ — आपका दिन ख़ैरियत से गुज़रे।","A Friday morning with prayers — may your day pass in peace."],
      ["आज जुम्मा है — नहा-धोकर, साफ़ कपड़ों में मस्जिद चलें। जुम्मा मुबारक!","It is Friday — let us bathe, wear clean clothes and go to the mosque. Jumma Mubarak!"],
      ["हफ़्ते का सबसे मुबारक दिन आपको मुबारक हो।","Blessings of the most blessed day of the week to you."],
      ["जुम्मा मुबारक! आज का दिन आपके लिए सुकून और ख़ुशख़बरी लाए।","Jumma Mubarak! May today bring you peace and good news."],
    ]],
    ["family", FAM, [
      ["अम्मी-अब्बू, जुम्मा मुबारक! अल्लाह आपको सेहत और लंबी उम्र दे।","Ammi and Abbu, Jumma Mubarak! May Allah give you health and a long life."],
      ["पूरे परिवार को जुम्मा मुबारक — घर में हमेशा बरकत रहे।","Jumma Mubarak to the whole family — may barakah always stay in our home."],
      ["अल्लाह हमारे घर को हर बला से महफ़ूज़ रखे। जुम्मा मुबारक।","May Allah keep our home safe from every harm. Jumma Mubarak."],
      ["बच्चों, आज जुम्मा है — दुआ करना और सबसे प्यार से बात करना।","Kids, it is Friday — say your duas and speak kindly to everyone."],
      ["भाई-बहनों को जुम्मा मुबारक, दुआओं में याद रखना।","Jumma Mubarak to my brothers and sisters — remember me in your duas."],
      ["जुम्मे के दिन घर में ख़ुशबू, दिलों में सुकून — जुम्मा मुबारक।","Fragrance in the home and peace in hearts on Friday — Jumma Mubarak."],
    ]],
    ["friends", FRI, [
      ["दोस्त, जुम्मा मुबारक! अल्लाह तुम्हारी हर मुश्किल आसान करे।","Friend, Jumma Mubarak! May Allah make every difficulty of yours easy."],
      ["भाई, जुम्मा मुबारक — आज नमाज़ में मेरे लिए भी दुआ करना।","Brother, Jumma Mubarak — pray for me too in today's prayer."],
      ["जुम्मा मुबारक, यार! अल्लाह तुम्हारे काम में बरकत दे।","Jumma Mubarak, buddy! May Allah bless your work."],
      ["ग्रुप के सभी दोस्तों को जुम्मा मुबारक! 🤲","Jumma Mubarak to all friends in the group! 🤲"],
      ["दूर हो पर दुआओं में साथ हो — जुम्मा मुबारक।","Far away but together in prayers — Jumma Mubarak."],
    ]],
    ["dua", DUA, [
      ["या अल्लाह, इस जुम्मे के सदक़े हमारी सारी जायज़ दुआएँ क़बूल फ़रमा। आमीन।","O Allah, by the blessing of this Friday, accept all our rightful duas. Ameen."],
      ["अल्लाह हर बीमार को शिफ़ा और हर परेशान को सुकून दे। जुम्मा मुबारक।","May Allah heal every sick person and give peace to every troubled heart. Jumma Mubarak."],
      ["अल्लाह हमारे गुनाह माफ़ करे और हमें नेक राह पर चलाए।","May Allah forgive our sins and keep us on the right path."],
      ["या अल्लाह, हमारी रोज़ी में बरकत और घर में सुकून अता फ़रमा।","O Allah, bless our livelihood and grant peace in our home."],
      ["अल्लाह हमें हर जुम्मे की बरकतें समेटने की तौफ़ीक़ दे।","May Allah help us gather the blessings of every Friday."],
      ["आज की दुआ: सबकी सेहत, सबका सुकून, सबकी ख़ैर। आमीन।","Today's dua: health, peace and well-being for all. Ameen."],
    ]],
    ["short", SHORT, [
      ["जुम्मा मुबारक! 🕌","Jumma Mubarak! 🕌"],
      ["बरकत वाला जुम्मा मुबारक। ✨","A Friday full of barakah to you. ✨"],
      ["दुआओं में याद रखें — जुम्मा मुबारक। 🤲","Keep me in your duas — Jumma Mubarak. 🤲"],
      ["हफ़्ते का सबसे ख़ास दिन मुबारक! 🌙","Blessings of the most special day of the week! 🌙"],
      ["जुम्मा मुबारक, सबको सलाम। 🤍","Jumma Mubarak, salaam to all. 🤍"],
      ["आज जुम्मा है, दिल से दुआ है। 🕌","It is Friday — a prayer from the heart. 🕌"],
    ]],
  ],
  'shaban-mubarak': [
    ['family', FAM, [
      ['अम्मी-अब्बू, शाबान मुबारक! अल्लाह आपको सेहत दे और हम सब मिलकर रमज़ान का इस्तक़बाल करें।', 'Ammi and Abbu, Shaban Mubarak! May Allah keep you healthy, and may we all welcome Ramadan together.'],
      ['शाबान का चाँद हमारे घर में बरकत, मोहब्बत और सुकून लाए। शाबान मुबारक!', 'May the Shaban moon bring barakah, love and peace to our home. Shaban Mubarak!'],
      ['इस शाबान हम सब मिलकर रमज़ान की तैयारी करें — घर की भी और दिल की भी।', 'This Shaban, let us all get ready for Ramadan together — the home and the heart.'],
      ['अल्लाह हमारे परिवार को इस महीने हर परेशानी से महफ़ूज़ रखे। शाबान मुबारक।', 'May Allah keep our family safe from every trouble this month. Shaban Mubarak.'],
    ]],
    ['friends', FRI, [
      ['भाई, शाबान मुबारक! इस बार रमज़ान की तैयारी साथ करेंगे — रोज़े भी, नमाज़ भी।', 'Brother, Shaban Mubarak! Let us prepare for Ramadan together this time — fasting and prayer.'],
      ['दोस्त, अल्लाह तुम्हारी हर नेक ख़्वाहिश इस महीने पूरी करे। शाबान मुबारक!', 'Friend, may Allah fulfil every good wish of yours this month. Shaban Mubarak!'],
      ['रमज़ान बस एक महीना दूर है — दुआओं में मुझे भी याद रखना। शाबान मुबारक।', 'Ramadan is just a month away — remember me in your duas too. Shaban Mubarak.'],
      ['शाबान मुबारक, यार! इफ़्तार की प्लानिंग अभी से शुरू? 😊', 'Shaban Mubarak, buddy! Shall we start planning iftars already? 😊'],
    ]],
    ['dua', DUA, [
      ['या अल्लाह, हमें शाबान में बरकत दे और सेहत के साथ रमज़ान तक पहुँचा। आमीन।', 'O Allah, bless us in Shaban and let us reach Ramadan in good health. Ameen.'],
      ['अल्लाह हमारे छूटे रोज़े पूरे करने और नेक अमल बढ़ाने की तौफ़ीक़ दे।', 'May Allah help us make up our missed fasts and do more good deeds.'],
      ['अल्लाह हमारे दिलों को साफ़ करे और रमज़ान के लायक़ बनाए। शाबान मुबारक।', 'May Allah purify our hearts and make us worthy of Ramadan. Shaban Mubarak.'],
    ]],
    ['short', SHORT, [
      ['शाबान मुबारक! 🌙 रमज़ान क़रीब है।', 'Shaban Mubarak! 🌙 Ramadan is near.'],
      ['चाँद मुबारक — शाबान आ गया। ✨', 'Chaand Mubarak — Shaban is here. ✨'],
      ['तैयारी शुरू: शाबान मुबारक! 🤲', 'Preparation begins: Shaban Mubarak! 🤲'],
    ]],
  ],
  'shab-e-barat': [
    ['family', FAM, [
      ['अम्मी-अब्बू, अगर मुझसे कोई ग़लती हुई हो तो माफ़ कर दीजिए। शब-ए-बरात मुबारक।', 'Ammi and Abbu, if I have made any mistake, please forgive me. Shab-e-Barat Mubarak.'],
      ['आज की रात हमारे घर के हर सदस्य के लिए दुआ — सेहत, बरकत और सुकून। शब-ए-बरात मुबारक।', 'Tonight, a prayer for every member of our home — health, barakah and peace. Shab-e-Barat Mubarak.'],
      ['अल्लाह हमारे मरहूम बुज़ुर्गों को जन्नत में आला मक़ाम दे। आमीन।', 'May Allah grant our departed elders a high place in Paradise. Ameen.'],
      ['आज हलवा भी, दुआ भी — सबको शब-ए-बरात की मुबारकबाद!', 'Halwa and duas tonight — Shab-e-Barat greetings to everyone!'],
    ]],
    ['friends', FRI, [
      ['दोस्त, कभी दिल दुखाया हो तो माफ़ करना। आज की रात दुआ में याद रखना। शब-ए-बरात मुबारक।', 'Friend, if I ever hurt you, forgive me. Remember me in your duas tonight. Shab-e-Barat Mubarak.'],
      ['अल्लाह तुम्हारी हर जायज़ मुराद पूरी करे। शब-ए-बरात मुबारक, भाई!', 'May Allah fulfil every rightful wish of yours. Shab-e-Barat Mubarak, brother!'],
      ['इस रात की दुआओं में हमारा नाम भी शामिल करना। शब-ए-बरात मुबारक।', 'Include our names in your prayers tonight. Shab-e-Barat Mubarak.'],
    ]],
    ['dua', DUA, [
      ['या अल्लाह, हमारे गुनाह माफ़ कर और हमें सीधा रास्ता दिखा। आमीन।', 'O Allah, forgive our sins and show us the straight path. Ameen.'],
      ['अल्लाह हमें, हमारे घर वालों को और पूरी उम्मत को अपनी रहमत में रखे।', 'May Allah keep us, our families and the whole Ummah in His mercy.'],
      ['या अल्लाह, हमें सेहत के साथ रमज़ान तक पहुँचा और हमारी तौबा क़ुबूल कर।', 'O Allah, let us reach Ramadan in good health and accept our repentance.'],
    ]],
    ['short', SHORT, [
      ['शब-ए-बरात मुबारक 🤲 दुआओं में याद रखें।', 'Shab-e-Barat Mubarak 🤲 Remember us in your duas.'],
      ['माफ़ी की रात, रहमत की रात। 🌙', 'A night of forgiveness, a night of mercy. 🌙'],
      ['सब माफ़, सब दुआ — शब-ए-बरात मुबारक। ✨', 'All forgiven, all in prayer — Shab-e-Barat Mubarak. ✨'],
    ]],
  ],
};

export const TITLES_ISLAMIC = {
  'rajab-mubarak': { hi: 'रजब मुबारक 1448 — 30+ शुभकामनाएँ हिंदी और English में (रजब का चाँद, दुआ, स्टेटस) | NextGrade', en: 'Rajab Mubarak Wishes in Hindi and English — 30+ Messages, Duas and Status (Rajab 1448) | NextGrade', hinglish: 'Rajab Mubarak Wishes — 30+ Hindi aur English (Rajab ka Chaand, Dua, Status) | NextGrade', bn: 'রজব মুবারক — হিন্দি আর English-এ ৩০+ শুভেচ্ছা, দোয়া আর স্ট্যাটাস | NextGrade' },
  'jumma-mubarak': { hi: 'जुम्मा मुबारक — 25+ शुभकामनाएँ हिंदी और English में (दुआ, स्टेटस, परिवार) | NextGrade', en: 'Jumma Mubarak Wishes in Hindi and English — 25+ Messages, Duas and Status | NextGrade', hinglish: 'Jumma Mubarak Wishes — 25+ Hindi aur English (Dua, Status, Parivaar) | NextGrade', bn: 'জুম্মা মুবারক — হিন্দি আর English-এ ২৫+ শুভেচ্ছা, দোয়া আর স্ট্যাটাস | NextGrade' },
  'shaban-mubarak': { hi: 'शाबान मुबारक 2027 — 25+ शुभकामनाएँ हिंदी और English में, दुआ और स्टेटस | NextGrade', en: 'Shaban Mubarak 2027 Wishes in Hindi and English — 25+ Messages, Duas and Status | NextGrade', hinglish: 'Shaban Mubarak 2027 Wishes — 25+ Hindi aur English Messages, Dua aur Status | NextGrade', bn: 'শাবান মুবারক ২০২৭ — হিন্দি আর English-এ ২৫+ শুভেচ্ছা, দোয়া আর স্ট্যাটাস | NextGrade' },
  'shab-e-barat': { hi: 'शब-ए-बरात मुबारक 2027 — 25+ शुभकामनाएँ, दुआ और माफ़ी के संदेश (हिंदी + English) | NextGrade', en: 'Shab-e-Barat Mubarak 2027 Wishes in Hindi and English — 25+ Messages, Duas, Date | NextGrade', hinglish: 'Shab-e-Barat Mubarak 2027 Wishes — 25+ Hindi aur English Messages aur Dua | NextGrade', bn: 'শবে বরাত মুবারক ২০২৭ — হিন্দি আর English-এ ২৫+ শুভেচ্ছা আর দোয়া | NextGrade' },
};
