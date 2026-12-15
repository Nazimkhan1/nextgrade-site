/**
 * Board exam 2027 study timetable guide — /board-exam/study-timetable/ (hi + en). 15 Dec 2026 (user: AdSense-quality original guide).
 * Our own words: three ready timetables, a 60-day plan in phases, subject-wise study technique, papers / recall / habits, FAQ.
 * Exam dates used here come only from src/up-board.mjs (UP 5–24 Feb, first shift 8:30), src/bihar-board.mjs (Inter 1–12 Feb,
 * Matric 17–26 Feb, shift 1 9:30) and src/board-exam.mjs (CBSE from 16 Feb, 10:30). Official links checked with curl on 15 Dec 2026:
 * cbseacademic.nic.in sample papers 2026-27 (X, XII), cbse.gov.in, upmsp.edu.in model papers + question bank. No helpline number
 * (not verified on an official CBSE page), no medical claims.
 */
export const STUDY_CHECKED = '15 Dec 2026';
const L_SQP10 = 'https://cbseacademic.nic.in/sqp_classx_2026-27.html';
const L_SQP12 = 'https://cbseacademic.nic.in/sqp_classxii_2026-27.html';
const L_CBSE = 'https://www.cbse.gov.in/';
const L_UPMP = 'https://upmsp.edu.in/Board_ModelPaper.aspx';
const L_UPQB = 'https://upmsp.edu.in/Board_QuestionBank.aspx';
// [label hi, label en, first paper (IST), board page]
const CDS = [
  ['बिहार बोर्ड इंटर', 'Bihar Board Inter', '2027-02-01T09:30', '/board-exam/bihar-board-2027/'],
  ['UP बोर्ड (10 और 12)', 'UP Board (10 and 12)', '2027-02-05T08:30', '/board-exam/up-board-2027/'],
  ['CBSE (10 और 12)', 'CBSE (10 and 12)', '2027-02-16T10:30', '/board-exam/'],
  ['बिहार बोर्ड मैट्रिक', 'Bihar Board Matric', '2027-02-17T09:30', '/board-exam/bihar-board-2027/'],
];

