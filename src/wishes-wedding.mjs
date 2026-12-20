/**
 * 20 Dec 2026 (my-plans/traffic/PLAN-LOVE-WISHES-2026-12-20.md, item 0; user: "dost ko shaadi ki wishes"):
 * /wishes/wedding/ — wedding wishes (shaadi ki badhai). The site had no wedding page, and the Indian wedding season
 * runs Nov–Feb. Own text, 50+ wishes, hi + en + hinglish + bn (Bangla: speaker check still open).
 * Same shape as src/wishes-mar.mjs.
 */
const H = (hi, en, hinglish, bn) => ({ hi, en, hinglish, bn });

const COPY_HI = { q: 'क्या इन संदेशों को कॉपी कर सकते हैं?', a: 'हाँ, ये सब हमारे अपने लिखे हैं। आप इन्हें मुफ़्त कॉपी करके WhatsApp, Instagram या SMS पर भेज सकते हैं। "दोनों कॉपी करें" से हिंदी और English एक साथ कॉपी होती है।' };
const COPY = {
  en: { q: 'Can I copy these messages?', a: 'Yes. They are written by us and free to copy for WhatsApp, Instagram or SMS. “Copy both” copies the Hindi and English lines together.' },
  hinglish: { q: 'Kya in messages ko copy kar sakte hain?', a: 'Haan, ye sab hamare apne likhe hain. Aap inhe muft copy karke WhatsApp, Instagram ya SMS par bhej sakte hain.' },
  bn: { q: 'এই বার্তাগুলো কপি করা যায়?', a: 'হ্যাঁ, এগুলো আমাদের নিজেদের লেখা। বিনামূল্যে কপি করে WhatsApp, Instagram বা SMS-এ পাঠাতে পারেন।' },
};

