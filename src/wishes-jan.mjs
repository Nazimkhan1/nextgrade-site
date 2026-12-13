/**
 * 13 Dec 2026: January wish pages (user: "aur 15 pages … sab high traffic idea"; GSC 9 Dec: wishes pages have the best CTR, 0.7–1.4%).
 * /wishes/happy-republic-day/ and /wishes/happy-pongal/. Own text; different from the short wish lists on /festivals/republic-day/ and /festivals/pongal/.
 * The slugs are not 'republic-day'/'pongal' so PAIRS of the festival pages stay separate.
 */
const H = (hi, en, hinglish, bn) => ({ hi, en, hinglish, bn });

// ---- Hindi entries for src/wishes.mjs (same shape as the other wishes)
export const WISHES_JAN = [
  {
    slug: 'happy-republic-day',
    card: 'republic-day',
    emoji: '🇮🇳',
    nameHi: 'गणतंत्र दिवस 2027',
    nameEn: 'Happy Republic Day 2027',
    greetHi: 'गणतंत्र दिवस की हार्दिक शुभकामनाएँ',
    greetEn: 'a very Happy Republic Day',
    colors: ['#ff9933', '#138808'],
    introHi:
      'गणतंत्र दिवस 2027 मंगलवार, 26 जनवरी को है — यह भारत का 78वाँ गणतंत्र दिवस होगा। यहाँ 26 जनवरी की 60+ नई शुभकामनाएँ हैं: परिवार, दोस्तों, ऑफ़िस और बॉस, स्कूल के बच्चों और टीचर्स, और देश की रक्षा करने वाले जवानों के लिए — साथ में देशभक्ति की शायरी और छोटे स्टेटस। हर संदेश हिंदी और English दोनों में है।',
    aboutHi: [
      '26 जनवरी 1950 को भारत का संविधान लागू हुआ और भारत एक गणराज्य बना — यानी ऐसा देश जहाँ सबसे बड़ा पद भी चुनाव से मिलता है और हर नागरिक क़ानून के सामने बराबर है। संविधान 26 नवंबर 1949 को अपनाया गया था, पर इसे लागू करने के लिए 26 जनवरी चुनी गई, क्योंकि 1930 में इसी दिन कांग्रेस ने "पूर्ण स्वराज" का संकल्प मनाया था।',
      'इस दिन नई दिल्ली के कर्तव्य पथ पर राष्ट्रपति झंडा फहराते हैं, सेना की परेड और राज्यों की झाँकियाँ निकलती हैं। स्कूलों, दफ़्तरों और सोसाइटियों में ध्वजारोहण, राष्ट्रगान, भाषण और सांस्कृतिक कार्यक्रम होते हैं। 29 जनवरी को "बीटिंग रिट्रीट" के साथ गणतंत्र दिवस के समारोह पूरे होते हैं।',
      'गणतंत्र दिवस का संदेश सिर्फ़ "हैप्पी रिपब्लिक डे" से आगे जा सकता है — उसमें संविधान, बराबरी, कर्तव्य या जवानों के सम्मान की एक बात जोड़िए। बच्चों के लिए सरल और प्रेरक शब्द, ऑफ़िस के लिए छोटा और गरिमा वाला संदेश, और दोस्तों के लिए थोड़ा जोश अच्छा रहता है।',
      'तिरंगे वाली फ़ोटो या स्टेटस लगाते समय ध्यान रखें कि झंडा उल्टा, फटा या किसी चीज़ पर लपेटा हुआ न दिखे, और केसरिया रंग हमेशा ऊपर हो। झंडे के पूरे नियम "तिरंगा नियम" पेज पर हैं। नाम वाला कार्ड या एनिमेटेड विश भेजने के लिए "अपना विश बनाएं" बटन दबाएँ।',
    ],
    aboutEn:
      'Republic Day 2027 is on Tuesday, 26 January — India’s 78th Republic Day. On 26 January 1950 the Constitution came into force and India became a republic. It was adopted on 26 November 1949, but 26 January was chosen because the Purna Swaraj pledge was first celebrated on that day in 1930. This page has 60+ original Republic Day wishes in Hindi and English for family, friends, office, school, and our soldiers, plus patriotic shayari and status lines.',
    wishesHi: [
      'गणतंत्र दिवस की हार्दिक शुभकामनाएँ! संविधान ने हमें अधिकार दिए — आइए, अपने कर्तव्य भी निभाएँ।',
      'तीन रंग, एक पहचान — हम सब भारतीय। 26 जनवरी मुबारक!',
      'जिस संविधान ने हर नागरिक को बराबर बनाया, उसे सलाम। जय हिंद!',
      'आपको और आपके परिवार को 78वें गणतंत्र दिवस की ढेरों शुभकामनाएँ।',
      'सीमा पर जागते जवानों की वजह से हम चैन से तिरंगा फहराते हैं। उन्हें सलाम, आपको शुभकामनाएँ!',
      'देश बड़े भाषणों से नहीं, छोटे ईमानदार कामों से बनता है। हैप्पी रिपब्लिक डे!',
      'तिरंगा ऊँचा रहे, देश आगे बढ़े और हर घर में ख़ुशहाली हो। गणतंत्र दिवस की बधाई!',
      'आज़ादी हमें विरासत में मिली, उसे सँभालना हमारी ज़िम्मेदारी है। जय हिंद, जय भारत!',
    ],
    wishesEn: [
      'Happy Republic Day! The Constitution gave us rights — let us honour it by doing our duties too.',
      'Three colours, one identity — we are all Indians. Happy 26 January!',
      'Warm wishes to you and your family on India’s 78th Republic Day.',
      'We hoist the flag in peace because our soldiers stay awake at the border. Jai Hind!',
      'A country is built by small honest acts, not by big speeches. Happy Republic Day!',
      'May the Tricolour fly high and may every home in India prosper. Happy Republic Day!',
    ],
    faq: [
      { q: 'गणतंत्र दिवस 2027 कब और किस दिन है?', a: 'गणतंत्र दिवस मंगलवार, 26 जनवरी 2027 को है। यह भारत का 78वाँ गणतंत्र दिवस है (पहला 26 जनवरी 1950 को मनाया गया था)।' },
      { q: '26 जनवरी को ही गणतंत्र दिवस क्यों मनाते हैं?', a: 'संविधान 26 नवंबर 1949 को अपनाया गया, पर लागू 26 जनवरी 1950 को किया गया, क्योंकि 26 जनवरी 1930 को पूरे देश में "पूर्ण स्वराज" का संकल्प मनाया गया था। उसी दिन की याद में यह तारीख़ चुनी गई।' },
      { q: 'गणतंत्र दिवस और स्वतंत्रता दिवस में क्या फ़र्क है?', a: '15 अगस्त 1947 को भारत आज़ाद हुआ (स्वतंत्रता दिवस) और 26 जनवरी 1950 को संविधान लागू हुआ (गणतंत्र दिवस)। 15 अगस्त को प्रधानमंत्री लाल क़िले पर झंडा फहराते हैं, 26 जनवरी को राष्ट्रपति कर्तव्य पथ पर।' },
      { q: 'बॉस या ऑफ़िस ग्रुप में कैसा संदेश भेजें?', a: 'छोटा और गरिमा वाला — जैसे "आपको और आपके परिवार को गणतंत्र दिवस की हार्दिक शुभकामनाएँ। जय हिंद!" ऑफ़िस वाले हिस्से में ऐसे और संदेश हैं।' },
      { q: 'क्या इन शुभकामनाओं को कॉपी कर सकते हैं?', a: 'हाँ, ये सब हमारी अपनी लिखी हैं। आप इन्हें मुफ़्त कॉपी करके WhatsApp, Instagram या SMS पर भेज सकते हैं। "दोनों कॉपी करें" से हिंदी और English एक साथ कॉपी होती है।' },
    ],
  },
  {
    slug: 'happy-pongal',
    card: 'pongal',
    emoji: '🍚',
    nameHi: 'पोंगल 2027',
    nameEn: 'Happy Pongal 2027',
    greetHi: 'पोंगल की हार्दिक शुभकामनाएँ',
    greetEn: 'a very Happy Pongal',
    colors: ['#f08c00', '#2f9e44'],
    introHi:
      'पोंगल 2027 चार दिन का है: भोगी 14 जनवरी (गुरुवार), थाई पोंगल 15 जनवरी (शुक्रवार), मट्टू पोंगल 16 जनवरी और काणुम पोंगल 17 जनवरी। यहाँ पोंगल की 50+ नई शुभकामनाएँ हैं — परिवार, दोस्तों, ऑफ़िस और ग्राहकों, किसानों के लिए, साथ में तमिल में छोटे संदेश और स्टेटस। हर संदेश हिंदी और English में है।',
    aboutHi: [
      'पोंगल तमिलनाडु का सबसे बड़ा त्योहार है — नई फ़सल, सूरज और खेती में साथ देने वाले पशुओं को धन्यवाद कहने का पर्व। यह तमिल महीने "थाई" की शुरुआत में आता है, इसलिए कहावत है: "थाई पिरंदाल वऴि पिरक्कुम" — थाई आया तो नया रास्ता खुलेगा।',
      'पहले दिन भोगी पर पुरानी चीज़ें छोड़कर घर साफ़ किया जाता है। दूसरे दिन, थाई पोंगल पर, आँगन में रंगोली (कोलम) बनाकर नए मिट्टी के बर्तन में दूध, नए चावल और गुड़ उबाले जाते हैं। जब बर्तन से दूध उफनकर बाहर आता है, तो सब मिलकर बोलते हैं "पोंगलो पोंगल!" — यही बरकत का संकेत माना जाता है।',
      'तीसरे दिन, मट्टू पोंगल पर, गाय-बैलों को नहलाकर सजाया जाता है, और चौथे दिन, काणुम पोंगल पर, लोग रिश्तेदारों और दोस्तों से मिलने जाते हैं। उत्तर भारत में इसी समय मकर संक्रांति और पंजाब में लोहड़ी मनाई जाती है — नाम अलग, पर फ़सल और सूरज का धन्यवाद एक जैसा।',
      'तमिल दोस्तों को संदेश भेजते समय "இனிய பொங்கல் நல்வாழ்த்துகள்" (इनिय पोंगल नल्वाऴ्त्तुक्कळ् — पोंगल की मीठी शुभकामनाएँ) लिख सकते हैं। नीचे "तमिल में छोटे संदेश" वाले हिस्से में ऐसे और वाक्य उनके अर्थ के साथ हैं।',
    ],
    aboutEn:
      'Pongal 2027 runs for four days: Bhogi on Thursday 14 January, Thai Pongal on Friday 15 January, Mattu Pongal on 16 January and Kaanum Pongal on 17 January. It is the Tamil harvest festival that thanks the sun, the new crop and the cattle. This page has 50+ original Pongal wishes in Hindi and English for family, friends, office and customers, and farmers, plus short Tamil greetings with their meaning.',
    wishesHi: [
      'पोंगल की हार्दिक शुभकामनाएँ! जैसे बर्तन में पोंगल उफनता है, वैसे ही आपके घर में ख़ुशियाँ उफनती रहें।',
      'नई फ़सल, नया महीना, नई उम्मीदें — आपको और आपके परिवार को पोंगल मुबारक!',
      'गन्ने की मिठास और नए चावल की ख़ुशबू आपके जीवन में भर जाए। हैप्पी पोंगल!',
      'पोंगलो पोंगल! सूर्य देव आपके घर में रोशनी, सेहत और बरकत भेजें।',
      'भोगी की आग में पुरानी परेशानियाँ जल जाएँ और थाई का महीना नया रास्ता खोले।',
      'जो किसान हमारी थाली भरते हैं, उन्हें धन्यवाद और सबको पोंगल की शुभकामनाएँ।',
      'आपके आँगन का कोलम जितना रंगीन है, आपका साल उतना ही रंगीन हो। हैप्पी पोंगल!',
      'मीठा पोंगल खाइए, मीठा बोलिए और अपनों के साथ त्योहार मनाइए। पोंगल की बधाई!',
    ],
    wishesEn: [
      'Happy Pongal! As the pot of Pongal boils over, may joy overflow in your home.',
      'New harvest, new month, new hopes — Happy Pongal to you and your family!',
      'May the sweetness of sugarcane and the smell of new rice fill your year. Happy Pongal!',
      'Pongalo Pongal! May the Sun God bless your home with light, health and plenty.',
      'A big thank-you to the farmers who fill our plates — and Happy Pongal to all!',
      'May your year be as colourful as the kolam at your door. Happy Pongal!',
    ],
    faq: [
      { q: 'पोंगल 2027 कब है?', a: 'पोंगल 14 से 17 जनवरी 2027 तक है: भोगी 14 जनवरी (गुरुवार), थाई पोंगल 15 जनवरी (शुक्रवार), मट्टू पोंगल 16 जनवरी (शनिवार) और काणुम पोंगल 17 जनवरी (रविवार)।' },
      { q: 'तमिल में Happy Pongal कैसे लिखें?', a: '"இனிய பொங்கல் நல்வாழ்த்துகள்" (इनिय पोंगल नल्वाऴ्त्तुक्कळ्) — यानी पोंगल की मीठी शुभकामनाएँ। छोटा रूप "பொங்கல் வாழ்த்துகள்" (पोंगल वाऴ्त्तुक्कळ्) भी चलता है।' },
      { q: '"पोंगलो पोंगल" का मतलब क्या है?', a: '"पोंगल" का अर्थ है उफनना। थाई पोंगल के दिन जब नए बर्तन में दूध और चावल उफनकर बाहर आते हैं, तो सब "पोंगलो पोंगल!" बोलते हैं — यह घर में बरकत और भरपूर फ़सल की ख़ुशी का नारा है।' },
      { q: 'पोंगल और मकर संक्रांति में क्या फ़र्क है?', a: 'दोनों एक ही समय पर सूरज और नई फ़सल के त्योहार हैं। तमिलनाडु में यह चार दिन का पोंगल है, उत्तर और पश्चिम भारत में मकर संक्रांति, पंजाब में लोहड़ी और असम में माघ बिहू।' },
      { q: 'क्या इन शुभकामनाओं को कॉपी कर सकते हैं?', a: 'हाँ, ये सब हमारी अपनी लिखी हैं। आप इन्हें मुफ़्त कॉपी करके WhatsApp, Instagram या SMS पर भेज सकते हैं।' },
    ],
  },
];

