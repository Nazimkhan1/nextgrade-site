/**
 * W1 (MY-PLANS/WORLDWIDE-PLAN.md, user 3 Dec 2026: "ok w1 karo"): namaz times and Ramzan 2027 Sehri/Iftar for
 * 32 world cities where many Indians (and Bangladeshis/Nepalis) live: Gulf, UK, USA, Canada, Australia, SE Asia.
 * Same pages as the Indian ones (/namaz-time/<slug>/, /ramzan/<slug>/), in hi, en, bn.
 *
 * Calculated, not copied (same NOAA sun formulas as src/namaz.mjs), but with the method each region's timetables
 * use (printed on every page). Times are worked out in UTC and shown with the city's IANA time zone through Intl,
 * so daylight saving (UK, USA, Canada, Australia) is always right. UK/Canada cities (lat > 48°) use the
 * "angle-based" high-latitude rule, so Fajr/Isha exist in summer too. Umm al-Qura: Isha = Maghrib + 90 min
 * (120 in Ramzan, read from Intl's islamic-umalqura calendar).
 * Ramzan 1448: Umm al-Qura 1 Ramadan = 8 Feb 2027 (Intl), so 8 Feb is the expected first fast abroad;
 * Nepal/Bangladesh follow local sighting like India (~9 Feb). Always "expected" + "follow your masjid".
 */
import { qiblaCompass } from './qibla-compass.mjs';
const RAD = Math.PI / 180;

// method: [fajr angle, isha angle, isha minutes after maghrib (0 = use angle), high-latitude rule]
const METHODS = {
  uq: { m: [18.5, 0, 90, 0], name: { en: 'Umm al-Qura (Makkah)', hi: 'उम्म-उल-क़ुरा (मक्का)', bn: 'উম্মুল কুরা (মক্কা)' } },
  uae: { m: [18.2, 18.2, 0, 0], name: { en: 'UAE Awqaf', hi: 'UAE औक़ाफ़', bn: 'UAE আওকাফ' } },
  qa: { m: [18, 0, 90, 0], name: { en: 'Qatar Awqaf', hi: 'क़तर औक़ाफ़', bn: 'কাতার আওকাফ' } },
  kw: { m: [18, 17.5, 0, 0], name: { en: 'Kuwait', hi: 'कुवैत', bn: 'কুয়েত' } },
  k18: { m: [18, 18, 0, 0], name: { en: 'Karachi (18°/18°)', hi: 'कराची (18°/18°)', bn: 'করাচি (১৮°/১৮°)' } },
  mwl: { m: [18, 17, 0, 0], name: { en: 'Muslim World League', hi: 'मुस्लिम वर्ल्ड लीग', bn: 'মুসলিম ওয়ার্ল্ড লিগ' } },
  mwlH: { m: [18, 17, 0, 1], name: { en: 'Muslim World League + high-latitude rule', hi: 'मुस्लिम वर्ल्ड लीग + ऊँचे अक्षांश का नियम', bn: 'মুসলিম ওয়ার্ল্ড লিগ + উচ্চ অক্ষাংশের নিয়ম' } },
  isna: { m: [15, 15, 0, 0], name: { en: 'ISNA (North America)', hi: 'ISNA (उत्तरी अमेरिका)', bn: 'ISNA (উত্তর আমেরিকা)' } },
  isnaH: { m: [15, 15, 0, 1], name: { en: 'ISNA (North America) + high-latitude rule', hi: 'ISNA (उत्तरी अमेरिका) + ऊँचे अक्षांश का नियम', bn: 'ISNA (উত্তর আমেরিকা) + উচ্চ অক্ষাংশের নিয়ম' } },
  sea: { m: [20, 18, 0, 0], name: { en: 'MUIS / JAKIM (20°/18°)', hi: 'MUIS / JAKIM (20°/18°)', bn: 'MUIS / JAKIM (২০°/১৮°)' } },
};
const mDesc = (code, k) => {
  const [f, i, im, hl] = METHODS[k].m, n = METHODS[k].name[code];
  const isha = im ? { hinglish: `Isha Maghrib ke ${im} minute baad (Ramzan mein ${im + 30})`, en: `Isha ${im} min after Maghrib (${im + 30} in Ramzan)`, hi: `इशा मग़रिब के ${im} मिनट बाद (रमज़ान में ${im + 30})`, bn: `এশা মাগরিবের ${im} মিনিট পরে (রমজানে ${im + 30})` }[code] : { en: `Isha ${i}°`, hinglish: `Isha ${i}°`, hi: `इशा ${i}°`, bn: `এশা ${i}°` }[code];
  const hlT = hl ? { hinglish: '; garmiyon mein jab aasmaan poora andhera nahi hota, tab Fajr aur Isha raat ke hisse ("angle-based" niyam) se', en: '; in summer, when the sky never gets fully dark, Fajr and Isha use the "angle-based" share of the night', hi: '; गर्मियों में जब आसमान पूरा अँधेरा नहीं होता, तब फ़ज्र और इशा रात के हिस्से ("एंगल-बेस्ड" नियम) से', bn: '; গ্রীষ্মে আকাশ পুরো অন্ধকার না হলে ফজর আর এশা রাতের অংশ ("অ্যাঙ্গেল-বেসড" নিয়ম) দিয়ে' }[code] : '';
  return `${n}: ${{ en: 'Fajr', hinglish: 'Fajr', hi: 'फ़ज्र', bn: 'ফজর' }[code]} ${f}°, ${isha}${hlT}`;
};

