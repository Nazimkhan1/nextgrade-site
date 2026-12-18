/**
 * 18 Dec 2026 (SEARCH-PLAN §4, publish by 31 Dec): /wishes/exam/ — "all the best for exam" wishes, for the board-exam
 * season (CBSE theory from 16 Feb 2027; most state boards Feb–Mar). Own text; one page, not a set. Messages are about
 * effort and calm, never marks or comparison (parents' messages especially).
 * Same shape as src/wishes-jan2.mjs: Hindi entry for src/wishes.mjs, i18n for en / hinglish / bn, grouped pairs, titles, descriptions, links.
 */
const H = (hi, en, hinglish, bn) => ({ hi, en, hinglish, bn });

export const WISHES_EXAM = [
  {
    slug: 'exam',
    emoji: '📝',
    nameHi: 'परीक्षा के लिए शुभकामनाएँ (All the Best)',
    nameEn: 'All the Best for Exams',
    greetHi: 'परीक्षा के लिए ढेर सारी शुभकामनाएँ',
    greetEn: 'all the best for your exams',
    colors: ['#1971c2', '#2f9e44'],
    introHi:
      'बोर्ड परीक्षाओं का मौसम आ रहा है: CBSE की थ्योरी परीक्षाएँ 16 फ़रवरी 2027 से हैं और ज़्यादातर राज्य बोर्ड फ़रवरी–मार्च में। यहाँ परीक्षा के लिए 40+ नई "ऑल द बेस्ट" शुभकामनाएँ हैं: माँ-पापा की ओर से बेटे-बेटी के लिए, दोस्तों, भाई-बहन और टीचर की ओर से छात्रों के लिए, और छोटे स्टेटस। हर संदेश हिंदी और English दोनों में है, और सबमें एक ही बात है: मेहनत पर भरोसा, नंबरों का दबाव नहीं।',
    aboutHi: [
      'परीक्षा से पहले का एक छोटा संदेश बच्चे के लिए बहुत मायने रखता है। उस समय उसे नई जानकारी नहीं, भरोसा चाहिए: कि उसने जो पढ़ा है वह काफ़ी है, और नतीजा जो भी हो, घर वाले उसके साथ हैं। इसलिए अच्छे संदेश छोटे होते हैं, शांत होते हैं और नंबरों की बात नहीं करते।',
      'माँ-पापा के लिए सबसे काम की बात: तुलना न करें। "शर्मा जी का बेटा" या "इस बार 95% चाहिए" जैसी बातें घबराहट बढ़ाती हैं। इसकी जगह लिखें "जितना पढ़ा है, आराम से लिखना", "पहले वो सवाल करना जो अच्छे से आते हैं", "हम तुम पर गर्व करते हैं"। बच्चे को यह भी याद दिलाएँ कि पानी पिए और रात को ठीक से सोए।',
      'संदेश कब भेजें, यह भी ज़रूरी है। परीक्षा केंद्र में फ़ोन नहीं ले जाते, और सुबह 10 बजे तक बच्चा केंद्र पहुँच चुका होता है, इसलिए शुभकामना पिछली शाम या सुबह घर से निकलने से पहले भेजें। दोस्तों के ग्रुप में पेपर से एक रात पहले "कौन सा चैप्टर आएगा" वाली बहस की जगह एक "ऑल द बेस्ट" काफ़ी है।',
      'पेपर के बाद "कैसा गया, कितने नंबर आएँगे" पूछने से बचें। पूछें "थक गए होगे, कुछ खाओगे?", और अगले पेपर की बात करें। बोर्ड परीक्षा की तारीख़ें और पढ़ाई का टाइम टेबल बनाने का टूल हमारे बोर्ड परीक्षा पेज पर है।',
    ],
    aboutEn:
      'The board exam season is coming: CBSE theory exams begin on 16 February 2027 and most state boards hold theirs in February–March. This page has 40+ original “all the best” wishes in Hindi and English: from parents to a son or daughter, from friends, brothers and sisters, from teachers to students, and short statuses. Every message trusts the effort and leaves out marks and comparison. Send your wish the evening before or before the student leaves home: phones are not allowed in exam centres.',
    wishesHi: [
      'ऑल द बेस्ट! जितना पढ़ा है, आराम से और भरोसे से लिखना — बाक़ी सब अच्छा होगा।',
      'तुम्हारी मेहनत हमने रोज़ देखी है। कल बस उसी पर भरोसा रखना। परीक्षा के लिए शुभकामनाएँ!',
      'गहरी साँस लो, प्रश्न-पत्र ध्यान से पढ़ो और जो अच्छे से आता है, पहले वही करो। ऑल द बेस्ट!',
      'नंबर बाद की बात है; आज बस अपना सबसे अच्छा देना। हम हमेशा तुम्हारे साथ हैं।',
      'घबराना मत — तुमने तैयारी की है। शांत मन से लिखोगे तो सब याद आएगा। बेस्ट ऑफ़ लक!',
      'आज का दिन तुम्हारी मेहनत का है। आराम से जाओ, अच्छे से लिखो और मुस्कुराते हुए लौटो।',
      'एक पेपर तुम्हें तय नहीं करता। तुम उससे कहीं बड़े हो। ऑल द बेस्ट, चैंपियन!',
      'पेन, एडमिट कार्ड और पानी की बोतल रख ली? बस, अब अपने ऊपर भरोसा भी रख लो। शुभकामनाएँ!',
      'हर सवाल को एक-एक करके हल करना, जल्दी मत करना। तुम कर लोगे।',
      'परीक्षा के लिए ढेर सारा प्यार और आशीर्वाद। जो भी हो, हमें तुम पर गर्व है।',
    ],
    wishesEn: [
      'All the best! Write what you have learnt, calmly and with confidence — the rest will follow.',
      'We have seen your hard work every day. Tomorrow, just trust it. Good luck for your exam!',
      'Take a deep breath, read the paper carefully and start with what you know best. All the best!',
      'Marks come later; today, just give your best. We are always with you.',
      'Don’t panic — you are prepared. With a calm mind, it will all come back to you. Best of luck!',
      'One paper does not decide who you are. You are much bigger than that. All the best, champ!',
      'Pen, admit card and water bottle packed? Now pack some faith in yourself too. Good luck!',
      'Lots of love and blessings for your exams. Whatever happens, we are proud of you.',
    ],
    faq: [
      { q: 'परीक्षा के लिए "ऑल द बेस्ट" कैसे लिखें?', a: 'छोटा और भरोसे वाला संदेश लिखें, नंबरों का ज़िक्र न करें। जैसे: "ऑल द बेस्ट! जितना पढ़ा है, आराम से लिखना। हमें तुम पर गर्व है।" ऊपर माँ-पापा, दोस्तों, भाई-बहन और टीचर के लिए अलग संदेश हैं।' },
      { q: 'बोर्ड परीक्षा 2027 कब से है?', a: 'CBSE की थ्योरी परीक्षाएँ 16 फ़रवरी 2027 से शुरू हैं: कक्षा 10 की 9 मार्च तक और कक्षा 12 की 9 अप्रैल तक। ज़्यादातर राज्य बोर्ड भी फ़रवरी–मार्च में परीक्षा लेते हैं; अपने बोर्ड की आधिकारिक डेट शीट देखें।' },
      { q: 'शुभकामना संदेश कब भेजना चाहिए?', a: 'पेपर से पिछली शाम या सुबह घर से निकलने से पहले। परीक्षा केंद्र में फ़ोन नहीं ले जाते, इसलिए 10 बजे के बाद भेजा संदेश पेपर के बाद ही पढ़ा जाएगा।' },
      { q: 'बच्चे को परीक्षा से पहले क्या नहीं कहना चाहिए?', a: 'दूसरे बच्चों से तुलना, "इतने नंबर चाहिए" जैसी शर्तें और पिछली ग़लतियों की याद। इनकी जगह भरोसा दें, खाना-पानी और नींद का ध्यान रखें।' },
      { q: 'क्या इन संदेशों को कॉपी कर सकते हैं?', a: 'हाँ, ये सब हमारे अपने लिखे हैं। आप इन्हें मुफ़्त कॉपी करके WhatsApp, Instagram या SMS पर भेज सकते हैं। "दोनों कॉपी करें" से हिंदी और English एक साथ कॉपी होती है।' },
    ],
  },
  {
    slug: 'farewell',
    emoji: '🎓',
    nameHi: 'फ़ेयरवेल (विदाई) की शुभकामनाएँ',
    nameEn: 'Farewell Wishes',
    greetHi: 'नए सफ़र के लिए ढेर सारी शुभकामनाएँ',
    greetEn: 'all the best for the new journey',
    colors: ['#7048e8', '#f08c00'],
    introHi:
      'स्कूलों में फ़ेयरवेल पार्टी आम तौर पर जनवरी–फ़रवरी में होती है, बोर्ड परीक्षा से ठीक पहले, जब कक्षा 11 के बच्चे कक्षा 12 को विदा करते हैं। यहाँ 40+ नई फ़ेयरवेल शुभकामनाएँ हैं: जूनियर्स की ओर से सीनियर्स के लिए, सीनियर्स की ओर से जूनियर्स और टीचर्स के लिए, नौकरी छोड़ रहे साथी के लिए, और छोटे स्टेटस। साथ में दो मिनट का फ़ेयरवेल भाषण कैसे बनाएँ, यह भी।',
    aboutHi: [
      'फ़ेयरवेल दुख का नहीं, शुक्रिया कहने का दिन है। अच्छे संदेश में तीन चीज़ें होती हैं: कोई एक सच्ची याद, एक धन्यवाद और आगे के लिए एक दुआ। "आप सबसे अच्छे सीनियर थे" से ज़्यादा असर "आपने टेस्ट से पहले जो नोट्स दिए थे, वो आज भी मेरे पास हैं" का होता है।',
      'जूनियर्स के लिए: सीनियर्स की बोर्ड परीक्षा कुछ ही हफ़्ते दूर होती है, इसलिए संदेश में शुभकामना के साथ हल्की-फुल्की याद रखें, मज़ाक़ ऐसा न हो जो किसी को चुभे। टीचर्स के लिए संदेश आदर वाला और छोटा रखें; एक हाथ से लिखा कार्ड किसी महँगे तोहफ़े से ज़्यादा याद रहता है।',
      'दो मिनट का फ़ेयरवेल भाषण ऐसे बनाएँ: पहली लाइन में सबको नमस्ते और धन्यवाद; फिर दो-तीन यादें (पहला दिन, कोई ट्रिप, कोई टीचर की बात); फिर टीचर्स और माता-पिता का शुक्रिया; और आख़िर में जूनियर्स के लिए एक सलाह और सबके लिए शुभकामना। भाषण में नाम लेकर किसी का मज़ाक़ न उड़ाएँ।',
      'ऑफ़िस में किसी साथी के जाने पर संदेश में उनके काम की कोई ख़ास बात लिखें और संपर्क बनाए रखने की बात करें। रिटायरमेंट पर सम्मान और आराम की दुआ ज़्यादा अच्छी लगती है। सभी संदेश हिंदी और English दोनों में हैं।',
    ],
    aboutEn:
      'Schools usually hold farewell parties in January–February, just before the board exams, when Class 11 says goodbye to Class 12. This page has 40+ original farewell wishes in Hindi and English: from juniors to seniors, from seniors to juniors and teachers, for a colleague leaving the job, and short statuses, plus how to put together a two-minute farewell speech.',
    wishesHi: [
      'अलविदा नहीं, फिर मिलेंगे! नए सफ़र के लिए ढेर सारी शुभकामनाएँ।',
      'साथ बिताए दिन हमेशा याद रहेंगे। आगे की हर मंज़िल आपके क़दम चूमे।',
      'स्कूल के गलियारे आपके बिना सूने लगेंगे। बोर्ड परीक्षा और आगे की ज़िंदगी के लिए ऑल द बेस्ट!',
      'आपने हमें सिर्फ़ रास्ता नहीं दिखाया, साथ भी चले। शुक्रिया और शुभकामनाएँ।',
      'नई जगह, नए लोग, पर हमारी दोस्ती वही। ख़ूब तरक़्क़ी करो!',
      'हर विदाई एक नई शुरुआत है। आपकी नई शुरुआत शानदार हो।',
      'यादों का बस्ता भारी है, पर दिल हल्का — क्योंकि आप आगे बढ़ रहे हैं। शुभकामनाएँ!',
      'जहाँ भी जाएँ, वहाँ भी सबके चहेते बनें। फ़ेयरवेल की शुभकामनाएँ!',
    ],
    wishesEn: [
      'Not goodbye, just see you later! Best wishes for the new journey.',
      'The days we spent together will always stay with us. May every goal ahead be yours.',
      'The school corridors will feel empty without you. All the best for the boards and beyond!',
      'You didn’t just show us the way, you walked it with us. Thank you, and best wishes.',
      'New place, new people, same friendship. Go and shine!',
      'Every farewell is a new beginning. May yours be a wonderful one.',
    ],
    faq: [
      { q: 'फ़ेयरवेल पर क्या लिखें?', a: 'एक सच्ची याद, एक धन्यवाद और आगे के लिए दुआ। जैसे: "आपने जो नोट्स दिए थे, वो आज भी मेरे पास हैं। शुक्रिया, और बोर्ड के लिए ऑल द बेस्ट!" ऊपर सीनियर्स, जूनियर्स, टीचर्स और ऑफ़िस के साथियों के लिए अलग संदेश हैं।' },
      { q: 'स्कूल की फ़ेयरवेल पार्टी कब होती है?', a: 'ज़्यादातर स्कूलों में जनवरी या फ़रवरी में, कक्षा 12 की बोर्ड परीक्षा से पहले। तारीख़ हर स्कूल अपने हिसाब से रखता है।' },
      { q: 'दो मिनट का फ़ेयरवेल भाषण कैसे दें?', a: 'नमस्ते और धन्यवाद से शुरू करें, दो-तीन यादें सुनाएँ, टीचर्स और माता-पिता का शुक्रिया करें, और जूनियर्स को एक सलाह देकर शुभकामना के साथ ख़त्म करें। किसी का नाम लेकर मज़ाक़ न उड़ाएँ।' },
      { q: 'टीचर को फ़ेयरवेल पर क्या दें?', a: 'हाथ से लिखा कार्ड या पूरी क्लास के साइन वाला एक पन्ना सबसे ज़्यादा याद रहता है। संदेश छोटा और आदर वाला रखें।' },
      { q: 'क्या इन संदेशों को कॉपी कर सकते हैं?', a: 'हाँ, ये सब हमारे अपने लिखे हैं। आप इन्हें मुफ़्त कॉपी करके WhatsApp, Instagram, कार्ड या स्लैम बुक में लिख सकते हैं।' },
    ],
  },
];