export const WISHES_WED = [
  {
    slug: 'wedding',
    emoji: '💍',
    nameHi: 'शादी की शुभकामनाएँ',
    nameEn: 'Wedding Wishes',
    greetHi: 'शादी की ढेर सारी बधाई और शुभकामनाएँ',
    greetEn: 'heartfelt wishes on your wedding',
    colors: ['#c2255c', '#e8590c'],
    introHi:
      'शादी ज़िंदगी का सबसे बड़ा दिन है, और उस दिन अपनों की बधाई सबसे ज़्यादा याद रहती है। यहाँ शादी की 50+ नई शुभकामनाएँ हैं: दोस्त, भाई-बहन, रिश्तेदार और ऑफ़िस के साथी के लिए, बड़ों के आशीर्वाद वाले संदेश, मज़ेदार लाइनें और छोटे स्टेटस। हर संदेश हिंदी और English दोनों में है।',
    aboutHi: [
      'शादी की बधाई में दो बातें सबसे अच्छी लगती हैं: जोड़ी के लिए दुआ, और आपका अपना कोई छोटा-सा रिश्ता या याद। "आप दोनों हमेशा ख़ुश रहें" के साथ एक लाइन जोड़ें, जैसे "कॉलेज की कैंटीन से मंडप तक का सफ़र देखकर दिल ख़ुश हो गया।" ऐसा संदेश सबसे अलग दिखता है।',
      'किसको क्या भेजें: पक्के दोस्त को मज़ाक और प्यार वाला, भाई-बहन को भावुक, रिश्तेदारों को आदर और आशीर्वाद वाला, और ऑफ़िस के साथी या बॉस को छोटा और सादा संदेश। दुल्हा-दुल्हन दोनों का नाम लिखें, सिर्फ़ उसका नहीं जिसे आप जानते हैं।',
      'भेजने का समय: शादी से एक-दो दिन पहले हल्दी-मेहंदी पर, या शादी वाले दिन सुबह। अगर शादी में नहीं जा पा रहे, तो वजह छोटी रखें, बधाई बड़ी रखें, और बाद में मिलने का वादा करें। शादी की रात या अगले दिन ढेर सारे मैसेज आते हैं, इसलिए जवाब का इंतज़ार न करें।',
      'लिफ़ाफ़े या तोहफ़े के साथ हाथ से लिखी दो लाइनें बहुत प्यारी लगती हैं। नीचे से कोई संदेश चुनें, उसमें दोनों के नाम जोड़ें, या "अपना विश बनाएँ" दबाकर नाम वाला कार्ड बनाएँ।',
    ],
    aboutEn:
      'This page has 50+ original wedding wishes in Hindi and English: for a friend, brother or sister, relatives and colleagues, blessings from elders, funny lines and short statuses. A wedding wish works best with a blessing for the couple plus one small memory of your own; write both names, not only the one you know.',
    wishesHi: [
      'शादी की ढेर सारी बधाई! आप दोनों की जोड़ी हमेशा सलामत रहे।',
      'नई ज़िंदगी की शुरुआत पर आप दोनों को प्यार, भरोसा और ढेर सारी ख़ुशियाँ मिलें।',
      'दो दिल, दो परिवार, एक नया घर — शादी मुबारक हो!',
      'भगवान आपकी जोड़ी को हर बुरी नज़र से बचाए। शादी की हार्दिक शुभकामनाएँ।',
      'आज से हर ख़ुशी दोगुनी और हर मुश्किल आधी हो। हैप्पी मैरिड लाइफ़!',
      'सात फेरों के सातों वचन आप दोनों हमेशा निभाते रहें। शादी की बधाई!',
      'आपकी जोड़ी देखकर लगता है कि रब ने बड़ी फ़ुर्सत से बनाई है। मुबारक हो!',
      'नए सफ़र में हर दिन हँसी हो, हर रात सुकून हो। शादी की शुभकामनाएँ।',
      'एक-दूसरे का हाथ ऐसे ही थामे रहना — आज भी, और बूढ़े होकर भी।',
      'आप दोनों का घर प्यार से भरा रहे और आँगन में सदा रौनक रहे। बधाई हो!',
      'शादी मुबारक! अब से "मैं" नहीं, "हम" — और यही सबसे प्यारी बात है।',
      'दुआ है कि आपकी शादी की हर सालगिरह पहले से ज़्यादा ख़ुशियाँ लाए।',
    ],
    wishesEn: [
      'Congratulations on your wedding! May your bond stay strong forever.',
      'Wishing you both love, trust and endless joy as you begin this new journey.',
      'Two hearts, two families, one new home — happy wedding!',
      'May every joy double and every trouble halve from today. Happy married life!',
      'May you keep all seven promises of the pheras, every single day.',
      'Hold each other’s hand like this — today, and when you are old and grey.',
      'From today it is not “me” but “us” — and that is the sweetest thing. Congratulations!',
      'May every anniversary bring you more happiness than the one before.',
    ],
    faq: [
      { q: 'दोस्त को शादी की बधाई कैसे दें?', a: 'प्यार और थोड़ा मज़ाक मिलाकर, और दोनों का नाम लिखकर, जैसे: "भाई, आख़िरकार तेरी भी शादी हो गई! भाभी को सलाम, तुझे शुभकामनाएँ — दोनों हमेशा ख़ुश रहो।" ऊपर "दोस्त के लिए" वाले हिस्से में और संदेश हैं।' },
      { q: 'शादी में न जा पाएँ तो क्या मैसेज भेजें?', a: 'छोटी वजह और बड़ी बधाई: "आज आपके पास न होने का बहुत अफ़सोस है, पर मेरी दुआएँ वहीं हैं। शादी मुबारक हो, जल्दी मिलकर जश्न मनाएँगे।" शादी वाले दिन सुबह भेजें और बाद में मिलने जाएँ।' },
      { q: 'बड़ों की तरफ़ से नवविवाहित जोड़े को क्या आशीर्वाद दें?', a: '"सदा सुहागन रहो" या "दूधो नहाओ, पूतो फलो" जैसी पुरानी दुआओं की जगह आज लोग ज़्यादा ये पसंद करते हैं: "आप दोनों एक-दूसरे का सम्मान करें, साथ हँसें और हर मुश्किल में साथ खड़े रहें। सदा ख़ुश रहो।"' },
      { q: 'ऑफ़िस के साथी को शादी की बधाई कैसे लिखें?', a: 'छोटा और सादा रखें: "शादी की हार्दिक बधाई! आप दोनों को नई ज़िंदगी की ढेर सारी शुभकामनाएँ।" ऑफ़िस ग्रुप में मज़ाक वाले संदेश न भेजें।' },
      COPY_HI,
    ],
  },
];

