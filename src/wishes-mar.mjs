/**
 * 18 Dec 2026 (SEARCH-PLAN §4: Eid by 10 Jan, Holi + Women's Day by 20 Jan): /wishes/happy-holi/, /wishes/eid-mubarak/,
 * /wishes/happy-womens-day/. Own text, 40+ wishes each, hi + en + hinglish + bn.
 * Dates: Holi Monday 22 Mar 2027, Holika Dahan Sunday 21 Mar evening (festival-dates.mjs, Drik Panchang);
 * Eid ul-Fitr ~10 or 11 Mar 2027 (moon); International Women's Day Monday 8 Mar 2027 (fixed).
 * Same shape as src/wishes-exam.mjs.
 */
const H = (hi, en, hinglish, bn) => ({ hi, en, hinglish, bn });

const COPY_HI = { q: 'क्या इन संदेशों को कॉपी कर सकते हैं?', a: 'हाँ, ये सब हमारे अपने लिखे हैं। आप इन्हें मुफ़्त कॉपी करके WhatsApp, Instagram या SMS पर भेज सकते हैं। "दोनों कॉपी करें" से हिंदी और English एक साथ कॉपी होती है।' };
const COPY = {
  en: { q: 'Can I copy these messages?', a: 'Yes. They are written by us and free to copy for WhatsApp, Instagram or SMS. “Copy both” copies the Hindi and English lines together.' },
  hinglish: { q: 'Kya in messages ko copy kar sakte hain?', a: 'Haan, ye sab hamare apne likhe hain. Aap inhe muft copy karke WhatsApp, Instagram ya SMS par bhej sakte hain.' },
  bn: { q: 'এই বার্তাগুলো কপি করা যায়?', a: 'হ্যাঁ, এগুলো আমাদের নিজেদের লেখা। বিনামূল্যে কপি করে WhatsApp, Instagram বা SMS-এ পাঠাতে পারেন।' },
};