export const WISHES_EXAM_I18N = {
  en: {
    exam: {
      name: 'All the Best for Exams',
      greet: 'all the best for your exams',
      intro: 'The board exam season is coming: CBSE theory exams begin on 16 February 2027 and most state boards hold theirs in February–March. Here are 40+ original “all the best” wishes in Hindi and English: from parents to a son or daughter, from friends, brothers and sisters, from teachers to students, and short statuses. Every message trusts the effort and leaves out marks and comparison.',
      about: [
        'A short message before an exam means a lot to a student. At that moment they do not need new information; they need reassurance that what they have studied is enough and that, whatever the result, the family stands with them. So the best messages are short, calm and say nothing about marks.',
        'The most useful advice for parents: do not compare. Lines like “your cousin got 95%” or “this time you must score 90” only add fear. Write instead “write what you know, calmly”, “start with the questions you know best” and “we are proud of you”. Remind them to drink water and sleep properly.',
        'Timing matters too. Phones are not allowed in exam centres and students are inside by 10 am, so send your wish the evening before or before they leave home. In a friends’ group, one “all the best” is better than a late-night debate about which chapter will come.',
        'After the paper, skip “how did it go, how many marks will you get?”. Ask “you must be tired, want something to eat?” and talk about the next paper. Board exam dates and a free study timetable maker are on our board exam page.',
      ],
      moreWishes: [
        'Read every question twice and answer once — calmly. All the best!',
        'You have prepared for this day for months. Go and enjoy showing what you know.',
        'Sending you calm, confidence and a steady hand. Good luck for the paper!',
      ],
      faq: [
        { q: 'How do I write an “all the best for exam” message?', a: 'Keep it short and reassuring and leave out marks. For example: “All the best! Write what you have learnt, calmly. We are proud of you.” Above are separate messages from parents, friends, siblings and teachers.' },
        { q: 'When do the board exams 2027 start?', a: 'CBSE theory exams begin on 16 February 2027: Class 10 until 9 March and Class 12 until 9 April. Most state boards also hold exams in February–March; check your own board’s official date sheet.' },
        { q: 'When should I send the wish?', a: 'The evening before the paper, or before the student leaves home. Phones are not allowed in exam centres, so a message sent after 10 am is read only after the paper.' },
        { q: 'What should parents not say before an exam?', a: 'Comparisons with other children, targets like “you need this many marks” and reminders of past mistakes. Give trust instead, and look after food, water and sleep.' },
        { q: 'Can I copy these messages?', a: 'Yes. They are written by us and free to copy for WhatsApp, Instagram or SMS. “Copy both” copies the Hindi and English lines together.' },
      ],
    },
    farewell: {
      name: 'Farewell Wishes',
      greet: 'all the best for the new journey',
      intro: 'Schools usually hold farewell parties in January–February, just before the board exams, when Class 11 says goodbye to Class 12. Here are 40+ original farewell wishes in Hindi and English: from juniors to seniors, from seniors to juniors and teachers, for a colleague leaving the job, and short statuses, plus how to put together a two-minute farewell speech.',
      about: [
        'A farewell is a day for thanks, not sadness. A good message has three things: one true memory, one thank-you and one wish for the road ahead. “You were the best senior” means less than “I still have the notes you gave me before the test”.',
        'For juniors: the seniors’ board exams are only weeks away, so pair your good wishes with a light memory, and keep any joke kind. For teachers, keep it short and respectful; a handwritten card is remembered longer than an expensive gift.',
        'A two-minute farewell speech: greet everyone and say thank you; share two or three memories (the first day, a trip, something a teacher said); thank the teachers and parents; end with one piece of advice for the juniors and good wishes for all. Never make fun of anyone by name.',
        'When a colleague leaves the office, mention something specific about their work and say you will stay in touch. On retirement, respect and wishes for a restful life go down best.',
      ],
      moreWishes: [
        'Here’s to the friendships that started in this classroom and will last much longer. Farewell and good luck!',
        'Thank you for every lesson, in class and outside it. We will carry them with us.',
      ],
      faq: [
        { q: 'What should I write in a farewell message?', a: 'One true memory, a thank-you and a wish for the future. For example: “I still have the notes you gave me. Thank you, and all the best for the boards!” Above are separate messages for seniors, juniors, teachers and office colleagues.' },
        { q: 'When are school farewell parties held?', a: 'In most schools in January or February, before the Class 12 board exams. Each school fixes its own date.' },
        { q: 'How do I give a two-minute farewell speech?', a: 'Start with a greeting and thanks, share two or three memories, thank the teachers and parents, and end with advice for the juniors and good wishes. Never make fun of anyone by name.' },
        { q: 'What should I give a teacher at a farewell?', a: 'A handwritten card, or one page signed by the whole class, is remembered most. Keep the message short and respectful.' },
        { q: 'Can I copy these messages?', a: 'Yes. They are written by us and free to copy for WhatsApp, Instagram, a card or a slam book.' },
      ],
    },
  },
  hinglish: {
    exam: {
      name: 'Exam ke liye All the Best Wishes',
      greet: 'exam ke liye dher saari shubhkamnayein',
      intro: 'Board exam ka mausam aa raha hai: CBSE ki theory pariksha 16 February 2027 se hai aur zyada state board February–March mein. Yahan exam ke liye 40+ nayi "All the Best" wishes hain: Mummy-Papa ki taraf se bete-beti ke liye, doston, bhai-behen aur teacher ki taraf se students ke liye, aur chhote status. Har message Hindi aur English dono mein hai, aur sabmein ek hi baat hai: mehnat par bharosa, numberon ka dabaav nahi.',
      about: [
        'Exam se pehle ka ek chhota message bachche ke liye bahut maayne rakhta hai. Us waqt use nayi jaankari nahi, bharosa chahiye: ki usne jo padha hai woh kaafi hai, aur result jo bhi ho, ghar wale uske saath hain. Isliye achhe message chhote, shaant hote hain aur numberon ki baat nahi karte.',
        'Mummy-Papa ke liye sabse kaam ki baat: tulna mat kijiye. "Sharma ji ka beta" ya "is baar 95% chahiye" jaisi baatein ghabrahat badhati hain. Iski jagah likhiye "jitna padha hai, aaram se likhna", "pehle woh sawaal karna jo achhe se aate hain", "humein tum par garv hai".',
        'Message kab bhejein, ye bhi zaroori hai. Exam centre mein phone nahi le jaate, aur subah 10 baje tak bachcha andar hota hai, isliye wish pichhli shaam ya ghar se nikalne se pehle bhejein.',
        'Paper ke baad "kaisa gaya, kitne number aayenge" poochhne se bachein. Poochhein "thak gaye hoge, kuch khaoge?" aur agle paper ki baat karein. Board exam ki tareekhein aur padhai ka time table banane ka tool hamare board exam page par hai.',
      ],
      wishes: [
        'All the best! Jitna padha hai, aaram se aur bharose se likhna — baaki sab achha hoga.',
        'Tumhari mehnat humne roz dekhi hai. Kal bas usi par bharosa rakhna. Exam ke liye shubhkamnayein!',
        'Gehri saans lo, paper dhyaan se padho aur jo achhe se aata hai, pehle wahi karo. All the best!',
        'Ek paper tumhe tay nahi karta. Tum usse kahin bade ho. All the best, champion!',
        'Pen, admit card aur paani ki bottle rakh li? Bas, ab apne upar bharosa bhi rakh lo. Best of luck!',
        'Exam ke liye dher saara pyaar aur aashirwaad. Jo bhi ho, humein tum par garv hai.',
      ],
      faq: [
        { q: 'Exam ke liye "All the Best" kaise likhein?', a: 'Chhota aur bharose wala message likhein, numberon ka zikr na karein. Jaise: "All the best! Jitna padha hai, aaram se likhna. Humein tum par garv hai."' },
        { q: 'Board exam 2027 kab se hai?', a: 'CBSE ki theory pariksha 16 February 2027 se shuru hai: Class 10 ki 9 March tak aur Class 12 ki 9 April tak. Zyada state board bhi February–March mein exam lete hain.' },
        { q: 'Wish kab bhejni chahiye?', a: 'Paper se pichhli shaam ya subah ghar se nikalne se pehle. Exam centre mein phone nahi hota, isliye 10 baje ke baad bheja message paper ke baad hi padha jayega.' },
        { q: 'Exam se pehle bachche ko kya nahi kehna chahiye?', a: 'Doosre bachchon se tulna, "itne number chahiye" jaisi shartein aur purani galtiyon ki yaad. Iski jagah bharosa dein, khaana-paani aur neend ka dhyaan rakhein.' },
        { q: 'Kya in messages ko copy kar sakte hain?', a: 'Haan, ye sab hamare apne likhe hain. Aap inhe muft copy karke WhatsApp, Instagram ya SMS par bhej sakte hain.' },
      ],
    },
    farewell: {
      name: 'Farewell Wishes',
      greet: 'naye safar ke liye dher saari shubhkamnayein',
      intro: 'School mein farewell party aam taur par January–February mein hoti hai, board exam se theek pehle, jab Class 11 ke bachche Class 12 ko vida karte hain. Yahan 40+ nayi farewell wishes hain: juniors ki taraf se seniors ke liye, seniors ki taraf se juniors aur teachers ke liye, naukri chhod rahe saathi ke liye, aur chhote status. Saath mein do minute ki farewell speech kaise banayein, ye bhi.',
      about: [
        'Farewell dukh ka nahi, shukriya kehne ka din hai. Achhe message mein teen cheezein hoti hain: ek sachchi yaad, ek dhanyavaad aur aage ke liye ek dua.',
        'Juniors ke liye: seniors ki board exam kuch hi hafte door hoti hai, isliye wish ke saath halki-phulki yaad rakhein, mazaak aisa na ho jo kisi ko chubhe. Teachers ke liye message aadar wala aur chhota rakhein; haath se likha card mehenge tohfe se zyada yaad rehta hai.',
        'Do minute ki farewell speech aise banayein: pehli line mein sabko namaste aur dhanyavaad; phir do-teen yaadein; phir teachers aur Mummy-Papa ka shukriya; aur aakhir mein juniors ke liye ek salaah aur sabke liye shubhkamna.',
        'Office mein kisi saathi ke jaane par unke kaam ki koi khaas baat likhein aur contact banaye rakhne ki baat karein.',
      ],
      wishes: [
        'Alvida nahi, phir milenge! Naye safar ke liye dher saari shubhkamnayein.',
        'Saath bitaye din hamesha yaad rahenge. Aage ki har manzil aapke kadam choome.',
        'School ke galiyare aapke bina soone lagenge. Board exam aur aage ki zindagi ke liye All the Best!',
        'Aapne humein sirf raasta nahi dikhaya, saath bhi chale. Shukriya aur shubhkamnayein.',
        'Nayi jagah, naye log, par hamari dosti wahi. Khoob tarakki karo!',
        'Har vidaai ek nayi shuruaat hai. Aapki nayi shuruaat shaandaar ho.',
      ],
      faq: [
        { q: 'Farewell par kya likhein?', a: 'Ek sachchi yaad, ek dhanyavaad aur aage ke liye dua. Jaise: "Aapne jo notes diye the, woh aaj bhi mere paas hain. Shukriya, aur board ke liye All the Best!"' },
        { q: 'School ki farewell party kab hoti hai?', a: 'Zyada schools mein January ya February mein, Class 12 ki board exam se pehle. Tareekh har school apne hisaab se rakhta hai.' },
        { q: 'Do minute ki farewell speech kaise dein?', a: 'Namaste aur dhanyavaad se shuru karein, do-teen yaadein sunayein, teachers aur Mummy-Papa ka shukriya karein, aur juniors ko ek salaah dekar shubhkamna ke saath khatam karein.' },
        { q: 'Teacher ko farewell par kya dein?', a: 'Haath se likha card ya poori class ke sign wala ek panna sabse zyada yaad rehta hai.' },
        { q: 'Kya in messages ko copy kar sakte hain?', a: 'Haan, ye sab hamare apne likhe hain. Aap inhe muft copy karke WhatsApp, Instagram, card ya slam book mein likh sakte hain.' },
      ],
    },
  },
  bn: {
    exam: {
      name: 'পরীক্ষার শুভেচ্ছা (All the Best)',
      greet: 'পরীক্ষার জন্য অনেক শুভেচ্ছা',
      intro: 'বোর্ড পরীক্ষার মরসুম আসছে: CBSE-র থিওরি পরীক্ষা ১৬ ফেব্রুয়ারি ২০২৭ থেকে, আর বেশিরভাগ রাজ্য বোর্ড ফেব্রুয়ারি–মার্চে। এখানে পরীক্ষার জন্য ৪০+ নতুন "অল দ্য বেস্ট" শুভেচ্ছা আছে: মা-বাবার তরফে ছেলে-মেয়ের জন্য, বন্ধু, ভাই-বোন আর শিক্ষকের তরফে ছাত্রছাত্রীদের জন্য, আর ছোট স্ট্যাটাস। প্রতিটি বার্তা হিন্দি আর English-এ, আর সবেতেই একটা কথা: পরিশ্রমে ভরসা, নম্বরের চাপ নয়।',
      about: [
        'পরীক্ষার আগে একটা ছোট বার্তা ছাত্রছাত্রীর কাছে অনেক কিছু। তখন তার নতুন তথ্য দরকার নেই, দরকার ভরসা: যা পড়েছে তা যথেষ্ট, আর ফল যা-ই হোক, বাড়ির লোক পাশে আছে। তাই ভালো বার্তা ছোট, শান্ত, আর নম্বরের কথা বলে না।',
        'মা-বাবার জন্য সবচেয়ে কাজের কথা: তুলনা করবেন না। "পাশের বাড়ির ছেলে ৯৫% পেয়েছে" বা "এবার ৯০ চাই" ধরনের কথা ভয় বাড়ায়। তার বদলে লিখুন "যা পড়েছ, শান্ত হয়ে লেখো", "যেগুলো ভালো পারো আগে সেগুলো করো", "আমরা তোমায় নিয়ে গর্বিত"।',
        'কখন পাঠাবেন সেটাও জরুরি। পরীক্ষাকেন্দ্রে ফোন নেওয়া যায় না, আর সকাল ১০টার মধ্যে ছাত্রছাত্রী ভেতরে চলে যায়, তাই শুভেচ্ছা আগের সন্ধ্যায় বা বাড়ি থেকে বেরোনোর আগে পাঠান।',
        'পরীক্ষার পরে "কেমন হলো, কত নম্বর পাবে" জিজ্ঞেস না করাই ভালো। জিজ্ঞেস করুন "ক্লান্ত লাগছে? কিছু খাবে?" আর পরের পরীক্ষার কথা বলুন। বোর্ড পরীক্ষার তারিখ আর পড়ার টাইম টেবিল বানানোর টুল আমাদের বোর্ড পরীক্ষার পাতায় আছে।',
      ],
      wishes: [
        'অল দ্য বেস্ট! যা পড়েছ, শান্ত মনে আর ভরসা নিয়ে লেখো — বাকিটা ভালোই হবে।',
        'তোমার পরিশ্রম আমরা রোজ দেখেছি। কাল শুধু তার ওপর ভরসা রেখো। পরীক্ষার শুভেচ্ছা!',
        'গভীর শ্বাস নাও, প্রশ্নপত্র মন দিয়ে পড়ো আর যেটা ভালো পারো আগে সেটা করো। অল দ্য বেস্ট!',
        'একটা পরীক্ষা তোমাকে মাপে না। তুমি তার চেয়ে অনেক বড়। অল দ্য বেস্ট!',
        'কলম, অ্যাডমিট কার্ড আর জলের বোতল নিয়েছ? এবার নিজের ওপর ভরসাটাও নিয়ে নাও। শুভেচ্ছা!',
        'পরীক্ষার জন্য অনেক ভালোবাসা আর আশীর্বাদ। যা-ই হোক, আমরা তোমায় নিয়ে গর্বিত।',
      ],
      faq: [
        { q: 'পরীক্ষার জন্য "অল দ্য বেস্ট" কীভাবে লিখব?', a: 'ছোট আর ভরসা দেওয়া বার্তা লিখুন, নম্বরের কথা বাদ দিন। যেমন: "অল দ্য বেস্ট! যা পড়েছ, শান্ত হয়ে লেখো। আমরা তোমায় নিয়ে গর্বিত।"' },
        { q: 'বোর্ড পরীক্ষা ২০২৭ কবে থেকে?', a: 'CBSE-র থিওরি পরীক্ষা ১৬ ফেব্রুয়ারি ২০২৭ থেকে: দশম শ্রেণির ৯ মার্চ আর দ্বাদশের ৯ এপ্রিল পর্যন্ত। বেশিরভাগ রাজ্য বোর্ডও ফেব্রুয়ারি–মার্চে পরীক্ষা নেয়; নিজের বোর্ডের সরকারি সূচি দেখুন।' },
        { q: 'শুভেচ্ছা কখন পাঠানো উচিত?', a: 'পরীক্ষার আগের সন্ধ্যায় বা সকালে বাড়ি থেকে বেরোনোর আগে। পরীক্ষাকেন্দ্রে ফোন থাকে না, তাই ১০টার পরে পাঠানো বার্তা পরীক্ষার পরেই পড়া হবে।' },
        { q: 'পরীক্ষার আগে সন্তানকে কী বলা উচিত নয়?', a: 'অন্যের সঙ্গে তুলনা, "এত নম্বর চাই" ধরনের শর্ত আর পুরনো ভুলের কথা। তার বদলে ভরসা দিন, খাওয়া-জল আর ঘুমের খেয়াল রাখুন।' },
        { q: 'এই বার্তাগুলো কপি করা যায়?', a: 'হ্যাঁ, এগুলো আমাদের নিজেদের লেখা। বিনামূল্যে কপি করে WhatsApp, Instagram বা SMS-এ পাঠাতে পারেন।' },
      ],
    },
    farewell: {
      name: 'বিদায় (ফেয়ারওয়েল) শুভেচ্ছা',
      greet: 'নতুন পথচলার জন্য অনেক শুভেচ্ছা',
      intro: 'স্কুলে ফেয়ারওয়েল সাধারণত জানুয়ারি–ফেব্রুয়ারিতে হয়, বোর্ড পরীক্ষার ঠিক আগে, যখন একাদশ শ্রেণি দ্বাদশকে বিদায় জানায়। এখানে ৪০+ নতুন বিদায়ের শুভেচ্ছা আছে: জুনিয়রদের তরফে সিনিয়রদের জন্য, সিনিয়রদের তরফে জুনিয়র আর শিক্ষকদের জন্য, চাকরি ছেড়ে যাওয়া সহকর্মীর জন্য, আর ছোট স্ট্যাটাস। সঙ্গে দু মিনিটের বিদায়ী ভাষণ কীভাবে সাজাবেন, তাও।',
      about: [
        'বিদায়ের দিন দুঃখের নয়, ধন্যবাদ জানানোর। ভালো বার্তায় তিনটে জিনিস থাকে: একটা সত্যি স্মৃতি, একটা ধন্যবাদ আর সামনের জন্য একটা শুভকামনা।',
        'জুনিয়রদের জন্য: সিনিয়রদের বোর্ড পরীক্ষা কয়েক সপ্তাহ দূরে, তাই শুভেচ্ছার সঙ্গে হালকা স্মৃতি রাখুন, ঠাট্টা যেন কাউকে আঘাত না করে। শিক্ষকদের বার্তা ছোট আর শ্রদ্ধার রাখুন; হাতে লেখা কার্ড দামি উপহারের চেয়ে বেশি মনে থাকে।',
        'দু মিনিটের বিদায়ী ভাষণ: সবাইকে নমস্কার আর ধন্যবাদ; দু-তিনটে স্মৃতি; শিক্ষক আর মা-বাবাকে ধন্যবাদ; আর শেষে জুনিয়রদের জন্য একটা পরামর্শ আর সবার জন্য শুভেচ্ছা।',
        'অফিসে কোনো সহকর্মী চলে গেলে তাঁর কাজের কোনো বিশেষ কথা লিখুন আর যোগাযোগ রাখার কথা বলুন।',
      ],
      wishes: [
        'বিদায় নয়, আবার দেখা হবে! নতুন পথচলার জন্য অনেক শুভেচ্ছা।',
        'একসঙ্গে কাটানো দিনগুলো সবসময় মনে থাকবে। সামনের প্রতিটি লক্ষ্য তোমার হোক।',
        'তোমায় ছাড়া স্কুলের বারান্দা ফাঁকা লাগবে। বোর্ড পরীক্ষা আর সামনের জীবনের জন্য অল দ্য বেস্ট!',
        'তুমি শুধু পথ দেখাওনি, সঙ্গেও হেঁটেছ। ধন্যবাদ আর শুভেচ্ছা।',
        'নতুন জায়গা, নতুন মানুষ, কিন্তু আমাদের বন্ধুত্ব একই। অনেক এগিয়ে যাও!',
        'প্রতিটি বিদায় একটা নতুন শুরু। তোমার নতুন শুরু দারুণ হোক।',
      ],
      faq: [
        { q: 'বিদায়ের বার্তায় কী লিখব?', a: 'একটা সত্যি স্মৃতি, একটা ধন্যবাদ আর ভবিষ্যতের শুভকামনা। যেমন: "তোমার দেওয়া নোটগুলো এখনও আমার কাছে আছে। ধন্যবাদ, আর বোর্ডের জন্য অল দ্য বেস্ট!"' },
        { q: 'স্কুলের ফেয়ারওয়েল কবে হয়?', a: 'বেশিরভাগ স্কুলে জানুয়ারি বা ফেব্রুয়ারিতে, দ্বাদশের বোর্ড পরীক্ষার আগে। তারিখ প্রতিটি স্কুল নিজে ঠিক করে।' },
        { q: 'দু মিনিটের বিদায়ী ভাষণ কীভাবে দেব?', a: 'নমস্কার আর ধন্যবাদ দিয়ে শুরু, দু-তিনটে স্মৃতি, শিক্ষক আর মা-বাবাকে ধন্যবাদ, আর জুনিয়রদের একটা পরামর্শ দিয়ে শুভেচ্ছায় শেষ।' },
        { q: 'বিদায়ে শিক্ষককে কী দেব?', a: 'হাতে লেখা কার্ড বা পুরো ক্লাসের সই করা একটা পাতা সবচেয়ে বেশি মনে থাকে।' },
        { q: 'এই বার্তাগুলো কপি করা যায়?', a: 'হ্যাঁ, এগুলো আমাদের নিজেদের লেখা। বিনামূল্যে কপি করে WhatsApp, Instagram, কার্ড বা স্ল্যাম বুকে লিখতে পারেন।' },
      ],
    },
  },
};

