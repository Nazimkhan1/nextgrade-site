/**
 * Currency compare tool: /currency/compare/ (13 Dec 2026, user idea: "country India daala, doosra desh daala — India ka
 * rupaya doosre desh mein kitna hota hai"). ONE tool page in 4 languages, not a page per pair (Google: scaled content).
 * Country names come from Intl.DisplayNames in the page language at build time; rates are fetched again in the browser
 * from ExchangeRate-API open access (CORS allowed, attribution on the page), with the build-time rates as the fallback.
 * Our own text.
 */
import { existsSync, readFileSync, writeFileSync } from 'fs';

// ISO country → currency (countries whose currency ExchangeRate-API carries; euro countries listed one by one)
const CC = 'IN:INR AE:AED SA:SAR US:USD GB:GBP QA:QAR KW:KWD OM:OMR BH:BHD CA:CAD AU:AUD SG:SGD MY:MYR NP:NPR BD:BDT JP:JPY LK:LKR PK:PKR CN:CNY DE:EUR FR:EUR IT:EUR ES:EUR NL:EUR IE:EUR NZ:NZD TH:THB ID:IDR PH:PHP VN:VND KR:KRW HK:HKD TW:TWD RU:RUB TR:TRY EG:EGP ZA:ZAR KE:KES NG:NGN CH:CHF SE:SEK NO:NOK DK:DKK PL:PLN CZ:CZK HU:HUF RO:RON BG:BGN MX:MXN BR:BRL AR:ARS CL:CLP CO:COP PE:PEN JO:JOD IL:ILS IQ:IQD IR:IRR AF:AFN BT:BTN MV:MVR MM:MMK KH:KHR LA:LAK MN:MNT KZ:KZT UZ:UZS KG:KGS TJ:TJS TM:TMT AZ:AZN GE:GEL AM:AMD UA:UAH BY:BYN MD:MDL RS:RSD BA:BAM MK:MKD AL:ALL IS:ISK AT:EUR BE:EUR PT:EUR GR:EUR FI:EUR LU:EUR CY:EUR MT:EUR SK:EUR SI:EUR EE:EUR LV:EUR LT:EUR HR:EUR MA:MAD DZ:DZD TN:TND LY:LYD SD:SDG ET:ETB TZ:TZS UG:UGX RW:RWF BI:BIF MW:MWK ZM:ZMW MZ:MZN AO:AOA NA:NAD BW:BWP SZ:SZL LS:LSL MG:MGA MU:MUR SC:SCR GH:GHS SN:XOF CI:XOF CM:XAF GA:XAF GM:GMD GN:GNF SL:SLE LR:LRD DJ:DJF SO:SOS ER:ERN YE:YER SY:SYP LB:LBP FJ:FJD PG:PGK TO:TOP JM:JMD TT:TTD BB:BBD BS:BSD BZ:BZD DO:DOP CU:CUP HT:HTG GT:GTQ HN:HNL NI:NIO CR:CRC PA:PAB GY:GYD SR:SRD BO:BOB PY:PYG UY:UYU VE:VES MO:MOP BN:BND'
  .split(' ').map((x) => x.split(':'));
const TOP = 12; // the first 12 (India, Gulf, US, UK…) are shown first in the lists
const flag = (iso) => String.fromCodePoint(...[...iso].map((ch) => 0x1f1e6 + ch.charCodeAt(0) - 65));

/** All rates against USD; cache in src/fx-all-cache.json (used when the build cannot reach the API). */
export async function loadAllRates() {
  const file = 'src/fx-all-cache.json';
  try {
    const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 8000);
    const d = await (await fetch('https://open.er-api.com/v6/latest/USD', { signal: ctl.signal })).json(); clearTimeout(t);
    if (d.result !== 'success') throw new Error('bad');
    const out = { date: new Date(d.time_last_update_unix * 1000).toISOString().slice(0, 10), rates: d.rates };
    writeFileSync(file, JSON.stringify(out));
    return out;
  } catch {
    return existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : null;
  }
}