export const WISHES_MAR = [
  {
    slug: 'happy-holi',
    card: 'holi',
    emoji: '🎨',
    nameHi: 'होली 2027 की शुभकामनाएँ',
    nameEn: 'Happy Holi 2027',
    greetHi: 'होली की रंग-भरी शुभकामनाएँ',
    greetEn: 'a very Happy and colourful Holi',
    colors: ['#e64980', '#fab005'],
    introHi:
      'होली 2027 सोमवार, 22 मार्च को है, और होलिका दहन एक शाम पहले, रविवार 21 मार्च को। यहाँ होली की 40+ नई शुभकामनाएँ हैं: परिवार, दोस्तों, पति-पत्नी, ऑफ़िस और ग्राहकों के लिए, और छोटे स्टेटस। हर संदेश हिंदी और English दोनों में है।',
    aboutHi: [
      'होली रंगों और मेल-मिलाप का त्योहार है। फाल्गुन पूर्णिमा की शाम होलिका दहन होता है, जो भक्त प्रह्लाद की कथा से जुड़ा है: बुराई जलती है और भरोसा बचता है। अगली सुबह लोग एक-दूसरे को गुलाल लगाते हैं, गुझिया और ठंडाई बाँटते हैं, और पुराने गिले-शिकवे भूलकर गले मिलते हैं।',
      'हर इलाक़े की होली अलग है। बरसाना और नंदगाँव की लट्ठमार होली होली से कुछ दिन पहले होती है, मथुरा-वृंदावन में फूलों की होली, बंगाल में दोल यात्रा और शांतिनिकेतन का बसंत उत्सव, और पंजाब में होली के अगले दिन होला मोहल्ला। संदेश में अपने इलाक़े की बात जोड़ें तो वह और अपना लगता है।',
      'रंग खेलें, पर ध्यान से: सूखा गुलाल या प्राकृतिक रंग चुनें, चेहरे और बालों पर पहले तेल लगा लें, आँखों को बचाएँ, और जो रंग न लगवाना चाहे उस पर ज़बरदस्ती न करें। पानी कम बहाएँ, जानवरों पर रंग न डालें, और नशे में गाड़ी बिल्कुल न चलाएँ।',
      'शुभकामना भेजने का सबसे अच्छा समय होली की सुबह है, या दूर रहने वालों को होलिका दहन की शाम। बुज़ुर्गों को आदर वाला संदेश, दोस्तों को मज़ेदार, और ऑफ़िस में छोटा और सादा संदेश अच्छा रहता है। नाम वाला कार्ड बनाने के लिए "अपना विश बनाएँ" दबाएँ।',
    ],
    aboutEn:
      'Holi 2027 is on Monday, 22 March, with Holika Dahan on the evening before, Sunday 21 March. This page has 40+ original Holi wishes in Hindi and English: for family, friends, your husband or wife, the office and customers, plus short statuses. Play safe: dry gulal or natural colours, oil on skin and hair, protect the eyes, and never force colour on anyone.',
    wishesHi: [
      'होली के रंग आपकी ज़िंदगी में ख़ुशियों के रंग भर दें। हैप्पी होली!',
      'गुलाल की ख़ुशबू, गुझिया की मिठास और अपनों का साथ — मुबारक हो होली!',
      'इस होली सारे गिले-शिकवे धुल जाएँ और रिश्तों में नया रंग चढ़ जाए।',
      'होलिका की आग में हर बुराई जले, और आपका घर रोशनी से भरा रहे। होली की शुभकामनाएँ!',
      'रंग चाहे जितने हों, सबसे पक्का रंग प्यार का है। हैप्पी होली!',
      'आपको और आपके परिवार को होली की ढेर सारी शुभकामनाएँ। सुरक्षित और ख़ुश रहें।',
      'बुरा न मानो, होली है! साल भर ऐसे ही हँसते-मुस्कुराते रहें।',
      'फाल्गुन की बहार आपके जीवन में भी ताज़गी लाए। होली मुबारक!',
      'रंग लगाओ, गले मिलो, और दिलों की दूरियाँ मिटाओ। हैप्पी होली!',
      'इस होली सेहत, सफलता और सुकून के रंग आपके घर आएँ।',
    ],
    wishesEn: [
      'May the colours of Holi fill your life with joy. Happy Holi!',
      'The scent of gulal, the sweetness of gujiya and your loved ones around you — Happy Holi!',
      'May this Holi wash away old grudges and paint our relationships in new colours.',
      'May every evil burn in the Holika fire and your home stay full of light. Happy Holi!',
      'Of all the colours, love is the one that never fades. Happy Holi!',
      'Warm Holi wishes to you and your family. Stay safe and happy.',
      'Play colour, hug tight and close every distance between hearts. Happy Holi!',
      'May health, success and peace be the colours that reach your home this Holi.',
    ],
    faq: [
      { q: 'होली 2027 कब है?', a: 'सोमवार, 22 मार्च 2027 को रंगों वाली होली है, और होलिका दहन एक शाम पहले, रविवार 21 मार्च 2027 को। तिथि वाले त्योहार अलग शहरों में एक दिन आगे-पीछे हो सकते हैं, इसलिए स्थानीय पंचांग भी देख लें।' },
      { q: 'होली पर क्या संदेश भेजें?', a: 'छोटा और रंगीन संदेश अच्छा रहता है, जैसे: "होली के रंग आपकी ज़िंदगी में ख़ुशियों के रंग भर दें। हैप्पी होली!" ऊपर परिवार, दोस्तों, पति-पत्नी और ऑफ़िस के लिए अलग संदेश हैं।' },
      { q: 'होली सुरक्षित कैसे खेलें?', a: 'सूखा गुलाल या प्राकृतिक रंग लें, चेहरे-बालों पर पहले तेल लगाएँ, आँखों को बचाएँ, किसी पर ज़बरदस्ती रंग न डालें, जानवरों को रंग न लगाएँ और नशे में गाड़ी न चलाएँ।' },
      { q: 'होलिका दहन क्यों किया जाता है?', a: 'भक्त प्रह्लाद की कथा की याद में: होलिका आग में जल गई और प्रह्लाद बच गए। यह बुराई पर भरोसे और अच्छाई की जीत का प्रतीक है।' },
      COPY_HI,
    ],
  },
  {
    slug: 'eid-mubarak',
    card: 'eid-ul-fitr',
    emoji: '🌙',
    nameHi: 'ईद मुबारक 2027 (ईद-उल-फ़ित्र)',
    nameEn: 'Eid Mubarak 2027 (Eid ul-Fitr)',
    greetHi: 'ईद-उल-फ़ित्र की दिली मुबारकबाद',
    greetEn: 'a blessed Eid ul-Fitr',
    colors: ['#2b8a3e', '#f59f00'],
    introHi:
      'ईद-उल-फ़ित्र 2027 भारत में लगभग 10 या 11 मार्च को होगी; पक्की तारीख़ रमज़ान के 29वें रोज़े की शाम चाँद दिखने पर तय होगी। यहाँ ईद की 40+ नई मुबारकबाद हैं: अम्मी-अब्बू और परिवार, दोस्तों, ऑफ़िस और पड़ोसियों के लिए, दुआ वाले संदेश और छोटे स्टेटस। हर संदेश हिंदी और English दोनों में है।',
    aboutHi: [
      'ईद-उल-फ़ित्र रमज़ान के रोज़ों के बाद शुक्रिया और ख़ुशी का दिन है। शव्वाल का चाँद दिखने वाली रात को "चाँद रात" कहते हैं: बाज़ार देर तक खुले रहते हैं, मेहंदी लगती है और घरों में सेवइयाँ बनने की तैयारी होती है। सुबह लोग नए या साफ़ कपड़े पहनकर ईदगाह या मस्जिद में ईद की नमाज़ पढ़ते हैं।',
      'ईद की नमाज़ से पहले फ़ित्रा (सदक़ा-ए-फ़ित्र) देना ज़रूरी माना जाता है, ताकि ज़रूरतमंद लोग भी ईद मना सकें। फ़ित्रे की रक़म हर साल गेहूँ या दूसरे अनाज के दाम से तय होती है; अपनी मस्जिद या आलिम से पूछ लें। बड़े बच्चों को ईदी देते हैं, और घर-घर शीर ख़ुरमा और सेवइयाँ बँटती हैं।',
      'ईद मुबारक का जवाब आम तौर पर "ख़ैर मुबारक" या "आपको भी ईद मुबारक" होता है। अगर आप ईद नहीं मनाते पर किसी दोस्त या साथी को मुबारकबाद देना चाहते हैं, तो एक सादा "ईद मुबारक! आपके घर ख़ुशियाँ और बरकत रहे" काफ़ी है; ऐसे संदेश नीचे अलग हिस्से में हैं।',
      'संदेश चाँद रात को या ईद की सुबह नमाज़ के बाद भेजें। बुज़ुर्गों को दुआ वाला, दोस्तों को गर्मजोशी वाला और ऑफ़िस में छोटा, आदर वाला संदेश अच्छा रहता है।',
    ],
    aboutEn:
      'Eid ul-Fitr 2027 is expected in India on about 10 or 11 March; the exact day is fixed when the moon is seen on the evening of the 29th fast. This page has 40+ original Eid wishes in Hindi and English: for parents and family, friends, the office and neighbours, messages with a dua, and short statuses. The usual reply to “Eid Mubarak” is “Khair Mubarak”.',
    wishesHi: [
      'ईद मुबारक! अल्लाह आपके घर को ख़ुशियों, सेहत और बरकत से भर दे।',
      'रोज़ों की मेहनत क़ुबूल हो और ईद की ख़ुशियाँ हमेशा बनी रहें। ईद मुबारक!',
      'चाँद मुबारक, ईद मुबारक! आपकी हर नेक दुआ पूरी हो।',
      'सेवइयों की मिठास और अपनों का साथ — आपको ईद-उल-फ़ित्र की दिली मुबारकबाद।',
      'इस ईद हर दिल में मोहब्बत हो और हर घर में सुकून। ईद मुबारक!',
      'आपको और आपके पूरे परिवार को ईद की ढेर सारी मुबारकबाद।',
      'अल्लाह हमें हर साल ऐसे ही मिलकर ईद मनाने की तौफ़ीक़ दे। आमीन।',
      'नए कपड़े, ईदी की ख़ुशी और गले मिलने की रौनक — ईद मुबारक!',
      'जो पास नहीं हैं, उन्हें भी आज की दुआओं में याद कर रहे हैं। ईद मुबारक।',
      'रमज़ान की रहमत और ईद की ख़ुशी आपके साथ हमेशा रहे।',
    ],
    wishesEn: [
      'Eid Mubarak! May Allah fill your home with joy, health and barakah.',
      'May your fasts be accepted and the joy of Eid stay with you. Eid Mubarak!',
      'Chand Mubarak, Eid Mubarak! May every good prayer of yours be answered.',
      'The sweetness of sewaiyan and the warmth of family — heartfelt Eid ul-Fitr wishes.',
      'May every heart hold love and every home find peace this Eid. Eid Mubarak!',
      'Warm Eid wishes to you and your whole family.',
      'May Allah let us celebrate Eid together like this every year. Ameen.',
      'May the mercy of Ramzan and the joy of Eid always stay with you.',
    ],
    faq: [
      { q: 'ईद-उल-फ़ित्र 2027 कब है?', a: 'भारत में लगभग 10 या 11 मार्च 2027 को। ईद शव्वाल का चाँद दिखने पर होती है, इसलिए पक्की तारीख़ एक शाम पहले तय होती है; अपनी मस्जिद या रूयत-ए-हिलाल कमेटी का ऐलान देखें।' },
      { q: 'ईद मुबारक का जवाब क्या दें?', a: 'आम तौर पर "ख़ैर मुबारक" या "आपको भी ईद मुबारक"। चाहें तो एक छोटी दुआ जोड़ दें, जैसे "अल्लाह आपको भी ख़ुश रखे।"' },
      { q: 'फ़ित्रा कब देना चाहिए?', a: 'ईद की नमाज़ से पहले, ताकि ज़रूरतमंद भी ईद मना सकें। रक़म हर साल अनाज के दाम से तय होती है; अपनी मस्जिद या आलिम से पूछें।' },
      { q: 'जो ईद नहीं मनाते, वे क्या संदेश भेजें?', a: 'एक सादा और गर्मजोशी वाला संदेश, जैसे "ईद मुबारक! आपके घर ख़ुशियाँ और बरकत रहे।" ऊपर दोस्तों और ऑफ़िस वाले हिस्से में ऐसे संदेश हैं।' },
      COPY_HI,
    ],
  },
  {
    slug: 'happy-womens-day',
    emoji: '💐',
    nameHi: 'महिला दिवस 2027 की शुभकामनाएँ',
    nameEn: "Happy Women's Day 2027",
    greetHi: 'अंतरराष्ट्रीय महिला दिवस की शुभकामनाएँ',
    greetEn: "a Happy International Women's Day",
    colors: ['#9c36b5', '#e64980'],
    introHi:
      'अंतरराष्ट्रीय महिला दिवस हर साल 8 मार्च को मनाया जाता है; 2027 में यह सोमवार को है। यहाँ महिला दिवस की 40+ नई शुभकामनाएँ हैं: माँ, पत्नी, बहन-बेटी, ऑफ़िस की साथी और टीचर के लिए, और छोटे स्टेटस। हर संदेश हिंदी और English दोनों में है, और हर संदेश तारीफ़ के साथ बराबरी की बात करता है।',
    aboutHi: [
      'महिला दिवस की शुरुआत बीसवीं सदी की शुरुआत में कामकाजी महिलाओं के आंदोलनों से हुई; 1911 में कई यूरोपीय देशों में पहली बार यह मनाया गया। संयुक्त राष्ट्र ने 1975 से 8 मार्च को अंतरराष्ट्रीय महिला दिवस के रूप में मनाना शुरू किया। भारत में 13 फ़रवरी, सरोजिनी नायडू की जयंती, राष्ट्रीय महिला दिवस है।',
      'अच्छे संदेश में "आप देवी हैं" जैसी बड़ी बातों से ज़्यादा असर किसी असली काम के लिए धन्यवाद का होता है: माँ ने जो त्याग किया, बहन ने जो हिम्मत दिखाई, साथी ने ऑफ़िस में जो ज़िम्मेदारी निभाई। तारीफ़ के साथ बराबरी का वादा भी जोड़ें, जैसे घर के काम में बराबर हाथ बँटाना।',
      'ऑफ़िस में महिला दिवस पर संदेश पेशेवर रखें: किसी के रूप-रंग की बात न करें, काम और नेतृत्व की बात करें। स्कूलों में इस दिन बच्चे माँ और टीचर्स के लिए कार्ड बनाते हैं; नीचे बच्चों के लिए आसान लाइनें भी हैं।',
      'महिला दिवस पर भाषण देना हो तो तीन हिस्से रखें: इस दिन का इतिहास (1911, 1975), अपने आस-पास की किसी एक महिला की सच्ची कहानी, और आगे के लिए एक ठोस बात, जैसे लड़कियों की पढ़ाई या घर के काम में बराबरी।',
    ],
    aboutEn:
      "International Women's Day is on 8 March every year; in 2027 it falls on a Monday. This page has 40+ original Women's Day wishes in Hindi and English: for your mother, wife, sister or daughter, colleagues and teachers, and short statuses. The day began with working women's movements; it was first marked in several European countries in 1911, and the United Nations has celebrated it since 1975. India's National Women's Day is 13 February, Sarojini Naidu's birth anniversary.",
    wishesHi: [
      'महिला दिवस की शुभकामनाएँ! आपकी हिम्मत और मेहनत हम सबकी प्रेरणा है।',
      'जो घर, काम और सपने — सब एक साथ संभालती हैं, उन सबको सलाम। हैप्पी विमेंस डे!',
      'आप जैसी हैं, वैसी ही बहुत ख़ास हैं। आपको महिला दिवस की शुभकामनाएँ।',
      'इस महिला दिवस बस तारीफ़ नहीं, बराबरी का वादा भी। शुभकामनाएँ!',
      'हर बेटी को पढ़ने का, हर महिला को आगे बढ़ने का पूरा मौक़ा मिले। हैप्पी विमेंस डे!',
      'आपकी मुस्कान घर की रौनक है और आपका हौसला हमारी ताक़त।',
      'आपने जो सिखाया, वो किसी किताब में नहीं था। धन्यवाद, और महिला दिवस मुबारक।',
      'अपने सपनों को कभी छोटा मत समझिए। आपको महिला दिवस की शुभकामनाएँ!',
      'आज और हर दिन — आपका सम्मान, आपकी आवाज़, आपकी पसंद।',
      'उन सभी महिलाओं को शुक्रिया जिन्होंने हमें आगे बढ़ना सिखाया।',
    ],
    wishesEn: [
      "Happy Women's Day! Your courage and hard work inspire us all.",
      "To every woman who carries home, work and dreams together — a salute. Happy Women's Day!",
      "You are special just as you are. Happy Women's Day.",
      'This Women’s Day, not just praise, but a promise of equality. Best wishes!',
      "May every daughter get to study and every woman get to rise. Happy Women's Day!",
      "What you taught us is in no book. Thank you, and Happy Women's Day.",
      'Never think your dreams are too big. Happy Women’s Day!',
      'Today and every day: your respect, your voice, your choice.',
    ],
    faq: [
      { q: 'महिला दिवस 2027 कब है?', a: 'अंतरराष्ट्रीय महिला दिवस हर साल 8 मार्च को होता है; 2027 में यह सोमवार को है। भारत का राष्ट्रीय महिला दिवस 13 फ़रवरी को, सरोजिनी नायडू की जयंती पर मनाया जाता है।' },
      { q: 'महिला दिवस क्यों मनाया जाता है?', a: 'महिलाओं के काम, अधिकारों और बराबरी की याद में। इसकी शुरुआत कामकाजी महिलाओं के आंदोलनों से हुई; 1911 में पहली बार कई देशों में मनाया गया और संयुक्त राष्ट्र 1975 से इसे मनाता है।' },
      { q: 'ऑफ़िस में महिला दिवस पर क्या संदेश भेजें?', a: 'पेशेवर और सम्मान वाला: किसी के काम, नेतृत्व या मदद की बात करें, रूप-रंग की नहीं। जैसे: "आपकी लीडरशिप से पूरी टीम सीखती है। महिला दिवस की शुभकामनाएँ!"' },
      { q: 'माँ को महिला दिवस पर क्या लिखें?', a: 'किसी एक असली बात के लिए धन्यवाद, जैसे: "माँ, आपने मेरी पढ़ाई के लिए जो छोड़ा, वो मैं कभी नहीं भूलूँगा। हैप्पी विमेंस डे!" साथ में उस दिन घर का कुछ काम ख़ुद संभाल लें।' },
      COPY_HI,
    ],
  },
];

