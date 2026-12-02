/**
 * /holidays/<year>/ — government and private-job holidays for working people (user 2 Dec 2026: "goverment and
 * private holidays for jobs people ke liye ek page"). Layout follows the home page (hero box, tiles, sections).
 *
 * Data: DoPT OM F.No. 12/2/2023-JCA dated 16 July 2026 ("Holidays to be observed in Central Government Offices
 * during the year 2027"), Annexure I (gazetted, Delhi/New Delhi) and II (restricted); checked 2 Dec 2026 via
 * staffnews.in's copy of the OM. Dates are the OFFICE dates (DoPT), which can differ from panchang dates on the
 * festival pages (e.g. Holi: DoPT 23 Mar, Drik Panchang 22 Mar) — the page says so.
 * New year: add HOLIDAY_DATA[<year>] when DoPT publishes it (usually June–July); the page, menu link and long
 * weekends follow by themselves. Weekdays are worked out, not typed.
 */
import { fmt, weekday } from './festival-dates.mjs';

// [key, MM-DD, festival page slug or ''] — names in N below
const HOLIDAY_DATA = {
  2027: {
    om: { no: 'F.No. 12/2/2023-JCA', date: '2026-07-16' },
    gazetted: [
      ['republic', '01-26', 'republic-day'], ['idulfitr', '03-10', 'eid-ul-fitr'], ['holi', '03-23', 'holi'], ['goodfriday', '03-26', ''],
      ['ramnavami', '04-15', 'ram-navami'], ['mahavir', '04-19', ''], ['bakrid', '05-17', 'eid-ul-adha'], ['buddha', '05-20', ''],
      ['muharram', '06-16', ''], ['independence', '08-15', ''], ['milad', '08-15', ''], ['janmashtami', '08-25', 'janmashtami'],
      ['gandhi', '10-02', ''], ['dussehra', '10-09', 'dussehra'], ['diwali', '10-29', 'diwali'], ['gurunanak', '11-14', 'guru-nanak-jayanti'],
      ['christmas', '12-25', 'christmas'],
    ],
    restricted: [
      ['newyear', '01-01', 'new-year'], ['sankranti', '01-14', 'makar-sankranti'], ['pongalggs', '01-15', 'guru-gobind-singh-jayanti'], ['basant', '02-11', 'vasant-panchami'],
      ['shivaji', '02-19', ''], ['ravidas', '02-20', ''], ['dayanand', '03-02', ''], ['jamatulvida', '03-05', ''],
      ['shivratri', '03-06', 'maha-shivratri'], ['holika', '03-22', ''], ['easter', '03-28', ''], ['chaitra', '04-07', ''],
      ['vaisakhi', '04-14', 'baisakhi'], ['bengalny', '04-15', ''], ['tagore', '05-09', ''], ['rathyatra', '07-05', ''],
      ['navroz', '08-15', ''], ['rakhi', '08-17', 'raksha-bandhan'], ['ganesh', '09-04', 'ganesh-chaturthi'], ['onam', '09-12', 'onam'],
      ['saptami', '10-06', ''], ['ashtami', '10-07', ''], ['navami', '10-08', ''], ['valmiki', '10-15', ''],
      ['karwa', '10-18', ''], ['naraka', '10-28', ''], ['govardhan', '10-30', ''], ['bhaidooj', '10-31', ''],
      ['chhath', '11-04', 'chhath-puja'], ['tegbahadur', '11-24', ''], ['hazratali', '12-12', ''], ['xmaseve', '12-24', ''],
    ],
  },
};
// Offices outside Delhi (OM para 2 and 3.1): 14 compulsory + 3 chosen per State from 12 (same every year so far)
const OUTSIDE_COMPULSORY = ['republic', 'independence', 'gandhi', 'buddha', 'christmas', 'dussehra', 'diwali', 'goodfriday', 'gurunanak', 'idulfitr', 'bakrid', 'mahavir', 'muharram', 'milad'];
const OUTSIDE_OPTIONAL = ['extradussehra', 'holi', 'janmashtami', 'ramnavami', 'shivratri', 'ganesh', 'sankranti', 'rathyatra', 'onam', 'pongal', 'basant', 'regional'];

