/**
 * 2 Jan 2027: more for /islamic-calendar/ (GSC: "islamic month today" 97 impr @ 11, "islamic months" 34 @ 9.7,
 * "today muslim date", "islamic month today date").
 * - top: the build-day Hijri date in plain HTML (the box above it is filled by JS), Umm al-Qura and the usual
 *   South Asia date (one day behind).
 * - sections: 1448 AH month starts and key days (worked out here with Intl islamic-umalqura, nothing hardcoded),
 *   why dates differ between countries, 29/30-day months, converting dates.
 * - faq.
 * Neutral wording; no rulings. Facts and sources: MY-PLANS/traffic/FACTS-ISLAMIC-CAL-2027-01-02.md
 */
import { months } from './islamic.mjs';

const DAY = 864e5;
const UQ = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', { day: 'numeric', month: 'numeric', year: 'numeric', timeZone: 'UTC' });
const hij = (t) => { const o = {}; for (const x of UQ.formatToParts(new Date(t))) o[x.type] = x.value; return { d: +o.day, m: +o.month, y: +o.year }; };

// First day (Umm al-Qura) of every month of 1448 AH and of 1 Muharram 1449.
const starts = [];
let next1449 = 0;
for (let t = Date.UTC(2026, 5, 1); t < Date.UTC(2027, 6, 1); t += DAY) {
  const h = hij(t);
  if (h.d !== 1) continue;
  if (h.y === 1448) starts[h.m - 1] = t;
  if (h.y === 1449 && h.m === 1) next1449 = t;
}
if (starts.length !== 12 || starts.some((x) => !x) || !next1449) throw new Error('islamic-cal-more: could not find the 1448 month starts');
const monthLen = (i) => Math.round(((i < 11 ? starts[i + 1] : next1449) - starts[i]) / DAY);
const on = (m, d) => starts[m - 1] + (d - 1) * DAY; // Umm al-Qura date of d/m/1448

// Today in India (the page is built in India; the JS box shows the reader's own today).
const now = Date.now() + 5.5 * 36e5;
const today = Date.UTC(new Date(now).getUTCFullYear(), new Date(now).getUTCMonth(), new Date(now).getUTCDate());

const LOC = { hi: 'hi-IN', en: 'en-GB', hinglish: 'en-IN', bn: 'bn-IN' };
const AH = { hi: 'हिजरी', en: 'AH', hinglish: 'Hijri', bn: 'হিজরি' };
const BN = (s) => String(s).replace(/\d/g, (x) => '০১২৩৪৫৬৭৮৯'[x]);
const num = (code, n) => (code === 'bn' ? BN(n) : String(n));
const g = (code, t, wd = false) => new Intl.DateTimeFormat(LOC[code], { day: 'numeric', month: wd ? 'long' : 'short', year: 'numeric', ...(wd ? { weekday: 'long' } : {}), timeZone: 'UTC' }).format(new Date(t));
const mName = (code, m) => months[m - 1][code].replace(/\s*\(.*\)$/, '');
const hStr = (code, t) => { const h = hij(t); return `${num(code, h.d)} ${mName(code, h.m)} ${num(code, h.y)} ${AH[code]}`; };

// Key days of 1448. night: the observance is the night before the date (an Islamic day starts at Maghrib).
const KEY = [
  { m: 1, d: 1, n: { hi: 'इस्लामी नया साल 1448', en: 'Islamic New Year 1448', hinglish: 'Islami naya saal 1448', bn: 'ইসলামি নববর্ষ ১৪৪৮' } },
  { m: 1, d: 10, n: { hi: 'आशूरा', en: 'Ashura', hinglish: 'Ashura', bn: 'আশুরা' } },
  { m: 3, d: 12, n: { hi: 'ईद-ए-मिलादुन्नबी / बारह वफ़ात', en: 'Eid-e-Milad-un-Nabi / Barah Wafat', hinglish: 'Eid-e-Milad-un-Nabi / Barah Wafat', bn: 'ঈদে মিলাদুন্নবী / ফাতেহা-ই-দোয়াজদহম' } },
  { m: 7, d: 27, night: true, n: { hi: 'शब-ए-मेराज', en: 'Shab-e-Miraj (Isra and Miraj)', hinglish: 'Shab-e-Miraj', bn: 'শবে মেরাজ' } },
  { m: 8, d: 15, night: true, n: { hi: 'शब-ए-बरात', en: 'Shab-e-Barat', hinglish: 'Shab-e-Barat', bn: 'শবে বরাত' } },
  { m: 9, d: 1, n: { hi: 'पहला रोज़ा (रमज़ान शुरू)', en: 'First fast (Ramadan begins)', hinglish: 'Pehla roza (Ramzan shuru)', bn: 'প্রথম রোজা (রমজান শুরু)' } },
  { m: 9, d: 27, night: true, n: { hi: '27वीं रात (शब-ए-क़द्र, बहुत से लोग)', en: '27th night (Laylat al-Qadr for many)', hinglish: '27vi raat (Shab-e-Qadr, bahut se log)', bn: '২৭তম রাত (অনেকের কাছে শবে কদর)' } },
  { m: 10, d: 1, n: { hi: 'ईद-उल-फ़ित्र', en: 'Eid ul-Fitr', hinglish: 'Eid ul-Fitr', bn: 'ঈদ-উল-ফিতর' } },
  { m: 12, d: 9, n: { hi: 'अरफ़ा का दिन', en: 'Day of Arafah', hinglish: 'Arafah ka din', bn: 'আরাফার দিন' } },
  { m: 12, d: 10, n: { hi: 'ईद-उल-अज़हा (बक़रीद)', en: 'Eid ul-Adha (Bakrid)', hinglish: 'Eid ul-Adha (Bakrid)', bn: 'ঈদ-উল-আজহা' } },
];

