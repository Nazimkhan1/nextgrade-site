/**
 * Batch 5 calculators (1 Jan 2027, user: "aur idea lao aur banao"): school admission age, CBSE passing marks,
 * financial year / tax year. 4 languages, own text. Maths in src/assets/calc.js (types admage, cbsepass, fyear).
 * Facts checked 1 Jan 2027 (sources in MY-PLANS/traffic/FACTS-BATCH5-CALCS.md):
 *  - Class 1 at 6+: NEP 2020 5+3+3+4 (3 years of pre-school at 3–6, then class 1 at 6). Ministry of Education letters
 *    (2021, 2023, 15 Feb 2024) asked every state/UT to make 6+ the class 1 age. Delhi DoE: 6+ for class 1 from 2026-27.
 *  - KVS 2026-27: class 1 = 6 years as on 31 March 2026 and under 8; a child born on 1 April is also eligible;
 *    up to 2 years relaxation for children with special needs; Balvatika 1/2/3 = 3–4 / 4–5 / 5–6. Selection by lottery.
 *  - CBSE: 33% per subject. Class 12: 33% in theory and 33% in practical separately (Exam Bye-Laws).
 *    Class 10: 33% on theory + internal assessment together (CBSE FAQ, Feb 2025). Class 10 has two board exams from 2026
 *    (Feb compulsory, May optional for improvement). Class 12 supplementary exam in July.
 *  - Income-tax Act, 2025 in force from 1 April 2026: one "tax year" (1 April–31 March) replaces previous year + AY.
 *    Income up to 31 March 2026 stays under the 1961 Act (AY 2026-27). Due dates: 31 July (no audit, ITR-1/2),
 *    31 August (non-audit business, Finance Act 2026), 31 October (audit).
 * Worked examples = output of calc.js (node harness, 1 Jan 2027):
 *  admage: born 31 Mar 2021 → 6 y 0 m 0 d on 31 Mar 2027 → class 1 in 2027-28; born 1 Apr 2021 → also class 1 in 2027-28;
 *    born 2 Apr 2021 → UKG in 2027-28, class 1 in 2028-29; born 15 Aug 2022 → LKG in 2027-28, class 1 in 2029-30.
 *  cbsepass: 70/30 → theory 23, practical 10; 80/20 → 26 and 7; class 12 theory 22 + practical 28 = 50 → not pass (short 1
 *    in theory); class 10 internal 18 → theory needed 15; 16 + 18 = 34 → pass.
 *  fyear: 1 Jan 2027 → FY 2026-27 = tax year 2026-27 (old style AY 2027-28), Q4, 89 days left, ITR 31 July 2027;
 *    10 Feb 2026 → FY 2025-26, AY 2026-27.
 */
const UPD = '2027-01-01';