// names: [hi, hinglish, en, bn]
const N = {
  republic: ['गणतंत्र दिवस', 'Gantantra Diwas (Republic Day)', 'Republic Day', 'প্রজাতন্ত্র দিবস'],
  idulfitr: ['ईद-उल-फ़ित्र', 'Eid-ul-Fitr', 'Id-ul-Fitr', 'ঈদ-উল-ফিতর'],
  holi: ['होली', 'Holi', 'Holi', 'হোলি'],
  goodfriday: ['गुड फ़्राइडे', 'Good Friday', 'Good Friday', 'গুড ফ্রাইডে'],
  ramnavami: ['राम नवमी', 'Ram Navami', 'Ram Navami', 'রাম নবমী'],
  mahavir: ['महावीर जयंती', 'Mahavir Jayanti', 'Mahavir Jayanti', 'মহাবীর জয়ন্তী'],
  bakrid: ['ईद-उल-ज़ुहा (बकरीद)', 'Eid-ul-Zuha (Bakrid)', 'Id-ul-Zuha (Bakrid)', 'ঈদ-উল-আযহা (বকরি ঈদ)'],
  buddha: ['बुद्ध पूर्णिमा', 'Buddha Purnima', 'Buddha Purnima', 'বুদ্ধ পূর্ণিমা'],
  muharram: ['मुहर्रम', 'Muharram', 'Muharram', 'মহরম'],
  independence: ['स्वतंत्रता दिवस', 'Swatantrata Diwas (Independence Day)', 'Independence Day', 'স্বাধীনতা দিবস'],
  milad: ['मिलाद-उन-नबी (ईद-ए-मिलाद)', 'Milad-un-Nabi (Id-e-Milad)', "Milad-un-Nabi (Prophet Mohammad's Birthday)", 'মিলাদ-উন-নবী (ঈদ-এ-মিলাদ)'],
  janmashtami: ['जन्माष्टमी (वैष्णव)', 'Janmashtami (Vaishnav)', 'Janmashtami (Vaishnav)', 'জন্মাষ্টমী (বৈষ্ণব)'],
  gandhi: ['गांधी जयंती', 'Gandhi Jayanti', "Mahatma Gandhi's Birthday", 'গান্ধী জয়ন্তী'],
  dussehra: ['दशहरा (विजयादशमी)', 'Dussehra (Vijayadashami)', 'Dussehra (Vijaya Dashami)', 'দশেরা (বিজয়া দশমী)'],
  diwali: ['दिवाली (दीपावली)', 'Diwali (Deepavali)', 'Diwali (Deepavali)', 'দীপাবলি'],
  gurunanak: ['गुरु नानक जयंती', 'Guru Nanak Jayanti', "Guru Nanak's Birthday", 'গুরু নানক জয়ন্তী'],
  christmas: ['क्रिसमस', 'Christmas', 'Christmas Day', 'বড়দিন (ক্রিসমাস)'],
  newyear: ['नया साल', 'Naya Saal (New Year)', "New Year's Day", 'ইংরেজি নববর্ষ'],
  sankranti: ['मकर संक्रांति / माघ बिहू', 'Makar Sankranti / Magh Bihu', 'Makar Sankranti / Magha Bihu', 'মকর সংক্রান্তি / মাঘ বিহু'],
  pongalggs: ['पोंगल, गुरु गोबिंद सिंह जयंती', 'Pongal, Guru Gobind Singh Jayanti', "Pongal, Guru Gobind Singh's Birthday", 'পোঙ্গল, গুরু গোবিন্দ সিং জয়ন্তী'],
  basant: ['बसंत पंचमी / श्री पंचमी', 'Basant Panchami / Sri Panchami', 'Basant Panchami / Sri Panchami', 'বসন্ত পঞ্চমী / শ্রী পঞ্চমী'],
  shivaji: ['शिवाजी जयंती', 'Shivaji Jayanti', 'Shivaji Jayanti', 'শিবাজী জয়ন্তী'],
  ravidas: ['गुरु रविदास जयंती', 'Guru Ravidas Jayanti', "Guru Ravidas's Birthday", 'গুরু রবিদাস জয়ন্তী'],
  dayanand: ['स्वामी दयानंद सरस्वती जयंती', 'Swami Dayanand Saraswati Jayanti', "Swami Dayananda Saraswati's Birthday", 'স্বামী দয়ানন্দ সরস্বতী জয়ন্তী'],
  jamatulvida: ['जमात-उल-विदा (अलविदा जुमा)', 'Jamat-ul-Vida (Alvida Jumma)', 'Jamat-ul-Vida', 'জামাতুল বিদা'],
  shivratri: ['महाशिवरात्रि', 'Maha Shivratri', 'Maha Shivratri', 'মহাশিবরাত্রি'],
  holika: ['होलिका दहन, डोल यात्रा', 'Holika Dahan, Dol Yatra', 'Holika Dahan, Dolyatra', 'হোলিকা দহন, দোলযাত্রা'],
  easter: ['ईस्टर संडे', 'Easter Sunday', 'Easter Sunday', 'ইস্টার সানডে'],
  chaitra: ['चैत्र शुक्लादि / गुड़ी पड़वा / उगादि / चेटी चंड / पहला नवरात्र', 'Chaitra Sukladi / Gudi Padwa / Ugadi / Cheti Chand / Pehla Navratra', 'Chaitra Sukladi / Gudi Padava / Ugadi / Cheti Chand / 1st Navratra', 'চৈত্র শুক্লাদি / গুড়ি পাড়োয়া / উগাদি / চেটি চাঁদ / নবরাত্রির প্রথম দিন'],
  vaisakhi: ['वैसाखी / विशु / मेषादि (तमिल नव वर्ष)', 'Vaisakhi / Vishu / Meshadi (Tamil New Year)', "Vaisakhi / Vishu / Meshadi (Tamil New Year's Day)", 'বৈশাখী / বিষু / মেষাদি (তামিল নববর্ষ)'],
  bengalny: ['वैशाखादि (बंगाल) / बहाग बिहू (असम)', 'Vaisakhadi (Bengal) / Bohag Bihu (Assam)', 'Vaisakhadi (Bengal) / Bahag Bihu (Assam)', 'পয়লা বৈশাখ (বাংলা নববর্ষ) / বহাগ বিহু (অসম)'],
  tagore: ['रवींद्रनाथ टैगोर जयंती', 'Rabindranath Tagore Jayanti', "Guru Rabindranath Tagore's Birthday", 'রবীন্দ্র জয়ন্তী'],
  rathyatra: ['रथ यात्रा', 'Rath Yatra', 'Rath Yatra', 'রথযাত্রা'],
  navroz: ['पारसी नव वर्ष (नवरोज़)', 'Parsi New Year (Navroz)', "Parsi New Year's Day / Navroz", 'পার্সি নববর্ষ (নওরোজ)'],
  rakhi: ['रक्षा बंधन', 'Raksha Bandhan', 'Raksha Bandhan', 'রাখী বন্ধন'],
  ganesh: ['गणेश चतुर्थी / विनायक चतुर्थी', 'Ganesh Chaturthi / Vinayak Chaturthi', 'Ganesh Chaturthi / Vinayaka Chaturthi', 'গণেশ চতুর্থী'],
  onam: ['ओणम (तिरुवोणम)', 'Onam (Thiruvonam)', 'Onam (Thiru Onam Day)', 'ওনাম (তিরুবোনাম)'],
  saptami: ['दशहरा (सप्तमी)', 'Dussehra (Saptami)', 'Dussehra (Saptami)', 'দুর্গাপুজো (সপ্তমী)'],
  ashtami: ['दशहरा (महाअष्टमी)', 'Dussehra (Maha Ashtami)', 'Dussehra (Mahashtami)', 'দুর্গাপুজো (মহাষ্টমী)'],
  navami: ['दशहरा (महानवमी)', 'Dussehra (Maha Navami)', 'Dussehra (Mahanavami)', 'দুর্গাপুজো (মহানবমী)'],
  valmiki: ['महर्षि वाल्मीकि जयंती', 'Maharishi Valmiki Jayanti', "Maharishi Valmiki's Birthday", 'মহর্ষি বাল্মীকি জয়ন্তী'],
  karwa: ['करवा चौथ', 'Karwa Chauth', 'Karaka Chaturthi (Karwa Chauth)', 'করওয়া চৌথ'],
  naraka: ['नरक चतुर्दशी (छोटी दिवाली)', 'Naraka Chaturdashi (Chhoti Diwali)', 'Naraka Chaturdashi', 'নরক চতুর্দশী (ভূত চতুর্দশী)'],
  govardhan: ['गोवर्धन पूजा', 'Govardhan Puja', 'Govardhan Puja', 'গোবর্ধন পূজা'],
  bhaidooj: ['भाई दूज', 'Bhai Dooj', 'Bhai Duj', 'ভাইফোঁটা (ভাই দুজ)'],
  chhath: ['छठ पूजा (सूर्य षष्ठी)', 'Chhath Puja (Surya Shashthi)', 'Chhath Puja (Surya Shashthi)', 'ছট পূজা (সূর্য ষষ্ঠী)'],
  tegbahadur: ['गुरु तेग बहादुर शहीदी दिवस', 'Guru Tegh Bahadur Shaheedi Diwas', "Guru Teg Bahadur's Martyrdom Day", 'গুরু তেগ বাহাদুর শহিদ দিবস'],
  hazratali: ['हज़रत अली का जन्मदिन', 'Hazrat Ali ka Janmdin', "Hazrat Ali's Birthday", 'হযরত আলীর জন্মদিন'],
  xmaseve: ['क्रिसमस ईव', 'Christmas Eve', 'Christmas Eve', 'ক্রিসমাস ইভ'],
  extradussehra: ['दशहरा का एक और दिन', 'Dussehra ka ek aur din', 'An additional day for Dussehra', 'দশেরার আরও একটি দিন'],
  pongal: ['पोंगल', 'Pongal', 'Pongal', 'পোঙ্গল'],
  regional: ['विशु / वैसाखी / बहाग बिहू / उगादि / गुड़ी पड़वा / पहला नवरात्र / नवरोज़ / छठ पूजा / करवा चौथ (इनमें से एक)', 'Vishu / Vaisakhi / Bahag Bihu / Ugadi / Gudi Padwa / Pehla Navratra / Navroz / Chhath / Karwa Chauth (inmein se ek)', 'Vishu / Vaisakhi / Bahag Bihu / Ugadi / Gudi Padava / 1st Navratra / Navroz / Chhath Puja / Karva Chauth (one of these)', 'বিষু / বৈশাখী / বহাগ বিহু / উগাদি / গুড়ি পাড়োয়া / নবরাত্রি / নওরোজ / ছট / করওয়া চৌথ (এর একটি)'],
};
const NI = { hi: 0, hinglish: 1, en: 2, bn: 3 };
const nm = (code, k) => N[k][NI[code]];

