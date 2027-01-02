/**
 * /namaz-time/waqt/ — "Paanch namaz ka waqt kab se kab tak" (2 Jan 2027; GSC: "zohar ki namaz ka time kitne baje tak rehta hai"
 * pos 6, "fajar ki namaz ka time kitne baje tak hai", "maghrib namaz time" 314 imp, "zohar namaz time" 269 imp).
 * One guide page in hi, en, hinglish, bn for readers anywhere in the world: when each prayer starts and ends by the sun,
 * Hanafi vs Shafi'i/Maliki/Hanbali Asr, the calculation methods used around the world, why times move with season and
 * latitude, and a worked example table for 2 Jan 2027 computed with the same sun code as the city pages
 * (src/world-namaz.mjs timesFor). No rulings of our own: where the schools differ the page says so.
 * Sources: MY-PLANS/traffic/FACTS-NAMAZ-DUA-2027-01-02.md.
 */
import { WORLD, timesFor, hmT } from './world-namaz.mjs';

export const NAMAZ_WAQT_LANGS = ['hi', 'en', 'hinglish', 'bn'];
const EX_DATE = '2027-01-02';

// Example cities: Delhi uses the Karachi method (18°/18°) like the Indian city pages; the rest use their /namaz-time/<slug>/ method.
const DELHI = { slug: 'delhi', name: { en: 'Delhi', hi: 'दिल्ली', bn: 'দিল্লি', hinglish: 'Delhi' }, lat: 28.6139, lon: 77.209, tz: 'Asia/Kolkata', method: 'k18', india: true };
const EX = [DELHI, ...['dhaka', 'dubai', 'makkah', 'london', 'new-york', 'kuala-lumpur', 'sydney'].map((s) => {
  const c = WORLD.find((w) => w.slug === s);
  if (!c) throw new Error(`namaz-waqt.mjs: world city ${s} missing`);
  return { ...c, name: { ...c.name, hinglish: c.name.en } };
})];
const METHOD_NAME = {
  k18: { hi: 'कराची 18°/18°', en: 'Karachi 18°/18°', hinglish: 'Karachi 18°/18°', bn: 'করাচি ১৮°/১৮°' },
  uae: { hi: 'UAE औक़ाफ़ 18.2°/18.2°', en: 'UAE Awqaf 18.2°/18.2°', hinglish: 'UAE Awqaf 18.2°/18.2°', bn: 'UAE আওকাফ ১৮.২°/১৮.২°' },
  uq: { hi: 'उम्म-उल-क़ुरा', en: 'Umm al-Qura', hinglish: 'Umm al-Qura', bn: 'উম্মুল কুরা' },
  mwlH: { hi: 'MWL + ऊँचे अक्षांश का नियम', en: 'MWL + high-latitude rule', hinglish: 'MWL + high-latitude rule', bn: 'MWL + উচ্চ অক্ষাংশের নিয়ম' },
  isna: { hi: 'ISNA 15°/15°', en: 'ISNA 15°/15°', hinglish: 'ISNA 15°/15°', bn: 'ISNA ১৫°/১৫°' },
  sea: { hi: 'JAKIM/MUIS 20°/18°', en: 'JAKIM/MUIS 20°/18°', hinglish: 'JAKIM/MUIS 20°/18°', bn: 'JAKIM/MUIS ২০°/১৮°' },
  mwl: { hi: 'MWL 18°/17°', en: 'MWL 18°/17°', hinglish: 'MWL 18°/17°', bn: 'MWL ১৮°/১৭°' },
};
const KEYS = ['fajr', 'sunrise', 'zuhr', 'asrS', 'asrH', 'maghrib', 'isha'];
const exTimes = (c, ymd = EX_DATE) => { const t = timesFor(c, ymd); return Object.fromEntries(KEYS.map((k) => [k, hmT(ymd, t[k], c.tz)])); };

// The prose quotes these numbers; stop the build if the sun code ever gives something else.
const CHECK = [
  [DELHI, EX_DATE, { fajr: '5:50 AM', sunrise: '7:14 AM', zuhr: '12:27 PM', asrS: '3:16 PM', asrH: '3:59 PM', maghrib: '5:35 PM', isha: '6:59 PM' }],
  [DELHI, '2027-06-21', { fajr: '3:49 AM', sunrise: '5:23 AM', asrS: '3:54 PM', asrH: '5:13 PM', maghrib: '7:22 PM', isha: '8:56 PM' }],
  [EX.find((c) => c.slug === 'london'), '2027-06-21', { fajr: '2:30 AM', isha: '11:26 PM' }],
  [EX.find((c) => c.slug === 'london'), EX_DATE, { fajr: '6:02 AM', asrS: '1:45 PM', asrH: '2:15 PM', maghrib: '4:02 PM' }],
];
for (const [c, ymd, want] of CHECK) {
  const got = exTimes(c, ymd);
  for (const [k, v] of Object.entries(want)) if (got[k] !== v) throw new Error(`namaz-waqt.mjs: ${c.slug} ${ymd} ${k} = ${got[k]}, text says ${v}`);
}

const BN_DIGITS = (s) => String(s).replace(/\d/g, (x) => '০১২৩৪৫৬৭৮৯'[x]);

const TH = {
  hi: { city: 'शहर', method: 'तरीक़ा', n: ['फ़ज्र', 'सूर्योदय', 'ज़ुहर', 'अस्र (शाफ़ई)', 'अस्र (हनफ़ी)', 'मग़रिब', 'इशा'], mHead: ['तरीक़ा', 'फ़ज्र', 'इशा', 'कहाँ चलता है'] },
  en: { city: 'City', method: 'Method', n: ['Fajr', 'Sunrise', 'Zuhr', 'Asr (Shafi‘i)', 'Asr (Hanafi)', 'Maghrib', 'Isha'], mHead: ['Method', 'Fajr', 'Isha', 'Where it is used'] },
  hinglish: { city: 'Shahar', method: 'Tareeqa', n: ['Fajr', 'Sunrise', 'Zuhr', 'Asr (Shafi)', 'Asr (Hanafi)', 'Maghrib', 'Isha'], mHead: ['Tareeqa', 'Fajr', 'Isha', 'Kahan chalta hai'] },
  bn: { city: 'শহর', method: 'পদ্ধতি', n: ['ফজর', 'সূর্যোদয়', 'জোহর', 'আসর (শাফেয়ি)', 'আসর (হানাফি)', 'মাগরিব', 'এশা'], mHead: ['পদ্ধতি', 'ফজর', 'এশা', 'কোথায় চলে'] },
};