const TX = {
  hi: {
    nav: 'पढ़ाई का टाइम टेबल', t: 'बोर्ड परीक्षा 2027 के लिए पढ़ाई का टाइम टेबल — रोज़ का शेड्यूल, 60 दिन का प्लान | NextGrade',
    d: 'बोर्ड परीक्षा 2027 (कक्षा 10 और 12) के लिए रोज़ का टाइम टेबल: स्कूल वाले दिन, छुट्टी और आख़िरी 10 दिन के तैयार शेड्यूल, 60 दिन का प्लान, विषयवार टिप्स।',
    h1: '🗓️ बोर्ड परीक्षा 2027 के लिए पढ़ाई का टाइम टेबल — आख़िरी 45/60 दिन का रोज़ का प्लान',
    checked: `आख़िरी बार जाँचा: ${STUDY_CHECKED} · NextGrade टीम`,
    ans: 'अच्छा टाइम टेबल वह है जिसे आप रोज़ निभा सकें। उसमें दिन के सबसे ताज़ा घंटे सबसे कठिन विषय को मिलते हैं, हर 45–50 मिनट के बाद 10 मिनट का ब्रेक होता है, रोज़ कम से कम एक घंटा पुराना पढ़ा हुआ दोहराने के लिए रखा जाता है, हफ़्ते में कम से कम एक पूरा पेपर घड़ी लगाकर लिखा जाता है, और रात को 7–8 घंटे की नींद पक्की रहती है। 10–12 घंटे लगातार पढ़ने वाला टाइम टेबल दो दिन चलता है; 6–8 घंटे का साफ़-सुथरा टाइम टेबल 60 दिन चलता है — और वही नंबर लाता है।',
    cdH: 'आपकी परीक्षा कितने दिन दूर है', left: 'दिन बाक़ी',
    datesP: [
      'पहले अपनी तारीख़ देखें, क्योंकि हर बोर्ड का कैलेंडर अलग है। बिहार बोर्ड की इंटर परीक्षा 1 फ़रवरी 2027 से और मैट्रिक 17 फ़रवरी 2027 से है। UP बोर्ड की हाईस्कूल और इंटरमीडिएट परीक्षाएँ 5 से 24 फ़रवरी 2027 तक हैं। CBSE की कक्षा 10 और 12 की मुख्य परीक्षाएँ 16 फ़रवरी 2027 से शुरू होती हैं। यानी किसी के पास दिसंबर के बीच से लगभग 45 दिन हैं और किसी के पास 60 से ज़्यादा।',
      'नीचे दिए गए टाइम टेबल किसी एक बोर्ड के लिए नहीं, हर उस छात्र के लिए हैं जिसकी परीक्षा अगले दो महीने में है। अपनी तारीख़ के हिसाब से 60 दिन वाले प्लान के चरण छोटे या बड़े कर लें — यह कैसे करें, वह भी नीचे लिखा है।',
    ],
    print: '🖨️ यह पेज प्रिंट करें',
    cols: ['समय', 'क्या करें'],
    t1H: '1. स्कूल वाले दिनों का टाइम टेबल (लगभग 5 घंटे पढ़ाई)',
    t1L: 'जब स्कूल, कोचिंग या प्रैक्टिकल चल रहे हों, तब पढ़ाई के घंटे कम होते हैं। इसलिए हर घंटे का काम पहले से तय रखें, ताकि बैठते ही सोचना न पड़े कि क्या पढ़ें।',
    t1: [
      ['5:30 – 6:00', 'उठें, पानी पिएँ, थोड़ा टहलें या स्ट्रेचिंग करें'],
      ['6:00 – 7:00', 'कठिन विषय (जैसे गणित / भौतिकी / अकाउंटेंसी) — सवाल हल करें, सिर्फ़ पढ़ें नहीं'],
      ['7:00 – 7:20', 'नाश्ता, स्कूल की तैयारी'],
      ['7:30 – 2:00', 'स्कूल — क्लास में जो पढ़ाया जाए उसकी छोटी नोट्स बनाएँ'],
      ['2:00 – 3:30', 'खाना और आराम (20–30 मिनट की झपकी ठीक है, ज़्यादा नहीं)'],
      ['3:30 – 4:30', 'स्कूल का होमवर्क या प्रैक्टिकल फ़ाइल'],
      ['4:30 – 5:15', 'बाहर खेलें, साइकिल चलाएँ या टहलें — स्क्रीन नहीं'],
      ['5:15 – 6:45', 'दूसरा मुख्य विषय (विज्ञान / सामाजिक विज्ञान / स्ट्रीम का विषय) — 45 मिनट पढ़ें, 10 मिनट ब्रेक, 35 मिनट सवाल'],
      ['6:45 – 7:15', 'ब्रेक, घरवालों के साथ समय'],
      ['7:15 – 8:15', 'भाषा का विषय (हिंदी / अंग्रेज़ी) — एक उत्तर या पत्र घड़ी लगाकर लिखें'],
      ['8:15 – 9:00', 'रात का खाना'],
      ['9:00 – 9:45', 'आज का रिवीज़न — बिना किताब देखे जो याद है लिखें, फिर किताब से मिलाएँ'],
      ['9:45 – 10:00', 'कल का काम एक पर्ची पर लिखें, बैग तैयार करें, फ़ोन दूसरे कमरे में'],
      ['10:00 – 5:30', 'नींद (7½ घंटे)'],
    ],
    t2H: '2. छुट्टी / स्टडी लीव वाले दिनों का टाइम टेबल (लगभग 8 घंटे पढ़ाई)',
    t2L: 'जनवरी में स्कूल बंद होने या प्रिपरेशन लीव मिलने पर पूरा दिन आपका है। इसे तीन बड़े हिस्सों में बाँटें — सुबह कठिन विषय, दोपहर याद करने वाला विषय, शाम को पेपर या रिवीज़न।',
    t2: [
      ['6:00 – 6:30', 'उठें, ताज़ा हवा, हल्का व्यायाम'],
      ['6:30 – 8:30', 'सत्र 1: सबसे कठिन विषय — दो हिस्से (50 मिनट + 10 मिनट ब्रेक + 50 मिनट)'],
      ['8:30 – 9:15', 'नहाना, नाश्ता'],
      ['9:15 – 11:15', 'सत्र 2: दूसरा विषय — नया अध्याय या कमज़ोर टॉपिक'],
      ['11:15 – 11:45', 'ब्रेक — थोड़ा चलें, फल खाएँ'],
      ['11:45 – 1:15', 'सत्र 3: याद करने वाला विषय (इतिहास, जीव विज्ञान, बिज़नेस स्टडीज़) — पढ़ें, फिर बोलकर दोहराएँ'],
      ['1:15 – 2:45', 'खाना और आराम'],
      ['2:45 – 3:45', 'सत्र 4: भाषा — व्याकरण, पत्र, निबंध या गद्यांश'],
      ['3:45 – 4:00', 'ब्रेक'],
      ['4:00 – 5:00', 'सत्र 5: सवालों की प्रैक्टिस (गणित / न्यूमेरिकल / अकाउंट्स)'],
      ['5:00 – 6:00', 'खेल, टहलना, दोस्तों से मिलना'],
      ['6:00 – 7:30', 'हफ़्ते में 2–3 दिन: पूरा सैंपल पेपर घड़ी लगाकर (3 घंटे का हो तो 6:00–9:00 और रात का खाना बाद में)। बाक़ी दिन: पिछले हफ़्ते का रिवीज़न'],
      ['7:30 – 8:30', 'रात का खाना, परिवार'],
      ['8:30 – 9:30', 'आज का रिवीज़न और गलतियों वाली कॉपी में नई गलतियाँ लिखना'],
      ['9:30 – 10:00', 'हल्का पढ़ना (फ़ॉर्मूला शीट / नोट्स), कल की सूची'],
      ['10:00 – 6:00', 'नींद (8 घंटे)'],
    ],
    t3H: '3. परीक्षा से पहले के आख़िरी 10 दिन का टाइम टेबल',
    t3L: 'आख़िरी 10 दिन में नया अध्याय शुरू न करें। अब काम है — जो पढ़ा है उसे पक्का करना, पेपर लिखने की रफ़्तार बनाना और शरीर को परीक्षा के समय के हिसाब से ढालना। अगर आपका पेपर सुबह है तो इन दिनों सुबह के उसी समय पर पूरा पेपर लिखें।',
    t3: [
      ['6:00 – 6:30', 'उठें — परीक्षा के दिन भी इसी समय उठना है'],
      ['6:30 – 7:30', 'फ़ॉर्मूले, परिभाषाएँ, तारीख़ें, नक्शे — अपनी एक-पन्ने वाली नोट्स से'],
      ['7:30 – 8:30', 'नहाना, नाश्ता, पेपर वाले कपड़े और सामान की आदत'],
      ['8:30 – 11:45', 'पूरा पेपर, असली परीक्षा के समय पर (UP बोर्ड की पहली पाली 8:30, बिहार बोर्ड की 9:30, CBSE 10:30 से — अपने हिसाब से शुरू करें)'],
      ['11:45 – 12:30', 'ब्रेक, खाना'],
      ['12:30 – 2:00', 'आज के पेपर की जाँच — मार्किंग स्कीम से मिलाएँ, हर गलती कॉपी में'],
      ['2:00 – 3:00', 'आराम'],
      ['3:00 – 5:00', 'उन अध्यायों का रिवीज़न जिनमें आज गलती हुई'],
      ['5:00 – 6:00', 'टहलना या खेल'],
      ['6:00 – 7:30', 'अगले पेपर वाले विषय की नोट्स और पिछले साल के छोटे सवाल'],
      ['7:30 – 8:30', 'रात का खाना'],
      ['8:30 – 9:30', 'गलतियों वाली कॉपी पढ़ें, कल की सूची बनाएँ'],
      ['9:30 – 10:00', 'फ़ोन बंद, सोने की तैयारी'],
      ['10:00 – 6:00', 'नींद — परीक्षा से पहली रात भी पूरी नींद'],
    ],
    t3N: 'दो पेपरों के बीच छुट्टी हो तो: पहले दिन पूरे विषय का रिवीज़न, बीच के दिनों में एक-दो पूरे पेपर, और पेपर से एक दिन पहले सिर्फ़ नोट्स और गलतियों वाली कॉपी। पेपर से पहली रात नया कुछ न पढ़ें।',
    planH: '60 दिन का प्लान — चार चरण',
    planL: 'अगर परीक्षा में लगभग 60 दिन हैं तो दिनों को चार हिस्सों में बाँटें। हर चरण का एक ही लक्ष्य है — इससे हर हफ़्ते पता रहता है कि आप सही रास्ते पर हैं या नहीं।',
    planCols: ['चरण', 'दिन', 'क्या करना है'],
    plan: [
      ['सिलेबस पूरा करना', '1 – 20', 'जो अध्याय बिल्कुल नहीं पढ़े या आधे पढ़े हैं, उनकी सूची बनाएँ और रोज़ 1–2 पूरे करें। हर अध्याय के बाद उसकी एक पन्ने की नोट्स। पढ़ने के साथ ही अध्याय के आख़िर के सवाल और पिछले साल के उसी अध्याय वाले सवाल हल करें।'],
      ['रिवीज़न 1', '21 – 35', 'हर विषय को पूरा एक बार दोहराएँ — इस बार किताब से नहीं, अपनी नोट्स से। जो हिस्सा याद नहीं आ रहा, उस पर निशान लगाएँ और उसी दिन किताब से दोबारा पढ़ें। गणित / अकाउंट्स / न्यूमेरिकल रोज़ चलते रहें।'],
      ['सैंपल पेपर', '36 – 50', 'हर विषय के कम से कम 3 पूरे पेपर घड़ी लगाकर — बोर्ड का सैंपल पेपर, पिछले 2–3 साल के असली पेपर। हर पेपर के बाद जाँच, और गलती वाले टॉपिक अगले दिन फिर से।'],
      ['आख़िरी रिवीज़न', '51 – 60', 'सिर्फ़ नोट्स, फ़ॉर्मूला शीट, गलतियों वाली कॉपी और हल्का पेपर अभ्यास। नया कुछ नहीं। नींद और खाना नियमित।'],
    ],
    adjH: 'अपनी तारीख़ के हिसाब से प्लान कैसे बदलें',
    adj: [
      'सिर्फ़ 45 दिन हैं (जैसे बिहार बोर्ड इंटर या UP बोर्ड वालों के लिए दिसंबर के बीच से): चरण इस तरह करें — सिलेबस 1–12, रिवीज़न 13–25, पेपर 26–38, आख़िरी रिवीज़न 39–45। सिलेबस वाले चरण में हर अध्याय पर उतना ही समय दें जितने उसके नंबर हैं।',
      '60 से ज़्यादा दिन हैं (जैसे CBSE कक्षा 12 या बिहार मैट्रिक के लिए): बचे हुए दिन रिवीज़न 1 में जोड़ें, या दूसरा पूरा रिवीज़न रखें। सैंपल पेपर वाला चरण 15 दिन से छोटा न करें।',
      'पेपर 3 हफ़्तों तक फैले हों (CBSE कक्षा 12 की परीक्षाएँ अप्रैल तक चलती हैं): पहले 3–4 पेपरों की तैयारी पूरी करके जाएँ। बाद वाले विषयों का रिवीज़न परीक्षाओं के बीच की छुट्टियों में होगा, इसलिए उनकी नोट्स पहले से तैयार रखें।',
      'प्रैक्टिकल जनवरी में हैं: उन हफ़्तों में स्कूल वाला टाइम टेबल चलाएँ और प्रैक्टिकल फ़ाइल पहले ही पूरी कर लें, ताकि थ्योरी की पढ़ाई न रुके।',
      'पीछे छूट गए हों: घबराएँ नहीं। बचे दिनों को गिनें, अध्यायों को नंबर के हिसाब से छाँटें और कम नंबर वाले, बहुत लंबे अध्याय को सबसे आख़िर में रखें। पूरा सिलेबस आधा-अधूरा पढ़ने से अच्छा है 80% पक्का पढ़ना।',
    ],
    s10H: 'कक्षा 10 — विषयवार पढ़ने का तरीक़ा',
    s10: [
      ['गणित', 'रोज़ पढ़ें, भले ही 45 मिनट। हर अध्याय के सवालों को तीन ढेर में बाँटें — आते हैं, आधे आते हैं, नहीं आते। सिर्फ़ बीच वाले और आख़िरी ढेर दोहराएँ। स्टेप साफ़ लिखें, क्योंकि बोर्ड में स्टेप के भी नंबर मिलते हैं।'],
      ['विज्ञान', 'भौतिकी, रसायन और जीव विज्ञान को अलग-अलग दिन न रखें — रोज़ थोड़ा-थोड़ा। चित्र (आँख, हृदय, विद्युत परिपथ जैसे) बार-बार बनाकर लेबल लगाएँ। रासायनिक समीकरण एक अलग पन्ने पर लिखकर रोज़ एक बार पढ़ें।'],
      ['सामाजिक विज्ञान', 'हर अध्याय के लिए 5–6 मुख्य बिंदु और ज़रूरी तारीख़ें एक कार्ड पर। नक्शे का अभ्यास हफ़्ते में दो बार, ख़ाली नक्शे पर। लंबे उत्तर बिंदुओं में लिखें, हर बिंदु की पहली पंक्ति में मुख्य बात।'],
      ['हिंदी', 'गद्य-पद्य के पाठ का सार अपने शब्दों में लिखें। व्याकरण के हर टॉपिक के 10–10 वाक्य रोज़। पत्र और निबंध का ढाँचा याद रखें और हफ़्ते में दो बार घड़ी लगाकर लिखें।'],
      ['अंग्रेज़ी', 'रोज़ एक अनदेखा गद्यांश (unseen passage) हल करें। लेटर और राइटिंग के फ़ॉर्मेट एक पन्ने पर। पाठों के पात्र और मुख्य घटनाएँ अपने शब्दों में बोलकर दोहराएँ।'],
    ],
    s12H: 'कक्षा 12 — स्ट्रीम के हिसाब से',
    s12: [
      ['विज्ञान (PCM / PCB)', 'भौतिकी में व्युत्पत्ति (derivations) को सिर्फ़ पढ़ें नहीं, बिना देखे लिखें। रसायन में भौतिक रसायन के सवाल, कार्बनिक की अभिक्रियाएँ और अकार्बनिक के तथ्य — तीनों रोज़ थोड़े-थोड़े। गणित या जीव विज्ञान को सुबह का सबसे अच्छा समय दें।'],
      ['वाणिज्य (कॉमर्स)', 'अकाउंटेंसी में पूरे सवाल पूरे फ़ॉर्मेट के साथ हल करें — जर्नल, लेजर, बैलेंस शीट। बिज़नेस स्टडीज़ में परिभाषाएँ और बिंदु कार्ड पर। अर्थशास्त्र में ग्राफ़ और न्यूमेरिकल हर हफ़्ते।'],
      ['कला (आर्ट्स)', 'इतिहास, राजनीति विज्ञान, भूगोल में लंबे उत्तर ज़्यादा होते हैं — इसलिए लिखने की रफ़्तार सबसे ज़रूरी है। हर दिन कम से कम दो लंबे उत्तर घड़ी लगाकर लिखें। भूगोल के नक्शे और इतिहास की घटनाओं की समय-रेखा अलग पन्ने पर।'],
      ['भाषाएँ (सभी स्ट्रीम)', 'हिंदी और अंग्रेज़ी को आख़िरी हफ़्ते के लिए न छोड़ें। हफ़्ते में दो बार लेखन वाला हिस्सा (पत्र, लेख, रिपोर्ट) घड़ी लगाकर लिखें — ये नंबर सबसे आसानी से बढ़ते हैं।'],
    ],
    papH: 'पिछले साल के पेपर और बोर्ड के सैंपल पेपर कैसे इस्तेमाल करें',
    pap: [
      'पहले सिर्फ़ पढ़ें: पिछले 3–5 साल के पेपर एक बार ध्यान से देखें — कौन-से अध्याय से कितने नंबर के सवाल आते हैं, कितने छोटे और कितने लंबे। इससे पढ़ाई का ध्यान सही जगह जाता है।',
      'फिर लिखें, घड़ी के साथ: पूरा पेपर असली समय में, एक ही बार में, बिना किताब और बिना फ़ोन के। बीच में उठें नहीं।',
      'फिर ख़ुद जाँचें: बोर्ड की मार्किंग स्कीम से मिलाकर नंबर दें। सिर्फ़ यह न देखें कि उत्तर सही है — यह भी देखें कि ज़रूरी शब्द, स्टेप और चित्र हैं या नहीं।',
      'गलतियों वाली कॉपी: हर गलती को एक लाइन में लिखें — "क्या गलत हुआ, सही क्या है"। आख़िरी 10 दिन यही कॉपी सबसे काम की होती है।',
    ],
    links: [
      ['CBSE कक्षा 10 सैंपल पेपर और मार्किंग स्कीम 2026-27', L_SQP10],
      ['CBSE कक्षा 12 सैंपल पेपर और मार्किंग स्कीम 2026-27', L_SQP12],
      ['CBSE की ऑफ़िशियल वेबसाइट (सूचनाएँ, डेट शीट)', L_CBSE],
      ['UP बोर्ड (माध्यमिक शिक्षा परिषद) के मॉडल पेपर', L_UPMP],
      ['UP बोर्ड का प्रश्न बैंक', L_UPQB],
    ],
    linksL: 'ऑफ़िशियल पेज (हमने 15 दिसंबर 2026 को खोलकर देखे):',
    recH: 'याद रखने के तीन तरीक़े जो सच में काम करते हैं',
    rec: [
      'ख़ुद से पूछें (active recall): अध्याय पढ़ने के बाद किताब बंद करें और जो याद है वह एक ख़ाली पन्ने पर लिखें या बोलें। फिर किताब खोलकर मिलाएँ। दोबारा पढ़ने से ज़्यादा फ़ायदा याद करने की कोशिश से होता है।',
      'अंतराल पर दोहराना (spaced revision): जो आज पढ़ा, उसे कल, फिर 3 दिन बाद, फिर एक हफ़्ते बाद 10–10 मिनट दोहराएँ। टाइम टेबल में रोज़ का "रिवीज़न" वाला घंटा इसी के लिए है।',
      'घड़ी के साथ लिखना: बोर्ड परीक्षा में सब आने के बावजूद पेपर छूट जाता है अगर लिखने की रफ़्तार न हो। हर हफ़्ते पूरे पेपर लिखें और देखें कि कौन-सा हिस्सा सबसे ज़्यादा समय खाता है।',
    ],
    habH: 'फ़ोन, नींद, खाना और व्यायाम',
    hab: [
      'फ़ोन: पढ़ते समय फ़ोन दूसरे कमरे में या घरवालों के पास रखें। अगर ऑनलाइन क्लास या वीडियो चाहिए, तो वही एक ऐप खोलें और नोटिफ़िकेशन बंद रखें। सोशल मीडिया के लिए दिन में एक तय समय रखें — शाम के ब्रेक में 20 मिनट।',
      'नींद: रोज़ 7–8 घंटे और रोज़ लगभग एक ही समय पर सोना-उठना। रात भर जागकर पढ़ा हुआ अगले दिन ठीक से याद नहीं रहता, और परीक्षा हॉल में नींद आती है।',
      'खाना: समय पर घर का सादा खाना, पानी पीते रहें। पढ़ते-पढ़ते बार-बार चाय-कॉफ़ी या पैकेट वाले स्नैक्स की आदत न डालें; फल, भुने चने या मूँगफली अच्छे विकल्प हैं।',
      'व्यायाम: रोज़ 20–30 मिनट बाहर चलना, खेलना या साइकिल। इससे बैठे-बैठे की थकान उतरती है और रात को नींद अच्छी आती है।',
    ],
    strH: 'तनाव हो तो क्या करें',
    str: [
      'थोड़ी घबराहट सामान्य है — यह दिखाती है कि आपको परीक्षा की परवाह है। उसे काम में बदलें: अगले एक घंटे में क्या करना है, बस इतना सोचें।',
      'मन भारी लगे तो माता-पिता, बड़े भाई-बहन, किसी शिक्षक या दोस्त से बात करें। मन की बात कह देने से हल्कापन आता है, और अक्सर वे आपकी मदद का रास्ता भी जानते हैं।',
      'दूसरों से तुलना न करें। किसी ने कितने घंटे पढ़ा, यह उसका टाइम टेबल है — आपका नहीं। अपनी कल की स्थिति से आज की तुलना करें।',
      'अगर घबराहट, नींद न आना या उदासी कई दिन तक बनी रहे, तो घर के बड़ों को ज़रूर बताएँ ताकि वे स्कूल के काउंसलर या डॉक्टर से बात करवा सकें। मदद माँगना कमज़ोरी नहीं है।',
      'माता-पिता के लिए: बच्चे के टाइम टेबल में खाने और नींद का समय पक्का रखने में मदद करें, रोज़ के नंबरों पर नहीं, रोज़ की मेहनत पर बात करें।',
    ],
    faqH: 'अक्सर पूछे जाने वाले सवाल',
    faq: [
      ['बोर्ड परीक्षा के लिए रोज़ कितने घंटे पढ़ना चाहिए?', 'स्कूल वाले दिनों में 4–5 घंटे और छुट्टी के दिनों में 7–8 घंटे ध्यान से पढ़ना काफ़ी है। घंटों से ज़्यादा ज़रूरी है कि हर घंटे का काम तय हो और रोज़ रिवीज़न हो। 10–12 घंटे लगातार पढ़ने से थकान बढ़ती है और नींद कम होती है, जिसका असर याददाश्त पर पड़ता है।'],
      ['सुबह पढ़ें या रात को?', 'जिस समय आपका दिमाग़ सबसे ताज़ा हो, उस समय सबसे कठिन विषय पढ़ें — ज़्यादातर छात्रों के लिए यह सुबह होता है। रात देर तक जागने की आदत हो तो धीरे-धीरे सोने का समय पहले करें, क्योंकि बोर्ड के पेपर सुबह होते हैं और परीक्षा के समय दिमाग़ को जागा हुआ रहना चाहिए।'],
      ['रिवीज़न कितनी बार करना चाहिए?', 'हर अध्याय को परीक्षा से पहले कम से कम तीन बार दोहराएँ: पढ़ने के अगले दिन छोटा रिवीज़न, 60 दिन वाले प्लान के रिवीज़न 1 में पूरा, और आख़िरी 10 दिन में नोट्स से। कठिन अध्याय चार-पाँच बार।'],
      ['कितने सैंपल पेपर हल करने चाहिए?', 'हर विषय के कम से कम 3 पूरे पेपर घड़ी लगाकर — बोर्ड का ऑफ़िशियल सैंपल पेपर और पिछले 2–3 साल के असली पेपर। हर पेपर की जाँच और गलतियों को दोहराना, पेपरों की गिनती से ज़्यादा ज़रूरी है।'],
      ['पढ़ाई में बीच में ब्रेक कितना लें?', 'हर 45–50 मिनट के बाद 10 मिनट का ब्रेक। ब्रेक में उठकर चलें, पानी पिएँ, आँखों को आराम दें। ब्रेक में फ़ोन चलाने से 10 मिनट अक्सर 40 बन जाते हैं।'],
      ['अगर सिलेबस पूरा नहीं हुआ और कम दिन बचे हैं तो क्या करें?', 'पिछले साल के पेपर देखकर पता करें कि किन अध्यायों से ज़्यादा नंबर आते हैं, और पहले वही पक्के करें। हर अध्याय की एक पन्ने की नोट्स बनाएँ, और आख़िरी 10 दिन में नया अध्याय शुरू न करें — तब तक जो पढ़ा है उसे दोहराएँ और पेपर लिखें।'],
    ],
    moreH: 'ये भी देखें',
    more: [['/board-exam/', 'CBSE 2027 काउंटडाउन और टाइम टेबल मेकर →'], ['/board-exam/cbse-class-10-date-sheet-2027/', 'CBSE कक्षा 10 डेट शीट 2027 →'], ['/board-exam/cbse-class-12-date-sheet-2027/', 'CBSE कक्षा 12 डेट शीट 2027 →'], ['/board-exam/up-board-2027/', 'UP बोर्ड टाइम टेबल 2027 →'], ['/board-exam/bihar-board-2027/', 'बिहार बोर्ड टाइम टेबल 2027 →'], ['/nibandh/kaise-likhen/', 'परीक्षा में निबंध कैसे लिखें →']],
    note: 'यह गाइड NextGrade टीम ने छात्रों के लिए अपने शब्दों में लिखी है। परीक्षा की तारीख़ें बोर्ड की सूचना और ख़बरों के अनुसार हैं — अपने एडमिट कार्ड और बोर्ड की वेबसाइट से ज़रूर मिलाएँ।',
  },
  en: {
    nav: 'Study timetable', t: 'Board Exam 2027 Study Timetable — Daily Schedule and 60-Day Plan for Class 10 and 12 | NextGrade',
    d: 'Board exam 2027 study timetable for Class 10 and 12: ready schedules for school days, holidays and the last 10 days, a 60-day plan and subject-wise tips.',
    h1: '🗓️ Board Exam 2027 Study Timetable — a daily plan for the last 45 or 60 days',
    checked: `Last checked: ${STUDY_CHECKED} · NextGrade team`,
    ans: 'A good timetable is one you can actually keep. It gives your freshest hours to your hardest subject, puts a 10-minute break after every 45–50 minutes, keeps at least one hour a day for revising what you studied earlier, includes at least one full paper a week written against the clock, and protects 7–8 hours of sleep every night. A timetable of 10–12 straight hours lasts two days; a clean timetable of 6–8 hours lasts 60 days — and that is the one that brings marks.',
    cdH: 'How far away is your exam', left: 'days left',
    datesP: [
      'Start with your own date, because every board has a different calendar. Bihar Board Inter exams begin on 1 February 2027 and Matric on 17 February 2027. UP Board High School and Intermediate exams run from 5 to 24 February 2027. CBSE Class 10 and 12 main exams start on 16 February 2027. So from mid-December some students have about 45 days and others more than 60.',
      'The timetables below are not for one board — they are for any student whose exams are within the next two months. Stretch or shrink the phases of the 60-day plan to match your date; how to do that is explained further down.',
    ],
    print: '🖨️ Print this page',
    cols: ['Time', 'What to do'],
    t1H: '1. Timetable for school days (about 5 hours of study)',
    t1L: 'While school, coaching or practicals are running you have fewer hours. So fix the task for each hour in advance — when you sit down you should not have to think about what to study.',
    t1: [
      ['5:30 – 6:00', 'Wake up, drink water, walk a little or stretch'],
      ['6:00 – 7:00', 'Hardest subject (e.g. Maths / Physics / Accountancy) — solve problems, don’t just read'],
      ['7:00 – 7:20', 'Breakfast, get ready for school'],
      ['7:30 – 2:00', 'School — make short notes of what is taught in class'],
      ['2:00 – 3:30', 'Lunch and rest (a 20–30 minute nap is fine, not longer)'],
      ['3:30 – 4:30', 'School homework or practical file'],
      ['4:30 – 5:15', 'Play outside, cycle or walk — no screens'],
      ['5:15 – 6:45', 'Second main subject (Science / Social Science / stream subject) — 45 min reading, 10 min break, 35 min questions'],
      ['6:45 – 7:15', 'Break, time with family'],
      ['7:15 – 8:15', 'Language (Hindi / English) — write one answer or letter against the clock'],
      ['8:15 – 9:00', 'Dinner'],
      ['9:00 – 9:45', 'Today’s revision — write what you remember without the book, then check with the book'],
      ['9:45 – 10:00', 'Write tomorrow’s tasks on a slip, pack your bag, phone in another room'],
      ['10:00 – 5:30', 'Sleep (7½ hours)'],
    ],
    t2H: '2. Timetable for holidays / study leave (about 8 hours of study)',
    t2L: 'When school closes in January or you get preparation leave, the whole day is yours. Split it into three big blocks — the hard subject in the morning, a memory-heavy subject in the afternoon, a paper or revision in the evening.',
    t2: [
      ['6:00 – 6:30', 'Wake up, fresh air, light exercise'],
      ['6:30 – 8:30', 'Session 1: hardest subject — two halves (50 min + 10 min break + 50 min)'],
      ['8:30 – 9:15', 'Bath, breakfast'],
      ['9:15 – 11:15', 'Session 2: second subject — a new chapter or a weak topic'],
      ['11:15 – 11:45', 'Break — walk a little, eat some fruit'],
      ['11:45 – 1:15', 'Session 3: memory subject (History, Biology, Business Studies) — read, then repeat it aloud'],
      ['1:15 – 2:45', 'Lunch and rest'],
      ['2:45 – 3:45', 'Session 4: language — grammar, letters, essays or passages'],
      ['3:45 – 4:00', 'Break'],
      ['4:00 – 5:00', 'Session 5: problem practice (Maths / numericals / Accounts)'],
      ['5:00 – 6:00', 'Sport, a walk, meeting friends'],
      ['6:00 – 7:30', '2–3 days a week: a full sample paper against the clock (for a 3-hour paper use 6:00–9:00 and eat dinner after). Other days: revise last week’s work'],
      ['7:30 – 8:30', 'Dinner, family'],
      ['8:30 – 9:30', 'Today’s revision; add new mistakes to your mistakes notebook'],
      ['9:30 – 10:00', 'Light reading (formula sheet / notes), tomorrow’s list'],
      ['10:00 – 6:00', 'Sleep (8 hours)'],
    ],
    t3H: '3. Timetable for the last 10 days before the exam',
    t3L: 'Do not start a new chapter in the last 10 days. The job now is to make firm what you have already studied, build writing speed and set your body to the exam clock. If your paper is in the morning, write full papers at that same morning time on these days.',
    t3: [
      ['6:00 – 6:30', 'Wake up — the same time you will wake on exam days'],
      ['6:30 – 7:30', 'Formulas, definitions, dates, maps — from your one-page notes'],
      ['7:30 – 8:30', 'Bath, breakfast, get used to your exam-day routine'],
      ['8:30 – 11:45', 'A full paper at the real exam time (UP Board shift 1 starts 8:30, Bihar Board 9:30, CBSE 10:30 — start at yours)'],
      ['11:45 – 12:30', 'Break, food'],
      ['12:30 – 2:00', 'Check today’s paper against the marking scheme; every mistake into the notebook'],
      ['2:00 – 3:00', 'Rest'],
      ['3:00 – 5:00', 'Revise the chapters where you went wrong today'],
      ['5:00 – 6:00', 'A walk or sport'],
      ['6:00 – 7:30', 'Notes of the next paper’s subject and short questions from past papers'],
      ['7:30 – 8:30', 'Dinner'],
      ['8:30 – 9:30', 'Read your mistakes notebook, make tomorrow’s list'],
      ['9:30 – 10:00', 'Phone off, get ready for bed'],
      ['10:00 – 6:00', 'Sleep — a full night even before an exam'],
    ],
    t3N: 'If there are holidays between two papers: on the first day revise the whole subject, on the middle days write one or two full papers, and on the day before the paper read only your notes and mistakes notebook. Don’t study anything new the night before a paper.',
    planH: 'The 60-day plan — four phases',
    planL: 'If you have about 60 days, split them into four phases. Each phase has one goal, so every week you know whether you are on track.',
    planCols: ['Phase', 'Days', 'What to do'],
    plan: [
      ['Finish the syllabus', '1 – 20', 'List the chapters you have not read or only half read, and finish 1–2 every day. Make a one-page note after each chapter. Solve the end-of-chapter questions and that chapter’s past-paper questions as you go.'],
      ['Revision 1', '21 – 35', 'Revise every subject once fully — this time from your notes, not the textbook. Mark whatever you cannot recall and reread it from the book the same day. Keep Maths / Accounts / numericals going every day.'],
      ['Sample papers', '36 – 50', 'At least 3 full papers per subject against the clock — the board’s sample paper and the last 2–3 years’ real papers. Check each paper, and redo the weak topics the next day.'],
      ['Final revision', '51 – 60', 'Only notes, formula sheets, the mistakes notebook and light paper practice. Nothing new. Regular sleep and meals.'],
    ],
    adjH: 'How to adjust the plan to your exam date',
    adj: [
      'Only 45 days (for example Bihar Board Inter or UP Board students counting from mid-December): make the phases syllabus 1–12, revision 13–25, papers 26–38, final revision 39–45. In the syllabus phase give each chapter time in proportion to its marks.',
      'More than 60 days (for example CBSE Class 12 or Bihar Matric): add the spare days to revision 1, or plan a second full revision. Never cut the sample-paper phase below 15 days.',
      'Papers spread over three weeks or more (CBSE Class 12 exams run into April): be fully ready for the first 3–4 papers before day one. Later subjects will be revised in the gaps between exams, so have their notes ready in advance.',
      'Practicals in January: run the school-day timetable during those weeks and finish your practical files early, so theory study doesn’t stop.',
      'Fallen behind: don’t panic. Count the days left, sort chapters by marks, and leave the very long chapter with few marks for last. Knowing 80% of the syllabus well beats knowing all of it half-way.',
    ],
    s10H: 'Class 10 — how to study each subject',
    s10: [
      ['Maths', 'Study it every day, even if only for 45 minutes. Sort each chapter’s questions into three piles — can do, half can do, cannot do — and revise only the last two. Write steps clearly; board marking gives marks for steps too.'],
      ['Science', 'Don’t keep Physics, Chemistry and Biology for separate days — do a little of each daily. Draw diagrams (eye, heart, electric circuits and so on) again and again with labels. Keep chemical equations on one separate page and read it once a day.'],
      ['Social Science', 'Put 5–6 key points and important dates of each chapter on one card. Practise maps twice a week on blank maps. Write long answers in points, with the main idea in the first line of each point.'],
      ['Hindi', 'Write the gist of each prose and poetry lesson in your own words. Do 10 sentences of each grammar topic daily. Remember the structure of letters and essays and write them against the clock twice a week.'],
      ['English', 'Solve one unseen passage every day. Keep the formats of letters and writing tasks on one page. Retell the characters and main events of each lesson aloud in your own words.'],
    ],
    s12H: 'Class 12 — by stream',
    s12: [
      ['Science (PCM / PCB)', 'In Physics don’t just read derivations — write them without looking. In Chemistry do a little of physical-chemistry numericals, organic reactions and inorganic facts every day. Give Maths or Biology your best morning hours.'],
      ['Commerce', 'In Accountancy solve full questions in full format — journal, ledger, balance sheet. In Business Studies keep definitions and points on cards. In Economics practise graphs and numericals every week.'],
      ['Arts / Humanities', 'History, Political Science and Geography have many long answers — writing speed matters most. Write at least two long answers a day against the clock. Keep Geography maps and a History timeline on separate pages.'],
      ['Languages (all streams)', 'Don’t leave Hindi and English for the last week. Twice a week, write the writing section (letter, article, report) against the clock — these are the easiest marks to raise.'],
    ],
    papH: 'How to use past papers and the board’s sample papers',
    pap: [
      'First just read: go through the last 3–5 years’ papers once — how many marks come from which chapter, how many short and how many long questions. This points your study in the right direction.',
      'Then write, with a clock: a full paper in real time, in one sitting, without the book and without the phone. Don’t get up in between.',
      'Then check it yourself: mark it with the board’s marking scheme. Don’t only see whether the answer is right — check that the key words, steps and diagrams are there.',
      'Mistakes notebook: write each mistake in one line — “what went wrong, what is right”. In the last 10 days this notebook is the most useful thing you own.',
    ],
    links: [
      ['CBSE Class 10 sample papers and marking schemes 2026-27', L_SQP10],
      ['CBSE Class 12 sample papers and marking schemes 2026-27', L_SQP12],
      ['CBSE official website (notices, date sheet)', L_CBSE],
      ['UP Board (Madhyamik Shiksha Parishad) model papers', L_UPMP],
      ['UP Board question bank', L_UPQB],
    ],
    linksL: 'Official pages (we opened each on 15 December 2026):',
    recH: 'Three ways to remember that really work',
    rec: [
      'Test yourself (active recall): after reading a chapter, close the book and write or say what you remember on a blank page. Then open the book and compare. Trying to remember helps far more than reading again.',
      'Revise at gaps (spaced revision): revise what you studied today again tomorrow, then after 3 days, then after a week, 10 minutes each time. The daily “revision” hour in the timetable is for exactly this.',
      'Write against the clock: in board exams students who know everything still leave questions unanswered if their writing is slow. Write full papers every week and see which section eats the most time.',
    ],
    habH: 'Phone, sleep, food and exercise',
    hab: [
      'Phone: while studying keep the phone in another room or with a family member. If you need an online class or video, open just that one app with notifications off. Give social media one fixed slot — 20 minutes in the evening break.',
      'Sleep: 7–8 hours every night, going to bed and waking at about the same time daily. What you study by staying up all night is not remembered well the next day, and you feel sleepy in the exam hall.',
      'Food: simple home food on time, and keep drinking water. Don’t build a habit of tea, coffee or packaged snacks while studying; fruit, roasted chana or peanuts are good choices.',
      'Exercise: 20–30 minutes outside every day — walking, playing or cycling. It removes the stiffness of sitting and helps you sleep well.',
    ],
    strH: 'If you feel stressed',
    str: [
      'Some nervousness is normal — it shows you care about the exam. Turn it into action: think only about what you will do in the next one hour.',
      'If you feel low, talk to your parents, an elder brother or sister, a teacher or a friend. Saying it out loud makes it lighter, and they often know a way to help.',
      'Don’t compare yourself with others. How many hours someone studied is their timetable, not yours. Compare today with your own yesterday.',
      'If worry, trouble sleeping or sadness lasts for several days, tell an adult at home so they can arrange a talk with the school counsellor or a doctor. Asking for help is not a weakness.',
      'For parents: help keep meal and sleep times fixed in your child’s timetable, and talk about daily effort rather than daily marks.',
    ],
    faqH: 'Frequently asked questions',
    faq: [
      ['How many hours a day should I study for board exams?', 'About 4–5 focused hours on school days and 7–8 on holidays is enough. More important than hours is that each hour has a fixed task and that you revise daily. Studying 10–12 straight hours builds tiredness and cuts sleep, which hurts memory.'],
      ['Is it better to study in the morning or at night?', 'Study your hardest subject when your mind is freshest — for most students that is the morning. If you are used to staying up late, move your bedtime earlier step by step, because board papers are held in the morning and your mind should be alert at that time.'],
      ['How many times should I revise?', 'Revise every chapter at least three times before the exam: a short revision the day after you study it, a full one in revision 1 of the 60-day plan, and from notes in the last 10 days. Hard chapters four or five times.'],
      ['How many sample papers should I solve?', 'At least 3 full papers per subject against the clock — the board’s official sample paper and the last 2–3 years’ real papers. Checking each paper and redoing your mistakes matters more than the number of papers.'],
      ['How long should breaks be?', 'A 10-minute break after every 45–50 minutes. In the break get up and walk, drink water and rest your eyes. Using the phone in a break often turns 10 minutes into 40.'],
      ['What if the syllabus is not finished and few days are left?', 'Use past papers to find which chapters carry the most marks and make those firm first. Make a one-page note for each chapter, and don’t start a new chapter in the last 10 days — revise what you know and write papers.'],
    ],
    moreH: 'See also',
    more: [['/board-exam/', 'CBSE 2027 countdown and timetable maker →'], ['/board-exam/cbse-class-10-date-sheet-2027/', 'CBSE Class 10 date sheet 2027 →'], ['/board-exam/cbse-class-12-date-sheet-2027/', 'CBSE Class 12 date sheet 2027 →'], ['/board-exam/up-board-2027/', 'UP Board time table 2027 →'], ['/board-exam/bihar-board-2027/', 'Bihar Board time table 2027 →'], ['/nibandh/kaise-likhen/', 'How to write an essay in the exam →']],
    note: 'This guide was written in our own words by the NextGrade team for students. Exam dates are as per board notices and news reports — always match them with your admit card and the board’s website.',
  },
};
const CD = `<script>(function(){document.querySelectorAll('[data-up]').forEach(function(el){var t=Date.parse(el.getAttribute('data-up')+':00+05:30'),n=Math.ceil((t-Date.now())/864e5);el.textContent=n>0?n:0;});})();</script>`;