const U = {
  hi: {
    nav: (y) => `छुट्टियाँ ${y}`,
    title: (y) => `छुट्टियों की लिस्ट ${y} — सरकारी (गजेटेड, RH) और प्राइवेट नौकरी, लॉन्ग वीकेंड | NextGrade`,
    desc: (y, n) => `${y} की सरकारी छुट्टियाँ: ${n} गजेटेड और रिस्ट्रिक्टेड (RH) छुट्टियों की पूरी लिस्ट तारीख़ और दिन के साथ (DoPT), दिल्ली के बाहर के दफ़्तर, प्राइवेट नौकरी की छुट्टियाँ और ${y} के लॉन्ग वीकेंड।`,
    h1: (y) => `🗓️ छुट्टियाँ ${y} — सरकारी और प्राइवेट नौकरी वालों के लिए`,
    lead: (y) => `केंद्र सरकार (DoPT) की ${y} की पूरी लिस्ट, रिस्ट्रिक्टेड छुट्टियाँ, और कौन-सी छुट्टी लेकर लंबा वीकेंड बनता है — एक पेज पर।`,
    badges: ['✓ DoPT की सरकारी लिस्ट', '✓ लॉन्ग वीकेंड', '✓ प्राइवेट नौकरी', '✓ प्रिंट करें'],
    tiles: { gaz: 'गजेटेड', rh: 'रिस्ट्रिक्टेड (RH)', long: 'लॉन्ग वीकेंड', out: 'दिल्ली के बाहर', pvt: 'प्राइवेट नौकरी', bank: 'बैंक', faq: 'सवाल-जवाब' },
    next: 'अगली सरकारी छुट्टी', left: (n) => (n === 0 ? 'आज है' : n === 1 ? 'कल है' : `${n} दिन बाकी`),
    gazH: (y, n) => `🏛️ गजेटेड छुट्टियाँ ${y} (${n})`,
    gazP: (n, w) => `ये ${n} छुट्टियाँ दिल्ली / नई दिल्ली के केंद्र सरकार के सभी दफ़्तरों में होती हैं। इनमें से ${w} छुट्टियाँ शनिवार या रविवार को पड़ रही हैं — इनके बदले कोई और छुट्टी नहीं मिलती।`,
    cols: ['#', 'छुट्टी', 'तारीख़', 'दिन'], wkend: 'वीकेंड',
    rhH: (y, n) => `📝 रिस्ट्रिक्टेड छुट्टियाँ (RH) ${y} (${n})`,
    rhP: 'इस लिस्ट में से हर कर्मचारी अपनी पसंद की कोई 2 छुट्टियाँ ले सकता है (Restricted Holiday)। बाक़ी दिन दफ़्तर खुला रहता है।',
    longH: (y) => `🏖️ लॉन्ग वीकेंड ${y}`,
    longP: 'शनिवार-रविवार की छुट्टी मानकर (5 दिन का हफ़्ता, जैसे केंद्र सरकार के दफ़्तर)। "छुट्टी लें" वाले दिन आप अपनी छुट्टी (EL/CL) या RH से भर सकते हैं।',
    days: (n) => `${n} दिन`, upTo: (n) => `${n} दिन तक की छुट्टी`, noLeave: 'कोई छुट्टी नहीं लेनी', takeLeave: (n, list) => `${n} छुट्टी लें: ${list}`,
    outH: '🗺️ दिल्ली के बाहर केंद्र सरकार के दफ़्तर',
    outP: 'दिल्ली के बाहर के दफ़्तरों में ये 14 छुट्टियाँ हर जगह पक्की हैं। बाक़ी 3 छुट्टियाँ हर राज्य की राजधानी में केंद्र सरकार कर्मचारी कल्याण समन्वय समिति (CGEWCC) नीचे की 12 में से चुनती है — इसलिए आपके शहर की लिस्ट अपने दफ़्तर से देखें।',
    outC: '14 पक्की छुट्टियाँ', outO: '12 में से 3 चुनी जाती हैं',
    pvtH: '💼 प्राइवेट नौकरी वालों की छुट्टियाँ',
    pvt: [
      'प्राइवेट कंपनियों के लिए पूरे देश की कोई एक सरकारी लिस्ट नहीं है। छुट्टियाँ राज्य के क़ानून (दुकान और प्रतिष्ठान / राष्ट्रीय और त्योहार अवकाश वाले क़ानून) और कंपनी की अपनी पॉलिसी से तय होती हैं।',
      'ज़्यादातर राज्यों में तीन राष्ट्रीय छुट्टियाँ — 26 जनवरी, 15 अगस्त और 2 अक्टूबर — देनी होती हैं; उस दिन काम कराने पर आम तौर पर दोगुना पैसा या बदले में छुट्टी मिलती है। बाक़ी त्योहारों की छुट्टियाँ कंपनी साल की शुरुआत में बताती है, अक्सर कुल 8 से 12 दिन।',
      'ज़्यादातर कंपनियाँ इन्हीं में से चुनती हैं: नया साल, होली, ईद, दिवाली (और अगला दिन), दशहरा, रक्षा बंधन, क्रिसमस, और राज्य का बड़ा त्योहार (पोंगल, ओणम, दुर्गा पूजा, छठ, बिहू…)। आपकी कंपनी की लिस्ट ही आख़िरी मानी जाएगी — HR से ज़रूर पूछें।',
    ],
    pvtList: 'प्राइवेट कंपनियों में आम तौर पर मिलने वाली छुट्टियाँ',
    bankH: '🏦 बैंक की छुट्टियाँ',
    bank: 'बैंक केंद्र सरकार की इस लिस्ट से नहीं चलते। उनकी छुट्टियाँ हर राज्य के लिए अलग होती हैं (RBI और राज्य सरकार की लिस्ट), और हर महीने का दूसरा और चौथा शनिवार और सभी रविवार बैंक बंद रहते हैं। बैंक जाने से पहले अपनी शाखा या बैंक की वेबसाइट पर देख लें।',
    faqH: 'अक्सर पूछे जाने वाले सवाल',
    faq: (y, n, r, w, holi, holika) => [
      [`${y} में कितनी सरकारी छुट्टियाँ हैं?`, `दिल्ली / नई दिल्ली के केंद्र सरकार के दफ़्तरों में ${n} गजेटेड छुट्टियाँ हैं और ${r} रिस्ट्रिक्टेड छुट्टियों में से कोई 2 ली जा सकती हैं। दिल्ली के बाहर 14 पक्की और 3 राज्य के हिसाब से चुनी गई छुट्टियाँ होती हैं।`],
      ['रिस्ट्रिक्टेड छुट्टी (RH) क्या होती है?', 'RH की लिस्ट में से कर्मचारी अपनी पसंद की 2 छुट्टियाँ ले सकता है — जैसे करवा चौथ, रक्षा बंधन या छठ। उस दिन दफ़्तर खुला रहता है, सिर्फ़ RH लेने वाला कर्मचारी छुट्टी पर होता है।'],
      [`होली ${y} की सरकारी छुट्टी कब है?`, `सरकारी लिस्ट में होली की छुट्टी ${holi} को है, और होलिका दहन ${holika} को रिस्ट्रिक्टेड छुट्टी है। कई पंचांग रंग वाली होली की तारीख़ एक दिन पहले बताते हैं — दफ़्तर की छुट्टी सरकारी लिस्ट वाली तारीख़ पर होगी।`],
      ['अगर छुट्टी रविवार को पड़े तो क्या बदले में छुट्टी मिलती है?', `नहीं। सरकारी आदेश के अनुसार त्योहार की छुट्टी शनिवार/रविवार को पड़ने पर कोई बदले की छुट्टी नहीं मिलती। ${y} में ${w} गजेटेड छुट्टियाँ वीकेंड पर पड़ रही हैं।`],
      ['ईद और मुहर्रम की तारीख़ बदल सकती है?', 'हाँ। ईद-उल-फ़ित्र, बकरीद, मुहर्रम और मिलाद-उन-नबी की तारीख़ चाँद दिखने पर बदल सकती है। ऐसा होने पर सरकार कम समय में भी (TV, रेडियो, अख़बार से) नई तारीख़ बता देती है।'],
      ['प्राइवेट कंपनी में कितनी छुट्टियाँ मिलती हैं?', 'यह राज्य के क़ानून और कंपनी पर निर्भर है। ज़्यादातर जगह 26 जनवरी, 15 अगस्त और 2 अक्टूबर की छुट्टी मिलती है और कुल मिलाकर 8–12 त्योहार की छुट्टियाँ। अपनी कंपनी की HR लिस्ट देखें।'],
    ],
    src: (no, d) => `स्रोत: कार्मिक और प्रशिक्षण विभाग (DoPT) का कार्यालय ज्ञापन ${no}, दिनांक ${d}। तारीख़ें दफ़्तर की छुट्टी की हैं; त्योहार की पंचांग वाली तारीख़ कहीं-कहीं एक दिन अलग हो सकती है।`,
    print: '🖨️ प्रिंट करें', seeAlso: 'ये भी देखें', fest: 'त्योहार की तारीख़ें', cal: 'कैलेंडर', cd: 'कितने दिन बाकी', salary: 'सैलरी कैलकुलेटर', pay8: '8वाँ वेतन आयोग',
  },
  hinglish: {
    nav: (y) => `Chhuttiyan ${y}`,
    title: (y) => `Holiday List ${y} — Sarkari Chhutti (Gazetted, RH), Private Job aur Long Weekend | NextGrade`,
    desc: (y, n) => `${y} ki sarkari chhuttiyan: ${n} gazetted aur restricted (RH) chhuttiyon ki poori list tareekh aur din ke saath (DoPT), Delhi ke bahar ke daftar, private job ki chhuttiyan aur ${y} ke long weekend.`,
    h1: (y) => `🗓️ Chhuttiyan ${y} — sarkari aur private naukri walon ke liye`,
    lead: (y) => `Kendra sarkar (DoPT) ki ${y} ki poori list, restricted chhuttiyan, aur kaun si chhutti lekar lamba weekend banta hai — ek page par.`,
    badges: ['✓ DoPT ki sarkari list', '✓ Long weekend', '✓ Private job', '✓ Print karo'],
    tiles: { gaz: 'Gazetted', rh: 'Restricted (RH)', long: 'Long weekend', out: 'Delhi ke bahar', pvt: 'Private job', bank: 'Bank', faq: 'Sawaal-jawaab' },
    next: 'Agli sarkari chhutti', left: (n) => (n === 0 ? 'Aaj hai' : n === 1 ? 'Kal hai' : `${n} din baaki`),
    gazH: (y, n) => `🏛️ Gazetted chhuttiyan ${y} (${n})`,
    gazP: (n, w) => `Ye ${n} chhuttiyan Delhi / New Delhi ke kendra sarkar ke sabhi daftaron mein hoti hain. Inmein se ${w} chhuttiyan Shanivaar ya Ravivaar ko pad rahi hain — inke badle koi aur chhutti nahi milti.`,
    cols: ['#', 'Chhutti', 'Tareekh', 'Din'], wkend: 'Weekend',
    rhH: (y, n) => `📝 Restricted chhuttiyan (RH) ${y} (${n})`,
    rhP: 'Is list mein se har karmchari apni pasand ki koi 2 chhuttiyan le sakta hai (Restricted Holiday). Baaki din daftar khula rehta hai.',
    longH: (y) => `🏖️ Long weekend ${y}`,
    longP: 'Shanivaar-Ravivaar ki chhutti maan kar (5 din ka hafta, jaise kendra sarkar ke daftar). "Chhutti lo" wale din aap apni leave (EL/CL) ya RH se bhar sakte ho.',
    days: (n) => `${n} din`, upTo: (n) => `${n} din tak ki chhutti`, noLeave: 'Koi leave nahi leni', takeLeave: (n, list) => `${n} leave lo: ${list}`,
    outH: '🗺️ Delhi ke bahar kendra sarkar ke daftar',
    outP: 'Delhi ke bahar ke daftaron mein ye 14 chhuttiyan har jagah pakki hain. Baaki 3 chhuttiyan har rajya ki rajdhani mein Central Government Employees Welfare Coordination Committee (CGEWCC) neeche ki 12 mein se chunti hai — isliye apne sheher ki list apne daftar se dekhein.',
    outC: '14 pakki chhuttiyan', outO: '12 mein se 3 chuni jaati hain',
    pvtH: '💼 Private naukri walon ki chhuttiyan',
    pvt: [
      'Private companies ke liye poore desh ki koi ek sarkari list nahi hai. Chhuttiyan rajya ke kanoon (Shops & Establishments / National and Festival Holidays wale kanoon) aur company ki apni policy se tay hoti hain.',
      'Zyadatar rajyon mein teen national chhuttiyan — 26 January, 15 August aur 2 October — deni hoti hain; us din kaam karwane par aam taur par double paisa ya badle mein chhutti milti hai. Baaki tyohaar ki chhuttiyan company saal ki shuruaat mein batati hai, aksar kul 8 se 12 din.',
      'Zyadatar companies inhi mein se chunti hain: New Year, Holi, Eid, Diwali (aur agla din), Dussehra, Raksha Bandhan, Christmas, aur rajya ka bada tyohaar (Pongal, Onam, Durga Puja, Chhath, Bihu…). Aapki company ki list hi final hai — HR se zaroor poochhein.',
    ],
    pvtList: 'Private companies mein aam taur par milne wali chhuttiyan',
    bankH: '🏦 Bank ki chhuttiyan',
    bank: 'Bank kendra sarkar ki is list se nahi chalte. Unki chhuttiyan har rajya ke liye alag hoti hain (RBI aur rajya sarkar ki list), aur har mahine ka doosra aur chautha Shanivaar aur sabhi Ravivaar bank band rehte hain. Bank jaane se pehle apni branch ya bank ki website par dekh lein.',
    faqH: 'Aksar poochhe jaane wale sawaal',
    faq: (y, n, r, w, holi, holika) => [
      [`${y} mein kitni sarkari chhuttiyan hain?`, `Delhi / New Delhi ke kendra sarkar ke daftaron mein ${n} gazetted chhuttiyan hain aur ${r} restricted chhuttiyon mein se koi 2 li ja sakti hain. Delhi ke bahar 14 pakki aur 3 rajya ke hisaab se chuni gayi chhuttiyan hoti hain.`],
      ['Restricted holiday (RH) kya hoti hai?', 'RH ki list mein se karmchari apni pasand ki 2 chhuttiyan le sakta hai — jaise Karwa Chauth, Raksha Bandhan ya Chhath. Us din daftar khula rehta hai, sirf RH lene wala karmchari chhutti par hota hai.'],
      [`Holi ${y} ki sarkari chhutti kab hai?`, `Sarkari list mein Holi ki chhutti ${holi} ko hai, aur Holika Dahan ${holika} ko restricted chhutti hai. Kai panchang rang wali Holi ki tareekh ek din pehle batate hain — daftar ki chhutti sarkari list wali tareekh par hogi.`],
      ['Agar chhutti Ravivaar ko pade to kya badle mein chhutti milti hai?', `Nahi. Sarkari order ke hisaab se tyohaar ki chhutti Shanivaar/Ravivaar ko padne par koi badle ki chhutti nahi milti. ${y} mein ${w} gazetted chhuttiyan weekend par pad rahi hain.`],
      ['Eid aur Muharram ki tareekh badal sakti hai?', 'Haan. Eid-ul-Fitr, Bakrid, Muharram aur Milad-un-Nabi ki tareekh chaand dikhne par badal sakti hai. Aisa hone par sarkar kam samay mein bhi (TV, radio, akhbaar se) nayi tareekh bata deti hai.'],
      ['Private company mein kitni chhuttiyan milti hain?', 'Yeh rajya ke kanoon aur company par nirbhar hai. Zyadatar jagah 26 January, 15 August aur 2 October ki chhutti milti hai aur kul milakar 8–12 tyohaar ki chhuttiyan. Apni company ki HR list dekhein.'],
    ],
    src: (no, d) => `Source: Department of Personnel and Training (DoPT) ka Office Memorandum ${no}, dated ${d}. Tareekhein daftar ki chhutti ki hain; tyohaar ki panchang wali tareekh kahin-kahin ek din alag ho sakti hai.`,
    print: '🖨️ Print karo', seeAlso: 'Yeh bhi dekhein', fest: 'Tyohaar ki tareekhein', cal: 'Calendar', cd: 'Kitne din baaki', salary: 'Salary calculator', pay8: '8th Pay Commission',
  },
  en: {
    nav: (y) => `Holidays ${y}`,
    title: (y) => `Holiday List ${y} India — Central Govt Gazetted & Restricted Holidays, Private Jobs, Long Weekends | NextGrade`,
    desc: (y, n) => `India holiday list ${y}: all ${n} gazetted and the restricted (RH) holidays of the central government (DoPT) with date and day, offices outside Delhi, private-sector holidays and the long weekends of ${y}.`,
    h1: (y) => `🗓️ Holidays ${y} — for government and private jobs`,
    lead: (y) => `The central government (DoPT) list for ${y}, the restricted holidays, and which leave days turn into a long weekend — on one page.`,
    badges: ['✓ Official DoPT list', '✓ Long weekends', '✓ Private jobs', '✓ Printable'],
    tiles: { gaz: 'Gazetted', rh: 'Restricted (RH)', long: 'Long weekends', out: 'Outside Delhi', pvt: 'Private jobs', bank: 'Banks', faq: 'FAQ' },
    next: 'Next government holiday', left: (n) => (n === 0 ? 'Today' : n === 1 ? 'Tomorrow' : `${n} days to go`),
    gazH: (y, n) => `🏛️ Gazetted holidays ${y} (${n})`,
    gazP: (n, w) => `These ${n} holidays are observed in all central government offices in Delhi / New Delhi. ${w} of them fall on a Saturday or Sunday — no substitute holiday is given for those.`,
    cols: ['#', 'Holiday', 'Date', 'Day'], wkend: 'Weekend',
    rhH: (y, n) => `📝 Restricted holidays (RH) ${y} (${n})`,
    rhP: 'From this list every employee may take any 2 holidays of their choice (Restricted Holiday). On the other days the office stays open.',
    longH: (y) => `🏖️ Long weekends ${y}`,
    longP: 'Assuming Saturday and Sunday off (5-day week, as in central government offices). The "take leave" days can be covered with your own leave (EL/CL) or an RH.',
    days: (n) => `${n} days`, upTo: (n) => `up to ${n} days off`, noLeave: 'No leave needed', takeLeave: (n, list) => `Take ${n} day${n > 1 ? 's' : ''} off: ${list}`,
    outH: '🗺️ Central government offices outside Delhi',
    outP: 'Offices outside Delhi observe these 14 holidays everywhere. The remaining 3 are chosen from the 12 below by the Central Government Employees Welfare Coordination Committee (CGEWCC) in each State capital — so check your city’s list with your office.',
    outC: '14 compulsory holidays', outO: '3 chosen from these 12',
    pvtH: '💼 Holidays in private jobs',
    pvt: [
      'There is no single national list for private companies. Holidays are set by state law (Shops & Establishments and National and Festival Holidays Acts) and by each company’s own policy.',
      'Most states require three national holidays — 26 January, 15 August and 2 October; working on those days usually means double pay or a compensatory day off. The festival holidays are announced by the company at the start of the year, commonly 8 to 12 days in all.',
      'Companies usually pick from: New Year, Holi, Eid, Diwali (and the next day), Dussehra, Raksha Bandhan, Christmas and the state’s main festival (Pongal, Onam, Durga Puja, Chhath, Bihu…). Your company’s own list is what counts — ask HR.',
    ],
    pvtList: 'Holidays most private companies give',
    bankH: '🏦 Bank holidays',
    bank: 'Banks do not follow this central government list. Their holidays differ by state (RBI and state government lists), and banks are closed on the second and fourth Saturday of every month and on all Sundays. Check with your branch or bank website before you go.',
    faqH: 'Frequently asked questions',
    faq: (y, n, r, w, holi, holika) => [
      [`How many government holidays are there in ${y}?`, `Central government offices in Delhi / New Delhi have ${n} gazetted holidays, and employees may take any 2 of the ${r} restricted holidays. Offices outside Delhi have 14 compulsory holidays plus 3 chosen for each state.`],
      ['What is a restricted holiday (RH)?', 'An employee may pick any 2 days from the RH list — for example Karwa Chauth, Raksha Bandhan or Chhath. The office stays open that day; only the employee who takes the RH is off.'],
      [`When is the Holi government holiday in ${y}?`, `The government list has the Holi holiday on ${holi}, and Holika Dahan on ${holika} as a restricted holiday. Several panchangs give the day of colours one day earlier — offices close on the date in the government list.`],
      ['If a holiday falls on a Sunday, is a substitute holiday given?', `No. Under the government order no substitute holiday is given when a festival holiday falls on a Saturday or Sunday. In ${y}, ${w} gazetted holidays fall on a weekend.`],
      ['Can the dates of Eid and Muharram change?', 'Yes. The dates of Id-ul-Fitr, Bakrid, Muharram and Milad-un-Nabi depend on the sighting of the moon. If they change, the government announces the new date even at short notice (TV, radio, newspapers).'],
      ['How many holidays do private companies give?', 'It depends on state law and the company. Most give 26 January, 15 August and 2 October, and about 8–12 festival holidays in all. Check your company’s HR list.'],
    ],
    src: (no, d) => `Source: Department of Personnel and Training (DoPT) Office Memorandum ${no} dated ${d}. Dates are office holiday dates; the panchang date of a festival can differ by a day in places.`,
    print: '🖨️ Print', seeAlso: 'See also', fest: 'Festival dates', cal: 'Calendar', cd: 'Days to go', salary: 'Salary calculator', pay8: '8th Pay Commission',
  },
  bn: {
    nav: (y) => `ছুটি ${y}`,
    title: (y) => `ছুটির তালিকা ${y} — সরকারি (গেজেটেড, RH) ও প্রাইভেট চাকরি, লং উইকএন্ড | NextGrade`,
    desc: (y, n) => `${y} সালের সরকারি ছুটি: ${n}টি গেজেটেড আর রেস্ট্রিক্টেড (RH) ছুটির পুরো তালিকা তারিখ ও বারসহ (DoPT), দিল্লির বাইরের অফিস, প্রাইভেট চাকরির ছুটি আর ${y}-এর লং উইকএন্ড।`,
    h1: (y) => `🗓️ ছুটি ${y} — সরকারি ও প্রাইভেট চাকরির জন্য`,
    lead: (y) => `কেন্দ্রীয় সরকারের (DoPT) ${y} সালের পুরো তালিকা, রেস্ট্রিক্টেড ছুটি, আর কোন ছুটি নিলে লম্বা উইকএন্ড হয় — এক পাতায়।`,
    badges: ['✓ DoPT-র সরকারি তালিকা', '✓ লং উইকএন্ড', '✓ প্রাইভেট চাকরি', '✓ প্রিন্ট করুন'],
    tiles: { gaz: 'গেজেটেড', rh: 'রেস্ট্রিক্টেড (RH)', long: 'লং উইকএন্ড', out: 'দিল্লির বাইরে', pvt: 'প্রাইভেট চাকরি', bank: 'ব্যাংক', faq: 'প্রশ্নোত্তর' },
    next: 'পরের সরকারি ছুটি', left: (n) => (n === 0 ? 'আজ' : n === 1 ? 'আগামীকাল' : `আর ${n} দিন`),
    gazH: (y, n) => `🏛️ গেজেটেড ছুটি ${y} (${n})`,
    gazP: (n, w) => `এই ${n}টি ছুটি দিল্লি / নয়াদিল্লির সব কেন্দ্রীয় সরকারি অফিসে। এর মধ্যে ${w}টি শনিবার বা রবিবারে পড়ছে — তার বদলে অন্য ছুটি দেওয়া হয় না।`,
    cols: ['#', 'ছুটি', 'তারিখ', 'বার'], wkend: 'উইকএন্ড',
    rhH: (y, n) => `📝 রেস্ট্রিক্টেড ছুটি (RH) ${y} (${n})`,
    rhP: 'এই তালিকা থেকে প্রত্যেক কর্মী নিজের পছন্দমতো যেকোনো ২টি ছুটি নিতে পারেন (Restricted Holiday)। বাকি দিনে অফিস খোলা থাকে।',
    longH: (y) => `🏖️ লং উইকএন্ড ${y}`,
    longP: 'শনি-রবি ছুটি ধরে (৫ দিনের সপ্তাহ, যেমন কেন্দ্রীয় সরকারি অফিসে)। "ছুটি নিন" দিনগুলো নিজের লিভ (EL/CL) বা RH দিয়ে ভরানো যায়।',
    days: (n) => `${n} দিন`, upTo: (n) => `${n} দিন পর্যন্ত ছুটি`, noLeave: 'কোনো লিভ লাগবে না', takeLeave: (n, list) => `${n} দিন লিভ নিন: ${list}`,
    outH: '🗺️ দিল্লির বাইরের কেন্দ্রীয় সরকারি অফিস',
    outP: 'দিল্লির বাইরের অফিসে এই ১৪টি ছুটি সব জায়গায় বাধ্যতামূলক। বাকি ৩টি প্রতিটি রাজ্যের রাজধানীতে কেন্দ্রীয় সরকারি কর্মচারী কল্যাণ সমন্বয় কমিটি (CGEWCC) নিচের ১২টি থেকে বেছে নেয় — তাই নিজের শহরের তালিকা অফিসে দেখে নিন।',
    outC: '১৪টি বাধ্যতামূলক ছুটি', outO: 'এই ১২টি থেকে ৩টি বাছা হয়',
    pvtH: '💼 প্রাইভেট চাকরির ছুটি',
    pvt: [
      'প্রাইভেট কোম্পানির জন্য সারা দেশের কোনো একটি সরকারি তালিকা নেই। ছুটি ঠিক হয় রাজ্যের আইন (দোকান ও প্রতিষ্ঠান / জাতীয় ও উৎসব ছুটির আইন) আর কোম্পানির নিজের নীতিতে।',
      'বেশিরভাগ রাজ্যে তিনটি জাতীয় ছুটি — ২৬ জানুয়ারি, ১৫ আগস্ট আর ২ অক্টোবর — দিতে হয়; সেদিন কাজ করালে সাধারণত দ্বিগুণ মজুরি বা বদলি ছুটি মেলে। বাকি উৎসবের ছুটি কোম্পানি বছরের শুরুতে জানায়, সাধারণত মোট ৮ থেকে ১২ দিন।',
      'বেশিরভাগ কোম্পানি এগুলো থেকেই বাছে: নববর্ষ, হোলি, ঈদ, দীপাবলি (আর পরের দিন), দশেরা / দুর্গাপুজো, রাখী, বড়দিন আর রাজ্যের বড় উৎসব (পোঙ্গল, ওনাম, ছট, বিহু…)। আপনার কোম্পানির তালিকাই শেষ কথা — HR-কে জিজ্ঞেস করুন।',
    ],
    pvtList: 'প্রাইভেট কোম্পানিতে সাধারণত যে ছুটিগুলো মেলে',
    bankH: '🏦 ব্যাংকের ছুটি',
    bank: 'ব্যাংক কেন্দ্রীয় সরকারের এই তালিকা মানে না। তাদের ছুটি রাজ্যভেদে আলাদা (RBI আর রাজ্য সরকারের তালিকা), আর প্রতি মাসের দ্বিতীয় ও চতুর্থ শনিবার এবং সব রবিবার ব্যাংক বন্ধ থাকে। যাওয়ার আগে নিজের শাখা বা ব্যাংকের ওয়েবসাইটে দেখে নিন।',
    faqH: 'প্রায়ই জিজ্ঞেস করা প্রশ্ন',
    faq: (y, n, r, w, holi, holika) => [
      [`${y} সালে কতগুলো সরকারি ছুটি?`, `দিল্লি / নয়াদিল্লির কেন্দ্রীয় সরকারি অফিসে ${n}টি গেজেটেড ছুটি, আর ${r}টি রেস্ট্রিক্টেড ছুটি থেকে যেকোনো ২টি নেওয়া যায়। দিল্লির বাইরে ১৪টি বাধ্যতামূলক আর রাজ্য অনুযায়ী বাছা ৩টি ছুটি।`],
      ['রেস্ট্রিক্টেড ছুটি (RH) কী?', 'RH তালিকা থেকে কর্মী নিজের পছন্দের ২টি দিন নিতে পারেন — যেমন করওয়া চৌথ, রাখী বা ছট। সেদিন অফিস খোলা থাকে, শুধু যিনি RH নিয়েছেন তিনি ছুটিতে।'],
      [`${y} সালে হোলির সরকারি ছুটি কবে?`, `সরকারি তালিকায় হোলির ছুটি ${holi}, আর হোলিকা দহন ${holika} রেস্ট্রিক্টেড ছুটি। কয়েকটি পঞ্জিকা রঙের হোলি এক দিন আগে দেখায় — অফিস বন্ধ থাকবে সরকারি তালিকার তারিখে।`],
      ['ছুটি রবিবারে পড়লে কি বদলি ছুটি মেলে?', `না। সরকারি আদেশ অনুযায়ী উৎসবের ছুটি শনিবার/রবিবারে পড়লে বদলি ছুটি দেওয়া হয় না। ${y} সালে ${w}টি গেজেটেড ছুটি উইকএন্ডে পড়ছে।`],
      ['ঈদ আর মহরমের তারিখ বদলাতে পারে?', 'হ্যাঁ। ঈদ-উল-ফিতর, বকরি ঈদ, মহরম আর মিলাদ-উন-নবীর তারিখ চাঁদ দেখার ওপর নির্ভর করে। বদলালে সরকার অল্প সময়ের নোটিশেও (টিভি, রেডিও, খবরের কাগজে) নতুন তারিখ জানায়।'],
      ['প্রাইভেট কোম্পানিতে কত ছুটি মেলে?', 'রাজ্যের আইন আর কোম্পানির ওপর নির্ভর করে। বেশিরভাগ জায়গায় ২৬ জানুয়ারি, ১৫ আগস্ট আর ২ অক্টোবর ছুটি, আর মোট ৮–১২টি উৎসবের ছুটি। কোম্পানির HR তালিকা দেখুন।'],
    ],
    src: (no, d) => `সূত্র: কর্মী ও প্রশিক্ষণ বিভাগের (DoPT) অফিস মেমোরান্ডাম ${no}, তারিখ ${d}। তারিখগুলো অফিস ছুটির; উৎসবের পঞ্জিকার তারিখ কোথাও এক দিন আলাদা হতে পারে।`,
    print: '🖨️ প্রিন্ট করুন', seeAlso: 'আরও দেখুন', fest: 'উৎসবের তারিখ', cal: 'ক্যালেন্ডার', cd: 'আর কত দিন', salary: 'স্যালারি ক্যালকুলেটর', pay8: 'অষ্টম বেতন কমিশন',
  },
};
const PVT_TYPICAL = ['newyear', 'republic', 'holi', 'idulfitr', 'independence', 'rakhi', 'gandhi', 'dussehra', 'diwali', 'govardhan', 'christmas'];