// ---- en / hinglish / bn text (content[L].wishes[slug])
export const WISHES_JAN_I18N = {
  en: {
    'happy-republic-day': {
      name: 'Happy Republic Day 2027',
      greet: 'a very Happy Republic Day',
      intro: 'Republic Day 2027 is on Tuesday, 26 January — India’s 78th Republic Day. Here are 60+ fresh Republic Day wishes for family, friends, office and boss, school children and teachers, and the soldiers who guard the country, plus patriotic shayari and short status lines — every one in Hindi and English.',
      about: [
        'On 26 January 1950 the Constitution of India came into force and India became a republic — a country where even the highest office comes through election and every citizen is equal before the law. The Constitution was adopted on 26 November 1949, but 26 January was chosen to bring it into force because the Purna Swaraj pledge was celebrated across the country on that day in 1930.',
        'On this day the President unfurls the flag on Kartavya Path in New Delhi, followed by the parade of the armed forces and tableaux from the states. Schools, offices and housing societies hold flag hoisting, the national anthem, speeches and cultural programmes. The celebrations end with the Beating Retreat ceremony on 29 January.',
        'A Republic Day message can say more than “Happy Republic Day”: add one line about the Constitution, equality, our duties or respect for the soldiers. Keep it simple and inspiring for children, short and dignified for the office, and a little energetic for friends.',
        'When you post a photo or status with the Tricolour, make sure the flag is not upside down, torn or wrapped around anything, and that saffron is always on top. The full flag rules are on our “Tiranga rules” page. To send a card or an animated wish with your name, use the “Make your wish” button.',
      ],
      moreWishes: [
        'To our soldiers: you guard the border so we can celebrate in peace. Jai Hind!',
        'Happy Republic Day to my students — study well, stay honest and make India proud.',
      ],
      faq: [
        { q: 'When is Republic Day 2027?', a: 'Republic Day is on Tuesday, 26 January 2027. It is India’s 78th Republic Day (the first was celebrated on 26 January 1950).' },
        { q: 'Why is Republic Day celebrated on 26 January?', a: 'The Constitution was adopted on 26 November 1949 but brought into force on 26 January 1950, because on 26 January 1930 the whole country had celebrated the Purna Swaraj (complete independence) pledge. The date was chosen to honour that day.' },
        { q: 'What is the difference between Republic Day and Independence Day?', a: 'India became free on 15 August 1947 (Independence Day) and the Constitution came into force on 26 January 1950 (Republic Day). On 15 August the Prime Minister hoists the flag at the Red Fort; on 26 January the President unfurls it on Kartavya Path.' },
        { q: 'What should I send to my boss or office group?', a: 'Something short and dignified, such as “Warm wishes to you and your family on Republic Day. Jai Hind!” The office section has more like this.' },
        { q: 'Can I copy these wishes?', a: 'Yes. They are written by us and free to copy for WhatsApp, Instagram or SMS. “Copy both” copies the Hindi and English lines together.' },
      ],
    },
    'happy-pongal': {
      name: 'Happy Pongal 2027',
      greet: 'a very Happy Pongal',
      intro: 'Pongal 2027 runs for four days: Bhogi on Thursday 14 January, Thai Pongal on Friday 15 January, Mattu Pongal on 16 January and Kaanum Pongal on 17 January. Here are 50+ fresh Pongal wishes for family, friends, office and customers, and farmers, plus short Tamil greetings and status lines — every one in Hindi and English.',
      about: [
        'Pongal is the biggest festival of Tamil Nadu — a thank-you to the sun, the new harvest and the animals that help on the farm. It falls at the start of the Tamil month of Thai, which is why people say “Thai pirandhal vazhi pirakkum”: when Thai is born, a new path opens.',
        'On Bhogi, the first day, old things are given up and the house is cleaned. On Thai Pongal, the second day, a kolam is drawn at the door and milk, new rice and jaggery are boiled in a new pot. When the milk boils over, everyone calls out “Pongalo Pongal!” — a sign of plenty for the year.',
        'On Mattu Pongal, the third day, cows and bulls are bathed and decorated, and on Kaanum Pongal, the fourth day, people visit relatives and friends. In the north the same season is Makar Sankranti, in Punjab Lohri and in Assam Magh Bihu — different names, the same thanks for the harvest and the sun.',
        'For Tamil friends you can write “இனிய பொங்கல் நல்வாழ்த்துகள்” (Iniya Pongal Nalvazhthukkal — sweet Pongal wishes). The “Short wishes in Tamil” section below has more lines with their meaning.',
      ],
      moreWishes: [
        'Iniya Pongal Nalvazhthukkal! May this Thai bring a new path and new joy to your family.',
        'To our customers: thank you for your trust all year. Wishing you a sweet and prosperous Pongal!',
      ],
      faq: [
        { q: 'When is Pongal 2027?', a: 'Pongal runs from 14 to 17 January 2027: Bhogi on 14 January (Thursday), Thai Pongal on 15 January (Friday), Mattu Pongal on 16 January (Saturday) and Kaanum Pongal on 17 January (Sunday).' },
        { q: 'How do you say Happy Pongal in Tamil?', a: '“இனிய பொங்கல் நல்வாழ்த்துகள்” (Iniya Pongal Nalvazhthukkal) — sweet Pongal wishes. The shorter “பொங்கல் வாழ்த்துகள்” (Pongal Vazhthukkal) is also common.' },
        { q: 'What does “Pongalo Pongal” mean?', a: '“Pongal” means to boil over. On Thai Pongal, when the milk and rice in the new pot boil over, everyone shouts “Pongalo Pongal!” — a cheer for plenty and a good harvest.' },
        { q: 'What is the difference between Pongal and Makar Sankranti?', a: 'Both are harvest and sun festivals at the same time of year. In Tamil Nadu it is the four-day Pongal; in north and west India it is Makar Sankranti, in Punjab Lohri and in Assam Magh Bihu.' },
        { q: 'Can I copy these wishes?', a: 'Yes. They are written by us and free to copy for WhatsApp, Instagram or SMS.' },
      ],
    },
  },
  hinglish: {
    'happy-republic-day': {
      name: 'Happy Republic Day 2027',
      greet: 'Gantantra Diwas ki haardik shubhkamnayein',
      intro: 'Gantantra Diwas 2027 Mangalvaar, 26 January ko hai — yeh Bharat ka 78va Gantantra Diwas hoga. Yahan 26 January ki 60+ nayi wishes hain: family, doston, office aur boss, school ke bachchon aur teachers, aur desh ki raksha karne wale jawanon ke liye — saath mein deshbhakti shayari aur chhote status. Har message Hindi aur English dono mein hai.',
      about: [
        '26 January 1950 ko Bharat ka Samvidhan lagu hua aur Bharat ek gantantra bana — yaani aisa desh jahan sabse bada pad bhi chunav se milta hai aur har nagrik kanoon ke saamne barabar hai. Samvidhan 26 November 1949 ko apnaya gaya tha, par lagu karne ke liye 26 January chuni gayi, kyunki 1930 mein isi din "Purna Swaraj" ka sankalp manaya gaya tha.',
        'Is din New Delhi ke Kartavya Path par Rashtrapati jhanda fehrate hain, sena ki parade aur rajyon ki jhaankiyan nikalti hain. Schools, offices aur societies mein dhwajarohan, rashtragan, bhashan aur cultural programme hote hain. 29 January ko "Beating Retreat" ke saath samaroh poore hote hain.',
        'Republic Day ka message sirf "Happy Republic Day" se aage ja sakta hai — usmein Samvidhan, barabari, kartavya ya jawanon ke samman ki ek baat jodiye. Bachchon ke liye saral aur prerak shabd, office ke liye chhota aur garima wala message, aur doston ke liye thoda josh achha rehta hai.',
        'Tirange wali photo ya status lagate waqt dhyan rakhein ki jhanda ulta, phata ya kisi cheez par lapeta hua na dikhe, aur kesariya rang hamesha upar ho. Jhande ke poore niyam "Tiranga niyam" page par hain.',
      ],
      wishes: [
        'Gantantra Diwas ki haardik shubhkamnayein! Samvidhan ne humein adhikaar diye — aaiye, apne kartavya bhi nibhayein.',
        'Teen rang, ek pehchaan — hum sab Bharatiya. 26 January mubarak!',
        'Aapko aur aapke parivaar ko 78ve Gantantra Diwas ki dher saari shubhkamnayein.',
        'Seema par jaagte jawanon ki wajah se hum chain se tiranga fehrate hain. Jai Hind!',
        'Desh bade bhashanon se nahi, chhote imaandaar kaamon se banta hai. Happy Republic Day!',
        'Tiranga ooncha rahe, desh aage badhe aur har ghar mein khushhaali ho.',
        'Azaadi humein virasat mein mili, use sambhalna hamari zimmedari hai. Jai Hind, Jai Bharat!',
        'Pyaare bachcho, padh-likhkar desh ka naam roshan karo. Gantantra Diwas ki badhai!',
      ],
      faq: [
        { q: 'Republic Day 2027 kab aur kis din hai?', a: 'Gantantra Diwas Mangalvaar, 26 January 2027 ko hai. Yeh Bharat ka 78va Gantantra Diwas hai (pehla 26 January 1950 ko manaya gaya tha).' },
        { q: '26 January ko hi Gantantra Diwas kyun manate hain?', a: 'Samvidhan 26 November 1949 ko apnaya gaya, par lagu 26 January 1950 ko kiya gaya, kyunki 26 January 1930 ko poore desh mein "Purna Swaraj" ka sankalp manaya gaya tha.' },
        { q: 'Republic Day aur Independence Day mein kya farq hai?', a: '15 August 1947 ko Bharat azaad hua (Swatantrata Diwas) aur 26 January 1950 ko Samvidhan lagu hua (Gantantra Diwas). 15 August ko Pradhanmantri Lal Qile par jhanda fehrate hain, 26 January ko Rashtrapati Kartavya Path par.' },
        { q: 'Kya in wishes ko copy kar sakte hain?', a: 'Haan, yeh sab hamari apni likhi hain. Aap inhe free copy karke WhatsApp, Instagram ya SMS par bhej sakte hain.' },
      ],
    },
    'happy-pongal': {
      name: 'Happy Pongal 2027',
      greet: 'Pongal ki haardik shubhkamnayein',
      intro: 'Pongal 2027 chaar din ka hai: Bhogi 14 January (Guruvaar), Thai Pongal 15 January (Shukravaar), Mattu Pongal 16 January aur Kaanum Pongal 17 January. Yahan Pongal ki 50+ nayi wishes hain — family, doston, office aur customers, kisanon ke liye, saath mein Tamil mein chhote messages aur status. Har message Hindi aur English mein hai.',
      about: [
        'Pongal Tamil Nadu ka sabse bada tyohaar hai — nayi fasal, suraj aur kheti mein saath dene wale pashuon ko dhanyavaad kehne ka parv. Yeh Tamil mahine "Thai" ki shuruaat mein aata hai, isliye kehte hain: "Thai pirandhal vazhi pirakkum" — Thai aaya to naya raasta khulega.',
        'Pehle din Bhogi par purani cheezein chhodkar ghar saaf kiya jaata hai. Doosre din Thai Pongal par aangan mein kolam banakar naye mitti ke bartan mein doodh, naye chawal aur gud ubaale jaate hain. Jab doodh ufankar bahar aata hai, sab bolte hain "Pongalo Pongal!" — yahi barkat ka sanket hai.',
        'Teesre din Mattu Pongal par gaay-bailon ko nehlakar sajaya jaata hai, aur chauthe din Kaanum Pongal par log rishtedaaron aur doston se milne jaate hain. Uttar Bharat mein isi samay Makar Sankranti aur Punjab mein Lohri manayi jaati hai.',
        'Tamil doston ko "இனிய பொங்கல் நல்வாழ்த்துகள்" (Iniya Pongal Nalvazhthukkal — Pongal ki meethi shubhkamnayein) likh sakte hain. Neeche "Tamil mein chhote messages" wale hisse mein aise aur vakya arth ke saath hain.',
      ],
      wishes: [
        'Pongal ki haardik shubhkamnayein! Jaise bartan mein Pongal ufanta hai, waise hi aapke ghar mein khushiyan ufanti rahein.',
        'Nayi fasal, naya mahina, nayi ummeedein — aapko aur aapke parivaar ko Pongal mubarak!',
        'Ganne ki mithaas aur naye chawal ki khushboo aapke jeevan mein bhar jaaye. Happy Pongal!',
        'Pongalo Pongal! Surya Dev aapke ghar mein roshni, sehat aur barkat bhejein.',
        'Bhogi ki aag mein purani pareshaniyan jal jaayein aur Thai ka mahina naya raasta khole.',
        'Jo kisan hamari thaali bharte hain, unhe dhanyavaad aur sabko Pongal ki shubhkamnayein.',
        'Aapke aangan ka kolam jitna rangeen hai, aapka saal utna hi rangeen ho.',
        'Iniya Pongal Nalvazhthukkal! Meetha Pongal khaiye aur meetha boliye.',
      ],
      faq: [
        { q: 'Pongal 2027 kab hai?', a: 'Pongal 14 se 17 January 2027 tak hai: Bhogi 14 January (Guruvaar), Thai Pongal 15 January (Shukravaar), Mattu Pongal 16 January (Shanivaar) aur Kaanum Pongal 17 January (Ravivaar).' },
        { q: 'Tamil mein Happy Pongal kaise likhein?', a: '"இனிய பொங்கல் நல்வாழ்த்துகள்" (Iniya Pongal Nalvazhthukkal) — yaani Pongal ki meethi shubhkamnayein. Chhota roop "பொங்கல் வாழ்த்துகள்" (Pongal Vazhthukkal) bhi chalta hai.' },
        { q: '"Pongalo Pongal" ka matlab kya hai?', a: '"Pongal" ka arth hai ufanna. Thai Pongal ke din jab naye bartan mein doodh aur chawal ufankar bahar aate hain, sab "Pongalo Pongal!" bolte hain — barkat aur bharpoor fasal ki khushi ka naara.' },
        { q: 'Kya in wishes ko copy kar sakte hain?', a: 'Haan, yeh sab hamari apni likhi hain aur aap inhe free copy karke bhej sakte hain.' },
      ],
    },
  },
  bn: {
    'happy-republic-day': {
      name: 'প্রজাতন্ত্র দিবস ২০২৭',
      greet: 'প্রজাতন্ত্র দিবসের আন্তরিক শুভেচ্ছা',
      intro: 'প্রজাতন্ত্র দিবস ২০২৭ মঙ্গলবার, ২৬ জানুয়ারি — এটি ভারতের ৭৮তম প্রজাতন্ত্র দিবস। এখানে ২৬ জানুয়ারির ৬০+ নতুন শুভেচ্ছা আছে: পরিবার, বন্ধু, অফিস ও বস, স্কুলের ছাত্রছাত্রী ও শিক্ষক, আর দেশরক্ষী জওয়ানদের জন্য — সঙ্গে দেশাত্মবোধক শায়েরি আর ছোট স্ট্যাটাস। প্রতিটি বার্তা হিন্দি আর English-এ।',
      about: [
        '১৯৫০ সালের ২৬ জানুয়ারি ভারতের সংবিধান কার্যকর হয় এবং ভারত একটি প্রজাতন্ত্র হয় — যেখানে সর্বোচ্চ পদও নির্বাচনের মাধ্যমে আসে এবং আইনের চোখে প্রত্যেক নাগরিক সমান। সংবিধান গৃহীত হয়েছিল ২৬ নভেম্বর ১৯৪৯-এ, কিন্তু কার্যকর করার জন্য ২৬ জানুয়ারি বেছে নেওয়া হয়, কারণ ১৯৩০ সালে এই দিনেই "পূর্ণ স্বরাজ"-এর অঙ্গীকার পালিত হয়েছিল।',
        'এই দিনে নয়াদিল্লির কর্তব্য পথে রাষ্ট্রপতি পতাকা উত্তোলন করেন, তারপর সেনাবাহিনীর কুচকাওয়াজ আর রাজ্যগুলির ট্যাবলো। স্কুল, অফিস আর আবাসনে পতাকা উত্তোলন, জাতীয় সংগীত, বক্তৃতা আর সাংস্কৃতিক অনুষ্ঠান হয়। ২৯ জানুয়ারি "বিটিং রিট্রিট" দিয়ে উৎসব শেষ হয়।',
        'শুধু "হ্যাপি রিপাবলিক ডে" না লিখে সংবিধান, সমতা, কর্তব্য বা জওয়ানদের সম্মানের একটি কথা যোগ করুন। ছোটদের জন্য সহজ আর অনুপ্রেরণার কথা, অফিসের জন্য ছোট ও মর্যাদাপূর্ণ বার্তা ভালো।',
        'তেরঙা দিয়ে ছবি বা স্ট্যাটাস দেওয়ার সময় খেয়াল রাখুন পতাকা যেন উল্টো, ছেঁড়া বা কিছুতে জড়ানো না থাকে, আর গেরুয়া রং সবসময় ওপরে থাকে।',
      ],
      wishes: [
        'প্রজাতন্ত্র দিবসের আন্তরিক শুভেচ্ছা! সংবিধান আমাদের অধিকার দিয়েছে — আসুন, কর্তব্যও পালন করি।',
        'তিন রং, এক পরিচয় — আমরা সবাই ভারতীয়। শুভ ২৬ জানুয়ারি!',
        'আপনাকে ও আপনার পরিবারকে ৭৮তম প্রজাতন্ত্র দিবসের অনেক শুভেচ্ছা।',
        'সীমান্তে জওয়ানরা জেগে থাকেন বলেই আমরা নিশ্চিন্তে পতাকা তুলি। জয় হিন্দ!',
        'দেশ বড় বক্তৃতায় নয়, ছোট ছোট সৎ কাজে গড়ে ওঠে। হ্যাপি রিপাবলিক ডে!',
        'তেরঙা উঁচু থাকুক, দেশ এগিয়ে যাক, প্রতিটি ঘরে সমৃদ্ধি আসুক।',
        'স্বাধীনতা আমরা পেয়েছি উত্তরাধিকারে, তাকে রক্ষা করা আমাদের দায়িত্ব। জয় হিন্দ!',
        'প্রিয় ছাত্রছাত্রীরা, ভালো করে পড়ো আর দেশের মুখ উজ্জ্বল করো। শুভ প্রজাতন্ত্র দিবস!',
      ],
      faq: [
        { q: 'প্রজাতন্ত্র দিবস ২০২৭ কবে?', a: 'মঙ্গলবার, ২৬ জানুয়ারি ২০২৭। এটি ভারতের ৭৮তম প্রজাতন্ত্র দিবস (প্রথমটি ছিল ২৬ জানুয়ারি ১৯৫০)।' },
        { q: '২৬ জানুয়ারিই কেন প্রজাতন্ত্র দিবস?', a: 'সংবিধান গৃহীত হয় ২৬ নভেম্বর ১৯৪৯-এ, কিন্তু কার্যকর হয় ২৬ জানুয়ারি ১৯৫০-এ, কারণ ২৬ জানুয়ারি ১৯৩০ সারা দেশে "পূর্ণ স্বরাজ"-এর অঙ্গীকার পালিত হয়েছিল।' },
        { q: 'প্রজাতন্ত্র দিবস আর স্বাধীনতা দিবসের পার্থক্য কী?', a: '১৫ আগস্ট ১৯৪৭ ভারত স্বাধীন হয় (স্বাধীনতা দিবস), আর ২৬ জানুয়ারি ১৯৫০ সংবিধান কার্যকর হয় (প্রজাতন্ত্র দিবস)। ১৫ আগস্ট প্রধানমন্ত্রী লালকেল্লায় পতাকা তোলেন, ২৬ জানুয়ারি রাষ্ট্রপতি কর্তব্য পথে।' },
        { q: 'এই শুভেচ্ছাগুলো কি কপি করা যাবে?', a: 'হ্যাঁ, এগুলো আমাদের নিজেদের লেখা। বিনামূল্যে কপি করে WhatsApp, Instagram বা SMS-এ পাঠাতে পারেন।' },
      ],
    },
    'happy-pongal': {
      name: 'পোঙ্গল ২০২৭',
      greet: 'পোঙ্গলের আন্তরিক শুভেচ্ছা',
      intro: 'পোঙ্গল ২০২৭ চার দিনের: ভোগী ১৪ জানুয়ারি (বৃহস্পতিবার), থাই পোঙ্গল ১৫ জানুয়ারি (শুক্রবার), মাট্টু পোঙ্গল ১৬ জানুয়ারি আর কানুম পোঙ্গল ১৭ জানুয়ারি। এখানে পোঙ্গলের ৫০+ নতুন শুভেচ্ছা আছে — পরিবার, বন্ধু, অফিস ও গ্রাহক, কৃষকদের জন্য, সঙ্গে তামিলে ছোট বার্তা। প্রতিটি হিন্দি আর English-এ।',
      about: [
        'পোঙ্গল তামিলনাড়ুর সবচেয়ে বড় উৎসব — নতুন ফসল, সূর্য আর চাষের কাজে সাহায্যকারী পশুদের ধন্যবাদ জানানোর পার্বণ। এটি তামিল মাস "থাই"-এর শুরুতে আসে, তাই বলা হয়: "থাই এলে নতুন পথ খোলে।"',
        'প্রথম দিন ভোগীতে পুরোনো জিনিস ছেড়ে ঘর পরিষ্কার করা হয়। দ্বিতীয় দিন থাই পোঙ্গলে উঠোনে কোলম (আলপনা) এঁকে নতুন মাটির হাঁড়িতে দুধ, নতুন চাল আর গুড় ফোটানো হয়। দুধ উথলে পড়লে সবাই বলে "পোঙ্গলো পোঙ্গল!" — এটাই প্রাচুর্যের চিহ্ন।',
        'তৃতীয় দিন মাট্টু পোঙ্গলে গরু-বলদকে স্নান করিয়ে সাজানো হয়, আর চতুর্থ দিন কানুম পোঙ্গলে মানুষ আত্মীয়-বন্ধুদের বাড়ি যায়। বাংলায় একই সময়ে পৌষ সংক্রান্তি আর পিঠেপুলি — নাম আলাদা, ফসলের আনন্দ এক।',
        'তামিল বন্ধুদের লিখতে পারেন "இனிய பொங்கல் நல்வாழ்த்துகள்" (ইনিয় পোঙ্গল নলভাড়ত্তুক্কল — পোঙ্গলের মধুর শুভেচ্ছা)।',
      ],
      wishes: [
        'পোঙ্গলের আন্তরিক শুভেচ্ছা! হাঁড়িতে যেমন পোঙ্গল উথলে ওঠে, তেমনি আপনার ঘরে আনন্দ উথলে উঠুক।',
        'নতুন ফসল, নতুন মাস, নতুন আশা — আপনাকে ও আপনার পরিবারকে শুভ পোঙ্গল!',
        'আখের মিষ্টতা আর নতুন চালের গন্ধে ভরে উঠুক আপনার বছর। হ্যাপি পোঙ্গল!',
        'পোঙ্গলো পোঙ্গল! সূর্যদেব আপনার ঘরে আলো, স্বাস্থ্য আর প্রাচুর্য পাঠান।',
        'যে কৃষকেরা আমাদের থালা ভরান, তাঁদের ধন্যবাদ আর সবাইকে পোঙ্গলের শুভেচ্ছা।',
        'আপনার দরজার কোলমের মতো রঙিন হোক আপনার বছর।',
        'ভোগীর আগুনে পুরোনো দুঃখ পুড়ে যাক, থাই মাস নতুন পথ খুলে দিক।',
        'ইনিয় পোঙ্গল নলভাড়ত্তুক্কল! মিষ্টি খান, মিষ্টি কথা বলুন।',
      ],
      faq: [
        { q: 'পোঙ্গল ২০২৭ কবে?', a: '১৪ থেকে ১৭ জানুয়ারি ২০২৭: ভোগী ১৪ জানুয়ারি (বৃহস্পতিবার), থাই পোঙ্গল ১৫ জানুয়ারি (শুক্রবার), মাট্টু পোঙ্গল ১৬ জানুয়ারি (শনিবার), কানুম পোঙ্গল ১৭ জানুয়ারি (রবিবার)।' },
        { q: 'তামিলে হ্যাপি পোঙ্গল কীভাবে লিখব?', a: '"இனிய பொங்கல் நல்வாழ்த்துகள்" (ইনিয় পোঙ্গল নলভাড়ত্তুক্কল) — পোঙ্গলের মধুর শুভেচ্ছা।' },
        { q: '"পোঙ্গলো পোঙ্গল" মানে কী?', a: '"পোঙ্গল" মানে উথলে ওঠা। থাই পোঙ্গলের দিন নতুন হাঁড়িতে দুধ-চাল উথলে উঠলে সবাই "পোঙ্গলো পোঙ্গল!" বলে — প্রাচুর্যের আনন্দধ্বনি।' },
        { q: 'এই শুভেচ্ছাগুলো কি কপি করা যাবে?', a: 'হ্যাঁ, এগুলো আমাদের নিজেদের লেখা; বিনামূল্যে কপি করে পাঠাতে পারেন।' },
      ],
    },
  },
};

