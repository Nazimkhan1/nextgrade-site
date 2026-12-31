/**
 * Ramzan 2027 Sehri & Iftar time tables per city (27 Nov 2026, traffic research #1).
 * Times are calculated, not copied: Sehri ends at Subah Sadiq = Fajr with the sun 18° below the horizon
 * (University of Islamic Sciences, Karachi — the convention most Indian time tables use); Iftar = sunset
 * (upper limb, refraction 0.833°). Same NOAA solar formulas as src/sun.mjs (±1–2 min; more in the hills).
 * Ramzan 1448 is expected to start in India on about 9 Feb 2027 (moon sighting can move it a day), Eid ~10–11 Mar.
 * Pages: /ramzan/ (hub) + /ramzan/<city>/ for the 200 biggest cities; hi + en, bn for Bengal/NE + big cities.
 * Every page tells readers to follow their local masjid. Go live by early–mid Dec so Google has time before Feb.
 */
import { CITIES } from './weather-cities.mjs';
import { BIG } from './weather-extra.mjs';
import { cityName, stateName } from './weather.mjs';

const RAD = Math.PI / 180;
export function sunAt(lat, lon, ymd, alt) {
  const d = new Date(`${ymd}T12:00:00Z`), doy = Math.floor((d - Date.UTC(d.getUTCFullYear(), 0, 0)) / 864e5), g = (2 * Math.PI / 365) * (doy - 1);
  const eqt = 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
  const decl = 0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g);
  const cosH = (Math.sin(alt * RAD) - Math.sin(lat * RAD) * Math.sin(decl)) / (Math.cos(lat * RAD) * Math.cos(decl));
  if (cosH > 1 || cosH < -1) return null;
  const ha = Math.acos(cosH) / RAD;
  return [Math.round(720 - 4 * (lon + ha) - eqt + 330), Math.round(720 - 4 * (lon - ha) - eqt + 330)];
}
const hm = (m) => { const h = Math.floor(m / 60), mm = m % 60; return `${((h + 11) % 12) + 1}:${String(mm).padStart(2, '0')} ${h >= 12 ? 'PM' : 'AM'}`; };
const START = '2027-02-09', DAYS = 30; // expected first roza in India
const addD = (ymd, n) => new Date(Date.parse(`${ymd}T00:00:00Z`) + n * 864e5).toISOString().slice(0, 10);
export const RZ_CITIES = [...CITIES].sort((a, b) => b.pop - a.pop).slice(0, 200);
const BN_ST = new Set(['West Bengal', 'Assam', 'Tripura', 'Jharkhand', 'Meghalaya', 'Bihar']);
export const rzLangs = (c) => ['hi', 'en', ...(BN_ST.has(c.state) || BIG.includes(c.slug) ? ['bn'] : [])];
const km = (a, b) => { const x = (b.lon - a.lon) * RAD * Math.cos(((a.lat + b.lat) / 2) * RAD), y = (b.lat - a.lat) * RAD; return 6371 * Math.hypot(x, y); };
export function table(c) {
  return Array.from({ length: DAYS }, (_, i) => { const d = addD(START, i), f = sunAt(c.lat, c.lon, d, -18), s = sunAt(c.lat, c.lon, d, -0.833); return { n: i + 1, d, sehri: f && f[0], iftar: s && s[1] }; });
}
const LOC = { hi: 'hi-IN', en: 'en-IN', bn: 'bn-IN' };
const dLabel = (code, ymd) => new Intl.DateTimeFormat(LOC[code], { day: 'numeric', month: 'short', weekday: 'short', timeZone: 'UTC' }).format(new Date(`${ymd}T00:00:00Z`));
const D = (code, s) => (code === 'bn' ? String(s).replace(/\d/g, (x) => '০১২৩৪৫৬৭৮৯'[x]) : String(s));