const METHODS_TABLE = {
  hi: [
    ['यूनिवर्सिटी ऑफ़ इस्लामिक साइंसेज़, कराची', '18°', '18°', 'भारत, पाकिस्तान, बांग्लादेश, नेपाल और आसपास'],
    ['मुस्लिम वर्ल्ड लीग (MWL)', '18°', '17°', 'यूरोप, पूर्वी एशिया, अमेरिका का कुछ हिस्सा'],
    ['ISNA (इस्लामिक सोसाइटी ऑफ़ नॉर्थ अमेरिका)', '15°', '15°', 'अमेरिका और कनाडा की बहुत-सी मस्जिदें'],
    ['उम्म-उल-क़ुरा (मक्का)', '18.5°', 'मग़रिब के 90 मिनट बाद (रमज़ान में 120)', 'सऊदी अरब'],
    ['मिस्र का सर्वे विभाग (Egyptian)', '19.5°', '17.5°', 'मिस्र, अफ़्रीका के कई देश, सीरिया, लेबनान'],
    ['UAE औक़ाफ़', '18.2°', '18.2°', 'संयुक्त अरब अमीरात'],
    ['क़तर', '18°', 'मग़रिब के 90 मिनट बाद', 'क़तर'],
    ['कुवैत', '18°', '17.5°', 'कुवैत'],
    ['JAKIM / MUIS', 'लगभग 20°', 'लगभग 18°', 'मलेशिया, सिंगापुर (इंडोनेशिया में भी फ़ज्र जल्दी)'],
    ['दियानत (तुर्की)', 'अपनी सरकारी सूची', 'अपनी सरकारी सूची', 'तुर्की और उसकी विदेश की मस्जिदें'],
  ],
  en: [
    ['University of Islamic Sciences, Karachi', '18°', '18°', 'India, Pakistan, Bangladesh, Nepal and nearby'],
    ['Muslim World League (MWL)', '18°', '17°', 'Europe, the Far East, parts of the USA'],
    ['ISNA (Islamic Society of North America)', '15°', '15°', 'Many masjids in the USA and Canada'],
    ['Umm al-Qura (Makkah)', '18.5°', '90 min after Maghrib (120 in Ramadan)', 'Saudi Arabia'],
    ['Egyptian General Authority of Survey', '19.5°', '17.5°', 'Egypt, much of Africa, Syria, Lebanon'],
    ['UAE Awqaf', '18.2°', '18.2°', 'United Arab Emirates'],
    ['Qatar', '18°', '90 min after Maghrib', 'Qatar'],
    ['Kuwait', '18°', '17.5°', 'Kuwait'],
    ['JAKIM / MUIS', 'about 20°', 'about 18°', 'Malaysia, Singapore (Indonesia also has an early Fajr)'],
    ['Diyanet (Turkey)', 'its own official list', 'its own official list', 'Turkey and Diyanet masjids abroad'],
  ],
  hinglish: [
    ['University of Islamic Sciences, Karachi', '18°', '18°', 'India, Pakistan, Bangladesh, Nepal aur aas-paas'],
    ['Muslim World League (MWL)', '18°', '17°', 'Europe, Far East, America ka kuch hissa'],
    ['ISNA (Islamic Society of North America)', '15°', '15°', 'America aur Canada ki bahut si masjidein'],
    ['Umm al-Qura (Makkah)', '18.5°', 'Maghrib ke 90 minute baad (Ramzan mein 120)', 'Saudi Arab'],
    ['Egyptian General Authority of Survey', '19.5°', '17.5°', 'Misr, Africa ke kai desh, Syria, Lebanon'],
    ['UAE Awqaf', '18.2°', '18.2°', 'UAE'],
    ['Qatar', '18°', 'Maghrib ke 90 minute baad', 'Qatar'],
    ['Kuwait', '18°', '17.5°', 'Kuwait'],
    ['JAKIM / MUIS', 'lagbhag 20°', 'lagbhag 18°', 'Malaysia, Singapore (Indonesia mein bhi Fajr jaldi)'],
    ['Diyanet (Turkey)', 'apni sarkari list', 'apni sarkari list', 'Turkey aur bahar Diyanet ki masjidein'],
  ],
  bn: [
    ['ইউনিভার্সিটি অব ইসলামিক সায়েন্সেস, করাচি', '১৮°', '১৮°', 'ভারত, পাকিস্তান, বাংলাদেশ, নেপাল ও আশপাশ'],
    ['মুসলিম ওয়ার্ল্ড লিগ (MWL)', '১৮°', '১৭°', 'ইউরোপ, পূর্ব এশিয়া, আমেরিকার কিছু অংশ'],
    ['ISNA (ইসলামিক সোসাইটি অব নর্থ আমেরিকা)', '১৫°', '১৫°', 'আমেরিকা ও কানাডার অনেক মসজিদ'],
    ['উম্মুল কুরা (মক্কা)', '১৮.৫°', 'মাগরিবের ৯০ মিনিট পরে (রমজানে ১২০)', 'সৌদি আরব'],
    ['মিশরের জরিপ বিভাগ (Egyptian)', '১৯.৫°', '১৭.৫°', 'মিশর, আফ্রিকার অনেক দেশ, সিরিয়া, লেবানন'],
    ['UAE আওকাফ', '১৮.২°', '১৮.২°', 'সংযুক্ত আরব আমিরাত'],
    ['কাতার', '১৮°', 'মাগরিবের ৯০ মিনিট পরে', 'কাতার'],
    ['কুয়েত', '১৮°', '১৭.৫°', 'কুয়েত'],
    ['JAKIM / MUIS', 'প্রায় ২০°', 'প্রায় ১৮°', 'মালয়েশিয়া, সিঙ্গাপুর (ইন্দোনেশিয়াতেও ফজর আগে)'],
    ['দিয়ানেত (তুরস্ক)', 'নিজস্ব সরকারি তালিকা', 'নিজস্ব সরকারি তালিকা', 'তুরস্ক ও বিদেশে দিয়ানেতের মসজিদ'],
  ],
};