const addDays = (ymd, n) => new Date(Date.parse(`${ymd}T00:00:00Z`) + n * 864e5).toISOString().slice(0, 10);
const dow = (ymd) => new Date(`${ymd}T00:00:00Z`).getUTCDay();
const isWeekend = (ymd) => dow(ymd) === 0 || dow(ymd) === 6;

/** Long weekends: runs of off days (Sat, Sun, gazetted) joined across gaps of 1–2 working days, at most 3 leave
 * days in all; kept if worth it (0 leave ≥3 days, 1 → ≥4, 2 → ≥6, 3 → ≥9). Overlapping options are grouped
 * into one card: [{ start, end, options: [{ start, end, days, leave[] }] }]. */
const longWeekends = (y, gaz) => {
  const hol = new Set(gaz.map((g) => `${y}-${g[1]}`));
  const off = (d) => isWeekend(d) || hol.has(d);
  const runs = [];
  for (let d = `${y - 1}-12-25`; d <= `${y + 1}-01-07`; d = addDays(d, 1)) {
    if (!off(d)) continue;
    const last = runs[runs.length - 1];
    if (last && addDays(last.end, 1) === d) last.end = d; else runs.push({ start: d, end: d });
  }
  const hasHol = (a, b) => { for (let d = a; d <= b; d = addDays(d, 1)) if (hol.has(d)) return true; return false; };
  const len = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5) + 1;
  const blocks = [];
  for (let i = 0; i < runs.length; i++) {
    let leave = [];
    for (let j = i; j < runs.length; j++) {
      if (j > i) {
        const gap = [];
        for (let d = addDays(runs[j - 1].end, 1); d < runs[j].start; d = addDays(d, 1)) gap.push(d);
        if (gap.length > 2 || leave.length + gap.length > 3) break;
        leave = [...leave, ...gap];
      }
      const a = runs[i].start, b = runs[j].end, n = len(a, b);
      if (!hasHol(a, b) || !(a.startsWith(String(y)) || b.startsWith(String(y)))) continue;
      const need = [3, 4, 6, 9][leave.length];
      if (n >= need) blocks.push({ start: a, end: b, days: n, leave: [...leave] });
    }
  }
  const groups = [];
  for (const b of blocks.sort((p, q) => p.start.localeCompare(q.start))) {
    const g = groups.find((x) => b.start <= x.end && b.end >= x.start);
    if (g) { g.options.push(b); if (b.end > g.end) g.end = b.end; } else groups.push({ start: b.start, end: b.end, options: [b] });
  }
  // per group: one option per leave count (the longest), in order of leave
  groups.forEach((g) => { const by = {}; g.options.forEach((o) => { const k = o.leave.length; if (!by[k] || o.days > by[k].days) by[k] = o; }); g.options = Object.values(by).sort((p, q) => p.leave.length - q.leave.length); });
  return groups;
};