const V = (code) => {
  const startRows = starts.map((t, i) => [num(code, i + 1), mName(code, i + 1), g(code, t), g(code, t + DAY), num(code, monthLen(i))]);
  const keyRows = KEY.map((k) => [`${k.night ? '🌙 ' : ''}${k.n[code]}`, `${num(code, k.d)} ${mName(code, k.m)}`, g(code, on(k.m, k.d)), g(code, on(k.m, k.d) + DAY)]);
  return {
    todayG: g(code, today, true), todayUQ: hStr(code, today), todaySA: hStr(code, today - DAY),
    startRows, keyRows,
    ram: g(code, on(9, 1)), ramSA: g(code, on(9, 1) + DAY), eid: g(code, on(10, 1)), eidSA: g(code, on(10, 1) + DAY),
    ny: g(code, next1449), nySA: g(code, next1449 + DAY), days1448: num(code, Math.round((next1449 - starts[0]) / DAY)),
  };
};

const EN = (v) => ({
  top: { h: 'Islamic date today — the short answer', p: [
    `On ${v.todayG} (the day this page was last updated) the Umm al-Qura calendar of Saudi Arabia gives ${v.todayUQ}. In India, Pakistan, Bangladesh and Nepal, where a month starts only when the new crescent is seen locally, the date is usually one day behind: ${v.todaySA}.`,
    'The box above works out the date again on your own phone each time you open the page. Either way the Hijri date may differ by one day from country to country, because it depends on where and when the new moon is sighted. For a fast, an Eid or a special night, follow the announcement of your mosque or moon-sighting committee.',
  ] },
  sections: [
    { h: 'When each month of 1448 AH begins', p: [
      'The Hijri year 1448 began in June 2026 and ends in June 2027. The table gives the first day of each month by the Umm al-Qura calendar, which is calculated in advance, and the date it usually falls on in South Asia, where months start one day later more often than not. The South Asia column is an expectation, not an announcement: in some months the two columns match, and in a rare month the gap is two days.',
      `Lunar months have 29 or 30 days, so the year 1448 has ${v.days1448} days by Umm al-Qura — about 11 days fewer than a solar year. 1 Muharram 1449 is expected on ${v.ny} (Umm al-Qura) or ${v.nySA} (South Asia, usual).`,
    ], table: { head: ['#', 'Month', 'Begins (Umm al-Qura)', 'Usually in South Asia', 'Days'], rows: v.startRows } },
    { h: 'Key days of 1448 AH with dates', p: [
      'These are the days most people look up. Rows with 🌙 are nights: an Islamic day begins at sunset, so the night is the evening before the date shown. For example, if 15 Sha’ban falls on a Sunday, Shab-e-Barat is kept on Saturday night.',
      `Ramadan 1448 is expected to begin on ${v.ram} in Saudi Arabia and the Gulf, and on ${v.ramSA} in much of South Asia. Eid ul-Fitr is expected on ${v.eid} (Umm al-Qura) or ${v.eidSA} (South Asia). Communities differ on some of these days: not every Muslim marks Shab-e-Miraj, Shab-e-Barat or Milad-un-Nabi in the same way, and some do not mark them at all. The table only gives the dates.`,
    ], table: { head: ['Day', 'Hijri date', 'Umm al-Qura', 'Usually in South Asia'], rows: v.keyRows } },
    { h: 'Why the Islamic date is not the same in every country', p: [
      'All Muslims agree that a Hijri month begins with the new crescent. They differ on how the start is decided: by seeing the moon with the eye, by accepting a sighting from another country, or by calculating in advance when the moon can be seen. So the same evening can be the 29th in one country and the 1st in another.',
    ], list: [
      'Saudi Arabia: the Umm al-Qura calendar is calculated ahead. A month starts if, at sunset in Makkah on the 29th, the new moon has already been born and the moon sets after the sun. For Ramadan, Eid ul-Fitr and Hajj the Supreme Court also takes sighting reports, so these dates are announced on the evening itself.',
      'India, Pakistan, Bangladesh and Nepal: local sighting. Pakistan’s Central Ruet-e-Hilal Committee and Bangladesh’s National Moon Sighting Committee announce the start; in India there is no single national body, and committees in Delhi, Lucknow, Patna, Hyderabad and other cities announce for their regions. Kerala often starts a day before the rest of India.',
      'Turkey: Diyanet uses a calculated calendar based on the decisions of the International Hijri Calendar Union Congress held in Istanbul in 2016, so Turkey usually matches or leads Saudi Arabia.',
      'North America: the Fiqh Council of North America, followed by ISNA and many mosques, fixes dates in advance by calculation; other mosques wait for a local sighting.',
      'UK and Europe: many mosques follow the Saudi announcement, others follow a local or Moroccan sighting, so two Eid days in one city are common.',
      'Malaysia, Indonesia, Brunei and Singapore: the governments use sighting together with shared visibility criteria (MABIMS); in Indonesia the Muhammadiyah organisation uses calculation and sometimes starts a day earlier.',
    ] },
    { h: 'Why a month has 29 or 30 days', p: [
      'The moon takes about 29.5 days to go from one new moon to the next, so a Hijri month can never have 28 or 31 days. On the evening of the 29th people look for the crescent. If it is seen, the next day is the 1st of the new month; if it is not seen, the month runs to 30 days. There is no leap month, which is why the Islamic year moves about 11 days earlier against the English calendar every year.',
    ] },
    { h: 'How to change a Hijri date to an English date', p: [
      'For an exact date, use a calendar: the box at the top and the tables on this page do it for the current year. For a rough answer, two formulas help. English year ≈ Hijri year × 0.97 + 622. Hijri year ≈ (English year − 622) × 33 ÷ 32. For example, 1448 × 0.97 + 622 ≈ 2027 — the year 1448 runs from mid-2026 to mid-2027.',
      'Remember that an Islamic date changes at sunset, not at midnight. After Maghrib on a Wednesday, many people already count the next Islamic date.',
    ] },
  ],
  faq: [
    ['Which Islamic month is it today?', `On ${v.todayG} it is ${v.todayUQ} by Umm al-Qura; in South Asia usually ${v.todaySA}. The box at the top shows the date for the day you open the page.`],
    ['Why is the Islamic date in India one day behind Saudi Arabia?', 'Saudi Arabia’s civil calendar is calculated in advance, while India starts a month only after the crescent is seen locally. The young moon is often too thin to see on the first evening, so South Asia usually begins a day later.'],
    ['When does Ramadan 1448 start?', `Expected on ${v.ram} in Saudi Arabia and the Gulf and on ${v.ramSA} in much of South Asia, subject to moon sighting.`],
    ['When does the Islamic year 1449 begin?', `1 Muharram 1449 is expected on ${v.ny} by Umm al-Qura, or ${v.nySA} where the month starts with local sighting.`],
    ['How many days are in an Islamic month?', 'Either 29 or 30 days. It depends on whether the new crescent is seen (or calculated to be visible) on the evening of the 29th.'],
    ['Is the Hijri date the same all over the world?', 'No. It can differ by a day, and rarely by two, because countries decide the start of the month differently — local sighting, a sighting from elsewhere, or calculation.'],
  ],
});

