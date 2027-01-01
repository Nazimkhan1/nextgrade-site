/**
 * /sehat/ghar-par-exercise/ and /sehat/walking/ — exercise habits (1 Jan 2027). Shape: see src/sehat-build.mjs.
 * Facts and sources: MY-PLANS/traffic/FACTS-SEHAT-EXERCISE.md. Own words; no cure claims; no doses.
 */

const WHO = { url: 'https://www.who.int/publications/i/item/9789240015128', name: 'WHO guidelines on physical activity and sedentary behaviour (2020)' };
const BJSM = { url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7719906/', name: 'Bull FC et al. WHO 2020 guidelines on physical activity and sedentary behaviour — Br J Sports Med 2020;54:1451–1462' };
const FIT = { url: 'https://pib.gov.in/PressReleasePage.aspx?PRID=1583418', name: 'PIB — Prime Minister launches the Fit India Movement (29 Aug 2019)' };
const FITP = { url: 'https://pib.gov.in/PressReleasePage.aspx?PRID=1658741', name: 'PIB — Age-appropriate Fitness Protocols, Fit India (2020)' };
const MM = { url: 'https://everybody.movingmedicine.ac.uk/staying-safe/', name: 'Moving Medicine (UK) — staying safe while exercising' };
const PALUCH = { url: 'https://pubmed.ncbi.nlm.nih.gov/35247352/', name: 'Paluch AE et al. Daily steps and all-cause mortality: a meta-analysis of 15 international cohorts — Lancet Public Health 2022;7:e219–e228' };
const TL = { url: 'https://pubmed.ncbi.nlm.nih.gov/29858465/', name: 'Tudor-Locke C et al. How fast is fast enough? Walking cadence as a practical estimate of intensity — Br J Sports Med 2018' };
const TL21 = { url: 'https://ijbnpa.biomedcentral.com/articles/10.1186/s12966-021-01199-4', name: 'Tudor-Locke C et al. CADENCE-Adults: cadence thresholds in adults aged 61–85 — IJBNPA 2021' };
const BUF = { url: 'https://pubmed.ncbi.nlm.nih.gov/35147898/', name: 'Buffey AJ et al. Interrupting prolonged sitting with standing or light walking and post-meal glucose — Sports Medicine 2022;52:1765–1787' };
const CPCB = { url: 'https://cpcb.nic.in/upload/Downloads/AQI_Bulletin_20251118.pdf', name: 'CPCB — National Air Quality Index bulletin (AQI categories and health impacts)' };
const NCDC = { url: 'https://ncdc.mohfw.gov.in/wp-content/uploads/2024/05/1-ADVISORY-ON-AIR-POLLUTION-AND-HEALTH.pdf', name: 'MoHFW / NCDC — Advisory on air pollution and health' };

const t = (head, rows) => `<table><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const ul = (a) => `<ul>${a.map((x) => `<li>${x}</li>`).join('')}</ul>`;
const ol = (a) => `<ol>${a.map((x) => `<li>${x}</li>`).join('')}</ol>`;
const p = (...a) => a.map((x) => `<p>${x}</p>`).join('\n');

/* ───────────────────────── 1. Ghar par exercise ───────────────────────── */
const HOME = {
  slug: 'ghar-par-exercise', emoji: '🏠', updated: '2027-01-01',
  sources: [WHO, BJSM, FIT, FITP, MM],
  hi: {
    title: 'घर पर एक्सरसाइज़ बिना सामान — 4 हफ़्ते का आसान प्लान (WHO) | NextGrade',
    desc: 'बिना जिम, बिना सामान घर पर कसरत: WHO के हिसाब से हफ़्ते में कितने मिनट, उम्र के हिसाब से लक्ष्य, 4 हफ़्ते का शुरुआती प्लान और कब रुकना है।',
    h1: '🏠 घर पर एक्सरसाइज़ — बिना सामान, 4 हफ़्ते का आसान प्लान',
    card: 'WHO के लक्ष्य, 4 हफ़्ते का शुरुआती प्लान, बुज़ुर्गों के लिए संतुलन वाली कसरत',
    lead: 'कसरत के लिए जिम या महंगे सामान की ज़रूरत नहीं है। घर का फ़र्श, एक दीवार और एक मज़बूत कुर्सी काफ़ी है। इस पेज पर पहले यह समझेंगे कि विश्व स्वास्थ्य संगठन (WHO) किस उम्र में कितनी कसरत की सलाह देता है, फिर 4 हफ़्ते का ऐसा प्लान देंगे जिसे कोई भी शुरुआत करने वाला रोज़ 20–30 मिनट में कर सके।',
    sections: [
      { h: 'WHO कितनी कसरत कहता है — उम्र के हिसाब से', html: p('WHO ने 2020 में शारीरिक गतिविधि और बैठे रहने (sedentary behaviour) पर नई गाइडलाइन जारी की। उसका सबसे बड़ा संदेश है — <b>थोड़ी कसरत भी न करने से बेहतर है</b>, और ज़्यादा करना और बेहतर है। लक्ष्य पूरे हफ़्ते के हिसाब से होता है, यानी कोई दिन छूट जाए तो घबराने की बात नहीं।') + t(['उम्र', 'हफ़्ते का लक्ष्य (WHO 2020)'], [
        ['5–17 साल (बच्चे, किशोर)', 'रोज़ औसतन कम से कम 60 मिनट मध्यम से तेज़ गतिविधि, ज़्यादातर एरोबिक (दौड़ना, खेलना, साइकिल); हफ़्ते में कम से कम 3 दिन तेज़ गतिविधि और हड्डी-मांसपेशी मज़बूत करने वाले खेल'],
        ['18–64 साल', 'हफ़्ते में 150–300 मिनट मध्यम गतिविधि (जैसे तेज़ चलना) या 75–150 मिनट तेज़ गतिविधि (जैसे दौड़ना), या दोनों का मेल; साथ में हफ़्ते में कम से कम 2 दिन मांसपेशी मज़बूत करने वाली कसरत'],
        ['65 साल और ऊपर', 'ऊपर वाले लक्ष्य के साथ हफ़्ते में कम से कम 3 दिन ऐसी मिली-जुली कसरत जिसमें संतुलन (balance) और ताक़त पर ज़ोर हो — ताकि गिरने का ख़तरा घटे; जितना शरीर साथ दे, उतना सक्रिय रहें'],
      ]) + p('<b>मध्यम</b> का मतलब: साँस तेज़ हो जाए, पर आप बात कर सकें। <b>तेज़</b> का मतलब: कुछ शब्दों से ज़्यादा बोलना मुश्किल लगे। WHO यह भी कहता है कि लंबे समय तक लगातार बैठना कम करें — बैठने के समय को किसी भी हल्की हलचल से बदलना फ़ायदेमंद है।') },
      { h: 'शुरू करने से पहले — ज़रूरी जाँच', html: ul([
        'अगर आपको दिल की बीमारी, हाई ब्लड प्रेशर, डायबिटीज़, जोड़ों की पुरानी तकलीफ़ है, हाल में कोई ऑपरेशन हुआ है या आप गर्भवती हैं — तो नई कसरत शुरू करने से पहले डॉक्टर से पूछ लें।',
        'खाली पेट या भरपेट खाने के तुरंत बाद ज़ोरदार कसरत न करें; हल्का नाश्ता करके 1–2 घंटे बाद ठीक रहता है।',
        'फ़र्श फिसलने वाला न हो, पास में पानी रखें, ढीले पर आरामदेह कपड़े पहनें।',
        'हर कसरत धीरे और सही तरीक़े से करें — गिनती बढ़ाने से ज़्यादा ज़रूरी है सही मुद्रा।',
      ]) },
      { h: 'वार्म-अप (5 मिनट) — रोज़ सबसे पहले', html: ol([
        '<b>जगह पर मार्च</b> — 1 मिनट, हाथ भी हिलाएँ।',
        '<b>कंधे घुमाना</b> — आगे 10 बार, पीछे 10 बार।',
        '<b>गर्दन</b> — धीरे से दाएँ-बाएँ देखें, 5-5 बार (गोल-गोल तेज़ न घुमाएँ)।',
        '<b>कमर घुमाना</b> — हाथ कमर पर, 10 बार हर तरफ़।',
        '<b>घुटने ऊपर</b> — बारी-बारी से घुटना कमर तक, 1 मिनट।',
        '<b>टखने घुमाना</b> — हर पैर 10 बार।',
      ]) },
      { h: 'मुख्य कसरतें — कैसे करें', html: t(['कसरत', 'कैसे करें', 'आसान रूप'], [
        ['स्क्वाट (उठक-बैठक जैसी)', 'पैर कंधे जितने खुले, कूल्हे पीछे ले जाकर जैसे कुर्सी पर बैठ रहे हों, फिर खड़े हों। घुटने पंजों से बहुत आगे न जाएँ।', 'कुर्सी पर बैठें और उठें (chair stand)'],
        ['वॉल पुश-अप', 'दीवार से एक हाथ दूर खड़े हों, हथेलियाँ दीवार पर, कोहनी मोड़कर छाती दीवार की ओर, फिर वापस।', 'दीवार के और पास खड़े हों'],
        ['घुटने वाला पुश-अप', 'घुटने ज़मीन पर, शरीर सीधा, छाती नीचे और ऊपर।', 'वॉल पुश-अप ही करें'],
        ['ग्लूट ब्रिज', 'पीठ के बल लेटें, घुटने मोड़ें, कमर ऊपर उठाएँ, 2 सेकंड रुकें, नीचे।', 'कमर थोड़ी ही उठाएँ'],
        ['प्लैंक', 'कोहनी और पंजों पर शरीर सीधा रखें, पेट कसा हुआ, साँस चलती रहे।', 'घुटने ज़मीन पर रखकर'],
        ['स्टेप-अप', 'सीढ़ी की पहली पायदान पर बारी-बारी पैर रखकर चढ़ें-उतरें, रेलिंग पकड़ें।', 'धीमी गति'],
        ['बर्ड-डॉग', 'घुटनों-हाथों के बल, एक हाथ आगे और उल्टा पैर पीछे सीधा करें, बदलें।', 'सिर्फ़ हाथ या सिर्फ़ पैर'],
      ]) },
      { h: '4 हफ़्ते का शुरुआती प्लान', html: p('हफ़्ते में 3 दिन ताक़त वाली कसरत (जैसे सोम, बुध, शुक्र) और बाक़ी दिन 20–30 मिनट तेज़ चलना या हल्की गतिविधि। हर कसरत के बीच 30–60 सेकंड आराम। "2×8" का मतलब है 8 बार का एक सेट, ऐसे 2 सेट।') + t(['हफ़्ता', 'स्क्वाट / चेयर स्टैंड', 'वॉल पुश-अप', 'ग्लूट ब्रिज', 'प्लैंक', 'बाक़ी दिन'], [
        ['1', '2×8', '2×8', '2×8', '2×15 सेकंड', '20 मिनट चलना'],
        ['2', '2×10', '2×10', '2×10', '2×20 सेकंड', '25 मिनट चलना'],
        ['3', '3×10', '3×10 (या घुटने वाला पुश-अप 2×6)', '3×10', '3×20 सेकंड', '30 मिनट चलना'],
        ['4', '3×12', '3×12 (या घुटने वाला 3×6)', '3×12', '3×30 सेकंड', '30 मिनट, बीच-बीच में तेज़'],
      ]) + p('अगर कोई हफ़्ता भारी लगे तो उसे दोहराएँ — आगे बढ़ने की कोई जल्दी नहीं। 4 हफ़्ते बाद आप बर्ड-डॉग और स्टेप-अप जोड़ सकते हैं। आख़िर में 5 मिनट धीरे-धीरे स्ट्रेच करें: जाँघ के पीछे, जाँघ के आगे, पिंडली और कंधे — हर स्ट्रेच 15–20 सेकंड, बिना झटके।') },
      { h: 'बुज़ुर्गों के लिए संतुलन और ताक़त', html: p('WHO 65 साल से ऊपर के लोगों के लिए हफ़्ते में कम से कम 3 दिन संतुलन और ताक़त वाली कसरत पर ख़ास ज़ोर देता है, क्योंकि इससे गिरने और चोट लगने का ख़तरा घटता है। ये कसरतें किसी मज़बूत कुर्सी या रसोई के काउंटर को पकड़कर करें:') + ul([
        '<b>एक पैर पर खड़े होना</b> — सहारा पकड़कर 10 सेकंड, फिर पैर बदलें; धीरे-धीरे 30 सेकंड तक।',
        '<b>एड़ी-पंजा चलना</b> — एक सीधी लाइन में, आगे वाले पैर की एड़ी पीछे वाले पैर के पंजे से लगाकर 10 क़दम, दीवार के सहारे।',
        '<b>चेयर स्टैंड</b> — बिना हाथ लगाए कुर्सी से उठना-बैठना, 5–10 बार।',
        '<b>पंजों पर उठना</b> — कुर्सी पकड़कर एड़ियाँ उठाएँ, 10 बार।',
        '<b>बैठे-बैठे पैर सीधा करना</b> — कुर्सी पर बैठकर एक पैर सीधा करें, 3 सेकंड रोकें, 10 बार हर पैर।',
      ]) + p('चक्कर आने, कमज़ोर हड्डियों (ऑस्टियोपोरोसिस) या पहले गिर चुके हों तो फ़िज़ियोथेरेपिस्ट की सलाह से करें।') },
      { h: 'कब तुरंत रुकें', html: ul([
        'छाती में दर्द, दबाव या जकड़न',
        'चक्कर आना, आँखों के आगे अँधेरा या बेहोशी जैसा लगना',
        'आराम करने पर भी साँस बहुत ज़्यादा फूलती रहे',
        'दिल की धड़कन असामान्य रूप से तेज़ या बेतरतीब लगे',
        'किसी जोड़ में तेज़, चुभने वाला दर्द',
      ]) + p('इनमें से कोई भी लक्षण हो तो कसरत वहीं रोक दें। छाती का दर्द कुछ मिनट में ठीक न हो, या साथ में पसीना, उल्टी या साँस की तकलीफ़ हो, तो तुरंत <b>112</b> या <b>108</b> (एम्बुलेंस) पर फ़ोन करें। कसरत के बाद हल्की मांसपेशी-अकड़न 1–2 दिन रहना आम है, पर तेज़ दर्द आम नहीं।') },
      { h: 'आदत कैसे बनाएँ', html: ul([
        'रोज़ एक ही समय तय करें — जैसे सुबह चाय से पहले या शाम को टीवी से पहले।',
        'पहले हफ़्ते छोटा लक्ष्य रखें: "रोज़ 10 मिनट"। बाद में बढ़ाएँ।',
        'कैलेंडर पर हर दिन का निशान लगाएँ — लगातार निशान देखकर मन करता है सिलसिला न टूटे।',
        'परिवार के किसी सदस्य के साथ करें; बच्चे भी साथ में खेल सकते हैं।',
        'दिन भर में हर घंटे उठकर 2–3 मिनट चलें — यह भी गिना जाता है।',
      ]) + p('भारत सरकार ने 29 अगस्त 2019 (राष्ट्रीय खेल दिवस) को <b>फ़िट इंडिया मूवमेंट</b> शुरू किया ताकि लोग रोज़ की ज़िंदगी में आसान तरीक़ों से फ़िट रहें; 2020 में इसके तहत उम्र के हिसाब से फ़िटनेस प्रोटोकॉल भी जारी हुए। साँस की कसरत के लिए हमारा <a href="/pranayam/">प्राणायाम पेज</a> और पूरे शरीर के लिए <a href="/surya-namaskar/">सूर्य नमस्कार</a> देखें।') },
    ],
    faq: [
      ['घर पर रोज़ कितनी देर कसरत करनी चाहिए?', 'WHO के हिसाब से वयस्कों के लिए हफ़्ते में 150–300 मिनट मध्यम गतिविधि का लक्ष्य है — यानी हफ़्ते में 5 दिन 30 मिनट। साथ में हफ़्ते में 2 दिन ताक़त वाली कसरत। शुरुआत 10–15 मिनट से भी कर सकते हैं।'],
      ['बिना सामान के मांसपेशियाँ मज़बूत हो सकती हैं?', 'हाँ। स्क्वाट, पुश-अप, ग्लूट ब्रिज और प्लैंक में शरीर का अपना वज़न ही काम करता है। WHO मांसपेशी मज़बूत करने वाली गतिविधि के लिए किसी ख़ास सामान की शर्त नहीं रखता।'],
      ['सुबह कसरत करें या शाम को?', 'जिस समय आप नियमित रूप से कर सकें, वही सबसे अच्छा है। लगातार करना समय से ज़्यादा मायने रखता है।'],
      ['बुज़ुर्ग कौन सी कसरत करें?', 'WHO 65+ लोगों के लिए हफ़्ते में कम से कम 3 दिन संतुलन और ताक़त वाली मिली-जुली कसरत की सलाह देता है — जैसे सहारे से एक पैर पर खड़े होना, चेयर स्टैंड, एड़ी-पंजा चलना। पहले डॉक्टर से पूछ लें।'],
      ['बच्चों को कितनी कसरत चाहिए?', '5–17 साल के बच्चों के लिए रोज़ औसतन 60 मिनट मध्यम से तेज़ गतिविधि — खेल-कूद, दौड़ना, साइकिल। हफ़्ते में 3 दिन तेज़ गतिविधि और हड्डी-मांसपेशी मज़बूत करने वाले खेल।'],
      ['कसरत के बाद शरीर में दर्द हो तो?', 'नई कसरत के बाद 1–2 दिन हल्की अकड़न आम है; अगली बार गिनती थोड़ी कम रखें। तेज़ या चुभने वाला दर्द, सूजन या छाती में दर्द हो तो कसरत बंद करके डॉक्टर को दिखाएँ।'],
      ['क्या वज़न घटाने के लिए सिर्फ़ कसरत काफ़ी है?', 'कसरत सेहत के लिए ज़रूरी है, पर वज़न पर खाने का असर भी बड़ा होता है। संतुलित भोजन और नियमित गतिविधि दोनों साथ चलें तो बेहतर नतीजे आते हैं।'],
    ],
  },
  en: {
    title: 'Home Exercise Without Equipment — Easy 4-Week Plan | NextGrade',
    desc: 'Work out at home with no gym or kit: how many minutes a week WHO advises, targets by age, a 4-week beginner plan, balance moves for seniors and when to stop.',
    h1: '🏠 Home Exercise Without Equipment — an Easy 4-Week Plan',
    card: 'WHO targets, a 4-week beginner plan, balance exercises for older adults',
    lead: 'You don’t need a gym or costly equipment to exercise. A bit of floor, a wall and a sturdy chair are enough. This page first explains how much activity the World Health Organization (WHO) recommends at each age, then gives a 4-week plan any beginner can follow in 20–30 minutes a day.',
    sections: [
      { h: 'How much exercise WHO recommends — by age', html: p('In 2020 WHO published new guidelines on physical activity and sedentary behaviour. Their main message is that <b>some activity is better than none</b>, and more is better still. Targets are weekly, so missing a day is no reason to give up.') + t(['Age', 'Weekly target (WHO 2020)'], [
        ['5–17 years (children, teens)', 'An average of at least 60 minutes a day of moderate-to-vigorous, mostly aerobic activity (running, play, cycling); vigorous activity and bone- and muscle-strengthening play on at least 3 days a week'],
        ['18–64 years', '150–300 minutes of moderate activity (such as brisk walking) or 75–150 minutes of vigorous activity (such as running), or a mix — plus muscle-strengthening on at least 2 days a week'],
        ['65 years and over', 'The adult targets, plus varied activity that emphasises balance and strength on at least 3 days a week to reduce falls; be as active as your abilities allow'],
      ]) + p('<b>Moderate</b> means you breathe faster but can still talk. <b>Vigorous</b> means you can’t say more than a few words without pausing. WHO also advises cutting down long spells of sitting — replacing sitting time with any light movement helps.') },
      { h: 'Before you start — quick checks', html: ul([
        'If you have heart disease, high blood pressure, diabetes, long-standing joint pain, a recent operation, or you are pregnant, ask your doctor before starting a new routine.',
        'Avoid hard exercise on an empty stomach or right after a big meal; 1–2 hours after a light meal is comfortable for most people.',
        'Use a non-slip floor, keep water nearby and wear loose, comfortable clothes.',
        'Do every move slowly and with good form — correct posture matters more than the count.',
      ]) },
      { h: 'Warm-up (5 minutes) — every day first', html: ol([
        '<b>March on the spot</b> — 1 minute, swinging your arms.',
        '<b>Shoulder rolls</b> — 10 forwards, 10 backwards.',
        '<b>Neck</b> — turn slowly to look right and left, 5 times each (no fast circles).',
        '<b>Hip circles</b> — hands on hips, 10 each way.',
        '<b>Knee lifts</b> — alternate knees to hip height, 1 minute.',
        '<b>Ankle circles</b> — 10 on each foot.',
      ]) },
      { h: 'The main exercises — how to do them', html: t(['Exercise', 'How', 'Easier version'], [
        ['Squat', 'Feet shoulder-width apart, push your hips back as if sitting on a chair, then stand. Don’t let knees shoot far past your toes.', 'Sit down on a chair and stand up (chair stand)'],
        ['Wall push-up', 'Stand an arm’s length from a wall, palms on it, bend your elbows to bring your chest towards the wall, push back.', 'Stand closer to the wall'],
        ['Knee push-up', 'Knees on the floor, body in a straight line, lower your chest and push up.', 'Stay with wall push-ups'],
        ['Glute bridge', 'Lie on your back, knees bent, lift your hips, hold 2 seconds, lower.', 'Lift only a little'],
        ['Plank', 'On forearms and toes, body straight, tummy tight, keep breathing.', 'Knees on the floor'],
        ['Step-up', 'Step up and down the bottom stair, alternating legs, holding the rail.', 'Go slowly'],
        ['Bird-dog', 'On hands and knees, stretch one arm forward and the opposite leg back, switch.', 'Arm only or leg only'],
      ]) },
      { h: 'The 4-week beginner plan', html: p('Three strength days a week (for example Monday, Wednesday, Friday) and 20–30 minutes of brisk walking or light activity on the other days. Rest 30–60 seconds between exercises. “2×8” means a set of 8, done twice.') + t(['Week', 'Squat / chair stand', 'Wall push-up', 'Glute bridge', 'Plank', 'Other days'], [
        ['1', '2×8', '2×8', '2×8', '2×15 sec', 'Walk 20 min'],
        ['2', '2×10', '2×10', '2×10', '2×20 sec', 'Walk 25 min'],
        ['3', '3×10', '3×10 (or knee push-up 2×6)', '3×10', '3×20 sec', 'Walk 30 min'],
        ['4', '3×12', '3×12 (or knee push-up 3×6)', '3×12', '3×30 sec', '30 min with faster bursts'],
      ]) + p('If a week feels hard, repeat it — there is no hurry. After four weeks add bird-dogs and step-ups. Finish with 5 minutes of gentle stretching — back of thigh, front of thigh, calf and shoulders — holding each for 15–20 seconds without bouncing.') },
      { h: 'Balance and strength for older adults', html: p('WHO puts special weight on balance and strength work on at least 3 days a week for people over 65, because it lowers the risk of falls and injury. Do these holding a sturdy chair or the kitchen counter:') + ul([
        '<b>Single-leg stand</b> — hold on and stand on one foot for 10 seconds, then switch; build up to 30 seconds.',
        '<b>Heel-to-toe walk</b> — 10 steps in a straight line, front heel touching back toes, next to a wall.',
        '<b>Chair stand</b> — rise from a chair without using your hands, 5–10 times.',
        '<b>Heel raises</b> — holding the chair, rise onto your toes, 10 times.',
        '<b>Seated leg straightening</b> — sit, straighten one leg, hold 3 seconds, 10 per leg.',
      ]) + p('If you get dizzy, have weak bones (osteoporosis) or have fallen before, do these with a physiotherapist’s advice.') },
      { h: 'When to stop straight away', html: ul([
        'Chest pain, pressure or tightness',
        'Dizziness, blurred vision or feeling faint',
        'Breathlessness that doesn’t settle with rest',
        'A heartbeat that feels unusually fast or irregular',
        'Sharp, stabbing pain in a joint',
      ]) + p('Stop at once if you notice any of these. If chest pain doesn’t ease within a few minutes, or comes with sweating, vomiting or breathlessness, call <b>112</b> or <b>108</b> (ambulance) immediately. Mild muscle soreness for a day or two after a new exercise is common; sharp pain is not.') },
      { h: 'How to make it a habit', html: ul([
        'Fix one time each day — before morning tea, or before evening TV.',
        'Start small in week one: “10 minutes a day”. Increase later.',
        'Tick each day on a calendar — an unbroken chain of ticks is motivating.',
        'Exercise with a family member; children can join in and play.',
        'Stand up and move for 2–3 minutes every hour — it counts too.',
      ]) + p('The Government of India launched the <b>Fit India Movement</b> on 29 August 2019 (National Sports Day) to help people build simple fitness into daily life, and released age-appropriate fitness protocols under it in 2020. For breathing exercises see our <a href="/en/pranayam/">pranayama page</a>, and for a full-body sequence see <a href="/en/surya-namaskar/">Surya Namaskar</a>.') },
    ],
    faq: [
      ['How long should I exercise at home each day?', 'WHO’s target for adults is 150–300 minutes of moderate activity a week — about 30 minutes on 5 days — plus muscle-strengthening on 2 days. You can start with just 10–15 minutes.'],
      ['Can I build strength without equipment?', 'Yes. Squats, push-ups, glute bridges and planks use your own body weight. WHO’s muscle-strengthening advice does not require any special equipment.'],
      ['Is morning or evening better?', 'Whichever time you can keep to regularly. Consistency matters more than the clock.'],
      ['What exercise suits older adults?', 'WHO advises people over 65 to do varied balance and strength activity on at least 3 days a week — supported single-leg stands, chair stands, heel-to-toe walking. Check with your doctor first.'],
      ['How much activity do children need?', 'Children aged 5–17 need an average of 60 minutes a day of moderate-to-vigorous activity — play, running, cycling — with vigorous and bone- and muscle-strengthening activity on 3 days a week.'],
      ['What if my body aches after exercise?', 'Mild stiffness for 1–2 days after a new routine is common; do fewer repetitions next time. Sharp pain, swelling or chest pain means stop and see a doctor.'],
      ['Is exercise alone enough to lose weight?', 'Exercise is essential for health, but food has a big effect on weight too. A balanced diet together with regular activity gives better results.'],
    ],
  },
  hinglish: {
    title: 'Ghar Par Exercise Bina Saaman — 4 Hafte ka Plan (WHO) | NextGrade',
    desc: 'Bina gym, bina saaman ghar par kasrat: WHO ke hisaab se hafte mein kitne minute, umar ke hisaab se lakshya, 4 hafte ka plan aur kab rukna hai.',
    h1: '🏠 Ghar Par Exercise — Bina Saaman, 4 Hafte ka Aasaan Plan',
    card: 'WHO ke lakshya, 4 hafte ka shuruaati plan, buzurgon ke liye balance wali kasrat',
    lead: 'Kasrat ke liye gym ya mehenge saaman ki zaroorat nahi hai. Ghar ka farsh, ek deewar aur ek mazboot kursi kaafi hai. Is page par pehle samjhenge ki World Health Organization (WHO) kis umar mein kitni kasrat ki salah deta hai, phir 4 hafte ka aisa plan denge jise koi bhi shuruaat karne wala roz 20–30 minute mein kar sake.',
    sections: [
      { h: 'WHO kitni kasrat kehta hai — umar ke hisaab se', html: p('WHO ne 2020 mein physical activity aur zyada baithe rehne (sedentary behaviour) par nayi guideline jaari ki. Uska sabse bada sandesh hai — <b>thodi kasrat bhi na karne se behtar hai</b>, aur zyada karna aur behtar hai. Lakshya poore hafte ke hisaab se hota hai, yaani koi din chhoot jaaye to ghabraane ki baat nahi.') + t(['Umar', 'Hafte ka lakshya (WHO 2020)'], [
        ['5–17 saal (bachche, kishor)', 'Roz ausatan kam se kam 60 minute madhyam se tez activity, zyadatar aerobic (daudna, khelna, cycle); hafte mein kam se kam 3 din tez activity aur haddi-maanspeshi mazboot karne wale khel'],
        ['18–64 saal', 'Hafte mein 150–300 minute madhyam activity (jaise tez chalna) ya 75–150 minute tez activity (jaise daudna), ya dono ka mel; saath mein hafte mein kam se kam 2 din maanspeshi mazboot karne wali kasrat'],
        ['65 saal aur upar', 'Upar wale lakshya ke saath hafte mein kam se kam 3 din aisi mili-juli kasrat jismein balance aur taaqat par zor ho — taaki girne ka khatra ghate; jitna shareer saath de, utna sakriya rahein'],
      ]) + p('<b>Madhyam</b> ka matlab: saans tez ho jaaye, par aap baat kar sakein. <b>Tez</b> ka matlab: kuch shabdon se zyada bolna mushkil lage. WHO yeh bhi kehta hai ki lambe samay tak lagataar baithna kam karein — baithne ke samay ko kisi bhi halki halchal se badalna faaydemand hai.') },
      { h: 'Shuru karne se pehle — zaroori jaanch', html: ul([
        'Agar aapko dil ki bimari, high BP, diabetes, jodon ki purani takleef hai, haal mein koi operation hua hai ya aap pregnant hain — to nayi kasrat shuru karne se pehle doctor se pooch lein.',
        'Khaali pet ya bharpet khaane ke turant baad zordaar kasrat na karein; halka naashta karke 1–2 ghante baad theek rehta hai.',
        'Farsh phisalne wala na ho, paas mein paani rakhein, dheele par aaramdeh kapde pehnein.',
        'Har kasrat dheere aur sahi tareeke se karein — ginti badhaane se zyada zaroori hai sahi mudra (posture).',
      ]) },
      { h: 'Warm-up (5 minute) — roz sabse pehle', html: ol([
        '<b>Jagah par march</b> — 1 minute, haath bhi hilaayein.',
        '<b>Kandhe ghumaana</b> — aage 10 baar, peeche 10 baar.',
        '<b>Gardan</b> — dheere se daayein-baayein dekhein, 5-5 baar (gol-gol tez na ghumaayein).',
        '<b>Kamar ghumaana</b> — haath kamar par, 10 baar har taraf.',
        '<b>Ghutne upar</b> — baari-baari se ghutna kamar tak, 1 minute.',
        '<b>Takhne ghumaana</b> — har pair 10 baar.',
      ]) },
      { h: 'Mukhya kasratein — kaise karein', html: t(['Kasrat', 'Kaise karein', 'Aasaan roop'], [
        ['Squat (uthak-baithak jaisi)', 'Pair kandhon jitne khule, koolhe peeche le jaakar jaise kursi par baith rahe hon, phir khade hon. Ghutne panjon se bahut aage na jaayein.', 'Kursi par baithein aur uthein (chair stand)'],
        ['Wall push-up', 'Deewar se ek haath door khade hon, hatheliyan deewar par, kohni modkar chhaati deewar ki taraf, phir wapas.', 'Deewar ke aur paas khade hon'],
        ['Ghutne wala push-up', 'Ghutne zameen par, shareer seedha, chhaati neeche aur upar.', 'Wall push-up hi karein'],
        ['Glute bridge', 'Peeth ke bal letein, ghutne modein, kamar upar uthaayein, 2 second rukein, neeche.', 'Kamar thodi hi uthaayein'],
        ['Plank', 'Kohni aur panjon par shareer seedha rakhein, pet kasa hua, saans chalti rahe.', 'Ghutne zameen par rakhkar'],
        ['Step-up', 'Seedhi ki pehli paaydaan par baari-baari pair rakhkar chadhein-utrein, railing pakdein.', 'Dheemi gati'],
        ['Bird-dog', 'Ghutnon-haathon ke bal, ek haath aage aur ulta pair peeche seedha karein, badlein.', 'Sirf haath ya sirf pair'],
      ]) },
      { h: '4 hafte ka shuruaati plan', html: p('Hafte mein 3 din taaqat wali kasrat (jaise Som, Budh, Shukra) aur baaki din 20–30 minute tez chalna ya halki activity. Har kasrat ke beech 30–60 second aaraam. "2×8" ka matlab hai 8 baar ka ek set, aise 2 set.') + t(['Hafta', 'Squat / chair stand', 'Wall push-up', 'Glute bridge', 'Plank', 'Baaki din'], [
        ['1', '2×8', '2×8', '2×8', '2×15 second', '20 minute chalna'],
        ['2', '2×10', '2×10', '2×10', '2×20 second', '25 minute chalna'],
        ['3', '3×10', '3×10 (ya ghutne wala push-up 2×6)', '3×10', '3×20 second', '30 minute chalna'],
        ['4', '3×12', '3×12 (ya ghutne wala 3×6)', '3×12', '3×30 second', '30 minute, beech-beech mein tez'],
      ]) + p('Agar koi hafta bhaari lage to use dohraayein — aage badhne ki koi jaldi nahi. 4 hafte baad aap bird-dog aur step-up jod sakte hain. Aakhir mein 5 minute dheere-dheere stretch karein: jaangh ke peeche, jaangh ke aage, pindli aur kandhe — har stretch 15–20 second, bina jhatke.') },
      { h: 'Buzurgon ke liye balance aur taaqat', html: p('WHO 65 saal se upar ke logon ke liye hafte mein kam se kam 3 din balance aur taaqat wali kasrat par khaas zor deta hai, kyunki isse girne aur chot lagne ka khatra ghatta hai. Ye kasratein kisi mazboot kursi ya rasoi ke counter ko pakadkar karein:') + ul([
        '<b>Ek pair par khade hona</b> — sahaara pakadkar 10 second, phir pair badlein; dheere-dheere 30 second tak.',
        '<b>Edi-panja chalna</b> — ek seedhi line mein, aage wale pair ki edi peeche wale pair ke panje se lagaakar 10 kadam, deewar ke sahaare.',
        '<b>Chair stand</b> — bina haath lagaaye kursi se uthna-baithna, 5–10 baar.',
        '<b>Panjon par uthna</b> — kursi pakadkar ediyaan uthaayein, 10 baar.',
        '<b>Baithe-baithe pair seedha karna</b> — kursi par baithkar ek pair seedha karein, 3 second rokein, 10 baar har pair.',
      ]) + p('Chakkar aane, kamzor haddiyon (osteoporosis) ya pehle gir chuke hon to physiotherapist ki salah se karein.') },
      { h: 'Kab turant rukein', html: ul([
        'Chhaati mein dard, dabaav ya jakdan',
        'Chakkar aana, aankhon ke aage andhera ya behoshi jaisa lagna',
        'Aaraam karne par bhi saans bahut zyada phoolti rahe',
        'Dil ki dhadkan asaamaanya roop se tez ya betarteeb lage',
        'Kisi jod mein tez, chubhne wala dard',
      ]) + p('Inmein se koi bhi lakshan ho to kasrat wahin rok dein. Chhaati ka dard kuch minute mein theek na ho, ya saath mein paseena, ulti ya saans ki takleef ho, to turant <b>112</b> ya <b>108</b> (ambulance) par phone karein. Kasrat ke baad halki maanspeshi-akdan 1–2 din rehna aam hai, par tez dard aam nahi.') },
      { h: 'Aadat kaise banaayein', html: ul([
        'Roz ek hi samay tay karein — jaise subah chai se pehle ya shaam ko TV se pehle.',
        'Pehle hafte chhota lakshya rakhein: "roz 10 minute". Baad mein badhaayein.',
        'Calendar par har din ka nishaan lagaayein — lagaataar nishaan dekhkar mann karta hai silsila na toote.',
        'Parivaar ke kisi sadasya ke saath karein; bachche bhi saath mein khel sakte hain.',
        'Din bhar mein har ghante uthkar 2–3 minute chalein — yeh bhi gina jaata hai.',
      ]) + p('Bharat sarkar ne 29 August 2019 (Rashtriya Khel Diwas) ko <b>Fit India Movement</b> shuru kiya taaki log roz ki zindagi mein aasaan tareekon se fit rahein; 2020 mein iske tahat umar ke hisaab se fitness protocol bhi jaari hue. Saans ki kasrat ke liye hamara <a href="/hinglish/pranayam/">pranayam page</a> aur poore shareer ke liye <a href="/hinglish/surya-namaskar/">Surya Namaskar</a> dekhein.') },
    ],
    faq: [
      ['Ghar par roz kitni der kasrat karni chahiye?', 'WHO ke hisaab se vayaskon ke liye hafte mein 150–300 minute madhyam activity ka lakshya hai — yaani hafte mein 5 din 30 minute. Saath mein hafte mein 2 din taaqat wali kasrat. Shuruaat 10–15 minute se bhi kar sakte hain.'],
      ['Bina saaman ke maanspeshiyan mazboot ho sakti hain?', 'Haan. Squat, push-up, glute bridge aur plank mein shareer ka apna vazan hi kaam karta hai. WHO maanspeshi mazboot karne wali activity ke liye kisi khaas saaman ki shart nahi rakhta.'],
      ['Subah kasrat karein ya shaam ko?', 'Jis samay aap niyamit roop se kar sakein, wahi sabse achha hai. Lagaataar karna samay se zyada maayne rakhta hai.'],
      ['Buzurg kaun si kasrat karein?', 'WHO 65+ logon ke liye hafte mein kam se kam 3 din balance aur taaqat wali mili-juli kasrat ki salah deta hai — jaise sahaare se ek pair par khade hona, chair stand, edi-panja chalna. Pehle doctor se pooch lein.'],
      ['Bachchon ko kitni kasrat chahiye?', '5–17 saal ke bachchon ke liye roz ausatan 60 minute madhyam se tez activity — khel-kood, daudna, cycle. Hafte mein 3 din tez activity aur haddi-maanspeshi mazboot karne wale khel.'],
      ['Kasrat ke baad shareer mein dard ho to?', 'Nayi kasrat ke baad 1–2 din halki akdan aam hai; agli baar ginti thodi kam rakhein. Tez ya chubhne wala dard, soojan ya chhaati mein dard ho to kasrat band karke doctor ko dikhaayein.'],
      ['Kya vazan ghataane ke liye sirf kasrat kaafi hai?', 'Kasrat sehat ke liye zaroori hai, par vazan par khaane ka asar bhi bada hota hai. Santulit bhojan aur niyamit activity dono saath chalein to behtar nateeje aate hain.'],
    ],
  },
};

/* ───────────────────────── 2. Walking ───────────────────────── */
const WALK = {
  slug: 'walking', emoji: '🚶', updated: '2027-01-01',
  sources: [PALUCH, TL, TL21, BUF, WHO, CPCB, NCDC],
  hi: {
    title: 'रोज़ कितने क़दम चलें? वॉकिंग के फ़ायदे, 6 हफ़्ते का प्लान | NextGrade',
    desc: 'रोज़ कितने क़दम चलना काफ़ी है, तेज़ चाल का मतलब क्या है, खाने के बाद टहलना, प्रदूषण (AQI) में कब न चलें — शोध पर आधारित और 6 हफ़्ते का वॉकिंग प्लान।',
    h1: '🚶 वॉकिंग — रोज़ कितने क़दम, कितनी तेज़ और 6 हफ़्ते का प्लान',
    card: 'रोज़ कितने क़दम, तेज़ चाल की पहचान, खाने के बाद टहलना, 6 हफ़्ते का प्लान',
    lead: 'चलना सबसे आसान, सस्ती और सुरक्षित कसरत है — न सामान चाहिए, न फ़ीस। पर अक्सर सवाल उठता है: रोज़ 10,000 क़दम ज़रूरी हैं क्या? कितनी तेज़ चलें? खाने के बाद टहलना ठीक है? इस पेज पर इन सवालों के जवाब बड़े शोध और सरकारी सलाह के आधार पर दिए गए हैं, साथ में 6 हफ़्ते का आसान प्लान।',
    sections: [
      { h: 'रोज़ कितने क़दम — 10,000 का सच', html: p('"रोज़ 10,000 क़दम" का आँकड़ा बहुत मशहूर है, पर शोध कुछ और भी बताता है। 2022 में <i>द लैंसेट पब्लिक हेल्थ</i> में छपे एक बड़े विश्लेषण (15 अलग-अलग अध्ययनों के आँकड़े मिलाकर) में पाया गया कि जैसे-जैसे रोज़ के क़दम बढ़ते हैं, मौत का ख़तरा घटता है — और फिर एक सीमा के बाद फ़ायदा लगभग स्थिर हो जाता है। यह सीमा उम्र पर निर्भर थी:') + t(['उम्र', 'जहाँ तक फ़ायदा बढ़ता दिखा'], [
        ['60 साल और ऊपर', 'लगभग 6,000–8,000 क़दम रोज़'],
        ['60 साल से कम', 'लगभग 8,000–10,000 क़दम रोज़'],
      ]) + p('इसका मतलब यह नहीं कि 10,000 से कम चलना बेकार है — बल्कि उल्टा: अगर आप अभी 3,000 क़दम चलते हैं, तो 4,000–5,000 तक पहुँचना भी फ़ायदेमंद है। यह अध्ययन जुड़ाव (association) दिखाता है; इसका मतलब यह नहीं कि सिर्फ़ क़दम गिनने से कोई बीमारी ठीक हो जाएगी। WHO भी कहता है कि थोड़ी गतिविधि न करने से बेहतर है।') },
      { h: 'तेज़ चाल (brisk walk) कैसे पहचानें', html: p('WHO के हफ़्ते के 150–300 मिनट "मध्यम गतिविधि" के लक्ष्य में तेज़ चलना गिना जाता है। पर "तेज़" कितना तेज़? दो आसान तरीक़े हैं:') + ul([
        '<b>बात करने की जाँच (talk test)</b> — चलते हुए आप बात कर सकें पर गाना न गा सकें, तो गति मध्यम है। अगर कुछ शब्दों के बाद रुकना पड़े, तो गति तेज़ (vigorous) है।',
        '<b>क़दम प्रति मिनट</b> — शोध (Tudor-Locke और साथी, 2018) के अनुसार स्वस्थ वयस्कों में लगभग <b>100 क़दम प्रति मिनट</b> मध्यम तीव्रता का अच्छा अंदाज़ा है, और लगभग 130 से तेज़ तीव्रता शुरू होती है। 61–85 साल के लोगों पर हुए अध्ययन में 100, 110 और 120 क़दम प्रति मिनट क्रमशः हल्की-मध्यम से बढ़ती तीव्रता से जुड़े मिले।',
      ]) + p('जाँचने के लिए: 15 सेकंड में क़दम गिनें और 4 से गुणा करें। 25 क़दम यानी लगभग 100 क़दम प्रति मिनट। यह एक अंदाज़ा है — हर व्यक्ति में थोड़ा फ़र्क़ होता है।') },
      { h: '6 हफ़्ते का वॉकिंग प्लान', html: p('हफ़्ते में 5 दिन चलें, 2 दिन आराम या हल्की गतिविधि। हर बार पहले 5 मिनट आराम से और आख़िरी 5 मिनट धीरे चलें।') + t(['हफ़्ता', 'हर दिन', 'गति', 'हफ़्ते का कुल'], [
        ['1', '15 मिनट', 'आराम से, बात करते हुए', '75 मिनट'],
        ['2', '20 मिनट', 'बीच के 10 मिनट तेज़', '100 मिनट'],
        ['3', '25 मिनट', 'बीच के 15 मिनट तेज़', '125 मिनट'],
        ['4', '30 मिनट', 'बीच के 20 मिनट तेज़', '150 मिनट ✓ WHO का न्यूनतम लक्ष्य'],
        ['5', '35 मिनट', '2 मिनट तेज़ + 1 मिनट बहुत तेज़, दोहराएँ', '175 मिनट'],
        ['6', '40 मिनट', 'ज़्यादातर तेज़ चाल', '200 मिनट'],
      ]) + p('30 मिनट एक साथ न हो पाए तो 10-10 मिनट के तीन टुकड़ों में भी चल सकते हैं। WHO की 2020 की गाइडलाइन के अनुसार गतिविधि किसी भी अवधि की हो, गिनी जाती है। हफ़्ते में 2 दिन <a href="/sehat/ghar-par-exercise/">घर पर ताक़त वाली कसरत</a> भी जोड़ें।') },
      { h: 'खाने के बाद टहलना', html: p('भारत में "खाना खाकर सौ क़दम" की पुरानी बात है। शोध इसे कुछ हद तक सही बताता है। 2022 में <i>स्पोर्ट्स मेडिसिन</i> जर्नल में छपे एक विश्लेषण में पाया गया कि लगातार बैठे रहने के मुक़ाबले बीच-बीच में हल्का चलने से खाने के बाद ब्लड शुगर और इंसुलिन का उछाल कम हुआ — और यह असर सिर्फ़ खड़े होने से बेहतर था। इन अध्ययनों में ब्रेक 2–5 मिनट के थे।') + p('ध्यान रखें: ये छोटे, एक-दिन के प्रयोग थे जिनमें खाने के बाद की शुगर मापी गई — इनसे यह साबित नहीं होता कि टहलने से डायबिटीज़ ठीक होती है। डायबिटीज़ की दवा या इंसुलिन ले रहे हों तो व्यायाम का समय और मात्रा डॉक्टर से तय करें, ताकि शुगर बहुत कम (hypo) न हो।') },
      { h: 'जूते, समय और जगह', html: ul([
        '<b>जूते</b> — आरामदेह, नरम तले वाले, जिनमें पंजे हिल सकें। चप्पल में लंबी सैर से एड़ी और टखने पर ज़ोर पड़ता है।',
        '<b>समय</b> — सुबह या शाम, जब आप नियमित रह सकें। गर्मी में दोपहर की धूप से बचें; सर्दी में बुज़ुर्ग बहुत ठंडी सुबह की जगह धूप निकलने के बाद चलें।',
        '<b>पानी</b> — गर्मी में साथ रखें; बीच-बीच में घूँट लें।',
        '<b>जगह</b> — पार्क, छत, गली का सुरक्षित हिस्सा, या मौसम ख़राब हो तो घर के बरामदे/हॉल में चक्कर। रात में चमकीले कपड़े पहनें।',
        '<b>मुद्रा</b> — सिर सीधा, नज़र आगे, कंधे ढीले, हाथ स्वाभाविक रूप से हिलें।',
      ]) },
      { h: 'प्रदूषण (AQI) में वॉकिंग', html: p('केंद्रीय प्रदूषण नियंत्रण बोर्ड (CPCB) का वायु गुणवत्ता सूचकांक (AQI) 6 श्रेणियों में बँटा है:') + t(['AQI', 'श्रेणी', 'CPCB के अनुसार सेहत पर असर'], [
        ['0–50', 'अच्छा', 'बहुत कम असर'],
        ['51–100', 'संतोषजनक', 'संवेदनशील लोगों को हल्की साँस की तकलीफ़'],
        ['101–200', 'मध्यम', 'फेफड़े, दमा और दिल के मरीज़ों को साँस की तकलीफ़'],
        ['201–300', 'ख़राब', 'लंबे समय तक रहने पर ज़्यादातर लोगों को साँस की तकलीफ़'],
        ['301–400', 'बहुत ख़राब', 'लंबे समय तक रहने पर साँस की बीमारी'],
        ['401–500', 'गंभीर', 'स्वस्थ लोगों पर भी असर, मरीज़ों पर गंभीर असर'],
      ]) + p('स्वास्थ्य मंत्रालय की वायु प्रदूषण पर सलाह कहती है कि AQI के हिसाब से बाहर की गतिविधि का समय बदलें, और ख़राब से गंभीर AQI वाले दिनों में घर के अंदर रहें। ऐसे दिनों में घर के अंदर चक्कर लगाएँ या <a href="/sehat/ghar-par-exercise/">घर पर कसरत</a> करें। दमा, दिल या फेफड़ों की बीमारी वाले लोग AQI "मध्यम" होने पर भी सावधान रहें। अपने शहर का मौसम <a href="/mausam/">यहाँ देखें</a>।') },
      { h: 'क़दम कैसे गिनें — बिना झंझट', html: p('महँगे बैंड की ज़रूरत नहीं। ज़्यादातर स्मार्टफ़ोन के हेल्थ या फ़िटनेस ऐप में मुफ़्त स्टेप काउंटर होता है; फ़ोन जेब में रहे तो रोज़ के काम के लिए यह काफ़ी सही गिनता है। एक दिन नहीं, पूरे हफ़्ते का औसत देखें — कुछ दिन कम होंगे, और यह ठीक है।') + ul([
        '<b>अपनी शुरुआत पहचानें</b> — एक आम हफ़्ते कुछ न बदलें, बस रोज़ का औसत नोट करें। यही आपकी शुरुआत है।',
        '<b>थोड़ा-थोड़ा बढ़ाएँ</b> — दो हफ़्ते तक शुरुआत से रोज़ लगभग 1,000 क़दम ज़्यादा चलें, फिर और बढ़ाएँ। छोटे बदलाव टिकते हैं।',
        '<b>फ़ोन नहीं है?</b> मिनट गिनें — ऊपर का 6 हफ़्ते का प्लान मिनट में ही है, और WHO का हफ़्ते का लक्ष्य भी तेज़ चलने के मिनटों में है।',
        '<b>क़दम पूरे दिन से आते हैं</b> — सीढ़ियाँ, दुकान या सब्ज़ी मंडी तक पैदल, फ़ोन पर बात करते हुए टहलना, बच्चों के साथ खेलना — सब जुड़ता है।',
        '<b>बीमारी में गिनती के पीछे न भागें</b> — बुख़ार या बीमारी में आराम करें और धीरे-धीरे लौटें।',
      ]) },
      { h: 'किसे सावधानी रखनी चाहिए', html: ul([
        'दिल की बीमारी, बहुत ज़्यादा बढ़ा ब्लड प्रेशर या हाल में ऑपरेशन — शुरू करने से पहले डॉक्टर से पूछें।',
        'घुटनों या कमर में पुराना दर्द — समतल रास्ते पर छोटी सैर से शुरू करें; दर्द बढ़े तो रुकें।',
        'गर्भावस्था — आम तौर पर चलना सुरक्षित माना जाता है, फिर भी अपनी डॉक्टर की सलाह लें।',
        'चलते हुए छाती में दर्द, चक्कर या असामान्य साँस फूलना हो तो तुरंत रुकें; दर्द न जाए तो 112 या 108 पर फ़ोन करें।',
      ]) },
    ],
    faq: [
      ['क्या रोज़ 10,000 क़दम चलना ज़रूरी है?', 'नहीं। 2022 के लैंसेट पब्लिक हेल्थ विश्लेषण में 60+ लोगों में लगभग 6,000–8,000 और 60 से कम उम्र वालों में लगभग 8,000–10,000 क़दम तक फ़ायदा बढ़ता दिखा। जितना अभी चलते हैं, उससे थोड़ा ज़्यादा चलना भी फ़ायदेमंद है।'],
      ['तेज़ चलना किसे कहते हैं?', 'जब साँस तेज़ हो जाए पर आप बात कर सकें। स्वस्थ वयस्कों में लगभग 100 क़दम प्रति मिनट को मध्यम तीव्रता का अच्छा अंदाज़ा माना जाता है।'],
      ['हफ़्ते में कितना चलना चाहिए?', 'WHO वयस्कों के लिए हफ़्ते में 150–300 मिनट मध्यम गतिविधि की सलाह देता है — तेज़ चलना इसमें गिना जाता है। यानी हफ़्ते में 5 दिन 30–60 मिनट।'],
      ['खाने के बाद टहलना ठीक है?', 'हाँ, हल्की सैर ठीक है। शोध में खाने के बाद 2–5 मिनट की हल्की चाल से भी शुगर का उछाल कम दिखा। भरपेट खाने के तुरंत बाद बहुत तेज़ न चलें।'],
      ['सुबह चलें या शाम को?', 'जिस समय आप रोज़ चल सकें। प्रदूषण वाले शहरों में AQI देखकर समय चुनें; गर्मी में दोपहर से बचें।'],
      ['क्या 10-10 मिनट के टुकड़ों में चलना भी गिना जाता है?', 'हाँ। WHO की 2020 की गाइडलाइन के अनुसार किसी भी अवधि की गतिविधि गिनी जाती है।'],
      ['प्रदूषण में सुबह की सैर करनी चाहिए?', 'स्वास्थ्य मंत्रालय की सलाह है कि AQI ख़राब से गंभीर हो तो बाहर की गतिविधि टालें और घर के अंदर रहें। ऐसे दिन घर के अंदर चलें या कसरत करें।'],
    ],
  },
  en: {
    title: 'How Many Steps a Day? Walking Benefits, 6-Week Plan | NextGrade',
    desc: 'How many steps a day is enough, what brisk walking means, walking after meals, when to skip outdoor walks in poor AQI — research-based, with a 6-week plan.',
    h1: '🚶 Walking — How Many Steps, How Fast, and a 6-Week Plan',
    card: 'Steps a day, how to tell a brisk pace, walking after meals, a 6-week plan',
    lead: 'Walking is the easiest, cheapest and safest exercise — no equipment, no fees. But the same questions keep coming up: do you really need 10,000 steps? How fast should you walk? Is a walk after meals good? This page answers them from large studies and government advice, with an easy 6-week plan.',
    sections: [
      { h: 'How many steps — the truth about 10,000', html: p('“10,000 steps a day” is famous, but research tells a fuller story. A large 2022 analysis in <i>The Lancet Public Health</i>, pooling data from 15 studies, found that the risk of death fell as daily steps rose — and then levelled off beyond a point. That point depended on age:') + t(['Age', 'Where the benefit levelled off'], [
        ['60 years and over', 'About 6,000–8,000 steps a day'],
        ['Under 60', 'About 8,000–10,000 steps a day'],
      ]) + p('This doesn’t mean walking less than 10,000 is useless — quite the opposite: if you walk 3,000 steps now, reaching 4,000–5,000 is already worthwhile. The study shows an association; counting steps alone does not cure any disease. WHO too says some activity is better than none.') },
      { h: 'How to tell a brisk walk', html: p('Brisk walking counts towards WHO’s weekly 150–300 minutes of “moderate activity”. But how brisk is brisk? Two simple checks:') + ul([
        '<b>The talk test</b> — if you can talk but not sing while walking, the pace is moderate. If you must pause after a few words, it is vigorous.',
        '<b>Steps per minute</b> — research (Tudor-Locke and colleagues, 2018) found about <b>100 steps per minute</b> is a good estimate of moderate intensity in healthy adults, with vigorous intensity starting around 130. In a study of people aged 61–85, 100, 110 and 120 steps per minute matched rising levels of intensity.',
      ]) + p('To check: count your steps for 15 seconds and multiply by 4. 25 steps means about 100 steps per minute. It is an estimate — people differ a little.') },
      { h: 'The 6-week walking plan', html: p('Walk on 5 days a week and rest or stay lightly active on 2. Start and end each walk with 5 easy minutes.') + t(['Week', 'Each day', 'Pace', 'Weekly total'], [
        ['1', '15 min', 'Easy, conversational', '75 min'],
        ['2', '20 min', 'Middle 10 min brisk', '100 min'],
        ['3', '25 min', 'Middle 15 min brisk', '125 min'],
        ['4', '30 min', 'Middle 20 min brisk', '150 min ✓ WHO minimum'],
        ['5', '35 min', '2 min brisk + 1 min very brisk, repeat', '175 min'],
        ['6', '40 min', 'Mostly brisk', '200 min'],
      ]) + p('If 30 minutes in one go is hard, three 10-minute walks work too — under WHO’s 2020 guidelines activity of any length counts. Add <a href="/en/sehat/ghar-par-exercise/">home strength exercises</a> on 2 days a week.') },
      { h: 'Walking after meals', html: p('“A hundred steps after a meal” is old Indian advice, and research partly backs it. A 2022 analysis in the journal <i>Sports Medicine</i> found that breaking up sitting with light walking lowered the rise in blood sugar and insulin after meals compared with sitting — and worked better than just standing. The breaks in these studies lasted 2–5 minutes.') + p('Keep in mind: these were short, one-day trials measuring after-meal sugar — they do not prove that walking cures diabetes. If you take diabetes medicines or insulin, agree the timing and amount of exercise with your doctor so your sugar doesn’t drop too low.') },
      { h: 'Shoes, timing and place', html: ul([
        '<b>Shoes</b> — comfortable, cushioned, with room for your toes. Long walks in slippers strain heels and ankles.',
        '<b>Timing</b> — morning or evening, whenever you can be regular. Avoid midday sun in summer; in winter older people can walk after sunrise instead of in the coldest early hours.',
        '<b>Water</b> — carry some in the heat and sip along the way.',
        '<b>Place</b> — a park, the terrace, a safe stretch of lane, or rounds of the verandah or hall in bad weather. Wear bright clothes at night.',
        '<b>Posture</b> — head up, eyes ahead, shoulders relaxed, arms swinging naturally.',
      ]) },
      { h: 'Walking when air quality (AQI) is poor', html: p('The Central Pollution Control Board’s (CPCB) Air Quality Index has six categories:') + t(['AQI', 'Category', 'Health impact (CPCB)'], [
        ['0–50', 'Good', 'Minimal impact'],
        ['51–100', 'Satisfactory', 'Minor breathing discomfort to sensitive people'],
        ['101–200', 'Moderate', 'Breathing discomfort to people with lung disease, asthma and heart disease'],
        ['201–300', 'Poor', 'Breathing discomfort to most people on prolonged exposure'],
        ['301–400', 'Very poor', 'Respiratory illness on prolonged exposure'],
        ['401–500', 'Severe', 'Affects healthy people; serious impact on those with disease'],
      ]) + p('The health ministry’s advisory on air pollution says to reschedule outdoor activity according to the AQI and stay indoors on days with poor to severe AQI. On such days walk rounds indoors or do <a href="/en/sehat/ghar-par-exercise/">home exercise</a>. People with asthma, heart or lung disease should take care even at “moderate”. Check your city’s weather <a href="/en/mausam/">here</a>.') },
      { h: 'Counting steps without fuss', html: p('You don’t need an expensive band. Most smartphones have a free step counter built into the health or fitness app, and it is accurate enough for everyday use if the phone stays in your pocket. Look at your average over a whole week, not a single day — some days will be low, and that is fine.') + ul([
        '<b>Find your starting point</b> — for one normal week, don’t change anything; just note the daily average. That is your baseline.',
        '<b>Add a little at a time</b> — try about 1,000 more steps a day than your baseline for two weeks, then add again. Small steps are easier to keep.',
        '<b>No phone?</b> Count minutes instead: the 6-week plan above is written in minutes, and minutes of brisk walking are what WHO’s weekly target uses.',
        '<b>Steps come from the whole day</b> — taking the stairs, walking to the shop or vegetable market, pacing during phone calls and playing with children all add up.',
        '<b>Don’t chase numbers when unwell</b> — rest during fever or illness and return slowly.',
      ]) },
      { h: 'Who should take care', html: ul([
        'Heart disease, very high blood pressure or a recent operation — ask your doctor before starting.',
        'Long-standing knee or back pain — start with short walks on level ground; stop if pain increases.',
        'Pregnancy — walking is usually considered safe, but follow your own doctor’s advice.',
        'Chest pain, dizziness or unusual breathlessness while walking — stop at once; if the pain doesn’t go, call 112 or 108.',
      ]) },
    ],
    faq: [
      ['Do I need 10,000 steps a day?', 'No. The 2022 Lancet Public Health analysis found the benefit levelled off at about 6,000–8,000 steps for people over 60 and about 8,000–10,000 for those under 60. Walking a bit more than you do now is already useful.'],
      ['What counts as brisk walking?', 'Breathing faster but still able to talk. About 100 steps per minute is a good estimate of moderate intensity in healthy adults.'],
      ['How much should I walk in a week?', 'WHO advises adults to get 150–300 minutes of moderate activity a week, and brisk walking counts — that is 30–60 minutes on 5 days.'],
      ['Is walking after meals good?', 'Yes, a light stroll is fine. In studies even 2–5 minutes of light walking after eating reduced the rise in blood sugar. Don’t walk very fast straight after a heavy meal.'],
      ['Morning or evening walk?', 'Whichever you can do daily. In polluted cities choose the time by AQI; avoid midday heat in summer.'],
      ['Do 10-minute walks count?', 'Yes. Under WHO’s 2020 guidelines, activity of any duration counts.'],
      ['Should I walk outdoors when pollution is high?', 'The health ministry advises avoiding outdoor activity and staying indoors when AQI is poor to severe. Walk indoors or exercise at home on such days.'],
    ],
  },
  hinglish: {
    title: 'Roz Kitne Kadam Chalein? Walking ke Fayde, 6 Hafte ka Plan | NextGrade',
    desc: 'Roz kitne kadam chalna kaafi hai, tez chaal ka matlab kya hai, khaane ke baad tahalna, pollution (AQI) mein kab na chalein — research par aadhaarit, 6 hafte ka plan.',
    h1: '🚶 Walking — Roz Kitne Kadam, Kitni Tez aur 6 Hafte ka Plan',
    card: 'Roz kitne kadam, tez chaal ki pehchaan, khaane ke baad tahalna, 6 hafte ka plan',
    lead: 'Chalna sabse aasaan, sasti aur surakshit kasrat hai — na saaman chahiye, na fees. Par aksar sawaal uthta hai: roz 10,000 kadam zaroori hain kya? Kitni tez chalein? Khaane ke baad tahalna theek hai? Is page par in sawaalon ke jawaab bade research aur sarkari salah ke aadhaar par diye gaye hain, saath mein 6 hafte ka aasaan plan.',
    sections: [
      { h: 'Roz kitne kadam — 10,000 ka sach', html: p('"Roz 10,000 kadam" ka aankda bahut mashhoor hai, par research kuch aur bhi batata hai. 2022 mein <i>The Lancet Public Health</i> mein chhape ek bade vishleshan (15 alag-alag adhyayanon ke aankde milaakar) mein paaya gaya ki jaise-jaise roz ke kadam badhte hain, maut ka khatra ghatta hai — aur phir ek seema ke baad faayda lagbhag sthir ho jaata hai. Yeh seema umar par nirbhar thi:') + t(['Umar', 'Jahan tak faayda badhta dikha'], [
        ['60 saal aur upar', 'Lagbhag 6,000–8,000 kadam roz'],
        ['60 saal se kam', 'Lagbhag 8,000–10,000 kadam roz'],
      ]) + p('Iska matlab yeh nahi ki 10,000 se kam chalna bekaar hai — balki ulta: agar aap abhi 3,000 kadam chalte hain, to 4,000–5,000 tak pahunchna bhi faaydemand hai. Yeh adhyayan judaav (association) dikhata hai; iska matlab yeh nahi ki sirf kadam ginne se koi bimari theek ho jaayegi. WHO bhi kehta hai ki thodi activity na karne se behtar hai.') },
      { h: 'Tez chaal (brisk walk) kaise pehchaanein', html: p('WHO ke hafte ke 150–300 minute "madhyam activity" ke lakshya mein tez chalna gina jaata hai. Par "tez" kitna tez? Do aasaan tareeke hain:') + ul([
        '<b>Baat karne ki jaanch (talk test)</b> — chalte hue aap baat kar sakein par gaana na ga sakein, to gati madhyam hai. Agar kuch shabdon ke baad rukna pade, to gati tez (vigorous) hai.',
        '<b>Kadam prati minute</b> — research (Tudor-Locke aur saathi, 2018) ke anusaar swasth vayaskon mein lagbhag <b>100 kadam prati minute</b> madhyam teevrata ka achha andaaza hai, aur lagbhag 130 se tez teevrata shuru hoti hai. 61–85 saal ke logon par hue adhyayan mein 100, 110 aur 120 kadam prati minute badhti teevrata se jude mile.',
      ]) + p('Jaanchne ke liye: 15 second mein kadam ginein aur 4 se guna karein. 25 kadam yaani lagbhag 100 kadam prati minute. Yeh ek andaaza hai — har vyakti mein thoda farak hota hai.') },
      { h: '6 hafte ka walking plan', html: p('Hafte mein 5 din chalein, 2 din aaraam ya halki activity. Har baar pehle 5 minute aaraam se aur aakhri 5 minute dheere chalein.') + t(['Hafta', 'Har din', 'Gati', 'Hafte ka kul'], [
        ['1', '15 minute', 'Aaraam se, baat karte hue', '75 minute'],
        ['2', '20 minute', 'Beech ke 10 minute tez', '100 minute'],
        ['3', '25 minute', 'Beech ke 15 minute tez', '125 minute'],
        ['4', '30 minute', 'Beech ke 20 minute tez', '150 minute ✓ WHO ka nyuntam lakshya'],
        ['5', '35 minute', '2 minute tez + 1 minute bahut tez, dohraayein', '175 minute'],
        ['6', '40 minute', 'Zyadatar tez chaal', '200 minute'],
      ]) + p('30 minute ek saath na ho paaye to 10-10 minute ke teen tukdon mein bhi chal sakte hain. WHO ki 2020 ki guideline ke anusaar activity kisi bhi avadhi ki ho, gini jaati hai. Hafte mein 2 din <a href="/hinglish/sehat/ghar-par-exercise/">ghar par taaqat wali kasrat</a> bhi jodein.') },
      { h: 'Khaane ke baad tahalna', html: p('Bharat mein "khaana khaakar sau kadam" ki purani baat hai. Research ise kuch had tak sahi batata hai. 2022 mein <i>Sports Medicine</i> journal mein chhape ek vishleshan mein paaya gaya ki lagaataar baithe rehne ke muqaable beech-beech mein halka chalne se khaane ke baad blood sugar aur insulin ka uchhaal kam hua — aur yeh asar sirf khade hone se behtar tha. In adhyayanon mein break 2–5 minute ke the.') + p('Dhyaan rakhein: ye chhote, ek-din ke prayog the jinmein khaane ke baad ki sugar maapi gayi — inse yeh saabit nahi hota ki tahalne se diabetes theek hoti hai. Diabetes ki dawa ya insulin le rahe hon to exercise ka samay aur maatra doctor se tay karein, taaki sugar bahut kam (hypo) na ho.') },
      { h: 'Joote, samay aur jagah', html: ul([
        '<b>Joote</b> — aaraamdeh, naram tale wale, jinmein panje hil sakein. Chappal mein lambi sair se edi aur takhne par zor padta hai.',
        '<b>Samay</b> — subah ya shaam, jab aap niyamit reh sakein. Garmi mein dopahar ki dhoop se bachein; sardi mein buzurg bahut thandi subah ki jagah dhoop nikalne ke baad chalein.',
        '<b>Paani</b> — garmi mein saath rakhein; beech-beech mein ghoont lein.',
        '<b>Jagah</b> — park, chhat, gali ka surakshit hissa, ya mausam kharaab ho to ghar ke baramde/hall mein chakkar. Raat mein chamkeele kapde pehnein.',
        '<b>Mudra</b> — sir seedha, nazar aage, kandhe dheele, haath swaabhaavik roop se hilein.',
      ]) },
      { h: 'Pollution (AQI) mein walking', html: p('Kendriya Pradooshan Niyantran Board (CPCB) ka Air Quality Index (AQI) 6 shreniyon mein banta hai:') + t(['AQI', 'Shreni', 'CPCB ke anusaar sehat par asar'], [
        ['0–50', 'Achha (Good)', 'Bahut kam asar'],
        ['51–100', 'Santoshjanak', 'Samvedansheel logon ko halki saans ki takleef'],
        ['101–200', 'Madhyam', 'Phephde, dama aur dil ke mareezon ko saans ki takleef'],
        ['201–300', 'Kharaab (Poor)', 'Lambe samay tak rehne par zyadatar logon ko saans ki takleef'],
        ['301–400', 'Bahut kharaab', 'Lambe samay tak rehne par saans ki bimari'],
        ['401–500', 'Gambhir (Severe)', 'Swasth logon par bhi asar, mareezon par gambhir asar'],
      ]) + p('Swasthya mantralaya ki vaayu pradooshan par salah kehti hai ki AQI ke hisaab se baahar ki activity ka samay badlein, aur kharaab se gambhir AQI wale dinon mein ghar ke andar rahein. Aise dinon mein ghar ke andar chakkar lagaayein ya <a href="/hinglish/sehat/ghar-par-exercise/">ghar par kasrat</a> karein. Dama, dil ya phephdon ki bimari wale log AQI "madhyam" hone par bhi saavdhaan rahein. Apne shehar ka mausam <a href="/hinglish/mausam/">yahan dekhein</a>.') },
      { h: 'Kadam kaise ginein — bina jhanjhat', html: p('Mehenge band ki zaroorat nahi. Zyadatar smartphone ke health ya fitness app mein free step counter hota hai; phone jeb mein rahe to roz ke kaam ke liye yeh kaafi sahi ginta hai. Ek din nahi, poore hafte ka ausat dekhein — kuch din kam honge, aur yeh theek hai.') + ul([
        '<b>Apni shuruaat pehchaanein</b> — ek aam hafte kuch na badlein, bas roz ka ausat note karein. Yahi aapki shuruaat hai.',
        '<b>Thoda-thoda badhaayein</b> — do hafte tak shuruaat se roz lagbhag 1,000 kadam zyada chalein, phir aur badhaayein. Chhote badlaav tikte hain.',
        '<b>Phone nahi hai?</b> Minute ginein — upar ka 6 hafte ka plan minute mein hi hai, aur WHO ka hafte ka lakshya bhi tez chalne ke minuton mein hai.',
        '<b>Kadam poore din se aate hain</b> — seedhiyan, dukaan ya sabzi mandi tak paidal, phone par baat karte hue tahalna, bachchon ke saath khelna — sab judta hai.',
        '<b>Bimari mein ginti ke peeche na bhaagein</b> — bukhaar ya bimari mein aaraam karein aur dheere-dheere lautein.',
      ]) },
      { h: 'Kise saavdhaani rakhni chahiye', html: ul([
        'Dil ki bimari, bahut zyada badha BP ya haal mein operation — shuru karne se pehle doctor se poochein.',
        'Ghutnon ya kamar mein purana dard — samtal raaste par chhoti sair se shuru karein; dard badhe to rukein.',
        'Pregnancy — aam taur par chalna surakshit maana jaata hai, phir bhi apni doctor ki salah lein.',
        'Chalte hue chhaati mein dard, chakkar ya asaamaanya saans phoolna ho to turant rukein; dard na jaaye to 112 ya 108 par phone karein.',
      ]) },
    ],
    faq: [
      ['Kya roz 10,000 kadam chalna zaroori hai?', 'Nahi. 2022 ke Lancet Public Health vishleshan mein 60+ logon mein lagbhag 6,000–8,000 aur 60 se kam umar walon mein lagbhag 8,000–10,000 kadam tak faayda badhta dikha. Jitna abhi chalte hain, usse thoda zyada chalna bhi faaydemand hai.'],
      ['Tez chalna kise kehte hain?', 'Jab saans tez ho jaaye par aap baat kar sakein. Swasth vayaskon mein lagbhag 100 kadam prati minute ko madhyam teevrata ka achha andaaza maana jaata hai.'],
      ['Hafte mein kitna chalna chahiye?', 'WHO vayaskon ke liye hafte mein 150–300 minute madhyam activity ki salah deta hai — tez chalna ismein gina jaata hai. Yaani hafte mein 5 din 30–60 minute.'],
      ['Khaane ke baad tahalna theek hai?', 'Haan, halki sair theek hai. Research mein khaane ke baad 2–5 minute ki halki chaal se bhi sugar ka uchhaal kam dikha. Bharpet khaane ke turant baad bahut tez na chalein.'],
      ['Subah chalein ya shaam ko?', 'Jis samay aap roz chal sakein. Pollution wale shehron mein AQI dekhkar samay chunein; garmi mein dopahar se bachein.'],
      ['Kya 10-10 minute ke tukdon mein chalna bhi gina jaata hai?', 'Haan. WHO ki 2020 ki guideline ke anusaar kisi bhi avadhi ki activity gini jaati hai.'],
      ['Pollution mein subah ki sair karni chahiye?', 'Swasthya mantralaya ki salah hai ki AQI kharaab se gambhir ho to baahar ki activity taalein aur ghar ke andar rahein. Aise din ghar ke andar chalein ya kasrat karein.'],
    ],
  },
};

export const PAGES = [HOME, WALK];
