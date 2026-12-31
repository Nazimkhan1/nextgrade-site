/**
 * Festival deep text for February–March 2027 (31 Dec 2026, plan "strengthen 2–3 weeks early"): Vasant Panchami,
 * Maha Shivratri, Holi. hi / en / hinglish; bn pages stay as they are (updatedLang keeps their own date).
 * Same shape as FEST_SEO in src/festival-seo.mjs (merged there). Placeholders {Y} {DATE} {DM} {WD}.
 * Times (checked 31 Dec 2026, Drik Panchang, New Delhi; other cities differ by minutes):
 *  - Vasant Panchami 11 Feb 2027: Saraswati puja muhurat 7:03 AM–12:36 PM; Panchami tithi 3:04 AM 11 Feb – 3:18 AM 12 Feb.
 *  - Maha Shivratri 6 Mar 2027: Nishita kaal 12:07–12:57 AM (night of 6/7 Mar); parana 7 Mar 6:40 AM–1:46 PM.
 *  - Holi 2027: Holika Dahan 21 Mar 6:33–8:55 PM, colours 22 Mar. DoPT OM (16 Jul 2026, src/holidays.mjs): Holi 23 Mar
 *    (gazetted), Holika Dahan 22 Mar (restricted) — the page says both.
 */
const UPD = '2026-12-31';
const BN_KEEP = { bn: '2026-11-15' }; // bn text not changed

export const FEST_SEO_FEB = {};