export function buildStudyTimetable(L, { page, write, P, esc, T, breadcrumbLd, LANGS }) {
  const code = L.code, X = TX[code]; if (!X) return;
  const path = '/board-exam/study-timetable/', hub = '/board-exam/', langs = LANGS.filter((l) => TX[l.code]), si = code === 'en' ? 1 : 0;
  const hubName = code === 'hi' ? 'बोर्ड परीक्षा 2027' : 'Board exams 2027';
  const faqLd = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: X.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
  const css = '<style>.cd{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:12px;margin:12px 0}.cd a{display:block;padding:14px;border-radius:16px;background:linear-gradient(135deg,rgba(51,154,240,.16),rgba(245,159,0,.12));text-align:center;color:inherit;text-decoration:none}.cd b{display:block;font-size:2.2rem;line-height:1.1}.tx-ans{font-size:1.12rem;padding:14px 16px;border-radius:14px;background:rgba(47,158,68,.12);margin:12px 0}.rz-t{width:100%;border-collapse:collapse}.rz-t td,.rz-t th{padding:7px 8px;border-bottom:1px solid var(--line);font-size:15px;text-align:left;vertical-align:top}.rz-t td:first-child{white-space:nowrap}@media print{header,footer,.no-print,.ad{display:none!important}}</style>';
  const tbl = (cols, rows) => `<div class="table-wrap"><table class="rz-t"><tr>${cols.map((c) => `<th>${esc(c)}</th>`).join('')}</tr>${rows.map((r) => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : esc(c)}</td>`).join('')}</tr>`).join('')}</table></div>`;
  const ul = (a) => `<ul>${a.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>`;
  const dl = (a) => a.map(([h, p]) => `<h3>${esc(h)}</h3><p>${esc(p)}</p>`).join('');
  write(L, path, page(L, {
    path, title: X.t, description: X.d, langs,
    jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [hubName, hub], [X.nav, path]]), faqLd],
    body: `${css}<div class="wrap narrow article"><p class="crumbs no-print"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › <a href="${P(L, hub)}">${hubName}</a> › ${esc(X.nav)}</p>
<h1>${esc(X.h1)}</h1><p class="note">${esc(X.checked)}</p><p class="tx-ans">${esc(X.ans)}</p>
<h2>${esc(X.cdH)}</h2><div class="cd no-print">${CDS.map((c) => `<a href="${P(L, c[3])}"><span>${esc(c[si])}</span><b data-up="${c[2]}">—</b>${esc(X.left)}</a>`).join('')}</div>${CD}
${X.datesP.map((p) => `<p>${esc(p)}</p>`).join('')}
<p class="no-print"><button class="btn btn-ghost" type="button" onclick="print()">${esc(X.print)}</button></p>
<h2>${esc(X.t1H)}</h2><p>${esc(X.t1L)}</p>${tbl(X.cols, X.t1)}
<div class="ad" aria-hidden="true"></div>
<h2>${esc(X.t2H)}</h2><p>${esc(X.t2L)}</p>${tbl(X.cols, X.t2)}
<h2>${esc(X.t3H)}</h2><p>${esc(X.t3L)}</p>${tbl(X.cols, X.t3)}<p>${esc(X.t3N)}</p>
<h2>${esc(X.planH)}</h2><p>${esc(X.planL)}</p>${tbl(X.planCols, X.plan)}
<h2>${esc(X.adjH)}</h2>${ul(X.adj)}
<div class="ad" aria-hidden="true"></div>
<h2>${esc(X.s10H)}</h2>${dl(X.s10)}
<h2>${esc(X.s12H)}</h2>${dl(X.s12)}
<h2>${esc(X.papH)}</h2>${ul(X.pap)}<p>${esc(X.linksL)}</p><ul>${X.links.map(([t, u]) => `<li><a href="${u}" rel="noopener" target="_blank">${esc(t)}</a></li>`).join('')}</ul>
<h2>${esc(X.recH)}</h2>${ul(X.rec)}
<h2>${esc(X.habH)}</h2>${ul(X.hab)}
<h2>${esc(X.strH)}</h2>${ul(X.str)}
<h2>${esc(X.faqH)}</h2>${X.faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('')}
<p class="note">${esc(X.note)}</p>
<h2 class="no-print">${esc(X.moreH)}</h2><p class="chips no-print">${X.more.map(([h, t]) => `<a class="tag" href="${P(L, h)}">${esc(t)}</a>`).join(' ')}</p></div>`,
  }));
}