export const WISHES_WED_I18N = {
  en: {
    wedding: {
      name: 'Wedding Wishes', greet: 'heartfelt wishes on your wedding',
      intro: 'A wedding is the biggest day of a life, and the wishes of loved ones on that day are remembered longest. Here are 50+ original wedding wishes in Hindi and English: for a friend, brother or sister, relatives and colleagues, blessings from elders, funny lines and short statuses.',
      about: [
        'Two things make a wedding wish special: a blessing for the couple, and one small memory of your own. Add a line like “From the college canteen to the mandap — so happy to see this journey.” Such a message stands out from all the forwards.',
        'Who gets what: a close friend gets love with a little teasing, a brother or sister something emotional, relatives words of respect and blessing, and a colleague or boss something short and simple. Write both the bride’s and the groom’s names, not only the one you know.',
        'When to send: a day or two before, at the haldi or mehndi, or on the wedding morning. If you cannot attend, keep the reason short, the wishes big, and promise to visit soon. The couple gets hundreds of messages that night, so do not wait for a reply.',
        'Two handwritten lines with your envelope or gift mean a lot. Pick a message below, add both names, or press “Make your wish” for a card with their names.',
      ],
      moreWishes: ['May your home be full of love and your courtyard full of laughter. Congratulations!', 'May the One above protect your pair from every evil eye. Happy wedding!'],
      faq: [
        { q: 'How do I wish a friend on their wedding?', a: 'With love and a little teasing, and with both names, for example: “Finally you got married too! Salute to your wife and best wishes to you — stay happy together forever.” The “For a friend” section above has more.' },
        { q: 'What message should I send if I cannot attend the wedding?', a: 'A short reason and big wishes: “So sorry I cannot be with you today, but my prayers are right there. Happy wedding — we will celebrate as soon as we meet.” Send it on the wedding morning and visit later.' },
        { q: 'What blessing can elders give a newly married couple?', a: 'Many families now prefer simple, modern blessings such as: “Respect each other, laugh together and stand by each other in every hard time. Stay happy always.”' },
        { q: 'How do I congratulate a colleague on their wedding?', a: 'Keep it short and simple: “Heartiest congratulations on your wedding! Wishing you both a wonderful new life together.” Avoid jokes in the office group.' },
        COPY.en,
      ],
    },
  },
  hinglish: {
    wedding: {
      name: 'Shaadi ki Wishes', greet: 'shaadi ki dher saari badhai',
      intro: 'Shaadi zindagi ka sabse bada din hai, aur us din apno ki badhai sabse zyada yaad rehti hai. Yahan shaadi ki 50+ nayi wishes hain: dost, bhai-behen, rishtedaar aur office ke saathi ke liye, badon ke aashirvaad wale messages, mazedaar lines aur chhote status. Har message Hindi aur English dono mein.',
      about: [
        'Shaadi ki badhai mein do baatein sabse achhi lagti hain: jodi ke liye dua, aur aapki apni koi chhoti-si yaad. "Aap dono hamesha khush raho" ke saath ek line jodo, jaise "College canteen se mandap tak ka safar dekhkar dil khush ho gaya." Aisa message sabse alag dikhta hai.',
        'Kisko kya bhejein: pakke dost ko mazaak aur pyaar wala, bhai-behen ko emotional, rishtedaaron ko aadar aur aashirvaad wala, aur office ke saathi ya boss ko chhota aur saada. Dulha-dulhan dono ka naam likhein.',
        'Bhejne ka time: shaadi se ek-do din pehle haldi-mehndi par, ya shaadi wale din subah. Shaadi mein nahi ja pa rahe to wajah chhoti rakho, badhai badi rakho, aur baad mein milne ka vaada karo.',
        'Lifafe ya tohfe ke saath haath se likhi do lines bahut pyaari lagti hain. Neeche se koi message chuno, dono ke naam jodo, ya "Apna wish banayein" dabakar naam wala card banao.',
      ],
      wishes: [
        'Shaadi ki dher saari badhai! Aap dono ki jodi hamesha salaamat rahe.',
        'Nayi zindagi ki shuruaat par aap dono ko pyaar, bharosa aur dher saari khushiyan milein.',
        'Do dil, do parivaar, ek naya ghar — shaadi mubarak ho!',
        'Aaj se har khushi doguni aur har mushkil aadhi ho. Happy married life!',
        'Saat pheron ke saaton vachan aap dono hamesha nibhate raho. Shaadi ki badhai!',
        'Aapki jodi dekhkar lagta hai Rab ne badi fursat se banayi hai. Mubarak ho!',
        'Ek-doosre ka haath aise hi thaame rehna — aaj bhi, aur boodhe hokar bhi.',
        'Shaadi mubarak! Ab se "main" nahi, "hum" — aur yahi sabse pyaari baat hai.',
        'Aapka ghar pyaar se bhara rahe aur aangan mein sada raunak rahe. Badhai ho!',
        'Rab aapki jodi ko har buri nazar se bachaye. Shaadi mubarak!',
      ],
      faq: [
        { q: 'Dost ko shaadi ki badhai kaise dein?', a: 'Pyaar aur thoda mazaak milakar, dono ka naam likhkar, jaise: "Bhai, aakhirkaar teri bhi shaadi ho gayi! Bhabhi ko salaam, tujhe shubhkamnayein — dono hamesha khush raho." Upar "Dost ke liye" wale hisse mein aur messages hain.' },
        { q: 'Shaadi mein na ja payein to kya message bhejein?', a: 'Chhoti wajah aur badi badhai: "Aaj aapke paas na hone ka bahut afsos hai, par meri duayein wahin hain. Shaadi mubarak, jaldi milkar jashn manayenge."' },
        { q: 'Bade log naye jode ko kya aashirvaad dein?', a: 'Aajkal log simple aashirvaad pasand karte hain: "Aap dono ek-doosre ka samman karo, saath haso aur har mushkil mein saath khade raho. Sada khush raho."' },
        { q: 'Office ke saathi ko shaadi ki badhai kaise likhein?', a: 'Chhota aur saada: "Shaadi ki haardik badhai! Aap dono ko nayi zindagi ki dher saari shubhkamnayein." Office group mein mazaak wale message na bhejein.' },
        COPY.hinglish,
      ],
    },
  },
  bn: {
    wedding: {
      name: 'বিয়ের শুভেচ্ছা', greet: 'বিয়ের অনেক অনেক শুভেচ্ছা',
      intro: 'বিয়ে জীবনের সবচেয়ে বড় দিন, আর সেদিন প্রিয়জনদের শুভেচ্ছা সবচেয়ে বেশি মনে থাকে। এখানে বিয়ের ৫০+ নতুন শুভেচ্ছা আছে: বন্ধু, ভাই-বোন, আত্মীয় আর অফিসের সহকর্মীর জন্য, বড়দের আশীর্বাদ, মজার লাইন আর ছোট স্ট্যাটাস। প্রতিটি বার্তা হিন্দি আর English দুটোতেই।',
      about: [
        'বিয়ের শুভেচ্ছায় দুটো জিনিস সবচেয়ে ভালো লাগে: জুটির জন্য প্রার্থনা, আর আপনার নিজের একটা ছোট্ট স্মৃতি। "তোমরা দুজন সবসময় সুখে থেকো"-র সঙ্গে একটা লাইন যোগ করুন, যেমন "কলেজ ক্যান্টিন থেকে বিয়ের মণ্ডপ পর্যন্ত এই পথ দেখে মন ভরে গেল।"',
        'কাকে কী পাঠাবেন: কাছের বন্ধুকে ভালোবাসা আর একটু মজা, ভাই-বোনকে আবেগের কথা, আত্মীয়দের সম্মান আর আশীর্বাদ, আর অফিসের সহকর্মীকে ছোট ও সাদামাটা বার্তা। বর-কনে দুজনের নামই লিখুন।',
        'কখন পাঠাবেন: বিয়ের এক-দুদিন আগে গায়ে হলুদে, বা বিয়ের দিন সকালে। যেতে না পারলে কারণটা ছোট রাখুন, শুভেচ্ছা বড় রাখুন, আর পরে দেখা করার কথা দিন।',
        'খামে বা উপহারের সঙ্গে হাতে লেখা দুটো লাইন খুব সুন্দর লাগে। নিচ থেকে একটা বার্তা বেছে দুজনের নাম যোগ করুন, বা "নিজের শুভেচ্ছা বানান" টিপে নাম দিয়ে কার্ড বানান।',
      ],
      wishes: [
        'শুভ বিবাহ! তোমাদের জুটি চিরকাল অটুট থাকুক।',
        'নতুন জীবনের শুরুতে তোমাদের দুজনের জন্য রইল ভালোবাসা, বিশ্বাস আর অফুরন্ত আনন্দ।',
        'দুটি মন, দুটি পরিবার, একটি নতুন ঘর — বিয়ের অনেক শুভেচ্ছা!',
        'আজ থেকে প্রতিটা আনন্দ দ্বিগুণ হোক, প্রতিটা কষ্ট অর্ধেক। সুখী দাম্পত্যের শুভেচ্ছা!',
        'এভাবেই একে অপরের হাত ধরে থেকো — আজও, বুড়ো বয়সেও।',
        'আজ থেকে "আমি" নয়, "আমরা" — এর চেয়ে মিষ্টি কথা আর নেই। অভিনন্দন!',
        'তোমাদের ঘর ভালোবাসায় ভরে থাকুক। অনেক শুভেচ্ছা!',
        'প্রতিটা বিবাহবার্ষিকী আগেরটার চেয়ে বেশি আনন্দ নিয়ে আসুক।',
      ],
      faq: [
        { q: 'বন্ধুকে বিয়ের শুভেচ্ছা কীভাবে জানাব?', a: 'ভালোবাসা আর একটু মজা মিশিয়ে, দুজনের নাম লিখে, যেমন: "অবশেষে তোরও বিয়ে হয়ে গেল! দুজনে সারাজীবন সুখে থাকিস।" ওপরে "বন্ধুর জন্য" অংশে আরও বার্তা আছে।' },
        { q: 'বিয়েতে যেতে না পারলে কী বার্তা পাঠাব?', a: 'ছোট কারণ আর বড় শুভেচ্ছা: "আজ তোমাদের পাশে থাকতে না পারার খুব আফসোস, কিন্তু আমার শুভকামনা সেখানেই আছে। শুভ বিবাহ, দেখা হলে একসঙ্গে উদযাপন করব।"' },
        { q: 'বড়রা নবদম্পতিকে কী আশীর্বাদ দেবেন?', a: 'এখন অনেকে সহজ আশীর্বাদ পছন্দ করেন: "দুজনে দুজনকে সম্মান কোরো, একসঙ্গে হেসো আর সব বিপদে পাশে থেকো। সুখে থেকো।"' },
        { q: 'অফিসের সহকর্মীকে বিয়ের শুভেচ্ছা কীভাবে লিখব?', a: 'ছোট আর সাদামাটা: "বিয়ের আন্তরিক অভিনন্দন! নতুন জীবনের জন্য দুজনকে অনেক শুভেচ্ছা।"' },
        COPY.bn,
      ],
    },
  },
};

