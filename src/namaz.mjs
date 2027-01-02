/**
 * Namaz (prayer) times per city (27 Nov 2026, traffic research #2). Calculated, not copied:
 *   Fajr = sun 18° below the horizon, Isha = 18° (University of Islamic Sciences, Karachi — common in India);
 *   Sunrise/Maghrib = upper limb with 0.833° refraction; Zuhr = solar noon + 2 min; Asr = shadow length
 *   1× (Shafi, Maliki, Hanbali) or 2× (Hanafi — most Indian masjids) the object plus its noon shadow.
 * The page shows the next 30 days from the build date (the daily release rebuilds it) and a small script
 * recalculates "today" in the browser, so the top box is right even between builds. Qibla bearing per city.
 * Same 200 cities and languages as /ramzan/ (hi, en; bn for Bengal/NE/Bihar/Jharkhand + big cities).
 */
import { RZ_CITIES, rzLangs } from './ramzan.mjs';
import { BIG } from './weather-extra.mjs';
import { qiblaCompass } from './qibla-compass.mjs';
import { cityName, stateName } from './weather.mjs';

const RAD = Math.PI / 180;
// one function used both here (build) and in the page (browser): returns minutes after midnight IST
const CALC = `function nzT(lat,lon,ymd){var R=Math.PI/180,d=new Date(ymd+'T12:00:00Z'),doy=Math.floor((d-Date.UTC(d.getUTCFullYear(),0,0))/864e5),g=2*Math.PI/365*(doy-1);
var eqt=229.18*(0.000075+0.001868*Math.cos(g)-0.032077*Math.sin(g)-0.014615*Math.cos(2*g)-0.040849*Math.sin(2*g));
var de=0.006918-0.399912*Math.cos(g)+0.070257*Math.sin(g)-0.006758*Math.cos(2*g)+0.000907*Math.sin(2*g)-0.002697*Math.cos(3*g)+0.00148*Math.sin(3*g);
var noon=720-4*lon-eqt+330;function ha(alt){var c=(Math.sin(alt*R)-Math.sin(lat*R)*Math.sin(de))/(Math.cos(lat*R)*Math.cos(de));return c>1||c<-1?null:Math.acos(c)/R*4;}
function asr(f){var a=Math.atan(1/(f+Math.tan(Math.abs(lat*R-de))))/R;var h=ha(a);return h==null?null:noon+h;}
var r=function(x){return x==null?null:Math.round(x);};var f=ha(-18),s=ha(-0.833),i=ha(-18);
return {fajr:r(f==null?null:noon-f),sunrise:r(noon-s),zuhr:r(noon+2),asrS:r(asr(1)),asrH:r(asr(2)),maghrib:r(noon+s),isha:r(i==null?null:noon+i)};}`;
// eslint-disable-next-line no-new-func
const nzT = new Function(`${CALC}; return nzT;`)();
const hm = (m) => { if (m == null) return '—'; const h = Math.floor(m / 60), mm = m % 60; return `${((h + 11) % 12) + 1}:${String(mm).padStart(2, '0')} ${h >= 12 ? 'PM' : 'AM'}`; };
const todayIST = () => new Date(Date.now() + 5.5 * 3600e3).toISOString().slice(0, 10);
const addD = (ymd, n) => new Date(Date.parse(`${ymd}T00:00:00Z`) + n * 864e5).toISOString().slice(0, 10);
const qibla = (lat, lon) => { const k = [21.4225 * RAD, 39.8262 * RAD], p = lat * RAD, dl = k[1] - lon * RAD; return (Math.atan2(Math.sin(dl), Math.cos(p) * Math.tan(k[0]) - Math.sin(p) * Math.cos(dl)) / RAD + 360) % 360; };
const kmTo = (lat, lon) => { const p1 = lat * RAD, p2 = 21.4225 * RAD, dp = p2 - p1, dl = (39.8262 - lon) * RAD, a = Math.sin(dp / 2) ** 2 + Math.cos(p1) * Math.cos(p2) * Math.sin(dl / 2) ** 2; return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)); };
const LOC = { hi: 'hi-IN', en: 'en-IN', bn: 'bn-IN', hinglish: 'en-IN' };
const dLabel = (code, ymd) => new Intl.DateTimeFormat(LOC[code], { day: 'numeric', month: 'short', weekday: 'short', timeZone: 'UTC' }).format(new Date(`${ymd}T00:00:00Z`));
const bG = (n) => (/[া-ৌ]$/.test(n) ? `${n}র` : `${n}-এর`), bL = (n) => (/া$/.test(n) ? `${n}য়` : /[ি-ৌ]$/.test(n) ? `${n}তে` : `${n}-এ`);

