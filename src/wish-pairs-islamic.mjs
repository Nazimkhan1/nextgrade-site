// Hindi–English wish pairs for Shaban Mubarak and Shab-e-Barat (13 Dec 2026, plan
// my-plans/traffic/PLAN-15-PAGES-2026-12-13.md) — same format as wish-pairs.mjs. Own text.
const H = (hi, en, hinglish, bn) => ({ hi, en, hinglish, bn });
const FAM = H('👨‍👩‍👧 परिवार के लिए', '👨‍👩‍👧 For family', '👨‍👩‍👧 Parivaar ke liye', '👨‍👩‍👧 পরিবারের জন্য');
const FRI = H('🤝 दोस्तों के लिए', '🤝 For friends', '🤝 Doston ke liye', '🤝 বন্ধুদের জন্য');
const DUA = H('🤲 दुआ वाले संदेश', '🤲 Messages with a dua', '🤲 Dua wale messages', '🤲 দোয়ার বার্তা');
const SHORT = H('✨ छोटी शुभकामनाएँ (स्टेटस)', '✨ Short wishes (status)', '✨ Chhoti wishes (status)', '✨ ছোট শুভেচ্ছা (স্ট্যাটাস)');

export const PAIRS_ISLAMIC = {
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
  'shaban-mubarak': { hi: 'शाबान मुबारक 2027 — 25+ शुभकामनाएँ हिंदी और English में, दुआ और स्टेटस | NextGrade', en: 'Shaban Mubarak 2027 Wishes in Hindi and English — 25+ Messages, Duas and Status | NextGrade', hinglish: 'Shaban Mubarak 2027 Wishes — 25+ Hindi aur English Messages, Dua aur Status | NextGrade', bn: 'শাবান মুবারক ২০২৭ — হিন্দি আর English-এ ২৫+ শুভেচ্ছা, দোয়া আর স্ট্যাটাস | NextGrade' },
  'shab-e-barat': { hi: 'शब-ए-बरात मुबारक 2027 — 25+ शुभकामनाएँ, दुआ और माफ़ी के संदेश (हिंदी + English) | NextGrade', en: 'Shab-e-Barat Mubarak 2027 Wishes in Hindi and English — 25+ Messages, Duas, Date | NextGrade', hinglish: 'Shab-e-Barat Mubarak 2027 Wishes — 25+ Hindi aur English Messages aur Dua | NextGrade', bn: 'শবে বরাত মুবারক ২০২৭ — হিন্দি আর English-এ ২৫+ শুভেচ্ছা আর দোয়া | NextGrade' },
};