// ---- Hindi–English pairs by group (PAIRS[slug])
const FAM = H('👨‍👩‍👧 परिवार और माँ-पापा के लिए', '👨‍👩‍👧 For family and parents', '👨‍👩‍👧 Family aur Mummy-Papa ke liye', '👨‍👩‍👧 পরিবার আর মা-বাবার জন্য');
const FRI = H('🤝 दोस्तों के लिए', '🤝 For friends', '🤝 Doston ke liye', '🤝 বন্ধুদের জন্য');
const OFF = H('💼 ऑफ़िस, बॉस और ग्राहकों के लिए', '💼 For office, boss and customers', '💼 Office, boss aur customers ke liye', '💼 অফিস, বস আর গ্রাহকদের জন্য');
const SHORT = H('✨ छोटी शुभकामनाएँ (स्टेटस)', '✨ Short wishes (status)', '✨ Chhoti wishes (status)', '✨ ছোট শুভেচ্ছা (স্ট্যাটাস)');

export const PAIRS_JAN = {
  'happy-republic-day': [
    ['family', FAM, [
      ['माँ-पापा, आपने हमें ईमानदारी और देश से प्यार सिखाया। गणतंत्र दिवस की शुभकामनाएँ!', 'Mom and Dad, you taught us honesty and love for the country. Happy Republic Day!'],
      ['पूरा परिवार साथ बैठकर परेड देखे — इससे अच्छी 26 जनवरी क्या होगी! जय हिंद!', 'The whole family watching the parade together — what better 26 January could there be! Jai Hind!'],
      ['दादाजी की आज़ादी की कहानियाँ और हमारा तिरंगा — दोनों हमारी शान हैं।', 'Grandpa’s stories of freedom and our Tricolour — both are our pride.'],
      ['घर की छत पर लहराता तिरंगा और सबके चेहरों पर मुस्कान — गणतंत्र दिवस मुबारक!', 'The Tricolour on our roof and smiles on every face — Happy Republic Day!'],
      ['हमारे घर के हर सदस्य को अच्छे नागरिक बनने की प्रेरणा मिले। 26 जनवरी की बधाई!', 'May everyone in our family be inspired to be a good citizen. Happy 26 January!'],
      ['परदेस में बैठे भाई-बहनों को भी वतन की मिट्टी की ख़ुशबू के साथ गणतंत्र दिवस की शुभकामनाएँ।', 'To our brothers and sisters abroad: Republic Day wishes with the fragrance of home.'],
    ]],
    ['friends', FRI, [
      ['दोस्त, आज छुट्टी है पर देश के लिए एक अच्छा काम ज़रूर करना। हैप्पी रिपब्लिक डे!', 'It’s a holiday, my friend, but do one good thing for the country today. Happy Republic Day!'],
      ['स्कूल की परेड, लड्डू और राष्ट्रगान — वो 26 जनवरी याद है? आज भी वैसा ही जोश!', 'School parade, laddoos and the anthem — remember those 26 Januaries? The same spirit today!'],
      ['तेरी दोस्ती और मेरा देश — दोनों पर मुझे गर्व है। जय हिंद, यार!', 'Your friendship and my country — I am proud of both. Jai Hind, buddy!'],
      ['चलो इस गणतंत्र दिवस वादा करें: ट्रैफ़िक नियम मानेंगे, कचरा नहीं फैलाएँगे।', 'This Republic Day, let’s promise: we will follow traffic rules and not litter.'],
      ['वोट देना, सच बोलना और मदद करना — असली देशभक्ति यही है। हैप्पी 26 जनवरी!', 'Voting, speaking the truth and helping others — that is real patriotism. Happy 26 January!'],
      ['तिरंगे की DP लगा ली? अब दिल में भी तिरंगा रखना। गणतंत्र दिवस मुबारक!', 'Put the Tricolour as your DP? Now keep it in your heart too. Happy Republic Day!'],
    ]],
    ['office', OFF, [
      ['आपको और आपके परिवार को गणतंत्र दिवस की हार्दिक शुभकामनाएँ। जय हिंद!', 'Warm Republic Day wishes to you and your family. Jai Hind!'],
      ['साथ मिलकर ईमानदारी से काम करना भी देश सेवा है। पूरी टीम को 26 जनवरी की बधाई!', 'Working honestly together is also service to the nation. Happy 26 January to the whole team!'],
      ['सर/मैडम, आपके मार्गदर्शन के लिए धन्यवाद। आपको गणतंत्र दिवस की शुभकामनाएँ।', 'Sir/Ma’am, thank you for your guidance. Wishing you a Happy Republic Day.'],
      ['हमारे सभी ग्राहकों को 78वें गणतंत्र दिवस की शुभकामनाएँ। आपके भरोसे के लिए धन्यवाद!', 'Wishing all our customers a happy 78th Republic Day. Thank you for your trust!'],
      ['आज का दिन हमें याद दिलाता है कि नियम सबके लिए बराबर हैं — ऑफ़िस में भी। जय हिंद!', 'Today reminds us that rules are equal for everyone — at work too. Jai Hind!'],
    ]],
    ['school', H('🏫 स्कूल, बच्चों और टीचर्स के लिए', '🏫 For school, children and teachers', '🏫 School, bachchon aur teachers ke liye', '🏫 স্কুল, ছাত্রছাত্রী আর শিক্ষকদের জন্য'), [
      ['प्यारे बच्चो, संविधान ने तुम्हें पढ़ने का अधिकार दिया है — उसे पूरा इस्तेमाल करो। गणतंत्र दिवस मुबारक!', 'Dear children, the Constitution gave you the right to learn — use it fully. Happy Republic Day!'],
      ['आदरणीय शिक्षकों को नमन, जो हर दिन देश के भविष्य को गढ़ते हैं। गणतंत्र दिवस की शुभकामनाएँ।', 'A salute to our teachers, who shape the future of the country every day. Happy Republic Day.'],
      ['आज झंडा वंदन के बाद एक पौधा लगाओ — यही तुम्हारा देश के लिए तोहफ़ा होगा।', 'After the flag ceremony today, plant a sapling — that will be your gift to the country.'],
      ['अंबेडकर जी की तरह ख़ूब पढ़ो और सबके लिए बराबरी की आवाज़ बनो।', 'Study hard like Dr Ambedkar and become a voice for equality for everyone.'],
      ['भाषण में घबराना नहीं — दिल से बोलोगे तो सब तालियाँ बजाएँगे। ऑल द बेस्ट और जय हिंद!', 'Don’t be nervous about your speech — speak from the heart and everyone will clap. All the best and Jai Hind!'],
    ]],
    ['soldiers', H('🎖️ जवानों और फ़ौजी परिवारों के लिए', '🎖️ For soldiers and their families', '🎖️ Jawanon aur fauji parivaaron ke liye', '🎖️ জওয়ান আর সেনা-পরিবারের জন্য'), [
      ['जब हम परेड देख रहे होते हैं, आप बर्फ़ में पहरा दे रहे होते हैं। आपको सलाम, जय हिंद!', 'While we watch the parade, you stand guard in the snow. We salute you. Jai Hind!'],
      ['फ़ौजी भाई, आपकी वर्दी हमारे तिरंगे जितनी ही पवित्र है। गणतंत्र दिवस मुबारक!', 'Brother in uniform, your uniform is as sacred as our flag. Happy Republic Day!'],
      ['हर उस माँ को प्रणाम जिसने अपने बेटे-बेटी को देश की रक्षा के लिए भेजा।', 'A salute to every mother who sent her son or daughter to protect the country.'],
      ['आप सीमा पर हैं, इसलिए हम घरों में सुरक्षित हैं। आपको और आपके परिवार को शुभकामनाएँ।', 'You are at the border, so we are safe at home. Best wishes to you and your family.'],
      ['शहीदों का बलिदान कभी न भूलें — यही गणतंत्र दिवस का सबसे बड़ा सम्मान है।', 'Never forget the sacrifice of our martyrs — that is the greatest honour on Republic Day.'],
    ]],
    ['samvidhan', H('📘 संविधान और नागरिक कर्तव्य वाली शुभकामनाएँ', '📘 Wishes about the Constitution and our duties', '📘 Samvidhan aur kartavya wali wishes', '📘 সংবিধান আর নাগরিক কর্তব্যের শুভেচ্ছা'), [
      ['हम भारत के लोग — इन चार शब्दों में पूरा देश है। गणतंत्र दिवस की शुभकामनाएँ!', 'We, the people of India — the whole country lives in these words. Happy Republic Day!'],
      ['न्याय, स्वतंत्रता, समता और बंधुता — संविधान के ये चार दीये हमेशा जलते रहें।', 'Justice, liberty, equality and fraternity — may these four lamps of the Constitution always burn bright.'],
      ['अधिकार माँगने से पहले अपने कर्तव्य याद रखें — यही सच्चा गणतंत्र है।', 'Remember your duties before you ask for your rights — that is a true republic.'],
      ['जिस दिन हर नागरिक नियम माने, उस दिन हर दिन गणतंत्र दिवस होगा।', 'The day every citizen follows the rules, every day will be Republic Day.'],
      ['संविधान बनाने वालों को नमन, जिन्होंने करोड़ों लोगों को एक किताब में बराबर लिखा।', 'A salute to the makers of the Constitution, who wrote millions of people as equals in one book.'],
      ['वोट आपकी आवाज़ है, संविधान आपकी ढाल। दोनों का सम्मान करें। जय हिंद!', 'Your vote is your voice, the Constitution your shield. Respect both. Jai Hind!'],
    ]],
    ['kids', H('🧒 छोटे बच्चों के लिए आसान लाइनें', '🧒 Easy lines for small children', '🧒 Chhote bachchon ke liye aasaan lines', '🧒 ছোটদের জন্য সহজ লাইন'), [
      ['केसरिया, सफ़ेद, हरा — मेरा तिरंगा सबसे प्यारा!', 'Saffron, white and green — my flag is the loveliest ever seen!'],
      ['मैं छोटा सिपाही हूँ, देश का नाम करूँगा, सच बोलूँगा, अच्छा काम करूँगा।', 'I am a little soldier; I will speak the truth, do good work and make my country proud.'],
      ['आज मेरे स्कूल में झंडा फहराया, सबने मिलकर राष्ट्रगान गाया।', 'Today the flag went up at my school, and we all sang the anthem together.'],
      ['हम सब बच्चे एक हैं, भारत माँ के नेक हैं।', 'We children are all one, good children of Mother India.'],
      ['पढ़-लिखकर बड़ा बनूँगा, भारत को और सुंदर करूँगा!', 'I will study, grow up and make India even more beautiful!'],
    ]],
    ['shayari', H('📜 देशभक्ति शायरी', '📜 Patriotic shayari', '📜 Deshbhakti shayari', '📜 দেশাত্মবোধক শায়েরি'), [
      ['न रंग पूछे, न धर्म पूछे, ये संविधान सबको अपनाता है;\nइसीलिए तो हर भारतवासी, सिर ऊँचा कर मुस्काता है।', 'It asks no colour, asks no creed, it welcomes all as one;\nthat is why every Indian smiles with head held high in the sun.'],
      ['तीन रंगों में बसा है, मेरा पूरा जहान;\nकेसरिया हिम्मत, सफ़ेद अमन, हरा मेरा किसान।', 'My whole world lives in three colours:\nsaffron for courage, white for peace, green for my farmer.'],
      ['सरहद पे जो जागे हैं, उनकी नींद हमारी है;\nये तिरंगा उन्हीं का है, ये आज़ादी उन्हीं की प्यारी है।', 'Those who stay awake at the border give us our sleep;\nthis flag is theirs, this precious freedom is theirs to keep.'],
      ['किताबों में लिखा संविधान, दिलों में लिखी वफ़ा;\nदोनों साथ रहें तो, कभी न झुके ये तिरंगा।', 'The Constitution written in books, loyalty written in hearts;\nif both stay together, this flag will never bow.'],
      ['आओ झुककर सलाम करें उनको, जिनके हिस्से ये मुक़ाम आता है;\nख़ुशनसीब होता है वो ख़ून, जो देश के काम आता है।', 'Let us bow to those who earned this honour;\nblessed is the blood that is given for the country.'],
    ]],
    ['short', SHORT, [
      ['जय हिंद, जय भारत! 🇮🇳', 'Jai Hind, Jai Bharat! 🇮🇳'],
      ['हैप्पी 78वाँ गणतंत्र दिवस! 🇮🇳', 'Happy 78th Republic Day! 🇮🇳'],
      ['संविधान है तो हम हैं। 📘', 'We are because the Constitution is. 📘'],
      ['तिरंगा मेरी शान! 🇮🇳', 'The Tricolour is my pride! 🇮🇳'],
      ['26 जनवरी मुबारक! 🎉', 'Happy 26 January! 🎉'],
      ['गर्व से कहो, हम भारतीय हैं! 💪', 'Say it with pride: we are Indian! 💪'],
    ]],
  ],
  'happy-pongal': [
    ['family', FAM, [
      ['माँ-पापा, आपके हाथ का मीठा पोंगल दुनिया में सबसे अच्छा है। पोंगल की शुभकामनाएँ!', 'Mom and Dad, your sweet Pongal is the best in the world. Happy Pongal!'],
      ['पूरा परिवार आँगन में, नया बर्तन चूल्हे पर — पोंगलो पोंगल! सबको बधाई।', 'The whole family in the courtyard, a new pot on the fire — Pongalo Pongal! Wishes to all.'],
      ['दादी के कोलम और दादा की कहानियों के बिना पोंगल अधूरा है। आप दोनों को प्रणाम।', 'Pongal is incomplete without Grandma’s kolam and Grandpa’s stories. Love to you both.'],
      ['जो इस पोंगल घर नहीं आ पाए, उनके लिए भी एक कटोरी पोंगल रखी है। जल्दी आना!', 'For those who could not come home this Pongal, we kept a bowl aside. Come soon!'],
      ['हमारे घर में भी पोंगल की तरह ख़ुशियाँ हमेशा उफनती रहें।', 'May happiness always overflow in our home, just like Pongal.'],
    ]],
    ['friends', FRI, [
      ['दोस्त, इस बार पोंगल पर तेरे घर आ रहा हूँ — चक्करै पोंगल तैयार रखना! 😄', 'Friend, I’m coming to your place this Pongal — keep the sakkarai pongal ready! 😄'],
      ['गन्ने जैसी मीठी और लंबी हो हमारी दोस्ती। हैप्पी पोंगल!', 'May our friendship be as sweet and long as sugarcane. Happy Pongal!'],
      ['तू तमिल, मैं पंजाबी — पर पोंगल और लोहड़ी दोनों हमारे हैं! बधाई हो!', 'You’re Tamil, I’m Punjabi — but Pongal and Lohri are both ours! Wishes!'],
      ['इस थाई महीने तेरे सारे सपनों को नया रास्ता मिले। पोंगल मुबारक!', 'May all your dreams find a new path this month of Thai. Happy Pongal!'],
      ['भोगी पर पुरानी चिंताएँ जला देना और नए साल में बस मुस्कुराना।', 'Burn your old worries on Bhogi and just smile in the new season.'],
    ]],
    ['office', OFF, [
      ['आपको और आपके परिवार को पोंगल की हार्दिक शुभकामनाएँ। नया साल सफलता लाए।', 'Warm Pongal wishes to you and your family. May the season bring success.'],
      ['पूरी टीम को पोंगल की बधाई — हमारी मेहनत की फ़सल भी इस साल भरपूर हो!', 'Happy Pongal to the whole team — may the harvest of our hard work be rich this year!'],
      ['हमारे सभी ग्राहकों को पोंगल की शुभकामनाएँ। आपके साथ और भरोसे के लिए धन्यवाद।', 'Pongal wishes to all our customers. Thank you for your support and trust.'],
      ['सर/मैडम, आपको पोंगल की शुभकामनाएँ। आपका साल मीठे पोंगल जैसा हो।', 'Sir/Ma’am, Happy Pongal. May your year be as sweet as Pongal.'],
    ]],
    ['farmers', H('🌾 किसानों और फ़सल के लिए', '🌾 For farmers and the harvest', '🌾 Kisanon aur fasal ke liye', '🌾 কৃষক আর ফসলের জন্য'), [
      ['हर दाने के पीछे किसान का पसीना है — उन्हें धन्यवाद और पोंगल की शुभकामनाएँ।', 'Behind every grain is a farmer’s sweat — thank you, and Happy Pongal.'],
      ['बारिश समय पर आए, फ़सल भरपूर हो और हर किसान के घर बरकत रहे।', 'May the rains come on time, the harvest be rich and every farmer’s home be blessed.'],
      ['मट्टू पोंगल पर उन बैलों और गायों को भी प्रणाम जो खेत में साथ देते हैं।', 'On Mattu Pongal, a bow to the bulls and cows that work the fields with us.'],
      ['सूरज, मिट्टी, पानी और मेहनत — इन्हीं से बनती है हमारी थाली। पोंगलो पोंगल!', 'Sun, soil, water and hard work — that is what fills our plate. Pongalo Pongal!'],
    ]],
    ['bhogi', H('🔥 भोगी (14 जनवरी) की शुभकामनाएँ', '🔥 Bhogi wishes (14 January)', '🔥 Bhogi (14 January) ki wishes', '🔥 ভোগীর শুভেচ্ছা (১৪ জানুয়ারি)'), [
      ['भोगी की आग में पुराना दुख जल जाए और नया साल नई रोशनी लाए। हैप्पी भोगी!', 'May old sorrows burn in the Bhogi fire and the new season bring new light. Happy Bhogi!'],
      ['पुरानी चीज़ें छोड़ो, नई उम्मीदें अपनाओ — यही भोगी का संदेश है।', 'Let go of the old, welcome new hopes — that is the message of Bhogi.'],
      ['आज घर की सफ़ाई, कल नए बर्तन में पोंगल — त्योहार की शुरुआत मुबारक!', 'Cleaning the house today, Pongal in a new pot tomorrow — happy start to the festival!'],
      ['भोगी से काणुम तक, चारों दिन आपके घर ख़ुशियों से भरे रहें।', 'From Bhogi to Kaanum, may all four days fill your home with joy.'],
      ['मन का कचरा भी आज ही जला दो, ताकि थाई में दिल हल्का रहे। 😊', 'Burn the clutter of the mind today too, so the heart stays light in Thai. 😊'],
    ]],
    ['mattu', H('🐄 मट्टू और काणुम पोंगल की शुभकामनाएँ', '🐄 Mattu and Kaanum Pongal wishes', '🐄 Mattu aur Kaanum Pongal ki wishes', '🐄 মাট্টু আর কানুম পোঙ্গলের শুভেচ্ছা'), [
      ['मट्टू पोंगल की शुभकामनाएँ! जो पशु हमारे साथ खेत में मेहनत करते हैं, उन्हें प्यार और सम्मान।', 'Happy Mattu Pongal! Love and respect to the animals that toil in the fields with us.'],
      ['सजे हुए सींग, गले में घंटियाँ — आज हमारे बैल भी त्योहार मना रहे हैं!', 'Painted horns and bells on their necks — our bulls are celebrating too today!'],
      ['काणुम पोंगल पर अपनों से मिलिए, बड़ों का आशीर्वाद लीजिए। शुभकामनाएँ!', 'On Kaanum Pongal, meet your loved ones and take the blessings of elders. Best wishes!'],
      ['चार दिन का त्योहार, साल भर की यादें — काणुम पोंगल मुबारक!', 'A four-day festival, memories for the whole year — Happy Kaanum Pongal!'],
      ['इस काणुम पोंगल पर पुराने दोस्तों को फ़ोन ज़रूर कीजिए — रिश्ते भी फ़सल की तरह सींचने पड़ते हैं।', 'Call your old friends this Kaanum Pongal — relationships need watering too, like crops.'],
    ]],
    ['tamil', H('🪔 तमिल में छोटे संदेश (अर्थ के साथ)', '🪔 Short wishes in Tamil (with meaning)', '🪔 Tamil mein chhote messages (arth ke saath)', '🪔 তামিলে ছোট বার্তা (অর্থসহ)'), [
      ['இனிய பொங்கல் நல்வாழ்த்துகள்!', 'Sweet Pongal wishes to you!'],
      ['பொங்கலோ பொங்கல்!', 'Pongalo Pongal! — may it overflow with plenty!'],
      ['தை பிறந்தால் வழி பிறக்கும்.', 'When Thai is born, a new path opens.'],
      ['உங்கள் இல்லத்தில் மகிழ்ச்சி பொங்கட்டும்!', 'May happiness overflow in your home!'],
      ['இனிய போகி நல்வாழ்த்துகள்!', 'Happy Bhogi to you!'],
    ]],
    ['short', SHORT, [
      ['हैप्पी पोंगल! 🍚', 'Happy Pongal! 🍚'],
      ['पोंगलो पोंगल! 🌾', 'Pongalo Pongal! 🌾'],
      ['मीठा पोंगल, मीठी बातें! 🍯', 'Sweet Pongal, sweet words! 🍯'],
      ['नई फ़सल, नई ख़ुशियाँ! ☀️', 'New harvest, new joy! ☀️'],
      ['हैप्पी भोगी! 🔥', 'Happy Bhogi! 🔥'],
    ]],
  ],
};

