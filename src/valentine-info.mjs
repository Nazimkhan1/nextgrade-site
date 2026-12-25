/**
 * Two information pages for Valentine season (user 25 Dec 2026: "valentine specials aur related pages banao jaankari
 * wala taki logo ko pata chale"; "page aisa rahe ki Google usko noindex na karne bole").
 *  - /valentines-day/        why 14 February is celebrated: history told honestly (fact vs legend), India, 2027 date box,
 *                            Pulwama remembrance, Vasant Panchami, timeline, FAQ, sources.
 *  - /valentine-gift-ideas/  gift ideas by relation and by budget (₹), handmade, long distance, what not to do.
 * Few pages, each strong (CONTENT-QUALITY-RULES.md). Own text, family-friendly, no brands, no affiliate links.
 * Facts checked 25 Dec 2026 (sources listed on the page): Wikipedia "Saint Valentine" + "Valentine's Day" (citing the
 * Catholic Encyclopedia, Calendarium Romanum 1969, Oruch 1981 / Kelly 1986), The Conversation (Chaucer), Wikipedia
 * "2019 Pulwama attack". 2027 weekdays computed (7 Feb Sun, 11 Feb Thu, 14 Feb Sun); Vasant Panchami 11 Feb 2027 from
 * src/festival-dates.mjs. Bangla text: needs a speaker check. Next year: change the date box, timeline last row stays.
 */
const L4 = (hi, en, hinglish, bn) => ({ hi, en, hinglish, bn });
const SRC = [
  ['https://en.wikipedia.org/wiki/Saint_Valentine', 'Wikipedia — Saint Valentine'],
  ['https://en.wikipedia.org/wiki/Valentine%27s_Day', 'Wikipedia — Valentine’s Day'],
  ['https://theconversation.com/valentines-days-connection-with-love-was-probably-invented-by-chaucer-and-other-14th-century-poets-199544', 'The Conversation — Chaucer and Valentine’s Day'],
  ['https://en.wikipedia.org/wiki/2019_Pulwama_attack', 'Wikipedia — 2019 Pulwama attack'],
];
const CHECKED = L4('तथ्य आख़िरी बार जाँचे गए: 25 दिसंबर 2026 · NextGrade टीम', 'Facts last checked: 25 December 2026 · NextGrade team', 'Facts aakhri baar check kiye: 25 December 2026 · NextGrade team', 'তথ্য শেষ যাচাই: ২৫ ডিসেম্বর ২০২৬ · NextGrade টিম');