const FRI = H('🤝 दोस्त की शादी पर', '🤝 For a friend’s wedding', '🤝 Dost ki shaadi par', '🤝 বন্ধুর বিয়েতে');
const FUN = H('😄 दोस्त के लिए मज़ेदार', '😄 Funny ones for a friend', '😄 Dost ke liye mazedaar', '😄 বন্ধুর জন্য মজার');
const SIB = H('👫 भाई या बहन की शादी पर', '👫 For your brother or sister', '👫 Bhai ya behen ki shaadi par', '👫 ভাই বা বোনের বিয়েতে');
const BLESS = H('🙏 बड़ों का आशीर्वाद (बेटा-बेटी, भतीजा-भांजी)', '🙏 Blessings from elders (son, daughter, nephew, niece)', '🙏 Badon ka aashirvaad (beta-beti, bhatija-bhanji)', '🙏 বড়দের আশীর্বাদ (ছেলে-মেয়ে, ভাইপো-ভাগ্নি)');
const OFF = H('💼 ऑफ़िस के साथी और बॉस के लिए', '💼 For a colleague or boss', '💼 Office ke saathi aur boss ke liye', '💼 সহকর্মী আর বসের জন্য');
const AWAY = H('📩 शादी में न जा पाएँ तो', '📩 If you cannot attend', '📩 Shaadi mein na ja payein to', '📩 বিয়েতে যেতে না পারলে');
const SHORT = H('✨ छोटी शुभकामनाएँ (स्टेटस)', '✨ Short wishes (status)', '✨ Chhoti wishes (status)', '✨ ছোট শুভেচ্ছা (স্ট্যাটাস)');

