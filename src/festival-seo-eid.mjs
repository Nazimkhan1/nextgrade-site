/**
 * Eid ul-Fitr (2 Jan 2027, user: Ramzan work "world ke hisaab se", item 2 of the approved list): expected date by
 * country, chand raat and moon sighting, the ruling and time of the Eid namaz, how it is prayed (Hanafi 6 extra
 * takbeers; Shafi'i 7+5; Maliki/Hanbali 7 counting the opening takbeer + 5), khutbah after the namaz, the sunnah acts of
 * the day, and Sadqa-e-Fitr (no amount: it is announced locally every year). hi / en / hinglish / bn.
 * Same shape as FEST_SEO in src/festival-seo.mjs (merged there). Placeholders {Y} {DATE} {DM} {WD}.
 * Dates match src/festival-dates.mjs (2027-03-10) and src/ramzan-more.mjs (Umm al-Qura 1 Shawwal 1448 = Tue 9 Mar 2027).
 * No rulings of our own: where the schools differ the page says so. Sources: MY-PLANS/traffic/FACTS-EID-2027-01-02.md.
 */
const ONLY = '2027-03-10';

export const FEST_SEO_EID = {};

FEST_SEO_EID['eid-ul-fitr'] = {
  updated: '2027-01-02',
  hi: {
    title: 'ईद-उल-फ़ित्र {Y} कब है? {DM}, देश-वार तारीख़ और नमाज़ | NextGrade',
    desc: 'ईद-उल-फ़ित्र {Y}: भारत, पाकिस्तान में {DM} (अनुमानित), खाड़ी में एक दिन पहले। ईद की नमाज़ का तरीक़ा, तकबीरें, चाँद रात और फ़ित्रा।',
    sections: [
      {
        only: ONLY, h: 'ईद-उल-फ़ित्र 2027: देश के हिसाब से तारीख़',
        p: [
          'सऊदी अरब के उम्म-उल-क़ुरा कैलेंडर में 1 शव्वाल 1448 मंगलवार, 9 मार्च 2027 को पड़ता है। भारत, पाकिस्तान, बांग्लादेश और नेपाल में ईद आम तौर पर वहाँ की चाँद कमेटी के ऐलान से होती है, और वहाँ यह एक दिन बाद, बुधवार 10 मार्च को होने की उम्मीद है।',
          'ईद उसी दिन होती है जिस शाम से पहले शव्वाल का नया चाँद दिख जाए, इसलिए नीचे की हर तारीख़ अनुमानित है। पक्की तारीख़ अपने देश की चाँद कमेटी या अपनी मस्जिद के ऐलान से ही मानें।',
        ],
        list: [
          'सऊदी अरब, UAE, क़तर, कुवैत, बहरीन: मंगलवार, 9 मार्च',
          'ओमान: 9 या 10 मार्च (ओमान की अपनी चाँद कमेटी)',
          'तुर्की: 9 मार्च (दियानत का पहले से तय कैलेंडर)',
          'अमेरिका और कनाडा: 9 मार्च (FCNA के हिसाब वाले कैलेंडर से); चाँद देखकर चलने वाली मस्जिदें 10 मार्च भी कर सकती हैं',
          'ब्रिटेन और यूरोप: 9 या 10 मार्च, अपनी मस्जिद के हिसाब से',
          'भारत, पाकिस्तान, बांग्लादेश, नेपाल: लगभग बुधवार, 10 मार्च',
          'मलेशिया, इंडोनेशिया, सिंगापुर, ऑस्ट्रेलिया: 9 या 10 मार्च, वहाँ के सरकारी ऐलान पर',
        ],
      },
      {
        h: 'चाँद रात और चाँद देखना',
        p: [
          'इस्लामी महीना 29 या 30 दिन का होता है। रमज़ान के 29वें रोज़े की शाम को सूरज डूबने के बाद लोग शव्वाल का नया चाँद देखते हैं। चाँद दिख जाए तो अगली सुबह ईद होती है; न दिखे तो रमज़ान के 30 दिन पूरे किए जाते हैं और ईद एक दिन बाद होती है। हदीस में यही तरीक़ा बताया गया है: चाँद देखकर रोज़ा रखो और चाँद देखकर ईद करो, और बादल हों तो गिनती पूरी करो (सहीह बुख़ारी 1909)।',
          'जिस शाम ईद का चाँद दिखता है, उसे दक्षिण एशिया में "चाँद रात" कहते हैं। बाज़ार देर रात तक खुले रहते हैं, लोग मेहंदी लगाते हैं, चूड़ियाँ और नए कपड़े ख़रीदते हैं और घरों में सेवइयों की तैयारी होती है। कई लोग इस रात इबादत और दुआ में भी वक़्त लगाते हैं।',
          'कुछ देश (जैसे तुर्की) और कुछ संस्थाएँ (जैसे उत्तरी अमेरिका में FCNA) हिसाब से पहले से तारीख़ तय कर देती हैं; ज़्यादातर दक्षिण एशियाई देश आँख से चाँद देखने पर चलते हैं। इसी वजह से दुनिया में ईद एक ही दिन नहीं होती, और एक ही शहर की दो मस्जिदों में भी कभी-कभी एक दिन का फ़र्क़ होता है।',
        ],
      },
      {
        h: 'ईद की नमाज़: हुक्म और वक़्त',
        p: [
          'ईद की नमाज़ दो रकअत की है और जमात के साथ पढ़ी जाती है। इसके हुक्म पर मसलकों की राय अलग है: हनफ़ी फ़िक़्ह में यह वाजिब है (उन लोगों पर जिन पर जुमा वाजिब है), शाफ़ई और मालिकी इसे सुन्नत-ए-मुअक्कदा कहते हैं, और हंबली फ़िक़्ह में यह फ़र्ज़-ए-किफ़ाया है, यानी कुछ लोग पढ़ लें तो बाक़ी पर से ज़िम्मेदारी उतर जाती है।',
          'इसका वक़्त सूरज निकलने के थोड़ी देर बाद (जब सूरज लगभग एक नेज़े की ऊँचाई पर आ जाए, यानी क़रीब 15–20 मिनट बाद) से शुरू होकर ज़वाल यानी ठीक दोपहर से पहले तक रहता है। ईद-उल-फ़ित्र की नमाज़ को थोड़ा देर से पढ़ना बेहतर माना गया है, ताकि लोग उससे पहले फ़ित्रा दे सकें।',
          'ईद की नमाज़ के लिए न अज़ान होती है, न इक़ामत। सहीह मुस्लिम (885) में जाबिर बिन अब्दुल्लाह बताते हैं कि नबी ﷺ ने ईद के दिन ख़ुत्बे से पहले नमाज़ पढ़ाई, बिना अज़ान और बिना इक़ामत के।',
        ],
      },
      {
        h: 'ईद की नमाज़ का तरीक़ा — हनफ़ी (6 ज़ायद तकबीरें)',
        p: ['भारत, पाकिस्तान और बांग्लादेश की ज़्यादातर मस्जिदें हनफ़ी तरीक़े से ईद की नमाज़ पढ़ाती हैं। इसमें आम नमाज़ के अलावा 6 ज़्यादा (ज़ायद) तकबीरें होती हैं — तीन पहली रकअत में और तीन दूसरी में। हर ज़ायद तकबीर पर हाथ कानों तक उठाए जाते हैं:'],
        list: [
          'दिल में नियत करें कि ईद-उल-फ़ित्र की दो रकअत नमाज़ 6 ज़ायद तकबीरों के साथ इमाम के पीछे पढ़ रहे हैं।',
          'पहली रकअत: तकबीर-ए-तहरीमा ("अल्लाहु अकबर") कहकर हाथ बाँधें और सना पढ़ें।',
          'फिर तीन ज़ायद तकबीरें: पहली और दूसरी के बाद हाथ छोड़ दें, तीसरी के बाद हाथ बाँध लें।',
          'इमाम सूरह फ़ातिहा और कोई सूरह पढ़ते हैं, फिर आम तरीक़े से रुकू और सजदे।',
          'दूसरी रकअत: इमाम पहले सूरह फ़ातिहा और सूरह पढ़ते हैं।',
          'क़िरात के बाद, रुकू से पहले, तीन ज़ायद तकबीरें — तीनों में हाथ उठाकर छोड़ दें।',
          'चौथी तकबीर पर बिना हाथ उठाए रुकू में जाएँ, फिर सजदे, तशह्हुद और सलाम।',
        ],
      },
      {
        h: 'शाफ़ई, मालिकी और हंबली तरीक़ा',
        p: [
          'शाफ़ई फ़िक़्ह में पहली रकअत में तकबीर-ए-तहरीमा के बाद और क़िरात से पहले 7 ज़ायद तकबीरें होती हैं, और दूसरी रकअत में खड़े होने की तकबीर के बाद, क़िरात से पहले 5 — यानी कुल 12। मालिकी और हंबली फ़िक़्ह में पहली रकअत की 7 तकबीरों में तकबीर-ए-तहरीमा भी गिनी जाती है (यानी 6 ज़ायद) और दूसरी में 5; कुछ किताबें इसे सीधे "7 और 5" लिखती हैं। इन मसलकों में दोनों रकअतों की ज़ायद तकबीरें क़िरात से पहले होती हैं।',
          'यह अंतर अलग-अलग सहाबा से आई रिवायतों की वजह से है: हनफ़ी तरीक़ा अब्दुल्लाह बिन मसऊद (रज़ि.) के अमल पर है, और "7 और 5" वाली रिवायतें अबू दाऊद और तिर्मिज़ी में हैं। उलमा आम तौर पर कहते हैं कि जो भी इमाम के पीछे हो, वह इमाम की तकबीरों के साथ चले। इसलिए दुबई, लंदन या अमेरिका की किसी मस्जिद में तकबीरें ज़्यादा लगें तो परेशान न हों — इमाम के साथ रहें।',
        ],
      },
      {
        h: 'नमाज़ के बाद ख़ुत्बा',
        p: [
          'जुमे में ख़ुत्बा नमाज़ से पहले होता है, लेकिन ईद में ख़ुत्बा नमाज़ के बाद होता है। सहीह बुख़ारी में अब्दुल्लाह बिन उमर (रज़ि.) बताते हैं कि नबी ﷺ, अबू बक्र और उमर (रज़ि.) दोनों ईदों में ख़ुत्बे से पहले नमाज़ पढ़ते थे।',
          'ख़ुत्बा सुनना सुन्नत है और इसमें अक्सर ईद की ख़ुशी, फ़ित्रे और आपसी भाईचारे की बात होती है। नमाज़ के बाद लोग गले मिलते हैं और "ईद मुबारक" या "तक़ब्बलल्लाहु मिन्ना व मिन्कुम" (अल्लाह हमारी और आपकी इबादत क़बूल करे) कहते हैं।',
        ],
      },
      {
        h: 'ईद के दिन की सुन्नतें',
        p: ['ईद के दिन कुछ काम ऐसे हैं जो नबी ﷺ और सहाबा के अमल से साबित हैं और जिन्हें करना सवाब माना जाता है। इनमें से कोई फ़र्ज़ नहीं, लेकिन ये ईद की ख़ुशी को इबादत से जोड़ते हैं:'],
        list: [
          'सुबह जल्दी उठना, ग़ुस्ल करना, मिस्वाक करना और अपने सबसे अच्छे कपड़े पहनना; अब्दुल्लाह बिन उमर (रज़ि.) ईदगाह जाने से पहले ग़ुस्ल करते थे (मुवत्ता इमाम मालिक)।',
          'ईद-उल-फ़ित्र में नमाज़ से पहले कुछ मीठा खाना — नबी ﷺ ताक़ गिनती (1, 3, 5) में खजूरें खाकर निकलते थे (सहीह बुख़ारी 953)। ईद-उल-अज़हा में इसका उल्टा है: नमाज़ के बाद खाना।',
          'नमाज़ से पहले सदक़ा-ए-फ़ित्र अदा करना।',
          'ईदगाह जाते हुए तकबीर पढ़ना: "अल्लाहु अकबर, अल्लाहु अकबर, ला इलाहा इल्लल्लाहु वल्लाहु अकबर, अल्लाहु अकबर व लिल्लाहिल हम्द"। हनफ़ी फ़िक़्ह में ईद-उल-फ़ित्र के दिन रास्ते में इसे धीमी आवाज़ में पढ़ने की राय मशहूर है, दूसरे मसलक ऊँची आवाज़ की बात करते हैं।',
          'हो सके तो पैदल जाना, और एक रास्ते से जाकर दूसरे रास्ते से लौटना (सहीह बुख़ारी 986)।',
          'घर वालों, पड़ोसियों और रिश्तेदारों से मिलना, बच्चों को ईदी देना और नाराज़ लोगों से सुलह करना।',
        ],
      },
      {
        h: 'सदक़ा-ए-फ़ित्र (फ़ित्रा)',
        p: [
          'सदक़ा-ए-फ़ित्र वह दान है जो रमज़ान ख़त्म होने पर हर उस मुसलमान की तरफ़ से दिया जाता है जिसके पास ज़रूरत से ज़्यादा इतना माल हो — घर का मुखिया अपने और अपने छोटे बच्चों की तरफ़ से देता है। इसका मक़सद यह है कि ग़रीब परिवार भी ईद के दिन ख़ाली हाथ न रहें, और रोज़ों में हुई छोटी-मोटी ग़लतियों की भरपाई हो।',
          'सहीह बुख़ारी में अब्दुल्लाह बिन उमर (रज़ि.) बताते हैं कि नबी ﷺ ने इसे लोगों के ईद की नमाज़ के लिए निकलने से पहले अदा करने का हुक्म दिया। बहुत से लोग इसे रमज़ान के आख़िरी दिनों में ही दे देते हैं, ताकि ज़रूरतमंद परिवार समय पर ईद की तैयारी कर सकें।',
          'फ़ित्रे की रक़म हर साल बदलती है, क्योंकि यह गेहूँ, जौ, खजूर या किशमिश की एक तय मात्रा की क़ीमत पर तय होती है, और यह क़ीमत हर शहर में अलग होती है। हनफ़ी फ़िक़्ह में उस मात्रा की क़ीमत (रुपये) देना भी जायज़ है, जबकि कई दूसरे मसलक अनाज देना बेहतर मानते हैं। इसलिए हम यहाँ कोई रक़म नहीं लिखते: अपने शहर के मुफ़्ती, दारुल-इफ़्ता या मस्जिद की ओर से इस साल घोषित रक़म ही देखें।',
        ],
      },
    ],
    faq: [
      { q: 'ईद-उल-फ़ित्र {Y} कब है?', a: 'भारत, पाकिस्तान और बांग्लादेश में {DATE}, {WD} को होने की उम्मीद है; सऊदी अरब और खाड़ी के देशों में आम तौर पर एक दिन पहले। पक्की तारीख़ शव्वाल का चाँद दिखने पर ही तय होती है।' },
      { q: 'ईद की नमाज़ में कितनी तकबीरें होती हैं?', a: 'हनफ़ी तरीक़े में 6 ज़ायद तकबीरें (हर रकअत में 3)। शाफ़ई में 12 (7 और 5), और मालिकी-हंबली में पहली रकअत की 7 में तकबीर-ए-तहरीमा गिनी जाती है, फिर 5। जिस इमाम के पीछे हों, उसी के साथ चलें।' },
      { q: 'अगर ईद की नमाज़ छूट जाए तो क्या करें?', a: 'हनफ़ी फ़िक़्ह में ईद की नमाज़ अकेले क़ज़ा नहीं की जाती; कोशिश करें कि किसी दूसरी मस्जिद में बाद की जमात मिल जाए। शाफ़ई, मालिकी और हंबली उलमा छूटने पर इसे अकेले या घर पर पढ़ने की इजाज़त देते हैं। अपने मसलक के आलिम से पूछें।' },
      { q: 'क्या औरतें ईद की नमाज़ में जा सकती हैं?', a: 'हदीस में है कि नबी ﷺ ने ईद के दिन औरतों को भी ईदगाह आने को कहा (सहीह बुख़ारी, उम्मे अतिय्या की रिवायत)। आज इस पर मसलकों और मस्जिदों का अमल अलग है; कई देशों में औरतों के लिए अलग इंतज़ाम होता है।' },
      { q: 'फ़ित्रा कब तक दे सकते हैं?', a: 'सबसे बेहतर है ईद की नमाज़ से पहले देना, और बहुत से लोग रमज़ान के आख़िरी दिनों में ही दे देते हैं। नमाज़ के बाद देना आम सदक़ा माना जाता है (अबू दाऊद, इब्ने अब्बास की रिवायत), फिर भी न दिया हो तो ज़रूर दें।' },
    ],
    links: { h: 'रमज़ान और ईद के लिए', items: [['/ramzan/', '🕌 रमज़ान 2027 सहरी-इफ़्तार टाइम टेबल'], ['/namaz-time/', '🕋 आज का नमाज़ का समय'], ['/dua/', '🤲 दुआएँ अर्थ सहित'], ['/wishes/eid-mubarak/', '🌙 ईद मुबारक शुभकामनाएँ']] },
  },
  en: {
    title: 'Eid ul-Fitr {Y}: {DM}, Date by Country and Eid Salah | NextGrade',
    desc: 'Eid ul-Fitr {Y}: expected {DM} in India and Pakistan, a day earlier in the Gulf. How Eid salah is prayed, the extra takbeers, chand raat and fitrah.',
    sections: [
      {
        only: ONLY, h: 'Eid ul-Fitr 2027: expected date by country',
        p: [
          "In Saudi Arabia's Umm al-Qura calendar, 1 Shawwal 1448 falls on Tuesday, 9 March 2027. India, Pakistan, Bangladesh and Nepal usually follow their own moon-sighting committees, and there Eid is expected a day later, on Wednesday, 10 March.",
          'Eid is the day after the new Shawwal moon is seen, so every date below is an estimate. Go by the announcement of your country\'s moon committee or your own masjid.',
        ],
        list: [
          'Saudi Arabia, UAE, Qatar, Kuwait, Bahrain: Tuesday, 9 March',
          'Oman: 9 or 10 March (Oman has its own moon committee)',
          "Turkey: 9 March (Diyanet's calendar, fixed in advance)",
          'USA and Canada: 9 March (FCNA calculated calendar); masjids that go by local sighting may pray on 10 March',
          'UK and Europe: 9 or 10 March, depending on your masjid',
          'India, Pakistan, Bangladesh, Nepal: about Wednesday, 10 March',
          'Malaysia, Indonesia, Singapore, Australia: 9 or 10 March, on the official announcement there',
        ],
      },
      {
        h: 'Chand raat and moon sighting',
        p: [
          'An Islamic month has 29 or 30 days. On the evening of the 29th fast, after sunset, people look for the new Shawwal moon. If it is seen, Eid is the next morning; if not, Ramadan is completed as 30 days and Eid comes a day later. This is the method taught in the hadith: fast when you see the moon and end the fast when you see it, and if it is cloudy complete the count (Sahih al-Bukhari 1909).',
          'In South Asia the evening the Eid moon is seen is called "chand raat" (moon night). Markets stay open late, women and girls put on mehndi, people buy bangles and new clothes, and homes get the sewaiyan ready. Many also spend part of the night in prayer and dua.',
          'Some countries (such as Turkey) and some bodies (such as FCNA in North America) fix the date in advance by calculation, while most South Asian countries go by sighting with the eye. That is why Eid is not on one day everywhere, and why two masjids in the same city can sometimes be a day apart.',
        ],
      },
      {
        h: 'Eid salah: ruling and time',
        p: [
          'Eid salah is two rak\'ahs prayed in congregation. The schools differ on its ruling: in Hanafi fiqh it is wajib (for those on whom Jumu\'ah is obligatory), the Shafi\'i and Maliki schools call it sunnah mu\'akkadah (a stressed sunnah), and in Hanbali fiqh it is fard kifayah, a communal duty that is lifted from the rest once enough people pray it.',
          'Its time starts a little after sunrise, once the sun is about a spear\'s length above the horizon (roughly 15–20 minutes after sunrise), and lasts until zawal, just before midday. Eid ul-Fitr salah is usually held a little later than Eid ul-Adha, so that people can give their fitrah first.',
          'There is no adhan and no iqamah for Eid salah. In Sahih Muslim (885) Jabir ibn Abdullah reports that the Prophet ﷺ led the Eid prayer before the sermon, without adhan or iqamah.',
        ],
      },
      {
        h: 'How to pray Eid salah — Hanafi method (6 extra takbeers)',
        p: ['Most masjids in India, Pakistan and Bangladesh pray Eid the Hanafi way. It has 6 extra (zaid) takbeers beyond a normal prayer — three in the first rak\'ah and three in the second. The hands are raised to the ears for each extra takbeer:'],
        list: [
          'Make the intention in your heart to pray the two rak\'ahs of Eid ul-Fitr with six extra takbeers behind the imam.',
          'First rak\'ah: say the opening takbeer ("Allahu Akbar"), fold your hands and read the thana.',
          'Then three extra takbeers: after the first and second, let the hands drop to the sides; after the third, fold them again.',
          'The imam recites Surah al-Fatihah and another surah, then ruku and sajdah as usual.',
          'Second rak\'ah: the imam first recites Surah al-Fatihah and a surah.',
          'After the recitation and before ruku, three extra takbeers — raise the hands and drop them each time.',
          'On the fourth takbeer go into ruku without raising the hands, then sajdah, tashahhud and salam.',
        ],
      },
      {
        h: "Shafi'i, Maliki and Hanbali method",
        p: [
          "In Shafi'i fiqh there are 7 extra takbeers in the first rak'ah after the opening takbeer and before the recitation, and 5 in the second after the takbeer of standing up, also before the recitation — 12 in all. In Maliki and Hanbali fiqh the 7 of the first rak'ah include the opening takbeer (so 6 extra), followed by 5 in the second; some books simply write \"7 and 5\". In these schools the extra takbeers of both rak'ahs come before the recitation.",
          "The difference comes from reports from different Companions: the Hanafi way follows the practice of Abdullah ibn Mas'ud, while the \"7 and 5\" reports are in Abu Dawud and al-Tirmidhi. Scholars generally say that whoever prays behind an imam follows the imam's takbeers. So if a masjid in Dubai, London or the US does more takbeers than you are used to, don't worry — stay with the imam.",
        ],
      },
      {
        h: 'The khutbah comes after the salah',
        p: [
          "At Jumu'ah the khutbah comes before the prayer, but at Eid it comes after. In Sahih al-Bukhari, Abdullah ibn Umar reports that the Prophet ﷺ, Abu Bakr and Umar prayed both Eid prayers before the khutbah.",
          'Listening to the khutbah is sunnah; it usually speaks about the joy of Eid, fitrah and brotherhood. After the prayer people embrace and say "Eid Mubarak" or "Taqabbalallahu minna wa minkum" (may Allah accept it from us and from you).',
        ],
      },
      {
        h: 'Sunnah acts of Eid day',
        p: ['Some things on Eid day come from the practice of the Prophet ﷺ and his Companions and are counted as rewarding. None of them is obligatory, but they tie the joy of Eid to worship:'],
        list: [
          'Wake early, take a bath (ghusl), use miswak and wear your best clothes; Abdullah ibn Umar used to take a bath before going to the prayer ground (Muwatta of Imam Malik).',
          'On Eid ul-Fitr eat something sweet before the prayer — the Prophet ﷺ would eat dates in an odd number (1, 3, 5) before going out (Sahih al-Bukhari 953). Eid ul-Adha is the other way round: eat after the prayer.',
          'Give Sadaqat al-Fitr before the prayer.',
          'Say the takbeer on the way: "Allahu Akbar, Allahu Akbar, la ilaha illallahu wallahu Akbar, Allahu Akbar wa lillahil hamd". A well-known Hanafi view is to say it softly on the way on Eid ul-Fitr; other schools speak of saying it aloud.',
          'Walk if you can, and go by one road and come back by another (Sahih al-Bukhari 986).',
          'Visit family, neighbours and relatives, give children Eidi, and make up with anyone you have fallen out with.',
        ],
      },
      {
        h: 'Sadaqat al-Fitr (fitrah)',
        p: [
          'Sadaqat al-Fitr is the charity given at the end of Ramadan on behalf of every Muslim who owns enough beyond their basic needs — the head of the family pays for himself and his young children. Its purpose is that poor families are not empty-handed on Eid, and that it makes up for small faults during the fast.',
          'In Sahih al-Bukhari, Abdullah ibn Umar reports that the Prophet ﷺ ordered it to be paid before people went out to the Eid prayer. Many people pay it in the last days of Ramadan so that families in need can get ready for Eid in time.',
          'The fitrah amount changes every year, because it is the price of a fixed measure of wheat, barley, dates or raisins, and that price differs from city to city. Hanafi fiqh allows paying its value in money, while several other schools prefer giving the food itself. That is why we give no amount here: check the figure your local mufti, dar al-ifta or masjid announces for this year.',
        ],
      },
    ],
    faq: [
      { q: 'When is Eid ul-Fitr {Y}?', a: 'It is expected on {DATE}, {WD} in India, Pakistan and Bangladesh, and usually a day earlier in Saudi Arabia and the Gulf. The final date depends on the sighting of the Shawwal moon.' },
      { q: 'How many takbeers are there in Eid salah?', a: "Six extra takbeers in the Hanafi way (three in each rak'ah). Twelve in the Shafi'i way (7 and 5); in the Maliki and Hanbali way the 7 of the first rak'ah include the opening takbeer, then 5. Follow the imam you pray behind." },
      { q: 'What if I miss the Eid prayer?', a: "In Hanafi fiqh the Eid prayer is not made up alone; try to join a later congregation at another masjid. Shafi'i, Maliki and Hanbali scholars allow praying it alone or at home if it is missed. Ask a scholar of your school." },
      { q: 'Can women go to the Eid prayer?', a: 'The hadith says the Prophet ﷺ asked women too to come out to the prayer ground on Eid (Sahih al-Bukhari, from Umm Atiyyah). Practice today differs between schools and masjids; many countries have separate arrangements for women.' },
      { q: 'Until when can fitrah be paid?', a: 'It is best paid before the Eid prayer, and many pay it in the last days of Ramadan. Paid after the prayer it counts as ordinary charity (Abu Dawud, from Ibn Abbas) — but if you have not paid it, still pay it.' },
    ],
    links: { h: 'For Ramadan and Eid', items: [['/ramzan/', '🕌 Ramadan 2027 Sehri and Iftar timetable'], ['/namaz-time/', '🕋 Namaz time today'], ['/dua/', '🤲 Duas with meaning'], ['/wishes/eid-mubarak/', '🌙 Eid Mubarak wishes']] },
  },
  hinglish: {
    title: 'Eid ul-Fitr {Y} Kab Hai? {DM}, Desh-wise aur Namaz | NextGrade',
    desc: 'Eid ul-Fitr {Y}: India, Pakistan mein {DM} (anumaanit), Gulf mein ek din pehle. Eid ki namaz ka tarika, takbeerein, chand raat aur fitra.',
    sections: [
      {
        only: ONLY, h: 'Eid ul-Fitr 2027: desh ke hisaab se tareekh',
        p: [
          'Saudi Arab ke Umm al-Qura calendar mein 1 Shawwal 1448 Mangalvaar, 9 March 2027 ko padta hai. India, Pakistan, Bangladesh aur Nepal mein Eid aam taur par wahan ki chaand committee ke elaan se hoti hai, aur wahan ye ek din baad, Budhvaar 10 March ko hone ki ummeed hai.',
          'Eid usi din hoti hai jis se pichhli shaam Shawwal ka naya chaand dikh jaaye, isliye neeche ki har tareekh anumaanit hai. Pakki tareekh apne desh ki chaand committee ya apni masjid ke elaan se hi maanein.',
        ],
        list: [
          'Saudi Arab, UAE, Qatar, Kuwait, Bahrain: Mangalvaar, 9 March',
          'Oman: 9 ya 10 March (Oman ki apni chaand committee)',
          'Turkey: 9 March (Diyanet ka pehle se tay calendar)',
          'America aur Canada: 9 March (FCNA ka hisaab wala calendar); chaand dekh kar chalne wali masjidein 10 March bhi kar sakti hain',
          'UK aur Europe: 9 ya 10 March, apni masjid ke hisaab se',
          'India, Pakistan, Bangladesh, Nepal: lagbhag Budhvaar, 10 March',
          'Malaysia, Indonesia, Singapore, Australia: 9 ya 10 March, wahan ke sarkari elaan par',
        ],
      },
      {
        h: 'Chand raat aur chaand dekhna',
        p: [
          'Islami mahina 29 ya 30 din ka hota hai. Ramzan ke 29ve roze ki shaam ko sooraj doobne ke baad log Shawwal ka naya chaand dekhte hain. Chaand dikh jaaye to agli subah Eid hoti hai; na dikhe to Ramzan ke 30 din poore kiye jaate hain aur Eid ek din baad hoti hai. Hadees mein yahi tareeqa bataya gaya hai: chaand dekh kar roza rakho aur chaand dekh kar Eid karo, aur baadal hon to ginti poori karo (Sahih Bukhari 1909).',
          'Jis shaam Eid ka chaand dikhta hai, use South Asia mein "chand raat" kehte hain. Bazaar der raat tak khule rehte hain, ladkiyan mehndi lagati hain, log chooriyan aur naye kapde khareedte hain, aur gharon mein sewaiyon ki taiyaari hoti hai. Kai log is raat ibaadat aur dua mein bhi waqt lagate hain.',
          'Kuch desh (jaise Turkey) aur kuch sansthayein (jaise North America mein FCNA) hisaab se pehle hi tareekh tay kar deti hain; zyaadatar South Asian desh aankh se chaand dekhne par chalte hain. Isi wajah se duniya mein Eid ek hi din nahi hoti, aur ek hi shehar ki do masjidon mein bhi kabhi-kabhi ek din ka farq hota hai.',
        ],
      },
      {
        h: 'Eid ki namaz: hukm aur waqt',
        p: [
          'Eid ki namaz do rakat ki hai aur jamaat ke saath padhi jaati hai. Iske hukm par maslakon ki raay alag hai: Hanafi fiqh mein ye wajib hai (un logon par jin par Jumma wajib hai), Shafi\'i aur Maliki ise sunnat-e-muakkadah kehte hain, aur Hanbali fiqh mein ye fard-e-kifaya hai, yaani kuch log padh lein to baaki par se zimmedari utar jaati hai.',
          'Iska waqt sooraj nikalne ke thodi der baad (jab sooraj lagbhag ek neze ki oonchaai par aa jaaye, yaani kareeb 15–20 minute baad) se shuru hokar zawaal yaani theek dopahar se pehle tak rehta hai. Eid ul-Fitr ki namaz ko thoda der se padhna behtar maana gaya hai, taaki log usse pehle fitra de sakein.',
          'Eid ki namaz ke liye na azaan hoti hai, na iqamat. Sahih Muslim (885) mein Jabir bin Abdullah batate hain ki Nabi ﷺ ne Eid ke din khutbe se pehle namaz padhai, bina azaan aur bina iqamat ke.',
        ],
      },
      {
        h: 'Eid ki namaz ka tarika — Hanafi (6 zaid takbeerein)',
        p: ['India, Pakistan aur Bangladesh ki zyaadatar masjidein Hanafi tareeqe se Eid ki namaz padhati hain. Isme aam namaz ke alawa 6 zyada (zaid) takbeerein hoti hain — teen pehli rakat mein aur teen doosri mein. Har zaid takbeer par haath kaanon tak uthaaye jaate hain:'],
        list: [
          'Dil mein niyat karein ki Eid ul-Fitr ki do rakat namaz 6 zaid takbeeron ke saath imam ke peechhe padh rahe hain.',
          'Pehli rakat: takbeer-e-tahreema ("Allahu Akbar") keh kar haath baandhein aur sana padhein.',
          'Phir teen zaid takbeerein: pehli aur doosri ke baad haath chhod dein, teesri ke baad haath baandh lein.',
          'Imam Surah Fatiha aur koi surah padhte hain, phir aam tareeqe se ruku aur sajde.',
          'Doosri rakat: imam pehle Surah Fatiha aur surah padhte hain.',
          'Qirat ke baad, ruku se pehle, teen zaid takbeerein — teenon mein haath utha kar chhod dein.',
          'Chauthi takbeer par bina haath uthaaye ruku mein jaayein, phir sajde, tashahhud aur salaam.',
        ],
      },
      {
        h: 'Shafi\'i, Maliki aur Hanbali tareeqa',
        p: [
          'Shafi\'i fiqh mein pehli rakat mein takbeer-e-tahreema ke baad aur qirat se pehle 7 zaid takbeerein hoti hain, aur doosri rakat mein khade hone ki takbeer ke baad, qirat se pehle 5 — yaani kul 12. Maliki aur Hanbali fiqh mein pehli rakat ki 7 takbeeron mein takbeer-e-tahreema bhi gini jaati hai (yaani 6 zaid) aur doosri mein 5; kuch kitaabein ise seedhe "7 aur 5" likhti hain. In maslakon mein dono rakaton ki zaid takbeerein qirat se pehle hoti hain.',
          'Ye farq alag-alag Sahaba se aayi riwayaton ki wajah se hai: Hanafi tareeqa Abdullah bin Masood (RA) ke amal par hai, aur "7 aur 5" wali riwayatein Abu Dawood aur Tirmizi mein hain. Ulama aam taur par kehte hain ki jo bhi imam ke peechhe ho, wo imam ki takbeeron ke saath chale. Isliye Dubai, London ya America ki kisi masjid mein takbeerein zyada lagein to pareshaan na hon — imam ke saath rahein.',
        ],
      },
      {
        h: 'Namaz ke baad khutba',
        p: [
          'Jumme mein khutba namaz se pehle hota hai, lekin Eid mein khutba namaz ke baad hota hai. Sahih Bukhari mein Abdullah bin Umar (RA) batate hain ki Nabi ﷺ, Abu Bakr aur Umar (RA) dono Eidon mein khutbe se pehle namaz padhte the.',
          'Khutba sunna sunnat hai aur isme aksar Eid ki khushi, fitre aur bhaichaare ki baat hoti hai. Namaz ke baad log gale milte hain aur "Eid Mubarak" ya "Taqabbalallahu minna wa minkum" (Allah hamari aur aapki ibaadat qubool kare) kehte hain.',
        ],
      },
      {
        h: 'Eid ke din ki sunnatein',
        p: ['Eid ke din kuch kaam aise hain jo Nabi ﷺ aur Sahaba ke amal se saabit hain aur jinhe karna sawaab maana jaata hai. Inme se koi farz nahi, lekin ye Eid ki khushi ko ibaadat se jodte hain:'],
        list: [
          'Subah jaldi uthna, ghusl karna, miswak karna aur apne sabse achhe kapde pehenna; Abdullah bin Umar (RA) Eidgah jaane se pehle ghusl karte the (Muwatta Imam Malik).',
          'Eid ul-Fitr mein namaz se pehle kuch meetha khaana — Nabi ﷺ taaq ginti (1, 3, 5) mein khajoorein kha kar nikalte the (Sahih Bukhari 953). Eid ul-Adha mein iska ulta hai: namaz ke baad khaana.',
          'Namaz se pehle sadqa-e-fitr ada karna.',
          'Eidgah jaate hue takbeer padhna: "Allahu Akbar, Allahu Akbar, La ilaha illallahu wallahu Akbar, Allahu Akbar wa lillahil hamd". Hanafi fiqh mein Eid ul-Fitr ke din raaste mein ise dheemi awaaz mein padhne ki raay mashhoor hai, doosre maslak oonchi awaaz ki baat karte hain.',
          'Ho sake to paidal jaana, aur ek raaste se jaakar doosre raaste se lautna (Sahih Bukhari 986).',
          'Ghar walon, padosiyon aur rishtedaaron se milna, bachchon ko Eidi dena aur naraaz logon se sulah karna.',
        ],
      },
      {
        h: 'Sadqa-e-Fitr (fitra)',
        p: [
          'Sadqa-e-fitr wo daan hai jo Ramzan khatam hone par har us Musalmaan ki taraf se diya jaata hai jiske paas zaroorat se zyada itna maal ho — ghar ka mukhiya apni aur apne chhote bachchon ki taraf se deta hai. Iska maqsad ye hai ki gareeb parivaar bhi Eid ke din khaali haath na rahein, aur rozon mein hui chhoti-moti ghaltiyon ki bharpaai ho.',
          'Sahih Bukhari mein Abdullah bin Umar (RA) batate hain ki Nabi ﷺ ne ise logon ke Eid ki namaz ke liye nikalne se pehle ada karne ka hukm diya. Bahut se log ise Ramzan ke aakhri dinon mein hi de dete hain, taaki zaroorat-mand parivaar samay par Eid ki taiyaari kar sakein.',
          'Fitre ki rakam har saal badalti hai, kyunki ye gehun, jau, khajoor ya kishmish ki ek tay maatra ki keemat par tay hoti hai, aur ye keemat har shehar mein alag hoti hai. Hanafi fiqh mein us maatra ki keemat (rupaye) dena bhi jaayaz hai, jabki kai doosre maslak anaaj dena behtar maante hain. Isliye hum yahan koi rakam nahi likhte: apne shehar ke mufti, darul-ifta ya masjid ki taraf se is saal elaan ki gayi rakam hi dekhein.',
        ],
      },
    ],
    faq: [
      { q: 'Eid ul-Fitr {Y} kab hai?', a: 'India, Pakistan aur Bangladesh mein {DATE}, {WD} ko hone ki ummeed hai; Saudi Arab aur Gulf deshon mein aam taur par ek din pehle. Pakki tareekh Shawwal ka chaand dikhne par hi tay hoti hai.' },
      { q: 'Eid ki namaz mein kitni takbeerein hoti hain?', a: 'Hanafi tareeqe mein 6 zaid takbeerein (har rakat mein 3). Shafi\'i mein 12 (7 aur 5), aur Maliki-Hanbali mein pehli rakat ki 7 mein takbeer-e-tahreema gini jaati hai, phir 5. Jis imam ke peechhe hon, usi ke saath chalein.' },
      { q: 'Eid ki namaz chhoot jaaye to kya karein?', a: 'Hanafi fiqh mein Eid ki namaz akele qaza nahi ki jaati; koshish karein ki kisi doosri masjid mein baad ki jamaat mil jaaye. Shafi\'i, Maliki aur Hanbali ulama chhootne par ise akele ya ghar par padhne ki ijaazat dete hain. Apne maslak ke aalim se poochhein.' },
      { q: 'Kya auratein Eid ki namaz mein ja sakti hain?', a: 'Hadees mein hai ki Nabi ﷺ ne Eid ke din auraton ko bhi Eidgah aane ko kaha (Sahih Bukhari, Umm Atiyya ki riwayat). Aaj is par maslakon aur masjidon ka amal alag hai; kai deshon mein auraton ke liye alag intezaam hota hai.' },
      { q: 'Fitra kab tak de sakte hain?', a: 'Sabse behtar hai Eid ki namaz se pehle dena, aur bahut se log Ramzan ke aakhri dinon mein hi de dete hain. Namaz ke baad dena aam sadqa maana jaata hai (Abu Dawood, Ibn Abbas ki riwayat), phir bhi na diya ho to zaroor dein.' },
    ],
    links: { h: 'Ramzan aur Eid ke liye', items: [['/ramzan/', '🕌 Ramzan 2027 sehri-iftar time table'], ['/namaz-time/', '🕋 Aaj ka namaz time'], ['/dua/', '🤲 Duaein matlab ke saath'], ['/wishes/eid-mubarak/', '🌙 Eid Mubarak wishes']] },
  },
  bn: {
    title: 'ঈদুল ফিতর {Y} কবে? {DM}, দেশ অনুযায়ী ও নামাজের নিয়ম | NextGrade',
    desc: 'ঈদুল ফিতর {Y}: বাংলাদেশ, ভারত, পাকিস্তানে {DM} (আনুমানিক), উপসাগরীয় দেশে এক দিন আগে। ঈদের নামাজের নিয়ম, তাকবির, চাঁদরাত ও ফিতরা।',
    sections: [
      {
        only: ONLY, h: 'ঈদুল ফিতর ২০২৭: দেশ অনুযায়ী তারিখ',
        p: [
          'সৌদি আরবের উম্মুল কুরা ক্যালেন্ডারে ১ শাওয়াল ১৪৪৮ পড়ছে মঙ্গলবার, ৯ মার্চ ২০২৭। বাংলাদেশ, ভারত, পাকিস্তান ও নেপালে ঈদ সাধারণত সেখানকার চাঁদ দেখা কমিটির ঘোষণায় হয়, আর সেখানে এক দিন পরে, বুধবার ১০ মার্চ ঈদ হওয়ার কথা।',
          'যে সন্ধ্যায় শাওয়ালের নতুন চাঁদ দেখা যায়, তার পরের দিন ঈদ — তাই নিচের প্রতিটি তারিখ আনুমানিক। নিশ্চিত তারিখের জন্য নিজের দেশের চাঁদ দেখা কমিটি বা নিজের মসজিদের ঘোষণাই মানুন।',
        ],
        list: [
          'সৌদি আরব, আমিরাত, কাতার, কুয়েত, বাহরাইন: মঙ্গলবার, ৯ মার্চ',
          'ওমান: ৯ বা ১০ মার্চ (ওমানের নিজস্ব চাঁদ কমিটি)',
          'তুরস্ক: ৯ মার্চ (দিয়ানেতের আগে থেকে ঠিক করা ক্যালেন্ডার)',
          'আমেরিকা ও কানাডা: ৯ মার্চ (FCNA-র হিসাবের ক্যালেন্ডার); চাঁদ দেখে চলা মসজিদে ১০ মার্চও হতে পারে',
          'যুক্তরাজ্য ও ইউরোপ: ৯ বা ১০ মার্চ, নিজের মসজিদ অনুযায়ী',
          'বাংলাদেশ, ভারত, পাকিস্তান, নেপাল: আনুমানিক বুধবার, ১০ মার্চ',
          'মালয়েশিয়া, ইন্দোনেশিয়া, সিঙ্গাপুর, অস্ট্রেলিয়া: ৯ বা ১০ মার্চ, সেখানকার সরকারি ঘোষণায়',
        ],
      },
      {
        h: 'চাঁদরাত ও চাঁদ দেখা',
        p: [
          'ইসলামি মাস ২৯ বা ৩০ দিনের হয়। রমজানের ২৯তম রোজার সন্ধ্যায় সূর্য ডোবার পর মানুষ শাওয়ালের নতুন চাঁদ খোঁজে। চাঁদ দেখা গেলে পরদিন সকালে ঈদ; না দেখা গেলে রমজানের ৩০ দিন পূর্ণ করা হয় আর ঈদ এক দিন পরে হয়। হাদিসে এই নিয়মই বলা হয়েছে: চাঁদ দেখে রোজা রাখো, চাঁদ দেখে ঈদ করো, আর মেঘ থাকলে গণনা পূর্ণ করো (সহিহ বুখারি ১৯০৯)।',
          'যে সন্ধ্যায় ঈদের চাঁদ দেখা যায়, দক্ষিণ এশিয়ায় তাকে "চাঁদরাত" বলে। বাজার অনেক রাত পর্যন্ত খোলা থাকে, মেয়েরা মেহেদি পরে, মানুষ চুড়ি আর নতুন জামা কেনে, ঘরে সেমাইয়ের আয়োজন হয়। অনেকে এই রাতে ইবাদত আর দোয়াতেও সময় দেন।',
          'কিছু দেশ (যেমন তুরস্ক) আর কিছু সংস্থা (যেমন উত্তর আমেরিকায় FCNA) হিসাব করে আগে থেকেই তারিখ ঠিক করে; দক্ষিণ এশিয়ার বেশিরভাগ দেশ খালি চোখে চাঁদ দেখার ওপর চলে। এ কারণেই পৃথিবীতে ঈদ এক দিনে হয় না, আর একই শহরের দুই মসজিদেও কখনো এক দিনের তফাত হয়।',
        ],
      },
      {
        h: 'ঈদের নামাজ: হুকুম ও সময়',
        p: [
          'ঈদের নামাজ দুই রাকাত, জামাতে পড়া হয়। এর হুকুম নিয়ে মাযহাবগুলোর মত আলাদা: হানাফি ফিকহে এটি ওয়াজিব (যাদের ওপর জুমা ওয়াজিব তাদের জন্য), শাফেয়ি ও মালিকি একে সুন্নতে মুয়াক্কাদা বলে, আর হাম্বলি ফিকহে এটি ফরজে কিফায়া — কিছু মানুষ পড়লে বাকিদের দায়িত্ব নেমে যায়।',
          'এর সময় সূর্য ওঠার কিছু পরে শুরু হয় (সূর্য প্রায় এক বর্শা পরিমাণ উঁচুতে উঠলে, অর্থাৎ মোটামুটি ১৫–২০ মিনিট পরে) আর চলে জাওয়াল, মানে ঠিক দুপুরের আগ পর্যন্ত। ঈদুল ফিতরের নামাজ একটু দেরিতে পড়া ভালো ধরা হয়, যাতে মানুষ তার আগে ফিতরা দিতে পারে।',
          'ঈদের নামাজের জন্য আজানও নেই, ইকামতও নেই। সহিহ মুসলিমে (৮৮৫) জাবির ইবনে আবদুল্লাহ বলেন, নবী ﷺ ঈদের দিন খুতবার আগে নামাজ পড়িয়েছেন, আজান ও ইকামত ছাড়া।',
        ],
      },
      {
        h: 'ঈদের নামাজের নিয়ম — হানাফি (৬ অতিরিক্ত তাকবির)',
        p: ['বাংলাদেশ, ভারত ও পাকিস্তানের বেশিরভাগ মসজিদে হানাফি নিয়মে ঈদের নামাজ হয়। এতে সাধারণ নামাজের বাইরে ৬টি অতিরিক্ত (যায়েদ) তাকবির থাকে — প্রথম রাকাতে তিনটি, দ্বিতীয় রাকাতে তিনটি। প্রতিটি অতিরিক্ত তাকবিরে হাত কান পর্যন্ত তোলা হয়:'],
        list: [
          'মনে মনে নিয়ত করুন যে ইমামের পেছনে ছয় তাকবিরের সাথে ঈদুল ফিতরের দুই রাকাত নামাজ পড়ছেন।',
          'প্রথম রাকাত: তাকবিরে তাহরিমা ("আল্লাহু আকবার") বলে হাত বাঁধুন ও সানা পড়ুন।',
          'তারপর তিনটি অতিরিক্ত তাকবির: প্রথম ও দ্বিতীয়টির পর হাত ছেড়ে দিন, তৃতীয়টির পর হাত বাঁধুন।',
          'ইমাম সূরা ফাতিহা ও অন্য একটি সূরা পড়েন, তারপর স্বাভাবিকভাবে রুকু ও সিজদা।',
          'দ্বিতীয় রাকাত: ইমাম আগে সূরা ফাতিহা ও সূরা পড়েন।',
          'কিরাতের পর, রুকুর আগে, তিনটি অতিরিক্ত তাকবির — প্রতিবার হাত তুলে ছেড়ে দিন।',
          'চতুর্থ তাকবিরে হাত না তুলে রুকুতে যান, তারপর সিজদা, তাশাহহুদ ও সালাম।',
        ],
      },
      {
        h: 'শাফেয়ি, মালিকি ও হাম্বলি নিয়ম',
        p: [
          'শাফেয়ি ফিকহে প্রথম রাকাতে তাকবিরে তাহরিমার পর ও কিরাতের আগে ৭টি অতিরিক্ত তাকবির, আর দ্বিতীয় রাকাতে দাঁড়ানোর তাকবিরের পর, কিরাতের আগে ৫টি — মোট ১২টি। মালিকি ও হাম্বলি ফিকহে প্রথম রাকাতের ৭টির মধ্যে তাকবিরে তাহরিমাও গোনা হয় (অর্থাৎ ৬টি অতিরিক্ত), তারপর দ্বিতীয় রাকাতে ৫টি; কিছু বইয়ে সরাসরি "৭ ও ৫" লেখা থাকে। এই মাযহাবগুলোতে দুই রাকাতেই অতিরিক্ত তাকবির কিরাতের আগে।',
          'এই পার্থক্য এসেছে বিভিন্ন সাহাবির বর্ণনা থেকে: হানাফি নিয়ম আবদুল্লাহ ইবনে মাসউদ (রা.)-এর আমলের ওপর, আর "৭ ও ৫"-এর বর্ণনাগুলো আবু দাউদ ও তিরমিজিতে আছে। আলেমরা সাধারণত বলেন, ইমামের পেছনে যে থাকে সে ইমামের তাকবিরের সঙ্গেই চলবে। তাই দুবাই, লন্ডন বা আমেরিকার কোনো মসজিদে তাকবির বেশি মনে হলে চিন্তা করবেন না — ইমামের সাথে থাকুন।',
        ],
      },
      {
        h: 'নামাজের পরে খুতবা',
        p: [
          'জুমায় খুতবা নামাজের আগে হয়, কিন্তু ঈদে খুতবা হয় নামাজের পরে। সহিহ বুখারিতে আবদুল্লাহ ইবনে উমর (রা.) বলেন, নবী ﷺ, আবু বকর ও উমর (রা.) দুই ঈদেই খুতবার আগে নামাজ পড়তেন।',
          'খুতবা শোনা সুন্নত; এতে সাধারণত ঈদের আনন্দ, ফিতরা আর ভ্রাতৃত্বের কথা থাকে। নামাজের পর মানুষ কোলাকুলি করে আর "ঈদ মোবারক" বা "তাকাব্বালাল্লাহু মিন্না ওয়া মিনকুম" (আল্লাহ আমাদের ও আপনাদের ইবাদত কবুল করুন) বলে।',
        ],
      },
      {
        h: 'ঈদের দিনের সুন্নত',
        p: ['ঈদের দিনের কিছু কাজ নবী ﷺ ও সাহাবিদের আমল থেকে প্রমাণিত, আর এগুলো করা সওয়াবের কাজ ধরা হয়। এর কোনোটিই ফরজ নয়, তবে এগুলো ঈদের আনন্দকে ইবাদতের সাথে যুক্ত করে:'],
        list: [
          'সকালে তাড়াতাড়ি ওঠা, গোসল করা, মিসওয়াক করা আর সবচেয়ে ভালো জামা পরা; আবদুল্লাহ ইবনে উমর (রা.) ঈদগাহে যাওয়ার আগে গোসল করতেন (মুয়াত্তা ইমাম মালিক)।',
          'ঈদুল ফিতরে নামাজের আগে মিষ্টি কিছু খাওয়া — নবী ﷺ বেজোড় সংখ্যায় (১, ৩, ৫) খেজুর খেয়ে বের হতেন (সহিহ বুখারি ৯৫৩)। ঈদুল আজহায় উল্টো: নামাজের পরে খাওয়া।',
          'নামাজের আগে সদকাতুল ফিতর আদায় করা।',
          'ঈদগাহে যাওয়ার পথে তাকবির পড়া: "আল্লাহু আকবার, আল্লাহু আকবার, লা ইলাহা ইল্লাল্লাহু ওয়াল্লাহু আকবার, আল্লাহু আকবার ওয়া লিল্লাহিল হামদ"। হানাফি ফিকহে ঈদুল ফিতরের দিন পথে এটি নিচু স্বরে পড়ার মত প্রসিদ্ধ, অন্য মাযহাব উঁচু স্বরের কথা বলে।',
          'সম্ভব হলে হেঁটে যাওয়া, আর এক পথে গিয়ে অন্য পথে ফেরা (সহিহ বুখারি ৯৮৬)।',
          'পরিবার, প্রতিবেশী ও আত্মীয়দের সাথে দেখা করা, ছোটদের ঈদি দেওয়া আর মনোমালিন্য মিটিয়ে নেওয়া।',
        ],
      },
      {
        h: 'সদকাতুল ফিতর (ফিতরা)',
        p: [
          'সদকাতুল ফিতর হলো রমজান শেষে সেই প্রত্যেক মুসলমানের পক্ষ থেকে দেওয়া দান, যার কাছে প্রয়োজনের বাইরে নির্দিষ্ট পরিমাণ সম্পদ আছে — পরিবারের প্রধান নিজের ও নিজের ছোট সন্তানদের পক্ষ থেকে দেন। এর উদ্দেশ্য, গরিব পরিবারও যেন ঈদের দিনে খালি হাতে না থাকে, আর রোজার ছোটখাটো ভুলত্রুটির ক্ষতিপূরণ হয়।',
          'সহিহ বুখারিতে আবদুল্লাহ ইবনে উমর (রা.) বলেন, নবী ﷺ মানুষ ঈদের নামাজে বের হওয়ার আগে এটি আদায় করার নির্দেশ দিয়েছেন। অনেকে রমজানের শেষ দিনগুলোতেই দিয়ে দেন, যাতে অভাবী পরিবার সময়মতো ঈদের প্রস্তুতি নিতে পারে।',
          'ফিতরার পরিমাণ প্রতি বছর বদলায়, কারণ এটি গম, যব, খেজুর বা কিশমিশের নির্দিষ্ট পরিমাণের দামের ওপর ঠিক হয়, আর সেই দাম শহরভেদে আলাদা। হানাফি ফিকহে সেই পরিমাণের দাম টাকায় দেওয়াও জায়েজ, আর অন্য কয়েকটি মাযহাব খাদ্যশস্য দেওয়াকে উত্তম মনে করে। তাই আমরা এখানে কোনো অঙ্ক লিখছি না: আপনার দেশের ইসলামিক ফাউন্ডেশন, মুফতি বা মসজিদ এ বছর যে অঙ্ক ঘোষণা করে, সেটিই দেখুন।',
        ],
      },
    ],
    faq: [
      { q: 'ঈদুল ফিতর {Y} কবে?', a: 'বাংলাদেশ, ভারত ও পাকিস্তানে {DATE}, {WD} হওয়ার কথা; সৌদি আরব ও উপসাগরীয় দেশে সাধারণত এক দিন আগে। চূড়ান্ত তারিখ শাওয়ালের চাঁদ দেখার ওপর নির্ভর করে।' },
      { q: 'ঈদের নামাজে কয়টি তাকবির?', a: 'হানাফি নিয়মে ৬টি অতিরিক্ত তাকবির (প্রতি রাকাতে ৩টি)। শাফেয়িতে ১২টি (৭ ও ৫), আর মালিকি-হাম্বলিতে প্রথম রাকাতের ৭টির মধ্যে তাকবিরে তাহরিমা গোনা হয়, তারপর ৫টি। যে ইমামের পেছনে পড়ছেন, তাঁকেই অনুসরণ করুন।' },
      { q: 'ঈদের নামাজ ছুটে গেলে কী করব?', a: 'হানাফি ফিকহে ঈদের নামাজ একা কাজা করা হয় না; অন্য মসজিদে পরের জামাত ধরার চেষ্টা করুন। শাফেয়ি, মালিকি ও হাম্বলি আলেমরা ছুটে গেলে একা বা ঘরে পড়ার অনুমতি দেন। নিজের মাযহাবের আলেমকে জিজ্ঞেস করুন।' },
      { q: 'মহিলারা কি ঈদের নামাজে যেতে পারেন?', a: 'হাদিসে আছে, নবী ﷺ ঈদের দিন মহিলাদেরও ঈদগাহে আসতে বলেছেন (সহিহ বুখারি, উম্মে আতিয়ার বর্ণনা)। আজ এ নিয়ে মাযহাব ও মসজিদভেদে আমল আলাদা; অনেক দেশে মহিলাদের জন্য আলাদা ব্যবস্থা থাকে।' },
      { q: 'ফিতরা কখন পর্যন্ত দেওয়া যায়?', a: 'ঈদের নামাজের আগে দেওয়াই সবচেয়ে ভালো, আর অনেকে রমজানের শেষ দিনগুলোতেই দেন। নামাজের পরে দিলে সেটি সাধারণ সদকা গণ্য হয় (আবু দাউদ, ইবনে আব্বাসের বর্ণনা) — তবু না দিয়ে থাকলে অবশ্যই দিন।' },
    ],
    links: { h: 'রমজান ও ঈদের জন্য', items: [['/ramzan/', '🕌 রমজান ২০২৭ সেহরি-ইফতারের সময়সূচি'], ['/namaz-time/', '🕋 আজকের নামাজের সময়'], ['/dua/', '🤲 অর্থসহ দোয়া'], ['/wishes/eid-mubarak/', '🌙 ঈদ মোবারক শুভেচ্ছা']] },
  },
};