FEST_SEO_FEB['vasant-panchami'] = {
  updated: UPD, updatedLang: BN_KEEP,
  hi: {
    title: 'वसंत पंचमी {Y} कब है? {DM} — सरस्वती पूजा मुहूर्त, विधि | NextGrade',
    desc: 'वसंत पंचमी {Y} {WD}, {DM} को है। सरस्वती पूजा का मुहूर्त, घर और स्कूल में पूजा की आसान विधि, बच्चों का विद्यारंभ, बंगाल की सरस्वती पूजा और शुभकामनाएँ।',
    top: ['/wishes/happy-vasant-panchami/', '💬 वसंत पंचमी की शुभकामनाएँ — कॉपी करें या WhatsApp पर भेजें'],
    sections: [
      {
        only: '2027-02-11', h: 'सरस्वती पूजा 2027 का मुहूर्त',
        p: [
          'द्रिक पंचांग के अनुसार नई दिल्ली में पंचमी तिथि 11 फ़रवरी 2027 की सुबह 3:04 बजे शुरू होकर 12 फ़रवरी की सुबह 3:18 बजे ख़त्म होगी। सरस्वती पूजा का मुहूर्त 11 फ़रवरी को सुबह 7:03 से दोपहर 12:36 तक है।',
          'पूजा दिन के पहले हिस्से (पूर्वाह्न) में, जब पंचमी तिथि हो, करना अच्छा माना जाता है। दूसरे शहरों में सूर्योदय अलग होने से समय कुछ मिनट आगे-पीछे होगा — जैसे कोलकाता में मुहूर्त सुबह लगभग 6:11 से 11:51 तक है।',
        ],
      },
      {
        h: 'घर या स्कूल में सरस्वती पूजा की आसान विधि',
        p: [
          'सुबह नहाकर साफ़ (हो सके तो पीले) कपड़े पहनें। एक चौकी पर पीला या सफ़ेद कपड़ा बिछाकर माँ सरस्वती की तस्वीर या मूर्ति रखें, और पास में किताबें, कॉपी, पेन और वाद्य यंत्र रखें।',
          'दीपक जलाएँ, माँ को पीले फूल (गेंदा, सरसों के फूल), अक्षत, हल्दी-कुमकुम और पीली मिठाई — जैसे केसरिया चावल या बूँदी — चढ़ाएँ। फिर "या कुन्देन्दुतुषारहारधवला" वाली सरस्वती वंदना पढ़ें और सरस्वती जी की आरती करें।',
          'बहुत जगह इस दिन किताबों को पूजा में रखकर पढ़ाई नहीं की जाती और अगले दिन फिर से शुरू की जाती है। स्कूल-कॉलेज में सुबह प्रार्थना सभा, भाषण, रंगोली और पीले कपड़ों का दिन रखा जाता है।',
        ],
      },
      {
        h: 'विद्यारंभ: बच्चे का पहला अक्षर',
        p: [
          'वसंत पंचमी को पढ़ाई शुरू करने का शुभ दिन माना जाता है। कई परिवार इसी दिन छोटे बच्चे से पहली बार अक्षर लिखवाते हैं — स्लेट, चावल या कॉपी पर "ॐ", "अ" या बच्चे का नाम। बंगाल और ओडिशा में इसे हाते-खड़ी कहते हैं, और दक्षिण भारत में अक्षराभ्यास की परंपरा है।',
          'घर पर करना हो तो बच्चे की उँगली पकड़कर धीरे से एक अक्षर लिखवाएँ, उसे शाबाशी दें और कोई छोटी कहानी या कविता सुनाएँ। मक़सद बस इतना है कि बच्चे के मन में पढ़ाई का पहला अनुभव ख़ुशी वाला हो।',
        ],
      },
      {
        h: 'बंगाल, बिहार और ओडिशा की सरस्वती पूजा',
        p: [
          'पूर्वी भारत में यह दिन सरस्वती पूजा के नाम से बहुत बड़े स्तर पर मनाया जाता है। स्कूल, कॉलेज और मोहल्लों में पंडाल लगते हैं, छात्र मिलकर मूर्ति लाते हैं और अगले दिन विसर्जन होता है।',
          'बंगाल में लड़कियाँ पीली या बसंती साड़ी पहनती हैं, बेर (कुल) का फल पूजा से पहले न खाने की परंपरा है, और खिचड़ी-भोग, लाबड़ा (मिली-जुली सब्ज़ी) और मीठी चटनी का प्रसाद बँटता है।',
        ],
      },
    ],
    links: { h: 'वसंत पंचमी से जुड़े पेज', items: [['/mantra/saraswati-vandana/', '🙏 सरस्वती वंदना — अर्थ सहित'], ['/aarti/saraswati-ji-ki-aarti/', '🪔 सरस्वती जी की आरती'], ['/speech/saraswati-puja/', '🎤 सरस्वती पूजा पर भाषण'], ['/nibandh/vasant-panchami/', '📝 वसंत पंचमी पर निबंध']] },
    faq: [
      { only: '2027-02-11', q: 'सरस्वती पूजा 2027 का शुभ मुहूर्त क्या है?', a: 'द्रिक पंचांग के अनुसार नई दिल्ली में 11 फ़रवरी 2027 को सुबह 7:03 से दोपहर 12:36 तक। पंचमी तिथि 11 फ़रवरी सुबह 3:04 से 12 फ़रवरी सुबह 3:18 तक है।' },
      { q: 'वसंत पंचमी पर क्या करना चाहिए?', a: 'सुबह स्नान करके पीले कपड़े पहनें, माँ सरस्वती की पूजा करें, किताबें और वाद्य यंत्र पूजा में रखें, पीला भोग चढ़ाएँ और सरस्वती वंदना पढ़ें। छोटे बच्चों का विद्यारंभ भी इसी दिन कराया जाता है।' },
      { q: 'वसंत पंचमी और सरस्वती पूजा एक ही दिन है?', a: 'हाँ। माघ शुक्ल पंचमी को उत्तर भारत में वसंत पंचमी और पूर्वी भारत में सरस्वती पूजा या श्री पंचमी कहते हैं — दिन एक ही है।' },
    ],
  },
  en: {
    title: 'Vasant Panchami {Y}: {DM} — Saraswati Puja Muhurat and Vidhi | NextGrade',
    desc: 'Vasant Panchami {Y} is on {WD}, {DM}. Saraswati Puja muhurat, a simple puja at home or school, a child’s first letters (vidyarambh), Saraswati Puja in Bengal, and wishes.',
    top: ['/wishes/happy-vasant-panchami/', '💬 Vasant Panchami wishes — copy or send on WhatsApp'],
    sections: [
      {
        only: '2027-02-11', h: 'Saraswati Puja 2027 muhurat',
        p: [
          'According to Drik Panchang, for New Delhi the Panchami tithi begins at 3:04 AM on 11 February 2027 and ends at 3:18 AM on 12 February. The Saraswati Puja muhurat is 7:03 AM to 12:36 PM on 11 February.',
          'The puja is best done in the first part of the day (purvahna) while Panchami lasts. Sunrise differs by city, so times move by a few minutes — in Kolkata, for example, the muhurat is about 6:11 AM to 11:51 AM.',
        ],
      },
      {
        h: 'A simple Saraswati Puja at home or school',
        p: [
          'Bathe in the morning and wear clean clothes, yellow if you can. Spread a yellow or white cloth on a low table, place a picture or idol of Maa Saraswati, and keep books, notebooks, pens and musical instruments near it.',
          'Light a lamp and offer yellow flowers (marigold, mustard flowers), rice grains, turmeric-kumkum and a yellow sweet such as saffron rice or boondi. Then recite the Saraswati Vandana (“Ya Kundendu Tushara Hara Dhavala”) and do the Saraswati aarti.',
          'In many homes the books stay in the puja for the day and study starts again the next morning. Schools and colleges hold a morning assembly, speeches, rangoli and a yellow dress day.',
        ],
      },
      {
        h: 'Vidyarambh: a child’s first letter',
        p: [
          'Vasant Panchami is seen as a good day to begin learning. Many families have a small child write their first letter on this day — “Om”, “A” or the child’s name, on a slate, on rice or in a notebook. In Bengal and Odisha this is called Hate Khori, and in South India it is Aksharabhyasam.',
          'At home, hold the child’s finger and gently write one letter together, praise them and tell a short story or rhyme. The point is simply that a child’s first taste of learning is a happy one.',
        ],
      },
      {
        h: 'Saraswati Puja in Bengal, Bihar and Odisha',
        p: [
          'In eastern India the day is celebrated in a big way as Saraswati Puja. Schools, colleges and neighbourhoods set up pandals, students bring the idol together and immerse it the next day.',
          'In Bengal girls wear yellow (basanti) saris, many do not eat ber (kul) fruit before the puja, and the prasad is khichuri bhog, labra (mixed vegetables) and a sweet chutney.',
        ],
      },
    ],
    links: { h: 'More for Vasant Panchami', items: [['/mantra/saraswati-vandana/', '🙏 Saraswati Vandana with meaning'], ['/aarti/saraswati-ji-ki-aarti/', '🪔 Saraswati aarti'], ['/speech/saraswati-puja/', '🎤 Speech on Saraswati Puja'], ['/nibandh/vasant-panchami/', '📝 Essay on Vasant Panchami']] },
    faq: [
      { only: '2027-02-11', q: 'What is the Saraswati Puja 2027 muhurat?', a: 'According to Drik Panchang, for New Delhi it is 7:03 AM to 12:36 PM on 11 February 2027. The Panchami tithi runs from 3:04 AM on 11 February to 3:18 AM on 12 February.' },
      { q: 'What should we do on Vasant Panchami?', a: 'Bathe in the morning, wear yellow, worship Maa Saraswati, keep books and instruments in the puja, offer a yellow sweet and recite the Saraswati Vandana. Many families also start a small child’s learning (vidyarambh) on this day.' },
      { q: 'Are Vasant Panchami and Saraswati Puja the same day?', a: 'Yes. Magha Shukla Panchami is called Vasant Panchami in North India and Saraswati Puja or Sri Panchami in eastern India — it is the same day.' },
    ],
  },
  hinglish: {
    title: 'Vasant Panchami {Y} Kab Hai? {DM} — Saraswati Puja Muhurat, Vidhi | NextGrade',
    desc: 'Vasant Panchami {Y} {WD}, {DM} ko hai. Saraswati Puja ka muhurat, ghar aur school mein puja ki aasaan vidhi, bachchon ka vidyarambh, Bengal ki Saraswati Puja aur wishes.',
    top: ['/wishes/happy-vasant-panchami/', '💬 Vasant Panchami ki wishes — copy karein ya WhatsApp par bhejein'],
    sections: [
      {
        only: '2027-02-11', h: 'Saraswati Puja 2027 ka muhurat',
        p: [
          'Drik Panchang ke hisaab se New Delhi mein Panchami tithi 11 February 2027 ki subah 3:04 baje shuru hokar 12 February ki subah 3:18 baje khatam hogi. Saraswati Puja ka muhurat 11 February ko subah 7:03 se dopahar 12:36 tak hai.',
          'Puja din ke pehle hisse (purvahna) mein, jab Panchami tithi ho, karna achha maana jaata hai. Doosre shehron mein suryoday alag hone se samay kuch minute aage-peechhe hoga — jaise Kolkata mein muhurat subah lagbhag 6:11 se 11:51 tak hai.',
        ],
      },
      {
        h: 'Ghar ya school mein Saraswati Puja ki aasaan vidhi',
        p: [
          'Subah naha kar saaf (ho sake to peele) kapde pehnein. Ek chauki par peela ya safed kapda bichha kar Maa Saraswati ki tasveer ya murti rakhein, aur paas mein kitaabein, copy, pen aur vaadya yantra rakhein.',
          'Deepak jalaayein, Maa ko peele phool (genda, sarson ke phool), akshat, haldi-kumkum aur peeli mithai — jaise kesariya chawal ya boondi — chadhaayein. Phir "Ya Kundendu Tushara Hara Dhavala" wali Saraswati Vandana padhein aur Saraswati ji ki aarti karein.',
          'Bahut jagah is din kitaabon ko puja mein rakh kar padhai nahi ki jaati aur agle din phir se shuru ki jaati hai. School-college mein subah prarthana sabha, bhashan, rangoli aur peele kapdon ka din rakha jaata hai.',
        ],
      },
      {
        h: 'Vidyarambh: bachche ka pehla akshar',
        p: [
          'Vasant Panchami ko padhai shuru karne ka shubh din maana jaata hai. Kai parivaar isi din chhote bachche se pehli baar akshar likhwaate hain — slate, chawal ya copy par "Om", "A" ya bachche ka naam. Bengal aur Odisha mein ise Hate Khori kehte hain, aur South India mein Aksharabhyasam ki parampara hai.',
          'Ghar par karna ho to bachche ki ungli pakad kar dheere se ek akshar likhwaayein, use shaabaashi dein aur koi chhoti kahani ya kavita sunaayein. Maqsad bas itna hai ki bachche ke mann mein padhai ka pehla anubhav khushi wala ho.',
        ],
      },
      {
        h: 'Bengal, Bihar aur Odisha ki Saraswati Puja',
        p: [
          'Poorvi Bharat mein yeh din Saraswati Puja ke naam se bahut bade star par manaya jaata hai. School, college aur mohallon mein pandal lagte hain, chhatra milkar murti laate hain aur agle din visarjan hota hai.',
          'Bengal mein ladkiyan peeli ya basanti saree pehenti hain, ber (kul) ka phal puja se pehle na khaane ki parampara hai, aur khichdi-bhog, labra (mili-juli sabzi) aur meethi chutney ka prasad bantta hai.',
        ],
      },
    ],
    links: { h: 'Vasant Panchami se jude page', items: [['=/mantra/saraswati-vandana/', '🙏 Saraswati Vandana — arth sahit'], ['=/aarti/saraswati-ji-ki-aarti/', '🪔 Saraswati ji ki aarti'], ['/speech/saraswati-puja/', '🎤 Saraswati Puja par bhashan'], ['/nibandh/vasant-panchami/', '📝 Vasant Panchami par nibandh']] },
    faq: [
      { only: '2027-02-11', q: 'Saraswati Puja 2027 ka shubh muhurat kya hai?', a: 'Drik Panchang ke hisaab se New Delhi mein 11 February 2027 ko subah 7:03 se dopahar 12:36 tak. Panchami tithi 11 February subah 3:04 se 12 February subah 3:18 tak hai.' },
      { q: 'Vasant Panchami par kya karna chahiye?', a: 'Subah snaan karke peele kapde pehnein, Maa Saraswati ki puja karein, kitaabein aur vaadya yantra puja mein rakhein, peela bhog chadhaayein aur Saraswati Vandana padhein. Chhote bachchon ka vidyarambh bhi isi din karaya jaata hai.' },
      { q: 'Vasant Panchami aur Saraswati Puja ek hi din hai?', a: 'Haan. Magh Shukla Panchami ko North India mein Vasant Panchami aur poorvi Bharat mein Saraswati Puja ya Shri Panchami kehte hain — din ek hi hai.' },
    ],
  },
};

