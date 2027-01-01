/**
 * /paisa/cibil-score/ — written 1 Jan 2027 by the NextGrade team.
 * Facts (checked 1 Jan 2027, see MY-PLANS/traffic/FACTS-PAISA-2027-01-01.md):
 *  - Four credit information companies (CICs) hold RBI registration: TransUnion CIBIL, Experian, Equifax, CRIF High Mark.
 *  - RBI (1 Sep 2016, from 1 Jan 2017; kept in the customer-service Master Direction): each CIC must give every
 *    individual one free full credit report, with score, once a calendar year (Jan–Dec), on request after authentication.
 *  - RBI framework for compensation (Oct 2023, RBI/2023-24/72): a complaint about wrong credit data not resolved within
 *    30 calendar days → ₹100 per calendar day to the complainant; lender up to 21 days, CIC up to 9; RBI Ombudsman.
 *  - Score range 300–900 (CIBIL; higher = better). The scoring formula is not public; we give NO weightings and NO
 *    "good score" cut-off, only that lenders generally prefer higher scores and each lender sets its own policy.
 */
const ul = (items) => `<ul>${items.map((t) => `<li>${t}</li>`).join('')}</ul>`;
const ol = (items) => `<ol>${items.map((t) => `<li>${t}</li>`).join('')}</ol>`;
const p = (...t) => t.map((x) => `<p>${x}</p>`).join('\n');
const lp = (l, path) => `${l === 'hi' ? '' : `/${l}`}${path}`;

