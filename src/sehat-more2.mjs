/**
 * /sehat/immunity/ and /sehat/kamar-dard-exercise/ (1 Jan 2027). Shape: see src/sehat-build.mjs.
 * Facts and sources: MY-PLANS/traffic/FACTS-SEHAT-MORE2.md. Own words; no cure claims; no medicine or supplement doses.
 */

const NIN = { url: 'https://www.nin.res.in/dietaryguidelines/pdfjs/locale/DGI_2024.pdf', name: 'ICMR-NIN — Dietary Guidelines for Indians (2024)' };
const UIP_PIB = { url: 'https://pib.gov.in/PressReleasePage.aspx?PRID=2071949', name: 'PIB (MoHFW) — Universal Immunization Programme: free vaccines against 12 diseases, U-WIN' };
const WHO_TOB = { url: 'https://www.who.int/europe/news-room/fact-sheets/item/effects-of-tobacco-on-health', name: 'WHO Europe — Effects of tobacco on health (fact sheet)' };
const WHO_TOBQ = { url: 'https://www.who.int/news-room/q-a-detail/q-a-on-tobacco-and-covid-19', name: 'WHO — Q&A: tobacco and respiratory infections' };
const AYUSH = { url: 'https://pib.gov.in/PressReleasePage.aspx?PRID=1609524', name: 'PIB (Ministry of AYUSH) — immunity self-care advisory, 31 Mar 2020 (states it is not a treatment)' };
const HSPH = { url: 'https://nutritionsource.hsph.harvard.edu/nutrition-and-immunity/', name: 'Harvard T.H. Chan School of Public Health — Nutrition and Immunity' };
const WHO_HH = { url: 'https://www.who.int/campaigns/world-hand-hygiene-day', name: 'WHO — Hand hygiene' };
const QUIT = { url: 'https://ntcp.mohfw.gov.in/national_tobacco_quit_line_services', name: 'MoHFW — National Tobacco Quit Line 1800-11-2356' };

const WHO_LBP = { url: 'https://www.who.int/news/item/07-12-2023-who-releases-guidelines-on-chronic-low-back-pain', name: 'WHO — Guideline for non-surgical management of chronic primary low back pain in adults (7 Dec 2023)' };
const NICE = { url: 'https://www.nice.org.uk/guidance/ng59', name: 'NICE NG59 — Low back pain and sciatica in over 16s: assessment and management' };
const NHS_BP = { url: 'https://www.nhs.uk/conditions/back-pain/', name: 'NHS — Back pain (when to get urgent help)' };
const NHS_TIPS = { url: 'https://www.nhs.uk/live-well/exercise/top-10-back-care-tips/', name: 'NHS — Top 10 back care tips' };
const CUH = { url: 'https://www.cuh.nhs.uk/patient-information/back-mobility-exercises/', name: 'Cambridge University Hospitals NHS — Back mobility exercises' };
const CMAJ = { url: 'https://www.cmaj.ca/content/196/2/E29', name: 'Wallwork SB et al. The clinical course of acute, subacute and persistent low back pain — CMAJ 2024;196:E29' };