FEST_SEO_FEB['maha-shivratri'] = {
  updated: UPD, updatedLang: BN_KEEP,
  hi: {
    title: 'महाशिवरात्रि {Y} कब है? {DM} — निशिता काल, चार प्रहर पूजा, व्रत | NextGrade',
    desc: 'महाशिवरात्रि {Y} {WD}, {DM} को है। निशिता काल का समय, चार प्रहर की पूजा, व्रत में क्या खाएँ, व्रत कब खोलें (पारण), शिवलिंग पर जल चढ़ाने की विधि और शुभकामनाएँ।',
    top: ['/wishes/happy-maha-shivratri/', '💬 महाशिवरात्रि की शुभकामनाएँ — कॉपी करें या WhatsApp पर भेजें'],
    sections: [
      {
        only: '2027-03-06', h: 'महाशिवरात्रि 2027: निशिता काल और पारण का समय',
        p: [
          'द्रिक पंचांग के अनुसार नई दिल्ली में चतुर्दशी तिथि 6 मार्च 2027 को दोपहर 12:03 बजे शुरू होकर 7 मार्च को दोपहर 1:46 बजे तक रहेगी। सबसे ख़ास पूजा — निशिता काल — 6 मार्च की रात 12:07 से 12:57 तक (यानी 7 मार्च की शुरुआत में) है।',
          'रात के चार प्रहरों में पहला प्रहर 6 मार्च शाम 6:24 से 9:28 तक है। व्रत का पारण 7 मार्च को सुबह 6:40 से दोपहर 1:46 के बीच किया जा सकता है। दूसरे शहरों में समय कुछ मिनट अलग होगा।',
        ],
      },
      {
        h: 'चार प्रहर की पूजा क्या है',
        p: [
          'महाशिवरात्रि की रात को चार हिस्सों (प्रहर) में बाँटकर हर प्रहर में शिवलिंग का अभिषेक किया जाता है। कई परंपराओं में पहले प्रहर में दूध, दूसरे में दही, तीसरे में घी और चौथे में शहद से अभिषेक होता है, और हर बार जल चढ़ाया जाता है।',
          'जो पूरी रात न जाग सकें, वे शाम की पूजा और निशिता काल की पूजा कर सकते हैं। रात भर जागकर "ॐ नमः शिवाय" का जप, शिव चालीसा, भजन और कथा सुनने को जागरण कहते हैं।',
        ],
      },
      {
        h: 'शिवलिंग पर जल कैसे चढ़ाएँ',
        p: [
          'तांबे या पीतल के लोटे में साफ़ जल लें, शिवलिंग पर धीरे-धीरे पतली धार में जल चढ़ाएँ और "ॐ नमः शिवाय" बोलते रहें। फिर बेलपत्र (तीन पत्तियों वाला, चिकनी तरफ़ नीचे), धतूरा, आक के फूल, भस्म और चंदन चढ़ाएँ।',
          'मान्यता के अनुसार शिवलिंग की पूरी परिक्रमा नहीं की जाती — जलाधारी (जहाँ से जल बहता है) को लाँघे बिना आधी परिक्रमा करके लौट आते हैं। शिव पूजा में हल्दी, कुमकुम और केतकी का फूल नहीं चढ़ाया जाता।',
        ],
      },
      {
        h: 'व्रत में क्या खाएँ',
        p: [
          'कुछ लोग निर्जला व्रत रखते हैं, ज़्यादातर फलाहार करते हैं: फल, दूध, दही, साबूदाना खिचड़ी, कुट्टू या सिंघाड़े के आटे की पूरी, आलू, मखाने और सेंधा नमक। अनाज, दाल, प्याज़-लहसुन और साधारण नमक नहीं खाया जाता।',
          'डायबिटीज़, ब्लड प्रेशर, गर्भावस्था या कोई दवा चल रही हो तो लंबा या निर्जला व्रत डॉक्टर से पूछकर ही रखें, और दिन भर पानी पीते रहें।',
        ],
      },
    ],
    links: { h: 'महाशिवरात्रि से जुड़े पेज', items: [['/mantra/om-namah-shivaya/', '🕉️ ॐ नमः शिवाय — अर्थ और जप'], ['/mantra/mahamrityunjaya-mantra/', '🙏 महामृत्युंजय मंत्र'], ['/aarti/shiv-ji-ki-aarti/', '🪔 शिव जी की आरती']] },
    faq: [
      { only: '2027-03-06', q: 'महाशिवरात्रि 2027 का निशिता काल कब है?', a: 'द्रिक पंचांग के अनुसार नई दिल्ली में 6 मार्च 2027 की रात 12:07 से 12:57 तक (7 मार्च की शुरुआत में)। व्रत का पारण 7 मार्च सुबह 6:40 से दोपहर 1:46 के बीच।' },
      { q: 'महाशिवरात्रि का व्रत कब खोलें?', a: 'अगले दिन सुबह सूर्योदय के बाद, चतुर्दशी तिथि ख़त्म होने से पहले, शिव पूजा करके व्रत खोला जाता है। इसे पारण कहते हैं।' },
      { q: 'शिवलिंग पर क्या नहीं चढ़ाना चाहिए?', a: 'मान्यता के अनुसार हल्दी, कुमकुम (सिंदूर), तुलसी और केतकी का फूल शिवलिंग पर नहीं चढ़ाया जाता। जल, दूध, बेलपत्र, धतूरा, आक और भस्म चढ़ाए जाते हैं।' },
    ],
  },
  en: {
    title: 'Maha Shivratri {Y}: {DM} — Nishita Kaal, 4 Prahar Puja, Fast | NextGrade',
    desc: 'Maha Shivratri {Y} is on {WD}, {DM}. Nishita kaal time, the four prahar puja, what to eat in the fast, when to break it (parana), how to offer water on the Shivling, and wishes.',
    top: ['/wishes/happy-maha-shivratri/', '💬 Maha Shivratri wishes — copy or send on WhatsApp'],
    sections: [
      {
        only: '2027-03-06', h: 'Maha Shivratri 2027: nishita kaal and parana time',
        p: [
          'According to Drik Panchang, for New Delhi the Chaturdashi tithi begins at 12:03 PM on 6 March 2027 and lasts until 1:46 PM on 7 March. The most important puja — nishita kaal — is from 12:07 AM to 12:57 AM on the night of 6 March (the start of 7 March).',
          'Of the four prahars of the night, the first runs from 6:24 PM to 9:28 PM on 6 March. The fast can be broken (parana) on 7 March between 6:40 AM and 1:46 PM. Other cities differ by a few minutes.',
        ],
      },
      {
        h: 'What is the four-prahar puja?',
        p: [
          'The Shivratri night is divided into four parts (prahars), and the Shivling is bathed (abhishek) in each. In many traditions the first prahar uses milk, the second curd, the third ghee and the fourth honey, with water offered each time.',
          'If you cannot stay up all night, you can do the evening puja and the nishita kaal puja. Staying awake through the night chanting “Om Namah Shivaya”, reading the Shiv Chalisa, singing bhajans and listening to the katha is called jagran.',
        ],
      },
      {
        h: 'How to offer water on the Shivling',
        p: [
          'Take clean water in a copper or brass lota and pour it slowly in a thin stream on the Shivling while saying “Om Namah Shivaya”. Then offer bel leaves (three-leaf, smooth side down), dhatura, aak flowers, bhasma and sandalwood.',
          'By custom, people do not go fully round a Shivling — they go halfway, stop before crossing the jaladhari (the spout where the water flows out) and come back. Turmeric, kumkum and the ketaki flower are not offered in Shiva puja.',
        ],
      },
      {
        h: 'What to eat in the fast',
        p: [
          'Some keep a nirjala fast (no water); most eat phalahar: fruit, milk, curd, sabudana khichdi, puris of kuttu or singhara flour, potato, makhana and rock salt. Grains, dal, onion, garlic and ordinary salt are avoided.',
          'If you have diabetes or blood pressure, are pregnant or take regular medicine, ask your doctor before a long or nirjala fast, and keep drinking water through the day.',
        ],
      },
    ],
    links: { h: 'More for Maha Shivratri', items: [['/mantra/om-namah-shivaya/', '🕉️ Om Namah Shivaya — meaning and chanting'], ['/mantra/mahamrityunjaya-mantra/', '🙏 Mahamrityunjaya mantra'], ['/aarti/shiv-ji-ki-aarti/', '🪔 Shiv ji ki aarti']] },
    faq: [
      { only: '2027-03-06', q: 'When is nishita kaal on Maha Shivratri 2027?', a: 'According to Drik Panchang, for New Delhi it is 12:07 AM to 12:57 AM on the night of 6 March 2027 (the start of 7 March). Parana is on 7 March between 6:40 AM and 1:46 PM.' },
      { q: 'When should the Shivratri fast be broken?', a: 'The next morning after sunrise, before the Chaturdashi tithi ends, after a Shiva puja. This is called parana.' },
      { q: 'What should not be offered on the Shivling?', a: 'By custom, turmeric, kumkum (sindoor), tulsi and the ketaki flower are not offered. Water, milk, bel leaves, dhatura, aak and bhasma are.' },
    ],
  },
  hinglish: {
    title: 'Mahashivratri {Y} Kab Hai? {DM} — Nishita Kaal, 4 Prahar Puja, Vrat | NextGrade',
    desc: 'Mahashivratri {Y} {WD}, {DM} ko hai. Nishita kaal ka samay, chaar prahar ki puja, vrat mein kya khaayein, vrat kab kholein (parana), Shivling par jal chadhane ki vidhi aur wishes.',
    top: ['/wishes/happy-maha-shivratri/', '💬 Mahashivratri ki wishes — copy karein ya WhatsApp par bhejein'],
    sections: [
      {
        only: '2027-03-06', h: 'Mahashivratri 2027: nishita kaal aur parana ka samay',
        p: [
          'Drik Panchang ke hisaab se New Delhi mein Chaturdashi tithi 6 March 2027 ko dopahar 12:03 baje shuru hokar 7 March ko dopahar 1:46 baje tak rahegi. Sabse khaas puja — nishita kaal — 6 March ki raat 12:07 se 12:57 tak (yaani 7 March ki shuruaat mein) hai.',
          'Raat ke chaar prahar mein pehla prahar 6 March shaam 6:24 se 9:28 tak hai. Vrat ka parana 7 March ko subah 6:40 se dopahar 1:46 ke beech kiya ja sakta hai. Doosre shehron mein samay kuch minute alag hoga.',
        ],
      },
      {
        h: 'Chaar prahar ki puja kya hai',
        p: [
          'Mahashivratri ki raat ko chaar hisson (prahar) mein baant kar har prahar mein Shivling ka abhishek kiya jaata hai. Kai paramparaon mein pehle prahar mein doodh, doosre mein dahi, teesre mein ghee aur chauthe mein shahad se abhishek hota hai, aur har baar jal chadhaya jaata hai.',
          'Jo poori raat na jaag sakein, woh shaam ki puja aur nishita kaal ki puja kar sakte hain. Raat bhar jaag kar "Om Namah Shivaya" ka jaap, Shiv Chalisa, bhajan aur katha sunne ko jaagran kehte hain.',
        ],
      },
      {
        h: 'Shivling par jal kaise chadhaayein',
        p: [
          'Taambe ya peetal ke lote mein saaf jal lein, Shivling par dheere-dheere patli dhaar mein jal chadhaayein aur "Om Namah Shivaya" bolte rahein. Phir belpatra (teen pattiyon wala, chikni taraf neeche), dhatura, aak ke phool, bhasm aur chandan chadhaayein.',
          'Maanyata ke anusaar Shivling ki poori parikrama nahi ki jaati — jaladhari (jahan se jal behta hai) ko laanghe bina aadhi parikrama karke laut aate hain. Shiv puja mein haldi, kumkum aur ketaki ka phool nahi chadhaya jaata.',
        ],
      },
      {
        h: 'Vrat mein kya khaayein',
        p: [
          'Kuch log nirjala vrat rakhte hain, zyaadatar phalahaar karte hain: phal, doodh, dahi, sabudana khichdi, kuttu ya singhade ke aate ki poori, aloo, makhane aur sendha namak. Anaaj, daal, pyaaz-lahsun aur saadharan namak nahi khaaya jaata.',
          'Diabetes, BP, pregnancy ya koi dawai chal rahi ho to lamba ya nirjala vrat doctor se poochh kar hi rakhein, aur din bhar paani peete rahein.',
        ],
      },
    ],
    links: { h: 'Mahashivratri se jude page', items: [['=/mantra/om-namah-shivaya/', '🕉️ Om Namah Shivaya — arth aur jaap'], ['=/mantra/mahamrityunjaya-mantra/', '🙏 Mahamrityunjaya mantra'], ['=/aarti/shiv-ji-ki-aarti/', '🪔 Shiv ji ki aarti']] },
    faq: [
      { only: '2027-03-06', q: 'Mahashivratri 2027 ka nishita kaal kab hai?', a: 'Drik Panchang ke hisaab se New Delhi mein 6 March 2027 ki raat 12:07 se 12:57 tak (7 March ki shuruaat mein). Vrat ka parana 7 March subah 6:40 se dopahar 1:46 ke beech.' },
      { q: 'Mahashivratri ka vrat kab kholein?', a: 'Agle din subah suryoday ke baad, Chaturdashi tithi khatam hone se pehle, Shiv puja karke vrat khola jaata hai. Ise parana kehte hain.' },
      { q: 'Shivling par kya nahi chadhana chahiye?', a: 'Maanyata ke anusaar haldi, kumkum (sindoor), tulsi aur ketaki ka phool Shivling par nahi chadhaya jaata. Jal, doodh, belpatra, dhatura, aak aur bhasm chadhaaye jaate hain.' },
    ],
  },
};