const UI = {
  hi: {
    title: 'करेंसी कन्वर्टर: भारत का रुपया दूसरे देश में कितना? 150+ देश आमने-सामने | NextGrade',
    desc: 'दो देश चुनें और रक़म डालें — तुरंत देखें कि भारत के ₹1,000 दुबई, अमेरिका, नेपाल या किसी भी देश में कितने होते हैं। आज का रेट, 150+ देश, हिंदी में।',
    h1: '💱 करेंसी तुलना: एक देश का पैसा दूसरे देश में कितना?',
    lead: 'पहला देश, दूसरा देश और रक़म चुनें — नीचे तुरंत दिखेगा कि पहले देश का पैसा दूसरे देश की मुद्रा में कितना होता है। जैसे भारत के ₹1,000 दुबई में कितने दिरहम हैं।',
    from: 'पहला देश', to: 'दूसरा देश', amt: 'रक़म', swap: '⇅ उल्टा करें', is: 'बराबर है',
    rate: (d) => `रेट ${d} का है (ExchangeRate-API से)। यह बाज़ार का बीच वाला रेट है — बैंक, मनी एक्सचेंज और ऐप का रेट इससे थोड़ा कम-ज़्यादा होता है और फ़ीस अलग लगती है।`,
    live: 'आज का ताज़ा रेट लोड हो गया', tableH: 'आम रक़म की तालिका', quickH: 'लोग सबसे ज़्यादा क्या देखते हैं', popular: 'ऊपर के देश', all: 'सभी देश',
    quick: (n) => `1 रुपया ${n} में`,
    guideH: 'यह टूल कैसे काम करता है',
    guide: [
      'हर देश की अपनी मुद्रा होती है — भारत में रुपया (INR), संयुक्त अरब अमीरात में दिरहम (AED), अमेरिका में डॉलर (USD), नेपाल में नेपाली रुपया (NPR)। एक मुद्रा के बदले दूसरी मुद्रा कितनी मिलेगी, इसे विनिमय दर (exchange rate) कहते हैं। यह दर रोज़ बदलती है, क्योंकि यह दुनिया के मुद्रा बाज़ार में माँग और आपूर्ति से तय होती है।',
      'इस पेज पर आप कोई भी दो देश चुन सकते हैं। टूल दोनों देशों की मुद्रा पहचानता है, दोनों का डॉलर के मुक़ाबले रेट लेता है और उससे सीधा हिसाब करता है: अगर 1 डॉलर = ₹92 और 1 डॉलर = 3.67 दिरहम, तो ₹1,000 = 1,000 ÷ 92 × 3.67 ≈ 40 दिरहम। रेट पेज खुलते ही ताज़ा लिया जाता है; इंटरनेट धीमा हो तो पिछली बार का रेट दिखता है और उसकी तारीख़ नीचे लिखी रहती है।',
    ],
    whyH: 'बैंक का रेट अलग क्यों होता है?',
    why: [
      'यहाँ दिखने वाला रेट "मिड-मार्केट" रेट है — ख़रीद और बिक्री के दाम के बीच का। बैंक, एयरपोर्ट के काउंटर और मनी ट्रांसफ़र ऐप अपना मुनाफ़ा जोड़कर थोड़ा कम रेट देते हैं, और कई बार अलग से फ़ीस भी लेते हैं। इसलिए असली सवाल यह है: आख़िर में कितने रुपये या कितनी विदेशी मुद्रा हाथ में आएगी?',
      'एक आसान तरीक़ा: जो रक़म भेजनी या बदलवानी है, उसे यहाँ डालकर मिड-मार्केट का जवाब देखें, फिर बैंक या ऐप जो रक़म दे रहा है उससे मिलाएँ। जितना कम अंतर, उतना अच्छा सौदा।',
    ],
    tipsH: '💡 काम की बातें',
    tips: ['विदेश से घर पैसे भेजते समय रेट और फ़ीस दोनों देखें; बड़ी रक़म हो तो 2–3 जगह मिलाएँ।', 'सिर्फ़ लाइसेंस वाले बैंक, एक्सचेंज हाउस या ऐप से पैसे भेजें; हवाला ग़ैरक़ानूनी है।', 'विदेश घूमने जा रहे हों तो एयरपोर्ट पर बड़ी रक़म न बदलवाएँ — वहाँ रेट अक्सर सबसे कम होता है। फ़ॉरेक्स कार्ड या शहर के अधिकृत मनी चेंजर बेहतर रहते हैं।', 'कुछ देशों (जैसे नेपाल और भूटान) में भारतीय रुपया भी कई जगह चलता है, पर बड़े नोट हर जगह नहीं लिए जाते — जाने से पहले ताज़ा नियम देख लें।'],
    faqH: 'अक्सर पूछे जाने वाले सवाल',
    faq: [
      ['भारत का 1 रुपया किस देश में सबसे ज़्यादा है?', 'जिन देशों की मुद्रा की क़ीमत कम है, वहाँ 1 रुपये के बदले ज़्यादा नोट मिलते हैं — जैसे वियतनाम, इंडोनेशिया, ईरान या लाओस। पर इसका मतलब यह नहीं कि वहाँ सब कुछ सस्ता है; चीज़ों के दाम भी उसी मुद्रा में ऊँचे होते हैं। ऊपर टूल में देश बदलकर ख़ुद देखें।'],
      ['यह रेट कितनी बार बदलता है?', 'विनिमय दर दिन भर बदलती रहती है। यह पेज खुलते समय ExchangeRate-API से दिन का ताज़ा रेट लेता है, जो दिन में एक बार अपडेट होता है।'],
      ['क्या इसी रेट पर बैंक पैसे बदल देगा?', 'नहीं। बैंक और ऐप अपना मार्जिन और फ़ीस जोड़ते हैं, इसलिए आपको थोड़ा कम मिलेगा। यह रेट तुलना के लिए है।'],
      ['यूरो वाले देश अलग-अलग क्यों दिखते हैं?', 'जर्मनी, फ़्रांस, इटली जैसे कई यूरोपीय देश एक ही मुद्रा यूरो (EUR) इस्तेमाल करते हैं। आप कोई भी देश चुनें, रेट यूरो का ही लगेगा।'],
    ],
    moreH: 'और देखें', hubL: 'विदेशी मुद्रा → रुपया (16 मुद्राएँ, तालिका)', timeL: 'दुनिया का समय', calcL: 'सभी कैलकुलेटर',
  },
  en: {
    title: 'Currency Converter: Compare Any Two Countries — Rupee to Dollar, Dirham, Taka, 150+ | NextGrade',
    desc: 'Pick two countries and an amount to see what Indian rupees are worth in Dubai, the USA, Nepal or any of 150+ countries. Today\'s rate, simple explanation, free.',
    h1: '💱 Currency compare: what is one country\'s money worth in another?',
    lead: 'Choose the first country, the second country and an amount — you instantly see what the money of the first country is worth in the second country\'s currency. For example, how many dirhams ₹1,000 is in Dubai.',
    from: 'First country', to: 'Second country', amt: 'Amount', swap: '⇅ Swap', is: 'equals',
    rate: (d) => `Rate as of ${d} (from ExchangeRate-API). This is the mid-market rate — banks, exchange houses and apps give a slightly different rate and charge fees.`,
    live: 'Today\'s fresh rate loaded', tableH: 'Common amounts', quickH: 'What people check most', popular: 'Top countries', all: 'All countries',
    quick: (n) => `1 rupee in ${n}`,
    guideH: 'How this tool works',
    guide: [
      'Every country has its own currency — the rupee (INR) in India, the dirham (AED) in the United Arab Emirates, the dollar (USD) in the United States, the Nepalese rupee (NPR) in Nepal. How much of one currency you get for another is called the exchange rate. It changes every day, because it is set by supply and demand in the world currency market.',
      'On this page you can pick any two countries. The tool finds each country\'s currency, takes both rates against the US dollar and works out the answer directly: if 1 dollar = ₹92 and 1 dollar = 3.67 dirhams, then ₹1,000 = 1,000 ÷ 92 × 3.67 ≈ 40 dirhams. The rate is fetched fresh when the page opens; on a slow connection the last saved rate is shown, with its date below.',
    ],
    whyH: 'Why is the bank\'s rate different?',
    why: [
      'The rate shown here is the mid-market rate — halfway between the buying and selling price. Banks, airport counters and money transfer apps add their margin and give a slightly lower rate, and many also charge a separate fee. So the real question is: how many rupees or how much foreign currency will finally reach your hand?',
      'An easy check: enter the amount you want to send or change here to see the mid-market answer, then compare it with what the bank or app offers. The smaller the gap, the better the deal.',
    ],
    tipsH: '💡 Useful tips',
    tips: ['When sending money home from abroad, compare both the rate and the fee; for large amounts, check 2–3 providers.', 'Send money only through licensed banks, exchange houses or apps; hawala is illegal.', 'When travelling, do not change a big amount at the airport — the rate there is often the worst. A forex card or an authorised money changer in the city is usually better.', 'In some countries (such as Nepal and Bhutan) Indian rupees are accepted in many places, but large notes are not taken everywhere — check the current rules before you go.'],
    faqH: 'Frequently asked questions',
    faq: [
      ['In which country is 1 Indian rupee worth the most?', 'In countries whose currency has a low value, one rupee buys more notes — for example Vietnam, Indonesia, Iran or Laos. That does not mean everything is cheap there; prices are also high in that currency. Change the country in the tool above to see for yourself.'],
      ['How often does the rate change?', 'Exchange rates move all day. This page takes the day\'s fresh rate from ExchangeRate-API when it opens; that rate is updated once a day.'],
      ['Will the bank change money at this rate?', 'No. Banks and apps add their margin and fees, so you will get a little less. This rate is for comparison.'],
      ['Why do euro countries show the same rate?', 'Many European countries such as Germany, France and Italy use one currency, the euro (EUR). Whichever of them you pick, the euro rate is used.'],
    ],
    moreH: 'See also', hubL: 'Foreign currency → rupee (16 currencies, tables)', timeL: 'World time', calcL: 'All calculators',
  },
  hinglish: {
    title: 'Currency Converter: India ka Rupaya Doosre Desh mein Kitna? 150+ Desh Compare | NextGrade',
    desc: 'Do desh chuniye aur rakam daaliye — turant dekhiye ki India ke ₹1,000 Dubai, America, Nepal ya kisi bhi desh mein kitne hote hain. Aaj ka rate, 150+ desh.',
    h1: '💱 Currency compare: ek desh ka paisa doosre desh mein kitna?',
    lead: 'Pehla desh, doosra desh aur rakam chuniye — neeche turant dikhega ki pehle desh ka paisa doosre desh ki currency mein kitna hota hai. Jaise India ke ₹1,000 Dubai mein kitne dirham hain.',
    from: 'Pehla desh', to: 'Doosra desh', amt: 'Rakam', swap: '⇅ Ulta karein', is: 'barabar hai',
    rate: (d) => `Rate ${d} ka hai (ExchangeRate-API se). Ye market ka beech wala rate hai — bank, money exchange aur app ka rate isse thoda kam-zyada hota hai aur fees alag lagti hai.`,
    live: 'Aaj ka taaza rate load ho gaya', tableH: 'Aam rakam ki table', quickH: 'Log sabse zyada kya dekhte hain', popular: 'Upar ke desh', all: 'Saare desh',
    quick: (n) => `1 rupaya ${n} mein`,
    guideH: 'Ye tool kaise kaam karta hai',
    guide: [
      'Har desh ki apni currency hoti hai — India mein rupaya (INR), UAE mein dirham (AED), America mein dollar (USD), Nepal mein Nepali rupaya (NPR). Ek currency ke badle doosri kitni milegi, ise exchange rate kehte hain. Ye rate roz badalta hai, kyunki ye duniya ke currency market mein maang aur supply se tay hota hai.',
      'Is page par aap koi bhi do desh chun sakte hain. Tool dono desh ki currency pehchaanta hai, dono ka dollar ke muqable rate leta hai aur usse seedha hisaab karta hai: agar 1 dollar = ₹92 aur 1 dollar = 3.67 dirham, to ₹1,000 = 1,000 ÷ 92 × 3.67 ≈ 40 dirham. Rate page khulte hi taaza liya jaata hai; internet dheema ho to pichhli baar ka rate dikhta hai aur uski tareekh neeche likhi rehti hai.',
    ],
    whyH: 'Bank ka rate alag kyun hota hai?',
    why: [
      'Yahan dikhne wala rate "mid-market" rate hai — khareed aur bikri ke daam ke beech ka. Bank, airport ke counter aur money transfer apps apna munafa jodkar thoda kam rate dete hain, aur kai baar alag se fees bhi lete hain. Isliye asli sawaal ye hai: aakhir mein kitne rupaye ya kitni videshi currency haath mein aayegi?',
      'Ek aasaan tareeka: jo rakam bhejni ya badalwani hai, use yahan daalkar mid-market ka jawab dekhiye, phir bank ya app jo rakam de raha hai usse milaiye. Jitna kam antar, utna achha sauda.',
    ],
    tipsH: '💡 Kaam ki baatein',
    tips: ['Videsh se ghar paise bhejte samay rate aur fees dono dekhiye; badi rakam ho to 2–3 jagah milaiye.', 'Sirf licence wale bank, exchange house ya app se paise bhejiye; hawala gairkaanooni hai.', 'Videsh ghoomne ja rahe hon to airport par badi rakam na badalwaiye — wahan rate aksar sabse kam hota hai. Forex card ya shehar ke authorised money changer behtar rehte hain.', 'Kuch deshon (jaise Nepal aur Bhutan) mein Indian rupaya bhi kai jagah chalta hai, par bade note har jagah nahi liye jaate — jaane se pehle taaza niyam dekh lijiye.'],
    faqH: 'Aksar poochhe jaane wale sawaal',
    faq: [
      ['India ka 1 rupaya kis desh mein sabse zyada hai?', 'Jin deshon ki currency ki keemat kam hai, wahan 1 rupaye ke badle zyada note milte hain — jaise Vietnam, Indonesia, Iran ya Laos. Par iska matlab ye nahi ki wahan sab kuch sasta hai; cheezon ke daam bhi usi currency mein oonche hote hain. Upar tool mein desh badalkar khud dekhiye.'],
      ['Ye rate kitni baar badalta hai?', 'Exchange rate din bhar badalta rehta hai. Ye page khulte samay ExchangeRate-API se din ka taaza rate leta hai, jo din mein ek baar update hota hai.'],
      ['Kya isi rate par bank paise badal dega?', 'Nahi. Bank aur app apna margin aur fees jodte hain, isliye aapko thoda kam milega. Ye rate compare karne ke liye hai.'],
      ['Euro wale desh alag-alag kyun dikhte hain?', 'Germany, France, Italy jaise kai European desh ek hi currency euro (EUR) use karte hain. Aap koi bhi desh chuniye, rate euro ka hi lagega.'],
    ],
    moreH: 'Aur dekhiye', hubL: 'Videshi currency → rupaya (16 currencies, table)', timeL: 'Duniya ka time', calcL: 'Saare calculator',
  },
  bn: {
    title: 'কারেন্সি কনভার্টার: ভারতের টাকা অন্য দেশে কত? ১৫০+ দেশ পাশাপাশি | NextGrade',
    desc: 'দুটো দেশ আর অঙ্ক বেছে নিন — সঙ্গে সঙ্গে দেখুন ভারতের ₹১,০০০ দুবাই, আমেরিকা, বাংলাদেশ বা যে কোনো দেশে কত হয়। আজকের রেট, ১৫০+ দেশ।',
    h1: '💱 মুদ্রা তুলনা: এক দেশের টাকা অন্য দেশে কত?',
    lead: 'প্রথম দেশ, দ্বিতীয় দেশ আর অঙ্ক বেছে নিন — নিচে সঙ্গে সঙ্গে দেখা যাবে প্রথম দেশের টাকা দ্বিতীয় দেশের মুদ্রায় কত হয়। যেমন ভারতের ₹১,০০০ বাংলাদেশে কত টাকা।',
    from: 'প্রথম দেশ', to: 'দ্বিতীয় দেশ', amt: 'অঙ্ক', swap: '⇅ উল্টে দিন', is: 'সমান',
    rate: (d) => `রেট ${d}-এর (ExchangeRate-API থেকে)। এটা বাজারের মাঝামাঝি রেট — ব্যাংক, এক্সচেঞ্জ আর অ্যাপের রেট একটু আলাদা হয় আর ফি লাগে।`,
    live: 'আজকের নতুন রেট এসে গেছে', tableH: 'সাধারণ অঙ্কের তালিকা', quickH: 'মানুষ সবচেয়ে বেশি কী দেখে', popular: 'শুরুর দেশগুলো', all: 'সব দেশ',
    quick: (n) => `১ রুপি ${n}-এ`,
    guideH: 'এই টুল কীভাবে কাজ করে',
    guide: [
      'প্রতিটি দেশের নিজের মুদ্রা আছে — ভারতে রুপি (INR), সংযুক্ত আরব আমিরাতে দিরহাম (AED), আমেরিকায় ডলার (USD), বাংলাদেশে টাকা (BDT)। এক মুদ্রার বদলে অন্য মুদ্রা কত পাওয়া যাবে, তাকে বিনিময় হার (exchange rate) বলে। এই হার রোজ বদলায়, কারণ বিশ্বের মুদ্রাবাজারে চাহিদা আর জোগান থেকেই এটা ঠিক হয়।',
      'এই পাতায় আপনি যে কোনো দুটো দেশ বেছে নিতে পারেন। টুল দুই দেশের মুদ্রা চিনে নেয়, দুটোরই ডলারের সঙ্গে রেট নেয় আর সরাসরি হিসাব করে: যদি ১ ডলার = ₹৯২ আর ১ ডলার = ৩.৬৭ দিরহাম, তবে ₹১,০০০ = ১,০০০ ÷ ৯২ × ৩.৬৭ ≈ ৪০ দিরহাম। পাতা খুললেই নতুন রেট নেওয়া হয়; ইন্টারনেট ধীর হলে শেষবারের রেট দেখায়, তার তারিখ নিচে লেখা থাকে।',
    ],
    whyH: 'ব্যাংকের রেট আলাদা কেন?',
    why: [
      'এখানে দেখানো রেট হলো "মিড-মার্কেট" রেট — কেনা আর বেচার দামের মাঝামাঝি। ব্যাংক, বিমানবন্দরের কাউন্টার আর টাকা পাঠানোর অ্যাপ নিজেদের লাভ যোগ করে একটু কম রেট দেয়, অনেকে আলাদা ফিও নেয়। তাই আসল প্রশ্ন হলো: শেষে হাতে কত টাকা বা কত বিদেশি মুদ্রা আসবে?',
      'সহজ উপায়: যত টাকা পাঠাবেন বা বদলাবেন, এখানে দিয়ে মিড-মার্কেটের উত্তর দেখুন, তারপর ব্যাংক বা অ্যাপ যা দিচ্ছে তার সঙ্গে মেলান। ফারাক যত কম, লেনদেন তত ভালো।',
    ],
    tipsH: '💡 কাজের কথা',
    tips: ['বিদেশ থেকে বাড়িতে টাকা পাঠানোর সময় রেট আর ফি দুটোই দেখুন; বড় অঙ্ক হলে ২–৩ জায়গায় মেলান।', 'শুধু লাইসেন্সপ্রাপ্ত ব্যাংক, এক্সচেঞ্জ হাউস বা অ্যাপের মাধ্যমে টাকা পাঠান; হাওয়ালা বেআইনি।', 'বিদেশ বেড়াতে গেলে বিমানবন্দরে বড় অঙ্ক বদলাবেন না — সেখানে রেট প্রায়ই সবচেয়ে কম। ফরেক্স কার্ড বা শহরের অনুমোদিত মানি চেঞ্জার ভালো।', 'কিছু দেশে (যেমন নেপাল আর ভুটান) ভারতীয় রুপি অনেক জায়গায় চলে, তবে বড় নোট সব জায়গায় নেয় না — যাওয়ার আগে নতুন নিয়ম দেখে নিন।'],
    faqH: 'প্রায়ই জিজ্ঞাসিত প্রশ্ন',
    faq: [
      ['ভারতের ১ রুপি কোন দেশে সবচেয়ে বেশি?', 'যে দেশের মুদ্রার দাম কম, সেখানে ১ রুপির বদলে বেশি নোট পাওয়া যায় — যেমন ভিয়েতনাম, ইন্দোনেশিয়া, ইরান বা লাওস। তার মানে এই নয় যে সেখানে সব সস্তা; জিনিসের দামও সেই মুদ্রায় বেশি। ওপরের টুলে দেশ বদলে নিজেই দেখুন।'],
      ['এই রেট কতবার বদলায়?', 'বিনিময় হার সারাদিন বদলায়। এই পাতা খোলার সময় ExchangeRate-API থেকে দিনের নতুন রেট নেয়, যা দিনে একবার আপডেট হয়।'],
      ['ব্যাংক কি এই রেটেই টাকা বদলে দেবে?', 'না। ব্যাংক আর অ্যাপ নিজেদের মার্জিন আর ফি যোগ করে, তাই আপনি একটু কম পাবেন। এই রেট তুলনার জন্য।'],
      ['ইউরোর দেশগুলো আলাদা আলাদা দেখায় কেন?', 'জার্মানি, ফ্রান্স, ইতালির মতো অনেক ইউরোপীয় দেশ একটাই মুদ্রা ইউরো (EUR) ব্যবহার করে। যে দেশই বাছুন, রেট ইউরোরই হবে।'],
    ],
    moreH: 'আরও দেখুন', hubL: 'বিদেশি মুদ্রা → রুপি (১৬টি মুদ্রা, তালিকা)', timeL: 'বিশ্বের সময়', calcL: 'সব ক্যালকুলেটর',
  },
};
// quick links: 1 rupee in … (popular searches), opened as ?from=IN&to=XX&amt=1 on the same page
const QUICK = ['NP', 'AE', 'US', 'SA', 'GB', 'BD', 'JP', 'LK', 'PK', 'TH', 'ID', 'VN'];