const PAR = H('👨‍👩‍👧 माँ-पापा की ओर से बेटे-बेटी के लिए', '👨‍👩‍👧 From parents to a son or daughter', '👨‍👩‍👧 Mummy-Papa ki taraf se bete-beti ke liye', '👨‍👩‍👧 মা-বাবার তরফে ছেলে-মেয়ের জন্য');
const FRI = H('🤝 दोस्तों के लिए', '🤝 For friends', '🤝 Doston ke liye', '🤝 বন্ধুদের জন্য');
const SIB = H('👫 भाई-बहन के लिए', '👫 For a brother or sister', '👫 Bhai-behen ke liye', '👫 ভাই-বোনের জন্য');
const TEA = H('👩‍🏫 टीचर की ओर से छात्रों के लिए', '👩‍🏫 From a teacher to students', '👩‍🏫 Teacher ki taraf se students ke liye', '👩‍🏫 শিক্ষকের তরফে ছাত্রছাত্রীদের জন্য');
const SHORT = H('✨ छोटी शुभकामनाएँ (स्टेटस)', '✨ Short wishes (status)', '✨ Chhoti wishes (status)', '✨ ছোট শুভেচ্ছা (স্ট্যাটাস)');

const SEN = H('🎓 जूनियर्स की ओर से सीनियर्स के लिए', '🎓 From juniors to seniors', '🎓 Juniors ki taraf se seniors ke liye', '🎓 জুনিয়রদের তরফে সিনিয়রদের জন্য');
const JUN = H('🌱 सीनियर्स की ओर से जूनियर्स के लिए', '🌱 From seniors to juniors', '🌱 Seniors ki taraf se juniors ke liye', '🌱 সিনিয়রদের তরফে জুনিয়রদের জন্য');
const TCH = H('🙏 टीचर्स के लिए', '🙏 For teachers', '🙏 Teachers ke liye', '🙏 শিক্ষকদের জন্য');
const COL = H('💼 ऑफ़िस के साथी के लिए', '💼 For a colleague leaving', '💼 Office ke saathi ke liye', '💼 চলে যাওয়া সহকর্মীর জন্য');

