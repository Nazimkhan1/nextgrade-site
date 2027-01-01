/**
 * /paisa/emi-kaise-calculate-hota-hai/ — written 1 Jan 2027 by the NextGrade team.
 * Facts (checked 1 Jan 2027, see MY-PLANS/traffic/FACTS-PAISA-2027-01-01.md):
 *  - Reducing-balance EMI = P·r·(1+r)^n / ((1+r)^n − 1), r = yearly rate / 12 / 100.
 *  - Worked example computed with node on 1 Jan 2027: ₹10,00,000 at 9% for 20 years (240 months) → EMI ₹8,997;
 *    total paid ₹21,59,342, interest ₹11,59,342; month 1: interest ₹7,500 + principal ₹1,497; month 120: ₹5,354 +
 *    ₹3,643 (balance after ₹7,10,259); month 240: ₹67 + ₹8,930; year 1: interest ₹89,240, principal ₹18,727.
 *    Prepaying ₹1,00,000 after the 12th EMI and keeping the EMI: loan ends after 190 EMIs (50 fewer), interest saved
 *    about ₹3,53,990.
 *  - RBI (Pre-payment Charges on Loans) Directions, 2025: no pre-payment charge on floating-rate loans to individuals
 *    for non-business purposes (and on business floating-rate loans to individuals / MSEs with listed lenders), for
 *    loans sanctioned or renewed on or after 1 Jan 2026; earlier RBI instructions already barred foreclosure charges
 *    on floating-rate term loans to individuals. Fixed-rate loans may carry a charge, which must be stated upfront.
 */