const bG = (n) => (/[া-ৌ]$/.test(n) ? `${n}র` : `${n}-এর`), bL = (n) => (/া$/.test(n) ? `${n}য়` : /[ি-ৌ]$/.test(n) ? `${n}তে` : `${n}-এ`);
const TX = {
  hi: {
    nav: 'रमज़ान 2027', hubT: 'रमज़ान 2027 सेहरी-इफ़्तार टाइम टेबल — भारत के 200 शहर | NextGrade', hubD: 'रमज़ान 2027 (लगभग 9 फ़रवरी से) का सेहरी और इफ़्तार टाइम टेबल — दिल्ली, मुंबई, कोलकाता, हैदराबाद, लखनऊ समेत 200 शहरों के लिए, पूरे 30 रोज़ों का।',
    hubH: '🌙 रमज़ान 2027 सेहरी-इफ़्तार टाइम टेबल', hubL: 'अपना शहर चुनें — पूरे महीने का सेहरी (सुबह-ए-सादिक़) और इफ़्तार (सूर्यास्त) का समय देखें।', search: 'शहर का नाम लिखें…', byState: 'राज्य के हिसाब से शहर',
    t: (n) => `${n} सेहरी इफ़्तार टाइम टेबल 2027 — रमज़ान कैलेंडर (30 रोज़े) | NextGrade`,
    d: (n, s, i) => `${n} में रमज़ान 2027 का सेहरी और इफ़्तार समय: पहले रोज़े (9 फ़रवरी) पर सेहरी ${s} तक, इफ़्तार ${i}। पूरे 30 रोज़ों की टाइम टेबल, दुआ और ज़रूरी बातें।`,
    h1: (n) => `${n} सेहरी-इफ़्तार टाइम टेबल — रमज़ान 2027`,
    ans: (n, s, i, se, ie) => `${n} में रमज़ान 2027 के पहले रोज़े (लगभग 9 फ़रवरी) पर सेहरी का आख़िरी वक़्त ${s} और इफ़्तार ${i} है। आख़िरी रोज़े तक सेहरी ${se} और इफ़्तार ${ie} हो जाएगा।`,
    today: 'आज', cols: ['रोज़ा', 'तारीख़', 'सेहरी ख़त्म', 'इफ़्तार'],
    noteT: 'सेहरी = सुबह-ए-सादिक़ (फ़ज्र, सूरज क्षितिज से 18° नीचे); इफ़्तार = सूर्यास्त। एहतियात के लिए सेहरी 3–5 मिनट पहले ख़त्म करें। समय हिसाब से निकाले गए हैं (±1–2 मिनट) — अपनी मस्जिद या स्थानीय कमेटी के एलान को ही मानें। रमज़ान की शुरुआत चाँद दिखने पर एक दिन आगे-पीछे हो सकती है।',
    longH: (n) => `${n} में रोज़ा कितने घंटे का होगा`, long: (n, a, b) => `पहले रोज़े पर लगभग ${a} और आख़िरी रोज़े पर लगभग ${b} — फ़रवरी से मार्च में दिन लंबे होते जाते हैं, इसलिए सेहरी जल्दी और इफ़्तार देर से होता जाता है।`,
    cmpH: 'पास के शहरों से फ़र्क़', cmp: (n, o, m) => m === 0 ? `${o} और ${n} में इफ़्तार लगभग एक ही समय होता है।` : `${o} में इफ़्तार ${n} से लगभग ${Math.abs(m)} मिनट ${m > 0 ? 'बाद' : 'पहले'} होता है।`,
    duaH: 'सेहरी और इफ़्तार की दुआ', duaS: 'रोज़े की नीयत (सेहरी): व बि-सौमि ग़दिन नवैतु मिन शहरि रमज़ान — "मैंने कल के रमज़ान के रोज़े की नीयत की।"', duaI: 'इफ़्तार की दुआ: अल्लाहुम्मा इन्नी लका सुम्तु व बिका आमन्तु व अलैका तवक्कल्तु व अला रिज़्क़िका अफ़्तर्तु — "ऐ अल्लाह, मैंने तेरे लिए रोज़ा रखा, तुझ पर ईमान लाया, तुझ पर भरोसा किया और तेरे दिए रिज़्क़ से इफ़्तार किया।"',
    tipsH: 'रोज़े में सेहत के लिए', tips: ['सेहरी न छोड़ें — दलिया, अंडा, दही, केला जैसी देर तक पेट भरने वाली चीज़ें खाएँ।', 'इफ़्तार खजूर और पानी से शुरू करें, फिर धीरे-धीरे खाएँ; बहुत तला-भुना कम रखें।', 'इफ़्तार से सेहरी के बीच 8–10 गिलास पानी पिएँ। डायबिटीज़, BP या गर्भावस्था में रोज़े से पहले डॉक्टर से सलाह लें।'],
    eidH: 'ईद-उल-फ़ित्र 2027', eid: 'रमज़ान के 29 या 30 रोज़ों के बाद चाँद दिखने पर ईद-उल-फ़ित्र होगी — भारत में लगभग 10 या 11 मार्च 2027।', eidLink: 'ईद मुबारक की शुभकामनाएँ →', cal: 'आज की इस्लामी तारीख़ →', near: 'दूसरे शहर',
  },
  en: {
    nav: 'Ramzan 2027', hubT: 'Ramzan 2027 Sehri & Iftar Time Table — 200 Indian Cities | NextGrade', hubD: 'Ramadan 2027 (from about 9 February) Sehri and Iftar time table for 200 Indian cities — Delhi, Mumbai, Kolkata, Hyderabad, Lucknow and more — for all 30 fasts.',
    hubH: '🌙 Ramzan 2027 Sehri & Iftar Time Table', hubL: 'Pick your city to see the Sehri (Subah Sadiq) and Iftar (sunset) times for the whole month.', search: 'Type a city name…', byState: 'Cities by state',
    t: (n) => `${n} Sehri Iftar Time Table 2027 — Ramadan Calendar (30 Rozas) | NextGrade`,
    d: (n, s, i) => `Ramadan 2027 Sehri and Iftar times for ${n}: on the first roza (9 Feb) Sehri ends at ${s}, Iftar at ${i}. Full 30-day time table, duas and tips.`,
    h1: (n) => `${n} Sehri & Iftar Time Table — Ramzan 2027`,
    ans: (n, s, i, se, ie) => `In ${n}, on the first roza of Ramzan 2027 (about 9 February), Sehri ends at ${s} and Iftar is at ${i}. By the last roza, Sehri ends at ${se} and Iftar is at ${ie}.`,
    today: 'Today', cols: ['Roza', 'Date', 'Sehri ends', 'Iftar'],
    noteT: 'Sehri = Subah Sadiq (Fajr, sun 18° below the horizon); Iftar = sunset. As a precaution, finish Sehri 3–5 minutes earlier. Times are calculated (±1–2 min) — always follow your local masjid or committee. The start of Ramzan can shift by a day with the moon sighting.',
    longH: (n) => `How long is the fast in ${n}`, long: (n, a, b) => `About ${a} on the first roza and ${b} on the last — days get longer from February to March, so Sehri gets earlier and Iftar later.`,
    cmpH: 'Difference from nearby cities', cmp: (n, o, m) => m === 0 ? `Iftar in ${o} is at about the same time as in ${n}.` : `Iftar in ${o} is about ${Math.abs(m)} minutes ${m > 0 ? 'later' : 'earlier'} than in ${n}.`,
    duaH: 'Sehri and Iftar dua', duaS: 'Intention for the fast (Sehri): Wa bi-sawmi ghadin nawaitu min shahri Ramadan — “I intend to keep tomorrow’s fast of Ramadan.”', duaI: 'Iftar dua: Allahumma inni laka sumtu wa bika aamantu wa alaika tawakkaltu wa ala rizqika aftartu — “O Allah, I fasted for You, believed in You, put my trust in You and break my fast with Your provision.”',
    tipsH: 'Staying healthy while fasting', tips: ['Don’t skip Sehri — eat slow foods like oats, eggs, curd and bananas.', 'Open the fast with dates and water, then eat slowly; keep fried food low.', 'Drink 8–10 glasses of water between Iftar and Sehri. With diabetes, BP or pregnancy, ask your doctor before fasting.'],
    eidH: 'Eid ul-Fitr 2027', eid: 'After 29 or 30 fasts, Eid ul-Fitr comes with the moon sighting — in India around 10 or 11 March 2027.', eidLink: 'Eid Mubarak wishes →', cal: 'Today’s Islamic date →', near: 'Other cities',
  },
  bn: {
    nav: 'রমজান ২০২৭', hubT: 'রমজান ২০২৭ সেহরি ও ইফতারের সময়সূচি — ভারতের ২০০ শহর | NextGrade', hubD: 'রমজান ২০২৭ (প্রায় ৯ ফেব্রুয়ারি থেকে) সেহরি আর ইফতারের সময়সূচি — কলকাতা, দিল্লি, মুম্বই, গুয়াহাটি সহ ২০০ শহরের, পুরো ৩০ রোজার।',
    hubH: '🌙 রমজান ২০২৭ সেহরি ও ইফতারের সময়সূচি', hubL: 'আপনার শহর বেছে নিন — পুরো মাসের সেহরি (সুবহে সাদিক) আর ইফতার (সূর্যাস্ত) দেখুন।', search: 'শহরের নাম লিখুন…', byState: 'রাজ্য অনুযায়ী শহর',
    t: (n) => `${n} সেহরি ইফতারের সময়সূচি ২০২৭ — রমজান ক্যালেন্ডার (৩০ রোজা) | NextGrade`,
    d: (n, s, i) => `${bL(n)} রমজান ২০২৭-এর সেহরি আর ইফতারের সময়: প্রথম রোজায় (৯ ফেব্রুয়ারি) সেহরি ${s} পর্যন্ত, ইফতার ${i}। পুরো ৩০ দিনের সময়সূচি, দোয়া আর জরুরি কথা।`,
    h1: (n) => `${n} সেহরি ও ইফতারের সময়সূচি — রমজান ২০২৭`,
    ans: (n, s, i, se, ie) => `${bL(n)} রমজান ২০২৭-এর প্রথম রোজায় (প্রায় ৯ ফেব্রুয়ারি) সেহরির শেষ সময় ${s}, ইফতার ${i}। শেষ রোজায় সেহরি ${se}, ইফতার ${ie}।`,
    today: 'আজ', cols: ['রোজা', 'তারিখ', 'সেহরি শেষ', 'ইফতার'],
    noteT: 'সেহরি = সুবহে সাদিক (ফজর, সূর্য দিগন্তের ১৮° নিচে); ইফতার = সূর্যাস্ত। সাবধানতার জন্য ৩–৫ মিনিট আগে সেহরি শেষ করুন। সময় হিসাব করে বের করা (±১–২ মিনিট) — স্থানীয় মসজিদ বা কমিটির ঘোষণাই মানুন। চাঁদ দেখার ওপর রমজান এক দিন আগে-পরে হতে পারে।',
    longH: (n) => `${bL(n)} রোজা কত ঘণ্টার`, long: (n, a, b) => `প্রথম রোজায় প্রায় ${a}, শেষ রোজায় প্রায় ${b} — ফেব্রুয়ারি থেকে মার্চে দিন বড় হয়, তাই সেহরি আগে আর ইফতার পরে হতে থাকে।`,
    cmpH: 'কাছের শহরের সঙ্গে তফাত', cmp: (n, o, m) => m === 0 ? `${bL(o)} আর ${bL(n)} ইফতার প্রায় একই সময়ে।` : `${bL(o)} ইফতার ${bG(n)} চেয়ে প্রায় ${D('bn', Math.abs(m))} মিনিট ${m > 0 ? 'পরে' : 'আগে'}।`,
    duaH: 'সেহরি আর ইফতারের দোয়া', duaS: 'রোজার নিয়ত (সেহরি): ওয়া বিসাওমি গাদিন নাওয়াইতু মিন শাহরি রমাদান — "আমি আগামীকাল রমজানের রোজার নিয়ত করলাম।"', duaI: 'ইফতারের দোয়া: আল্লাহুম্মা ইন্নি লাকা সুমতু ওয়া বিকা আমানতু ওয়া আলাইকা তাওয়াক্কালতু ওয়া আলা রিজকিকা আফতারতু — "হে আল্লাহ, তোমার জন্য রোজা রেখেছি, তোমার ওপর ঈমান এনেছি, তোমার ওপর ভরসা করেছি আর তোমার দেওয়া রিজিকে ইফতার করছি।"',
    tipsH: 'রোজায় সুস্থ থাকতে', tips: ['সেহরি বাদ দেবেন না — ওটস, ডিম, দই, কলার মতো অনেকক্ষণ পেট ভরা রাখে এমন খাবার খান।', 'খেজুর আর জল দিয়ে ইফতার শুরু করুন, তারপর ধীরে খান; ভাজাভুজি কম।', 'ইফতার থেকে সেহরির মধ্যে ৮–১০ গ্লাস জল খান। ডায়াবেটিস, প্রেশার বা গর্ভাবস্থায় রোজার আগে ডাক্তারের পরামর্শ নিন।'],
    eidH: 'ঈদ-উল-ফিতর ২০২৭', eid: '২৯ বা ৩০ রোজার পর চাঁদ দেখা গেলে ঈদ-উল-ফিতর — ভারতে প্রায় ১০ বা ১১ মার্চ ২০২৭।', eidLink: 'ঈদ মোবারকের শুভেচ্ছা →', cal: 'আজকের ইসলামি তারিখ →', near: 'অন্য শহর',
  },
};
const dur = (code, m) => { const h = Math.floor(m / 60), mm = m % 60; return code === 'hi' ? `${h} घंटे ${mm} मिनट` : code === 'bn' ? `${D('bn', h)} ঘণ্টা ${D('bn', mm)} মিনিট` : `${h} h ${mm} min`; };