export const PAIRS_EXAM = {
  exam: [
    ['parents', PAR, [
      ['बेटा, जितना पढ़ा है उतना ही काफ़ी है। आराम से लिखना, हम बाहर तुम्हारा इंतज़ार करेंगे।', 'Beta, what you have studied is enough. Write calmly; we will be waiting for you outside.'],
      ['बिटिया, तुम्हारी रात-रात की मेहनत हमने देखी है। आज बस उस पर भरोसा रखना। ऑल द बेस्ट!', 'Beti, we have seen your late nights of hard work. Today, just trust it. All the best!'],
      ['नंबर जो भी आएँ, तुम हमारे लिए वही रहोगे जो आज हो — हमारा गर्व। शुभकामनाएँ!', 'Whatever the marks, you will stay what you are to us today — our pride. Good luck!'],
      ['नाश्ता करके जाना, पानी पीते रहना और पेपर पहले पूरा पढ़ना। बाक़ी तुम संभाल लोगे।', 'Eat breakfast, keep drinking water and read the whole paper first. You will handle the rest.'],
      ['आज रात जल्दी सो जाना; किताब से ज़्यादा काम कल ताज़ा दिमाग़ आएगा। ऑल द बेस्ट!', 'Sleep early tonight; a fresh mind will help more tomorrow than one more chapter. All the best!'],
      ['हमने तुम्हें पास होने के लिए नहीं, सीखने के लिए पढ़ाया है। जाओ, जो सीखा है वो दिखाओ।', 'We sent you to school to learn, not just to pass. Go and show what you have learnt.'],
      ['पापा ऑफ़िस से और मम्मी घर से तुम्हारे लिए दुआ कर रहे हैं। ऑल द बेस्ट, हमारे स्टार!', 'Papa from the office and Mummy from home are praying for you. All the best, our star!'],
    ]],
    ['friends', FRI, [
      ['यार, जो पढ़ा है वही आएगा — और जो नहीं पढ़ा, वो मेरे पेपर में आएगा! ऑल द बेस्ट 😄', 'Buddy, what you studied will come — and what you skipped will come in my paper! All the best 😄'],
      ['ग्रुप चैट बंद, फ़ोन साइलेंट। कल पेपर के बाद मिलते हैं। बेस्ट ऑफ़ लक!', 'Group chat off, phone on silent. See you after the paper tomorrow. Best of luck!'],
      ['तू हमेशा मुझे सवाल समझाता था — आज वही सब तेरे काम आएगा। ऑल द बेस्ट, दोस्त!', 'You always explained questions to me — today all of it will help you. All the best, friend!'],
      ['घबराहट सबको होती है; बस पहले पाँच मिनट शांत रहना, फिर सब याद आएगा।', 'Everyone gets nervous; stay calm for the first five minutes and it will all come back.'],
      ['पेपर के बाद समोसे मेरी तरफ़ से — पर पहले पेपर फाड़ के आना! ऑल द बेस्ट।', 'Samosas on me after the paper — but first go and ace it! All the best.'],
      ['जिस दिन का इंतज़ार था, वो आ गया। चल, साथ में पास होते हैं! ऑल द बेस्ट।', 'The day we waited for is here. Come on, let’s pass it together! All the best.'],
      ['तेरे नोट्स ने मुझे बचाया था, अब तेरी मेहनत तुझे बचाएगी। बेस्ट ऑफ़ लक!', 'Your notes saved me; now your hard work will carry you. Best of luck!'],
    ]],
    ['siblings', SIB, [
      ['दीदी, तुम सबसे मेहनती हो। आज बस अपने ऊपर भरोसा रखना। ऑल द बेस्ट!', 'Didi, you are the hardest worker I know. Today, just believe in yourself. All the best!'],
      ['भैया, टेंशन मत लो — मैंने तुम्हारे लिए पेन भी चेक कर दिए हैं। बेस्ट ऑफ़ लक!', 'Bhaiya, don’t worry — I have even checked your pens for you. Best of luck!'],
      ['छोटे, जल्दी मत करना, हर सवाल ध्यान से पढ़ना। तू कर लेगा।', 'Little one, don’t rush, read every question carefully. You can do it.'],
      ['पेपर के बाद तुम्हारा पसंदीदा खाना बनेगा, पक्का। जाओ, अच्छे से लिखो!', 'Your favourite food is waiting after the paper, promise. Go and write well!'],
      ['तुम्हारे जीतने पर सबसे ज़्यादा ताली मैं बजाऊँगा। ऑल द बेस्ट!', 'I will clap the loudest when you win. All the best!'],
      ['याद है, तुमने मुझे पहाड़े सिखाए थे? आज मेरी बारी है कहने की: तुम कर लोगे!', 'Remember how you taught me my tables? Today it’s my turn to say: you can do it!'],
    ]],
    ['teacher', TEA, [
      ['प्यारे बच्चो, आपने साल भर मेहनत की है। अब शांत मन से उसका फल लीजिए। सबको शुभकामनाएँ!', 'Dear students, you have worked hard all year. Now collect its fruit with a calm mind. Good luck to all!'],
      ['पेपर मिलते ही पहले पूरा पढ़ें, समय बाँटें और साफ़ लिखें। मुझे आप सब पर भरोसा है।', 'When you get the paper, read it fully, divide your time and write neatly. I trust every one of you.'],
      ['जो सवाल न आए उस पर अटकिए मत; आगे बढ़िए और आख़िर में लौटिए। ऑल द बेस्ट!', 'Don’t get stuck on a question you can’t do; move on and come back at the end. All the best!'],
      ['आप सिर्फ़ मेरी क्लास नहीं, मेरा गर्व हैं। जाइए और अपना सबसे अच्छा दीजिए।', 'You are not just my class, you are my pride. Go and give your best.'],
      ['परीक्षा के बाद भी याद रखिए: सीखना नंबरों से बड़ा है। शुभकामनाएँ!', 'Even after the exam, remember: learning is bigger than marks. Best wishes!'],
      ['आख़िरी दस मिनट उत्तर दोबारा पढ़ने के लिए रखिए; छोटी ग़लतियाँ वहीं पकड़ी जाती हैं।', 'Keep the last ten minutes to read your answers again; that is where small mistakes get caught.'],
      ['डर को एक तरफ़ रखिए और तैयारी को आगे। आप सब बहुत अच्छा करेंगे। ऑल द बेस्ट!', 'Put the fear aside and the preparation in front. You will all do very well. All the best!'],
    ]],
    ['short', SHORT, [
      ['ऑल द बेस्ट! 📝', 'All the best! 📝'],
      ['शांत मन, साफ़ लिखावट, पूरा भरोसा। 💪', 'Calm mind, neat writing, full confidence. 💪'],
      ['तुम कर लोगे! ✨', 'You’ve got this! ✨'],
      ['मेहनत बोलेगी। बेस्ट ऑफ़ लक! 🍀', 'Your hard work will speak. Best of luck! 🍀'],
      ['एक-एक सवाल, एक-एक जीत। 📚', 'One question, one win at a time. 📚'],
      ['पेपर फाड़ के आना! 🔥', 'Go and ace it! 🔥'],
      ['भरोसा रखो, बेस्ट दो। 🌟', 'Trust yourself, give your best. 🌟'],
      ['आज का दिन तुम्हारा है! 🎯', 'Today is your day! 🎯'],
    ]],
  ],
  farewell: [
    ['seniors', SEN, [
      ['भैया-दीदी, आपकी डाँट और मदद दोनों याद आएँगी। बोर्ड के लिए ऑल द बेस्ट!', 'Bhaiya and Didi, we will miss both your scolding and your help. All the best for the boards!'],
      ['पहले दिन जब हम रास्ता भूल गए थे, आपने ही क्लास तक पहुँचाया था। शुक्रिया, और आगे की हर मंज़िल आपकी हो।', 'On our first day, when we got lost, you walked us to class. Thank you, and may every goal ahead be yours.'],
      ['आपके दिए नोट्स अब हमारी विरासत हैं — वादा है, संभाल कर रखेंगे। फ़ेयरवेल की शुभकामनाएँ!', 'Your notes are now our inheritance — we promise to look after them. Happy farewell!'],
      ['स्कूल की टीम अब आपके बिना अधूरी लगेगी। कॉलेज में भी ऐसे ही छा जाना!', 'The school team will feel incomplete without you. Rock college the same way!'],
      ['आप जाएँ तो सही, पर कभी-कभी स्कूल के गेट पर मिलने आते रहना।', 'Go ahead, but drop by the school gate once in a while.'],
      ['आपसे सीखा कि सीनियर होना रौब नहीं, ज़िम्मेदारी है। अब हम भी ऐसे ही बनेंगे।', 'You taught us that being a senior is a responsibility, not a show of power. Now we will try to be the same.'],
      ['आज की पार्टी आपकी, कल की यादें हमारी। ख़ूब तरक़्क़ी करो!', 'Today’s party is yours, tomorrow’s memories are ours. Go far!'],
    ]],
    ['juniors', JUN, [
      ['अब यह स्कूल तुम्हारे हाथ में है — इसे और अच्छा बनाना। हमारी शुभकामनाएँ साथ हैं।', 'The school is in your hands now — make it even better. Our good wishes are with you.'],
      ['जिस बेंच पर हम बैठते थे, उसका ख़याल रखना! पढ़ाई और मस्ती दोनों साथ चलाना।', 'Look after the bench we used to sit on! Keep studies and fun going together.'],
      ['अगले साल तुम्हारी बारी है; अभी से थोड़ी-थोड़ी तैयारी शुरू कर दो। ऑल द बेस्ट!', 'Next year it’s your turn; start preparing a little from now. All the best!'],
      ['इतनी अच्छी फ़ेयरवेल के लिए शुक्रिया, जूनियर्स! तुम सबसे प्यारे हो।', 'Thank you for such a lovely farewell, juniors! You are the best.'],
      ['कोई भी मदद चाहिए तो बस मैसेज कर देना — सीनियर कभी पुराने नहीं होते।', 'If you ever need help, just message — seniors never really leave.'],
      ['नए लोगों का वैसे ही ख़याल रखना जैसे तुमने हमें रखा। शुभकामनाएँ!', 'Look after the newcomers the way you looked after us. Best wishes!'],
      ['हम जा रहे हैं, पर स्कूल की हँसी तुम्हारे साथ छोड़ जा रहे हैं।', 'We are leaving, but we leave the school’s laughter with you.'],
    ]],
    ['teachers', TCH, [
      ['सर/मैडम, आपने हमें किताबों से आगे जीना सिखाया। इसके लिए हमेशा आभारी रहेंगे।', 'Sir/Ma’am, you taught us to live beyond the books. We will always be grateful.'],
      ['आपकी हर डाँट में फ़िक्र थी, यह आज समझ आता है। धन्यवाद, और आशीर्वाद बनाए रखिए।', 'Today we understand that every scolding of yours came with care. Thank you, and keep blessing us.'],
      ['आपके पढ़ाए पहले चैप्टर से आज की फ़ेयरवेल तक — हर दिन कुछ सीखा। प्रणाम।', 'From the first chapter you taught to today’s farewell — we learnt something every day. Our respects.'],
      ['हम कहीं भी पहुँचें, उस सफ़र में आपका हिस्सा रहेगा। धन्यवाद, गुरुजी।', 'Wherever we reach, you will be part of that journey. Thank you, Guruji.'],
      ['बोर्ड से पहले आपका आख़िरी आशीर्वाद चाहिए — बाक़ी मेहनत हम करेंगे।', 'We need your last blessing before the boards — we will do the hard work.'],
      ['आप जैसे टीचर की वजह से स्कूल घर जैसा लगा। हमेशा याद रहेंगे।', 'Because of teachers like you, school felt like home. You will always be remembered.'],
      ['आपने हमें पास होना नहीं, सोचना सिखाया। इसके लिए दिल से शुक्रिया।', 'You taught us to think, not just to pass. Thank you from the heart.'],
    ]],
    ['colleague', COL, [
      ['आपके साथ काम करना सीखने जैसा था। नई कंपनी में भी ख़ूब तरक़्क़ी करें।', 'Working with you was a learning experience. Wishing you great success in the new company.'],
      ['आपकी टीम की कमी हर मीटिंग में खलेगी। संपर्क में रहिएगा!', 'Every meeting will miss you. Do stay in touch!'],
      ['नई ज़िम्मेदारी, नई ऊँचाई — आप हर जगह कमाल करेंगे। शुभकामनाएँ!', 'New role, new heights — you will do brilliantly anywhere. Best wishes!'],
      ['चाय ब्रेक की बातें और डेडलाइन की रातें, दोनों याद आएँगी। ऑल द बेस्ट!', 'We will miss both the tea-break chats and the deadline nights. All the best!'],
      ['रिटायरमेंट मुबारक! बरसों की मेहनत के बाद अब आराम और परिवार का समय। सेहतमंद रहिए।', 'Happy retirement! After years of hard work, now it’s time for rest and family. Stay healthy.'],
      ['आप जिस टीम में जाएँगे, वह भाग्यशाली होगी। हमारी शुभकामनाएँ साथ हैं।', 'Whichever team you join will be lucky. Our good wishes go with you.'],
      ['आपने नए लोगों को जिस धैर्य से सिखाया, वो हम आगे भी अपनाएँगे। शुक्रिया और शुभकामनाएँ!', 'We will carry on the patience with which you taught every newcomer. Thank you, and best wishes!'],
    ]],
    ['short', SHORT, [
      ['अलविदा नहीं, फिर मिलेंगे! 👋', 'Not goodbye, see you soon! 👋'],
      ['यादें हमेशा, दोस्ती हमेशा। 💛', 'Memories forever, friendship forever. 💛'],
      ['नया सफ़र, नई उड़ान। ✈️', 'New journey, new flight. ✈️'],
      ['क्लास ख़त्म, कहानी नहीं। 🎓', 'Class over, story not. 🎓'],
      ['शुक्रिया, स्कूल! 🏫', 'Thank you, school! 🏫'],
      ['ख़ूब तरक़्क़ी करो! 🌟', 'Go far! 🌟'],
      ['फिर मिलेंगे, किसी नए मोड़ पर। 🤝', 'We will meet again, at some new turn. 🤝'],
    ]],
  ],
};

