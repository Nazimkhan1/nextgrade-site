/**
 * Shab-e-Barat (2 Jan 2027, user: Ramzan / namaz work "world ke hisaab se"): date by country, what the night is, what
 * people do, where scholars differ, the halwa custom, and how it differs from Shab-e-Qadr. hi / en / hinglish / bn.
 * Same shape as FEST_SEO in src/festival-seo.mjs (merged there). Placeholders {Y} {DATE} {DM} {WD}.
 * Dates (checked 2 Jan 2027; sources in MY-PLANS/traffic/FACTS-RAMZAN-2027-01-02.md):
 *  - Umm al-Qura (Intl islamic-umalqura): 1 Shaban 1448 = 9 Jan 2027, 15 Shaban = Sat 23 Jan → Gulf: night of Fri 22 Jan.
 *  - South Asia goes by local sighting, usually a day later: night of Sat 23 Jan, 15 Shaban (fast) Sun 24 Jan
 *    (India regional holiday lists, e.g. Bihar: 24 Jan 2027; Bangladesh: public holiday).
 * Country notes are for 2027 only (`only`); the date answer itself comes from src/festival-dates.mjs.
 * No rulings of our own: the page reports the practice and says plainly that scholars differ.
 */
const ONLY = '2027-01-23';

export const FEST_SEO_SHAB = {};