const TX = {
  hi: {
    nav: 'नमाज़ का समय', names: ['फ़ज्र', 'सूर्योदय', 'ज़ुहर', 'अस्र (हनफ़ी)', 'मग़रिब', 'इशा'], asrS: 'अस्र (शाफ़ई)',
    hubT: 'आज का नमाज़ का समय — भारत के 200 शहर (फ़ज्र, ज़ुहर, अस्र, मग़रिब, इशा) | NextGrade', hubD: 'भारत के 200 शहरों में आज का नमाज़ का समय — फ़ज्र, सूर्योदय, ज़ुहर, अस्र (हनफ़ी/शाफ़ई), मग़रिब और इशा, पूरे महीने की टेबल और क़िबला की दिशा।',
    hubH: '🕌 आज का नमाज़ का समय', hubL: 'अपना शहर चुनें — आज और अगले 30 दिनों का नमाज़ का समय और क़िबला की दिशा देखें।', search: 'शहर का नाम लिखें…', byState: 'राज्य के हिसाब से शहर',
    t: (n) => `${n} में आज का नमाज़ का समय — फ़ज्र, ज़ुहर, अस्र, मग़रिब, इशा | NextGrade`,
    d: (n, f, m) => `${n} में आज का नमाज़ का समय: फ़ज्र ${f}, मग़रिब ${m}। ज़ुहर, अस्र (हनफ़ी और शाफ़ई), इशा, पूरे महीने की टेबल और ${n} से क़िबला की दिशा।`,
    h1: (n) => `${n} में नमाज़ का समय`, todayH: 'आज', monthH: 'अगले 30 दिन', date: 'तारीख़',
    note: 'समय हिसाब से निकाले गए हैं (फ़ज्र और इशा 18°, कराची तरीक़ा — भारत में आम), ±1–2 मिनट। हनफ़ी अस्र ज़्यादातर भारतीय मस्जिदों में माना जाता है। जमाअत का समय अपनी मस्जिद से ही देखें।',
    qH: (n) => `${n} से क़िबला की दिशा`, q: (n, b, k) => `${n} से क़िबला (काबा, मक्का) लगभग ${b}° की दिशा में है — यानी उत्तर से घड़ी की सुई की दिशा में ${b}°, लगभग पश्चिम की ओर। मक्का यहाँ से लगभग ${k} किमी दूर है। फ़ोन के कंपास से दिशा मिलाते समय उसे लोहे या चुंबक से दूर रखें।`,
    jH: 'जुमा की नमाज़', j: (z) => `जुमा की नमाज़ ज़ुहर के वक़्त होती है — आज ज़ुहर ${z} से शुरू। ख़ुतबा और जमाअत का समय हर मस्जिद में अलग होता है।`,
    hH: 'हनफ़ी और शाफ़ई अस्र में फ़र्क़ क्यों', h: 'शाफ़ई (और मालिकी, हंबली) तरीक़े में अस्र तब शुरू होती है जब किसी चीज़ की छाया उसकी लंबाई के बराबर (दोपहर की छाया जोड़कर) हो जाए; हनफ़ी तरीक़े में जब छाया लंबाई की दोगुनी हो। इसलिए हनफ़ी अस्र लगभग 45–60 मिनट बाद होती है।',
    rz: '🌙 रमज़ान 2027 सेहरी-इफ़्तार टाइम टेबल →', near: 'दूसरे शहर',
  },
  en: {
    nav: 'Namaz time', names: ['Fajr', 'Sunrise', 'Zuhr', 'Asr (Hanafi)', 'Maghrib', 'Isha'], asrS: 'Asr (Shafi)',
    hubT: 'Namaz Time Today — 200 Indian Cities (Fajr, Zuhr, Asr, Maghrib, Isha) | NextGrade', hubD: 'Today’s prayer times for 200 Indian cities — Fajr, sunrise, Zuhr, Asr (Hanafi/Shafi), Maghrib and Isha, with a 30-day table and the Qibla direction.',
    hubH: '🕌 Namaz time today', hubL: 'Pick your city to see today’s and the next 30 days’ prayer times and the Qibla direction.', search: 'Type a city name…', byState: 'Cities by state',
    t: (n) => `Namaz Time in ${n} Today — Fajr, Zuhr, Asr, Maghrib, Isha | NextGrade`,
    d: (n, f, m) => `Prayer times in ${n} today: Fajr ${f}, Maghrib ${m}. Zuhr, Asr (Hanafi and Shafi), Isha, a 30-day table and the Qibla direction from ${n}.`,
    h1: (n) => `Namaz time in ${n}`, todayH: 'Today', monthH: 'Next 30 days', date: 'Date',
    note: 'Times are calculated (Fajr and Isha at 18°, Karachi method — common in India), ±1–2 min. Most Indian masjids follow the Hanafi Asr. Check your masjid for jamaat times.',
    qH: (n) => `Qibla direction from ${n}`, q: (n, b, k) => `From ${n} the Qibla (the Kaaba, Makkah) is at about ${b}° — that is ${b}° clockwise from north, roughly towards the west. Makkah is about ${k} km away. Keep your phone compass away from iron or magnets when you check.`,
    jH: 'Jumma prayer', j: (z) => `Jumma is prayed at Zuhr time — today Zuhr begins at ${z}. Khutba and jamaat times differ from masjid to masjid.`,
    hH: 'Why Hanafi and Shafi Asr differ', h: 'In the Shafi (and Maliki, Hanbali) view, Asr begins when an object’s shadow equals its length (plus its noon shadow); in the Hanafi view, when it is twice the length. So Hanafi Asr is about 45–60 minutes later.',
    rz: '🌙 Ramzan 2027 Sehri & Iftar time table →', near: 'Other cities',
  },
  bn: {
    nav: 'নামাজের সময়', names: ['ফজর', 'সূর্যোদয়', 'জোহর', 'আসর (হানাফি)', 'মাগরিব', 'এশা'], asrS: 'আসর (শাফেয়ি)',
    hubT: 'আজকের নামাজের সময় — ভারতের ২০০ শহর (ফজর, জোহর, আসর, মাগরিব, এশা) | NextGrade', hubD: 'ভারতের ২০০ শহরে আজকের নামাজের সময় — ফজর, সূর্যোদয়, জোহর, আসর (হানাফি/শাফেয়ি), মাগরিব আর এশা, ৩০ দিনের সময়সূচি আর কিবলার দিক।',
    hubH: '🕌 আজকের নামাজের সময়', hubL: 'আপনার শহর বেছে নিন — আজ আর পরের ৩০ দিনের নামাজের সময় আর কিবলার দিক দেখুন।', search: 'শহরের নাম লিখুন…', byState: 'রাজ্য অনুযায়ী শহর',
    t: (n) => `${bL(n)} আজকের নামাজের সময় — ফজর, জোহর, আসর, মাগরিব, এশা | NextGrade`,
    d: (n, f, m) => `${bL(n)} আজকের নামাজের সময়: ফজর ${f}, মাগরিব ${m}। জোহর, আসর (হানাফি আর শাফেয়ি), এশা, ৩০ দিনের সময়সূচি আর ${n} থেকে কিবলার দিক।`,
    h1: (n) => `${bL(n)} নামাজের সময়`, todayH: 'আজ', monthH: 'পরের ৩০ দিন', date: 'তারিখ',
    note: 'সময় হিসাব করে বের করা (ফজর আর এশা ১৮°, করাচি পদ্ধতি — ভারতে প্রচলিত), ±১–২ মিনিট। ভারতের বেশিরভাগ মসজিদে হানাফি আসর মানা হয়। জামাতের সময় নিজের মসজিদে জেনে নিন।',
    qH: (n) => `${n} থেকে কিবলার দিক`, q: (n, b, k) => `${n} থেকে কিবলা (কাবা, মক্কা) প্রায় ${b}° দিকে — অর্থাৎ উত্তর থেকে ঘড়ির কাঁটার দিকে ${b}°, মোটামুটি পশ্চিমে। মক্কা এখান থেকে প্রায় ${k} কিমি। ফোনের কম্পাস দেখার সময় লোহা বা চুম্বক থেকে দূরে রাখুন।`,
    jH: 'জুমার নামাজ', j: (z) => `জুমার নামাজ জোহরের সময়ে — আজ জোহর শুরু ${z}। খুতবা আর জামাতের সময় মসজিদভেদে আলাদা।`,
    hH: 'হানাফি আর শাফেয়ি আসরে তফাত কেন', h: 'শাফেয়ি (আর মালেকি, হাম্বলি) মতে কোনো জিনিসের ছায়া তার দৈর্ঘ্যের সমান (দুপুরের ছায়া যোগ করে) হলে আসর শুরু; হানাফি মতে ছায়া দ্বিগুণ হলে। তাই হানাফি আসর প্রায় ৪৫–৬০ মিনিট পরে।',
    rz: '🌙 রমজান ২০২৭ সেহরি-ইফতারের সময়সূচি →', near: 'অন্য শহর',
  },
  hinglish: {
    nav: 'Namaz time', names: ['Fajr', 'Sooraj ugna', 'Zohar', 'Asr (Hanafi)', 'Maghrib', 'Isha'], asrS: 'Asr (Shafi)',
    hubT: 'Aaj ka Namaz Time — India ke 200 Shehar, Fajr se Isha | NextGrade', hubD: 'India ke 200 shehron mein aaj ka namaz time — Fajr, sooraj ugna, Zohar, Asr (Hanafi/Shafi), Maghrib aur Isha, poore mahine ki table aur Qibla ki disha.',
    hubH: '🕌 Aaj ka namaz time', hubL: 'Apna shehar chunein — aaj aur agle 30 dinon ka namaz time aur Qibla ki disha dekhein.', search: 'Shehar ka naam likhein…', byState: 'State ke hisaab se shehar',
    t: (n) => `${n} Namaz Time Aaj — Fajr, Zohar, Asr, Isha | NextGrade`,
    d: (n, f, m) => `${n} mein aaj ka namaz time: Fajr ${f}, Maghrib ${m}. Zohar, Asr (Hanafi/Shafi), Isha, 30 din ki table aur Qibla ki disha.`,
    h1: (n) => `${n} mein namaz ka time`, todayH: 'Aaj', monthH: 'Agle 30 din', date: 'Tareekh',
    note: 'Time hisaab se nikale gaye hain (Fajr aur Isha 18°, Karachi tareeqa — India mein aam), ±1–2 minute. Zyaadatar Indian masjidon mein Hanafi Asr maana jaata hai. Jamaat ka time apni masjid se hi dekhein.',
    qH: (n) => `${n} se Qibla ki disha`, q: (n, b, k) => `${n} se Qibla (Kaaba, Makkah) lagbhag ${b}° ki disha mein hai — yaani north se ghadi ki sui ki disha mein ${b}°, lagbhag pashchim ki taraf. Makkah yahan se lagbhag ${k} km door hai. Phone ke compass se disha milate waqt use lohe ya magnet se door rakhein.`,
    jH: 'Jumme ki namaz', j: (z) => `Jumme ki namaz Zohar ke waqt hoti hai — aaj Zohar ${z} se shuru. Khutba aur jamaat ka time har masjid mein alag hota hai.`,
    hH: 'Hanafi aur Shafi Asr mein farq kyun', h: 'Shafi (aur Maliki, Hanbali) tareeqe mein Asr tab shuru hoti hai jab kisi cheez ki parchhaai uski lambaai ke barabar (dopahar ki parchhaai jodkar) ho jaaye; Hanafi tareeqe mein jab parchhaai lambaai ki dugni ho. Isliye Hanafi Asr lagbhag 45–60 minute baad hoti hai.',
    rz: '🌙 Ramzan 2027 sehri-iftar time table →', near: 'Doosre shehar',
  },
};
const KEYS = ['fajr', 'sunrise', 'zuhr', 'asrH', 'maghrib', 'isha'];