export const TITLES_EXAM = {
  exam: {
    hi: 'परीक्षा के लिए शुभकामनाएँ — 40+ ऑल द बेस्ट मैसेज हिंदी और English में (बोर्ड परीक्षा 2027) | NextGrade',
    en: 'All the Best for Exam Wishes in Hindi and English — 40+ Messages for Board Exams 2027 | NextGrade',
    hinglish: 'All the Best for Exam Wishes Hindi English — 40+ Board Exam 2027 Messages | NextGrade',
    bn: 'পরীক্ষার শুভেচ্ছা — ৪০+ অল দ্য বেস্ট বার্তা হিন্দি আর English-এ (বোর্ড পরীক্ষা ২০২৭) | NextGrade',
  },
  farewell: {
    hi: 'फ़ेयरवेल की शुभकामनाएँ — 40+ विदाई संदेश हिंदी और English में (सीनियर्स, टीचर्स, ऑफ़िस) + भाषण टिप्स | NextGrade',
    en: 'Farewell Wishes in Hindi and English — 40+ Messages for Seniors, Teachers and Colleagues + Speech Tips | NextGrade',
    hinglish: 'Farewell Wishes Hindi English — 40+ Messages for Seniors, Teachers, Office + Speech Tips | NextGrade',
    bn: 'বিদায়ের শুভেচ্ছা — ৪০+ ফেয়ারওয়েল বার্তা হিন্দি আর English-এ (সিনিয়র, শিক্ষক, অফিস) | NextGrade',
  },
};

