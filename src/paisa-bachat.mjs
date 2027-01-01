/**
 * /paisa/ppf-vs-fd/ and /paisa/fd-vs-rd/ — written 1 Jan 2027 by the NextGrade team.
 * Facts (checked 1 Jan 2027, see MY-PLANS/traffic/FACTS-PAISA-2027-01-01.md):
 *  - PPF: 15-year account, extendable in blocks of 5 years; ₹500 minimum and ₹1.5 lakh maximum per financial year;
 *    rate notified by the Government every quarter; 7.1% for Oct–Dec 2026 (the Jan–Mar 2027 notification was not
 *    found when checked, so pages say "check India Post / NSI for the current quarter"); interest and maturity tax-free;
 *    deposit deduction only under the old tax regime.
 *  - DICGC: bank deposits (savings, FD, RD; principal + interest) insured up to ₹5 lakh per depositor per bank.
 *  - TDS on bank / post-office deposit interest: no TDS up to ₹50,000 a year (₹1 lakh for senior citizens) per payer,
 *    from 1 Apr 2025; carried into the Income-tax Act, 2025 (in force 1 Apr 2026). Interest is taxable at slab rate.
 *  - Worked examples use an assumed 7% / 7.1% only to show the arithmetic (computed with node, 1 Jan 2027).
 */