export const WISHES_MAR_I18N = {
  en: {
    'happy-holi': {
      name: 'Happy Holi 2027', greet: 'a very Happy and colourful Holi',
      intro: 'Holi 2027 is on Monday, 22 March, with Holika Dahan on the evening before, Sunday 21 March. Here are 40+ original Holi wishes in Hindi and English: for family, friends, your husband or wife, the office and customers, plus short statuses.',
      about: [
        'Holi is the festival of colours and of making up. On the evening of Phalgun Purnima, Holika Dahan recalls the story of the devotee Prahlad: evil burns and faith survives. The next morning people smear gulal on each other, share gujiya and thandai, forget old quarrels and hug.',
        'Every region plays it differently: the Lathmar Holi of Barsana and Nandgaon a few days before, flower Holi in Mathura-Vrindavan, Dol Jatra in Bengal and Basanta Utsav at Shantiniketan, and Hola Mohalla in Punjab the day after Holi. A line about your own region makes a message feel personal.',
        'Play safe: choose dry gulal or natural colours, put oil on your face and hair first, protect your eyes and never force colour on someone who says no. Save water, keep colours away from animals, and never drive after bhang or drinks.',
        'The best time to send a wish is Holi morning, or Holika Dahan evening for those far away. Respectful messages suit elders, playful ones suit friends, and short, simple ones suit the office.',
      ],
      moreWishes: ['May your Holi be bright, safe and full of laughter.', 'Here’s to colours on our faces and none in our hearts but love. Happy Holi!'],
      faq: [
        { q: 'When is Holi 2027?', a: 'Holi, the day of colours, is on Monday, 22 March 2027, and Holika Dahan on the evening before, Sunday 21 March. Tithi-based festivals can differ by a day between cities, so check your local panchang too.' },
        { q: 'What message should I send on Holi?', a: 'A short, colourful one works best, such as: “May the colours of Holi fill your life with joy. Happy Holi!” Above are separate messages for family, friends, your partner and the office.' },
        { q: 'How do I play Holi safely?', a: 'Use dry gulal or natural colours, oil your face and hair first, protect your eyes, never force colour on anyone, keep colours away from animals and never drive after bhang or drinks.' },
        { q: 'Why is Holika Dahan done?', a: 'In memory of the story of Prahlad: Holika burned in the fire and Prahlad was saved. It stands for the victory of faith and good over evil.' },
        COPY.en,
      ],
    },
    'eid-mubarak': {
      name: 'Eid Mubarak 2027 (Eid ul-Fitr)', greet: 'a blessed Eid ul-Fitr',
      intro: 'Eid ul-Fitr 2027 is expected in India on about 10 or 11 March; the exact day is fixed when the moon is seen on the evening of the 29th fast. Here are 40+ original Eid wishes in Hindi and English: for parents and family, friends, the office and neighbours, messages with a dua, and short statuses.',
      about: [
        'Eid ul-Fitr is a day of thanks and joy after the Ramzan fasts. The night the Shawwal moon is seen is “Chand Raat”: markets stay open late, hands get mehendi and homes get ready to cook sewaiyan. In the morning people wear new or clean clothes and offer the Eid prayer at the Eidgah or masjid.',
        'Fitra (Sadaqat-ul-Fitr) is given before the Eid prayer so that people in need can celebrate too. The amount is fixed each year from the price of wheat or other grain; ask your masjid or aalim. Elders give Eidi to children, and sheer khurma and sewaiyan go from house to house.',
        'The usual reply to “Eid Mubarak” is “Khair Mubarak” or “Eid Mubarak to you too”. If you do not celebrate Eid but want to greet a friend or colleague, a simple “Eid Mubarak! May your home be full of joy and blessings” is enough; such messages are in their own section below.',
        'Send your message on Chand Raat or on Eid morning after the prayer. Prayerful messages suit elders, warm ones suit friends and short, respectful ones suit the office.',
      ],
      moreWishes: ['May this Eid bring peace to your heart and light to your home. Eid Mubarak!', 'Sending you sewaiyan-sweet wishes this Eid. Khush raho!'],
      faq: [
        { q: 'When is Eid ul-Fitr 2027?', a: 'In India on about 10 or 11 March 2027. Eid depends on the sighting of the Shawwal moon, so the day is fixed the evening before; follow your masjid or the local Ruet-e-Hilal committee.' },
        { q: 'What is the reply to Eid Mubarak?', a: '“Khair Mubarak” or “Eid Mubarak to you too”. You can add a short dua, such as “May Allah keep you happy too.”' },
        { q: 'When should fitra be given?', a: 'Before the Eid prayer, so that people in need can celebrate too. The amount is fixed each year from grain prices; ask your masjid or aalim.' },
        { q: 'What can people who do not celebrate Eid send?', a: 'A simple, warm message, such as “Eid Mubarak! May your home be full of joy and blessings.” The friends and office sections above have such messages.' },
        COPY.en,
      ],
    },
    'happy-womens-day': {
      name: "Happy Women's Day 2027", greet: "a Happy International Women's Day",
      intro: "International Women's Day is on 8 March every year; in 2027 it falls on a Monday. Here are 40+ original Women's Day wishes in Hindi and English: for your mother, wife, sister or daughter, colleagues and teachers, and short statuses. Every message pairs praise with a word about equality.",
      about: [
        "Women's Day grew out of working women's movements in the early twentieth century; it was first marked in several European countries in 1911. The United Nations has celebrated 8 March as International Women's Day since 1975. India's National Women's Day is 13 February, the birth anniversary of Sarojini Naidu.",
        'A thank-you for something real does more than big words like “you are a goddess”: the sacrifice a mother made, the courage a sister showed, the responsibility a colleague carried. Add a promise of equality to the praise, such as sharing the housework.',
        "At the office keep Women's Day messages professional: talk about work and leadership, never looks. In schools children make cards for their mothers and teachers on this day; there are simple lines for them below.",
        "For a Women's Day speech, use three parts: the history of the day (1911, 1975), one true story of a woman around you, and one concrete point for the future, such as girls' education or equality in housework.",
      ],
      moreWishes: ['To the women who raised us, taught us and lead us — thank you. Happy Women’s Day!', 'Equal chances, equal respect, equal voice — today and every day.'],
      faq: [
        { q: "When is Women's Day 2027?", a: "International Women's Day is on 8 March every year; in 2027 it is a Monday. India's National Women's Day is on 13 February, Sarojini Naidu's birth anniversary." },
        { q: "Why is Women's Day celebrated?", a: "To mark women's work, rights and equality. It began with working women's movements, was first marked in several countries in 1911, and the United Nations has celebrated it since 1975." },
        { q: "What should I send colleagues on Women's Day?", a: 'Something professional and respectful about their work, leadership or help, never their looks. For example: “The whole team learns from your leadership. Happy Women’s Day!”' },
        { q: "What should I write to my mother on Women's Day?", a: 'Thank her for one real thing, such as: “Maa, I will never forget what you gave up for my studies. Happy Women’s Day!” And take over some housework that day.' },
        COPY.en,
      ],
    },
  },
  hinglish: {
    'happy-holi': {
      name: 'Happy Holi 2027 Wishes', greet: 'Holi ki rang-bhari shubhkamnayein',
      intro: 'Holi 2027 Somvaar, 22 March ko hai, aur Holika Dahan ek shaam pehle, Ravivaar 21 March ko. Yahan Holi ki 40+ nayi wishes hain: parivaar, doston, pati-patni, office aur customers ke liye, aur chhote status. Har message Hindi aur English dono mein hai.',
      about: [
        'Holi rangon aur mel-milaap ka tyohaar hai. Phalgun Purnima ki shaam Holika Dahan hota hai, jo Bhakt Prahlad ki katha se juda hai. Agli subah log ek-doosre ko gulaal lagate hain, gujiya aur thandai baant-te hain aur purane gile-shikwe bhoolkar gale milte hain.',
        'Har ilaake ki Holi alag hai: Barsana-Nandgaon ki Lathmar Holi kuch din pehle, Mathura-Vrindavan mein phoolon ki Holi, Bengal mein Dol Jatra aur Shantiniketan ka Basanta Utsav, aur Punjab mein agle din Hola Mohalla.',
        'Rang khelo, par dhyaan se: sookha gulaal ya natural rang lo, chehre aur baalon par pehle tel lagao, aankhon ko bachao, aur jo rang na lagwana chahe us par zabardasti mat karo. Nashe mein gaadi bilkul mat chalao.',
        'Wish bhejne ka sabse achha time Holi ki subah hai, ya door rehne walon ko Holika Dahan ki shaam.',
      ],
      wishes: ['Holi ke rang aapki zindagi mein khushiyon ke rang bhar dein. Happy Holi!', 'Gulaal ki khushboo, gujiya ki mithaas aur apno ka saath — mubarak ho Holi!', 'Is Holi saare gile-shikwe dhul jaayein aur rishton mein naya rang chadh jaaye.', 'Rang chahe jitne hon, sabse pakka rang pyaar ka hai. Happy Holi!', 'Bura na maano, Holi hai! Saal bhar aise hi hanste-muskurate raho.', 'Is Holi sehat, safalta aur sukoon ke rang aapke ghar aayein.'],
      faq: [
        { q: 'Holi 2027 kab hai?', a: 'Somvaar, 22 March 2027 ko rangon wali Holi hai, aur Holika Dahan ek shaam pehle, Ravivaar 21 March 2027 ko.' },
        { q: 'Holi par kya message bhejein?', a: 'Chhota aur rangeen message achha rehta hai, jaise: "Holi ke rang aapki zindagi mein khushiyon ke rang bhar dein. Happy Holi!"' },
        { q: 'Holi safe kaise khelein?', a: 'Sookha gulaal ya natural rang lein, pehle tel lagayein, aankhon ko bachayein, kisi par zabardasti rang na daalein aur nashe mein gaadi na chalayein.' },
        { q: 'Holika Dahan kyun kiya jaata hai?', a: 'Bhakt Prahlad ki katha ki yaad mein: Holika aag mein jal gayi aur Prahlad bach gaye. Ye burai par achhai ki jeet ka prateek hai.' },
        COPY.hinglish,
      ],
    },
    'eid-mubarak': {
      name: 'Eid Mubarak 2027 Wishes (Eid ul-Fitr)', greet: 'Eid ul-Fitr ki dili mubarakbaad',
      intro: 'Eid ul-Fitr 2027 India mein lagbhag 10 ya 11 March ko hogi; pakki tareekh Ramzan ke 29ve roze ki shaam chaand dikhne par tay hogi. Yahan Eid ki 40+ nayi mubarakbaad hain: Ammi-Abbu aur parivaar, doston, office aur padosiyon ke liye, dua wale messages aur chhote status.',
      about: [
        'Eid ul-Fitr Ramzan ke rozon ke baad shukriya aur khushi ka din hai. Shawwal ka chaand dikhne wali raat "Chaand Raat" kehlati hai: bazaar der tak khule rehte hain, mehendi lagti hai aur sewaiyan banne ki taiyari hoti hai. Subah log Eidgah ya masjid mein Eid ki namaz padhte hain.',
        'Eid ki namaz se pehle fitra (Sadaqa-e-Fitr) dena zaroori maana jaata hai, taaki zarooratmand bhi Eid mana sakein. Bade bachchon ko Eidi dete hain, aur ghar-ghar sheer khurma aur sewaiyan bantti hain.',
        'Eid Mubarak ka jawaab aam taur par "Khair Mubarak" hota hai. Agar aap Eid nahi manate par kisi dost ko mubarakbaad dena chahte hain, to ek saada "Eid Mubarak! Aapke ghar khushiyan aur barkat rahe" kaafi hai.',
        'Message Chaand Raat ko ya Eid ki subah namaz ke baad bhejein.',
      ],
      wishes: ['Eid Mubarak! Allah aapke ghar ko khushiyon, sehat aur barkat se bhar de.', 'Rozon ki mehnat qubool ho aur Eid ki khushiyan hamesha bani rahein. Eid Mubarak!', 'Chaand Mubarak, Eid Mubarak! Aapki har nek dua poori ho.', 'Sewaiyon ki mithaas aur apno ka saath — Eid ul-Fitr ki dili mubarakbaad.', 'Is Eid har dil mein mohabbat ho aur har ghar mein sukoon. Eid Mubarak!', 'Allah humein har saal aise hi milkar Eid manane ki taufeeq de. Aameen.'],
      faq: [
        { q: 'Eid ul-Fitr 2027 kab hai?', a: 'India mein lagbhag 10 ya 11 March 2027 ko. Eid Shawwal ka chaand dikhne par hoti hai, isliye pakki tareekh ek shaam pehle tay hoti hai.' },
        { q: 'Eid Mubarak ka jawaab kya dein?', a: '"Khair Mubarak" ya "Aapko bhi Eid Mubarak". Chahein to ek chhoti dua jod dein.' },
        { q: 'Fitra kab dena chahiye?', a: 'Eid ki namaz se pehle. Rakam har saal anaaj ke daam se tay hoti hai; apni masjid ya aalim se poochhein.' },
        { q: 'Jo Eid nahi manate, woh kya message bhejein?', a: 'Ek saada aur garmjoshi wala message, jaise "Eid Mubarak! Aapke ghar khushiyan aur barkat rahe."' },
        COPY.hinglish,
      ],
    },
    'happy-womens-day': {
      name: "Happy Women's Day 2027 Wishes", greet: "International Women's Day ki shubhkamnayein",
      intro: "International Women's Day har saal 8 March ko manaya jaata hai; 2027 mein ye Somvaar ko hai. Yahan Women's Day ki 40+ nayi wishes hain: maa, patni, behen-beti, office ki saathi aur teacher ke liye, aur chhote status.",
      about: [
        "Women's Day ki shuruaat beesvi sadi ki shuruaat mein kaamkaaji mahilaon ke andolanon se hui; 1911 mein kai European deshon mein pehli baar manaya gaya. UN 1975 se 8 March ko International Women's Day manata hai. India mein 13 February, Sarojini Naidu ki jayanti, National Women's Day hai.",
        'Achhe message mein badi-badi baaton se zyada asar kisi asli kaam ke liye dhanyavaad ka hota hai: maa ka tyaag, behen ki himmat, saathi ki zimmedari. Taareef ke saath barabari ka vaada bhi jodein, jaise ghar ke kaam mein barabar haath bataana.',
        'Office mein message professional rakhein: kaam aur leadership ki baat karein, roop-rang ki nahi.',
      ],
      wishes: ["Happy Women's Day! Aapki himmat aur mehnat hum sabki prerna hai.", "Jo ghar, kaam aur sapne — sab ek saath sambhaalti hain, un sabko salaam. Happy Women's Day!", "Is Women's Day bas taareef nahi, barabari ka vaada bhi.", "Har beti ko padhne ka, har mahila ko aage badhne ka poora mauka mile.", "Aapne jo sikhaya, woh kisi kitaab mein nahi tha. Dhanyavaad, aur Happy Women's Day.", 'Aaj aur har din — aapka samman, aapki awaaz, aapki pasand.'],
      faq: [
        { q: "Women's Day 2027 kab hai?", a: "International Women's Day har saal 8 March ko hota hai; 2027 mein ye Somvaar ko hai. India ka National Women's Day 13 February ko hai." },
        { q: "Women's Day kyun manaya jaata hai?", a: "Mahilaon ke kaam, adhikaar aur barabari ki yaad mein. 1911 mein pehli baar kai deshon mein manaya gaya aur UN 1975 se ise manata hai." },
        { q: "Office mein Women's Day par kya message bhejein?", a: 'Professional aur samman wala: kaam, leadership ya madad ki baat karein, roop-rang ki nahi.' },
        { q: "Maa ko Women's Day par kya likhein?", a: 'Kisi ek asli baat ke liye dhanyavaad, aur us din ghar ka kuch kaam khud sambhaal lein.' },
        COPY.hinglish,
      ],
    },
  },
  bn: {
    'happy-holi': {
      name: 'হোলি ২০২৭-এর শুভেচ্ছা', greet: 'রঙিন হোলির শুভেচ্ছা',
      intro: 'হোলি ২০২৭ সোমবার, ২২ মার্চ, আর হোলিকা দহন আগের সন্ধ্যায়, রবিবার ২১ মার্চ। বাংলায় দোলযাত্রা ফাল্গুনী পূর্ণিমায়। এখানে হোলির ৪০+ নতুন শুভেচ্ছা আছে: পরিবার, বন্ধু, স্বামী-স্ত্রী, অফিস আর গ্রাহকদের জন্য, আর ছোট স্ট্যাটাস। প্রতিটি বার্তা হিন্দি আর English-এ।',
      about: [
        'হোলি রঙ আর মিলনের উৎসব। ফাল্গুনী পূর্ণিমার সন্ধ্যায় হোলিকা দহন, ভক্ত প্রহ্লাদের কাহিনির স্মরণে। বাংলায় এই সময় দোলযাত্রা: রাধা-কৃষ্ণের দোল, আবির আর শান্তিনিকেতনের বসন্ত উৎসব।',
        'প্রতিটি অঞ্চলের হোলি আলাদা: বরসানা-নন্দগাঁওয়ের লাঠমার হোলি কয়েক দিন আগে, মথুরা-বৃন্দাবনে ফুলের হোলি, আর পাঞ্জাবে হোলির পরের দিন হোলা মহল্লা।',
        'রঙ খেলুন সাবধানে: শুকনো আবির বা প্রাকৃতিক রঙ নিন, মুখে-চুলে আগে তেল লাগান, চোখ বাঁচান, আর যে রঙ নিতে চায় না তাকে জোর করবেন না। নেশা করে গাড়ি চালাবেন না।',
      ],
      wishes: ['হোলির রঙে তোমার জীবন আনন্দে ভরে উঠুক। শুভ দোলযাত্রা, হ্যাপি হোলি!', 'আবিরের গন্ধ, মিষ্টির স্বাদ আর প্রিয়জনের সঙ্গ — শুভ হোলি!', 'এই হোলিতে পুরনো মান-অভিমান ধুয়ে যাক, সম্পর্কে লাগুক নতুন রঙ।', 'যত রঙই থাক, ভালোবাসার রঙটাই সবচেয়ে পাকা। হ্যাপি হোলি!', 'বসন্তের রঙে তোমার ঘর ভরে উঠুক। শুভ দোল!', 'এই হোলিতে সুস্থতা, সাফল্য আর শান্তির রঙ আসুক তোমার ঘরে।'],
      faq: [
        { q: 'হোলি ২০২৭ কবে?', a: 'রঙের হোলি সোমবার, ২২ মার্চ ২০২৭; হোলিকা দহন আগের সন্ধ্যায়, রবিবার ২১ মার্চ। বাংলায় দোলযাত্রা ফাল্গুনী পূর্ণিমায়; স্থানীয় পঞ্জিকাও দেখে নিন।' },
        { q: 'হোলিতে কী বার্তা পাঠাব?', a: 'ছোট আর রঙিন বার্তা ভালো, যেমন: "হোলির রঙে তোমার জীবন আনন্দে ভরে উঠুক। হ্যাপি হোলি!"' },
        { q: 'নিরাপদে হোলি কীভাবে খেলব?', a: 'শুকনো আবির বা প্রাকৃতিক রঙ, আগে তেল, চোখ সামলে, কাউকে জোর নয়, পশুদের রঙ নয়, আর নেশা করে গাড়ি নয়।' },
        { q: 'হোলিকা দহন কেন হয়?', a: 'ভক্ত প্রহ্লাদের কাহিনির স্মরণে: হোলিকা আগুনে পুড়ে যায় আর প্রহ্লাদ বেঁচে যান। এটা অশুভের ওপর শুভের জয়ের প্রতীক।' },
        COPY.bn,
      ],
    },
    'eid-mubarak': {
      name: 'ঈদ মোবারক ২০২৭ (ঈদ-উল-ফিতর)', greet: 'ঈদ-উল-ফিতরের আন্তরিক শুভেচ্ছা',
      intro: 'ঈদ-উল-ফিতর ২০২৭ ভারতে প্রায় ১০ বা ১১ মার্চ; ঠিক দিন রমজানের ২৯তম রোজার সন্ধ্যায় চাঁদ দেখে ঠিক হবে। এখানে ঈদের ৪০+ নতুন শুভেচ্ছা আছে: আম্মা-আব্বা আর পরিবার, বন্ধু, অফিস আর প্রতিবেশীদের জন্য, দোয়ার বার্তা আর ছোট স্ট্যাটাস।',
      about: [
        'ঈদ-উল-ফিতর রমজানের রোজার পরে কৃতজ্ঞতা আর আনন্দের দিন। শাওয়ালের চাঁদ দেখার রাত "চাঁদ রাত": বাজার দেরি পর্যন্ত খোলা থাকে, মেহেন্দি লাগে আর সেমাই রান্নার প্রস্তুতি চলে। সকালে লোকে ঈদগাহ বা মসজিদে ঈদের নামাজ পড়ে।',
        'ঈদের নামাজের আগে ফিতরা (সদকাতুল ফিতর) দেওয়া জরুরি, যাতে অভাবী মানুষও ঈদ পালন করতে পারে। বড়রা ছোটদের ঈদি দেন, আর বাড়ি বাড়ি সেমাই-শির খুরমা যায়।',
        'ঈদ মোবারকের উত্তর সাধারণত "খায়ের মোবারক"। যাঁরা ঈদ পালন করেন না কিন্তু বন্ধুকে শুভেচ্ছা জানাতে চান, তাঁদের জন্য একটা সাদামাটা "ঈদ মোবারক! আপনার ঘরে আনন্দ আর বরকত থাকুক" যথেষ্ট।',
      ],
      wishes: ['ঈদ মোবারক! আল্লাহ আপনার ঘর আনন্দ, সুস্থতা আর বরকতে ভরিয়ে দিন।', 'রোজার কষ্ট কবুল হোক আর ঈদের খুশি সবসময় থাকুক। ঈদ মোবারক!', 'চাঁদ মোবারক, ঈদ মোবারক! আপনার প্রতিটি নেক দোয়া পূর্ণ হোক।', 'সেমাইয়ের মিষ্টি আর প্রিয়জনের সঙ্গ — ঈদ-উল-ফিতরের আন্তরিক শুভেচ্ছা।', 'এই ঈদে প্রতিটি মনে ভালোবাসা আর প্রতিটি ঘরে শান্তি থাকুক।', 'আল্লাহ আমাদের প্রতি বছর এভাবে একসঙ্গে ঈদ পালনের তৌফিক দিন। আমিন।'],
      faq: [
        { q: 'ঈদ-উল-ফিতর ২০২৭ কবে?', a: 'ভারতে প্রায় ১০ বা ১১ মার্চ ২০২৭। ঈদ শাওয়ালের চাঁদ দেখার ওপর নির্ভর করে, তাই ঠিক দিন আগের সন্ধ্যায় ঠিক হয়।' },
        { q: 'ঈদ মোবারকের উত্তর কী দেব?', a: '"খায়ের মোবারক" বা "আপনাকেও ঈদ মোবারক"। চাইলে একটা ছোট দোয়া যোগ করুন।' },
        { q: 'ফিতরা কখন দিতে হয়?', a: 'ঈদের নামাজের আগে। পরিমাণ প্রতি বছর শস্যের দাম থেকে ঠিক হয়; নিজের মসজিদ বা আলেমকে জিজ্ঞেস করুন।' },
        { q: 'যাঁরা ঈদ পালন করেন না, তাঁরা কী পাঠাবেন?', a: 'একটা সাদামাটা উষ্ণ বার্তা, যেমন "ঈদ মোবারক! আপনার ঘরে আনন্দ আর বরকত থাকুক।"' },
        COPY.bn,
      ],
    },
    'happy-womens-day': {
      name: 'নারী দিবস ২০২৭-এর শুভেচ্ছা', greet: 'আন্তর্জাতিক নারী দিবসের শুভেচ্ছা',
      intro: 'আন্তর্জাতিক নারী দিবস প্রতি বছর ৮ মার্চ; ২০২৭-এ সোমবার। এখানে নারী দিবসের ৪০+ নতুন শুভেচ্ছা আছে: মা, স্ত্রী, বোন-মেয়ে, অফিসের সহকর্মী আর শিক্ষিকার জন্য, আর ছোট স্ট্যাটাস।',
      about: [
        'নারী দিবসের শুরু বিশ শতকের গোড়ায় শ্রমজীবী নারীদের আন্দোলন থেকে; ১৯১১ সালে কয়েকটি ইউরোপীয় দেশে প্রথম পালিত হয়। রাষ্ট্রসংঘ ১৯৭৫ থেকে ৮ মার্চকে আন্তর্জাতিক নারী দিবস হিসেবে পালন করে। ভারতে ১৩ ফেব্রুয়ারি, সরোজিনী নাইডুর জন্মদিন, জাতীয় নারী দিবস।',
        'বড় বড় কথার চেয়ে কোনো সত্যিকারের কাজের জন্য ধন্যবাদ বেশি ছুঁয়ে যায়: মায়ের ত্যাগ, বোনের সাহস, সহকর্মীর দায়িত্ব। প্রশংসার সঙ্গে সমতার প্রতিশ্রুতিও দিন, যেমন ঘরের কাজ সমানভাবে ভাগ করা।',
        'অফিসে বার্তা পেশাদার রাখুন: কাজ আর নেতৃত্বের কথা বলুন, চেহারার নয়।',
      ],
      wishes: ['নারী দিবসের শুভেচ্ছা! তোমার সাহস আর পরিশ্রম আমাদের সবার প্রেরণা।', 'যাঁরা ঘর, কাজ আর স্বপ্ন — সব একসঙ্গে সামলান, তাঁদের সবাইকে সেলাম।', 'এই নারী দিবসে শুধু প্রশংসা নয়, সমতার প্রতিশ্রুতিও।', 'প্রতিটি মেয়ে পড়ার আর প্রতিটি নারী এগিয়ে যাওয়ার পুরো সুযোগ পাক।', 'তুমি যা শিখিয়েছ, তা কোনো বইয়ে নেই। ধন্যবাদ, আর শুভ নারী দিবস।', 'আজ আর প্রতিদিন — তোমার সম্মান, তোমার কণ্ঠ, তোমার পছন্দ।'],
      faq: [
        { q: 'নারী দিবস ২০২৭ কবে?', a: 'আন্তর্জাতিক নারী দিবস প্রতি বছর ৮ মার্চ; ২০২৭-এ সোমবার। ভারতের জাতীয় নারী দিবস ১৩ ফেব্রুয়ারি।' },
        { q: 'নারী দিবস কেন পালন করা হয়?', a: 'নারীর কাজ, অধিকার আর সমতার কথা মনে করাতে। ১৯১১-তে প্রথম কয়েকটি দেশে পালিত হয়, আর রাষ্ট্রসংঘ ১৯৭৫ থেকে পালন করে।' },
        { q: 'অফিসে নারী দিবসে কী বার্তা পাঠাব?', a: 'পেশাদার আর সম্মানের: কাজ, নেতৃত্ব বা সাহায্যের কথা বলুন, চেহারার নয়।' },
        { q: 'মাকে নারী দিবসে কী লিখব?', a: 'কোনো একটা সত্যিকারের কারণের জন্য ধন্যবাদ, আর সেদিন ঘরের কিছু কাজ নিজে সামলে নিন।' },
        COPY.bn,
      ],
    },
  },
};