export const NAMAZ_WAQT = {
  hi: {
    title: 'नमाज़ का वक़्त कब तक — फ़ज्र, ज़ुहर, अस्र, मग़रिब, इशा | NextGrade',
    desc: 'पाँचों नमाज़ का वक़्त कब शुरू और कब ख़त्म होता है, ज़ुहर कितने बजे तक, हनफ़ी-शाफ़ई अस्र का फ़र्क़, दुनिया के हिसाब के तरीक़े और मकरूह वक़्त।',
    h1: '🕌 पाँच नमाज़ का वक़्त — कब से कब तक',
    lead: 'हर नमाज़ का वक़्त सूरज से तय होता है: सुबह की सफ़ेदी, दोपहर का ढलना, परछाईं की लंबाई, सूरज डूबना और आसमान की लाली मिटना। इस पेज पर आसान शब्दों में समझें कि फ़ज्र, ज़ुहर, अस्र, मग़रिब और इशा कब शुरू होती हैं, कब तक पढ़ी जा सकती हैं, और दुनिया में अलग-अलग जगह टाइम अलग क्यों होता है।',
    sections: [
      { h: 'एक नज़र में: किस नमाज़ का वक़्त कब तक', list: [
        'फ़ज्र: सुबह-ए-सादिक़ (आसमान के किनारे पर फैलती सफ़ेदी) से सूर्योदय तक।',
        'ज़ुहर: सूरज के बीच आसमान से ढलने (ज़वाल) के बाद से अस्र शुरू होने तक।',
        'अस्र: जब किसी चीज़ की परछाईं उसकी लंबाई के बराबर (ज़्यादातर मसलक) या दोगुनी (हनफ़ी) हो जाए, तब से सूरज डूबने तक।',
        'मग़रिब: सूरज डूबते ही से पश्चिम की लाली/रोशनी ख़त्म होने तक।',
        'इशा: मग़रिब का वक़्त ख़त्म होने से सुबह-ए-सादिक़ (फ़ज्र) तक; आधी रात से पहले पढ़ना बेहतर माना गया है।',
      ] },
      { h: 'फ़ज्र का वक़्त कब से कब तक', p: [
        'फ़ज्र का वक़्त सुबह-ए-सादिक़ से शुरू होता है, यानी जब रात के अँधेरे में पूरब के क्षितिज पर एक चौड़ी सफ़ेद रोशनी फैलने लगती है। इससे पहले एक लंबी, ऊपर जाती हल्की रोशनी भी दिख सकती है जिसे सुबह-ए-काज़िब (झूठी सुबह) कहते हैं; फ़ज्र उससे नहीं, सच्ची सुबह से शुरू होती है।',
        'फ़ज्र का वक़्त सूर्योदय तक रहता है। जैसे ही सूरज का किनारा निकलता है, फ़ज्र का वक़्त ख़त्म हो जाता है। उदाहरण: 2 जनवरी 2027 को दिल्ली में फ़ज्र सुबह 5:50 बजे शुरू होकर 7:14 बजे (सूर्योदय) तक है। इसलिए "फ़ज्र की नमाज़ कितने बजे तक" का जवाब हर दिन का सूर्योदय है — सर्दियों में देर से, गर्मियों में जल्दी।',
        'घड़ी के हिसाब में "सुबह-ए-सादिक़" को सूरज के क्षितिज से एक तय कोण नीचे होने से मापा जाता है — जैसे 18°, 15° या 19.5°। यही कोण अलग होने से दो कैलेंडर में फ़ज्र का टाइम 10–30 मिनट अलग दिख सकता है (नीचे तरीक़ों की टेबल देखें)।',
      ] },
      { h: 'ज़ुहर की नमाज़ का वक़्त कितने बजे तक रहता है', p: [
        'दोपहर में सूरज आसमान में सबसे ऊँचा पहुँचता है — इस पल को ज़वाल कहते हैं। ठीक इस वक़्त नमाज़ नहीं पढ़ी जाती। सूरज के ज़रा पश्चिम की ओर ढलते ही ज़ुहर शुरू हो जाती है। कैलेंडर आम तौर पर ज़वाल के 1–5 मिनट बाद का टाइम लिखते हैं; हमारे पेज 2 मिनट बाद का।',
        'ज़ुहर का वक़्त अस्र शुरू होने तक रहता है, इसलिए इसका जवाब इस पर टिका है कि आप अस्र किस राय से मानते हैं। 2 जनवरी 2027 को दिल्ली में ज़ुहर 12:27 बजे शुरू होती है; शाफ़ई, मालिकी और हंबली राय से यह 3:16 बजे तक और हनफ़ी राय से 3:59 बजे तक है। भारत, पाकिस्तान और बांग्लादेश की ज़्यादातर मस्जिदें हनफ़ी टाइम मानती हैं।',
        'जुमे के दिन ज़ुहर की जगह जुमा की नमाज़ होती है, और उसका वक़्त भी यही — ज़ुहर का वक़्त है। मस्जिदें आम तौर पर ख़ुत्बे और जमाअत का एक तय टाइम रखती हैं, जैसे 1:00 या 1:30 बजे।',
      ] },
      { h: 'अस्र का वक़्त: हनफ़ी और शाफ़ई में फ़र्क़ क्यों', p: [
        'अस्र का वक़्त परछाईं से नापा जाता है। दोपहर में हर चीज़ की सबसे छोटी परछाईं बनती है। शाफ़ई, मालिकी और हंबली मसलक के मुताबिक़, जब परछाईं उस छोटी परछाईं के अलावा चीज़ की अपनी लंबाई के बराबर हो जाए, तब अस्र शुरू होती है। इमाम अबू हनीफ़ा की राय में तब, जब वह चीज़ की लंबाई की दोगुनी हो जाए। इसी से दोनों टाइम में आधे घंटे से डेढ़ घंटे तक का फ़र्क़ आता है।',
        'अस्र सूरज डूबने तक पढ़ी जा सकती है, लेकिन सभी मसलक मानते हैं कि बिना मजबूरी इतनी देर करना कि सूरज पीला पड़ जाए, नापसंद (मकरूह) है। इसलिए अस्र को उसके शुरू के वक़्त में पढ़ लेना बेहतर है।',
        'हमारे शहर वाले पेजों पर दोनों अस्र लिखी हैं — अपनी मस्जिद जिस राय पर चलती है, वही टाइम देखें।',
      ] },
      { h: 'मग़रिब का वक़्त कितनी देर रहता है', p: [
        'मग़रिब सूरज का ऊपरी किनारा डूबते ही शुरू हो जाती है; सभी मसलक में इसे जल्दी पढ़ना बेहतर माना गया है। इसका वक़्त तब तक रहता है जब तक पश्चिम में सूरज डूबने के बाद की रोशनी (शफ़क़) बाक़ी है।',
        'शफ़क़ किसे माना जाए, इस पर राय अलग है: ज़्यादातर उलमा लाल रोशनी के मिटने को मग़रिब का आख़िर मानते हैं, जबकि इमाम अबू हनीफ़ा की एक मशहूर राय उसके बाद की सफ़ेदी मिटने तक की है। दक्षिण एशिया के कैलेंडर इशा को सूरज के 18° नीचे होने पर रखते हैं, जो बाद वाली राय से मेल खाता है।',
        'भारत के मैदानी इलाक़ों में मग़रिब का वक़्त आम तौर पर सवा घंटे से डेढ़ घंटे तक रहता है। 2 जनवरी 2027 को दिल्ली में मग़रिब 5:35 बजे और इशा 6:59 बजे है, यानी लगभग 1 घंटा 24 मिनट।',
      ] },
      { h: 'इशा का वक़्त कब तक', p: [
        'इशा मग़रिब का वक़्त ख़त्म होते ही शुरू होती है। ज़्यादातर उलमा के मुताबिक़ इसका जायज़ वक़्त सुबह-ए-सादिक़ तक रहता है, लेकिन रात के पहले तिहाई या आधी रात से पहले पढ़ लेना बेहतर है, और बिना वजह आधी रात के बाद तक टालना नापसंद माना गया है। कुछ उलमा आधी रात को ही इशा का आख़िरी वक़्त मानते हैं।',
        'वित्र की नमाज़ इशा के बाद से फ़ज्र तक पढ़ी जाती है; जो तहज्जुद के लिए उठने का पक्का इरादा रखता है, वह अक्सर वित्र को रात के आख़िर तक रखता है।',
      ] },
      { h: 'तहज्जुद, इशराक़ और चाश्त (ज़ुहा) का वक़्त', list: [
        'तहज्जुद: इशा के बाद, बेहतर है सोकर उठने के बाद, ख़ासकर रात के आख़िरी तिहाई हिस्से में, फ़ज्र शुरू होने तक। 2 जनवरी को दिल्ली में मग़रिब से फ़ज्र तक की रात क़रीब 12 घंटे 15 मिनट की है, तो आख़िरी तिहाई लगभग 1:45 बजे रात से शुरू होता है।',
        'इशराक़: सूर्योदय के बाद जब सूरज थोड़ा ऊपर आ जाए — आम तौर पर सूर्योदय के 15–20 मिनट बाद। दिल्ली (2 जनवरी) में लगभग 7:30 बजे के बाद।',
        'चाश्त (ज़ुहा): इशराक़ के बाद से ज़वाल से कुछ पहले तक; दिन चढ़ने पर (सुबह 9 से 11 के बीच) पढ़ना बेहतर कहा गया है।',
      ] },
      { h: 'मकरूह वक़्त: कब नमाज़ नहीं पढ़ते', p: [
        'सहीह मुस्लिम (831) में उक़बा बिन आमिर (रज़ि.) की हदीस में तीन वक़्त बताए गए हैं जिनमें नमाज़ पढ़ने से मना किया गया: (1) सूरज निकलते वक़्त, जब तक वह थोड़ा ऊपर न आ जाए; (2) ठीक दोपहर, जब सूरज बीच आसमान में हो, जब तक ढल न जाए; (3) सूरज डूबते वक़्त, जब तक पूरा डूब न जाए।',
        'इसके अलावा फ़ज्र की फ़र्ज़ नमाज़ के बाद सूर्योदय तक और अस्र की फ़र्ज़ के बाद सूर्यास्त तक नफ़्ल नमाज़ से मना किया गया है (सहीह बुख़ारी 586)। इन वक़्तों में छूटी हुई (क़ज़ा) फ़र्ज़ नमाज़ या किसी ख़ास वजह वाली नमाज़ के बारे में मसलकों की राय अलग-अलग है — इस पर अपने आलिम से पूछें।',
      ] },
      { h: 'दुनिया भर में टाइम निकालने के तरीक़े', p: [
        'फ़ज्र और इशा के लिए सूरज कितने डिग्री नीचे हो, यह अलग-अलग संस्थाएँ अलग तय करती हैं। इसलिए मोबाइल ऐप, मस्जिद का कैलेंडर और वेबसाइट कभी-कभी कुछ मिनट अलग टाइम दिखाते हैं। ज़ुहर, अस्र और मग़रिब लगभग हर तरीक़े में एक जैसे रहते हैं, क्योंकि वे सीधे सूरज और परछाईं से जुड़े हैं।',
      ], table: 'methods', after: [
        'सबसे सही तरीक़ा वही है जो आपके इलाक़े की मस्जिद या सरकारी इस्लामी संस्था मानती है। नया शहर हो तो पहले मस्जिद का छपा कैलेंडर देख लें।',
      ] },
      { h: 'मौसम और जगह से टाइम क्यों बदलता है', p: [
        'धरती झुकी हुई है, इसलिए गर्मियों में दिन लंबे और सर्दियों में छोटे होते हैं। दिल्ली में 2 जनवरी 2027 को फ़ज्र 5:50 और इशा 6:59 बजे है, जबकि 21 जून 2027 को फ़ज्र 3:49 और इशा 8:56 बजे। अस्र (हनफ़ी) भी 3:59 से खिसककर 5:13 बजे हो जाती है।',
        'भूमध्य रेखा से जितना दूर जाएँ, यह फ़र्क़ उतना बढ़ता है। लंदन में 21 जून को सूरज ज़्यादा नीचे नहीं जाता, आसमान पूरी रात हल्का रहता है, और सिर्फ़ डिग्री के हिसाब से फ़ज्र-इशा निकलते ही नहीं। वहाँ "ऊँचे अक्षांश" का नियम लगता है: हमारे हिसाब से फ़ज्र लगभग 2:30 और इशा 11:26 बजे रात। ब्रिटेन, कनाडा और उत्तरी यूरोप की मस्जिदें गर्मियों के लिए अपने-अपने नियम रखती हैं, इसलिए वहाँ मस्जिद का कैलेंडर ही मानें।',
      ] },
      { h: 'उदाहरण: 2 जनवरी 2027 को दुनिया के 8 शहरों में नमाज़ का टाइम', p: [
        'ये टाइम हमारे शहर वाले पेजों के उसी हिसाब से निकाले गए हैं, हर शहर का तरीक़ा साथ लिखा है। आज का टाइम देखने के लिए अपने शहर का पेज खोलें।',
      ], table: 'example' },
    ],
    faq: [
      ['ज़ुहर की नमाज़ का टाइम कितने बजे तक रहता है?', 'अस्र शुरू होने तक। 2 जनवरी 2027 को दिल्ली में ज़ुहर 12:27 से शाफ़ई राय पर 3:16 बजे तक और हनफ़ी राय पर 3:59 बजे तक है। आपके शहर और तारीख़ का सही टाइम शहर वाले पेज पर देखें।'],
      ['फ़ज्र की नमाज़ का टाइम कितने बजे तक है?', 'सूर्योदय तक। सूरज निकलते ही फ़ज्र का वक़्त ख़त्म हो जाता है — दिल्ली में 2 जनवरी को 7:14 बजे।'],
      ['मग़रिब का वक़्त कितनी देर रहता है?', 'सूरज डूबने से शफ़क़ (बाद की रोशनी) मिटने तक — भारत में आम तौर पर सवा से डेढ़ घंटा। फिर भी इसे जल्दी पढ़ना बेहतर है।'],
      ['अस्र के दो टाइम क्यों लिखे होते हैं?', 'परछाईं के नाप पर दो राय हैं: एक गुना (शाफ़ई, मालिकी, हंबली) और दो गुना (हनफ़ी)। अपनी मस्जिद जिस राय पर है, वही टाइम मानें।'],
      ['ऐप और मस्जिद के टाइम में फ़र्क़ क्यों है?', 'फ़ज्र-इशा के लिए अलग-अलग डिग्री (15° से 20°) और कुछ मस्जिदें सावधानी के लिए कुछ मिनट जोड़ती हैं। शक हो तो अपनी मस्जिद का कैलेंडर मानें।'],
      ['इशा की नमाज़ कब तक पढ़ सकते हैं?', 'ज़्यादातर उलमा के अनुसार फ़ज्र शुरू होने तक, लेकिन आधी रात से पहले पढ़ना बेहतर है; कुछ उलमा आधी रात को आख़िरी वक़्त मानते हैं।'],
    ],
  },
  en: {
    title: 'Salah Times Explained: When Each Prayer Starts and Ends | NextGrade',
    desc: 'When Fajr, Zuhr, Asr, Maghrib and Isha begin and end, Hanafi vs Shafi‘i Asr, the calculation methods used around the world, and the disliked times.',
    h1: '🕌 The five prayer times — when each one starts and ends',
    lead: 'Every prayer time is set by the sun: the first light of dawn, the sun passing its highest point, the length of shadows, sunset and the fading of twilight. This page explains in plain words when Fajr, Zuhr, Asr, Maghrib and Isha begin, how long each can be prayed, and why the times differ from one country and one timetable to another.',
    sections: [
      { h: 'At a glance: how long each prayer time lasts', list: [
        'Fajr: from true dawn (subh sadiq, the light spreading along the horizon) until sunrise.',
        'Zuhr: from just after the sun passes its highest point (zawal) until Asr begins.',
        'Asr: from when an object’s shadow equals its length (most schools) or twice its length (Hanafi), until sunset.',
        'Maghrib: from sunset until the twilight in the west has gone.',
        'Isha: from the end of Maghrib until true dawn; praying it before midnight is preferred.',
      ] },
      { h: 'Fajr: from when until when', p: [
        'Fajr begins at true dawn (subh sadiq), when a wide band of white light starts to spread along the eastern horizon. Before it, a long, thin upward glow called false dawn (subh kadhib) can appear; Fajr does not begin with that, only with the true dawn that follows.',
        'Fajr time lasts until sunrise. The moment the upper edge of the sun appears, the time for Fajr is over. For example, on 2 January 2027 in Delhi Fajr begins at 5:50 AM and lasts until 7:14 AM, sunrise. So the answer to “until what time can I pray Fajr?” is always that day’s sunrise — later in winter, earlier in summer.',
        'Timetables turn “true dawn” into a number by taking the moment the sun is a fixed angle below the horizon — 18°, 15°, 19.5° and so on. Because bodies choose different angles, two timetables can show Fajr 10 to 30 minutes apart (see the table of methods below).',
      ] },
      { h: 'Zuhr: until what time can it be prayed?', p: [
        'At midday the sun reaches its highest point in the sky; that moment is called zawal, and no prayer is offered exactly then. As soon as the sun moves slightly west, Zuhr begins. Timetables usually print a time 1 to 5 minutes after zawal; our pages use 2 minutes.',
        'Zuhr lasts until Asr begins, so its end depends on which view of Asr you follow. On 2 January 2027 in Delhi, Zuhr begins at 12:27 PM and lasts until 3:16 PM by the Shafi‘i, Maliki and Hanbali view, or until 3:59 PM by the Hanafi view. Most masjids in India, Pakistan and Bangladesh follow the Hanafi time.',
        'On Friday, Jumu‘ah replaces Zuhr and is prayed in the same window — the time of Zuhr. Masjids usually fix one time for the khutbah and congregation, such as 1:00 or 1:30 PM.',
      ] },
      { h: 'Asr: why Hanafi and Shafi‘i times differ', p: [
        'Asr is measured by shadows. At midday every object casts its shortest shadow. In the Shafi‘i, Maliki and Hanbali schools, Asr begins when the shadow, beyond that midday shadow, equals the object’s own length. In the view of Imam Abu Hanifa, it begins when the shadow reaches twice the object’s length. This is why the two Asr times are between half an hour and an hour and a half apart.',
        'Asr can be prayed until sunset, but all schools agree that delaying it without need until the sun turns pale and yellow is disliked (makruh). It is better to pray Asr early in its time.',
        'Our city pages show both Asr times; follow the one your masjid uses.',
      ] },
      { h: 'Maghrib: how long does it last?', p: [
        'Maghrib begins as soon as the upper edge of the sun has set, and every school prefers praying it promptly. Its time lasts while the twilight (shafaq) remains in the western sky after sunset.',
        'Scholars differ on which twilight is meant: most hold that Maghrib ends when the red glow disappears, while a well-known view of Imam Abu Hanifa places the end when the white glow after it disappears. South Asian timetables put Isha at 18° below the horizon, which matches the later view.',
        'In the plains of India the Maghrib window is usually about an hour and a quarter to an hour and a half. On 2 January 2027 in Delhi, Maghrib is at 5:35 PM and Isha at 6:59 PM — about 1 hour 24 minutes.',
      ] },
      { h: 'Isha: until when?', p: [
        'Isha begins when the time of Maghrib ends. According to most scholars its valid time runs until true dawn, but praying it in the first third of the night, or at least before midnight, is better, and delaying it past midnight without reason is disliked. Some scholars hold that midnight is the last time for Isha.',
        'Witr is prayed after Isha and before Fajr; someone who is confident of waking for Tahajjud often keeps Witr for the end of the night.',
      ] },
      { h: 'Tahajjud, Ishraq and Duha (Chasht)', list: [
        'Tahajjud: after Isha, preferably after sleeping, especially in the last third of the night, until Fajr begins. On 2 January in Delhi the night from Maghrib to Fajr is about 12 hours 15 minutes, so its last third begins at about 1:45 AM.',
        'Ishraq: once the sun has risen a little after sunrise — usually 15 to 20 minutes after sunrise. In Delhi on 2 January, after about 7:30 AM.',
        'Duha (Chasht): from after Ishraq until shortly before zawal; praying it when the day has warmed up (roughly 9 to 11 AM) is described as better.',
      ] },
      { h: 'Disliked (makruh) times: when prayer is not offered', p: [
        'In Sahih Muslim (831), Uqbah ibn Amir (may Allah be pleased with him) names three times when the Prophet ﷺ forbade prayer: (1) as the sun rises, until it is a little high; (2) at midday when the sun is at its height, until it passes the meridian; (3) as the sun sets, until it has set completely.',
        'Voluntary (nafl) prayer is also not offered after the obligatory Fajr prayer until sunrise, or after the obligatory Asr prayer until sunset (Sahih al-Bukhari 586). The schools differ on making up a missed obligatory prayer, or a prayer with a specific cause, in these times — ask a scholar you trust.',
      ] },
      { h: 'How prayer times are calculated around the world', p: [
        'Different bodies decide how far below the horizon the sun must be for Fajr and Isha. That is why a phone app, the masjid’s printed timetable and a website can differ by a few minutes. Zuhr, Asr and Maghrib are nearly the same in every method, because they come straight from the sun and shadows.',
      ], table: 'methods', after: [
        'The right method is the one your local masjid or your country’s official Islamic body uses. In a new city, check the masjid’s printed timetable first.',
      ] },
      { h: 'Why times change with the season and the place', p: [
        'The earth is tilted, so days are long in summer and short in winter. In Delhi on 2 January 2027, Fajr is at 5:50 AM and Isha at 6:59 PM; on 21 June 2027, Fajr is at 3:49 AM and Isha at 8:56 PM. Hanafi Asr moves from 3:59 PM to 5:13 PM.',
        'The farther you are from the equator, the bigger the swing. In London on 21 June the sun never goes far below the horizon, the sky stays light all night, and a pure angle-based Fajr and Isha do not exist. A “high-latitude” rule is used instead: by our calculation, Fajr at about 2:30 AM and Isha at 11:26 PM. Masjids in the UK, Canada and northern Europe each have their own summer rules, so follow your masjid’s timetable there.',
      ] },
      { h: 'Example: prayer times in 8 world cities on 2 January 2027', p: [
        'These times are worked out with the same calculation as our city pages; each city’s method is shown next to it. For today’s times, open your city’s page.',
      ], table: 'example' },
    ],
    faq: [
      ['Until what time can Zuhr be prayed?', 'Until Asr begins. On 2 January 2027 in Delhi, Zuhr runs from 12:27 PM to 3:16 PM by the Shafi‘i view and to 3:59 PM by the Hanafi view. See your city’s page for your exact time.'],
      ['Until what time can Fajr be prayed?', 'Until sunrise. Fajr time ends the moment the sun appears — 7:14 AM in Delhi on 2 January.'],
      ['How long is the Maghrib time?', 'From sunset until the twilight has gone — usually about an hour and a quarter to an hour and a half in India. It is still best prayed early.'],
      ['Why are there two Asr times?', 'There are two views on the shadow length: once the object’s length (Shafi‘i, Maliki, Hanbali) and twice (Hanafi). Follow the time your masjid uses.'],
      ['Why do apps and masjid timetables differ?', 'They use different angles for Fajr and Isha (15° to 20°), and some masjids add a few minutes for caution. When unsure, follow your masjid.'],
      ['Until when can Isha be prayed?', 'According to most scholars until Fajr begins, but before midnight is better; some scholars hold midnight is its last time.'],
    ],
  },
  hinglish: {
    title: 'Namaz ka Waqt Kab Tak — Fajr, Zuhr, Asr, Maghrib, Isha | NextGrade',
    desc: 'Paanchon namaz ka waqt kab shuru aur kab khatam hota hai, Zuhr kitne baje tak, Hanafi-Shafi Asr ka farq, duniya ke calculation tareeqe aur makrooh waqt.',
    h1: '🕌 Paanch namaz ka waqt — kab se kab tak',
    lead: 'Har namaz ka waqt sooraj se tay hota hai: subah ki safedi, dopahar ka dhalna, parchhai ki lambai, sooraj doobna aur aasmaan ki laali mitna. Is page par aasaan shabdon mein samjhein ki Fajr, Zuhr, Asr, Maghrib aur Isha kab shuru hoti hain, kab tak padhi ja sakti hain, aur duniya mein alag-alag jagah time alag kyun hota hai.',
    sections: [
      { h: 'Ek nazar mein: kis namaz ka waqt kab tak', list: [
        'Fajr: subah-e-sadiq (aasmaan ke kinare par phailti safedi) se sunrise tak.',
        'Zuhr: sooraj ke beech aasmaan se dhalne (zawal) ke baad se Asr shuru hone tak.',
        'Asr: jab kisi cheez ki parchhai uski lambai ke barabar (zyada tar maslak) ya dugni (Hanafi) ho jaaye, tab se sooraj doobne tak.',
        'Maghrib: sooraj doobte hi se pashchim ki laali/roshni khatam hone tak.',
        'Isha: Maghrib ka waqt khatam hone se subah-e-sadiq (Fajr) tak; aadhi raat se pehle padhna behtar maana gaya hai.',
      ] },
      { h: 'Fajr ka waqt kab se kab tak', p: [
        'Fajr ka waqt subah-e-sadiq se shuru hota hai, yaani jab raat ke andhere mein poorab ke kinare par ek chaudi safed roshni phailne lagti hai. Isse pehle ek lambi, upar jaati halki roshni bhi dikh sakti hai jise subah-e-kazib (jhoothi subah) kehte hain; Fajr usse nahi, sachchi subah se shuru hoti hai.',
        'Fajr ka waqt sunrise tak rehta hai. Jaise hi sooraj ka kinara nikalta hai, Fajr ka waqt khatam ho jaata hai. Misaal: 2 January 2027 ko Delhi mein Fajr subah 5:50 baje shuru hokar 7:14 baje (sunrise) tak hai. Isliye "fajar ki namaz ka time kitne baje tak hai" ka jawab har din ka sunrise hai — sardiyon mein der se, garmiyon mein jaldi.',
        'Ghadi ke hisaab mein "subah-e-sadiq" ko sooraj ke horizon se ek tay angle neeche hone se naapa jaata hai — jaise 18°, 15° ya 19.5°. Yahi angle alag hone se do calendar mein Fajr ka time 10–30 minute alag dikh sakta hai (neeche tareeqon ki table dekhein).',
      ] },
      { h: 'Zohar ki namaz ka time kitne baje tak rehta hai', p: [
        'Dopahar mein sooraj aasmaan mein sabse ooncha pahunchta hai — is pal ko zawal kehte hain. Theek is waqt namaz nahi padhi jaati. Sooraj ke zara pashchim ki taraf dhalte hi Zuhr shuru ho jaati hai. Calendar aam taur par zawal ke 1–5 minute baad ka time likhte hain; hamare pages 2 minute baad ka.',
        'Zuhr ka waqt Asr shuru hone tak rehta hai, isliye iska jawab is par tika hai ki aap Asr kis raay se maante hain. 2 January 2027 ko Delhi mein Zuhr 12:27 baje shuru hoti hai; Shafi, Maliki aur Hanbali raay se ye 3:16 baje tak aur Hanafi raay se 3:59 baje tak hai. India, Pakistan aur Bangladesh ki zyada tar masjidein Hanafi time maanti hain.',
        'Jumme ke din Zuhr ki jagah Jumma ki namaz hoti hai, aur uska waqt bhi yahi — Zuhr ka waqt hai. Masjidein aam taur par khutbe aur jamaat ka ek tay time rakhti hain, jaise 1:00 ya 1:30 baje.',
      ] },
      { h: 'Asr ka waqt: Hanafi aur Shafi mein farq kyun', p: [
        'Asr ka waqt parchhai se naapa jaata hai. Dopahar mein har cheez ki sabse chhoti parchhai banti hai. Shafi, Maliki aur Hanbali maslak ke mutabiq, jab parchhai us chhoti parchhai ke alawa cheez ki apni lambai ke barabar ho jaaye, tab Asr shuru hoti hai. Imam Abu Hanifa ki raay mein tab, jab wo cheez ki lambai ki dugni ho jaaye. Isi se dono time mein aadhe ghante se dedh ghante tak ka farq aata hai.',
        'Asr sooraj doobne tak padhi ja sakti hai, lekin sabhi maslak maante hain ki bina majboori itni der karna ki sooraj peela pad jaaye, napasand (makrooh) hai. Isliye Asr ko uske shuru ke waqt mein padh lena behtar hai.',
        'Hamare shahar wale pages par dono Asr likhi hain — apni masjid jis raay par chalti hai, wahi time dekhein.',
      ] },
      { h: 'Maghrib ka waqt kitni der rehta hai', p: [
        'Maghrib sooraj ka upari kinara doobte hi shuru ho jaati hai; sabhi maslak mein ise jaldi padhna behtar maana gaya hai. Iska waqt tab tak rehta hai jab tak pashchim mein sooraj doobne ke baad ki roshni (shafaq) baaki hai.',
        'Shafaq kise maana jaaye, is par raay alag hai: zyada tar ulama laal roshni ke mitne ko Maghrib ka aakhir maante hain, jabki Imam Abu Hanifa ki ek mashhoor raay uske baad ki safedi mitne tak ki hai. South Asia ke calendar Isha ko sooraj ke 18° neeche hone par rakhte hain, jo baad wali raay se mel khaata hai.',
        'India ke maidani ilaakon mein Maghrib ka waqt aam taur par sawa ghante se dedh ghante tak rehta hai. 2 January 2027 ko Delhi mein Maghrib 5:35 baje aur Isha 6:59 baje hai, yaani lagbhag 1 ghanta 24 minute.',
      ] },
      { h: 'Isha ka waqt kab tak', p: [
        'Isha Maghrib ka waqt khatam hote hi shuru hoti hai. Zyada tar ulama ke mutabiq iska jaayaz waqt subah-e-sadiq tak rehta hai, lekin raat ke pehle tihaai ya aadhi raat se pehle padh lena behtar hai, aur bina wajah aadhi raat ke baad tak taalna napasand maana gaya hai. Kuch ulama aadhi raat ko hi Isha ka aakhri waqt maante hain.',
        'Witr ki namaz Isha ke baad se Fajr tak padhi jaati hai; jo Tahajjud ke liye uthne ka pakka iraada rakhta hai, wo aksar Witr ko raat ke aakhir tak rakhta hai.',
      ] },
      { h: 'Tahajjud, Ishraq aur Chasht (Zuha) ka waqt', list: [
        'Tahajjud: Isha ke baad, behtar hai sokar uthne ke baad, khaaskar raat ke aakhri tihaai hisse mein, Fajr shuru hone tak. 2 January ko Delhi mein Maghrib se Fajr tak ki raat kareeb 12 ghante 15 minute ki hai, to aakhri tihaai lagbhag raat 1:45 baje se shuru hota hai.',
        'Ishraq: sunrise ke baad jab sooraj thoda upar aa jaaye — aam taur par sunrise ke 15–20 minute baad. Delhi (2 January) mein lagbhag 7:30 baje ke baad.',
        'Chasht (Zuha): Ishraq ke baad se zawal se kuch pehle tak; din chadhne par (subah 9 se 11 ke beech) padhna behtar kaha gaya hai.',
      ] },
      { h: 'Makrooh waqt: kab namaz nahi padhte', p: [
        'Sahih Muslim (831) mein Uqbah bin Aamir (RA) ki hadees mein teen waqt bataye gaye hain jinmein namaz padhne se mana kiya gaya: (1) sooraj nikalte waqt, jab tak wo thoda upar na aa jaaye; (2) theek dopahar, jab sooraj beech aasmaan mein ho, jab tak dhal na jaaye; (3) sooraj doobte waqt, jab tak poora doob na jaaye.',
        'Iske alawa Fajr ki farz namaz ke baad sunrise tak aur Asr ki farz ke baad sunset tak nafl namaz se mana kiya gaya hai (Sahih Bukhari 586). In waqton mein chhooti hui (qaza) farz namaz ya kisi khaas wajah wali namaz ke baare mein maslakon ki raay alag-alag hai — is par apne aalim se poochhein.',
      ] },
      { h: 'Duniya bhar mein time nikaalne ke tareeqe', p: [
        'Fajr aur Isha ke liye sooraj kitne degree neeche ho, ye alag-alag sansthaayein alag tay karti hain. Isliye mobile app, masjid ka calendar aur website kabhi-kabhi kuch minute alag time dikhate hain. Zuhr, Asr aur Maghrib lagbhag har tareeqe mein ek jaise rehte hain, kyunki wo seedhe sooraj aur parchhai se jude hain.',
      ], table: 'methods', after: [
        'Sabse sahi tareeqa wahi hai jo aapke ilaake ki masjid ya sarkari Islamic sanstha maanti hai. Naya shahar ho to pehle masjid ka chhapa calendar dekh lein.',
      ] },
      { h: 'Mausam aur jagah se time kyun badalta hai', p: [
        'Dharti jhuki hui hai, isliye garmiyon mein din lambe aur sardiyon mein chhote hote hain. Delhi mein 2 January 2027 ko Fajr 5:50 aur Isha 6:59 baje hai, jabki 21 June 2027 ko Fajr 3:49 aur Isha 8:56 baje. Asr (Hanafi) bhi 3:59 se khisak kar 5:13 baje ho jaati hai.',
        'Equator se jitna door jaayein, ye farq utna badhta hai. London mein 21 June ko sooraj zyada neeche nahi jaata, aasmaan poori raat halka rehta hai, aur sirf degree ke hisaab se Fajr-Isha nikalte hi nahi. Wahan "high latitude" ka niyam lagta hai: hamare hisaab se Fajr lagbhag 2:30 aur Isha raat 11:26 baje. UK, Canada aur uttari Europe ki masjidein garmiyon ke liye apne-apne niyam rakhti hain, isliye wahan masjid ka calendar hi maanein.',
      ] },
      { h: 'Misaal: 2 January 2027 ko duniya ke 8 shaharon mein namaz ka time', p: [
        'Ye time hamare shahar wale pages ke usi hisaab se nikaale gaye hain, har shahar ka tareeqa saath likha hai. Aaj ka time dekhne ke liye apne shahar ka page kholein.',
      ], table: 'example' },
    ],
    faq: [
      ['Zohar ki namaz ka time kitne baje tak rehta hai?', 'Asr shuru hone tak. 2 January 2027 ko Delhi mein Zuhr 12:27 se Shafi raay par 3:16 baje tak aur Hanafi raay par 3:59 baje tak hai. Apne shahar aur tareekh ka sahi time shahar wale page par dekhein.'],
      ['Fajar ki namaz ka time kitne baje tak hai?', 'Sunrise tak. Sooraj nikalte hi Fajr ka waqt khatam ho jaata hai — Delhi mein 2 January ko 7:14 baje.'],
      ['Maghrib ka waqt kitni der rehta hai?', 'Sooraj doobne se shafaq (baad ki roshni) mitne tak — India mein aam taur par sawa se dedh ghanta. Phir bhi ise jaldi padhna behtar hai.'],
      ['Asr ke do time kyun likhe hote hain?', 'Parchhai ke naap par do raay hain: ek guna (Shafi, Maliki, Hanbali) aur do guna (Hanafi). Apni masjid jis raay par hai, wahi time maanein.'],
      ['App aur masjid ke time mein farq kyun hai?', 'Fajr-Isha ke liye alag-alag degree (15° se 20°) aur kuch masjidein ehtiyaat ke liye kuch minute jodti hain. Shak ho to apni masjid ka calendar maanein.'],
      ['Isha ki namaz kab tak padh sakte hain?', 'Zyada tar ulama ke anusaar Fajr shuru hone tak, lekin aadhi raat se pehle padhna behtar hai; kuch ulama aadhi raat ko aakhri waqt maante hain.'],
    ],
  },
  bn: {
    title: 'নামাজের ওয়াক্ত কখন থেকে কখন পর্যন্ত — ফজর থেকে এশা | NextGrade',
    desc: 'পাঁচ ওয়াক্ত নামাজ কখন শুরু আর কখন শেষ, জোহর কয়টা পর্যন্ত, হানাফি-শাফেয়ি আসরের পার্থক্য, বিশ্বের হিসাব পদ্ধতি আর মাকরুহ সময়।',
    h1: '🕌 পাঁচ ওয়াক্ত নামাজের সময় — কখন থেকে কখন পর্যন্ত',
    lead: 'প্রতিটি নামাজের সময় ঠিক হয় সূর্য দেখে: ভোরের শুভ্র আলো, দুপুরে সূর্য হেলে পড়া, ছায়ার দৈর্ঘ্য, সূর্যাস্ত আর আকাশের লালিমা মুছে যাওয়া। এই পাতায় সহজ ভাষায় জানুন ফজর, জোহর, আসর, মাগরিব আর এশা কখন শুরু হয়, কতক্ষণ পড়া যায়, আর পৃথিবীর নানা জায়গায় সময় আলাদা কেন।',
    sections: [
      { h: 'এক নজরে: কোন নামাজের ওয়াক্ত কতক্ষণ', list: [
        'ফজর: সুবহে সাদিক (দিগন্তে ছড়িয়ে পড়া শুভ্র আলো) থেকে সূর্যোদয় পর্যন্ত।',
        'জোহর: সূর্য মাথার ওপর থেকে হেলে পড়ার (জাওয়াল) পর থেকে আসর শুরু হওয়া পর্যন্ত।',
        'আসর: কোনো বস্তুর ছায়া তার সমান (অধিকাংশ মাজহাব) বা দ্বিগুণ (হানাফি) হলে থেকে সূর্যাস্ত পর্যন্ত।',
        'মাগরিব: সূর্য ডোবার পর থেকে পশ্চিম আকাশের লালিমা/আলো মুছে যাওয়া পর্যন্ত।',
        'এশা: মাগরিবের সময় শেষ হওয়া থেকে সুবহে সাদিক (ফজর) পর্যন্ত; মধ্যরাতের আগে পড়া উত্তম।',
      ] },
      { h: 'ফজরের ওয়াক্ত কখন থেকে কখন পর্যন্ত', p: [
        'ফজরের সময় শুরু হয় সুবহে সাদিকে, অর্থাৎ রাতের অন্ধকারে পূর্ব দিগন্ত বরাবর যখন চওড়া সাদা আলো ছড়াতে থাকে। এর আগে লম্বা, ওপরের দিকে ওঠা একটা হালকা আলো দেখা যেতে পারে, যাকে সুবহে কাজিব (মিথ্যা ভোর) বলে; ফজর তা দিয়ে নয়, পরের সত্যিকারের ভোর দিয়ে শুরু হয়।',
        'ফজরের সময় থাকে সূর্যোদয় পর্যন্ত। সূর্যের কিনারা দেখা দিলেই ফজরের সময় শেষ। উদাহরণ: ২ জানুয়ারি ২০২৭ দিল্লিতে ফজর শুরু ভোর ৫:৫০-এ, চলে ৭:১৪ (সূর্যোদয়) পর্যন্ত। তাই "ফজর কয়টা পর্যন্ত পড়া যায়" — উত্তর হলো সেই দিনের সূর্যোদয়; শীতে দেরিতে, গরমে আগে।',
        'ঘড়ির হিসাবে "সুবহে সাদিক" মাপা হয় সূর্য দিগন্তের একটা নির্দিষ্ট কোণ নিচে থাকলে — যেমন ১৮°, ১৫° বা ১৯.৫°। এই কোণ আলাদা হওয়ায় দুই ক্যালেন্ডারে ফজরের সময় ১০–৩০ মিনিট আলাদা দেখাতে পারে (নিচে পদ্ধতির টেবিল দেখুন)।',
      ] },
      { h: 'জোহরের নামাজের সময় কয়টা পর্যন্ত থাকে', p: [
        'দুপুরে সূর্য আকাশে সবচেয়ে ওপরে ওঠে — এই মুহূর্তকে জাওয়াল বলে; ঠিক তখন নামাজ পড়া হয় না। সূর্য একটু পশ্চিমে হেলে পড়লেই জোহর শুরু। ক্যালেন্ডারে সাধারণত জাওয়ালের ১–৫ মিনিট পরের সময় লেখা থাকে; আমাদের পাতায় ২ মিনিট পরের।',
        'জোহরের সময় থাকে আসর শুরু হওয়া পর্যন্ত, তাই এর উত্তর নির্ভর করে আপনি আসরের কোন মত মানেন তার ওপর। ২ জানুয়ারি ২০২৭ দিল্লিতে জোহর শুরু দুপুর ১২:২৭-এ; শাফেয়ি, মালিকি ও হাম্বলি মতে চলে ৩:১৬ পর্যন্ত, আর হানাফি মতে ৩:৫৯ পর্যন্ত। ভারত, পাকিস্তান ও বাংলাদেশের বেশিরভাগ মসজিদ হানাফি সময় মানে।',
        'শুক্রবার জোহরের বদলে জুমার নামাজ হয়, আর তার সময়ও এই — জোহরের সময়। মসজিদগুলো সাধারণত খুতবা ও জামাতের একটা নির্দিষ্ট সময় রাখে, যেমন ১:০০ বা ১:৩০।',
      ] },
      { h: 'আসরের সময়: হানাফি আর শাফেয়ির পার্থক্য কেন', p: [
        'আসরের সময় মাপা হয় ছায়া দিয়ে। দুপুরে প্রতিটি বস্তুর ছায়া সবচেয়ে ছোট হয়। শাফেয়ি, মালিকি ও হাম্বলি মাজহাব অনুযায়ী, সেই ছোট ছায়া বাদে ছায়া যখন বস্তুর নিজের দৈর্ঘ্যের সমান হয়, তখন আসর শুরু। ইমাম আবু হানিফার মতে, যখন তা দৈর্ঘ্যের দ্বিগুণ হয়। এ কারণেই দুই সময়ে আধা ঘণ্টা থেকে দেড় ঘণ্টা পর্যন্ত পার্থক্য হয়।',
        'আসর সূর্যাস্ত পর্যন্ত পড়া যায়, তবে সব মাজহাব একমত যে বিনা প্রয়োজনে এত দেরি করা যে সূর্য হলদে হয়ে যায় — তা অপছন্দনীয় (মাকরুহ)। তাই আসর প্রথম দিকে পড়ে নেওয়া উত্তম।',
        'আমাদের শহরভিত্তিক পাতায় দুটো আসরই দেওয়া আছে — আপনার মসজিদ যে মত মানে, সেই সময় দেখুন।',
      ] },
      { h: 'মাগরিবের সময় কতক্ষণ থাকে', p: [
        'সূর্যের ওপরের কিনারা ডুবলেই মাগরিব শুরু; সব মাজহাবে এটি তাড়াতাড়ি পড়া উত্তম। সূর্যাস্তের পর পশ্চিম আকাশে আলো (শাফাক) যতক্ষণ থাকে, ততক্ষণ মাগরিবের সময়।',
        'কোন আলোকে শাফাক ধরা হবে, তা নিয়ে মতভেদ আছে: অধিকাংশ আলেম লাল আভা মুছে যাওয়াকে মাগরিবের শেষ মনে করেন, আর ইমাম আবু হানিফার একটি প্রসিদ্ধ মত অনুযায়ী তার পরের সাদা আভা মুছে যাওয়া পর্যন্ত। দক্ষিণ এশিয়ার ক্যালেন্ডারে এশা ধরা হয় সূর্য ১৮° নিচে গেলে, যা পরের মতের সঙ্গে মেলে।',
        'ভারতের সমতলে মাগরিবের সময় সাধারণত সোয়া ঘণ্টা থেকে দেড় ঘণ্টা। ২ জানুয়ারি ২০২৭ দিল্লিতে মাগরিব ৫:৩৫-এ আর এশা ৬:৫৯-এ, অর্থাৎ প্রায় ১ ঘণ্টা ২৪ মিনিট।',
      ] },
      { h: 'এশার সময় কখন পর্যন্ত', p: [
        'মাগরিবের সময় শেষ হলেই এশা শুরু। অধিকাংশ আলেমের মতে এর বৈধ সময় সুবহে সাদিক পর্যন্ত, তবে রাতের প্রথম তৃতীয়াংশে বা অন্তত মধ্যরাতের আগে পড়া উত্তম, আর বিনা কারণে মধ্যরাতের পরে পিছিয়ে দেওয়া অপছন্দনীয়। কিছু আলেম মধ্যরাতকেই এশার শেষ সময় মনে করেন।',
        'বিতর পড়া হয় এশার পর থেকে ফজরের আগে পর্যন্ত; যিনি তাহাজ্জুদে ওঠার ব্যাপারে নিশ্চিত, তিনি অনেক সময় বিতর রাতের শেষে পড়েন।',
      ] },
      { h: 'তাহাজ্জুদ, ইশরাক ও চাশত (দুহা)', list: [
        'তাহাজ্জুদ: এশার পর, উত্তম হলো ঘুম থেকে উঠে, বিশেষ করে রাতের শেষ তৃতীয়াংশে, ফজর শুরু হওয়া পর্যন্ত। ২ জানুয়ারি দিল্লিতে মাগরিব থেকে ফজর পর্যন্ত রাত প্রায় ১২ ঘণ্টা ১৫ মিনিট, তাই শেষ তৃতীয়াংশ শুরু হয় রাত প্রায় ১:৪৫-এ।',
        'ইশরাক: সূর্যোদয়ের পর সূর্য একটু ওপরে উঠলে — সাধারণত সূর্যোদয়ের ১৫–২০ মিনিট পরে। দিল্লিতে (২ জানুয়ারি) প্রায় ৭:৩০-এর পরে।',
        'চাশত (দুহা): ইশরাকের পর থেকে জাওয়ালের কিছু আগে পর্যন্ত; বেলা বাড়লে (সকাল ৯টা থেকে ১১টার মধ্যে) পড়া উত্তম বলা হয়েছে।',
      ] },
      { h: 'মাকরুহ সময়: কখন নামাজ পড়া হয় না', p: [
        'সহিহ মুসলিমে (৮৩১) উকবা ইবনে আমির (রা.)-এর হাদিসে তিনটি সময়ের কথা আছে, যখন নামাজ পড়তে নিষেধ করা হয়েছে: (১) সূর্য ওঠার সময়, যতক্ষণ না তা একটু ওপরে ওঠে; (২) ঠিক দুপুরে, সূর্য মাথার ওপর থাকলে, যতক্ষণ না হেলে পড়ে; (৩) সূর্য ডোবার সময়, যতক্ষণ না পুরো ডুবে যায়।',
        'এ ছাড়া ফজরের ফরজের পর সূর্যোদয় পর্যন্ত আর আসরের ফরজের পর সূর্যাস্ত পর্যন্ত নফল নামাজ নিষেধ (সহিহ বুখারি ৫৮৬)। এসব সময়ে কাজা ফরজ বা বিশেষ কারণের নামাজ নিয়ে মাজহাবগুলোর মত আলাদা — এ বিষয়ে আপনার আলেমকে জিজ্ঞেস করুন।',
      ] },
      { h: 'বিশ্বজুড়ে সময় হিসাবের পদ্ধতি', p: [
        'ফজর ও এশার জন্য সূর্য কত ডিগ্রি নিচে থাকবে, তা বিভিন্ন প্রতিষ্ঠান আলাদাভাবে ঠিক করে। তাই মোবাইল অ্যাপ, মসজিদের ক্যালেন্ডার আর ওয়েবসাইট মাঝে মাঝে কয়েক মিনিট আলাদা সময় দেখায়। জোহর, আসর আর মাগরিব প্রায় সব পদ্ধতিতে একই, কারণ এগুলো সরাসরি সূর্য আর ছায়ার সঙ্গে যুক্ত।',
      ], table: 'methods', after: [
        'সবচেয়ে সঠিক পদ্ধতি সেটাই, যা আপনার এলাকার মসজিদ বা দেশের সরকারি ইসলামি প্রতিষ্ঠান মানে। নতুন শহরে আগে মসজিদের ছাপানো ক্যালেন্ডার দেখে নিন।',
      ] },
      { h: 'ঋতু আর জায়গা অনুযায়ী সময় বদলায় কেন', p: [
        'পৃথিবী হেলানো, তাই গরমে দিন বড় আর শীতে ছোট। দিল্লিতে ২ জানুয়ারি ২০২৭ ফজর ৫:৫০ আর এশা ৬:৫৯; অথচ ২১ জুন ২০২৭ ফজর ৩:৪৯ আর এশা ৮:৫৬। হানাফি আসরও ৩:৫৯ থেকে সরে ৫:১৩ হয়ে যায়।',
        'বিষুবরেখা থেকে যত দূরে যাবেন, পার্থক্য তত বাড়ে। লন্ডনে ২১ জুন সূর্য খুব বেশি নিচে নামে না, সারা রাত আকাশ হালকা থাকে, আর শুধু ডিগ্রির হিসাবে ফজর-এশা বের হয় না। সেখানে "উচ্চ অক্ষাংশের" নিয়ম লাগে: আমাদের হিসাবে ফজর প্রায় ২:৩০ আর এশা রাত ১১:২৬। যুক্তরাজ্য, কানাডা ও উত্তর ইউরোপের মসজিদগুলোর গ্রীষ্মের জন্য নিজস্ব নিয়ম আছে, তাই সেখানে মসজিদের ক্যালেন্ডারই মানুন।',
      ] },
      { h: 'উদাহরণ: ২ জানুয়ারি ২০২৭ বিশ্বের ৮টি শহরে নামাজের সময়', p: [
        'এই সময়গুলো আমাদের শহরভিত্তিক পাতার একই হিসাবে বের করা; প্রতিটি শহরের পদ্ধতি পাশে লেখা। আজকের সময় দেখতে আপনার শহরের পাতা খুলুন।',
      ], table: 'example' },
    ],
    faq: [
      ['জোহরের নামাজের সময় কয়টা পর্যন্ত থাকে?', 'আসর শুরু হওয়া পর্যন্ত। ২ জানুয়ারি ২০২৭ দিল্লিতে জোহর ১২:২৭ থেকে শাফেয়ি মতে ৩:১৬ পর্যন্ত আর হানাফি মতে ৩:৫৯ পর্যন্ত। আপনার শহরের সঠিক সময় শহরের পাতায় দেখুন।'],
      ['ফজরের নামাজ কয়টা পর্যন্ত পড়া যায়?', 'সূর্যোদয় পর্যন্ত। সূর্য উঠলেই ফজরের সময় শেষ — দিল্লিতে ২ জানুয়ারি ৭:১৪-এ।'],
      ['মাগরিবের সময় কতক্ষণ থাকে?', 'সূর্যাস্ত থেকে শাফাক (পরের আলো) মুছে যাওয়া পর্যন্ত — ভারত-বাংলাদেশে সাধারণত সোয়া থেকে দেড় ঘণ্টা। তবুও তাড়াতাড়ি পড়া উত্তম।'],
      ['আসরের দুটো সময় কেন লেখা থাকে?', 'ছায়ার মাপ নিয়ে দুই মত: এক গুণ (শাফেয়ি, মালিকি, হাম্বলি) আর দুই গুণ (হানাফি)। আপনার মসজিদ যে মত মানে, সেই সময় মানুন।'],
      ['অ্যাপ আর মসজিদের সময়ে পার্থক্য কেন?', 'ফজর-এশার জন্য আলাদা ডিগ্রি (১৫° থেকে ২০°), আর কিছু মসজিদ সাবধানতার জন্য কয়েক মিনিট যোগ করে। সন্দেহ হলে মসজিদের ক্যালেন্ডার মানুন।'],
      ['এশার নামাজ কখন পর্যন্ত পড়া যায়?', 'অধিকাংশ আলেমের মতে ফজর শুরু হওয়া পর্যন্ত, তবে মধ্যরাতের আগে পড়া উত্তম; কিছু আলেম মধ্যরাতকেই শেষ সময় মনে করেন।'],
    ],
  },
};

