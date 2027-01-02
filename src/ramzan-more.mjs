/**
 * Ramzan 2027 for the whole world (2 Jan 2027, user: "world ke hisaab se banana hai sabkuch"): three extra sections
 * for the /ramzan/ hub, in hi, en, hinglish, bn.
 *  1. Expected first roza and Eid ul-Fitr, country by country.
 *  2. Shab-e-Qadr 2027: the odd nights for a first roza on 8 Feb and on 9 Feb.
 *  3. How long the fast is around the world (first and last roza), worked out with the same sun formulas and the
 *     local method as the world namaz pages (src/world-namaz.mjs timesFor: Fajr → Maghrib).
 *
 * Dates, checked 2 Jan 2027 (sources in MY-PLANS/traffic/FACTS-RAMZAN-2027-01-02.md):
 *  - Umm al-Qura (Intl islamic-umalqura): 1 Ramadan 1448 = Mon 8 Feb 2027, 1 Shawwal = Tue 9 Mar 2027.
 *  - FCNA (North America, calculation): 1 Ramadan Mon 8 Feb, 1 Shawwal Tue 9 Mar 2027.
 *  - International Astronomy Center / Emirates Astronomical Society: first fast likely 8 Feb (new moon 6 Feb 03:56 UTC,
 *    crescent search evening 7 Feb).
 *  - South Asia goes by local sighting: estimates for India range 8–10 Feb; the site uses "about 9 Feb" and Eid 10 Mar
 *    (src/ramzan.mjs, src/festival-dates.mjs), so the table says "8 or 9 Feb" and "about 10 Mar".
 * Everything is "expected": the page always says to follow the local masjid / moon committee.
 *
 * Shape: RZ_MORE[code] = [{ h, p: [...], table?: { head: [...], rows: [[...]] }, list?: [...] }]
 */
import { WORLD, timesFor } from './world-namaz.mjs';