const FAM = H('👨‍👩‍👧 परिवार और माँ-पापा के लिए', '👨‍👩‍👧 For family and parents', '👨‍👩‍👧 Family aur Mummy-Papa ke liye', '👨‍👩‍👧 পরিবার আর মা-বাবার জন্য');
const FAM_I = H('👨‍👩‍👧 परिवार और अम्मी-अब्बू के लिए', '👨‍👩‍👧 For family and parents', '👨‍👩‍👧 Parivaar aur Ammi-Abbu ke liye', '👨‍👩‍👧 পরিবার আর আম্মা-আব্বার জন্য');
const FRI = H('🤝 दोस्तों के लिए', '🤝 For friends', '🤝 Doston ke liye', '🤝 বন্ধুদের জন্য');
const LOVE = H('💑 पति-पत्नी और जीवनसाथी के लिए', '💑 For your husband, wife or partner', '💑 Pati-patni aur jeevansaathi ke liye', '💑 স্বামী-স্ত্রী আর জীবনসঙ্গীর জন্য');
const OFF = H('💼 ऑफ़िस, बॉस और ग्राहकों के लिए', '💼 For office, boss and customers', '💼 Office, boss aur customers ke liye', '💼 অফিস, বস আর গ্রাহকদের জন্য');
const DUA = H('🤲 दुआ वाले संदेश', '🤲 Messages with a dua', '🤲 Dua wale messages', '🤲 দোয়ার বার্তা');
const MOM = H('👩 माँ के लिए', '👩 For your mother', '👩 Maa ke liye', '👩 মায়ের জন্য');
const FAMW = H('💞 पत्नी, बहन और बेटी के लिए', '💞 For your wife, sister or daughter', '💞 Patni, behen aur beti ke liye', '💞 স্ত্রী, বোন আর মেয়ের জন্য');
const WORK = H('💼 ऑफ़िस की साथी और टीचर के लिए', '💼 For colleagues and teachers', '💼 Office ki saathi aur teacher ke liye', '💼 সহকর্মী আর শিক্ষিকার জন্য');
const SHORT = H('✨ छोटी शुभकामनाएँ (स्टेटस)', '✨ Short wishes (status)', '✨ Chhoti wishes (status)', '✨ ছোট শুভেচ্ছা (স্ট্যাটাস)');