const HI = (v) => ({
  top: { h: 'आज की इस्लामी तारीख़ — सीधा जवाब', p: [
    `${v.todayG} को (जिस दिन यह पेज आख़िरी बार अपडेट हुआ) सऊदी अरब के उम्म-उल-क़ुरा कैलेंडर के हिसाब से ${v.todayUQ} है। भारत, पाकिस्तान, बांग्लादेश और नेपाल में महीना तभी शुरू होता है जब वहाँ नया चाँद दिखे, इसलिए यहाँ तारीख़ आम तौर पर एक दिन पीछे रहती है: ${v.todaySA}।`,
    'ऊपर वाला बॉक्स हर बार पेज खोलने पर आपके फ़ोन में ही आज की तारीख़ फिर से निकालता है। फिर भी हिजरी तारीख़ देश-देश में एक दिन आगे-पीछे हो सकती है, क्योंकि यह इस पर टिकी है कि नया चाँद कहाँ और कब दिखा। रोज़ा, ईद या किसी ख़ास रात के लिए अपनी मस्जिद या रूयत-ए-हिलाल कमेटी का एलान ही मानें।',
  ] },
  sections: [
    { h: '1448 हिजरी का हर महीना कब शुरू होता है', p: [
      'हिजरी साल 1448 जून 2026 में शुरू हुआ और जून 2027 में ख़त्म होगा। नीचे की तालिका में हर महीने का पहला दिन उम्म-उल-क़ुरा कैलेंडर से दिया है, जो पहले से हिसाब लगाकर बनता है। साथ में वह तारीख़ भी है जिस पर दक्षिण एशिया में महीना अक्सर शुरू होता है — ज़्यादातर एक दिन बाद। यह कॉलम अंदाज़ा है, एलान नहीं: किसी महीने में दोनों तारीख़ें एक हो जाती हैं और कभी-कभार फ़र्क़ दो दिन का भी होता है।',
      `चाँद के महीने 29 या 30 दिन के होते हैं, इसलिए उम्म-उल-क़ुरा के हिसाब से साल 1448 में ${v.days1448} दिन हैं — सौर साल से लगभग 11 दिन कम। 1 मुहर्रम 1449 ${v.ny} (उम्म-उल-क़ुरा) या ${v.nySA} (दक्षिण एशिया, अक्सर) को होने की उम्मीद है।`,
    ], table: { head: ['#', 'महीना', 'शुरू (उम्म-उल-क़ुरा)', 'दक्षिण एशिया में अक्सर', 'दिन'], rows: v.startRows } },
    { h: '1448 हिजरी के ख़ास दिन — तारीख़ के साथ', p: [
      'ये वे दिन हैं जिन्हें लोग सबसे ज़्यादा खोजते हैं। 🌙 वाली पंक्तियाँ रातें हैं: इस्लामी दिन सूरज डूबने से शुरू होता है, इसलिए रात दी गई तारीख़ से पहले वाली शाम को होती है। जैसे, अगर 15 शाबान रविवार को है तो शब-ए-बरात शनिवार की रात मनाई जाएगी।',
      `रमज़ान 1448 सऊदी अरब और खाड़ी देशों में ${v.ram} से और दक्षिण एशिया के ज़्यादातर हिस्सों में ${v.ramSA} से शुरू होने की उम्मीद है। ईद-उल-फ़ित्र ${v.eid} (उम्म-उल-क़ुरा) या ${v.eidSA} (दक्षिण एशिया) को हो सकती है। कुछ दिनों पर मुसलमानों की राय अलग है: शब-ए-मेराज, शब-ए-बरात या मिलादुन्नबी हर कोई एक ही तरह नहीं मनाता, और कुछ लोग इन्हें ख़ास तौर पर नहीं मनाते। तालिका सिर्फ़ तारीख़ें बताती है।`,
    ], table: { head: ['दिन', 'हिजरी तारीख़', 'उम्म-उल-क़ुरा', 'दक्षिण एशिया में अक्सर'], rows: v.keyRows } },
    { h: 'हर देश में इस्लामी तारीख़ एक जैसी क्यों नहीं होती', p: [
      'इस पर सब एक हैं कि हिजरी महीना नए चाँद (हिलाल) से शुरू होता है। फ़र्क़ इसमें है कि शुरुआत तय कैसे हो: अपनी आँख से चाँद देखकर, किसी दूसरे देश की गवाही मानकर, या पहले से हिसाब लगाकर कि चाँद कब दिख सकता है। इसलिए एक ही शाम किसी देश में 29 तारीख़ और किसी में 1 तारीख़ हो सकती है।',
    ], list: [
      'सऊदी अरब: उम्म-उल-क़ुरा कैलेंडर पहले से हिसाब से बनता है। 29 तारीख़ को मक्का में सूरज डूबते वक़्त अगर नया चाँद बन चुका हो और चाँद सूरज के बाद डूबे, तो अगला दिन नए महीने की 1 तारीख़ है। रमज़ान, ईद-उल-फ़ित्र और हज के लिए सुप्रीम कोर्ट चाँद देखने की गवाही भी लेता है, इसलिए ये तारीख़ें उसी शाम घोषित होती हैं।',
      'भारत, पाकिस्तान, बांग्लादेश, नेपाल: स्थानीय रूयत (चाँद देखना)। पाकिस्तान में सेंट्रल रूयत-ए-हिलाल कमेटी और बांग्लादेश में राष्ट्रीय चाँद देखने वाली कमेटी एलान करती है। भारत में कोई एक राष्ट्रीय संस्था नहीं है — दिल्ली, लखनऊ, पटना, हैदराबाद जैसे शहरों की कमेटियाँ अपने इलाक़ों के लिए एलान करती हैं। केरल में महीना अक्सर बाक़ी भारत से एक दिन पहले शुरू होता है।',
      'तुर्की: दियानत 2016 में इस्तांबुल में हुई अंतरराष्ट्रीय हिजरी कैलेंडर कांग्रेस के फ़ैसलों पर बना हिसाब वाला कैलेंडर मानता है, इसलिए तुर्की अक्सर सऊदी के बराबर या उससे पहले होता है।',
      'उत्तरी अमेरिका: फ़िक़्ह काउंसिल ऑफ़ नॉर्थ अमेरिका (जिसे ISNA और बहुत-सी मस्जिदें मानती हैं) हिसाब से तारीख़ें पहले ही तय कर देती है; कुछ मस्जिदें स्थानीय रूयत का इंतज़ार करती हैं।',
      'ब्रिटेन और यूरोप: बहुत-सी मस्जिदें सऊदी एलान मानती हैं, कुछ स्थानीय या मोरक्को की रूयत — इसलिए एक ही शहर में दो दिन ईद होना आम बात है।',
      'मलेशिया, इंडोनेशिया, ब्रुनेई, सिंगापुर: सरकारें चाँद देखने के साथ साझा मानक (MABIMS) इस्तेमाल करती हैं; इंडोनेशिया में मुहम्मदियाह संगठन हिसाब से चलता है और कभी-कभी एक दिन पहले शुरू करता है।',
    ] },
    { h: 'महीना 29 या 30 दिन का ही क्यों होता है', p: [
      'एक नए चाँद से अगले नए चाँद तक लगभग 29.5 दिन लगते हैं, इसलिए हिजरी महीना कभी 28 या 31 दिन का नहीं होता। 29 तारीख़ की शाम लोग चाँद देखते हैं। चाँद दिख जाए तो अगला दिन नए महीने की 1 तारीख़ है; न दिखे तो महीना 30 दिन का पूरा होता है। कोई अधिक मास (लीप महीना) नहीं जोड़ा जाता, इसलिए इस्लामी साल अंग्रेज़ी कैलेंडर के मुक़ाबले हर साल लगभग 11 दिन पहले खिसक जाता है।',
    ] },
    { h: 'हिजरी तारीख़ को अंग्रेज़ी तारीख़ में कैसे बदलें', p: [
      'सही तारीख़ के लिए कैलेंडर देखें — इस साल के लिए ऊपर का बॉक्स और इस पेज की तालिकाएँ यही काम करती हैं। मोटा अंदाज़ा चाहिए तो दो फ़ॉर्मूले काम आते हैं: अंग्रेज़ी साल ≈ हिजरी साल × 0.97 + 622, और हिजरी साल ≈ (अंग्रेज़ी साल − 622) × 33 ÷ 32। जैसे 1448 × 0.97 + 622 ≈ 2027 — यानी 1448 हिजरी 2026 के बीच से 2027 के बीच तक चलता है।',
      'याद रखें, इस्लामी तारीख़ आधी रात को नहीं, सूरज डूबने पर बदलती है। बुधवार की मग़रिब के बाद बहुत से लोग अगली इस्लामी तारीख़ गिनने लगते हैं।',
    ] },
  ],
  faq: [
    ['आज कौन-सा इस्लामी महीना और तारीख़ है?', `${v.todayG} को उम्म-उल-क़ुरा के हिसाब से ${v.todayUQ}; दक्षिण एशिया में आम तौर पर ${v.todaySA}। पेज खोलने के दिन की तारीख़ ऊपर के बॉक्स में दिखती है।`],
    ['भारत में इस्लामी तारीख़ सऊदी अरब से एक दिन पीछे क्यों रहती है?', 'सऊदी अरब का सरकारी कैलेंडर पहले से हिसाब लगाकर बनता है, जबकि भारत में महीना स्थानीय तौर पर चाँद दिखने के बाद शुरू होता है। पहली शाम नया चाँद अक्सर इतना पतला होता है कि दिखता नहीं, इसलिए यहाँ महीना अक्सर एक दिन बाद शुरू होता है।'],
    ['रमज़ान 1448 कब से शुरू होगा?', `सऊदी अरब और खाड़ी में ${v.ram} से और दक्षिण एशिया के ज़्यादातर हिस्सों में ${v.ramSA} से होने की उम्मीद है — चाँद दिखने पर पक्का होगा।`],
    ['इस्लामी साल 1449 कब शुरू होगा?', `1 मुहर्रम 1449 उम्म-उल-क़ुरा के हिसाब से ${v.ny} को, और जहाँ स्थानीय रूयत चलती है वहाँ अक्सर ${v.nySA} को होने की उम्मीद है।`],
    ['इस्लामी महीने में कितने दिन होते हैं?', '29 या 30 दिन। यह इस पर निर्भर है कि 29 तारीख़ की शाम नया चाँद दिखा (या हिसाब से दिख सकता था) या नहीं।'],
    ['क्या पूरी दुनिया में हिजरी तारीख़ एक ही होती है?', 'नहीं। एक दिन का, और कभी-कभार दो दिन का, फ़र्क़ हो सकता है, क्योंकि देश महीने की शुरुआत अलग-अलग तरीक़े से तय करते हैं — स्थानीय रूयत, दूसरी जगह की रूयत या हिसाब।'],
  ],
});

