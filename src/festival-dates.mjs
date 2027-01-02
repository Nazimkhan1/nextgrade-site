/**
 * Calendar dates for the festival pages ("Holi 2027 kab hai?") and the /festivals/2027/ list.
 * Lunar festivals move every year. The years nobody has typed in are worked out by src/panchang.mjs
 * (dynamic, 2 Dec 2026: today's year … three years ahead) and marked `auto`; a hand-checked date below always
 * wins over the computed one for the same festival day. Test: node scripts/test-panchang.mjs
 * Checked 18 Nov 2026 against several panchang sites (freepanchang, samvat, nakshtratak, vedicdisha,
 * drikpanchang, mypanchang). Where they differ, the note says so. Eid depends on the moon.
 */
import { computeDates, addDays } from './panchang.mjs';

const LIST_YEAR = '2027'; // the year shown on /festivals/<year>/

const DATES = {
  lohri: [{ d: '2027-01-13' }], // 13 Jan (also in listDesc for 2027): Drik Panchang (eve of the Sankranti transit day 14 Jan); fixed 28 Nov 2026
  'makar-sankranti': [{ d: '2027-01-15', note: 'msk' }],
  'vasant-panchami': [{ d: '2027-02-11' }],
  'maha-shivratri': [{ d: '2027-03-06' }],
  // 2 Jan 2027: Umm al-Qura 15 Shaban 1448 = 23 Jan 2027 (Gulf: the night of 22 Jan); South Asia by sighting, the night of
  // ~23 Jan (India holiday lists: 24 Jan). 1449: Umm al-Qura 15 Shaban = 12 Jan 2028 → South Asia night ~12 Jan. Date = the evening the night starts.
  'shab-e-barat': [{ d: '2027-01-23', approx: true, note: 'shab' }, { d: '2028-01-12', approx: true, note: 'shab' }],
  'eid-ul-fitr': [{ d: '2027-03-10', approx: true, note: 'moon' }],
  holi: [{ d: '2027-03-22', note: 'holi' }],
  'ram-navami': [{ d: '2027-04-15' }],
  'raksha-bandhan': [{ d: '2027-08-17' }],
  diwali: [{ d: '2027-10-29' }],
  'guru-nanak-jayanti': [{ d: '2026-11-24' }, { d: '2027-11-14' }],
  'chhath-puja': [{ d: '2027-11-04', note: 'chhath' }],
  'guru-gobind-singh-jayanti': [{ d: '2027-01-15', note: 'ggs' }],
  pongal: [{ d: '2027-01-15', note: 'pongal' }],
  baisakhi: [{ d: '2027-04-14' }],
  'eid-ul-adha': [{ d: '2027-05-17', approx: true, note: 'moon' }],
  janmashtami: [{ d: '2027-08-24', note: 'jan' }],
  'ganesh-chaturthi': [{ d: '2027-09-04' }],
  onam: [{ d: '2027-09-12', note: 'onam' }],
  navratri: [{ d: '2027-09-30', note: 'navr' }],
  dussehra: [{ d: '2027-10-09' }],
};