const CN = {
  AE: { en: 'UAE', hi: 'UAE', bn: 'সংযুক্ত আরব আমিরাত', fx: 'AED', m: 'uae', s: '2027-02-08' },
  SA: { en: 'Saudi Arabia', hi: 'सऊदी अरब', bn: 'সৌদি আরব', fx: 'SAR', m: 'uq', s: '2027-02-08' },
  QA: { en: 'Qatar', hi: 'क़तर', bn: 'কাতার', fx: 'QAR', m: 'qa', s: '2027-02-08' },
  KW: { en: 'Kuwait', hi: 'कुवैत', bn: 'কুয়েত', fx: 'KWD', m: 'kw', s: '2027-02-08' },
  OM: { en: 'Oman', hi: 'ओमान', bn: 'ওমান', fx: 'OMR', m: 'k18', s: '2027-02-08' },
  BH: { en: 'Bahrain', hi: 'बहरीन', bn: 'বাহরাইন', fx: 'BHD', m: 'mwl', s: '2027-02-08' },
  GB: { en: 'UK', hi: 'ब्रिटेन', bn: 'যুক্তরাজ্য', fx: 'GBP', m: 'mwlH', s: '2027-02-08' },
  US: { en: 'USA', hi: 'अमेरिका', bn: 'যুক্তরাষ্ট্র', fx: 'USD', m: 'isna', s: '2027-02-08' },
  CA: { en: 'Canada', hi: 'कनाडा', bn: 'কানাডা', fx: 'CAD', m: 'isnaH', s: '2027-02-08' },
  AU: { en: 'Australia', hi: 'ऑस्ट्रेलिया', bn: 'অস্ট্রেলিয়া', fx: 'AUD', m: 'mwl', s: '2027-02-08' },
  SG: { en: 'Singapore', hi: 'सिंगापुर', bn: 'সিঙ্গাপুর', fx: 'SGD', m: 'sea', s: '2027-02-08' },
  MY: { en: 'Malaysia', hi: 'मलेशिया', bn: 'মালয়েশিয়া', fx: 'MYR', m: 'sea', s: '2027-02-08' },
  NP: { en: 'Nepal', hi: 'नेपाल', bn: 'নেপাল', fx: 'NPR', m: 'k18', s: '2027-02-09' },
  BD: { en: 'Bangladesh', hi: 'बांग्लादेश', bn: 'বাংলাদেশ', fx: 'BDT', m: 'k18', s: '2027-02-09' },
};
// How each country fixes the start of Ramzan and Eid (general practice; the page always says "follow your masjid")
const MOON = {
  SA: { en: 'In Saudi Arabia the Supreme Court announces the start of Ramzan and Eid after the moon is sighted; the Umm al-Qura calendar is the official calendar.', hi: 'सऊदी अरब में रमज़ान और ईद की शुरुआत चाँद दिखने के बाद सुप्रीम कोर्ट एलान करता है; सरकारी कैलेंडर उम्म-उल-क़ुरा है।', bn: 'সৌদি আরবে চাঁদ দেখার পর সুপ্রিম কোর্ট রমজান আর ঈদের শুরু ঘোষণা করে; সরকারি ক্যালেন্ডার উম্মুল কুরা।' },
  GULF: { en: 'The country’s moon-sighting committee announces Ramzan and Eid. It is usually the same day as Saudi Arabia, but it can differ by a day.', hi: 'रमज़ान और ईद का एलान देश की चाँद कमेटी करती है। अक्सर सऊदी अरब वाले दिन ही होता है, पर एक दिन का फ़र्क़ भी हो सकता है।', bn: 'রমজান আর ঈদ ঘোষণা করে দেশের চাঁদ দেখা কমিটি। সাধারণত সৌদি আরবের দিনেই হয়, তবে এক দিন তফাতও হতে পারে।' },
  GB: { en: 'UK masjids do not all follow one rule: many follow Saudi Arabia’s announcement, others wait for a local or regional moon sighting. So two masjids in the same city can start a day apart. Follow your own masjid.', hi: 'UK की मस्जिदें एक ही नियम नहीं मानतीं: कई सऊदी अरब के एलान के साथ चलती हैं, कुछ स्थानीय या आसपास के इलाक़े में चाँद दिखने का इंतज़ार करती हैं। इसलिए एक ही शहर की दो मस्जिदों में एक दिन का फ़र्क़ हो सकता है। अपनी मस्जिद को मानें।', bn: 'UK-র মসজিদগুলো এক নিয়ম মানে না: অনেকে সৌদি আরবের ঘোষণা মানে, কেউ স্থানীয় বা আশপাশের চাঁদ দেখার অপেক্ষা করে। তাই একই শহরের দুই মসজিদে এক দিন তফাত হতে পারে। নিজের মসজিদকে মানুন।' },
  NA: { en: 'In North America the Fiqh Council of North America and ISNA fix the dates in advance by astronomical calculation; many masjids follow them, others wait for a local moon sighting.', hi: 'उत्तरी अमेरिका में फ़िक़्ह काउंसिल ऑफ़ नॉर्थ अमेरिका और ISNA खगोलीय हिसाब से तारीख़ें पहले ही तय कर देती हैं; कई मस्जिदें इन्हें मानती हैं, कुछ स्थानीय चाँद दिखने का इंतज़ार करती हैं।', bn: 'উত্তর আমেরিকায় ফিকহ কাউন্সিল অব নর্থ আমেরিকা আর ISNA জ্যোতির্বিজ্ঞানের হিসাবে আগেই তারিখ ঠিক করে; অনেক মসজিদ তা মানে, কেউ স্থানীয় চাঁদ দেখার অপেক্ষা করে।' },
  AU: { en: 'In Australia the Australian National Imams Council announces the dates; some groups follow a local moon sighting instead.', hi: 'ऑस्ट्रेलिया में ऑस्ट्रेलियन नेशनल इमाम्स काउंसिल तारीख़ों का एलान करती है; कुछ समूह स्थानीय चाँद दिखने को मानते हैं।', bn: 'অস্ট্রেলিয়ায় অস্ট্রেলিয়ান ন্যাশনাল ইমামস কাউন্সিল তারিখ ঘোষণা করে; কিছু গোষ্ঠী স্থানীয় চাঁদ দেখা মানে।' },
  SG: { en: 'In Singapore MUIS (Islamic Religious Council of Singapore) announces Ramzan and Eid.', hi: 'सिंगापुर में MUIS (इस्लामिक रिलीजियस काउंसिल ऑफ़ सिंगापुर) रमज़ान और ईद का एलान करती है।', bn: 'সিঙ্গাপুরে MUIS (ইসলামিক রিলিজিয়াস কাউন্সিল অব সিঙ্গাপুর) রমজান আর ঈদ ঘোষণা করে।' },
  MY: { en: 'In Malaysia the Keeper of the Rulers’ Seal announces Ramzan and Eid after the moon sighting (rukyah).', hi: 'मलेशिया में चाँद देखने (रुक्यह) के बाद शाही मुहर के रखवाले (Keeper of the Rulers’ Seal) रमज़ान और ईद का एलान करते हैं।', bn: 'মালয়েশিয়ায় চাঁদ দেখার (রুকইয়াহ) পর রাজকীয় সিলমোহরের রক্ষক (Keeper of the Rulers’ Seal) রমজান আর ঈদ ঘোষণা করেন।' },
  NP: { en: 'In Nepal local Islamic bodies announce Ramzan and Eid after the moon is sighted; the date is often the same as in India.', hi: 'नेपाल में चाँद दिखने के बाद स्थानीय इस्लामी संस्थाएँ रमज़ान और ईद का एलान करती हैं; तारीख़ अक्सर भारत जैसी ही होती है।', bn: 'নেপালে চাঁদ দেখার পর স্থানীয় ইসলামি সংস্থা রমজান আর ঈদ ঘোষণা করে; তারিখ প্রায়ই ভারতের মতো।' },
  BD: { en: 'In Bangladesh the National Moon Sighting Committee announces Ramzan and Eid; it is often one day after Saudi Arabia.', hi: 'बांग्लादेश में जातीय चाँद देखने वाली कमेटी रमज़ान और ईद का एलान करती है; अक्सर सऊदी अरब से एक दिन बाद।', bn: 'বাংলাদেশে জাতীয় চাঁদ দেখা কমিটি রমজান আর ঈদ ঘোষণা করে; প্রায়ই সৌদি আরবের এক দিন পরে।' },
};
// Hinglish (2 Jan 2027): country and method names stay as in English; the moon notes are our own Hinglish
for (const k of Object.keys(METHODS)) METHODS[k].name.hinglish = METHODS[k].name.en;
for (const k of Object.keys(CN)) CN[k].hinglish = CN[k].en;
Object.assign(MOON.SA, { hinglish: 'Saudi Arab mein Ramzan aur Eid ki shuruaat chaand dikhne ke baad Supreme Court elaan karta hai; sarkaari calendar Umm al-Qura hai.' });
Object.assign(MOON.GULF, { hinglish: 'Ramzan aur Eid ka elaan desh ki chaand committee karti hai. Aksar Saudi Arab wale din hi hota hai, lekin ek din ka farq bhi ho sakta hai.' });
Object.assign(MOON.GB, { hinglish: 'UK ki masjidein ek hi niyam nahi maantin: kai Saudi Arab ke elaan ke saath chalti hain, kai local ya regional chaand dikhne ka intezaar karti hain. Isliye ek hi shehar ki do masjidon mein ek din ka farq ho sakta hai. Apni masjid ke hisaab se chalein.' });
Object.assign(MOON.NA, { hinglish: 'North America mein Fiqh Council of North America aur ISNA astronomical hisaab se tareekhein pehle hi tay kar deti hain; bahut masjidein inhe maanti hain, kuch local chaand dikhne ka intezaar karti hain.' });
Object.assign(MOON.AU, { hinglish: 'Australia mein Australian National Imams Council tareekhon ka elaan karti hai; kuch groups local chaand dikhne ko maante hain.' });
Object.assign(MOON.SG, { hinglish: 'Singapore mein MUIS (Islamic Religious Council of Singapore) Ramzan aur Eid ka elaan karti hai.' });
Object.assign(MOON.MY, { hinglish: 'Malaysia mein chaand dekhne (rukyah) ke baad Keeper of the Rulers’ Seal Ramzan aur Eid ka elaan karte hain.' });
Object.assign(MOON.NP, { hinglish: 'Nepal mein chaand dikhne ke baad local Islamic sansthaayein Ramzan aur Eid ka elaan karti hain; tareekh aksar India jaisi hi hoti hai.' });
Object.assign(MOON.BD, { hinglish: 'Bangladesh mein National Moon Sighting Committee Ramzan aur Eid ka elaan karti hai; aksar Saudi Arab se ek din baad.' });
const moonOf = (cc) => MOON[cc] || ({ AE: 1, QA: 1, KW: 1, OM: 1, BH: 1 }[cc] ? MOON.GULF : cc === 'US' || cc === 'CA' ? MOON.NA : null);