const YEARS = Object.keys(HOLIDAY_DATA).map(Number).sort();
/** The year whose list the menu should point to: the current one, or next year's once its list exists (from Oct). */
const holidayYear = (today) => { const y = +today.slice(0, 4), want = today.slice(5) >= '10-01' ? y + 1 : y; return YEARS.includes(want) ? want : YEARS.filter((x) => x <= want).pop() || YEARS[0]; };
const HOLIDAYS_NAV = Object.fromEntries(Object.entries(U).map(([k, v]) => [k, v.nav]));

export function buildHolidays(L, { page, write, P, esc, T, breadcrumbLd, today, festYear, calYear }) {
  const code = L.code, X = U[code];
  const css = `<style>.hl-t{width:100%;border-collapse:collapse}.hl-t td,.hl-t th{padding:9px 8px;text-align:left;border-bottom:1px solid var(--line);font-size:15px;vertical-align:top}.hl-t th{color:var(--muted);font-weight:600}.hl-t tr.we td{color:var(--muted)}.hl-t tr.nx td{background:var(--soft);font-weight:700}.hl-t .hl-d{white-space:nowrap}.hl-t .we-tag{display:table;margin-top:3px;font-size:12px;padding:1px 8px;border-radius:999px;background:var(--soft);color:var(--muted);white-space:nowrap}.hl-t a{color:inherit}.hl-sec{scroll-margin-top:80px}.tiles .tile i{font-style:normal;font-size:24px;display:grid;place-items:center}.hl-ol li{margin:4px 0}.hl-opt{margin:6px 0 0;padding-left:18px}.hl-opt li{margin:6px 0;line-height:1.45}.hl-opt small{color:var(--muted)}@media print{.hero-box .tiles,.site-search,.ad,.no-print,header,footer{display:none!important}}</style>`;
  for (const y of YEARS) {
    const D = HOLIDAY_DATA[y], path = `/holidays/${y}/`;
    const gaz = D.gazetted, rh = D.restricted, ymd = (md) => `${y}-${md}`;
    const wk = gaz.filter((g) => isWeekend(ymd(g[1]))).length;
    const nextG = gaz.find((g) => ymd(g[1]) >= today);
    const daysTo = nextG ? Math.round((Date.parse(ymd(nextG[1])) - Date.parse(today)) / 864e5) : null;
    const nameLink = (k, slug) => (slug ? `<a href="${P(L, `/festivals/${slug}/`)}">${esc(nm(code, k))}</a>` : esc(nm(code, k)));
    const table = (list, id) => `<div class="table-wrap"><table class="hl-t" id="${id}-t"><tr>${X.cols.map((c) => `<th>${esc(c)}</th>`).join('')}</tr>${list.map(([k, md, slug], i) => {
      const d = ymd(md), we = isWeekend(d);
      return `<tr class="${[we ? 'we' : '', id === 'gaz' && nextG && nextG[0] === k ? 'nx' : ''].join(' ').trim()}"><td>${i + 1}</td><td>${nameLink(k, slug)}</td><td class="hl-d">${esc(fmt(code, d).replace(/ \d{4}$/, ''))}</td><td>${esc(weekday(code, d))}${we ? `<span class="we-tag">${esc(X.wkend)}</span>` : ''}</td></tr>`;
    }).join('')}</table></div>`;
    const lw = longWeekends(y, gaz);
    const hName = (d) => { const g = gaz.filter((x) => ymd(x[1]) === d).map((x) => nm(code, x[0])); return g.join(', '); };
    const lwCards = lw.map((g) => {
      const hs = []; for (let d = g.start; d <= g.end; d = addDays(d, 1)) { const n = hName(d); if (n) hs.push(n); }
      const short = (d) => `${weekday(code, d)} ${fmt(code, d).replace(/ \d{4}$/, '')}`;
      const rhOn = (d) => { const r = rh.find((x) => ymd(x[1]) === d); return r ? ` (RH: ${nm(code, r[0])})` : ''; };
      const best = g.options[g.options.length - 1].days;
      const opts = g.options.map((o) => `<li><b>${esc(X.days(o.days))}</b> · ${esc(short(o.start))} – ${esc(short(o.end))}<br><small>${esc(o.leave.length ? X.takeLeave(o.leave.length, o.leave.map((d) => short(d) + rhOn(d)).join(', ')) : X.noLeave)}</small></li>`).join('');
      return `<div class="card"><span class="emoji" aria-hidden="true">${best >= 8 ? '🧳' : best >= 5 ? '🏖️' : '😌'}</span><span class="tag">${esc(X.upTo(best))}</span><h3>${esc(hs.join(' · '))}</h3><ul class="hl-opt">${opts}</ul></div>`;
    }).join('');
    const holiG = gaz.find((g) => g[0] === 'holi'), holikaR = rh.find((g) => g[0] === 'holika');
    const faq = X.faq(y, gaz.length, rh.length, wk, holiG ? `${fmt(code, ymd(holiG[1]))} (${weekday(code, ymd(holiG[1]))})` : '', holikaR ? `${fmt(code, ymd(holikaR[1]))}` : '');
    const tile = (href, emoji, cls, label) => `<a class="tile" href="${href}"><i class="${cls}" aria-hidden="true">${emoji}</i>${esc(label)}</a>`;
    const pill = (h, t) => `<a href="${P(L, h)}">${t}</a>`;
    write(L, path, page(L, {
      path, title: X.title(y), description: X.desc(y, gaz.length),
      jsonLd: [
        breadcrumbLd(L, [[T.nav.home, '/'], [X.nav(y), path]]),
        { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
        { '@context': 'https://schema.org', '@type': 'ItemList', name: X.gazH(y, gaz.length), itemListElement: gaz.map(([k, md], i) => ({ '@type': 'ListItem', position: i + 1, name: `${nm(code, k)} — ${fmt(code, ymd(md))}` })) },
      ],
      body: `${css}<div class="wrap">
<div class="hero-box"><section class="hero">
<ul class="hero-badges">${X.badges.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
<h1>${esc(X.h1(y))}</h1>
<p>${esc(X.lead(y))}</p>
${nextG ? `<div class="when-box"><p><b>${esc(X.next)}:</b> ${esc(nm(code, nextG[0]))} — ${esc(fmt(code, ymd(nextG[1])))}, ${esc(weekday(code, ymd(nextG[1])))} <span class="tag days-left" data-d="${ymd(nextG[1])}" data-t0="${esc(X.left(0))}" data-t1="${esc(X.left(1))}" data-tn="${esc(X.left(2).replace('2', '{n}'))}">⏳ ${esc(X.left(daysTo))}</span></p></div>` : ''}
<nav class="tiles" aria-label="${esc(X.nav(y))}">${tile('#gazetted', '🏛️', 'c-o', X.tiles.gaz)}${tile('#restricted', '📝', 'c-b', X.tiles.rh)}${tile('#long-weekends', '🏖️', 'c-g', X.tiles.long)}${tile('#outside-delhi', '🗺️', 'c-p', X.tiles.out)}${tile('#private', '💼', 'c-r', X.tiles.pvt)}${tile('#bank', '🏦', 'c-b', X.tiles.bank)}${tile('#faq', '❓', 'c-o', X.tiles.faq)}<a class="tile no-print" href="javascript:print()"><i class="c-g" aria-hidden="true">🖨️</i>${esc(X.print.replace(/^\S+\s/, ''))}</a></nav>
</section></div>
<section id="gazetted" class="hl-sec"><h2>${esc(X.gazH(y, gaz.length))}</h2><p>${esc(X.gazP(gaz.length, wk))}</p>${table(gaz, 'gaz')}</section>
<div class="ad" aria-hidden="true"></div>
<section id="restricted" class="hl-sec"><h2>${esc(X.rhH(y, rh.length))}</h2><p>${esc(X.rhP)}</p>${table(rh, 'rh')}</section>
<section id="long-weekends" class="hl-sec"><h2>${esc(X.longH(y))}</h2><p>${esc(X.longP)}</p><div class="grid">${lwCards}</div></section>
<div class="ad" aria-hidden="true"></div>
<section id="outside-delhi" class="hl-sec"><h2>${esc(X.outH)}</h2><p>${esc(X.outP)}</p>
<h3>${esc(X.outC)}</h3><div class="pills">${OUTSIDE_COMPULSORY.map((k) => `<span class="tag">${esc(nm(code, k))}</span>`).join(' ')}</div>
<h3>${esc(X.outO)}</h3><ol class="hl-ol">${OUTSIDE_OPTIONAL.map((k) => `<li>${esc(nm(code, k))}</li>`).join('')}</ol></section>
<section id="private" class="hl-sec"><h2>${esc(X.pvtH)}</h2>${X.pvt.map((t) => `<p>${esc(t)}</p>`).join('')}
<h3>${esc(X.pvtList)}</h3><div class="pills">${PVT_TYPICAL.map((k) => `<span class="tag">${esc(nm(code, k))}</span>`).join(' ')}</div></section>
<section id="bank" class="hl-sec"><h2>${esc(X.bankH)}</h2><p>${esc(X.bank)}</p></section>
<section id="faq" class="hl-sec"><h2>${esc(X.faqH)}</h2>${faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('')}</section>
<p class="note">${esc(X.src(D.om.no, fmt(code, D.om.date)))}</p>
<section class="no-print"><h2>${esc(X.seeAlso)}</h2><div class="pills">${pill(`/festivals/${festYear}/`, `🪔 ${esc(X.fest)} ${festYear}`)}${pill(`/calendar/${calYear}/`, `📅 ${esc(X.cal)} ${calYear}`)}${pill('/kitne-din-baaki/', `⏳ ${esc(X.cd)}`)}${pill('/calculator/salary/', `💼 ${esc(X.salary)}`)}${pill('/calculator/8th-pay-commission/', `🏛️ ${esc(X.pay8)}`)}</div></section>
</div>`,
    }));
  }
}

export { HOLIDAY_DATA, HOLIDAYS_NAV, holidayYear, longWeekends };