// Fixed-date festivals: dates made for last year … three years ahead, so they never run out (1 Dec 2026).
const FIXED_MD = { christmas: '12-25', 'new-year': '01-01', 'republic-day': '01-26' };
{
  const y0 = new Date().getUTCFullYear();
  for (const [slug, md] of Object.entries(FIXED_MD)) DATES[slug] = [y0 - 1, y0, y0 + 1, y0 + 2, y0 + 3].map((y) => ({ d: `${y}-${md}` }));
}
// Computed dates for the years not typed in above (an auto date within 60 days of a hand-checked one is the same
// festival day and is dropped). Year-specific notes are rebuilt from the computed dates (AUTO_NOTES).
const AUTO_NOTE = { 'eid-ul-fitr': 'moon', 'eid-ul-adha': 'moon', onam: 'onam', 'guru-gobind-singh-jayanti': 'ggsA', holi: 'holiA', pongal: 'pongalA', 'chhath-puja': 'chhathA', navratri: 'navrA' };
{
  const today = new Date(Date.now() + 5.5 * 36e5).toISOString().slice(0, 10), y0 = +today.slice(0, 4), near = (a, b) => Math.abs(Date.parse(a) - Date.parse(b)) < 60 * 864e5;
  for (const slug of Object.keys(DATES)) {
    if (FIXED_MD[slug]) continue;
    const auto = computeDates(slug, y0, y0 + 3);
    if (!auto) continue;
    for (const d of auto) {
      if (d < today || DATES[slug].some((x) => near(x.d, d))) continue; // only upcoming days
      const e = { d, auto: true };
      const n = AUTO_NOTE[slug];
      if (n) e.note = n;
      if (n === 'moon') e.approx = true;
      if (n === 'holiA') e.args = [addDays(d, -1)];
      if (n === 'pongalA') e.args = [addDays(d, -1)];
      if (n === 'chhathA') e.args = [addDays(d, -2), addDays(d, -1), d, addDays(d, 1)];
      if (n === 'navrA') { const dus = computeDates('dussehra', +d.slice(0, 4), +d.slice(0, 4)).find((x) => x > d); if (dus) e.args = [dus]; else delete e.note; }
      DATES[slug].push(e);
    }
    DATES[slug].sort((a, b) => a.d.localeCompare(b.d));
  }
}
/** Festivals whose last date is within `days` of today (only if the calculation has no date for them: the build warns). */
const datesRunningOut = (today, days = 90) => {
  const lim = new Date(Date.parse(`${today}T00:00:00Z`) + days * 864e5).toISOString().slice(0, 10);
  return Object.entries(DATES).filter(([slug, l]) => !FIXED_MD[slug] && l.map((x) => x.d).sort().pop() < lim).map(([slug, l]) => `${slug} (last ${l.map((x) => x.d).sort().pop()})`);
};

const WD = {
  hi: ['रविवार', 'सोमवार', 'मंगलवार', 'बुधवार', 'गुरुवार', 'शुक्रवार', 'शनिवार'],
  hinglish: ['Ravivaar', 'Somvaar', 'Mangalvaar', 'Budhvaar', 'Guruvaar', 'Shukravaar', 'Shanivaar'],
  en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  bn: ['রবিবার', 'সোমবার', 'মঙ্গলবার', 'বুধবার', 'বৃহস্পতিবার', 'শুক্রবার', 'শনিবার'],
};
const MO = {
  hi: ['जनवरी', 'फ़रवरी', 'मार्च', 'अप्रैल', 'मई', 'जून', 'जुलाई', 'अगस्त', 'सितंबर', 'अक्टूबर', 'नवंबर', 'दिसंबर'],
  hinglish: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  bn: ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'],
};