export const PAIRS_MAR = {
  'happy-holi': [
    ['family', FAM, [
      ['माँ-पापा, आपकी बनाई गुझिया के बिना होली अधूरी है। हैप्पी होली, ढेर सारा प्यार!', 'Mummy-Papa, Holi is incomplete without your gujiya. Happy Holi, lots of love!'],
      ['दादा-दादी को होली का पहला गुलाल, और उनका आशीर्वाद हम सबके लिए। होली मुबारक!', 'The first gulal of Holi for Dada-Dadi, and their blessings for all of us. Happy Holi!'],
      ['पूरा परिवार एक आँगन में, हाथों में रंग — इससे अच्छी होली क्या होगी!', 'The whole family in one courtyard, colour in every hand — what better Holi could there be!'],
      ['परदेस में बैठे भाई-बहनों को भी घर की होली का रंग भेज रहे हैं। जल्दी घर आना!', 'Sending the colours of home to our family far away. Come home soon!'],
      ['बच्चो, पिचकारी चलाओ पर किसी की आँख में रंग मत डालना। हैप्पी होली!', 'Kids, fire your pichkari but never into anyone’s eyes. Happy Holi!'],
      ['हमारे घर पर हमेशा ऐसे ही ख़ुशियों के रंग बरसते रहें। होली की शुभकामनाएँ।', 'May colours of joy keep raining on our home like this. Holi wishes.'],
      ['होलिका की आग में सारी चिंताएँ जलें, और नया साल सेहत से भरा हो।', 'May every worry burn in the Holika fire, and the year ahead be full of health.'],
    ]],
    ['friends', FRI, [
      ['भाई, इस बार रंग से बचना मुश्किल है — मैं पक्के रंग के साथ आ रहा हूँ! हैप्पी होली 😄', 'Bro, no escaping colour this time — I’m coming with the strong stuff! Happy Holi 😄'],
      ['दोस्ती का रंग सबसे पक्का है — न धुलता है, न उतरता है। होली मुबारक!', 'Friendship is the strongest colour — it never washes off. Happy Holi!'],
      ['ठंडाई मेरी तरफ़ से, गुझिया तेरी तरफ़ से। मिलते हैं गली में!', 'Thandai from me, gujiya from you. See you in the lane!'],
      ['पिछले साल का रंग अभी तक याद है; इस साल बदला लूँगा! हैप्पी होली, यार।', 'I still remember last year’s colour; this year it’s payback! Happy Holi, buddy.'],
      ['रंग, गाने और हँसी — बस तू आ जा, बाक़ी सब तैयार है।', 'Colours, songs and laughter — just come over, everything else is ready.'],
      ['जो दोस्त दूर हैं, उन्हें वीडियो कॉल पर गुलाल भेज रहे हैं। होली मुबारक!', 'Sending gulal over video call to friends far away. Happy Holi!'],
      ['बुरा न मानो, होली है — पर सच में बुरा लगे तो बता देना, हम रंग धो देंगे।', 'Bura na mano, Holi hai — but if you truly mind, tell us and we’ll wash it off.'],
    ]],
    ['love', LOVE, [
      ['तुम्हारे गालों पर पहला गुलाल मेरा होगा — हर साल की तरह। हैप्पी होली, जान!', 'The first gulal on your cheeks will be mine — like every year. Happy Holi, love!'],
      ['ज़िंदगी के सारे रंग तुम्हारे साथ ही अच्छे लगते हैं। होली मुबारक।', 'All the colours of life look better with you. Happy Holi.'],
      ['इस होली भी वही वादा: रंग चाहे कोई भी हो, साथ हमेशा पक्का।', 'The same promise this Holi: whatever the colour, our bond stays fast.'],
      ['तुम्हारी हँसी इस होली का सबसे सुंदर रंग है।', 'Your laughter is the most beautiful colour of this Holi.'],
      ['हमारी पहली होली याद है? हर होली उससे और ख़ास हो। हैप्पी होली!', 'Remember our first Holi? May every Holi be more special than that. Happy Holi!'],
      ['गुलाल का गुलाबी, प्यार का लाल और साथ का सुनहरा — हैप्पी होली, मेरी जान।', 'Pink of gulal, red of love and gold of togetherness — Happy Holi, my love.'],
      ['रसोई में गुझिया साथ बनाएँगे, फिर रंग साथ खेलेंगे। हैप्पी होली!', 'We’ll make gujiya together in the kitchen, then play colour together. Happy Holi!'],
    ]],
    ['office', OFF, [
      ['आपको और आपके परिवार को होली की हार्दिक शुभकामनाएँ। सुरक्षित और ख़ुश रहें।', 'Warm Holi wishes to you and your family. Stay safe and happy.'],
      ['पूरी टीम को होली मुबारक! आने वाला क्वार्टर भी इतना ही रंगीन हो।', 'Happy Holi to the whole team! May the coming quarter be just as colourful.'],
      ['सर/मैडम, होली की शुभकामनाएँ। आपका साल ख़ुशियों और सफलता से भरा रहे।', 'Sir/Ma’am, Holi wishes. May your year be full of joy and success.'],
      ['हमारे सभी ग्राहकों को होली की शुभकामनाएँ। आपके भरोसे का शुक्रिया!', 'Holi wishes to all our customers. Thank you for your trust!'],
      ['रंगों का यह त्योहार हमारी टीम में नई ऊर्जा भर दे। हैप्पी होली!', 'May this festival of colours fill our team with fresh energy. Happy Holi!'],
      ['होली की छुट्टी अच्छे से मनाइए; सोमवार को नए रंग के साथ मिलते हैं।', 'Enjoy the Holi break; see you back with fresh colours.'],
      ['इस होली सेहत, ख़ुशी और तरक़्क़ी आपके घर आए। शुभकामनाएँ।', 'May health, happiness and progress reach your home this Holi. Best wishes.'],
    ]],
    ['short', SHORT, [
      ['हैप्पी होली! 🎨', 'Happy Holi! 🎨'],
      ['बुरा न मानो, होली है! 😄', 'Bura na mano, Holi hai! 😄'],
      ['रंग बरसे! 🌈', 'Let the colours rain! 🌈'],
      ['गुलाल, गुझिया और गले मिलना। 💛', 'Gulal, gujiya and hugs. 💛'],
      ['सुरक्षित होली, ख़ुश होली। 🌸', 'Safe Holi, happy Holi. 🌸'],
      ['होली मुबारक! ✨', 'Holi Mubarak! ✨'],
    ]],
  ],
  'eid-mubarak': [
    ['family', FAM_I, [
      ['अम्मी-अब्बू, ईद मुबारक! आपकी दुआओं से ही हमारी हर ईद रोशन है।', 'Ammi and Abbu, Eid Mubarak! Every Eid of ours shines because of your duas.'],
      ['सुबह की नमाज़, फिर अम्मी की सेवइयाँ — यही हमारी असली ईद है।', 'The morning prayer, then Ammi’s sewaiyan — that is our real Eid.'],
      ['नानी-दादी को ईद की सलाम, और इस बार की ईदी का इंतज़ार! 😄', 'Eid salaam to Nani and Dadi — and waiting for this year’s Eidi! 😄'],
      ['जो घर वाले दूर हैं, आज उनकी कमी सबसे ज़्यादा महसूस हो रही है। ईद मुबारक, जल्दी मिलेंगे।', 'We miss our family far away most of all today. Eid Mubarak, see you soon.'],
      ['अल्लाह हमारे घर में ऐसे ही प्यार और बरकत बनाए रखे। आमीन।', 'May Allah keep love and barakah in our home just like this. Ameen.'],
      ['बच्चो, ईदी मिलेगी, पर पहले सबको सलाम और गले मिलना!', 'Kids, Eidi is coming, but first salaam and hugs for everyone!'],
      ['पूरा परिवार एक दस्तरख़्वान पर — इससे बड़ी ईद की ख़ुशी क्या होगी।', 'The whole family around one dastarkhwan — what greater joy of Eid could there be.'],
    ]],
    ['friends', FRI, [
      ['भाई, ईद मुबारक! शीर ख़ुरमा तैयार है, बस तू आ जा।', 'Brother, Eid Mubarak! The sheer khurma is ready, just come over.'],
      ['दोस्त, अल्लाह तुम्हारी हर मुराद पूरी करे। ईद की ढेरों मुबारकबाद।', 'Friend, may Allah fulfil every wish of yours. Many Eid greetings.'],
      ['ईद मुबारक, यार! आज बिरयानी तेरे घर, कल सेवइयाँ मेरे घर।', 'Eid Mubarak, buddy! Biryani at your place today, sewaiyan at mine tomorrow.'],
      ['तुम्हारी ईद ख़ुशियों से और तुम्हारा साल कामयाबी से भरा रहे।', 'May your Eid be full of joy and your year full of success.'],
      ['ईद मुबारक! तुम ईद मनाओ और हम तुम्हारे साथ मनाएँगे — यही तो दोस्ती है।', 'Eid Mubarak! You celebrate Eid and we celebrate with you — that is friendship.'],
      ['चाँद रात की मेहंदी और सुबह की नमाज़ — दोनों की मुबारकबाद, दोस्त।', 'Chand Raat mehendi and the morning prayer — greetings for both, friend.'],
      ['रमज़ान भर तुम्हारे सब्र को सलाम। अब ईद की पूरी ख़ुशी लो!', 'A salute to your patience all through Ramzan. Now enjoy every bit of Eid!'],
    ]],
    ['office', OFF, [
      ['आपको और आपके परिवार को ईद-उल-फ़ित्र की हार्दिक मुबारकबाद।', 'Warm Eid ul-Fitr greetings to you and your family.'],
      ['पूरी टीम की ओर से ईद मुबारक! आपके घर ख़ुशियाँ और बरकत रहे।', 'Eid Mubarak from the whole team! May your home be full of joy and blessings.'],
      ['सर/मैडम, ईद मुबारक। अल्लाह आपको सेहत और कामयाबी दे।', 'Sir/Ma’am, Eid Mubarak. May Allah bless you with health and success.'],
      ['हमारे सभी ग्राहकों को ईद की मुबारकबाद। आपके भरोसे का शुक्रिया।', 'Eid greetings to all our customers. Thank you for your trust.'],
      ['रोज़ों के बीच भी आपने काम पूरी लगन से किया — सलाम। ईद मुबारक!', 'You kept working with full dedication through the fasts — respect. Eid Mubarak!'],
      ['ईद की छुट्टी परिवार के साथ अच्छे से मनाइए। ईद मुबारक!', 'Enjoy the Eid break with your family. Eid Mubarak!'],
      ['ईद मुबारक! इस मौक़े पर आपको और आपके अपनों को ढेर सारी शुभकामनाएँ।', 'Eid Mubarak! Many good wishes to you and your loved ones on this occasion.'],
    ]],
    ['dua', DUA, [
      ['या अल्लाह, हमारे रोज़े, नमाज़ें और दुआएँ क़ुबूल फ़रमा। ईद मुबारक।', 'O Allah, accept our fasts, prayers and duas. Eid Mubarak.'],
      ['अल्लाह इस ईद हर भूखे को खाना, हर बीमार को शिफ़ा और हर दिल को सुकून दे। आमीन।', 'May Allah give food to every hungry person, healing to every sick one and peace to every heart this Eid. Ameen.'],
      ['जो ईद अपनों से दूर मना रहे हैं, अल्लाह उन्हें जल्द घर पहुँचाए।', 'May Allah bring home soon those who spend Eid away from their loved ones.'],
      ['अल्लाह हमें अगली ईद भी सेहत और ईमान के साथ देखने की तौफ़ीक़ दे।', 'May Allah let us see the next Eid too, with health and faith.'],
      ['रमज़ान की बरकत साल भर हमारे साथ रहे। आमीन।', 'May the blessings of Ramzan stay with us all year. Ameen.'],
      ['या अल्लाह, हमारे घरों में मोहब्बत, बरकत और सुकून बनाए रख।', 'O Allah, keep love, barakah and peace in our homes.'],
      ['ईद मुबारक! दुआओं में हमें भी याद रखिएगा।', 'Eid Mubarak! Please remember us in your duas.'],
    ]],
    ['short', SHORT, [
      ['ईद मुबारक! 🌙', 'Eid Mubarak! 🌙'],
      ['चाँद मुबारक! ✨', 'Chand Mubarak! ✨'],
      ['सेवइयाँ, ईदी और गले मिलना। 💚', 'Sewaiyan, Eidi and hugs. 💚'],
      ['ख़ुशियाँ और बरकत। 🤲', 'Joy and barakah. 🤲'],
      ['ईद-उल-फ़ित्र मुबारक! 🕌', 'Eid ul-Fitr Mubarak! 🕌'],
      ['ख़ैर मुबारक! 🌙', 'Khair Mubarak! 🌙'],
    ]],
  ],
  'happy-womens-day': [
    ['mother', MOM, [
      ['माँ, आपने अपने सपने हमारे नाम कर दिए। आज आपके सपनों की बारी है। हैप्पी विमेंस डे!', 'Maa, you gave your dreams to us. Today it’s your dreams’ turn. Happy Women’s Day!'],
      ['सुबह सबसे पहले उठना, रात सबसे बाद सोना — माँ, आज आराम आपका, काम हमारा।', 'First to wake, last to sleep — Maa, today the rest is yours and the work is ours.'],
      ['आपने हमें सिखाया कि हिम्मत ज़ोर से नहीं, धैर्य से आती है। शुक्रिया, माँ।', 'You taught us that courage comes from patience, not force. Thank you, Maa.'],
      ['दुनिया की सबसे मज़बूत महिला को, जिसे मैं माँ कहता हूँ — हैप्पी विमेंस डे।', 'To the strongest woman in the world, whom I call Maa — Happy Women’s Day.'],
      ['आपकी हर क़ुर्बानी हमें याद है, माँ। अब बारी हमारी है।', 'We remember every sacrifice of yours, Maa. Now it’s our turn.'],
      ['माँ, आपकी रसोई से ऑफ़िस तक की दौड़ को सलाम। हैप्पी विमेंस डे!', 'Maa, a salute to your run from the kitchen to the office. Happy Women’s Day!'],
      ['आप जैसी बनना मेरा सबसे बड़ा सपना है। महिला दिवस मुबारक, माँ।', 'Becoming like you is my biggest dream. Happy Women’s Day, Maa.'],
    ]],
    ['family', FAMW, [
      ['मेरी जीवनसाथी, घर और करियर दोनों में तुम्हारा हौसला कमाल है। हैप्पी विमेंस डे!', 'My partner, your strength in both home and career is amazing. Happy Women’s Day!'],
      ['दीदी, तुमने हमेशा मेरे लिए लड़ाई लड़ी। आज तुम्हें सलाम।', 'Didi, you always fought for me. Today, a salute to you.'],
      ['बिटिया, तुम्हारे सपनों की कोई सीमा न हो। हम हर क़दम पर साथ हैं।', 'Daughter, may your dreams have no limits. We are with you at every step.'],
      ['बहना, तुम्हारी हँसी घर की रौनक है और तुम्हारी हिम्मत मेरी ताक़त।', 'Sister, your laughter lights up the home and your courage is my strength.'],
      ['आज से घर का काम आधा-आधा — यह वादा सिर्फ़ आज का नहीं, हर दिन का। हैप्पी विमेंस डे!', 'From today the housework is half-half — a promise for every day, not just today. Happy Women’s Day!'],
      ['तुम्हारी पढ़ाई, तुम्हारी नौकरी, तुम्हारी पसंद — हम हमेशा तुम्हारे साथ हैं।', 'Your studies, your job, your choices — we are always with you.'],
      ['मेरी बेटी, तुम जो भी बनो, पूरे दिल से बनो। महिला दिवस की शुभकामनाएँ।', 'My daughter, whatever you become, become it with your whole heart. Women’s Day wishes.'],
    ]],
    ['work', WORK, [
      ['आपकी लीडरशिप से पूरी टीम सीखती है। महिला दिवस की शुभकामनाएँ!', 'The whole team learns from your leadership. Happy Women’s Day!'],
      ['हर डेडलाइन पर आपका शांत रहना हमें भी हिम्मत देता है। हैप्पी विमेंस डे!', 'Your calm at every deadline gives us courage too. Happy Women’s Day!'],
      ['मैडम, आपने हमें सिर्फ़ विषय नहीं, आत्मविश्वास भी पढ़ाया। धन्यवाद!', 'Ma’am, you taught us not just the subject but confidence too. Thank you!'],
      ['हमारी टीम की सभी महिलाओं को सलाम — आप हमारी ताक़त हैं।', 'A salute to all the women in our team — you are our strength.'],
      ['बराबर मौक़े, बराबर सम्मान, बराबर वेतन — यही हमारा वादा। हैप्पी विमेंस डे!', 'Equal chances, equal respect, equal pay — that is our promise. Happy Women’s Day!'],
      ['आपकी मेहनत और ईमानदारी इस दफ़्तर की पहचान है। शुभकामनाएँ!', 'Your hard work and honesty are this office’s identity. Best wishes!'],
      ['सभी महिला ग्राहकों और साथियों को महिला दिवस की हार्दिक शुभकामनाएँ।', 'Warm Women’s Day wishes to all our women customers and colleagues.'],
    ]],
    ['short', SHORT, [
      ['हैप्पी विमेंस डे! 💐', 'Happy Women’s Day! 💐'],
      ['सम्मान, बराबरी, आज़ादी। 💜', 'Respect, equality, freedom. 💜'],
      ['उसकी आवाज़, उसकी पसंद। 🌸', 'Her voice, her choice. 🌸'],
      ['हर दिन महिला दिवस। ✨', 'Every day is Women’s Day. ✨'],
      ['बेटियाँ पढ़ें, आगे बढ़ें। 📚', 'Let daughters study and rise. 📚'],
      ['हौसले को सलाम! 💪', 'A salute to courage! 💪'],
      ['शुक्रिया, हर उस महिला का जिसने हमें आगे बढ़ाया। 🙏', 'Thank you to every woman who helped us grow. 🙏'],
      ['सपने बड़े, हौसले बुलंद। 🌟', 'Big dreams, high spirits. 🌟'],
    ]],
  ],
};

