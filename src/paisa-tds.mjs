/**
 * /paisa/fd-par-tds/ — written 1 Jan 2027 by the NextGrade team.
 * Facts (checked 1 Jan 2027, see MY-PLANS/traffic/FACTS-PAISA-2027-01-01.md):
 *  - TDS on interest from banks / co-operative banks / post office: none while the year's interest from that payer is
 *    up to ₹50,000, or ₹1 lakh for a senior citizen (60+); raised from ₹40,000 / ₹50,000 from 1 Apr 2025 (Budget 2025).
 *  - Income-tax Act, 2025 (in force for payments from 1 Apr 2026): the same thresholds carry over (interest TDS is now
 *    in section 393(1), earlier 194A); the Income Tax Department said depositors keep the same threshold benefits.
 *    The no-TDS declaration (earlier Form 15G / 15H) was restructured under the new Act — pages say "ask your bank for
 *    the current form" and do not give a new form number.
 *  - Interest is taxable at the slab rate ("income from other sources"); TDS is only an advance; credit shows in
 *    Form 26AS / AIS; interest must be reported in the ITR.
 *  - New tax regime: no tax when total taxable income is up to ₹12 lakh (rebate), same as the site's income-tax pages
 *    (FY 2026-27). Old regime: deduction on interest — up to ₹50,000 of deposit interest for senior citizens (known
 *    earlier as 80TTB) and up to ₹10,000 of savings-account interest for others (earlier 80TTA).
 */