// slug, en, hi, bn, country, lat, lon, tz, /time/ page
export const WORLD = [
  ['dubai', 'Dubai', 'दुबई', 'দুবাই', 'AE', 25.2048, 55.2708, 'Asia/Dubai', 'dubai'],
  ['abu-dhabi', 'Abu Dhabi', 'अबू धाबी', 'আবু ধাবি', 'AE', 24.4539, 54.3773, 'Asia/Dubai', 'abu-dhabi'],
  ['sharjah', 'Sharjah', 'शारजाह', 'শারজাহ', 'AE', 25.3463, 55.4209, 'Asia/Dubai', 'dubai'],
  ['riyadh', 'Riyadh', 'रियाद', 'রিয়াদ', 'SA', 24.7136, 46.6753, 'Asia/Riyadh', 'saudi-arabia'],
  ['jeddah', 'Jeddah', 'जेद्दा', 'জেদ্দা', 'SA', 21.4858, 39.1925, 'Asia/Riyadh', 'saudi-arabia'],
  ['makkah', 'Makkah', 'मक्का', 'মক্কা', 'SA', 21.4225, 39.8262, 'Asia/Riyadh', 'saudi-arabia'],
  ['madinah', 'Madinah', 'मदीना', 'মদিনা', 'SA', 24.4672, 39.6024, 'Asia/Riyadh', 'saudi-arabia'],
  ['dammam', 'Dammam', 'दम्माम', 'দাম্মাম', 'SA', 26.4207, 50.0888, 'Asia/Riyadh', 'saudi-arabia'],
  ['doha', 'Doha', 'दोहा', 'দোহা', 'QA', 25.2854, 51.531, 'Asia/Qatar', 'qatar'],
  ['kuwait-city', 'Kuwait City', 'कुवैत सिटी', 'কুয়েত সিটি', 'KW', 29.3759, 47.9774, 'Asia/Kuwait', 'kuwait'],
  ['muscat', 'Muscat', 'मस्कट', 'মাস্কাট', 'OM', 23.588, 58.3829, 'Asia/Muscat', 'oman'],
  ['manama', 'Manama', 'मनामा', 'মানামা', 'BH', 26.2285, 50.586, 'Asia/Bahrain', 'bahrain'],
  ['london', 'London', 'लंदन', 'লন্ডন', 'GB', 51.5074, -0.1278, 'Europe/London', 'london'],
  ['birmingham', 'Birmingham', 'बर्मिंघम', 'বার্মিংহাম', 'GB', 52.4862, -1.8904, 'Europe/London', 'london'],
  ['manchester', 'Manchester', 'मैनचेस्टर', 'ম্যানচেস্টার', 'GB', 53.4808, -2.2426, 'Europe/London', 'london'],
  ['leicester', 'Leicester', 'लेस्टर', 'লেস্টার', 'GB', 52.6369, -1.1398, 'Europe/London', 'london'],
  ['new-york', 'New York', 'न्यूयॉर्क', 'নিউ ইয়র্ক', 'US', 40.7128, -74.006, 'America/New_York', 'new-york'],
  ['edison', 'New Jersey (Edison)', 'न्यू जर्सी (एडिसन)', 'নিউ জার্সি (এডিসন)', 'US', 40.5187, -74.4121, 'America/New_York', 'new-york'],
  ['chicago', 'Chicago', 'शिकागो', 'শিকাগো', 'US', 41.8781, -87.6298, 'America/Chicago', ''],
  ['houston', 'Houston', 'ह्यूस्टन', 'হিউস্টন', 'US', 29.7604, -95.3698, 'America/Chicago', ''],
  ['dallas', 'Dallas', 'डलास', 'ডালাস', 'US', 32.7767, -96.797, 'America/Chicago', ''],
  ['bay-area', 'Bay Area (San Jose)', 'बे एरिया (सैन होज़े)', 'বে এরিয়া (সান হোসে)', 'US', 37.3382, -121.8863, 'America/Los_Angeles', 'california'],
  ['los-angeles', 'Los Angeles', 'लॉस एंजेलिस', 'লস অ্যাঞ্জেলেস', 'US', 34.0522, -118.2437, 'America/Los_Angeles', 'california'],
  ['toronto', 'Toronto', 'टोरंटो', 'টরন্টো', 'CA', 43.6532, -79.3832, 'America/Toronto', 'toronto'],
  ['mississauga', 'Mississauga', 'मिसिसॉगा', 'মিসিসাগা', 'CA', 43.589, -79.6441, 'America/Toronto', 'toronto'],
  ['vancouver', 'Vancouver', 'वैंकूवर', 'ভ্যাঙ্কুভার', 'CA', 49.2827, -123.1207, 'America/Vancouver', ''],
  ['sydney', 'Sydney', 'सिडनी', 'সিডনি', 'AU', -33.8688, 151.2093, 'Australia/Sydney', 'sydney'],
  ['melbourne', 'Melbourne', 'मेलबर्न', 'মেলবোর্ন', 'AU', -37.8136, 144.9631, 'Australia/Melbourne', 'sydney'],
  ['singapore', 'Singapore', 'सिंगापुर', 'সিঙ্গাপুর', 'SG', 1.3521, 103.8198, 'Asia/Singapore', 'singapore'],
  ['kuala-lumpur', 'Kuala Lumpur', 'कुआलालंपुर', 'কুয়ালালামপুর', 'MY', 3.139, 101.6869, 'Asia/Kuala_Lumpur', 'malaysia'],
  ['kathmandu', 'Kathmandu', 'काठमांडू', 'কাঠমান্ডু', 'NP', 27.7172, 85.324, 'Asia/Kathmandu', 'nepal'],
  ['dhaka', 'Dhaka', 'ढाका', 'ঢাকা', 'BD', 23.8103, 90.4125, 'Asia/Dhaka', 'bangladesh'],
].map(([slug, en, hi, bn, cc, lat, lon, tz, time]) => ({ slug, name: { en, hi, bn, hinglish: en }, cc, lat, lon, tz, time, method: CN[cc].m }));
export const WORLD_LANGS = ['hi', 'en', 'hinglish', 'bn']; // hinglish: 2 Jan 2027