const t = (head, rows) => `<table><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const ul = (a) => `<ul>${a.map((x) => `<li>${x}</li>`).join('')}</ul>`;
const ol = (a) => `<ol>${a.map((x) => `<li>${x}</li>`).join('')}</ol>`;
const p = (...a) => a.map((x) => `<p>${x}</p>`).join('\n');
const PRE = { hi: '', en: '/en', hinglish: '/hinglish' };
const a = (code, path, text) => `<a href="${PRE[code]}${path}">${text}</a>`;

/* ───────────────────────── 1. Immunity ───────────────────────── */
const IMM = {
  slug: 'immunity', emoji: '🛡️', updated: '2027-01-01',
  sources: [NIN, UIP_PIB, WHO_TOB, WHO_TOBQ, QUIT, WHO_HH, AYUSH, HSPH],
  hi: {
    title: 'इम्युनिटी कैसे बढ़ाएँ? विज्ञान क्या कहता है — टीके, खाना | NextGrade',
    desc: 'कोई एक काढ़ा या गोली इम्युनिटी नहीं बढ़ाती। ICMR-NIN, WHO और स्वास्थ्य मंत्रालय के हिसाब से जो सच में मदद करता है — टीके, थाली, नींद, कसरत और साफ़-सफ़ाई।',
    h1: '🛡️ इम्युनिटी कैसे बढ़ाएँ — विज्ञान क्या कहता है',
    card: 'कोई जादुई चीज़ नहीं — टीके, सही थाली, नींद, कसरत और साफ़-सफ़ाई',
    lead: '"इम्युनिटी बढ़ाने वाला काढ़ा", "इम्युनिटी बूस्टर गोली", "एक चम्मच रोज़ और बीमारी पास नहीं आएगी" — ऐसी बातें हर तरफ़ सुनने को मिलती हैं। सच थोड़ा सीधा है: शरीर की रक्षा-व्यवस्था (इम्यून सिस्टम) किसी एक चीज़ से नहीं, पूरी जीवनशैली से मज़बूत रहती है। इस पेज पर हमने ICMR-राष्ट्रीय पोषण संस्थान, WHO और स्वास्थ्य मंत्रालय की बातों से समझाया है कि क्या सच में मदद करता है और किन दावों पर भरोसा नहीं करना चाहिए।',
    sections: [
      { h: 'इम्युनिटी असल में है क्या?', html: p('इम्युनिटी शरीर की वह व्यवस्था है जो बैक्टीरिया, वायरस और दूसरे कीटाणुओं से लड़ती है। इसमें ख़ून की सफ़ेद कोशिकाएँ, एंटीबॉडी, त्वचा, नाक-गले की झिल्ली, आँतों के अच्छे बैक्टीरिया — बहुत कुछ शामिल है। यह कोई एक अंग या एक "बटन" नहीं है जिसे दबाकर ऊपर किया जा सके।', 'इसलिए वैज्ञानिक "इम्युनिटी बूस्ट करना" शब्द से बचते हैं। बेहतर सवाल यह है: <b>मैं ऐसा क्या करूँ कि मेरा इम्यून सिस्टम ठीक से काम करता रहे?</b> इसका जवाब रोज़ की आदतों में है — और उनमें से कई बातें भारत की सरकारी गाइडलाइन में साफ़ लिखी हैं।') },
      { h: 'कोई एक खाना, काढ़ा या गोली "इम्युनिटी बूस्टर" नहीं है', html: p('हार्वर्ड के पोषण विभाग के अनुसार इम्यून सिस्टम बहुत सारी चीज़ों के संतुलन पर चलता है — सिर्फ़ खाने पर नहीं, और किसी एक खाने या पोषक तत्व पर तो बिल्कुल नहीं। किसी एक विटामिन की बहुत ज़्यादा मात्रा लेने से भी फ़ायदा साबित नहीं हुआ है; ज़्यादा हमेशा बेहतर नहीं होता।', 'कोविड के समय आयुष मंत्रालय ने भी "सेल्फ़-केयर" की सलाह दी थी, पर उसी सलाह में साफ़ लिखा था कि यह किसी बीमारी का इलाज होने का दावा नहीं करती। यानी हल्दी वाला दूध, तुलसी-अदरक की चाय जैसी घरेलू चीज़ें आराम और अच्छी आदत का हिस्सा हो सकती हैं, पर इन्हें टीके या डॉक्टर के इलाज की जगह नहीं रखना चाहिए।', '<b>याद रखें:</b> जो उत्पाद "100% इम्युनिटी", "कोई बीमारी नहीं होगी" जैसे दावे करे, उस पर शक करें। ऐसे दावे विज्ञान से साबित नहीं हैं।') },
      { h: 'क्या सच में मदद करता है — एक नज़र में', html: t(['आदत', 'क्यों ज़रूरी', 'आधार'], [
        ['समय पर सारे टीके', 'कई गंभीर बीमारियों से सबसे पक्की सुरक्षा', 'स्वास्थ्य मंत्रालय (UIP)'],
        ['सब्ज़ी-फल, दाल और विविध थाली', 'ICMR-NIN के अनुसार सब्ज़ियाँ-फल इम्यून काम को बेहतर करते हैं और संक्रमण का ख़तरा घटाते हैं', 'ICMR-NIN 2024'],
        ['रोज़ की कसरत', 'ICMR-NIN के अनुसार नियमित शारीरिक गतिविधि इम्यून काम को बेहतर करती है', 'ICMR-NIN 2024'],
        ['सही वज़न', 'ICMR-NIN के अनुसार मोटापा इम्युनिटी को कमज़ोर करता है', 'ICMR-NIN 2024'],
        ['धूम्रपान-तंबाकू से दूरी', 'WHO के अनुसार तंबाकू का धुआँ इम्यून सिस्टम को कमज़ोर करता है, साँस के संक्रमण का ख़तरा बढ़ाता है', 'WHO'],
        ['पूरी नींद', 'नींद को सेहत की बुनियादी ज़रूरत माना जाता है', 'हार्वर्ड व अन्य'],
        ['हाथ धोना, साफ़ पानी', 'कीटाणु शरीर तक पहुँचें ही नहीं', 'WHO'],
      ]) },
      { h: 'टीके — सबसे भरोसेमंद सुरक्षा', html: p('इम्यून सिस्टम को किसी बीमारी से लड़ना "सिखाने" का सबसे पक्का और जाँचा-परखा तरीका टीका है। भारत सरकार के सार्वभौमिक टीकाकरण कार्यक्रम (UIP) में बच्चों और गर्भवती महिलाओं को सरकारी अस्पतालों और आंगनवाड़ी/स्वास्थ्य केंद्रों पर मुफ़्त टीके लगते हैं। स्वास्थ्य मंत्रालय के अनुसार यह कार्यक्रम 12 ऐसी बीमारियों से बचाव करता है जिन्हें टीके से रोका जा सकता है — जैसे टीबी, डिप्थीरिया, काली खाँसी, टिटनेस, पोलियो, खसरा, रूबेला, हेपेटाइटिस-बी, रोटावायरस से होने वाले दस्त और Hib से होने वाला निमोनिया; कुछ टीके (जैसे जापानी इंसेफ़ेलाइटिस) सिर्फ़ उन ज़िलों में जहाँ यह बीमारी होती है।') + ul([
        'बच्चे का टीकाकरण कार्ड सँभालकर रखें; कोई टीका छूट गया हो तो ANM, आशा दीदी या नज़दीकी स्वास्थ्य केंद्र से पूछें — छूटे टीके बाद में भी लग सकते हैं।',
        'सरकार का U-WIN पोर्टल गर्भवती महिलाओं और जन्म से 17 साल तक के बच्चों के टीकों का डिजिटल रिकॉर्ड रखता है।',
        'गर्भावस्था में लगने वाले टीके (जैसे Td) सरकारी जाँच के दौरान मुफ़्त मिलते हैं।',
        'बड़ों और बुज़ुर्गों के लिए भी कुछ टीके होते हैं (जैसे फ़्लू या निमोनिया से जुड़े) — कौन-सा आपके लिए ज़रूरी है, यह उम्र और बीमारी पर निर्भर है, इसलिए डॉक्टर से पूछें।',
      ]) },
      { h: 'थाली में क्या रखें', html: p(`ICMR-NIN की 2024 की गाइडलाइन कहती है कि सब्ज़ियाँ और फल विटामिन, खनिज और फ़ाइबर देते हैं, आँतों के अच्छे बैक्टीरिया को बढ़ावा देते हैं, इम्यून काम को बेहतर करते हैं और संक्रमण का ख़तरा घटाते हैं। इसलिए रोज़ की थाली में अलग-अलग रंग की सब्ज़ियाँ, मौसमी फल, दाल या दूसरे प्रोटीन, साबुत अनाज और थोड़े मेवे-बीज होने चाहिए। पूरी मात्रा ${a('hi', '/sehat/diet-plan/', 'भारतीय डाइट प्लान')} वाले पेज पर है।`, `प्रोटीन शरीर की मरम्मत और रक्षा-कोशिकाओं के लिए ज़रूरी है — दाल, दूध-दही, पनीर, अंडा, मछली, सोयाबीन। रोज़ कितना चाहिए, यह ${a('hi', '/sehat/protein-wale-khane/', 'प्रोटीन वाले खाने')} पेज पर देखें। बहुत ज़्यादा तला, मीठा और पैकेट वाला खाना कम करें — ICMR-NIN ऐसे खाने को मोटापे और बीमारियों से जोड़ता है।`, `विटामिन-डी के लिए धूप और सही खाना ज़रूरी है — ${a('hi', '/sehat/calcium-vitamin-d/', 'कैल्शियम और विटामिन-डी')} पेज देखें। कोई सप्लीमेंट ख़ुद से लंबे समय तक न लें; कमी हो तो जाँच के बाद डॉक्टर बताएँगे।`) },
      { h: 'नींद, कसरत और वज़न', html: p(`ICMR-NIN के अनुसार नियमित शारीरिक गतिविधि वज़न सँभालती है, मांसपेशियाँ बढ़ाती है और इम्यून काम को बेहतर करती है। बड़ों के लिए हफ़्ते में कम से कम 150 मिनट मध्यम कसरत (जैसे तेज़ चलना) का लक्ष्य रखें — शुरू करने का आसान तरीक़ा ${a('hi', '/sehat/walking/', 'वॉकिंग')} और ${a('hi', '/sehat/ghar-par-exercise/', 'घर पर एक्सरसाइज़')} पेज पर है।`, 'मोटापा, ख़ासकर पेट का मोटापा, ICMR-NIN के अनुसार इम्युनिटी को कमज़ोर करता है और दिल की बीमारी, डायबिटीज़ जैसे ख़तरे बढ़ाता है। धीरे-धीरे, सही खाने और कसरत से वज़न सँभालना लंबे समय की सुरक्षा है।', `नींद में शरीर अपनी मरम्मत करता है। रोज़ एक तय समय पर सोना-जागना, सोने से पहले स्क्रीन कम करना और दिन में थोड़ी धूप लेना — इनके बारे में ${a('hi', '/sehat/dincharya/', 'दिनचर्या')} पेज पर विस्तार से लिखा है।`) },
      { h: 'धूम्रपान, तंबाकू और शराब', html: p('WHO के अनुसार तंबाकू के धुएँ के तत्व इम्यून सिस्टम को कमज़ोर करते हैं, जिससे साँस की नली के संक्रमण का ख़तरा बढ़ता है। WHO यह भी बताता है कि धूम्रपान कई साँस के संक्रमणों में गंभीर बीमारी का जाना-माना कारण है और टीबी व निमोनिया में नतीजे ख़राब करता है। बीड़ी, सिगरेट, हुक्का, गुटखा — कोई भी रूप सुरक्षित नहीं है।', 'छोड़ना मुश्किल लगे तो स्वास्थ्य मंत्रालय की मुफ़्त राष्ट्रीय तंबाकू छोड़ो हेल्पलाइन <b>1800-11-2356</b> पर फ़ोन करें। शराब भी जितनी कम, उतना बेहतर।') },
      { h: 'साफ़-सफ़ाई — कीटाणु अंदर ही न जाएँ', html: ul([
        'खाने से पहले, शौच के बाद, बाहर से आकर और खाँसने-छींकने के बाद साबुन-पानी से अच्छी तरह हाथ धोएँ — हथेली, उँगलियों के बीच, नाख़ून और कलाई तक।',
        'पीने का पानी साफ़ हो — उबला या भरोसेमंद फ़िल्टर का। ढककर रखें।',
        'खाँसते-छींकते समय मुँह-नाक को रुमाल या कोहनी से ढकें।',
        'कच्ची सब्ज़ी-फल धोकर खाएँ; बचा खाना ढककर और ठंडी जगह रखें।',
        'बीमार हों तो आराम करें और दूसरों से थोड़ी दूरी रखें — इससे घर में बीमारी कम फैलती है।',
      ]) },
      { h: 'काढ़ा, च्यवनप्राश और सप्लीमेंट — सम्मान के साथ सच', html: p('भारतीय घरों में काढ़ा, हल्दी वाला दूध, च्यवनप्राश जैसी चीज़ें पीढ़ियों से चलती आई हैं, और सर्दी में ये आराम देती हैं। हम इनका मज़ाक नहीं उड़ाते। बस इतना साफ़ रखना ज़रूरी है:') + ul([
        'इनमें से किसी से कोई बीमारी "ठीक" होने या "कभी बीमार न पड़ने" का पक्का वैज्ञानिक सबूत नहीं है।',
        'बहुत ज़्यादा काढ़ा (ख़ासकर तेज़ मसालों वाला) कुछ लोगों में पेट में जलन या एसिडिटी कर सकता है।',
        'डायबिटीज़ वाले ध्यान दें — च्यवनप्राश और कई "हेल्थ ड्रिंक" में काफ़ी चीनी होती है।',
        'ख़ून पतला करने की दवा, BP/शुगर की दवा चल रही हो या गर्भावस्था हो तो कोई भी जड़ी-बूटी या सप्लीमेंट शुरू करने से पहले डॉक्टर से पूछें।',
        'विटामिन की गोलियाँ तभी, जब जाँच में कमी निकले और डॉक्टर कहें।',
      ]) },
      { h: 'डॉक्टर को कब दिखाएँ', html: ul([
        'बार-बार संक्रमण हो रहे हों, या ठीक होने में बहुत ज़्यादा समय लग रहा हो।',
        'दो हफ़्ते से ज़्यादा खाँसी, बुख़ार, रात को पसीना या बिना वजह वज़न घटना।',
        'बच्चे का वज़न नहीं बढ़ रहा, बार-बार दस्त या निमोनिया।',
        'डायबिटीज़, किडनी की बीमारी या कोई ऐसी दवा चल रही हो जो इम्युनिटी घटाती है — ऐसे में टीकों और बचाव के बारे में डॉक्टर से अलग से पूछें।',
      ]) },
    ],
    faq: [
      ['इम्युनिटी बढ़ाने के लिए सबसे अच्छा खाना कौन-सा है?', 'कोई एक खाना नहीं। ICMR-NIN के अनुसार सब्ज़ियाँ-फल इम्यून काम को बेहतर करते हैं, पर असली फ़ायदा विविध और संतुलित थाली से होता है — अनाज, दाल, सब्ज़ी, फल, दूध-दही और थोड़े मेवे।'],
      ['क्या काढ़ा पीने से इम्युनिटी बढ़ती है?', 'काढ़ा सर्दी में आराम दे सकता है, पर इससे बीमारी न होने या ठीक होने का पक्का वैज्ञानिक सबूत नहीं है। आयुष मंत्रालय की अपनी सलाह में भी लिखा था कि यह इलाज का दावा नहीं है। ज़्यादा मसालेदार काढ़ा पेट में जलन कर सकता है।'],
      ['क्या इम्युनिटी बूस्टर गोलियाँ लेनी चाहिए?', 'स्वस्थ व्यक्ति को आमतौर पर नहीं। किसी एक विटामिन की ज़्यादा मात्रा से फ़ायदा साबित नहीं है। कमी का शक हो तो जाँच कराएँ और डॉक्टर की सलाह से ही लें।'],
      ['बच्चों की इम्युनिटी के लिए क्या करें?', 'समय पर सारे टीके (सरकारी केंद्रों पर मुफ़्त), छह महीने तक सिर्फ़ माँ का दूध, उसके बाद घर का पोषक खाना, खेल-कूद, पूरी नींद और हाथ धोने की आदत।'],
      ['क्या बड़ों को भी टीके लगवाने चाहिए?', 'हाँ, कुछ टीके बड़ों और बुज़ुर्गों के लिए भी होते हैं, और गर्भावस्था में Td जैसे टीके सरकारी जाँच में लगते हैं। कौन-सा आपके लिए ज़रूरी है, यह डॉक्टर उम्र और सेहत देखकर बताएँगे।'],
      ['क्या धूम्रपान से सच में इम्युनिटी घटती है?', 'हाँ। WHO के अनुसार तंबाकू का धुआँ इम्यून सिस्टम को कमज़ोर करता है और साँस के संक्रमण, टीबी व निमोनिया में ख़तरा बढ़ाता है। छोड़ने के लिए 1800-11-2356 पर मुफ़्त मदद लें।'],
      ['क्या कसरत से इम्युनिटी बेहतर होती है?', 'ICMR-NIN के अनुसार नियमित शारीरिक गतिविधि इम्यून काम को बेहतर करती है। रोज़ तेज़ चलना या घर पर हल्की कसरत अच्छी शुरुआत है।'],
    ],
  },
  en: {
    title: 'How to Boost Immunity? What Science Says — Vaccines, Food | NextGrade',
    desc: 'No single kadha or pill boosts immunity. What really helps, per ICMR-NIN, WHO and India’s health ministry: vaccines, a varied plate, sleep, exercise, hygiene.',
    h1: '🛡️ How to Boost Immunity — What Science Says',
    card: 'No magic fix — vaccines, a varied plate, sleep, exercise and hygiene',
    lead: '“Immunity-boosting kadha”, “immunity booster tablets”, “one spoon a day and you’ll never fall ill” — such claims are everywhere. The truth is simpler: your body’s defence system is kept strong by your whole way of living, not by one product. On this page we use the ICMR–National Institute of Nutrition, WHO and India’s Ministry of Health to explain what really helps and which claims not to trust.',
    sections: [
      { h: 'What immunity actually is', html: p('Immunity is the body’s system for fighting bacteria, viruses and other germs. It includes white blood cells, antibodies, the skin, the lining of the nose and throat, the friendly bacteria in the gut and much more. It is not one organ or one “button” that you can press to turn it up.', 'That is why scientists avoid the phrase “boosting immunity”. A better question is: <b>what can I do so that my immune system keeps working well?</b> The answer lies in daily habits — and several of them are written plainly in India’s own official guidelines.') },
      { h: 'No single food, kadha or pill is an “immunity booster”', html: p('According to the nutrition department of the Harvard T.H. Chan School of Public Health, the immune system depends on a balance of many factors — not just diet, and certainly not any one food or nutrient. Taking very large doses of a single vitamin has not been shown to help; more is not always better.', 'During COVID-19 the Ministry of AYUSH issued self-care advice, but that same advisory clearly said it did not claim to be a treatment. So home drinks such as turmeric milk or tulsi-ginger tea can be part of comfort and good habits, but they should not replace vaccines or a doctor’s treatment.', '<b>Remember:</b> be suspicious of any product that claims “100% immunity” or “you will never fall ill”. Such claims are not supported by science.') },
      { h: 'What really helps — at a glance', html: t(['Habit', 'Why it matters', 'Basis'], [
        ['All vaccines on time', 'The most reliable protection against several serious diseases', 'Ministry of Health (UIP)'],
        ['Vegetables, fruit, dal and a varied plate', 'ICMR-NIN says vegetables and fruit enhance immune function and reduce the risk of infections', 'ICMR-NIN 2024'],
        ['Daily physical activity', 'ICMR-NIN says regular physical activity improves immune function', 'ICMR-NIN 2024'],
        ['A healthy weight', 'ICMR-NIN says obesity impairs immunity', 'ICMR-NIN 2024'],
        ['No smoking or tobacco', 'WHO says tobacco smoke weakens the immune system and raises the risk of respiratory infections', 'WHO'],
        ['Enough sleep', 'Sleep is treated as a basic need for health', 'Harvard and others'],
        ['Handwashing, safe water', 'Keeps germs from reaching the body in the first place', 'WHO'],
      ]) },
      { h: 'Vaccines — the most reliable protection', html: p('The surest, best-tested way to “teach” the immune system to fight a disease is a vaccine. Under the Government of India’s Universal Immunization Programme (UIP), children and pregnant women get free vaccines at government hospitals, health centres and anganwadi sessions. According to the Ministry of Health, the programme protects against 12 vaccine-preventable diseases — such as tuberculosis, diphtheria, whooping cough, tetanus, polio, measles, rubella, hepatitis B, rotavirus diarrhoea and pneumonia caused by Hib; some vaccines (such as Japanese encephalitis) are given only in districts where that disease occurs.') + ul([
        'Keep your child’s vaccination card safe. If a dose was missed, ask the ANM, ASHA worker or nearest health centre — missed vaccines can often be given later.',
        'The government’s U-WIN portal keeps a digital record of vaccines for pregnant women and for children from birth to 17 years.',
        'Vaccines given in pregnancy (such as Td) are free during government antenatal check-ups.',
        'Some vaccines are meant for adults and older people too (for example against flu or pneumonia). Which ones you need depends on age and health, so ask your doctor.',
      ]) },
      { h: 'What to put on your plate', html: p(`The ICMR-NIN 2024 guidelines say vegetables and fruit give vitamins, minerals and fibre, support the gut’s friendly bacteria, enhance immune function and reduce the risk of infections. So a daily plate should have vegetables of different colours, seasonal fruit, dal or other protein, whole grains and a few nuts and seeds. Full amounts are on our ${a('en', '/sehat/diet-plan/', 'Indian diet plan')} page.`, `Protein is needed to repair the body and build defence cells — dal, milk and curd, paneer, eggs, fish, soybean. How much you need each day is on the ${a('en', '/sehat/protein-wale-khane/', 'protein-rich foods')} page. Cut down on fried, sugary and packaged food — ICMR-NIN links such food to obesity and disease.`, `Sunlight and the right food matter for vitamin D — see the ${a('en', '/sehat/calcium-vitamin-d/', 'calcium and vitamin D')} page. Don’t take any supplement on your own for a long time; if you are low, your doctor will advise after a test.`) },
      { h: 'Sleep, exercise and weight', html: p(`ICMR-NIN says regular physical activity controls body weight, builds muscle and improves immune function. Adults should aim for at least 150 minutes of moderate activity a week (such as brisk walking) — an easy way to start is on our ${a('en', '/sehat/walking/', 'walking')} and ${a('en', '/sehat/ghar-par-exercise/', 'home exercise')} pages.`, 'Obesity, especially around the belly, impairs immunity according to ICMR-NIN, and raises the risk of heart disease and diabetes. Managing weight slowly, with the right food and activity, is long-term protection.', `The body repairs itself during sleep. A fixed time to sleep and wake, less screen time before bed and some daylight in the day are explained on our ${a('en', '/sehat/dincharya/', 'daily routine')} page.`) },
      { h: 'Smoking, tobacco and alcohol', html: p('According to WHO, components of tobacco smoke weaken the immune system, which raises the risk of respiratory tract infections. WHO also notes that smoking is a known risk factor for severe disease in many respiratory infections and worsens outcomes in tuberculosis and pneumonia. Bidi, cigarette, hookah, gutka — no form is safe.', 'If quitting feels hard, call the Ministry of Health’s free National Tobacco Quit Line on <b>1800-11-2356</b>. With alcohol too, the less the better.') },
      { h: 'Hygiene — keep germs out', html: ul([
        'Wash hands well with soap and water before eating, after using the toilet, after coming home and after coughing or sneezing — palms, between fingers, nails and wrists.',
        'Drink safe water — boiled or from a reliable filter — and keep it covered.',
        'Cover your mouth and nose with a handkerchief or your elbow when you cough or sneeze.',
        'Wash raw vegetables and fruit; keep leftovers covered and cool.',
        'When ill, rest and keep a little distance from others — illness then spreads less at home.',
      ]) },
      { h: 'Kadha, chyawanprash and supplements — the truth, with respect', html: p('Kadha, turmeric milk and chyawanprash have been used in Indian homes for generations, and they can feel soothing in winter. We don’t mock them. It is only important to be clear:') + ul([
        'There is no firm scientific proof that any of them “cures” a disease or stops you from ever falling ill.',
        'Too much kadha (especially with strong spices) can cause acidity or a burning stomach in some people.',
        'People with diabetes should note that chyawanprash and many “health drinks” contain a lot of sugar.',
        'If you take blood thinners or BP/sugar medicines, or are pregnant, ask a doctor before starting any herb or supplement.',
        'Take vitamin tablets only when a test shows a deficiency and a doctor advises it.',
      ]) },
      { h: 'When to see a doctor', html: ul([
        'Infections keep coming back, or take much longer than usual to get better.',
        'Cough for more than two weeks, fever, night sweats or weight loss without reason.',
        'A child is not gaining weight, or has repeated diarrhoea or pneumonia.',
        'You have diabetes or kidney disease, or take a medicine that lowers immunity — ask your doctor separately about vaccines and protection.',
      ]) },
    ],
    faq: [
      ['What is the best food to boost immunity?', 'There is no single food. ICMR-NIN says vegetables and fruit enhance immune function, but the real benefit comes from a varied, balanced plate — grains, dal, vegetables, fruit, milk or curd and a few nuts.'],
      ['Does kadha increase immunity?', 'Kadha can be soothing in winter, but there is no firm scientific proof that it prevents or cures illness. The Ministry of AYUSH’s own advisory said it was not a treatment. Very spicy kadha can cause acidity.'],
      ['Should I take immunity booster tablets?', 'A healthy person usually does not need them. High doses of one vitamin have not been shown to help. If you suspect a deficiency, get tested and take them only on a doctor’s advice.'],
      ['How can I support my child’s immunity?', 'All vaccines on time (free at government centres), only breast milk for the first six months, then nourishing home food, active play, enough sleep and the habit of handwashing.'],
      ['Do adults need vaccines too?', 'Yes, some vaccines are meant for adults and older people, and vaccines such as Td are given in pregnancy at government check-ups. Your doctor can tell you which ones you need.'],
      ['Does smoking really lower immunity?', 'Yes. WHO says tobacco smoke weakens the immune system and raises the risk of respiratory infections, TB and pneumonia. Call 1800-11-2356 for free help to quit.'],
      ['Does exercise improve immunity?', 'ICMR-NIN says regular physical activity improves immune function. Brisk walking every day or light exercise at home is a good start.'],
    ],
  },
  hinglish: {
    title: 'Immunity Kaise Badhayein? Science Kya Kehta Hai, Kya Nahi | NextGrade',
    desc: 'Koi ek kadha ya goli immunity nahi badhati. ICMR-NIN, WHO aur Swasthya Mantralaya ke hisaab se jo sach mein madad karta hai — tike, thali, neend, kasrat, safai.',
    h1: '🛡️ Immunity Kaise Badhayein — Science Kya Kehta Hai',
    card: 'Koi jaadui cheez nahi — tike, sahi thali, neend, kasrat aur saaf-safai',
    lead: '"Immunity badhane wala kadha", "immunity booster goli", "ek chammach roz aur bimari paas nahi aayegi" — aisi baatein har taraf sunne ko milti hain. Sach thoda seedha hai: shareer ki raksha-vyavastha (immune system) kisi ek cheez se nahi, poori jeevanshaili se mazboot rehti hai. Is page par humne ICMR-National Institute of Nutrition, WHO aur Swasthya Mantralaya ki baaton se samjhaya hai ki kya sach mein madad karta hai aur kin daavon par bharosa nahi karna chahiye.',
    sections: [
      { h: 'Immunity asal mein hai kya?', html: p('Immunity shareer ki woh vyavastha hai jo bacteria, virus aur doosre keetanuon se ladti hai. Ismein khoon ki safed koshikayein, antibody, twacha, naak-gale ki jhilli, aanton ke achhe bacteria — bahut kuch shaamil hai. Yeh koi ek ang ya ek "button" nahi hai jise dabakar upar kiya ja sake.', 'Isliye vaigyanik "immunity boost karna" shabd se bachte hain. Behtar sawaal yeh hai: <b>main aisa kya karoon ki mera immune system theek se kaam karta rahe?</b> Iska jawab roz ki aadaton mein hai — aur unmein se kai baatein Bharat ki sarkari guideline mein saaf likhi hain.') },
      { h: 'Koi ek khana, kadha ya goli "immunity booster" nahi hai', html: p('Harvard ke poshan vibhag ke anusaar immune system bahut saari cheezon ke santulan par chalta hai — sirf khaane par nahi, aur kisi ek khaane ya poshak tatva par to bilkul nahi. Kisi ek vitamin ki bahut zyada matra lene se bhi fayda saabit nahi hua hai; zyada hamesha behtar nahi hota.', 'Covid ke samay AYUSH Mantralaya ne bhi "self-care" ki salah di thi, par usi salah mein saaf likha tha ki yeh kisi bimari ka ilaaj hone ka daava nahi karti. Yaani haldi wala doodh, tulsi-adrak ki chai jaisi gharelu cheezein aaram aur achhi aadat ka hissa ho sakti hain, par inhe tike ya doctor ke ilaaj ki jagah nahi rakhna chahiye.', '<b>Yaad rakhein:</b> jo product "100% immunity", "koi bimari nahi hogi" jaise daave kare, us par shaq karein. Aise daave science se saabit nahi hain.') },
      { h: 'Kya sach mein madad karta hai — ek nazar mein', html: t(['Aadat', 'Kyon zaroori', 'Aadhaar'], [
        ['Samay par saare tike', 'Kai gambhir bimariyon se sabse pakki suraksha', 'Swasthya Mantralaya (UIP)'],
        ['Sabzi-phal, daal aur vividh thali', 'ICMR-NIN ke anusaar sabziyan-phal immune kaam ko behtar karte hain aur sankraman ka khatra ghatate hain', 'ICMR-NIN 2024'],
        ['Roz ki kasrat', 'ICMR-NIN ke anusaar niyamit shaaririk gatividhi immune kaam ko behtar karti hai', 'ICMR-NIN 2024'],
        ['Sahi vazan', 'ICMR-NIN ke anusaar motapa immunity ko kamzor karta hai', 'ICMR-NIN 2024'],
        ['Dhumrapaan-tambaaku se doori', 'WHO ke anusaar tambaaku ka dhuaan immune system ko kamzor karta hai, saans ke sankraman ka khatra badhata hai', 'WHO'],
        ['Poori neend', 'Neend ko sehat ki buniyaadi zaroorat maana jaata hai', 'Harvard va anya'],
        ['Haath dhona, saaf paani', 'Keetanu shareer tak pahunchein hi nahi', 'WHO'],
      ]) },
      { h: 'Tike — sabse bharosemand suraksha', html: p('Immune system ko kisi bimari se ladna "sikhane" ka sabse pakka aur jaancha-parkha tareeka tika hai. Bharat Sarkar ke Universal Immunization Programme (UIP) mein bachchon aur garbhvati mahilaon ko sarkari aspatalon aur anganwadi/swasthya kendron par muft tike lagte hain. Swasthya Mantralaya ke anusaar yeh karyakram 12 aisi bimariyon se bachaav karta hai jinhe tike se roka ja sakta hai — jaise TB, diphtheria, kaali khaansi, tetanus, polio, khasra, rubella, hepatitis-B, rotavirus se hone wale dast aur Hib se hone wala pneumonia; kuch tike (jaise Japanese encephalitis) sirf un zilon mein jahan yeh bimari hoti hai.') + ul([
        'Bachche ka tikakaran card sambhaalkar rakhein; koi tika chhoot gaya ho to ANM, ASHA didi ya nazdeeki swasthya kendra se poochein — chhoote tike baad mein bhi lag sakte hain.',
        'Sarkar ka U-WIN portal garbhvati mahilaon aur janm se 17 saal tak ke bachchon ke tikon ka digital record rakhta hai.',
        'Garbhavastha mein lagne wale tike (jaise Td) sarkari jaanch ke dauraan muft milte hain.',
        'Badon aur buzurgon ke liye bhi kuch tike hote hain (jaise flu ya pneumonia se jude) — kaun-sa aapke liye zaroori hai, yeh umar aur bimari par nirbhar hai, isliye doctor se poochein.',
      ]) },
      { h: 'Thali mein kya rakhein', html: p(`ICMR-NIN ki 2024 ki guideline kehti hai ki sabziyan aur phal vitamin, khanij aur fibre dete hain, aanton ke achhe bacteria ko badhava dete hain, immune kaam ko behtar karte hain aur sankraman ka khatra ghatate hain. Isliye roz ki thali mein alag-alag rang ki sabziyan, mausami phal, daal ya doosre protein, saabut anaaj aur thode meve-beej hone chahiye. Poori matra ${a('hinglish', '/sehat/diet-plan/', 'Bharatiya diet plan')} wale page par hai.`, `Protein shareer ki marammat aur raksha-koshikaon ke liye zaroori hai — daal, doodh-dahi, paneer, anda, machhli, soyabean. Roz kitna chahiye, yeh ${a('hinglish', '/sehat/protein-wale-khane/', 'protein wale khane')} page par dekhein. Bahut zyada tala, meetha aur packet wala khana kam karein — ICMR-NIN aise khaane ko motape aur bimariyon se jodta hai.`, `Vitamin-D ke liye dhoop aur sahi khana zaroori hai — ${a('hinglish', '/sehat/calcium-vitamin-d/', 'calcium aur vitamin-D')} page dekhein. Koi supplement khud se lambe samay tak na lein; kami ho to jaanch ke baad doctor batayenge.`) },
      { h: 'Neend, kasrat aur vazan', html: p(`ICMR-NIN ke anusaar niyamit shaaririk gatividhi vazan sambhaalti hai, maanspeshiyan badhati hai aur immune kaam ko behtar karti hai. Badon ke liye hafte mein kam se kam 150 minute madhyam kasrat (jaise tez chalna) ka lakshya rakhein — shuru karne ka aasaan tareeka ${a('hinglish', '/sehat/walking/', 'walking')} aur ${a('hinglish', '/sehat/ghar-par-exercise/', 'ghar par exercise')} page par hai.`, 'Motapa, khaaskar pet ka motapa, ICMR-NIN ke anusaar immunity ko kamzor karta hai aur dil ki bimari, diabetes jaise khatre badhata hai. Dheere-dheere, sahi khaane aur kasrat se vazan sambhaalna lambe samay ki suraksha hai.', `Neend mein shareer apni marammat karta hai. Roz ek tay samay par sona-jaagna, sone se pehle screen kam karna aur din mein thodi dhoop lena — inke baare mein ${a('hinglish', '/sehat/dincharya/', 'dincharya')} page par vistaar se likha hai.`) },
      { h: 'Dhumrapaan, tambaaku aur sharaab', html: p('WHO ke anusaar tambaaku ke dhuein ke tatva immune system ko kamzor karte hain, jisse saans ki nali ke sankraman ka khatra badhta hai. WHO yeh bhi batata hai ki dhumrapaan kai saans ke sankramanon mein gambhir bimari ka jaana-maana kaaran hai aur TB va pneumonia mein nateeje kharaab karta hai. Beedi, cigarette, hookah, gutkha — koi bhi roop surakshit nahi hai.', 'Chhodna mushkil lage to Swasthya Mantralaya ki muft National Tobacco Quit Line <b>1800-11-2356</b> par phone karein. Sharaab bhi jitni kam, utna behtar.') },
      { h: 'Saaf-safai — keetanu andar hi na jaayein', html: ul([
        'Khaane se pehle, shauch ke baad, bahar se aakar aur khaansne-chheenkne ke baad saabun-paani se achhi tarah haath dhoyein — hatheli, ungliyon ke beech, naakhoon aur kalaai tak.',
        'Peene ka paani saaf ho — ubla ya bharosemand filter ka. Dhakkar rakhein.',
        'Khaanste-chheenkte samay munh-naak ko rumaal ya kohni se dhakein.',
        'Kachchi sabzi-phal dhokar khaayein; bacha khana dhakkar aur thandi jagah rakhein.',
        'Beemaar hon to aaraam karein aur doosron se thodi doori rakhein — isse ghar mein bimari kam phailti hai.',
      ]) },
      { h: 'Kadha, chyawanprash aur supplement — samman ke saath sach', html: p('Bharatiya gharon mein kadha, haldi wala doodh, chyawanprash jaisi cheezein peedhiyon se chalti aayi hain, aur sardi mein yeh aaraam deti hain. Hum inka mazaak nahi udaate. Bas itna saaf rakhna zaroori hai:') + ul([
        'Inmein se kisi se koi bimari "theek" hone ya "kabhi beemaar na padne" ka pakka vaigyanik saboot nahi hai.',
        'Bahut zyada kadha (khaaskar tez masalon wala) kuch logon mein pet mein jalan ya acidity kar sakta hai.',
        'Diabetes wale dhyaan dein — chyawanprash aur kai "health drink" mein kaafi cheeni hoti hai.',
        'Khoon patla karne ki dawa, BP/sugar ki dawa chal rahi ho ya pregnancy ho to koi bhi jadi-booti ya supplement shuru karne se pehle doctor se poochein.',
        'Vitamin ki goliyan tabhi, jab jaanch mein kami nikle aur doctor kahein.',
      ]) },
      { h: 'Doctor ko kab dikhayein', html: ul([
        'Baar-baar sankraman ho rahe hon, ya theek hone mein bahut zyada samay lag raha ho.',
        'Do hafte se zyada khaansi, bukhaar, raat ko paseena ya bina wajah vazan ghatna.',
        'Bachche ka vazan nahi badh raha, baar-baar dast ya pneumonia.',
        'Diabetes, kidney ki bimari ya koi aisi dawa chal rahi ho jo immunity ghatati hai — aise mein tikon aur bachaav ke baare mein doctor se alag se poochein.',
      ]) },
    ],
    faq: [
      ['Immunity badhane ke liye sabse achha khana kaun-sa hai?', 'Koi ek khana nahi. ICMR-NIN ke anusaar sabziyan-phal immune kaam ko behtar karte hain, par asli fayda vividh aur santulit thali se hota hai — anaaj, daal, sabzi, phal, doodh-dahi aur thode meve.'],
      ['Kya kadha peene se immunity badhti hai?', 'Kadha sardi mein aaraam de sakta hai, par isse bimari na hone ya theek hone ka pakka vaigyanik saboot nahi hai. AYUSH Mantralaya ki apni salah mein bhi likha tha ki yeh ilaaj ka daava nahi hai. Zyada masaledaar kadha pet mein jalan kar sakta hai.'],
      ['Kya immunity booster goliyan leni chahiye?', 'Swasth vyakti ko aam taur par nahi. Kisi ek vitamin ki zyada matra se fayda saabit nahi hai. Kami ka shaq ho to jaanch karayein aur doctor ki salah se hi lein.'],
      ['Bachchon ki immunity ke liye kya karein?', 'Samay par saare tike (sarkari kendron par muft), chhah mahine tak sirf maa ka doodh, uske baad ghar ka poshak khana, khel-kood, poori neend aur haath dhone ki aadat.'],
      ['Kya badon ko bhi tike lagwane chahiye?', 'Haan, kuch tike badon aur buzurgon ke liye bhi hote hain, aur pregnancy mein Td jaise tike sarkari jaanch mein lagte hain. Kaun-sa aapke liye zaroori hai, yeh doctor umar aur sehat dekhkar batayenge.'],
      ['Kya dhumrapaan se sach mein immunity ghatti hai?', 'Haan. WHO ke anusaar tambaaku ka dhuaan immune system ko kamzor karta hai aur saans ke sankraman, TB va pneumonia mein khatra badhata hai. Chhodne ke liye 1800-11-2356 par muft madad lein.'],
      ['Kya kasrat se immunity behtar hoti hai?', 'ICMR-NIN ke anusaar niyamit shaaririk gatividhi immune kaam ko behtar karti hai. Roz tez chalna ya ghar par halki kasrat achhi shuruaat hai.'],
    ],
  },
};

/* ───────────────────────── 2. Kamar dard exercise ───────────────────────── */
const BACK = {
  slug: 'kamar-dard-exercise', emoji: '🧘', updated: '2027-01-01',
  sources: [WHO_LBP, NICE, NHS_BP, NHS_TIPS, CUH, CMAJ],
  hi: {
    title: 'कमर दर्द की एक्सरसाइज़ — घर पर आसान कसरत, कब डॉक्टर | NextGrade',
    desc: 'कमर के निचले दर्द में क्या करें: सक्रिय रहें, 5 आसान कसरतें कैसे करें, बैठने-उठाने के सही तरीक़े, और वे ख़तरे के लक्षण जिनमें तुरंत डॉक्टर के पास जाना है।',
    h1: '🧘 कमर दर्द की एक्सरसाइज़ — घर पर आसान कसरत',
    card: 'सक्रिय रहें, 5 आसान कसरतें, सही बैठना-उठाना और ख़तरे के लक्षण',
    lead: 'कमर के निचले हिस्से में दर्द बहुत आम है — लंबे समय तक बैठकर काम करने वालों, भारी सामान उठाने वालों, घर का काम करने वालों और बुज़ुर्गों, सबको कभी न कभी होता है। अच्छी ख़बर यह है कि ज़्यादातर कमर दर्द किसी गंभीर बीमारी से नहीं होता और कुछ हफ़्तों में काफ़ी बेहतर हो जाता है। इस पेज पर WHO, ब्रिटेन के NICE और NHS की सलाह के आधार पर बताया है कि दर्द में क्या करें, कौन-सी आसान कसरतें मदद करती हैं, और किन लक्षणों में बिना देर किए डॉक्टर के पास जाना है।',
    sections: [
      { h: 'पहले यह पढ़ें — तुरंत डॉक्टर या इमरजेंसी कब', html: p('ब्रिटेन की सरकारी स्वास्थ्य सेवा (NHS) के अनुसार कमर दर्द के साथ नीचे में से कोई भी लक्षण हो तो <b>घर पर कसरत न करें, तुरंत अस्पताल की इमरजेंसी जाएँ या 108/112 पर फ़ोन करें</b>:') + ul([
        'पेशाब या शौच पर नियंत्रण न रहना, या पेशाब बिल्कुल न उतरना।',
        'गुदा (पीछे) या जननांगों के आसपास सुन्नपन या झनझनाहट।',
        'दोनों पैरों में सुन्नपन या झनझनाहट, या पैरों में ऐसी कमज़ोरी कि चलना मुश्किल हो।',
      ]) + p('ये लक्षण नसों पर गंभीर दबाव (कॉडा इक्विना सिंड्रोम) का संकेत हो सकते हैं, जिसमें समय पर इलाज बहुत ज़रूरी है। इनके अलावा इन हालात में भी जल्दी डॉक्टर को दिखाएँ:') + ul([
        'कमर दर्द के साथ बुख़ार, या बिना वजह वज़न घटना।',
        'गिरने, दुर्घटना या चोट के बाद दर्द।',
        'पहले कभी कैंसर रहा हो और अब नया कमर दर्द शुरू हुआ हो।',
        '50 साल की उम्र के बाद पहली बार नया, लगातार बढ़ता दर्द।',
        'दर्द आराम करने पर भी कम न हो, रात में नींद तोड़ दे, या छाती/पेट के दर्द के साथ हो।',
        'कुछ हफ़्तों में कोई सुधार न हो, या दर्द घुटने के नीचे तक पैर में जाए।',
      ]) },
      { h: 'ज़्यादातर कमर दर्द ठीक क्यों हो जाता है', html: p('ज़्यादातर कमर दर्द "नॉन-स्पेसिफ़िक" होता है — यानी यह किसी हड्डी के टूटने, संक्रमण या बीमारी से नहीं, बल्कि मांसपेशियों, जोड़ों और नसों की आम खिंचाव-अकड़न से होता है। कनाडा की मेडिकल जर्नल (CMAJ) में 2024 में छपे एक बड़े विश्लेषण के अनुसार नए कमर दर्द वाले लोगों का दर्द और रोज़ के काम में दिक़्क़त आमतौर पर कुछ हफ़्तों में तेज़ी से घटती है, हालाँकि कुछ लोगों में थोड़ा दर्द बना रह सकता है और दोबारा होना भी आम है।', 'WHO ने दिसंबर 2023 में 3 महीने से पुराने कमर दर्द (क्रॉनिक लो बैक पेन) पर पहली बार गाइडलाइन जारी की। उसकी मुख्य बातें हैं — दर्द को समझाने और ख़ुद सँभालने की शिक्षा, व्यायाम कार्यक्रम, और इलाज की शुरुआत सबसे कम दख़ल और सबसे कम नुक़सान वाले तरीक़े से।') },
      { h: 'सबसे ज़रूरी सलाह — बिस्तर पर न पड़े रहें, सक्रिय रहें', html: p('पहले लोग कमर दर्द में कई दिन बिस्तर पर आराम करने को कहते थे। अब NICE (ब्रिटेन की स्वास्थ्य गाइडलाइन संस्था) और NHS की सलाह उलटी है: <b>जितना हो सके, रोज़ के सामान्य काम करते रहें</b>। हल्की चहल-क़दमी, घर के छोटे काम और धीरे-धीरे कसरत मांसपेशियों को ढीला और मज़बूत रखती है; लंबा आराम अकड़न बढ़ाता है।') + ul([
        'दर्द हो तब भी घर में थोड़ा-थोड़ा चलते रहें; हर 30–45 मिनट बैठने के बाद उठकर टहलें।',
        'दर्द थोड़ा-बहुत होना ठीक है; हलचल से कमर को नुक़सान नहीं होता। पर कोई काम दर्द को बहुत तेज़ कर दे तो उसे थोड़ा कम करें।',
        `जैसे-जैसे आराम मिले, ${a('hi', '/sehat/walking/', 'तेज़ चलना')} बढ़ाएँ — चलना कमर के लिए सबसे आसान कसरत है।`,
        'NICE के अनुसार आम कमर दर्द में हर बार X-ray या MRI की ज़रूरत नहीं होती — डॉक्टर ज़रूरत देखकर ही जाँच लिखते हैं।',
      ]) },
      { h: '5 आसान कसरतें — कैसे करें', html: p('ये कसरतें ब्रिटेन के NHS अस्पतालों की फ़िज़ियोथेरेपी पर्चियों में आम हैं। ज़मीन पर चटाई या सख़्त बिस्तर पर करें। धीरे-धीरे करें, साँस रोकें नहीं। हल्का खिंचाव ठीक है, पर दर्द बढ़े तो वहीं रुक जाएँ।') + t(['कसरत', 'कैसे करें', 'कितनी बार'], [
        ['1. घुटना छाती की ओर', 'पीठ के बल लेटें, घुटने मोड़ें, पैर ज़मीन पर। एक घुटने को दोनों हाथों से (जाँघ के पीछे पकड़कर) धीरे से छाती की ओर लाएँ, जब तक कमर के निचले हिस्से में हल्का खिंचाव लगे। कुछ सेकंड रुकें, फिर दूसरा पैर।', 'हर पैर 5–10 बार'],
        ['2. पेल्विक टिल्ट', 'पीठ के बल, घुटने मुड़े। पेट की मांसपेशियाँ कसें और कमर के निचले हिस्से को ज़मीन की ओर दबाएँ। 5 सेकंड रुकें, फिर ढीला छोड़ें।', '5–10 बार'],
        ['3. घुटने दाएँ-बाएँ (नी रोल)', 'पीठ के बल, घुटने मुड़े और साथ-साथ। कंधे ज़मीन पर रखते हुए दोनों घुटनों को धीरे से एक तरफ़ गिराएँ, फिर बीच में लाकर दूसरी तरफ़।', 'हर तरफ़ 5–10 बार'],
        ['4. ब्रिज', 'पीठ के बल, घुटने मुड़े, पैर कूल्हे जितनी दूरी पर। कूल्हे धीरे से ऊपर उठाएँ ताकि कंधे से घुटने तक एक सीधी रेखा बने। 2–3 सेकंड रुकें, धीरे से नीचे आएँ।', '5–10 बार'],
        ['5. रोज़ चलना', 'समतल रास्ते पर आरामदायक चाल से 10 मिनट से शुरू करें और हफ़्ते-दर-हफ़्ते बढ़ाएँ।', 'रोज़'],
      ]) + p('शुरुआत में दिन में एक बार करें। 1–2 हफ़्ते में आराम से होने लगें तो दिन में दो बार कर सकते हैं। कसरत के अगले दिन हल्की अकड़न आम है; पर अगर पूरे दिन दर्द पहले से बहुत ज़्यादा रहे तो संख्या घटाएँ और डॉक्टर या फ़िज़ियोथेरेपिस्ट से पूछें।', `पूरे शरीर की ताक़त के लिए ${a('hi', '/sehat/ghar-par-exercise/', 'घर पर एक्सरसाइज़')} वाला 4 हफ़्ते का प्लान भी देख सकते हैं — पर दर्द के दिनों में पहले ऊपर वाली हल्की कसरतें ही करें।`) },
      { h: 'बैठना, फ़ोन और डेस्क — रोज़ की आदतें', html: ul([
        'कुर्सी पर पूरा पीछे तक बैठें, कमर को सहारा मिले; ज़रूरत हो तो कमर के पीछे छोटा तकिया या मोड़ा हुआ तौलिया रखें।',
        'पैर ज़मीन पर सपाट रहें; स्क्रीन आँखों की सीध में हो ताकि गर्दन और कमर झुकें नहीं।',
        'फ़ोन को आँखों के पास ऊपर उठाकर देखें, घंटों सिर झुकाकर नहीं।',
        'लगातार लंबे समय तक एक ही मुद्रा में न रहें — हर आधे-पौन घंटे में उठें, थोड़ा टहलें, कंधे और कमर हिलाएँ।',
        'गाड़ी या बाइक पर लंबी यात्रा में बीच-बीच में रुककर चलें।',
        'सोने के लिए ऐसा गद्दा जो आपको आराम दे; करवट लेकर सोएँ तो घुटनों के बीच तकिया रख सकते हैं।',
      ]) },
      { h: 'सामान उठाने का सही तरीक़ा', html: ol([
        'उठाने से पहले सोचें — सामान बहुत भारी हो तो किसी की मदद लें या हिस्सों में उठाएँ।',
        'पैर थोड़े फैलाएँ, एक पैर हल्का आगे रखें ताकि संतुलन बने।',
        'कमर से नहीं, घुटने मोड़कर नीचे जाएँ; सामान को शरीर के पास पकड़ें।',
        'उठते समय कमर को मोड़ें या मरोड़ें नहीं; मुड़ना हो तो पैरों से घूमें।',
        'सामान को सीने के पास रखकर चलें, हाथ फैलाकर नहीं।',
      ]) },
      { h: 'ये चीज़ें भी मदद करती हैं', html: ul([
        'दर्द के शुरुआती दिनों में कुछ लोगों को गरम पानी की बोतल या गुनगुने सेक से आराम मिलता है — त्वचा पर सीधे बहुत गरम चीज़ न रखें।',
        `सही वज़न कमर पर बोझ कम करता है — ${a('hi', '/sehat/diet-plan/', 'संतुलित आहार')} और रोज़ की हलचल दोनों ज़रूरी हैं।`,
        'तनाव और नींद की कमी दर्द को ज़्यादा महसूस कराते हैं — पूरी नींद और हल्की साँस वाली कसरतें मदद कर सकती हैं।',
        'धूम्रपान छोड़ना पूरे शरीर की सेहत के लिए अच्छा है।',
      ]) + p('दर्द की कोई भी दवा — गोली, मलहम या इंजेक्शन — डॉक्टर की सलाह से ही लें। किडनी, पेट के अल्सर, दिल की बीमारी या गर्भावस्था में कई दर्द-निवारक दवाएँ सुरक्षित नहीं होतीं।') },
    ],
    faq: [
      ['कमर दर्द में आराम करना चाहिए या चलना चाहिए?', 'NICE और NHS के अनुसार जितना हो सके रोज़ के सामान्य काम करते रहें और थोड़ा-थोड़ा चलें। कई दिन बिस्तर पर पड़े रहने से अकड़न बढ़ती है।'],
      ['कमर दर्द कितने दिन में ठीक होता है?', 'ज़्यादातर नया कमर दर्द कुछ हफ़्तों में काफ़ी बेहतर हो जाता है, हालाँकि कुछ लोगों में थोड़ा दर्द रह सकता है और दोबारा भी हो सकता है। कुछ हफ़्तों में सुधार न हो तो डॉक्टर को दिखाएँ।'],
      ['कमर दर्द में कौन-सी कसरत सबसे अच्छी है?', 'कोई एक कसरत सबके लिए सबसे अच्छी नहीं है। घुटना छाती की ओर, पेल्विक टिल्ट, नी रोल, ब्रिज और रोज़ चलना — ये आसान शुरुआत हैं। जो आपको आराम दे और रोज़ कर सकें, वही सबसे अच्छी।'],
      ['क्या कमर दर्द में X-ray या MRI ज़रूरी है?', 'आम कमर दर्द में हर बार नहीं। NICE के अनुसार ग़ैर-विशेषज्ञ स्तर पर इमेजिंग रूटीन में नहीं करानी चाहिए। डॉक्टर ख़तरे के लक्षण या ख़ास ज़रूरत देखकर ही जाँच लिखते हैं।'],
      ['कमर दर्द कब ख़तरनाक होता है?', 'पेशाब-शौच पर नियंत्रण न रहना, गुदा या जननांगों के पास सुन्नपन, दोनों पैरों में सुन्नपन या कमज़ोरी — ये इमरजेंसी हैं। बुख़ार, चोट के बाद दर्द, कैंसर का इतिहास या बिना वजह वज़न घटना हो तो भी जल्दी डॉक्टर को दिखाएँ।'],
      ['लंबे समय तक बैठने से कमर दर्द हो तो क्या करें?', 'हर 30–45 मिनट में उठकर टहलें, कुर्सी पर पूरा पीछे बैठें, कमर को सहारा दें, स्क्रीन आँखों की सीध में रखें और रोज़ हल्की कसरत करें।'],
      ['क्या कमर दर्द में योग कर सकते हैं?', 'हल्के, धीरे किए जाने वाले आसन कई लोगों को आराम देते हैं, पर आगे की ओर ज़्यादा झुकने या मरोड़ने वाले आसन दर्द बढ़ा सकते हैं। दर्द तेज़ हो तो पहले डॉक्टर या प्रशिक्षित योग शिक्षक से पूछें।'],
    ],
  },
  en: {
    title: 'Lower Back Pain Exercises at Home — When to See a Doctor | NextGrade',
    desc: 'What to do for lower back pain: keep active, 5 easy exercises with how-to, sitting and lifting tips, and the warning signs that need a doctor straight away.',
    h1: '🧘 Lower Back Pain Exercises — Easy Moves at Home',
    card: 'Stay active, 5 easy exercises, sitting and lifting right, and warning signs',
    lead: 'Pain in the lower back is very common — people who sit for long hours, lift heavy loads, do housework, and older people all get it at some point. The good news is that most back pain is not caused by a serious disease and gets much better within a few weeks. Based on advice from WHO, the UK’s NICE and the NHS, this page explains what to do when your back hurts, which simple exercises help, and which symptoms mean you should see a doctor without delay.',
    sections: [
      { h: 'Read this first — when to get urgent help', html: p('According to the UK’s National Health Service (NHS), if you have back pain with any of the following, <b>do not exercise at home — go to a hospital emergency department straight away or call 108/112</b>:') + ul([
        'Loss of control of your bladder or bowels, or being unable to pass urine.',
        'Numbness or tingling around your bottom (anus) or genitals.',
        'Numbness or tingling in both legs, or weakness in the legs that makes walking hard.',
      ]) + p('These can be signs of serious pressure on the nerves (cauda equina syndrome), where quick treatment matters a great deal. Also see a doctor soon in these situations:') + ul([
        'Back pain with fever, or weight loss without reason.',
        'Pain after a fall, accident or injury.',
        'A past history of cancer and new back pain now.',
        'New, steadily worsening pain starting for the first time after age 50.',
        'Pain that does not ease with rest, wakes you at night, or comes with chest or tummy pain.',
        'No improvement in a few weeks, or pain spreading down the leg below the knee.',
      ]) },
      { h: 'Why most back pain gets better', html: p('Most back pain is “non-specific” — it is not from a broken bone, infection or disease, but from the ordinary strain and stiffness of muscles, joints and nerves. A large analysis published in 2024 in the Canadian Medical Association Journal (CMAJ) found that in people with new back pain, pain and trouble with daily activities usually fall quickly within weeks, though some people keep a little pain and flare-ups are common.', 'In December 2023 WHO released its first guideline on chronic low back pain (pain lasting more than 3 months). Its key points: education so people understand the pain and can manage it themselves, exercise programmes, and starting care with the least invasive and least potentially harmful options.') },
      { h: 'The most important advice — don’t stay in bed, keep moving', html: p('People used to be told to rest in bed for days with back pain. The advice from NICE (the UK’s guideline body) and the NHS is now the opposite: <b>carry on with your normal daily activities as much as you can</b>. Gentle walking, small household jobs and gradual exercise keep muscles loose and strong; long rest makes stiffness worse.') + ul([
        'Keep moving around the house a little even when it hurts; after every 30–45 minutes of sitting, get up and walk.',
        'Some pain is fine; movement does not damage your back. But if one activity makes the pain much worse, do a little less of it.',
        `As you feel better, build up ${a('en', '/sehat/walking/', 'brisk walking')} — walking is the easiest exercise for the back.`,
        'According to NICE, ordinary back pain does not need an X-ray or MRI every time — doctors order scans only when there is a reason.',
      ]) },
      { h: '5 easy exercises — how to do them', html: p('These exercises are common in NHS hospital physiotherapy leaflets. Do them on a mat on the floor or on a firm bed. Move slowly and don’t hold your breath. A gentle stretch is fine, but stop if the pain gets worse.') + t(['Exercise', 'How to do it', 'How many'], [
        ['1. Knee to chest', 'Lie on your back with knees bent and feet on the floor. Hold behind one thigh with both hands and gently bring that knee towards your chest until you feel a mild stretch in your lower back. Hold for a few seconds, then change legs.', '5–10 times each leg'],
        ['2. Pelvic tilt', 'Lie on your back, knees bent. Tighten your tummy muscles and press your lower back towards the floor. Hold for 5 seconds, then relax.', '5–10 times'],
        ['3. Knee rolls', 'Lie on your back with knees bent and together. Keeping your shoulders on the floor, slowly let both knees fall to one side, bring them back to the middle, then to the other side.', '5–10 times each side'],
        ['4. Bridge', 'Lie on your back, knees bent, feet hip-width apart. Slowly lift your hips so your body makes a straight line from shoulders to knees. Hold 2–3 seconds, then lower slowly.', '5–10 times'],
        ['5. Daily walking', 'Start with 10 minutes at a comfortable pace on level ground and add a little each week.', 'Every day'],
      ]) + p('At first do them once a day. If they feel easy after 1–2 weeks, you can do them twice a day. Mild stiffness the next day is common; but if the pain stays much worse all day, do fewer and ask a doctor or physiotherapist.', `For overall strength you can also look at the 4-week plan on our ${a('en', '/sehat/ghar-par-exercise/', 'home exercise')} page — but on painful days, stick to the gentle exercises above first.`) },
      { h: 'Sitting, phones and desks — daily habits', html: ul([
        'Sit right back in your chair so your lower back is supported; if needed, put a small cushion or rolled towel behind it.',
        'Keep your feet flat on the floor and the screen at eye level so your neck and back don’t bend forward.',
        'Hold your phone up near eye level instead of looking down for hours.',
        'Don’t stay in one position for long — every half hour or so, get up, walk a little, move your shoulders and back.',
        'On long car or bike journeys, stop now and then and walk.',
        'Use a mattress that feels comfortable; if you sleep on your side, a pillow between your knees may help.',
      ]) },
      { h: 'How to lift safely', html: ol([
        'Think before you lift — if the load is very heavy, get help or carry it in parts.',
        'Stand with feet a little apart, one foot slightly forward for balance.',
        'Bend your knees, not your back, to go down; hold the load close to your body.',
        'Don’t twist your back while lifting; if you need to turn, move your feet.',
        'Carry the load close to your chest, not at arm’s length.',
      ]) },
      { h: 'Other things that help', html: ul([
        'In the first days of pain, some people find a hot water bottle or warm compress soothing — don’t put anything very hot directly on the skin.',
        `A healthy weight takes load off the back — a ${a('en', '/sehat/diet-plan/', 'balanced diet')} and daily movement both matter.`,
        'Stress and poor sleep make pain feel worse — enough sleep and gentle breathing exercises can help.',
        'Stopping smoking is good for the health of your whole body.',
      ]) + p('Take any pain medicine — tablet, gel or injection — only on a doctor’s advice. Many painkillers are not safe with kidney disease, stomach ulcers, heart disease or in pregnancy.') },
    ],
    faq: [
      ['Should I rest or walk with back pain?', 'NICE and the NHS advise carrying on with normal daily activities as much as you can and walking a little at a time. Staying in bed for days makes stiffness worse.'],
      ['How long does back pain take to get better?', 'Most new back pain gets much better within a few weeks, though some people keep a little pain and it can come back. If there is no improvement in a few weeks, see a doctor.'],
      ['Which exercise is best for back pain?', 'No single exercise is best for everyone. Knee to chest, pelvic tilt, knee rolls, bridges and daily walking are easy starting points. The best one is the one that eases you and that you can do every day.'],
      ['Do I need an X-ray or MRI for back pain?', 'Not every time for ordinary back pain. NICE says imaging should not be offered routinely in non-specialist settings. Doctors order scans when there are warning signs or a specific need.'],
      ['When is back pain dangerous?', 'Loss of bladder or bowel control, numbness around the bottom or genitals, and numbness or weakness in both legs are emergencies. Also see a doctor soon if there is fever, pain after an injury, a history of cancer or unexplained weight loss.'],
      ['What should I do if sitting for long gives me back pain?', 'Get up and walk every 30–45 minutes, sit right back in your chair with the lower back supported, keep the screen at eye level and do gentle exercise daily.'],
      ['Can I do yoga for back pain?', 'Gentle, slow poses ease many people, but poses with deep forward bends or twists can make the pain worse. If the pain is severe, ask a doctor or a trained yoga teacher first.'],
    ],
  },
  hinglish: {
    title: 'Kamar Dard ki Exercise — Ghar par Kasrat, Kab Doctor | NextGrade',
    desc: 'Kamar ke nichle dard mein kya karein: active rahein, 5 aasaan kasratein kaise karein, baithne-uthane ke sahi tareeke, aur khatre ke lakshan jinmein turant doctor.',
    h1: '🧘 Kamar Dard ki Exercise — Ghar par Aasaan Kasrat',
    card: 'Active rahein, 5 aasaan kasratein, sahi baithna-uthana aur khatre ke lakshan',
    lead: 'Kamar ke nichle hisse mein dard bahut aam hai — lambe samay tak baithkar kaam karne walon, bhaari saamaan uthane walon, ghar ka kaam karne walon aur buzurgon, sabko kabhi na kabhi hota hai. Achhi khabar yeh hai ki zyaadatar kamar dard kisi gambhir bimari se nahi hota aur kuch hafton mein kaafi behtar ho jaata hai. Is page par WHO, Britain ke NICE aur NHS ki salah ke aadhaar par bataya hai ki dard mein kya karein, kaun-si aasaan kasratein madad karti hain, aur kin lakshanon mein bina der kiye doctor ke paas jaana hai.',
    sections: [
      { h: 'Pehle yeh padhein — turant doctor ya emergency kab', html: p('Britain ki sarkari swasthya seva (NHS) ke anusaar kamar dard ke saath neeche mein se koi bhi lakshan ho to <b>ghar par kasrat na karein, turant aspatal ki emergency jaayein ya 108/112 par phone karein</b>:') + ul([
        'Peshaab ya shauch par niyantran na rehna, ya peshaab bilkul na utarna.',
        'Guda (peeche) ya jananangon ke aaspaas sunnpan ya jhanjhanahat.',
        'Dono pairon mein sunnpan ya jhanjhanahat, ya pairon mein aisi kamzori ki chalna mushkil ho.',
      ]) + p('Yeh lakshan nason par gambhir dabaav (cauda equina syndrome) ka sanket ho sakte hain, jismein samay par ilaaj bahut zaroori hai. Inke alaava in haalaat mein bhi jaldi doctor ko dikhayein:') + ul([
        'Kamar dard ke saath bukhaar, ya bina wajah vazan ghatna.',
        'Girne, durghatna ya chot ke baad dard.',
        'Pehle kabhi cancer raha ho aur ab naya kamar dard shuru hua ho.',
        '50 saal ki umar ke baad pehli baar naya, lagaataar badhta dard.',
        'Dard aaraam karne par bhi kam na ho, raat mein neend tod de, ya chhaati/pet ke dard ke saath ho.',
        'Kuch hafton mein koi sudhaar na ho, ya dard ghutne ke neeche tak pair mein jaaye.',
      ]) },
      { h: 'Zyaadatar kamar dard theek kyon ho jaata hai', html: p('Zyaadatar kamar dard "non-specific" hota hai — yaani yeh kisi haddi ke tootne, sankraman ya bimari se nahi, balki maanspeshiyon, jodon aur nason ki aam khinchaav-akdan se hota hai. Canada ki medical journal (CMAJ) mein 2024 mein chhape ek bade vishleshan ke anusaar naye kamar dard wale logon ka dard aur roz ke kaam mein dikkat aam taur par kuch hafton mein tezi se ghatti hai, halaanki kuch logon mein thoda dard bana reh sakta hai aur dobaara hona bhi aam hai.', 'WHO ne December 2023 mein 3 mahine se purane kamar dard (chronic low back pain) par pehli baar guideline jaari ki. Uski mukhya baatein hain — dard ko samjhane aur khud sambhaalne ki shiksha, vyayam karyakram, aur ilaaj ki shuruaat sabse kam dakhal aur sabse kam nuksaan wale tareeke se.') },
      { h: 'Sabse zaroori salah — bistar par na pade rahein, active rahein', html: p('Pehle log kamar dard mein kai din bistar par aaraam karne ko kehte the. Ab NICE (Britain ki health guideline sanstha) aur NHS ki salah ulti hai: <b>jitna ho sake, roz ke saamanya kaam karte rahein</b>. Halki chahal-kadmi, ghar ke chhote kaam aur dheere-dheere kasrat maanspeshiyon ko dheela aur mazboot rakhti hai; lamba aaraam akdan badhata hai.') + ul([
        'Dard ho tab bhi ghar mein thoda-thoda chalte rahein; har 30–45 minute baithne ke baad uthkar tehlein.',
        'Dard thoda-bahut hona theek hai; halchal se kamar ko nuksaan nahi hota. Par koi kaam dard ko bahut tez kar de to use thoda kam karein.',
        `Jaise-jaise aaraam mile, ${a('hinglish', '/sehat/walking/', 'tez chalna')} badhayein — chalna kamar ke liye sabse aasaan kasrat hai.`,
        'NICE ke anusaar aam kamar dard mein har baar X-ray ya MRI ki zaroorat nahi hoti — doctor zaroorat dekhkar hi jaanch likhte hain.',
      ]) },
      { h: '5 aasaan kasratein — kaise karein', html: p('Yeh kasratein Britain ke NHS aspatalon ki physiotherapy parchiyon mein aam hain. Zameen par chatai ya sakht bistar par karein. Dheere-dheere karein, saans rokein nahi. Halka khinchaav theek hai, par dard badhe to wahin ruk jaayein.') + t(['Kasrat', 'Kaise karein', 'Kitni baar'], [
        ['1. Ghutna chhaati ki or', 'Peeth ke bal letein, ghutne modein, pair zameen par. Ek ghutne ko dono haathon se (jaangh ke peeche pakadkar) dheere se chhaati ki or laayein, jab tak kamar ke nichle hisse mein halka khinchaav lage. Kuch second rukein, phir doosra pair.', 'Har pair 5–10 baar'],
        ['2. Pelvic tilt', 'Peeth ke bal, ghutne mude. Pet ki maanspeshiyan kasein aur kamar ke nichle hisse ko zameen ki or dabayein. 5 second rukein, phir dheela chhodein.', '5–10 baar'],
        ['3. Ghutne daayein-baayein (knee roll)', 'Peeth ke bal, ghutne mude aur saath-saath. Kandhe zameen par rakhte hue dono ghutnon ko dheere se ek taraf giraayein, phir beech mein laakar doosri taraf.', 'Har taraf 5–10 baar'],
        ['4. Bridge', 'Peeth ke bal, ghutne mude, pair koolhe jitni doori par. Koolhe dheere se upar uthayein taaki kandhe se ghutne tak ek seedhi rekha bane. 2–3 second rukein, dheere se neeche aayein.', '5–10 baar'],
        ['5. Roz chalna', 'Samtal raaste par aaramdayak chaal se 10 minute se shuru karein aur hafte-dar-hafte badhayein.', 'Roz'],
      ]) + p('Shuruaat mein din mein ek baar karein. 1–2 hafte mein aaraam se hone lagein to din mein do baar kar sakte hain. Kasrat ke agle din halki akdan aam hai; par agar poore din dard pehle se bahut zyada rahe to sankhya ghataayein aur doctor ya physiotherapist se poochein.', `Poore shareer ki taakat ke liye ${a('hinglish', '/sehat/ghar-par-exercise/', 'ghar par exercise')} wala 4 hafte ka plan bhi dekh sakte hain — par dard ke dinon mein pehle upar wali halki kasratein hi karein.`) },
      { h: 'Baithna, phone aur desk — roz ki aadatein', html: ul([
        'Kursi par poora peeche tak baithein, kamar ko sahara mile; zaroorat ho to kamar ke peeche chhota takiya ya moda hua tauliya rakhein.',
        'Pair zameen par sapaat rahein; screen aankhon ki seedh mein ho taaki gardan aur kamar jhukein nahi.',
        'Phone ko aankhon ke paas upar uthakar dekhein, ghanton sir jhukakar nahi.',
        'Lagaataar lambe samay tak ek hi mudra mein na rahein — har aadhe-paune ghante mein uthein, thoda tehlein, kandhe aur kamar hilayein.',
        'Gaadi ya bike par lambi yatra mein beech-beech mein rukkar chalein.',
        'Sone ke liye aisa gadda jo aapko aaraam de; karvat lekar soyein to ghutnon ke beech takiya rakh sakte hain.',
      ]) },
      { h: 'Saamaan uthane ka sahi tareeka', html: ol([
        'Uthane se pehle sochein — saamaan bahut bhaari ho to kisi ki madad lein ya hisson mein uthayein.',
        'Pair thode phailaayein, ek pair halka aage rakhein taaki santulan bane.',
        'Kamar se nahi, ghutne modkar neeche jaayein; saamaan ko shareer ke paas pakdein.',
        'Uthate samay kamar ko modein ya marodein nahi; mudna ho to pairon se ghoomein.',
        'Saamaan ko seene ke paas rakhkar chalein, haath phailakar nahi.',
      ]) },
      { h: 'Yeh cheezein bhi madad karti hain', html: ul([
        'Dard ke shuruaati dinon mein kuch logon ko garam paani ki bottle ya gunguna sek se aaraam milta hai — twacha par seedhe bahut garam cheez na rakhein.',
        `Sahi vazan kamar par bojh kam karta hai — ${a('hinglish', '/sehat/diet-plan/', 'santulit aahaar')} aur roz ki halchal dono zaroori hain.`,
        'Tanaav aur neend ki kami dard ko zyada mehsoos karaate hain — poori neend aur halki saans wali kasratein madad kar sakti hain.',
        'Dhumrapaan chhodna poore shareer ki sehat ke liye achha hai.',
      ]) + p('Dard ki koi bhi dawa — goli, malham ya injection — doctor ki salah se hi lein. Kidney, pet ke ulcer, dil ki bimari ya pregnancy mein kai dard-nivaarak dawayein surakshit nahi hotin.') },
    ],
    faq: [
      ['Kamar dard mein aaraam karna chahiye ya chalna chahiye?', 'NICE aur NHS ke anusaar jitna ho sake roz ke saamanya kaam karte rahein aur thoda-thoda chalein. Kai din bistar par pade rehne se akdan badhti hai.'],
      ['Kamar dard kitne din mein theek hota hai?', 'Zyaadatar naya kamar dard kuch hafton mein kaafi behtar ho jaata hai, halaanki kuch logon mein thoda dard reh sakta hai aur dobaara bhi ho sakta hai. Kuch hafton mein sudhaar na ho to doctor ko dikhayein.'],
      ['Kamar dard mein kaun-si kasrat sabse achhi hai?', 'Koi ek kasrat sabke liye sabse achhi nahi hai. Ghutna chhaati ki or, pelvic tilt, knee roll, bridge aur roz chalna — yeh aasaan shuruaat hain. Jo aapko aaraam de aur roz kar sakein, wahi sabse achhi.'],
      ['Kya kamar dard mein X-ray ya MRI zaroori hai?', 'Aam kamar dard mein har baar nahi. NICE ke anusaar gair-visheshagya star par imaging routine mein nahi karaani chahiye. Doctor khatre ke lakshan ya khaas zaroorat dekhkar hi jaanch likhte hain.'],
      ['Kamar dard kab khatarnaak hota hai?', 'Peshaab-shauch par niyantran na rehna, guda ya jananangon ke paas sunnpan, dono pairon mein sunnpan ya kamzori — yeh emergency hain. Bukhaar, chot ke baad dard, cancer ka itihaas ya bina wajah vazan ghatna ho to bhi jaldi doctor ko dikhayein.'],
      ['Lambe samay tak baithne se kamar dard ho to kya karein?', 'Har 30–45 minute mein uthkar tehlein, kursi par poora peeche baithein, kamar ko sahara dein, screen aankhon ki seedh mein rakhein aur roz halki kasrat karein.'],
      ['Kya kamar dard mein yoga kar sakte hain?', 'Halke, dheere kiye jaane wale aasan kai logon ko aaraam dete hain, par aage ki or zyada jhukne ya marodne wale aasan dard badha sakte hain. Dard tez ho to pehle doctor ya prashikshit yoga shikshak se poochein.'],
    ],
  },
};

export const PAGES = [IMM, BACK];