const ul = (items) => `<ul>${items.map((t) => `<li>${t}</li>`).join('')}</ul>`;
const ol = (items) => `<ol>${items.map((t) => `<li>${t}</li>`).join('')}</ol>`;
const p = (...t) => t.map((x) => `<p>${x}</p>`).join('\n');
const tbl = (head, rows) => `<table><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const lp = (l, path) => `${l === 'hi' ? '' : `/${l}`}${path}`;

const LIMITS = {
  hi: tbl(['जमाकर्ता', 'एक बैंक / डाकघर से साल का ब्याज, जिस तक TDS नहीं', '1 अप्रैल 2025 से पहले'], [['60 साल से कम', '₹50,000', '₹40,000'], ['वरिष्ठ नागरिक (60+)', '₹1,00,000', '₹50,000']]),
  en: tbl(['Depositor', 'Yearly interest from one bank / post office with no TDS', 'Before 1 April 2025'], [['Below 60', '₹50,000', '₹40,000'], ['Senior citizen (60+)', '₹1,00,000', '₹50,000']]),
  hinglish: tbl(['Jamakarta', 'Ek bank / post office se saal ka byaaj, jis tak TDS nahi', '1 April 2025 se pehle'], [['60 saal se kam', '₹50,000', '₹40,000'], ['Senior citizen (60+)', '₹1,00,000', '₹50,000']]),
};

export const PAGES = [{
  slug: 'fd-par-tds', emoji: '🧾', updated: '2027-01-01',
  sources: [
    { url: 'https://www.incometaxindia.gov.in/w/section-393-6', name: 'Income Tax Department — Income-tax Act, 2025: section 393 (TDS), declarations' },
    { url: 'https://www.incometaxindia.gov.in/', name: 'Income Tax Department — TDS on interest, Form 26AS / AIS' },
    { url: 'https://www.incometax.gov.in/iec/foportal/', name: 'Income Tax e-filing portal — AIS, Form 26AS and ITR' },
    { url: 'https://www.indiabudget.gov.in/', name: 'Union Budget (indiabudget.gov.in) — Budget 2025-26: TDS threshold on interest raised' },
    { url: 'https://www.dicgc.org.in/FAQs', name: 'DICGC — FAQs on deposit insurance' },
  ],
  hi: {
    title: 'FD के ब्याज पर TDS कब कटता है? सीमा, दर और कैसे रोकें | NextGrade',
    desc: 'FD और RD के ब्याज पर TDS: ₹50,000 / वरिष्ठ नागरिकों के लिए ₹1 लाख की सीमा, PAN का असर, TDS कैसे रुकवाएँ, 26AS/AIS में कैसे देखें और ITR में क्या भरें।',
    h1: '🧾 FD के ब्याज पर TDS — कब कटता है और कैसे रुकवाएँ',
    lead: 'FD का ब्याज आया और उसमें से कुछ रुपये कटे हुए दिखे? यह TDS है। यह कब कटता है, कितना कटता है, आपकी आमदनी टैक्स लायक़ न हो तो इसे कैसे रोकें और कटा हुआ पैसा वापस कैसे मिलता है — नए आयकर क़ानून के साथ आसान भाषा में।',
    card: 'TDS की सीमा, रोकने का तरीक़ा, रिफ़ंड और ITR',
    sections: [
      { h: 'TDS क्या है', html: p(
        'TDS यानी "स्रोत पर टैक्स कटौती"। बैंक आपको ब्याज देते समय उसका एक हिस्सा काटकर सीधे सरकार को जमा कर देता है। यह आपके टैक्स का <b>एडवांस</b> है, आख़िरी टैक्स नहीं।',
        'साल के आख़िर में आपकी पूरी आमदनी पर असली टैक्स बनता है। अगर कटा हुआ TDS असली टैक्स से ज़्यादा है, तो ITR भरकर बाक़ी रक़म रिफ़ंड में वापस मिलती है; कम है, तो बाक़ी टैक्स भरना पड़ता है।',
      ) },
      { h: 'कितने ब्याज पर TDS कटता है', html: p('बैंक, सहकारी बैंक या डाकघर से एक वित्त वर्ष (अप्रैल–मार्च) में मिलने वाला ब्याज नीचे की सीमा तक हो तो TDS नहीं कटता:') + LIMITS.hi + ul([
        'सीमा <b>हर बैंक के लिए अलग</b> गिनी जाती है, और उस बैंक की सभी शाखाओं की FD और RD का ब्याज मिलाकर देखा जाता है।',
        '1 अप्रैल 2026 से नया आयकर अधिनियम, 2025 लागू है। इसमें भी यही सीमाएँ रखी गई हैं — आयकर विभाग ने साफ़ किया है कि जमाकर्ताओं को पहले जैसी ही छूट मिलती रहेगी।',
        'सीमा से ऊपर होने पर TDS आम तौर पर 10% की दर से कटता है। बैंक के पास आपका PAN न हो तो दर ज़्यादा (20%) हो जाती है — इसलिए बैंक खाते में PAN ज़रूर जुड़वाएँ।',
      ]) },
      { h: 'TDS कटना और टैक्स लगना — दो अलग बातें', html: p(
        'बहुत से लोग सोचते हैं कि ₹50,000 से कम ब्याज पर टैक्स नहीं लगता। यह सही नहीं है। सीमा सिर्फ़ <b>TDS काटने</b> की है। FD का पूरा ब्याज आपकी आमदनी में जुड़ता है और आपकी स्लैब के हिसाब से टैक्स लगता है — चाहे TDS कटा हो या नहीं।',
        'उल्टा भी सच है: अगर आपकी कुल आमदनी टैक्स लायक़ नहीं है, तो TDS कटने पर भी आपका टैक्स शून्य है, और ITR भरकर पूरा TDS वापस लिया जा सकता है।',
        '<b>नई टैक्स व्यवस्था</b> में कुल टैक्स लायक़ आमदनी ₹12 लाख तक हो तो छूट (रिबेट) से टैक्स शून्य हो जाता है — ब्याज भी इसी आमदनी में गिना जाता है। <b>पुरानी व्यवस्था</b> में वरिष्ठ नागरिकों को जमा के ब्याज पर ₹50,000 तक की कटौती (पहले 80TTB) और बाक़ी लोगों को बचत खाते के ब्याज पर ₹10,000 तक की कटौती (पहले 80TTA) मिलती है। कौन-सी व्यवस्था आपके लिए ठीक है, इसके लिए देखें: <a href="' + lp('hi', '/income-tax/new-vs-old-regime/') + '">नई या पुरानी टैक्स व्यवस्था</a>।',
      ) },
      { h: 'TDS कैसे रुकवाएँ', html: p('अगर आपकी कुल आमदनी पर टैक्स बनता ही नहीं, तो हर वित्त वर्ष की शुरुआत में (या FD खोलते समय) बैंक को एक <b>घोषणा-पत्र</b> दें कि आपकी आमदनी टैक्स लायक़ नहीं है। पहले यह 60 साल से कम वालों के लिए फ़ॉर्म 15G और वरिष्ठ नागरिकों के लिए फ़ॉर्म 15H कहलाता था। नए आयकर अधिनियम में इस घोषणा का तरीक़ा और फ़ॉर्म बदला गया है, इसलिए <b>बैंक से अभी वाला फ़ॉर्म</b> माँगें — ज़्यादातर बैंक इसे नेट बैंकिंग में भी लेते हैं।') + ul([
        'घोषणा हर वित्त वर्ष में नई देनी होती है, और हर उस बैंक में जहाँ आपकी FD है।',
        'आमदनी टैक्स लायक़ हो तो ग़लत घोषणा न दें — यह नियम के ख़िलाफ़ है और बाद में टैक्स के साथ ब्याज और जुर्माना लग सकता है।',
        'घोषणा देर से दी, तो उससे पहले कटा TDS बैंक वापस नहीं करता; वह ITR से ही मिलेगा।',
      ]) },
      { h: 'कटा हुआ TDS कहाँ दिखता है और वापस कैसे मिलता है', html: ol([
        'आयकर ई-फ़ाइलिंग पोर्टल पर लॉग-इन करें और <b>फ़ॉर्म 26AS</b> और <b>AIS (Annual Information Statement)</b> देखें। हर बैंक का ब्याज और कटा TDS वहाँ दिखता है।',
        'बैंक से TDS सर्टिफ़िकेट भी ले सकते हैं।',
        'ITR में पूरा ब्याज "अन्य स्रोतों से आय" में दिखाएँ और TDS का क्रेडिट लें।',
        'अगर असली टैक्स कटे TDS से कम है, तो बाक़ी रक़म रिफ़ंड के रूप में बैंक खाते में आती है। इसके लिए बैंक खाता पोर्टल पर "pre-validate" होना चाहिए।',
      ]) + p('ध्यान दें: TDS नहीं कटा (ब्याज सीमा से कम था), तब भी ब्याज ITR में दिखाना होता है। AIS में वह ब्याज पहले से दिख सकता है, इसलिए दोनों का मिलान करें।') },
      { h: 'एक उदाहरण', html: p(
        'मान लीजिए 45 साल के रमेश जी की एक बैंक की FD से साल में ₹62,000 ब्याज आया और उनकी बाक़ी आमदनी भी है। ब्याज ₹50,000 से ज़्यादा है, इसलिए बैंक ₹62,000 का 10% यानी <b>₹6,200 TDS</b> काटेगा (PAN दिया है)।',
        'अगर रमेश जी नई व्यवस्था में हैं और उनकी कुल टैक्स लायक़ आमदनी ₹12 लाख से कम है, तो उनका टैक्स शून्य बनेगा और ITR भरने पर ₹6,200 वापस मिलेंगे। अगर आमदनी ज़्यादा है, तो ब्याज पर टैक्स उनकी स्लैब के हिसाब से बनेगा और ₹6,200 उसमें से घट जाएगा।',
        'यही ₹62,000 अगर दो अलग बैंकों में ₹31,000-₹31,000 आता, तो किसी बैंक में TDS नहीं कटता — पर टैक्स का हिसाब वही रहता। इसलिए सिर्फ़ TDS बचाने के लिए पैसा बाँटने से टैक्स नहीं बचता।',
      ) },
      { h: 'वरिष्ठ नागरिकों के लिए ख़ास बातें', html: ul([
        'TDS की सीमा ₹1 लाख साल है (एक बैंक से)।',
        'आमदनी टैक्स लायक़ नहीं, तो बैंक को वरिष्ठ नागरिकों वाली घोषणा दें (पहले फ़ॉर्म 15H)।',
        'पुरानी व्यवस्था में जमा के ब्याज पर ₹50,000 तक की कटौती मिलती है।',
        'कई बैंक वरिष्ठ नागरिकों को FD पर थोड़ी ज़्यादा दर देते हैं — यह बैंक की नीति है, नियम नहीं।',
        'DICGC बीमा हर बैंक में ₹5 लाख तक है; बड़ी रक़म हो तो यह सीमा ध्यान में रखें।',
      ]) },
      { h: 'हमारे कैलकुलेटर और गाइड', html: p(`FD पर कितना ब्याज बनेगा: <a href="${lp('hi', '/calculator/fd/')}">FD कैलकुलेटर</a>; अपनी कुल आमदनी पर टैक्स: <a href="${lp('hi', '/calculator/income-tax/')}">इनकम टैक्स कैलकुलेटर</a>। बचत के विकल्प: <a href="${lp('hi', '/paisa/ppf-vs-fd/')}">PPF या FD</a>, <a href="${lp('hi', '/paisa/fd-vs-rd/')}">FD या RD</a>।`) },
    ],
    faq: [
      ['FD के ब्याज पर TDS कितने से ऊपर कटता है?', 'एक बैंक से साल में ₹50,000 से ज़्यादा ब्याज पर, और वरिष्ठ नागरिकों के लिए ₹1 लाख से ज़्यादा पर। यह सीमा 1 अप्रैल 2025 से है और नए आयकर अधिनियम में भी यही है।'],
      ['क्या ₹50,000 से कम ब्याज टैक्स-फ़्री है?', 'नहीं। सीमा सिर्फ़ TDS की है। पूरा ब्याज आमदनी में जुड़ता है और स्लैब के हिसाब से टैक्स लगता है।'],
      ['TDS कैसे रुकवाएँ?', 'आमदनी टैक्स लायक़ न हो तो हर वित्त वर्ष बैंक को घोषणा-पत्र दें (पहले फ़ॉर्म 15G/15H)। नए क़ानून का मौजूदा फ़ॉर्म बैंक से माँगें।'],
      ['कटा हुआ TDS वापस कैसे मिलेगा?', 'ITR भरें, ब्याज दिखाएँ और TDS का क्रेडिट लें। टैक्स कम बनता है तो बाक़ी रक़म रिफ़ंड में आती है।'],
      ['PAN न देने पर क्या होगा?', 'बैंक ज़्यादा दर (20%) से TDS काट सकता है। बैंक खाते में PAN जुड़वाना ज़रूरी है।'],
    ],
  },
  en: {
    title: 'TDS on FD Interest — When It Is Cut and How to Stop It | NextGrade',
    desc: 'TDS on FD and RD interest: the ₹50,000 / ₹1 lakh (senior citizens) limit, the PAN effect, how to stop TDS, seeing it in 26AS/AIS and what to show in your ITR.',
    h1: '🧾 TDS on FD Interest — When It Is Deducted and How to Stop It',
    lead: 'Your FD interest came in with some rupees cut? That is TDS. When it is deducted, how much, how to stop it if your income is not taxable and how to get the deducted money back — explained with the new Income-tax Act, in plain words.',
    card: 'TDS limit, how to stop it, refunds and the ITR',
    sections: [
      { h: 'What TDS is', html: p(
        'TDS means "tax deducted at source". When the bank pays you interest, it cuts a part and deposits it straight with the Government. It is an <b>advance</b> on your tax, not the final tax.',
        'At the end of the year, the real tax is worked out on your total income. If the TDS cut is more than the real tax, you get the rest back as a refund by filing your ITR; if it is less, you pay the balance.',
      ) },
      { h: 'On how much interest is TDS deducted', html: p('No TDS is deducted while the interest from a bank, co-operative bank or post office in a financial year (April–March) stays within these limits:') + LIMITS.en + ul([
        'The limit is counted <b>separately for each bank</b>, adding up FD and RD interest across all its branches.',
        'The new Income-tax Act, 2025 applies from 1 April 2026. It keeps the same limits — the Income Tax Department has said depositors continue to get the same benefit.',
        'Above the limit, TDS is usually cut at 10%. If the bank does not have your PAN, the rate goes up (20%) — so make sure your PAN is linked to your bank account.',
      ]) },
      { h: 'TDS and tax are two different things', html: p(
        'Many people think interest below ₹50,000 is not taxed. That is wrong. The limit is only for <b>deducting TDS</b>. All FD interest is added to your income and taxed at your slab — whether TDS was cut or not.',
        'The reverse is also true: if your total income is not taxable, your tax is zero even if TDS was cut, and you can get the whole TDS back by filing an ITR.',
        'Under the <b>new tax regime</b>, no tax is payable when total taxable income is up to ₹12 lakh, thanks to the rebate — and interest counts in that income. Under the <b>old regime</b>, senior citizens get a deduction of up to ₹50,000 on deposit interest (earlier 80TTB), and others up to ₹10,000 on savings-account interest (earlier 80TTA). To see which regime suits you, read <a href="' + lp('en', '/income-tax/new-vs-old-regime/') + '">new or old tax regime</a>.',
      ) },
      { h: 'How to stop TDS', html: p('If no tax is payable on your total income, give the bank a <b>declaration</b> at the start of each financial year (or when opening the FD) saying your income is not taxable. It used to be called Form 15G for people below 60 and Form 15H for senior citizens. The new Income-tax Act has changed how this declaration is made and its form, so <b>ask your bank for the current form</b> — most banks accept it in net banking too.') + ul([
        'The declaration must be given afresh every financial year, at every bank where you hold FDs.',
        'If your income is taxable, don’t give a false declaration — it is against the rules and can later bring tax with interest and a penalty.',
        'If you give it late, the bank does not refund TDS already cut; that comes back only through the ITR.',
      ]) },
      { h: 'Where deducted TDS shows and how to get it back', html: ol([
        'Log in to the Income Tax e-filing portal and see <b>Form 26AS</b> and the <b>AIS (Annual Information Statement)</b>. Interest and TDS from every bank appear there.',
        'You can also get a TDS certificate from the bank.',
        'In the ITR, show all interest under "income from other sources" and claim credit for the TDS.',
        'If your real tax is less than the TDS, the balance comes to your bank account as a refund. The account must be "pre-validated" on the portal for this.',
      ]) + p('Note: even when no TDS was cut (interest below the limit), the interest must still be shown in the ITR. It may already appear in your AIS, so match the two.') },
      { h: 'An example', html: p(
        'Say 45-year-old Ramesh earns ₹62,000 interest in a year from FDs in one bank and has other income too. The interest is above ₹50,000, so the bank cuts 10% of ₹62,000, i.e. <b>₹6,200 TDS</b> (PAN given).',
        'If Ramesh is in the new regime and his total taxable income is under ₹12 lakh, his tax is zero and he gets ₹6,200 back on filing his ITR. If his income is higher, the interest is taxed at his slab and the ₹6,200 is set off against it.',
        'If the same ₹62,000 came from two banks, ₹31,000 each, no bank would cut TDS — but his tax would be exactly the same. Splitting money just to avoid TDS does not save tax.',
      ) },
      { h: 'Points for senior citizens', html: ul([
        'The TDS limit is ₹1 lakh a year (from one bank).',
        'If your income is not taxable, give the bank the senior-citizen declaration (earlier Form 15H).',
        'Under the old regime, deposit interest up to ₹50,000 is deductible.',
        'Many banks give senior citizens a slightly higher FD rate — that is the bank’s policy, not a rule.',
        'DICGC insurance is up to ₹5 lakh per bank; keep this limit in mind for large amounts.',
      ]) },
      { h: 'Our calculators and guides', html: p(`Interest on your FD: <a href="${lp('en', '/calculator/fd/')}">FD calculator</a>; tax on your total income: <a href="${lp('en', '/calculator/income-tax/')}">income tax calculator</a>. Saving options: <a href="${lp('en', '/paisa/ppf-vs-fd/')}">PPF or FD</a>, <a href="${lp('en', '/paisa/fd-vs-rd/')}">FD or RD</a>.`) },
    ],
    faq: [
      ['Above how much FD interest is TDS deducted?', 'When interest from one bank exceeds ₹50,000 in a year, or ₹1 lakh for senior citizens. This limit applies from 1 April 2025 and continues under the new Income-tax Act.'],
      ['Is interest below ₹50,000 tax-free?', 'No. The limit is only for TDS. All interest is added to your income and taxed at your slab.'],
      ['How can I stop TDS?', 'If your income is not taxable, give the bank a declaration every financial year (earlier Form 15G/15H). Ask the bank for the current form under the new law.'],
      ['How do I get deducted TDS back?', 'File your ITR, show the interest and claim the TDS credit. If your tax is lower, the balance comes as a refund.'],
      ['What if I don’t give my PAN?', 'The bank may cut TDS at a higher rate (20%). Linking your PAN to your bank account is essential.'],
    ],
  },
  hinglish: {
    title: 'FD ke Byaaj par TDS Kab Katta Hai? Seema aur Kaise Rokein | NextGrade',
    desc: 'FD-RD ke byaaj par TDS: ₹50,000 / senior citizen ₹1 lakh ki seema, PAN ka asar, TDS kaise rukwaayein, 26AS/AIS mein kaise dekhein, ITR mein kya bharein.',
    h1: '🧾 FD ke Byaaj par TDS — Kab Katta Hai aur Kaise Rukwaayein',
    lead: 'FD ka byaaj aaya aur usmein se kuch rupaye kate hue dikhe? Yeh TDS hai. Yeh kab katta hai, kitna katta hai, aapki aamdani tax laayak na ho to ise kaise rokein aur kata hua paisa wapas kaise milta hai — naye income tax kanoon ke saath aasaan bhasha mein.',
    card: 'TDS ki seema, rokne ka tareeka, refund aur ITR',
    sections: [
      { h: 'TDS kya hai', html: p(
        'TDS yaani "srot par tax katauti". Bank aapko byaaj dete waqt uska ek hissa kaat kar seedhe sarkar ko jama kar deta hai. Yeh aapke tax ka <b>advance</b> hai, aakhri tax nahi.',
        'Saal ke aakhir mein aapki poori aamdani par asli tax banta hai. Agar kata hua TDS asli tax se zyada hai, to ITR bhar kar baaki rakam refund mein wapas milti hai; kam hai, to baaki tax bharna padta hai.',
      ) },
      { h: 'Kitne byaaj par TDS katta hai', html: p('Bank, co-operative bank ya post office se ek financial year (April–March) mein milne wala byaaj neeche ki seema tak ho to TDS nahi katta:') + LIMITS.hinglish + ul([
        'Seema <b>har bank ke liye alag</b> gini jaati hai, aur us bank ki sabhi shakhaon ki FD aur RD ka byaaj milakar dekha jaata hai.',
        '1 April 2026 se naya Income-tax Act, 2025 laagu hai. Ismein bhi yahi seemayein rakhi gayi hain — Income Tax Department ne saaf kiya hai ki jamakartaon ko pehle jaisi hi chhoot milti rahegi.',
        'Seema se upar hone par TDS aam taur par 10% ki dar se katta hai. Bank ke paas aapka PAN na ho to dar zyada (20%) ho jaati hai — isliye bank khaate mein PAN zaroor judwaayein.',
      ]) },
      { h: 'TDS katna aur tax lagna — do alag baatein', html: p(
        'Bahut se log sochte hain ki ₹50,000 se kam byaaj par tax nahi lagta. Yeh sahi nahi hai. Seema sirf <b>TDS kaatne</b> ki hai. FD ka poora byaaj aapki aamdani mein judta hai aur aapki slab ke hisaab se tax lagta hai — chahe TDS kata ho ya nahi.',
        'Ulta bhi sach hai: agar aapki kul aamdani tax laayak nahi hai, to TDS katne par bhi aapka tax shoonya hai, aur ITR bhar kar poora TDS wapas liya ja sakta hai.',
        '<b>Nayi tax vyavastha</b> mein kul taxable aamdani ₹12 lakh tak ho to chhoot (rebate) se tax shoonya ho jaata hai — byaaj bhi isi aamdani mein gina jaata hai. <b>Purani vyavastha</b> mein senior citizens ko jama ke byaaj par ₹50,000 tak ki katauti (pehle 80TTB) aur baaki logon ko savings khaate ke byaaj par ₹10,000 tak ki katauti (pehle 80TTA) milti hai. Income tax ka poora hisaab: <a href="' + lp('hinglish', '/calculator/income-tax/') + '">income tax calculator</a>.',
      ) },
      { h: 'TDS kaise rukwaayein', html: p('Agar aapki kul aamdani par tax banta hi nahi, to har financial year ki shuruaat mein (ya FD kholte waqt) bank ko ek <b>ghoshna-patra</b> dein ki aapki aamdani tax laayak nahi hai. Pehle yeh 60 saal se kam walon ke liye Form 15G aur senior citizens ke liye Form 15H kehlaata tha. Naye Income-tax Act mein is ghoshna ka tareeka aur form badla gaya hai, isliye <b>bank se abhi wala form</b> maangein — zyadatar bank ise net banking mein bhi lete hain.') + ul([
        'Ghoshna har financial year mein nayi deni hoti hai, aur har us bank mein jahan aapki FD hai.',
        'Aamdani tax laayak ho to galat ghoshna na dein — yeh niyam ke khilaaf hai aur baad mein tax ke saath byaaj aur jurmana lag sakta hai.',
        'Ghoshna der se di, to usse pehle kata TDS bank wapas nahi karta; woh ITR se hi milega.',
      ]) },
      { h: 'Kata hua TDS kahan dikhta hai aur wapas kaise milta hai', html: ol([
        'Income Tax e-filing portal par login karein aur <b>Form 26AS</b> aur <b>AIS (Annual Information Statement)</b> dekhein. Har bank ka byaaj aur kata TDS wahan dikhta hai.',
        'Bank se TDS certificate bhi le sakte hain.',
        'ITR mein poora byaaj "anya sroton se aay" mein dikhaayein aur TDS ka credit lein.',
        'Agar asli tax kate TDS se kam hai, to baaki rakam refund ke roop mein bank khaate mein aati hai. Iske liye bank khaata portal par "pre-validate" hona chahiye.',
      ]) + p('Dhyaan dein: TDS nahi kata (byaaj seema se kam tha), tab bhi byaaj ITR mein dikhana hota hai. AIS mein woh byaaj pehle se dikh sakta hai, isliye dono ka milaan karein.') },
      { h: 'Ek udaharan', html: p(
        'Maan lijiye 45 saal ke Ramesh ji ki ek bank ki FD se saal mein ₹62,000 byaaj aaya aur unki baaki aamdani bhi hai. Byaaj ₹50,000 se zyada hai, isliye bank ₹62,000 ka 10% yaani <b>₹6,200 TDS</b> kaatega (PAN diya hai).',
        'Agar Ramesh ji nayi vyavastha mein hain aur unki kul taxable aamdani ₹12 lakh se kam hai, to unka tax shoonya banega aur ITR bharne par ₹6,200 wapas milenge. Agar aamdani zyada hai, to byaaj par tax unki slab ke hisaab se banega aur ₹6,200 usmein se ghat jaayega.',
        'Yahi ₹62,000 agar do alag bankon mein ₹31,000-₹31,000 aata, to kisi bank mein TDS nahi katta — par tax ka hisaab wahi rehta. Isliye sirf TDS bachane ke liye paisa baantne se tax nahi bachta.',
      ) },
      { h: 'Senior citizens ke liye khaas baatein', html: ul([
        'TDS ki seema ₹1 lakh saal hai (ek bank se).',
        'Aamdani tax laayak nahi, to bank ko senior citizens wali ghoshna dein (pehle Form 15H).',
        'Purani vyavastha mein jama ke byaaj par ₹50,000 tak ki katauti milti hai.',
        'Kai bank senior citizens ko FD par thodi zyada dar dete hain — yeh bank ki neeti hai, niyam nahi.',
        'DICGC beema har bank mein ₹5 lakh tak hai; badi rakam ho to yeh seema dhyaan mein rakhein.',
      ]) },
      { h: 'Hamare calculator aur guide', html: p(`FD par kitna byaaj banega: <a href="${lp('hinglish', '/calculator/fd/')}">FD calculator</a>; apni kul aamdani par tax: <a href="${lp('hinglish', '/calculator/income-tax/')}">income tax calculator</a>. Bachat ke vikalp: <a href="${lp('hinglish', '/paisa/ppf-vs-fd/')}">PPF ya FD</a>, <a href="${lp('hinglish', '/paisa/fd-vs-rd/')}">FD ya RD</a>.`) },
    ],
    faq: [
      ['FD ke byaaj par TDS kitne se upar katta hai?', 'Ek bank se saal mein ₹50,000 se zyada byaaj par, aur senior citizens ke liye ₹1 lakh se zyada par. Yeh seema 1 April 2025 se hai aur naye Income-tax Act mein bhi yahi hai.'],
      ['Kya ₹50,000 se kam byaaj tax-free hai?', 'Nahi. Seema sirf TDS ki hai. Poora byaaj aamdani mein judta hai aur slab ke hisaab se tax lagta hai.'],
      ['TDS kaise rukwaayein?', 'Aamdani tax laayak na ho to har financial year bank ko ghoshna-patra dein (pehle Form 15G/15H). Naye kanoon ka maujooda form bank se maangein.'],
      ['Kata hua TDS wapas kaise milega?', 'ITR bharein, byaaj dikhaayein aur TDS ka credit lein. Tax kam banta hai to baaki rakam refund mein aati hai.'],
      ['PAN na dene par kya hoga?', 'Bank zyada dar (20%) se TDS kaat sakta hai. Bank khaate mein PAN judwaana zaroori hai.'],
    ],
  },
}];