const S = {
  hi: {
    q: (n, y) => `${n} ${y} कब है?`, today: 'आज है! 🎉', tomorrow: 'कल है', left: (k) => `${k} दिन बाकी`, approx: 'अनुमानित',
    a: (n, date, wd) => `${n} ${date}, ${wd} को है।`, aApprox: (n, date, wd) => `${n} ${date}, ${wd} को होने की उम्मीद है।`,
    notes: { ggs: 'यह पंचांग (पौष शुक्ल सप्तमी) की तारीख़ है; नानकशाही कैलेंडर के अनुसार 5 जनवरी।', pongal: 'भोगी 14 जनवरी को; थाई पोंगल 15 जनवरी को।', jan: 'स्मार्त परंपरा में 24 अगस्त; इस्कॉन/वैष्णव परंपरा में 25 अगस्त।', onam: 'यह तिरुवोणम का दिन है; ओणम के 10 दिन इससे पहले से शुरू होते हैं।', navr: 'नवरात्रि का पहला दिन; दशहरा 9 अक्टूबर को।', moon: 'ईद चाँद दिखने पर होती है, इसलिए तारीख़ एक दिन आगे-पीछे हो सकती है।', shab: 'यह 14–15 शाबान के बीच की रात है, भारत-पाकिस्तान-बांग्लादेश के हिसाब से; सऊदी अरब और खाड़ी में आम तौर पर एक दिन पहले। चाँद दिखने पर तारीख़ एक दिन आगे-पीछे हो सकती है।', msk: 'ज़्यादातर पंचांग 15 जनवरी बताते हैं; कुछ पंचांग और कई राज्यों की छुट्टी सूची में 14 जनवरी है।', holi: 'होलिका दहन एक दिन पहले, 21 मार्च की शाम।', chhath: 'नहाय-खाय 2 नवंबर, खरना 3 नवंबर, संध्या अर्घ्य 4 नवंबर, उषा अर्घ्य 5 नवंबर।' },
    local: 'तिथि वाले त्योहारों में अपने शहर का पंचांग भी देख लें।',
    listTitle: (y) => `${y} के त्योहार — जनवरी से दिसंबर, तारीख़ के साथ पूरी सूची | NextGrade`, listH1: (y) => `📅 ${y} के त्योहार और तारीख़ें`,
    listDesc: (y) => `${String(y) === "2027" ? 'जनवरी 2027: लोहड़ी 13, मकर संक्रांति, पोंगल और गुरु गोबिंद सिंह जयंती 15 जनवरी। ' : ''}${y} में होली, ईद, रक्षा बंधन, दिवाली, छठ, गुरु नानक जयंती समेत बड़े त्योहार कब हैं — तारीख़, दिन और हर त्योहार की पूरी जानकारी।`,
    checked: 'तारीख़ें 28 नवंबर 2026 को जाँची गईं: हिंदू त्योहार द्रिक पंचांग (नई दिल्ली) से, सरकारी छुट्टियाँ केंद्र सरकार की 2027 की सूची से। ईद की तारीख़ चाँद पर निर्भर है।',
    listLead: (y) => `${y} के बड़े त्योहारों की तारीख़ें, महीने के हिसाब से। हर त्योहार पर क्लिक करके उसकी कहानी, महत्व और शुभकामनाएँ पढ़ें।`,
    titleY: (n, y) => `${n} ${y} कब है? तारीख़, महत्व और शुभकामनाएँ | NextGrade`,
    th: ['त्योहार', 'तारीख़', 'दिन'], listLink: (y) => `📅 ${y} के सारे त्योहार और तारीख़ें`,
  },
  hinglish: {
    q: (n, y) => `${n} ${y} kab hai?`, today: 'Aaj hai! 🎉', tomorrow: 'Kal hai', left: (k) => `${k} din baaki`, approx: 'anumaanit',
    a: (n, date, wd) => `${n} ${date}, ${wd} ko hai.`, aApprox: (n, date, wd) => `${n} ${date}, ${wd} ko hone ki ummeed hai.`,
    notes: { ggs: 'Yeh panchang (Paush Shukla Saptami) ki tareekh hai; Nanakshahi calendar ke hisaab se 5 January.', pongal: 'Bhogi 14 January ko; Thai Pongal 15 January ko.', jan: 'Smarta parampara mein 24 August; ISKCON/Vaishnav parampara mein 25 August.', onam: 'Yeh Thiruvonam ka din hai; Onam ke 10 din isse pehle se shuru hote hain.', navr: 'Navratri ka pehla din; Dussehra 9 October ko.', moon: 'Eid chaand dikhne par hoti hai, isliye tareekh ek din aage-peeche ho sakti hai.', shab: 'Yeh 14–15 Shaban ke beech ki raat hai, India-Pakistan-Bangladesh ke hisaab se; Saudi Arabia aur Gulf mein aam taur par ek din pehle. Chaand dikhne par tareekh ek din aage-peeche ho sakti hai.', msk: 'Zyadatar panchang 15 January batate hain; kuch panchang aur kai rajyon ki chhutti list mein 14 January hai.', holi: 'Holika Dahan ek din pehle, 21 March ki shaam.', chhath: 'Nahay-Khay 2 Nov, Kharna 3 Nov, Sandhya Arghya 4 Nov, Usha Arghya 5 Nov.' },
    local: 'Tithi wale tyohaaron mein apne shehar ka panchang bhi dekh lein.',
    listTitle: (y) => `${y} ke Tyohar — January se December, Tareekh ke saath List | NextGrade`, listH1: (y) => `📅 ${y} ke Tyohar aur Tareekhein`,
    listDesc: (y) => `${String(y) === "2027" ? 'January 2027: Lohri 13, Makar Sankranti, Pongal aur Guru Gobind Singh Jayanti 15 January. ' : ''}${y} mein Holi, Eid, Raksha Bandhan, Diwali, Chhath, Guru Nanak Jayanti samet bade tyohar kab hain — tareekh, din aur har tyohar ki poori jaankari.`,
    checked: 'Tareekhen 28 November 2026 ko jaanchi gayin: Hindu tyohaar Drik Panchang (New Delhi) se, sarkari chhuttiyan kendra sarkar ki 2027 ki list se. Eid ki tareekh chaand par nirbhar hai.',
    listLead: (y) => `${y} ke bade tyohaaron ki tareekhein, maheene ke hisaab se. Har tyohar par click karke uski kahani, mahatva aur wishes padhein.`,
    titleY: (n, y) => `${n} ${y} Kab Hai? Date, Mahatva aur Wishes | NextGrade`,
    th: ['Tyohar', 'Tareekh', 'Din'], listLink: (y) => `📅 ${y} ke saare tyohar aur tareekhein`,
  },
  en: {
    q: (n, y) => `When is ${n} ${y}?`, today: 'It is today! 🎉', tomorrow: 'Tomorrow', left: (k) => `${k} days to go`, approx: 'expected',
    a: (n, date, wd) => `${n} is on ${wd}, ${date}.`, aApprox: (n, date, wd) => `${n} is expected on ${wd}, ${date}.`,
    notes: { ggs: 'This is the panchang date (Paush Shukla Saptami); by the Nanakshahi calendar it is 5 January.', pongal: 'Bhogi is on 14 January; Thai Pongal on 15 January.', jan: 'Smarta tradition: 24 August; ISKCON/Vaishnava tradition: 25 August.', onam: 'This is Thiruvonam day; the ten days of Onam begin before it.', navr: 'This is the first day of Navratri; Dussehra is on 9 October.', moon: 'Eid depends on the sighting of the moon, so the date can move by a day.', shab: 'This is the night between 14 and 15 Shaban as expected in India, Pakistan and Bangladesh; in Saudi Arabia and the Gulf it is usually a day earlier. The moon sighting can move it by a day.', msk: 'Most panchangs give 15 January; some panchangs and several state holiday lists give 14 January.', holi: 'Holika Dahan is the evening before, 21 March.', chhath: 'Nahay-Khay 2 Nov, Kharna 3 Nov, Sandhya Arghya 4 Nov, Usha Arghya 5 Nov.' },
    local: 'For festivals that follow the tithi, also check your city\'s panchang.',
    listTitle: (y) => `Indian Festivals ${y} List with Dates — Month by Month | NextGrade`, listH1: (y) => `📅 Indian festivals in ${y}, with dates`,
    listDesc: (y) => `${String(y) === "2027" ? 'January 2027: Lohri on 13, Makar Sankranti, Pongal and Guru Gobind Singh Jayanti on 15 January. ' : ''}When are Holi, Eid, Raksha Bandhan, Diwali, Chhath, Guru Nanak Jayanti and other big festivals in ${y} — date, day and all about each festival.`,
    checked: 'Dates checked on 28 November 2026: Hindu festivals against Drik Panchang (New Delhi), public holidays against the central government list for 2027. Eid dates depend on the moon sighting.',
    listLead: (y) => `Dates of the major festivals in ${y}, month by month. Tap a festival to read its story, meaning and wishes.`,
    titleY: (n, y) => `${n} ${y}: Date, Countdown, Wishes and Meaning | NextGrade`,
    th: ['Festival', 'Date', 'Day'], listLink: (y) => `📅 All ${y} festivals and dates`,
  },
  bn: {
    q: (n, y) => `${n} ${y} কবে?`, today: 'আজই! 🎉', tomorrow: 'আগামীকাল', left: (k) => `আর ${k} দিন`, approx: 'আনুমানিক',
    a: (n, date, wd) => `${n} ${date}, ${wd}।`, aApprox: (n, date, wd) => `${n} ${date}, ${wd} হওয়ার কথা।`,
    notes: { ggs: 'এটা পঞ্জিকার (পৌষ শুক্লা সপ্তমী) তারিখ; নানকশাহী ক্যালেন্ডারে ৫ জানুয়ারি।', pongal: 'ভোগী ১৪ জানুয়ারি; থাই পোঙ্গল ১৫ জানুয়ারি।', jan: 'স্মার্ত মতে ২৪ আগস্ট; ইসকন/বৈষ্ণব মতে ২৫ আগস্ট।', onam: 'এটা তিরুবোনামের দিন; ওনামের দশ দিন এর আগে শুরু হয়।', navr: 'নবরাত্রির প্রথম দিন; দশেরা ৯ অক্টোবর।', moon: 'ঈদ চাঁদ দেখার ওপর নির্ভর করে, তাই তারিখ এক দিন এদিক-ওদিক হতে পারে।', shab: 'এটি ১৪–১৫ শাবানের মাঝের রাত, বাংলাদেশ-ভারত-পাকিস্তানের হিসাবে; সৌদি আরব আর উপসাগরীয় দেশে সাধারণত এক দিন আগে। চাঁদ দেখার ওপর তারিখ এক দিন এদিক-ওদিক হতে পারে।', msk: 'বেশিরভাগ পঞ্জিকা ১৫ জানুয়ারি বলে; কিছু পঞ্জিকা আর কয়েকটি রাজ্যের ছুটির তালিকায় ১৪ জানুয়ারি।', holi: 'হোলিকা দহন আগের দিন, ২১ মার্চ সন্ধ্যায়।', chhath: 'নহায়-খায় ২ নভেম্বর, খরনা ৩ নভেম্বর, সন্ধ্যা অর্ঘ্য ৪ নভেম্বর, ঊষা অর্ঘ্য ৫ নভেম্বর।' },
    local: 'তিথি অনুযায়ী উৎসবের জন্য নিজের শহরের পঞ্জিকাও দেখে নিন।',
    listTitle: (y) => `${y} সালের উৎসব — তারিখসহ পুরো তালিকা | NextGrade`, listH1: (y) => `📅 ${y} সালের উৎসব আর তারিখ`,
    listDesc: (y) => `${String(y) === "2027" ? 'জানুয়ারি 2027: লোহরি 13, মকর সংক্রান্তি, পোঙ্গল আর গুরু গোবিন্দ সিং জয়ন্তী 15 জানুয়ারি। ' : ''}${y} সালে হোলি, ঈদ, রাখী, দীপাবলি, ছট, গুরু নানক জয়ন্তী সহ বড় উৎসবগুলো কবে — তারিখ, বার আর প্রতিটি উৎসবের পুরো কথা।`,
    checked: 'তারিখগুলো ২৮ নভেম্বর ২০২৬-এ মিলিয়ে দেখা হয়েছে: হিন্দু উৎসব দৃক পঞ্চাঙ্গ (নয়াদিল্লি) থেকে, সরকারি ছুটি কেন্দ্রীয় সরকারের ২০২৭ সালের তালিকা থেকে। ঈদের তারিখ চাঁদ দেখার ওপর নির্ভর করে।',
    listLead: (y) => `${y} সালের বড় উৎসবের তারিখ, মাস অনুযায়ী। প্রতিটি উৎসবে ট্যাপ করে তার গল্প, মাহাত্ম্য আর শুভেচ্ছা পড়ুন।`,
    titleY: (n, y) => `${n} ${y} কবে? তারিখ, মাহাত্ম্য আর শুভেচ্ছা | NextGrade`,
    th: ['উৎসব', 'তারিখ', 'বার'], listLink: (y) => `📅 ${y} সালের সব উৎসব আর তারিখ`,
  },
};