export const PAIRS_WED = {
  wedding: [
    ['dost', FRI, [
      ['यार, तेरी शादी में नाचने का इंतज़ार बचपन से था! तुम दोनों को ढेर सारा प्यार और शादी मुबारक।', 'Buddy, I have waited since childhood to dance at your wedding! Lots of love to you both, happy wedding.'],
      ['तुझे इतना ख़ुश पहले कभी नहीं देखा। ये मुस्कान हमेशा ऐसे ही बनी रहे। शादी की बधाई, दोस्त!', 'I have never seen you this happy. May this smile stay forever. Congratulations, my friend!'],
      ['हॉस्टल की रातों से मंडप के फेरों तक — कितना लंबा सफ़र! नई ज़िंदगी मुबारक हो।', 'From hostel nights to the wedding rounds — what a journey! Happy new life.'],
      ['भाभी, हमारे दोस्त का ख़याल रखना; और भाई, भाभी की हर बात मानना। दोनों ख़ुश रहो!', 'Bhabhi, take care of our friend; and bro, listen to everything she says. Be happy, both of you!'],
      ['तू मेरी हर मुश्किल में साथ था; आज तेरी सबसे बड़ी ख़ुशी में मैं सबसे आगे नाचूँगा। मुबारक हो!', 'You stood by me in every hard time; today I will dance right at the front of your biggest joy. Congratulations!'],
      ['मेरी बेस्ट फ़्रेंड दुल्हन बनी है और मैं रो भी रही हूँ, हँस भी रही हूँ। हमेशा ऐसी ही चमकती रहना!', 'My best friend is a bride and I am crying and smiling at once. Keep shining like this forever!'],
      ['शादी के बाद भी हमारी चाय वाली मुलाक़ातें बंद मत करना — अब बस एक कप और बढ़ेगा। बधाई हो!', 'Don’t stop our tea meet-ups after the wedding — now we just add one more cup. Congratulations!'],
      ['तुम दोनों की जोड़ी देखकर हम सबको प्यार पर फिर से भरोसा हो गया। हैप्पी मैरिड लाइफ़!', 'Seeing you two together has made all of us believe in love again. Happy married life!'],
    ]],
    ['funny', FUN, [
      ['आज़ादी के आख़िरी दिन की बधाई! अब से रिमोट भाभी के हाथ में। 😄 शादी मुबारक!', 'Congratulations on your last day of freedom! From now on the remote belongs to her. 😄 Happy wedding!'],
      ['अब "कहाँ हो?" का जवाब हमें नहीं, किसी और को देना होगा। शुभकामनाएँ, भाई!', 'From now on you answer “where are you?” to someone else, not us. Best wishes, bro!'],
      ['तेरी शादी में सबसे ज़्यादा ख़ुश तेरी मम्मी हैं — अब कोई और तुझे सुधारेगा! 😂', 'The happiest person at your wedding is your mom — now someone else will fix you! 😂'],
      ['शादी मुबारक! एक सलाह मुफ़्त: "हाँ, तुम सही हो" — ये चार शब्द हमेशा याद रखना।', 'Happy wedding! One free tip: “Yes, you are right” — never forget these four words.'],
      ['बैचलर पार्टी की तस्वीरें मेरे पास सुरक्षित हैं, तो हमेशा अच्छे दोस्त बने रहना! 😜 बधाई हो!', 'I have the bachelor party photos safe with me, so stay a good friend forever! 😜 Congratulations!'],
      ['खाना बढ़िया होना चाहिए, बाक़ी शादी तो तू सँभाल ही लेगा। मुबारक हो, यार!', 'The food had better be great; the rest of the wedding you will handle. Congrats, buddy!'],
    ]],
    ['bhai-behen', SIB, [
      ['भैया, आज आपको दूल्हा बना देखकर आँखें भर आईं। भाभी के साथ आपका घर हमेशा ख़ुशियों से भरा रहे।', 'Bhaiya, seeing you as a groom today filled my eyes with tears. May your home with Bhabhi always be full of joy.'],
      ['दीदी, आपकी विदाई में घर सूना लगेगा, पर आपकी नई ज़िंदगी के लिए दिल से दुआ है। हमेशा मुस्कुराती रहना।', 'Didi, the house will feel empty after your vidaai, but my heart prays for your new life. Keep smiling always.'],
      ['मेरी छोटी बहन आज दुल्हन है — कब इतनी बड़ी हो गई, पता ही नहीं चला। सदा सुखी रहो, गुड़िया!', 'My little sister is a bride today — I never noticed when she grew up. Stay happy always, little one!'],
      ['भाई, बचपन की हर लड़ाई आज माफ़! भाभी को घर में ढेर सारा प्यार मिले। शादी मुबारक!', 'Bro, every childhood fight is forgiven today! May Bhabhi get lots of love at home. Happy wedding!'],
      ['तुम जहाँ भी रहो, यह घर तुम्हारा मायका रहेगा और मैं तुम्हारा भाई। शादी की बहुत बधाई, बहना।', 'Wherever you are, this home stays your maayka and I stay your brother. Congratulations, sister.'],
      ['आज से हमारे परिवार में एक और सदस्य — स्वागत है, भाभी! भैया को बधाई।', 'From today our family has one more member — welcome, Bhabhi! Congratulations, Bhaiya.'],
      ['जीजू, हमारी दीदी हमारे घर की रौनक थी; अब आपके घर की रौनक है। उनका ख़याल रखना।', 'Jiju, our sister was the light of our home; now she is the light of yours. Take good care of her.'],
    ]],
    ['ashirvaad', BLESS, [
      ['बेटा, आज से तुम्हारी नई ज़िंदगी शुरू हो रही है। एक-दूसरे का सम्मान करना, और हर मुश्किल में साथ खड़े रहना। सदा ख़ुश रहो।', 'Son, your new life begins today. Respect each other, and stand together in every hard time. Be happy always.'],
      ['बिटिया, जिस घर जा रही हो उसे भी उतना ही अपना समझना जितना यह था। हमारा आशीर्वाद हमेशा तुम्हारे साथ है।', 'Daughter, treat the home you are going to as your own, just like this one. Our blessings are always with you.'],
      ['भगवान तुम दोनों को लंबी उम्र, अच्छी सेहत और ढेर सारी ख़ुशियाँ दे। जुग-जुग जियो।', 'May God give you both a long life, good health and lots of happiness. Live long and well.'],
      ['तुम दोनों की जोड़ी चाँद-सूरज की तरह हमेशा चमकती रहे। हमारा प्यार और आशीर्वाद।', 'May your pair shine like the sun and moon forever. Our love and blessings.'],
      ['ग़ुस्सा आए तो सो जाना, सुबह बात करना — यही लंबी शादी का राज़ है। आशीर्वाद!', 'When angry, sleep on it and talk in the morning — that is the secret of a long marriage. Blessings!'],
      ['हमारे भतीजे और नई बहू को घर-परिवार की ओर से ढेर सारा आशीर्वाद। सदा सुखी रहो।', 'Lots of blessings from the whole family to our nephew and his bride. Stay happy forever.'],
    ]],
    ['office', OFF, [
      ['शादी की हार्दिक बधाई! आप दोनों को नई ज़िंदगी की ढेर सारी शुभकामनाएँ।', 'Heartiest congratulations on your wedding! Best wishes to you both for your new life.'],
      ['पूरी टीम की ओर से शादी मुबारक! छुट्टी अच्छे से मनाइए, काम हम सँभाल लेंगे।', 'Happy wedding from the whole team! Enjoy your leave, we will handle the work.'],
      ['आपके जीवन के इस नए अध्याय के लिए शुभकामनाएँ। आप दोनों हमेशा ख़ुश रहें।', 'Best wishes for this new chapter of your life. May you both always be happy.'],
      ['सर, शादी की बहुत-बहुत बधाई। आपको और भाभी जी को सुखी वैवाहिक जीवन की शुभकामनाएँ।', 'Sir, many congratulations on your wedding. Wishing you and your wife a very happy married life.'],
      ['मैम, आपकी शादी की ढेर सारी बधाई! नई शुरुआत ख़ुशियों से भरी हो।', 'Ma’am, many congratulations on your wedding! May the new beginning be full of joy.'],
      ['आपकी मुस्कान से ऑफ़िस रोशन रहता है; अब आपका घर भी ऐसे ही रोशन रहे। बधाई!', 'Your smile lights up the office; may your home light up the same way. Congratulations!'],
    ]],
    ['away', AWAY, [
      ['आज आपके पास न होने का बहुत अफ़सोस है, पर मेरी दुआएँ वहीं हैं। शादी मुबारक, जल्दी मिलकर जश्न मनाएँगे!', 'So sorry I cannot be with you today, but my prayers are right there. Happy wedding — we will celebrate as soon as we meet!'],
      ['दूर बैठे भी आपकी शादी की हर रस्म दिल से देख रहा हूँ। आप दोनों को ढेर सारा प्यार।', 'Even from far away I am watching every ritual with my heart. Lots of love to you both.'],
      ['शादी में न आ पाया, पर पहली दावत मेरी तरफ़ से पक्की! बधाई हो।', 'I could not make it to the wedding, but your first dinner treat is on me! Congratulations.'],
      ['वीडियो कॉल पर ही सही, आज आपके साथ हूँ। नई ज़िंदगी की बहुत-बहुत शुभकामनाएँ।', 'Even if only on a video call, I am with you today. Best wishes for your new life.'],
      ['तोहफ़ा भेज दिया है, पर असली तोहफ़ा मेरी दुआ है: आप दोनों हमेशा साथ और ख़ुश रहें।', 'I have sent a gift, but the real gift is my prayer: may you both always stay together and happy.'],
    ]],
    ['short', SHORT, [
      ['शादी मुबारक! 💍', 'Happy wedding! 💍'],
      ['जोड़ी सलामत रहे। ❤️', 'May your bond last forever. ❤️'],
      ['नई शुरुआत, ढेर सारी ख़ुशियाँ। ✨', 'A new beginning, lots of happiness. ✨'],
      ['दो दिल, एक सफ़र। बधाई हो! 💞', 'Two hearts, one journey. Congratulations! 💞'],
      ['हैप्पी मैरिड लाइफ़! 🎉', 'Happy married life! 🎉'],
      ['सदा सुखी रहो, सदा साथ रहो। 🙏', 'Stay happy and stay together, always. 🙏'],
    ]],
  ],
};