const ul = (items) => `<ul>${items.map((t) => `<li>${t}</li>`).join('')}</ul>`;
const ol = (items) => `<ol>${items.map((t) => `<li>${t}</li>`).join('')}</ol>`;
const p = (...t) => t.map((x) => `<p>${x}</p>`).join('\n');
const tbl = (head, rows) => `<table><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const lp = (l, path) => `${l === 'hi' ? '' : `/${l}`}${path}`;
const F = '<p style="font-size:18px;text-align:center"><b>EMI = P × r × (1 + r)<sup>n</sup> ÷ [(1 + r)<sup>n</sup> − 1]</b></p>';

const SPLIT = {
  hi: tbl(['कौन-सी EMI', 'ब्याज', 'मूलधन में', 'उसके बाद बाक़ी लोन'], [['पहली (महीना 1)', '₹7,500', '₹1,497', '₹9,98,503'], ['बारहवीं (महीना 12)', '₹7,372', '₹1,626', '₹9,81,273'], ['120वीं (10 साल पूरे)', '₹5,354', '₹3,643', '₹7,10,259'], ['आख़िरी (महीना 240)', '₹67', '₹8,930', '₹0']]),
  en: tbl(['Which EMI', 'Interest', 'Principal', 'Loan left after it'], [['1st (month 1)', '₹7,500', '₹1,497', '₹9,98,503'], ['12th (month 12)', '₹7,372', '₹1,626', '₹9,81,273'], ['120th (10 years done)', '₹5,354', '₹3,643', '₹7,10,259'], ['Last (month 240)', '₹67', '₹8,930', '₹0']]),
  hinglish: tbl(['Kaunsi EMI', 'Byaaj', 'Mooldhan mein', 'Uske baad baaki loan'], [['Pehli (mahina 1)', '₹7,500', '₹1,497', '₹9,98,503'], ['Baarahvi (mahina 12)', '₹7,372', '₹1,626', '₹9,81,273'], ['120vi (10 saal poore)', '₹5,354', '₹3,643', '₹7,10,259'], ['Aakhri (mahina 240)', '₹67', '₹8,930', '₹0']]),
};

export const PAGES = [{
  slug: 'emi-kaise-calculate-hota-hai', emoji: '🧮', updated: '2027-01-01',
  sources: [
    { url: 'https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12878', name: 'RBI — Reserve Bank of India (Pre-payment Charges on Loans) Directions, 2025' },
    { url: 'https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12878', name: 'RBI — Notification: pre-payment charges on loans (applies from 1 Jan 2026)' },
    { url: 'https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12529&Mode=0', name: 'RBI — Reset of floating interest rate on EMI-based personal loans (Aug 2023, amended 2025)' },
    { url: 'https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12663&Mode=0', name: 'RBI — Key Fact Statement (KFS) for loans and advances, with APR (Apr 2024)' },
    { url: 'https://cms.rbi.org.in/', name: 'RBI — Complaint Management System (RBI Ombudsman)' },
  ],
  hi: {
    title: 'EMI कैसे कैलकुलेट होती है? फ़ॉर्मूला, उदाहरण, प्रीपेमेंट | NextGrade',
    desc: 'EMI का फ़ॉर्मूला आसान भाषा में, ₹10 लाख के लोन का पूरा हिसाब, हर EMI में ब्याज और मूलधन कैसे बदलता है, प्रीपेमेंट से कितनी बचत और RBI का नियम।',
    h1: '🧮 EMI कैसे कैलकुलेट होती है — फ़ॉर्मूला और पूरा हिसाब',
    lead: 'होम लोन, कार लोन या पर्सनल लोन — हर महीने की किस्त (EMI) एक ही फ़ॉर्मूले से बनती है। यह फ़ॉर्मूला, एक पूरा उदाहरण, शुरू में ज़्यादा ब्याज क्यों जाता है और बीच में कुछ रक़म जमा करने (प्रीपेमेंट) से कितना बचता है — सब यहाँ गिनकर समझाया है।',
    card: 'फ़ॉर्मूला, ₹10 लाख का पूरा हिसाब, प्रीपेमेंट से बचत',
    sections: [
      { h: 'EMI क्या है', html: p(
        'EMI (Equated Monthly Instalment) वह बराबर रक़म है जो लोन ख़त्म होने तक हर महीने देनी होती है। हर EMI के दो हिस्से होते हैं: <b>ब्याज</b> (उस महीने बाक़ी लोन पर) और <b>मूलधन</b> (जो लोन घटाता है)। EMI वही रहती है, पर इन दोनों हिस्सों का अनुपात हर महीने बदलता है।',
        'भारत में ज़्यादातर लोन "घटते बैलेंस" (reducing balance) पर चलते हैं — यानी ब्याज हर महीने सिर्फ़ उतने लोन पर लगता है जितना अभी बाक़ी है, शुरू की पूरी रक़म पर नहीं।',
      ) },
      { h: 'फ़ॉर्मूला', html: F + ul([
        '<b>P</b> = लोन की रक़म (मूलधन)',
        '<b>r</b> = महीने की ब्याज दर = सालाना दर ÷ 12 ÷ 100 (जैसे 9% सालाना → 0.0075)',
        '<b>n</b> = कुल महीने (जैसे 20 साल → 240)',
      ]) + p('यह फ़ॉर्मूला ऐसी EMI निकालता है कि आख़िरी किस्त पर लोन ठीक शून्य हो जाए। कैलकुलेटर और बैंक यही गणित करते हैं; असली EMI में कुछ रुपये का फ़र्क़ बैंक के दिन गिनने के तरीक़े या पहली किस्त की तारीख़ से आ सकता है।') },
      { h: 'पूरा उदाहरण: ₹10 लाख, 9%, 20 साल', html: ol([
        'P = ₹10,00,000; r = 9 ÷ 12 ÷ 100 = 0.0075; n = 240',
        '(1 + r)<sup>n</sup> = 1.0075<sup>240</sup> ≈ 6.009',
        'EMI = 10,00,000 × 0.0075 × 6.009 ÷ (6.009 − 1) ≈ <b>₹8,997</b>',
      ]) + ul([
        '20 साल में कुल भुगतान: 240 × ₹8,997 ≈ <b>₹21,59,342</b>',
        'इसमें ब्याज: लगभग <b>₹11,59,342</b> — यानी लिए गए लोन से भी ज़्यादा',
      ]) },
      { h: 'शुरू में ज़्यादा ब्याज क्यों जाता है', html: p('पहले महीने पूरा ₹10 लाख बाक़ी है, इसलिए ब्याज भी सबसे ज़्यादा है। जैसे-जैसे लोन घटता है, ब्याज का हिस्सा घटता है और मूलधन का हिस्सा बढ़ता है:') + SPLIT.hi + p('पहले साल की 12 EMI में कुल लगभग ₹89,240 ब्याज में जाता है और सिर्फ़ ₹18,727 लोन घटाता है। 10 साल बाद भी लगभग ₹7.1 लाख लोन बाक़ी रहता है। यही वजह है कि लंबे लोन में शुरुआती सालों में प्रीपेमेंट का असर सबसे ज़्यादा होता है।') },
      { h: 'प्रीपेमेंट से कितना बचता है', html: p('उसी लोन में मान लीजिए 12वीं EMI के बाद आपने एक बार <b>₹1,00,000</b> अलग से जमा किए और EMI पहले जितनी ही रखी:') + ul([
        'लोन 240 की जगह लगभग <b>190 EMI</b> में ख़त्म — यानी लगभग 50 किस्तें (4 साल 2 महीने) कम',
        'कुल ब्याज में लगभग <b>₹3.54 लाख</b> की बचत',
      ]) + p(
        'प्रीपेमेंट के बाद बैंक आम तौर पर दो विकल्प देता है: EMI वही रखकर अवधि घटाना, या अवधि वही रखकर EMI घटाना। ब्याज की बचत पहले विकल्प में ज़्यादा होती है; दूसरा विकल्प महीने का बोझ कम करता है। कौन-सा ठीक है, यह आपकी महीने की आमदनी और ज़रूरत पर निर्भर है।',
        'प्रीपेमेंट से पहले यह भी देखें कि इमरजेंसी के लिए पैसा बचा रहे — सारी बचत लोन में डाल देने से अचानक ज़रूरत पर दिक़्क़त हो सकती है।',
      ) },
      { h: 'प्रीपेमेंट चार्ज पर RBI का नियम', html: p(
        'RBI के नियमों के अनुसार <b>फ़्लोटिंग रेट</b> वाले लोन पर, जो किसी व्यक्ति ने निजी (गैर-व्यापारिक) काम के लिए लिया हो, बैंक और NBFC प्रीपेमेंट या फ़ोरक्लोज़र चार्ज नहीं ले सकते। RBI के नए निर्देश (Pre-payment Charges on Loans Directions, 2025) 1 जनवरी 2026 या उसके बाद मंज़ूर या रिन्यू हुए लोन पर लागू हैं, और उनमें व्यक्तियों व छोटे उद्यमों के कुछ व्यापारिक फ़्लोटिंग रेट लोन भी शामिल हैं।',
        '<b>फ़िक्स्ड रेट</b> वाले लोन पर चार्ज लग सकता है, पर वह पहले से लोन के काग़ज़ (sanction letter, agreement) में साफ़ लिखा होना चाहिए। कोई ऐसा चार्ज लगे जो नियम के ख़िलाफ़ लगे, तो पहले बैंक में शिकायत करें और 30 दिन में हल न मिले तो RBI की शिकायत साइट (cms.rbi.org.in) पर जाएँ।',
      ) },
      { h: 'फ़्लैट रेट और घटते बैलेंस का फ़र्क़', html: p(
        'कुछ दुकानों, छोटे फ़ाइनेंस या उपभोक्ता लोन में ब्याज "फ़्लैट रेट" पर बताया जाता है। फ़्लैट रेट में ब्याज पूरी अवधि में शुरू की पूरी रक़म पर गिना जाता है, भले ही हर महीने लोन घट रहा हो। इसलिए वही लिखी हुई दर असल में बहुत महँगी पड़ती है।',
        'उदाहरण: ₹1,00,000 का लोन, 2 साल। <b>10% फ़्लैट</b> पर ब्याज = 1,00,000 × 10% × 2 = ₹20,000, EMI = ₹5,000। <b>10% घटते बैलेंस</b> पर EMI लगभग ₹4,614 और कुल ब्याज लगभग ₹10,748 — लगभग आधा। ₹5,000 वाली EMI असल में लगभग <b>18% घटते बैलेंस</b> की दर के बराबर है।',
        'इसलिए लोन के काग़ज़ में देखें कि दर फ़्लैट है या घटते बैलेंस पर, और सालाना प्रतिशत दर (APR / कुल लागत) पूछें। RBI ने बैंकों और NBFC को लोन लेने वालों को Key Fact Statement (KFS) देने को कहा है, जिसमें कुल लागत लिखी होती है।',
      ) },
      { h: 'फ़्लोटिंग रेट बढ़े तो EMI का क्या होता है', html: p(
        'फ़्लोटिंग रेट वाले लोन की दर किसी बेंचमार्क (जैसे RBI का रेपो रेट या बैंक की अपनी बेंचमार्क दर) से जुड़ी होती है। बेंचमार्क बढ़े तो आपकी दर भी बढ़ती है। ज़्यादातर बैंक तब EMI वही रखकर अवधि बढ़ा देते हैं।',
        'उदाहरण: ऊपर वाला ₹10 लाख, 9% का लोन, पहले साल के बाद दर 9.5% हो जाए। EMI ₹8,997 ही रहे तो लोन 240 की जगह लगभग <b>265 महीने</b> चलेगा (लगभग 2 साल ज़्यादा)। बची 228 महीने की अवधि वही रखनी हो तो EMI लगभग <b>₹9,311</b> हो जाएगी।',
        'RBI के 2023 के निर्देश के अनुसार दर बदलने पर बैंक को आपको बताना होता है, और आप चुन सकते हैं कि EMI बढ़ाएँ, अवधि बढ़ाएँ या दोनों, या लोन का कुछ हिस्सा/पूरा लोन चुका दें। अवधि इतनी नहीं बढ़ाई जा सकती कि EMI ब्याज से भी कम रह जाए। फ़िक्स्ड रेट पर जाने का विकल्प बैंक अपनी नीति से देता है, और उस पर चार्ज लग सकता है।',
      ) },
      { h: 'EMI कम रखने के आसान तरीक़े', html: ul([
        '<b>डाउन पेमेंट ज़्यादा:</b> जितना कम लोन, उतनी कम EMI और उससे भी कम कुल ब्याज।',
        '<b>दर की तुलना:</b> 0.5% दर का फ़र्क़ भी 20 साल में बड़ी रक़म बनता है। कई बैंकों से दर और फ़ीस दोनों पूछें।',
        '<b>अवधि सोचकर:</b> लंबी अवधि से EMI घटती है पर कुल ब्याज बहुत बढ़ता है। उतनी अवधि चुनें जितनी EMI आराम से भर सकें।',
        '<b>EMI आमदनी का हिस्सा:</b> सभी EMI मिलाकर महीने की आमदनी का बड़ा हिस्सा न खा जाएँ — घर ख़र्च और बचत के लिए जगह रहे।',
        '<b>समय पर भरें:</b> देरी से जुर्माना लगता है और <a href="' + lp('hi', '/paisa/cibil-score/') + '">CIBIL स्कोर</a> पर असर पड़ता है।',
      ]) },
      { h: 'अपना हिसाब लगाएँ', html: p(`अपनी रक़म, दर और अवधि डालकर देखें: <a href="${lp('hi', '/calculator/emi/')}">EMI कैलकुलेटर</a>, प्रीपेमेंट का असर: <a href="${lp('hi', '/calculator/loan-prepayment/')}">लोन प्रीपेमेंट कैलकुलेटर</a>, और आमदनी पर कितना लोन: <a href="${lp('hi', '/calculator/loan-eligibility/')}">लोन पात्रता कैलकुलेटर</a>। हर रक़म की तैयार टेबल: <a href="${lp('hi', '/loan-emi/')}">लोन EMI टेबल</a>।`) },
    ],
    faq: [
      ['EMI निकालने का फ़ॉर्मूला क्या है?', 'EMI = P × r × (1 + r)^n ÷ [(1 + r)^n − 1], जहाँ P लोन की रक़म, r महीने की दर (सालाना दर ÷ 12 ÷ 100) और n कुल महीने हैं।'],
      ['₹10 लाख के लोन की EMI 9% पर 20 साल के लिए कितनी होगी?', 'लगभग ₹8,997 महीना। 20 साल में कुल लगभग ₹21.59 लाख जाएँगे, जिसमें लगभग ₹11.59 लाख ब्याज है।'],
      ['शुरुआती EMI में ज़्यादातर ब्याज क्यों जाता है?', 'क्योंकि ब्याज बाक़ी लोन पर लगता है, और शुरू में लोन सबसे ज़्यादा होता है। जैसे-जैसे लोन घटता है, मूलधन का हिस्सा बढ़ता है।'],
      ['क्या होम लोन जल्दी चुकाने पर चार्ज लगता है?', 'फ़्लोटिंग रेट पर किसी व्यक्ति के निजी लोन पर RBI के नियम से प्रीपेमेंट चार्ज नहीं लगता। फ़िक्स्ड रेट लोन पर लग सकता है, जो लोन के काग़ज़ में लिखा होना चाहिए।'],
      ['प्रीपेमेंट के बाद EMI घटाएँ या अवधि?', 'EMI वही रखकर अवधि घटाने से ब्याज ज़्यादा बचता है; EMI घटाने से महीने का बोझ कम होता है। अपनी आमदनी देखकर चुनें।'],
    ],
  },
  en: {
    title: 'How Is EMI Calculated? Formula, Example and Prepayment | NextGrade',
    desc: 'The EMI formula in plain words, a full ₹10 lakh loan example, how interest and principal change in each EMI, what prepayment saves and the RBI rule.',
    h1: '🧮 How EMI Is Calculated — Formula and Full Example',
    lead: 'Home loan, car loan or personal loan — every monthly instalment (EMI) comes from the same formula. Here is the formula, one full worked example, why so much interest goes at the start and how much a part-payment (prepayment) saves — all worked out step by step.',
    card: 'Formula, a full ₹10 lakh example, savings from prepayment',
    sections: [
      { h: 'What an EMI is', html: p(
        'An EMI (Equated Monthly Instalment) is the equal amount you pay every month until the loan ends. Each EMI has two parts: <b>interest</b> (on the loan still outstanding that month) and <b>principal</b> (which reduces the loan). The EMI stays the same, but the split between the two changes every month.',
        'Most loans in India run on a "reducing balance" — interest each month is charged only on the loan still outstanding, not on the original amount.',
      ) },
      { h: 'The formula', html: F + ul([
        '<b>P</b> = loan amount (principal)',
        '<b>r</b> = monthly interest rate = yearly rate ÷ 12 ÷ 100 (9% a year → 0.0075)',
        '<b>n</b> = number of months (20 years → 240)',
      ]) + p('The formula gives the EMI that brings the loan to exactly zero with the last instalment. Calculators and banks use the same maths; a difference of a few rupees in the real EMI can come from how the bank counts days or from the first EMI date.') },
      { h: 'Full example: ₹10 lakh, 9%, 20 years', html: ol([
        'P = ₹10,00,000; r = 9 ÷ 12 ÷ 100 = 0.0075; n = 240',
        '(1 + r)<sup>n</sup> = 1.0075<sup>240</sup> ≈ 6.009',
        'EMI = 10,00,000 × 0.0075 × 6.009 ÷ (6.009 − 1) ≈ <b>₹8,997</b>',
      ]) + ul([
        'Total paid over 20 years: 240 × ₹8,997 ≈ <b>₹21,59,342</b>',
        'Of this, interest: about <b>₹11,59,342</b> — more than the loan itself',
      ]) },
      { h: 'Why so much interest goes at the start', html: p('In the first month the full ₹10 lakh is outstanding, so the interest is at its highest. As the loan shrinks, the interest part falls and the principal part rises:') + SPLIT.en + p('In the first year’s 12 EMIs about ₹89,240 goes to interest and only ₹18,727 reduces the loan. Even after 10 years, about ₹7.1 lakh is still outstanding. That is why prepayment has the biggest effect in the early years of a long loan.') },
      { h: 'How much prepayment saves', html: p('Take the same loan and suppose that after the 12th EMI you pay an extra <b>₹1,00,000</b> once, keeping the EMI unchanged:') + ul([
        'The loan ends in about <b>190 EMIs</b> instead of 240 — about 50 instalments (4 years 2 months) fewer',
        'Total interest falls by about <b>₹3.54 lakh</b>',
      ]) + p(
        'After a prepayment, banks usually offer two choices: keep the EMI and cut the term, or keep the term and cut the EMI. You save more interest with the first; the second lowers the monthly burden. Which suits you depends on your monthly income and needs.',
        'Before prepaying, make sure you still have money for emergencies — putting all your savings into the loan can leave you stuck when something sudden comes up.',
      ) },
      { h: 'The RBI rule on prepayment charges', html: p(
        'Under RBI rules, banks and NBFCs cannot charge a prepayment or foreclosure fee on a <b>floating-rate</b> loan taken by an individual for a personal (non-business) purpose. RBI’s newer directions (Pre-payment Charges on Loans Directions, 2025) apply to loans sanctioned or renewed on or after 1 January 2026, and also cover some floating-rate business loans to individuals and small enterprises.',
        'A <b>fixed-rate</b> loan may carry a charge, but it must be clearly stated upfront in the loan papers (sanction letter, agreement). If a charge seems against the rules, complain to the bank first and, if it is not resolved in 30 days, go to the RBI complaint site (cms.rbi.org.in).',
      ) },
      { h: 'Flat rate versus reducing balance', html: p(
        'Some shops, small finance lenders and consumer loans quote interest at a "flat rate". With a flat rate, interest is charged on the full original amount for the whole term, even though the loan falls every month. So the same quoted rate actually costs much more.',
        'Example: a ₹1,00,000 loan for 2 years. At <b>10% flat</b>, interest = 1,00,000 × 10% × 2 = ₹20,000 and the EMI is ₹5,000. At <b>10% reducing balance</b>, the EMI is about ₹4,614 and total interest about ₹10,748 — roughly half. The ₹5,000 EMI is in fact equal to about <b>18% on a reducing balance</b>.',
        'So check in the loan papers whether the rate is flat or reducing, and ask for the annual percentage rate (APR / all-in cost). RBI has told banks and NBFCs to give borrowers a Key Fact Statement (KFS) that shows the total cost.',
      ) },
      { h: 'What happens to the EMI when a floating rate rises', html: p(
        'A floating-rate loan is linked to a benchmark (such as the RBI repo rate or the bank’s own benchmark rate). When the benchmark rises, your rate rises too. Most banks then keep the EMI and stretch the term.',
        'Example: the same ₹10 lakh loan at 9%, with the rate going up to 9.5% after the first year. If the EMI stays at ₹8,997, the loan runs about <b>265 months</b> instead of 240 (about 2 years more). To keep the remaining 228 months, the EMI would become about <b>₹9,311</b>.',
        'Under RBI’s 2023 directions, the bank must inform you when the rate is reset, and you can choose to raise the EMI, extend the term or both, or to prepay part or all of the loan. The term cannot be stretched so far that the EMI no longer covers the interest. A switch to a fixed rate is offered at the bank’s discretion and may carry a charge.',
      ) },
      { h: 'Simple ways to keep the EMI down', html: ul([
        '<b>Bigger down payment:</b> the smaller the loan, the smaller the EMI and the total interest.',
        '<b>Compare rates:</b> even a 0.5% difference adds up to a large amount over 20 years. Ask several lenders about both rate and fees.',
        '<b>Choose the term with care:</b> a longer term lowers the EMI but raises the total interest a lot. Pick a term whose EMI you can pay comfortably.',
        '<b>EMI as a share of income:</b> all your EMIs together should not eat a large part of your monthly income — leave room for household costs and saving.',
        '<b>Pay on time:</b> delays bring penalties and hurt your <a href="' + lp('en', '/paisa/cibil-score/') + '">CIBIL score</a>.',
      ]) },
      { h: 'Work out your own numbers', html: p(`Enter your amount, rate and term: <a href="${lp('en', '/calculator/emi/')}">EMI calculator</a>; the effect of a part-payment: <a href="${lp('en', '/calculator/loan-prepayment/')}">loan prepayment calculator</a>; and how much you can borrow on your income: <a href="${lp('en', '/calculator/loan-eligibility/')}">loan eligibility calculator</a>. Ready tables for every amount: <a href="${lp('en', '/loan-emi/')}">loan EMI tables</a>.`) },
    ],
    faq: [
      ['What is the formula for EMI?', 'EMI = P × r × (1 + r)^n ÷ [(1 + r)^n − 1], where P is the loan amount, r the monthly rate (yearly rate ÷ 12 ÷ 100) and n the number of months.'],
      ['What is the EMI on a ₹10 lakh loan at 9% for 20 years?', 'About ₹8,997 a month. Over 20 years you pay about ₹21.59 lakh in total, of which about ₹11.59 lakh is interest.'],
      ['Why does most of the early EMI go to interest?', 'Because interest is charged on the outstanding loan, which is largest at the start. As the loan shrinks, the principal part grows.'],
      ['Is there a charge for repaying a home loan early?', 'On a floating-rate loan taken by an individual for personal use, RBI rules bar prepayment charges. A fixed-rate loan may have one, which must be written in the loan papers.'],
      ['After prepaying, should I cut the EMI or the term?', 'Keeping the EMI and cutting the term saves more interest; cutting the EMI lowers the monthly burden. Choose by your income.'],
    ],
  },
  hinglish: {
    title: 'EMI Kaise Calculate Hoti Hai? Formula, Example, Prepayment | NextGrade',
    desc: 'EMI ka formula aasaan bhasha mein, ₹10 lakh ke loan ka poora hisaab, har EMI mein byaaj aur mooldhan kaise badalta hai, prepayment se bachat aur RBI ka niyam.',
    h1: '🧮 EMI Kaise Calculate Hoti Hai — Formula aur Poora Hisaab',
    lead: 'Home loan, car loan ya personal loan — har mahine ki kisht (EMI) ek hi formula se banti hai. Yeh formula, ek poora udaharan, shuru mein zyada byaaj kyun jaata hai aur beech mein kuch rakam jama karne (prepayment) se kitna bachta hai — sab yahan gin kar samjhaya hai.',
    card: 'Formula, ₹10 lakh ka poora hisaab, prepayment se bachat',
    sections: [
      { h: 'EMI kya hai', html: p(
        'EMI (Equated Monthly Instalment) woh barabar rakam hai jo loan khatam hone tak har mahine deni hoti hai. Har EMI ke do hisse hote hain: <b>byaaj</b> (us mahine baaki loan par) aur <b>mooldhan</b> (jo loan ghatata hai). EMI wahi rehti hai, par in dono hisson ka anupaat har mahine badalta hai.',
        'Bharat mein zyadatar loan "ghatte balance" (reducing balance) par chalte hain — yaani byaaj har mahine sirf utne loan par lagta hai jitna abhi baaki hai, shuru ki poori rakam par nahi.',
      ) },
      { h: 'Formula', html: F + ul([
        '<b>P</b> = loan ki rakam (mooldhan)',
        '<b>r</b> = mahine ki byaaj dar = saalana dar ÷ 12 ÷ 100 (jaise 9% saalana → 0.0075)',
        '<b>n</b> = kul mahine (jaise 20 saal → 240)',
      ]) + p('Yeh formula aisi EMI nikaalta hai ki aakhri kisht par loan theek shoonya ho jaaye. Calculator aur bank yahi ganit karte hain; asli EMI mein kuch rupaye ka farak bank ke din ginne ke tareeke ya pehli kisht ki tareekh se aa sakta hai.') },
      { h: 'Poora udaharan: ₹10 lakh, 9%, 20 saal', html: ol([
        'P = ₹10,00,000; r = 9 ÷ 12 ÷ 100 = 0.0075; n = 240',
        '(1 + r)<sup>n</sup> = 1.0075<sup>240</sup> ≈ 6.009',
        'EMI = 10,00,000 × 0.0075 × 6.009 ÷ (6.009 − 1) ≈ <b>₹8,997</b>',
      ]) + ul([
        '20 saal mein kul bhugtaan: 240 × ₹8,997 ≈ <b>₹21,59,342</b>',
        'Ismein byaaj: lagbhag <b>₹11,59,342</b> — yaani liye gaye loan se bhi zyada',
      ]) },
      { h: 'Shuru mein zyada byaaj kyun jaata hai', html: p('Pehle mahine poora ₹10 lakh baaki hai, isliye byaaj bhi sabse zyada hai. Jaise-jaise loan ghatta hai, byaaj ka hissa ghatta hai aur mooldhan ka hissa badhta hai:') + SPLIT.hinglish + p('Pehle saal ki 12 EMI mein kul lagbhag ₹89,240 byaaj mein jaata hai aur sirf ₹18,727 loan ghatata hai. 10 saal baad bhi lagbhag ₹7.1 lakh loan baaki rehta hai. Yahi wajah hai ki lambe loan mein shuruaati saalon mein prepayment ka asar sabse zyada hota hai.') },
      { h: 'Prepayment se kitna bachta hai', html: p('Usi loan mein maan lijiye 12vi EMI ke baad aapne ek baar <b>₹1,00,000</b> alag se jama kiye aur EMI pehle jitni hi rakhi:') + ul([
        'Loan 240 ki jagah lagbhag <b>190 EMI</b> mein khatam — yaani lagbhag 50 kishtein (4 saal 2 mahine) kam',
        'Kul byaaj mein lagbhag <b>₹3.54 lakh</b> ki bachat',
      ]) + p(
        'Prepayment ke baad bank aam taur par do vikalp deta hai: EMI wahi rakh kar avadhi ghatana, ya avadhi wahi rakh kar EMI ghatana. Byaaj ki bachat pehle vikalp mein zyada hoti hai; doosra vikalp mahine ka bojh kam karta hai. Kaunsa theek hai, yeh aapki mahine ki aamdani aur zaroorat par nirbhar hai.',
        'Prepayment se pehle yeh bhi dekhein ki emergency ke liye paisa bacha rahe — saari bachat loan mein daal dene se achanak zaroorat par dikkat ho sakti hai.',
      ) },
      { h: 'Prepayment charge par RBI ka niyam', html: p(
        'RBI ke niyamon ke anusaar <b>floating rate</b> wale loan par, jo kisi vyakti ne niji (gair-vyaapaarik) kaam ke liye liya ho, bank aur NBFC prepayment ya foreclosure charge nahi le sakte. RBI ke naye nirdesh (Pre-payment Charges on Loans Directions, 2025) 1 January 2026 ya uske baad manzoor ya renew hue loan par laagu hain, aur unmein vyaktiyon va chhote udyamon ke kuch vyaapaarik floating rate loan bhi shaamil hain.',
        '<b>Fixed rate</b> wale loan par charge lag sakta hai, par woh pehle se loan ke kaagaz (sanction letter, agreement) mein saaf likha hona chahiye. Koi aisa charge lage jo niyam ke khilaaf lage, to pehle bank mein shikayat karein aur 30 din mein hal na mile to RBI ki shikayat site (cms.rbi.org.in) par jaayein.',
      ) },
      { h: 'Flat rate aur ghatte balance ka farak', html: p(
        'Kuch dukaanon, chhote finance ya consumer loan mein byaaj "flat rate" par bataya jaata hai. Flat rate mein byaaj poori avadhi mein shuru ki poori rakam par gina jaata hai, bhale hi har mahine loan ghat raha ho. Isliye wahi likhi hui dar asal mein bahut mehngi padti hai.',
        'Udaharan: ₹1,00,000 ka loan, 2 saal. <b>10% flat</b> par byaaj = 1,00,000 × 10% × 2 = ₹20,000, EMI = ₹5,000. <b>10% ghatte balance</b> par EMI lagbhag ₹4,614 aur kul byaaj lagbhag ₹10,748 — lagbhag aadha. ₹5,000 wali EMI asal mein lagbhag <b>18% ghatte balance</b> ki dar ke barabar hai.',
        'Isliye loan ke kaagaz mein dekhein ki dar flat hai ya ghatte balance par, aur saalana pratishat dar (APR / kul laagat) poochhein. RBI ne bankon aur NBFC ko loan lene walon ko Key Fact Statement (KFS) dene ko kaha hai, jismein kul laagat likhi hoti hai.',
      ) },
      { h: 'Floating rate badhe to EMI ka kya hota hai', html: p(
        'Floating rate wale loan ki dar kisi benchmark (jaise RBI ka repo rate ya bank ki apni benchmark dar) se judi hoti hai. Benchmark badhe to aapki dar bhi badhti hai. Zyadatar bank tab EMI wahi rakh kar avadhi badha dete hain.',
        'Udaharan: upar wala ₹10 lakh, 9% ka loan, pehle saal ke baad dar 9.5% ho jaaye. EMI ₹8,997 hi rahe to loan 240 ki jagah lagbhag <b>265 mahine</b> chalega (lagbhag 2 saal zyada). Bachi 228 mahine ki avadhi wahi rakhni ho to EMI lagbhag <b>₹9,311</b> ho jaayegi.',
        'RBI ke 2023 ke nirdesh ke anusaar dar badalne par bank ko aapko batana hota hai, aur aap chun sakte hain ki EMI badhaayein, avadhi badhaayein ya dono, ya loan ka kuch hissa/poora loan chuka dein. Avadhi itni nahi badhayi ja sakti ki EMI byaaj se bhi kam reh jaaye. Fixed rate par jaane ka vikalp bank apni neeti se deta hai, aur us par charge lag sakta hai.',
      ) },
      { h: 'EMI kam rakhne ke aasaan tareeke', html: ul([
        '<b>Down payment zyada:</b> jitna kam loan, utni kam EMI aur usse bhi kam kul byaaj.',
        '<b>Dar ki tulna:</b> 0.5% dar ka farak bhi 20 saal mein badi rakam banta hai. Kai bankon se dar aur fees dono poochhein.',
        '<b>Avadhi soch kar:</b> lambi avadhi se EMI ghatti hai par kul byaaj bahut badhta hai. Utni avadhi chunein jitni EMI aaraam se bhar sakein.',
        '<b>EMI aamdani ka hissa:</b> sabhi EMI milakar mahine ki aamdani ka bada hissa na kha jaayein — ghar kharch aur bachat ke liye jagah rahe.',
        '<b>Samay par bharein:</b> der se jurmana lagta hai aur <a href="' + lp('hinglish', '/paisa/cibil-score/') + '">CIBIL score</a> par asar padta hai.',
      ]) },
      { h: 'Apna hisaab lagaayein', html: p(`Apni rakam, dar aur avadhi daal kar dekhein: <a href="${lp('hinglish', '/calculator/emi/')}">EMI calculator</a>, prepayment ka asar: <a href="${lp('hinglish', '/calculator/loan-prepayment/')}">loan prepayment calculator</a>, aur aamdani par kitna loan: <a href="${lp('hinglish', '/calculator/loan-eligibility/')}">loan eligibility calculator</a>.`) },
    ],
    faq: [
      ['EMI nikaalne ka formula kya hai?', 'EMI = P × r × (1 + r)^n ÷ [(1 + r)^n − 1], jahan P loan ki rakam, r mahine ki dar (saalana dar ÷ 12 ÷ 100) aur n kul mahine hain.'],
      ['₹10 lakh ke loan ki EMI 9% par 20 saal ke liye kitni hogi?', 'Lagbhag ₹8,997 mahina. 20 saal mein kul lagbhag ₹21.59 lakh jaayenge, jismein lagbhag ₹11.59 lakh byaaj hai.'],
      ['Shuruaati EMI mein zyadatar byaaj kyun jaata hai?', 'Kyunki byaaj baaki loan par lagta hai, aur shuru mein loan sabse zyada hota hai. Jaise-jaise loan ghatta hai, mooldhan ka hissa badhta hai.'],
      ['Kya home loan jaldi chukaane par charge lagta hai?', 'Floating rate par kisi vyakti ke niji loan par RBI ke niyam se prepayment charge nahi lagta. Fixed rate loan par lag sakta hai, jo loan ke kaagaz mein likha hona chahiye.'],
      ['Prepayment ke baad EMI ghataayein ya avadhi?', 'EMI wahi rakh kar avadhi ghatane se byaaj zyada bachta hai; EMI ghatane se mahine ka bojh kam hota hai. Apni aamdani dekh kar chunein.'],
    ],
  },
}];