export const TITLES_JAN = {
  'happy-republic-day': {
    hi: 'गणतंत्र दिवस 2027 की शुभकामनाएँ — 60+ हिंदी और English में, शायरी और स्टेटस | NextGrade',
    en: 'Happy Republic Day 2027 Wishes in Hindi and English — 60+ for Family, Friends, Office, School | NextGrade',
    hinglish: 'Happy Republic Day 2027 Wishes in Hindi English — 60+ Shayari, Status, Family, Office ke liye | NextGrade',
    bn: 'প্রজাতন্ত্র দিবস ২০২৭ শুভেচ্ছা — ৬০+ হিন্দি আর English-এ, শায়েরি ও স্ট্যাটাস | NextGrade',
  },
  'happy-pongal': {
    hi: 'पोंगल 2027 की शुभकामनाएँ — 50+ हिंदी, English और तमिल में (भोगी से काणुम पोंगल) | NextGrade',
    en: 'Happy Pongal 2027 Wishes in Hindi, English and Tamil — 50+ for Family, Friends, Office | NextGrade',
    hinglish: 'Happy Pongal 2027 Wishes in Hindi English aur Tamil — 50+ Family, Dost, Office ke liye | NextGrade',
    bn: 'পোঙ্গল ২০২৭ শুভেচ্ছা — ৫০+ হিন্দি, English আর তামিলে | NextGrade',
  },
};