const UI = {
  hi: { hub: 'नमाज़ का समय', faq: 'अक्सर पूछे जाने वाले सवाल', src: 'स्रोत', note: 'यह पेज समझाने के लिए है। आपकी मस्जिद या इलाक़े की इस्लामी संस्था का टाइम और फ़तवा ही मानें; जहाँ मसलकों में फ़र्क़ है, वहाँ हमने दोनों बताए हैं।', cityLink: 'अपने शहर का आज का टाइम देखें →', ramzan: 'रमज़ान सेहरी-इफ़्तार टाइम', dua: 'दुआएँ' },
  en: { hub: 'Namaz time', faq: 'Frequently asked questions', src: 'Sources', note: 'This page explains; it does not give rulings. Follow the times and guidance of your masjid or your local Islamic body; where the schools differ we show both views.', cityLink: 'See today’s times for your city →', ramzan: 'Ramzan Sehri & Iftar times', dua: 'Duas' },
  hinglish: { hub: 'Namaz time', faq: 'Aksar poochhe jaane wale sawaal', src: 'Sources', note: 'Ye page samjhaane ke liye hai. Apni masjid ya ilaake ki Islamic sanstha ka time aur fatwa hi maanein; jahan maslakon mein farq hai, wahan humne dono bataaye hain.', cityLink: 'Apne shahar ka aaj ka time dekhein →', ramzan: 'Ramzan Sehri-Iftar time', dua: 'Duaein' },
  bn: { hub: 'নামাজের সময়', faq: 'প্রায়ই জিজ্ঞেস করা প্রশ্ন', src: 'সূত্র', note: 'এই পাতা বোঝানোর জন্য, ফতোয়া নয়। আপনার মসজিদ বা এলাকার ইসলামি প্রতিষ্ঠানের সময় ও নির্দেশনা মানুন; যেখানে মাজহাবে পার্থক্য আছে, সেখানে আমরা দুটো মতই দিয়েছি।', cityLink: 'আপনার শহরের আজকের সময় দেখুন →', ramzan: 'রমজান সেহরি-ইফতারের সময়', dua: 'দোয়া' },
};