export const batch5Calcs = [
  {
    slug: 'school-admission-age', emoji: '🎒', type: 'admage', updated: UPD,
    fields: [
      { name: 'dob', kind: 'date' },
      { name: 'y', kind: 'number', step: '1', value: 2027 },
      { name: 'rule', kind: 'select', options: ['nep', 'old'] },
    ],
    hi: {
      title: 'स्कूल एडमिशन उम्र कैलकुलेटर 2027-28 — क्लास 1, नर्सरी | NextGrade',
      desc: 'बच्चे की जन्मतिथि डालें और जानें 2027-28 में नर्सरी, LKG, UKG या क्लास 1 — किसमें दाख़िला होगा। NEP और KVS का नियम: क्लास 1 के लिए 31 मार्च तक 6 साल।',
      h1: '🎒 स्कूल एडमिशन उम्र कैलकुलेटर',
      lead: 'बच्चे की जन्मतिथि और सत्र का साल डालें — पता चलेगा 31 मार्च को उम्र कितनी होगी, इस सत्र में कौन-सी क्लास मिलेगी और क्लास 1 किस साल होगी।',
      label: { dob: 'बच्चे की जन्मतिथि', y: 'सत्र किस साल शुरू होगा (जैसे 2027 = 2027-28)', rule: 'नियम' },
      opt: { nep: 'क्लास 1 = 6+ (NEP, KVS, ज़्यादातर राज्य)', old: 'क्लास 1 = 5+ (पुराना नियम, कुछ स्कूल)' },
      btn: 'क्लास देखें',
      strings: { need: 'कृपया बच्चे की सही जन्मतिथि चुनें।', year: 'कृपया सत्र का साल लिखें, जैसे 2027।', young: 'यह जन्मतिथि उस साल के 31 मार्च के बाद की है।', age: '31 मार्च को उम्र', years: 'साल', months: 'महीने', days: 'दिन', cls: 'सत्र की क्लास', one: 'क्लास 1 किस सत्र में', plan: 'साल-दर-साल:', b1: 'नर्सरी / बालवाटिका-1', b2: 'LKG / बालवाटिका-2', b3: 'UKG / बालवाटिका-3', c1: 'क्लास 1', tooYoung: 'इस सत्र में प्री-स्कूल के लिए अभी छोटा है', older: 'क्लास 1 की उम्र निकल गई — स्कूल से क्लास 2 या ऊपर के बारे में पूछें', apr1: '1 अप्रैल को जन्म: KVS ऐसे बच्चे को भी 31 मार्च तक उम्र पूरी मानता है।', note: 'राज्य और स्कूल के हिसाब से नियम बदलते हैं। अपने स्कूल का एडमिशन नोटिस ज़रूर देखें।' },
      introH: 'क्लास 1 के लिए कितनी उम्र चाहिए',
      intro: [
        'राष्ट्रीय शिक्षा नीति (NEP) 2020 में पढ़ाई का ढाँचा 5+3+3+4 है। पहले 5 साल "फ़ाउंडेशनल स्टेज" हैं — इनमें 3 साल प्री-स्कूल (नर्सरी, LKG, UKG या बालवाटिका 1, 2, 3) और फिर क्लास 1 और 2 आती हैं। प्री-स्कूल 3 साल की उम्र से शुरू होता है, इसलिए क्लास 1 में बच्चा 6 साल का होकर पहुँचता है।',
        'शिक्षा मंत्रालय ने 2021, 2023 और फिर 15 फ़रवरी 2024 को सभी राज्यों को चिट्ठी लिखकर कहा कि क्लास 1 में दाख़िला 6 साल पूरे होने पर ही हो। केंद्रीय विद्यालय (KVS) यही नियम मानते हैं, और दिल्ली ने भी 2026-27 से क्लास 1 के लिए 6+ लागू कर दिया है। फिर भी कुछ राज्य और निजी स्कूल बदलाव धीरे-धीरे कर रहे हैं, इसलिए ऊपर "पुराना नियम" भी चुना जा सकता है।',
        'उम्र आम तौर पर सत्र वाले साल की 31 मार्च को गिनी जाती है। यानी 2027-28 सत्र के लिए देखा जाता है कि 31 मार्च 2027 को बच्चा कितने साल का है। यह कैलकुलेटर वही गिनता है।',
      ],
      formulaH: 'हिसाब कैसे होता है',
      formula: [
        'पहले 31 मार्च को बच्चे की उम्र साल, महीने और दिन में निकाली जाती है। फिर NEP नियम में: 3 से 4 साल = नर्सरी/बालवाटिका-1, 4 से 5 = LKG/बालवाटिका-2, 5 से 6 = UKG/बालवाटिका-3, और 6 से 8 साल से कम = क्लास 1 (KVS की ऊपरी सीमा 8 साल है)। पुराने नियम में सब एक साल पहले: क्लास 1 = 5+।',
        'KVS के नोटिस में लिखा है कि 1 अप्रैल को जन्मे बच्चे को भी पात्र माना जाएगा। इसलिए कैलकुलेटर 1 अप्रैल वाले जन्मदिन को उसी सत्र में गिनता है। 2 अप्रैल या उसके बाद जन्मे बच्चे की क्लास 1 अगले सत्र में आती है।',
      ],
      exampleH: 'उदाहरण',
      example: [
        'जन्म 31 मार्च 2021: 31 मार्च 2027 को उम्र ठीक 6 साल — 2027-28 में क्लास 1। जन्म 1 अप्रैल 2021: उम्र 5 साल 11 महीने 30 दिन, फिर भी KVS नियम से 2027-28 में क्लास 1।',
        'जन्म 2 अप्रैल 2021: 2027-28 में UKG/बालवाटिका-3 और क्लास 1 2028-29 में। जन्म 15 अगस्त 2022: 2027-28 में LKG और क्लास 1 2029-30 में।',
      ],
      more: [
        { h: 'एडमिशन से पहले ये बातें देखें', list: [
          'स्कूल का अपना नोटिस: उम्र किस तारीख़ को गिनी जाएगी (31 मार्च, या कुछ जगह 30 सितंबर या 31 जुलाई) — यह उसी में लिखा होता है।',
          'जन्म प्रमाण पत्र: नगर निगम या पंचायत का बना जन्म प्रमाण पत्र सबसे ज़रूरी काग़ज़ है। नाम या तारीख़ में ग़लती हो तो एडमिशन से पहले ठीक करवा लें।',
          'KVS में क्लास 1 और बालवाटिका का ऑनलाइन रजिस्ट्रेशन आम तौर पर मार्च में खुलता है और चुनाव लॉटरी से होता है — कोई टेस्ट या इंटरव्यू नहीं।',
          'दिव्यांग बच्चों (CWSN) को KVS में ऊपरी उम्र में 2 साल तक की छूट मिलती है।',
          'निजी स्कूलों में RTE की 25% सीटें (EWS/वंचित वर्ग) एंट्री क्लास में होती हैं; इनकी उम्र-सीमा राज्य का शिक्षा विभाग तय करता है।',
        ] },
        { h: 'बच्चा सीमा के पास हो तो क्या करें', p: [
          'अगर बच्चा कुछ ही दिनों से 6 साल से छोटा रह जाता है, तो ज़्यादातर सरकारी और केंद्रीय स्कूल छूट नहीं देते। ऐसे में एक और साल UKG/बालवाटिका-3 में रहना बच्चे के लिए बुरा नहीं है — NEP का पूरा तर्क यही है कि खेल-खेल में पढ़ाई के ये साल पढ़ने-लिखने की नींव बनाते हैं।',
          'अगर बच्चा पहले 5+ नियम से पढ़ रहा था और अब स्कूल बदल रहे हैं, तो नए स्कूल से पूछें कि वे पिछली क्लास को कैसे मानेंगे। कई राज्यों ने बदलाव के साल में पुराने बच्चों के लिए अलग नियम रखा है।',
        ] },
        { h: 'सत्र का साल कैसे चुनें', p: ['सत्र अप्रैल से मार्च चलता है। 2027-28 के एडमिशन के लिए "2027" लिखें — उम्र 31 मार्च 2027 को गिनी जाएगी। अगले साल की योजना बनानी हो तो 2028 लिखकर देखें।'] },
      ],
      faq: [
        ['2027-28 में क्लास 1 के लिए जन्मतिथि क्या होनी चाहिए?', 'NEP/KVS नियम से बच्चा 31 मार्च 2027 तक 6 साल का हो — यानी जन्म 1 अप्रैल 2021 या उससे पहले। KVS में ऊपरी सीमा 8 साल से कम है।'],
        ['नर्सरी के लिए कितनी उम्र चाहिए?', 'NEP ढाँचे में नर्सरी/बालवाटिका-1 के लिए 31 मार्च को 3 साल पूरे, और 4 साल से कम।'],
        ['क्या सब राज्यों में क्लास 1 की उम्र 6 साल है?', 'केंद्र ने सभी राज्यों से 6+ करने को कहा है और ज़्यादातर ने कर दिया है, पर कुछ जगह बदलाव धीरे-धीरे हो रहा है। अपने राज्य या स्कूल का नोटिस देखें।'],
        ['1 अप्रैल को जन्मे बच्चे का क्या होगा?', 'KVS के नोटिस के अनुसार 1 अप्रैल को जन्मा बच्चा भी उसी सत्र में पात्र है।'],
      ],
    },
    en: {
      title: 'School Admission Age Calculator 2027-28: Class 1, Nursery | NextGrade',
      desc: 'Enter your child’s date of birth to see which class fits in 2027-28: nursery, LKG, UKG or class 1. NEP and KVS rule: 6 years by 31 March for class 1.',
      h1: '🎒 School Admission Age Calculator',
      lead: 'Enter the date of birth and the session year to see the age on 31 March, the class for that session and the year your child can join class 1.',
      label: { dob: 'Child’s date of birth', y: 'Year the session starts (2027 = 2027-28)', rule: 'Rule' },
      opt: { nep: 'Class 1 = 6+ (NEP, KVS, most states)', old: 'Class 1 = 5+ (old rule, some schools)' },
      btn: 'Find the class',
      strings: { need: 'Please choose a valid date of birth.', year: 'Please enter the year the session starts, for example 2027.', young: 'This date of birth is after 31 March of that year.', age: 'Age on 31 March', years: 'years', months: 'months', days: 'days', cls: 'Class for session', one: 'Class 1 in session', plan: 'Year by year:', b1: 'Nursery / Balvatika-1', b2: 'LKG / Balvatika-2', b3: 'UKG / Balvatika-3', c1: 'Class 1', tooYoung: 'Too young for pre-school this session', older: 'Past the class 1 age: ask the school about class 2 or above', apr1: 'Born on 1 April: KVS counts this child as having completed the age on 31 March.', note: 'Rules differ by state and school. Check the admission notice of your school.' },
      introH: 'What age is needed for class 1',
      intro: [
        'The National Education Policy (NEP) 2020 uses a 5+3+3+4 structure. The first five years are the "foundational stage": three years of pre-school (nursery, LKG, UKG, or Balvatika 1, 2 and 3) and then classes 1 and 2. Pre-school starts at 3, so a child reaches class 1 at 6.',
        'The Ministry of Education wrote to every state in 2021, in 2023 and again on 15 February 2024, asking that class 1 admission happen only after the child turns 6. Kendriya Vidyalayas (KVS) follow this rule, and Delhi moved class 1 to 6+ from 2026-27. Some states and private schools are still making the change step by step, so you can also pick the "old rule" above.',
        'The age is usually counted on 31 March of the session year. For the 2027-28 session, schools look at the child’s age on 31 March 2027. This calculator counts the same way.',
      ],
      formulaH: 'How it is worked out',
      formula: [
        'First the child’s age on 31 March is found in years, months and days. Under the NEP rule: 3 to 4 years = nursery/Balvatika-1, 4 to 5 = LKG/Balvatika-2, 5 to 6 = UKG/Balvatika-3, and 6 to under 8 = class 1 (8 is the KVS upper limit). Under the old rule everything is one year earlier: class 1 = 5+.',
        'The KVS notice says a child born on 1 April is also eligible. So the calculator counts a 1 April birthday in the same session. A child born on 2 April or later joins class 1 one session later.',
      ],
      exampleH: 'Examples',
      example: [
        'Born 31 March 2021: exactly 6 on 31 March 2027, so class 1 in 2027-28. Born 1 April 2021: 5 years 11 months 30 days, but still class 1 in 2027-28 under the KVS rule.',
        'Born 2 April 2021: UKG/Balvatika-3 in 2027-28 and class 1 in 2028-29. Born 15 August 2022: LKG in 2027-28 and class 1 in 2029-30.',
      ],
      more: [
        { h: 'Check these before admission', list: [
          'The school’s own notice: it says on which date the age is counted (31 March, or in some places 30 September or 31 July).',
          'Birth certificate: the certificate from the municipality or panchayat is the key paper. Get any mistake in the name or date fixed before admission.',
          'KVS opens online registration for class 1 and Balvatika usually in March, and selection is by lottery — no test or interview.',
          'Children with special needs (CWSN) get up to 2 years of relaxation in the upper age limit at KVS.',
          'Private schools keep 25% of entry-class seats under the RTE Act for EWS and disadvantaged children; the state education department sets the age limits for these seats.',
        ] },
        { h: 'If your child is close to the cut-off', p: [
          'If the child misses 6 by a few days, most government and central schools do not relax the rule. One more year in UKG/Balvatika-3 is not a loss — the whole idea of the NEP is that these play-based years build the base for reading and maths.',
          'If the child studied under the 5+ rule and you are changing schools, ask the new school how they will treat the earlier class. Several states set separate rules for children caught in the change-over year.',
        ] },
        { h: 'Which session year to enter', p: ['A session runs from April to March. For 2027-28 admission enter "2027" — the age is counted on 31 March 2027. To plan ahead, try 2028.'] },
      ],
      faq: [
        ['What date of birth is needed for class 1 in 2027-28?', 'Under the NEP/KVS rule the child should be 6 by 31 March 2027, i.e. born on or before 1 April 2021. KVS keeps the upper limit below 8 years.'],
        ['What age is needed for nursery?', 'In the NEP structure, nursery/Balvatika-1 needs 3 completed years on 31 March and less than 4.'],
        ['Is the class 1 age 6 in every state?', 'The Centre has asked every state to make it 6+ and most have, but some are changing step by step. Check your state or school notice.'],
        ['What about a child born on 1 April?', 'The KVS notice says a child born on 1 April is also eligible in that session.'],
      ],
    },
    hinglish: {
      title: 'School Admission Age Calculator 2027-28 — Class 1, Nursery | NextGrade',
      desc: 'Bachche ki janamtithi daalein aur jaanein 2027-28 mein nursery, LKG, UKG ya class 1 — kismein admission hoga. NEP aur KVS: class 1 ke liye 31 March tak 6 saal.',
      h1: '🎒 School Admission Age Calculator',
      lead: 'Bachche ki janamtithi aur session ka saal daalein — pata chalega 31 March ko umar kitni hogi, is session mein kaunsi class milegi aur class 1 kis saal hogi.',
      label: { dob: 'Bachche ki janamtithi', y: 'Session kis saal shuru hoga (2027 = 2027-28)', rule: 'Niyam' },
      opt: { nep: 'Class 1 = 6+ (NEP, KVS, zyadatar rajya)', old: 'Class 1 = 5+ (purana niyam, kuch school)' },
      btn: 'Class dekhein',
      strings: { need: 'Kripya bachche ki sahi janamtithi chunein.', year: 'Kripya session ka saal likhein, jaise 2027.', young: 'Yeh janamtithi us saal ke 31 March ke baad ki hai.', age: '31 March ko umar', years: 'saal', months: 'mahine', days: 'din', cls: 'Session ki class', one: 'Class 1 kis session mein', plan: 'Saal-dar-saal:', b1: 'Nursery / Balvatika-1', b2: 'LKG / Balvatika-2', b3: 'UKG / Balvatika-3', c1: 'Class 1', tooYoung: 'Is session mein pre-school ke liye abhi chhota hai', older: 'Class 1 ki umar nikal gayi — school se class 2 ya upar ke baare mein poochhein', apr1: '1 April ko janam: KVS aise bachche ko bhi 31 March tak umar poori maanta hai.', note: 'Rajya aur school ke hisaab se niyam badalte hain. Apne school ka admission notice zaroor dekhein.' },
      introH: 'Class 1 ke liye kitni umar chahiye',
      intro: [
        'National Education Policy (NEP) 2020 mein padhai ka dhaancha 5+3+3+4 hai. Pehle 5 saal "foundational stage" hain — inmein 3 saal pre-school (nursery, LKG, UKG ya Balvatika 1, 2, 3) aur phir class 1 aur 2 aati hain. Pre-school 3 saal ki umar se shuru hota hai, isliye class 1 mein bachcha 6 saal ka hokar pahunchta hai.',
        'Shiksha mantralaya ne 2021, 2023 aur phir 15 February 2024 ko sabhi rajyon ko chitthi likhkar kaha ki class 1 mein admission 6 saal poore hone par hi ho. Kendriya Vidyalaya (KVS) yahi niyam maante hain, aur Delhi ne bhi 2026-27 se class 1 ke liye 6+ laagu kar diya hai. Phir bhi kuch rajya aur private school badlav dheere-dheere kar rahe hain, isliye upar "purana niyam" bhi chuna ja sakta hai.',
        'Umar aam taur par session wale saal ki 31 March ko gini jaati hai. Yaani 2027-28 session ke liye dekha jaata hai ki 31 March 2027 ko bachcha kitne saal ka hai. Yeh calculator wahi ginta hai.',
      ],
      formulaH: 'Hisaab kaise hota hai',
      formula: [
        'Pehle 31 March ko bachche ki umar saal, mahine aur din mein nikaali jaati hai. Phir NEP niyam mein: 3 se 4 saal = nursery/Balvatika-1, 4 se 5 = LKG/Balvatika-2, 5 se 6 = UKG/Balvatika-3, aur 6 se 8 saal se kam = class 1 (KVS ki upari seema 8 saal hai). Purane niyam mein sab ek saal pehle: class 1 = 5+.',
        'KVS ke notice mein likha hai ki 1 April ko janme bachche ko bhi paatra maana jayega. Isliye calculator 1 April wale janamdin ko usi session mein ginta hai. 2 April ya uske baad janme bachche ki class 1 agle session mein aati hai.',
      ],
      exampleH: 'Udaharan',
      example: [
        'Janam 31 March 2021: 31 March 2027 ko umar theek 6 saal — 2027-28 mein class 1. Janam 1 April 2021: umar 5 saal 11 mahine 30 din, phir bhi KVS niyam se 2027-28 mein class 1.',
        'Janam 2 April 2021: 2027-28 mein UKG/Balvatika-3 aur class 1 2028-29 mein. Janam 15 August 2022: 2027-28 mein LKG aur class 1 2029-30 mein.',
      ],
      more: [
        { h: 'Admission se pehle yeh baatein dekhein', list: [
          'School ka apna notice: umar kis tareekh ko gini jayegi (31 March, ya kuch jagah 30 September ya 31 July) — yeh usi mein likha hota hai.',
          'Janam praman patra: nagar nigam ya panchayat ka bana birth certificate sabse zaroori kaagaz hai. Naam ya tareekh mein galti ho to admission se pehle theek karwa lein.',
          'KVS mein class 1 aur Balvatika ka online registration aam taur par March mein khulta hai aur chunav lottery se hota hai — koi test ya interview nahi.',
          'Divyang bachchon (CWSN) ko KVS mein upari umar mein 2 saal tak ki chhoot milti hai.',
          'Private schoolon mein RTE ki 25% seatein (EWS/vanchit varg) entry class mein hoti hain; inki umar-seema rajya ka shiksha vibhag tay karta hai.',
        ] },
        { h: 'Bachcha seema ke paas ho to kya karein', p: [
          'Agar bachcha kuch hi dinon se 6 saal se chhota reh jaata hai, to zyadatar sarkari aur central school chhoot nahi dete. Aise mein ek aur saal UKG/Balvatika-3 mein rehna bachche ke liye bura nahi hai — NEP ka poora tark yahi hai ki khel-khel mein padhai ke yeh saal padhne-likhne ki neenv banaate hain.',
          'Agar bachcha pehle 5+ niyam se padh raha tha aur ab school badal rahe hain, to naye school se poochhein ki woh pichhli class ko kaise maanenge. Kai rajyon ne badlav ke saal mein purane bachchon ke liye alag niyam rakha hai.',
        ] },
        { h: 'Session ka saal kaise chunein', p: ['Session April se March chalta hai. 2027-28 ke admission ke liye "2027" likhein — umar 31 March 2027 ko gini jayegi. Agle saal ki planning karni ho to 2028 likhkar dekhein.'] },
      ],
      faq: [
        ['2027-28 mein class 1 ke liye janamtithi kya honi chahiye?', 'NEP/KVS niyam se bachcha 31 March 2027 tak 6 saal ka ho — yaani janam 1 April 2021 ya usse pehle. KVS mein upari seema 8 saal se kam hai.'],
        ['Nursery ke liye kitni umar chahiye?', 'NEP dhaanche mein nursery/Balvatika-1 ke liye 31 March ko 3 saal poore, aur 4 saal se kam.'],
        ['Kya sab rajyon mein class 1 ki umar 6 saal hai?', 'Kendra ne sabhi rajyon se 6+ karne ko kaha hai aur zyadatar ne kar diya hai, par kuch jagah badlav dheere-dheere ho raha hai. Apne rajya ya school ka notice dekhein.'],
        ['1 April ko janme bachche ka kya hoga?', 'KVS ke notice ke anusaar 1 April ko janma bachcha bhi usi session mein paatra hai.'],
      ],
    },
    bn: {
      title: 'স্কুল ভর্তির বয়স ক্যালকুলেটর ২০২৭-২৮ — ক্লাস ১, নার্সারি | NextGrade',
      desc: 'শিশুর জন্মতারিখ দিন, জানুন ২০২৭-২৮-এ নার্সারি, LKG, UKG না ক্লাস ১ — কোথায় ভর্তি হবে। NEP ও KVS নিয়ম: ক্লাস ১-এর জন্য ৩১ মার্চের মধ্যে ৬ বছর।',
      h1: '🎒 স্কুল ভর্তির বয়স ক্যালকুলেটর',
      lead: 'শিশুর জন্মতারিখ আর সেশনের বছর দিন — দেখুন ৩১ মার্চে বয়স কত হবে, এই সেশনে কোন ক্লাস আর ক্লাস ১ কোন বছরে।',
      label: { dob: 'শিশুর জন্মতারিখ', y: 'সেশন কোন বছরে শুরু (২০২৭ = ২০২৭-২৮)', rule: 'নিয়ম' },
      opt: { nep: 'ক্লাস ১ = ৬+ (NEP, KVS, বেশিরভাগ রাজ্য)', old: 'ক্লাস ১ = ৫+ (পুরোনো নিয়ম, কিছু স্কুল)' },
      btn: 'ক্লাস দেখুন',
      strings: { need: 'দয়া করে শিশুর সঠিক জন্মতারিখ বাছুন।', year: 'দয়া করে সেশনের বছর লিখুন, যেমন 2027।', young: 'এই জন্মতারিখ ওই বছরের ৩১ মার্চের পরে।', age: '৩১ মার্চে বয়স', years: 'বছর', months: 'মাস', days: 'দিন', cls: 'সেশনের ক্লাস', one: 'ক্লাস ১ কোন সেশনে', plan: 'বছর ধরে:', b1: 'নার্সারি / বালবাটিকা-১', b2: 'LKG / বালবাটিকা-২', b3: 'UKG / বালবাটিকা-৩', c1: 'ক্লাস ১', tooYoung: 'এই সেশনে প্রি-স্কুলের জন্য এখনও ছোট', older: 'ক্লাস ১-এর বয়স পেরিয়ে গেছে — স্কুলকে ক্লাস ২ বা ওপরের কথা জিজ্ঞেস করুন', apr1: '১ এপ্রিলে জন্ম: KVS এমন শিশুকেও ৩১ মার্চে বয়স পূর্ণ ধরে।', note: 'রাজ্য আর স্কুল অনুযায়ী নিয়ম আলাদা। স্কুলের ভর্তির নোটিস দেখে নিন।' },
      introH: 'ক্লাস ১-এর জন্য কত বয়স লাগে',
      intro: [
        'জাতীয় শিক্ষানীতি (NEP) ২০২০-তে পড়াশোনার কাঠামো ৫+৩+৩+৪। প্রথম ৫ বছর "ফাউন্ডেশনাল স্টেজ" — ৩ বছর প্রি-স্কুল (নার্সারি, LKG, UKG বা বালবাটিকা ১, ২, ৩), তারপর ক্লাস ১ আর ২। প্রি-স্কুল শুরু হয় ৩ বছরে, তাই ক্লাস ১-এ শিশু ৬ বছরে পৌঁছায়।',
        'শিক্ষা মন্ত্রক ২০২১, ২০২৩ আর ১৫ ফেব্রুয়ারি ২০২৪-এ সব রাজ্যকে চিঠি দিয়ে বলেছে ক্লাস ১-এ ভর্তি হবে ৬ বছর পূর্ণ হলে। কেন্দ্রীয় বিদ্যালয় (KVS) এই নিয়ম মানে। কিছু রাজ্য ও বেসরকারি স্কুল ধীরে ধীরে বদলাচ্ছে, তাই ওপরে "পুরোনো নিয়ম"-ও বাছা যায়।',
        'বয়স সাধারণত সেশনের বছরের ৩১ মার্চে গোনা হয়। ২০২৭-২৮ সেশনের জন্য দেখা হয় ৩১ মার্চ ২০২৭-এ শিশুর বয়স কত।',
      ],
      formulaH: 'হিসাব কীভাবে হয়',
      formula: [
        'NEP নিয়মে: ৩–৪ বছর = নার্সারি/বালবাটিকা-১, ৪–৫ = LKG/বালবাটিকা-২, ৫–৬ = UKG/বালবাটিকা-৩, ৬ থেকে ৮-এর কম = ক্লাস ১ (KVS-এর ঊর্ধ্বসীমা ৮)। পুরোনো নিয়মে সব এক বছর আগে: ক্লাস ১ = ৫+।',
        'KVS-এর নোটিস অনুযায়ী ১ এপ্রিলে জন্মানো শিশুও যোগ্য, তাই ক্যালকুলেটর তাকে একই সেশনে ধরে।',
      ],
      exampleH: 'উদাহরণ',
      example: [
        'জন্ম ৩১ মার্চ ২০২১: ৩১ মার্চ ২০২৭-এ ঠিক ৬ বছর — ২০২৭-২৮-এ ক্লাস ১। জন্ম ১ এপ্রিল ২০২১: KVS নিয়মে ২০২৭-২৮-এ ক্লাস ১।',
        'জন্ম ২ এপ্রিল ২০২১: ২০২৭-২৮-এ UKG, ক্লাস ১ ২০২৮-২৯-এ। জন্ম ১৫ আগস্ট ২০২২: ২০২৭-২৮-এ LKG, ক্লাস ১ ২০২৯-৩০-এ।',
      ],
      more: [
        { h: 'ভর্তির আগে দেখে নিন', list: [
          'স্কুলের নোটিসে বয়স কোন তারিখে গোনা হবে লেখা থাকে।',
          'পৌরসভা বা পঞ্চায়েতের জন্ম সার্টিফিকেট সবচেয়ে জরুরি; ভুল থাকলে আগে ঠিক করান।',
          'KVS-এ ক্লাস ১ ও বালবাটিকার অনলাইন রেজিস্ট্রেশন সাধারণত মার্চে, বাছাই লটারিতে।',
          'বেসরকারি স্কুলে RTE-র ২৫% আসন এন্ট্রি ক্লাসে থাকে।',
        ] },
      ],
      faq: [
        ['২০২৭-২৮-এ ক্লাস ১-এর জন্য জন্মতারিখ কী হওয়া দরকার?', 'NEP/KVS নিয়মে ৩১ মার্চ ২০২৭-এর মধ্যে ৬ বছর — মানে জন্ম ১ এপ্রিল ২০২১ বা তার আগে।'],
        ['নার্সারির জন্য কত বয়স?', 'NEP কাঠামোয় ৩১ মার্চে ৩ বছর পূর্ণ আর ৪-এর কম।'],
        ['সব রাজ্যে কি ক্লাস ১-এর বয়স ৬?', 'কেন্দ্র সব রাজ্যকে ৬+ করতে বলেছে, বেশিরভাগ করেছে; কিছু জায়গায় ধীরে বদল হচ্ছে।'],
      ],
    },
  },
  {
    slug: 'cbse-passing-marks', emoji: '📝', type: 'cbsepass', updated: UPD,
    fields: [
      { name: 'cls', kind: 'select', options: ['10', '12'] },
      { name: 'split', kind: 'select', options: ['80-20', '70-30', '60-40', '50-50', '100-0'] },
      { name: 'th', kind: 'number', step: '1' },
      { name: 'pr', kind: 'number', step: '1' },
    ],
    hi: {
      title: 'CBSE पासिंग मार्क्स कैलकुलेटर 2027 — 80 में से कितने | NextGrade',
      desc: 'CBSE क्लास 10 और 12 में पास होने के लिए थ्योरी और प्रैक्टिकल/इंटरनल में कितने नंबर चाहिए: 80/20 में 26, 70/30 में 23 और 10। अपने नंबर डालकर देखें पास या नहीं।',
      h1: '📝 CBSE पासिंग मार्क्स कैलकुलेटर',
      lead: 'क्लास और विषय का पैटर्न चुनें — पता चलेगा पास होने के लिए थ्योरी और प्रैक्टिकल/इंटरनल में कम से कम कितने नंबर चाहिए। अपने नंबर डालें तो नतीजा भी दिखेगा।',
      label: { cls: 'क्लास', split: 'विषय का पैटर्न (थ्योरी-प्रैक्टिकल/इंटरनल)', th: 'थ्योरी में आपके नंबर (ख़ाली छोड़ सकते हैं)', pr: 'प्रैक्टिकल/इंटरनल में आपके नंबर (ख़ाली छोड़ सकते हैं)' },
      opt: { '10': 'क्लास 10', '12': 'क्लास 12', '80-20': '80 थ्योरी + 20 इंटरनल', '70-30': '70 थ्योरी + 30 प्रैक्टिकल', '60-40': '60 थ्योरी + 40 प्रैक्टिकल', '50-50': '50 थ्योरी + 50 प्रैक्टिकल', '100-0': 'सिर्फ़ 100 थ्योरी' },
      btn: 'पासिंग मार्क्स देखें',
      strings: { thBad: 'थ्योरी के नंबर 0 से इतने के बीच हों:', prBad: 'प्रैक्टिकल/इंटरनल के नंबर 0 से इतने के बीच हों:', total: 'विषय में पास होने के लिए', thMin: 'थ्योरी: 33% —', prMin: 'प्रैक्टिकल/इंटरनल: 33% —', sep12: 'क्लास 12: थ्योरी और प्रैक्टिकल दोनों में अलग-अलग 33% चाहिए।', comb10: 'क्लास 10: 33% थ्योरी + इंटरनल मिलाकर गिना जाता है।', needTh: 'आपके इंटरनल के बाद थ्योरी में चाहिए', shortTh: 'थ्योरी में इतने नंबर कम:', shortPr: 'प्रैक्टिकल में इतने नंबर कम:', shortTot: 'कुल में इतने नंबर कम:', yourTot: 'आपका कुल', result: 'नतीजा', pass: 'पास ✅', fail: 'अभी पास नहीं ❌', supp12: 'क्लास 12 में जुलाई की सप्लीमेंट्री परीक्षा दे सकते हैं।', supp10: 'क्लास 10 में मई की दूसरी बोर्ड परीक्षा अगला मौक़ा है।', note: 'अपने साल का ताज़ा CBSE सर्कुलर ज़रूर देखें।' },
      introH: 'CBSE में पास होने का नियम',
      intro: [
        'CBSE में हर विषय में पास होने के लिए 100 में से कम से कम 33 नंबर चाहिए। असली उलझन यह है कि ये 33 नंबर थ्योरी और प्रैक्टिकल में कैसे बँटते हैं — और यह क्लास 10 और क्लास 12 में अलग है।',
        'क्लास 12 में CBSE के परीक्षा उपनियम (Examination Bye-Laws) कहते हैं कि जिन विषयों में प्रैक्टिकल है, उनमें थ्योरी में 33% और प्रैक्टिकल में 33% अलग-अलग लाना ज़रूरी है। यानी 70+30 वाले विषय में थ्योरी में 23 और प्रैक्टिकल में 10। प्रैक्टिकल में पूरे 30 आ जाएँ तब भी थ्योरी में 22 आए तो उस विषय में पास नहीं माना जाएगा।',
        'क्लास 10 में CBSE के फ़रवरी 2025 के FAQ के अनुसार 33% थ्योरी और इंटरनल असेसमेंट मिलाकर देखा जाता है। 80+20 वाले विषय में अगर इंटरनल में 18 हैं, तो थ्योरी में 15 आने पर भी कुल 33 हो जाते हैं। फिर भी थ्योरी में 26-27 का लक्ष्य रखना समझदारी है।',
      ],
      formulaH: 'हिसाब कैसे होता है',
      formula: [
        'हर हिस्से का 33% निकाला जाता है: 80 का 33% = 26.4, 70 का = 23.1, 30 का = 9.9, 20 का = 6.6। CBSE नंबर पूरे अंकों में देता है, इसलिए आम तौर पर 26, 23, 10 और 7 बताए जाते हैं। ऊपर कैलकुलेटर दोनों दिखाता है — सही 33% और उसका पूरा अंक।',
        'जो बच्चे सीमा पर हों वे एक नंबर ज़्यादा का लक्ष्य रखें: 80 में 27, 70 में 24। किनारे पर रहना कभी सुरक्षित नहीं होता।',
      ],
      exampleH: 'उदाहरण',
      example: [
        'क्लास 12, फ़िज़िक्स (70+30): थ्योरी 22, प्रैक्टिकल 28 — कुल 50 है, पर थ्योरी में 23 से 1 कम है, इसलिए विषय में पास नहीं।',
        'क्लास 10, गणित (80+20): इंटरनल 18 और थ्योरी 16 — कुल 34, पास। इंटरनल 18 और थ्योरी 12 — कुल 30, 3 नंबर कम।',
      ],
      more: [
        { h: 'फ़ेल हो जाएँ तो आगे क्या', list: [
          'क्लास 10: 2026 से साल में दो बोर्ड परीक्षाएँ हैं — फ़रवरी वाली ज़रूरी और मई वाली अपनी मर्ज़ी से। मई की परीक्षा में मुख्य विषयों (जैसे विज्ञान, गणित, सामाजिक विज्ञान, भाषाएँ) में से तय गिनती के विषय दोबारा दिए जा सकते हैं।',
          'क्लास 10 में विज्ञान, गणित या सामाजिक विज्ञान में से किसी में फ़ेल हों और छठा स्किल विषय पास हो, तो CBSE का नियम स्किल विषय के नंबर से बदलने का रहा है — रिज़ल्ट के समय स्कूल से पक्का करें।',
          'क्लास 12: जुलाई में सप्लीमेंट्री परीक्षा होती है। उसमें पास होने पर साल बचता है।',
          'ग्रेस मार्क्स की कोई पक्की गिनती नहीं होती; CBSE की मॉडरेशन नीति हर साल तय होती है। इस पर भरोसा करके कम तैयारी न करें।',
        ] },
        { h: 'इंटरनल और प्रैक्टिकल के नंबर कैसे बचाएँ', p: [
          'इंटरनल असेसमेंट के नंबर स्कूल पूरे साल की टेस्ट, प्रोजेक्ट, फ़ाइल और नोटबुक से देता है। इन्हें हल्के में न लें — क्लास 10 में यही नंबर थ्योरी की कमी पूरी करते हैं।',
          'प्रैक्टिकल फ़ाइल समय पर पूरी रखें, वाइवा के लिए हर प्रयोग का उद्देश्य और नतीजा याद रखें। क्लास 12 में प्रैक्टिकल में 33% आसानी से आ जाता है, पर फ़ाइल अधूरी हो तो नंबर कटते हैं।',
        ] },
        { h: 'अपने पैटर्न का कैसे पता करें', p: ['हर विषय का थ्योरी-प्रैक्टिकल बँटवारा CBSE के उस साल के सिलेबस (cbseacademic.nic.in) में लिखा होता है। ज़्यादातर क्लास 10 विषय 80+20 हैं; क्लास 12 में विज्ञान के विषय 70+30 और कुछ विषय 60+40 या 50+50।'] },
      ],
      faq: [
        ['CBSE में 80 में से कितने नंबर पर पास?', '80 का 33% = 26.4, इसलिए लगभग 26। क्लास 10 में यह इंटरनल के साथ मिलाकर गिना जाता है, क्लास 12 में अलग से।'],
        ['70 में से पासिंग मार्क्स कितने हैं?', '70 का 33% = 23.1, यानी 23। साथ में 30 वाले प्रैक्टिकल में 10 चाहिए (क्लास 12)।'],
        ['क्या क्लास 10 में थ्योरी में अलग से पास होना ज़रूरी है?', 'CBSE के फ़रवरी 2025 के FAQ के अनुसार नहीं — क्लास 10 में थ्योरी और इंटरनल मिलाकर 33% चाहिए। क्लास 12 में अलग-अलग।'],
        ['फ़ेल होने पर क्या होता है?', 'क्लास 10 में मई की दूसरी बोर्ड परीक्षा और क्लास 12 में जुलाई की सप्लीमेंट्री परीक्षा अगला मौक़ा है।'],
      ],
    },
    en: {
      title: 'CBSE Passing Marks Calculator 2027 — Pass Marks out of 80 | NextGrade',
      desc: 'CBSE class 10 and 12 pass marks in theory and practical/internal: 26 of 80, 23 of 70, 10 of 30. Enter your marks to see if you pass.',
      h1: '📝 CBSE Passing Marks Calculator',
      lead: 'Choose the class and the subject pattern to see the minimum marks needed in theory and practical/internal. Enter your marks to see the result too.',
      label: { cls: 'Class', split: 'Subject pattern (theory-practical/internal)', th: 'Your theory marks (optional)', pr: 'Your practical/internal marks (optional)' },
      opt: { '10': 'Class 10', '12': 'Class 12', '80-20': '80 theory + 20 internal', '70-30': '70 theory + 30 practical', '60-40': '60 theory + 40 practical', '50-50': '50 theory + 50 practical', '100-0': '100 theory only' },
      btn: 'Show pass marks',
      strings: { thBad: 'Theory marks must be between 0 and', prBad: 'Practical / internal marks must be between 0 and', total: 'Pass marks in the subject', thMin: 'Theory: 33% of', prMin: 'Practical / internal: 33% of', sep12: 'Class 12: you need 33% in theory and 33% in practical separately.', comb10: 'Class 10: the 33% is counted on theory + internal assessment together.', needTh: 'With your internal marks, theory needed', shortTh: 'Short in theory by', shortPr: 'Short in practical by', shortTot: 'Short in total by', yourTot: 'Your total', result: 'Result', pass: 'Pass ✅', fail: 'Not yet pass ❌', supp12: 'In class 12 you can take the supplementary exam in July.', supp10: 'In class 10 the second board exam in May is the next chance.', note: 'Check the latest CBSE circular for your year.' },
      introH: 'The CBSE pass rule',
      intro: [
        'In CBSE you need at least 33 out of 100 in every subject to pass. The real confusion is how those 33 marks are split between theory and practical — and that is different for class 10 and class 12.',
        'For class 12, the CBSE Examination Bye-Laws say that in subjects with practicals you must get 33% in theory and 33% in practical separately. So in a 70+30 subject you need 23 in theory and 10 in practical. Even with a full 30 in practical, 22 in theory is not a pass in that subject.',
        'For class 10, the CBSE FAQ of February 2025 says the 33% is counted on theory and internal assessment together. In an 80+20 subject, a student with 18 in internals reaches 33 with just 15 in theory. It is still wise to aim for 26–27 in theory.',
      ],
      formulaH: 'How it is worked out',
      formula: [
        '33% of each part: 33% of 80 = 26.4, of 70 = 23.1, of 30 = 9.9, of 20 = 6.6. CBSE gives whole marks, so the usual figures are 26, 23, 10 and 7. The calculator shows both — the exact 33% and the whole number.',
        'Students near the line should aim one mark higher: 27 of 80, 24 of 70. Sitting right on the edge is never safe.',
      ],
      exampleH: 'Examples',
      example: [
        'Class 12 physics (70+30): theory 22, practical 28 — total 50, but theory is 1 short of 23, so not a pass in the subject.',
        'Class 10 maths (80+20): internal 18 and theory 16 — total 34, pass. Internal 18 and theory 12 — total 30, 3 short.',
      ],
      more: [
        { h: 'If you fail, what next', list: [
          'Class 10: from 2026 there are two board exams a year — the February one is compulsory and the May one is optional. In May you can retake a limited number of main subjects (such as science, maths, social science and languages).',
          'Class 10: if you fail science, maths or social science and pass the sixth (skill) subject, CBSE’s rule has been to replace the failed subject with the skill subject — confirm with your school at result time.',
          'Class 12: the supplementary exam is held in July. Passing it saves the year.',
          'Grace marks are not a fixed number; CBSE sets its moderation policy every year. Do not prepare less counting on them.',
        ] },
        { h: 'Protect your internal and practical marks', p: [
          'The school gives internal assessment marks from tests, projects, files and notebooks across the year. Do not take them lightly — in class 10 these marks make up for a weak theory paper.',
          'Keep the practical file complete on time and, for the viva, remember the aim and result of each experiment. Getting 33% in class 12 practicals is usually easy, but an incomplete file costs marks.',
        ] },
        { h: 'How to find your subject’s pattern', p: ['The theory–practical split of every subject is in that year’s CBSE curriculum (cbseacademic.nic.in). Most class 10 subjects are 80+20; in class 12 the science subjects are 70+30 and some are 60+40 or 50+50.'] },
      ],
      faq: [
        ['What are CBSE pass marks out of 80?', '33% of 80 = 26.4, so about 26. In class 10 it is counted together with internals; in class 12 separately.'],
        ['What are the pass marks out of 70?', '33% of 70 = 23.1, i.e. 23, plus 10 of 30 in the practical (class 12).'],
        ['Do I have to pass theory separately in class 10?', 'Not per the CBSE FAQ of February 2025 — in class 10 you need 33% of theory and internals together. In class 12, separately.'],
        ['What happens if I fail?', 'In class 10 the second board exam in May, and in class 12 the July supplementary exam, is the next chance.'],
      ],
    },
    hinglish: {
      title: 'CBSE Passing Marks Calculator 2027 — 80 Mein Se Kitne | NextGrade',
      desc: 'CBSE class 10 aur 12 mein pass hone ke liye theory aur practical/internal mein kitne number chahiye: 80 mein 26, 70 mein 23, 30 mein 10. Apne number daalkar dekhein.',
      h1: '📝 CBSE Passing Marks Calculator',
      lead: 'Class aur subject ka pattern chunein — pata chalega pass hone ke liye theory aur practical/internal mein kam se kam kitne number chahiye. Apne number daalein to result bhi dikhega.',
      label: { cls: 'Class', split: 'Subject ka pattern (theory-practical/internal)', th: 'Theory mein aapke number (khaali chhod sakte hain)', pr: 'Practical/internal mein aapke number (khaali chhod sakte hain)' },
      opt: { '10': 'Class 10', '12': 'Class 12', '80-20': '80 theory + 20 internal', '70-30': '70 theory + 30 practical', '60-40': '60 theory + 40 practical', '50-50': '50 theory + 50 practical', '100-0': 'Sirf 100 theory' },
      btn: 'Passing marks dekhein',
      strings: { thBad: 'Theory ke number 0 se itne ke beech hon:', prBad: 'Practical/internal ke number 0 se itne ke beech hon:', total: 'Subject mein pass hone ke liye', thMin: 'Theory: 33% —', prMin: 'Practical/internal: 33% —', sep12: 'Class 12: theory aur practical dono mein alag-alag 33% chahiye.', comb10: 'Class 10: 33% theory + internal milakar gina jaata hai.', needTh: 'Aapke internal ke baad theory mein chahiye', shortTh: 'Theory mein itne number kam:', shortPr: 'Practical mein itne number kam:', shortTot: 'Total mein itne number kam:', yourTot: 'Aapka total', result: 'Result', pass: 'Pass ✅', fail: 'Abhi pass nahi ❌', supp12: 'Class 12 mein July ki supplementary exam de sakte hain.', supp10: 'Class 10 mein May ki doosri board exam agla mauka hai.', note: 'Apne saal ka taaza CBSE circular zaroor dekhein.' },
      introH: 'CBSE mein pass hone ka niyam',
      intro: [
        'CBSE mein har subject mein pass hone ke liye 100 mein se kam se kam 33 number chahiye. Asli uljhan yeh hai ki yeh 33 number theory aur practical mein kaise bantte hain — aur yeh class 10 aur class 12 mein alag hai.',
        'Class 12 mein CBSE ke Examination Bye-Laws kehte hain ki jin subjects mein practical hai, unmein theory mein 33% aur practical mein 33% alag-alag laana zaroori hai. Yaani 70+30 wale subject mein theory mein 23 aur practical mein 10. Practical mein poore 30 aa jaayein tab bhi theory mein 22 aaye to us subject mein pass nahi maana jayega.',
        'Class 10 mein CBSE ke February 2025 ke FAQ ke anusaar 33% theory aur internal assessment milakar dekha jaata hai. 80+20 wale subject mein agar internal mein 18 hain, to theory mein 15 aane par bhi total 33 ho jaate hain. Phir bhi theory mein 26-27 ka target rakhna samajhdaari hai.',
      ],
      formulaH: 'Hisaab kaise hota hai',
      formula: [
        'Har hisse ka 33% nikaala jaata hai: 80 ka 33% = 26.4, 70 ka = 23.1, 30 ka = 9.9, 20 ka = 6.6. CBSE number poore ankon mein deta hai, isliye aam taur par 26, 23, 10 aur 7 bataye jaate hain. Calculator dono dikhata hai — sahi 33% aur uska poora ank.',
        'Jo bachche seema par hon woh ek number zyada ka target rakhein: 80 mein 27, 70 mein 24. Kinaare par rehna kabhi safe nahi hota.',
      ],
      exampleH: 'Udaharan',
      example: [
        'Class 12 physics (70+30): theory 22, practical 28 — total 50 hai, par theory mein 23 se 1 kam hai, isliye subject mein pass nahi.',
        'Class 10 maths (80+20): internal 18 aur theory 16 — total 34, pass. Internal 18 aur theory 12 — total 30, 3 number kam.',
      ],
      more: [
        { h: 'Fail ho jaayein to aage kya', list: [
          'Class 10: 2026 se saal mein do board exams hain — February wali zaroori aur May wali apni marzi se. May ki exam mein main subjects (jaise science, maths, social science, bhashayein) mein se tay ginti ke subject dobara diye ja sakte hain.',
          'Class 10 mein science, maths ya social science mein se kisi mein fail hon aur chhatha skill subject pass ho, to CBSE ka niyam skill subject ke number se badalne ka raha hai — result ke samay school se pakka karein.',
          'Class 12: July mein supplementary exam hoti hai. Usmein pass hone par saal bachta hai.',
          'Grace marks ki koi pakki ginti nahi hoti; CBSE ki moderation policy har saal tay hoti hai. Is par bharosa karke kam taiyari na karein.',
        ] },
        { h: 'Internal aur practical ke number kaise bachayein', p: [
          'Internal assessment ke number school poore saal ki test, project, file aur notebook se deta hai. Inhe halke mein na lein — class 10 mein yahi number theory ki kami poori karte hain.',
          'Practical file samay par poori rakhein, viva ke liye har experiment ka uddeshya aur result yaad rakhein. Class 12 mein practical mein 33% aasaani se aa jaata hai, par file adhoori ho to number katte hain.',
        ] },
        { h: 'Apne pattern ka kaise pata karein', p: ['Har subject ka theory-practical bantwara CBSE ke us saal ke syllabus (cbseacademic.nic.in) mein likha hota hai. Zyadatar class 10 subjects 80+20 hain; class 12 mein science ke subjects 70+30 aur kuch 60+40 ya 50+50.'] },
      ],
      faq: [
        ['CBSE mein 80 mein se kitne number par pass?', '80 ka 33% = 26.4, isliye lagbhag 26. Class 10 mein yeh internal ke saath milakar gina jaata hai, class 12 mein alag se.'],
        ['70 mein se passing marks kitne hain?', '70 ka 33% = 23.1, yaani 23. Saath mein 30 wale practical mein 10 chahiye (class 12).'],
        ['Kya class 10 mein theory mein alag se pass hona zaroori hai?', 'CBSE ke February 2025 ke FAQ ke anusaar nahi — class 10 mein theory aur internal milakar 33% chahiye. Class 12 mein alag-alag.'],
        ['Fail hone par kya hota hai?', 'Class 10 mein May ki doosri board exam aur class 12 mein July ki supplementary exam agla mauka hai.'],
      ],
    },
    bn: {
      title: 'CBSE পাস মার্কস ক্যালকুলেটর ২০২৭ — ৮০-র মধ্যে কত | NextGrade',
      desc: 'CBSE ক্লাস ১০ ও ১২-এ পাস করতে থিওরি আর প্র্যাকটিক্যাল/ইন্টারনালে কত নম্বর লাগে: ৮০-তে ২৬, ৭০-এ ২৩, ৩০-এ ১০। নিজের নম্বর দিয়ে দেখুন।',
      h1: '📝 CBSE পাস মার্কস ক্যালকুলেটর',
      lead: 'ক্লাস আর বিষয়ের প্যাটার্ন বাছুন — দেখুন পাস করতে থিওরি আর প্র্যাকটিক্যাল/ইন্টারনালে অন্তত কত নম্বর লাগবে।',
      label: { cls: 'ক্লাস', split: 'বিষয়ের প্যাটার্ন (থিওরি-প্র্যাকটিক্যাল/ইন্টারনাল)', th: 'থিওরিতে আপনার নম্বর (ঐচ্ছিক)', pr: 'প্র্যাকটিক্যাল/ইন্টারনালে আপনার নম্বর (ঐচ্ছিক)' },
      opt: { '10': 'ক্লাস ১০', '12': 'ক্লাস ১২', '80-20': '৮০ থিওরি + ২০ ইন্টারনাল', '70-30': '৭০ থিওরি + ৩০ প্র্যাকটিক্যাল', '60-40': '৬০ থিওরি + ৪০ প্র্যাকটিক্যাল', '50-50': '৫০ থিওরি + ৫০ প্র্যাকটিক্যাল', '100-0': 'শুধু ১০০ থিওরি' },
      btn: 'পাস মার্কস দেখুন',
      strings: { thBad: 'থিওরির নম্বর 0 থেকে এর মধ্যে হবে:', prBad: 'প্র্যাকটিক্যাল/ইন্টারনালের নম্বর 0 থেকে এর মধ্যে হবে:', total: 'বিষয়ে পাস করতে', thMin: 'থিওরি: 33% —', prMin: 'প্র্যাকটিক্যাল/ইন্টারনাল: 33% —', sep12: 'ক্লাস ১২: থিওরি আর প্র্যাকটিক্যালে আলাদা করে ৩৩% লাগে।', comb10: 'ক্লাস ১০: থিওরি + ইন্টারনাল মিলিয়ে ৩৩% গোনা হয়।', needTh: 'আপনার ইন্টারনালের পরে থিওরিতে লাগবে', shortTh: 'থিওরিতে এত নম্বর কম:', shortPr: 'প্র্যাকটিক্যালে এত নম্বর কম:', shortTot: 'মোটে এত নম্বর কম:', yourTot: 'আপনার মোট', result: 'ফল', pass: 'পাস ✅', fail: 'এখনও পাস নয় ❌', supp12: 'ক্লাস ১২-এ জুলাইয়ের সাপ্লিমেন্টারি পরীক্ষা দেওয়া যায়।', supp10: 'ক্লাস ১০-এ মে-র দ্বিতীয় বোর্ড পরীক্ষা পরের সুযোগ।', note: 'নিজের বছরের সর্বশেষ CBSE সার্কুলার দেখে নিন।' },
      introH: 'CBSE-তে পাসের নিয়ম',
      intro: [
        'CBSE-তে প্রতিটি বিষয়ে ১০০-র মধ্যে অন্তত ৩৩ লাগে। কিন্তু ক্লাস ১০ আর ১২-এ থিওরি-প্র্যাকটিক্যালের ভাগ আলাদা।',
        'ক্লাস ১২-এ CBSE-র পরীক্ষা উপবিধি অনুযায়ী প্র্যাকটিক্যাল থাকা বিষয়ে থিওরিতে ৩৩% আর প্র্যাকটিক্যালে ৩৩% আলাদা করে লাগে — ৭০+৩০-এ থিওরিতে ২৩, প্র্যাকটিক্যালে ১০।',
        'ক্লাস ১০-এ CBSE-র ফেব্রুয়ারি ২০২৫-এর FAQ অনুযায়ী থিওরি আর ইন্টারনাল মিলিয়ে ৩৩% দেখা হয়। তবু থিওরিতে ২৬-২৭-এর লক্ষ্য রাখা ভালো।',
      ],
      formulaH: 'হিসাব কীভাবে হয়',
      formula: ['৮০-র ৩৩% = ২৬.৪, ৭০-এর = ২৩.১, ৩০-এর = ৯.৯, ২০-র = ৬.৬। CBSE পূর্ণ নম্বর দেয়, তাই সাধারণত ২৬, ২৩, ১০ আর ৭ বলা হয়। সীমায় থাকলে এক নম্বর বেশির লক্ষ্য রাখুন।'],
      exampleH: 'উদাহরণ',
      example: ['ক্লাস ১২ ফিজিক্স (৭০+৩০): থিওরি ২২, প্র্যাকটিক্যাল ২৮ — মোট ৫০, কিন্তু থিওরিতে ১ কম, তাই পাস নয়।', 'ক্লাস ১০ অঙ্ক (৮০+২০): ইন্টারনাল ১৮ আর থিওরি ১৬ — মোট ৩৪, পাস।'],
      more: [
        { h: 'ফেল করলে কী', list: ['ক্লাস ১০: ২০২৬ থেকে বছরে দুটি বোর্ড পরীক্ষা — ফেব্রুয়ারিরটি বাধ্যতামূলক, মে-রটি ঐচ্ছিক।', 'ক্লাস ১২: জুলাইয়ে সাপ্লিমেন্টারি পরীক্ষা।', 'গ্রেস মার্কসের নির্দিষ্ট সংখ্যা নেই; এর ভরসায় কম প্রস্তুতি নয়।'] },
      ],
      faq: [
        ['CBSE-তে ৮০-র মধ্যে কত পেলে পাস?', '৮০-র ৩৩% = ২৬.৪, তাই প্রায় ২৬। ক্লাস ১০-এ ইন্টারনাল মিলিয়ে, ক্লাস ১২-এ আলাদা।'],
        ['৭০-এর মধ্যে পাস মার্কস কত?', '৭০-এর ৩৩% = ২৩.১, মানে ২৩; সঙ্গে ৩০-এর প্র্যাকটিক্যালে ১০ (ক্লাস ১২)।'],
        ['ফেল করলে কী হয়?', 'ক্লাস ১০-এ মে-র দ্বিতীয় বোর্ড পরীক্ষা, ক্লাস ১২-এ জুলাইয়ের সাপ্লিমেন্টারি।'],
      ],
    },
  },
  {
    slug: 'financial-year', emoji: '📅', type: 'fyear', updated: UPD,
    fields: [
      { name: 'd', kind: 'date' },
    ],
    hi: {
      title: 'फ़ाइनेंशियल ईयर कैलकुलेटर — FY, टैक्स ईयर, AY | NextGrade',
      desc: 'कोई भी तारीख़ डालें: किस फ़ाइनेंशियल ईयर (FY) और टैक्स ईयर में है, पुराना AY, तिमाही और ITR की आख़िरी तारीख़ — इनकम-टैक्स एक्ट 2025 के हिसाब से।',
      h1: '📅 फ़ाइनेंशियल ईयर (FY) और टैक्स ईयर कैलकुलेटर',
      lead: 'तारीख़ चुनें (ख़ाली छोड़ें तो आज की तारीख़ ली जाएगी) — पता चलेगा FY, नया "टैक्स ईयर", पुराना AY, तिमाही, साल ख़त्म होने में कितने दिन और रिटर्न की आख़िरी तारीख़।',
      label: { d: 'तारीख़ (ख़ाली = आज)' },
      btn: 'FY देखें',
      strings: { need: 'कृपया सही तारीख़ चुनें।', fy: 'फ़ाइनेंशियल ईयर (FY)', ty: 'टैक्स ईयर (इनकम-टैक्स एक्ट, 2025)', tyw: 'टैक्स ईयर', ayOld: 'पुराने तरीक़े से यही साल', ay: 'असेसमेंट ईयर (AY), इनकम-टैक्स एक्ट 1961', q: 'तिमाही', q1: 'Q1 (अप्रैल–जून)', q2: 'Q2 (जुलाई–सितंबर)', q3: 'Q3 (अक्टूबर–दिसंबर)', q4: 'Q4 (जनवरी–मार्च)', left: 'साल ख़त्म होने में दिन (31 मार्च तक)', dueSal: 'रिटर्न की आख़िरी तारीख़: नौकरी आदि, ऑडिट नहीं', dueBiz: 'रिटर्न की आख़िरी तारीख़: बिज़नेस, ऑडिट नहीं', dueAud: 'रिटर्न की आख़िरी तारीख़: ऑडिट वाले', jul: '31 जुलाई', aug: '31 अगस्त', oct: '31 अक्टूबर', newAct: '1 अप्रैल 2026 से की कमाई इनकम-टैक्स एक्ट, 2025 में आती है, जिसमें PY और AY की जगह एक "टैक्स ईयर" है।', oldAct: '31 मार्च 2026 तक की कमाई पुराने इनकम-टैक्स एक्ट, 1961 (PY और AY) में रहती है।' },
      introH: 'FY, AY और नया "टैक्स ईयर"',
      intro: [
        'भारत में सरकारी हिसाब-किताब का साल 1 अप्रैल से 31 मार्च तक चलता है — इसे फ़ाइनेंशियल ईयर (FY) या वित्त वर्ष कहते हैं। जनवरी 2027 की कोई तारीख़ FY 2026-27 में आती है, क्योंकि यह साल 1 अप्रैल 2026 को शुरू हुआ और 31 मार्च 2027 को ख़त्म होगा।',
        'पुराने इनकम-टैक्स एक्ट, 1961 में दो शब्द थे: "पिछला वर्ष" (PY) यानी जिस साल कमाई हुई, और "असेसमेंट ईयर" (AY) यानी अगला साल, जिसमें उस कमाई का टैक्स हिसाब होता था। FY 2025-26 की कमाई का AY 2026-27 था। बहुत लोग इन दोनों को मिला देते थे।',
        'इनकम-टैक्स एक्ट, 2025 1 अप्रैल 2026 से लागू है और उसने PY और AY दोनों हटाकर एक ही शब्द रखा है — "टैक्स ईयर"। टैक्स ईयर भी 1 अप्रैल से 31 मार्च तक चलता है। यानी अप्रैल 2026 से मार्च 2027 की कमाई "टैक्स ईयर 2026-27" की है, और उसका रिटर्न जुलाई 2027 तक भरना है। 31 मार्च 2026 तक की कमाई पुराने क़ानून में ही रहेगी — उसका AY 2026-27 है।',
      ],
      formulaH: 'हिसाब कैसे होता है',
      formula: [
        'अगर तारीख़ अप्रैल से दिसंबर के बीच है, तो FY उसी साल से शुरू होता है (जैसे 10 अगस्त 2026 → 2026-27)। जनवरी से मार्च के बीच हो, तो FY पिछले साल से शुरू होता है (जैसे 10 फ़रवरी 2027 → 2026-27)। AY हमेशा FY से एक साल आगे होता है।',
        'तिमाहियाँ: Q1 अप्रैल–जून, Q2 जुलाई–सितंबर, Q3 अक्टूबर–दिसंबर, Q4 जनवरी–मार्च। TDS रिटर्न और GST की कई तारीख़ें इन्हीं तिमाहियों से चलती हैं।',
      ],
      exampleH: 'उदाहरण',
      example: [
        '1 जनवरी 2027: FY 2026-27 = टैक्स ईयर 2026-27 (पुराने तरीक़े से AY 2027-28), Q4, 31 मार्च तक 89 दिन, नौकरी वालों का रिटर्न 31 जुलाई 2027 तक।',
        '10 फ़रवरी 2026: FY 2025-26, AY 2026-27 — यह कमाई पुराने 1961 वाले क़ानून में है, और इसका रिटर्न 31 जुलाई 2026 तक था।',
      ],
      more: [
        { h: 'रिटर्न और टैक्स की ज़रूरी तारीख़ें', list: [
          '31 जुलाई: नौकरी, पेंशन, ब्याज जैसी कमाई वाले जिनका ऑडिट नहीं होता (ITR-1, ITR-2)।',
          '31 अगस्त: बिना ऑडिट वाले बिज़नेस और प्रोफ़ेशन वाले — फ़ाइनेंस एक्ट 2026 ने यह तारीख़ 31 जुलाई से बढ़ाकर पक्की की।',
          '31 अक्टूबर: जिनके खाते का टैक्स ऑडिट होता है।',
          'एडवांस टैक्स की किस्तें: 15 जून तक 15%, 15 सितंबर तक 45%, 15 दिसंबर तक 75% और 15 मार्च तक 100%।',
          'तारीख़ निकल जाए तो लेट फ़ीस और ब्याज लगता है; देर से रिटर्न की अंतिम तारीख़ इनकम-टैक्स पोर्टल पर देखें।',
        ] },
        { h: 'रोज़मर्रा में FY कहाँ काम आता है', p: [
          'फ़ॉर्म 16, बैंक का ब्याज प्रमाण पत्र, 80C की रसीदें, किराए की रसीद — सब पर FY लिखा होता है। 80C की छूट के लिए निवेश उसी FY में 31 मार्च तक करना होता है, इसलिए मार्च में PPF, ELSS और बीमा की भीड़ लगती है।',
          'कंपनियाँ सालाना नतीजे, बजट और वेतन बढ़ोतरी भी इसी FY से करती हैं। केंद्र का बजट फ़रवरी में आता है और 1 अप्रैल से नया FY शुरू होते ही लागू होता है।',
        ] },
        { h: 'फ़ॉर्म में कौन-सा साल लिखें', p: ['अप्रैल 2026 से पहले की कमाई के पुराने काग़ज़ों में AY ही लिखा मिलेगा — वही सही है। नए क़ानून वाले फ़ॉर्म में "टैक्स ईयर" लिखा होगा, और वह FY जैसा ही है। शक हो तो इनकम-टैक्स पोर्टल (incometax.gov.in) पर फ़ॉर्म के साथ दी गई जानकारी देखें।'] },
      ],
      faq: [
        ['अभी कौन-सा फ़ाइनेंशियल ईयर चल रहा है?', '1 अप्रैल 2026 से 31 मार्च 2027 तक FY 2026-27 चल रहा है। 1 अप्रैल 2027 से FY 2027-28 शुरू होगा।'],
        ['टैक्स ईयर क्या है?', 'इनकम-टैक्स एक्ट, 2025 (1 अप्रैल 2026 से लागू) में PY और AY की जगह आया एक शब्द। टैक्स ईयर 2026-27 = 1 अप्रैल 2026 से 31 मार्च 2027।'],
        ['FY 2025-26 का AY क्या है?', 'AY 2026-27। यह कमाई पुराने 1961 वाले क़ानून में रहती है।'],
        ['नौकरी वालों का रिटर्न कब तक भरना है?', 'बिना ऑडिट वालों का 31 जुलाई तक — टैक्स ईयर 2026-27 का 31 जुलाई 2027 तक।'],
      ],
    },
    en: {
      title: 'Financial Year Calculator — FY, Tax Year, AY | NextGrade',
      desc: 'Enter any date to see its financial year (FY) and tax year, the old-style AY, the quarter and the ITR due dates, under the Income-tax Act, 2025.',
      h1: '📅 Financial Year (FY) and Tax Year Calculator',
      lead: 'Pick a date (leave it empty for today) to see the FY, the new "tax year", the old AY, the quarter, days left in the year and the return due dates.',
      label: { d: 'Date (empty = today)' },
      btn: 'Find the FY',
      strings: { need: 'Please choose a valid date.', fy: 'Financial year (FY)', ty: 'Tax year (Income-tax Act, 2025)', tyw: 'Tax year', ayOld: 'Same year in the old AY style', ay: 'Assessment year (AY), Income-tax Act 1961', q: 'Quarter', q1: 'Q1 (April–June)', q2: 'Q2 (July–September)', q3: 'Q3 (October–December)', q4: 'Q4 (January–March)', left: 'Days left in this year (to 31 March)', dueSal: 'Return due: salary etc., no audit', dueBiz: 'Return due: business, no audit', dueAud: 'Return due: audit cases', jul: '31 July', aug: '31 August', oct: '31 October', newAct: 'Income from 1 April 2026 falls under the Income-tax Act, 2025, which uses one “tax year” instead of PY and AY.', oldAct: 'Income up to 31 March 2026 stays under the Income-tax Act, 1961 (PY and AY).' },
      introH: 'FY, AY and the new "tax year"',
      intro: [
        'In India the government’s accounting year runs from 1 April to 31 March — the financial year (FY). Any date in January 2027 falls in FY 2026-27, because that year began on 1 April 2026 and ends on 31 March 2027.',
        'The old Income-tax Act, 1961 used two terms: the "previous year" (PY), when the income was earned, and the "assessment year" (AY), the next year, in which it was assessed. Income of FY 2025-26 belonged to AY 2026-27. Many people mixed the two up.',
        'The Income-tax Act, 2025 came into force on 1 April 2026 and replaced both with one term — the "tax year". A tax year also runs from 1 April to 31 March. So income from April 2026 to March 2027 is "tax year 2026-27", and its return is due by July 2027. Income up to 31 March 2026 stays under the old law, with AY 2026-27.',
      ],
      formulaH: 'How it is worked out',
      formula: [
        'If the date is between April and December, the FY starts that calendar year (10 August 2026 → 2026-27). If it is between January and March, the FY started the year before (10 February 2027 → 2026-27). The AY is always one year after the FY.',
        'Quarters: Q1 April–June, Q2 July–September, Q3 October–December, Q4 January–March. TDS returns and several GST dates follow these quarters.',
      ],
      exampleH: 'Examples',
      example: [
        '1 January 2027: FY 2026-27 = tax year 2026-27 (AY 2027-28 in the old style), Q4, 89 days to 31 March, salaried return due 31 July 2027.',
        '10 February 2026: FY 2025-26, AY 2026-27 — this income is under the old 1961 Act, and its return was due by 31 July 2026.',
      ],
      more: [
        { h: 'Key return and tax dates', list: [
          '31 July: salary, pension and interest income with no audit (ITR-1, ITR-2).',
          '31 August: business and profession with no audit — the Finance Act 2026 moved this from 31 July for good.',
          '31 October: accounts that need a tax audit.',
          'Advance tax: 15% by 15 June, 45% by 15 September, 75% by 15 December and 100% by 15 March.',
          'Missing a date brings a late fee and interest; check the last date for a belated return on the income-tax portal.',
        ] },
        { h: 'Where the FY shows up every day', p: [
          'Form 16, bank interest certificates, 80C receipts and rent receipts all carry the FY. To claim 80C, the investment must be made within the FY, by 31 March — which is why March sees a rush into PPF, ELSS and insurance.',
          'Companies report results, set budgets and give raises by FY too. The Union Budget comes in February and takes effect when the new FY starts on 1 April.',
        ] },
        { h: 'Which year to write on a form', p: ['Old papers for income before April 2026 will show the AY — that is still correct for them. Forms under the new law say "tax year", which matches the FY. If unsure, read the help given with the form on the income-tax portal (incometax.gov.in).'] },
      ],
      faq: [
        ['Which financial year is running now?', 'FY 2026-27 runs from 1 April 2026 to 31 March 2027. FY 2027-28 starts on 1 April 2027.'],
        ['What is a tax year?', 'The single term in the Income-tax Act, 2025 (in force from 1 April 2026) that replaces PY and AY. Tax year 2026-27 = 1 April 2026 to 31 March 2027.'],
        ['What is the AY for FY 2025-26?', 'AY 2026-27. That income stays under the old 1961 Act.'],
        ['When is the salaried return due?', 'By 31 July for non-audit cases — for tax year 2026-27, by 31 July 2027.'],
      ],
    },
    hinglish: {
      title: 'FY Calculator — Kaunsa Financial Year, Tax Year, AY | NextGrade',
      desc: 'Koi bhi tareekh daalein: kis financial year (FY) aur tax year mein hai, purana AY, quarter aur ITR ki aakhri tareekh — Income-tax Act 2025 ke hisaab se.',
      h1: '📅 Financial Year (FY) aur Tax Year Calculator',
      lead: 'Tareekh chunein (khaali chhodein to aaj ki tareekh li jayegi) — pata chalega FY, naya "tax year", purana AY, quarter, saal khatam hone mein kitne din aur return ki aakhri tareekh.',
      label: { d: 'Tareekh (khaali = aaj)' },
      btn: 'FY dekhein',
      strings: { need: 'Kripya sahi tareekh chunein.', fy: 'Financial year (FY)', ty: 'Tax year (Income-tax Act, 2025)', tyw: 'Tax year', ayOld: 'Purane tareeke se yahi saal', ay: 'Assessment year (AY), Income-tax Act 1961', q: 'Quarter', q1: 'Q1 (April–June)', q2: 'Q2 (July–September)', q3: 'Q3 (October–December)', q4: 'Q4 (January–March)', left: 'Saal khatam hone mein din (31 March tak)', dueSal: 'Return ki aakhri tareekh: naukri aadi, audit nahi', dueBiz: 'Return ki aakhri tareekh: business, audit nahi', dueAud: 'Return ki aakhri tareekh: audit wale', jul: '31 July', aug: '31 August', oct: '31 October', newAct: '1 April 2026 se ki kamai Income-tax Act, 2025 mein aati hai, jismein PY aur AY ki jagah ek "tax year" hai.', oldAct: '31 March 2026 tak ki kamai purane Income-tax Act, 1961 (PY aur AY) mein rehti hai.' },
      introH: 'FY, AY aur naya "tax year"',
      intro: [
        'Bharat mein sarkari hisaab-kitaab ka saal 1 April se 31 March tak chalta hai — ise financial year (FY) ya vitt varsh kehte hain. January 2027 ki koi tareekh FY 2026-27 mein aati hai, kyunki yeh saal 1 April 2026 ko shuru hua aur 31 March 2027 ko khatam hoga.',
        'Purane Income-tax Act, 1961 mein do shabd the: "previous year" (PY) yaani jis saal kamai hui, aur "assessment year" (AY) yaani agla saal, jismein us kamai ka tax hisaab hota tha. FY 2025-26 ki kamai ka AY 2026-27 tha. Bahut log in dono ko mila dete the.',
        'Income-tax Act, 2025 1 April 2026 se laagu hai aur usne PY aur AY dono hatakar ek hi shabd rakha hai — "tax year". Tax year bhi 1 April se 31 March tak chalta hai. Yaani April 2026 se March 2027 ki kamai "tax year 2026-27" ki hai, aur uska return July 2027 tak bharna hai. 31 March 2026 tak ki kamai purane kaanoon mein hi rahegi — uska AY 2026-27 hai.',
      ],
      formulaH: 'Hisaab kaise hota hai',
      formula: [
        'Agar tareekh April se December ke beech hai, to FY usi saal se shuru hota hai (jaise 10 August 2026 → 2026-27). January se March ke beech ho, to FY pichhle saal se shuru hota hai (jaise 10 February 2027 → 2026-27). AY hamesha FY se ek saal aage hota hai.',
        'Quarters: Q1 April–June, Q2 July–September, Q3 October–December, Q4 January–March. TDS return aur GST ki kai tareekhein inhi quarters se chalti hain.',
      ],
      exampleH: 'Udaharan',
      example: [
        '1 January 2027: FY 2026-27 = tax year 2026-27 (purane tareeke se AY 2027-28), Q4, 31 March tak 89 din, naukri walon ka return 31 July 2027 tak.',
        '10 February 2026: FY 2025-26, AY 2026-27 — yeh kamai purane 1961 wale kaanoon mein hai, aur iska return 31 July 2026 tak tha.',
      ],
      more: [
        { h: 'Return aur tax ki zaroori tareekhein', list: [
          '31 July: naukri, pension, byaj jaisi kamai wale jinka audit nahi hota (ITR-1, ITR-2).',
          '31 August: bina audit wale business aur profession wale — Finance Act 2026 ne yeh tareekh 31 July se badhaakar pakki ki.',
          '31 October: jinke khaate ka tax audit hota hai.',
          'Advance tax ki kistein: 15 June tak 15%, 15 September tak 45%, 15 December tak 75% aur 15 March tak 100%.',
          'Tareekh nikal jaaye to late fee aur byaj lagta hai; der se return ki antim tareekh income-tax portal par dekhein.',
        ] },
        { h: 'Rozmarra mein FY kahan kaam aata hai', p: [
          'Form 16, bank ka interest certificate, 80C ki raseedein, kiraye ki raseed — sab par FY likha hota hai. 80C ki chhoot ke liye nivesh usi FY mein 31 March tak karna hota hai, isliye March mein PPF, ELSS aur bima ki bheed lagti hai.',
          'Companies saalana nateeje, budget aur salary badhotri bhi isi FY se karti hain. Kendra ka budget February mein aata hai aur 1 April se naya FY shuru hote hi laagu hota hai.',
        ] },
        { h: 'Form mein kaunsa saal likhein', p: ['April 2026 se pehle ki kamai ke purane kaagazon mein AY hi likha milega — wahi sahi hai. Naye kaanoon wale form mein "tax year" likha hoga, aur woh FY jaisa hi hai. Shak ho to income-tax portal (incometax.gov.in) par form ke saath di gayi jaankari dekhein.'] },
      ],
      faq: [
        ['Abhi kaunsa financial year chal raha hai?', '1 April 2026 se 31 March 2027 tak FY 2026-27 chal raha hai. 1 April 2027 se FY 2027-28 shuru hoga.'],
        ['Tax year kya hai?', 'Income-tax Act, 2025 (1 April 2026 se laagu) mein PY aur AY ki jagah aaya ek shabd. Tax year 2026-27 = 1 April 2026 se 31 March 2027.'],
        ['FY 2025-26 ka AY kya hai?', 'AY 2026-27. Yeh kamai purane 1961 wale kaanoon mein rehti hai.'],
        ['Naukri walon ka return kab tak bharna hai?', 'Bina audit walon ka 31 July tak — tax year 2026-27 ka 31 July 2027 tak.'],
      ],
    },
    bn: {
      title: 'ফিনান্সিয়াল ইয়ার ক্যালকুলেটর — FY, ট্যাক্স ইয়ার, AY | NextGrade',
      desc: 'যেকোনো তারিখ দিন, জানুন সেটি কোন ফিনান্সিয়াল ইয়ার (FY) আর ট্যাক্স ইয়ারে, পুরোনো AY, কোন ত্রৈমাসিক আর ITR-এর শেষ তারিখ। আয়কর আইন ২০২৫ অনুযায়ী।',
      h1: '📅 ফিনান্সিয়াল ইয়ার (FY) ও ট্যাক্স ইয়ার ক্যালকুলেটর',
      lead: 'তারিখ বাছুন (খালি রাখলে আজকের তারিখ) — দেখুন FY, নতুন "ট্যাক্স ইয়ার", পুরোনো AY, ত্রৈমাসিক আর রিটার্নের শেষ তারিখ।',
      label: { d: 'তারিখ (খালি = আজ)' },
      btn: 'FY দেখুন',
      strings: { need: 'দয়া করে সঠিক তারিখ বাছুন।', fy: 'ফিনান্সিয়াল ইয়ার (FY)', ty: 'ট্যাক্স ইয়ার (আয়কর আইন, ২০২৫)', tyw: 'ট্যাক্স ইয়ার', ayOld: 'পুরোনো ধরনে একই বছর', ay: 'অ্যাসেসমেন্ট ইয়ার (AY), আয়কর আইন ১৯৬১', q: 'ত্রৈমাসিক', q1: 'Q1 (এপ্রিল–জুন)', q2: 'Q2 (জুলাই–সেপ্টেম্বর)', q3: 'Q3 (অক্টোবর–ডিসেম্বর)', q4: 'Q4 (জানুয়ারি–মার্চ)', left: 'বছর শেষ হতে দিন (৩১ মার্চ পর্যন্ত)', dueSal: 'রিটার্নের শেষ তারিখ: চাকরি ইত্যাদি, অডিট নেই', dueBiz: 'রিটার্নের শেষ তারিখ: ব্যবসা, অডিট নেই', dueAud: 'রিটার্নের শেষ তারিখ: অডিট', jul: '৩১ জুলাই', aug: '৩১ আগস্ট', oct: '৩১ অক্টোবর', newAct: '১ এপ্রিল ২০২৬ থেকে আয় আয়কর আইন, ২০২৫-এ পড়ে, যেখানে PY আর AY-এর বদলে একটি "ট্যাক্স ইয়ার"।', oldAct: '৩১ মার্চ ২০২৬ পর্যন্ত আয় পুরোনো আয়কর আইন, ১৯৬১-তে (PY ও AY) থাকে।' },
      introH: 'FY, AY আর নতুন "ট্যাক্স ইয়ার"',
      intro: [
        'ভারতে সরকারি হিসাবের বছর ১ এপ্রিল থেকে ৩১ মার্চ — একে ফিনান্সিয়াল ইয়ার (FY) বলে। জানুয়ারি ২০২৭-এর যেকোনো তারিখ FY ২০২৬-২৭-এ পড়ে।',
        'পুরোনো আয়কর আইন ১৯৬১-তে "পূর্ববর্তী বছর" (PY) আর "অ্যাসেসমেন্ট ইয়ার" (AY) ছিল। FY ২০২৫-২৬-এর আয়ের AY ছিল ২০২৬-২৭।',
        'আয়কর আইন, ২০২৫ ১ এপ্রিল ২০২৬ থেকে চালু, আর এটি PY ও AY সরিয়ে একটাই শব্দ রেখেছে — "ট্যাক্স ইয়ার" (১ এপ্রিল–৩১ মার্চ)। এপ্রিল ২০২৬ থেকে মার্চ ২০২৭-এর আয় "ট্যাক্স ইয়ার ২০২৬-২৭"-এর, রিটার্ন জুলাই ২০২৭-এর মধ্যে।',
      ],
      formulaH: 'হিসাব কীভাবে হয়',
      formula: ['তারিখ এপ্রিল থেকে ডিসেম্বরের মধ্যে হলে FY সেই বছর থেকে শুরু; জানুয়ারি থেকে মার্চ হলে আগের বছর থেকে। AY সবসময় FY-এর এক বছর পরে। ত্রৈমাসিক: Q1 এপ্রিল–জুন, Q2 জুলাই–সেপ্টেম্বর, Q3 অক্টোবর–ডিসেম্বর, Q4 জানুয়ারি–মার্চ।'],
      exampleH: 'উদাহরণ',
      example: ['১ জানুয়ারি ২০২৭: FY ২০২৬-২৭ = ট্যাক্স ইয়ার ২০২৬-২৭ (পুরোনো ধরনে AY ২০২৭-২৮), Q4, ৩১ মার্চ পর্যন্ত ৮৯ দিন।', '১০ ফেব্রুয়ারি ২০২৬: FY ২০২৫-২৬, AY ২০২৬-২৭ — পুরোনো ১৯৬১ আইনে।'],
      more: [
        { h: 'জরুরি তারিখ', list: ['৩১ জুলাই: চাকরি, পেনশন, সুদের আয়, অডিট নেই।', '৩১ আগস্ট: অডিট ছাড়া ব্যবসা ও পেশা (ফিনান্স অ্যাক্ট ২০২৬)।', '৩১ অক্টোবর: ট্যাক্স অডিট।', 'অগ্রিম কর: ১৫ জুন ১৫%, ১৫ সেপ্টেম্বর ৪৫%, ১৫ ডিসেম্বর ৭৫%, ১৫ মার্চ ১০০%।'] },
      ],
      faq: [
        ['এখন কোন ফিনান্সিয়াল ইয়ার চলছে?', '১ এপ্রিল ২০২৬ থেকে ৩১ মার্চ ২০২৭ পর্যন্ত FY ২০২৬-২৭।'],
        ['ট্যাক্স ইয়ার কী?', 'আয়কর আইন, ২০২৫-এ (১ এপ্রিল ২০২৬ থেকে) PY আর AY-এর বদলে একটি শব্দ।'],
        ['FY ২০২৫-২৬-এর AY কী?', 'AY ২০২৬-২৭; পুরোনো ১৯৬১ আইনে।'],
      ],
    },
  },
];
