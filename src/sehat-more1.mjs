/**
 * /sehat/weight-gain-diet/ and /sehat/achhi-neend/ — written 1 Jan 2027 by the NextGrade team.
 * Shape: see src/sehat-build.mjs. Facts and where they come from: MY-PLANS/traffic/FACTS-SEHAT-MORE1.md.
 *  - ICMR-NIN Dietary Guidelines for Indians 2024: BMI 18.5–23 normal for Indians (overweight over 23–27.5);
 *    undernutrition and overweight exist side by side; high fat / high sugar foods are energy dense (limit them);
 *    added sugar < 5 % of energy; protein powders not needed for a normal healthy life; healthy sleep 6–8 h/day;
 *    don't sleep immediately after a meal.
 *  - WHO (NLiS): BMI < 18.5 underweight, < 17.0 moderate and severe thinness. WHO 2020: muscle-strengthening on
 *    2 or more days a week for adults.
 *  - NI Direct / HSE (NHS-based): unintended loss of more than 5 % of body weight over 6–12 months is a concern;
 *    NHS: see a GP if you keep losing weight without trying.
 *  - AASM 2016 paediatric consensus (4 months–18 years, 24-h totals incl. naps); AASM/SRS 2015 adults ≥ 7 h;
 *    NSF 2015 65+ 7–8 h.
 *  - Drake et al., JCSM 2013: 400 mg caffeine even 6 h before bed cut sleep by more than an hour in 12 healthy sleepers.
 *  - NHS insomnia (see a GP if changing habits has not helped; ≥ 3 months = long-term; CBT; sleeping pills rarely
 *    and only short term) and NHS sleep apnoea symptoms.
 * No cure claims, no medicine or supplement doses. Household measures are rough and marked "about / lagbhag".
 */