export const PAGES = [{
  slug: 'cibil-score', emoji: '📊', updated: '2027-01-01',
  sources: [
    { url: 'https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=10590', name: 'RBI — Free full credit report once a year from every credit information company (Sep 2016)' },
    { url: 'https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12554', name: 'RBI — Framework for compensation for delayed updation / rectification of credit information (Oct 2023)' },
    { url: 'https://www.cibil.com/freecibilscore', name: 'TransUnion CIBIL — Free annual CIBIL score and report' },
    { url: 'https://www.equifax.co.in/en/help/', name: 'Equifax India — Help: free full credit report every calendar year' },
    { url: 'https://cms.rbi.org.in/', name: 'RBI — Complaint Management System (RBI Ombudsman)' },
  ],
  hi: {
    title: 'CIBIL स्कोर क्या है? फ़्री में कैसे देखें और कैसे सुधारें | NextGrade',
    desc: 'CIBIL स्कोर 300 से 900 तक — यह कैसे बनता है, RBI नियम से साल में एक बार फ़्री रिपोर्ट, ग़लती कैसे ठीक कराएँ, स्कोर सुधारने के तरीक़े और आम भ्रम।',
    h1: '📊 CIBIL स्कोर क्या है और इसे कैसे सुधारें',
    lead: 'लोन या क्रेडिट कार्ड लेते समय बैंक सबसे पहले आपकी क्रेडिट रिपोर्ट और स्कोर देखता है। यह स्कोर कैसे बनता है, इसे फ़्री में कैसे देखें, रिपोर्ट में ग़लती हो तो क्या करें और स्कोर धीरे-धीरे कैसे सुधरता है — सब RBI के नियमों के साथ आसान भाषा में।',
    card: 'स्कोर कैसे बनता है, फ़्री रिपोर्ट, ग़लती कैसे ठीक कराएँ',
    sections: [
      { h: 'क्रेडिट स्कोर और क्रेडिट रिपोर्ट — फ़र्क़ समझें', html: p(
        '<b>क्रेडिट रिपोर्ट</b> आपके लोन और क्रेडिट कार्ड का पूरा इतिहास है: कौन-से लोन लिए, कितनी रक़म थी, हर महीने किस्त समय पर गई या देर से, कौन-सा खाता बंद हुआ और किसने आपकी रिपोर्ट देखी। बैंक और NBFC यह जानकारी नियमित रूप से क्रेडिट ब्यूरो को भेजते हैं।',
        '<b>क्रेडिट स्कोर</b> इसी रिपोर्ट से निकला एक अंक है। CIBIL स्कोर 300 से 900 के बीच होता है — जितना ऊँचा, उतना अच्छा माना जाता है। यह अंक बताता है कि पिछला रिकॉर्ड देखकर आप कितने भरोसे से लोन चुकाते दिखते हैं।',
        'भारत में चार क्रेडिट इन्फ़ॉर्मेशन कंपनियाँ (CIC) RBI से रजिस्टर्ड हैं: <b>TransUnion CIBIL, Experian, Equifax और CRIF High Mark</b>। "CIBIL स्कोर" नाम इतना आम हो गया है कि लोग हर क्रेडिट स्कोर को यही कहते हैं, पर चारों कंपनियाँ अपना-अपना स्कोर बनाती हैं। इसलिए दो कंपनियों का स्कोर थोड़ा अलग हो तो घबराएँ नहीं।',
      ) },
      { h: 'स्कोर किन बातों से बनता है', html: p('स्कोर का पूरा फ़ॉर्मूला कोई कंपनी सार्वजनिक नहीं करती, इसलिए इंटरनेट पर दिखने वाले "35% यह, 30% वह" जैसे आँकड़े अंदाज़े हैं। पर ये बातें हर जगह मानी जाती हैं:') + ul([
        '<b>समय पर भुगतान:</b> EMI और क्रेडिट कार्ड बिल हर बार तय तारीख़ तक भरना सबसे ज़रूरी है। एक-दो बार की देरी भी रिपोर्ट में दिखती है।',
        '<b>कार्ड की लिमिट में से कितना इस्तेमाल:</b> अगर क्रेडिट कार्ड की लिमिट लगभग पूरी भरी रहती है, तो लगता है कि आप उधार पर बहुत निर्भर हैं।',
        '<b>क्रेडिट का इतिहास कितना पुराना:</b> पुराने, ठीक से चलाए गए खाते आपके पक्ष में जाते हैं।',
        '<b>लोन का मेल:</b> सुरक्षित लोन (होम लोन, गोल्ड लोन) और असुरक्षित (पर्सनल लोन, क्रेडिट कार्ड) — दोनों को ठीक से चलाने का रिकॉर्ड।',
        '<b>थोड़े समय में बहुत सारी अर्ज़ियाँ:</b> हर नए लोन या कार्ड की अर्ज़ी पर बैंक आपकी रिपोर्ट देखता है। थोड़े समय में बहुत सारी अर्ज़ियाँ उधार की जल्दी जैसी दिखती हैं।',
        '<b>सेटलमेंट और राइट-ऑफ़:</b> अगर लोन पूरा चुकाने की जगह बैंक से "सेटलमेंट" किया, तो रिपोर्ट में "settled" लिखा रहता है, जो "closed" जितना अच्छा नहीं माना जाता।',
      ]) },
      { h: 'कितना स्कोर "अच्छा" है?', html: p(
        'कोई सरकारी या RBI की तय सीमा नहीं है कि इतने से ऊपर लोन मिलेगा ही। हर बैंक और NBFC अपनी नीति से तय करता है कि किस स्कोर, आमदनी और नौकरी पर लोन देगा और किस ब्याज पर। आम तौर पर स्कोर जितना ऊँचा हो, लोन मिलना और अच्छी दर मिलना उतना आसान होता है।',
        'अगर आपने कभी लोन या कार्ड नहीं लिया, तो रिपोर्ट में इतिहास ही नहीं होता और स्कोर "NA" या "NH" जैसा दिख सकता है। यह ख़राब स्कोर नहीं है — बस रिकॉर्ड नहीं है। ऐसे में कई बैंक आमदनी और दूसरे काग़ज़ देखकर फ़ैसला करते हैं।',
      ) },
      { h: 'फ़्री में अपनी रिपोर्ट कैसे देखें (RBI का नियम)', html: p('RBI के निर्देश के अनुसार हर क्रेडिट कंपनी को हर व्यक्ति को <b>साल में एक बार (जनवरी से दिसंबर) पूरी क्रेडिट रिपोर्ट, स्कोर के साथ, मुफ़्त</b> देनी होती है। चार कंपनियाँ हैं, इसलिए आप साल में चार फ़्री रिपोर्ट ले सकते हैं — हर कंपनी से एक।') + ol([
        'CIC की अपनी वेबसाइट पर जाएँ (जैसे cibil.com, या Experian, Equifax, CRIF High Mark की साइट)। साइट पर "free annual report" का लिंक होना ज़रूरी है।',
        'नाम, जन्मतिथि, PAN, मोबाइल नंबर भरें और OTP से पहचान पक्की करें।',
        'रिपोर्ट डाउनलोड करें और हर खाते को ध्यान से देखें।',
      ]) + p('साल में चारों से बारी-बारी रिपोर्ट लें — जैसे हर तीन महीने में एक — तो पूरे साल बिना पैसे दिए नज़र रखी जा सकती है। कई ऐप "फ़्री स्कोर" दिखाते हैं; वे आपकी जानकारी माँगते हैं, इसलिए ऐप चुनते समय सावधान रहें और OTP किसी को न बताएँ।') },
      { h: 'रिपोर्ट में क्या जाँचें', html: ul([
        'आपका नाम, जन्मतिथि, PAN और पता सही हैं या नहीं।',
        'कोई ऐसा लोन या कार्ड तो नहीं जो आपने कभी लिया ही नहीं — यह पहचान की चोरी (फ़्रॉड) का संकेत हो सकता है।',
        'जो लोन आपने पूरा चुका दिया, वह "closed" दिख रहा है या अब भी बकाया दिख रहा है।',
        'किसी महीने में देरी (DPD — days past due) लिखी है, जबकि आपने समय पर भरा था।',
        'एक ही लोन दो बार तो नहीं दिख रहा।',
      ]) },
      { h: 'ग़लती हो तो कैसे ठीक कराएँ', html: ol([
        'जिस CIC की रिपोर्ट में ग़लती है, उसकी साइट पर "dispute" या "raise a dispute" में शिकायत डालें, साथ में जो सबूत हो (NOC, आख़िरी भुगतान की रसीद, बैंक स्टेटमेंट)।',
        'साथ में उस बैंक या NBFC को भी लिखें जिसने ग़लत जानकारी भेजी है। असली सुधार उसी को करना होता है।',
        'RBI के 2023 के नियम के अनुसार शिकायत 30 दिन में हल न हो, तो शिकायत करने वाले को <b>हर दिन के ₹100</b> का मुआवज़ा मिलना चाहिए (इन 30 दिनों में बैंक के पास 21 दिन और CIC के पास 9 दिन होते हैं)।',
        'फिर भी हल न हो तो RBI की शिकायत वेबसाइट (cms.rbi.org.in) पर लोकपाल (Ombudsman) के पास शिकायत कर सकते हैं।',
      ]) + p('ध्यान दें: कोई भी कंपनी "पैसे लेकर स्कोर तुरंत ठीक" नहीं कर सकती। सही जानकारी हटाई नहीं जा सकती; सिर्फ़ ग़लत जानकारी सुधरती है। ऐसे वादे करने वालों से दूर रहें।') },
      { h: 'स्कोर धीरे-धीरे कैसे सुधरता है', html: ul([
        'हर EMI और कार्ड बिल तय तारीख़ से पहले भरें। बैंक ऐप में ऑटो-डेबिट लगाना मदद करता है — बस खाते में पैसा रखें।',
        'क्रेडिट कार्ड पर सिर्फ़ "minimum due" नहीं, पूरा बिल भरने की कोशिश करें; बाक़ी रक़म पर ऊँचा ब्याज लगता है।',
        'कार्ड की लिमिट का बड़ा हिस्सा हर महीने न भरें। ज़रूरत हो तो ख़र्च दो कार्ड में बाँटें या लिमिट बढ़वाने की बात करें।',
        'थोड़े समय में कई लोन या कार्ड के लिए अर्ज़ी न दें। पहले अपनी पात्रता समझें, फिर एक जगह अर्ज़ी दें।',
        'पुराने, ठीक चल रहे कार्ड को बिना वजह बंद न करें — उसका लंबा इतिहास काम आता है।',
        'किसी का लोन गारंटर बनने से पहले सोचें: वह किस्त न भरे तो असर आपकी रिपोर्ट पर भी आता है।',
        'जिनका कोई क्रेडिट इतिहास नहीं, वे छोटी शुरुआत कर सकते हैं (जैसे FD के बदले मिलने वाला कार्ड) और उसे समय पर भरते रहें।',
      ]) + p('स्कोर एक दिन में नहीं बदलता। बैंक नई जानकारी भेजते हैं, तब रिपोर्ट अपडेट होती है, इसलिए अच्छे भुगतान का असर कुछ महीनों में दिखना शुरू होता है।') },
      { h: 'आम भ्रम', html: ul([
        '<b>"अपना स्कोर देखने से स्कोर गिरता है"</b> — नहीं। आप ख़ुद अपनी रिपोर्ट देखें तो उसे "soft enquiry" माना जाता है। बैंक जब आपकी लोन अर्ज़ी पर रिपोर्ट देखता है, वह अलग गिनी जाती है।',
        '<b>"सैलरी ज़्यादा है तो स्कोर अच्छा होगा"</b> — नहीं। स्कोर आमदनी से नहीं, उधार चुकाने के रिकॉर्ड से बनता है।',
        '<b>"डेबिट कार्ड से स्कोर बनता है"</b> — नहीं। डेबिट कार्ड आपका अपना पैसा है, उधार नहीं।',
        '<b>"लोन पूरा चुकाते ही स्कोर तुरंत बढ़ जाता है"</b> — ज़रूरी नहीं। बंद खाते का रिकॉर्ड अच्छा रहता है, पर बदलाव धीरे दिखता है।',
        '<b>"सेटलमेंट करना भी चुकाने जैसा है"</b> — नहीं। "settled" का मतलब है कि पूरा पैसा नहीं चुका; आगे लोन लेने में यह दिक़्क़त दे सकता है।',
      ]) },
      { h: 'हमारे कैलकुलेटर', html: p(`लोन लेने से पहले देखें कि EMI कितनी बनेगी: <a href="${lp('hi', '/calculator/emi/')}">EMI कैलकुलेटर</a> और आमदनी पर कितना लोन मिल सकता है: <a href="${lp('hi', '/calculator/loan-eligibility/')}">लोन पात्रता कैलकुलेटर</a>। EMI कैसे बनती है, यह <a href="${lp('hi', '/paisa/emi-kaise-calculate-hota-hai/')}">EMI की गाइड</a> में समझाया है।`) },
    ],
    faq: [
      ['CIBIL स्कोर कितने से कितने तक होता है?', 'CIBIL स्कोर 300 से 900 के बीच होता है। ऊँचा स्कोर बेहतर माना जाता है। लोन किस स्कोर पर मिलेगा, यह हर बैंक अपनी नीति से तय करता है।'],
      ['क्या क्रेडिट रिपोर्ट मुफ़्त में मिल सकती है?', 'हाँ। RBI के नियम से हर क्रेडिट कंपनी साल में एक बार (जनवरी–दिसंबर) पूरी रिपोर्ट स्कोर के साथ मुफ़्त देती है। चार कंपनियाँ हैं, इसलिए साल में चार फ़्री रिपोर्ट।'],
      ['अपना स्कोर बार-बार देखने से क्या स्कोर कम होता है?', 'नहीं। ख़ुद अपनी रिपोर्ट देखना स्कोर पर असर नहीं डालता। बहुत सारी लोन अर्ज़ियों पर बैंक की जाँच असर डाल सकती है।'],
      ['रिपोर्ट में ग़लत लोन दिख रहा है, क्या करूँ?', 'उस क्रेडिट कंपनी की साइट पर dispute डालें और उस बैंक को भी लिखें। 30 दिन में हल न हो तो RBI के नियम से हर दिन ₹100 मुआवज़ा बनता है, और RBI लोकपाल के पास जा सकते हैं।'],
      ['कभी लोन नहीं लिया तो स्कोर कैसे बनेगा?', 'इतिहास न होने पर स्कोर "NA/NH" दिखता है। छोटा क्रेडिट (जैसे FD के बदले कार्ड) लेकर हर बिल समय पर भरने से धीरे-धीरे रिकॉर्ड बनता है।'],
    ],
  },
  en: {
    title: 'What Is a CIBIL Score? Check It Free and Improve It | NextGrade',
    desc: 'CIBIL score runs from 300 to 900 — what shapes it, your free yearly report under RBI rules, how to fix errors, how to improve it and common myths.',
    h1: '📊 What a CIBIL Score Is and How to Improve It',
    lead: 'When you apply for a loan or a credit card, the lender first looks at your credit report and score. Here is how the score is built, how to see it free, what to do if the report is wrong and how the score slowly improves — with the RBI rules, in plain words.',
    card: 'How the score is built, free report, fixing errors',
    sections: [
      { h: 'Credit score and credit report — the difference', html: p(
        'Your <b>credit report</b> is the full history of your loans and credit cards: which loans you took, how much, whether each monthly payment was on time or late, which accounts were closed and who has looked at your report. Banks and NBFCs send this information to the credit bureaus regularly.',
        'Your <b>credit score</b> is a single number worked out from that report. A CIBIL score lies between 300 and 900 — the higher, the better. It shows how reliably you seem to repay, judging by your past record.',
        'Four credit information companies (CICs) are registered with the RBI in India: <b>TransUnion CIBIL, Experian, Equifax and CRIF High Mark</b>. "CIBIL score" has become the common name for every credit score, but each company makes its own score. So if two companies show slightly different numbers, don’t worry.',
      ) },
      { h: 'What the score depends on', html: p('No bureau publishes its full formula, so the "35% this, 30% that" numbers you see online are estimates. These points, though, are accepted everywhere:') + ul([
        '<b>Paying on time:</b> paying every EMI and card bill by the due date matters most. Even one or two late payments show up in the report.',
        '<b>How much of your card limit you use:</b> if your card limit is nearly used up every month, it looks as if you depend heavily on borrowing.',
        '<b>How old your credit history is:</b> older accounts that you have run well count in your favour.',
        '<b>Mix of loans:</b> a record of handling both secured loans (home, gold) and unsecured ones (personal loan, card) well.',
        '<b>Many applications in a short time:</b> each new loan or card application makes the lender check your report. Many applications close together look like credit hunger.',
        '<b>Settlements and write-offs:</b> if you "settled" a loan with the bank instead of repaying it in full, the report shows "settled", which is not as good as "closed".',
      ]) },
      { h: 'What counts as a "good" score?', html: p(
        'There is no government or RBI cut-off above which a loan is guaranteed. Each bank and NBFC decides, by its own policy, on what score, income and job it will lend, and at what interest rate. In general, the higher your score, the easier it is to get a loan and a better rate.',
        'If you have never taken a loan or card, there is no history to score, and the report may show "NA" or "NH". That is not a bad score — just no record. Many lenders then decide on your income and other papers.',
      ) },
      { h: 'How to see your report free (the RBI rule)', html: p('Under RBI directions, every credit bureau must give every individual <b>one full credit report with score, free, once a calendar year (January to December)</b>. There are four bureaus, so you can get four free reports a year — one from each.') + ol([
        'Go to the bureau’s own website (cibil.com, or the Experian, Equifax or CRIF High Mark site). The free annual report link must be shown on the site.',
        'Fill in your name, date of birth, PAN and mobile number and confirm with an OTP.',
        'Download the report and go through every account carefully.',
      ]) + p('Take the four reports one after another through the year — say one every three months — and you can keep an eye on your record without paying. Many apps show a "free score"; they ask for your details, so choose carefully and never share an OTP with anyone.') },
      { h: 'What to check in the report', html: ul([
        'Your name, date of birth, PAN and address are correct.',
        'There is no loan or card you never took — that could be a sign of identity fraud.',
        'Loans you have fully repaid show as "closed", not still outstanding.',
        'No month shows a delay (DPD — days past due) when you actually paid on time.',
        'The same loan does not appear twice.',
      ]) },
      { h: 'How to get an error corrected', html: ol([
        'Raise a dispute on the website of the bureau whose report is wrong, with whatever proof you have (NOC, last payment receipt, bank statement).',
        'Also write to the bank or NBFC that sent the wrong data. The actual correction has to come from them.',
        'Under the RBI framework of 2023, if the complaint is not resolved within 30 days, the complainant is entitled to <b>₹100 for every day</b> of delay (within those 30 days the lender gets up to 21 days and the bureau up to 9).',
        'If it is still not resolved, you can complain to the RBI Ombudsman through the RBI complaint website (cms.rbi.org.in).',
      ]) + p('Remember: nobody can "fix your score instantly for a fee". Correct information cannot be removed; only wrong information is corrected. Stay away from anyone promising otherwise.') },
      { h: 'How a score improves, slowly', html: ul([
        'Pay every EMI and card bill before the due date. Auto-debit in your bank app helps — just keep money in the account.',
        'Try to pay the full card bill, not just the "minimum due"; the rest attracts high interest.',
        'Don’t use most of your card limit every month. If needed, spread spending across two cards or ask for a higher limit.',
        'Don’t apply for many loans or cards within a short time. Understand your eligibility first, then apply in one place.',
        'Don’t close an old card that is running well without reason — its long history helps.',
        'Think before becoming a guarantor: if the borrower misses payments, it affects your report too.',
        'People with no credit history can start small (for example, a card against an FD) and keep paying it on time.',
      ]) + p('A score does not change overnight. The report updates when lenders send new data, so the effect of good payments starts to show over a few months.') },
      { h: 'Common myths', html: ul([
        '<b>"Checking my own score lowers it"</b> — no. When you check your own report it counts as a "soft enquiry". A lender checking your report for a loan application is counted separately.',
        '<b>"A high salary means a high score"</b> — no. The score comes from your repayment record, not your income.',
        '<b>"Using a debit card builds my score"</b> — no. A debit card spends your own money, not borrowed money.',
        '<b>"Repaying a loan raises the score at once"</b> — not necessarily. A closed account is a good record, but changes show slowly.',
        '<b>"A settlement is as good as repaying"</b> — no. "Settled" means the full amount was not paid; it can make future loans harder.',
      ]) },
      { h: 'Our calculators', html: p(`Before you borrow, see what the EMI will be with the <a href="${lp('en', '/calculator/emi/')}">EMI calculator</a>, and how much you may be able to borrow on your income with the <a href="${lp('en', '/calculator/loan-eligibility/')}">loan eligibility calculator</a>. How an EMI is worked out is explained in our <a href="${lp('en', '/paisa/emi-kaise-calculate-hota-hai/')}">EMI guide</a>.`) },
    ],
    faq: [
      ['What is the range of a CIBIL score?', 'A CIBIL score lies between 300 and 900. A higher score is better. On what score a loan is given is decided by each lender’s own policy.'],
      ['Can I get my credit report free?', 'Yes. Under RBI rules each credit bureau gives one full report with score free once a calendar year (January–December). There are four bureaus, so four free reports a year.'],
      ['Does checking my own score again and again lower it?', 'No. Checking your own report does not affect the score. Lenders’ checks on many loan applications can.'],
      ['My report shows a loan I never took. What should I do?', 'Raise a dispute on that bureau’s website and write to the bank too. If it is not resolved in 30 days, RBI rules give ₹100 compensation per day, and you can approach the RBI Ombudsman.'],
      ['How do I build a score if I have never borrowed?', 'With no history the score shows as "NA/NH". Taking a small credit line (for example a card against an FD) and paying every bill on time slowly builds a record.'],
    ],
  },
  hinglish: {
    title: 'CIBIL Score Kya Hai? Free Mein Dekhein aur Sudharein | NextGrade',
    desc: 'CIBIL score 300 se 900 tak — kaise banta hai, RBI niyam se saal mein ek free report, galti kaise theek karayein, score sudharne ke tareeke aur aam bhram.',
    h1: '📊 CIBIL Score Kya Hai aur Ise Kaise Sudharein',
    lead: 'Loan ya credit card lete waqt bank sabse pehle aapki credit report aur score dekhta hai. Yeh score kaise banta hai, ise free mein kaise dekhein, report mein galti ho to kya karein aur score dheere-dheere kaise sudharta hai — sab RBI ke niyamon ke saath aasaan bhasha mein.',
    card: 'Score kaise banta hai, free report, galti kaise theek karayein',
    sections: [
      { h: 'Credit score aur credit report — farak samjhein', html: p(
        '<b>Credit report</b> aapke loan aur credit card ka poora itihaas hai: kaunse loan liye, kitni rakam thi, har mahine kisht samay par gayi ya der se, kaunsa khaata band hua aur kisne aapki report dekhi. Bank aur NBFC yeh jaankari niyamit roop se credit bureau ko bhejte hain.',
        '<b>Credit score</b> isi report se nikla ek ank hai. CIBIL score 300 se 900 ke beech hota hai — jitna ooncha, utna achha maana jaata hai. Yeh ank batata hai ki pichhla record dekh kar aap kitne bharose se loan chukaate dikhte hain.',
        'Bharat mein chaar credit information companies (CIC) RBI se registered hain: <b>TransUnion CIBIL, Experian, Equifax aur CRIF High Mark</b>. "CIBIL score" naam itna aam ho gaya hai ki log har credit score ko yahi kehte hain, par chaaron company apna-apna score banati hain. Isliye do company ka score thoda alag ho to ghabraayein nahi.',
      ) },
      { h: 'Score kin baaton se banta hai', html: p('Score ka poora formula koi company public nahi karti, isliye internet par dikhne wale "35% yeh, 30% woh" jaise aankde andaaze hain. Par yeh baatein har jagah maani jaati hain:') + ul([
        '<b>Samay par bhugtaan:</b> EMI aur credit card bill har baar tay tareekh tak bharna sabse zaroori hai. Ek-do baar ki der bhi report mein dikhti hai.',
        '<b>Card ki limit mein se kitna istemaal:</b> agar credit card ki limit lagbhag poori bhari rehti hai, to lagta hai ki aap udhaar par bahut nirbhar hain.',
        '<b>Credit ka itihaas kitna purana:</b> purane, theek se chalaaye gaye khaate aapke paksh mein jaate hain.',
        '<b>Loan ka mel:</b> surakshit loan (home loan, gold loan) aur asurakshit (personal loan, credit card) — dono ko theek se chalaane ka record.',
        '<b>Thode samay mein bahut saari arziyan:</b> har naye loan ya card ki arzi par bank aapki report dekhta hai. Thode samay mein bahut arziyan udhaar ki jaldi jaisi dikhti hain.',
        '<b>Settlement aur write-off:</b> agar loan poora chukaane ki jagah bank se "settlement" kiya, to report mein "settled" likha rehta hai, jo "closed" jitna achha nahi maana jaata.',
      ]) },
      { h: 'Kitna score "achha" hai?', html: p(
        'Koi sarkari ya RBI ki tay seema nahi hai ki itne se upar loan milega hi. Har bank aur NBFC apni neeti se tay karta hai ki kis score, aamdani aur naukri par loan dega aur kis byaaj par. Aam taur par score jitna ooncha ho, loan milna aur achhi dar milna utna aasaan hota hai.',
        'Agar aapne kabhi loan ya card nahi liya, to report mein itihaas hi nahi hota aur score "NA" ya "NH" jaisa dikh sakta hai. Yeh kharaab score nahi hai — bas record nahi hai. Aise mein kai bank aamdani aur doosre kaagaz dekh kar faisla karte hain.',
      ) },
      { h: 'Free mein apni report kaise dekhein (RBI ka niyam)', html: p('RBI ke nirdesh ke anusaar har credit company ko har vyakti ko <b>saal mein ek baar (January se December) poori credit report, score ke saath, muft</b> deni hoti hai. Chaar company hain, isliye aap saal mein chaar free report le sakte hain — har company se ek.') + ol([
        'CIC ki apni website par jaayein (jaise cibil.com, ya Experian, Equifax, CRIF High Mark ki site). Site par free annual report ka link hona zaroori hai.',
        'Naam, janmtithi, PAN, mobile number bharein aur OTP se pehchaan pakki karein.',
        'Report download karein aur har khaate ko dhyaan se dekhein.',
      ]) + p('Saal mein chaaron se baari-baari report lein — jaise har teen mahine mein ek — to poore saal bina paise diye nazar rakhi ja sakti hai. Kai app "free score" dikhate hain; woh aapki jaankari maangte hain, isliye app chunte waqt saavdhaan rahein aur OTP kisi ko na batayein.') },
      { h: 'Report mein kya jaanchein', html: ul([
        'Aapka naam, janmtithi, PAN aur pata sahi hain ya nahi.',
        'Koi aisa loan ya card to nahi jo aapne kabhi liya hi nahi — yeh pehchaan ki chori (fraud) ka sanket ho sakta hai.',
        'Jo loan aapne poora chuka diya, woh "closed" dikh raha hai ya ab bhi baaki dikh raha hai.',
        'Kisi mahine mein der (DPD — days past due) likhi hai, jabki aapne samay par bhara tha.',
        'Ek hi loan do baar to nahi dikh raha.',
      ]) },
      { h: 'Galti ho to kaise theek karayein', html: ol([
        'Jis CIC ki report mein galti hai, uski site par "dispute" mein shikayat daalein, saath mein jo saboot ho (NOC, aakhri bhugtaan ki raseed, bank statement).',
        'Saath mein us bank ya NBFC ko bhi likhein jisne galat jaankari bheji hai. Asli sudhaar usi ko karna hota hai.',
        'RBI ke 2023 ke niyam ke anusaar shikayat 30 din mein hal na ho, to shikayat karne wale ko <b>har din ke ₹100</b> ka muaavza milna chahiye (in 30 dinon mein bank ke paas 21 din aur CIC ke paas 9 din hote hain).',
        'Phir bhi hal na ho to RBI ki shikayat website (cms.rbi.org.in) par Lokpal (Ombudsman) ke paas shikayat kar sakte hain.',
      ]) + p('Dhyaan dein: koi bhi company "paise lekar score turant theek" nahi kar sakti. Sahi jaankari hatayi nahi ja sakti; sirf galat jaankari sudharti hai. Aise vaade karne walon se door rahein.') },
      { h: 'Score dheere-dheere kaise sudharta hai', html: ul([
        'Har EMI aur card bill tay tareekh se pehle bharein. Bank app mein auto-debit lagana madad karta hai — bas khaate mein paisa rakhein.',
        'Credit card par sirf "minimum due" nahi, poora bill bharne ki koshish karein; baaki rakam par ooncha byaaj lagta hai.',
        'Card ki limit ka bada hissa har mahine na bharein. Zaroorat ho to kharch do card mein baantein ya limit badhwane ki baat karein.',
        'Thode samay mein kai loan ya card ke liye arzi na dein. Pehle apni paatrata samjhein, phir ek jagah arzi dein.',
        'Purane, theek chal rahe card ko bina wajah band na karein — uska lamba itihaas kaam aata hai.',
        'Kisi ka loan guarantor banne se pehle sochein: woh kisht na bhare to asar aapki report par bhi aata hai.',
        'Jinka koi credit itihaas nahi, woh chhoti shuruaat kar sakte hain (jaise FD ke badle milne wala card) aur use samay par bharte rahein.',
      ]) + p('Score ek din mein nahi badalta. Bank nayi jaankari bhejte hain, tab report update hoti hai, isliye achhe bhugtaan ka asar kuch mahinon mein dikhna shuru hota hai.') },
      { h: 'Aam bhram', html: ul([
        '<b>"Apna score dekhne se score girta hai"</b> — nahi. Aap khud apni report dekhein to use "soft enquiry" maana jaata hai. Bank jab aapki loan arzi par report dekhta hai, woh alag gini jaati hai.',
        '<b>"Salary zyada hai to score achha hoga"</b> — nahi. Score aamdani se nahi, udhaar chukaane ke record se banta hai.',
        '<b>"Debit card se score banta hai"</b> — nahi. Debit card aapka apna paisa hai, udhaar nahi.',
        '<b>"Loan poora chukaate hi score turant badh jaata hai"</b> — zaroori nahi. Band khaate ka record achha rehta hai, par badlaav dheere dikhta hai.',
        '<b>"Settlement karna bhi chukaane jaisa hai"</b> — nahi. "Settled" ka matlab hai ki poora paisa nahi chuka; aage loan lene mein yeh dikkat de sakta hai.',
      ]) },
      { h: 'Hamare calculators', html: p(`Loan lene se pehle dekhein ki EMI kitni banegi: <a href="${lp('hinglish', '/calculator/emi/')}">EMI calculator</a> aur aamdani par kitna loan mil sakta hai: <a href="${lp('hinglish', '/calculator/loan-eligibility/')}">loan eligibility calculator</a>. EMI kaise banti hai, yeh <a href="${lp('hinglish', '/paisa/emi-kaise-calculate-hota-hai/')}">EMI ki guide</a> mein samjhaya hai.`) },
    ],
    faq: [
      ['CIBIL score kitne se kitne tak hota hai?', 'CIBIL score 300 se 900 ke beech hota hai. Ooncha score behtar maana jaata hai. Loan kis score par milega, yeh har bank apni neeti se tay karta hai.'],
      ['Kya credit report muft mein mil sakti hai?', 'Haan. RBI ke niyam se har credit company saal mein ek baar (January–December) poori report score ke saath muft deti hai. Chaar company hain, isliye saal mein chaar free report.'],
      ['Apna score baar-baar dekhne se kya score kam hota hai?', 'Nahi. Khud apni report dekhna score par asar nahi daalta. Bahut saari loan arziyon par bank ki jaanch asar daal sakti hai.'],
      ['Report mein galat loan dikh raha hai, kya karoon?', 'Us credit company ki site par dispute daalein aur us bank ko bhi likhein. 30 din mein hal na ho to RBI ke niyam se har din ₹100 muaavza banta hai, aur RBI Lokpal ke paas ja sakte hain.'],
      ['Kabhi loan nahi liya to score kaise banega?', 'Itihaas na hone par score "NA/NH" dikhta hai. Chhota credit (jaise FD ke badle card) lekar har bill samay par bharne se dheere-dheere record banta hai.'],
    ],
  },
}];