const parse = (ymd) => new Date(`${ymd}T00:00:00Z`);
const fmt = (code, ymd) => { const d = parse(ymd); return code === 'en' ? `${d.getUTCDate()} ${MO.en[d.getUTCMonth()]} ${d.getUTCFullYear()}` : `${d.getUTCDate()} ${MO[code][d.getUTCMonth()]} ${d.getUTCFullYear()}`; };
const weekday = (code, ymd) => WD[code][parse(ymd).getUTCDay()];
const dayMonth = (code, ymd) => { const d = parse(ymd); return `${d.getUTCDate()} ${MO[code][d.getUTCMonth()]}`; };
// Notes for computed dates: same facts as the hand-written notes, with the dates filled in.
const AUTO_NOTES = {
  hi: { holiA: (a) => `होलिका दहन एक शाम पहले, ${a} को।`, pongalA: (a) => `भोगी ${a} को।`, chhathA: (a, b, c, d) => `नहाय-खाय ${a}, खरना ${b}, संध्या अर्घ्य ${c}, उषा अर्घ्य ${d}।`, navrA: (a) => `यह नवरात्रि का पहला दिन है; दशहरा ${a} को।`, ggsA: () => 'यह पंचांग (पौष शुक्ल सप्तमी) की तारीख़ है; नानकशाही कैलेंडर के अनुसार 5 जनवरी।' },
  hinglish: { holiA: (a) => `Holika Dahan ek shaam pehle, ${a} ko.`, pongalA: (a) => `Bhogi ${a} ko.`, chhathA: (a, b, c, d) => `Nahay-Khay ${a}, Kharna ${b}, Sandhya Arghya ${c}, Usha Arghya ${d}.`, navrA: (a) => `Yeh Navratri ka pehla din hai; Dussehra ${a} ko.`, ggsA: () => 'Yeh panchang (Paush Shukla Saptami) ki tareekh hai; Nanakshahi calendar ke hisaab se 5 January.' },
  en: { holiA: (a) => `Holika Dahan is the evening before, ${a}.`, pongalA: (a) => `Bhogi is on ${a}.`, chhathA: (a, b, c, d) => `Nahay-Khay ${a}, Kharna ${b}, Sandhya Arghya ${c}, Usha Arghya ${d}.`, navrA: (a) => `This is the first day of Navratri; Dussehra is on ${a}.`, ggsA: () => 'This is the panchang date (Paush Shukla Saptami); by the Nanakshahi calendar it is 5 January.' },
  bn: { holiA: (a) => `হোলিকা দহন আগের সন্ধ্যায়, ${a}।`, pongalA: (a) => `ভোগী ${a}।`, chhathA: (a, b, c, d) => `নহায়-খায় ${a}, খরনা ${b}, সন্ধ্যা অর্ঘ্য ${c}, ঊষা অর্ঘ্য ${d}।`, navrA: (a) => `এটা নবরাত্রির প্রথম দিন; দশেরা ${a}।`, ggsA: () => 'এটা পঞ্জিকার (পৌষ শুক্লা সপ্তমী) তারিখ; নানকশাহী ক্যালেন্ডারে ৫ জানুয়ারি।' },
};
/** The note for one date entry in one language ('' if none). */
const noteText = (code, e) => !e.note ? '' : AUTO_NOTES[code][e.note] ? AUTO_NOTES[code][e.note](...(e.args || []).map((d) => dayMonth(code, d))) : S[code].notes[e.note] || '';