export const TITLES_WED = {
  wedding: {
    hi: 'शादी की शुभकामनाएँ — 50+ हिंदी और English में (दोस्त, भाई-बहन, आशीर्वाद, मज़ेदार, स्टेटस) | NextGrade',
    en: 'Wedding Wishes in Hindi and English — 50+ for Friends, Brother, Sister, Blessings and Status | NextGrade',
    hinglish: 'Shaadi ki Wishes Hindi English — 50+ Dost, Bhai-Behen, Aashirvaad, Funny, Status | NextGrade',
    bn: 'বিয়ের শুভেচ্ছা — ৫০+ হিন্দি আর English-এ (বন্ধু, ভাই-বোন, আশীর্বাদ, স্ট্যাটাস) | NextGrade',
  },
};

export const DESC_WED = {
  wedding: {
    hi: 'शादी की 50+ शुभकामनाएँ हिंदी और English में — दोस्त की शादी, भाई-बहन, बड़ों का आशीर्वाद, ऑफ़िस, मज़ेदार लाइनें, न जा पाएँ तो क्या भेजें, और छोटे स्टेटस।',
    en: '50+ wedding wishes in Hindi and English for a friend, brother or sister, blessings from elders, colleagues, funny lines, what to send if you cannot attend, and short statuses.',
    hinglish: 'Shaadi ki 50+ wishes Hindi aur English mein — dost ki shaadi, bhai-behen, badon ka aashirvaad, office, funny lines, na ja payein to kya bhejein, aur status.',
    bn: 'বিয়ের ৫০+ শুভেচ্ছা হিন্দি আর English-এ — বন্ধু, ভাই-বোন, বড়দের আশীর্বাদ, অফিস, মজার লাইন আর ছোট স্ট্যাটাস।',
  },
};