// ---------------------------------------------------------------- page 1: why Valentine's Day is celebrated
const WHY = {
  hi: {
    nav: 'वैलेंटाइन डे क्यों मनाया जाता है',
    t: 'वैलेंटाइन डे क्यों मनाया जाता है? इतिहास और 2027 की तारीख़ | NextGrade',
    d: 'वैलेंटाइन डे 14 फ़रवरी को क्यों मनाया जाता है: संत वैलेंटाइन कौन थे, क्या इतिहास है और क्या कहानी, भारत में वैलेंटाइन वीक और 2027 की तारीख़ (रविवार)।',
    h1: '❤️ वैलेंटाइन डे क्यों मनाया जाता है? पूरा इतिहास आसान भाषा में',
    ans: 'वैलेंटाइन डे हर साल 14 फ़रवरी को मनाया जाता है। इसका नाम संत वैलेंटाइन पर है, जो तीसरी सदी में रोम के पास शहीद हुए एक ईसाई पादरी माने जाते हैं। पर इस दिन का प्यार से रिश्ता बहुत बाद में, चौदहवीं सदी की अंग्रेज़ी कविता से जुड़ा। आज यह दिन जीवनसाथी के साथ-साथ दोस्तों और परिवार से प्यार जताने का दिन भी है।',
    boxH: 'वैलेंटाइन डे 2027 — तारीख़ और दिन',
    box: [['वैलेंटाइन डे 2027', '14 फ़रवरी, रविवार'], ['वैलेंटाइन वीक', '7 फ़रवरी (रविवार, रोज़ डे) से 14 फ़रवरी तक'], ['वसंत पंचमी 2027', '11 फ़रवरी, गुरुवार (प्रॉमिस डे के दिन)'], ['पुलवामा की याद', '14 फ़रवरी 2019 — 40 CRPF जवान शहीद']],
    secs: [
      { h: 'संत वैलेंटाइन कौन थे — क्या पक्का पता है', p: [
        'सच यह है कि संत वैलेंटाइन के जीवन के बारे में बहुत कम बातें पक्की हैं। पुराने चर्च रिकॉर्ड में इटली के कम से कम दो लोगों का नाम वैलेंटाइन मिलता है, जिन्हें 14 फ़रवरी से जोड़ा जाता है — एक रोम के पादरी, जो लगभग 269 ईस्वी में शहीद हुए और रोम की फ़्लामिनिया सड़क (Via Flaminia) के किनारे दफ़नाए गए; दूसरे तेर्नी शहर के बिशप। कई विद्वान मानते हैं कि हो सकता है ये दोनों कहानियाँ एक ही व्यक्ति की हों।',
        'आठवीं सदी की चर्च की किताबों में 14 फ़रवरी को संत वैलेंटाइन का पर्व दर्ज मिलता है। 1969 में कैथोलिक चर्च ने इस पर्व को अपने आम कैलेंडर से हटाकर स्थानीय कैलेंडरों पर छोड़ दिया, क्योंकि चर्च के अपने शब्दों में उनके नाम और फ़्लामिनिया सड़क पर दफ़नाए जाने के सिवा उनके बारे में कुछ भी पता नहीं है। यानी जिस संत के नाम पर पूरी दुनिया यह दिन मनाती है, उनके बारे में इतिहास लगभग चुप है।',
      ] },
      { h: 'जो कहानियाँ सुनाई जाती हैं — कहानी और इतिहास का फ़र्क़', p: [
        'वैलेंटाइन डे के बारे में सबसे मशहूर कहानी यह है कि रोम के राजा क्लॉडियस द्वितीय ने सैनिकों की शादी पर रोक लगा दी थी और संत वैलेंटाइन छिपकर उनकी शादियाँ करवाते थे। यह कहानी बहुत बाद में जोड़ी गई; इतिहासकारों को ऐसी किसी रोक का कोई सबूत नहीं मिलता। दूसरी कहानी में वे जेलर की अंधी बेटी की आँखें ठीक करते हैं, और एक और कहानी में मौत से पहले उसे चिट्ठी लिखते हैं, जिसके अंत में "तुम्हारा वैलेंटाइन" लिखा था। यह चिट्ठी वाली बात अठारहवीं सदी के आसपास की कहानियों में आती है, पुराने रिकॉर्ड में नहीं।',
        'यह भी अक्सर लिखा जाता है कि वैलेंटाइन डे रोम के पुराने त्योहार "लुपरकेलिया" की जगह शुरू हुआ। इतिहासकार कहते हैं कि इसका भी कोई ठोस सबूत नहीं है। इसलिए इन कहानियों को मान्यता या लोककथा की तरह पढ़ें — ये प्यार और हिम्मत की अच्छी सीख देती हैं, पर इन्हें पक्का इतिहास कहना सही नहीं।',
      ] },
      { h: 'प्यार से रिश्ता कैसे जुड़ा — चॉसर की कविता', p: [
        'संत वैलेंटाइन के दिन और रोमांटिक प्यार का सबसे पुराना लिखित रिश्ता अंग्रेज़ कवि जेफ़्री चॉसर की कविता "पार्लमेंट ऑफ़ फ़ाउल्स" (लगभग 1380 के दशक) में मिलता है। इसमें लिखा है कि "संत वैलेंटाइन के दिन" सारे पक्षी अपना जोड़ा चुनने आते हैं। इतिहासकार जैक ओरुच जैसे विद्वानों को इससे पहले का ऐसा कोई रिश्ता नहीं मिला, इसलिए कई लोग मानते हैं कि यह परंपरा चॉसर और उनके समय के कवियों से शुरू हुई।',
        'इसके बाद यह चलन यूरोप के अमीर घरानों में फैला। फ़्रांस के ड्यूक चार्ल्स ऑफ़ ऑर्लियां ने 1415 की अज़िनकोर्ट लड़ाई के बाद इंग्लैंड में क़ैद रहते हुए अपनी पत्नी के लिए प्रेम-कविताएँ लिखीं, जिन्हें सबसे पुराने बचे "वैलेंटाइन" में गिना जाता है। 1477 में मार्जरी ब्रूज़ नाम की एक युवती ने अपने होने वाले पति जॉन पैस्टन को चिट्ठी में "मेरे प्यारे वैलेंटाइन" लिखा — यह अंग्रेज़ी का सबसे पुराना ज्ञात वैलेंटाइन पत्र माना जाता है।',
      ] },
      { h: 'कार्ड, गुलाब और बाज़ार — दिन बड़ा कैसे हुआ', p: [
        'अठारहवीं-उन्नीसवीं सदी में इंग्लैंड में हाथ से लिखे प्रेम-संदेश भेजने का चलन बढ़ा। 1840 में ब्रिटेन में सस्ती डाक (पेनी पोस्ट) शुरू हुई तो कार्ड भेजना आसान और सस्ता हो गया, और लोग बिना नाम लिखे भी कार्ड भेजने लगे। अमेरिका में एस्थर हाउलैंड नाम की महिला ने 1847 के बाद काग़ज़ की जाली (लेस) वाले वैलेंटाइन कार्ड बड़ी संख्या में बनाकर बेचने शुरू किए।',
        'बीसवीं सदी में कार्ड कंपनियों, फूल, चॉकलेट और तोहफ़ों की दुकानों ने इसे बड़ा बाज़ार बना दिया। इसी वजह से कई लोग इसे "बाज़ार का त्योहार" भी कहते हैं। यह आलोचना ध्यान रखने लायक़ है — इस दिन की असली भावना किसी महँगे तोहफ़े में नहीं, सच्चे शब्दों और साथ बिताए समय में है।',
      ] },
      { h: 'भारत में वैलेंटाइन डे और वैलेंटाइन वीक', p: [
        'भारत में वैलेंटाइन डे का चलन 1990 के दशक में तेज़ी से बढ़ा, जब सैटेलाइट टीवी चैनल आए, अर्थव्यवस्था खुली और शहरों में ग्रीटिंग कार्ड व गिफ़्ट की दुकानें बढ़ीं। कॉलेजों और बड़े शहरों से शुरू होकर यह धीरे-धीरे छोटे शहरों तक पहुँचा।',
        'भारत (और आसपास के देशों) की एक अपनी परंपरा है "वैलेंटाइन वीक" — 7 फ़रवरी रोज़ डे से 14 फ़रवरी वैलेंटाइन डे तक, हर दिन का अलग नाम: रोज़ डे, प्रपोज़ डे, चॉकलेट डे, टेडी डे, प्रॉमिस डे, हग डे, किस डे। पश्चिमी देशों में यह सात दिन वाली परंपरा आम नहीं है। इसे किसने शुरू किया, इसका कोई पक्का रिकॉर्ड नहीं मिलता; यह गिफ़्ट दुकानों, कॉलेजों और बाद में सोशल मीडिया से फैली। हर दिन का मतलब और तारीख़ हमारी वैलेंटाइन वीक लिस्ट में है।',
      ] },
      { h: 'अलग-अलग राय — सब अपनी तरह मनाते हैं', p: [
        'भारत में इस दिन को लेकर लोगों की राय अलग-अलग है, और यह स्वाभाविक है। बहुत से लोग इसे जीवनसाथी के साथ मनाते हैं; कई इसे दोस्ती का दिन मानते हैं और दोस्तों को पीला गुलाब या कार्ड देते हैं; कई परिवार इस दिन माँ-बाप, भाई-बहन और बच्चों से प्यार जताते हैं। कुछ लोग और संगठन इसे विदेशी या बाज़ारी चलन मानकर नहीं मनाते, और कुछ लोग बस इसे आम दिन की तरह बिताना पसंद करते हैं।',
        'आप जो भी चुनें, दो बातें हर हाल में ज़रूरी हैं: किसी पर दबाव न डालें और किसी की "ना" का सम्मान करें। जो मनाना चाहें वे शालीनता से मनाएँ, जो न मनाना चाहें उनकी पसंद का भी सम्मान हो। प्यार और आदर ज़ोर-ज़बरदस्ती से नहीं आते।',
      ] },
      { h: '14 फ़रवरी — पुलवामा के शहीदों की याद', p: [
        '14 फ़रवरी 2019 को जम्मू-कश्मीर के पुलवामा ज़िले में लेथपोरा के पास, जम्मू-श्रीनगर हाईवे पर CRPF (केंद्रीय रिज़र्व पुलिस बल) के क़ाफ़िले पर आत्मघाती कार बम हमला हुआ, जिसमें 40 जवान शहीद हुए। तब से बहुत से भारतीय 14 फ़रवरी को इन जवानों को याद करते हैं — कहीं श्रद्धांजलि सभा होती है, कहीं मोमबत्ती जलाई जाती है, कहीं दो मिनट का मौन रखा जाता है। 2027 में इस घटना को 8 साल पूरे होंगे।',
        'वैलेंटाइन डे मनाने वाले भी इस दिन कुछ पल शहीदों के लिए निकाल सकते हैं — प्यार और देश के लिए आदर एक साथ रह सकते हैं।',
      ] },
      { h: '11 फ़रवरी 2027 — वसंत पंचमी भी', p: [
        '2027 में वैलेंटाइन वीक के बीच, गुरुवार 11 फ़रवरी को वसंत पंचमी है — ज्ञान और कला की देवी माँ सरस्वती की पूजा का दिन और वसंत ऋतु के स्वागत का त्योहार। इसी दिन प्रॉमिस डे भी है। बंगाल, बिहार और पूर्वी भारत में इस दिन स्कूल-कॉलेजों में सरस्वती पूजा होती है, लोग पीले कपड़े पहनते हैं और बच्चों की पढ़ाई की शुरुआत (विद्यारंभ) करवाई जाती है।',
      ] },
    ],
    tlH: 'छोटी टाइमलाइन', tlCols: ['कब', 'क्या हुआ'],
    tl: [['लगभग 269 ईस्वी', 'रोम में वैलेंटाइन नाम के एक पादरी शहीद हुए और फ़्लामिनिया सड़क के किनारे दफ़नाए गए (चर्च के पुराने रिकॉर्ड के अनुसार)।'], ['आठवीं सदी', 'चर्च की किताबों में 14 फ़रवरी को संत वैलेंटाइन का पर्व दर्ज।'], ['लगभग 1380 का दशक', 'चॉसर की कविता "पार्लमेंट ऑफ़ फ़ाउल्स" — वैलेंटाइन के दिन और प्यार का पहला ज्ञात रिश्ता।'], ['1415 के बाद', 'चार्ल्स ऑफ़ ऑर्लियां ने इंग्लैंड की क़ैद में पत्नी के लिए प्रेम-कविताएँ लिखीं।'], ['1477', 'मार्जरी ब्रूज़ ने जॉन पैस्टन को "मेरे प्यारे वैलेंटाइन" लिखा — सबसे पुराना अंग्रेज़ी वैलेंटाइन पत्र।'], ['1840', 'ब्रिटेन में सस्ती डाक (पेनी पोस्ट) — कार्ड भेजना आम हुआ।'], ['1847 के बाद', 'अमेरिका में एस्थर हाउलैंड ने बड़े पैमाने पर वैलेंटाइन कार्ड बेचने शुरू किए।'], ['1969', 'कैथोलिक चर्च ने संत वैलेंटाइन का पर्व आम कैलेंडर से हटाकर स्थानीय कैलेंडरों पर छोड़ा।'], ['1990 का दशक', 'सैटेलाइट टीवी और खुली अर्थव्यवस्था के साथ भारत के शहरों में वैलेंटाइन डे फैला।'], ['बाद के वर्ष', 'भारत में 7 से 14 फ़रवरी का "वैलेंटाइन वीक" लोकप्रिय हुआ।'], ['14 फ़रवरी 2019', 'पुलवामा हमला — CRPF के 40 जवान शहीद।']],
    faqH: 'अक्सर पूछे जाने वाले सवाल',
    faq: [
      ['वैलेंटाइन डे क्यों मनाया जाता है?', 'यह संत वैलेंटाइन की याद का दिन है, जो तीसरी सदी में रोम में शहीद हुए एक पादरी माने जाते हैं। चौदहवीं सदी से अंग्रेज़ी कविता में यह दिन प्यार से जुड़ गया और धीरे-धीरे पूरी दुनिया में प्यार जताने का दिन बन गया।'],
      ['वैलेंटाइन डे 2027 कब है और किस दिन है?', '14 फ़रवरी 2027, रविवार को। वैलेंटाइन वीक रविवार 7 फ़रवरी (रोज़ डे) से शुरू होगा।'],
      ['क्या संत वैलेंटाइन के छिपकर शादी करवाने की कहानी सच है?', 'इसका कोई ऐतिहासिक सबूत नहीं है। इतिहासकारों को राजा क्लॉडियस द्वितीय की ऐसी किसी रोक का रिकॉर्ड नहीं मिलता; यह कहानी बाद में जोड़ी गई मानी जाती है।'],
      ['क्या वैलेंटाइन डे रोम के लुपरकेलिया त्योहार से निकला है?', 'यह बात अक्सर कही जाती है, पर इतिहासकारों के अनुसार इसका ठोस सबूत नहीं है। प्यार से इस दिन का पहला लिखित रिश्ता चॉसर की कविता में मिलता है।'],
      ['क्या विदेशों में भी रोज़ डे, प्रपोज़ डे वाला वैलेंटाइन वीक मनाया जाता है?', 'आम तौर पर नहीं। सात दिन वाला वैलेंटाइन वीक भारत और आसपास के देशों में ज़्यादा लोकप्रिय है; पश्चिमी देशों में मुख्य रूप से सिर्फ़ 14 फ़रवरी मनाई जाती है।'],
      ['14 फ़रवरी को पुलवामा के शहीदों को क्यों याद किया जाता है?', 'क्योंकि 14 फ़रवरी 2019 को पुलवामा में CRPF के क़ाफ़िले पर हमले में 40 जवान शहीद हुए थे। इसलिए बहुत से लोग इस दिन उन्हें श्रद्धांजलि देते हैं।'],
    ],
    srcH: 'स्रोत', srcP: 'इस पेज के ऐतिहासिक तथ्य इन स्रोतों से मिलाए गए हैं (अंग्रेज़ी में)। जहाँ विद्वानों में मतभेद है, वहाँ हमने "माना जाता है" या "कहानी" लिखा है।',
    more: 'आगे पढ़ें',
  },
  en: {
    nav: 'Why Valentine’s Day is celebrated',
    t: 'Why Is Valentine’s Day Celebrated? History, 2027 Date | NextGrade',
    d: 'Why Valentine’s Day is on 14 February: who Saint Valentine was, history vs legend, how it became a day of love, Valentine Week in India and the 2027 date.',
    h1: '❤️ Why Is Valentine’s Day Celebrated? The History, Simply Told',
    ans: 'Valentine’s Day falls on 14 February every year. It is named after Saint Valentine, a Christian priest believed to have been martyred near Rome in the third century. Its link with romantic love came much later, from English poetry of the fourteenth century. Today it is a day to show love not only to a partner but also to friends and family.',
    boxH: 'Valentine’s Day 2027 — date and day',
    box: [['Valentine’s Day 2027', 'Sunday, 14 February'], ['Valentine Week', '7 February (Sunday, Rose Day) to 14 February'], ['Vasant Panchami 2027', 'Thursday, 11 February (same day as Promise Day)'], ['Pulwama remembrance', '14 February 2019 — 40 CRPF personnel killed']],
    secs: [
      { h: 'Who was Saint Valentine — what we really know', p: [
        'The honest answer is: very little. Early church records name at least two men called Valentine in Italy who are linked to 14 February — a priest in Rome, martyred around AD 269 and buried beside the Via Flaminia road, and a bishop of the town of Terni. Many scholars think the two stories may go back to a single person.',
        'Church books from the eighth century already list a feast of Saint Valentine on 14 February. In 1969 the Catholic Church took the feast off its general calendar and left it to local calendars, because — in the Church’s own words — apart from his name, nothing is known of him except that he was buried on the Via Flaminia. So the saint whose name the whole world uses on this day is almost a mystery to historians.',
      ] },
      { h: 'The famous stories — legend versus history', p: [
        'The best-known story says that the Roman emperor Claudius II banned soldiers from marrying and Valentine married couples in secret. This was added much later; historians have found no record of any such ban. Another story says he healed the blind daughter of his jailer, and a still later one says he wrote her a farewell letter signed “from your Valentine”. That letter appears only in tellings from around the eighteenth century, not in early records.',
        'It is also often written that Valentine’s Day replaced the old Roman festival of Lupercalia. Historians say there is no solid evidence for that either. So read these stories as legends — they carry a nice message about love and courage, but they are not established history.',
      ] },
      { h: 'How it became a day of love — Chaucer’s poem', p: [
        'The oldest known written link between Saint Valentine’s Day and romantic love is in the English poet Geoffrey Chaucer’s poem “Parlement of Foules” (Parliament of Fowls), usually dated to the 1380s. It describes all the birds gathering “on Seynt Valentynes day” to choose their mates. Scholars such as Jack Oruch found no earlier link of this kind, which is why many believe the romantic custom began with Chaucer and the poets of his time.',
        'From there the idea spread among Europe’s noble families. Charles, Duke of Orléans, held prisoner in England after the Battle of Agincourt (1415), wrote love poems to his wife that are counted among the oldest surviving valentines. In 1477 a young woman named Margery Brews wrote to her future husband John Paston calling him “my right well-beloved Valentine” — the oldest known valentine letter in English.',
      ] },
      { h: 'Cards, roses and shops — how the day grew', p: [
        'In the eighteenth and nineteenth centuries, sending handwritten love notes became common in England. When Britain introduced cheap postage (the Penny Post) in 1840, cards became easy and cheap to send, and many were sent without a name. In the United States, Esther Howland began selling lace-paper valentine cards made in large numbers after 1847.',
        'In the twentieth century, card companies, florists, chocolate makers and gift shops turned the day into a big market, which is why some people call it a “commercial holiday”. That criticism is worth keeping in mind: the real spirit of the day lies in honest words and time together, not in an expensive gift.',
      ] },
      { h: 'Valentine’s Day and Valentine Week in India', p: [
        'Valentine’s Day spread quickly in India in the 1990s, with satellite TV channels, the opening up of the economy and more greeting-card and gift shops in cities. It started in colleges and big cities and slowly reached smaller towns.',
        'India (and its neighbours) also has its own custom, “Valentine Week” — from Rose Day on 7 February to Valentine’s Day on 14 February, with a name for each day: Rose Day, Propose Day, Chocolate Day, Teddy Day, Promise Day, Hug Day and Kiss Day. This seven-day custom is not common in Western countries. There is no reliable record of who started it; it spread through gift shops, colleges and later social media. Each day’s meaning and date are in our Valentine Week list.',
      ] },
      { h: 'Different views — everyone marks it their own way', p: [
        'People in India see this day in different ways, and that is natural. Many celebrate it with a partner; many treat it as a friendship day and give friends a yellow rose or a card; many families use it to show love to parents, siblings and children. Some people and groups do not celebrate it because they see it as a foreign or commercial custom, and some simply prefer to spend it like any other day.',
        'Whatever you choose, two things always matter: never pressure anyone, and respect a “no”. Those who celebrate can do so with decency, and those who do not should have their choice respected too. Love and respect never come from force.',
      ] },
      { h: '14 February — remembering the Pulwama martyrs', p: [
        'On 14 February 2019, a suicide car bomb attacked a convoy of the CRPF (Central Reserve Police Force) near Lethpora in Jammu and Kashmir’s Pulwama district, on the Jammu–Srinagar highway, killing 40 personnel. Since then many Indians remember them on 14 February — with tribute meetings, candles or two minutes of silence. In 2027 it will be eight years since the attack.',
        'People who celebrate Valentine’s Day can also take a quiet moment for the martyrs — love and respect for the country can go together.',
      ] },
      { h: '11 February 2027 — Vasant Panchami too', p: [
        'In 2027, Vasant Panchami falls in the middle of Valentine Week, on Thursday, 11 February — the day of Goddess Saraswati, goddess of learning and the arts, and the festival that welcomes spring. It is also Promise Day. In Bengal, Bihar and eastern India, schools and colleges hold Saraswati Puja that day, people wear yellow, and many children begin their first lessons (vidyarambh).',
      ] },
    ],
    tlH: 'A short timeline', tlCols: ['When', 'What happened'],
    tl: [['around AD 269', 'A priest named Valentine is martyred in Rome and buried beside the Via Flaminia (according to early church records).'], ['8th century', 'Church books list a feast of Saint Valentine on 14 February.'], ['1380s', 'Chaucer’s “Parlement of Foules” — the first known link between Valentine’s Day and love.'], ['after 1415', 'Charles of Orléans, a prisoner in England, writes love poems to his wife.'], ['1477', 'Margery Brews calls John Paston “my right well-beloved Valentine” — the oldest known English valentine letter.'], ['1840', 'Cheap postage (the Penny Post) in Britain — sending cards becomes common.'], ['after 1847', 'Esther Howland starts selling valentine cards in large numbers in the USA.'], ['1969', 'The Catholic Church moves Saint Valentine’s feast from its general calendar to local calendars.'], ['1990s', 'With satellite TV and economic opening, Valentine’s Day spreads in Indian cities.'], ['later years', 'The 7–14 February “Valentine Week” becomes popular in India.'], ['14 Feb 2019', 'Pulwama attack — 40 CRPF personnel killed.']],
    faqH: 'Frequently asked questions',
    faq: [
      ['Why is Valentine’s Day celebrated?', 'It is the feast day of Saint Valentine, believed to be a priest martyred in Rome in the third century. From the fourteenth century English poetry linked the day with love, and slowly it became a day to express love around the world.'],
      ['When is Valentine’s Day 2027 and what day is it?', 'Sunday, 14 February 2027. Valentine Week starts on Sunday, 7 February (Rose Day).'],
      ['Is the story of Saint Valentine marrying soldiers in secret true?', 'There is no historical evidence for it. Historians have found no record of such a ban by Emperor Claudius II; the story is thought to be a later addition.'],
      ['Did Valentine’s Day come from the Roman festival Lupercalia?', 'That is often said, but historians say there is no solid evidence. The first written link between the day and love is in Chaucer’s poem.'],
      ['Is Valentine Week with Rose Day and Propose Day celebrated abroad too?', 'Not usually. The seven-day Valentine Week is mostly popular in India and nearby countries; in the West mainly 14 February is marked.'],
      ['Why are the Pulwama martyrs remembered on 14 February?', 'Because on 14 February 2019, 40 CRPF personnel were killed in an attack on their convoy in Pulwama. Many people pay tribute to them on this day.'],
    ],
    srcH: 'Sources', srcP: 'The history on this page was checked against these sources. Where scholars disagree, we say “believed” or call it a story.',
    more: 'Read next',
  },
  hinglish: {
    nav: 'Valentine Day kyon manaya jaata hai',
    t: 'Valentine Day Kyon Manaya Jaata Hai? History, 2027 Date | NextGrade',
    d: 'Valentine Day 14 February ko kyon manaya jaata hai: Sant Valentine kaun the, itihaas aur kahani ka farq, India mein Valentine Week aur 2027 ki date.',
    h1: '❤️ Valentine Day Kyon Manaya Jaata Hai? Poora Itihaas Aasaan Bhasha Mein',
    ans: 'Valentine Day har saal 14 February ko manaya jaata hai. Iska naam Sant Valentine par hai, jo teesri sadi mein Rome ke paas shaheed hue ek Isaai paadri maane jaate hain. Par is din ka pyaar se rishta bahut baad mein, chaudahvi sadi ki English kavita se juda. Aaj yeh din jeevansaathi ke saath-saath doston aur parivaar se pyaar jataane ka din bhi hai.',
    boxH: 'Valentine Day 2027 — date aur din',
    box: [['Valentine Day 2027', '14 February, Sunday'], ['Valentine Week', '7 February (Sunday, Rose Day) se 14 February tak'], ['Vasant Panchami 2027', '11 February, Thursday (Promise Day wale din)'], ['Pulwama ki yaad', '14 February 2019 — 40 CRPF jawaan shaheed']],
    secs: [
      { h: 'Sant Valentine kaun the — kya pakka pata hai', p: [
        'Sach yeh hai ki Sant Valentine ke jeevan ke baare mein bahut kam baatein pakki hain. Puraane church records mein Italy ke kam se kam do logon ka naam Valentine milta hai, jinhe 14 February se joda jaata hai — ek Rome ke paadri, jo lagbhag 269 AD mein shaheed hue aur Rome ki Via Flaminia sadak ke kinaare dafnaaye gaye; doosre Terni shehar ke bishop. Kai vidwaan maante hain ki ho sakta hai yeh dono kahaniyaan ek hi insaan ki hon.',
        'Aathvi sadi ki church ki kitaabon mein 14 February ko Sant Valentine ka parv darj milta hai. 1969 mein Catholic Church ne is parv ko apne aam calendar se hata kar local calendars par chhod diya, kyunki church ke apne shabdon mein unke naam aur Via Flaminia par dafnaaye jaane ke siva unke baare mein kuch bhi pata nahi hai. Yaani jis sant ke naam par poori duniya yeh din manaati hai, unke baare mein itihaas lagbhag chup hai.',
      ] },
      { h: 'Jo kahaniyaan sunaayi jaati hain — kahani aur itihaas ka farq', p: [
        'Valentine Day ki sabse mashhoor kahani yeh hai ki Rome ke raja Claudius II ne sainikon ki shaadi par rok laga di thi aur Sant Valentine chhup kar unki shaadiyaan karwaate the. Yeh kahani bahut baad mein jodi gayi; itihaaskaaron ko aisi kisi rok ka koi saboot nahi milta. Doosri kahani mein woh jailer ki andhi beti ki aankhein theek karte hain, aur ek aur kahani mein maut se pehle use chitthi likhte hain jiske ant mein "tumhara Valentine" likha tha. Yeh chitthi wali baat athaarahvi sadi ke aaspaas ki kahaniyon mein aati hai, puraane records mein nahi.',
        'Yeh bhi aksar likha jaata hai ki Valentine Day Rome ke puraane tyohaar "Lupercalia" ki jagah shuru hua. Itihaaskaar kehte hain ki iska bhi koi thos saboot nahi hai. Isliye in kahaniyon ko maanyata ya lok-katha ki tarah padhein — yeh pyaar aur himmat ki achhi seekh deti hain, par inhe pakka itihaas kehna sahi nahi.',
      ] },
      { h: 'Pyaar se rishta kaise juda — Chaucer ki kavita', p: [
        'Sant Valentine ke din aur romantic pyaar ka sabse puraana likha hua rishta English kavi Geoffrey Chaucer ki kavita "Parlement of Foules" (lagbhag 1380 ka dashak) mein milta hai. Ismein likha hai ki "Sant Valentine ke din" saare panchhi apna joda chunne aate hain. Jack Oruch jaise vidwaanon ko isse pehle ka aisa koi rishta nahi mila, isliye kai log maante hain ki yeh parampara Chaucer aur unke samay ke kaviyon se shuru hui.',
        'Iske baad yeh chalan Europe ke ameer gharaanon mein faila. France ke Duke Charles of Orléans ne 1415 ki Agincourt ladaai ke baad England mein qaid rehte hue apni patni ke liye prem-kavitaayein likhin, jinhe sabse puraane bache "valentines" mein gina jaata hai. 1477 mein Margery Brews naam ki ek yuvati ne apne hone wale pati John Paston ko chitthi mein "my right well-beloved Valentine" likha — yeh English ka sabse puraana jaana-maana valentine patra maana jaata hai.',
      ] },
      { h: 'Card, gulaab aur bazaar — din bada kaise hua', p: [
        'Athaarahvi-unneesvi sadi mein England mein haath se likhe prem-sandesh bhejne ka chalan badha. 1840 mein Britain mein sasti daak (Penny Post) shuru hui to card bhejna aasaan aur sasta ho gaya, aur log bina naam likhe bhi card bhejne lage. America mein Esther Howland naam ki mahila ne 1847 ke baad kaagaz ki lace wale valentine card badi sankhya mein bana kar bechne shuru kiye.',
        'Beesvi sadi mein card companies, phool, chocolate aur gift ki dukaanon ne ise bada bazaar bana diya. Isi wajah se kai log ise "bazaar ka tyohaar" bhi kehte hain. Yeh aalochana dhyaan rakhne laayak hai — is din ki asli bhaavna kisi mehenge tohfe mein nahi, sachche shabdon aur saath bitaaye samay mein hai.',
      ] },
      { h: 'India mein Valentine Day aur Valentine Week', p: [
        'India mein Valentine Day ka chalan 1990 ke dashak mein tezi se badha, jab satellite TV channel aaye, arthvyavastha khuli aur shehron mein greeting card va gift ki dukaanein badhin. College aur bade shehron se shuru hokar yeh dheere-dheere chhote shehron tak pahuncha.',
        'India (aur aaspaas ke deshon) ki ek apni parampara hai "Valentine Week" — 7 February Rose Day se 14 February Valentine Day tak, har din ka alag naam: Rose Day, Propose Day, Chocolate Day, Teddy Day, Promise Day, Hug Day, Kiss Day. Western deshon mein yeh saat din wali parampara aam nahi hai. Ise kisne shuru kiya, iska koi pakka record nahi milta; yeh gift dukaanon, colleges aur baad mein social media se faili. Har din ka matlab aur date hamari Valentine Week list mein hai.',
      ] },
      { h: 'Alag-alag raay — sab apni tarah manaate hain', p: [
        'India mein is din ko lekar logon ki raay alag-alag hai, aur yeh svaabhaavik hai. Bahut se log ise jeevansaathi ke saath manaate hain; kai ise dosti ka din maante hain aur doston ko peela gulaab ya card dete hain; kai parivaar is din maa-baap, bhai-behen aur bachchon se pyaar jataate hain. Kuch log aur sangathan ise videshi ya bazaari chalan maan kar nahi manaate, aur kuch log bas ise aam din ki tarah bitaana pasand karte hain.',
        'Aap jo bhi chunein, do baatein har haal mein zaroori hain: kisi par dabaav na daalein aur kisi ki "na" ka sammaan karein. Jo manaana chahein woh shaalinta se manaayein, jo na manaana chahein unki pasand ka bhi sammaan ho. Pyaar aur aadar zor-zabardasti se nahi aate.',
      ] },
      { h: '14 February — Pulwama ke shaheedon ki yaad', p: [
        '14 February 2019 ko Jammu-Kashmir ke Pulwama zile mein Lethpora ke paas, Jammu-Srinagar highway par CRPF (Central Reserve Police Force) ke qaafile par aatmghaati car bomb hamla hua, jismein 40 jawaan shaheed hue. Tab se bahut se Bharatiya 14 February ko in jawaanon ko yaad karte hain — kahin shraddhaanjali sabha hoti hai, kahin mombatti jalaayi jaati hai, kahin do minute ka maun rakha jaata hai. 2027 mein is ghatna ko 8 saal poore honge.',
        'Valentine Day manaane wale bhi is din kuch pal shaheedon ke liye nikaal sakte hain — pyaar aur desh ke liye aadar ek saath reh sakte hain.',
      ] },
      { h: '11 February 2027 — Vasant Panchami bhi', p: [
        '2027 mein Valentine Week ke beech, Thursday 11 February ko Vasant Panchami hai — gyaan aur kala ki devi Maa Saraswati ki pooja ka din aur vasant ritu ke swaagat ka tyohaar. Isi din Promise Day bhi hai. Bengal, Bihar aur poorvi Bharat mein is din school-college mein Saraswati Puja hoti hai, log peele kapde pehente hain aur bachchon ki padhaai ki shuruaat (vidyaarambh) karwaayi jaati hai.',
      ] },
    ],
    tlH: 'Chhoti timeline', tlCols: ['Kab', 'Kya hua'],
    tl: [['lagbhag 269 AD', 'Rome mein Valentine naam ke ek paadri shaheed hue aur Via Flaminia sadak ke kinaare dafnaaye gaye (church ke puraane records ke hisaab se).'], ['aathvi sadi', 'Church ki kitaabon mein 14 February ko Sant Valentine ka parv darj.'], ['1380 ka dashak', 'Chaucer ki kavita "Parlement of Foules" — Valentine ke din aur pyaar ka pehla jaana-maana rishta.'], ['1415 ke baad', 'Charles of Orléans ne England ki qaid mein patni ke liye prem-kavitaayein likhin.'], ['1477', 'Margery Brews ne John Paston ko "my right well-beloved Valentine" likha — sabse puraana English valentine patra.'], ['1840', 'Britain mein sasti daak (Penny Post) — card bhejna aam hua.'], ['1847 ke baad', 'America mein Esther Howland ne bade paimaane par valentine card bechne shuru kiye.'], ['1969', 'Catholic Church ne Sant Valentine ka parv aam calendar se hata kar local calendars par chhoda.'], ['1990 ka dashak', 'Satellite TV aur khuli arthvyavastha ke saath India ke shehron mein Valentine Day faila.'], ['baad ke saal', 'India mein 7 se 14 February ka "Valentine Week" popular hua.'], ['14 February 2019', 'Pulwama hamla — CRPF ke 40 jawaan shaheed.']],
    faqH: 'Aksar poochhe jaane wale sawaal',
    faq: [
      ['Valentine Day kyon manaya jaata hai?', 'Yeh Sant Valentine ki yaad ka din hai, jo teesri sadi mein Rome mein shaheed hue ek paadri maane jaate hain. Chaudahvi sadi se English kavita mein yeh din pyaar se jud gaya aur dheere-dheere poori duniya mein pyaar jataane ka din ban gaya.'],
      ['Valentine Day 2027 kab hai aur kis din hai?', '14 February 2027, Sunday ko. Valentine Week Sunday 7 February (Rose Day) se shuru hoga.'],
      ['Kya Sant Valentine ke chhup kar shaadi karwaane ki kahani sach hai?', 'Iska koi aitihaasik saboot nahi hai. Itihaaskaaron ko raja Claudius II ki aisi kisi rok ka record nahi milta; yeh kahani baad mein jodi gayi maani jaati hai.'],
      ['Kya Valentine Day Rome ke Lupercalia tyohaar se nikla hai?', 'Yeh baat aksar kahi jaati hai, par itihaaskaaron ke hisaab se iska thos saboot nahi hai. Pyaar se is din ka pehla likha hua rishta Chaucer ki kavita mein milta hai.'],
      ['Kya videsh mein bhi Rose Day, Propose Day wala Valentine Week manaya jaata hai?', 'Aam taur par nahi. Saat din wala Valentine Week India aur aaspaas ke deshon mein zyada popular hai; Western deshon mein mukhya roop se sirf 14 February manaayi jaati hai.'],
      ['14 February ko Pulwama ke shaheedon ko kyon yaad kiya jaata hai?', 'Kyunki 14 February 2019 ko Pulwama mein CRPF ke qaafile par hamle mein 40 jawaan shaheed hue the. Isliye bahut se log is din unhe shraddhaanjali dete hain.'],
    ],
    srcH: 'Sources', srcP: 'Is page ke aitihaasik tathya in sources se milaaye gaye hain (English mein). Jahan vidwaanon mein matbhed hai, wahan humne "maana jaata hai" ya "kahani" likha hai.',
    more: 'Aage padhein',
  },
  bn: {
    nav: 'ভ্যালেন্টাইনস ডে কেন পালন করা হয়',
    t: 'ভ্যালেন্টাইনস ডে কেন পালন করা হয়? ইতিহাস ও ২০২৭ তারিখ | NextGrade',
    d: 'ভ্যালেন্টাইনস ডে ১৪ ফেব্রুয়ারি কেন: সেন্ট ভ্যালেন্টাইন কে ছিলেন, কোনটা ইতিহাস আর কোনটা গল্প, ভারতে ভ্যালেন্টাইন সপ্তাহ আর ২০২৭-এর তারিখ।',
    h1: '❤️ ভ্যালেন্টাইনস ডে কেন পালন করা হয়? সহজ ভাষায় পুরো ইতিহাস',
    ans: 'ভ্যালেন্টাইনস ডে প্রতি বছর ১৪ ফেব্রুয়ারি পালিত হয়। নামটি সেন্ট ভ্যালেন্টাইনের, যিনি তৃতীয় শতকে রোমের কাছে শহিদ হওয়া একজন খ্রিস্টান যাজক বলে মনে করা হয়। তবে দিনটির সঙ্গে প্রেমের যোগ এসেছে অনেক পরে, চোদ্দো শতকের ইংরেজি কবিতা থেকে। আজ এটি জীবনসঙ্গীর পাশাপাশি বন্ধু আর পরিবারকে ভালোবাসা জানানোর দিনও।',
    boxH: 'ভ্যালেন্টাইনস ডে ২০২৭ — তারিখ আর বার',
    box: [['ভ্যালেন্টাইনস ডে ২০২৭', '১৪ ফেব্রুয়ারি, রবিবার'], ['ভ্যালেন্টাইন সপ্তাহ', '৭ ফেব্রুয়ারি (রবিবার, রোজ ডে) থেকে ১৪ ফেব্রুয়ারি'], ['সরস্বতী পুজো ২০২৭', '১১ ফেব্রুয়ারি, বৃহস্পতিবার (প্রমিস ডে-র দিন)'], ['পুলওয়ামার স্মরণ', '১৪ ফেব্রুয়ারি ২০১৯ — ৪০ জন CRPF জওয়ান শহিদ']],
    secs: [
      { h: 'সেন্ট ভ্যালেন্টাইন কে ছিলেন — কী নিশ্চিত জানা যায়', p: [
        'সত্যি কথা হল, সেন্ট ভ্যালেন্টাইনের জীবন সম্পর্কে খুব কম কথাই নিশ্চিত। পুরোনো গির্জার নথিতে ইতালির অন্তত দুজন ভ্যালেন্টাইনের নাম পাওয়া যায়, যাঁদের ১৪ ফেব্রুয়ারির সঙ্গে যুক্ত করা হয় — রোমের এক যাজক, যিনি আনুমানিক ২৬৯ খ্রিস্টাব্দে শহিদ হন এবং রোমের ভিয়া ফ্লামিনিয়া রাস্তার ধারে সমাহিত হন; আর তের্নি শহরের এক বিশপ। অনেক পণ্ডিত মনে করেন, দুটি গল্প হয়তো একই মানুষের।',
        'আট শতকের গির্জার বইয়েই ১৪ ফেব্রুয়ারি সেন্ট ভ্যালেন্টাইনের পর্ব লেখা আছে। ১৯৬৯ সালে ক্যাথলিক চার্চ পর্বটিকে তাদের সাধারণ ক্যালেন্ডার থেকে সরিয়ে স্থানীয় ক্যালেন্ডারে ছেড়ে দেয়, কারণ চার্চের নিজের কথায়, তাঁর নাম আর ভিয়া ফ্লামিনিয়ায় সমাধি ছাড়া তাঁর সম্পর্কে কিছুই জানা নেই। অর্থাৎ যাঁর নামে সারা পৃথিবী এই দিনটি পালন করে, তাঁর সম্পর্কে ইতিহাস প্রায় নীরব।',
      ] },
      { h: 'যে গল্পগুলো শোনা যায় — গল্প আর ইতিহাসের তফাত', p: [
        'সবচেয়ে বিখ্যাত গল্প হল, রোমের সম্রাট দ্বিতীয় ক্লডিয়াস সৈনিকদের বিয়ে নিষিদ্ধ করেছিলেন আর ভ্যালেন্টাইন গোপনে তাদের বিয়ে দিতেন। এই গল্প অনেক পরে যোগ হয়েছে; ঐতিহাসিকেরা এমন কোনো নিষেধের প্রমাণ পাননি। আরেকটি গল্পে তিনি কারারক্ষীর অন্ধ মেয়ের চোখ সারিয়ে দেন, আর আরও পরের এক গল্পে মৃত্যুর আগে তাকে চিঠি লেখেন, যার শেষে লেখা ছিল "তোমার ভ্যালেন্টাইন"। এই চিঠির কথা আঠারো শতকের কাছাকাছি সময়ের গল্পে পাওয়া যায়, পুরোনো নথিতে নয়।',
        'প্রায়ই লেখা হয়, ভ্যালেন্টাইনস ডে রোমের পুরোনো উৎসব "লুপারকালিয়া"-র জায়গায় শুরু হয়েছিল। ঐতিহাসিকেরা বলেন, এরও কোনো জোরালো প্রমাণ নেই। তাই এই গল্পগুলোকে লোককথা হিসেবে পড়ুন — এগুলো ভালোবাসা আর সাহসের সুন্দর শিক্ষা দেয়, কিন্তু প্রমাণিত ইতিহাস নয়।',
      ] },
      { h: 'ভালোবাসার সঙ্গে যোগ কীভাবে — চসারের কবিতা', p: [
        'সেন্ট ভ্যালেন্টাইনের দিন আর রোমান্টিক প্রেমের সবচেয়ে পুরোনো লিখিত যোগ পাওয়া যায় ইংরেজ কবি জেফ্রি চসারের কবিতা "পার্লামেন্ট অফ ফাউলস"-এ (আনুমানিক ১৩৮০-র দশক)। সেখানে বলা হয়েছে, "সেন্ট ভ্যালেন্টাইনের দিনে" সব পাখি জোড়া বাছতে আসে। জ্যাক ওরুচের মতো পণ্ডিতেরা এর আগের এমন কোনো যোগ খুঁজে পাননি, তাই অনেকে মনে করেন এই রীতি চসার আর তাঁর সময়ের কবিদের হাত ধরেই শুরু।',
        'এরপর এই চল ইউরোপের অভিজাত পরিবারে ছড়ায়। ফ্রান্সের ডিউক চার্লস অফ অর্লিয়াঁ ১৪১৫ সালের অ্যাজিনকোর্টের যুদ্ধের পর ইংল্যান্ডে বন্দি থাকার সময় স্ত্রীর জন্য প্রেমের কবিতা লেখেন, যেগুলিকে টিকে থাকা সবচেয়ে পুরোনো "ভ্যালেন্টাইন"-এর মধ্যে ধরা হয়। ১৪৭৭ সালে মার্জারি ব্রুজ নামে এক তরুণী তাঁর হবু স্বামী জন প্যাস্টনকে চিঠিতে "আমার প্রিয় ভ্যালেন্টাইন" বলে সম্বোধন করেন — এটিকে ইংরেজিতে সবচেয়ে পুরোনো জানা ভ্যালেন্টাইন চিঠি মনে করা হয়।',
      ] },
      { h: 'কার্ড, গোলাপ আর বাজার — দিনটা বড় হল কীভাবে', p: [
        'আঠারো-উনিশ শতকে ইংল্যান্ডে হাতে লেখা প্রেমের বার্তা পাঠানোর চল বাড়ে। ১৮৪০ সালে ব্রিটেনে সস্তা ডাক (পেনি পোস্ট) চালু হলে কার্ড পাঠানো সহজ আর সস্তা হয়ে যায়, আর অনেকে নাম না লিখেও কার্ড পাঠাতে শুরু করেন। আমেরিকায় এস্থার হাওল্যান্ড ১৮৪৭-এর পর কাগজের লেস দেওয়া ভ্যালেন্টাইন কার্ড অনেক সংখ্যায় বানিয়ে বিক্রি শুরু করেন।',
        'বিশ শতকে কার্ড কোম্পানি, ফুল, চকোলেট আর উপহারের দোকান একে বড় বাজারে পরিণত করে। তাই অনেকে একে "বাজারের উৎসব"-ও বলেন। এই সমালোচনা মনে রাখার মতো — দিনটির আসল ভাবনা দামি উপহারে নয়, সত্যি কথায় আর একসঙ্গে কাটানো সময়ে।',
      ] },
      { h: 'ভারতে ভ্যালেন্টাইনস ডে আর ভ্যালেন্টাইন সপ্তাহ', p: [
        'ভারতে ভ্যালেন্টাইনস ডে-র চল দ্রুত বাড়ে ১৯৯০-এর দশকে, যখন স্যাটেলাইট টিভি চ্যানেল এল, অর্থনীতি খুলল আর শহরে গ্রিটিং কার্ড ও উপহারের দোকান বাড়ল। কলেজ আর বড় শহর থেকে শুরু হয়ে এটি ধীরে ধীরে ছোট শহরেও পৌঁছেছে।',
        'ভারত (আর আশপাশের দেশ)-এর নিজস্ব একটি রীতি হল "ভ্যালেন্টাইন সপ্তাহ" — ৭ ফেব্রুয়ারি রোজ ডে থেকে ১৪ ফেব্রুয়ারি ভ্যালেন্টাইনস ডে পর্যন্ত, প্রতিদিনের আলাদা নাম: রোজ ডে, প্রপোজ ডে, চকোলেট ডে, টেডি ডে, প্রমিস ডে, হাগ ডে, কিস ডে। পশ্চিমের দেশগুলোয় এই সাত দিনের রীতি প্রচলিত নয়। কে এটি শুরু করেছিলেন, তার নির্ভরযোগ্য কোনো নথি নেই; এটি উপহারের দোকান, কলেজ আর পরে সোশ্যাল মিডিয়ার মাধ্যমে ছড়িয়েছে। প্রতিদিনের মানে আর তারিখ আমাদের ভ্যালেন্টাইন সপ্তাহের তালিকায় আছে।',
      ] },
      { h: 'নানা মত — সবাই নিজের মতো পালন করেন', p: [
        'ভারতে এই দিন নিয়ে মানুষের মত আলাদা, আর সেটাই স্বাভাবিক। অনেকে জীবনসঙ্গীর সঙ্গে দিনটি পালন করেন; অনেকে একে বন্ধুত্বের দিন মনে করে বন্ধুকে হলুদ গোলাপ বা কার্ড দেন; অনেক পরিবার এই দিনে বাবা-মা, ভাইবোন আর ছোটদের ভালোবাসা জানায়। কিছু মানুষ আর সংগঠন একে বিদেশি বা বাজারি রীতি মনে করে পালন করেন না, আর কেউ কেউ দিনটাকে সাধারণ দিনের মতোই কাটাতে পছন্দ করেন।',
        'আপনি যা-ই বেছে নিন, দুটি কথা সবসময় জরুরি: কাউকে চাপ দেবেন না, আর কারও "না"-কে সম্মান করুন। যাঁরা পালন করতে চান তাঁরা ভদ্রভাবে করুন, যাঁরা চান না তাঁদের পছন্দকেও সম্মান করা হোক। ভালোবাসা আর সম্মান জোর করে আসে না।',
      ] },
      { h: '১৪ ফেব্রুয়ারি — পুলওয়ামার শহিদদের স্মরণ', p: [
        '২০১৯ সালের ১৪ ফেব্রুয়ারি জম্মু-কাশ্মীরের পুলওয়ামা জেলার লেথপোরার কাছে, জম্মু-শ্রীনগর হাইওয়েতে CRPF (কেন্দ্রীয় রিজার্ভ পুলিশ বাহিনী)-এর কনভয়ে আত্মঘাতী গাড়িবোমা হামলায় ৪০ জন জওয়ান শহিদ হন। তারপর থেকে বহু ভারতীয় ১৪ ফেব্রুয়ারি তাঁদের স্মরণ করেন — কোথাও শ্রদ্ধাঞ্জলি সভা, কোথাও মোমবাতি জ্বালানো, কোথাও দু-মিনিট নীরবতা। ২০২৭ সালে এই ঘটনার ৮ বছর পূর্ণ হবে।',
        'যাঁরা ভ্যালেন্টাইনস ডে পালন করেন, তাঁরাও এই দিনে কিছুক্ষণ শহিদদের জন্য রাখতে পারেন — ভালোবাসা আর দেশের প্রতি শ্রদ্ধা একসঙ্গে থাকতে পারে।',
      ] },
      { h: '১১ ফেব্রুয়ারি ২০২৭ — সরস্বতী পুজোও', p: [
        '২০২৭-এ ভ্যালেন্টাইন সপ্তাহের মাঝে, বৃহস্পতিবার ১১ ফেব্রুয়ারি বসন্ত পঞ্চমী — বিদ্যা ও শিল্পের দেবী সরস্বতীর পুজোর দিন আর বসন্তকে বরণ করার উৎসব। এই দিনেই প্রমিস ডে। বাংলায় স্কুল-কলেজে, পাড়ায় পাড়ায় সরস্বতী পুজো হয়, সবাই হলুদ বা বাসন্তী রঙের পোশাক পরেন আর ছোটদের হাতেখড়ি হয়।',
      ] },
    ],
    tlH: 'ছোট্ট সময়রেখা', tlCols: ['কবে', 'কী হয়েছিল'],
    tl: [['আনুমানিক ২৬৯ খ্রিস্টাব্দ', 'রোমে ভ্যালেন্টাইন নামে এক যাজক শহিদ হন এবং ভিয়া ফ্লামিনিয়ার ধারে সমাহিত হন (গির্জার পুরোনো নথি অনুযায়ী)।'], ['আট শতক', 'গির্জার বইয়ে ১৪ ফেব্রুয়ারি সেন্ট ভ্যালেন্টাইনের পর্ব লেখা।'], ['১৩৮০-র দশক', 'চসারের "পার্লামেন্ট অফ ফাউলস" — ভ্যালেন্টাইনের দিন আর প্রেমের প্রথম জানা যোগ।'], ['১৪১৫-র পর', 'চার্লস অফ অর্লিয়াঁ ইংল্যান্ডে বন্দি অবস্থায় স্ত্রীর জন্য প্রেমের কবিতা লেখেন।'], ['১৪৭৭', 'মার্জারি ব্রুজ জন প্যাস্টনকে "আমার প্রিয় ভ্যালেন্টাইন" লেখেন — সবচেয়ে পুরোনো ইংরেজি ভ্যালেন্টাইন চিঠি।'], ['১৮৪০', 'ব্রিটেনে সস্তা ডাক (পেনি পোস্ট) — কার্ড পাঠানো সাধারণ হল।'], ['১৮৪৭-এর পর', 'আমেরিকায় এস্থার হাওল্যান্ড অনেক সংখ্যায় ভ্যালেন্টাইন কার্ড বিক্রি শুরু করেন।'], ['১৯৬৯', 'ক্যাথলিক চার্চ সেন্ট ভ্যালেন্টাইনের পর্ব সাধারণ ক্যালেন্ডার থেকে স্থানীয় ক্যালেন্ডারে সরায়।'], ['১৯৯০-এর দশক', 'স্যাটেলাইট টিভি আর খোলা অর্থনীতির সঙ্গে ভারতের শহরে ভ্যালেন্টাইনস ডে ছড়ায়।'], ['পরের বছরগুলো', 'ভারতে ৭–১৪ ফেব্রুয়ারির "ভ্যালেন্টাইন সপ্তাহ" জনপ্রিয় হয়।'], ['১৪ ফেব্রুয়ারি ২০১৯', 'পুলওয়ামা হামলা — ৪০ জন CRPF জওয়ান শহিদ।']],
    faqH: 'প্রায়ই জিজ্ঞাসিত প্রশ্ন',
    faq: [
      ['ভ্যালেন্টাইনস ডে কেন পালন করা হয়?', 'এটি সেন্ট ভ্যালেন্টাইনের স্মরণের দিন, যিনি তৃতীয় শতকে রোমে শহিদ হওয়া এক যাজক বলে মনে করা হয়। চোদ্দো শতক থেকে ইংরেজি কবিতায় দিনটি প্রেমের সঙ্গে যুক্ত হয় আর ধীরে ধীরে সারা পৃথিবীতে ভালোবাসা জানানোর দিন হয়ে ওঠে।'],
      ['ভ্যালেন্টাইনস ডে ২০২৭ কবে, কী বার?', '১৪ ফেব্রুয়ারি ২০২৭, রবিবার। ভ্যালেন্টাইন সপ্তাহ শুরু রবিবার ৭ ফেব্রুয়ারি (রোজ ডে)।'],
      ['সেন্ট ভ্যালেন্টাইনের গোপনে বিয়ে দেওয়ার গল্প কি সত্যি?', 'এর কোনো ঐতিহাসিক প্রমাণ নেই। সম্রাট দ্বিতীয় ক্লডিয়াসের এমন কোনো নিষেধের নথি ঐতিহাসিকেরা পাননি; গল্পটি পরে যোগ হয়েছে বলে মনে করা হয়।'],
      ['ভ্যালেন্টাইনস ডে কি রোমের লুপারকালিয়া উৎসব থেকে এসেছে?', 'কথাটা প্রায়ই বলা হয়, কিন্তু ঐতিহাসিকদের মতে এর জোরালো প্রমাণ নেই। দিনটির সঙ্গে প্রেমের প্রথম লিখিত যোগ চসারের কবিতায়।'],
      ['বিদেশেও কি রোজ ডে, প্রপোজ ডে-সহ ভ্যালেন্টাইন সপ্তাহ পালিত হয়?', 'সাধারণত না। সাত দিনের ভ্যালেন্টাইন সপ্তাহ মূলত ভারত আর আশপাশের দেশে জনপ্রিয়; পশ্চিমে মূলত শুধু ১৪ ফেব্রুয়ারি পালিত হয়।'],
      ['১৪ ফেব্রুয়ারি পুলওয়ামার শহিদদের কেন স্মরণ করা হয়?', 'কারণ ২০১৯ সালের ১৪ ফেব্রুয়ারি পুলওয়ামায় CRPF কনভয়ে হামলায় ৪০ জন জওয়ান শহিদ হন। তাই অনেকে এই দিনে তাঁদের শ্রদ্ধা জানান।'],
    ],
    srcH: 'সূত্র', srcP: 'এই পাতার ঐতিহাসিক তথ্য এই সূত্রগুলোর সঙ্গে মিলিয়ে দেখা হয়েছে (ইংরেজিতে)। যেখানে পণ্ডিতদের মতভেদ আছে, সেখানে আমরা "মনে করা হয়" বা "গল্প" লিখেছি।',
    more: 'আরও পড়ুন',
  },
};