const BN = (s) => String(s).replace(/\d/g, (x) => '০১২৩৪৫৬৭৮৯'[x]);
const W = Object.fromEntries(WORLD.map((c) => [c.slug, c]));
// cities not on the world pages, same method rules (Karachi 18°/18° for South Asia, MWL for Europe/Africa, MUIS/JAKIM for SE Asia)
const EXTRA = {
  delhi: { lat: 28.6139, lon: 77.209, method: 'k18' },
  chennai: { lat: 13.0827, lon: 80.2707, method: 'k18' },
  karachi: { lat: 24.8607, lon: 67.0011, method: 'k18' },
  jakarta: { lat: -6.2088, lon: 106.8456, method: 'sea' },
  istanbul: { lat: 41.0082, lon: 28.9784, method: 'mwl' },
  'cape-town': { lat: -33.9249, lon: 18.4241, method: 'mwl' },
};
const CITY = {
  melbourne: ['मेलबर्न (ऑस्ट्रेलिया)', 'Melbourne (Australia)', 'Melbourne (Australia)', 'মেলবোর্ন (অস্ট্রেলিয়া)'],
  sydney: ['सिडनी (ऑस्ट्रेलिया)', 'Sydney (Australia)', 'Sydney (Australia)', 'সিডনি (অস্ট্রেলিয়া)'],
  'cape-town': ['केप टाउन (दक्षिण अफ़्रीका)', 'Cape Town (South Africa)', 'Cape Town (South Africa)', 'কেপ টাউন (দক্ষিণ আফ্রিকা)'],
  jakarta: ['जकार्ता (इंडोनेशिया)', 'Jakarta (Indonesia)', 'Jakarta (Indonesia)', 'জাকার্তা (ইন্দোনেশিয়া)'],
  singapore: ['सिंगापुर', 'Singapore', 'Singapore', 'সিঙ্গাপুর'],
  'kuala-lumpur': ['कुआलालंपुर (मलेशिया)', 'Kuala Lumpur (Malaysia)', 'Kuala Lumpur (Malaysia)', 'কুয়ালালামপুর (মালয়েশিয়া)'],
  chennai: ['चेन्नई (भारत)', 'Chennai (India)', 'Chennai (India)', 'চেন্নাই (ভারত)'],
  dhaka: ['ढाका (बांग्लादेश)', 'Dhaka (Bangladesh)', 'Dhaka (Bangladesh)', 'ঢাকা (বাংলাদেশ)'],
  riyadh: ['रियाद (सऊदी अरब)', 'Riyadh (Saudi Arabia)', 'Riyadh (Saudi Arabia)', 'রিয়াদ (সৌদি আরব)'],
  dubai: ['दुबई (UAE)', 'Dubai (UAE)', 'Dubai (UAE)', 'দুবাই (UAE)'],
  karachi: ['कराची (पाकिस्तान)', 'Karachi (Pakistan)', 'Karachi (Pakistan)', 'করাচি (পাকিস্তান)'],
  delhi: ['दिल्ली (भारत)', 'Delhi (India)', 'Delhi (India)', 'দিল্লি (ভারত)'],
  istanbul: ['इस्तांबुल (तुर्की)', 'Istanbul (Turkey)', 'Istanbul (Turkey)', 'ইস্তানবুল (তুরস্ক)'],
  'new-york': ['न्यूयॉर्क (अमेरिका)', 'New York (USA)', 'New York (USA)', 'নিউ ইয়র্ক (যুক্তরাষ্ট্র)'],
  toronto: ['टोरंटो (कनाडा)', 'Toronto (Canada)', 'Toronto (Canada)', 'টরন্টো (কানাডা)'],
  london: ['लंदन (ब्रिटेन)', 'London (UK)', 'London (UK)', 'লন্ডন (যুক্তরাজ্য)'],
};
const IX = { hi: 0, en: 1, hinglish: 2, bn: 3 };
const fastMin = (slug, ymd) => { const c = W[slug] || EXTRA[slug], t = timesFor(c, ymd); return t.maghrib - t.fajr; };
const durT = (code, m) => {
  const h = Math.floor(m / 60), mm = String(m % 60).padStart(2, '0');
  return code === 'hi' ? `${h} घंटे ${mm} मिनट` : code === 'bn' ? BN(`${h} ঘণ্টা ${mm} মিনিট`) : code === 'hinglish' ? `${h} ghante ${mm} minute` : `${h} h ${mm} min`;
};
// first roza ~8 Feb, last roza ~8 Mar (the day before the Umm al-Qura Eid)
const LEN = Object.keys(CITY).map((s) => [s, fastMin(s, '2027-02-08'), fastMin(s, '2027-03-08')]).sort((a, b) => b[1] - a[1]);
const lenRows = (code) => LEN.map(([s, a, b]) => [CITY[s][IX[code]], durT(code, a), durT(code, b)]);
const short = (n) => n.replace(/ \(.*\)$/, '');
const longest = LEN[0], shortest = LEN[LEN.length - 1];

// Shab-e-Qadr: night N = the evening before day N; day N = first roza + N − 1
const addD = (ymd, n) => new Date(Date.parse(`${ymd}T00:00:00Z`) + n * 864e5).toISOString().slice(0, 10);
const LOC = { hi: 'hi-IN', en: 'en-GB', hinglish: 'en-GB', bn: 'bn-IN' };
const dl = (code, ymd) => new Intl.DateTimeFormat(LOC[code], { day: 'numeric', month: 'short', weekday: 'short', timeZone: 'UTC' }).format(new Date(`${ymd}T00:00:00Z`));
const qadrRows = (code, label) => [21, 23, 25, 27, 29].map((n) => [label(n), dl(code, addD('2027-02-08', n - 2)), dl(code, addD('2027-02-09', n - 2))]);