export const DESC_JAN = {
  'happy-republic-day': {
    hi: 'गणतंत्र दिवस (26 जनवरी 2027, मंगलवार) की 60+ शुभकामनाएँ हिंदी और English में — परिवार, दोस्त, ऑफ़िस-बॉस, ग्राहक, स्कूल के बच्चे-टीचर, जवान, देशभक्ति शायरी और स्टेटस। कॉपी करें, WhatsApp पर भेजें।',
    en: '60+ Republic Day 2027 (Tuesday, 26 January) wishes in Hindi and English for family, friends, office and boss, customers, school children and teachers, and soldiers, plus patriotic shayari and status lines. Copy and send on WhatsApp.',
    hinglish: '60+ Republic Day 2027 (26 January, Mangalvaar) wishes Hindi aur English mein — family, dost, office-boss, customers, school ke bachche-teacher, jawan, deshbhakti shayari aur status. Copy karo, WhatsApp par bhejo.',
    bn: 'প্রজাতন্ত্র দিবস ২০২৭ (২৬ জানুয়ারি, মঙ্গলবার)-এর ৬০+ শুভেচ্ছা হিন্দি আর English-এ — পরিবার, বন্ধু, অফিস, স্কুল, জওয়ান, শায়েরি আর স্ট্যাটাস।',
  },
  'happy-pongal': {
    hi: 'पोंगल 2027 (14–17 जनवरी) की 50+ शुभकामनाएँ हिंदी और English में — परिवार, दोस्त, ऑफ़िस-ग्राहक, किसान, तमिल में छोटे संदेश अर्थ के साथ, और स्टेटस। भोगी, थाई, मट्टू और काणुम पोंगल की तारीख़ें भी।',
    en: '50+ Pongal 2027 (14–17 January) wishes in Hindi and English for family, friends, office and customers, and farmers, plus short Tamil greetings with meaning and status lines. With the dates of Bhogi, Thai, Mattu and Kaanum Pongal.',
    hinglish: '50+ Pongal 2027 (14–17 January) wishes Hindi aur English mein — family, dost, office-customers, kisan, Tamil mein chhote messages arth ke saath aur status. Bhogi, Thai, Mattu aur Kaanum Pongal ki tareekhein bhi.',
    bn: 'পোঙ্গল ২০২৭ (১৪–১৭ জানুয়ারি)-এর ৫০+ শুভেচ্ছা হিন্দি আর English-এ — পরিবার, বন্ধু, অফিস, কৃষক, তামিলে ছোট বার্তা অর্থসহ।',
  },
};