// ---------------------------------------------------------------- page 2: gift ideas
const GIFT = {
  hi: {
    nav: 'वैलेंटाइन गिफ़्ट आइडिया',
    t: 'वैलेंटाइन गिफ़्ट आइडिया: पत्नी, पति, दोस्त के लिए ₹200 से | NextGrade',
    d: 'वैलेंटाइन गिफ़्ट आइडिया: पत्नी, पति, दोस्त, माँ-बाप, भाई-बहन और बच्चों के लिए; ₹200, ₹500, ₹1000 के बजट में; हाथ से बने और लॉन्ग डिस्टेंस आइडिया।',
    h1: '🎁 वैलेंटाइन गिफ़्ट आइडिया — रिश्ते और बजट के हिसाब से',
    ans: 'सबसे अच्छा वैलेंटाइन गिफ़्ट वह है जो सामने वाले की पसंद दिखाए, आपके बजट में हो और जिसके साथ दो सच्चे शब्द हों। ₹200 से कम में भी हाथ से लिखा ख़त, घर का बना खाना या एक गुलाब बहुत कुछ कह देता है। नीचे पत्नी, पति, दोस्त, माँ-बाप, भाई-बहन और बच्चों के लिए आइडिया हैं, फिर बजट के हिसाब से एक टेबल।',
    box: [['वैलेंटाइन डे 2027', '14 फ़रवरी, रविवार'], ['चॉकलेट डे / टेडी डे', '9 और 10 फ़रवरी'], ['पहले तय करें', 'कितना ख़र्च करना है'], ['सबसे ज़रूरी', 'साथ में एक छोटा नोट']],
    introH: 'तोहफ़ा चुनने से पहले चार सवाल', intro: ['दुकान या ऐप खोलने से पहले बस चार बातें सोच लें: उन्हें सच में क्या पसंद है (उनकी पसंद, आपकी नहीं), उन्हें इन दिनों किस चीज़ की ज़रूरत है, आपका बजट कितना है, और आप क्या कहना चाहते हैं — शुक्रिया, माफ़ी, "मैं साथ हूँ" या "मुझे तुम पर गर्व है"। जवाब मिल गए तो तोहफ़ा अपने आप सूझ जाता है।', 'याद रखें कि बहुत से लोगों को सामान से ज़्यादा समय और ध्यान अच्छा लगता है। इसलिए हर रिश्ते में हमने कम से कम एक ऐसा आइडिया रखा है जिसमें पैसा नहीं, बस आपका समय लगता है।'],
    relH: 'रिश्ते के हिसाब से गिफ़्ट आइडिया',
    rel: [
      ['💑', 'पत्नी के लिए', 'पत्नी अक्सर पूरे घर का ध्यान रखती हैं, इसलिए सबसे बड़ा तोहफ़ा है उन्हें एक दिन का आराम और यह एहसास कि आप उनकी मेहनत देखते हैं।', ['एक दिन का खाना और घर का काम आप संभालें, बिना कहे', 'उनकी पसंदीदा किताब, पौधा या वह चीज़ जो वे कब से "बाद में लूँगी" कह रही थीं', 'शादी या पहली मुलाक़ात की फ़ोटो से छोटा एल्बम', 'हाथ से लिखा ख़त: उनकी तीन बातें जो आपको सबसे अच्छी लगती हैं']],
      ['🤵', 'पति के लिए', 'पति अक्सर अपनी ज़रूरतें टालते रहते हैं। उनकी रोज़ की किसी चीज़ को बेहतर बना देना, या उनके शौक़ के लिए समय देना, उन्हें याद रहता है।', ['रोज़ काम आने वाली अच्छी चीज़: वॉलेट, बेल्ट, मफ़लर या पानी की बोतल', 'उनका पसंदीदा खाना, साथ में बिना फ़ोन वाली शाम', 'उनके शौक़ से जुड़ा कुछ — किताब, पौधे के बीज, क्रिकेट मैच का प्लान', 'एक कार्ड जिसमें लिखें कि आप उनकी किस बात के लिए शुक्रगुज़ार हैं']],
      ['❤️', 'गर्लफ़्रेंड / बॉयफ़्रेंड के लिए', 'नए रिश्ते में बहुत महँगा तोहफ़ा कई बार दबाव जैसा लगता है। हल्का, प्यारा और निजी तोहफ़ा बेहतर रहता है।', ['आपकी पहली बातचीत या पहली मुलाक़ात से जुड़ी कोई छोटी चीज़', 'उनके पसंदीदा गानों की प्लेलिस्ट और एक नोट', 'एक गुलाब और उनकी पसंद की चॉकलेट', 'साथ घूमने का प्लान — किसी पार्क, मंदिर-दरगाह, म्यूज़ियम या चाय की दुकान पर']],
      ['🤝', 'दोस्त के लिए', 'दोस्ती में तोहफ़ा मज़ेदार और काम का हो तो सबसे अच्छा। पीला गुलाब दोस्ती का प्रतीक माना जाता है।', ['पीला गुलाब और एक मज़ेदार कार्ड जिसमें कोई पुरानी याद हो', 'साथ में खाना या चाय — बिल आप भरें', 'उनकी पढ़ाई या काम में मदद आने वाली चीज़: डायरी, पेन, बुकमार्क', 'साथ की पुरानी फ़ोटो का प्रिंट या कोलाज']],
      ['👨‍👩‍👧', 'माँ-बाप के लिए', 'माँ-बाप को सबसे ज़्यादा ख़ुशी आपके समय और आपकी परवाह से मिलती है। यह दिन उन्हें शुक्रिया कहने का अच्छा मौक़ा है।', ['उनके साथ बैठकर पुरानी फ़ोटो देखना और कहानियाँ सुनना', 'उनकी सेहत से जुड़ी चीज़: शॉल, आरामदायक चप्पल, BP मशीन', 'मोबाइल में उनकी कोई परेशानी ठीक कर देना या वीडियो कॉल सिखा देना', 'हाथ से लिखा "शुक्रिया" ख़त — कई माँ-बाप इसे सालों संभालकर रखते हैं']],
      ['👫', 'भाई-बहन के लिए', 'भाई-बहन के बीच तोहफ़ा हल्का-फुल्का और मज़ेदार हो, साथ में थोड़ी तारीफ़।', ['उनकी पसंद की चॉकलेट या मिठाई का डिब्बा', 'बचपन की फ़ोटो वाला कार्ड', 'उनकी पसंद की फ़िल्म साथ देखना', 'उनकी किसी ज़िम्मेदारी में एक दिन हाथ बँटाना']],
      ['🧒', 'बच्चों के लिए', 'बच्चों के लिए यह दिन प्यार और दया सिखाने का मौक़ा है, महँगे सामान का नहीं।', ['रंग, स्केच बुक या कहानी की किताब', 'साथ बैठकर दिल वाला कार्ड बनाना — दादा-दादी या दोस्त के लिए', 'घर पर उनकी पसंद का खाना बनाना और उन्हें मदद करने देना', 'एक छोटा पौधा जिसकी देखभाल वे ख़ुद करें']],
    ],
    budH: 'बजट के हिसाब से गिफ़्ट (₹ में)', budP: 'दाम शहर और दुकान के हिसाब से बदलते हैं; नीचे की रक़म मोटा अंदाज़ा है। बजट जो भी हो, साथ में अपने हाथ से लिखा नोट ज़रूर रखें।',
    budCols: ['बजट', 'आइडिया'],
    bud: [['₹200 से कम', 'एक गुलाब + हाथ से लिखा नोट; घर का बना कार्ड; पसंदीदा चॉकलेट; छोटा पौधा; "ओपन व्हेन" चिट्ठियों का लिफ़ाफ़ा'], ['₹200 – ₹500', 'फ़ोटो प्रिंट या छोटा फ़्रेम; किताब; डायरी और अच्छा पेन; छोटा टेडी; फूलों का छोटा गुलदस्ता'], ['₹500 – ₹1000', 'मग या कुशन पर फ़ोटो प्रिंट; शॉल या मफ़लर; बाहर साथ खाना; फ़ोटो एल्बम; बैठने वाला पौधा गमले के साथ'], ['₹1000 से ज़्यादा', 'घड़ी, वॉलेट या बैग; कोई कोर्स या वर्कशॉप जो वे सीखना चाहते हैं; परिवार के साथ एक दिन की सैर; काम की चीज़ जिसकी उन्हें सच में ज़रूरत है']],
    diyH: 'हाथ से बने (DIY) तोहफ़े', diyP: 'हाथ से बना तोहफ़ा याद इसलिए रहता है क्योंकि उसमें आपका समय दिखता है। इनमें से ज़्यादातर ₹100 से कम में बन जाते हैं:',
    diy: ['मेमोरी जार: छोटी पर्चियों पर साथ की यादें या "तुम्हारी अच्छी बातें" लिखकर काँच के जार में भरें', '"ओपन व्हेन" चिट्ठियाँ: "जब उदास हो तब खोलना", "जब मेरी याद आए तब खोलना" जैसे लिफ़ाफ़े', 'स्क्रैपबुक: टिकट, फ़ोटो, बिल और छोटे नोट चिपकाकर साथ की कहानी', 'अपने हाथ से बना कार्ड या पेंटिंग — कला अच्छी न हो तो भी चलेगा', 'उनका पसंदीदा खाना या मिठाई ख़ुद बनाना', 'एक ऑडियो या वीडियो संदेश, जिसमें आप उनकी कोई बात याद करें'],
    ldH: 'लॉन्ग डिस्टेंस (दूर रहने वालों) के लिए', ldP: 'अगर आप पढ़ाई, नौकरी या फ़ौज की वजह से दूर हैं, तब भी वैलेंटाइन ख़ास हो सकता है:',
    ld: ['वीडियो कॉल पर साथ खाना — दोनों एक ही चीज़ बनाएँ या मँगाएँ', 'उनके शहर में उनका पसंदीदा खाना या फूल डिलीवर करवाएँ', 'डाक से हाथ से लिखा ख़त भेजें — पहुँचने में दिन लगते हैं, इसलिए फ़रवरी की शुरुआत में भेजें', 'एक साथ ऑनलाइन फ़िल्म देखें या साझा प्लेलिस्ट बनाएँ', 'अगली मुलाक़ात की तारीख़ तय करें — इंतज़ार भी एक तोहफ़ा है'],
    dontH: 'क्या न करें — सम्मान सबसे पहले', dontP: 'वैलेंटाइन पर अच्छे इरादे भी कभी-कभी ग़लत तरीक़े से सामने आते हैं। इन बातों का ध्यान रखें:',
    dont: ['जो व्यक्ति आपके रिश्ते में नहीं है, उस पर तोहफ़ा या प्रपोज़ल थोपें नहीं; "ना" को सम्मान से मानें और बार-बार न पूछें', 'सबके सामने ऐसा सरप्राइज़ न दें जिससे सामने वाला शर्मिंदा या दबाव में आ जाए', 'उधार लेकर या बजट से बाहर जाकर महँगा तोहफ़ा न ख़रीदें — इससे रिश्ते में बोझ आता है', 'किसी की निजी फ़ोटो या बातें बिना इजाज़त किसी को न भेजें, सोशल मीडिया पर भी नहीं', 'जिसे आप सिर्फ़ ऑनलाइन जानते हैं, उसे कभी पैसे, गिफ़्ट कार्ड या OTP न भेजें — वैलेंटाइन के आसपास ऐसी ठगी बढ़ जाती है', 'तोहफ़े की क़ीमत से प्यार न तौलें — न अपना, न किसी और का'],
    faqH: 'अक्सर पूछे जाने वाले सवाल',
    faq: [
      ['पत्नी के लिए ₹500 में अच्छा वैलेंटाइन गिफ़्ट क्या है?', 'फ़ोटो प्रिंट या छोटा फ़्रेम, उनकी पसंद की किताब, शॉल या एक पौधा — साथ में हाथ से लिखा नोट। उस दिन घर का काम आप संभालें तो यह तोहफ़े से भी बड़ा लगता है।'],
      ['पति को वैलेंटाइन पर क्या दें?', 'रोज़ काम आने वाली अच्छी चीज़ (वॉलेट, बेल्ट, मफ़लर), उनका पसंदीदा खाना या उनके शौक़ से जुड़ी चीज़, और एक कार्ड जिसमें आप उनकी कोई अच्छी बात लिखें।'],
      ['दोस्त को वैलेंटाइन डे पर क्या दे सकते हैं?', 'पीला गुलाब (दोस्ती का प्रतीक), पुरानी याद वाला कार्ड, साथ में चाय-नाश्ता या कोई काम की छोटी चीज़ जैसे डायरी और पेन।'],
      ['आख़िरी समय में क्या गिफ़्ट दें?', 'हाथ से लिखा ख़त, घर का बना खाना, फ़ोन की फ़ोटो से बना छोटा प्रिंट, या साथ टहलने और बात करने का समय। ये उसी दिन हो जाते हैं और अक्सर सबसे ज़्यादा याद रहते हैं।'],
      ['क्या वैलेंटाइन पर माँ-बाप को तोहफ़ा देना ठीक है?', 'बिलकुल। बहुत से परिवार इस दिन माँ-बाप को शुक्रिया कहते हैं। उनके साथ समय, सेहत से जुड़ी कोई चीज़ या एक "शुक्रिया" ख़त अच्छा तोहफ़ा है।'],
    ],
    more: 'आगे पढ़ें',
  },
  en: {
    nav: 'Valentine gift ideas',
    t: 'Valentine Gift Ideas for Wife, Husband, Friends from ₹200 | NextGrade',
    d: 'Valentine gift ideas for wife, husband, partner, friends, parents, siblings and kids — under ₹200, ₹500 or ₹1000, plus handmade and long-distance ideas.',
    h1: '🎁 Valentine Gift Ideas — by Relation and by Budget',
    ans: 'The best Valentine gift shows that you know what the other person likes, fits your budget and comes with a few honest words. Even under ₹200, a handwritten letter, a home-cooked meal or a single rose can say a lot. Below are ideas for a wife, husband, friend, parents, siblings and kids, then a table by budget.',
    box: [['Valentine’s Day 2027', 'Sunday, 14 February'], ['Chocolate Day / Teddy Day', '9 and 10 February'], ['Decide first', 'how much to spend'], ['Most important', 'a short note with it']],
    introH: 'Four questions before you choose', intro: ['Before you open a shop or an app, think about four things: what they really like (their taste, not yours), what they need these days, what your budget is, and what you want to say — thank you, sorry, “I am with you” or “I am proud of you”. Once you have the answers, the gift usually suggests itself.', 'Remember that many people value time and attention more than things. That is why every relation below has at least one idea that costs no money, only your time.'],
    relH: 'Gift ideas by relation',
    rel: [
      ['💑', 'For your wife', 'A wife often looks after the whole home, so the biggest gift is a day of rest and the feeling that you see her effort.', ['Take over the cooking and housework for a day, without being asked', 'Her favourite book, a plant, or the thing she keeps saying she will “buy later”', 'A small album of photos from your wedding or first meeting', 'A handwritten letter: three things you like most about her']],
      ['🤵', 'For your husband', 'Husbands often keep putting off their own needs. Making one of his everyday things better, or giving time to his hobby, is remembered.', ['A good everyday item: wallet, belt, muffler or water bottle', 'His favourite meal, with a phone-free evening together', 'Something for his hobby — a book, seeds for the garden, a plan to watch a cricket match', 'A card saying what you are grateful to him for']],
      ['❤️', 'For a girlfriend or boyfriend', 'In a new relationship a very expensive gift can feel like pressure. Light, sweet and personal works better.', ['A small thing linked to your first chat or first meeting', 'A playlist of their favourite songs with a note', 'A rose and the chocolate they like', 'A plan to go out together — a park, a museum, a temple or dargah visit, or a tea stall']],
      ['🤝', 'For a friend', 'With friends the best gift is fun and useful. A yellow rose is taken as a sign of friendship.', ['A yellow rose and a funny card with an old memory', 'A meal or tea together — you pay', 'Something useful for their study or work: a diary, a pen, a bookmark', 'A print or collage of old photos together']],
      ['👨‍👩‍👧', 'For parents', 'Parents are happiest with your time and care. The day is a good chance to say thank you.', ['Sitting with them, looking at old photos and hearing their stories', 'Something for their health and comfort: a shawl, soft slippers, a BP monitor', 'Fixing a problem on their phone or teaching them video calls', 'A handwritten “thank you” letter — many parents keep these for years']],
      ['👫', 'For siblings', 'Between siblings a gift should be light and fun, with a bit of praise.', ['A box of their favourite chocolates or sweets', 'A card with a childhood photo', 'Watching their favourite film together', 'Sharing one of their chores for a day']],
      ['🧒', 'For kids', 'For children the day is a chance to teach love and kindness, not to buy costly things.', ['Colours, a sketchbook or a storybook', 'Making a heart card together — for grandparents or a friend', 'Cooking their favourite food at home and letting them help', 'A small plant they look after themselves']],
    ],
    budH: 'Gift ideas by budget (₹)', budP: 'Prices change by city and shop; the amounts below are a rough guide. Whatever the budget, add a note in your own handwriting.',
    budCols: ['Budget', 'Ideas'],
    bud: [['Under ₹200', 'One rose + a handwritten note; a homemade card; their favourite chocolate; a small plant; an envelope of “open when” letters'], ['₹200 – ₹500', 'A photo print or small frame; a book; a diary and a good pen; a small teddy; a small bunch of flowers'], ['₹500 – ₹1000', 'A photo printed on a mug or cushion; a shawl or muffler; a meal out together; a photo album; an indoor plant with a pot'], ['Above ₹1000', 'A watch, wallet or bag; a course or workshop they want to learn; a day trip with family; a useful item they really need']],
    diyH: 'Handmade (DIY) gifts', diyP: 'A handmade gift is remembered because it shows your time. Most of these cost under ₹100:',
    diy: ['Memory jar: write shared memories or “things I love about you” on slips and fill a glass jar', '“Open when” letters: envelopes such as “open when you feel low” or “open when you miss me”', 'Scrapbook: tickets, photos, bills and small notes glued into the story of your time together', 'A card or painting made by your own hand — it is fine if you are not an artist', 'Cooking their favourite meal or sweet yourself', 'An audio or video message where you recall something about them'],
    ldH: 'For long-distance relationships', ldP: 'If you live apart for study, work or service, Valentine’s Day can still feel special:',
    ld: ['Eat together on a video call — both cook or order the same thing', 'Get their favourite food or flowers delivered in their city', 'Post a handwritten letter — it takes days, so send it in early February', 'Watch a film together online or build a shared playlist', 'Fix the date of your next meeting — the wait is a gift too'],
    dontH: 'What not to do — respect first', dontP: 'Good intentions on Valentine’s Day can sometimes come out the wrong way. Keep these in mind:',
    dont: ['Do not push a gift or a proposal on someone who is not in a relationship with you; accept a “no” with respect and do not keep asking', 'Do not plan a public surprise that could embarrass or pressure the other person', 'Do not borrow money or go over budget for an expensive gift — it puts a burden on the relationship', 'Never share someone’s private photos or chats without permission, not even on social media', 'Never send money, gift cards or an OTP to someone you only know online — such scams rise around Valentine’s Day', 'Do not measure love by the price of a gift — yours or anyone else’s'],
    faqH: 'Frequently asked questions',
    faq: [
      ['What is a good Valentine gift for a wife under ₹500?', 'A photo print or small frame, a book she likes, a shawl or a plant — with a handwritten note. Taking over the housework that day can mean more than the gift itself.'],
      ['What should I give my husband on Valentine’s Day?', 'A good everyday item (wallet, belt, muffler), his favourite meal or something for his hobby, and a card where you write something you admire about him.'],
      ['What can I give a friend on Valentine’s Day?', 'A yellow rose (a sign of friendship), a card with an old memory, tea and snacks together, or a small useful thing like a diary and pen.'],
      ['What is a good last-minute gift?', 'A handwritten letter, a home-cooked meal, a small print of a phone photo, or time for a walk and a talk. These can be done the same day and are often remembered most.'],
      ['Is it fine to give parents a gift on Valentine’s Day?', 'Of course. Many families use the day to thank their parents. Time with them, something for their health or a “thank you” letter makes a lovely gift.'],
    ],
    more: 'Read next',
  },
  hinglish: {
    nav: 'Valentine gift ideas',
    t: 'Valentine Gift Ideas: Wife, Husband, Dost ke liye ₹200 se | NextGrade',
    d: 'Valentine gift ideas: wife, husband, dost, maa-baap, bhai-behen aur bachchon ke liye; ₹200, ₹500, ₹1000 ke budget mein; handmade aur long distance ideas.',
    h1: '🎁 Valentine Gift Ideas — Rishte aur Budget ke Hisaab Se',
    ans: 'Sabse achha Valentine gift woh hai jo saamne wale ki pasand dikhaaye, aapke budget mein ho aur jiske saath do sachche shabd hon. ₹200 se kam mein bhi haath se likha khat, ghar ka bana khaana ya ek gulaab bahut kuch keh deta hai. Neeche wife, husband, dost, maa-baap, bhai-behen aur bachchon ke liye ideas hain, phir budget ke hisaab se ek table.',
    box: [['Valentine Day 2027', '14 February, Sunday'], ['Chocolate Day / Teddy Day', '9 aur 10 February'], ['Pehle tay karein', 'kitna kharch karna hai'], ['Sabse zaroori', 'saath mein ek chhota note']],
    introH: 'Tohfa chunne se pehle chaar sawaal', intro: ['Dukaan ya app kholne se pehle bas chaar baatein soch lein: unhe sach mein kya pasand hai (unki pasand, aapki nahi), unhe in dinon kis cheez ki zaroorat hai, aapka budget kitna hai, aur aap kya kehna chahte hain — shukriya, sorry, "main saath hoon" ya "mujhe tum par garv hai". Jawaab mil gaye to tohfa apne aap soojh jaata hai.', 'Yaad rakhein ki bahut se logon ko saamaan se zyada samay aur dhyaan achha lagta hai. Isliye har rishte mein humne kam se kam ek aisa idea rakha hai jismein paisa nahi, bas aapka samay lagta hai.'],
    relH: 'Rishte ke hisaab se gift ideas',
    rel: [
      ['💑', 'Wife ke liye', 'Patni aksar poore ghar ka dhyaan rakhti hain, isliye sabse bada tohfa hai unhe ek din ka aaraam aur yeh ehsaas ki aap unki mehnat dekhte hain.', ['Ek din ka khaana aur ghar ka kaam aap sambhaalein, bina kahe', 'Unki pasandeeda kitaab, paudha ya woh cheez jo woh kab se "baad mein loongi" keh rahi thin', 'Shaadi ya pehli mulaqaat ki photos se chhota album', 'Haath se likha khat: unki teen baatein jo aapko sabse achhi lagti hain']],
      ['🤵', 'Husband ke liye', 'Pati aksar apni zarooratein taalte rehte hain. Unki roz ki kisi cheez ko behtar bana dena, ya unke shauk ke liye samay dena, unhe yaad rehta hai.', ['Roz kaam aane wali achhi cheez: wallet, belt, muffler ya paani ki bottle', 'Unka pasandeeda khaana, saath mein bina phone wali shaam', 'Unke shauk se judi cheez — kitaab, paudhe ke beej, cricket match ka plan', 'Ek card jismein likhein ki aap unki kis baat ke liye shukraguzaar hain']],
      ['❤️', 'Girlfriend / boyfriend ke liye', 'Naye rishte mein bahut mehenga tohfa kai baar dabaav jaisa lagta hai. Halka, pyaara aur personal tohfa behtar rehta hai.', ['Aapki pehli baatcheet ya pehli mulaqaat se judi koi chhoti cheez', 'Unke pasandeeda gaano ki playlist aur ek note', 'Ek gulaab aur unki pasand ki chocolate', 'Saath ghoomne ka plan — kisi park, mandir-dargah, museum ya chai ki dukaan par']],
      ['🤝', 'Dost ke liye', 'Dosti mein tohfa mazedaar aur kaam ka ho to sabse achha. Peela gulaab dosti ka prateek maana jaata hai.', ['Peela gulaab aur ek mazedaar card jismein koi puraani yaad ho', 'Saath mein khaana ya chai — bill aap bharein', 'Unki padhaai ya kaam mein madad aane wali cheez: diary, pen, bookmark', 'Saath ki puraani photo ka print ya collage']],
      ['👨‍👩‍👧', 'Mummy-Papa ke liye', 'Maa-baap ko sabse zyada khushi aapke samay aur aapki parvaah se milti hai. Yeh din unhe shukriya kehne ka achha mauka hai.', ['Unke saath baith kar puraani photos dekhna aur kahaniyaan sunna', 'Unki sehat se judi cheez: shawl, aaraamdaayak chappal, BP machine', 'Mobile mein unki koi pareshaani theek kar dena ya video call sikha dena', 'Haath se likha "shukriya" khat — kai maa-baap ise saalon sambhaal kar rakhte hain']],
      ['👫', 'Bhai-behen ke liye', 'Bhai-behen ke beech tohfa halka-phulka aur mazedaar ho, saath mein thodi taareef.', ['Unki pasand ki chocolate ya mithaai ka dibba', 'Bachpan ki photo wala card', 'Unki pasand ki film saath dekhna', 'Unki kisi zimmedaari mein ek din haath bantaana']],
      ['🧒', 'Bachchon ke liye', 'Bachchon ke liye yeh din pyaar aur daya sikhaane ka mauka hai, mehenge saamaan ka nahi.', ['Rang, sketch book ya kahani ki kitaab', 'Saath baith kar dil wala card banaana — dada-dadi ya dost ke liye', 'Ghar par unki pasand ka khaana banaana aur unhe madad karne dena', 'Ek chhota paudha jiski dekhbhaal woh khud karein']],
    ],
    budH: 'Budget ke hisaab se gift (₹ mein)', budP: 'Daam shehar aur dukaan ke hisaab se badalte hain; neeche ki rakam mota andaaza hai. Budget jo bhi ho, saath mein apne haath se likha note zaroor rakhein.',
    budCols: ['Budget', 'Ideas'],
    bud: [['₹200 se kam', 'Ek gulaab + haath se likha note; ghar ka bana card; pasandeeda chocolate; chhota paudha; "open when" chitthiyon ka lifaafa'], ['₹200 – ₹500', 'Photo print ya chhota frame; kitaab; diary aur achha pen; chhota teddy; phoolon ka chhota guldasta'], ['₹500 – ₹1000', 'Mug ya cushion par photo print; shawl ya muffler; bahar saath khaana; photo album; gamle ke saath indoor paudha'], ['₹1000 se zyada', 'Ghadi, wallet ya bag; koi course ya workshop jo woh seekhna chahte hain; parivaar ke saath ek din ki sair; kaam ki cheez jiski unhe sach mein zaroorat hai']],
    diyH: 'Haath se bane (DIY) tohfe', diyP: 'Haath se bana tohfa isliye yaad rehta hai kyunki usmein aapka samay dikhta hai. Inmein se zyaadatar ₹100 se kam mein ban jaate hain:',
    diy: ['Memory jar: chhoti parchiyon par saath ki yaadein ya "tumhari achhi baatein" likh kar kaanch ke jar mein bharein', '"Open when" chitthiyaan: "jab udaas ho tab kholna", "jab meri yaad aaye tab kholna" jaise lifaafe', 'Scrapbook: ticket, photo, bill aur chhote note chipka kar saath ki kahani', 'Apne haath se bana card ya painting — kala achhi na ho to bhi chalega', 'Unka pasandeeda khaana ya mithaai khud banaana', 'Ek audio ya video sandesh, jismein aap unki koi baat yaad karein'],
    ldH: 'Long distance (door rehne walon) ke liye', ldP: 'Agar aap padhaai, naukri ya fauj ki wajah se door hain, tab bhi Valentine khaas ho sakta hai:',
    ld: ['Video call par saath khaana — dono ek hi cheez banaayein ya mangaayein', 'Unke shehar mein unka pasandeeda khaana ya phool deliver karwaayein', 'Daak se haath se likha khat bhejein — pahunchne mein din lagte hain, isliye February ki shuruaat mein bhejein', 'Ek saath online film dekhein ya shared playlist banaayein', 'Agli mulaqaat ki date tay karein — intezaar bhi ek tohfa hai'],
    dontH: 'Kya na karein — sammaan sabse pehle', dontP: 'Valentine par achhe iraade bhi kabhi-kabhi galat tareeke se saamne aate hain. In baaton ka dhyaan rakhein:',
    dont: ['Jo insaan aapke rishte mein nahi hai, us par tohfa ya proposal thopein nahi; "na" ko sammaan se maanein aur baar-baar na poochhein', 'Sabke saamne aisa surprise na dein jisse saamne wala sharminda ya dabaav mein aa jaaye', 'Udhaar le kar ya budget se bahar jaa kar mehenga tohfa na khareedein — isse rishte mein bojh aata hai', 'Kisi ki niji photo ya baatein bina ijaazat kisi ko na bhejein, social media par bhi nahi', 'Jise aap sirf online jaante hain, use kabhi paise, gift card ya OTP na bhejein — Valentine ke aaspaas aisi thagi badh jaati hai', 'Tohfe ki keemat se pyaar na taulein — na apna, na kisi aur ka'],
    faqH: 'Aksar poochhe jaane wale sawaal',
    faq: [
      ['Wife ke liye ₹500 mein achha Valentine gift kya hai?', 'Photo print ya chhota frame, unki pasand ki kitaab, shawl ya ek paudha — saath mein haath se likha note. Us din ghar ka kaam aap sambhaalein to yeh tohfe se bhi bada lagta hai.'],
      ['Husband ko Valentine par kya dein?', 'Roz kaam aane wali achhi cheez (wallet, belt, muffler), unka pasandeeda khaana ya unke shauk se judi cheez, aur ek card jismein aap unki koi achhi baat likhein.'],
      ['Dost ko Valentine Day par kya de sakte hain?', 'Peela gulaab (dosti ka prateek), puraani yaad wala card, saath mein chai-naashta ya koi kaam ki chhoti cheez jaise diary aur pen.'],
      ['Aakhri samay mein kya gift dein?', 'Haath se likha khat, ghar ka bana khaana, phone ki photo se bana chhota print, ya saath tahalne aur baat karne ka samay. Yeh usi din ho jaate hain aur aksar sabse zyada yaad rehte hain.'],
      ['Kya Valentine par maa-baap ko tohfa dena theek hai?', 'Bilkul. Bahut se parivaar is din maa-baap ko shukriya kehte hain. Unke saath samay, sehat se judi koi cheez ya ek "shukriya" khat achha tohfa hai.'],
    ],
    more: 'Aage padhein',
  },
  bn: {
    nav: 'ভ্যালেন্টাইন উপহারের আইডিয়া',
    t: 'ভ্যালেন্টাইন উপহার: স্ত্রী, স্বামী, বন্ধুর জন্য ₹২০০ থেকে | NextGrade',
    d: 'ভ্যালেন্টাইন উপহারের আইডিয়া: স্ত্রী, স্বামী, বন্ধু, বাবা-মা, ভাইবোন আর ছোটদের জন্য; ₹২০০, ₹৫০০, ₹১০০০ বাজেটে; হাতে বানানো আর দূরে থাকার আইডিয়া।',
    h1: '🎁 ভ্যালেন্টাইন উপহারের আইডিয়া — সম্পর্ক আর বাজেট অনুযায়ী',
    ans: 'সবচেয়ে ভালো ভ্যালেন্টাইন উপহার সেটাই, যা অন্যজনের পছন্দ বোঝায়, আপনার বাজেটে আসে আর যার সঙ্গে থাকে দুটো সত্যি কথা। ₹২০০-র কমেও হাতে লেখা চিঠি, বাড়িতে রান্না করা খাবার বা একটা গোলাপ অনেক কিছু বলে দেয়। নিচে স্ত্রী, স্বামী, বন্ধু, বাবা-মা, ভাইবোন আর ছোটদের জন্য আইডিয়া, তারপর বাজেট অনুযায়ী একটি টেবিল।',
    box: [['ভ্যালেন্টাইনস ডে ২০২৭', '১৪ ফেব্রুয়ারি, রবিবার'], ['চকোলেট ডে / টেডি ডে', '৯ আর ১০ ফেব্রুয়ারি'], ['আগে ঠিক করুন', 'কত খরচ করবেন'], ['সবচেয়ে জরুরি', 'সঙ্গে একটা ছোট চিরকুট']],
    introH: 'উপহার বাছার আগে চারটি প্রশ্ন', intro: ['দোকান বা অ্যাপ খোলার আগে চারটি কথা ভাবুন: তিনি সত্যিই কী পছন্দ করেন (তাঁর পছন্দ, আপনার নয়), এই সময়ে তাঁর কী দরকার, আপনার বাজেট কত, আর আপনি কী বলতে চান — ধন্যবাদ, দুঃখিত, "আমি পাশে আছি" বা "তোমাকে নিয়ে আমি গর্বিত"। উত্তর পেলে উপহার নিজেই মাথায় আসে।', 'মনে রাখবেন, অনেকের কাছে জিনিসের চেয়ে সময় আর মনোযোগ বেশি দামি। তাই প্রতিটি সম্পর্কে অন্তত একটা এমন আইডিয়া রেখেছি, যাতে টাকা নয়, শুধু আপনার সময় লাগে।'],
    relH: 'সম্পর্ক অনুযায়ী উপহারের আইডিয়া',
    rel: [
      ['💑', 'স্ত্রীর জন্য', 'স্ত্রী প্রায়ই গোটা সংসার সামলান, তাই সবচেয়ে বড় উপহার হল একদিনের বিশ্রাম আর এই অনুভূতি যে আপনি তাঁর পরিশ্রম দেখেন।', ['একদিনের রান্না আর ঘরের কাজ নিজে সামলান, না বলেই', 'তাঁর প্রিয় বই, একটা গাছ বা সেই জিনিস যা তিনি অনেকদিন ধরে "পরে কিনব" বলছেন', 'বিয়ে বা প্রথম দেখার ছবি দিয়ে ছোট অ্যালবাম', 'হাতে লেখা চিঠি: তাঁর যে তিনটি কথা আপনার সবচেয়ে ভালো লাগে']],
      ['🤵', 'স্বামীর জন্য', 'স্বামীরা প্রায়ই নিজের দরকার পিছিয়ে রাখেন। তাঁর রোজকার কোনো জিনিস ভালো করে দেওয়া বা তাঁর শখের জন্য সময় দেওয়া মনে থাকে।', ['রোজ কাজে লাগে এমন ভালো জিনিস: মানিব্যাগ, বেল্ট, মাফলার বা জলের বোতল', 'তাঁর প্রিয় খাবার, সঙ্গে ফোন ছাড়া একটা সন্ধ্যা', 'তাঁর শখের কিছু — বই, বাগানের বীজ, ক্রিকেট ম্যাচ দেখার প্ল্যান', 'একটা কার্ড, যাতে লিখবেন তাঁর কোন কথার জন্য আপনি কৃতজ্ঞ']],
      ['❤️', 'প্রেমিক / প্রেমিকার জন্য', 'নতুন সম্পর্কে খুব দামি উপহার অনেক সময় চাপের মতো লাগে। হালকা, মিষ্টি আর ব্যক্তিগত উপহারই ভালো।', ['প্রথম কথা বা প্রথম দেখার সঙ্গে জড়িত কোনো ছোট জিনিস', 'তাঁর প্রিয় গানের প্লেলিস্ট আর একটা চিরকুট', 'একটা গোলাপ আর তাঁর পছন্দের চকোলেট', 'একসঙ্গে ঘোরার প্ল্যান — পার্ক, মন্দির-দরগা, জাদুঘর বা চায়ের দোকান']],
      ['🤝', 'বন্ধুর জন্য', 'বন্ধুত্বে উপহার মজার আর কাজের হলে সবচেয়ে ভালো। হলুদ গোলাপকে বন্ধুত্বের প্রতীক মানা হয়।', ['হলুদ গোলাপ আর পুরোনো স্মৃতি লেখা মজার কার্ড', 'একসঙ্গে খাওয়া বা চা — বিল আপনি দিন', 'পড়াশোনা বা কাজে লাগে এমন জিনিস: ডায়েরি, কলম, বুকমার্ক', 'একসঙ্গে তোলা পুরোনো ছবির প্রিন্ট বা কোলাজ']],
      ['👨‍👩‍👧', 'বাবা-মায়ের জন্য', 'বাবা-মা সবচেয়ে খুশি হন আপনার সময় আর যত্নে। এই দিনটা তাঁদের ধন্যবাদ জানানোর ভালো সুযোগ।', ['তাঁদের পাশে বসে পুরোনো ছবি দেখা আর গল্প শোনা', 'স্বাস্থ্য আর আরামের জিনিস: শাল, নরম চটি, প্রেশার মাপার যন্ত্র', 'ফোনের কোনো সমস্যা ঠিক করে দেওয়া বা ভিডিও কল শিখিয়ে দেওয়া', 'হাতে লেখা "ধন্যবাদ" চিঠি — অনেক বাবা-মা এটা বছরের পর বছর রেখে দেন']],
      ['👫', 'ভাইবোনের জন্য', 'ভাইবোনের মধ্যে উপহার হোক হালকা আর মজার, সঙ্গে একটু প্রশংসা।', ['তার প্রিয় চকোলেট বা মিষ্টির বাক্স', 'ছোটবেলার ছবি দেওয়া কার্ড', 'তার পছন্দের সিনেমা একসঙ্গে দেখা', 'একদিন তার কোনো দায়িত্বে হাত লাগানো']],
      ['🧒', 'ছোটদের জন্য', 'ছোটদের কাছে দিনটা ভালোবাসা আর দয়া শেখানোর সুযোগ, দামি জিনিসের নয়।', ['রং, স্কেচ খাতা বা গল্পের বই', 'একসঙ্গে বসে হার্ট আঁকা কার্ড বানানো — দাদু-দিদা বা বন্ধুর জন্য', 'বাড়িতে তার পছন্দের খাবার রান্না, আর তাকে সাহায্য করতে দেওয়া', 'একটা ছোট গাছ, যার যত্ন সে নিজেই নেবে']],
    ],
    budH: 'বাজেট অনুযায়ী উপহার (₹)', budP: 'দাম শহর আর দোকান অনুযায়ী বদলায়; নিচের অঙ্ক মোটামুটি আন্দাজ। বাজেট যা-ই হোক, সঙ্গে নিজের হাতে লেখা চিরকুট রাখুন।',
    budCols: ['বাজেট', 'আইডিয়া'],
    bud: [['₹২০০-র কম', 'একটা গোলাপ + হাতে লেখা চিরকুট; বাড়িতে বানানো কার্ড; প্রিয় চকোলেট; ছোট গাছ; "ওপেন হোয়েন" চিঠির খাম'], ['₹২০০ – ₹৫০০', 'ছবির প্রিন্ট বা ছোট ফ্রেম; বই; ডায়েরি আর ভালো কলম; ছোট টেডি; ছোট ফুলের তোড়া'], ['₹৫০০ – ₹১০০০', 'মগ বা কুশনে ছবি প্রিন্ট; শাল বা মাফলার; বাইরে একসঙ্গে খাওয়া; ছবির অ্যালবাম; টবসহ ঘরের গাছ'], ['₹১০০০-র বেশি', 'ঘড়ি, মানিব্যাগ বা ব্যাগ; তিনি শিখতে চান এমন কোর্স বা ওয়ার্কশপ; পরিবারের সঙ্গে একদিনের বেড়ানো; সত্যিই দরকারি কোনো জিনিস']],
    diyH: 'হাতে বানানো (DIY) উপহার', diyP: 'হাতে বানানো উপহার মনে থাকে, কারণ তাতে আপনার সময় দেখা যায়। এগুলোর বেশিরভাগ ₹১০০-র কমে হয়ে যায়:',
    diy: ['মেমরি জার: ছোট কাগজে একসঙ্গের স্মৃতি বা "তোমার ভালো দিক" লিখে কাচের বয়ামে ভরুন', '"ওপেন হোয়েন" চিঠি: "মন খারাপ হলে খুলো", "আমার কথা মনে পড়লে খুলো" — এমন খাম', 'স্ক্র্যাপবুক: টিকিট, ছবি, বিল আর ছোট চিরকুট সেঁটে একসঙ্গের গল্প', 'নিজের হাতে আঁকা কার্ড বা ছবি — শিল্পী না হলেও চলবে', 'তাঁর প্রিয় খাবার বা মিষ্টি নিজে বানানো', 'একটা অডিও বা ভিডিও বার্তা, যাতে তাঁর কোনো কথা মনে করেন'],
    ldH: 'দূরে থাকা সম্পর্কের জন্য', ldP: 'পড়াশোনা, চাকরি বা বাহিনীর কাজে দূরে থাকলেও ভ্যালেন্টাইনস ডে বিশেষ হতে পারে:',
    ld: ['ভিডিও কলে একসঙ্গে খাওয়া — দুজনেই একই জিনিস রাঁধুন বা আনান', 'তাঁর শহরে তাঁর প্রিয় খাবার বা ফুল পৌঁছে দিন', 'ডাকে হাতে লেখা চিঠি পাঠান — পৌঁছাতে কয়েক দিন লাগে, তাই ফেব্রুয়ারির শুরুতেই পাঠান', 'একসঙ্গে অনলাইনে সিনেমা দেখুন বা যৌথ প্লেলিস্ট বানান', 'পরের দেখার তারিখ ঠিক করুন — অপেক্ষাও একটা উপহার'],
    dontH: 'কী করবেন না — সম্মান আগে', dontP: 'ভ্যালেন্টাইনে ভালো উদ্দেশ্যও কখনো কখনো ভুলভাবে প্রকাশ পায়। এগুলো মনে রাখুন:',
    dont: ['যিনি আপনার সঙ্গে সম্পর্কে নেই, তাঁর ওপর উপহার বা প্রস্তাব চাপিয়ে দেবেন না; "না" সম্মানের সঙ্গে মেনে নিন, বারবার জিজ্ঞেস করবেন না', 'সবার সামনে এমন সারপ্রাইজ দেবেন না যাতে অন্যজন লজ্জা বা চাপে পড়েন', 'ধার করে বা বাজেটের বাইরে গিয়ে দামি উপহার কিনবেন না — এতে সম্পর্কে বোঝা আসে', 'কারও ব্যক্তিগত ছবি বা কথা অনুমতি ছাড়া কাউকে পাঠাবেন না, সোশ্যাল মিডিয়াতেও নয়', 'যাঁকে শুধু অনলাইনে চেনেন, তাঁকে কখনো টাকা, গিফট কার্ড বা OTP পাঠাবেন না — ভ্যালেন্টাইনের সময় এমন প্রতারণা বাড়ে', 'উপহারের দাম দিয়ে ভালোবাসা মাপবেন না — নিজের, অন্যের কারও নয়'],
    faqH: 'প্রায়ই জিজ্ঞাসিত প্রশ্ন',
    faq: [
      ['স্ত্রীর জন্য ₹৫০০-তে ভালো ভ্যালেন্টাইন উপহার কী?', 'ছবির প্রিন্ট বা ছোট ফ্রেম, তাঁর পছন্দের বই, শাল বা একটা গাছ — সঙ্গে হাতে লেখা চিরকুট। সেদিন ঘরের কাজ নিজে সামলালে সেটা উপহারের চেয়েও বড় মনে হয়।'],
      ['স্বামীকে ভ্যালেন্টাইনে কী দেব?', 'রোজ কাজে লাগে এমন ভালো জিনিস (মানিব্যাগ, বেল্ট, মাফলার), তাঁর প্রিয় খাবার বা শখের কিছু, আর একটা কার্ড যাতে তাঁর কোনো ভালো দিক লিখবেন।'],
      ['বন্ধুকে ভ্যালেন্টাইনস ডে-তে কী দেওয়া যায়?', 'হলুদ গোলাপ (বন্ধুত্বের প্রতীক), পুরোনো স্মৃতির কার্ড, একসঙ্গে চা-জলখাবার বা ডায়েরি-কলমের মতো ছোট দরকারি জিনিস।'],
      ['শেষ মুহূর্তে কী উপহার দেব?', 'হাতে লেখা চিঠি, বাড়িতে রান্না করা খাবার, ফোনের ছবির ছোট প্রিন্ট, বা একসঙ্গে হাঁটা আর কথা বলার সময়। এগুলো সেদিনই হয়ে যায় আর প্রায়ই সবচেয়ে বেশি মনে থাকে।'],
      ['ভ্যালেন্টাইনে বাবা-মাকে উপহার দেওয়া কি ঠিক?', 'অবশ্যই। অনেক পরিবার এই দিনে বাবা-মাকে ধন্যবাদ জানায়। তাঁদের সঙ্গে সময়, স্বাস্থ্যের কোনো জিনিস বা একটা "ধন্যবাদ" চিঠি সুন্দর উপহার।'],
    ],
    more: 'আরও পড়ুন',
  },
};