// one function for the build (node) and the page (browser): minutes after 00:00 UTC of ymd
const CALC = `function nzW(lat,lon,ymd,M,ram){var R=Math.PI/180,d=new Date(ymd+'T12:00:00Z'),doy=Math.floor((d-Date.UTC(d.getUTCFullYear(),0,0))/864e5),g=2*Math.PI/365*(doy-1);
var eqt=229.18*(0.000075+0.001868*Math.cos(g)-0.032077*Math.sin(g)-0.014615*Math.cos(2*g)-0.040849*Math.sin(2*g));
var de=0.006918-0.399912*Math.cos(g)+0.070257*Math.sin(g)-0.006758*Math.cos(2*g)+0.000907*Math.sin(2*g)-0.002697*Math.cos(3*g)+0.00148*Math.sin(3*g);
var noon=720-4*lon-eqt;function ha(alt){var c=(Math.sin(alt*R)-Math.sin(lat*R)*Math.sin(de))/(Math.cos(lat*R)*Math.cos(de));return c>1||c<-1?null:Math.acos(c)/R*4;}
function asr(f){var a=Math.atan(1/(f+Math.tan(Math.abs(lat*R-de))))/R;var h=ha(a);return h==null?null:noon+h;}
var s=ha(-0.833),sr=noon-s,ss=noon+s,f=ha(-M[0]),fa=f==null?null:noon-f,im=M[2]?(ram?M[2]+30:M[2]):0,i=im?null:ha(-M[1]),is=im?ss+im:(i==null?null:noon+i);
if(M[3]){var nt=1440-(ss-sr),pf=nt*M[0]/60;if(fa==null||sr-fa>pf)fa=sr-pf;if(!im){var pi=nt*M[1]/60;if(is==null||is-ss>pi)is=ss+pi;}}
var r=function(x){return x==null?null:Math.round(x);};return {fajr:r(fa),sunrise:r(sr),zuhr:r(noon+2),asrS:r(asr(1)),asrH:r(asr(2)),maghrib:r(ss),isha:r(is)};}`;
// eslint-disable-next-line no-new-func
const nzW = new Function(`${CALC}; return nzW;`)();
const UQ = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', { month: 'numeric', timeZone: 'UTC' });
const isRam = (ymd) => UQ.format(new Date(`${ymd}T12:00:00Z`)) === '9';
export const timesFor = (c, ymd) => nzW(c.lat, c.lon, ymd, METHODS[c.method].m, isRam(ymd));
const at = (ymd, m) => new Date(Date.parse(`${ymd}T00:00:00Z`) + m * 60000);
const fmtCache = {};
export const hmT = (ymd, m, tz) => { if (m == null) return '—'; const f = fmtCache[tz] || (fmtCache[tz] = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', hour12: true, timeZone: tz })); return f.format(at(ymd, m)); };
const localYmd = (tz, d = new Date()) => new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(d);
const addD = (ymd, n) => new Date(Date.parse(`${ymd}T00:00:00Z`) + n * 864e5).toISOString().slice(0, 10);
const qibla = (lat, lon) => { const k = [21.4225 * RAD, 39.8262 * RAD], p = lat * RAD, dl = k[1] - lon * RAD; return (Math.atan2(Math.sin(dl), Math.cos(p) * Math.tan(k[0]) - Math.sin(p) * Math.cos(dl)) / RAD + 360) % 360; };
const kmTo = (a, b) => { const p1 = a.lat * RAD, p2 = b.lat * RAD, dp = p2 - p1, dl = (b.lon - a.lon) * RAD, x = Math.sin(dp / 2) ** 2 + Math.cos(p1) * Math.cos(p2) * Math.sin(dl / 2) ** 2; return 6371 * 2 * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x)); };
const MAKKAH = { lat: 21.4225, lon: 39.8262 };
const LOC = { hi: 'hi-IN', en: 'en-GB', bn: 'bn-IN', hinglish: 'en-GB' };
const dLabel = (code, ymd) => new Intl.DateTimeFormat(LOC[code], { day: 'numeric', month: 'short', weekday: 'short', timeZone: 'UTC' }).format(new Date(`${ymd}T00:00:00Z`));
const dLong = (code, ymd) => new Intl.DateTimeFormat(LOC[code], { day: 'numeric', month: 'long', weekday: 'long', timeZone: 'UTC' }).format(new Date(`${ymd}T00:00:00Z`));
const Dg = (code, s) => (code === 'bn' ? String(s).replace(/\d/g, (x) => '০১২৩৪৫৬৭৮৯'[x]) : String(s));
const dur = (code, m) => { const h = Math.floor(m / 60), mm = m % 60; return code === 'hi' ? `${h} घंटे ${mm} मिनट` : code === 'bn' ? `${Dg('bn', h)} ঘণ্টা ${Dg('bn', mm)} মিনিট` : code === 'hinglish' ? `${h} ghante ${mm} minute` : `${h} h ${mm} min`; };
// offset from India in minutes on a date (positive = ahead of India)
const offMin = (tz, ymd) => { const d = new Date(`${ymd}T12:00:00Z`), p = (z) => { const o = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: z, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric' }).formatToParts(d).map((x) => [x.type, x.value])); return Date.UTC(o.year, o.month - 1, o.day, o.hour, o.minute); }; return Math.round((p(tz) - p('Asia/Kolkata')) / 60000); };
const offText = (code, m) => {
  if (m === 0) return { hinglish: 'India jaisa hi time', en: 'the same time as India', hi: 'भारत जैसा ही समय', bn: 'ভারতের একই সময়' }[code];
  const a = Math.abs(m), h = Math.floor(a / 60), mm = a % 60;
  const t = code === 'hi' ? `${h ? `${h} घंटे` : ''}${h && mm ? ' ' : ''}${mm ? `${mm} मिनट` : ''}` : code === 'bn' ? `${h ? `${Dg('bn', h)} ঘণ্টা` : ''}${h && mm ? ' ' : ''}${mm ? `${Dg('bn', mm)} মিনিট` : ''}` : code === 'hinglish' ? `${h ? `${h} ghante` : ''}${h && mm ? ' ' : ''}${mm ? `${mm} minute` : ''}` : `${h ? `${h} h` : ''}${h && mm ? ' ' : ''}${mm ? `${mm} min` : ''}`;
  return { hinglish: `India se ${t} ${m > 0 ? 'aage' : 'peeche'}`, en: `${t} ${m > 0 ? 'ahead of' : 'behind'} India`, hi: `भारत से ${t} ${m > 0 ? 'आगे' : 'पीछे'}`, bn: `ভারতের চেয়ে ${t} ${m > 0 ? 'এগিয়ে' : 'পিছিয়ে'}` }[code];
};

const TX = {
  hi: {
    names: ['फ़ज्र', 'सूर्योदय', 'ज़ुहर', 'अस्र (शाफ़ई)', 'अस्र (हनफ़ी)', 'मग़रिब', 'इशा'],
    worldH: '🌍 दुनिया के शहर — खाड़ी देश, UK, अमेरिका, कनाडा, ऑस्ट्रेलिया', worldL: 'विदेश में रहते हैं? इन शहरों के समय वहीं के तरीक़े और वहीं के टाइम ज़ोन (समर टाइम समेत) से निकाले गए हैं।',
    nT: (n, cn) => `${n} (${cn}) में आज का नमाज़ का समय — फ़ज्र, ज़ुहर, अस्र, मग़रिब, इशा | NextGrade`,
    nD: (n, f, m, cn) => `${n}, ${cn} में आज का नमाज़ का समय: फ़ज्र ${f}, मग़रिब ${m} (स्थानीय समय)। ज़ुहर, अस्र (शाफ़ई और हनफ़ी), इशा, 30 दिन की टेबल, क़िबला की दिशा और भारत से समय का फ़र्क़।`,
    nH1: (n) => `${n} में नमाज़ का समय`, today: 'आज', next30: 'अगले 30 दिन', date: 'तारीख़', local: (tz) => `सभी समय स्थानीय (${tz}) हैं।`,
    methodH: 'यह समय किस तरीक़े से', method: (d) => `${d}। असर के दोनों समय दिखाए गए हैं: शाफ़ई (और मालिकी, हंबली) और हनफ़ी। हिसाब से निकाले गए समय (±1–2 मिनट) — जमाअत का समय अपनी मस्जिद से देखें।`,
    indiaH: 'भारत से समय का फ़र्क़', india: (n, o, m, i) => `आज ${n} का समय ${o} है। जब यहाँ मग़रिब (${m}) होती है, तब भारत में ${i} बजे होते हैं — घर पर फ़ोन करने का समय सोचते वक़्त काम आता है।`,
    qH: (n) => `${n} से क़िबला की दिशा`, q: (n, b, k) => `${n} से क़िबला (काबा, मक्का) लगभग ${b}° पर है — उत्तर से घड़ी की सुई की दिशा में ${b}°। मक्का यहाँ से लगभग ${k} किमी दूर है। फ़ोन का कंपास लोहे और चुंबक से दूर रखें।`,
    qHere: 'आप मक्का में ही हैं — क़िबला की दिशा मस्जिद-अल-हराम की ओर है।',
    jH: 'जुमा की नमाज़', j: (z) => `जुमा ज़ुहर के वक़्त होता है — आज ज़ुहर ${z} से। ख़ुतबा और जमाअत का समय हर मस्जिद में अलग होता है; विदेश में कई मस्जिदें दो जमाअत भी करती हैं।`,
    moonH: (cn) => `${cn} में रमज़ान और ईद की तारीख़ कैसे तय होती है`,
    rz: (n) => `🌙 ${n} रमज़ान 2027 सेहरी-इफ़्तार टाइम टेबल →`, nz: (n) => `🕌 ${n} में आज का नमाज़ का समय →`, near: 'दूसरे शहर', india200: 'भारत के 200 शहर →', timeL: (n) => `🕐 ${n} में अभी कितने बजे हैं →`, fxL: (c) => `💱 ${c} से रुपया →`,
    faqH: 'अक्सर पूछे जाने वाले सवाल',
    nFaq: (n, cn, f, m, mt) => [[`${n} में आज फ़ज्र कब है?`, `आज ${n} में फ़ज्र ${f} (स्थानीय समय) से शुरू है और मग़रिब ${m} पर है।`], [`${n} के समय किस तरीक़े से निकाले गए हैं?`, `${mt}। ${cn} की ज़्यादातर टाइम टेबल यही या इससे मिलता-जुलता तरीक़ा अपनाती हैं; अपनी मस्जिद का कैलेंडर ही अंतिम मानें।`]],
    rT: (n, cn) => `${n} सेहरी इफ़्तार टाइम टेबल 2027 — रमज़ान कैलेंडर (${cn}) | NextGrade`,
    rD: (n, cn, d, s, i) => `${n}, ${cn} में रमज़ान 2027 का सेहरी और इफ़्तार समय (स्थानीय): पहले रोज़े (${d}) पर सेहरी ${s} तक, इफ़्तार ${i}। पूरे 30 दिन, भारत के समय के साथ।`,
    rH1: (n) => `${n} सेहरी-इफ़्तार टाइम टेबल — रमज़ान 2027`,
    ans: (n, d, s, i, se, ie) => `${n} में रमज़ान 2027 का पहला रोज़ा लगभग ${d} को होने की उम्मीद है। उस दिन सेहरी का आख़िरी वक़्त ${s} और इफ़्तार ${i} (स्थानीय समय) है। आख़िरी रोज़े तक सेहरी ${se} और इफ़्तार ${ie} हो जाएगा।`,
    cols: ['रोज़ा', 'तारीख़', 'सेहरी ख़त्म', 'इफ़्तार', 'इफ़्तार (भारत में)'],
    rNote: (mt) => `सेहरी = सुबह-ए-सादिक़ (फ़ज्र), इफ़्तार = सूर्यास्त। तरीक़ा: ${mt}। एहतियात के लिए सेहरी 3–5 मिनट पहले ख़त्म करें। रमज़ान की शुरुआत चाँद पर एक दिन आगे-पीछे हो सकती है — अपनी मस्जिद के एलान को मानें।`,
    longH: (n) => `${n} में रोज़ा कितने घंटे का`, long: (a, b) => `पहले रोज़े पर लगभग ${a} और आख़िरी रोज़े पर लगभग ${b}।`,
    dstH: 'समर टाइम (DST) का ध्यान', dst: (d) => `इस रमज़ान के बीच ${d} को घड़ियाँ एक घंटा आगे/पीछे होंगी। ऊपर की टेबल में यह पहले से जोड़ा गया है, इसलिए उस दिन सेहरी-इफ़्तार का समय अचानक एक घंटा बदला हुआ दिखेगा।`,
    callH: 'भारत में घरवालों के साथ', call: (n, o) => `${n} का समय ${o} है। टेबल का आख़िरी कॉलम बताता है कि आपके इफ़्तार के वक़्त भारत में कितने बजे होंगे — घरवालों को वीडियो कॉल करने के लिए।`,
    eidH: 'ईद-उल-फ़ित्र 2027', eid: (d) => `29 या 30 रोज़ों के बाद चाँद दिखने पर ईद होगी — यहाँ लगभग ${d}। एलान का इंतज़ार करें।`,
    rFaq: (n, d, s, i) => [[`${n} में रमज़ान 2027 कब शुरू होगा?`, `पहला रोज़ा लगभग ${d} को होने की उम्मीद है; चाँद दिखने पर एक दिन का फ़र्क़ हो सकता है।`], [`${n} में पहले रोज़े पर सेहरी और इफ़्तार कब है?`, `सेहरी ${s} तक और इफ़्तार ${i} (स्थानीय समय)।`]],
    eidD: { '2027-02-08': '9 या 10 मार्च 2027', '2027-02-09': '10 या 11 मार्च 2027' },
  },
  en: {
    names: ['Fajr', 'Sunrise', 'Zuhr', 'Asr (Shafi)', 'Asr (Hanafi)', 'Maghrib', 'Isha'],
    worldH: '🌍 World cities — Gulf, UK, USA, Canada, Australia', worldL: 'Living abroad? These cities use the local calculation method and the local time zone (summer time included).',
    nT: (n, cn) => `Namaz Time in ${n}, ${cn} Today — Fajr, Zuhr, Asr, Maghrib, Isha | NextGrade`,
    nD: (n, f, m, cn) => `Prayer times in ${n}, ${cn} today: Fajr ${f}, Maghrib ${m} (local time). Zuhr, Asr (Shafi and Hanafi), Isha, a 30-day table, the Qibla direction and the time difference with India.`,
    nH1: (n) => `Namaz time in ${n}`, today: 'Today', next30: 'Next 30 days', date: 'Date', local: (tz) => `All times are local (${tz}).`,
    methodH: 'How these times are calculated', method: (d) => `${d}. Both Asr times are shown: Shafi (also Maliki, Hanbali) and Hanafi. Times are calculated (±1–2 min); check your masjid for jamaat times.`,
    indiaH: 'Time difference with India', india: (n, o, m, i) => `${n} is ${o} today. When it is Maghrib here (${m}), it is ${i} in India — handy when you plan a call home.`,
    qH: (n) => `Qibla direction from ${n}`, q: (n, b, k) => `From ${n} the Qibla (the Kaaba, Makkah) is at about ${b}° — ${b}° clockwise from north. Makkah is about ${k} km away. Keep your phone compass away from iron and magnets.`,
    qHere: 'You are in Makkah itself — the Qibla is towards Masjid al-Haram.',
    jH: 'Jumma prayer', j: (z) => `Jumma is prayed at Zuhr time — today Zuhr begins at ${z}. Khutba and jamaat times differ by masjid; abroad many masjids hold two Jumma jamaats.`,
    moonH: (cn) => `How Ramzan and Eid dates are fixed in ${cn}`,
    rz: (n) => `🌙 ${n} Ramzan 2027 Sehri & Iftar time table →`, nz: (n) => `🕌 Namaz time in ${n} today →`, near: 'Other cities', india200: '200 Indian cities →', timeL: (n) => `🕐 Time in ${n} now →`, fxL: (c) => `💱 ${c} to rupee →`,
    faqH: 'Frequently asked questions',
    nFaq: (n, cn, f, m, mt) => [[`When is Fajr in ${n} today?`, `Today Fajr in ${n} begins at ${f} (local time) and Maghrib is at ${m}.`], [`Which method is used for ${n}?`, `${mt}. Most timetables in ${cn} use this or a very similar method; your masjid’s calendar has the final word.`]],
    rT: (n, cn) => `${n} Sehri Iftar Time Table 2027 — Ramadan Calendar (${cn}) | NextGrade`,
    rD: (n, cn, d, s, i) => `Ramadan 2027 Sehri and Iftar times for ${n}, ${cn} (local time): on the first fast (${d}) Sehri ends at ${s}, Iftar at ${i}. All 30 days, with India time.`,
    rH1: (n) => `${n} Sehri & Iftar Time Table — Ramzan 2027`,
    ans: (n, d, s, i, se, ie) => `In ${n} the first fast of Ramzan 2027 is expected on about ${d}. That day Sehri ends at ${s} and Iftar is at ${i} (local time). By the last fast, Sehri ends at ${se} and Iftar is at ${ie}.`,
    cols: ['Roza', 'Date', 'Sehri ends', 'Iftar', 'Iftar (India time)'],
    rNote: (mt) => `Sehri = Subah Sadiq (Fajr), Iftar = sunset. Method: ${mt}. As a precaution, finish Sehri 3–5 minutes earlier. The start of Ramzan can shift by a day with the moon — follow your masjid’s announcement.`,
    longH: (n) => `How long is the fast in ${n}`, long: (a, b) => `About ${a} on the first fast and ${b} on the last.`,
    dstH: 'Watch out for summer time (DST)', dst: (d) => `The clocks change on ${d}, in the middle of this Ramzan. The table already includes it, so Sehri and Iftar jump by about an hour that day.`,
    callH: 'With family in India', call: (n, o) => `${n} is ${o}. The last column shows what time it is in India at your Iftar — for the video call home.`,
    eidH: 'Eid ul-Fitr 2027', eid: (d) => `After 29 or 30 fasts, Eid comes with the moon sighting — here around ${d}. Wait for the announcement.`,
    rFaq: (n, d, s, i) => [[`When does Ramzan 2027 start in ${n}?`, `The first fast is expected on about ${d}; the moon sighting can move it by a day.`], [`What are Sehri and Iftar times in ${n} on the first fast?`, `Sehri ends at ${s} and Iftar is at ${i} (local time).`]],
    eidD: { '2027-02-08': '9 or 10 March 2027', '2027-02-09': '10 or 11 March 2027' },
  },
  bn: {
    names: ['ফজর', 'সূর্যোদয়', 'জোহর', 'আসর (শাফেয়ি)', 'আসর (হানাফি)', 'মাগরিব', 'এশা'],
    worldH: '🌍 বিশ্বের শহর — উপসাগরীয় দেশ, UK, আমেরিকা, কানাডা, অস্ট্রেলিয়া', worldL: 'বিদেশে থাকেন? এই শহরগুলোর সময় সেখানকার পদ্ধতি আর সেখানকার টাইম জোন (গ্রীষ্মকালীন সময় সহ) দিয়ে বের করা।',
    nT: (n, cn) => `${n} (${cn}) আজকের নামাজের সময় — ফজর, জোহর, আসর, মাগরিব, এশা | NextGrade`,
    nD: (n, f, m, cn) => `${n}, ${cn} — আজকের নামাজের সময়: ফজর ${f}, মাগরিব ${m} (স্থানীয় সময়)। জোহর, আসর (শাফেয়ি আর হানাফি), এশা, ৩০ দিনের সময়সূচি, কিবলার দিক আর ভারতের সঙ্গে সময়ের তফাত।`,
    nH1: (n) => `${n} — নামাজের সময়`, today: 'আজ', next30: 'পরের ৩০ দিন', date: 'তারিখ', local: (tz) => `সব সময় স্থানীয় (${tz})।`,
    methodH: 'সময় কোন পদ্ধতিতে', method: (d) => `${d}। আসরের দুটো সময়ই দেওয়া আছে: শাফেয়ি (আর মালেকি, হাম্বলি) আর হানাফি। সময় হিসাব করে বের করা (±১–২ মিনিট) — জামাতের সময় নিজের মসজিদে জেনে নিন।`,
    indiaH: 'ভারতের সঙ্গে সময়ের তফাত', india: (n, o, m, i) => `আজ ${n}-এর সময় ${o}। এখানে যখন মাগরিব (${m}), ভারতে তখন ${i} — বাড়িতে ফোন করার সময় ঠিক করতে কাজে লাগে।`,
    qH: (n) => `${n} থেকে কিবলার দিক`, q: (n, b, k) => `${n} থেকে কিবলা (কাবা, মক্কা) প্রায় ${b}° — উত্তর থেকে ঘড়ির কাঁটার দিকে ${b}°। মক্কা এখান থেকে প্রায় ${k} কিমি। ফোনের কম্পাস লোহা আর চুম্বক থেকে দূরে রাখুন।`,
    qHere: 'আপনি মক্কাতেই আছেন — কিবলা মসজিদুল হারামের দিকে।',
    jH: 'জুমার নামাজ', j: (z) => `জুমা জোহরের সময়ে — আজ জোহর শুরু ${z}। খুতবা আর জামাতের সময় মসজিদভেদে আলাদা; বিদেশে অনেক মসজিদে দুটো জুমার জামাত হয়।`,
    moonH: (cn) => `${cn}-এ রমজান আর ঈদের তারিখ কীভাবে ঠিক হয়`,
    rz: (n) => `🌙 ${n} রমজান ২০২৭ সেহরি-ইফতারের সময়সূচি →`, nz: (n) => `🕌 ${n} — আজকের নামাজের সময় →`, near: 'অন্য শহর', india200: 'ভারতের ২০০ শহর →', timeL: (n) => `🕐 ${n}-এ এখন কটা বাজে →`, fxL: (c) => `💱 ${c} থেকে টাকা (রুপি) →`,
    faqH: 'সাধারণ প্রশ্ন',
    nFaq: (n, cn, f, m, mt) => [[`${n}-এ আজ ফজর কখন?`, `আজ ${n}-এ ফজর শুরু ${f} (স্থানীয় সময়), মাগরিব ${m}।`], [`${n}-এর সময় কোন পদ্ধতিতে?`, `${mt}। ${cn}-এর বেশিরভাগ সময়সূচি এই বা কাছাকাছি পদ্ধতি মানে; নিজের মসজিদের ক্যালেন্ডারই শেষ কথা।`]],
    rT: (n, cn) => `${n} সেহরি ইফতারের সময়সূচি ২০২৭ — রমজান ক্যালেন্ডার (${cn}) | NextGrade`,
    rD: (n, cn, d, s, i) => `${n}, ${cn} — রমজান ২০২৭-এর সেহরি আর ইফতারের সময় (স্থানীয়): প্রথম রোজায় (${d}) সেহরি ${s} পর্যন্ত, ইফতার ${i}। পুরো ৩০ দিন, ভারতের সময় সহ।`,
    rH1: (n) => `${n} সেহরি ও ইফতারের সময়সূচি — রমজান ২০২৭`,
    ans: (n, d, s, i, se, ie) => `${n}-এ রমজান ২০২৭-এর প্রথম রোজা প্রায় ${d} হওয়ার কথা। সেদিন সেহরির শেষ সময় ${s}, ইফতার ${i} (স্থানীয় সময়)। শেষ রোজায় সেহরি ${se}, ইফতার ${ie}।`,
    cols: ['রোজা', 'তারিখ', 'সেহরি শেষ', 'ইফতার', 'ইফতার (ভারতের সময়)'],
    rNote: (mt) => `সেহরি = সুবহে সাদিক (ফজর), ইফতার = সূর্যাস্ত। পদ্ধতি: ${mt}। সাবধানতার জন্য ৩–৫ মিনিট আগে সেহরি শেষ করুন। চাঁদ দেখার ওপর রমজান এক দিন আগে-পরে হতে পারে — নিজের মসজিদের ঘোষণা মানুন।`,
    longH: (n) => `${n}-এ রোজা কত ঘণ্টার`, long: (a, b) => `প্রথম রোজায় প্রায় ${a}, শেষ রোজায় প্রায় ${b}।`,
    dstH: 'গ্রীষ্মকালীন সময় (DST) খেয়াল রাখুন', dst: (d) => `এই রমজানের মাঝে ${d} ঘড়ি এক ঘণ্টা বদলাবে। টেবিলে তা আগেই ধরা আছে, তাই সেদিন সেহরি-ইফতারের সময় প্রায় এক ঘণ্টা সরে যাবে।`,
    callH: 'ভারতে পরিবারের সঙ্গে', call: (n, o) => `${n}-এর সময় ${o}। টেবিলের শেষ কলামে দেখুন আপনার ইফতারের সময় ভারতে কটা বাজে — বাড়িতে ভিডিও কলের জন্য।`,
    eidH: 'ঈদ-উল-ফিতর ২০২৭', eid: (d) => `২৯ বা ৩০ রোজার পর চাঁদ দেখা গেলে ঈদ — এখানে প্রায় ${d}। ঘোষণার অপেক্ষা করুন।`,
    rFaq: (n, d, s, i) => [[`${n}-এ রমজান ২০২৭ কবে শুরু?`, `প্রথম রোজা প্রায় ${d} হওয়ার কথা; চাঁদ দেখার ওপর এক দিন তফাত হতে পারে।`], [`${n}-এ প্রথম রোজায় সেহরি আর ইফতার কখন?`, `সেহরি ${s} পর্যন্ত, ইফতার ${i} (স্থানীয় সময়)।`]],
    eidD: { '2027-02-08': '৯ বা ১০ মার্চ ২০২৭', '2027-02-09': '১০ বা ১১ মার্চ ২০২৭' },
  },
  hinglish: {
    names: ['Fajr', 'Sooraj ugna', 'Zohar', 'Asr (Shafi)', 'Asr (Hanafi)', 'Maghrib', 'Isha'],
    worldH: '🌍 Duniya ke shehar — Gulf, UK, America, Canada, Australia', worldL: 'Videsh mein rehte hain? In shehron ka time wahin ke tareeqe aur wahin ke time zone (summer time samet) se nikala gaya hai.',
    nT: (n, cn) => `${n} Namaz Time Aaj (${cn}) — Fajr se Isha | NextGrade`,
    nD: (n, f, m, cn) => `${n}, ${cn} namaz time aaj: Fajr ${f}, Maghrib ${m} (local). Zohar, Asr, Isha, 30 din ki table, Qibla aur India se time ka farq.`,
    nH1: (n) => `${n} mein namaz ka time`, today: 'Aaj', next30: 'Agle 30 din', date: 'Tareekh', local: (tz) => `Saare time local (${tz}) hain.`,
    methodH: 'Ye time kis tareeqe se', method: (d) => `${d}. Asr ke dono time diye gaye hain: Shafi (aur Maliki, Hanbali) aur Hanafi. Hisaab se nikale gaye time (±1–2 minute) — jamaat ka time apni masjid se dekhein.`,
    indiaH: 'India se time ka farq', india: (n, o, m, i) => `Aaj ${n} ka time ${o} hai. Jab yahan Maghrib (${m}) hoti hai, tab India mein ${i} baje hote hain — ghar phone karne ka time sochte waqt kaam aata hai.`,
    qH: (n) => `${n} se Qibla ki disha`, q: (n, b, k) => `${n} se Qibla (Kaaba, Makkah) lagbhag ${b}° par hai — north se ghadi ki sui ki disha mein ${b}°. Makkah yahan se lagbhag ${k} km door hai. Phone ka compass lohe aur magnet se door rakhein.`,
    qHere: 'Aap Makkah mein hi hain — Qibla Masjid al-Haram ki taraf hai.',
    jH: 'Jumme ki namaz', j: (z) => `Jumma Zohar ke waqt hota hai — aaj Zohar ${z} se. Khutba aur jamaat ka time har masjid mein alag hota hai; videsh mein kai masjidein do jamaat bhi karti hain.`,
    moonH: (cn) => `${cn} mein Ramzan aur Eid ki tareekh kaise tay hoti hai`,
    rz: (n) => `🌙 ${n} Ramzan 2027 sehri-iftar time table →`, nz: (n) => `🕌 ${n} mein aaj ka namaz time →`, near: 'Doosre shehar', india200: 'India ke 200 shehar →', timeL: (n) => `🕐 ${n} mein abhi kitne baje hain →`, fxL: (c) => `💱 ${c} se rupee →`,
    faqH: 'Aksar poochhe jaane wale sawaal',
    nFaq: (n, cn, f, m, mt) => [[`${n} mein aaj Fajr kab hai?`, `Aaj ${n} mein Fajr ${f} (local time) se shuru hai aur Maghrib ${m} par hai.`], [`${n} ka time kis tareeqe se nikala gaya hai?`, `${mt}. ${cn} ki zyaadatar time tables yahi ya isse milta-julta tareeqa apnaati hain; apni masjid ka calendar hi aakhri maanein.`]],
    rT: (n, cn) => `${n} Sehri Iftar Time Table 2027 — Ramzan (${cn}) | NextGrade`,
    rD: (n, cn, d, s, i) => `${n}, ${cn} Ramzan 2027: pehle roze (${d}) par sehri ${s} tak, iftar ${i} (local time). Poore 30 din, India ke time ke saath.`,
    rH1: (n) => `${n} Sehri aur Iftar Time Table — Ramzan 2027`,
    ans: (n, d, s, i, se, ie) => `${n} mein Ramzan 2027 ka pehla roza lagbhag ${d} ko hone ki ummeed hai. Us din sehri ka aakhri waqt ${s} aur iftar ${i} (local time) hai. Aakhri roze tak sehri ${se} aur iftar ${ie} ho jaayega.`,
    cols: ['Roza', 'Tareekh', 'Sehri khatam', 'Iftar', 'Iftar (India time)'],
    rNote: (mt) => `Sehri = subah sadiq (Fajr), iftar = sooraj doobna. Tareeqa: ${mt}. Ehtiyaat ke liye sehri 3–5 minute pehle khatam karein. Ramzan ki shuruaat chaand par ek din aage-peeche ho sakti hai — apni masjid ke elaan ko maanein.`,
    longH: (n) => `${n} mein roza kitne ghante ka`, long: (a, b) => `Pehle roze par lagbhag ${a} aur aakhri roze par lagbhag ${b}.`,
    dstH: 'Summer time (DST) ka dhyaan', dst: (d) => `Is Ramzan ke beech ${d} ko ghadiyan ek ghanta aage/peeche hongi. Upar ki table mein ye pehle se joda gaya hai, isliye us din sehri-iftar ka time achanak ek ghanta badla hua dikhega.`,
    callH: 'India mein ghar walon ke saath', call: (n, o) => `${n} ka time ${o} hai. Table ka aakhri column batata hai ki aapke iftar ke waqt India mein kitne baje honge — ghar walon ko video call karne ke liye.`,
    eidH: 'Eid ul-Fitr 2027', eid: (d) => `29 ya 30 rozon ke baad chaand dikhne par Eid hogi — yahan lagbhag ${d}. Elaan ka intezaar karein.`,
    rFaq: (n, d, s, i) => [[`${n} mein Ramzan 2027 kab shuru hoga?`, `Pehla roza lagbhag ${d} ko hone ki ummeed hai; chaand dikhne par ek din ka farq ho sakta hai.`], [`${n} mein pehle roze par sehri aur iftar kab hai?`, `Sehri ${s} tak aur iftar ${i} (local time).`]],
    eidD: { '2027-02-08': '9 ya 10 March 2027', '2027-02-09': '10 ya 11 March 2027' },
  },
};
const KEYS = ['fajr', 'sunrise', 'zuhr', 'asrS', 'asrH', 'maghrib', 'isha'];
const ORDER = ['AE', 'SA', 'QA', 'KW', 'OM', 'BH', 'GB', 'US', 'CA', 'AU', 'SG', 'MY', 'NP', 'BD'];

/** chips for the /namaz-time/ and /ramzan/ hubs */
export function worldHubHtml(L, kind, P, esc) {
  const code = L.code, X = TX[code]; if (!X) return '';
  const hub = kind === 'ramzan' ? '/ramzan/' : '/namaz-time/';
  return `<h2 id="world">${esc(X.worldH)}</h2><p>${esc(X.worldL)}</p>${ORDER.map((cc) => `<h3>${esc(CN[cc][code])}</h3><p class="chips">${WORLD.filter((c) => c.cc === cc).map((c) => `<a class="tag" href="${P(L, `${hub}${c.slug}/`)}">${esc(c.name[code])}</a>`).join(' ')}</p>`).join('')}`;
}

export function buildWorldNamaz(L, { page, write, P, esc, T, breadcrumbLd, LANGS }) {
  const code = L.code, X = TX[code]; if (!X) return;
  const langs = LANGS.filter((l) => WORLD_LANGS.includes(l.code));
  const css = '<style>.nz-now{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:10px;margin:12px 0}.nz-now div{padding:12px;border-radius:14px;background:rgba(51,154,240,.12);text-align:center}.nz-now b{display:block;font-size:1.25rem}.nz-now .next{background:rgba(47,158,68,.2);outline:2px solid #2f9e44}.tx-ans{font-size:1.12rem;padding:14px 16px;border-radius:14px;background:rgba(47,158,68,.12);margin:12px 0}.rz-t{width:100%;border-collapse:collapse}.rz-t td,.rz-t th{padding:6px 6px;border-bottom:1px solid var(--line);font-size:14px;text-align:left;white-space:nowrap}.rz-t tr.today{background:rgba(245,159,0,.18);font-weight:700}</style>';
  const faqHtml = (faq) => `<h2>${esc(X.faqH)}</h2>${faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('')}`;
  const faqLd = (faq) => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
  for (const c of WORLD) {
    const n = c.name[code], cn = CN[c.cc][code], mt = mDesc(code, c.method), M = METHODS[c.method].m;
    const near = WORLD.filter((x) => x !== c).map((x) => [kmTo(c, x) + (x.cc === c.cc ? 0 : 1e5), x]).sort((a, b) => a[0] - b[0]).slice(0, 6).map(([, x]) => x);
    const moon = moonOf(c.cc);
    const extra = [c.time ? `<a class="tag" href="${P(L, `/time/${c.time}/`)}">${esc(X.timeL(n))}</a>` : '', `<a class="tag" href="${P(L, `/currency/${CN[c.cc].fx.toLowerCase()}-to-inr/`)}">${esc(X.fxL(CN[c.cc].fx))}</a>`].join(' ');
    const qb = Math.round(qibla(c.lat, c.lon)), km = Math.round(kmTo(c, MAKKAH) / 10) * 10;

    // namaz page
    {
      const today = localYmd(c.tz), t0 = timesFor(c, today), path = `/namaz-time/${c.slug}/`;
      const days = Array.from({ length: 30 }, (_, i) => { const d = addD(today, i); return [d, timesFor(c, d)]; });
      const o = offMin(c.tz, today), faq = X.nFaq(n, cn, hmT(today, t0.fajr, c.tz), hmT(today, t0.maghrib, c.tz), mt);
      const now = `<div class="nz-now" id="nz-now">${KEYS.map((k, i) => `<div data-k="${k}"><span>${esc(X.names[i])}</span><b>${hmT(today, t0[k], c.tz)}</b></div>`).join('')}</div>`;
      const live = `<script>(function(){${CALC}var tz=${JSON.stringify(c.tz)},y=new Intl.DateTimeFormat('en-CA',{timeZone:tz,year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date()),ram=new Intl.DateTimeFormat('en-u-ca-islamic-umalqura',{month:'numeric',timeZone:'UTC'}).format(new Date(y+'T12:00:00Z'))==='9',r=nzW(${c.lat},${c.lon},y,${JSON.stringify(M)},ram),b=Date.parse(y+'T00:00:00Z'),now=Date.now(),nx=null,f=new Intl.DateTimeFormat('en-US',{hour:'numeric',minute:'2-digit',hour12:true,timeZone:tz});
document.querySelectorAll('#nz-now div').forEach(function(d){var k=d.getAttribute('data-k'),v=r[k];d.querySelector('b').textContent=v==null?'—':f.format(new Date(b+v*6e4));if(nx==null&&k!=='sunrise'&&k!=='asrH'&&v!=null&&b+v*6e4>now)nx=d;});if(nx)nx.className='next';
var row=document.querySelector('tr[data-d="'+y+'"]');if(row)row.className='today';var h=document.getElementById('nz-day');if(h)h.textContent=new Intl.DateTimeFormat(${JSON.stringify(LOC[code])},{day:'numeric',month:'short',weekday:'short',timeZone:'UTC'}).format(new Date(y+'T00:00:00Z'));})();</script>`;
      write(L, path, page(L, {
        path, title: X.nT(n, cn), description: X.nD(n, hmT(today, t0.fajr, c.tz), hmT(today, t0.maghrib, c.tz), cn), langs,
        jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [{ hi: 'नमाज़ का समय', en: 'Namaz time', bn: 'নামাজের সময়', hinglish: 'Namaz time' }[code], '/namaz-time/'], [n, path]]), faqLd(faq)],
        body: `${css}<div class="wrap narrow article"><p class="crumbs"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › <a href="${P(L, '/namaz-time/#world')}">${esc({ hi: 'नमाज़ का समय', en: 'Namaz time', bn: 'নামাজের সময়', hinglish: 'Namaz time' }[code])}</a> › ${esc(n)}</p>
<h1>🕌 ${esc(X.nH1(n))}</h1><h2>${esc(X.today)} — <span id="nz-day">${esc(dLabel(code, today))}</span></h2>${now}${live}<p class="note">${esc(X.local(c.tz))}</p>${km < 20 ? '' : `<p><a class="tag" href="#qibla">🧭 ${esc({ hi: 'क़िबला कंपास — दिशा देखें', en: 'Qibla compass — find the direction', bn: 'কিবলা কম্পাস — দিক দেখুন', hinglish: 'Qibla compass — disha dekhein' }[code])}</a></p>`}
<div class="ad" aria-hidden="true"></div>
<h2>${esc(X.methodH)}</h2><p>${esc(X.method(mt))}</p>
<h2>${esc(X.indiaH)}</h2><p>${esc(X.india(n, offText(code, o), hmT(today, t0.maghrib, c.tz), hmT(today, t0.maghrib, 'Asia/Kolkata')))}</p>
<h2>${esc(X.next30)}</h2><div class="table-wrap"><table class="rz-t"><tr><th>${esc(X.date)}</th>${X.names.map((h) => `<th>${esc(h)}</th>`).join('')}</tr>${days.map(([d, r]) => `<tr data-d="${d}"><td>${esc(dLabel(code, d))}</td>${KEYS.map((k) => `<td>${hmT(d, r[k], c.tz)}</td>`).join('')}</tr>`).join('')}</table></div>
<h2 id="qibla">${esc(X.qH(n))}</h2><p>${esc(km < 20 ? X.qHere : X.q(n, Dg(code, qb), Dg(code, km.toLocaleString('en-IN'))))}</p>${km < 20 ? '' : qiblaCompass(code, qibla(c.lat, c.lon), esc)}
<h2>${esc(X.jH)}</h2><p>${esc(X.j(hmT(today, t0.zuhr, c.tz)))}</p>
${moon ? `<h2>${esc(X.moonH(cn))}</h2><p>${esc(moon[code])}</p>` : ''}
${faqHtml(faq)}
<p><a class="btn btn-primary" href="${P(L, `/ramzan/${c.slug}/`)}">${esc(X.rz(n))}</a></p>
<h2>${esc(X.near)}</h2><p class="chips">${near.map((x) => `<a class="tag" href="${P(L, `/namaz-time/${x.slug}/`)}">${esc(x.name[code])}</a>`).join(' ')} <a class="tag" href="${P(L, '/namaz-time/')}">${esc(X.india200)}</a></p><p class="chips">${extra} <a class="tag" href="${P(L, '/dua/')}">🤲 ${esc({ hi: 'दुआएँ अर्थ सहित', en: 'Duas with meaning', bn: 'দোয়া অর্থসহ', hinglish: 'Duaein matlab ke saath' }[code])}</a></p></div>`,
      }));
    }

    // Ramzan page
    {
      const start = CN[c.cc].s, path = `/ramzan/${c.slug}/`;
      const tb = Array.from({ length: 30 }, (_, i) => { const d = addD(start, i), t = nzW(c.lat, c.lon, d, M, true); return { n: i + 1, d, s: t.fajr, i: t.maghrib }; });
      const f = tb[0], l = tb[tb.length - 1], ds = dLong(code, start);
      const dstDay = tb.slice(1).find((r, i) => offMin(c.tz, r.d) !== offMin(c.tz, tb[i].d));
      const faq = X.rFaq(n, ds, hmT(f.d, f.s, c.tz), hmT(f.d, f.i, c.tz));
      const rows = tb.map((r) => `<tr data-d="${r.d}"><td>${Dg(code, r.n)}</td><td>${esc(dLabel(code, r.d))}</td><td>${hmT(r.d, r.s, c.tz)}</td><td>${hmT(r.d, r.i, c.tz)}</td><td>${hmT(r.d, r.i, 'Asia/Kolkata')}</td></tr>`).join('');
      const todayJs = `<script>(function(){var y=new Intl.DateTimeFormat('en-CA',{timeZone:${JSON.stringify(c.tz)},year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date()),r=document.querySelector('tr[data-d="'+y+'"]');if(r)r.className='today';})();</script>`;
      write(L, path, page(L, {
        path, title: X.rT(n, cn), description: X.rD(n, cn, dLabel(code, start), hmT(f.d, f.s, c.tz), hmT(f.d, f.i, c.tz)), langs,
        jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [{ hi: 'रमज़ान 2027', en: 'Ramzan 2027', bn: 'রমজান ২০২৭', hinglish: 'Ramzan 2027' }[code], '/ramzan/'], [n, path]]), faqLd(faq)],
        body: `${css}<style>.rz-pnote{display:none}@media print{.rz-city>*:not(h1):not(.tx-ans):not(.table-wrap):not(.rz-pnote){display:none!important}.rz-pnote{display:block;font-size:12px}.rz-t td,.rz-t th{padding:3px 6px!important;font-size:12px}}</style><div class="wrap narrow article rz-city"><p class="crumbs"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › <a href="${P(L, '/ramzan/#world')}">${esc({ hi: 'रमज़ान 2027', en: 'Ramzan 2027', bn: 'রমজান ২০২৭', hinglish: 'Ramzan 2027' }[code])}</a> › ${esc(n)}</p>
<h1>🌙 ${esc(X.rH1(n))}</h1>
<p class="tx-ans">${esc(X.ans(n, ds, hmT(f.d, f.s, c.tz), hmT(f.d, f.i, c.tz), hmT(l.d, l.s, c.tz), hmT(l.d, l.i, c.tz)))}</p>
<div class="table-wrap"><table class="rz-t"><tr>${X.cols.map((h) => `<th>${esc(h)}</th>`).join('')}</tr>${rows}</table></div><p class="no-print"><button type="button" class="btn btn-primary" onclick="window.print()">${esc({ hi: '🖨️ प्रिंट करें / PDF सेव करें', en: '🖨️ Print / save as PDF', hinglish: '🖨️ Print karein / PDF save karein', bn: '🖨️ প্রিন্ট / PDF সেভ করুন' }[code])}</button></p><p class="rz-pnote">${esc({ hi: 'समय सूरज के हिसाब से निकाले गए हैं — अपनी मस्जिद के ऐलान से मिला लें। nextgrade.in', en: 'Times are worked out from the sun — check with your local masjid. nextgrade.in', hinglish: 'Time sooraj ke hisaab se nikaale gaye hain — apni masjid ke elaan se mila lein. nextgrade.in', bn: 'সময় সূর্যের হিসাবে বের করা — নিজের মসজিদের ঘোষণার সঙ্গে মিলিয়ে নিন। nextgrade.in' }[code])}</p>${todayJs}
<p class="note">${esc(X.local(c.tz))} ${esc(X.rNote(mt))}</p>
<div class="ad" aria-hidden="true"></div>
${dstDay ? `<h2>${esc(X.dstH)}</h2><p>${esc(X.dst(dLong(code, dstDay.d)))}</p>` : ''}
<h2>${esc(X.longH(n))}</h2><p>${esc(X.long(dur(code, f.i - f.s), dur(code, l.i - l.s)))}</p>
<h2>${esc(X.callH)}</h2><p>${esc(X.call(n, offText(code, offMin(c.tz, start))))}</p>
${moon ? `<h2>${esc(X.moonH(cn))}</h2><p>${esc(moon[code])}</p>` : ''}
<h2>${esc(X.eidH)}</h2><p>${esc(X.eid(X.eidD[start]))} <a href="${P(L, '/islamic-calendar/')}">${esc({ hi: 'आज की इस्लामी तारीख़ →', en: 'Today’s Islamic date →', bn: 'আজকের ইসলামি তারিখ →', hinglish: 'Aaj ki Islamic tareekh →' }[code])}</a></p>
${faqHtml(faq)}
<p><a class="btn btn-primary" href="${P(L, `/namaz-time/${c.slug}/`)}">${esc(X.nz(n))}</a></p>
<h2>${esc(X.near)}</h2><p class="chips">${near.map((x) => `<a class="tag" href="${P(L, `/ramzan/${x.slug}/`)}">${esc(x.name[code])}</a>`).join(' ')} <a class="tag" href="${P(L, '/ramzan/')}">${esc(X.india200)}</a> <a class="tag" href="${P(L, '/dua/roza-ki-dua/')}">🤲 ${esc({ hi: 'सेहरी-इफ़्तार की दुआ', en: 'Sehri & iftar dua', bn: 'সেহরি-ইফতারের দোয়া', hinglish: 'Sehri aur iftar ki dua' }[code])}</a></p><p class="chips">${extra}</p></div>`,
      }));
    }
  }
}