export const RZ_MORE = {
  hi: [
    {
      h: 'रमज़ान 2027 कब से — देश के हिसाब से',
      p: [
        'रमज़ान की शुरुआत चाँद पर होती है, और हर देश अपने तरीक़े से तारीख़ तय करता है: कहीं चाँद देखकर, कहीं पहले से खगोलीय हिसाब से। इसलिए एक ही साल में दुनिया के अलग-अलग हिस्सों में पहला रोज़ा एक दिन आगे-पीछे हो सकता है।',
        'सऊदी अरब के उम्म-उल-क़ुरा कैलेंडर में 1 रमज़ान 1448 सोमवार, 8 फ़रवरी 2027 को है। उत्तरी अमेरिका की फ़िक़्ह काउंसिल (FCNA) ने भी हिसाब से 8 फ़रवरी तय किया है। खगोलविदों के मुताबिक़ नया चाँद 6 फ़रवरी को बनेगा और 7 फ़रवरी की शाम को ज़्यादातर जगहों से दिख सकता है। भारत, पाकिस्तान और बांग्लादेश में तारीख़ स्थानीय चाँद कमेटियाँ तय करती हैं, इसलिए वहाँ पहला रोज़ा 8 या 9 फ़रवरी को होने की उम्मीद है।',
      ],
      table: {
        head: ['देश / इलाक़ा', 'पहला रोज़ा (अनुमानित)', 'ईद-उल-फ़ित्र (अनुमानित)'],
        rows: [
          ['सऊदी अरब, UAE, क़तर, कुवैत, बहरीन', 'सोमवार, 8 फ़रवरी', 'मंगलवार, 9 मार्च'],
          ['ओमान', '8 फ़रवरी (अपनी चाँद कमेटी; एक दिन का फ़र्क़ हो सकता है)', '9 या 10 मार्च'],
          ['तुर्की', '8 फ़रवरी (दियानत का कैलेंडर, पहले से तय)', '9 मार्च'],
          ['अमेरिका और कनाडा', '8 फ़रवरी (FCNA/ISNA); चाँद देखने वाली मस्जिदें 9 फ़रवरी भी', '9 मार्च (FCNA)'],
          ['ब्रिटेन और यूरोप', '8 फ़रवरी (सऊदी के साथ चलने वाली मस्जिदें); कुछ मस्जिदें 9 फ़रवरी', '9 या 10 मार्च'],
          ['भारत, पाकिस्तान, बांग्लादेश, नेपाल', '8 या 9 फ़रवरी (स्थानीय चाँद कमेटी)', 'लगभग 10 मार्च'],
          ['मलेशिया, इंडोनेशिया, सिंगापुर, ब्रुनेई', '8 फ़रवरी होने की उम्मीद', '9 या 10 मार्च'],
          ['ऑस्ट्रेलिया', '8 फ़रवरी होने की उम्मीद; कुछ मस्जिदें 9 फ़रवरी', '9 या 10 मार्च'],
        ],
      },
      list: ['ये सब अनुमानित तारीख़ें हैं। पक्की तारीख़ आपके देश की चाँद कमेटी या आपकी मस्जिद के ऐलान से ही मानें।', 'पहली तरावीह पहले रोज़े से एक रात पहले होती है: 8 फ़रवरी वाले देशों में 7 फ़रवरी की रात।'],
    },
    {
      h: 'शब-ए-क़द्र 2027 की ताक़ रातें',
      p: ['शब-ए-क़द्र रमज़ान के आख़िरी दस दिनों की ताक़ रातों में ढूँढी जाती है। इस्लामी दिन शाम से शुरू होता है, इसलिए 27वीं रात का मतलब है 26वें रोज़े के इफ़्तार के बाद की रात। नीचे दोनों हालात की तारीख़ें हैं — जिस दिन आपके यहाँ पहला रोज़ा हो, वही कॉलम देखें। तारीख़ उस शाम की है जिससे रात शुरू होती है।'],
      table: { head: ['रात', 'पहला रोज़ा 8 फ़रवरी हो तो (शाम)', 'पहला रोज़ा 9 फ़रवरी हो तो (शाम)'], rows: qadrRows('hi', (n) => `${n}वीं रात`) },
    },
    {
      h: 'दुनिया में रोज़ा कितने घंटे का होगा',
      p: [
        `फ़रवरी–मार्च 2027 में भूमध्य रेखा के दक्षिण में गर्मी का आख़िरी हिस्सा होगा, इसलिए इस बार सबसे लंबे रोज़े ऑस्ट्रेलिया और दक्षिण अफ़्रीका में होंगे — ${short(CITY[longest[0]][0])} में पहला रोज़ा लगभग ${durT('hi', longest[1])} का। उत्तर के देशों में सर्दी ख़त्म हो रही होगी, इसलिए शुरुआत के रोज़े सबसे छोटे होंगे — ${short(CITY[shortest[0]][0])} में लगभग ${durT('hi', shortest[1])}। भारत और खाड़ी के देशों में रोज़ा लगभग सवा 12 से 13 घंटे का रहेगा।`,
        'ये समय फ़ज्र (सहरी ख़त्म) से मग़रिब (इफ़्तार) तक हैं, हर देश में जो तरीक़ा आम है उसी से — जैसे भारत-पाकिस्तान में 18°, अमेरिका में ISNA 15°, सऊदी में उम्म-उल-क़ुरा। तरीक़ा बदलने से सहरी का वक़्त 15–30 मिनट बदल सकता है, इसलिए रोज़ का सही समय अपनी मस्जिद के कैलेंडर से लें।',
      ],
      table: { head: ['शहर', 'पहला रोज़ा (~8 फ़रवरी)', 'आख़िरी रोज़ा (~8 मार्च)'], rows: lenRows('hi') },
    },
  ],
  en: [
    {
      h: 'When Ramadan 2027 starts — country by country',
      p: [
        'Ramadan begins with the new moon, and every country fixes the date in its own way: some by sighting the crescent, some by astronomical calculation made in advance. So in the same year the first fast can differ by a day between different parts of the world.',
        'In Saudi Arabia’s Umm al-Qura calendar, 1 Ramadan 1448 is Monday 8 February 2027. The Fiqh Council of North America (FCNA) has also fixed 8 February by calculation. Astronomers say the new moon is born on 6 February and can be seen from most places on the evening of 7 February. In India, Pakistan and Bangladesh local moon committees decide, so the first fast there is expected on 8 or 9 February.',
      ],
      table: {
        head: ['Country / region', 'First fast (expected)', 'Eid ul-Fitr (expected)'],
        rows: [
          ['Saudi Arabia, UAE, Qatar, Kuwait, Bahrain', 'Monday 8 February', 'Tuesday 9 March'],
          ['Oman', '8 February (own moon committee; can differ by a day)', '9 or 10 March'],
          ['Turkey', '8 February (Diyanet calendar, fixed in advance)', '9 March'],
          ['USA and Canada', '8 February (FCNA/ISNA); masjids that wait for a sighting may start 9 February', '9 March (FCNA)'],
          ['UK and Europe', '8 February (masjids that follow Saudi Arabia); some masjids 9 February', '9 or 10 March'],
          ['India, Pakistan, Bangladesh, Nepal', '8 or 9 February (local moon committees)', 'About 10 March'],
          ['Malaysia, Indonesia, Singapore, Brunei', 'Expected 8 February', '9 or 10 March'],
          ['Australia', 'Expected 8 February; some masjids 9 February', '9 or 10 March'],
        ],
      },
      list: ['All of these are expected dates. Go by the announcement of your country’s moon committee or your own masjid.', 'The first Taraweeh is the night before the first fast: in the countries starting on 8 February, the night of 7 February.'],
    },
    {
      h: 'Laylatul Qadr 2027: the odd nights',
      p: ['Laylatul Qadr (Shab-e-Qadr) is sought in the odd nights of the last ten days of Ramadan. The Islamic day begins at sunset, so the 27th night is the night after the Iftar of the 26th fast. The table gives both cases — use the column for the day your first fast falls on. Each date is the evening on which that night begins.'],
      table: { head: ['Night', 'If the first fast is 8 February (evening)', 'If the first fast is 9 February (evening)'], rows: qadrRows('en', (n) => `${n}th night`).map((r, i) => [i === 0 ? '21st night' : i === 1 ? '23rd night' : r[0], r[1], r[2]]) },
    },
    {
      h: 'How long the fast is around the world',
      p: [
        `In February and March 2027 it is the end of summer south of the equator, so this year the longest fasts are in Australia and South Africa — about ${durT('en', longest[1])} on the first day in ${short(CITY[longest[0]][1])}. In the north winter is ending, so the first fasts are the shortest — about ${durT('en', shortest[1])} in ${short(CITY[shortest[0]][1])}. In India and the Gulf the fast is about 12¼ to 13 hours.`,
        'These times run from Fajr (end of Sehri) to Maghrib (Iftar), using the method that is common in each country — 18° in India and Pakistan, ISNA 15° in North America, Umm al-Qura in Saudi Arabia. A different method can move Sehri by 15–30 minutes, so take the daily times from your own masjid’s calendar.',
      ],
      table: { head: ['City', 'First fast (~8 Feb)', 'Last fast (~8 Mar)'], rows: lenRows('en') },
    },
  ],
  hinglish: [
    {
      h: 'Ramzan 2027 kab se — desh ke hisaab se',
      p: [
        'Ramzan ki shuruaat chaand par hoti hai, aur har desh apne tareeke se tareekh tay karta hai: kahin chaand dekh kar, kahin pehle se astronomical hisaab se. Isliye ek hi saal mein duniya ke alag-alag hisson mein pehla roza ek din aage-peeche ho sakta hai.',
        'Saudi Arabia ke Umm al-Qura calendar mein 1 Ramzan 1448 Monday, 8 February 2027 ko hai. North America ki Fiqh Council (FCNA) ne bhi hisaab se 8 February tay kiya hai. Astronomers ke mutabiq naya chaand 6 February ko banega aur 7 February ki shaam zyadatar jagahon se dikh sakta hai. India, Pakistan aur Bangladesh mein tareekh local chaand committee tay karti hai, isliye wahan pehla roza 8 ya 9 February ko hone ki ummeed hai.',
      ],
      table: {
        head: ['Desh / ilaaqa', 'Pehla roza (anumaanit)', 'Eid ul-Fitr (anumaanit)'],
        rows: [
          ['Saudi Arabia, UAE, Qatar, Kuwait, Bahrain', 'Monday, 8 February', 'Tuesday, 9 March'],
          ['Oman', '8 February (apni chaand committee; ek din ka farq ho sakta hai)', '9 ya 10 March'],
          ['Turkey', '8 February (Diyanet calendar, pehle se tay)', '9 March'],
          ['USA aur Canada', '8 February (FCNA/ISNA); chaand dekhne wali masjidein 9 February bhi', '9 March (FCNA)'],
          ['UK aur Europe', '8 February (Saudi ke saath chalne wali masjidein); kuch masjidein 9 February', '9 ya 10 March'],
          ['India, Pakistan, Bangladesh, Nepal', '8 ya 9 February (local chaand committee)', 'Lagbhag 10 March'],
          ['Malaysia, Indonesia, Singapore, Brunei', '8 February hone ki ummeed', '9 ya 10 March'],
          ['Australia', '8 February hone ki ummeed; kuch masjidein 9 February', '9 ya 10 March'],
        ],
      },
      list: ['Yeh sab anumaanit tareekhein hain. Pakki tareekh apne desh ki chaand committee ya apni masjid ke elaan se hi maanein.', 'Pehli Taraweeh pehle roze se ek raat pehle hoti hai: 8 February wale deshon mein 7 February ki raat.'],
    },
    {
      h: 'Shab-e-Qadr 2027 ki taaq raatein',
      p: ['Shab-e-Qadr Ramzan ke aakhri das dinon ki taaq raaton mein dhoondhi jaati hai. Islami din shaam se shuru hota hai, isliye 27vi raat ka matlab hai 26ve roze ke iftar ke baad ki raat. Neeche dono haalaat ki tareekhein hain — jis din aapke yahan pehla roza ho, wahi column dekhein. Tareekh us shaam ki hai jisse raat shuru hoti hai.'],
      table: { head: ['Raat', 'Pehla roza 8 February ho to (shaam)', 'Pehla roza 9 February ho to (shaam)'], rows: qadrRows('hinglish', (n) => `${n}vi raat`) },
    },
    {
      h: 'Duniya mein roza kitne ghante ka hoga',
      p: [
        `February–March 2027 mein equator ke dakshin mein garmi ka aakhri hissa hoga, isliye is baar sabse lambe roze Australia aur South Africa mein honge — ${short(CITY[longest[0]][2])} mein pehla roza lagbhag ${durT('hinglish', longest[1])} ka. Uttar ke deshon mein sardi khatam ho rahi hogi, isliye shuruaat ke roze sabse chhote honge — ${short(CITY[shortest[0]][2])} mein lagbhag ${durT('hinglish', shortest[1])}. India aur Gulf mein roza lagbhag sava 12 se 13 ghante ka rahega.`,
        'Yeh samay Fajr (sehri khatam) se Maghrib (iftar) tak hain, har desh mein jo tareeka aam hai usi se — jaise India-Pakistan mein 18°, America mein ISNA 15°, Saudi mein Umm al-Qura. Tareeka badalne se sehri ka waqt 15–30 minute badal sakta hai, isliye roz ka sahi samay apni masjid ke calendar se lein.',
      ],
      table: { head: ['Shehar', 'Pehla roza (~8 February)', 'Aakhri roza (~8 March)'], rows: lenRows('hinglish') },
    },
  ],
  bn: [
    {
      h: 'রমজান ২০২৭ কবে শুরু — দেশ অনুযায়ী',
      p: [
        'রমজান শুরু হয় চাঁদ দেখে, আর প্রতিটি দেশ নিজের নিয়মে তারিখ ঠিক করে: কোথাও চাঁদ দেখে, কোথাও আগে থেকে জ্যোতির্বিজ্ঞানের হিসাবে। তাই একই বছরে পৃথিবীর নানা জায়গায় প্রথম রোজা এক দিন এদিক-ওদিক হতে পারে।',
        'সৌদি আরবের উম্মুল কুরা ক্যালেন্ডারে ১ রমজান ১৪৪৮ সোমবার, ৮ ফেব্রুয়ারি ২০২৭। উত্তর আমেরিকার ফিকহ কাউন্সিলও (FCNA) হিসাব করে ৮ ফেব্রুয়ারি ঠিক করেছে। জ্যোতির্বিদদের মতে নতুন চাঁদ হবে ৬ ফেব্রুয়ারি, আর ৭ ফেব্রুয়ারির সন্ধ্যায় বেশিরভাগ জায়গা থেকে দেখা যেতে পারে। বাংলাদেশ, ভারত আর পাকিস্তানে স্থানীয় চাঁদ দেখা কমিটি তারিখ ঠিক করে, তাই সেখানে প্রথম রোজা ৮ বা ৯ ফেব্রুয়ারি হওয়ার কথা।',
      ],
      table: {
        head: ['দেশ / অঞ্চল', 'প্রথম রোজা (আনুমানিক)', 'ঈদুল ফিতর (আনুমানিক)'],
        rows: [
          ['সৌদি আরব, UAE, কাতার, কুয়েত, বাহরাইন', 'সোমবার, ৮ ফেব্রুয়ারি', 'মঙ্গলবার, ৯ মার্চ'],
          ['ওমান', '৮ ফেব্রুয়ারি (নিজস্ব চাঁদ কমিটি; এক দিনের তফাত হতে পারে)', '৯ বা ১০ মার্চ'],
          ['তুরস্ক', '৮ ফেব্রুয়ারি (দিয়ানেতের ক্যালেন্ডার, আগে থেকে ঠিক করা)', '৯ মার্চ'],
          ['যুক্তরাষ্ট্র আর কানাডা', '৮ ফেব্রুয়ারি (FCNA/ISNA); চাঁদ দেখে চলা মসজিদে ৯ ফেব্রুয়ারিও', '৯ মার্চ (FCNA)'],
          ['যুক্তরাজ্য আর ইউরোপ', '৮ ফেব্রুয়ারি (সৌদির সঙ্গে চলা মসজিদ); কিছু মসজিদে ৯ ফেব্রুয়ারি', '৯ বা ১০ মার্চ'],
          ['বাংলাদেশ, ভারত, পাকিস্তান, নেপাল', '৮ বা ৯ ফেব্রুয়ারি (স্থানীয় চাঁদ কমিটি)', 'প্রায় ১০ মার্চ'],
          ['মালয়েশিয়া, ইন্দোনেশিয়া, সিঙ্গাপুর, ব্রুনাই', '৮ ফেব্রুয়ারি হওয়ার কথা', '৯ বা ১০ মার্চ'],
          ['অস্ট্রেলিয়া', '৮ ফেব্রুয়ারি হওয়ার কথা; কিছু মসজিদে ৯ ফেব্রুয়ারি', '৯ বা ১০ মার্চ'],
        ],
      },
      list: ['সবগুলোই আনুমানিক তারিখ। নিশ্চিত তারিখের জন্য নিজের দেশের চাঁদ দেখা কমিটি বা নিজের মসজিদের ঘোষণা মানুন।', 'প্রথম তারাবিহ প্রথম রোজার আগের রাতে: ৮ ফেব্রুয়ারিতে শুরু হওয়া দেশে ৭ ফেব্রুয়ারির রাতে।'],
    },
    {
      h: 'শবে কদর ২০২৭-এর বেজোড় রাত',
      p: ['শবে কদর খোঁজা হয় রমজানের শেষ দশ দিনের বেজোড় রাতে। ইসলামি দিন শুরু হয় সন্ধ্যায়, তাই ২৭তম রাত মানে ২৬তম রোজার ইফতারের পরের রাত। নিচে দুই অবস্থারই তারিখ আছে — আপনার এলাকায় যেদিন প্রথম রোজা, সেই কলাম দেখুন। তারিখটি সেই সন্ধ্যার, যেখান থেকে রাত শুরু।'],
      table: { head: ['রাত', 'প্রথম রোজা ৮ ফেব্রুয়ারি হলে (সন্ধ্যা)', 'প্রথম রোজা ৯ ফেব্রুয়ারি হলে (সন্ধ্যা)'], rows: qadrRows('bn', (n) => BN(`${n}তম রাত`)) },
    },
    {
      h: 'পৃথিবীতে রোজা কত ঘণ্টার হবে',
      p: [
        `ফেব্রুয়ারি–মার্চ ২০২৭-এ বিষুবরেখার দক্ষিণে গ্রীষ্মের শেষ ভাগ, তাই এবার সবচেয়ে লম্বা রোজা অস্ট্রেলিয়া আর দক্ষিণ আফ্রিকায় — ${short(CITY[longest[0]][3])} শহরে প্রথম রোজা প্রায় ${durT('bn', longest[1])}। উত্তরের দেশে শীত শেষ হচ্ছে, তাই শুরুর রোজা সবচেয়ে ছোট — ${short(CITY[shortest[0]][3])} শহরে প্রায় ${durT('bn', shortest[1])}। বাংলাদেশ, ভারত আর উপসাগরীয় দেশে রোজা প্রায় সোয়া ১২ থেকে ১৩ ঘণ্টার।`,
        'এই সময় ফজর (সেহরি শেষ) থেকে মাগরিব (ইফতার) পর্যন্ত, প্রতিটি দেশে যে নিয়ম চালু সেই নিয়মে — যেমন বাংলাদেশ-ভারত-পাকিস্তানে ১৮°, আমেরিকায় ISNA ১৫°, সৌদিতে উম্মুল কুরা। নিয়ম বদলালে সেহরির সময় ১৫–৩০ মিনিট বদলাতে পারে, তাই রোজকার সঠিক সময় নিজের মসজিদের ক্যালেন্ডার থেকে নিন।',
      ],
      table: { head: ['শহর', 'প্রথম রোজা (~৮ ফেব্রুয়ারি)', 'শেষ রোজা (~৮ মার্চ)'], rows: lenRows('bn') },
    },
  ],
};