export function buildCurrencyCompare(L, { page, write, P, esc, T, breadcrumbLd, faqLd, fxAll }) {
  if (!fxAll) return;
  const code = L.code, X = UI[code], loc = { hi: 'hi', en: 'en', hinglish: 'en', bn: 'bn' }[code];
  const DN = new Intl.DisplayNames([loc], { type: 'region' });
  const list = CC.filter(([, c]) => fxAll.rates[c]).map(([iso, c], i) => ({ iso, c, n: DN.of(iso), top: i < TOP }));
  const collator = new Intl.Collator(loc);
  const rest = list.filter((x) => !x.top).sort((a, b) => collator.compare(a.n, b.n));
  const opt = (x, sel) => `<option value="${x.iso}"${sel ? ' selected' : ''}>${flag(x.iso)} ${esc(x.n)} (${x.c})</option>`;
  const options = (sel) => `<optgroup label="${esc(X.popular)}">${list.filter((x) => x.top).map((x) => opt(x, x.iso === sel)).join('')}</optgroup><optgroup label="${esc(X.all)}">${rest.map((x) => opt(x, x.iso === sel)).join('')}</optgroup>`;
  const dateTxt = new Intl.DateTimeFormat(loc === 'en' ? 'en-IN' : `${loc}-IN`, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${fxAll.date}T00:00:00Z`));
  const path = '/currency/compare/';
  const name = (iso) => list.find((x) => x.iso === iso).n;
  const faq = X.faq.map(([q, a]) => ({ q, a }));
  const data = { m: Object.fromEntries(list.map((x) => [x.iso, x.c])), r: Object.fromEntries([...new Set(list.map((x) => x.c))].map((c) => [c, fxAll.rates[c]])) };
  const css = '<style>.cc-box{padding:16px;border-radius:18px;background:linear-gradient(135deg,#e7f5ff,#f3f0ff);border:1px solid var(--line);margin:14px 0;color:#1f2937}.cc-row{display:grid;grid-template-columns:1fr;gap:10px}.cc-row label{display:block;font-weight:700;font-size:14px;margin-bottom:4px}.cc-row select,.cc-row input{width:100%;padding:11px;border-radius:12px;border:1px solid var(--line);font:inherit;font-size:17px;background:#fff;color:#1f2937}.cc-swap{justify-self:center;padding:8px 16px;border-radius:999px;border:1px solid var(--line);background:#fff;font:inherit;font-weight:700;cursor:pointer;color:#1f2937}.cc-out{font-size:26px;font-weight:800;margin:14px 0 4px;line-height:1.3}.cc-one{font-size:15px;color:#495057}.cc-t{width:100%;border-collapse:collapse}.cc-t td{padding:7px 10px;border-bottom:1px solid var(--line)}@media(min-width:640px){.cc-row{grid-template-columns:1fr auto 1fr;align-items:end}}</style>';
  const js = `<script>(function(){var D=${JSON.stringify(data)},$=function(i){return document.getElementById(i)},a=$('cc-a'),b=$('cc-b'),n=$('cc-n'),o=$('cc-out'),one=$('cc-one'),t=$('cc-t'),note=$('cc-note');
var f=function(x){var d=x>=100?2:x>=1?2:x>=0.01?4:6;return new Intl.NumberFormat('${loc === 'bn' ? 'bn-IN' : loc === 'hi' ? 'hi-IN' : 'en-IN'}',{maximumFractionDigits:d}).format(x)};
var lab=function(s){return s.options[s.selectedIndex].text};
function u(){var ca=D.m[a.value],cb=D.m[b.value],k=D.r[cb]/D.r[ca],v=+n.value||0;o.textContent=f(v)+' '+ca+' = '+f(v*k)+' '+cb;one.textContent='1 '+ca+' = '+f(k)+' '+cb+' · 1 '+cb+' = '+f(1/k)+' '+ca;
var h='';[1,10,100,1000,10000,100000].forEach(function(m){h+='<tr><td>'+f(m)+' '+ca+'</td><td><b>'+f(m*k)+' '+cb+'</b></td></tr>'});t.innerHTML=h;
try{history.replaceState(null,'','?from='+a.value+'&to='+b.value+'&amt='+v)}catch(e){}}
var q=new URLSearchParams(location.search);if(D.m[q.get('from')])a.value=q.get('from');if(D.m[q.get('to')])b.value=q.get('to');if(q.get('amt'))n.value=q.get('amt');
a.onchange=b.onchange=n.oninput=u;$('cc-sw').onclick=function(){var x=a.value;a.value=b.value;b.value=x;u()};u();
fetch('https://open.er-api.com/v6/latest/USD').then(function(r){return r.json()}).then(function(d){if(d.result!=='success')return;for(var c in D.r)if(d.rates[c])D.r[c]=d.rates[c];note.firstChild.textContent=${JSON.stringify(X.rate('§'))}.replace('§',new Intl.DateTimeFormat('${loc === 'en' ? 'en-IN' : `${loc}-IN`}',{day:'numeric',month:'long',year:'numeric'}).format(new Date(d.time_last_update_unix*1000)))+' ';u()}).catch(function(){});})();</script>`;
  const quick = QUICK.filter((iso) => list.some((x) => x.iso === iso)).map((iso) => `<a class="tag" href="${P(L, path)}?from=IN&amp;to=${iso}&amp;amt=1">${flag(iso)} ${esc(X.quick(name(iso)))}</a>`).join(' ');
  write(L, path, page(L, {
    path, title: X.title, description: X.desc,
    jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [X.hubL.split(' (')[0], '/currency/'], [X.h1.replace(/^\S+\s/, ''), path]]), faqLd(faq),
      { '@context': 'https://schema.org', '@type': 'WebApplication', name: X.h1.replace(/^\S+\s/, ''), applicationCategory: 'FinanceApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' } }],
    body: `${css}<div class="wrap narrow article"><p class="crumbs"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › <a href="${P(L, '/currency/')}">${esc(X.hubL.split(' (')[0])}</a> › ${esc(X.h1.replace(/^\S+\s/, '').split(':')[0])}</p>
<h1>${esc(X.h1)}</h1><p class="lead">${esc(X.lead)}</p>
<div class="cc-box"><div class="cc-row"><div><label for="cc-a">${esc(X.from)}</label><select id="cc-a">${options('IN')}</select></div><button class="cc-swap" id="cc-sw" type="button">${esc(X.swap)}</button><div><label for="cc-b">${esc(X.to)}</label><select id="cc-b">${options('AE')}</select></div></div>
<div class="cc-row" style="margin-top:10px"><div><label for="cc-n">${esc(X.amt)}</label><input id="cc-n" type="number" inputmode="decimal" step="any" min="0" value="1000"></div></div>
<p class="cc-out" id="cc-out" aria-live="polite"></p><p class="cc-one" id="cc-one"></p></div>
<p class="note" id="cc-note">${esc(X.rate(dateTxt))} <a href="https://www.exchangerate-api.com" rel="noopener">Rates By Exchange Rate API</a></p>
<h2>${esc(X.tableH)}</h2><table class="cc-t" id="cc-t"></table>
<h2>${esc(X.quickH)}</h2><p class="chips">${quick}</p>
<div class="ad" aria-hidden="true"></div>
<h2>${esc(X.guideH)}</h2>${X.guide.map((p) => `<p>${esc(p)}</p>`).join('')}
<h2>${esc(X.whyH)}</h2>${X.why.map((p) => `<p>${esc(p)}</p>`).join('')}
<h2>${esc(X.tipsH)}</h2><ul>${X.tips.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
<h2>${esc(X.faqH)}</h2>${faq.map(({ q, a }) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('')}
<h2>${esc(X.moreH)}</h2><p class="chips"><a class="tag" href="${P(L, '/currency/')}">💱 ${esc(X.hubL)}</a> <a class="tag" href="${P(L, '/time/')}">🕐 ${esc(X.timeL)}</a> <a class="tag" href="${P(L, '/calculator/')}">🧮 ${esc(X.calcL)}</a></p>
</div>${js}`,
  }));
}

export const COMPARE_LINK = { hi: '🔁 कोई भी दो देश आमने-सामने — करेंसी तुलना', en: '🔁 Compare any two countries — currency converter', hinglish: '🔁 Koi bhi do desh compare karein — currency converter', bn: '🔁 যে কোনো দুই দেশ পাশাপাশি — মুদ্রা তুলনা' };