const PRE = { hi: '', en: '/en', hinglish: '/hinglish' };
const a = (code, path, text) => `<a href="${PRE[code]}${path}">${text}</a>`;
const tbl = (head, rows) => `<table><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const ul = (items) => `<ul>${items.map((t) => `<li>${t}</li>`).join('')}</ul>`;
const p = (...t) => t.map((x) => `<p>${x}</p>`).join('\n');

const NIN = { url: 'https://nin.res.in/downloads/DGI_Booklet_English_CMYK.pdf', name: 'ICMR-NIN — Dietary Guidelines for Indians 2024 (booklet)' };
const NIN_FULL = { url: 'https://www.nin.res.in/dietaryguidelines/pdfjs/locale/DGI_2024.pdf', name: 'ICMR-NIN — Dietary Guidelines for Indians 2024 (full text: BMI for Indians, sleep, diet charts)' };
const WHO_BMI = { url: 'https://apps.who.int/nutrition/landscape/help.aspx?helpid=392', name: 'WHO Nutrition Landscape Information System — BMI cut-offs (below 18.5 underweight)' };
const WHO_PA = { url: 'https://www.who.int/news/item/25-11-2020-every-move-counts-towards-better-health-says-who', name: 'WHO — Guidelines on physical activity and sedentary behaviour (2020)' };
const NHS_WL = { url: 'https://www.nhs.uk/conditions/unexpected-weight-loss/', name: 'NHS — Unintentional weight loss: when to see a GP' };
const NID_WL = { url: 'https://www.nidirect.gov.uk/conditions/unintentional-weight-loss', name: 'NI Direct (NHS-based) — Unintentional weight loss (more than 5% in 6–12 months)' };
const AASM_KIDS = { url: 'https://pubmed.ncbi.nlm.nih.gov/27250809/', name: 'American Academy of Sleep Medicine — Recommended amount of sleep for children and teens (2016)' };
const AASM = { url: 'https://www.aasm.org/resources/pdf/adultsleepdurationconsensus.pdf', name: 'AASM and Sleep Research Society — adult sleep duration consensus (2015)' };
const NSF = { url: 'https://pubmed.ncbi.nlm.nih.gov/29073412/', name: 'National Sleep Foundation — sleep duration recommendations (Sleep Health, 2015)' };
const CAFF = { url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3805807', name: 'Drake et al. — Caffeine effects on sleep taken 0, 3 or 6 hours before bed (J Clin Sleep Med, 2013)' };
const NHS_INS = { url: 'https://www.nhs.uk/conditions/insomnia/', name: 'NHS — Insomnia: self-help, when to see a GP, treatment' };
const NHS_OSA = { url: 'https://www.nhs.uk/conditions/sleep-apnoea/', name: 'NHS — Sleep apnoea: symptoms and when to see a GP' };

// ───────────────────────── 1. Weight gain ─────────────────────────
const GAIN = { slug: 'weight-gain-diet', emoji: '🍛', updated: '2027-01-01', sources: [NIN, NIN_FULL, WHO_BMI, WHO_PA, NHS_WL, NID_WL] };

GAIN.hi = {
  title: 'वज़न बढ़ाने का डाइट प्लान — दुबले लोगों के लिए सही तरीक़ा | NextGrade',
  desc: 'दुबले-पतले हैं? BMI 18.5 से कम का मतलब, पहले डॉक्टर से जाँच कब, वज़न बढ़ाने वाले सेहतमंद भारतीय खाने, पूरे दिन का प्लान और मांसपेशी के लिए कसरत।',
  h1: '🍛 वज़न बढ़ाने का सही डाइट प्लान — दुबलेपन का सेहतमंद इलाज नहीं, सही आदतें',
  card: 'BMI 18.5 से कम? पहले जाँच, फिर सेहतमंद खाना, दिन का प्लान और कसरत',
  lead: 'बहुत से लोग वज़न घटाने की बात करते हैं, पर भारत में बहुत लोग ऐसे भी हैं जिनका वज़न ज़रूरत से कम है — ICMR-NIN की 2024 की गाइडलाइन कहती है कि हमारे देश में कुपोषण और मोटापा साथ-साथ मौजूद हैं, कई बार एक ही घर में। दुबलेपन का हल तली-भुनी चीज़ें या डिब्बे वाले पाउडर नहीं है। इस पेज पर हम बताते हैं कि कब आपका वज़न सच में कम माना जाता है, पहले डॉक्टर से किस बात की जाँच करानी चाहिए, और घर के खाने और सही कसरत से धीरे-धीरे सेहतमंद वज़न कैसे बढ़ाएँ।',
  sections: [
    { h: 'कब माना जाता है कि वज़न कम है?', html: p(
      `वज़न को लंबाई के हिसाब से देखने का सबसे आसान तरीक़ा BMI है — वज़न (किलो) को लंबाई (मीटर) के वर्ग से भाग दें। विश्व स्वास्थ्य संगठन (WHO) के अनुसार बड़ों में <b>BMI 18.5 से कम</b> को "कम वज़न" (underweight) और <b>17 से कम</b> को मध्यम से गंभीर दुबलापन माना जाता है। ICMR-NIN भारतीयों के लिए <b>18.5 से 23</b> को सामान्य मानता है। अपना BMI ${a('hi', '/calculator/bmi/', 'BMI कैलकुलेटर')} से निकालें।`,
      'ध्यान रहे, BMI सिर्फ़ एक अंदाज़ा है। वह यह नहीं बताता कि वज़न कम क्यों है। बच्चों और किशोरों के लिए बड़ों वाली BMI सीमा नहीं चलती — उनके लिए उम्र के हिसाब से ग्रोथ चार्ट देखा जाता है, जो डॉक्टर या आँगनवाड़ी में मिलता है।'
    ) + tbl(['BMI (बड़ों के लिए)', 'क्या माना जाता है'], [['17 से कम', 'मध्यम से गंभीर दुबलापन (WHO)'], ['17 – 18.4', 'कम वज़न (WHO)'], ['18.5 – 23', 'सामान्य (भारतीयों के लिए, ICMR-NIN)'], ['23 से ऊपर', 'ज़्यादा वज़न की शुरुआत (एशियाई सीमा)']]) },
    { h: 'पहले डॉक्टर से जाँच — कब ज़रूरी है', html: p(
      'अगर आप हमेशा से दुबले हैं, खाना ठीक खाते हैं और थकान नहीं रहती, तो अक्सर यह आपकी बनावट होती है। लेकिन अगर वज़न <b>बिना कोशिश के घट रहा है</b>, तो पहले कारण पता करना ज़रूरी है। NHS पर आधारित सलाह कहती है कि 6 से 12 महीनों में बिना वजह शरीर के वज़न का 5% से ज़्यादा घट जाना चिंता की बात है — जैसे 60 किलो के व्यक्ति का 3 किलो से ज़्यादा।',
      'इन हालात में खाने का प्लान शुरू करने से पहले डॉक्टर से मिलें:'
    ) + ul(['बिना कोशिश के वज़न लगातार घट रहा है', 'बहुत प्यास, बार-बार पेशाब (शुगर की जाँच), या धड़कन तेज़ रहना, हाथ काँपना, गर्मी ज़्यादा लगना (थायराइड की जाँच)', 'दो हफ़्ते से ज़्यादा खाँसी, बुख़ार, रात में पसीना — टीबी की जाँच सरकारी अस्पताल में मुफ़्त होती है', 'लंबे समय से दस्त, पेट दर्द या भूख न लगना', 'मन उदास रहना, खाने से डर, या जान-बूझकर खाना छोड़ना', 'बच्चे का वज़न या लंबाई उम्र के हिसाब से न बढ़ना']) },
    { h: 'वज़न बढ़ाने का सही तरीक़ा क्या है', html: p(
      'सेहतमंद वज़न बढ़ाने का मतलब है शरीर को रोज़ थोड़ी ज़्यादा ऊर्जा देना, और साथ में कसरत करना ताकि बढ़ा हुआ वज़न पेट की चर्बी नहीं, मांसपेशी और ताक़त बने। ICMR-NIN साफ़ कहता है कि ज़्यादा चीनी, ज़्यादा तेल और ज़्यादा नमक वाली और अल्ट्रा-प्रोसेस्ड चीज़ें "ऊर्जा से भरी" तो होती हैं, पर इन्हें कम ही खाना चाहिए — इनसे पतले लोगों में भी आगे चलकर शुगर और BP का ख़तरा बढ़ता है।',
      `इसलिए तरीक़ा वही संतुलित थाली है जो ${a('hi', '/sehat/diet-plan/', 'भारतीय डाइट प्लान')} में है, बस मात्रा थोड़ी बढ़ानी है और ऐसे घरेलू खाने चुनने हैं जो छोटे हिस्से में ज़्यादा पोषण दें। इसे रफ़्तार की दौड़ मत बनाइए — धीरे-धीरे, हफ़्तों में बढ़ा वज़न टिकता है।`
    ) },
    { h: 'कौन-से खाने मदद करते हैं', html: tbl(['खाना', 'कैसे शामिल करें', 'क्यों'], [
      ['दूध, दही, पनीर', 'दिन में 2–3 बार — दूध, लस्सी (कम चीनी), दही-चावल, पनीर भुर्जी', 'प्रोटीन और कैल्शियम'],
      ['दालें, राजमा, चना, सोयाबीन', 'हर खाने में एक कटोरी; चने-मूँगफली की चाट', 'प्रोटीन; अनाज के साथ पूरा प्रोटीन'],
      ['अंडा, मछली, चिकन (जो खाते हों)', 'दाल के कुछ हिस्से की जगह', 'अच्छा प्रोटीन'],
      ['मूँगफली, तिल, मेवे, बीज', 'रोज़ एक मुट्ठी; रोटी पर मूँगफली की चटनी', 'छोटे हिस्से में बहुत ऊर्जा'],
      ['अनाज और मोटे अनाज', 'रोटी/चावल का हिस्सा थोड़ा बढ़ाएँ; रागी, बाजरा', 'ऊर्जा का मुख्य स्रोत'],
      ['केला, चीकू, आम (मौसम में)', 'बीच के नाश्ते में', 'ऊर्जा और फ़ाइबर'],
      ['घी/तेल (थोड़ा)', 'दाल या सब्ज़ी में एक छोटा चम्मच', 'ऊर्जा — पर सीमा में'],
    ]) + p(`प्रोटीन कितना चाहिए, यह ${a('hi', '/sehat/protein-wale-khane/', 'प्रोटीन वाले खाने')} वाले पेज पर है। ICMR-NIN के अनुसार सामान्य सेहतमंद जीवन के लिए प्रोटीन पाउडर की ज़रूरत नहीं होती — घर का खाना काफ़ी है।`) },
    { h: 'पूरे दिन का एक नमूना प्लान', html: p('यह एक आम शाकाहारी वयस्क के लिए मोटा-मोटा उदाहरण है (मात्राएँ लगभग हैं)। अपनी भूख, काम और डॉक्टर की सलाह के हिसाब से बदलें।') + tbl(['समय', 'क्या खाएँ'], [
      ['सुबह 7–8 बजे', 'एक गिलास दूध + 2 भरवाँ पराठे (कम तेल) या बेसन चीला, साथ में दही'],
      ['11 बजे', 'एक केला + मुट्ठी भर मूँगफली या भुने चने'],
      ['दोपहर 1–2 बजे', '3–4 रोटी या चावल, एक बड़ी कटोरी दाल/राजमा, सब्ज़ी, सलाद, दही'],
      ['शाम 5 बजे', 'अंकुरित मूँग/चने की चाट, या पनीर सैंडविच, या दलिया'],
      ['रात 8 बजे', 'रोटी/चावल, दाल या पनीर/अंडा करी, हरी सब्ज़ी'],
      ['सोने से पहले (भूख हो तो)', 'आधा गिलास दूध'],
    ]) + p('भूख कम लगती हो तो तीन बड़े खाने की जगह 5–6 छोटे खाने लें। खाने से ठीक पहले बहुत पानी न पिएँ, इससे पेट जल्दी भर जाता है। चाय-कॉफ़ी खाने के साथ न लें।') },
    { h: 'कसरत — ताकि वज़न ताक़त बने', html: p(
      `WHO की 2020 की गाइडलाइन बड़ों को हफ़्ते में कम से कम <b>2 दिन</b> मांसपेशी मज़बूत करने वाली कसरत करने को कहती है। दुबले लोगों के लिए यह और भी ज़रूरी है — बिना कसरत के बढ़ा वज़न ज़्यादातर चर्बी बनता है। घर पर स्क्वैट, दीवार से पुश-अप, सीढ़ी चढ़ना जैसी कसरतें ${a('hi', '/sehat/ghar-par-exercise/', 'घर पर एक्सरसाइज़')} वाले पेज में हैं।`,
      'कसरत के बाद एक घंटे के भीतर कुछ खा लें — जैसे दूध और केला, या दाल-चावल। कसरत शुरू करने पर भूख अक्सर अपने आप बढ़ती है।'
    ) },
    { h: 'प्रगति कैसे देखें', html: p(
      'हफ़्ते में एक बार, एक ही दिन और एक ही समय पर — जैसे सुबह उठकर, नाश्ते से पहले — वज़न लें और एक कॉपी में लिखें। रोज़ वज़न देखने से पानी और खाने की वजह से होने वाले छोटे उतार-चढ़ाव से मन घबराता है। वज़न के साथ यह भी लिखें कि भूख कैसी रही, कसरत में ताक़त बढ़ी या नहीं, और नींद कैसी रही।',
      'अगर चार-छह हफ़्ते सही खाने और कसरत के बाद भी वज़न बिल्कुल न बढ़े, या घटता रहे, तो डॉक्टर या डाइटीशियन से मिलें। वे आपकी पूरी जाँच करके ऐसा प्लान बना सकते हैं जो आपकी सेहत और काम के हिसाब से हो।'
    ) },
    { h: 'आम ग़लतियाँ', html: ul([
      'वज़न बढ़ाने के लिए समोसा, पकौड़े, मिठाई, कोल्ड ड्रिंक और पैकेट वाले स्नैक्स पर निर्भर रहना',
      'बिना डॉक्टर से पूछे "वेट गेनर" पाउडर, भूख बढ़ाने की दवा या स्टेरॉयड वाली चीज़ें लेना — ये नुक़सान कर सकते हैं',
      'एक हफ़्ते में नतीजा चाहना और फिर छोड़ देना',
      'नींद पूरी न लेना — ICMR-NIN 6–8 घंटे की सेहतमंद नींद को ज़रूरी मानता है',
      'सिर्फ़ वज़न देखना; ताक़त, भूख और ऊर्जा भी देखें',
    ]) },
    { h: 'किन्हें ख़ास सावधानी रखनी है', html: p('गर्भवती और दूध पिलाने वाली महिलाएँ, किशोर, डायबिटीज़, किडनी या लिवर की बीमारी वाले, और जिनका वज़न बिना वजह घट रहा है — ये लोग अपने खाने का प्लान डॉक्टर या डाइटीशियन से बनवाएँ। बच्चों का वज़न कम हो तो आँगनवाड़ी या बच्चों के डॉक्टर से ग्रोथ चार्ट पर जाँच कराएँ।') },
  ],
  faq: [
    ['वज़न बढ़ाने के लिए क्या खाना चाहिए?', 'संतुलित घर का खाना, थोड़ी ज़्यादा मात्रा में — दूध-दही-पनीर, दालें, अंडा (अगर खाते हों), मूँगफली-मेवे, रोटी-चावल, केला जैसे फल। तली-भुनी और मीठी चीज़ें कम रखें।'],
    ['BMI कितना हो तो वज़न कम माना जाता है?', 'WHO के अनुसार बड़ों में BMI 18.5 से कम को कम वज़न माना जाता है, और 17 से कम को मध्यम से गंभीर दुबलापन। ICMR-NIN भारतीयों के लिए 18.5 से 23 को सामान्य मानता है।'],
    ['क्या वज़न बढ़ाने के लिए प्रोटीन पाउडर ज़रूरी है?', 'नहीं। ICMR-NIN के अनुसार सामान्य सेहतमंद लोगों को प्रोटीन पाउडर की ज़रूरत नहीं होती। दाल, दूध, दही, पनीर, अंडा और मेवों से प्रोटीन पूरा हो जाता है।'],
    ['बिना वजह वज़न घट रहा है तो क्या करें?', 'डॉक्टर से मिलें। 6 से 12 महीनों में बिना कोशिश के 5% से ज़्यादा वज़न घटना चिंता की बात मानी जाती है। शुगर, थायराइड, टीबी या पेट की बीमारी की जाँच की ज़रूरत हो सकती है।'],
    ['क्या कसरत से वज़न और घट जाएगा?', 'सही कसरत और सही खाने के साथ नहीं। मांसपेशी मज़बूत करने वाली कसरत से बढ़ा वज़न मांसपेशी बनता है। कसरत के बाद कुछ पौष्टिक ज़रूर खाएँ।'],
    ['भूख कम लगती है, क्या करें?', 'दिन में 5–6 छोटे खाने लें, खाने से ठीक पहले ज़्यादा पानी न पिएँ, हल्की कसरत करें। भूख लंबे समय से कम हो तो डॉक्टर को दिखाएँ।'],
    ['कितने समय में वज़न बढ़ता है?', 'यह हर व्यक्ति में अलग है। धीरे-धीरे, हफ़्तों और महीनों में बढ़ा वज़न टिकता है। हर हफ़्ते एक ही समय पर वज़न नोट करें।'],
  ],
};

GAIN.en = {
  title: 'Healthy Weight Gain Diet Plan for Underweight Indians | NextGrade',
  desc: 'Underweight? What BMI below 18.5 means, when to see a doctor first, healthy Indian foods that help, a full-day sample plan and strength exercise.',
  h1: '🍛 Healthy Weight Gain Diet Plan — the Right Way for Thin People',
  card: 'BMI under 18.5? Check first, then healthy food, a day plan and strength exercise',
  lead: 'Most talk is about losing weight, but many people in India weigh less than they should — ICMR-NIN’s 2024 guidelines note that undernutrition and overweight exist side by side in our country, sometimes in the same home. The answer to being too thin is not fried food or powders in a tin. This page explains when your weight is really low, what to get checked by a doctor first, and how to gain healthy weight slowly with home food and the right exercise.',
  sections: [
    { h: 'When is weight considered low?', html: p(
      `The simplest way to judge weight for height is BMI — weight in kg divided by height in metres squared. The World Health Organization (WHO) calls a BMI <b>below 18.5</b> “underweight” in adults, and <b>below 17</b> moderate to severe thinness. ICMR-NIN treats <b>18.5 to 23</b> as normal for Indians. Work out yours with the ${a('en', '/calculator/bmi/', 'BMI calculator')}.`,
      'Remember that BMI is only a rough guide. It does not say why weight is low. Adult BMI limits do not apply to children and teenagers — they are checked on age-based growth charts at a doctor’s clinic or anganwadi.'
    ) + tbl(['BMI (adults)', 'What it means'], [['Below 17', 'Moderate to severe thinness (WHO)'], ['17 – 18.4', 'Underweight (WHO)'], ['18.5 – 23', 'Normal for Indians (ICMR-NIN)'], ['Above 23', 'Start of overweight (Asian cut-off)']]) },
    { h: 'See a doctor first — when it matters', html: p(
      'If you have always been thin, eat well and do not feel tired, it is often simply your build. But if you are <b>losing weight without trying</b>, the cause must be found first. NHS-based advice says that losing more than 5% of body weight over 6 to 12 months without a reason is a concern — for a 60 kg person that is more than 3 kg.',
      'See a doctor before starting a diet plan if you have:'
    ) + ul(['Weight loss that keeps going without trying', 'Great thirst and frequent urination (sugar test), or a fast heartbeat, shaky hands and feeling hot (thyroid test)', 'A cough for more than two weeks, fever or night sweats — TB testing is free at government hospitals', 'Long-lasting loose motions, stomach pain or loss of appetite', 'Low mood, fear of food, or skipping meals on purpose', 'A child whose weight or height is not keeping up with age']) },
    { h: 'What is the right way to gain weight?', html: p(
      'Healthy weight gain means giving the body a little more energy every day, together with exercise, so that the extra weight becomes muscle and strength, not belly fat. ICMR-NIN states clearly that foods high in sugar, fat and salt and ultra-processed foods are “energy dense” but should be limited — they raise the risk of diabetes and high BP later, even in thin people.',
      `So the method is the same balanced plate as in the ${a('en', '/sehat/diet-plan/', 'Indian diet plan')}, with slightly bigger portions and home foods that pack more nourishment into a small serving. Don’t make it a race — weight gained slowly over weeks is the weight that stays.`
    ) },
    { h: 'Foods that help', html: tbl(['Food', 'How to add it', 'Why'], [
      ['Milk, curd, paneer', '2–3 times a day — milk, lassi (little sugar), curd rice, paneer bhurji', 'Protein and calcium'],
      ['Dals, rajma, chana, soybean', 'A katori with each meal; chana-peanut chaat', 'Protein; with cereals, complete protein'],
      ['Egg, fish, chicken (if you eat them)', 'In place of part of the dal', 'Good-quality protein'],
      ['Peanuts, sesame, nuts, seeds', 'A handful a day; peanut chutney with roti', 'Lots of energy in a small amount'],
      ['Cereals and millets', 'Slightly bigger roti/rice portion; ragi, bajra', 'Main source of energy'],
      ['Banana, chikoo, mango (in season)', 'As a mid-meal snack', 'Energy and fibre'],
      ['Ghee/oil (a little)', 'A small spoon in dal or sabzi', 'Energy — within limits'],
    ]) + p(`How much protein you need is on the ${a('en', '/sehat/protein-wale-khane/', 'protein-rich foods')} page. ICMR-NIN says protein powders are not needed for a normal healthy life — home food is enough.`) },
    { h: 'A sample day', html: p('A rough example for an average vegetarian adult (amounts are approximate). Adjust to your appetite, work and your doctor’s advice.') + tbl(['Time', 'What to eat'], [
      ['7–8 am', 'A glass of milk + 2 stuffed parathas (little oil) or besan chilla, with curd'],
      ['11 am', 'A banana + a handful of peanuts or roasted chana'],
      ['1–2 pm', '3–4 rotis or rice, a big katori of dal/rajma, sabzi, salad, curd'],
      ['5 pm', 'Sprouted moong/chana chaat, or a paneer sandwich, or daliya'],
      ['8 pm', 'Roti/rice, dal or paneer/egg curry, green vegetables'],
      ['Before bed (if hungry)', 'Half a glass of milk'],
    ]) + p('If your appetite is small, eat 5–6 small meals instead of three big ones. Don’t drink a lot of water just before meals — it fills the stomach. Keep tea and coffee away from mealtimes.') },
    { h: 'Exercise — so the weight becomes strength', html: p(
      `WHO’s 2020 guidelines ask adults to do muscle-strengthening activity on at least <b>2 days</b> a week. For thin people this matters even more — weight gained without exercise is mostly fat. Home moves such as squats, wall push-ups and stair climbing are on the ${a('en', '/sehat/ghar-par-exercise/', 'home exercise')} page.`,
      'Eat something within an hour after exercise — milk and a banana, or dal-rice. Appetite often rises by itself once you start exercising.'
    ) },
    { h: 'How to track progress', html: p(
      'Weigh yourself once a week, on the same day and at the same time — for example in the morning before breakfast — and note it in a notebook. Weighing every day shows small ups and downs from water and food that only cause worry. Along with weight, note how your appetite was, whether your strength in exercise improved, and how you slept.',
      'If after four to six weeks of good eating and exercise your weight does not rise at all, or keeps falling, see a doctor or dietitian. They can check you fully and make a plan that suits your health and your work.'
    ) },
    { h: 'Common mistakes', html: ul([
      'Relying on samosas, pakoras, sweets, cold drinks and packet snacks to gain weight',
      'Taking “weight gainer” powders, appetite pills or steroid products without a doctor — they can do harm',
      'Wanting results in a week and then giving up',
      'Not sleeping enough — ICMR-NIN counts 6–8 hours of healthy sleep as essential',
      'Watching only the scale; notice strength, appetite and energy too',
    ]) },
    { h: 'Who needs extra care', html: p('Pregnant and breastfeeding women, teenagers, people with diabetes, kidney or liver disease, and anyone losing weight without a reason should have their diet planned with a doctor or dietitian. If a child is underweight, get the growth chart checked at the anganwadi or by a children’s doctor.') },
  ],
  faq: [
    ['What should I eat to gain weight?', 'Balanced home food in slightly bigger amounts — milk, curd, paneer, dals, eggs (if you eat them), peanuts and nuts, roti and rice, and fruits like banana. Keep fried and sweet foods low.'],
    ['What BMI counts as underweight?', 'WHO calls an adult BMI below 18.5 underweight and below 17 moderate to severe thinness. ICMR-NIN treats 18.5 to 23 as normal for Indians.'],
    ['Do I need protein powder to gain weight?', 'No. ICMR-NIN says healthy people do not need protein powders. Dals, milk, curd, paneer, eggs and nuts give enough protein.'],
    ['What if I am losing weight without trying?', 'See a doctor. Losing more than 5% of body weight in 6 to 12 months without trying is considered a concern. Tests for sugar, thyroid, TB or stomach problems may be needed.'],
    ['Will exercise make me lose more weight?', 'Not with the right exercise and enough food. Muscle-strengthening exercise turns the extra weight into muscle. Eat something nourishing after exercise.'],
    ['I don’t feel hungry. What can I do?', 'Eat 5–6 small meals, avoid lots of water just before meals and do light exercise. If your appetite has been low for a long time, see a doctor.'],
    ['How long does it take to gain weight?', 'It differs from person to person. Weight gained slowly over weeks and months lasts. Note your weight once a week at the same time.'],
  ],
};

GAIN.hinglish = {
  title: 'Weight Gain Diet Plan — Wazan Badhane ka Healthy Tareeka | NextGrade',
  desc: 'Duble-patle hain? BMI 18.5 se kam ka matlab, pehle doctor se jaanch kab, wazan badhane wale healthy Indian khaane, poore din ka plan aur exercise.',
  h1: '🍛 Weight Badhane ka Sahi Diet Plan — Dublepan ke Liye Sahi Aadatein',
  card: 'BMI 18.5 se kam? Pehle jaanch, phir healthy khaana, din ka plan aur exercise',
  lead: 'Zyaadatar log wazan ghatane ki baat karte hain, par Bharat mein bahut log aise bhi hain jinka wazan zaroorat se kam hai — ICMR-NIN ki 2024 ki guideline kehti hai ki hamare desh mein kuposhan aur motapa saath-saath maujood hain, kai baar ek hi ghar mein. Dublepan ka hal tali-bhuni cheezein ya dibbe wale powder nahi hai. Is page par hum batate hain ki kab aapka wazan sach mein kam maana jaata hai, pehle doctor se kis baat ki jaanch karani chahiye, aur ghar ke khaane aur sahi exercise se dheere-dheere healthy wazan kaise badhayein.',
  sections: [
    { h: 'Kab maana jaata hai ki wazan kam hai?', html: p(
      `Wazan ko lambai ke hisaab se dekhne ka sabse aasaan tareeka BMI hai — wazan (kilo) ko lambai (meter) ke varg se bhaag dein. World Health Organization (WHO) ke anusaar badon mein <b>BMI 18.5 se kam</b> ko "kam wazan" (underweight) aur <b>17 se kam</b> ko madhyam se gambhir dublapan maana jaata hai. ICMR-NIN Bharatiyon ke liye <b>18.5 se 23</b> ko saamanya maanta hai. Apna BMI ${a('hinglish', '/calculator/bmi/', 'BMI calculator')} se nikaalein.`,
      'Dhyaan rahe, BMI sirf ek andaaza hai. Woh yeh nahi batata ki wazan kam kyon hai. Bachchon aur teenagers ke liye badon wali BMI seema nahi chalti — unke liye umar ke hisaab se growth chart dekha jaata hai, jo doctor ya anganwadi mein milta hai.'
    ) + tbl(['BMI (badon ke liye)', 'Kya maana jaata hai'], [['17 se kam', 'Madhyam se gambhir dublapan (WHO)'], ['17 – 18.4', 'Kam wazan (WHO)'], ['18.5 – 23', 'Saamanya (Bharatiyon ke liye, ICMR-NIN)'], ['23 se upar', 'Zyaada wazan ki shuruaat (Asian seema)']]) },
    { h: 'Pehle doctor se jaanch — kab zaroori hai', html: p(
      'Agar aap hamesha se duble hain, khaana theek khaate hain aur thakaan nahi rehti, to aksar yeh aapki banawat hoti hai. Lekin agar wazan <b>bina koshish ke ghat raha hai</b>, to pehle kaaran pata karna zaroori hai. NHS par aadhaarit salah kehti hai ki 6 se 12 mahinon mein bina wajah shareer ke wazan ka 5% se zyaada ghat jaana chinta ki baat hai — jaise 60 kilo ke vyakti ka 3 kilo se zyaada.',
      'In haalaat mein khaane ka plan shuru karne se pehle doctor se milein:'
    ) + ul(['Bina koshish ke wazan lagataar ghat raha hai', 'Bahut pyaas, baar-baar peshaab (sugar ki jaanch), ya dhadkan tez rehna, haath kaanpna, garmi zyaada lagna (thyroid ki jaanch)', 'Do hafte se zyaada khaansi, bukhaar, raat mein paseena — TB ki jaanch sarkari aspataal mein muft hoti hai', 'Lambe samay se dast, pet dard ya bhookh na lagna', 'Mann udaas rehna, khaane se darr, ya jaan-boojhkar khaana chhodna', 'Bachche ka wazan ya lambai umar ke hisaab se na badhna']) },
    { h: 'Wazan badhane ka sahi tareeka kya hai', html: p(
      'Healthy wazan badhane ka matlab hai shareer ko roz thodi zyaada energy dena, aur saath mein exercise karna taaki badha hua wazan pet ki charbi nahi, muscle aur taakat bane. ICMR-NIN saaf kehta hai ki zyaada cheeni, zyaada tel aur zyaada namak wali aur ultra-processed cheezein "energy se bhari" to hoti hain, par inhe kam hi khaana chahiye — inse patle logon mein bhi aage chalkar sugar aur BP ka khatra badhta hai.',
      `Isliye tareeka wahi santulit thaali hai jo ${a('hinglish', '/sehat/diet-plan/', 'Indian diet plan')} mein hai, bas maatra thodi badhani hai aur aise gharelu khaane chunne hain jo chhote hisse mein zyaada poshan dein. Ise race mat banaiye — dheere-dheere, hafton mein badha wazan tikta hai.`
    ) },
    { h: 'Kaun-se khaane madad karte hain', html: tbl(['Khaana', 'Kaise shaamil karein', 'Kyon'], [
      ['Doodh, dahi, paneer', 'Din mein 2–3 baar — doodh, lassi (kam cheeni), dahi-chawal, paneer bhurji', 'Protein aur calcium'],
      ['Daalein, rajma, chana, soyabean', 'Har khaane mein ek katori; chane-moongphali ki chaat', 'Protein; anaaj ke saath poora protein'],
      ['Anda, machhli, chicken (jo khaate hon)', 'Daal ke kuch hisse ki jagah', 'Achha protein'],
      ['Moongphali, til, meve, beej', 'Roz ek mutthi; roti par moongphali ki chutney', 'Chhote hisse mein bahut energy'],
      ['Anaaj aur mote anaaj', 'Roti/chawal ka hissa thoda badhayein; ragi, bajra', 'Energy ka mukhya srot'],
      ['Kela, cheeku, aam (mausam mein)', 'Beech ke naashte mein', 'Energy aur fibre'],
      ['Ghee/tel (thoda)', 'Daal ya sabzi mein ek chhota chammach', 'Energy — par seema mein'],
    ]) + p(`Protein kitna chahiye, yeh ${a('hinglish', '/sehat/protein-wale-khane/', 'protein wale khaane')} wale page par hai. ICMR-NIN ke anusaar saamanya healthy jeevan ke liye protein powder ki zaroorat nahi hoti — ghar ka khaana kaafi hai.`) },
    { h: 'Poore din ka ek namoona plan', html: p('Yeh ek aam shaakahaari vayask ke liye mota-mota udaaharan hai (maatraayein lagbhag hain). Apni bhookh, kaam aur doctor ki salah ke hisaab se badlein.') + tbl(['Samay', 'Kya khaayein'], [
      ['Subah 7–8 baje', 'Ek glass doodh + 2 bharwan parathe (kam tel) ya besan cheela, saath mein dahi'],
      ['11 baje', 'Ek kela + mutthi bhar moongphali ya bhune chane'],
      ['Dopahar 1–2 baje', '3–4 roti ya chawal, ek badi katori daal/rajma, sabzi, salad, dahi'],
      ['Shaam 5 baje', 'Ankurit moong/chane ki chaat, ya paneer sandwich, ya daliya'],
      ['Raat 8 baje', 'Roti/chawal, daal ya paneer/anda curry, hari sabzi'],
      ['Sone se pehle (bhookh ho to)', 'Aadha glass doodh'],
    ]) + p('Bhookh kam lagti ho to teen bade khaane ki jagah 5–6 chhote khaane lein. Khaane se theek pehle bahut paani na piyein, isse pet jaldi bhar jaata hai. Chai-coffee khaane ke saath na lein.') },
    { h: 'Exercise — taaki wazan taakat bane', html: p(
      `WHO ki 2020 ki guideline badon ko hafte mein kam se kam <b>2 din</b> muscle mazboot karne wali exercise karne ko kehti hai. Duble logon ke liye yeh aur bhi zaroori hai — bina exercise ke badha wazan zyaadatar charbi banta hai. Ghar par squat, deewar se push-up, seedhi chadhna jaisi exercise ${a('hinglish', '/sehat/ghar-par-exercise/', 'ghar par exercise')} wale page mein hain.`,
      'Exercise ke baad ek ghante ke andar kuch kha lein — jaise doodh aur kela, ya daal-chawal. Exercise shuru karne par bhookh aksar apne aap badhti hai.'
    ) },
    { h: 'Pragati kaise dekhein', html: p(
      'Hafte mein ek baar, ek hi din aur ek hi samay par — jaise subah uthkar, naashte se pehle — wazan lein aur ek copy mein likhein. Roz wazan dekhne se paani aur khaane ki wajah se hone wale chhote utaar-chadhaav se mann ghabraata hai. Wazan ke saath yeh bhi likhein ki bhookh kaisi rahi, exercise mein taakat badhi ya nahi, aur neend kaisi rahi.',
      'Agar chaar-chhah hafte sahi khaane aur exercise ke baad bhi wazan bilkul na badhe, ya ghatta rahe, to doctor ya dietitian se milein. Ve aapki poori jaanch karke aisa plan bana sakte hain jo aapki sehat aur kaam ke hisaab se ho.'
    ) },
    { h: 'Aam galtiyan', html: ul([
      'Wazan badhane ke liye samosa, pakode, mithai, cold drink aur packet wale snacks par nirbhar rehna',
      'Bina doctor se poochhe "weight gainer" powder, bhookh badhane ki dawa ya steroid wali cheezein lena — ye nuksaan kar sakte hain',
      'Ek hafte mein nateeja chaahna aur phir chhod dena',
      'Neend poori na lena — ICMR-NIN 6–8 ghante ki healthy neend ko zaroori maanta hai',
      'Sirf wazan dekhna; taakat, bhookh aur energy bhi dekhein',
    ]) },
    { h: 'Kinhe khaas saavdhaani rakhni hai', html: p('Pregnant aur doodh pilane wali mahilayein, teenagers, diabetes, kidney ya liver ki bimari wale, aur jinka wazan bina wajah ghat raha hai — ye log apne khaane ka plan doctor ya dietitian se banwayein. Bachchon ka wazan kam ho to anganwadi ya bachchon ke doctor se growth chart par jaanch karayein.') },
  ],
  faq: [
    ['Wazan badhane ke liye kya khaana chahiye?', 'Santulit ghar ka khaana, thodi zyaada maatra mein — doodh-dahi-paneer, daalein, anda (agar khaate hon), moongphali-meve, roti-chawal, kela jaise phal. Tali-bhuni aur meethi cheezein kam rakhein.'],
    ['BMI kitna ho to wazan kam maana jaata hai?', 'WHO ke anusaar badon mein BMI 18.5 se kam ko kam wazan maana jaata hai, aur 17 se kam ko madhyam se gambhir dublapan. ICMR-NIN Bharatiyon ke liye 18.5 se 23 ko saamanya maanta hai.'],
    ['Kya wazan badhane ke liye protein powder zaroori hai?', 'Nahi. ICMR-NIN ke anusaar saamanya healthy logon ko protein powder ki zaroorat nahi hoti. Daal, doodh, dahi, paneer, anda aur mevon se protein poora ho jaata hai.'],
    ['Bina wajah wazan ghat raha hai to kya karein?', 'Doctor se milein. 6 se 12 mahinon mein bina koshish ke 5% se zyaada wazan ghatna chinta ki baat maani jaati hai. Sugar, thyroid, TB ya pet ki bimari ki jaanch ki zaroorat ho sakti hai.'],
    ['Kya exercise se wazan aur ghat jaayega?', 'Sahi exercise aur sahi khaane ke saath nahi. Muscle mazboot karne wali exercise se badha wazan muscle banta hai. Exercise ke baad kuch paushtik zaroor khaayein.'],
    ['Bhookh kam lagti hai, kya karein?', 'Din mein 5–6 chhote khaane lein, khaane se theek pehle zyaada paani na piyein, halki exercise karein. Bhookh lambe samay se kam ho to doctor ko dikhayein.'],
    ['Kitne samay mein wazan badhta hai?', 'Yeh har vyakti mein alag hai. Dheere-dheere, hafton aur mahinon mein badha wazan tikta hai. Har hafte ek hi samay par wazan note karein.'],
  ],
};

// ───────────────────────── 2. Achhi neend ─────────────────────────
const SLEEP = { slug: 'achhi-neend', emoji: '😴', updated: '2027-01-01', sources: [AASM_KIDS, AASM, NSF, NIN_FULL, CAFF, NHS_INS, NHS_OSA] };

const AGE = {
  hi: tbl(['उम्र', 'रोज़ कितनी नींद (24 घंटे में)', 'स्रोत'], [['4–12 महीने', '12–16 घंटे (दिन की झपकी मिलाकर)', 'AASM 2016'], ['1–2 साल', '11–14 घंटे (झपकी मिलाकर)', 'AASM 2016'], ['3–5 साल', '10–13 घंटे (झपकी मिलाकर)', 'AASM 2016'], ['6–12 साल', '9–12 घंटे', 'AASM 2016'], ['13–18 साल', '8–10 घंटे', 'AASM 2016'], ['बड़े (18–64 साल)', '7 घंटे या ज़्यादा', 'AASM/SRS 2015'], ['65 साल से ऊपर', '7–8 घंटे', 'National Sleep Foundation 2015']]),
  en: tbl(['Age', 'Sleep per day (24 hours)', 'Source'], [['4–12 months', '12–16 hours (including naps)', 'AASM 2016'], ['1–2 years', '11–14 hours (including naps)', 'AASM 2016'], ['3–5 years', '10–13 hours (including naps)', 'AASM 2016'], ['6–12 years', '9–12 hours', 'AASM 2016'], ['13–18 years', '8–10 hours', 'AASM 2016'], ['Adults (18–64)', '7 hours or more', 'AASM/SRS 2015'], ['65 and over', '7–8 hours', 'National Sleep Foundation 2015']]),
  hinglish: tbl(['Umar', 'Roz kitni neend (24 ghante mein)', 'Srot'], [['4–12 mahine', '12–16 ghante (din ki jhapki milakar)', 'AASM 2016'], ['1–2 saal', '11–14 ghante (jhapki milakar)', 'AASM 2016'], ['3–5 saal', '10–13 ghante (jhapki milakar)', 'AASM 2016'], ['6–12 saal', '9–12 ghante', 'AASM 2016'], ['13–18 saal', '8–10 ghante', 'AASM 2016'], ['Bade (18–64 saal)', '7 ghante ya zyaada', 'AASM/SRS 2015'], ['65 saal se upar', '7–8 ghante', 'National Sleep Foundation 2015']]),
};

SLEEP.hi = {
  title: 'अच्छी नींद कैसे आए — उम्र के हिसाब से घंटे और आसान आदतें | NextGrade',
  desc: 'रात को नींद नहीं आती? उम्र के हिसाब से कितनी नींद चाहिए, अच्छी नींद की आदतें, चाय-कॉफ़ी कब तक, मोबाइल, और डॉक्टर कब — खर्राटे और स्लीप एपनिया के संकेत।',
  h1: '😴 अच्छी नींद कैसे आए — कितने घंटे और कौन-सी आदतें',
  card: 'उम्र के हिसाब से नींद के घंटे, रात की आदतें, चाय-कॉफ़ी का समय, डॉक्टर कब',
  lead: 'नींद कोई आलस नहीं, शरीर की ज़रूरत है — जैसे खाना और पानी। नींद पूरी न हो तो अगले दिन ध्यान, मूड और काम सब पर असर पड़ता है, और लंबे समय तक कम नींद कई बीमारियों से जुड़ी पाई गई है। ICMR-NIN की 2024 की गाइडलाइन भी 6–8 घंटे की सेहतमंद नींद को ज़रूरी मानती है ताकि ग़लत खाने की आदत और वज़न बढ़ने से बचा जा सके। इस पेज पर उम्र के हिसाब से नींद के घंटे, अच्छी नींद की आसान आदतें, और वे संकेत हैं जिनमें डॉक्टर से मिलना चाहिए।',
  sections: [
    { h: 'किस उम्र में कितनी नींद चाहिए', html: AGE.hi + p('बच्चों के आँकड़े American Academy of Sleep Medicine (AASM) की 2016 की सलाह से हैं, जिसे अमेरिकन एकेडमी ऑफ़ पीडियाट्रिक्स ने भी माना। AASM के अनुसार बच्चों का नियमित रूप से इससे कम सोना ध्यान, व्यवहार और पढ़ाई की दिक़्क़तों से जुड़ा पाया गया है। 4 महीने से छोटे शिशुओं के लिए कोई एक संख्या तय नहीं की गई — उनके बारे में बच्चों के डॉक्टर से पूछें।') },
    { h: 'अच्छी नींद की 10 आसान आदतें', html: `<ol>${[
      '<b>रोज़ एक ही समय</b> पर सोएँ और उठें — छुट्टी के दिन भी बहुत ज़्यादा फ़र्क़ न करें।',
      '<b>सुबह की रोशनी</b> लें — उठने के बाद कुछ देर बाहर या खिड़की के पास रहें। इससे शरीर की घड़ी सही रहती है।',
      '<b>चाय-कॉफ़ी दोपहर के बाद कम</b> करें। एक अध्ययन में सोने से 6 घंटे पहले ली गई कैफ़ीन ने भी नींद एक घंटे से ज़्यादा घटा दी, और लोगों को पता भी नहीं चला।',
      '<b>सोने से पहले मोबाइल-टीवी</b> बंद करें — कम से कम आधा-एक घंटा पहले। बिस्तर पर फ़ोन न ले जाएँ तो और अच्छा।',
      '<b>रात का खाना</b> हल्का और जल्दी खाएँ। ICMR-NIN कहता है कि खाने के तुरंत बाद न सोएँ।',
      '<b>दिन में कसरत</b> करें — टहलना भी काफ़ी है। बस बहुत भारी कसरत सोने के ठीक पहले न करें।',
      '<b>कमरा</b> अँधेरा, शांत और ठंडा-सा रखें; मच्छरदानी या जाली से मच्छर दूर रखें।',
      '<b>दिन की झपकी</b> छोटी रखें (आधे घंटे से कम) और शाम 4 बजे के बाद न लें।',
      '<b>सोने से पहले का रूटीन</b> बनाएँ — हाथ-पैर धोना, हल्की किताब, धीमी साँस। ' + '%PRANAYAM_HI%',
      '<b>20 मिनट में नींद न आए</b> तो बिस्तर पर करवटें बदलते न रहें; उठकर कम रोशनी में कुछ शांत काम करें, नींद आने पर लौटें।',
    ].map((t) => `<li>${t}</li>`).join('')}</ol>` },
    { h: 'नींद को कौन बिगाड़ता है', html: ul([
      'देर रात तक मोबाइल पर वीडियो या गेम',
      'शाम को चाय, कॉफ़ी, कोल्ड ड्रिंक या एनर्जी ड्रिंक; तंबाकू और शराब भी नींद ख़राब करते हैं',
      'भारी, तला हुआ या बहुत देर से खाया खाना',
      'दिन भर बैठे रहना, धूप न लेना',
      'चिंता, तनाव, और बिस्तर पर लेटकर काम की बातें सोचना',
      'शिफ़्ट में काम — ऐसे में सोने का कमरा बिल्कुल अँधेरा रखें और तय घंटे पूरे करें',
    ]) },
    { h: 'छात्रों और ऑफ़िस वालों के लिए', html: p(
      'परीक्षा के दिनों में रात भर जागकर पढ़ना आम है, लेकिन कम नींद से याद रखने और ध्यान लगाने की क्षमता घटती है। 13–18 साल के बच्चों को 8–10 घंटे चाहिए — पढ़ाई का टाइम-टेबल ऐसा बनाएँ कि नींद न कटे।',
      `ऑफ़िस में लगातार स्क्रीन पर काम हो तो बीच-बीच में उठें, आँखों को आराम दें, और शाम को काम का फ़ोन बंद करने का समय तय करें। पूरी दिनचर्या के लिए ${a('hi', '/sehat/dincharya/', 'स्वस्थ दिनचर्या')} वाला पेज देखें।`
    ) },
    { h: 'नींद की डायरी — अपनी दिक़्क़त ख़ुद समझें', html: p(
      'अगर नींद बार-बार ख़राब होती है, तो दो हफ़्ते तक एक छोटी डायरी रखें। हर सुबह लिखें: रात को कितने बजे बिस्तर पर गए, लगभग कितनी देर में नींद आई, रात में कितनी बार जागे, सुबह कितने बजे उठे, और दिन में कैसा महसूस हुआ। साथ में यह भी लिखें कि उस दिन चाय-कॉफ़ी कब ली, कसरत की या नहीं, और रात का खाना कब खाया।',
      'दो हफ़्ते बाद अक्सर पैटर्न दिख जाता है — जैसे शाम की चाय वाले दिन देर से नींद आना, या छुट्टी के दिन बहुत देर तक सोने के बाद अगली रात नींद न आना। डॉक्टर के पास जाएँ तो यह डायरी साथ ले जाएँ; इससे उन्हें आपकी दिक़्क़त जल्दी समझ आती है।'
    ) },
    { h: 'बुज़ुर्गों और बच्चों की नींद', html: p(
      'उम्र बढ़ने के साथ रात की नींद अक्सर हल्की हो जाती है और लोग जल्दी उठने लगते हैं। बुज़ुर्गों में दिन भर घर में बैठे रहना, दोपहर की लंबी झपकी और रात में बार-बार पेशाब के लिए उठना नींद तोड़ता है। सुबह की धूप में टहलना, दोपहर की झपकी छोटी रखना और शाम के बाद बहुत पानी-चाय न लेना मदद करता है। रात में उठते हों तो रास्ते में हल्की रोशनी रखें ताकि गिरने का ख़तरा न रहे। कोई दवा नींद पर असर डाल रही लगे तो अपने आप बंद न करें, डॉक्टर से पूछें।',
      'बच्चों के लिए सोने का तय समय और सोने से पहले का एक जैसा रूटीन — नहाना या हाथ-पैर धोना, ब्रश, कहानी — सबसे काम आता है। सोने के कमरे में टीवी या मोबाइल न हो। बच्चा रात में बहुत ज़ोर से खर्राटे ले, साँस रुकती दिखे, या दिन में बहुत चिड़चिड़ा और सुस्त रहे तो बच्चों के डॉक्टर को दिखाएँ।'
    ) },
    { h: 'डॉक्टर से कब मिलें', html: p('NHS के अनुसार ज़्यादातर अनिद्रा (इनसोम्निया) आदतें बदलने से ठीक हो जाती है। पर इन हालात में डॉक्टर को दिखाएँ:') + ul([
      'आदतें बदलने के बाद भी नींद की दिक़्क़त बनी रहे, या महीनों से चल रही हो (3 महीने या ज़्यादा को लंबी अनिद्रा माना जाता है)',
      'नींद की कमी से रोज़ का काम, पढ़ाई या गाड़ी चलाना मुश्किल हो रहा हो',
      'बहुत तेज़ <b>खर्राटे</b>, और साथ सोने वाले ने देखा हो कि <b>साँस रुक-रुककर चलती है</b>, हाँफना या घुटन जैसी आवाज़ — ये स्लीप एपनिया के संकेत हो सकते हैं',
      'पूरी रात सोकर भी दिन भर बहुत नींद और थकान',
      'मन बहुत उदास या घबराहट रहती हो',
      'पैरों में रात को बेचैनी जिससे सोना मुश्किल हो',
    ]) + p('नींद की गोली अपने आप, दुकान से लेकर न खाएँ। NHS के अनुसार डॉक्टर अब अनिद्रा के लिए नींद की गोलियाँ कम ही देते हैं, और देते भी हैं तो कुछ दिनों या हफ़्तों के लिए। अनिद्रा का एक मुख्य इलाज बातचीत पर आधारित थेरेपी (CBT) है।') },
  ],
  faq: [
    ['बड़ों को कितने घंटे सोना चाहिए?', 'AASM और Sleep Research Society के अनुसार बड़ों को नियमित रूप से 7 घंटे या ज़्यादा सोना चाहिए। 65 साल से ऊपर के लोगों के लिए National Sleep Foundation 7–8 घंटे बताता है।'],
    ['बच्चों को कितनी नींद चाहिए?', 'AASM के अनुसार 6–12 साल के बच्चों को 9–12 घंटे और 13–18 साल के किशोरों को 8–10 घंटे। छोटे बच्चों के लिए झपकी मिलाकर और ज़्यादा — ऊपर की तालिका देखें।'],
    ['रात को नींद नहीं आती, क्या करें?', 'रोज़ एक समय पर सोएँ-उठें, शाम के बाद चाय-कॉफ़ी न लें, सोने से पहले मोबाइल बंद करें, दिन में कसरत करें। 20 मिनट में नींद न आए तो उठकर कुछ शांत काम करें। आदतें बदलने पर भी न सुधरे तो डॉक्टर से मिलें।'],
    ['चाय-कॉफ़ी कितने बजे तक पी सकते हैं?', 'एक अध्ययन में सोने से 6 घंटे पहले की कैफ़ीन ने भी नींद घटा दी। इसलिए सोने से कम से कम 6 घंटे पहले चाय-कॉफ़ी बंद करना बेहतर है — यानी रात 11 बजे सोते हैं तो शाम 5 बजे के बाद नहीं।'],
    ['खर्राटे कब ख़तरे की बात हैं?', 'अगर खर्राटे बहुत तेज़ हों, सोते समय साँस रुक-रुककर चले, हाँफने या घुटन की आवाज़ आए और दिन भर बहुत नींद रहे, तो यह स्लीप एपनिया हो सकता है। डॉक्टर को दिखाएँ।'],
    ['क्या दोपहर में सोना ठीक है?', 'छोटी झपकी (आधे घंटे से कम) ठीक है। लंबी या शाम की झपकी से रात की नींद बिगड़ सकती है।'],
    ['क्या नींद की गोली ले सकते हैं?', 'अपने आप नहीं। नींद की गोली सिर्फ़ डॉक्टर की सलाह पर और थोड़े समय के लिए। पहले आदतें बदलें और ज़रूरत हो तो डॉक्टर से मिलें।'],
  ],
};

SLEEP.en = {
  title: 'How to Sleep Better — Hours by Age and Simple Sleep Habits | NextGrade',
  desc: 'Can’t sleep? Sleep hours by age, good sleep habits, when to stop tea and coffee, phones, and when to see a doctor — snoring and sleep apnoea signs.',
  h1: '😴 How to Sleep Better — How Many Hours and Which Habits',
  card: 'Sleep hours by age, bedtime habits, tea-coffee timing, when to see a doctor',
  lead: 'Sleep is not laziness — the body needs it, just like food and water. Too little sleep affects the next day’s focus, mood and work, and long-term short sleep has been linked with many illnesses. ICMR-NIN’s 2024 guidelines also count 6–8 hours of healthy sleep as necessary to avoid unhealthy eating and weight gain. This page gives sleep hours by age, simple habits for better sleep, and the signs that mean you should see a doctor.',
  sections: [
    { h: 'How much sleep each age needs', html: AGE.en + p('The children’s figures are from the American Academy of Sleep Medicine (AASM) 2016 recommendations, endorsed by the American Academy of Pediatrics. AASM found that children regularly sleeping less than this is linked with attention, behaviour and learning problems. No single figure is set for babies under 4 months — ask a children’s doctor.') },
    { h: '10 simple habits for better sleep', html: `<ol>${[
      '<b>Sleep and wake at the same time</b> every day — don’t shift it much even on holidays.',
      '<b>Get morning light</b> — spend some time outside or near a window after waking. It keeps the body clock on time.',
      '<b>Cut tea and coffee after lunch.</b> In one study, caffeine taken even 6 hours before bed cut sleep by more than an hour, and people did not notice.',
      '<b>Switch off phone and TV</b> at least half an hour to an hour before bed. Even better, keep the phone out of bed.',
      '<b>Eat dinner</b> light and early. ICMR-NIN advises not to sleep right after a meal.',
      '<b>Exercise in the day</b> — walking is enough. Just avoid very hard exercise right before bed.',
      'Keep the <b>room</b> dark, quiet and cool; keep mosquitoes away with a net or mesh.',
      'Keep <b>daytime naps</b> short (under half an hour) and not after 4 pm.',
      'Make a <b>bedtime routine</b> — wash hands and feet, read something light, breathe slowly. %PRANAYAM_EN%',
      '<b>If sleep doesn’t come in 20 minutes</b>, don’t keep tossing in bed; get up, do something calm in dim light, and return when sleepy.',
    ].map((t) => `<li>${t}</li>`).join('')}</ol>` },
    { h: 'What spoils sleep', html: ul([
      'Videos or games on the phone late at night',
      'Tea, coffee, cold drinks or energy drinks in the evening; tobacco and alcohol also spoil sleep',
      'Heavy, fried or very late dinners',
      'Sitting all day and no daylight',
      'Worry, stress and thinking about work in bed',
      'Shift work — keep the bedroom fully dark and complete your hours',
    ]) + p('Many of these are habits that crept in slowly, so change them slowly too. Pick one or two — say, no tea after 5 pm and no phone in bed — and keep them for two weeks before adding more. Small steps that last do more than a big plan that breaks in three days. If someone else in the house sleeps at a different time, agree on a quiet hour and dim lights so everyone can rest.') },
    { h: 'For students and office workers', html: p(
      'Staying up all night before exams is common, but short sleep lowers memory and focus. Teens of 13–18 need 8–10 hours — plan the study timetable so sleep isn’t cut.',
      `If you work on a screen all day, get up often, rest your eyes, and set a time to switch off the work phone in the evening. For the full day, see the ${a('en', '/sehat/dincharya/', 'healthy daily routine')} page.`
    ) },
    { h: 'A sleep diary — understand your own problem', html: p(
      'If your sleep is often poor, keep a small diary for two weeks. Each morning write: what time you went to bed, roughly how long it took to fall asleep, how many times you woke, what time you got up, and how you felt in the day. Also note when you had tea or coffee, whether you exercised, and when you ate dinner.',
      'After two weeks a pattern often shows — for example falling asleep late on days with evening tea, or not sleeping at night after a long lie-in on a holiday. Take the diary when you see a doctor; it helps them understand your problem quickly.'
    ) },
    { h: 'Sleep in older people and children', html: p(
      'With age, night sleep often becomes lighter and people wake earlier. In older people, sitting at home all day, long afternoon naps and getting up at night to pass urine break sleep. A walk in the morning sun, a short afternoon nap and not too much water or tea after evening help. If you get up at night, keep a dim light on the way to prevent falls. If a medicine seems to affect sleep, don’t stop it yourself — ask your doctor.',
      'For children, a fixed bedtime and the same routine every night — a bath or washing hands and feet, brushing, a story — works best. Keep TV and phones out of the bedroom. If a child snores very loudly at night, seems to stop breathing, or is very cranky and dull in the day, see a children’s doctor.'
    ) },
    { h: 'When to see a doctor', html: p('The NHS says most insomnia gets better by changing sleep habits. But see a doctor if:') + ul([
      'Sleep trouble continues after changing habits, or has lasted for months (3 months or more counts as long-term insomnia)',
      'Lack of sleep makes daily work, study or driving hard',
      'Very loud <b>snoring</b>, and someone has seen your <b>breathing stop and start</b> at night, with gasping or choking sounds — these can be signs of sleep apnoea',
      'You feel very sleepy and tired all day even after a full night in bed',
      'You feel very low or anxious',
      'Restless legs at night make it hard to sleep',
    ]) + p('Don’t buy and take sleeping pills on your own. The NHS says doctors now rarely prescribe sleeping pills for insomnia, and then only for a few days or weeks. A main treatment for insomnia is a talking therapy (CBT).') },
  ],
  faq: [
    ['How many hours should adults sleep?', 'AASM and the Sleep Research Society say adults should regularly sleep 7 hours or more. For people over 65, the National Sleep Foundation gives 7–8 hours.'],
    ['How much sleep do children need?', 'According to AASM, 9–12 hours for children aged 6–12 and 8–10 hours for teens aged 13–18. Younger children need more, including naps — see the table above.'],
    ['I can’t sleep at night. What should I do?', 'Sleep and wake at the same time, avoid tea and coffee in the evening, switch off the phone before bed and exercise in the day. If sleep doesn’t come in 20 minutes, get up and do something calm. If it doesn’t improve after changing habits, see a doctor.'],
    ['Until what time can I have tea or coffee?', 'In one study, caffeine even 6 hours before bed reduced sleep. So it is better to stop tea and coffee at least 6 hours before bed — if you sleep at 11 pm, not after 5 pm.'],
    ['When is snoring a worry?', 'If snoring is very loud, breathing stops and starts during sleep, there are gasping or choking sounds and you feel very sleepy in the day, it may be sleep apnoea. See a doctor.'],
    ['Is an afternoon nap okay?', 'A short nap (under half an hour) is fine. Long or evening naps can spoil night sleep.'],
    ['Can I take sleeping pills?', 'Not on your own. Sleeping pills only on a doctor’s advice and for a short time. Change habits first and see a doctor if needed.'],
  ],
};

SLEEP.hinglish = {
  title: 'Achhi Neend Kaise Aaye — Kitne Ghante aur Aasaan Aadatein | NextGrade',
  desc: 'Neend nahi aati? Umar ke hisaab se kitni neend chahiye, achhi aadatein, chai-coffee kab tak, mobile, aur doctor kab — kharrate aur sleep apnoea ke sanket.',
  h1: '😴 Achhi Neend Kaise Aaye — Kitne Ghante aur Kaun-si Aadatein',
  card: 'Umar ke hisaab se neend ke ghante, raat ki aadatein, chai-coffee ka samay, doctor kab',
  lead: 'Neend koi aalas nahi, shareer ki zaroorat hai — jaise khaana aur paani. Neend poori na ho to agle din dhyaan, mood aur kaam sab par asar padta hai, aur lambe samay tak kam neend kai bimariyon se judi paayi gayi hai. ICMR-NIN ki 2024 ki guideline bhi 6–8 ghante ki healthy neend ko zaroori maanti hai taaki galat khaane ki aadat aur wazan badhne se bacha ja sake. Is page par umar ke hisaab se neend ke ghante, achhi neend ki aasaan aadatein, aur woh sanket hain jinmein doctor se milna chahiye.',
  sections: [
    { h: 'Kis umar mein kitni neend chahiye', html: AGE.hinglish + p('Bachchon ke aankde American Academy of Sleep Medicine (AASM) ki 2016 ki salah se hain, jise American Academy of Pediatrics ne bhi maana. AASM ke anusaar bachchon ka niyamit roop se isse kam sona dhyaan, vyavhaar aur padhai ki dikkaton se juda paaya gaya hai. 4 mahine se chhote shishuon ke liye koi ek sankhya tay nahi ki gayi — unke baare mein bachchon ke doctor se poochhein.') },
    { h: 'Achhi neend ki 10 aasaan aadatein', html: `<ol>${[
      '<b>Roz ek hi samay</b> par soyein aur uthein — chhutti ke din bhi bahut zyaada farq na karein.',
      '<b>Subah ki roshni</b> lein — uthne ke baad kuch der bahar ya khidki ke paas rahein. Isse shareer ki ghadi sahi rehti hai.',
      '<b>Chai-coffee dopahar ke baad kam</b> karein. Ek adhyayan mein sone se 6 ghante pehle li gayi caffeine ne bhi neend ek ghante se zyaada ghata di, aur logon ko pata bhi nahi chala.',
      '<b>Sone se pehle mobile-TV</b> band karein — kam se kam aadha-ek ghanta pehle. Bistar par phone na le jaayein to aur achha.',
      '<b>Raat ka khaana</b> halka aur jaldi khaayein. ICMR-NIN kehta hai ki khaane ke turant baad na soyein.',
      '<b>Din mein exercise</b> karein — tahalna bhi kaafi hai. Bas bahut bhaari exercise sone ke theek pehle na karein.',
      '<b>Kamra</b> andhera, shaant aur thanda-sa rakhein; machhardaani ya jaali se machhar door rakhein.',
      '<b>Din ki jhapki</b> chhoti rakhein (aadhe ghante se kam) aur shaam 4 baje ke baad na lein.',
      '<b>Sone se pehle ka routine</b> banayein — haath-pair dhona, halki kitaab, dheemi saans. %PRANAYAM_HX%',
      '<b>20 minute mein neend na aaye</b> to bistar par karvatein badalte na rahein; uthkar kam roshni mein kuch shaant kaam karein, neend aane par lautein.',
    ].map((t) => `<li>${t}</li>`).join('')}</ol>` },
    { h: 'Neend ko kaun bigaadta hai', html: ul([
      'Der raat tak mobile par video ya game',
      'Shaam ko chai, coffee, cold drink ya energy drink; tambaaku aur sharaab bhi neend kharaab karte hain',
      'Bhaari, tala hua ya bahut der se khaaya khaana',
      'Din bhar baithe rehna, dhoop na lena',
      'Chinta, tanaav, aur bistar par letkar kaam ki baatein sochna',
      'Shift mein kaam — aise mein sone ka kamra bilkul andhera rakhein aur tay ghante poore karein',
    ]) },
    { h: 'Students aur office walon ke liye', html: p(
      'Exam ke dinon mein raat bhar jaagkar padhna aam hai, lekin kam neend se yaad rakhne aur dhyaan lagaane ki kshamta ghatti hai. 13–18 saal ke bachchon ko 8–10 ghante chahiye — padhai ka time-table aisa banayein ki neend na kate.',
      `Office mein lagataar screen par kaam ho to beech-beech mein uthein, aankhon ko aaram dein, aur shaam ko kaam ka phone band karne ka samay tay karein. Poori dincharya ke liye ${a('hinglish', '/sehat/dincharya/', 'healthy dincharya')} wala page dekhein.`
    ) },
    { h: 'Neend ki diary — apni dikkat khud samjhein', html: p(
      'Agar neend baar-baar kharaab hoti hai, to do hafte tak ek chhoti diary rakhein. Har subah likhein: raat ko kitne baje bistar par gaye, lagbhag kitni der mein neend aayi, raat mein kitni baar jaage, subah kitne baje uthe, aur din mein kaisa mehsoos hua. Saath mein yeh bhi likhein ki us din chai-coffee kab li, exercise ki ya nahi, aur raat ka khaana kab khaaya.',
      'Do hafte baad aksar pattern dikh jaata hai — jaise shaam ki chai wale din der se neend aana, ya chhutti ke din bahut der tak sone ke baad agli raat neend na aana. Doctor ke paas jaayein to yeh diary saath le jaayein; isse unhe aapki dikkat jaldi samajh aati hai.'
    ) },
    { h: 'Buzurgon aur bachchon ki neend', html: p(
      'Umar badhne ke saath raat ki neend aksar halki ho jaati hai aur log jaldi uthne lagte hain. Buzurgon mein din bhar ghar mein baithe rehna, dopahar ki lambi jhapki aur raat mein baar-baar peshaab ke liye uthna neend todta hai. Subah ki dhoop mein tahalna, dopahar ki jhapki chhoti rakhna aur shaam ke baad bahut paani-chai na lena madad karta hai. Raat mein uthte hon to raaste mein halki roshni rakhein taaki girne ka khatra na rahe. Koi dawa neend par asar daal rahi lage to apne aap band na karein, doctor se poochhein.',
      'Bachchon ke liye sone ka tay samay aur sone se pehle ka ek jaisa routine — nahana ya haath-pair dhona, brush, kahani — sabse kaam aata hai. Sone ke kamre mein TV ya mobile na ho. Bachcha raat mein bahut zor se kharrate le, saans rukti dikhe, ya din mein bahut chidchida aur sust rahe to bachchon ke doctor ko dikhayein.'
    ) },
    { h: 'Doctor se kab milein', html: p('NHS ke anusaar zyaadatar anidra (insomnia) aadatein badalne se theek ho jaati hai. Par in haalaat mein doctor ko dikhayein:') + ul([
      'Aadatein badalne ke baad bhi neend ki dikkat bani rahe, ya mahinon se chal rahi ho (3 mahine ya zyaada ko lambi anidra maana jaata hai)',
      'Neend ki kami se roz ka kaam, padhai ya gaadi chalana mushkil ho raha ho',
      'Bahut tez <b>kharrate</b>, aur saath sone wale ne dekha ho ki <b>saans ruk-rukkar chalti hai</b>, haanfna ya ghutan jaisi awaaz — ye sleep apnoea ke sanket ho sakte hain',
      'Poori raat sokar bhi din bhar bahut neend aur thakaan',
      'Mann bahut udaas ya ghabraahat rehti ho',
      'Pairon mein raat ko bechaini jisse sona mushkil ho',
    ]) + p('Neend ki goli apne aap, dukaan se lekar na khaayein. NHS ke anusaar doctor ab anidra ke liye neend ki goliyan kam hi dete hain, aur dete bhi hain to kuch dinon ya hafton ke liye. Anidra ka ek mukhya ilaaj baatcheet par aadhaarit therapy (CBT) hai.') },
  ],
  faq: [
    ['Badon ko kitne ghante sona chahiye?', 'AASM aur Sleep Research Society ke anusaar badon ko niyamit roop se 7 ghante ya zyaada sona chahiye. 65 saal se upar ke logon ke liye National Sleep Foundation 7–8 ghante batata hai.'],
    ['Bachchon ko kitni neend chahiye?', 'AASM ke anusaar 6–12 saal ke bachchon ko 9–12 ghante aur 13–18 saal ke teenagers ko 8–10 ghante. Chhote bachchon ke liye jhapki milakar aur zyaada — upar ki table dekhein.'],
    ['Raat ko neend nahi aati, kya karein?', 'Roz ek samay par soyein-uthein, shaam ke baad chai-coffee na lein, sone se pehle mobile band karein, din mein exercise karein. 20 minute mein neend na aaye to uthkar kuch shaant kaam karein. Aadatein badalne par bhi na sudhre to doctor se milein.'],
    ['Chai-coffee kitne baje tak pi sakte hain?', 'Ek adhyayan mein sone se 6 ghante pehle ki caffeine ne bhi neend ghata di. Isliye sone se kam se kam 6 ghante pehle chai-coffee band karna behtar hai — yaani raat 11 baje sote hain to shaam 5 baje ke baad nahi.'],
    ['Kharrate kab khatre ki baat hain?', 'Agar kharrate bahut tez hon, sote samay saans ruk-rukkar chale, haanfne ya ghutan ki awaaz aaye aur din bhar bahut neend rahe, to yeh sleep apnoea ho sakta hai. Doctor ko dikhayein.'],
    ['Kya dopahar mein sona theek hai?', 'Chhoti jhapki (aadhe ghante se kam) theek hai. Lambi ya shaam ki jhapki se raat ki neend bigad sakti hai.'],
    ['Kya neend ki goli le sakte hain?', 'Apne aap nahi. Neend ki goli sirf doctor ki salah par aur thode samay ke liye. Pehle aadatein badlein aur zaroorat ho to doctor se milein.'],
  ],
};

// pranayam link (exists in docs/ for hi, en, hinglish)
const fill = (x, code, key, text) => { x.sections = x.sections.map((s) => ({ ...s, html: s.html.replace(key, a(code, '/pranayam/', text)) })); };
fill(SLEEP.hi, 'hi', '%PRANAYAM_HI%', 'धीमी साँस के तरीक़े प्राणायाम वाले पेज पर हैं।');
fill(SLEEP.en, 'en', '%PRANAYAM_EN%', 'Slow-breathing methods are on the pranayama page.');
fill(SLEEP.hinglish, 'hinglish', '%PRANAYAM_HX%', 'Dheemi saans ke tareeke pranayam wale page par hain.');

export const PAGES = [GAIN, SLEEP];