// small "read next" blocks (all paths exist in every language; bn has no /festivals/vasant-panchami/ → essay)
const LK = {
  week: ['/valentine-week/', L4('📅 वैलेंटाइन वीक 2027 की पूरी लिस्ट', '📅 Valentine Week 2027 full list', '📅 Valentine Week 2027 poori list', '📅 ভ্যালেন্টাইন সপ্তাহ ২০২৭ পুরো তালিকা')],
  why: ['/valentines-day/', L4('❤️ वैलेंटाइन डे क्यों मनाया जाता है', '❤️ Why Valentine’s Day is celebrated', '❤️ Valentine Day kyon manaya jaata hai', '❤️ ভ্যালেন্টাইনস ডে কেন পালন করা হয়')],
  gift: ['/valentine-gift-ideas/', L4('🎁 वैलेंटाइन गिफ़्ट आइडिया (बजट में)', '🎁 Valentine gift ideas (on a budget)', '🎁 Valentine gift ideas (budget mein)', '🎁 ভ্যালেন্টাইন উপহারের আইডিয়া (বাজেটে)')],
  vday: ['/wishes/happy-valentines-day/', L4('💌 वैलेंटाइन डे की शुभकामनाएँ', '💌 Valentine’s Day wishes', '💌 Valentine Day wishes', '💌 ভ্যালেন্টাইনস ডে-র শুভেচ্ছা')],
  rose: ['/wishes/rose-day/', L4('🌹 रोज़ डे की शुभकामनाएँ', '🌹 Rose Day wishes', '🌹 Rose Day wishes', '🌹 রোজ ডে-র শুভেচ্ছা')],
  choc: ['/wishes/chocolate-day/', L4('🍫 चॉकलेट डे की शुभकामनाएँ', '🍫 Chocolate Day wishes', '🍫 Chocolate Day wishes', '🍫 চকোলেট ডে-র শুভেচ্ছা')],
  card: ['/wish-card/', L4('💌 नाम वाला कार्ड बनाएँ', '💌 Make a card with a name', '💌 Naam wala card banao', '💌 নাম দিয়ে কার্ড বানান')],
};
const VASANT = { hi: ['/festivals/vasant-panchami/', '🌼 वसंत पंचमी 2027'], en: ['/festivals/vasant-panchami/', '🌼 Vasant Panchami 2027'], hinglish: ['/festivals/vasant-panchami/', '🌼 Vasant Panchami 2027'], bn: ['/nibandh/vasant-panchami/', '🌼 সরস্বতী পুজো রচনা'] };
const pick = (keys, code) => keys.map((k) => [LK[k][0], LK[k][1][code]]);