export const DESC_EXAM = {
  exam: {
    hi: 'बोर्ड परीक्षा 2027 के लिए 40+ "ऑल द बेस्ट" शुभकामनाएँ हिंदी और English में — माँ-पापा, दोस्त, भाई-बहन और टीचर की ओर से, बिना नंबरों के दबाव के। कब भेजें, क्या न कहें।',
    en: '40+ “all the best for exam” wishes in Hindi and English for board exams 2027 — from parents, friends, siblings and teachers, with no pressure about marks. When to send and what not to say.',
    hinglish: 'Board exam 2027 ke liye 40+ "All the Best" wishes Hindi aur English mein — Mummy-Papa, dost, bhai-behen aur teacher ki taraf se, bina number ke dabaav ke.',
    bn: 'বোর্ড পরীক্ষা ২০২৭-এর জন্য ৪০+ "অল দ্য বেস্ট" শুভেচ্ছা হিন্দি আর English-এ — মা-বাবা, বন্ধু, ভাই-বোন আর শিক্ষকের তরফে, নম্বরের চাপ ছাড়া।',
  },
  farewell: {
    hi: 'स्कूल फ़ेयरवेल और ऑफ़िस विदाई के लिए 40+ शुभकामनाएँ हिंदी और English में — जूनियर्स से सीनियर्स, टीचर्स और साथियों के लिए, साथ में दो मिनट का भाषण कैसे दें।',
    en: '40+ farewell wishes in Hindi and English for school farewells and office goodbyes — juniors to seniors, teachers and colleagues, plus how to give a two-minute farewell speech.',
    hinglish: 'School farewell aur office vidaai ke liye 40+ wishes Hindi aur English mein — juniors se seniors, teachers aur saathiyon ke liye, saath mein do minute ki speech kaise dein.',
    bn: 'স্কুলের ফেয়ারওয়েল আর অফিসের বিদায়ের জন্য ৪০+ শুভেচ্ছা হিন্দি আর English-এ — সিনিয়র, শিক্ষক আর সহকর্মীদের জন্য, সঙ্গে দু মিনিটের ভাষণের টিপস।',
  },
};