const HG = (v) => ({
  top: { h: 'Aaj ki Islami tareekh — seedha jawab', p: [
    `${v.todayG} ko (jis din ye page aakhri baar update hua) Saudi Arabia ke Umm-ul-Qura calendar ke hisaab se ${v.todayUQ} hai. India, Pakistan, Bangladesh aur Nepal mein mahina tabhi shuru hota hai jab wahan naya chaand dikhe, isliye yahan tareekh aam taur par ek din peeche rehti hai: ${v.todaySA}.`,
    'Upar wala box har baar page kholne par aapke phone mein hi aaj ki tareekh dobara nikaalta hai. Phir bhi Hijri tareekh desh-desh mein ek din aage-peeche ho sakti hai, kyunki ye is par tiki hai ki naya chaand kahan aur kab dikha. Roza, Eid ya kisi khaas raat ke liye apni masjid ya Ruet-e-Hilal committee ka elaan hi maanein.',
  ] },
  sections: [
    { h: '1448 Hijri ka har mahina kab shuru hota hai', p: [
      'Hijri saal 1448 June 2026 mein shuru hua aur June 2027 mein khatm hoga. Neeche ki table mein har mahine ka pehla din Umm-ul-Qura calendar se diya hai, jo pehle se hisaab laga kar banta hai. Saath mein woh tareekh bhi hai jis par South Asia mein mahina aksar shuru hota hai — zyaadatar ek din baad. Ye column andaaza hai, elaan nahi: kisi mahine mein dono tareekhein ek ho jaati hain aur kabhi-kabhaar farq do din ka bhi hota hai.',
      `Chaand ke mahine 29 ya 30 din ke hote hain, isliye Umm-ul-Qura ke hisaab se saal 1448 mein ${v.days1448} din hain — solar saal se lagbhag 11 din kam. 1 Muharram 1449 ${v.ny} (Umm-ul-Qura) ya ${v.nySA} (South Asia, aksar) ko hone ki ummeed hai.`,
    ], table: { head: ['#', 'Mahina', 'Shuru (Umm-ul-Qura)', 'South Asia mein aksar', 'Din'], rows: v.startRows } },
    { h: '1448 Hijri ke khaas din — tareekh ke saath', p: [
      'Ye woh din hain jinhe log sabse zyada search karte hain. 🌙 wali lines raatein hain: Islami din sooraj doobne se shuru hota hai, isliye raat di gayi tareekh se pehle wali shaam ko hoti hai. Jaise, agar 15 Shaban Sunday ko hai to Shab-e-Barat Saturday ki raat manayi jaayegi.',
      `Ramzan 1448 Saudi Arabia aur Gulf mein ${v.ram} se aur South Asia ke zyaadatar hisson mein ${v.ramSA} se shuru hone ki ummeed hai. Eid ul-Fitr ${v.eid} (Umm-ul-Qura) ya ${v.eidSA} (South Asia) ko ho sakti hai. Kuch dinon par Musalmaanon ki raay alag hai: Shab-e-Miraj, Shab-e-Barat ya Milad-un-Nabi har koi ek hi tarah nahi manata, aur kuch log inhe khaas taur par nahi manate. Table sirf tareekhein batati hai.`,
    ], table: { head: ['Din', 'Hijri tareekh', 'Umm-ul-Qura', 'South Asia mein aksar'], rows: v.keyRows } },
    { h: 'Har desh mein Islami tareekh ek jaisi kyun nahi hoti', p: [
      'Is par sab ek hain ki Hijri mahina naye chaand (hilal) se shuru hota hai. Farq isme hai ki shuruaat tay kaise ho: apni aankh se chaand dekh kar, kisi doosre desh ki gawaahi maan kar, ya pehle se hisaab laga kar ki chaand kab dikh sakta hai. Isliye ek hi shaam kisi desh mein 29 tareekh aur kisi mein 1 tareekh ho sakti hai.',
    ], list: [
      'Saudi Arabia: Umm-ul-Qura calendar pehle se hisaab se banta hai. 29 tareekh ko Makkah mein sooraj doobte waqt agar naya chaand ban chuka ho aur chaand sooraj ke baad doobe, to agla din naye mahine ki 1 tareekh hai. Ramzan, Eid ul-Fitr aur Hajj ke liye Supreme Court chaand dekhne ki gawaahi bhi leta hai, isliye ye tareekhein usi shaam announce hoti hain.',
      'India, Pakistan, Bangladesh, Nepal: local ruet (chaand dekhna). Pakistan mein Central Ruet-e-Hilal Committee aur Bangladesh mein National Moon Sighting Committee elaan karti hai. India mein koi ek national body nahi hai — Delhi, Lucknow, Patna, Hyderabad jaise shehron ki committees apne ilaakon ke liye elaan karti hain. Kerala mein mahina aksar baaki India se ek din pehle shuru hota hai.',
      'Turkey: Diyanet 2016 mein Istanbul mein hui International Hijri Calendar Congress ke faislon par bana hisaab wala calendar maanta hai, isliye Turkey aksar Saudi ke barabar ya usse pehle hota hai.',
      'North America: Fiqh Council of North America (jise ISNA aur bahut si masjidein maanti hain) hisaab se tareekhein pehle hi tay kar deti hai; kuch masjidein local ruet ka intezaar karti hain.',
      'UK aur Europe: bahut si masjidein Saudi elaan maanti hain, kuch local ya Morocco ki ruet — isliye ek hi shehar mein do din Eid hona aam baat hai.',
      'Malaysia, Indonesia, Brunei, Singapore: sarkaarein chaand dekhne ke saath ek saanjha standard (MABIMS) use karti hain; Indonesia mein Muhammadiyah sangathan hisaab se chalta hai aur kabhi-kabhi ek din pehle shuru karta hai.',
    ] },
    { h: 'Mahina 29 ya 30 din ka hi kyun hota hai', p: [
      'Ek naye chaand se agle naye chaand tak lagbhag 29.5 din lagte hain, isliye Hijri mahina kabhi 28 ya 31 din ka nahi hota. 29 tareekh ki shaam log chaand dekhte hain. Chaand dikh jaaye to agla din naye mahine ki 1 tareekh hai; na dikhe to mahina 30 din ka poora hota hai. Koi extra (leap) mahina nahi joda jaata, isliye Islami saal English calendar ke muqaable har saal lagbhag 11 din pehle khisak jaata hai.',
    ] },
    { h: 'Hijri tareekh ko English tareekh mein kaise badlein', p: [
      'Sahi tareekh ke liye calendar dekhein — is saal ke liye upar ka box aur is page ki tables yahi kaam karti hain. Mota andaaza chahiye to do formule kaam aate hain: English saal ≈ Hijri saal × 0.97 + 622, aur Hijri saal ≈ (English saal − 622) × 33 ÷ 32. Jaise 1448 × 0.97 + 622 ≈ 2027 — yaani 1448 Hijri 2026 ke beech se 2027 ke beech tak chalta hai.',
      'Yaad rakhein, Islami tareekh aadhi raat ko nahi, sooraj doobne par badalti hai. Budhwar ki Maghrib ke baad bahut se log agli Islami tareekh ginne lagte hain.',
    ] },
  ],
  faq: [
    ['Aaj kaun sa Islami mahina aur tareekh hai?', `${v.todayG} ko Umm-ul-Qura ke hisaab se ${v.todayUQ}; South Asia mein aam taur par ${v.todaySA}. Page kholne ke din ki tareekh upar ke box mein dikhti hai.`],
    ['India mein Islami tareekh Saudi Arabia se ek din peeche kyun rehti hai?', 'Saudi Arabia ka sarkari calendar pehle se hisaab laga kar banta hai, jabki India mein mahina local taur par chaand dikhne ke baad shuru hota hai. Pehli shaam naya chaand aksar itna patla hota hai ki dikhta nahi, isliye yahan mahina aksar ek din baad shuru hota hai.'],
    ['Ramzan 1448 kab se shuru hoga?', `Saudi Arabia aur Gulf mein ${v.ram} se aur South Asia ke zyaadatar hisson mein ${v.ramSA} se hone ki ummeed hai — chaand dikhne par pakka hoga.`],
    ['Islami saal 1449 kab shuru hoga?', `1 Muharram 1449 Umm-ul-Qura ke hisaab se ${v.ny} ko, aur jahan local ruet chalti hai wahan aksar ${v.nySA} ko hone ki ummeed hai.`],
    ['Islami mahine mein kitne din hote hain?', '29 ya 30 din. Ye is par depend karta hai ki 29 tareekh ki shaam naya chaand dikha (ya hisaab se dikh sakta tha) ya nahi.'],
    ['Kya poori duniya mein Hijri tareekh ek hi hoti hai?', 'Nahi. Ek din ka, aur kabhi-kabhaar do din ka, farq ho sakta hai, kyunki desh mahine ki shuruaat alag-alag tareeke se tay karte hain — local ruet, doosri jagah ki ruet ya hisaab.'],
  ],
});