/** The next date (today or later) for a festival, with ready-made text for one language, or null. */
const nextFestivalDate = (slug, code, name, today) => {
  const e = (DATES[slug] || []).find((x) => x.d >= today);
  if (!e) return null;
  const s = S[code], y = e.d.slice(0, 4), date = fmt(code, e.d), wd = weekday(code, e.d);
  const days = Math.round((parse(e.d) - parse(today)) / 864e5);
  const left = days === 0 ? s.today : days === 1 ? s.tomorrow : s.left(days);
  const a = (e.approx ? s.aApprox : s.a)(name, date, wd) + (e.note ? ` ${noteText(code, e)}` : '');
  return { year: y, date, weekday: wd, days, left, q: s.q(name, y), a, approx: !!e.approx, ymd: e.d };
};

/** All festival dates in one calendar year, sorted. */
const festivalsInYear = (year) => Object.entries(DATES).flatMap(([slug, list]) => list.filter((x) => x.d.startsWith(`${year}-`)).map((x) => ({ slug, ...x }))).sort((a, b) => a.d.localeCompare(b.d));

export { LIST_YEAR, DATES, FIXED_MD, noteText, nextFestivalDate, festivalsInYear, datesRunningOut, fmt, weekday, S as DATE_TEXT };

// Dates corrected after a page went live: slug → day of the fix (sitemap lastmod of the festival page and the
// year/month lists that show the date, so Google re-reads them).
export const DATE_FIXED = { lohri: { day: '2026-11-28', months: ['2027/january'] } };