FEST_SEO_SHAB['shab-e-barat'] = {
  updated: '2027-01-02',
  hi: {
    title: 'शब-ए-बारात {Y} कब है? {DM} की रात, देश के हिसाब से | NextGrade',
    desc: 'शब-ए-बारात {Y}: भारत, पाकिस्तान, बांग्लादेश में {DM} की रात (अनुमानित), खाड़ी में एक दिन पहले। यह रात क्या है, लोग क्या करते हैं और उलमा की राय।',
    sections: [
      {
        only: ONLY, h: 'शब-ए-बारात 2027: देश के हिसाब से रात',
        p: [
          'सऊदी अरब के उम्म-उल-क़ुरा कैलेंडर में 15 शाबान 1448 शनिवार, 23 जनवरी 2027 को है, इसलिए वहाँ और खाड़ी के देशों में यह रात 22 जनवरी (शुक्रवार) की शाम से शुरू होगी। भारत, पाकिस्तान, बांग्लादेश और नेपाल में शाबान का महीना आम तौर पर एक दिन बाद शुरू होता है, इसलिए वहाँ शब-ए-बारात 23 जनवरी (शनिवार) की रात होने की उम्मीद है और 15 शाबान का दिन 24 जनवरी (रविवार) होगा।',
          'शाबान का चाँद 8–9 जनवरी 2027 की शाम के आसपास दिखेगा; उसके बाद हर देश की चाँद कमेटी पक्की तारीख़ बताएगी। नीचे की तारीख़ें अनुमानित हैं — अपनी मस्जिद के ऐलान को ही मानें।',
        ],
        list: [
          'सऊदी अरब, UAE, क़तर, कुवैत, ओमान, बहरीन: 22 जनवरी (शुक्रवार) की रात',
          'तुर्की (बरात कंदीली): 22 जनवरी की रात, दियानत के कैलेंडर के हिसाब से',
          'अमेरिका और कनाडा: ज़्यादातर 22 जनवरी की रात (हिसाब वाले कैलेंडर से); चाँद देखकर चलने वाली मस्जिदों में 23 जनवरी',
          'ब्रिटेन और यूरोप: 22 या 23 जनवरी की रात, अपनी मस्जिद के हिसाब से',
          'भारत, पाकिस्तान, बांग्लादेश, नेपाल: 23 जनवरी (शनिवार) की रात; 15 शाबान का नफ़्ल रोज़ा रखने वाले 24 जनवरी को रखेंगे',
          'मलेशिया, इंडोनेशिया, सिंगापुर: 22 या 23 जनवरी की रात, वहाँ के चाँद के ऐलान पर',
        ],
      },
      {
        h: 'यह रात क्या है',
        p: [
          'इस्लामी कैलेंडर चाँद पर चलता है और शाबान उसका आठवाँ महीना है, रमज़ान से ठीक पहले। शाबान की 14 तारीख़ की शाम (मग़रिब) से 15 तारीख़ की सुबह तक की रात को शब-ए-बारात कहते हैं, क्योंकि इस्लामी दिन सूरज डूबने से शुरू होता है।',
          'कुछ हदीसों में आता है कि शाबान के बीच की रात अल्लाह अपने बंदों पर रहमत करता है और माफ़ी माँगने वालों को माफ़ करता है — सिवाय उनके जो शिर्क करते हैं या दिल में दुश्मनी रखते हैं। इसी वजह से बहुत से लोग इस रात तौबा करते हैं और आपसी रंजिश ख़त्म करने की कोशिश करते हैं। इन रिवायतों की सनद (मज़बूती) पर हदीस के आलिमों की राय अलग है।',
        ],
      },
      {
        h: 'लोग इस रात क्या करते हैं',
        p: ['दक्षिण एशिया और कई दूसरी जगहों पर यह रात इबादत में गुज़ारी जाती है। कोई ख़ास तय नमाज़ या गिनती ज़रूरी नहीं है; लोग अपनी सुविधा से ये काम करते हैं:'],
        list: [
          'इशा के बाद नफ़्ल नमाज़, क़ुरआन की तिलावत, दुरूद और ज़िक्र',
          'अपने लिए, घरवालों के लिए और पूरी उम्मत के लिए माफ़ी और भलाई की दुआ',
          'क़ब्रिस्तान जाकर गुज़र चुके अज़ीज़ों के लिए फ़ातिहा और मग़फ़िरत की दुआ',
          'अगले दिन, यानी 15 शाबान को नफ़्ल (अपनी मर्ज़ी का) रोज़ा',
          'ज़रूरतमंदों को खाना और सदक़ा, और रूठे हुए रिश्तेदारों से सुलह',
        ],
      },
      {
        h: 'उलमा की अलग-अलग राय',
        p: [
          'इस रात की फ़ज़ीलत पर उलमा एक राय नहीं हैं। दक्षिण एशिया के ज़्यादातर हनफ़ी, बरेलवी, देवबंदी और सूफ़ी परंपरा वाले लोग इसे इबादत की ख़ास रात मानते हैं, हालाँकि देवबंदी उलमा भी इसे मस्जिद में इकट्ठा होकर मनाने के बजाय अकेले इबादत की सलाह देते हैं। अहले हदीस और सलफ़ी नज़रिए के बहुत से उलमा कहते हैं कि इससे जुड़ी ज़्यादातर रिवायतें कमज़ोर हैं, इसलिए इस रात के लिए कोई ख़ास नमाज़ या रस्म तय करना ठीक नहीं।',
          'आतिशबाज़ी, पटाखे, दिखावा और फ़िज़ूलख़र्ची को लगभग सभी उलमा ग़लत बताते हैं। यह पेज कोई फ़तवा नहीं देता — अपनी इबादत के बारे में अपने मसलक के आलिम से पूछें।',
        ],
      },
      {
        h: 'हलवा और घर की रौनक़',
        p: [
          'भारत, पाकिस्तान और बांग्लादेश में इस दिन घरों में सूजी, चने की दाल या गाजर का हलवा और रोटी बनाने का पुराना रिवाज़ है, जिसे पड़ोसियों, रिश्तेदारों और ग़रीबों में बाँटा जाता है। बांग्लादेश में चावल के आटे की रोटी (चालेर रुटी) के साथ हलवा ख़ास तौर पर बनता है। कई जगह घर और मस्जिदें रोशन की जाती हैं।',
          'यह एक सांस्कृतिक रिवाज़ है, मज़हबी ज़रूरत नहीं — बहुत से उलमा यही बात याद दिलाते हैं। खाना बाँटना नेक काम है, पर इसके लिए क़र्ज़ लेना या दिखावा करना ठीक नहीं माना जाता।',
        ],
      },
      {
        h: 'शब-ए-बारात और शब-ए-क़द्र में फ़र्क़',
        p: [
          'शब-ए-बारात शाबान की 15वीं रात है। शब-ए-क़द्र रमज़ान के आख़िरी दस दिनों की एक ताक़ रात है, जिसका ज़िक्र क़ुरआन की सूरह अल-क़द्र में है और जिसे हज़ार महीनों से बेहतर बताया गया है; उस पर सभी मसलक एक राय हैं।',
          'शब-ए-बारात के लगभग दो हफ़्ते बाद रमज़ान शुरू होता है — 2027 में 8 या 9 फ़रवरी से होने की उम्मीद है।',
        ],
      },
    ],
    faq: [
      { q: 'शब-ए-बारात {Y} कब है?', a: 'भारत, पाकिस्तान और बांग्लादेश में {DATE}, {WD} की रात होने की उम्मीद है; सऊदी अरब और खाड़ी के देशों में आम तौर पर एक दिन पहले। पक्की तारीख़ शाबान का चाँद दिखने के बाद तय होगी।' },
      { q: 'क्या शब-ए-बारात पर छुट्टी होती है?', a: 'बांग्लादेश में यह सरकारी छुट्टी है। भारत में कुछ राज्यों (जैसे बिहार) में छुट्टी रहती है, और पाकिस्तान में यह वैकल्पिक छुट्टी है। अपने राज्य या दफ़्तर की छुट्टियों की सूची देख लें।' },
      { q: 'क्या 15 शाबान का रोज़ा ज़रूरी है?', a: 'नहीं, यह फ़र्ज़ नहीं है। बहुत लोग इसे नफ़्ल रोज़ा मानकर रखते हैं; कुछ उलमा इस एक दिन को ख़ास नहीं मानते, पर शाबान में रोज़े रखना आम तौर पर अच्छा माना जाता है। अपने आलिम से पूछें।' },
      { q: 'शब-ए-बारात पर क्या पढ़ें?', a: 'कोई तय नमाज़ या गिनती वाली इबादत ज़रूरी नहीं। लोग अपनी सुविधा से नफ़्ल नमाज़, क़ुरआन, दुरूद, इस्तिग़फ़ार और दुआ करते हैं।' },
    ],
    links: { h: 'रमज़ान की तैयारी के लिए', items: [['/ramzan/', '🕌 रमज़ान 2027 सहरी-इफ़्तार टाइम टेबल'], ['/namaz-time/', '🕋 आज का नमाज़ का समय'], ['/dua/', '🤲 दुआएँ अर्थ सहित'], ['/islamic-calendar/', '🗓️ आज की इस्लामी तारीख़']] },
  },
  en: {
    title: 'Shab-e-Barat {Y}: Date by Country, Night of {DM} | NextGrade',
    desc: 'Shab-e-Barat {Y}: expected the night of {DM} in India, Pakistan, Bangladesh, a day earlier in the Gulf. What it is, what people do, where scholars differ.',
    sections: [
      {
        only: ONLY, h: 'Shab-e-Barat 2027: the night by country',
        p: [
          'In Saudi Arabia’s Umm al-Qura calendar, 15 Shaban 1448 is Saturday 23 January 2027, so there and in the Gulf the night begins on the evening of Friday 22 January. In India, Pakistan, Bangladesh and Nepal the month of Shaban usually begins a day later, so Shab-e-Barat there is expected on the night of Saturday 23 January, and the day of 15 Shaban is Sunday 24 January.',
          'The Shaban crescent is due around the evening of 8–9 January 2027, after which each country’s moon committee confirms the date. The dates below are expected dates — go by your own masjid’s announcement.',
        ],
        list: [
          'Saudi Arabia, UAE, Qatar, Kuwait, Oman, Bahrain: night of Friday 22 January',
          'Turkey (Berat Kandili): night of 22 January, by the Diyanet calendar',
          'USA and Canada: mostly the night of 22 January (calculated calendars); masjids that follow a local sighting, 23 January',
          'UK and Europe: night of 22 or 23 January, depending on your masjid',
          'India, Pakistan, Bangladesh, Nepal: night of Saturday 23 January; those who keep the voluntary 15 Shaban fast will keep it on 24 January',
          'Malaysia, Indonesia, Singapore: night of 22 or 23 January, after the local moon announcement',
        ],
      },
      {
        h: 'What this night is',
        p: [
          'The Islamic calendar follows the moon, and Shaban is its eighth month, just before Ramadan. The night from sunset (Maghrib) on the 14th of Shaban to dawn on the 15th is called Shab-e-Barat, because the Islamic day begins at sunset.',
          'Some hadith reports say that on the night of the middle of Shaban Allah turns to His servants with mercy and forgives those who seek forgiveness — except those who associate partners with Him or hold hatred in their hearts. For this reason many people repent on this night and try to end quarrels. Hadith scholars differ on how strong these reports are.',
        ],
      },
      {
        h: 'What people do on this night',
        p: ['In South Asia and many other places the night is spent in worship. No fixed prayer or count is required; people do what they can:'],
        list: [
          'Voluntary (nafl) prayers after Isha, Quran recitation, durood and dhikr',
          'Dua for forgiveness and good for themselves, their families and the whole ummah',
          'Visiting the graveyard to pray for relatives who have passed away',
          'A voluntary fast the next day, the 15th of Shaban',
          'Feeding people in need, giving sadaqah, and making peace with relatives',
        ],
      },
      {
        h: 'Where scholars differ',
        p: [
          'Scholars do not agree on how special this night is. Most Hanafi, Barelvi, Deobandi and Sufi traditions in South Asia treat it as a special night of worship, though Deobandi scholars advise worshipping alone rather than gathering in the masjid for it. Many Ahl-e-Hadith and Salafi scholars say most of the reports about it are weak, so no special prayer or ritual should be fixed for this night.',
          'Almost all scholars speak against fireworks, crackers, show and waste. This page gives no ruling — ask a scholar of your own school about your worship.',
        ],
      },
      {
        h: 'Halwa and lights',
        p: [
          'In India, Pakistan and Bangladesh there is an old custom of making halwa — from semolina, chana dal or carrots — with roti on this day and sharing it with neighbours, relatives and the poor. In Bangladesh rice-flour roti (chaler ruti) with halwa is a special dish. In many places homes and masjids are lit up.',
          'This is a cultural custom, not a religious duty — many scholars make the same point. Sharing food is a good deed, but borrowing money or showing off for it is not.',
        ],
      },
      {
        h: 'Shab-e-Barat and Laylatul Qadr are different',
        p: [
          'Shab-e-Barat is the 15th night of Shaban. Laylatul Qadr (Shab-e-Qadr) is one of the odd nights in the last ten days of Ramadan, named in the Quran in Surah al-Qadr as better than a thousand months; all schools agree on it.',
          'Ramadan begins about two weeks after Shab-e-Barat — in 2027 it is expected on 8 or 9 February.',
        ],
      },
    ],
    faq: [
      { q: 'When is Shab-e-Barat {Y}?', a: 'It is expected on the night of {WD}, {DATE} in India, Pakistan and Bangladesh, and usually a day earlier in Saudi Arabia and the Gulf. The exact date is fixed after the Shaban moon is sighted.' },
      { q: 'Is Shab-e-Barat a holiday?', a: 'It is a public holiday in Bangladesh. In India some states (such as Bihar) give a holiday, and in Pakistan it is an optional holiday. Check your state or office holiday list.' },
      { q: 'Is the 15 Shaban fast required?', a: 'No, it is not obligatory. Many keep it as a voluntary fast; some scholars do not treat this one day as special, but fasting in Shaban is generally seen as good. Ask your scholar.' },
      { q: 'What should be recited on Shab-e-Barat?', a: 'No fixed prayer or count is required. People offer voluntary prayers, recite the Quran and durood, seek forgiveness and make dua as they are able.' },
    ],
    links: { h: 'Getting ready for Ramadan', items: [['/ramzan/', '🕌 Ramadan 2027 Sehri and Iftar timetable'], ['/namaz-time/', '🕋 Namaz time today'], ['/dua/', '🤲 Duas with meaning'], ['/islamic-calendar/', '🗓️ Today’s Islamic date']] },
  },
  hinglish: {
    title: 'Shab-e-Barat {Y} Kab Hai? {DM} ki Raat, Desh-wise | NextGrade',
    desc: 'Shab-e-Barat {Y}: India, Pakistan, Bangladesh mein {DM} ki raat (anumaanit), Gulf mein ek din pehle. Yeh raat kya hai, log kya karte hain, ulama ki raay.',
    sections: [
      {
        only: ONLY, h: 'Shab-e-Barat 2027: desh ke hisaab se raat',
        p: [
          'Saudi Arabia ke Umm al-Qura calendar mein 15 Shaban 1448 Saturday, 23 January 2027 ko hai, isliye wahan aur Gulf ke deshon mein yeh raat 22 January (Friday) ki shaam se shuru hogi. India, Pakistan, Bangladesh aur Nepal mein Shaban ka mahina aam taur par ek din baad shuru hota hai, isliye wahan Shab-e-Barat 23 January (Saturday) ki raat hone ki ummeed hai aur 15 Shaban ka din 24 January (Sunday) hoga.',
          'Shaban ka chaand 8–9 January 2027 ki shaam ke aas-paas dikhega; uske baad har desh ki chaand committee pakki tareekh batayegi. Neeche ki tareekhein anumaanit hain — apni masjid ke elaan ko hi maanein.',
        ],
        list: [
          'Saudi Arabia, UAE, Qatar, Kuwait, Oman, Bahrain: 22 January (Friday) ki raat',
          'Turkey (Berat Kandili): 22 January ki raat, Diyanet calendar ke hisaab se',
          'USA aur Canada: zyadatar 22 January ki raat (hisaab wale calendar se); chaand dekh kar chalne wali masjidon mein 23 January',
          'UK aur Europe: 22 ya 23 January ki raat, apni masjid ke hisaab se',
          'India, Pakistan, Bangladesh, Nepal: 23 January (Saturday) ki raat; 15 Shaban ka nafl roza rakhne wale 24 January ko rakhenge',
          'Malaysia, Indonesia, Singapore: 22 ya 23 January ki raat, wahan ke chaand ke elaan par',
        ],
      },
      {
        h: 'Yeh raat kya hai',
        p: [
          'Islami calendar chaand par chalta hai aur Shaban uska aathva mahina hai, Ramzan se theek pehle. Shaban ki 14 tareekh ki shaam (Maghrib) se 15 tareekh ki subah tak ki raat ko Shab-e-Barat kehte hain, kyunki Islami din suraj doobne se shuru hota hai.',
          'Kuch hadeeson mein aata hai ki Shaban ke beech ki raat Allah apne bandon par rehmat karta hai aur maafi maangne walon ko maaf karta hai — siwaye unke jo shirk karte hain ya dil mein dushmani rakhte hain. Isi wajah se bahut se log is raat tauba karte hain aur aapsi ranjish khatam karne ki koshish karte hain. In riwayaton ki sanad (mazbooti) par hadees ke aalimon ki raay alag hai.',
        ],
      },
      {
        h: 'Log is raat kya karte hain',
        p: ['South Asia aur kai doosri jagahon par yeh raat ibaadat mein guzaari jaati hai. Koi khaas tay namaz ya ginti zaroori nahin hai; log apni suvidha se yeh kaam karte hain:'],
        list: [
          'Isha ke baad nafl namaz, Quran ki tilawat, durood aur zikr',
          'Apne liye, gharwalon ke liye aur poori ummat ke liye maafi aur bhalaai ki dua',
          'Qabristan ja kar guzar chuke azeezon ke liye Fatiha aur maghfirat ki dua',
          'Agle din, yaani 15 Shaban ko nafl (apni marzi ka) roza',
          'Zaroorat-mandon ko khaana aur sadqa, aur roothe hue rishtedaaron se sulah',
        ],
      },
      {
        h: 'Ulama ki alag-alag raay',
        p: [
          'Is raat ki fazeelat par ulama ek raay nahin hain. South Asia ke zyadatar Hanafi, Barelvi, Deobandi aur Sufi parampara wale log ise ibaadat ki khaas raat maante hain, halaanki Deobandi ulama bhi ise masjid mein ikattha ho kar manaane ke bajaye akele ibaadat ki salaah dete hain. Ahl-e-Hadees aur Salafi nazariye ke bahut se ulama kehte hain ki isse judi zyadatar riwayatein kamzor hain, isliye is raat ke liye koi khaas namaz ya rasm tay karna theek nahin.',
          'Aatishbaazi, patakhe, dikhawa aur fuzool-kharchi ko lagbhag sabhi ulama galat batate hain. Yeh page koi fatwa nahin deta — apni ibaadat ke baare mein apne maslak ke aalim se poochhein.',
        ],
      },
      {
        h: 'Halwa aur ghar ki raunaq',
        p: [
          'India, Pakistan aur Bangladesh mein is din gharon mein sooji, chane ki daal ya gaajar ka halwa aur roti banane ka purana riwaaz hai, jise padosiyon, rishtedaaron aur gareebon mein baanta jaata hai. Bangladesh mein chawal ke aate ki roti (chaler ruti) ke saath halwa khaas taur par banta hai. Kai jagah ghar aur masjidein roshan ki jaati hain.',
          'Yeh ek saanskritik riwaaz hai, mazhabi zaroorat nahin — bahut se ulama yahi baat yaad dilaate hain. Khaana baantna nek kaam hai, par iske liye qarz lena ya dikhawa karna theek nahin maana jaata.',
        ],
      },
      {
        h: 'Shab-e-Barat aur Shab-e-Qadr mein farq',
        p: [
          'Shab-e-Barat Shaban ki 15vi raat hai. Shab-e-Qadr Ramzan ke aakhri das dinon ki ek taaq raat hai, jiska zikr Quran ki Surah al-Qadr mein hai aur jise hazaar mahinon se behtar bataya gaya hai; us par sabhi maslak ek raay hain.',
          'Shab-e-Barat ke lagbhag do hafte baad Ramzan shuru hota hai — 2027 mein 8 ya 9 February se hone ki ummeed hai.',
        ],
      },
    ],
    faq: [
      { q: 'Shab-e-Barat {Y} kab hai?', a: 'India, Pakistan aur Bangladesh mein {DATE}, {WD} ki raat hone ki ummeed hai; Saudi Arabia aur Gulf ke deshon mein aam taur par ek din pehle. Pakki tareekh Shaban ka chaand dikhne ke baad tay hogi.' },
      { q: 'Kya Shab-e-Barat par chhutti hoti hai?', a: 'Bangladesh mein yeh sarkari chhutti hai. India mein kuch rajyon (jaise Bihar) mein chhutti rehti hai, aur Pakistan mein yeh optional chhutti hai. Apne rajya ya office ki chhuttiyon ki list dekh lein.' },
      { q: 'Kya 15 Shaban ka roza zaroori hai?', a: 'Nahin, yeh farz nahin hai. Bahut log ise nafl roza maan kar rakhte hain; kuch ulama is ek din ko khaas nahin maante, par Shaban mein roze rakhna aam taur par achha maana jaata hai. Apne aalim se poochhein.' },
      { q: 'Shab-e-Barat par kya padhein?', a: 'Koi tay namaz ya ginti wali ibaadat zaroori nahin. Log apni suvidha se nafl namaz, Quran, durood, istighfar aur dua karte hain.' },
    ],
    links: { h: 'Ramzan ki taiyaari ke liye', items: [['/ramzan/', '🕌 Ramzan 2027 sehri-iftar time table'], ['/namaz-time/', '🕋 Aaj ka namaz ka time'], ['/dua/', '🤲 Duayein matlab ke saath'], ['/islamic-calendar/', '🗓️ Aaj ki Islami tareekh']] },
  },
  bn: {
    title: 'শবে বরাত {Y} কবে? {DM} রাতে — দেশ অনুযায়ী তারিখ | NextGrade',
    desc: 'শবে বরাত {Y}: বাংলাদেশ, ভারত, পাকিস্তানে {DM} রাতে (আনুমানিক), উপসাগরীয় দেশে এক দিন আগে। রাতটি কী, মানুষ কী করেন আর আলেমদের মত।',
    sections: [
      {
        only: ONLY, h: 'শবে বরাত ২০২৭: দেশ অনুযায়ী রাত',
        p: [
          'সৌদি আরবের উম্মুল কুরা ক্যালেন্ডারে ১৫ শাবান ১৪৪৮ শনিবার, ২৩ জানুয়ারি ২০২৭; তাই সেখানে আর উপসাগরীয় দেশে রাতটি শুরু হবে ২২ জানুয়ারি (শুক্রবার) সন্ধ্যায়। বাংলাদেশ, ভারত, পাকিস্তান আর নেপালে শাবান মাস সাধারণত এক দিন পরে শুরু হয়, তাই সেখানে শবে বরাত ২৩ জানুয়ারি (শনিবার) রাতে হওয়ার কথা, আর ১৫ শাবানের দিন ২৪ জানুয়ারি (রবিবার)।',
          'শাবানের চাঁদ দেখা যাবে ৮–৯ জানুয়ারি ২০২৭-এর সন্ধ্যার কাছাকাছি; তারপর প্রতিটি দেশের চাঁদ দেখা কমিটি নিশ্চিত তারিখ জানাবে। নিচের তারিখগুলো আনুমানিক — নিজের মসজিদের ঘোষণাই মানুন।',
        ],
        list: [
          'সৌদি আরব, UAE, কাতার, কুয়েত, ওমান, বাহরাইন: ২২ জানুয়ারি (শুক্রবার) রাত',
          'তুরস্ক (বেরাত কান্দিলি): ২২ জানুয়ারি রাত, দিয়ানেতের ক্যালেন্ডার অনুযায়ী',
          'যুক্তরাষ্ট্র আর কানাডা: বেশিরভাগ ২২ জানুয়ারি রাত (হিসাবের ক্যালেন্ডারে); চাঁদ দেখে চলা মসজিদে ২৩ জানুয়ারি',
          'যুক্তরাজ্য আর ইউরোপ: ২২ বা ২৩ জানুয়ারি রাত, নিজের মসজিদ অনুযায়ী',
          'বাংলাদেশ, ভারত, পাকিস্তান, নেপাল: ২৩ জানুয়ারি (শনিবার) রাত; ১৫ শাবানের নফল রোজা যাঁরা রাখেন, তাঁরা রাখবেন ২৪ জানুয়ারি',
          'মালয়েশিয়া, ইন্দোনেশিয়া, সিঙ্গাপুর: ২২ বা ২৩ জানুয়ারি রাত, সেখানকার চাঁদের ঘোষণা অনুযায়ী',
        ],
      },
      {
        h: 'এই রাতটি কী',
        p: [
          'ইসলামি ক্যালেন্ডার চাঁদে চলে, আর শাবান তার অষ্টম মাস, রমজানের ঠিক আগে। শাবানের ১৪ তারিখের সন্ধ্যা (মাগরিব) থেকে ১৫ তারিখের ভোর পর্যন্ত রাতকে শবে বরাত বলে, কারণ ইসলামি দিন শুরু হয় সূর্যাস্তে।',
          'কিছু হাদিসে আছে, শাবানের মাঝের রাতে আল্লাহ বান্দাদের প্রতি রহমত করেন আর ক্ষমাপ্রার্থীদের ক্ষমা করেন — শিরককারী আর মনে বিদ্বেষ পোষণকারী ছাড়া। তাই অনেকে এই রাতে তওবা করেন আর পারস্পরিক বিবাদ মিটিয়ে ফেলার চেষ্টা করেন। এসব বর্ণনার সনদ (নির্ভরযোগ্যতা) নিয়ে হাদিস বিশেষজ্ঞদের মত আলাদা।',
        ],
      },
      {
        h: 'এই রাতে মানুষ কী করেন',
        p: ['দক্ষিণ এশিয়া আর আরও অনেক জায়গায় রাতটি ইবাদতে কাটানো হয়। নির্দিষ্ট কোনো নামাজ বা সংখ্যা জরুরি নয়; মানুষ নিজের সামর্থ্য অনুযায়ী এগুলো করেন:'],
        list: [
          'এশার পরে নফল নামাজ, কুরআন তিলাওয়াত, দরুদ আর জিকির',
          'নিজের, পরিবারের আর পুরো উম্মাহর জন্য ক্ষমা আর কল্যাণের দোয়া',
          'কবরস্থানে গিয়ে প্রয়াত আপনজনদের জন্য ফাতিহা আর মাগফিরাতের দোয়া',
          'পরের দিন, অর্থাৎ ১৫ শাবানে নফল রোজা',
          'অভাবীদের খাওয়ানো, সদকা আর অভিমানী আত্মীয়দের সঙ্গে মিটমাট',
        ],
      },
      {
        h: 'আলেমদের ভিন্ন মত',
        p: [
          'এই রাতের ফজিলত নিয়ে আলেমরা একমত নন। দক্ষিণ এশিয়ার বেশিরভাগ হানাফি, বেরলভি, দেওবন্দি আর সুফি ধারার মানুষ একে ইবাদতের বিশেষ রাত মানেন, যদিও দেওবন্দি আলেমরাও মসজিদে জড়ো হয়ে পালনের বদলে একা ইবাদতের পরামর্শ দেন। আহলে হাদিস আর সালাফি মতের অনেক আলেম বলেন, এ-সংক্রান্ত বেশিরভাগ বর্ণনা দুর্বল, তাই এই রাতের জন্য বিশেষ নামাজ বা রীতি ঠিক করা উচিত নয়।',
          'আতশবাজি, পটকা, লোকদেখানো আর অপচয়কে প্রায় সব আলেমই ভুল বলেন। এই পাতা কোনো ফতোয়া দেয় না — নিজের ইবাদত নিয়ে নিজের মাযহাবের আলেমকে জিজ্ঞেস করুন।',
        ],
      },
      {
        h: 'হালুয়া-রুটি আর আলোকসজ্জা',
        p: [
          'বাংলাদেশ, ভারত আর পাকিস্তানে এই দিনে সুজি, বুটের ডাল বা গাজরের হালুয়া আর রুটি বানিয়ে প্রতিবেশী, আত্মীয় আর গরিবদের মধ্যে বিলানোর পুরনো রেওয়াজ আছে। বাংলাদেশে চালের রুটির সঙ্গে হালুয়া বিশেষভাবে বানানো হয়। অনেক জায়গায় বাড়ি আর মসজিদে আলোকসজ্জা করা হয়।',
          'এটি একটি সাংস্কৃতিক রেওয়াজ, ধর্মীয় বাধ্যবাধকতা নয় — অনেক আলেম এ কথাই মনে করিয়ে দেন। খাবার বিলানো ভালো কাজ, কিন্তু এর জন্য ধার করা বা লোকদেখানো ঠিক নয়।',
        ],
      },
      {
        h: 'শবে বরাত আর শবে কদরের তফাত',
        p: [
          'শবে বরাত শাবানের ১৫তম রাত। শবে কদর রমজানের শেষ দশ দিনের একটি বেজোড় রাত, যার কথা কুরআনের সূরা আল-কদরে আছে আর যাকে হাজার মাসের চেয়ে উত্তম বলা হয়েছে; এ নিয়ে সব মাযহাব একমত।',
          'শবে বরাতের প্রায় দুই সপ্তাহ পরে রমজান শুরু হয় — ২০২৭-এ ৮ বা ৯ ফেব্রুয়ারি থেকে হওয়ার কথা।',
        ],
      },
    ],
    faq: [
      { q: 'শবে বরাত {Y} কবে?', a: 'বাংলাদেশ, ভারত আর পাকিস্তানে {DATE}, {WD} রাতে হওয়ার কথা; সৌদি আরব আর উপসাগরীয় দেশে সাধারণত এক দিন আগে। শাবানের চাঁদ দেখার পরে নিশ্চিত তারিখ ঠিক হবে।' },
      { q: 'শবে বরাতে কি ছুটি থাকে?', a: 'বাংলাদেশে এটি সরকারি ছুটি। ভারতে কিছু রাজ্যে (যেমন বিহার) ছুটি থাকে, আর পাকিস্তানে এটি ঐচ্ছিক ছুটি। নিজের রাজ্য বা অফিসের ছুটির তালিকা দেখে নিন।' },
      { q: '১৫ শাবানের রোজা কি জরুরি?', a: 'না, এটি ফরজ নয়। অনেকে নফল রোজা হিসেবে রাখেন; কিছু আলেম এই একটি দিনকে বিশেষ মনে করেন না, তবে শাবানে রোজা রাখা সাধারণভাবে ভালো বলে ধরা হয়। নিজের আলেমকে জিজ্ঞেস করুন।' },
      { q: 'শবে বরাতে কী পড়বেন?', a: 'নির্দিষ্ট কোনো নামাজ বা গোনা ইবাদত জরুরি নয়। মানুষ সামর্থ্য অনুযায়ী নফল নামাজ, কুরআন, দরুদ, ইস্তিগফার আর দোয়া করেন।' },
    ],
    links: { h: 'রমজানের প্রস্তুতির জন্য', items: [['/ramzan/', '🕌 রমজান ২০২৭ সেহরি-ইফতারের সময়সূচি'], ['/namaz-time/', '🕋 আজকের নামাজের সময়'], ['/dua/', '🤲 অর্থসহ দোয়া'], ['/islamic-calendar/', '🗓️ আজকের ইসলামি তারিখ']] },
  },
};