export const TITLES_MAR = {
  'happy-holi': {
    hi: 'हैप्पी होली 2027 की शुभकामनाएँ — 40+ हिंदी और English में (परिवार, दोस्त, पति-पत्नी, स्टेटस) | NextGrade',
    en: 'Happy Holi 2027 Wishes in Hindi and English — 40+ for Family, Friends, Love and Office | NextGrade',
    hinglish: 'Happy Holi 2027 Wishes Hindi English — 40+ Family, Dost, Pati-Patni, Status | NextGrade',
    bn: 'হ্যাপি হোলি ২০২৭ শুভেচ্ছা — ৪০+ হিন্দি আর English-এ (পরিবার, বন্ধু, স্ট্যাটাস) | NextGrade',
  },
  'eid-mubarak': {
    hi: 'ईद मुबारक 2027 — 40+ ईद-उल-फ़ित्र मुबारकबाद हिंदी और English में (दुआ, स्टेटस) | NextGrade',
    en: 'Eid Mubarak 2027 Wishes in Hindi and English — 40+ Eid ul-Fitr Messages, Duas and Status | NextGrade',
    hinglish: 'Eid Mubarak 2027 Wishes Hindi English — 40+ Eid ul-Fitr Messages, Dua, Status | NextGrade',
    bn: 'ঈদ মোবারক ২০২৭ — ৪০+ ঈদ-উল-ফিতরের শুভেচ্ছা হিন্দি আর English-এ | NextGrade',
  },
  'happy-womens-day': {
    hi: 'महिला दिवस 2027 की शुभकामनाएँ — 40+ हिंदी और English में (माँ, पत्नी, ऑफ़िस, स्टेटस) | NextGrade',
    en: "Happy Women's Day 2027 Wishes in Hindi and English — 40+ for Mother, Wife, Colleagues | NextGrade",
    hinglish: "Happy Women's Day 2027 Wishes Hindi English — 40+ Maa, Patni, Office, Status | NextGrade",
    bn: 'নারী দিবস ২০২৭-এর শুভেচ্ছা — ৪০+ হিন্দি আর English-এ (মা, স্ত্রী, অফিস) | NextGrade',
  },
};