/** Links other Valentine pages add in their own "see also" block (src/valentine.mjs, src/wishes-valentine.mjs). */
export const VAL_INFO_LINKS = [LK.why, LK.gift];

export function buildValentineInfo(L, { page, write, P, esc, T, breadcrumbLd, LANGS }) {
  const code = L.code, W = WHY[code], G = GIFT[code]; if (!W || !G) return;
  const langs = LANGS.filter((l) => WHY[l.code]);
  const css = '<style>.vw-t td,.vw-t th{padding:8px 10px;text-align:left;vertical-align:top}.vw-day{border:1px solid var(--line);border-radius:16px;padding:14px 16px;margin:14px 0}.vw-day h3{margin:0 0 6px;font-size:20px}.vw-day ul{margin:8px 0 0;padding-left:20px}.vw-day li{margin:4px 0}.vi-src{font-size:14px}</style>';
  const faqLd = (faq) => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
  const art = (headline, path) => ({ '@context': 'https://schema.org', '@type': 'Article', headline, inLanguage: L.html, datePublished: '2026-12-25', dateModified: '2026-12-25', author: { '@type': 'Organization', name: 'NextGrade' }, publisher: { '@type': 'Organization', name: 'NextGrade', logo: { '@type': 'ImageObject', url: 'https://nextgrade.in/icons/icon-512.png' } }, mainEntityOfPage: `https://nextgrade.in${P(L, path)}` });
  const facts = (box) => `<div class="facts">${box.map(([k, v]) => `<div class="fact"><b>${esc(k)}</b>${esc(v)}</div>`).join('')}</div>`;
  const table = (cols, rows) => `<div class="table-wrap"><table class="vw-t months"><tr>${cols.map((c) => `<th>${esc(c)}</th>`).join('')}</tr>${rows.map((r) => `<tr>${r.map((c, i) => (i ? `<td>${esc(c)}</td>` : `<td><b>${esc(c)}</b></td>`)).join('')}</tr>`).join('')}</table></div>`;
  const faqHtml = (h, faq) => `<h2>${esc(h)}</h2>${faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('')}`;
  const more = (h, items) => `<h2 class="no-print">${esc(h)}</h2><p class="chips no-print">${items.map(([href, n]) => `<a class="tag" href="${P(L, href)}">${esc(n)}</a>`).join(' ')}</p>`;
  const weekName = { hi: 'वैलेंटाइन वीक', en: 'Valentine Week', hinglish: 'Valentine Week', bn: 'ভ্যালেন্টাইন সপ্তাহ' }[code];
  const crumbs = (nav) => `<p class="crumbs no-print"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › <a href="${P(L, '/wishes/')}">${esc(T.nav.wishes)}</a> › <a href="${P(L, '/valentine-week/')}">${esc(weekName)}</a> › ${esc(nav)}</p>`;
  const bc = (nav, path) => breadcrumbLd(L, [[T.nav.home, '/'], [T.nav.wishes, '/wishes/'], [weekName, '/valentine-week/'], [nav, path]]);

  // page 1 — why
  {
    const path = '/valentines-day/';
    const secs = W.secs.map((s, i) => `<h2>${esc(s.h)}</h2>${s.p.map((p) => `<p>${esc(p)}</p>`).join('')}${i === 4 ? `<p class="no-print"><a class="btn btn-ghost" href="${P(L, '/valentine-week/')}">${esc(LK.week[1][code])} →</a></p>` : ''}${i === 1 ? '<div class="ad" aria-hidden="true"></div>' : ''}`).join('\n');
    write(L, path, page(L, {
      path, title: W.t, description: W.d, langs,
      jsonLd: [bc(W.nav, path), art(W.h1.replace(/^\S+\s/, ''), path), faqLd(W.faq)],
      body: `${css}<article class="wrap narrow article">${crumbs(W.nav)}
<h1>${esc(W.h1)}</h1><p class="lead">${esc(W.ans)}</p>
<h2>${esc(W.boxH)}</h2>${facts(W.box)}
${secs}
<h2>${esc(W.tlH)}</h2>${table(W.tlCols, W.tl)}
${faqHtml(W.faqH, W.faq)}
<h2>${esc(W.srcH)}</h2><p class="vi-src">${esc(W.srcP)}</p><ul class="vi-src">${SRC.map(([u, n]) => `<li><a href="${u}" rel="noopener" target="_blank">${esc(n)}</a></li>`).join('')}</ul><p class="note">${esc(CHECKED[code])}</p>
${more(W.more, [...pick(['week', 'gift', 'vday', 'rose'], code), VASANT[code]])}
</article>`,
    }));
  }
  // page 2 — gifts
  {
    const path = '/valentine-gift-ideas/';
    const rel = G.rel.map(([e, h, p, ul]) => `<section class="vw-day"><h3>${e} ${esc(h)}</h3><p>${esc(p)}</p><ul>${ul.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></section>`).join('\n');
    const list = (h, p, ul) => `<h2>${esc(h)}</h2><p>${esc(p)}</p><ul>${ul.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;
    write(L, path, page(L, {
      path, title: G.t, description: G.d, langs,
      jsonLd: [bc(G.nav, path), art(G.h1.replace(/^\S+\s/, ''), path), faqLd(G.faq)],
      body: `${css}<article class="wrap narrow article">${crumbs(G.nav)}
<h1>${esc(G.h1)}</h1><p class="lead">${esc(G.ans)}</p>
${facts(G.box)}
<h2>${esc(G.introH)}</h2>${G.intro.map((p) => `<p>${esc(p)}</p>`).join('')}
<div class="ad" aria-hidden="true"></div>
<h2>${esc(G.relH)}</h2>
${rel}
<h2>${esc(G.budH)}</h2><p>${esc(G.budP)}</p>${table(G.budCols, G.bud)}
${list(G.diyH, G.diyP, G.diy)}
${list(G.ldH, G.ldP, G.ld)}
${list(G.dontH, G.dontP, G.dont)}
${faqHtml(G.faqH, G.faq)}
<p class="note">${esc(CHECKED[code])}</p>
${more(G.more, pick(['why', 'week', 'vday', 'choc', 'card'], code))}
</article>`,
    }));
  }
}

/** llms.txt lines and llms-full.txt facts (src/llms-extra.mjs). */
export const VAL_INFO_LLMS = [
  ['Why Valentine’s Day is celebrated — Saint Valentine (fact vs legend), Chaucer’s 1380s poem as the first link with love, cards, India and Valentine Week, Pulwama remembrance; Valentine’s Day 2027 is Sunday 14 Feb', '/en/valentines-day/'],
  ['Valentine gift ideas — by relation (wife, husband, partner, friend, parents, siblings, kids), by budget (under ₹200, ₹500, ₹1000, more), handmade, long distance, what not to do', '/en/valentine-gift-ideas/'],
];
export const VAL_INFO_FACTS = [
  'Valentine’s Day 2027: Sunday, 14 February; Valentine Week 7–14 Feb 2027 (Rose Day Sunday 7 Feb); Vasant Panchami Thursday 11 Feb 2027 (same day as Promise Day)',
  'Saint Valentine: early church records name at least two Valentines linked to 14 Feb — a priest martyred in Rome around AD 269 (buried on the Via Flaminia) and a bishop of Terni; they may be one person. In 1969 the Catholic Church left the feast to local calendars because almost nothing is known of him',
  'The secret-marriages story (Claudius II banning soldiers from marrying) and the “from your Valentine” letter are later legends; a link with Lupercalia has no solid evidence',
  'First known link of Valentine’s Day with romantic love: Geoffrey Chaucer, “Parlement of Foules” (1380s); oldest known English valentine letter: Margery Brews to John Paston, 1477',
  'Valentine’s Day spread in Indian cities in the 1990s; the 7-day Valentine Week (Rose Day … Valentine’s Day) is a South Asian custom, not common in the West',
  '14 February 2019: Pulwama attack on a CRPF convoy near Lethpora, Jammu and Kashmir — 40 personnel killed; many Indians remember them on 14 February',
];