FEST_SEO_FEB.holi = {
  updated: UPD, updatedLang: BN_KEEP,
  hi: {
    title: 'होली {Y} कब है? {DM} — होलिका दहन मुहूर्त, 22 या 23 मार्च | NextGrade',
    desc: 'होली {Y} में रंग {WD}, {DM} को खेले जाएँगे। होलिका दहन का मुहूर्त, सरकारी छुट्टी 23 मार्च क्यों, पक्के रंग से त्वचा-आँखों का बचाव, और होली की शुभकामनाएँ।',
    top: ['/wishes/happy-holi/', '💬 होली की शुभकामनाएँ — कॉपी करें या WhatsApp पर भेजें'],
    sections: [
      {
        only: '2027-03-22', h: 'होली 2027: होलिका दहन 21 मार्च, रंग 22 मार्च — छुट्टी 23 को क्यों?',
        p: [
          'द्रिक पंचांग के अनुसार नई दिल्ली में होलिका दहन 21 मार्च 2027 (रविवार) की शाम को है, और इसका मुहूर्त शाम 6:33 से रात 8:55 तक है। रंगों वाली होली (धुलेंडी) अगले दिन, 22 मार्च (सोमवार) को है।',
          'केंद्र सरकार के दफ़्तरों की 2027 की छुट्टी सूची (DoPT, 16 जुलाई 2026) में होली की छुट्टी 23 मार्च को है और होलिका दहन 22 मार्च को वैकल्पिक (restricted) छुट्टी है। कुछ पंचांग भी होलिका दहन 22 और होली 23 मार्च बताते हैं, क्योंकि पूर्णिमा तिथि दोनों दिनों में पड़ रही है। आपके शहर में होली किस दिन खेली जाएगी, यह स्थानीय पंचांग और राज्य की छुट्टी सूची से पक्का कर लें।',
        ],
      },
      {
        h: 'होलिका दहन: कथा और पूजा',
        p: [
          'कथा के अनुसार राजा हिरण्यकशिपु अपने बेटे प्रह्लाद की विष्णु-भक्ति से नाराज़ था। उसकी बहन होलिका, जिसे आग से न जलने का वरदान था, प्रह्लाद को गोद में लेकर आग में बैठी — पर होलिका जल गई और प्रह्लाद बच गया। इसलिए होलिका दहन को बुराई पर अच्छाई की जीत माना जाता है।',
          'शाम को मुहूर्त में होलिका की पूजा करके रोली, अक्षत, फूल, कच्चा सूत, गुड़, नारियल और नई फ़सल की बालियाँ (गेहूँ-चना) चढ़ाई जाती हैं, फिर आग जलाकर परिक्रमा की जाती है। भद्रा काल में होलिका दहन नहीं किया जाता।',
        ],
      },
      {
        h: 'पक्के रंग से बचें: त्वचा, आँख और बालों का ध्यान',
        p: [
          'होली खेलने से पहले चेहरे, हाथ-पैर और बालों में नारियल या सरसों का तेल लगा लें, ताकि रंग चिपके नहीं और आसानी से छूट जाए। पूरी बाँह के कपड़े पहनें और नाख़ूनों पर नेल पॉलिश लगा लें।',
          'चमकीले (सिल्वर, गोल्डन) और गाढ़े रासायनिक रंगों से बचें; फूलों से बने या हर्बल गुलाल बेहतर हैं। आँख में रंग जाए तो रगड़ें नहीं — साफ़ पानी से कई बार धोएँ, और जलन या लाली न जाए तो डॉक्टर को दिखाएँ।',
          'किसी पर ज़बरदस्ती रंग न डालें, जानवरों पर रंग न लगाएँ, और पानी के ग़ुब्बारे किसी के चेहरे या आँख पर न मारें। भाँग या नशे के बाद गाड़ी बिल्कुल न चलाएँ।',
        ],
      },
      {
        h: 'ब्रज, बरसाना और देश भर की होली',
        p: [
          'मथुरा-वृंदावन और बरसाना में होली कई दिन पहले शुरू हो जाती है — बरसाना की लट्ठमार होली, वृंदावन में फूलों की होली और बाँके बिहारी मंदिर की होली देखने देश-विदेश से लोग आते हैं।',
          'बंगाल में इसी दिन दोल यात्रा (बसंत उत्सव) मनाया जाता है, पंजाब में आनंदपुर साहिब का होला मोहल्ला अगले दिन होता है, और महाराष्ट्र-गोवा में इसे शिमगो या रंगपंचमी के रूप में भी मनाते हैं।',
        ],
      },
    ],
    links: { h: 'होली से जुड़े पेज', items: [['/nibandh/holi/', '📝 होली पर निबंध'], ['/holidays/2027/', '📅 छुट्टियाँ 2027 (सरकारी सूची)']] },
    faq: [
      { only: '2027-03-22', q: 'होलिका दहन 2027 का मुहूर्त क्या है?', a: 'द्रिक पंचांग के अनुसार नई दिल्ली में 21 मार्च 2027 को शाम 6:33 से रात 8:55 तक। रंगों की होली 22 मार्च को है।' },
      { only: '2027-03-22', q: 'होली 2027 की सरकारी छुट्टी किस दिन है?', a: 'केंद्र सरकार की 2027 की छुट्टी सूची (DoPT) में होली 23 मार्च (मंगलवार) को है, और होलिका दहन 22 मार्च को वैकल्पिक छुट्टी है। राज्यों की सूची अलग हो सकती है।' },
      { q: 'होली का पक्का रंग कैसे छुड़ाएँ?', a: 'पहले सादे पानी से धोएँ, फिर हल्के साबुन या बेसन-दही के लेप से धीरे-धीरे साफ़ करें। ज़ोर से रगड़ने या मिट्टी के तेल जैसी चीज़ से त्वचा को नुक़सान होता है। अगले दिन नारियल तेल लगाएँ।' },
    ],
  },
  en: {
    title: 'Holi {Y}: {DM} — Holika Dahan Muhurat, 22 or 23 March? | NextGrade',
    desc: 'Holi {Y} colours are on {WD}, {DM}. Holika Dahan muhurat, why the government holiday is on 23 March, protecting skin and eyes from strong colours, and Holi wishes.',
    top: ['/wishes/happy-holi/', '💬 Holi wishes — copy or send on WhatsApp'],
    sections: [
      {
        only: '2027-03-22', h: 'Holi 2027: Holika Dahan 21 March, colours 22 March — why is the holiday on 23?',
        p: [
          'According to Drik Panchang, for New Delhi Holika Dahan is on the evening of Sunday 21 March 2027, with the muhurat from 6:33 PM to 8:55 PM. Holi with colours (Dhulandi) is the next day, Monday 22 March.',
          'The 2027 holiday list for central government offices (DoPT, 16 July 2026) has Holi on 23 March and Holika Dahan on 22 March as a restricted holiday. Some panchangs also give Holika Dahan on 22 and Holi on 23 March, because the Purnima tithi falls across both days. Confirm the day Holi is played in your city from the local panchang and your state’s holiday list.',
        ],
      },
      {
        h: 'Holika Dahan: the story and the puja',
        p: [
          'In the story, King Hiranyakashipu was angry at his son Prahlad’s devotion to Vishnu. His sister Holika, who had a boon that fire could not burn her, sat in a fire with Prahlad in her lap — but Holika burned and Prahlad was saved. So Holika Dahan is seen as the victory of good over evil.',
          'In the evening muhurat, people worship the Holika pyre with roli, rice, flowers, raw cotton thread, jaggery, coconut and ears of the new crop (wheat, gram), then light it and walk around it. Holika Dahan is not done during Bhadra.',
        ],
      },
      {
        h: 'Avoid harsh colours: care for skin, eyes and hair',
        p: [
          'Before playing, rub coconut or mustard oil on your face, arms, legs and hair so colour does not stick and comes off easily. Wear full sleeves and put nail polish on your nails.',
          'Avoid shiny (silver, golden) and thick chemical colours; flower-based or herbal gulal is better. If colour gets into the eyes, do not rub — wash with clean water several times, and see a doctor if burning or redness does not go.',
          'Do not force colour on anyone, do not colour animals, and do not throw water balloons at anyone’s face or eyes. Never drive after bhang or alcohol.',
        ],
      },
      {
        h: 'Holi in Braj, Barsana and across India',
        p: [
          'In Mathura-Vrindavan and Barsana, Holi starts days earlier — people come from all over to see Barsana’s Lathmar Holi, the flower Holi in Vrindavan and the Holi at the Banke Bihari temple.',
          'Bengal celebrates Dol Jatra (Basanta Utsav) on the same day, Punjab’s Hola Mohalla at Anandpur Sahib is the day after, and in Maharashtra and Goa it is also celebrated as Shimga or Rangpanchami.',
        ],
      },
    ],
    links: { h: 'More for Holi', items: [['/nibandh/holi/', '📝 Essay on Holi'], ['/holidays/2027/', '📅 Holidays 2027 (government list)']] },
    faq: [
      { only: '2027-03-22', q: 'What is the Holika Dahan 2027 muhurat?', a: 'According to Drik Panchang, for New Delhi it is 6:33 PM to 8:55 PM on 21 March 2027. Holi with colours is on 22 March.' },
      { only: '2027-03-22', q: 'On which day is the Holi 2027 government holiday?', a: 'The central government’s 2027 holiday list (DoPT) has Holi on Tuesday 23 March, and Holika Dahan on 22 March as a restricted holiday. State lists may differ.' },
      { q: 'How do I remove strong Holi colour?', a: 'Wash first with plain water, then gently with a mild soap or a besan-curd paste. Hard scrubbing or kerosene-like things harm the skin. Put on coconut oil the next day.' },
    ],
  },
  hinglish: {
    title: 'Holi {Y} Kab Hai? {DM} — Holika Dahan Muhurat, 22 ya 23 March | NextGrade',
    desc: 'Holi {Y} mein rang {WD}, {DM} ko khele jaayenge. Holika Dahan ka muhurat, sarkari chhutti 23 March kyun, pakke rang se skin-aankhon ka bachaav, aur Holi ki wishes.',
    top: ['/wishes/happy-holi/', '💬 Holi ki wishes — copy karein ya WhatsApp par bhejein'],
    sections: [
      {
        only: '2027-03-22', h: 'Holi 2027: Holika Dahan 21 March, rang 22 March — chhutti 23 ko kyun?',
        p: [
          'Drik Panchang ke hisaab se New Delhi mein Holika Dahan 21 March 2027 (Ravivaar) ki shaam ko hai, aur iska muhurat shaam 6:33 se raat 8:55 tak hai. Rangon wali Holi (Dhulandi) agle din, 22 March (Somvaar) ko hai.',
          'Kendra sarkar ke daftaron ki 2027 ki chhutti list (DoPT, 16 July 2026) mein Holi ki chhutti 23 March ko hai aur Holika Dahan 22 March ko restricted chhutti hai. Kuch panchang bhi Holika Dahan 22 aur Holi 23 March batate hain, kyunki Purnima tithi dono dinon mein pad rahi hai. Aapke sheher mein Holi kis din kheli jaayegi, yeh local panchang aur rajya ki chhutti list se pakka kar lein.',
        ],
      },
      {
        h: 'Holika Dahan: katha aur puja',
        p: [
          'Katha ke anusaar Raja Hiranyakashipu apne bete Prahlad ki Vishnu-bhakti se naaraz tha. Uski behen Holika, jise aag se na jalne ka vardaan tha, Prahlad ko god mein lekar aag mein baithi — par Holika jal gayi aur Prahlad bach gaya. Isliye Holika Dahan ko burai par achhai ki jeet maana jaata hai.',
          'Shaam ko muhurat mein Holika ki puja karke roli, akshat, phool, kachcha soot, gud, nariyal aur nayi fasal ki baliyan (gehun-chana) chadhayi jaati hain, phir aag jala kar parikrama ki jaati hai. Bhadra kaal mein Holika Dahan nahi kiya jaata.',
        ],
      },
      {
        h: 'Pakke rang se bachein: skin, aankh aur baalon ka dhyaan',
        p: [
          'Holi khelne se pehle chehre, haath-pair aur baalon mein nariyal ya sarson ka tel laga lein, taaki rang chipke nahi aur aasaani se chhoot jaaye. Poori baanh ke kapde pehnein aur naakhuno par nail polish laga lein.',
          'Chamkeele (silver, golden) aur gaadhe chemical rangon se bachein; phoolon se bane ya herbal gulaal behtar hain. Aankh mein rang jaaye to ragdein nahi — saaf paani se kai baar dhoyein, aur jalan ya laali na jaaye to doctor ko dikhaayein.',
          'Kisi par zabardasti rang na daalein, jaanwaron par rang na lagaayein, aur paani ke gubbaare kisi ke chehre ya aankh par na maarein. Bhaang ya nashe ke baad gaadi bilkul na chalaayein.',
        ],
      },
      {
        h: 'Braj, Barsana aur desh bhar ki Holi',
        p: [
          'Mathura-Vrindavan aur Barsana mein Holi kai din pehle shuru ho jaati hai — Barsana ki Lathmar Holi, Vrindavan mein phoolon ki Holi aur Banke Bihari mandir ki Holi dekhne desh-videsh se log aate hain.',
          'Bengal mein isi din Dol Jatra (Basanta Utsav) manaya jaata hai, Punjab mein Anandpur Sahib ka Hola Mohalla agle din hota hai, aur Maharashtra-Goa mein ise Shimga ya Rangpanchami ke roop mein bhi manaate hain.',
        ],
      },
    ],
    links: { h: 'Holi se jude page', items: [['/nibandh/holi/', '📝 Holi par nibandh'], ['/holidays/2027/', '📅 Chhuttiyan 2027 (sarkari list)']] },
    faq: [
      { only: '2027-03-22', q: 'Holika Dahan 2027 ka muhurat kya hai?', a: 'Drik Panchang ke hisaab se New Delhi mein 21 March 2027 ko shaam 6:33 se raat 8:55 tak. Rangon ki Holi 22 March ko hai.' },
      { only: '2027-03-22', q: 'Holi 2027 ki sarkari chhutti kis din hai?', a: 'Kendra sarkar ki 2027 ki chhutti list (DoPT) mein Holi 23 March (Mangalvaar) ko hai, aur Holika Dahan 22 March ko restricted chhutti hai. Rajyon ki list alag ho sakti hai.' },
      { q: 'Holi ka pakka rang kaise chhudaayein?', a: 'Pehle saade paani se dhoyein, phir halke sabun ya besan-dahi ke lep se dheere-dheere saaf karein. Zor se ragadne ya kerosene jaisi cheez se skin ko nuksaan hota hai. Agle din nariyal tel lagaayein.' },
    ],
  },
};