export const WISH_LINKS_EXAM = {
  exam: {
    hi: ['परीक्षा की तैयारी के लिए', [['/board-exam/', '📚 बोर्ड परीक्षा 2027 — कितने दिन बाक़ी'], ['/board-exam/cbse-class-10-date-sheet-2027/', '📅 कक्षा 10 डेट शीट'], ['/board-exam/cbse-class-12-date-sheet-2027/', '📅 कक्षा 12 डेट शीट'], ['/board-exam/study-timetable/', '🗓️ पढ़ाई का टाइम टेबल'], ['/wishes/farewell/', '🎓 फ़ेयरवेल की शुभकामनाएँ']]],
    en: ['For exam preparation', [['/board-exam/', '📚 Board exams 2027 — days left'], ['/board-exam/cbse-class-10-date-sheet-2027/', '📅 Class 10 date sheet'], ['/board-exam/cbse-class-12-date-sheet-2027/', '📅 Class 12 date sheet'], ['/board-exam/study-timetable/', '🗓️ Study timetable'], ['/wishes/farewell/', '🎓 Farewell wishes']]],
    hinglish: ['Exam ki taiyari ke liye', [['=/board-exam/', '📚 Board exam 2027 — kitne din baaki'], ['=/board-exam/cbse-class-10-date-sheet-2027/', '📅 Class 10 date sheet'], ['=/board-exam/cbse-class-12-date-sheet-2027/', '📅 Class 12 date sheet'], ['=/board-exam/study-timetable/', '🗓️ Padhai ka time table']]],
    bn: ['পরীক্ষার প্রস্তুতির জন্য', [['=/en/board-exam/', '📚 Board exams 2027 — days left'], ['=/en/board-exam/cbse-class-10-date-sheet-2027/', '📅 Class 10 date sheet'], ['=/en/board-exam/cbse-class-12-date-sheet-2027/', '📅 Class 12 date sheet']]],
  },
  farewell: {
    hi: ['स्कूल के लिए और', [['/wishes/exam/', '📝 परीक्षा के लिए शुभकामनाएँ'], ['/board-exam/', '📚 बोर्ड परीक्षा 2027'], ['/speech/', '🎤 भाषण']]],
    en: ['More for school', [['/wishes/exam/', '📝 All the best for exams'], ['/board-exam/', '📚 Board exams 2027'], ['/speech/', '🎤 Speeches']]],
    hinglish: ['School ke liye aur', [['/wishes/exam/', '📝 Exam ke liye All the Best'], ['=/board-exam/', '📚 Board exam 2027'], ['/speech/', '🎤 Speech']]],
    bn: ['স্কুলের জন্য আরও', [['/wishes/exam/', '📝 পরীক্ষার শুভেচ্ছা'], ['=/en/board-exam/', '📚 Board exams 2027'], ['/speech/', '🎤 বক্তৃতা']]],
  },
};