const SOURCES = [
  ['PrayTimes.org — Calculation methods', 'https://praytimes.org/wiki/Calculation_Methods'],
  ['AlAdhan — Prayer time calculation methods', 'https://aladhan.com/calculation-methods'],
  ['Sahih Muslim 831 (three times prayer is not offered)', 'https://sunnah.com/muslim:831'],
  ['Sahih al-Bukhari 586 (no nafl after Fajr and Asr)', 'https://sunnah.com/bukhari:586'],
];

const CSS = '<style>.nw-note{background:#fff7e6;border:1px solid #f0c36d;border-radius:12px;padding:10px 14px;font-size:15px}.nw-tw{overflow-x:auto;-webkit-overflow-scrolling:touch}.article .nw-t{border-collapse:collapse;width:100%;margin:10px 0;font-size:14px}.article .nw-t th,.article .nw-t td{border:1px solid var(--line);padding:6px 8px;text-align:left;white-space:nowrap}.article .nw-t th{background:var(--surface)}.nw-t small{display:block;color:var(--muted,#666);font-size:12px}.nw-src{font-size:14px}</style>';

export function buildNamazWaqt(L, { page, write, P, esc, T, breadcrumbLd, articleLd, LANGS }) {
  const code = L.code;
  if (!NAMAZ_WAQT_LANGS.includes(code)) return;
  const x = NAMAZ_WAQT[code], U = UI[code], th = TH[code], hub = '/namaz-time/', path = '/namaz-time/waqt/';
  const D = (s) => (code === 'bn' ? BN_DIGITS(s) : s);
  const langs = LANGS.filter((l) => NAMAZ_WAQT_LANGS.includes(l.code));
  const name = x.h1.replace(/^\S+\s/, '');
  // City links: India's /namaz-time/ has Delhi in hi/en/bn; world cities exist in hi/en/bn (not hinglish) — link the hub then.
  const cityHref = (c) => (code === 'hinglish' ? P(L, hub) : P(L, `${hub}${c.slug}/`));
  const exTable = () => `<div class="nw-tw"><table class="nw-t"><thead><tr><th>${esc(th.city)}</th>${th.n.map((n) => `<th>${esc(n)}</th>`).join('')}</tr></thead><tbody>${EX.map((c) => {
    const t = exTimes(c);
    return `<tr><td><a href="${cityHref(c)}">${esc(c.name[code])}</a><small>${esc(METHOD_NAME[c.method][code])}</small></td>${KEYS.map((k) => `<td>${esc(D(t[k]))}</td>`).join('')}</tr>`;
  }).join('')}</tbody></table></div>`;
  const mTable = () => `<div class="nw-tw"><table class="nw-t"><thead><tr>${th.mHead.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${METHODS_TABLE[code].map((r) => `<tr>${r.map((v) => `<td>${esc(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const sec = (s) => `<h2>${esc(s.h)}</h2>
${(s.p || []).map((t) => `<p>${esc(t)}</p>`).join('\n')}${s.list ? `<ul>${s.list.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}${s.table === 'example' ? exTable() : s.table === 'methods' ? mTable() : ''}${(s.after || []).map((t) => `<p>${esc(t)}</p>`).join('\n')}`;
  write(L, path, page(L, {
    path, title: x.title, description: x.desc, langs,
    jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [U.hub, hub], [name, path]]), articleLd(L, name, path),
      { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: x.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }],
    body: `${CSS}<div class="wrap narrow article">
<p class="crumbs"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › <a href="${P(L, hub)}">${esc(U.hub)}</a> › ${esc(name)}</p>
<h1>${esc(x.h1)}</h1>
<p class="lead">${esc(x.lead)}</p>
<p><a class="btn btn-primary" href="${P(L, hub)}">🕌 ${esc(U.cityLink)}</a></p>
${x.sections.map(sec).join('\n')}
<h2>${esc(U.faq)}</h2>
${x.faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('\n')}
<p class="nw-note">⚠️ ${esc(U.note)}</p>
<h2>${esc(U.src)}</h2>
<ul class="nw-src">${SOURCES.map(([n, u]) => `<li><a href="${esc(u)}" rel="noopener" target="_blank">${esc(n)}</a></li>`).join('')}</ul>
<p class="chips no-print"><a class="tag" href="${P(L, hub)}">🕌 ${esc(U.hub)}</a> <a class="tag" href="${P(L, '/ramzan/')}">🌙 ${esc(U.ramzan)}</a> <a class="tag" href="${P(L, '/dua/')}">🤲 ${esc(U.dua)}</a></p>
</div>`,
  }));
}