export const WISH_LINKS_WED = {
  wedding: {
    hi: ['शादी के लिए और', [['/wishes/anniversary/', '💞 शादी की सालगिरह की शुभकामनाएँ'], ['/tools/marriage-biodata/', '💍 शादी का बायोडाटा बनाएँ'], ['/wish-card/?f=wedding', '🖼️ नाम वाला शादी का कार्ड']]],
    en: ['More for weddings', [['/wishes/anniversary/', '💞 Anniversary wishes'], ['/tools/marriage-biodata/', '💍 Marriage biodata maker'], ['/wish-card/?f=wedding', '🖼️ Wedding card with names']]],
    hinglish: ['Shaadi ke liye aur', [['/wishes/anniversary/', '💞 Anniversary wishes'], ['/tools/marriage-biodata/', '💍 Marriage biodata banayein'], ['/wish-card/?f=wedding', '🖼️ Naam wala shaadi card']]],
    bn: ['বিয়ের জন্য আরও', [['/wishes/anniversary/', '💞 বিবাহবার্ষিকীর শুভেচ্ছা'], ['/tools/marriage-biodata/', '💍 বিয়ের বায়োডেটা'], ['/wish-card/?f=wedding', '🖼️ নাম দিয়ে বিয়ের কার্ড']]],
  },
};