export const DESC_MAR = {
  'happy-holi': {
    hi: 'होली 2027 (सोमवार, 22 मार्च; होलिका दहन 21 मार्च) की 40+ शुभकामनाएँ हिंदी और English में — परिवार, दोस्त, पति-पत्नी, ऑफ़िस और स्टेटस, साथ में सुरक्षित होली के टिप्स।',
    en: '40+ Holi 2027 wishes (Monday 22 March; Holika Dahan 21 March) in Hindi and English for family, friends, your partner, the office and status, plus safe Holi tips.',
    hinglish: 'Holi 2027 (Somvaar, 22 March; Holika Dahan 21 March) ki 40+ wishes Hindi aur English mein — family, dost, pati-patni, office aur status.',
    bn: 'হোলি ২০২৭ (সোমবার, ২২ মার্চ; হোলিকা দহন ২১ মার্চ)-এর ৪০+ শুভেচ্ছা হিন্দি আর English-এ — পরিবার, বন্ধু, স্বামী-স্ত্রী, অফিস আর স্ট্যাটাস।',
  },
  'eid-mubarak': {
    hi: 'ईद-उल-फ़ित्र 2027 (लगभग 10–11 मार्च) की 40+ मुबारकबाद हिंदी और English में — अम्मी-अब्बू, दोस्त, ऑफ़िस, दुआ और स्टेटस। ईद मुबारक का जवाब और फ़ित्रा कब दें।',
    en: '40+ Eid ul-Fitr 2027 wishes (about 10–11 March) in Hindi and English for parents, friends, the office, duas and status. How to reply to Eid Mubarak and when to give fitra.',
    hinglish: 'Eid ul-Fitr 2027 (lagbhag 10–11 March) ki 40+ mubarakbaad Hindi aur English mein — Ammi-Abbu, dost, office, dua aur status.',
    bn: 'ঈদ-উল-ফিতর ২০২৭ (প্রায় ১০–১১ মার্চ)-এর ৪০+ শুভেচ্ছা হিন্দি আর English-এ — পরিবার, বন্ধু, অফিস, দোয়া আর স্ট্যাটাস।',
  },
  'happy-womens-day': {
    hi: 'महिला दिवस 2027 (सोमवार, 8 मार्च) की 40+ शुभकामनाएँ हिंदी और English में — माँ, पत्नी, बहन-बेटी, ऑफ़िस की साथी और टीचर के लिए; इतिहास और भाषण टिप्स।',
    en: "40+ Women's Day 2027 wishes (Monday 8 March) in Hindi and English for your mother, wife, sister or daughter, colleagues and teachers; the history and speech tips.",
    hinglish: "Women's Day 2027 (Somvaar, 8 March) ki 40+ wishes Hindi aur English mein — maa, patni, behen-beti, office aur teacher ke liye.",
    bn: 'নারী দিবস ২০২৭ (সোমবার, ৮ মার্চ)-এর ৪০+ শুভেচ্ছা হিন্দি আর English-এ — মা, স্ত্রী, বোন-মেয়ে, সহকর্মী আর শিক্ষিকার জন্য।',
  },
};