// G4 (18 Dec 2026): "namaz time" 234, "zohar namaz time" 198, "maghrib namaz time" 170 impr @ 8–9. City pages stay noindex
// (AdSense, 11 Dec); the hub gets a today's-times table for big cities, each prayer explained, the method, and a FAQ.
const HUBX = {
  hi: { tH: (d) => `आज (${d}) बड़े शहरों में नमाज़ का समय`, cols: ['शहर', 'फ़ज्र', 'ज़ुहर', 'अस्र (हनफ़ी)', 'मग़रिब', 'इशा'],
    s: [
      { h: 'पाँचों नमाज़ और उनका वक़्त', list: ['फ़ज्र: सुबह सादिक़ (पौ फटने) से सूर्योदय से पहले तक।', 'ज़ुहर: दोपहर में सूरज के ढलना शुरू करने के बाद से अस्र के वक़्त तक।', 'अस्र: जब किसी चीज़ की छाया उसकी लंबाई से दोगुनी (हनफ़ी) या बराबर (शाफ़ई) हो जाए, तब से सूर्यास्त से पहले तक।', 'मग़रिब: सूर्यास्त के तुरंत बाद से शाम की लाली ख़त्म होने तक।', 'इशा: रात का अँधेरा पूरा होने से सुबह सादिक़ तक; आधी रात से पहले पढ़ना बेहतर माना जाता है।'] },
      { h: 'ये समय कैसे निकाले गए', p: ['फ़ज्र और इशा के लिए सूरज क्षितिज से 18° नीचे माना है (कराची यूनिवर्सिटी का तरीक़ा, जो भारत में आम है)। मग़रिब सूर्यास्त पर है और ज़ुहर ठीक दोपहर के 2 मिनट बाद। भारत की ज़्यादातर मस्जिदें हनफ़ी अस्र मानती हैं, इसलिए टेबल में वही है; शाफ़ई अस्र हर शहर के पेज पर अलग दिया है।', 'मस्जिदें जमाअत का वक़्त अक्सर अज़ान से 10–20 मिनट बाद रखती हैं, इसलिए यहाँ का समय अज़ान/शुरुआत का है, जमाअत का नहीं। अपनी मस्जिद का टाइम टेबल ही अंतिम मानें।'] },
    ],
    faq: [['ज़ुहर की नमाज़ का समय क्या है?', 'ज़ुहर दोपहर में सूरज के ढलना शुरू करने के बाद शुरू होती है; भारत में शहर के हिसाब से लगभग 11:30 से 12:45 बजे के बीच (पूरब में पहले)। ऊपर की टेबल में आज का समय है।'], ['मग़रिब की नमाज़ कब होती है?', 'सूर्यास्त के तुरंत बाद। इसका वक़्त बाक़ी नमाज़ों से छोटा होता है, लगभग सवा घंटा।'], ['हनफ़ी और शाफ़ई अस्र में क्या फ़र्क़ है?', 'हनफ़ी अस्र तब शुरू होती है जब छाया चीज़ से दोगुनी हो, शाफ़ई में जब बराबर हो; इसलिए हनफ़ी अस्र लगभग 40 मिनट से एक घंटा बाद आती है।']] },
  en: { tH: (d) => `Namaz times today (${d}) in big cities`, cols: ['City', 'Fajr', 'Zuhr', 'Asr (Hanafi)', 'Maghrib', 'Isha'],
    s: [
      { h: 'The five prayers and their times', list: ['Fajr: from true dawn (Subah Sadiq) until just before sunrise.', 'Zuhr: from just after midday, when the sun starts to decline, until Asr begins.', 'Asr: from when an object’s shadow is twice its length (Hanafi) or equal to it (Shafi), until just before sunset.', 'Maghrib: right after sunset until the red glow leaves the sky.', 'Isha: from full darkness until true dawn; praying it before midnight is preferred.'] },
      { h: 'How these times are worked out', p: ['Fajr and Isha use the sun 18° below the horizon (the University of Islamic Sciences, Karachi method, common in India). Maghrib is at sunset and Zuhr 2 minutes after true noon. Most masjids in India follow the Hanafi Asr, so the table shows that; the Shafi Asr is on each city page.', 'Masjids often hold the jamaat 10–20 minutes after the azan, so these are start (azan) times, not jamaat times. Your own masjid’s time table is final.'] },
    ],
    faq: [['What is the Zuhr namaz time?', 'Zuhr begins just after midday, when the sun starts to decline; in India that is roughly between 11:30 am and 12:45 pm, depending on the city (earlier in the east). The table above has today’s times.'], ['When is Maghrib namaz?', 'Right after sunset. Its window is the shortest of the five, about an hour and a quarter.'], ['What is the difference between Hanafi and Shafi Asr?', 'Hanafi Asr starts when a shadow is twice the object’s length, Shafi when it is equal; so Hanafi Asr comes about 40 minutes to an hour later.']] },
  bn: { tH: (d) => `আজ (${d}) বড় শহরে নামাজের সময়`, cols: ['শহর', 'ফজর', 'জোহর', 'আসর (হানাফি)', 'মাগরিব', 'এশা'],
    s: [
      { h: 'পাঁচ ওয়াক্ত নামাজ আর তাদের সময়', list: ['ফজর: সুবহে সাদিক থেকে সূর্যোদয়ের আগে পর্যন্ত।', 'জোহর: দুপুরে সূর্য হেলে পড়ার পর থেকে আসরের সময় পর্যন্ত।', 'আসর: কোনো জিনিসের ছায়া তার দ্বিগুণ (হানাফি) বা সমান (শাফেয়ি) হলে, সূর্যাস্তের আগে পর্যন্ত।', 'মাগরিব: সূর্যাস্তের ঠিক পর থেকে আকাশের লালচে আভা মিলিয়ে যাওয়া পর্যন্ত।', 'এশা: পুরো অন্ধকার হওয়া থেকে সুবহে সাদিক পর্যন্ত; মাঝরাতের আগে পড়া ভালো।'] },
      { h: 'এই সময় কীভাবে বের করা হয়েছে', p: ['ফজর আর এশার জন্য সূর্য দিগন্তের ১৮° নিচে ধরা হয়েছে (করাচি বিশ্ববিদ্যালয়ের নিয়ম, ভারতে প্রচলিত)। মাগরিব সূর্যাস্তে আর জোহর ঠিক দুপুরের ২ মিনিট পরে। ভারতের বেশিরভাগ মসজিদ হানাফি আসর মানে, তাই টেবিলে সেটাই; শাফেয়ি আসর প্রতিটি শহরের পাতায় আছে।', 'মসজিদে জামাত সাধারণত আজানের ১০–২০ মিনিট পরে হয়, তাই এখানকার সময় আজান/শুরুর, জামাতের নয়। আপনার মসজিদের সময়সূচিই চূড়ান্ত।'] },
    ],
    faq: [['জোহরের নামাজের সময় কখন?', 'দুপুরে সূর্য হেলে পড়ার পরে; ভারতে শহর অনুযায়ী মোটামুটি সকাল ১১:৩০ থেকে দুপুর ১২:৪৫-এর মধ্যে (পূর্বে আগে)। ওপরের টেবিলে আজকের সময় আছে।'], ['মাগরিবের নামাজ কখন?', 'সূর্যাস্তের ঠিক পরে। পাঁচ ওয়াক্তের মধ্যে এর সময় সবচেয়ে ছোট, প্রায় সোয়া ঘণ্টা।'], ['হানাফি আর শাফেয়ি আসরে তফাত কী?', 'হানাফি আসর শুরু হয় যখন ছায়া জিনিসের দ্বিগুণ, শাফেয়িতে যখন সমান; তাই হানাফি আসর প্রায় ৪০ মিনিট থেকে এক ঘণ্টা পরে আসে।']] },
  hinglish: { tH: (d) => `Aaj (${d}) bade shehron mein namaz ka time`, cols: ['Shehar', 'Fajr', 'Zohar', 'Asr (Hanafi)', 'Maghrib', 'Isha'],
    s: [
      { h: 'Paanchon namaz aur unka waqt — kab se kab tak', list: ['Fajr: subah sadiq (pau phatne) se sooraj ugne se pehle tak.', 'Zohar: dopahar mein sooraj ke dhalna shuru karne ke baad se Asr ka waqt shuru hone tak. Zohar ki namaz ka waqt kitne baje tak rehta hai, ye isi se tay hota hai: jab tak Asr shuru na ho.', 'Asr: jab kisi cheez ki parchhaai uski lambaai se dugni (Hanafi) ya barabar (Shafi) ho jaaye, tab se sooraj doobne se pehle tak.', 'Maghrib: sooraj doobne ke turant baad se shaam ki laali khatam hone tak — lagbhag sawa ghanta.', 'Isha: raat ka andhera poora hone se subah sadiq tak; aadhi raat se pehle padhna behtar maana jaata hai.'] },
      { h: 'Ye time kaise nikale gaye', p: ['Fajr aur Isha ke liye sooraj ufuq se 18° neeche maana hai (University of Islamic Sciences, Karachi ka tareeqa, jo India mein aam hai). Maghrib sooraj doobne par hai aur Zohar theek dopahar ke 2 minute baad. India ki zyaadatar masjidein Hanafi Asr maanti hain, isliye table mein wahi hai; Shafi Asr har shehar ke page par alag diya hai.', 'Masjidein jamaat ka waqt aksar azaan se 10–20 minute baad rakhti hain, isliye yahan ka time azaan/shuruaat ka hai, jamaat ka nahi. Apni masjid ka time table hi aakhri maanein.', 'Videsh mein rehte hain? Dubai, Riyadh, Doha, London, New York, Toronto, Sydney jaise shehron ka time wahan ke apne tareeqe (Umm al-Qura, ISNA, Muslim World League) aur wahan ke time zone se neeche diya gaya hai — summer time (DST) bhi jud jaata hai.'] },
    ],
    faq: [['Zohar ki namaz ka time kya hai?', 'Zohar dopahar mein sooraj ke dhalna shuru karne ke baad shuru hoti hai; India mein shehar ke hisaab se lagbhag 11:30 se 12:45 baje ke beech (poorab mein pehle). Upar ki table mein aaj ka time hai.'], ['Zohar ki namaz ka time kitne baje tak rehta hai?', 'Asr ka waqt shuru hone tak. India mein Hanafi Asr mausam aur shehar ke hisaab se lagbhag 3 baje (sardiyon mein, poorab ke shehron mein) se 5:30 baje (garmiyon mein, pashchim ke shehron mein) ke beech shuru hoti hai; apne shehar ke page par aaj ka Asr (Hanafi) time dekhein.'], ['Fajr ki namaz ka time kitne baje tak hai?', 'Sooraj ugne se pehle tak. Shehar ke page par "Sooraj ugna" wale column mein aaj ka sunrise hai — Fajr usse pehle padh lein.'], ['Maghrib ki namaz kab hoti hai?', 'Sooraj doobne ke turant baad. Iska waqt baaki namazon se chhota hota hai, lagbhag sawa ghanta.'], ['Hanafi aur Shafi Asr mein kya farq hai?', 'Hanafi Asr tab shuru hoti hai jab parchhaai cheez se dugni ho, Shafi mein jab barabar ho; isliye Hanafi Asr lagbhag 40 minute se ek ghanta baad aati hai.']] },
};
export function buildNamaz(L, { page, write, P, esc, T, breadcrumbLd, LANGS, worldHub = '' }) {
  const code = L.code; if (!TX[code]) return;
  const X = TX[code], hub = '/namaz-time/', nm = (c) => cityName(code, c), today = todayIST();
  const D = (s) => (code === 'bn' ? String(s).replace(/\d/g, (x) => '০১২৩৪৫৬৭৮৯'[x]) : String(s));
  const css = '<style>.nz-now{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:10px;margin:12px 0}.nz-now div{padding:12px;border-radius:14px;background:rgba(51,154,240,.12);text-align:center}.nz-now b{display:block;font-size:1.25rem}.nz-now .next{background:rgba(47,158,68,.2);outline:2px solid #2f9e44}.rz-t{width:100%;border-collapse:collapse}.rz-t td,.rz-t th{padding:6px 6px;border-bottom:1px solid var(--line);font-size:14px;text-align:left}.rz-t tr.today{background:rgba(245,159,0,.18);font-weight:700}.rz-s input{width:100%;padding:.7rem;font-size:1.05rem;border:1px solid var(--line);border-radius:12px}</style>';
  const cities = RZ_CITIES.filter((c) => rzLangs(c).includes(code));
  const states = [...new Set(cities.map((c) => c.state))].sort((a, b) => stateName(code, a).localeCompare(stateName(code, b), LOC[code]));
  const HX = HUBX[code];
  const hubTable = () => (HX ? `<h2>${esc(HX.tH(dLabel(code, today)))}</h2><div class="table-wrap"><table class="rz-t"><tr>${HX.cols.map((h) => `<th>${esc(h)}</th>`).join('')}</tr>${cities.filter((c) => BIG.includes(c.slug)).slice(0, 12).map((c) => { const t = nzT(c.lat, c.lon, today); return `<tr><td><a href="${P(L, `${hub}${c.slug}/`)}">${esc(nm(c))}</a></td>${['fajr', 'zuhr', 'asrH', 'maghrib', 'isha'].map((k) => `<td>${D(hm(t[k]))}</td>`).join('')}</tr>`; }).join('')}</table></div>` : '');
  const hubText = () => (HX ? HX.s.map((x) => `<h2>${esc(x.h)}</h2>${(x.p || []).map((t) => `<p>${esc(t)}</p>`).join('')}${x.list ? `<ul>${x.list.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}`).join('') + `<h2>${esc({ hi: 'अक्सर पूछे जाने वाले सवाल', en: 'Frequently asked questions', bn: 'প্রায়ই জিজ্ঞাসিত প্রশ্ন', hinglish: 'Aksar poochhe jaane wale sawaal' }[code])}</h2>${HX.faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('')}` : '');
  write(L, hub, page(L, {
    path: hub, title: X.hubT, description: X.hubD, langs: LANGS.filter((l) => TX[l.code]), jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [X.nav, hub]]), ...(HX ? [{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: HX.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }] : [])],
    body: `${css}<div class="wrap narrow article"><p class="crumbs"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › ${esc(X.nav)}</p><h1>${esc(X.hubH)}</h1><p class="lead">${esc(X.hubL)}</p>
<div class="rz-s"><input id="nz-q" type="search" list="nz-dl" placeholder="${esc(X.search)}" aria-label="${esc(X.search)}"></div><datalist id="nz-dl">${cities.map((c) => `<option value="${esc(nm(c))}">`).join('')}</datalist>
<script>(function(){var m=${JSON.stringify(Object.fromEntries(cities.map((c) => [nm(c), P(L, `${hub}${c.slug}/`)])))},q=document.getElementById('nz-q');q.addEventListener('change',function(){if(m[q.value])location.href=m[q.value];});})();</script>
<p class="chips">${cities.filter((c) => BIG.includes(c.slug)).map((c) => `<a class="tag" href="${P(L, `${hub}${c.slug}/`)}">${esc(nm(c))}</a>`).join(' ')}</p><p class="chips"><a class="tag" href="${P(L, '/dua/')}">🤲 ${esc({ hi: 'दुआएँ — आयतुल कुर्सी, सफ़र, सोने की दुआ', en: 'Duas — Ayatul Kursi, travel, sleeping', bn: 'দোয়া — আয়াতুল কুরসি, সফর, ঘুমের দোয়া', hinglish: 'Duaein — Ayatul Kursi, safar, sone ki dua' }[code])}</a></p><div class="ad" aria-hidden="true"></div>
${hubTable()}
${{ hi: '🕰️ पाँचों नमाज़ का वक़्त कब से कब तक — पूरी गाइड', en: '🕰️ When each namaz starts and ends — full guide', hinglish: '🕰️ Paanchon namaz ka waqt kab se kab tak — poori guide', bn: '🕰️ পাঁচ ওয়াক্ত নামাজের সময় কখন থেকে কখন পর্যন্ত — পুরো গাইড' }[code] ? `<p><a class="btn btn-primary" href="${P(L, '/namaz-time/waqt/')}">${esc({ hi: '🕰️ पाँचों नमाज़ का वक़्त कब से कब तक — पूरी गाइड', en: '🕰️ When each namaz starts and ends — full guide', hinglish: '🕰️ Paanchon namaz ka waqt kab se kab tak — poori guide', bn: '🕰️ পাঁচ ওয়াক্ত নামাজের সময় কখন থেকে কখন পর্যন্ত — পুরো গাইড' }[code])}</a></p>` : ''}${worldHub}<h2>${esc(X.byState)}</h2>${states.map((s) => `<h3>${esc(stateName(code, s))}</h3><p class="chips">${cities.filter((c) => c.state === s).map((c) => `<a class="tag" href="${P(L, `${hub}${c.slug}/`)}">${esc(nm(c))}</a>`).join(' ')}</p>`).join('')}
${hubText()}<p class="note">${esc(X.note)}</p><p><a href="${P(L, '/ramzan/')}">${esc(X.rz)}</a></p></div>`,
  }));
  for (const c of cities) {
    const n = nm(c), path = `${hub}${c.slug}/`, t0 = nzT(c.lat, c.lon, today);
    const days = Array.from({ length: 30 }, (_, i) => { const d = addD(today, i); return [d, nzT(c.lat, c.lon, d)]; });
    const q = Math.round(qibla(c.lat, c.lon)), k = Math.round(kmTo(c.lat, c.lon) / 10) * 10;
    const near = cities.filter((x) => x !== c).map((x) => [Math.hypot(x.lat - c.lat, (x.lon - c.lon) * Math.cos(c.lat * RAD)), x]).sort((a, b) => a[0] - b[0]).slice(0, 6).map(([, x]) => x);
    const now = `<div class="nz-now" id="nz-now">${KEYS.map((key, i) => `<div data-k="${key}"><span>${esc(X.names[i])}</span><b>${hm(t0[key])}</b></div>`).join('')}<div data-k="asrS"><span>${esc(X.asrS)}</span><b>${hm(t0.asrS)}</b></div></div>`;
    const live = `<script>(function(){${CALC}var t=new Date(Date.now()+19800000),y=t.toISOString().slice(0,10),r=nzT(${c.lat},${c.lon},y),m=t.getUTCHours()*60+t.getUTCMinutes(),nx=null;
function f(x){if(x==null)return'—';var h=Math.floor(x/60),mm=x%60;return((h+11)%12+1)+':'+(mm<10?'0':'')+mm+(h>=12?' PM':' AM');}
document.querySelectorAll('#nz-now div').forEach(function(d){var k=d.getAttribute('data-k');d.querySelector('b').textContent=f(r[k]);if(nx==null&&k!=='sunrise'&&k!=='asrS'&&r[k]>m){nx=d;}});if(nx)nx.className='next';
var row=document.querySelector('tr[data-d="'+y+'"]');if(row)row.className='today';})();</script>`;
    write(L, path, page(L, {
      path, title: X.t(n), description: X.d(n, hm(t0.fajr), hm(t0.maghrib)), langs: LANGS.filter((l) => rzLangs(c).includes(l.code)),
      jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [X.nav, hub], [n, path]])],
      body: `${css}<div class="wrap narrow article"><p class="crumbs"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › <a href="${P(L, hub)}">${esc(X.nav)}</a> › ${esc(n)}</p>
<h1>🕌 ${esc(X.h1(n))}</h1><h2>${esc(X.todayH)} — ${esc(dLabel(code, today))}</h2>${now}${live}
<p><a class="tag" href="#qibla">🧭 ${esc({ hi: 'क़िबला कंपास — दिशा देखें', en: 'Qibla compass — find the direction', bn: 'কিবলা কম্পাস — দিক দেখুন', hinglish: 'Qibla compass — disha dekhein' }[code])}</a></p><p class="note">${esc(X.note)}</p><div class="ad" aria-hidden="true"></div>
<h2>${esc(X.monthH)}</h2><div class="table-wrap"><table class="rz-t"><tr><th>${esc(X.date)}</th>${KEYS.map((key, i) => `<th>${esc(X.names[i])}</th>`).join('')}</tr>${days.map(([d, r]) => `<tr data-d="${d}"><td>${esc(dLabel(code, d))}</td>${KEYS.map((key) => `<td>${hm(r[key])}</td>`).join('')}</tr>`).join('')}</table></div>
<h2 id="qibla">${esc(X.qH(n))}</h2><p>${esc(X.q(n, D(q), D(k.toLocaleString('en-IN'))))}</p>${qiblaCompass(code, qibla(c.lat, c.lon), esc)}
<h2>${esc(X.jH)}</h2><p>${esc(X.j(hm(t0.zuhr)))}</p>
<h2>${esc(X.hH)}</h2><p>${esc(X.h)}</p>
<p><a class="btn btn-primary" href="${P(L, `/ramzan/${c.slug}/`)}">${esc(X.rz)}</a></p>
<h2>${esc(X.near)}</h2><p class="chips">${near.map((o) => `<a class="tag" href="${P(L, `${hub}${o.slug}/`)}">${esc(nm(o))}</a>`).join(' ')} <a class="tag" href="${P(L, hub)}">${esc(X.nav)} →</a> <a class="tag" href="${P(L, '/dua/')}">🤲 ${esc({ hi: 'दुआएँ अर्थ सहित', en: 'Duas with meaning', bn: 'দোয়া অর্থসহ', hinglish: 'Duaein matlab ke saath' }[code])}</a></p></div>`,
    }));
  }
}
