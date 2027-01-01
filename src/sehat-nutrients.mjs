/**
 * /sehat/protein-wale-khane/ and /sehat/iron-wale-khane/ — protein and iron from everyday Indian food (1 Jan 2027).
 * Shape: see src/sehat-build.mjs. Facts and sources: MY-PLANS/traffic/FACTS-SEHAT-NUTRIENTS.md.
 * Food values: ICMR-NIN Indian Food Composition Tables 2017 (IFCT), per 100 g edible portion, raw unless named;
 * serving values are our own arithmetic from those numbers (rounded). No cure claims; no tablet or supplement doses.
 */

const RDA = { url: 'https://www.nin.res.in/rdabook/brief_note.pdf', name: 'ICMR-NIN — Nutrient Requirements for Indians 2020, short report (protein and iron RDA)' };
const IFCT = { url: 'https://www.nin.res.in/ebooks/IFCT2017.pdf', name: 'ICMR-NIN — Indian Food Composition Tables 2017 (IFCT)' };
const DGI = { url: 'https://nin.res.in/downloads/DGI_Booklet_English_CMYK.pdf', name: 'ICMR-NIN — Dietary Guidelines for Indians 2024 (booklet)' };
const DGI_NEWS = { url: 'https://www.outlookindia.com/national/icmr-advises-against-consumption-of-protein-supplements-in-new-dietary-guidelines-for-indians-details', name: 'Outlook India — report on the ICMR-NIN 2024 guidelines and protein supplements (May 2024)' };
const TEA = { url: 'https://www.outlookindia.com/national/no-tea-coffee-before-after-meals-icmr-explained', name: 'Outlook India — ICMR-NIN 2024 advice on tea and coffee around meals' };
const NFHS = { url: 'https://eparlib.nic.in/bitstream/123456789/2979123/1/AU1953_osmtyG.pdf', name: 'Lok Sabha reply with NFHS-5 (2019–21) anaemia figures' };
const AMB = { url: 'https://pib.gov.in/PressReleasePage.aspx?PRID=1795421', name: 'PIB — Anemia Mukt Bharat (6×6×6 strategy)' };
const WHOHB = { url: 'https://www.who.int/publications/i/item/9789240088542', name: 'WHO — Guideline on haemoglobin cutoffs to define anaemia (2024)' };