// R1 (18 Dec 2026): the /ramzan/ hub was mostly city links (~750 words, no ads). Before AdSense resubmit only the hub
// gets stronger (city pages stay as they are): an all-India first/last roza table worked out from our own formula,
// how the times are calculated, who is excused from fasting, and a FAQ (hi, en, bn).
const HUBX = {
  hi: { tH: 'बड़े शहरों में पहला और आख़िरी रोज़ा (अनुमानित)', cols: ['शहर', 'पहला रोज़ा: सहरी / इफ़्तार', 'आख़िरी रोज़ा: सहरी / इफ़्तार'],
    tL: 'पहला रोज़ा लगभग 9 फ़रवरी 2027 को मानकर, हमारे अपने हिसाब से। पूरब के शहरों में इफ़्तार पहले होती है और पश्चिम में बाद में: कोलकाता और मुंबई में एक घंटे से ज़्यादा का फ़र्क़ रहता है। रमज़ान के आख़िर तक दिन बड़े होते हैं, इसलिए सहरी जल्दी और इफ़्तार देर से होती है।',
    s: [
      { h: 'ये समय कैसे निकाले गए', p: ['सहरी का आख़िरी वक़्त सुबह सादिक़ (फ़ज्र) है, जब सूरज क्षितिज से 18° नीचे होता है; भारत के ज़्यादातर टाइम टेबल यही तरीक़ा मानते हैं। इफ़्तार सूर्यास्त पर है। हम हर शहर के अक्षांश-देशांतर से यह हिसाब लगाते हैं, इसलिए आपकी मस्जिद के कैलेंडर से 1–2 मिनट का फ़र्क़ हो सकता है।', 'कई मस्जिदें एहतियात के लिए सहरी 5–10 मिनट पहले ख़त्म करने को कहती हैं। रोज़ा अपनी मस्जिद के ऐलान से ही खोलें और बंद करें।'] },
      { h: 'किन्हें रोज़े से छूट है', p: ['बीमार, सफ़र में चल रहे लोग, गर्भवती और दूध पिलाने वाली माँएँ, और बहुत बुज़ुर्ग लोग रोज़ा छोड़ सकते हैं; छूटे रोज़े बाद में रखे जाते हैं या फ़िदया दिया जाता है। बालिग़ होने से पहले बच्चों पर रोज़ा फ़र्ज़ नहीं है, पर बहुत घरों में बच्चे शौक़ से आधे दिन का रोज़ा रखते हैं। अपनी हालत के लिए अपने आलिम और डॉक्टर से पूछें।'] },
      { h: 'रमज़ान में सेहत', list: ['सहरी में धीरे पचने वाली चीज़ें लें: रोटी, दलिया, अंडा, दही और फल; बहुत नमकीन और तली चीज़ों से प्यास बढ़ती है।', 'इफ़्तार खजूर और पानी से खोलें, फिर थोड़ा रुककर खाना खाएँ।', 'इफ़्तार से सहरी के बीच कम से कम 8–10 गिलास पानी पिएँ।', 'शुगर या ब्लड प्रेशर की दवा लेते हैं तो रमज़ान से पहले डॉक्टर से दवा का समय तय करवा लें।'] },
      { h: "रोज़ा किन चीज़ों से टूटता है, किनसे नहीं", p: ["जान-बूझकर कुछ खाने, पीने या धूम्रपान करने से रोज़ा टूट जाता है। भूल से कुछ खा-पी लिया और याद आते ही रुक गए, तो ज़्यादातर उलमा के अनुसार रोज़ा नहीं टूटता — बाक़ी दिन रोज़ा पूरा करें।", "मिस्वाक या ब्रश करना (पेस्ट या पानी निगले बिना), नहाना, ख़ुशबू सूँघना और ख़ून की जाँच करवाना आम तौर पर रोज़ा नहीं तोड़ते। इंजेक्शन, इनहेलर, आँख-कान की दवा और ड्रिप जैसी चीज़ों पर अलग-अलग मसलक की राय अलग है — अपने मुफ़्ती या आलिम से पूछ लें।"] },
      { h: "तरावीह और क़ुरआन", p: ["रमज़ान में ईशा की नमाज़ के बाद तरावीह की नमाज़ पढ़ी जाती है। हनफ़ी तरीक़े में ज़्यादातर मस्जिदें 20 रकअत पढ़ती हैं, कुछ जगह 8 रकअत। बहुत सी मस्जिदों में पूरे महीने में तरावीह के दौरान पूरा क़ुरआन सुनाया जाता है, जिसे ख़त्म-ए-क़ुरआन कहते हैं।", "पहली तरावीह पहले रोज़े से एक रात पहले, यानी चाँद दिखने वाली रात को होती है। 2027 में यह 8 फ़रवरी की रात होने की उम्मीद है।"] },
      { h: "शब-ए-क़द्र और जुमातुल विदा 2027", p: ["रमज़ान के आख़िरी दस दिनों की ताक़ रातों (21, 23, 25, 27, 29) में शब-ए-क़द्र को ढूँढा जाता है; भारत में 27वीं रात सबसे ज़्यादा मनाई जाती है। अगर पहला रोज़ा 9 फ़रवरी को हुआ, तो 27वीं रात 6 मार्च 2027 की शाम (26वें रोज़े के इफ़्तार के बाद) होगी।", "रमज़ान के आख़िरी जुमे को जुमातुल विदा कहते हैं। 2027 में यह 5 मार्च (शुक्रवार) को होने की उम्मीद है। दोनों तारीख़ें चाँद दिखने के हिसाब से एक दिन आगे-पीछे हो सकती हैं।"] },
      { h: "फ़ितरा (सदक़ा-ए-फ़ित्र)", p: ["ईद की नमाज़ से पहले घर के हर सदस्य की तरफ़ से — बच्चे समेत — फ़ितरा दिया जाता है, ताकि ज़रूरतमंद भी ईद मना सकें। बहुत लोग इसे रमज़ान के आख़िरी दिनों में ही दे देते हैं, ताकि पैसा ईद से पहले पहुँच जाए।", "फ़ितरे की रक़म गेहूँ, आटे, खजूर या किशमिश की क़ीमत से तय होती है, इसलिए हर साल और हर शहर में अलग होती है। आपके शहर के उलमा या मस्जिद कमेटी रमज़ान में इसकी घोषणा करते हैं — वही रक़म मानें।"] },
      { h: "बच्चों का पहला रोज़ा (रोज़ा कुशाई)", p: ["बहुत घरों में बच्चे के पहले पूरे रोज़े पर रोज़ा कुशाई की छोटी दावत होती है — नए कपड़े, दुआ और रिश्तेदारों के साथ इफ़्तार। बच्चे पर रोज़ा बालिग़ होने के बाद फ़र्ज़ होता है, इसलिए छोटे बच्चे को ज़बरदस्ती पूरा रोज़ा न रखवाएँ।", "पहले आधे दिन का रोज़ा रखवाएँ, सहरी में दूध, अंडा या दलिया दें, और दिन में खेल-कूद कम रखें। चक्कर, सिर दर्द या बहुत कमज़ोरी लगे तो रोज़ा खुलवा दें।"] },
    ],
    faq: [['रमज़ान 2027 कब से शुरू है?', 'भारत में पहला रोज़ा लगभग 9 फ़रवरी 2027 को होने की उम्मीद है; पक्की तारीख़ एक रात पहले चाँद दिखने पर तय होगी।'], ['ईद-उल-फ़ित्र 2027 कब है?', '29 या 30 रोज़ों के बाद चाँद दिखने पर, भारत में लगभग 10 या 11 मार्च 2027।'], ['सहरी और इफ़्तार का समय हर शहर में अलग क्यों है?', 'सूरज पूरब में पहले उगता और डूबता है, इसलिए गुवाहाटी या कोलकाता में इफ़्तार मुंबई या अहमदाबाद से एक घंटे से भी ज़्यादा पहले होती है।'], ["तरावीह 2027 कब से शुरू होगी?", "पहली तरावीह चाँद दिखने वाली रात को होती है — 2027 में लगभग 8 फ़रवरी की रात, अगर उसी शाम चाँद दिख जाए।"], ["शब-ए-क़द्र 2027 कब है?", "आख़िरी दस दिनों की ताक़ रातों में; भारत में ज़्यादातर 27वीं रात मनाते हैं, जो 2027 में लगभग 6 मार्च की शाम होगी। पक्की तारीख़ चाँद पर निर्भर है।"], ["फ़ितरा कितना देना है?", "रक़म हर साल गेहूँ/आटे की क़ीमत से तय होती है और आपके शहर के उलमा रमज़ान में घोषित करते हैं। घर के हर सदस्य की तरफ़ से ईद की नमाज़ से पहले दें।"]] },
  en: { tH: 'First and last roza in big cities (expected)', cols: ['City', 'First roza: Sehri / Iftar', 'Last roza: Sehri / Iftar'],
    tL: 'Worked out with our own formula, taking the first roza as about 9 February 2027. Iftar comes earlier in the east and later in the west: Kolkata and Mumbai are more than an hour apart. Days get longer through Ramzan, so Sehri moves earlier and Iftar later.',
    s: [
      { h: 'How these times are worked out', p: ['Sehri ends at Subah Sadiq (Fajr), when the sun is 18° below the horizon; most Indian time tables use this method. Iftar is at sunset. We work it out from each city’s latitude and longitude, so your masjid’s calendar may differ by a minute or two.', 'Many masjids ask people to stop eating 5–10 minutes before the Sehri time as a precaution. Always start and end the fast by your local masjid’s announcement.'] },
      { h: 'Who is excused from fasting', p: ['People who are ill or travelling, pregnant and nursing mothers and the very old may skip fasts; missed fasts are kept later or fidya is given. Fasting is not required of children before they reach puberty, though in many homes children keep half-day fasts with joy. Ask your aalim and your doctor about your own situation.'] },
      { h: 'Staying well in Ramzan', list: ['For Sehri choose food that digests slowly: roti, daliya, eggs, curd and fruit; very salty and fried food makes you thirsty.', 'Open the fast with dates and water, then wait a little before the full meal.', 'Drink at least 8–10 glasses of water between Iftar and Sehri.', 'If you take medicine for diabetes or blood pressure, ask your doctor to plan the timings before Ramzan begins.'] },
      { h: "What breaks a roza and what does not", p: ["Eating, drinking or smoking on purpose breaks the fast. If you eat or drink by mistake and stop as soon as you remember, most scholars say the fast is not broken — complete the day.", "Using a miswak or toothbrush (without swallowing paste or water), bathing, smelling perfume and giving a blood sample usually do not break the fast. Scholars of different schools differ on injections, inhalers, eye or ear drops and drips — ask your mufti or aalim."] },
      { h: "Taraweeh and the Quran", p: ["In Ramzan, Taraweeh prayers are read after Isha. In the Hanafi way most masjids read 20 rakats; some read 8. Many masjids recite the whole Quran over the month in Taraweeh, which is called khatm-e-Quran.", "The first Taraweeh is on the night the moon is seen, the night before the first roza. In 2027 it is expected on the night of 8 February."] },
      { h: "Shab-e-Qadr and Jumu’atul Wida 2027", p: ["Shab-e-Qadr is sought in the odd nights of the last ten days (21st, 23rd, 25th, 27th, 29th); in India the 27th night is observed most widely. If the first roza is on 9 February, the 27th night is the evening of 6 March 2027 (after the 26th Iftar).", "The last Friday of Ramzan is Jumu’atul Wida. In 2027 it is expected on Friday 5 March. Both dates can move by a day with the moon sighting."] },
      { h: "Fitra (Sadaqat-ul-Fitr)", p: ["Before the Eid prayer, fitra is given for every member of the household — children included — so that people in need can celebrate Eid too. Many give it in the last days of Ramzan so the money reaches people before Eid.", "The amount is set from the price of wheat, flour, dates or raisins, so it changes every year and city. The ulama or masjid committee in your city announce it during Ramzan — go by that figure."] },
      { h: "A child’s first roza (Roza Kushai)", p: ["Many families mark a child’s first full fast with a small Roza Kushai — new clothes, duas and Iftar with relatives. Fasting becomes obligatory only after puberty, so do not push a small child into a full fast.", "Start with half-day fasts, give milk, eggs or daliya at Sehri, and keep play light during the day. If the child feels dizzy, gets a headache or is very weak, open the fast."] },
    ],
    faq: [['When does Ramzan 2027 start?', 'The first roza in India is expected on about 9 February 2027; the exact day is fixed when the moon is seen the night before.'], ['When is Eid ul-Fitr 2027?', 'After 29 or 30 fasts, with the moon sighting: in India around 10 or 11 March 2027.'], ['Why are Sehri and Iftar times different in each city?', 'The sun rises and sets earlier in the east, so Iftar in Guwahati or Kolkata is more than an hour before Mumbai or Ahmedabad.'], ["When does Taraweeh 2027 start?", "The first Taraweeh is on the night the moon is seen — in 2027 about the night of 8 February, if the moon is seen that evening."], ["When is Shab-e-Qadr 2027?", "In the odd nights of the last ten days; in India most observe the 27th night, about the evening of 6 March 2027. The exact date depends on the moon."], ["How much fitra should I give?", "The amount is set each year from the price of wheat or flour and announced by your city’s ulama during Ramzan. Give it for every member of the household before the Eid prayer."]] },
  bn: { tH: 'বড় শহরে প্রথম আর শেষ রোজা (আনুমানিক)', cols: ['শহর', 'প্রথম রোজা: সেহরি / ইফতার', 'শেষ রোজা: সেহরি / ইফতার'],
    tL: 'প্রথম রোজা প্রায় ৯ ফেব্রুয়ারি ২০২৭ ধরে, আমাদের নিজেদের হিসাবে। পূর্বের শহরে ইফতার আগে আর পশ্চিমে পরে: কলকাতা আর মুম্বইয়ের মধ্যে এক ঘণ্টার বেশি তফাত। রমজানের শেষের দিকে দিন বড় হয়, তাই সেহরি আগে আর ইফতার পরে হয়।',
    s: [
      { h: 'এই সময় কীভাবে বের করা হয়েছে', p: ['সেহরির শেষ সময় সুবহে সাদিক (ফজর), যখন সূর্য দিগন্তের ১৮° নিচে; ভারতের বেশিরভাগ সময়সূচি এই নিয়ম মানে। ইফতার সূর্যাস্তে। আমরা প্রতিটি শহরের অক্ষাংশ-দ্রাঘিমাংশ থেকে হিসাব করি, তাই আপনার মসজিদের ক্যালেন্ডারের সঙ্গে ১–২ মিনিটের তফাত হতে পারে।', 'অনেক মসজিদ সাবধানতার জন্য সেহরির সময়ের ৫–১০ মিনিট আগে খাওয়া থামাতে বলে। রোজা সবসময় নিজের মসজিদের ঘোষণা মেনে রাখুন আর খুলুন।'] },
      { h: 'কাদের রোজায় ছাড় আছে', p: ['অসুস্থ, সফরে থাকা মানুষ, গর্ভবতী ও দুধ খাওয়ানো মা, আর খুব বয়স্করা রোজা ছাড়তে পারেন; বাদ পড়া রোজা পরে রাখা হয় বা ফিদিয়া দেওয়া হয়। বালেগ হওয়ার আগে শিশুদের ওপর রোজা ফরজ নয়, তবু অনেক বাড়িতে ছোটরা শখ করে আধা দিনের রোজা রাখে। নিজের অবস্থার জন্য আলেম আর ডাক্তারের পরামর্শ নিন।'] },
      { h: 'রমজানে সুস্থ থাকা', list: ['সেহরিতে ধীরে হজম হয় এমন খাবার নিন: রুটি, ডালিয়া, ডিম, দই আর ফল; বেশি নোনতা আর ভাজা খাবারে তেষ্টা বাড়ে।', 'খেজুর আর পানি দিয়ে ইফতার করুন, তারপর একটু থেমে পুরো খাবার খান।', 'ইফতার থেকে সেহরির মধ্যে অন্তত ৮–১০ গ্লাস পানি খান।', 'ডায়াবেটিস বা ব্লাড প্রেশারের ওষুধ খেলে রমজানের আগে ডাক্তারকে দিয়ে ওষুধের সময় ঠিক করিয়ে নিন।'] },
      { h: "কীসে রোজা ভাঙে, কীসে ভাঙে না", p: ["জেনেশুনে কিছু খাওয়া, পান করা বা ধূমপান করলে রোজা ভেঙে যায়। ভুল করে কিছু খেয়ে ফেললে আর মনে পড়তেই থেমে গেলে বেশিরভাগ আলেমের মতে রোজা ভাঙে না — দিনের বাকি রোজা পূর্ণ করুন।", "মিসওয়াক বা ব্রাশ করা (পেস্ট বা পানি না গিলে), গোসল, সুগন্ধি শোঁকা আর রক্ত পরীক্ষা সাধারণত রোজা ভাঙে না। ইনজেকশন, ইনহেলার, চোখ-কানের ওষুধ আর স্যালাইন নিয়ে বিভিন্ন মাযহাবের মত আলাদা — নিজের মুফতি বা আলেমকে জিজ্ঞেস করুন।"] },
      { h: "তারাবিহ আর কুরআন", p: ["রমজানে এশার নামাজের পরে তারাবিহ পড়া হয়। হানাফি নিয়মে বেশিরভাগ মসজিদে ২০ রাকাত, কোথাও ৮ রাকাত। অনেক মসজিদে পুরো মাসে তারাবিহতে সম্পূর্ণ কুরআন শোনানো হয়, একে খতমে কুরআন বলে।", "প্রথম তারাবিহ চাঁদ দেখার রাতে, প্রথম রোজার আগের রাতে হয়। ২০২৭-এ এটি ৮ ফেব্রুয়ারির রাতে হওয়ার কথা।"] },
      { h: "শবে কদর আর জুমাতুল বিদা ২০২৭", p: ["রমজানের শেষ দশ দিনের বেজোড় রাতে (২১, ২৩, ২৫, ২৭, ২৯) শবে কদর খোঁজা হয়; ভারতে ২৭তম রাত সবচেয়ে বেশি পালন করা হয়। প্রথম রোজা ৯ ফেব্রুয়ারি হলে ২৭তম রাত হবে ৬ মার্চ ২০২৭-এর সন্ধ্যা (২৬তম ইফতারের পরে)।", "রমজানের শেষ জুমাকে জুমাতুল বিদা বলে। ২০২৭-এ এটি ৫ মার্চ (শুক্রবার) হওয়ার কথা। চাঁদ দেখার ওপর দুটো তারিখই এক দিন এদিক-ওদিক হতে পারে।"] },
      { h: "ফিতরা (সদকাতুল ফিতর)", p: ["ঈদের নামাজের আগে পরিবারের প্রত্যেক সদস্যের — শিশুসহ — পক্ষ থেকে ফিতরা দেওয়া হয়, যাতে অভাবী মানুষও ঈদ করতে পারেন। অনেকে রমজানের শেষ দিকেই দিয়ে দেন, যাতে টাকা ঈদের আগে পৌঁছে যায়।", "ফিতরার পরিমাণ গম, আটা, খেজুর বা কিশমিশের দাম থেকে ঠিক হয়, তাই প্রতি বছর আর শহরে আলাদা। আপনার শহরের আলেম বা মসজিদ কমিটি রমজানে তা ঘোষণা করেন — সেটাই মানুন।"] },
      { h: "শিশুর প্রথম রোজা (রোজা খোলাই)", p: ["অনেক পরিবারে শিশুর প্রথম পুরো রোজায় ছোট একটি অনুষ্ঠান হয় — নতুন জামা, দোয়া আর আত্মীয়দের সঙ্গে ইফতার। বালেগ হওয়ার পরেই রোজা ফরজ, তাই ছোট শিশুকে জোর করে পুরো রোজা রাখাবেন না।", "প্রথমে আধা দিনের রোজা রাখান, সেহরিতে দুধ, ডিম বা ডালিয়া দিন, আর দিনে খেলাধুলা কম রাখুন। মাথা ঘোরা, মাথাব্যথা বা খুব দুর্বল লাগলে রোজা খুলিয়ে দিন।"] },
    ],
    faq: [['রমজান ২০২৭ কবে শুরু?', 'ভারতে প্রথম রোজা প্রায় ৯ ফেব্রুয়ারি ২০২৭ হওয়ার কথা; ঠিক দিন আগের রাতে চাঁদ দেখে ঠিক হবে।'], ['ঈদ-উল-ফিতর ২০২৭ কবে?', '২৯ বা ৩০ রোজার পরে চাঁদ দেখে, ভারতে প্রায় ১০ বা ১১ মার্চ ২০২৭।'], ['সেহরি আর ইফতারের সময় প্রতিটি শহরে আলাদা কেন?', 'পূর্বে সূর্য আগে ওঠে আর অস্ত যায়, তাই গুয়াহাটি বা কলকাতায় ইফতার মুম্বই বা আহমেদাবাদের এক ঘণ্টারও বেশি আগে।'], ["তারাবিহ ২০২৭ কবে শুরু?", "প্রথম তারাবিহ চাঁদ দেখার রাতে — ২০২৭-এ প্রায় ৮ ফেব্রুয়ারির রাতে, যদি সেই সন্ধ্যায় চাঁদ দেখা যায়।"], ["শবে কদর ২০২৭ কবে?", "শেষ দশ দিনের বেজোড় রাতে; ভারতে বেশিরভাগ মানুষ ২৭তম রাত পালন করেন, যা ২০২৭-এ প্রায় ৬ মার্চের সন্ধ্যা। ঠিক তারিখ চাঁদের ওপর নির্ভর করে।"], ["ফিতরা কত দিতে হবে?", "পরিমাণ প্রতি বছর গম বা আটার দাম থেকে ঠিক হয় আর আপনার শহরের আলেমরা রমজানে ঘোষণা করেন। ঈদের নামাজের আগে পরিবারের প্রত্যেক সদস্যের পক্ষ থেকে দিন।"]] },
};
export function buildRamzan(L, { page, write, P, esc, T, breadcrumbLd, LANGS, worldHub = '' }) {
  const code = L.code; if (!TX[code]) return;
  const X = TX[code], hub = '/ramzan/', nm = (c) => cityName(code, c);
  const css = '<style>.tx-ans{font-size:1.12rem;padding:14px 16px;border-radius:14px;background:rgba(47,158,68,.12);margin:12px 0}.rz-t{width:100%;border-collapse:collapse}.rz-t td,.rz-t th{padding:7px 8px;border-bottom:1px solid var(--line);font-size:15px;text-align:left}.rz-t tr.today{background:rgba(245,159,0,.18);font-weight:700}.rz-s input{width:100%;padding:.7rem;font-size:1.05rem;border:1px solid var(--line);border-radius:12px}</style>';
  const today = `<script>(function(){var t=new Date(Date.now()+19800000).toISOString().slice(0,10),r=document.querySelector('tr[data-d="'+t+'"]');if(r){r.className='today';var l=document.getElementById('rz-lab');if(l)l.textContent=${JSON.stringify(X.today)}+': '+r.children[2].textContent+' / '+r.children[3].textContent;}})();</script>`;
  const cities = RZ_CITIES.filter((c) => rzLangs(c).includes(code));
  const altFor = (c) => LANGS.filter((l) => rzLangs(c).includes(l.code));
  // hub (hi, en, bn)
  const states = [...new Set(cities.map((c) => c.state))].sort((a, b) => stateName(code, a).localeCompare(stateName(code, b), LOC[code]));
  const HX = HUBX[code];
  const hubTable = () => (HX ? `<h2>${esc(HX.tH)}</h2><p>${esc(HX.tL)}</p><div class="table-wrap"><table class="rz-t"><tr>${HX.cols.map((h) => `<th>${esc(h)}</th>`).join('')}</tr>${cities.filter((c) => BIG.includes(c.slug)).slice(0, 12).map((c) => { const tb = table(c), f = tb[0], l = tb[tb.length - 1]; return `<tr><td><a href="${P(L, `${hub}${c.slug}/`)}">${esc(nm(c))}</a></td><td>${D(code, hm(f.sehri))} / ${D(code, hm(f.iftar))}</td><td>${D(code, hm(l.sehri))} / ${D(code, hm(l.iftar))}</td></tr>`; }).join('')}</table></div>` : '');
  const hubText = () => (HX ? HX.s.map((x) => `<h2>${esc(x.h)}</h2>${(x.p || []).map((t) => `<p>${esc(t)}</p>`).join('')}${x.list ? `<ul>${x.list.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}`).join('') : '');
  const hubFaq = () => (HX ? `<h2>${esc({ hi: 'अक्सर पूछे जाने वाले सवाल', en: 'Frequently asked questions', bn: 'প্রায়ই জিজ্ঞাসিত প্রশ্ন' }[code])}</h2>${HX.faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('')}` : '');
  write(L, hub, page(L, {
    path: hub, title: X.hubT, description: X.hubD, langs: LANGS.filter((l) => TX[l.code]),
    jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [X.nav, hub]]), ...(HUBX[code] ? [{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: HUBX[code].faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }] : [])],
    body: `${css}<div class="wrap narrow article"><p class="crumbs"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › ${esc(X.nav)}</p><h1>${esc(X.hubH)}</h1><p class="lead">${esc(X.hubL)}</p>
<div class="rz-s"><input id="rz-q" type="search" list="rz-dl" placeholder="${esc(X.search)}" aria-label="${esc(X.search)}"></div><datalist id="rz-dl">${cities.map((c) => `<option value="${esc(nm(c))}">`).join('')}</datalist>
<script>(function(){var m=${JSON.stringify(Object.fromEntries(cities.map((c) => [nm(c), P(L, `${hub}${c.slug}/`)])))},q=document.getElementById('rz-q');q.addEventListener('change',function(){if(m[q.value])location.href=m[q.value];});})();</script>
<p class="chips">${cities.filter((c) => BIG.includes(c.slug)).map((c) => `<a class="tag" href="${P(L, `${hub}${c.slug}/`)}">${esc(nm(c))}</a>`).join(' ')}</p><p class="chips"><a class="tag" href="${P(L, '/dua/roza-ki-dua/')}">🤲 ${esc({ hi: 'रोज़े की नीयत और इफ़्तार की दुआ', en: 'Roza niyat and iftar dua', bn: 'রোজার নিয়ত ও ইফতারের দোয়া' }[code])}</a> <a class="tag" href="${P(L, '/dua/')}">📖 ${esc({ hi: 'सभी दुआएँ', en: 'All duas', bn: 'সব দোয়া' }[code])}</a> <a class="tag" href="${P(L, '/calculator/zakat/')}">🌙 ${esc({ hi: 'ज़कात कैलकुलेटर', en: 'Zakat calculator', bn: 'যাকাত ক্যালকুলেটর' }[code] || 'Zakat calculator')}</a></p>
${hubTable()}<div class="ad" aria-hidden="true"></div>
${hubText()}${worldHub}<h2>${esc(X.byState)}</h2>${states.map((s) => `<h3>${esc(stateName(code, s))}</h3><p class="chips">${cities.filter((c) => c.state === s).map((c) => `<a class="tag" href="${P(L, `${hub}${c.slug}/`)}">${esc(nm(c))}</a>`).join(' ')}</p>`).join('')}
<p class="note">${esc(X.noteT)}</p><h2>${esc(X.eidH)}</h2><p>${esc(X.eid)}</p>${hubFaq()}</div>`,
  }));
  for (const c of cities) {
    const n = nm(c), path = `${hub}${c.slug}/`, tb = table(c), f = tb[0], l = tb[tb.length - 1];
    const near = RZ_CITIES.filter((x) => x !== c && rzLangs(x).includes(code)).map((x) => [km(c, x), x]).sort((a, b) => a[0] - b[0]).slice(0, 5).map(([, x]) => x);
    const cmp = near.slice(0, 3).map((o) => X.cmp(n, nm(o), table(o)[0].iftar - f.iftar));
    const rows = tb.map((r) => `<tr data-d="${r.d}"><td>${D(code, r.n)}</td><td>${esc(dLabel(code, r.d))}</td><td>${r.sehri ? hm(r.sehri) : '—'}</td><td>${r.iftar ? hm(r.iftar) : '—'}</td></tr>`).join('');
    write(L, path, page(L, {
      path, title: X.t(n), description: X.d(n, hm(f.sehri), hm(f.iftar)), langs: altFor(c),
      jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [X.nav, hub], [n, path]])],
      body: `${css}<div class="wrap narrow article"><p class="crumbs"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › <a href="${P(L, hub)}">${esc(X.nav)}</a> › ${esc(n)}</p>
<h1>🌙 ${esc(X.h1(n))}</h1>
<p class="tx-ans">${esc(X.ans(n, hm(f.sehri), hm(f.iftar), hm(l.sehri), hm(l.iftar)))}</p><p id="rz-lab" class="lead"></p>
<div class="table-wrap"><table class="rz-t"><tr>${X.cols.map((h) => `<th>${esc(h)}</th>`).join('')}</tr>${rows}</table></div>${today}
<p class="note">${esc(X.noteT)}</p>
<div class="ad" aria-hidden="true"></div>
<h2>${esc(X.longH(n))}</h2><p>${esc(X.long(n, dur(code, f.iftar - f.sehri), dur(code, l.iftar - l.sehri)))}</p>
<h2>${esc(X.cmpH)}</h2><ul>${cmp.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
<h2>${esc(X.duaH)}</h2><p>${esc(X.duaS)}</p><p>${esc(X.duaI)}</p>
<h2>${esc(X.tipsH)}</h2><ul>${X.tips.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
<h2>${esc(X.eidH)}</h2><p>${esc(X.eid)} <a href="${P(L, '/islamic-calendar/')}">${esc(X.cal)}</a></p>
<h2>${esc(X.near)}</h2><p class="chips">${near.map((o) => `<a class="tag" href="${P(L, `${hub}${o.slug}/`)}">${esc(nm(o))}</a>`).join(' ')} <a class="tag" href="${P(L, hub)}">${esc(X.nav)} →</a> <a class="tag" href="${P(L, '/dua/roza-ki-dua/')}">🤲 ${esc({ hi: 'सेहरी-इफ़्तार की दुआ', en: 'Sehri & iftar dua', bn: 'সেহরি-ইফতারের দোয়া' }[code])}</a> <a class="tag" href="${P(L, '/calculator/zakat/')}">🌙 ${esc({ hi: 'ज़कात कैलकुलेटर', en: 'Zakat calculator', bn: 'যাকাত ক্যালকুলেটর' }[code] || 'Zakat calculator')}</a></p></div>`,
    }));
  }
}