// Related pages shown on the wish page (internal links: wish page ↔ festival, speech, essay, quiz, regional wishes)
export const WISH_LINKS_JAN = {
  'happy-republic-day': {
    hi: ['26 जनवरी के लिए और', [['/festivals/republic-day/', '🇮🇳 गणतंत्र दिवस 2027 — इतिहास और परेड'], ['/speech/republic-day/', '🎤 गणतंत्र दिवस पर भाषण'], ['/nibandh/gantantra-diwas/', '📝 गणतंत्र दिवस पर निबंध'], ['/26-january-slogan/', '📣 26 जनवरी के नारे'], ['/26-january-quiz/', '❓ 26 जनवरी क्विज़'], ['/tiranga-niyam/', '🏳️ तिरंगा फहराने के नियम'], ['/rashtragan/', '🎵 राष्ट्रगान']]],
    en: ['More for 26 January', [['/festivals/republic-day/', '🇮🇳 Republic Day 2027 — history and parade'], ['/speech/republic-day/', '🎤 Republic Day speech'], ['/nibandh/gantantra-diwas/', '📝 Republic Day essay'], ['/26-january-slogan/', '📣 26 January slogans'], ['/26-january-quiz/', '❓ 26 January quiz'], ['/tiranga-niyam/', '🏳️ Flag hoisting rules'], ['/rashtragan/', '🎵 National anthem']]],
    hinglish: ['26 January ke liye aur', [['/festivals/republic-day/', '🇮🇳 Republic Day 2027 — itihaas aur parade'], ['/speech/republic-day/', '🎤 Republic Day speech'], ['/nibandh/gantantra-diwas/', '📝 Gantantra Diwas nibandh'], ['=/en/26-january-slogan/', '📣 26 January slogans'], ['=/en/26-january-quiz/', '❓ 26 January quiz'], ['=/en/tiranga-niyam/', '🏳️ Tiranga niyam'], ['=/en/rashtragan/', '🎵 Rashtragan']]],
    bn: ['২৬ জানুয়ারির জন্য আরও', [['/festivals/republic-day/', '🇮🇳 প্রজাতন্ত্র দিবস ২০২৭'], ['/speech/republic-day/', '🎤 প্রজাতন্ত্র দিবসের বক্তৃতা'], ['/nibandh/gantantra-diwas/', '📝 প্রজাতন্ত্র দিবসের রচনা'], ['/26-january-slogan/', '📣 ২৬ জানুয়ারির স্লোগান'], ['/26-january-quiz/', '❓ ২৬ জানুয়ারি কুইজ'], ['/tiranga-niyam/', '🏳️ পতাকা তোলার নিয়ম'], ['/rashtragan/', '🎵 জাতীয় সংগীত']]],
  },
  'happy-pongal': {
    hi: ['पोंगल और संक्रांति के लिए और', [['/festivals/pongal/', '🍚 पोंगल 2027 — चारों दिन'], ['=/wishes/tamil/pongal/', '🪔 तमिल में पोंगल वाऴ्त्तुक्कळ्'], ['/wishes/makar-sankranti/', '🪁 मकर संक्रांति की शुभकामनाएँ'], ['/wishes/lohri/', '🔥 लोहड़ी की शुभकामनाएँ'], ['/festivals/makar-sankranti/', '☀️ मकर संक्रांति 2027'], ['/nibandh/makar-sankranti/', '📝 मकर संक्रांति पर निबंध']]],
    en: ['More for Pongal and Sankranti', [['/festivals/pongal/', '🍚 Pongal 2027 — all four days'], ['=/wishes/tamil/pongal/', '🪔 Pongal wishes in Tamil'], ['/wishes/makar-sankranti/', '🪁 Makar Sankranti wishes'], ['/wishes/lohri/', '🔥 Lohri wishes'], ['/festivals/makar-sankranti/', '☀️ Makar Sankranti 2027'], ['/nibandh/makar-sankranti/', '📝 Essay on Makar Sankranti']]],
    hinglish: ['Pongal aur Sankranti ke liye aur', [['/festivals/pongal/', '🍚 Pongal 2027 — chaaron din'], ['=/wishes/tamil/pongal/', '🪔 Tamil mein Pongal wishes'], ['/wishes/makar-sankranti/', '🪁 Makar Sankranti wishes'], ['/wishes/lohri/', '🔥 Lohri wishes'], ['/festivals/makar-sankranti/', '☀️ Makar Sankranti 2027'], ['/nibandh/makar-sankranti/', '📝 Makar Sankranti nibandh']]],
    bn: ['পোঙ্গল আর সংক্রান্তির জন্য আরও', [['/festivals/pongal/', '🍚 পোঙ্গল ২০২৭'], ['=/wishes/tamil/pongal/', '🪔 তামিলে পোঙ্গলের শুভেচ্ছা'], ['/wishes/makar-sankranti/', '🪁 মকর সংক্রান্তির শুভেচ্ছা'], ['/wishes/lohri/', '🔥 লোহরির শুভেচ্ছা'], ['/festivals/makar-sankranti/', '☀️ মকর সংক্রান্তি ২০২৭'], ['/nibandh/makar-sankranti/', '📝 মকর সংক্রান্তির রচনা']]],
  },
};