const t = (head, rows) => `<table><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const ul = (a) => `<ul>${a.map((x) => `<li>${x}</li>`).join('')}</ul>`;
const p = (...a) => a.map((x) => `<p>${x}</p>`).join('\n');
const a = (href, text) => `<a href="${href}">${text}</a>`;

/* IFCT 2017 protein (g/100 g) and our serving arithmetic */
const PROT = [
  // [hi, en, hinglish, g/100g, serving hi, serving en, serving hinglish, g/serving]
  ['मसूर दाल', 'Masoor (red lentil) dal', 'Masoor dal', '24.4', '30 ग्राम कच्ची (1 कटोरी पकी)', '30 g raw (1 katori cooked)', '30 g kachchi (1 katori paki)', '7.3'],
  ['उड़द दाल', 'Urad (black gram) dal', 'Urad dal', '23.1', '30 ग्राम कच्ची', '30 g raw', '30 g kachchi', '6.9'],
  ['साबुत मूँग', 'Whole moong (green gram)', 'Sabut moong', '22.5', '30 ग्राम कच्चा', '30 g raw', '30 g kachcha', '6.8'],
  ['अरहर / तुअर दाल', 'Arhar / toor dal', 'Arhar / toor dal', '21.7', '30 ग्राम कच्ची', '30 g raw', '30 g kachchi', '6.5'],
  ['राजमा (लाल)', 'Rajma (red kidney beans)', 'Rajma (laal)', '19.9', '30 ग्राम कच्चा', '30 g raw', '30 g kachcha', '6.0'],
  ['साबुत काला चना', 'Whole bengal gram (kala chana)', 'Sabut kala chana', '18.8', '30 ग्राम कच्चा', '30 g raw', '30 g kachcha', '5.6'],
  ['सोयाबीन (भूरा)', 'Soybean (brown)', 'Soybean (bhura)', '35.6', '30 ग्राम कच्चा', '30 g raw', '30 g kachcha', '10.7'],
  ['मूँगफली', 'Groundnut (peanut)', 'Moongphali', '23.7', '30 ग्राम (एक मुट्ठी)', '30 g (a handful)', '30 g (ek mutthi)', '7.1'],
  ['पनीर', 'Paneer', 'Paneer', '18.9', '50 ग्राम', '50 g', '50 g', '9.4'],
  ['गाय का दूध', 'Cow milk', 'Gaay ka doodh', '3.3', '1 गिलास (200 मि.ली.)', '1 glass (200 ml)', '1 glass (200 ml)', '6.5'],
  ['भैंस का दूध', 'Buffalo milk', 'Bhains ka doodh', '3.7', '1 गिलास (200 मि.ली.)', '1 glass (200 ml)', '1 glass (200 ml)', '7.4'],
  ['अंडा (उबला)', 'Egg (boiled)', 'Anda (ubla)', '13.4', '1 अंडा (~50 ग्राम)', '1 egg (~50 g)', '1 anda (~50 g)', '6.7'],
  ['चिकन ब्रेस्ट (बिना खाल)', 'Chicken breast (skinless)', 'Chicken breast (bina khaal)', '21.8', '100 ग्राम कच्चा', '100 g raw', '100 g kachcha', '21.8'],
  ['रोहू मछली', 'Rohu fish', 'Rohu machhli', '19.7', '100 ग्राम कच्ची', '100 g raw', '100 g kachchi', '19.7'],
  ['गेहूँ का आटा', 'Wheat flour (atta)', 'Gehun ka aata', '10.6', '25 ग्राम (1 रोटी)', '25 g (1 roti)', '25 g (1 roti)', '2.6'],
  ['चावल (पॉलिश)', 'Rice (milled)', 'Chawal (polish)', '7.9', '60 ग्राम कच्चा', '60 g raw', '60 g kachcha', '4.8'],
];
const protTable = (i, head) => t(head, PROT.map((r) => [r[i], r[3], r[i + 4], r[7]]));

/* IFCT 2017 iron (mg/100 g) */
const IRON = [
  ['सोयाबीन (भूरा)', 'Soybean (brown)', 'Soybean (bhura)', '8.3', 'दाल/बड़ी', 'pulse', 'daal'],
  ['साबुत मसूर (भूरी)', 'Whole masoor (brown lentil)', 'Sabut masoor (bhuri)', '7.6', 'दाल', 'pulse', 'daal'],
  ['लाल चौलाई के पत्ते', 'Red amaranth leaves (chaulai)', 'Laal chaulai ke patte', '7.3', 'हरी पत्तेदार सब्ज़ी', 'green leafy vegetable', 'hari pattedaar sabzi'],
  ['मसूर दाल', 'Masoor dal', 'Masoor dal', '7.1', 'दाल', 'pulse', 'daal'],
  ['साबुत काला चना', 'Whole bengal gram (kala chana)', 'Sabut kala chana', '6.8', 'दाल', 'pulse', 'daal'],
  ['बकरे की कलेजी', 'Goat liver', 'Bakre ki kaleji', '6.6', 'मांस', 'meat', 'meat'],
  ['बाजरा', 'Bajra (pearl millet)', 'Bajra', '6.4', 'अनाज', 'cereal', 'anaaj'],
  ['राजमा (लाल)', 'Rajma (red)', 'Rajma (laal)', '6.1', 'दाल', 'pulse', 'daal'],
  ['साबुत मूँग', 'Whole moong', 'Sabut moong', '4.9', 'दाल', 'pulse', 'daal'],
  ['गुड़', 'Jaggery (cane)', 'Gud', '4.6', 'मीठा', 'sweetener', 'meetha'],
  ['रागी', 'Ragi (finger millet)', 'Ragi', '4.6', 'अनाज', 'cereal', 'anaaj'],
  ['सहजन (मोरिंगा) के पत्ते', 'Drumstick (moringa) leaves', 'Sahjan (moringa) ke patte', '4.6', 'हरी पत्तेदार सब्ज़ी', 'green leafy vegetable', 'hari pattedaar sabzi'],
  ['पोहा', 'Poha (rice flakes)', 'Poha', '4.5', 'अनाज', 'cereal', 'anaaj'],
  ['गेहूँ का आटा', 'Wheat flour (atta)', 'Gehun ka aata', '4.1', 'अनाज', 'cereal', 'anaaj'],
  ['ज्वार', 'Jowar (sorghum)', 'Jowar', '4.0', 'अनाज', 'cereal', 'anaaj'],
  ['मूँगफली', 'Groundnut', 'Moongphali', '3.4', 'मेवा/बीज', 'nut', 'meva'],
  ['खजूर (सूखा, हल्का भूरा)', 'Dates (dry, pale brown)', 'Khajoor (sookha)', '3.2', 'फल', 'fruit', 'phal'],
  ['पालक', 'Spinach', 'Palak', '3.0', 'हरी पत्तेदार सब्ज़ी', 'green leafy vegetable', 'hari pattedaar sabzi'],
  ['अंडा (उबला)', 'Egg (boiled)', 'Anda (ubla)', '1.9', 'अंडा', 'egg', 'anda'],
  ['रोहू मछली', 'Rohu fish', 'Rohu machhli', '1.0', 'मछली', 'fish', 'machhli'],
  ['चिकन ब्रेस्ट', 'Chicken breast', 'Chicken breast', '0.8', 'मांस', 'meat', 'meat'],
];
const ironTable = (i, head) => t(head, IRON.map((r) => [r[i], r[i + 4], r[3]]));

/* ───────────────────────── 1. Protein ───────────────────────── */
const PROTEIN = {
  slug: 'protein-wale-khane', emoji: '🫘', updated: '2027-01-01',
  sources: [RDA, IFCT, DGI, DGI_NEWS],
  hi: {
    title: 'प्रोटीन वाले खाने — रोज़ कितना चाहिए, दाल-दूध की लिस्ट | NextGrade',
    desc: 'ICMR-NIN के हिसाब से रोज़ कितना प्रोटीन चाहिए, दाल, पनीर, दूध, अंडा, चिकन में कितना प्रोटीन है (IFCT), 60 ग्राम का शाकाहारी दिन और प्रोटीन पाउडर पर सलाह।',
    h1: '🫘 प्रोटीन वाले खाने — रोज़ कितना चाहिए और कहाँ से मिलेगा',
    lead: 'प्रोटीन के लिए महँगे पाउडर की ज़रूरत नहीं। घर की दाल, दूध-दही, पनीर, चना, मूँगफली, अंडा और मछली से ज़्यादातर लोगों की पूरी ज़रूरत निकल आती है — बस सही मात्रा और सही जोड़ी पता होनी चाहिए। यहाँ हर आँकड़ा ICMR-NIN (राष्ट्रीय पोषण संस्थान, हैदराबाद) की सरकारी तालिकाओं से लिया गया है।',
    card: 'रोज़ कितना प्रोटीन, किस खाने में कितना, शाकाहारी 60 ग्राम का दिन',
    sections: [
      { h: 'रोज़ कितना प्रोटीन चाहिए?', html: p(
        'ICMR-NIN की 2020 की रिपोर्ट के अनुसार एक स्वस्थ वयस्क को रोज़ <b>शरीर के हर किलो वज़न पर 0.83 ग्राम</b> प्रोटीन चाहिए। इसका मतलब 65 किलो के पुरुष के लिए लगभग <b>54 ग्राम</b> और 55 किलो की महिला के लिए लगभग <b>46 ग्राम</b> रोज़। पहले (2010 में) यह 1 ग्राम प्रति किलो था; नए आँकड़े बेहतर शोध पर आधारित हैं।',
        'अपना हिसाब आसान है: अपना वज़न × 0.83। जैसे 70 किलो हैं तो 70 × 0.83 = लगभग 58 ग्राम। रिपोर्ट यह भी कहती है कि जिनका खाना ज़्यादातर अनाज पर टिका है और दाल-दूध कम है, उनके लिए 1 ग्राम प्रति किलो रखना ठीक है, क्योंकि ऐसे खाने का प्रोटीन कम अच्छी क्वालिटी का होता है।') +
        t(['किसके लिए', 'अतिरिक्त प्रोटीन (ICMR-NIN 2020)'], [['गर्भावस्था — दूसरी तिमाही', '+9.5 ग्राम रोज़'], ['गर्भावस्था — तीसरी तिमाही', '+22 ग्राम रोज़'], ['स्तनपान — 0 से 6 महीने', '+16.9 ग्राम रोज़'], ['स्तनपान — 6 से 12 महीने', '+13.2 ग्राम रोज़']]) +
        p('बच्चों और किशोरों की ज़रूरत उम्र के हिसाब से अलग है — जैसे 10–12 साल के बच्चों को लगभग 32–33 ग्राम और 16–18 साल के लड़कों को लगभग 55 ग्राम रोज़। यह सब औसत वज़न पर है; ज़्यादा या कम वज़न हो तो ज़रूरत भी बदलती है।') },
      { h: 'किस खाने में कितना प्रोटीन है (IFCT 2017)', html: p('नीचे की तालिका में पहला आँकड़ा 100 ग्राम का है (कच्चा, जैसा बाज़ार से आता है), और आख़िरी कॉलम एक आम परोसे का — जो हमने उसी आँकड़े से जोड़ा है। दाल का 30 ग्राम कच्चा लगभग एक कटोरी पकी दाल बनता है।') +
        protTable(0, ['खाना', 'प्रोटीन / 100 ग्राम', 'आम परोसा', 'प्रोटीन / परोसा (ग्राम)']) +
        p('ध्यान दें: पकने के बाद दाल में पानी मिल जाता है, इसलिए पकी दाल के 100 ग्राम में प्रोटीन कम दिखता है — कुल प्रोटीन वही रहता है जो कच्ची दाल में था। दही इस सूची में नहीं है क्योंकि IFCT 2017 में उसका आँकड़ा हमें नहीं मिला; मोटे तौर पर दही में दूध जितना ही प्रोटीन होता है।') },
      { h: 'दाल-रोटी साथ क्यों? प्रोटीन की क्वालिटी', html: p(
        'हर प्रोटीन बराबर नहीं होता। शरीर को कुछ "ज़रूरी अमीनो एसिड" खाने से ही मिलते हैं। अनाज में लाइसिन कम होता है और दालों में मेथियोनीन — पर दोनों साथ खाएँ तो कमी एक-दूसरे से पूरी हो जाती है। ICMR-NIN की 2024 की गाइडलाइन कहती है कि <b>अनाज और दाल को लगभग 3:1</b> के अनुपात में लेने से खाने के प्रोटीन की क्वालिटी बेहतर होती है — यानी हमारी पुरानी दाल-चावल, दाल-रोटी, खिचड़ी, इडली-सांभर वाली आदत सही है।',
        'दूध-दही जोड़ने से यह क्वालिटी और बढ़ती है। 2020 की रिपोर्ट अनाज, दाल और दूध का अनुपात लगभग 3 : 1 : 2.5 बताती है। मांसाहारी लोग अंडा, मछली और चिकन से अच्छी क्वालिटी का प्रोटीन आसानी से ले सकते हैं।') },
      { h: 'शाकाहारी दिन जिसमें लगभग 58–60 ग्राम प्रोटीन मिले', html: p('यह एक उदाहरण है, नियम नहीं। मात्रा अपनी भूख और वज़न के हिसाब से बदलें। हर हिस्से का प्रोटीन ऊपर की IFCT तालिका से जोड़ा गया है।') +
        t(['समय', 'क्या खाएँ', 'लगभग प्रोटीन'], [
          ['नाश्ता', 'पोहा (50 ग्राम कच्चा) + 20 ग्राम मूँगफली + 1 गिलास दूध', '15 ग्राम'],
          ['दोपहर', '3 रोटी + 1 कटोरी मसूर दाल + सब्ज़ी + सलाद', '15 ग्राम'],
          ['शाम', '30 ग्राम भुना चना', '5–6 ग्राम'],
          ['रात', '60 ग्राम चावल + 1 कटोरी राजमा + 50 ग्राम पनीर की सब्ज़ी + 1 रोटी', '23 ग्राम'],
          ['कुल', '', 'लगभग 58–60 ग्राम'],
        ]) +
        p('सब्ज़ियों और सलाद से भी कुछ ग्राम और जुड़ते हैं। अंडा खाते हैं तो नाश्ते में 2 उबले अंडे लगभग 13 ग्राम देते हैं। पूरा थाली-प्लान देखना हो तो ' + a('/sehat/diet-plan/', 'भारतीय डाइट प्लान') + ' पढ़ें।') },
      { h: 'प्रोटीन पाउडर लें या नहीं?', html: p(
        'ICMR-NIN की 2024 की डाइटरी गाइडलाइन साफ़ कहती है कि <b>सामान्य स्वस्थ जीवन के लिए प्रोटीन पाउडर की ज़रूरत नहीं</b> है, और ज़्यादातर खिलाड़ी भी सही खाने से अपनी ज़रूरत पूरी कर सकते हैं। गाइडलाइन यह भी चेताती है कि लंबे समय तक ज़रूरत से बहुत ज़्यादा प्रोटीन सप्लीमेंट के रूप में लेना सेहत पर असर डाल सकता है। ख़बरों में बताया गया कि गाइडलाइन ने ऐसे पाउडर में मिलाई जाने वाली चीनी, मीठा करने वाले केमिकल और फ़्लेवर पर भी चिंता जताई।',
        'मांसपेशियाँ बनाने का असली तरीक़ा है — रोज़ की ज़रूरत भर अच्छा प्रोटीन और नियमित कसरत। घर पर आसान कसरत के लिए ' + a('/sehat/ghar-par-exercise/', 'घर पर एक्सरसाइज़ का प्लान') + ' देखें। किसी बीमारी, ऑपरेशन के बाद या बुज़ुर्गों में कमज़ोरी हो तो डॉक्टर या डाइटीशियन बताएँगे कि कोई सप्लीमेंट चाहिए या नहीं — ख़ुद से न लें।') },
      { h: 'किन्हें प्रोटीन बढ़ाने से पहले डॉक्टर से पूछना चाहिए', html: ul([
        '<b>किडनी की बीमारी</b> — इसमें प्रोटीन कितना लेना है, यह डॉक्टर जाँच देखकर तय करते हैं; कई बार कम रखना पड़ता है।',
        '<b>लिवर की गंभीर बीमारी</b> या <b>गाउट (यूरिक एसिड)</b> — दाल, मांस और कलेजी की मात्रा पर डॉक्टर की सलाह लें।',
        '<b>गर्भावस्था</b> — ऊपर लिखी अतिरिक्त मात्रा सामान्य सलाह है; अपनी जाँच और वज़न के हिसाब से डॉक्टर से तय करें।',
        '<b>दूध, सोया या मूँगफली से एलर्जी</b> — ऐसे खाने से बचें और दूसरे स्रोत चुनें।',
      ]) },
      { h: 'प्रोटीन बढ़ाने के आसान घरेलू तरीक़े', html: ul([
        'हर मुख्य खाने में एक कटोरी दाल, राजमा, छोले या सांभर रखें — पतली नहीं, गाढ़ी।',
        'नाश्ते में बेसन चीला, मूँग दाल चीला, अंकुरित मूँग या दूध वाला दलिया लें।',
        'रोटी के आटे में थोड़ा बेसन या सोया आटा मिलाएँ (पहले थोड़ी मात्रा से शुरू करें)।',
        'शाम की चाय के साथ बिस्कुट की जगह भुना चना या मूँगफली खाएँ — पेट भी भरता है।',
        'दही, छाछ और दूध रोज़ के खाने का हिस्सा बनाएँ।',
        'अंडा खाते हैं तो उबला या भुर्जी, तला हुआ कम।',
      ]) },
    ],
    faq: [
      ['एक दिन में कितना प्रोटीन चाहिए?', 'ICMR-NIN 2020 के अनुसार स्वस्थ वयस्क को वज़न के हर किलो पर 0.83 ग्राम — 65 किलो के पुरुष को लगभग 54 ग्राम और 55 किलो की महिला को लगभग 46 ग्राम रोज़।'],
      ['सबसे ज़्यादा प्रोटीन किस शाकाहारी खाने में है?', 'IFCT 2017 की तालिका में सोयाबीन में लगभग 35.6 ग्राम प्रति 100 ग्राम है। इसके बाद मसूर (24.4), मूँगफली (23.7), उड़द (23.1) और साबुत मूँग (22.5) आते हैं।'],
      ['एक अंडे में कितना प्रोटीन होता है?', 'उबले अंडे में लगभग 13.4 ग्राम प्रति 100 ग्राम प्रोटीन है, यानी लगभग 50 ग्राम के एक अंडे में करीब 6.7 ग्राम।'],
      ['100 ग्राम पनीर में कितना प्रोटीन है?', 'IFCT 2017 के अनुसार पनीर में लगभग 18.9 ग्राम प्रोटीन प्रति 100 ग्राम है।'],
      ['क्या प्रोटीन पाउडर लेना ज़रूरी है?', 'नहीं। ICMR-NIN 2024 की गाइडलाइन के अनुसार सामान्य स्वस्थ जीवन के लिए प्रोटीन पाउडर ज़रूरी नहीं; सही खाने से ज़रूरत पूरी होती है। बीमारी में डॉक्टर ही तय करें।'],
      ['गर्भावस्था में कितना ज़्यादा प्रोटीन चाहिए?', 'ICMR-NIN 2020 के अनुसार दूसरी तिमाही में रोज़ लगभग 9.5 ग्राम और तीसरी तिमाही में लगभग 22 ग्राम अतिरिक्त। अपनी स्थिति के हिसाब से डॉक्टर से पक्का करें।'],
      ['दाल-चावल में पूरा प्रोटीन मिलता है?', 'दाल और अनाज साथ खाने से प्रोटीन की क्वालिटी बेहतर होती है; ICMR-NIN लगभग 3 हिस्से अनाज और 1 हिस्सा दाल की सलाह देता है। दूध-दही जोड़ने से और अच्छा।'],
    ],
  },
  en: {
    title: 'Protein-Rich Indian Foods — Daily Need, Dal and Milk Chart | NextGrade',
    desc: 'How much protein you need a day (ICMR-NIN), protein in dal, paneer, milk, egg and chicken (IFCT 2017), a 60 g vegetarian day and advice on protein powder.',
    h1: '🫘 Protein-Rich Indian Foods — How Much You Need and Where to Get It',
    lead: 'You don’t need expensive powders for protein. Home-cooked dal, milk and curd, paneer, chana, peanuts, eggs and fish meet most people’s needs — you just need the right amounts and the right combinations. Every number here comes from official tables of ICMR-NIN, the National Institute of Nutrition in Hyderabad.',
    card: 'Daily protein need, protein in each food, a 60 g vegetarian day',
    sections: [
      { h: 'How much protein do you need a day?', html: p(
        'ICMR-NIN’s 2020 report sets the requirement for a healthy adult at <b>0.83 g of protein per kg of body weight</b> a day. That is about <b>54 g</b> for a 65 kg man and about <b>46 g</b> for a 55 kg woman. The 2010 figure was 1 g per kg; the new number rests on better research.',
        'Your own figure is easy: body weight × 0.83. At 70 kg, 70 × 0.83 ≈ 58 g. The report adds that people whose food is mostly cereal with little dal or milk should aim for 1 g per kg, because such a diet gives lower-quality protein.') +
        t(['Who', 'Extra protein (ICMR-NIN 2020)'], [['Pregnancy — 2nd trimester', '+9.5 g a day'], ['Pregnancy — 3rd trimester', '+22 g a day'], ['Breastfeeding — 0–6 months', '+16.9 g a day'], ['Breastfeeding — 6–12 months', '+13.2 g a day']]) +
        p('Children and teenagers need different amounts by age — about 32–33 g a day at 10–12 years and about 55 g for boys of 16–18. These are for average body weights; if you weigh much more or less, your need changes too.') },
      { h: 'Protein in common foods (IFCT 2017)', html: p('The first number is per 100 g (raw, as bought). The last column is a usual serving, worked out by us from the same number. 30 g of raw dal makes roughly one katori of cooked dal.') +
        protTable(1, ['Food', 'Protein / 100 g', 'Usual serving', 'Protein / serving (g)']) +
        p('Note: cooked dal absorbs water, so 100 g of cooked dal shows less protein — the total protein stays what was in the raw dal. Curd is not listed because we could not find its figure in IFCT 2017; roughly, curd has about as much protein as the milk it is made from.') },
      { h: 'Why dal with roti? Protein quality', html: p(
        'Not all protein is equal. The body must get some “essential amino acids” from food. Cereals are low in lysine and pulses in methionine — eaten together, each covers the other’s gap. ICMR-NIN’s 2024 guidelines say that eating <b>cereals and pulses in about a 3:1 ratio</b> improves the quality of protein in a meal — so the old habits of dal-chawal, dal-roti, khichdi and idli-sambar are right.',
        'Adding milk or curd improves quality further; the 2020 report gives a cereal : pulse : milk ratio of about 3 : 1 : 2.5. Non-vegetarians get good-quality protein easily from eggs, fish and chicken.') },
      { h: 'A vegetarian day with about 58–60 g of protein', html: p('This is an example, not a rule. Change the amounts to your hunger and weight. Each item’s protein is added up from the IFCT table above.') +
        t(['When', 'What to eat', 'Approx. protein'], [
          ['Breakfast', 'Poha (50 g raw) + 20 g peanuts + 1 glass milk', '15 g'],
          ['Lunch', '3 rotis + 1 katori masoor dal + sabzi + salad', '15 g'],
          ['Evening', '30 g roasted chana', '5–6 g'],
          ['Dinner', '60 g rice + 1 katori rajma + 50 g paneer sabzi + 1 roti', '23 g'],
          ['Total', '', 'about 58–60 g'],
        ]) +
        p('Vegetables and salad add a few grams more. If you eat eggs, 2 boiled eggs at breakfast give about 13 g. For a full thali plan, read the ' + a('/en/sehat/diet-plan/', 'Indian diet plan') + '.') },
      { h: 'Should you take protein powder?', html: p(
        'ICMR-NIN’s 2024 Dietary Guidelines say clearly that <b>protein powders are unnecessary for a normal healthy life</b>, and that most athletes can meet their needs by choosing foods well. The guidelines also warn that indiscriminate use of excess protein as supplements over long periods can affect health. News reports on the guidelines noted concern about added sugar, non-caloric sweeteners and flavourings in such powders.',
        'The real way to build muscle is enough good protein every day plus regular exercise — see the ' + a('/en/sehat/ghar-par-exercise/', 'home exercise plan') + '. After an illness or surgery, or for weakness in older people, a doctor or dietitian will tell you whether any supplement is needed — don’t start one on your own.') },
      { h: 'Who should ask a doctor before eating more protein', html: ul([
        '<b>Kidney disease</b> — a doctor decides the protein amount from your tests; often it has to be kept lower.',
        '<b>Serious liver disease</b> or <b>gout (high uric acid)</b> — ask your doctor about dal, meat and liver portions.',
        '<b>Pregnancy</b> — the extra amounts above are general; settle yours with your doctor based on your check-ups and weight.',
        '<b>Milk, soy or peanut allergy</b> — avoid those foods and pick other sources.',
      ]) },
      { h: 'Easy ways to add protein at home', html: ul([
        'Keep a katori of dal, rajma, chhole or sambar with every main meal — thick, not watery.',
        'For breakfast, try besan chilla, moong dal chilla, sprouted moong or dalia cooked in milk.',
        'Mix a little besan or soy flour into roti atta (start with a small amount).',
        'With evening tea, swap biscuits for roasted chana or peanuts — more filling too.',
        'Make curd, chaas and milk part of daily meals.',
        'If you eat eggs, have them boiled or as bhurji rather than fried.',
      ]) },
    ],
    faq: [
      ['How much protein do I need a day?', 'ICMR-NIN 2020 sets 0.83 g per kg of body weight for healthy adults — about 54 g for a 65 kg man and about 46 g for a 55 kg woman.'],
      ['Which vegetarian food has the most protein?', 'In IFCT 2017, soybean has about 35.6 g per 100 g, followed by masoor (24.4), peanuts (23.7), urad (23.1) and whole moong (22.5).'],
      ['How much protein is in one egg?', 'A boiled egg has about 13.4 g of protein per 100 g, so a 50 g egg gives about 6.7 g.'],
      ['How much protein is in 100 g of paneer?', 'According to IFCT 2017, paneer has about 18.9 g of protein per 100 g.'],
      ['Do I need protein powder?', 'No. The ICMR-NIN 2024 guidelines say protein powders are unnecessary for a normal healthy life; a good diet meets the need. In illness, let a doctor decide.'],
      ['How much extra protein is needed in pregnancy?', 'ICMR-NIN 2020 gives about 9.5 g extra a day in the 2nd trimester and about 22 g extra in the 3rd. Confirm your own amount with your doctor.'],
      ['Does dal-chawal give complete protein?', 'Eating cereal and pulse together improves protein quality; ICMR-NIN suggests about 3 parts cereal to 1 part pulse. Adding milk or curd makes it better still.'],
    ],
  },
  hinglish: {
    title: 'Protein Wale Khane — Roz Kitna Chahiye, Dal-Doodh List | NextGrade',
    desc: 'ICMR-NIN ke hisaab se roz kitna protein chahiye, dal, paneer, doodh, anda, chicken mein kitna protein (IFCT), 60 g ka veg din aur protein powder par salah.',
    h1: '🫘 Protein Wale Khane — Roz Kitna Chahiye aur Kahan se Milega',
    lead: 'Protein ke liye mehenge powder ki zaroorat nahi. Ghar ki dal, doodh-dahi, paneer, chana, moongphali, anda aur machhli se zyada-tar logon ki poori zaroorat nikal aati hai — bas sahi matra aur sahi jodi pata honi chahiye. Yahan har aankda ICMR-NIN (National Institute of Nutrition, Hyderabad) ki sarkari tables se liya gaya hai.',
    card: 'Roz kitna protein, kis khaane mein kitna, veg 60 g ka din',
    sections: [
      { h: 'Roz kitna protein chahiye?', html: p(
        'ICMR-NIN ki 2020 ki report ke mutaabik ek swasth adult ko roz <b>shareer ke har kilo vazan par 0.83 gram</b> protein chahiye. Matlab 65 kilo ke purush ke liye lagbhag <b>54 gram</b> aur 55 kilo ki mahila ke liye lagbhag <b>46 gram</b> roz. Pehle (2010 mein) yeh 1 gram prati kilo tha; naye aankde behtar research par aadhaarit hain.',
        'Apna hisaab aasaan hai: apna vazan × 0.83. Jaise 70 kilo hain to 70 × 0.83 = lagbhag 58 gram. Report yeh bhi kehti hai ki jinka khaana zyada-tar anaaj par tika hai aur dal-doodh kam hai, unke liye 1 gram prati kilo rakhna theek hai, kyunki aise khaane ka protein kam achhi quality ka hota hai.') +
        t(['Kiske liye', 'Extra protein (ICMR-NIN 2020)'], [['Pregnancy — doosri timaahi', '+9.5 gram roz'], ['Pregnancy — teesri timaahi', '+22 gram roz'], ['Stanpaan — 0 se 6 mahine', '+16.9 gram roz'], ['Stanpaan — 6 se 12 mahine', '+13.2 gram roz']]) +
        p('Bachchon aur teenagers ki zaroorat umar ke hisaab se alag hai — jaise 10–12 saal ke bachchon ko lagbhag 32–33 gram aur 16–18 saal ke ladkon ko lagbhag 55 gram roz. Yeh sab average vazan par hai; vazan zyada ya kam ho to zaroorat bhi badalti hai.') },
      { h: 'Kis khaane mein kitna protein hai (IFCT 2017)', html: p('Neeche ki table mein pehla aankda 100 gram ka hai (kachcha, jaisa bazaar se aata hai), aur aakhri column ek aam parose ka — jo humne usi aankde se joda hai. Dal ka 30 gram kachcha lagbhag ek katori paki dal banta hai.') +
        protTable(2, ['Khaana', 'Protein / 100 g', 'Aam parosa', 'Protein / parosa (g)']) +
        p('Dhyaan dein: pakne ke baad dal mein paani mil jaata hai, isliye paki dal ke 100 gram mein protein kam dikhta hai — kul protein wahi rehta hai jo kachchi dal mein tha. Dahi is list mein nahi hai kyunki IFCT 2017 mein uska aankda humein nahi mila; mote taur par dahi mein doodh jitna hi protein hota hai.') },
      { h: 'Dal-roti saath kyun? Protein ki quality', html: p(
        'Har protein barabar nahi hota. Shareer ko kuch "zaroori amino acid" khaane se hi milte hain. Anaaj mein lysine kam hota hai aur daalon mein methionine — par dono saath khaayein to kami ek-doosre se poori ho jaati hai. ICMR-NIN ki 2024 ki guideline kehti hai ki <b>anaaj aur dal ko lagbhag 3:1</b> ke anupaat mein lene se khaane ke protein ki quality behtar hoti hai — yaani humari purani dal-chawal, dal-roti, khichdi, idli-sambar wali aadat sahi hai.',
        'Doodh-dahi jodne se yeh quality aur badhti hai. 2020 ki report anaaj, dal aur doodh ka anupaat lagbhag 3 : 1 : 2.5 batati hai. Non-veg log anda, machhli aur chicken se achhi quality ka protein aasaani se le sakte hain.') },
      { h: 'Veg din jismein lagbhag 58–60 gram protein mile', html: p('Yeh ek udaharan hai, niyam nahi. Matra apni bhookh aur vazan ke hisaab se badlein. Har hisse ka protein upar ki IFCT table se joda gaya hai.') +
        t(['Samay', 'Kya khaayein', 'Lagbhag protein'], [
          ['Naashta', 'Poha (50 g kachcha) + 20 g moongphali + 1 glass doodh', '15 g'],
          ['Dopahar', '3 roti + 1 katori masoor dal + sabzi + salad', '15 g'],
          ['Shaam', '30 g bhuna chana', '5–6 g'],
          ['Raat', '60 g chawal + 1 katori rajma + 50 g paneer ki sabzi + 1 roti', '23 g'],
          ['Kul', '', 'lagbhag 58–60 g'],
        ]) +
        p('Sabziyon aur salad se bhi kuch gram aur judte hain. Anda khaate hain to naashte mein 2 uble ande lagbhag 13 gram dete hain. Poora thali-plan dekhna ho to ' + a('/hinglish/sehat/diet-plan/', 'Indian diet plan') + ' padhein.') },
      { h: 'Protein powder lein ya nahi?', html: p(
        'ICMR-NIN ki 2024 ki Dietary Guideline saaf kehti hai ki <b>saamanya swasth jeevan ke liye protein powder ki zaroorat nahi</b> hai, aur zyada-tar khiladi bhi sahi khaane se apni zaroorat poori kar sakte hain. Guideline yeh bhi chetaati hai ki lambe samay tak zaroorat se bahut zyada protein supplement ke roop mein lena sehat par asar daal sakta hai. Khabron mein bataya gaya ki guideline ne aise powder mein milaayi jaane wali cheeni, meetha karne wale chemical aur flavour par bhi chinta jataayi.',
        'Maanspeshiyan banane ka asli tareeka hai — roz ki zaroorat bhar achha protein aur niyamit kasrat. Ghar par aasaan kasrat ke liye ' + a('/hinglish/sehat/ghar-par-exercise/', 'ghar par exercise ka plan') + ' dekhein. Kisi bimari, operation ke baad ya buzurgon mein kamzori ho to doctor ya dietitian batayenge ki koi supplement chahiye ya nahi — khud se na lein.') },
      { h: 'Kinhe protein badhaane se pehle doctor se poochhna chahiye', html: ul([
        '<b>Kidney ki bimari</b> — ismein protein kitna lena hai, yeh doctor jaanch dekhkar tay karte hain; kai baar kam rakhna padta hai.',
        '<b>Liver ki gambhir bimari</b> ya <b>gout (uric acid)</b> — dal, meat aur kaleji ki matra par doctor ki salah lein.',
        '<b>Pregnancy</b> — upar likhi extra matra saamanya salah hai; apni jaanch aur vazan ke hisaab se doctor se tay karein.',
        '<b>Doodh, soya ya moongphali se allergy</b> — aise khaane se bachein aur doosre srot chunein.',
      ]) },
      { h: 'Protein badhaane ke aasaan gharelu tareeke', html: ul([
        'Har mukhya khaane mein ek katori dal, rajma, chhole ya sambar rakhein — patli nahi, gaadhi.',
        'Naashte mein besan chilla, moong dal chilla, ankurit moong ya doodh wala daliya lein.',
        'Roti ke aate mein thoda besan ya soya aata milaayein (pehle thodi matra se shuru karein).',
        'Shaam ki chai ke saath biscuit ki jagah bhuna chana ya moongphali khaayein — pet bhi bharta hai.',
        'Dahi, chhaachh aur doodh roz ke khaane ka hissa banaayein.',
        'Anda khaate hain to ubla ya bhurji, tala hua kam.',
      ]) },
    ],
    faq: [
      ['Ek din mein kitna protein chahiye?', 'ICMR-NIN 2020 ke mutaabik swasth adult ko vazan ke har kilo par 0.83 gram — 65 kilo ke purush ko lagbhag 54 gram aur 55 kilo ki mahila ko lagbhag 46 gram roz.'],
      ['Sabse zyada protein kis veg khaane mein hai?', 'IFCT 2017 ki table mein soyabean mein lagbhag 35.6 gram prati 100 gram hai. Iske baad masoor (24.4), moongphali (23.7), urad (23.1) aur sabut moong (22.5) aate hain.'],
      ['Ek ande mein kitna protein hota hai?', 'Ubale ande mein lagbhag 13.4 gram prati 100 gram protein hai, yaani lagbhag 50 gram ke ek ande mein kareeb 6.7 gram.'],
      ['100 gram paneer mein kitna protein hai?', 'IFCT 2017 ke mutaabik paneer mein lagbhag 18.9 gram protein prati 100 gram hai.'],
      ['Kya protein powder lena zaroori hai?', 'Nahi. ICMR-NIN 2024 ki guideline ke mutaabik saamanya swasth jeevan ke liye protein powder zaroori nahi; sahi khaane se zaroorat poori hoti hai. Bimari mein doctor hi tay karein.'],
      ['Pregnancy mein kitna zyada protein chahiye?', 'ICMR-NIN 2020 ke mutaabik doosri timaahi mein roz lagbhag 9.5 gram aur teesri timaahi mein lagbhag 22 gram extra. Apni sthiti ke hisaab se doctor se pakka karein.'],
      ['Dal-chawal mein poora protein milta hai?', 'Dal aur anaaj saath khaane se protein ki quality behtar hoti hai; ICMR-NIN lagbhag 3 hisse anaaj aur 1 hissa dal ki salah deta hai. Doodh-dahi jodne se aur achha.'],
    ],
  },
};

/* ───────────────────────── 2. Iron ───────────────────────── */
const IRONPG = {
  slug: 'iron-wale-khane', emoji: '🥬', updated: '2027-01-01',
  sources: [RDA, IFCT, NFHS, AMB, WHOHB, DGI, TEA],
  hi: {
    title: 'आयरन वाले खाने — खून की कमी (एनीमिया) से बचाव की पूरी सूची | NextGrade',
    desc: 'भारत में खून की कमी कितनी आम है (NFHS-5), रोज़ कितना आयरन चाहिए, आयरन वाले खाने की IFCT सूची, विटामिन C का साथ, चाय का सही समय और कब Hb जाँच कराएँ।',
    h1: '🥬 आयरन वाले खाने — खून की कमी से बचने का आसान तरीक़ा',
    lead: 'भारत में आधी से ज़्यादा महिलाएँ और तीन में से दो छोटे बच्चे खून की कमी (एनीमिया) से जूझ रहे हैं। इसकी सबसे बड़ी वजह खाने में आयरन की कमी है। अच्छी बात यह है कि बाजरा, चना, मसूर, चौलाई, गुड़ जैसी सस्ती घरेलू चीज़ों में अच्छा आयरन है — और कुछ छोटी आदतें उसे शरीर तक पहुँचाने में बहुत मदद करती हैं।',
    card: 'खून की कमी से बचाव, आयरन वाले खाने, चाय का सही समय',
    sections: [
      { h: 'भारत में खून की कमी कितनी है?', html: p('राष्ट्रीय परिवार स्वास्थ्य सर्वे NFHS-5 (2019–21) के आँकड़े संसद में दिए गए जवाब में दर्ज हैं:') +
        t(['समूह', 'एनीमिया (NFHS-5)'], [['6 से 59 महीने के बच्चे', '67.1%'], ['15–49 साल की महिलाएँ', '57.0%'], ['15–49 साल के पुरुष', '25.1%']]) +
        p('इसी से निपटने के लिए सरकार ने 2018 में <b>एनीमिया मुक्त भारत</b> शुरू किया — "6×6×6" रणनीति: छह उम्र-समूह (छोटे बच्चे, 5–9 साल के बच्चे, किशोर, प्रजनन उम्र की महिलाएँ, गर्भवती और स्तनपान कराने वाली माँएँ), छह उपाय (जैसे आयरन-फ़ोलिक एसिड की गोली, पेट के कीड़ों की दवा, जागरूकता, और मलेरिया जैसी दूसरी वजहों पर ध्यान) और छह संस्थागत व्यवस्थाएँ। गोलियाँ आंगनवाड़ी, स्कूल और सरकारी अस्पताल से मिलती हैं — कितनी और कब लेनी है, यह आशा दीदी या डॉक्टर बताएँगे।') },
      { h: 'रोज़ कितना आयरन चाहिए?', html: p('ICMR-NIN की 2020 की रिपोर्ट के अनुसार वयस्क पुरुष को रोज़ लगभग <b>19 मिलीग्राम</b> और वयस्क महिला को लगभग <b>29 मिलीग्राम</b> आयरन चाहिए। महिलाओं को ज़्यादा इसलिए क्योंकि माहवारी में हर महीने खून जाता है। गर्भावस्था में ज़रूरत और बढ़ती है, जिसके लिए सरकार मुफ़्त IFA गोली देती है — ICMR-NIN की गाइडलाइन भी कहती है कि 12 हफ़्ते के बाद गर्भवती महिला को कैल्शियम और IFA दी जाती है और स्तनपान में जारी रहती है।',
        'अकेले खाने से 29 मिलीग्राम पूरा करना आसान नहीं, इसलिए आयरन वाले खाने रोज़ की थाली में हर बार होने चाहिए — सिर्फ़ कभी-कभार पालक खा लेना काफ़ी नहीं।') },
      { h: 'किस खाने में कितना आयरन है (IFCT 2017)', html: p('आँकड़े 100 ग्राम कच्चे खाने के हैं, ICMR-NIN की भारतीय खाद्य संरचना तालिका (IFCT 2017) से। बड़ा-से-छोटा क्रम है।') +
        ironTable(0, ['खाना', 'किस तरह का', 'आयरन (मिलीग्राम / 100 ग्राम)']) +
        p('दो बातें ध्यान देने की: पहली, पौधों वाला आयरन (दाल, अनाज, पत्तियाँ) शरीर कम सोखता है, जबकि मांस-मछली-कलेजी वाला आयरन ज़्यादा आसानी से सोखा जाता है — इसलिए शाकाहारी खाने में नीचे लिखी "सोखने वाली" आदतें और ज़रूरी हैं। दूसरी, पालक को लोग सबसे बड़ा आयरन स्रोत मानते हैं, पर IFCT के हिसाब से चौलाई, सहजन के पत्ते, बाजरा और मसूर में उससे ज़्यादा आयरन है।') },
      { h: 'आयरन को शरीर तक पहुँचाने वाली आदतें', html: ul([
        '<b>विटामिन C साथ लें</b> — खाने के साथ नींबू निचोड़ें, आँवला, अमरूद, संतरा या टमाटर-प्याज़ का सलाद रखें। विटामिन C पौधों वाले आयरन को सोखने में मदद करता है।',
        '<b>चाय-कॉफ़ी खाने से दूर</b> — ICMR-NIN की 2024 की गाइडलाइन पर आई ख़बरों के अनुसार खाने से लगभग एक घंटा पहले और एक घंटा बाद तक चाय-कॉफ़ी से बचें, क्योंकि इनमें मौजूद टैनिन आयरन को बाँध लेते हैं।',
        '<b>अंकुरित करें और भिगोएँ</b> — दाल और चने को भिगोना, अंकुरित करना या ख़मीर उठाना (इडली-डोसा) आम रसोई के तरीक़े हैं जो खाने को पचाने में आसान बनाते हैं।',
        '<b>लोहे की कड़ाही</b> — कई घरों में सब्ज़ी लोहे की कड़ाही में बनती है; यह पुरानी आदत है, पर इसे दवा का विकल्प न मानें।',
        '<b>कैल्शियम की गोली और आयरन की गोली एक साथ नहीं</b> — दोनों चल रही हों तो समय का अंतर डॉक्टर से पूछें।',
      ]) },
      { h: 'किन्हें खून की कमी का ख़तरा ज़्यादा है', html: ul([
        '<b>किशोर लड़कियाँ</b> — माहवारी शुरू होने और तेज़ बढ़त के साल में ज़रूरत अचानक बढ़ती है।',
        '<b>गर्भवती और स्तनपान कराने वाली माँएँ</b> — बच्चे के लिए भी खून बनाना पड़ता है।',
        '<b>छोटे बच्चे</b> — 6 महीने के बाद सिर्फ़ दूध से आयरन पूरा नहीं होता, ऊपरी खाना समय पर शुरू करना ज़रूरी है।',
        '<b>जिन्हें माहवारी में बहुत ज़्यादा खून जाता है</b> या बवासीर, अल्सर जैसी वजह से खून जाता है।',
        '<b>पेट में कीड़े</b> — कीड़े खून और पोषण दोनों ले लेते हैं; इसलिए सरकार स्कूल और आंगनवाड़ी में कीड़ों की दवा देती है।',
        '<b>शाकाहारी लोग</b> — जिनकी थाली में दाल, हरी पत्तियाँ और विटामिन C कम है।',
      ]) + p('इन लोगों को Hb जाँच समय-समय पर करानी चाहिए, भले लक्षण न हों — क्योंकि हल्की कमी में अक्सर कोई ख़ास लक्षण नहीं दिखता।') },
      { h: 'खून की कमी के लक्षण', html: ul([
        'हर समय थकान, कमज़ोरी, थोड़ा चलने पर साँस फूलना',
        'चेहरा, होंठ, नाख़ून और आँख की पलक के अंदर का हिस्सा पीला दिखना',
        'चक्कर आना, सिरदर्द, ध्यान न लगना',
        'दिल की धड़कन तेज़ लगना',
        'बच्चों में पढ़ाई और खेल में मन न लगना, जल्दी थक जाना',
        'कुछ लोगों को मिट्टी, चॉक या बर्फ़ खाने की इच्छा होती है',
      ]) + p('ये लक्षण दूसरी बीमारियों में भी होते हैं, इसलिए अंदाज़े से गोली न लें — ख़ून की जाँच कराएँ।') },
      { h: 'कब Hb (हीमोग्लोबिन) जाँच कराएँ', html: p('WHO की 2024 की गाइडलाइन के अनुसार एनीमिया तब माना जाता है जब हीमोग्लोबिन इससे कम हो:') +
        t(['किसके लिए', 'इससे कम हो तो एनीमिया (g/dL)'], [['पुरुष (15–65 साल)', '13.0'], ['महिला (15–65 साल, गर्भवती नहीं)', '12.0'], ['गर्भवती — पहली और तीसरी तिमाही', '11.0'], ['गर्भवती — दूसरी तिमाही', '10.5'], ['बच्चे 24–59 महीने', '11.0'], ['बच्चे 6–23 महीने', '10.5']]) +
        p('ऊपर के लक्षण हों, गर्भावस्था हो, माहवारी में बहुत ज़्यादा खून जाता हो, या बच्चा कमज़ोर दिखे तो नज़दीकी सरकारी अस्पताल या आंगनवाड़ी में Hb जाँच कराएँ — यह सस्ती और आसान जाँच है। <b>तुरंत डॉक्टर को दिखाएँ</b> अगर साँस बहुत फूले, सीने में दर्द हो, बेहोशी आए, या मल काला हो या उसमें ख़ून दिखे।') },
      { h: 'आयरन वाली थाली — एक दिन का उदाहरण', html: ul([
        '<b>नाश्ता:</b> पोहा में मूँगफली और नींबू, या बाजरे/रागी की रोटी — साथ में अमरूद या संतरा।',
        '<b>दोपहर:</b> मसूर या चने की दाल, चौलाई या मेथी की सब्ज़ी, आटे की रोटी, टमाटर-प्याज़ का सलाद नींबू के साथ।',
        '<b>शाम:</b> भुना चना और गुड़ का छोटा टुकड़ा (डायबिटीज़ हो तो गुड़ छोड़ दें)। चाय खाने से एक घंटा दूर रखें।',
        '<b>रात:</b> राजमा या साबुत मूँग, सहजन के पत्तों या पालक की सब्ज़ी; मांसाहारी हों तो हफ़्ते में कभी-कभार कलेजी या मछली।',
      ]) + p('पूरी संतुलित थाली के लिए ' + a('/sehat/diet-plan/', 'भारतीय डाइट प्लान') + ' और प्रोटीन के लिए ' + a('/sehat/protein-wale-khane/', 'प्रोटीन वाले खाने') + ' देखें।') },
    ],
    faq: [
      ['महिलाओं को रोज़ कितना आयरन चाहिए?', 'ICMR-NIN 2020 के अनुसार वयस्क महिला को लगभग 29 मिलीग्राम और वयस्क पुरुष को लगभग 19 मिलीग्राम आयरन रोज़ चाहिए।'],
      ['सबसे ज़्यादा आयरन किस खाने में है?', 'IFCT 2017 की हमारी सूची में सोयाबीन (8.3), साबुत मसूर (7.6), लाल चौलाई (7.3), मसूर दाल (7.1) और काला चना (6.8 मिलीग्राम प्रति 100 ग्राम) सबसे ऊपर हैं।'],
      ['क्या पालक में सबसे ज़्यादा आयरन है?', 'नहीं। IFCT 2017 के अनुसार पालक में लगभग 3 मिलीग्राम प्रति 100 ग्राम है, जबकि चौलाई, सहजन के पत्ते, बाजरा और मसूर में इससे ज़्यादा।'],
      ['खाने के साथ चाय पीना ठीक है?', 'ICMR-NIN 2024 की गाइडलाइन पर आई ख़बरों के अनुसार खाने से लगभग एक घंटा पहले और बाद चाय-कॉफ़ी से बचें, क्योंकि ये आयरन को सोखने नहीं देतीं।'],
      ['आयरन की गोली कितनी लेनी चाहिए?', 'यह उम्र, गर्भावस्था और Hb जाँच पर निर्भर है। मात्रा डॉक्टर, आशा या आंगनवाड़ी कार्यकर्ता ही बताएँ — ख़ुद से गोली शुरू न करें।'],
      ['भारत में कितने लोगों को एनीमिया है?', 'NFHS-5 (2019–21) के अनुसार 6–59 महीने के 67.1% बच्चे, 15–49 साल की 57% महिलाएँ और लगभग 25% पुरुष एनीमिया से प्रभावित थे।'],
      ['Hb कितना होना चाहिए?', 'WHO 2024 के अनुसार गैर-गर्भवती महिला में 12 g/dL से कम और पुरुष में 13 g/dL से कम हो तो एनीमिया माना जाता है।'],
    ],
  },
  en: {
    title: 'Iron-Rich Indian Foods — Prevent Anaemia: Full Food List | NextGrade',
    desc: 'How common anaemia is in India (NFHS-5), daily iron need, an IFCT list of iron-rich foods, pairing with vitamin C, when to drink tea, and when to test your Hb.',
    h1: '🥬 Iron-Rich Indian Foods — A Simple Way to Prevent Anaemia',
    lead: 'In India more than half of women and two in three young children have anaemia. The biggest reason is too little iron in food. The good news: cheap home foods like bajra, chana, masoor, chaulai and jaggery have good iron — and a few small habits help the body absorb it.',
    card: 'Preventing anaemia, iron-rich foods, the right time for tea',
    sections: [
      { h: 'How common is anaemia in India?', html: p('National Family Health Survey NFHS-5 (2019–21) figures, as given in a reply in Parliament:') +
        t(['Group', 'Anaemia (NFHS-5)'], [['Children 6–59 months', '67.1%'], ['Women 15–49 years', '57.0%'], ['Men 15–49 years', '25.1%']]) +
        p('To tackle this, the government launched <b>Anemia Mukt Bharat</b> in 2018 with a “6×6×6” strategy: six age groups (young children, children of 5–9, adolescents, women of reproductive age, pregnant women and breastfeeding mothers), six interventions (such as iron-folic acid tablets, deworming, awareness, and attention to other causes like malaria) and six institutional mechanisms. Tablets are given at anganwadis, schools and government hospitals — the ASHA worker or doctor will tell you how many and when.') },
      { h: 'How much iron do you need a day?', html: p('ICMR-NIN’s 2020 report sets about <b>19 mg</b> a day for adult men and about <b>29 mg</b> for adult women. Women need more because of monthly blood loss. Need rises further in pregnancy, for which the government gives free IFA tablets — ICMR-NIN’s guidelines also say a pregnant woman gets calcium and IFA after 12 weeks, continued during breastfeeding.',
        'Reaching 29 mg from food alone isn’t easy, so iron-rich foods should be in every meal — eating spinach now and then is not enough.') },
      { h: 'Iron in common foods (IFCT 2017)', html: p('Values are per 100 g of raw food, from ICMR-NIN’s Indian Food Composition Tables (IFCT 2017), highest first.') +
        ironTable(1, ['Food', 'Type', 'Iron (mg / 100 g)']) +
        p('Two things to note. First, iron from plants (pulses, cereals, leaves) is absorbed less than iron from meat, fish and liver — so the absorption habits below matter more in a vegetarian diet. Second, people think spinach is the top iron source, but by IFCT, chaulai, drumstick leaves, bajra and masoor have more.') },
      { h: 'Habits that help your body absorb iron', html: ul([
        '<b>Add vitamin C</b> — squeeze lemon on food, or have amla, guava, orange or a tomato-onion salad with the meal. Vitamin C helps the body absorb plant iron.',
        '<b>Keep tea and coffee away from meals</b> — reports on ICMR-NIN’s 2024 guidelines advise avoiding tea and coffee for about an hour before and after meals, because their tannins bind iron.',
        '<b>Soak, sprout, ferment</b> — soaking and sprouting dal and chana, or fermenting batter for idli-dosa, are everyday kitchen methods that make food easier to digest.',
        '<b>Iron kadhai</b> — many homes cook sabzi in an iron kadhai; it’s an old habit, but don’t treat it as a substitute for treatment.',
        '<b>Don’t take calcium and iron tablets together</b> — if you take both, ask your doctor about spacing them.',
      ]) },
      { h: 'Who is at higher risk of anaemia', html: ul([
        '<b>Adolescent girls</b> — periods begin and growth is fast, so the need rises suddenly.',
        '<b>Pregnant and breastfeeding mothers</b> — the body makes blood for the baby too.',
        '<b>Young children</b> — after 6 months milk alone cannot meet iron needs, so complementary food must start on time.',
        '<b>People with very heavy periods</b>, or blood loss from piles, ulcers and similar causes.',
        '<b>Worm infection</b> — worms take both blood and nutrition; that is why the government gives deworming tablets at schools and anganwadis.',
        '<b>Vegetarians</b> whose plate is low in dal, green leaves and vitamin C.',
      ]) + p('These groups should get their Hb tested from time to time even without symptoms — mild anaemia often shows no clear signs. The good part is that most anaemia caused by low iron is preventable: regular iron-rich food, vitamin C at meals, tea kept away from meals, deworming on schedule, and tablets when a health worker advises them. Small changes made by the whole family — an extra katori of dal, a green leafy sabzi three or four times a week, a guava or amla a day — add up over months.') },
      { h: 'Signs of anaemia', html: ul([
        'Tiredness and weakness all the time, breathlessness on a short walk',
        'Pale face, lips, nails and inner eyelids',
        'Dizziness, headache, poor concentration',
        'A fast heartbeat',
        'In children: low interest in studies and play, tiring quickly',
        'Some people crave soil, chalk or ice',
      ]) + p('These signs also come with other illnesses, so don’t take tablets on a guess — get a blood test.') },
      { h: 'When to get your Hb (haemoglobin) tested', html: p('Under WHO’s 2024 guideline, anaemia means haemoglobin below:') +
        t(['Who', 'Anaemia if below (g/dL)'], [['Men (15–65 years)', '13.0'], ['Women (15–65, not pregnant)', '12.0'], ['Pregnant — 1st and 3rd trimester', '11.0'], ['Pregnant — 2nd trimester', '10.5'], ['Children 24–59 months', '11.0'], ['Children 6–23 months', '10.5']]) +
        p('If you have the signs above, are pregnant, have very heavy periods, or your child looks weak, get an Hb test at a nearby government hospital or anganwadi — it is a cheap, simple test. <b>See a doctor at once</b> for severe breathlessness, chest pain, fainting, or black or bloody stools.') },
      { h: 'An iron-rich day — an example', html: ul([
        '<b>Breakfast:</b> poha with peanuts and lemon, or bajra/ragi roti — with a guava or orange.',
        '<b>Lunch:</b> masoor or chana dal, chaulai or methi sabzi, atta roti, tomato-onion salad with lemon.',
        '<b>Evening:</b> roasted chana and a small piece of jaggery (skip jaggery if you have diabetes). Keep tea an hour away from meals.',
        '<b>Dinner:</b> rajma or whole moong, drumstick-leaf or spinach sabzi; for non-vegetarians, liver or fish now and then in the week.',
      ]) + p('For a full balanced thali see the ' + a('/en/sehat/diet-plan/', 'Indian diet plan') + ', and for protein see ' + a('/en/sehat/protein-wale-khane/', 'protein-rich foods') + '.') },
    ],
    faq: [
      ['How much iron do women need a day?', 'ICMR-NIN 2020 sets about 29 mg a day for adult women and about 19 mg for adult men.'],
      ['Which food has the most iron?', 'In our IFCT 2017 list, soybean (8.3), whole masoor (7.6), red chaulai (7.3), masoor dal (7.1) and kala chana (6.8 mg per 100 g) are at the top.'],
      ['Does spinach have the most iron?', 'No. By IFCT 2017 spinach has about 3 mg per 100 g; chaulai, drumstick leaves, bajra and masoor have more.'],
      ['Is it fine to drink tea with meals?', 'Reports on the ICMR-NIN 2024 guidelines advise avoiding tea and coffee about an hour before and after meals, because they reduce iron absorption.'],
      ['How many iron tablets should I take?', 'It depends on age, pregnancy and your Hb test. A doctor, ASHA or anganwadi worker should tell you the dose — don’t start tablets on your own.'],
      ['How many people in India have anaemia?', 'NFHS-5 (2019–21) found anaemia in 67.1% of children aged 6–59 months, 57% of women aged 15–49 and about 25% of men.'],
      ['What Hb level is normal?', 'Under WHO 2024, anaemia means Hb below 12 g/dL in non-pregnant women and below 13 g/dL in men.'],
    ],
  },
  hinglish: {
    title: 'Iron Wale Khane — Khoon ki Kami (Anaemia) se Bachaav | NextGrade',
    desc: 'Bharat mein khoon ki kami kitni aam hai (NFHS-5), roz kitna iron chahiye, iron wale khaane ki IFCT list, vitamin C ka saath, chai ka sahi samay aur Hb jaanch.',
    h1: '🥬 Iron Wale Khane — Khoon ki Kami se Bachne ka Aasaan Tareeka',
    lead: 'Bharat mein aadhi se zyada mahilayein aur har teen mein se do chhote bachche khoon ki kami (anaemia) se joojh rahe hain. Iski sabse badi vajah khaane mein iron ki kami hai. Achhi baat yeh hai ki bajra, chana, masoor, chaulai, gud jaisi saste gharelu cheezon mein achha iron hai — aur kuch chhoti aadatein use shareer tak pahunchaane mein bahut madad karti hain.',
    card: 'Khoon ki kami se bachaav, iron wale khaane, chai ka sahi samay',
    sections: [
      { h: 'Bharat mein khoon ki kami kitni hai?', html: p('Rashtriya Parivaar Swasthya Survey NFHS-5 (2019–21) ke aankde Sansad mein diye gaye jawab mein darj hain:') +
        t(['Samooh', 'Anaemia (NFHS-5)'], [['6 se 59 mahine ke bachche', '67.1%'], ['15–49 saal ki mahilayein', '57.0%'], ['15–49 saal ke purush', '25.1%']]) +
        p('Isi se nipatne ke liye sarkar ne 2018 mein <b>Anemia Mukt Bharat</b> shuru kiya — "6×6×6" strategy: chhe umar-samooh (chhote bachche, 5–9 saal ke bachche, kishor, prajanan umar ki mahilayein, garbhvati aur stanpaan karaane wali maayein), chhe upaay (jaise iron-folic acid ki goli, pet ke keedon ki dawa, jaagrukta, aur malaria jaisi doosri vajahon par dhyaan) aur chhe sansthaagat vyavasthaayein. Goliyan aanganwadi, school aur sarkari aspataal se milti hain — kitni aur kab leni hai, yeh ASHA didi ya doctor batayenge.') },
      { h: 'Roz kitna iron chahiye?', html: p('ICMR-NIN ki 2020 ki report ke mutaabik adult purush ko roz lagbhag <b>19 milligram</b> aur adult mahila ko lagbhag <b>29 milligram</b> iron chahiye. Mahilaon ko zyada isliye kyunki maahvaari mein har mahine khoon jaata hai. Pregnancy mein zaroorat aur badhti hai, jiske liye sarkar muft IFA goli deti hai — ICMR-NIN ki guideline bhi kehti hai ki 12 hafte ke baad garbhvati mahila ko calcium aur IFA di jaati hai aur stanpaan mein jaari rehti hai.',
        'Akele khaane se 29 milligram poora karna aasaan nahi, isliye iron wale khaane roz ki thaali mein har baar hone chahiye — sirf kabhi-kabhaar palak kha lena kaafi nahi.') },
      { h: 'Kis khaane mein kitna iron hai (IFCT 2017)', html: p('Aankde 100 gram kachche khaane ke hain, ICMR-NIN ki Indian Food Composition Tables (IFCT 2017) se. Bade-se-chhota kram hai.') +
        ironTable(2, ['Khaana', 'Kis tarah ka', 'Iron (mg / 100 g)']) +
        p('Do baatein dhyaan dene ki: pehli, paudhon wala iron (dal, anaaj, pattiyan) shareer kam sokhta hai, jabki meat-machhli-kaleji wala iron zyada aasaani se sokha jaata hai — isliye veg khaane mein neeche likhi "sokhne wali" aadatein aur zaroori hain. Doosri, palak ko log sabse bada iron srot maante hain, par IFCT ke hisaab se chaulai, sahjan ke patte, bajra aur masoor mein usse zyada iron hai.') },
      { h: 'Iron ko shareer tak pahunchaane wali aadatein', html: ul([
        '<b>Vitamin C saath lein</b> — khaane ke saath nimbu nichodein, amla, amrood, santra ya tamatar-pyaaz ka salad rakhein. Vitamin C paudhon wale iron ko sokhne mein madad karta hai.',
        '<b>Chai-coffee khaane se door</b> — ICMR-NIN ki 2024 ki guideline par aayi khabron ke mutaabik khaane se lagbhag ek ghanta pehle aur ek ghanta baad tak chai-coffee se bachein, kyunki inmein maujood tannin iron ko baandh lete hain.',
        '<b>Ankurit karein aur bhigoyein</b> — dal aur chane ko bhigona, ankurit karna ya khameer uthaana (idli-dosa) aam rasoi ke tareeke hain jo khaane ko pachaane mein aasaan banaate hain.',
        '<b>Lohe ki kadhai</b> — kai gharon mein sabzi lohe ki kadhai mein banti hai; yeh purani aadat hai, par ise dawa ka vikalp na maanein.',
        '<b>Calcium ki goli aur iron ki goli ek saath nahi</b> — dono chal rahi hon to samay ka antar doctor se poochhein.',
      ]) },
      { h: 'Kinhe khoon ki kami ka khatra zyada hai', html: ul([
        '<b>Kishor ladkiyan</b> — maahvaari shuru hone aur tez badhat ke saal mein zaroorat achaanak badhti hai.',
        '<b>Garbhvati aur stanpaan karaane wali maayein</b> — bachche ke liye bhi khoon banana padta hai.',
        '<b>Chhote bachche</b> — 6 mahine ke baad sirf doodh se iron poora nahi hota, oopri khaana samay par shuru karna zaroori hai.',
        '<b>Jinhe maahvaari mein bahut zyada khoon jaata hai</b> ya bawaseer, ulcer jaisi vajah se khoon jaata hai.',
        '<b>Pet mein keede</b> — keede khoon aur poshan dono le lete hain; isliye sarkar school aur aanganwadi mein keedon ki dawa deti hai.',
        '<b>Veg log</b> — jinki thaali mein dal, hari pattiyan aur vitamin C kam hai.',
      ]) + p('In logon ko Hb jaanch samay-samay par karaani chahiye, bhale lakshan na hon — kyunki halki kami mein aksar koi khaas lakshan nahi dikhta.') },
      { h: 'Khoon ki kami ke lakshan', html: ul([
        'Har samay thakaan, kamzori, thoda chalne par saans phoolna',
        'Chehra, honth, naakhoon aur aankh ki palak ke andar ka hissa peela dikhna',
        'Chakkar aana, sirdard, dhyaan na lagna',
        'Dil ki dhadkan tez lagna',
        'Bachchon mein padhai aur khel mein mann na lagna, jaldi thak jaana',
        'Kuch logon ko mitti, chalk ya barf khaane ki ichchha hoti hai',
      ]) + p('Yeh lakshan doosri bimariyon mein bhi hote hain, isliye andaaze se goli na lein — khoon ki jaanch karaayein.') },
      { h: 'Kab Hb (haemoglobin) jaanch karaayein', html: p('WHO ki 2024 ki guideline ke mutaabik anaemia tab maana jaata hai jab haemoglobin isse kam ho:') +
        t(['Kiske liye', 'Isse kam ho to anaemia (g/dL)'], [['Purush (15–65 saal)', '13.0'], ['Mahila (15–65 saal, garbhvati nahi)', '12.0'], ['Garbhvati — pehli aur teesri timaahi', '11.0'], ['Garbhvati — doosri timaahi', '10.5'], ['Bachche 24–59 mahine', '11.0'], ['Bachche 6–23 mahine', '10.5']]) +
        p('Upar ke lakshan hon, pregnancy ho, maahvaari mein bahut zyada khoon jaata ho, ya bachcha kamzor dikhe to nazdeeki sarkari aspataal ya aanganwadi mein Hb jaanch karaayein — yeh sasti aur aasaan jaanch hai. <b>Turant doctor ko dikhaayein</b> agar saans bahut phoole, seene mein dard ho, behoshi aaye, ya mal kaala ho ya usmein khoon dikhe.') },
      { h: 'Iron wali thaali — ek din ka udaharan', html: ul([
        '<b>Naashta:</b> poha mein moongphali aur nimbu, ya bajre/ragi ki roti — saath mein amrood ya santra.',
        '<b>Dopahar:</b> masoor ya chane ki dal, chaulai ya methi ki sabzi, aate ki roti, tamatar-pyaaz ka salad nimbu ke saath.',
        '<b>Shaam:</b> bhuna chana aur gud ka chhota tukda (diabetes ho to gud chhod dein). Chai khaane se ek ghanta door rakhein.',
        '<b>Raat:</b> rajma ya sabut moong, sahjan ke patton ya palak ki sabzi; non-veg hon to hafte mein kabhi-kabhaar kaleji ya machhli.',
      ]) + p('Poori santulit thaali ke liye ' + a('/hinglish/sehat/diet-plan/', 'Indian diet plan') + ' aur protein ke liye ' + a('/hinglish/sehat/protein-wale-khane/', 'protein wale khaane') + ' dekhein.') },
    ],
    faq: [
      ['Mahilaon ko roz kitna iron chahiye?', 'ICMR-NIN 2020 ke mutaabik adult mahila ko lagbhag 29 milligram aur adult purush ko lagbhag 19 milligram iron roz chahiye.'],
      ['Sabse zyada iron kis khaane mein hai?', 'IFCT 2017 ki humari list mein soyabean (8.3), sabut masoor (7.6), laal chaulai (7.3), masoor dal (7.1) aur kala chana (6.8 mg prati 100 g) sabse upar hain.'],
      ['Kya palak mein sabse zyada iron hai?', 'Nahi. IFCT 2017 ke mutaabik palak mein lagbhag 3 mg prati 100 g hai, jabki chaulai, sahjan ke patte, bajra aur masoor mein usse zyada.'],
      ['Khaane ke saath chai peena theek hai?', 'ICMR-NIN 2024 ki guideline par aayi khabron ke mutaabik khaane se lagbhag ek ghanta pehle aur baad chai-coffee se bachein, kyunki yeh iron ko sokhne nahi deti.'],
      ['Iron ki goli kitni leni chahiye?', 'Yeh umar, pregnancy aur Hb jaanch par nirbhar hai. Matra doctor, ASHA ya aanganwadi karyakarta hi batayein — khud se goli shuru na karein.'],
      ['Bharat mein kitne logon ko anaemia hai?', 'NFHS-5 (2019–21) ke mutaabik 6–59 mahine ke 67.1% bachche, 15–49 saal ki 57% mahilayein aur lagbhag 25% purush anaemia se prabhavit the.'],
      ['Hb kitna hona chahiye?', 'WHO 2024 ke mutaabik gair-garbhvati mahila mein 12 g/dL se kam aur purush mein 13 g/dL se kam ho to anaemia maana jaata hai.'],
    ],
  },
};

export const PAGES = [PROTEIN, IRONPG];