export const WISH_LINKS_MAR = {
  'happy-holi': {
    hi: ['होली के लिए और', [['/festivals/holi/', '🎨 होली 2027 कब है'], ['/wishes/punjabi/holi/', '🎨 पंजाबी होली बधाइयाँ'], ['/festivals/maha-shivratri/', '🔱 महाशिवरात्रि'], ['/festivals/ram-navami/', '🏹 राम नवमी']]],
    en: ['More for Holi', [['/festivals/holi/', '🎨 Holi 2027 date'], ['/festivals/maha-shivratri/', '🔱 Maha Shivratri'], ['/festivals/ram-navami/', '🏹 Ram Navami']]],
    hinglish: ['Holi ke liye aur', [['/festivals/holi/', '🎨 Holi 2027 kab hai'], ['/festivals/maha-shivratri/', '🔱 Maha Shivratri'], ['/festivals/ram-navami/', '🏹 Ram Navami']]],
    bn: ['হোলির জন্য আরও', [['/festivals/holi/', '🎨 হোলি ২০২৭ কবে'], ['/festivals/maha-shivratri/', '🔱 মহাশিবরাত্রি'], ['/festivals/ram-navami/', '🏹 রাম নবমী']]],
  },
  'eid-mubarak': {
    hi: ['ईद और रमज़ान के लिए और', [['/festivals/eid-ul-fitr/', '🌙 ईद-उल-फ़ित्र 2027 कब है'], ['/wishes/ramzan-mubarak/', '🌙 रमज़ान मुबारक'], ['/wishes/chand-raat-mubarak/', '🌙 चाँद रात मुबारक'], ['/wishes/alvida-jumma/', '🕌 अलविदा जुम्मा मुबारक'], ['/ramzan/', '🕌 सहरी-इफ़्तार टाइम टेबल'], ['/calculator/zakat/', '🌙 ज़कात कैलकुलेटर']]],
    en: ['More for Eid and Ramadan', [['/festivals/eid-ul-fitr/', '🌙 Eid ul-Fitr 2027 date'], ['/wishes/ramzan-mubarak/', '🌙 Ramadan Mubarak'], ['/wishes/chand-raat-mubarak/', '🌙 Chand Raat Mubarak'], ['/wishes/alvida-jumma/', '🕌 Alvida Jumma Mubarak'], ['/ramzan/', '🕌 Sehri and Iftar time table'], ['/calculator/zakat/', '🌙 Zakat calculator']]],
    hinglish: ['Eid aur Ramzan ke liye aur', [['/festivals/eid-ul-fitr/', '🌙 Eid ul-Fitr 2027 kab hai'], ['/wishes/ramzan-mubarak/', '🌙 Ramzan Mubarak'], ['/wishes/chand-raat-mubarak/', '🌙 Chand Raat Mubarak'], ['/wishes/alvida-jumma/', '🕌 Alvida Jumma Mubarak'], ['/ramzan/', '🕌 Sehri-Iftar time table'], ['/calculator/zakat/', '🌙 Zakat calculator']]],
    bn: ['ঈদ আর রমজানের জন্য আরও', [['/festivals/eid-ul-fitr/', '🌙 ঈদ-উল-ফিতর ২০২৭ কবে'], ['/wishes/ramzan-mubarak/', '🌙 রমজান মোবারক'], ['/wishes/chand-raat-mubarak/', '🌙 চাঁদ রাত মোবারক'], ['/wishes/alvida-jumma/', '🕌 জুমাতুল বিদা মোবারক'], ['/ramzan/', '🕌 সেহরি-ইফতারের সময়সূচি'], ['/calculator/zakat/', '🌙 জাকাত ক্যালকুলেটর']]],
  },
  'happy-womens-day': {
    hi: ['और शुभकामनाएँ', [['/wishes/', '✨ सभी शुभकामनाएँ'], ['/speech/', '🎤 भाषण'], ['/wishes/exam/', '📝 परीक्षा के लिए शुभकामनाएँ']]],
    en: ['More wishes', [['/wishes/', '✨ All wishes'], ['/speech/', '🎤 Speeches'], ['/wishes/exam/', '📝 Exam wishes']]],
    hinglish: ['Aur wishes', [['/wishes/', '✨ Sabhi wishes'], ['/speech/', '🎤 Speech'], ['/wishes/exam/', '📝 Exam wishes']]],
    bn: ['আরও শুভেচ্ছা', [['/wishes/', '✨ সব শুভেচ্ছা'], ['/speech/', '🎤 বক্তৃতা'], ['/wishes/exam/', '📝 পরীক্ষার শুভেচ্ছা']]],
  },
};