const ul = (items) => `<ul>${items.map((t) => `<li>${t}</li>`).join('')}</ul>`;
const p = (...t) => t.map((x) => `<p>${x}</p>`).join('\n');
const tbl = (head, rows) => `<table><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const lp = (l, path) => `${l === 'hi' ? '' : `/${l}`}${path}`;

const SRC_PPF = [
  { url: 'https://www.indiapost.gov.in/Financial/Pages/Content/Post-Office-Saving-Schemes.aspx', name: 'India Post — Post Office Saving Schemes (PPF rules and current rates)' },
  { url: 'https://www.nsiindia.gov.in/', name: 'National Savings Institute (Ministry of Finance) — small savings schemes' },
];
const SRC_DEP = [
  { url: 'https://www.dicgc.org.in/FAQs', name: 'DICGC — FAQs on deposit insurance (₹5 lakh per depositor per bank)' },
  { url: 'https://www.incometaxindia.gov.in/', name: 'Income Tax Department — TDS on interest and Income-tax Act, 2025' },
];

const PPF_FD_TABLE = {
  hi: tbl(['बात', 'PPF', 'बैंक FD'], [
    ['कौन चलाता है', 'भारत सरकार की योजना (डाकघर या अधिकृत बैंक में खाता)', 'बैंक (या डाकघर की टाइम डिपॉज़िट)'],
    ['अवधि', '15 साल, फिर 5-5 साल बढ़ा सकते हैं', 'आप चुनते हैं — कुछ दिन से कई साल'],
    ['कितना जमा', 'हर वित्त वर्ष कम से कम ₹500, ज़्यादा से ज़्यादा ₹1.5 लाख', 'बैंक की न्यूनतम सीमा से ऊपर कितना भी'],
    ['ब्याज दर', 'सरकार हर तिमाही तय करती है', 'खाता खोलते समय तय, पूरी अवधि वही रहती है'],
    ['ब्याज पर टैक्स', 'ब्याज और परिपक्वता रक़म टैक्स-फ़्री', 'ब्याज आपकी स्लैब के हिसाब से टैक्सेबल; सीमा से ऊपर TDS'],
    ['बीच में पैसा', 'कुछ सालों बाद आंशिक निकासी/लोन के नियम; पूरा पैसा 15 साल पर', 'समय से पहले तोड़ सकते हैं, बैंक ब्याज घटा सकता है'],
    ['सुरक्षा', 'सरकारी योजना', 'DICGC बीमा: एक बैंक में प्रति जमाकर्ता ₹5 लाख तक'],
  ]),
  en: tbl(['Point', 'PPF', 'Bank FD'], [
    ['Run by', 'Government of India scheme (account at a post office or authorised bank)', 'Bank (or a post office time deposit)'],
    ['Term', '15 years, extendable in blocks of 5 years', 'You choose — from days to many years'],
    ['How much', 'Minimum ₹500, maximum ₹1.5 lakh in each financial year', 'Any amount above the bank’s minimum'],
    ['Interest rate', 'Set by the Government every quarter', 'Fixed when you open it, same for the whole term'],
    ['Tax on interest', 'Interest and maturity amount tax-free', 'Interest taxable at your slab rate; TDS above the limit'],
    ['Money in between', 'Partial withdrawal / loan rules after some years; full amount at 15 years', 'Can be broken early; the bank may cut the interest'],
    ['Safety', 'Government scheme', 'DICGC insurance: up to ₹5 lakh per depositor per bank'],
  ]),
  hinglish: tbl(['Baat', 'PPF', 'Bank FD'], [
    ['Kaun chalata hai', 'Bharat sarkar ki yojana (post office ya authorised bank mein khaata)', 'Bank (ya post office ki time deposit)'],
    ['Avadhi', '15 saal, phir 5-5 saal badha sakte hain', 'Aap chunte hain — kuch din se kai saal'],
    ['Kitna jama', 'Har financial year kam se kam ₹500, zyada se zyada ₹1.5 lakh', 'Bank ki minimum seema se upar kitna bhi'],
    ['Byaaj dar', 'Sarkar har quarter tay karti hai', 'Khaata kholte waqt tay, poori avadhi wahi rehti hai'],
    ['Byaaj par tax', 'Byaaj aur maturity rakam tax-free', 'Byaaj aapki slab ke hisaab se taxable; seema se upar TDS'],
    ['Beech mein paisa', 'Kuch saal baad aanshik nikaasi/loan ke niyam; poora paisa 15 saal par', 'Samay se pehle tod sakte hain, bank byaaj ghata sakta hai'],
    ['Suraksha', 'Sarkari yojana', 'DICGC beema: ek bank mein prati jamakarta ₹5 lakh tak'],
  ]),
};

const FD_RD_TABLE = {
  hi: tbl(['बात', 'FD (फ़िक्स्ड डिपॉज़िट)', 'RD (रेकरिंग डिपॉज़िट)'], [
    ['पैसा कैसे जमा', 'एक बार में पूरी रक़म', 'हर महीने एक तय रक़म'],
    ['किसके लिए ठीक', 'जिसके पास अभी एकमुश्त पैसा है (बोनस, बिक्री, बचत)', 'जिसकी हर महीने आमदनी से थोड़ा बचता है'],
    ['ब्याज', 'पूरी रक़म पर पहले दिन से', 'हर किस्त पर उसके जमा होने के दिन से'],
    ['किस्त छूटी तो', 'लागू नहीं', 'बैंक जुर्माना ले सकता है, बार-बार छूटे तो खाता बंद हो सकता है'],
    ['टैक्स और TDS', 'ब्याज टैक्सेबल, सीमा से ऊपर TDS', 'वही नियम — RD का ब्याज भी टैक्सेबल, TDS भी'],
    ['बीमा', 'DICGC: एक बैंक में कुल ₹5 लाख तक', 'वही — FD, RD और बचत खाता मिलाकर'],
  ]),
  en: tbl(['Point', 'FD (fixed deposit)', 'RD (recurring deposit)'], [
    ['How money goes in', 'The whole amount at once', 'A fixed amount every month'],
    ['Suits', 'Someone who has a lump sum now (bonus, sale, savings)', 'Someone who saves a little from each month’s income'],
    ['Interest', 'On the full amount from day one', 'On each instalment from the day it is paid'],
    ['Missed instalment', 'Not applicable', 'The bank may charge a penalty; repeated misses can close the account'],
    ['Tax and TDS', 'Interest taxable, TDS above the limit', 'Same rules — RD interest is taxable and TDS applies too'],
    ['Insurance', 'DICGC: up to ₹5 lakh in total per bank', 'Same — FD, RD and savings added together'],
  ]),
  hinglish: tbl(['Baat', 'FD (fixed deposit)', 'RD (recurring deposit)'], [
    ['Paisa kaise jama', 'Ek baar mein poori rakam', 'Har mahine ek tay rakam'],
    ['Kiske liye theek', 'Jiske paas abhi ekmusht paisa hai (bonus, bikri, bachat)', 'Jiski har mahine aamdani se thoda bachta hai'],
    ['Byaaj', 'Poori rakam par pehle din se', 'Har kisht par uske jama hone ke din se'],
    ['Kisht chhooti to', 'Laagu nahi', 'Bank jurmana le sakta hai, baar-baar chhoote to khaata band ho sakta hai'],
    ['Tax aur TDS', 'Byaaj taxable, seema se upar TDS', 'Wahi niyam — RD ka byaaj bhi taxable, TDS bhi'],
    ['Beema', 'DICGC: ek bank mein kul ₹5 lakh tak', 'Wahi — FD, RD aur savings milakar'],
  ]),
};

const PPF_FD = {
  slug: 'ppf-vs-fd', emoji: '🏦', updated: '2027-01-01',
  sources: [...SRC_PPF, ...SRC_DEP],
  hi: {
    title: 'PPF या FD — कौन-सा बेहतर? फ़र्क़, टैक्स और उदाहरण | NextGrade',
    desc: 'PPF और बैंक FD में फ़र्क़: अवधि, जमा सीमा ₹500–₹1.5 लाख, ब्याज दर कौन तय करता है, टैक्स, TDS, DICGC बीमा और ₹1.5 लाख सालाना का हिसाब — आसान हिंदी में।',
    h1: '🏦 PPF या FD — कौन-सा कब ठीक है?',
    lead: 'PPF और FD दोनों ही "पक्के" बचत के रास्ते माने जाते हैं, पर दोनों के नियम बिल्कुल अलग हैं। कितने साल पैसा बंद रहता है, टैक्स कितना लगता है और ब्याज दर कौन तय करता है — यह समझकर ही अपने लक्ष्य के हिसाब से चुनें।',
    card: 'अवधि, टैक्स, ब्याज और जोखिम की सीधी तुलना',
    sections: [
      { h: 'एक नज़र में तुलना', html: PPF_FD_TABLE.hi },
      { h: 'PPF — पब्लिक प्रोविडेंट फ़ंड कैसे चलता है', html: p(
        'PPF भारत सरकार की लंबी बचत योजना है। खाता डाकघर या अधिकृत बैंकों में खुलता है। एक व्यक्ति का एक ही PPF खाता हो सकता है।',
        'हर वित्त वर्ष (अप्रैल से मार्च) में <b>कम से कम ₹500 और ज़्यादा से ज़्यादा ₹1.5 लाख</b> जमा किए जा सकते हैं। किसी साल ₹500 भी न डालें तो खाता "बंद जैसा" हो जाता है और दोबारा चालू कराने के लिए छोटा जुर्माना और बकाया न्यूनतम रक़म देनी पड़ती है।',
        'खाता <b>15 साल</b> में पूरा (मैच्योर) होता है। उसके बाद चाहें तो 5-5 साल के लिए बढ़ा सकते हैं — पैसा डालते रहें या न डालें, दोनों विकल्प हैं।',
        'PPF की <b>ब्याज दर सरकार हर तिमाही</b> (तीन महीने) तय करती है। अक्टूबर–दिसंबर 2026 की तिमाही में यह 7.1% सालाना थी। जनवरी–मार्च 2027 की दर जाँचने के लिए India Post या राष्ट्रीय बचत संस्थान (NSI) की साइट देखें। ब्याज साल में एक बार खाते में जुड़ता है, और हर महीने की 5 तारीख़ से महीने के आख़िर तक का सबसे कम बैलेंस गिना जाता है — इसलिए जो लोग 5 तारीख़ से पहले जमा करते हैं, उन्हें उस महीने का ब्याज मिलता है।',
        '<b>टैक्स:</b> PPF का ब्याज और 15 साल बाद मिलने वाली पूरी रक़म टैक्स-फ़्री है। जमा रक़म पर छूट (पहले धारा 80C के नाम से जानी जाती थी) सिर्फ़ <b>पुरानी टैक्स व्यवस्था</b> में मिलती है; नई व्यवस्था में जमा पर छूट नहीं, पर ब्याज फिर भी टैक्स-फ़्री रहता है।',
      ) },
      { h: 'बैंक FD कैसे चलती है', html: p(
        'फ़िक्स्ड डिपॉज़िट में आप एक बार में रक़म बैंक में तय समय के लिए रखते हैं। खोलते समय जो ब्याज दर तय होती है, वही पूरी अवधि चलती है — बाद में बैंक दर बदले तो भी आपकी FD पर असर नहीं पड़ता।',
        'अवधि आप चुनते हैं — कुछ दिनों से लेकर कई सालों तक। ब्याज हर तिमाही जुड़ सकता है (कम्पाउंडिंग) या हर महीने/तिमाही आपके खाते में आ सकता है। कई बैंक वरिष्ठ नागरिकों को थोड़ी ज़्यादा दर देते हैं, पर यह हर बैंक की अपनी नीति है।',
        '<b>टैक्स:</b> FD का ब्याज आपकी आमदनी में जुड़ता है और आपकी स्लैब के हिसाब से टैक्स लगता है। एक बैंक से साल में ब्याज <b>₹50,000 से ज़्यादा (वरिष्ठ नागरिक: ₹1 लाख)</b> हो, तो बैंक TDS काटता है। अगर आपकी कुल आमदनी टैक्स लायक़ नहीं है, तो बैंक में घोषणा-पत्र (पहले फ़ॉर्म 15G/15H) देकर TDS रुकवा सकते हैं। TDS कटने का मतलब टैक्स पूरा होना नहीं — ITR में ब्याज दिखाना होता है। विस्तार से: <a href="' + lp('hi', '/paisa/fd-par-tds/') + '">FD के ब्याज पर TDS</a>।',
        '<b>सुरक्षा:</b> DICGC हर बैंक में हर जमाकर्ता के बचत, FD और RD को मिलाकर <b>₹5 लाख तक</b> (मूल + ब्याज) का बीमा देता है। एक ही बैंक की अलग-अलग शाखाओं की जमा राशि जोड़ी जाती है।',
      ) },
      { h: 'हिसाब से समझें: ₹1.5 लाख हर साल, 15 साल', html: p(
        'मान लीजिए कोई हर साल अप्रैल की शुरुआत में ₹1.5 लाख PPF में डालता है और पूरे 15 साल दर <b>7.1%</b> ही रहती है (असल में दर हर तिमाही बदल सकती है — यह सिर्फ़ गणित समझाने के लिए है)।',
      ) + ul([
        'कुल जमा: ₹22,50,000',
        '15 साल बाद लगभग रक़म: <b>₹40,68,209</b> (ब्याज लगभग ₹18.18 लाख, पूरी तरह टैक्स-फ़्री)',
        'छोटे बजट वाले के लिए: हर साल ₹12,000 (₹1,000 महीना) डालें तो 15 साल में जमा ₹1,80,000 और रक़म लगभग ₹3,25,457',
      ]) + p(
        'FD में वही दर मिलने पर भी ब्याज पर टैक्स लगता है, इसलिए हाथ में आने वाली रक़म आपकी टैक्स स्लैब पर निर्भर करती है। ऊँची स्लैब वाले के लिए टैक्स-फ़्री ब्याज का फ़र्क़ बड़ा हो जाता है।',
      ) },
      { h: 'कब कौन-सा ठीक रहता है — तुलना का तरीक़ा', html: ul([
        '<b>पैसा कब चाहिए?</b> 1–5 साल में किसी तय काम (शादी, फ़ीस, घर की मरम्मत) के लिए चाहिए, तो FD की अवधि उसी हिसाब से चुनी जा सकती है। PPF में पूरा पैसा 15 साल पर मिलता है।',
        '<b>टैक्स स्लैब क्या है?</b> जिनकी आमदनी टैक्स लायक़ नहीं, उनके लिए FD का ब्याज भी लगभग टैक्स-फ़्री जैसा है। ऊँची स्लैब में PPF का टैक्स-फ़्री ब्याज ज़्यादा काम का है।',
        '<b>दर तय चाहिए या बदलने वाली?</b> FD की दर शुरू में ही पक्की हो जाती है; PPF की दर हर तिमाही सरकार बदल सकती है।',
        '<b>इमरजेंसी फ़ंड:</b> अचानक ज़रूरत का पैसा ऐसी जगह रखें जहाँ से जल्दी निकले — बचत खाता या छोटी FD। PPF इसके लिए नहीं बना।',
        '<b>दोनों साथ भी:</b> बहुत से लोग लंबे लक्ष्य (रिटायरमेंट, बच्चों की पढ़ाई) के लिए PPF और छोटे लक्ष्यों के लिए FD — दोनों रखते हैं।',
      ]) + p('हम किसी को कोई योजना चुनने की सलाह नहीं देते। ऊपर के सवाल आपको अपनी ज़रूरत के हिसाब से तुलना करने में मदद करेंगे।') },
      { h: 'हमारे कैलकुलेटर से अपना हिसाब', html: p(`अपनी रक़म और दर डालकर देखें: <a href="${lp('hi', '/calculator/ppf/')}">PPF कैलकुलेटर</a>, <a href="${lp('hi', '/calculator/fd/')}">FD कैलकुलेटर</a>। हर महीने थोड़ा जमा करना हो तो <a href="${lp('hi', '/paisa/fd-vs-rd/')}">FD या RD की गाइड</a> और <a href="${lp('hi', '/calculator/rd/')}">RD कैलकुलेटर</a> देखें।`) },
    ],
    faq: [
      ['PPF में साल में कितना पैसा डाल सकते हैं?', 'हर वित्त वर्ष में कम से कम ₹500 और ज़्यादा से ज़्यादा ₹1.5 लाख। एक साल में कई बार जमा कर सकते हैं।'],
      ['PPF की ब्याज दर कौन तय करता है?', 'भारत सरकार हर तिमाही PPF समेत छोटी बचत योजनाओं की दर तय करती है। अक्टूबर–दिसंबर 2026 में PPF की दर 7.1% थी; ताज़ा दर India Post या NSI की साइट पर देखें।'],
      ['क्या FD का ब्याज टैक्स-फ़्री है?', 'नहीं। FD का ब्याज आपकी आमदनी में जुड़ता है और स्लैब के हिसाब से टैक्स लगता है। PPF का ब्याज टैक्स-फ़्री है।'],
      ['बैंक डूब जाए तो FD का क्या होगा?', 'DICGC एक बैंक में हर जमाकर्ता की बचत, FD और RD को मिलाकर ₹5 लाख तक (मूल + ब्याज) का बीमा देता है।'],
      ['क्या PPF 15 साल से पहले बंद हो सकता है?', 'पूरा पैसा आम तौर पर 15 साल पर मिलता है। कुछ सालों के बाद आंशिक निकासी और कुछ ख़ास हालात में समय से पहले बंद करने के नियम हैं — डाकघर या बैंक से ताज़ा नियम पूछें।'],
    ],
  },
  en: {
    title: 'PPF or FD — Which Suits You? Difference, Tax, Examples | NextGrade',
    desc: 'PPF vs bank FD: term, ₹500–₹1.5 lakh yearly limit, who sets the rate, tax, TDS, DICGC insurance and a ₹1.5 lakh-a-year worked example — in plain words.',
    h1: '🏦 PPF or FD — Which One When?',
    lead: 'PPF and FDs are both seen as "safe" ways to save, but their rules are completely different. How many years the money stays locked, how much tax you pay and who sets the rate — understand these and choose by your own goal.',
    card: 'Term, tax, interest and risk compared side by side',
    sections: [
      { h: 'At a glance', html: PPF_FD_TABLE.en },
      { h: 'PPF — how the Public Provident Fund works', html: p(
        'PPF is a long-term savings scheme of the Government of India. The account is opened at a post office or an authorised bank. One person can have only one PPF account.',
        'In each financial year (April to March) you can deposit <b>a minimum of ₹500 and a maximum of ₹1.5 lakh</b>. If you don’t put in even ₹500 in a year, the account becomes inactive and reviving it needs a small penalty plus the missed minimum.',
        'The account <b>matures in 15 years</b>. After that you can extend it in blocks of 5 years — with or without fresh deposits.',
        'The <b>PPF interest rate is set by the Government every quarter</b>. For October–December 2026 it was 7.1% a year. For the January–March 2027 rate, check the India Post or National Savings Institute (NSI) website. Interest is added once a year, and for each month the lowest balance between the 5th and the end of the month is counted — so people who deposit before the 5th earn that month’s interest.',
        '<b>Tax:</b> PPF interest and the full maturity amount are tax-free. The deduction for the deposit (known earlier as section 80C) is available only under the <b>old tax regime</b>; under the new regime there is no deduction for the deposit, but the interest is still tax-free.',
      ) },
      { h: 'How a bank FD works', html: p(
        'In a fixed deposit you keep a lump sum with the bank for a fixed time. The rate fixed when you open it stays for the whole term — even if the bank changes its rates later, your FD is not affected.',
        'You choose the term — from a few days to many years. Interest can be compounded quarterly or paid out to you monthly/quarterly. Many banks give senior citizens a slightly higher rate, but that is each bank’s own policy.',
        '<b>Tax:</b> FD interest is added to your income and taxed at your slab rate. If your interest from one bank is <b>more than ₹50,000 in a year (senior citizens: ₹1 lakh)</b>, the bank deducts TDS. If your total income is below the taxable limit, you can give the bank a declaration (earlier Form 15G/15H) to stop TDS. TDS does not mean your tax is settled — the interest must be shown in your ITR. More in <a href="' + lp('en', '/paisa/fd-par-tds/') + '">TDS on FD interest</a>.',
        '<b>Safety:</b> DICGC insures each depositor’s savings, FDs and RDs in a bank together <b>up to ₹5 lakh</b> (principal + interest). Deposits in different branches of the same bank are added together.',
      ) },
      { h: 'Worked example: ₹1.5 lakh a year for 15 years', html: p(
        'Suppose someone puts ₹1.5 lakh into PPF at the start of April every year and the rate stays at <b>7.1%</b> for all 15 years (in reality it can change every quarter — this is only to show the arithmetic).',
      ) + ul([
        'Total deposited: ₹22,50,000',
        'Amount after 15 years: about <b>₹40,68,209</b> (interest about ₹18.18 lakh, fully tax-free)',
        'On a small budget: ₹12,000 a year (₹1,000 a month) gives deposits of ₹1,80,000 and about ₹3,25,457 after 15 years',
      ]) + p(
        'An FD at the same rate would still have its interest taxed, so what you keep depends on your slab. For people in a higher slab, the value of tax-free interest grows.',
      ) },
      { h: 'Which suits when — a way to compare', html: ul([
        '<b>When do you need the money?</b> For a set goal in 1–5 years (wedding, fees, house repair) you can match an FD’s term to it. In PPF the full amount comes at 15 years.',
        '<b>What is your tax slab?</b> If your income is below the taxable limit, FD interest is almost tax-free for you anyway. In a higher slab, PPF’s tax-free interest counts for more.',
        '<b>Fixed rate or changing rate?</b> An FD’s rate is locked at the start; the Government can change the PPF rate every quarter.',
        '<b>Emergency fund:</b> keep money for sudden needs where you can get it fast — a savings account or a short FD. PPF is not meant for that.',
        '<b>Both together:</b> many people keep PPF for long goals (retirement, children’s studies) and FDs for shorter ones.',
      ]) + p('We don’t advise anyone to pick a particular scheme. The questions above help you compare by your own needs.') },
      { h: 'Work out your own numbers', html: p(`Put in your amount and rate: <a href="${lp('en', '/calculator/ppf/')}">PPF calculator</a>, <a href="${lp('en', '/calculator/fd/')}">FD calculator</a>. If you want to save a little every month, see the <a href="${lp('en', '/paisa/fd-vs-rd/')}">FD or RD guide</a> and the <a href="${lp('en', '/calculator/rd/')}">RD calculator</a>.`) },
    ],
    faq: [
      ['How much can I put into PPF in a year?', 'At least ₹500 and at most ₹1.5 lakh in each financial year. You can deposit several times in a year.'],
      ['Who decides the PPF interest rate?', 'The Government of India sets the rate of PPF and other small savings schemes every quarter. It was 7.1% for October–December 2026; see India Post or NSI for the current rate.'],
      ['Is FD interest tax-free?', 'No. FD interest is added to your income and taxed at your slab. PPF interest is tax-free.'],
      ['What happens to my FD if the bank fails?', 'DICGC insures each depositor’s savings, FDs and RDs in a bank together up to ₹5 lakh (principal + interest).'],
      ['Can PPF be closed before 15 years?', 'The full amount normally comes at 15 years. There are rules for partial withdrawal after some years and for early closure in special cases — ask your post office or bank for the current rules.'],
    ],
  },
  hinglish: {
    title: 'PPF ya FD — Kaunsa Behtar? Farak, Tax aur Udaharan | NextGrade',
    desc: 'PPF aur bank FD mein farak: avadhi, jama seema ₹500–₹1.5 lakh, byaaj dar kaun tay karta hai, tax, TDS, DICGC beema aur ₹1.5 lakh saalana ka hisaab.',
    h1: '🏦 PPF ya FD — Kaunsa Kab Theek Hai?',
    lead: 'PPF aur FD dono hi "pakke" bachat ke raaste maane jaate hain, par dono ke niyam bilkul alag hain. Kitne saal paisa band rehta hai, tax kitna lagta hai aur byaaj dar kaun tay karta hai — yeh samajh kar hi apne lakshya ke hisaab se chunein.',
    card: 'Avadhi, tax, byaaj aur jokhim ki seedhi tulna',
    sections: [
      { h: 'Ek nazar mein tulna', html: PPF_FD_TABLE.hinglish },
      { h: 'PPF — Public Provident Fund kaise chalta hai', html: p(
        'PPF Bharat sarkar ki lambi bachat yojana hai. Khaata post office ya authorised bank mein khulta hai. Ek vyakti ka ek hi PPF khaata ho sakta hai.',
        'Har financial year (April se March) mein <b>kam se kam ₹500 aur zyada se zyada ₹1.5 lakh</b> jama kiye ja sakte hain. Kisi saal ₹500 bhi na daalein to khaata inactive ho jaata hai aur dobara chalu karaane ke liye chhota jurmana aur baaki minimum rakam deni padti hai.',
        'Khaata <b>15 saal</b> mein mature hota hai. Uske baad chahein to 5-5 saal ke liye badha sakte hain — paisa daalte rahein ya na daalein, dono vikalp hain.',
        'PPF ki <b>byaaj dar sarkar har quarter</b> (teen mahine) tay karti hai. October–December 2026 ke quarter mein yeh 7.1% saalana thi. January–March 2027 ki dar jaanchne ke liye India Post ya National Savings Institute (NSI) ki site dekhein. Byaaj saal mein ek baar khaate mein judta hai, aur har mahine ki 5 tareekh se mahine ke aakhir tak ka sabse kam balance gina jaata hai — isliye jo log 5 tareekh se pehle jama karte hain, unhein us mahine ka byaaj milta hai.',
        '<b>Tax:</b> PPF ka byaaj aur 15 saal baad milne wali poori rakam tax-free hai. Jama rakam par chhoot (pehle dhara 80C ke naam se jaani jaati thi) sirf <b>purani tax vyavastha</b> mein milti hai; nayi vyavastha mein jama par chhoot nahi, par byaaj phir bhi tax-free rehta hai.',
      ) },
      { h: 'Bank FD kaise chalti hai', html: p(
        'Fixed deposit mein aap ek baar mein rakam bank mein tay samay ke liye rakhte hain. Kholte waqt jo byaaj dar tay hoti hai, wahi poori avadhi chalti hai — baad mein bank dar badle to bhi aapki FD par asar nahi padta.',
        'Avadhi aap chunte hain — kuch dinon se lekar kai saalon tak. Byaaj har quarter jud sakta hai (compounding) ya har mahine/quarter aapke khaate mein aa sakta hai. Kai bank senior citizens ko thodi zyada dar dete hain, par yeh har bank ki apni neeti hai.',
        '<b>Tax:</b> FD ka byaaj aapki aamdani mein judta hai aur aapki slab ke hisaab se tax lagta hai. Ek bank se saal mein byaaj <b>₹50,000 se zyada (senior citizen: ₹1 lakh)</b> ho, to bank TDS kaatta hai. Agar aapki kul aamdani tax laayak nahi hai, to bank mein ghoshna-patra (pehle Form 15G/15H) dekar TDS rukwa sakte hain. TDS katne ka matlab tax poora hona nahi — ITR mein byaaj dikhana hota hai. Vistaar se: <a href="' + lp('hinglish', '/paisa/fd-par-tds/') + '">FD ke byaaj par TDS</a>.',
        '<b>Suraksha:</b> DICGC har bank mein har jamakarta ke savings, FD aur RD ko milakar <b>₹5 lakh tak</b> (mool + byaaj) ka beema deta hai. Ek hi bank ki alag-alag shakhaon ki jama rakam jodi jaati hai.',
      ) },
      { h: 'Hisaab se samjhein: ₹1.5 lakh har saal, 15 saal', html: p(
        'Maan lijiye koi har saal April ki shuruaat mein ₹1.5 lakh PPF mein daalta hai aur poore 15 saal dar <b>7.1%</b> hi rehti hai (asal mein dar har quarter badal sakti hai — yeh sirf ganit samjhane ke liye hai).',
      ) + ul([
        'Kul jama: ₹22,50,000',
        '15 saal baad lagbhag rakam: <b>₹40,68,209</b> (byaaj lagbhag ₹18.18 lakh, poori tarah tax-free)',
        'Chhote budget wale ke liye: har saal ₹12,000 (₹1,000 mahina) daalein to 15 saal mein jama ₹1,80,000 aur rakam lagbhag ₹3,25,457',
      ]) + p(
        'FD mein wahi dar milne par bhi byaaj par tax lagta hai, isliye haath mein aane wali rakam aapki tax slab par nirbhar karti hai. Oonchi slab wale ke liye tax-free byaaj ka farak bada ho jaata hai.',
      ) },
      { h: 'Kab kaunsa theek rehta hai — tulna ka tareeka', html: ul([
        '<b>Paisa kab chahiye?</b> 1–5 saal mein kisi tay kaam (shaadi, fees, ghar ki marammat) ke liye chahiye, to FD ki avadhi usi hisaab se chuni ja sakti hai. PPF mein poora paisa 15 saal par milta hai.',
        '<b>Tax slab kya hai?</b> Jinki aamdani tax laayak nahi, unke liye FD ka byaaj bhi lagbhag tax-free jaisa hai. Oonchi slab mein PPF ka tax-free byaaj zyada kaam ka hai.',
        '<b>Dar tay chahiye ya badalne wali?</b> FD ki dar shuru mein hi pakki ho jaati hai; PPF ki dar har quarter sarkar badal sakti hai.',
        '<b>Emergency fund:</b> achanak zaroorat ka paisa aisi jagah rakhein jahan se jaldi nikle — savings account ya chhoti FD. PPF iske liye nahi bana.',
        '<b>Dono saath bhi:</b> bahut se log lambe lakshya (retirement, bachchon ki padhai) ke liye PPF aur chhote lakshyon ke liye FD — dono rakhte hain.',
      ]) + p('Hum kisi ko koi yojana chunne ki salah nahi dete. Upar ke sawaal aapko apni zaroorat ke hisaab se tulna karne mein madad karenge.') },
      { h: 'Hamare calculator se apna hisaab', html: p(`Apni rakam aur dar daal kar dekhein: <a href="${lp('hinglish', '/calculator/ppf/')}">PPF calculator</a>, <a href="${lp('hinglish', '/calculator/fd/')}">FD calculator</a>. Har mahine thoda jama karna ho to <a href="${lp('hinglish', '/paisa/fd-vs-rd/')}">FD ya RD ki guide</a> aur <a href="${lp('hinglish', '/calculator/rd/')}">RD calculator</a> dekhein.`) },
    ],
    faq: [
      ['PPF mein saal mein kitna paisa daal sakte hain?', 'Har financial year mein kam se kam ₹500 aur zyada se zyada ₹1.5 lakh. Ek saal mein kai baar jama kar sakte hain.'],
      ['PPF ki byaaj dar kaun tay karta hai?', 'Bharat sarkar har quarter PPF samet chhoti bachat yojanaon ki dar tay karti hai. October–December 2026 mein PPF ki dar 7.1% thi; taaza dar India Post ya NSI ki site par dekhein.'],
      ['Kya FD ka byaaj tax-free hai?', 'Nahi. FD ka byaaj aapki aamdani mein judta hai aur slab ke hisaab se tax lagta hai. PPF ka byaaj tax-free hai.'],
      ['Bank doob jaaye to FD ka kya hoga?', 'DICGC ek bank mein har jamakarta ki savings, FD aur RD ko milakar ₹5 lakh tak (mool + byaaj) ka beema deta hai.'],
      ['Kya PPF 15 saal se pehle band ho sakta hai?', 'Poora paisa aam taur par 15 saal par milta hai. Kuch saalon ke baad aanshik nikaasi aur kuch khaas haalaat mein samay se pehle band karne ke niyam hain — post office ya bank se taaza niyam poochhein.'],
    ],
  },
};

const FD_RD = {
  slug: 'fd-vs-rd', emoji: '💵', updated: '2027-01-01',
  sources: [...SRC_DEP, { url: 'https://www.indiapost.gov.in/Financial/Pages/Content/Post-Office-Saving-Schemes.aspx', name: 'India Post — Recurring Deposit and Time Deposit accounts' }],
  hi: {
    title: 'FD या RD — क्या फ़र्क़ है, किसमें ज़्यादा फ़ायदा? | NextGrade',
    desc: 'FD और RD कैसे चलते हैं, ब्याज कैसे जुड़ता है, किस्त छूटे तो क्या, टैक्स-TDS, समय से पहले तोड़ना और ₹5,000 महीने की RD का हिसाब — आसान हिंदी में।',
    h1: '💵 FD या RD — किसके लिए कौन-सा?',
    lead: 'FD में पैसा एक बार में जाता है, RD में हर महीने थोड़ा-थोड़ा। दोनों में ब्याज पहले से तय होता है, पर फ़ायदा इस पर निर्भर करता है कि आपके पास पैसा कैसे आता है। नीचे दोनों का तरीक़ा, टैक्स और एक आसान हिसाब है।',
    card: 'एकमुश्त बचत या हर महीने बचत — तरीक़ा, टैक्स, हिसाब',
    sections: [
      { h: 'एक नज़र में', html: FD_RD_TABLE.hi },
      { h: 'FD — एक बार में जमा', html: p(
        'फ़िक्स्ड डिपॉज़िट में आप एक रक़म एक तय समय के लिए बैंक या डाकघर में रखते हैं। खोलते समय की ब्याज दर पूरी अवधि चलती है। ब्याज हर तिमाही मूल में जुड़ सकता है (इसे कम्पाउंडिंग कहते हैं) या चाहें तो हर महीने/तिमाही आपके बचत खाते में आ सकता है — जो लोग ब्याज से घर ख़र्च चलाते हैं, वे यह दूसरा तरीक़ा चुनते हैं।',
        'FD उन लोगों के लिए बनी है जिनके पास अभी एक साथ पैसा है — जैसे बोनस, किसी चीज़ की बिक्री, या बचत खाते में पड़ी रक़म जो कुछ समय तक नहीं चाहिए।',
      ) },
      { h: 'RD — हर महीने थोड़ा जमा', html: p(
        'रेकरिंग डिपॉज़िट में आप हर महीने एक तय रक़म (जैसे ₹1,000 या ₹5,000) तय महीनों तक जमा करते हैं। हर किस्त पर उसके जमा होने के दिन से ब्याज बनता है, और अवधि पूरी होने पर जमा रक़म और ब्याज एक साथ मिलता है।',
        'RD नौकरी या दुकान से हर महीने थोड़ा बचाने वालों के लिए आसान है — बचत की आदत बनती है। बैंक ऐप में ऑटो-डेबिट लगा दें तो किस्त अपने-आप कटती है।',
        '<b>किस्त छूट जाए तो:</b> बैंक या डाकघर छोटा जुर्माना ले सकता है, और बार-बार किस्तें छूटें तो खाता बंद भी हो सकता है। नियम हर बैंक के अलग हैं, इसलिए खाता खोलते समय पूछ लें।',
      ) },
      { h: 'हिसाब से समझें (उदाहरण दर 7%)', html: p('नीचे का हिसाब सिर्फ़ तरीक़ा समझाने के लिए <b>7% सालाना, तिमाही कम्पाउंडिंग</b> मानकर है। आपकी असली दर बैंक और अवधि के हिसाब से अलग होगी।') + ul([
        '<b>FD:</b> ₹1,00,000 एक बार में, 5 साल → लगभग <b>₹1,41,478</b>',
        '<b>RD:</b> ₹5,000 हर महीने, 5 साल (60 किस्तें, कुल जमा ₹3,00,000) → लगभग <b>₹3,59,664</b>',
      ]) + p('RD में हर किस्त अलग-अलग समय तक ब्याज कमाती है — पहली किस्त पूरे 5 साल, आख़िरी सिर्फ़ एक महीना। इसलिए उसी दर पर RD का "ब्याज प्रतिशत" FD से कम दिखता है, जबकि दर वही है।') },
      { h: 'टैक्स, TDS और बीमा — दोनों में एक जैसे नियम', html: ul([
        'FD और RD दोनों का ब्याज आपकी आमदनी में जुड़ता है और आपकी स्लैब के हिसाब से टैक्स लगता है।',
        'एक बैंक से साल में कुल ब्याज ₹50,000 से ज़्यादा (वरिष्ठ नागरिक ₹1 लाख) हो, तो बैंक TDS काटता है — FD और RD का ब्याज मिलाकर गिना जाता है।',
        'आमदनी टैक्स लायक़ न हो तो घोषणा-पत्र (पहले फ़ॉर्म 15G/15H) देकर TDS रुकवा सकते हैं। विस्तार से: <a href="' + lp('hi', '/paisa/fd-par-tds/') + '">FD पर TDS की गाइड</a>।',
        'DICGC बीमा: एक बैंक में हर जमाकर्ता के बचत, FD और RD को मिलाकर ₹5 लाख तक।',
      ]) },
      { h: 'समय से पहले तोड़ना', html: p(
        'ज़रूरत पड़ने पर FD या RD को अवधि से पहले बंद किया जा सकता है, पर ज़्यादातर बैंक तब जितने दिन पैसा रहा उस अवधि की दर से, और उस पर कुछ कटौती करके ब्याज देते हैं। कुछ FD "नॉन-कॉलेबल" होती हैं, जो बीच में नहीं तोड़ी जा सकतीं। यह सब बैंक की अपनी नीति है — FD की रसीद या बैंक की साइट पर लिखा होता है।',
        'बीच में पैसा चाहिए तो पूरी FD तोड़ने की जगह कई बैंक FD के बदले लोन या ओवरड्राफ़्ट भी देते हैं। इसका ब्याज अलग होता है, इसलिए दोनों की तुलना कर लें।',
      ) },
      { h: 'डाकघर में FD और RD', html: p(
        'डाकघर में भी दोनों तरह के खाते खुलते हैं। डाकघर की FD को <b>टाइम डिपॉज़िट (TD)</b> कहते हैं, जो 1, 2, 3 और 5 साल के लिए होती है। डाकघर की <b>RD 5 साल</b> की होती है। इनकी ब्याज दर बैंक नहीं, बल्कि भारत सरकार हर तिमाही तय करती है, और खाता खोलते समय की दर पूरी अवधि चलती है।',
        'पुरानी टैक्स व्यवस्था में 5 साल की टाइम डिपॉज़िट (डाकघर) और बैंकों की 5 साल की टैक्स-सेवर FD में जमा रक़म पर छूट मिलती है (पहले 80C)। पर इन 5 साल की FD को बीच में नहीं तोड़ सकते, और ब्याज पर टैक्स लगता है। ताज़ा दरें India Post या NSI की साइट पर देखें।',
      ) },
      { h: 'आम ग़लतियाँ', html: ul([
        'सिर्फ़ सबसे ऊँची दर देखकर पैसा रखना, बिना यह देखे कि बैंक कौन-सा है और बीमा सीमा से ऊपर कितना पैसा एक जगह है।',
        'FD का ब्याज ITR में न दिखाना, क्योंकि "TDS तो कट गया" या "TDS कटा ही नहीं" — दोनों हालात में ब्याज दिखाना ज़रूरी है।',
        'RD की तारीख़ पर खाते में पैसा न रखना, जिससे किस्त छूटे और जुर्माना लगे।',
        'अवधि पूरी होने पर FD अपने-आप नई अवधि के लिए बढ़ जाती है (auto-renew) — तब उस दिन की दर लगती है, जो पहले से कम भी हो सकती है। परिपक्वता की तारीख़ याद रखें।',
        'नॉमिनी न लिखवाना। खाते में नॉमिनी होने से परिवार को बाद में पैसा पाने में आसानी होती है।',
      ]) },
      { h: 'कौन-सा चुनें — ख़ुद से पूछने वाले सवाल', html: ul([
        'क्या मेरे पास अभी एक साथ पैसा है? → FD पर सोचें।',
        'क्या मैं हर महीने थोड़ा बचा सकता हूँ, पर एक साथ नहीं? → RD पर सोचें।',
        'पैसा किस तारीख़ पर चाहिए? → अवधि उसी हिसाब से चुनें, ताकि बीच में तोड़ना न पड़े।',
        'क्या मेरी आमदनी टैक्स लायक़ है? → ब्याज पर टैक्स के बाद हाथ में कितना बचेगा, यह देखें।',
        'क्या सारा पैसा एक ही बैंक में है? → ₹5 लाख की बीमा सीमा का ध्यान रखें।',
      ]) + p(`अपना हिसाब यहाँ देखें: <a href="${lp('hi', '/calculator/fd/')}">FD कैलकुलेटर</a>, <a href="${lp('hi', '/calculator/rd/')}">RD कैलकुलेटर</a>। लंबी टैक्स-फ़्री बचत के लिए <a href="${lp('hi', '/paisa/ppf-vs-fd/')}">PPF या FD</a> भी पढ़ें।`) },
    ],
    faq: [
      ['FD और RD में मुख्य फ़र्क़ क्या है?', 'FD में पूरी रक़म एक बार में जमा होती है, RD में हर महीने तय रक़म। दोनों की दर खोलते समय तय होती है।'],
      ['RD की किस्त छूट जाए तो क्या होगा?', 'बैंक या डाकघर छोटा जुर्माना ले सकता है और बार-बार किस्त छूटने पर खाता बंद हो सकता है। नियम बैंक के हिसाब से अलग हैं।'],
      ['क्या RD के ब्याज पर भी TDS कटता है?', 'हाँ। एक बैंक से साल में FD और RD का कुल ब्याज ₹50,000 (वरिष्ठ नागरिक ₹1 लाख) से ज़्यादा हो तो TDS कटता है।'],
      ['उसी दर पर RD में कम ब्याज क्यों दिखता है?', 'क्योंकि हर किस्त अलग समय तक जमा रहती है; आख़िरी किस्तें बहुत कम समय ब्याज कमाती हैं। दर वही होती है।'],
      ['क्या FD बीच में तोड़ सकते हैं?', 'ज़्यादातर FD तोड़ी जा सकती हैं, पर बैंक ब्याज घटा सकता है। नॉन-कॉलेबल FD बीच में नहीं टूटती।'],
    ],
  },
  en: {
    title: 'FD or RD — What Is the Difference and Which Suits You? | NextGrade',
    desc: 'How FDs and RDs work, how interest is added, missed instalments, tax and TDS, breaking early and a ₹5,000-a-month RD worked example — in plain words.',
    h1: '💵 FD or RD — Which One for Whom?',
    lead: 'In an FD the money goes in at once; in an RD a little goes in every month. Both have a rate fixed in advance, but which suits you depends on how your money comes in. Below are how each works, the tax rules and a simple worked example.',
    card: 'Lump sum or monthly saving — how, tax, example',
    sections: [
      { h: 'At a glance', html: FD_RD_TABLE.en },
      { h: 'FD — deposit once', html: p(
        'In a fixed deposit you keep an amount with a bank or post office for a fixed time. The rate at opening applies for the whole term. Interest can be added to the principal every quarter (compounding) or paid into your savings account monthly/quarterly — people who run the household on the interest choose the second way.',
        'An FD is for people who have money together now — a bonus, the sale of something, or savings lying in the account that won’t be needed for a while.',
      ) },
      { h: 'RD — a little every month', html: p(
        'In a recurring deposit you put a fixed amount (say ₹1,000 or ₹5,000) every month for a fixed number of months. Each instalment earns interest from the day it is paid, and at the end you get the deposits and interest together.',
        'An RD is easy for people who save a little from a job or shop every month — it builds a saving habit. Set up auto-debit in your bank app and the instalment goes by itself.',
        '<b>If you miss an instalment:</b> the bank or post office may charge a small penalty, and repeated misses can close the account. Rules differ by bank, so ask when you open it.',
      ) },
      { h: 'Worked example (example rate 7%)', html: p('The numbers below assume <b>7% a year with quarterly compounding</b>, only to show the method. Your actual rate will differ by bank and term.') + ul([
        '<b>FD:</b> ₹1,00,000 at once, 5 years → about <b>₹1,41,478</b>',
        '<b>RD:</b> ₹5,000 a month, 5 years (60 instalments, total ₹3,00,000) → about <b>₹3,59,664</b>',
      ]) + p('In an RD each instalment earns for a different time — the first for the full 5 years, the last for just a month. So at the same rate an RD’s "interest percentage" looks lower than an FD’s, even though the rate is the same.') },
      { h: 'Tax, TDS and insurance — same rules for both', html: ul([
        'Interest from both FDs and RDs is added to your income and taxed at your slab rate.',
        'If your total interest from one bank is more than ₹50,000 in a year (senior citizens ₹1 lakh), the bank deducts TDS — FD and RD interest are counted together.',
        'If your income is not taxable, you can give a declaration (earlier Form 15G/15H) to stop TDS. More in the <a href="' + lp('en', '/paisa/fd-par-tds/') + '">TDS on FD guide</a>.',
        'DICGC insurance: up to ₹5 lakh per depositor per bank, savings, FDs and RDs added together.',
      ]) },
      { h: 'Breaking early', html: p(
        'If you need the money, you can usually close an FD or RD before its term, but most banks then pay interest at the rate for the period the money actually stayed, minus a deduction. Some FDs are "non-callable" and cannot be broken early. All of this is the bank’s own policy — it is printed on the FD receipt or the bank’s website.',
        'Instead of breaking the whole FD, many banks also give a loan or overdraft against it. That has its own interest rate, so compare both.',
      ) },
      { h: 'FDs and RDs at the post office', html: p(
        'The post office offers both kinds of account too. A post office FD is called a <b>Time Deposit (TD)</b> and comes for 1, 2, 3 and 5 years. The post office <b>RD runs for 5 years</b>. Their rates are set every quarter by the Government of India, not by a bank, and the rate at opening applies for the whole term.',
        'Under the old tax regime, money put in a 5-year post office time deposit or a bank’s 5-year tax-saver FD qualifies for a deduction (earlier 80C). But these 5-year deposits cannot be broken midway, and their interest is taxable. See India Post or NSI for the current rates.',
      ) },
      { h: 'Common mistakes', html: ul([
        'Picking only the highest rate without looking at which bank it is and how much money sits in one place above the insurance limit.',
        'Leaving FD interest out of the ITR because "TDS was already cut" or "no TDS was cut" — in both cases the interest must be shown.',
        'Not keeping money in the account on the RD date, so an instalment is missed and a penalty applies.',
        'Forgetting that an FD may auto-renew at maturity — it then gets that day’s rate, which may be lower than before. Keep the maturity date in mind.',
        'Not adding a nominee. A nominee on the account makes it much easier for the family to get the money later.',
      ]) },
      { h: 'Which to pick — questions to ask yourself', html: ul([
        'Do I have a lump sum now? → think about an FD.',
        'Can I save a little every month, but not a lump sum? → think about an RD.',
        'On what date will I need the money? → choose the term to match, so you don’t have to break it.',
        'Is my income taxable? → look at what is left after tax on the interest.',
        'Is all my money in one bank? → keep the ₹5 lakh insurance limit in mind.',
      ]) + p(`Work out your own numbers: <a href="${lp('en', '/calculator/fd/')}">FD calculator</a>, <a href="${lp('en', '/calculator/rd/')}">RD calculator</a>. For long tax-free saving, also read <a href="${lp('en', '/paisa/ppf-vs-fd/')}">PPF or FD</a>.`) },
    ],
    faq: [
      ['What is the main difference between an FD and an RD?', 'In an FD the whole amount goes in at once; in an RD a fixed amount goes in every month. Both have their rate fixed at opening.'],
      ['What happens if I miss an RD instalment?', 'The bank or post office may charge a small penalty, and repeated misses can close the account. Rules differ from bank to bank.'],
      ['Is TDS deducted on RD interest too?', 'Yes. If your total FD and RD interest from one bank exceeds ₹50,000 in a year (₹1 lakh for senior citizens), TDS is deducted.'],
      ['Why does an RD seem to earn less at the same rate?', 'Because each instalment stays for a different time; the last instalments earn interest for a very short time. The rate is the same.'],
      ['Can I break an FD midway?', 'Most FDs can be broken, but the bank may reduce the interest. A non-callable FD cannot be broken early.'],
    ],
  },
  hinglish: {
    title: 'FD ya RD — Kya Farak Hai, Kismein Zyada Fayda? | NextGrade',
    desc: 'FD aur RD kaise chalte hain, byaaj kaise judta hai, kisht chhoote to kya, tax-TDS, samay se pehle todna aur ₹5,000 mahine ki RD ka hisaab.',
    h1: '💵 FD ya RD — Kiske Liye Kaunsa?',
    lead: 'FD mein paisa ek baar mein jaata hai, RD mein har mahine thoda-thoda. Dono mein byaaj pehle se tay hota hai, par fayda is par nirbhar karta hai ki aapke paas paisa kaise aata hai. Neeche dono ka tareeka, tax aur ek aasaan hisaab hai.',
    card: 'Ekmusht bachat ya har mahine bachat — tareeka, tax, hisaab',
    sections: [
      { h: 'Ek nazar mein', html: FD_RD_TABLE.hinglish },
      { h: 'FD — ek baar mein jama', html: p(
        'Fixed deposit mein aap ek rakam ek tay samay ke liye bank ya post office mein rakhte hain. Kholte waqt ki byaaj dar poori avadhi chalti hai. Byaaj har quarter mool mein jud sakta hai (ise compounding kehte hain) ya chahein to har mahine/quarter aapke savings khaate mein aa sakta hai — jo log byaaj se ghar kharch chalate hain, woh yeh doosra tareeka chunte hain.',
        'FD un logon ke liye bani hai jinke paas abhi ek saath paisa hai — jaise bonus, kisi cheez ki bikri, ya savings khaate mein padi rakam jo kuch samay tak nahi chahiye.',
      ) },
      { h: 'RD — har mahine thoda jama', html: p(
        'Recurring deposit mein aap har mahine ek tay rakam (jaise ₹1,000 ya ₹5,000) tay mahinon tak jama karte hain. Har kisht par uske jama hone ke din se byaaj banta hai, aur avadhi poori hone par jama rakam aur byaaj ek saath milta hai.',
        'RD naukri ya dukaan se har mahine thoda bachane walon ke liye aasaan hai — bachat ki aadat banti hai. Bank app mein auto-debit laga dein to kisht apne-aap katti hai.',
        '<b>Kisht chhoot jaaye to:</b> bank ya post office chhota jurmana le sakta hai, aur baar-baar kishtein chhootein to khaata band bhi ho sakta hai. Niyam har bank ke alag hain, isliye khaata kholte waqt pooch lein.',
      ) },
      { h: 'Hisaab se samjhein (udaharan dar 7%)', html: p('Neeche ka hisaab sirf tareeka samjhane ke liye <b>7% saalana, quarterly compounding</b> maan kar hai. Aapki asli dar bank aur avadhi ke hisaab se alag hogi.') + ul([
        '<b>FD:</b> ₹1,00,000 ek baar mein, 5 saal → lagbhag <b>₹1,41,478</b>',
        '<b>RD:</b> ₹5,000 har mahine, 5 saal (60 kishtein, kul jama ₹3,00,000) → lagbhag <b>₹3,59,664</b>',
      ]) + p('RD mein har kisht alag-alag samay tak byaaj kamaati hai — pehli kisht poore 5 saal, aakhri sirf ek mahina. Isliye usi dar par RD ka "byaaj pratishat" FD se kam dikhta hai, jabki dar wahi hai.') },
      { h: 'Tax, TDS aur beema — dono mein ek jaise niyam', html: ul([
        'FD aur RD dono ka byaaj aapki aamdani mein judta hai aur aapki slab ke hisaab se tax lagta hai.',
        'Ek bank se saal mein kul byaaj ₹50,000 se zyada (senior citizen ₹1 lakh) ho, to bank TDS kaatta hai — FD aur RD ka byaaj milakar gina jaata hai.',
        'Aamdani tax laayak na ho to ghoshna-patra (pehle Form 15G/15H) dekar TDS rukwa sakte hain. Vistaar se: <a href="' + lp('hinglish', '/paisa/fd-par-tds/') + '">FD par TDS ki guide</a>.',
        'DICGC beema: ek bank mein har jamakarta ke savings, FD aur RD ko milakar ₹5 lakh tak.',
      ]) },
      { h: 'Samay se pehle todna', html: p(
        'Zaroorat padne par FD ya RD ko avadhi se pehle band kiya ja sakta hai, par zyadatar bank tab jitne din paisa raha us avadhi ki dar se, aur us par kuch katauti karke byaaj dete hain. Kuch FD "non-callable" hoti hain, jo beech mein nahi todi ja saktin. Yeh sab bank ki apni neeti hai — FD ki raseed ya bank ki site par likha hota hai.',
        'Beech mein paisa chahiye to poori FD todne ki jagah kai bank FD ke badle loan ya overdraft bhi dete hain. Iska byaaj alag hota hai, isliye dono ki tulna kar lein.',
      ) },
      { h: 'Post office mein FD aur RD', html: p(
        'Post office mein bhi dono tarah ke khaate khulte hain. Post office ki FD ko <b>Time Deposit (TD)</b> kehte hain, jo 1, 2, 3 aur 5 saal ke liye hoti hai. Post office ki <b>RD 5 saal</b> ki hoti hai. Inki byaaj dar bank nahi, balki Bharat sarkar har quarter tay karti hai, aur khaata kholte waqt ki dar poori avadhi chalti hai.',
        'Purani tax vyavastha mein 5 saal ki Time Deposit (post office) aur bankon ki 5 saal ki tax-saver FD mein jama rakam par chhoot milti hai (pehle 80C). Par in 5 saal ki FD ko beech mein nahi tod sakte, aur byaaj par tax lagta hai. Taaza dar India Post ya NSI ki site par dekhein.',
      ) },
      { h: 'Aam galtiyan', html: ul([
        'Sirf sabse oonchi dar dekh kar paisa rakhna, bina yeh dekhe ki bank kaunsa hai aur beema seema se upar kitna paisa ek jagah hai.',
        'FD ka byaaj ITR mein na dikhana, kyunki "TDS to kat gaya" ya "TDS kata hi nahi" — dono haalaat mein byaaj dikhana zaroori hai.',
        'RD ki tareekh par khaate mein paisa na rakhna, jisse kisht chhoote aur jurmana lage.',
        'Avadhi poori hone par FD apne-aap nayi avadhi ke liye badh jaati hai (auto-renew) — tab us din ki dar lagti hai, jo pehle se kam bhi ho sakti hai. Maturity ki tareekh yaad rakhein.',
        'Nominee na likhwana. Khaate mein nominee hone se parivaar ko baad mein paisa paane mein aasaani hoti hai.',
      ]) },
      { h: 'Kaunsa chunein — khud se poochhne wale sawaal', html: ul([
        'Kya mere paas abhi ek saath paisa hai? → FD par sochein.',
        'Kya main har mahine thoda bacha sakta hoon, par ek saath nahi? → RD par sochein.',
        'Paisa kis tareekh par chahiye? → avadhi usi hisaab se chunein, taaki beech mein todna na pade.',
        'Kya meri aamdani tax laayak hai? → byaaj par tax ke baad haath mein kitna bachega, yeh dekhein.',
        'Kya saara paisa ek hi bank mein hai? → ₹5 lakh ki beema seema ka dhyaan rakhein.',
      ]) + p(`Apna hisaab yahan dekhein: <a href="${lp('hinglish', '/calculator/fd/')}">FD calculator</a>, <a href="${lp('hinglish', '/calculator/rd/')}">RD calculator</a>. Lambi tax-free bachat ke liye <a href="${lp('hinglish', '/paisa/ppf-vs-fd/')}">PPF ya FD</a> bhi padhein.`) },
    ],
    faq: [
      ['FD aur RD mein mukhya farak kya hai?', 'FD mein poori rakam ek baar mein jama hoti hai, RD mein har mahine tay rakam. Dono ki dar kholte waqt tay hoti hai.'],
      ['RD ki kisht chhoot jaaye to kya hoga?', 'Bank ya post office chhota jurmana le sakta hai aur baar-baar kisht chhootne par khaata band ho sakta hai. Niyam bank ke hisaab se alag hain.'],
      ['Kya RD ke byaaj par bhi TDS katta hai?', 'Haan. Ek bank se saal mein FD aur RD ka kul byaaj ₹50,000 (senior citizen ₹1 lakh) se zyada ho to TDS katta hai.'],
      ['Usi dar par RD mein kam byaaj kyun dikhta hai?', 'Kyunki har kisht alag samay tak jama rehti hai; aakhri kishtein bahut kam samay byaaj kamaati hain. Dar wahi hoti hai.'],
      ['Kya FD beech mein tod sakte hain?', 'Zyadatar FD todi ja sakti hain, par bank byaaj ghata sakta hai. Non-callable FD beech mein nahi tootti.'],
    ],
  },
};

export const PAGES = [PPF_FD, FD_RD];