const BNT = (v) => ({
  top: { h: 'আজকের ইসলামি তারিখ — সোজা উত্তর', p: [
    `${v.todayG} তারিখে (যেদিন এই পাতা শেষবার আপডেট হয়েছে) সৌদি আরবের উম্মুল কুরা ক্যালেন্ডার অনুযায়ী ${v.todayUQ}। ভারত, পাকিস্তান, বাংলাদেশ আর নেপালে মাস শুরু হয় স্থানীয়ভাবে নতুন চাঁদ দেখা গেলে, তাই এখানে তারিখ সাধারণত এক দিন পিছিয়ে থাকে: ${v.todaySA}।`,
    'ওপরের বাক্সটি পাতা খুললেই তোমার ফোনেই আজকের তারিখ আবার হিসাব করে। তবুও হিজরি তারিখ দেশভেদে এক দিন আগে-পরে হতে পারে, কারণ তা নির্ভর করে নতুন চাঁদ কোথায় আর কখন দেখা গেল তার ওপর। রোজা, ঈদ বা বিশেষ রাতের জন্য নিজের মসজিদ বা চাঁদ দেখা কমিটির ঘোষণাই মেনে চলো।',
  ] },
  sections: [
    { h: '১৪৪৮ হিজরির প্রতিটি মাস কবে শুরু', p: [
      'হিজরি ১৪৪৮ সাল শুরু হয়েছে ২০২৬-এর জুনে, শেষ হবে ২০২৭-এর জুনে। নিচের তালিকায় প্রতিটি মাসের প্রথম দিন উম্মুল কুরা ক্যালেন্ডার থেকে দেওয়া হল, যা আগে থেকেই হিসাব করে তৈরি। পাশে সেই তারিখও আছে, যেদিন দক্ষিণ এশিয়ায় মাস সাধারণত শুরু হয় — বেশিরভাগ সময় এক দিন পরে। এই কলাম আনুমানিক, ঘোষণা নয়: কোনো মাসে দুটি তারিখ মিলে যায়, আবার কখনও পার্থক্য দুই দিনেরও হয়।',
      `চান্দ্র মাস ২৯ বা ৩০ দিনের হয়, তাই উম্মুল কুরা অনুযায়ী ১৪৪৮ সালে ${v.days1448} দিন — সৌর বছরের চেয়ে প্রায় ১১ দিন কম। ১ মহররম ১৪৪৯ হওয়ার কথা ${v.ny} (উম্মুল কুরা) বা ${v.nySA} (দক্ষিণ এশিয়া, সাধারণত)।`,
    ], table: { head: ['#', 'মাস', 'শুরু (উম্মুল কুরা)', 'দক্ষিণ এশিয়ায় সাধারণত', 'দিন'], rows: v.startRows } },
    { h: '১৪৪৮ হিজরির বিশেষ দিন — তারিখসহ', p: [
      'এই দিনগুলোই মানুষ সবচেয়ে বেশি খোঁজে। 🌙 চিহ্নের সারিগুলো রাত: ইসলামি দিন শুরু হয় সূর্যাস্তে, তাই রাতটি দেওয়া তারিখের আগের সন্ধ্যায়। যেমন, ১৫ শাবান রবিবার হলে শবে বরাত পালিত হবে শনিবার রাতে।',
      `রমজান ১৪৪৮ সৌদি আরব আর উপসাগরীয় দেশে ${v.ram} থেকে, আর দক্ষিণ এশিয়ার বেশিরভাগ জায়গায় ${v.ramSA} থেকে শুরু হওয়ার কথা। ঈদ-উল-ফিতর হতে পারে ${v.eid} (উম্মুল কুরা) বা ${v.eidSA} (দক্ষিণ এশিয়া)। কিছু দিন নিয়ে মুসলমানদের মত আলাদা: শবে মেরাজ, শবে বরাত বা মিলাদুন্নবী সবাই একভাবে পালন করেন না, আর কেউ কেউ এগুলো বিশেষভাবে পালন করেন না। তালিকা শুধু তারিখ জানায়।`,
    ], table: { head: ['দিন', 'হিজরি তারিখ', 'উম্মুল কুরা', 'দক্ষিণ এশিয়ায় সাধারণত'], rows: v.keyRows } },
    { h: 'সব দেশে ইসলামি তারিখ এক হয় না কেন', p: [
      'এ বিষয়ে সবাই একমত যে হিজরি মাস শুরু হয় নতুন চাঁদ (হিলাল) দিয়ে। পার্থক্য হল শুরু কীভাবে ঠিক হবে: নিজের চোখে চাঁদ দেখে, অন্য দেশের সাক্ষ্য মেনে, নাকি আগে থেকে হিসাব করে চাঁদ কখন দেখা যেতে পারে। তাই একই সন্ধ্যা এক দেশে ২৯ তারিখ আর অন্য দেশে ১ তারিখ হতে পারে।',
    ], list: [
      'সৌদি আরব: উম্মুল কুরা ক্যালেন্ডার আগে থেকে হিসাব করা। ২৯ তারিখে মক্কায় সূর্যাস্তের সময় যদি নতুন চাঁদের জন্ম হয়ে থাকে আর চাঁদ সূর্যের পরে অস্ত যায়, তবে পরের দিন নতুন মাসের ১ তারিখ। রমজান, ঈদ-উল-ফিতর আর হজের জন্য সুপ্রিম কোর্ট চাঁদ দেখার সাক্ষ্যও নেয়, তাই এই তারিখগুলো সেই সন্ধ্যাতেই ঘোষণা হয়।',
      'ভারত, পাকিস্তান, বাংলাদেশ, নেপাল: স্থানীয়ভাবে চাঁদ দেখা। বাংলাদেশে জাতীয় চাঁদ দেখা কমিটি আর পাকিস্তানে সেন্ট্রাল রুয়েতে হিলাল কমিটি ঘোষণা দেয়। ভারতে একক কোনো জাতীয় সংস্থা নেই — দিল্লি, লখনউ, পাটনা, হায়দরাবাদের মতো শহরের কমিটি নিজেদের এলাকার জন্য ঘোষণা দেয়। কেরালায় মাস প্রায়ই বাকি ভারতের এক দিন আগে শুরু হয়।',
      'তুরস্ক: দিয়ানেত ২০১৬ সালে ইস্তাম্বুলে হওয়া আন্তর্জাতিক হিজরি ক্যালেন্ডার কংগ্রেসের সিদ্ধান্তের ভিত্তিতে হিসাব করা ক্যালেন্ডার মানে, তাই তুরস্ক প্রায়ই সৌদির সঙ্গে বা আগে থাকে।',
      'উত্তর আমেরিকা: ফিকহ কাউন্সিল অব নর্থ আমেরিকা (যা ISNA আর অনেক মসজিদ মানে) হিসাব করে আগেই তারিখ ঠিক করে; কিছু মসজিদ স্থানীয়ভাবে চাঁদ দেখার অপেক্ষা করে।',
      'ব্রিটেন ও ইউরোপ: অনেক মসজিদ সৌদি ঘোষণা মানে, কেউ স্থানীয় বা মরক্কোর চাঁদ দেখা — তাই একই শহরে দুই দিন ঈদ হওয়া সাধারণ ব্যাপার।',
      'মালয়েশিয়া, ইন্দোনেশিয়া, ব্রুনেই, সিঙ্গাপুর: সরকার চাঁদ দেখার সঙ্গে একটি যৌথ মানদণ্ড (MABIMS) ব্যবহার করে; ইন্দোনেশিয়ায় মুহাম্মদিয়া সংগঠন হিসাব মেনে চলে আর কখনও এক দিন আগে শুরু করে।',
    ] },
    { h: 'মাস কেন ২৯ বা ৩০ দিনেরই হয়', p: [
      'এক নতুন চাঁদ থেকে পরের নতুন চাঁদ পর্যন্ত প্রায় ২৯.৫ দিন লাগে, তাই হিজরি মাস কখনও ২৮ বা ৩১ দিনের হয় না। ২৯ তারিখের সন্ধ্যায় মানুষ চাঁদ খোঁজে। চাঁদ দেখা গেলে পরের দিন নতুন মাসের ১ তারিখ; না দেখা গেলে মাস ৩০ দিনে পূর্ণ হয়। কোনো অতিরিক্ত (লিপ) মাস যোগ হয় না, তাই ইসলামি বছর ইংরেজি ক্যালেন্ডারের তুলনায় প্রতি বছর প্রায় ১১ দিন এগিয়ে আসে।',
    ] },
    { h: 'হিজরি তারিখকে ইংরেজি তারিখে কীভাবে বদলাবে', p: [
      'ঠিক তারিখের জন্য ক্যালেন্ডার দেখো — এই বছরের জন্য ওপরের বাক্স আর এই পাতার তালিকাগুলো সেই কাজই করে। মোটামুটি হিসাব চাইলে দুটি সূত্র কাজে লাগে: ইংরেজি বছর ≈ হিজরি বছর × ০.৯৭ + ৬২২, আর হিজরি বছর ≈ (ইংরেজি বছর − ৬২২) × ৩৩ ÷ ৩২। যেমন ১৪৪৮ × ০.৯৭ + ৬২২ ≈ ২০২৭ — অর্থাৎ ১৪৪৮ হিজরি চলে ২০২৬-এর মাঝামাঝি থেকে ২০২৭-এর মাঝামাঝি পর্যন্ত।',
      'মনে রেখো, ইসলামি তারিখ মাঝরাতে নয়, সূর্যাস্তে বদলায়। বুধবার মাগরিবের পর অনেকেই পরের ইসলামি তারিখ গুনতে শুরু করেন।',
    ] },
  ],
  faq: [
    ['আজ কোন ইসলামি মাস আর তারিখ?', `${v.todayG} তারিখে উম্মুল কুরা অনুযায়ী ${v.todayUQ}; দক্ষিণ এশিয়ায় সাধারণত ${v.todaySA}। পাতা খোলার দিনের তারিখ ওপরের বাক্সে দেখা যায়।`],
    ['ভারত ও বাংলাদেশে ইসলামি তারিখ সৌদি আরবের চেয়ে এক দিন পিছিয়ে কেন?', 'সৌদি আরবের সরকারি ক্যালেন্ডার আগে থেকে হিসাব করে তৈরি, আর এখানে মাস শুরু হয় স্থানীয়ভাবে চাঁদ দেখার পর। প্রথম সন্ধ্যায় নতুন চাঁদ প্রায়ই এত সরু থাকে যে দেখা যায় না, তাই এখানে মাস প্রায়ই এক দিন পরে শুরু হয়।'],
    ['রমজান ১৪৪৮ কবে থেকে শুরু?', `সৌদি আরব আর উপসাগরীয় দেশে ${v.ram} থেকে, আর দক্ষিণ এশিয়ার বেশিরভাগ জায়গায় ${v.ramSA} থেকে শুরু হওয়ার কথা — চাঁদ দেখার পর নিশ্চিত হবে।`],
    ['ইসলামি ১৪৪৯ সাল কবে শুরু?', `১ মহররম ১৪৪৯ উম্মুল কুরা অনুযায়ী ${v.ny}, আর যেখানে স্থানীয়ভাবে চাঁদ দেখা মানা হয় সেখানে সাধারণত ${v.nySA}।`],
    ['ইসলামি মাসে কত দিন?', '২৯ বা ৩০ দিন। তা নির্ভর করে ২৯ তারিখের সন্ধ্যায় নতুন চাঁদ দেখা গেল (বা হিসাবে দেখা যাওয়ার কথা) কি না তার ওপর।'],
    ['সারা পৃথিবীতে কি হিজরি তারিখ একই?', 'না। এক দিনের, কখনও দুই দিনেরও পার্থক্য হতে পারে, কারণ দেশগুলো মাসের শুরু আলাদা উপায়ে ঠিক করে — স্থানীয়ভাবে চাঁদ দেখা, অন্য জায়গার সাক্ষ্য বা হিসাব।'],
  ],
});

const TXT = { en: EN, hi: HI, hinglish: HG, bn: BNT };
export const ICAL_MORE = Object.fromEntries(Object.entries(TXT).map(([code, f]) => [code, f(V(code))]));
