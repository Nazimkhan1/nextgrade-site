/**
 * /sehat/diet-plan/ and /sehat/weight-loss-diet/ — written 1 Jan 2027 by the NextGrade team.
 * Facts (checked 1 Jan 2027, see MY-PLANS/traffic/FACTS-SEHAT-DIET.md):
 *  - ICMR-NIN "My Plate for the Day" (policy brief + leaflet): 2000 kcal; raw g/day cereals 250, pulses 85,
 *    milk/curd 300 ml, vegetables+GLV 400, fruits 100, nuts & seeds 35, fats & oils 27; ~15 %E protein, ~30 %E fat;
 *    sugar to be restricted to 25–30 g/day; eggs/fish/meat can replace part of pulses; prefer fresh fruit over juice;
 *    minimum 8–10 food groups; vegetables/fruits ~half the plate; people trying to lose weight may cut down cereals;
 *    not for any specific medical condition.
 *  - ICMR-NIN Dietary Guidelines for Indians 2024 (booklet): added salt max 5 g/day, iodised salt; sugar < 5 % of energy;
 *    cereal:pulse 3:1; protein powders unnecessary for normal healthy life; avoid vanaspati / re-heated oil; limit ghee,
 *    butter; 30–45 min moderate activity for adults, 60 min for children; sleep 6–8 h; slow and steady weight loss,
 *    extreme approaches may be hazardous; food label points (ingredients in descending order, per 100 g/ml or serving,
 *    % RDA per serving, cross-check claims).
 *  - Vikaspedia (Govt of India portal) summary of the NIN guideline on obesity: ~0.5 kg/week loss is safe; waist
 *    > 90 cm men / > 80 cm women = higher risk; weight-reduction diets not below 1000 kcal/day (NIN DGI, as reported).
 *  - Indian consensus (Misra et al., JAPI 2009): BMI 23.0–24.9 overweight, ≥ 25 obese for Asian Indians.
 *  - FSSAI Eat Right India "How to read labels".
 * Household measures (katori, roti) are our own rough conversions and are marked "about / lagbhag".
 */

const SRC_COMMON = [
  { url: 'https://www.nin.res.in/brief/Policy%20Brief%20My%20Plate%20J18%2024.pdf', name: 'ICMR-NIN — Policy brief: My Plate for the Day (2024)' },
  { url: 'https://nin.res.in/downloads/My%20plate%20for%20the%20day-english-09-10-2023.pdf', name: 'ICMR-NIN — My Plate for the Day (leaflet)' },
  { url: 'https://nin.res.in/downloads/DGI_Booklet_English_CMYK.pdf', name: 'ICMR-NIN — Dietary Guidelines for Indians 2024 (booklet)' },
];

const tbl = (head, rows) => `<table><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const ul = (items) => `<ul>${items.map((t) => `<li>${t}</li>`).join('')}</ul>`;
const p = (...t) => t.map((x) => `<p>${x}</p>`).join('\n');

// ---------------------------------------------------------------- diet-plan
const PLATE = {
  hi: tbl(['खाने का समूह', 'रोज़ कितना (कच्चा वज़न)', 'दिन की ऊर्जा में हिस्सा'], [
    ['अनाज और मोटे अनाज (गेहूँ, चावल, बाजरा, ज्वार, रागी)', '250 ग्राम', 'लगभग 42%'],
    ['दालें (अंडा, मछली, मांस इसकी जगह ले सकते हैं)', '85 ग्राम', 'लगभग 14%'],
    ['दूध / दही', '300 मि.ली.', 'लगभग 11%'],
    ['सब्ज़ियाँ और हरी पत्तेदार सब्ज़ियाँ', '400 ग्राम', 'लगभग 9%'],
    ['फल (ताज़ा, जूस नहीं)', '100 ग्राम', 'लगभग 3%'],
    ['मेवे और बीज (मूँगफली, तिल, अलसी आदि)', '35 ग्राम', 'लगभग 9%'],
    ['तेल और घी', '27 ग्राम', 'लगभग 12%'],
  ]),
  en: tbl(['Food group', 'Per day (raw weight)', 'Share of the day’s energy'], [
    ['Cereals and millets (wheat, rice, bajra, jowar, ragi)', '250 g', 'about 42%'],
    ['Pulses (eggs, fish or meat can replace a part)', '85 g', 'about 14%'],
    ['Milk / curd', '300 ml', 'about 11%'],
    ['Vegetables and green leafy vegetables', '400 g', 'about 9%'],
    ['Fruits (fresh, not juice)', '100 g', 'about 3%'],
    ['Nuts and seeds (groundnut, sesame, flaxseed…)', '35 g', 'about 9%'],
    ['Fats and oils', '27 g', 'about 12%'],
  ]),
  hinglish: tbl(['Khaane ka group', 'Roz kitna (kachcha wazan)', 'Din ki energy mein hissa'], [
    ['Anaaj aur mote anaaj (gehun, chawal, bajra, jowar, ragi)', '250 gram', 'lagbhag 42%'],
    ['Daalein (anda, machhli, meat iski jagah le sakte hain)', '85 gram', 'lagbhag 14%'],
    ['Doodh / dahi', '300 ml', 'lagbhag 11%'],
    ['Sabziyan aur hari pattedar sabziyan', '400 gram', 'lagbhag 9%'],
    ['Phal (taaza, juice nahi)', '100 gram', 'lagbhag 3%'],
    ['Meve aur beej (moongphali, til, alsi aadi)', '35 gram', 'lagbhag 9%'],
    ['Tel aur ghee', '27 gram', 'lagbhag 12%'],
  ]),
};

const VEGDAY = {
  hi: tbl(['समय', 'क्या खाएँ (लगभग)'], [
    ['सुबह उठकर', 'एक गिलास पानी; चाहें तो 5–6 भीगे बादाम या एक मुट्ठी भुनी मूँगफली'],
    ['नाश्ता', 'सब्ज़ी वाला पोहा या 2 बेसन-सब्ज़ी चीले + एक कटोरी दही'],
    ['बीच में', 'एक मौसमी फल — अमरूद, संतरा, केला या पपीता'],
    ['दोपहर', '2–3 रोटी (गेहूँ या बाजरा/ज्वार), एक कटोरी दाल, एक कटोरी हरी सब्ज़ी, सलाद, छाछ'],
    ['शाम', 'भुने चने या स्प्राउट्स चाट, बिना चीनी या कम चीनी की चाय'],
    ['रात', 'थोड़ा चावल या 2 रोटी, राजमा/छोले/मूँग, एक कटोरी मौसमी सब्ज़ी'],
    ['सोने से पहले (चाहें तो)', 'एक कप गुनगुना दूध'],
  ]),
  en: tbl(['Time', 'What to eat (roughly)'], [
    ['On waking', 'A glass of water; if you like, 5–6 soaked almonds or a handful of roasted groundnuts'],
    ['Breakfast', 'Vegetable poha or 2 besan-vegetable cheelas + a katori of curd'],
    ['Mid-morning', 'One seasonal fruit — guava, orange, banana or papaya'],
    ['Lunch', '2–3 rotis (wheat or bajra/jowar), a katori of dal, a katori of green vegetable, salad, buttermilk'],
    ['Evening', 'Roasted chana or sprouts chaat, tea with little or no sugar'],
    ['Dinner', 'Some rice or 2 rotis, rajma/chhole/moong, a katori of seasonal vegetable'],
    ['Bedtime (optional)', 'A cup of warm milk'],
  ]),
  hinglish: tbl(['Samay', 'Kya khaayein (lagbhag)'], [
    ['Subah uthkar', 'Ek glass paani; chahein to 5–6 bheege badaam ya ek mutthi bhuni moongphali'],
    ['Naashta', 'Sabzi wala poha ya 2 besan-sabzi cheele + ek katori dahi'],
    ['Beech mein', 'Ek mausami phal — amrood, santra, kela ya papita'],
    ['Dopahar', '2–3 roti (gehun ya bajra/jowar), ek katori daal, ek katori hari sabzi, salad, chhaachh'],
    ['Shaam', 'Bhune chane ya sprouts chaat, bina cheeni ya kam cheeni ki chai'],
    ['Raat', 'Thoda chawal ya 2 roti, rajma/chhole/moong, ek katori mausami sabzi'],
    ['Sone se pehle (chahein to)', 'Ek cup gunguna doodh'],
  ]),
};

const NVDAY = {
  hi: tbl(['समय', 'क्या खाएँ (लगभग)'], [
    ['नाश्ता', '2 उबले अंडे या अंडा-भुर्जी, 1–2 रोटी या ब्रेड के 2 स्लाइस, सब्ज़ी'],
    ['बीच में', 'एक मौसमी फल'],
    ['दोपहर', '2–3 रोटी या चावल, एक कटोरी दाल, सब्ज़ी, सलाद, दही'],
    ['शाम', 'भुने चने या मूँगफली, चाय'],
    ['रात', 'चावल या रोटी के साथ मछली या चिकन करी (कम तेल में), एक कटोरी सब्ज़ी'],
  ]),
  en: tbl(['Time', 'What to eat (roughly)'], [
    ['Breakfast', '2 boiled eggs or egg bhurji, 1–2 rotis or 2 slices of bread, vegetables'],
    ['Mid-morning', 'One seasonal fruit'],
    ['Lunch', '2–3 rotis or rice, a katori of dal, vegetable, salad, curd'],
    ['Evening', 'Roasted chana or groundnuts, tea'],
    ['Dinner', 'Fish or chicken curry (little oil) with rice or roti, a katori of vegetable'],
  ]),
  hinglish: tbl(['Samay', 'Kya khaayein (lagbhag)'], [
    ['Naashta', '2 ubale ande ya anda-bhurji, 1–2 roti ya bread ke 2 slice, sabzi'],
    ['Beech mein', 'Ek mausami phal'],
    ['Dopahar', '2–3 roti ya chawal, ek katori daal, sabzi, salad, dahi'],
    ['Shaam', 'Bhune chane ya moongphali, chai'],
    ['Raat', 'Chawal ya roti ke saath machhli ya chicken curry (kam tel mein), ek katori sabzi'],
  ]),
};

const DIET_PLAN = {
  slug: 'diet-plan', emoji: '🥗', updated: '2027-01-01',
  sources: [
    ...SRC_COMMON,
    { url: 'https://eatrightindia.gov.in/how-to-read-label.jsp', name: 'FSSAI Eat Right India — How to read labels' },
  ],
  hi: {
    title: 'संतुलित आहार: भारतीय डाइट प्लान (ICMR-NIN थाली) | NextGrade',
    desc: 'ICMR-NIN की "माय प्लेट फ़ॉर द डे" के हिसाब से रोज़ कितना अनाज, दाल, सब्ज़ी, फल, दूध और तेल — शाकाहारी और मांसाहारी दिन का नमूना, कम बजट के विकल्प।',
    h1: '🥗 संतुलित आहार — भारतीय डाइट प्लान',
    card: 'रोज़ की थाली में कितना अनाज, दाल, सब्ज़ी, फल, दूध और तेल — ICMR-NIN के हिसाब से',
    lead: 'अच्छी सेहत के लिए महँगे डाइट प्लान की ज़रूरत नहीं है। भारत के राष्ट्रीय पोषण संस्थान (ICMR-NIN, हैदराबाद) ने 2024 में "भारतीयों के लिए आहार दिशानिर्देश" और "माय प्लेट फ़ॉर द डे" जारी किए। इस पेज पर हमने उन्हीं को आसान भाषा में समझाया है — रोज़ किस चीज़ की कितनी मात्रा चाहिए, एक आम भारतीय घर में वह थाली कैसी दिखेगी, और नमक-चीनी-तेल की सीमा क्या है।',
    sections: [
      { h: 'ICMR-NIN की "माय प्लेट फ़ॉर द डे" क्या है', html: p(
        'यह एक आदर्श थाली का मॉडल है जो लगभग 2000 किलो-कैलोरी रोज़ के हिसाब से बना है — यानी एक सामान्य, स्वस्थ वयस्क जो हल्का-फुल्का काम करता है। NIN कहता है कि पोषक तत्व कम से कम 8 से 10 तरह के खाने के समूहों से आने चाहिए, और थाली का लगभग आधा हिस्सा सब्ज़ियों, हरी पत्तेदार सब्ज़ियों, कंद-मूल और फलों का होना चाहिए। बाक़ी में अनाज और मोटे अनाज, फिर दालें, मेवे और तेल आते हैं।',
        'NIN के सर्वे में पाया गया कि बहुत से लोग ज़रूरत से कहीं ज़्यादा अनाज खा रहे हैं और दाल, दूध, मेवे, सब्ज़ी और फल कम। साथ ही चिप्स, बिस्कुट, मिठाई और जूस जैसी चीज़ें दिन की 10% से ज़्यादा कैलोरी दे रही थीं। यह थाली इसी असंतुलन को ठीक करने के लिए है।',
        'ध्यान रखें: किसी की ज़रूरत उसके वज़न और मेहनत पर निर्भर करती है। मेहनत कम है तो अनाज थोड़ा घटाएँ, ज़्यादा है तो थोड़ा बढ़ाएँ — लेकिन सब्ज़ी, फल और दूध का हिस्सा वैसा ही रखें। यह थाली किसी बीमारी के इलाज के लिए नहीं है; बीमारी में डॉक्टर या डाइटीशियन की बताई डाइट ही लें।',
      ) },
      { h: 'रोज़ कितना खाएँ — पूरी तालिका', html: PLATE.hi + p(
        'ये मात्राएँ कच्चे वज़न की हैं — यानी पकाने से पहले का आटा, चावल या दाल। इस थाली से दिन की लगभग 15% ऊर्जा प्रोटीन से और लगभग 30% वसा से आती है।',
        'घर के हिसाब से मोटा अंदाज़ा (हमारा अनुमान, तौलकर एक बार देख लें): 250 ग्राम अनाज का मतलब है दिन भर में लगभग 5–6 मध्यम रोटियाँ और एक कटोरी पका चावल। 85 ग्राम दाल का मतलब लगभग दो से तीन कटोरी पकी दाल या राजमा-छोले। 400 ग्राम सब्ज़ी का मतलब दो कटोरी पकी सब्ज़ी और एक प्लेट सलाद। 27 ग्राम तेल लगभग 5–6 छोटे चम्मच होता है — और यह पूरे दिन के खाने का है, सिर्फ़ एक सब्ज़ी का नहीं।',
      ) },
      { h: 'शाकाहारी दिन का नमूना', html: VEGDAY.hi + p('दाल के साथ अनाज खाना अच्छा है: NIN के अनुसार अनाज और दाल को लगभग 3:1 के अनुपात में मिलाने से प्रोटीन की गुणवत्ता बेहतर होती है। शाकाहारी लोग दाल, बीन्स, मटर और दूध-दही से अपना प्रोटीन पूरा कर सकते हैं।') },
      { h: 'मांसाहारी दिन का नमूना', html: NVDAY.hi + p('अंडा, मछली, चिकन या मांस दाल के एक हिस्से की जगह ले सकते हैं — दाल पूरी तरह बंद न करें। NIN समुद्री मछली (जैसे मैकेरल/बांगड़ा, टूना) को हफ़्ते में लगभग 200 ग्राम तक अच्छा मानता है, क्योंकि उसमें ओमेगा-3 वसा होती है। मांस को कम तेल में, भूनकर या करी में पकाएँ; बार-बार तलने से बचें।') },
      { h: 'कम बजट में भी संतुलित थाली', html: ul([
        'मौसमी और स्थानीय सब्ज़ियाँ-फल लें — ये सस्ते भी होते हैं और ताज़े भी। अमरूद, केला, पपीता, आँवला अच्छे विकल्प हैं।',
        'हरी पत्तेदार सब्ज़ी (पालक, मेथी, सरसों, चौलाई, सहजन के पत्ते) रोज़ किसी न किसी रूप में लें।',
        'गेहूँ-चावल के साथ बाजरा, ज्वार, रागी जैसे मोटे अनाज मिलाएँ।',
        'महँगे मेवों की जगह मूँगफली, तिल और भुने चने भी प्रोटीन और अच्छी वसा देते हैं।',
        'घर का दही और छाछ पैकेट वाले पेय से सस्ते और बेहतर हैं।',
        'घर में गमले या आँगन में धनिया, पालक, मेथी उगाना भी NIN की सलाह में है।',
      ]) },
      { h: 'नमक, चीनी और तेल की सीमा', html: ul([
        '<b>नमक:</b> ऊपर से डाला गया नमक दिन में ज़्यादा से ज़्यादा 5 ग्राम (लगभग एक छोटा चम्मच)। आयोडीन वाला नमक लें। अचार, पापड़, चटनी-सॉस, चिप्स, नमकीन और बिस्कुट में छिपा नमक भी गिनें।',
        '<b>चीनी:</b> दिन की कुल ऊर्जा का 5% से कम — 2000 कैलोरी पर यह लगभग 25 ग्राम बैठता है। NIN की थाली में लिखा है कि चीनी 25–30 ग्राम रोज़ तक सीमित रखें, और जितनी चीनी लें उतना अनाज कम करें। 2 साल से छोटे बच्चों को ऊपर से चीनी बिल्कुल न दें।',
        '<b>तेल:</b> पूरे दिन का लगभग 27 ग्राम। एक ही तेल की जगह अलग-अलग तेल बदलकर इस्तेमाल करें। घी-मक्खन सीमित रखें, वनस्पति (डालडा जैसी हाइड्रोजनेटेड वसा) से बचें, और तलने के बाद बचे तेल को बार-बार गरम करके दोबारा इस्तेमाल न करें।',
        '<b>पैकेट वाला खाना:</b> NIN के अनुसार बहुत ज़्यादा प्रोसेस किया गया खाना (कोल्ड ड्रिंक, पैकेट जूस, केक-बिस्कुट, इंस्टेंट नूडल्स, ब्रेकफ़ास्ट सीरियल, "हेल्थ ड्रिंक") कम से कम लें। उसमें विटामिन मिला देने से वह पौष्टिक नहीं हो जाता।',
      ]) },
      { h: 'पैकेट का लेबल कैसे पढ़ें', html: ul([
        'बनने की तारीख़ और "एक्सपायरी" या "बेस्ट बिफ़ोर" की तारीख़ देखें।',
        'सामग्री की सूची घटते क्रम में होती है — जो चीज़ सबसे ज़्यादा डाली गई है, वह सबसे पहले लिखी होती है। अगर चीनी, मैदा या तेल पहले-दूसरे नंबर पर है, तो समझ लें।',
        'पोषण की जानकारी प्रति 100 ग्राम/100 मि.ली. या प्रति "सर्विंग" होती है। एक पैकेट में दो सर्विंग हैं और आपने पूरा खा लिया, तो कैलोरी भी दोगुनी हुई।',
        'सोडियम (नमक), चीनी, सैचुरेटेड फ़ैट और ट्रांस फ़ैट जितने कम हों, उतना अच्छा; फ़ाइबर और प्रोटीन ज़्यादा हों तो अच्छा।',
        '"फ़ैट-फ़्री" का मतलब "कैलोरी-फ़्री" नहीं है। पैकेट पर लिखे दावों को सामग्री और पोषण तालिका से मिलाकर देखें।',
        'एलर्जी वाली चीज़ें (दूध, मूँगफली, अंडा, मछली, सोया, गेहूँ) लेबल पर लिखी जाती हैं — एलर्जी हो तो ज़रूर पढ़ें। पैकेट पर FSSAI का लोगो और लाइसेंस नंबर भी देखें।',
      ]) },
      { h: 'आम ग़लतफ़हमियाँ', html: ul([
        '<b>"फल का जूस, फल जितना ही अच्छा है"</b> — नहीं। NIN साबुत ताज़ा फल खाने को कहता है, जूस में फ़ाइबर निकल जाता है और चीनी जल्दी शरीर में जाती है।',
        '<b>"मसल्स के लिए प्रोटीन पाउडर ज़रूरी है"</b> — NIN के अनुसार सामान्य स्वस्थ जीवन के लिए प्रोटीन पाउडर की ज़रूरत नहीं है; लंबे समय तक ज़्यादा प्रोटीन सप्लीमेंट सेहत पर असर डाल सकते हैं। दाल, दूध, अंडा, मछली से प्रोटीन लें और साथ में कसरत करें।',
        '<b>"विटामिन की गोली से खाने की कमी पूरी हो जाती है"</b> — NIN कहता है कि कोई भी सप्लीमेंट संतुलित थाली की बराबरी नहीं कर सकता; खाने से मिले पोषक तत्व बेहतर तरह से शरीर में जाते हैं। गोली सिर्फ़ डॉक्टर के कहने पर लें।',
        '<b>"घर का खाना हमेशा सेहतमंद होता है"</b> — ज़्यादा तेल, घी, चीनी या नमक से बना घर का खाना भी नुक़सान कर सकता है।',
        '<b>"तेल बिल्कुल बंद कर दें"</b> — नहीं, शरीर को ज़रूरी वसा चाहिए। मात्रा सीमित रखें और तेल बदलते रहें।',
      ]) },
      { h: 'किसे डॉक्टर या डाइटीशियन से पूछकर बदलाव करना चाहिए', html: ul([
        'डायबिटीज़, हाई बीपी, किडनी, लीवर या दिल की बीमारी वाले लोग',
        'गर्भवती और दूध पिलाने वाली माताएँ (इन्हें अतिरिक्त भोजन और देखभाल चाहिए)',
        'छोटे बच्चे, किशोर और 60 साल से ऊपर के बुज़ुर्ग — इनकी ज़रूरतें अलग होती हैं',
        'जिन्हें किसी खाने से एलर्जी है या जिनकी कोई दवा चल रही है',
      ]) + p('इस थाली के साथ रोज़ 30–45 मिनट तेज़ चलना या कोई मध्यम कसरत भी ज़रूरी है — NIN इसे आहार दिशानिर्देशों का हिस्सा मानता है। अपना BMI <a href="/calculator/bmi/">BMI कैलकुलेटर</a> से और रोज़ की कैलोरी <a href="/calculator/bmr-calorie/">BMR कैलोरी कैलकुलेटर</a> से देख सकते हैं।') },
    ],
    faq: [
      ['एक दिन में कितनी रोटी खानी चाहिए?', 'ICMR-NIN की थाली में 2000 कैलोरी पर 250 ग्राम अनाज रोज़ है। यह पूरे दिन का अनाज है — रोटी, चावल, पोहा, दलिया सब मिलाकर। मोटे तौर पर यह 5–6 मध्यम रोटी और एक कटोरी चावल जितना है। मेहनत कम है तो कम करें।'],
      ['क्या चावल खाना बंद कर देना चाहिए?', 'नहीं। चावल भी अनाज है; मात्रा पर ध्यान दें और उसके साथ दाल, सब्ज़ी और दही लें। गेहूँ-चावल के साथ मोटे अनाज मिलाना अच्छा है।'],
      ['दिन में कितना नमक ठीक है?', 'ICMR-NIN के अनुसार ऊपर से डाला गया नमक दिन में 5 ग्राम तक। आयोडीन वाला नमक लें और पैकेट वाले खाने में छिपे नमक को भी गिनें।'],
      ['दिन में कितनी चीनी ठीक है?', 'दिन की कुल ऊर्जा का 5% से कम — 2000 कैलोरी पर लगभग 25 ग्राम। NIN की थाली 25–30 ग्राम रोज़ तक की सीमा बताती है। इसमें चाय, मिठाई और पेय की चीनी भी शामिल है।'],
      ['क्या प्रोटीन पाउडर लेना चाहिए?', 'ICMR-NIN के अनुसार सामान्य स्वस्थ लोगों को इसकी ज़रूरत नहीं है। दाल, दूध-दही, अंडा, मछली, चिकन और मेवों से प्रोटीन पूरा हो सकता है।'],
      ['शाकाहारी लोग प्रोटीन कैसे पूरा करें?', 'रोज़ दाल, बीन्स या छोले-राजमा, दूध-दही और मूँगफली-तिल लें। अनाज और दाल को साथ खाने से प्रोटीन की गुणवत्ता बढ़ती है।'],
      ['फल कब खाना चाहिए?', 'इसका कोई सख़्त नियम नहीं है। नाश्ते के साथ या दो भोजन के बीच साबुत फल खाएँ, जूस की जगह।'],
    ],
  },
  en: {
    title: 'Balanced Indian Diet Plan — ICMR-NIN My Plate | NextGrade',
    desc: 'How much cereal, dal, vegetables, fruit, milk and oil to eat each day as per ICMR-NIN’s “My Plate for the Day” — with a veg and non-veg sample day and budget tips.',
    h1: '🥗 Balanced Diet — An Indian Diet Plan',
    card: 'How much cereal, dal, vegetables, fruit, milk and oil a day — as per ICMR-NIN',
    lead: 'Eating well does not need an expensive diet plan. In 2024, India’s National Institute of Nutrition (ICMR-NIN, Hyderabad) released the “Dietary Guidelines for Indians” and its “My Plate for the Day”. This page explains them in plain words — how much of each food you need daily, what that plate looks like in an ordinary Indian home, and the limits for salt, sugar and oil.',
    sections: [
      { h: 'What is ICMR-NIN’s “My Plate for the Day”?', html: p(
        'It is a model plate built for about 2,000 kilocalories a day — roughly a healthy adult doing light work. NIN says nutrients should come from at least 8 to 10 food groups, and about half of the day’s plate should be vegetables, green leafy vegetables, roots and tubers, and fruits. The rest is cereals and millets, followed by pulses, nuts and oils.',
        'NIN’s surveys found many people eat far more cereal than needed and too little dal, milk, nuts, vegetables and fruit, while chips, biscuits, sweets and juices supplied over 10% of their calories. The plate is meant to correct that imbalance.',
        'Your own needs depend on your weight and how active you are. If you are less active, eat a little less cereal; if you do hard physical work, a little more — but keep the share of vegetables, fruit and milk the same. The plate is not meant for treating any illness; with a medical condition, follow the diet your doctor or dietitian gives you.',
      ) },
      { h: 'How much to eat each day — the full table', html: PLATE.en + p(
        'These are raw weights — flour, rice or dal before cooking. This plate gets about 15% of the day’s energy from protein and about 30% from fat.',
        'A rough kitchen guide (our estimate — weigh once to check): 250 g of cereal is about 5–6 medium rotis plus a katori of cooked rice over the whole day. 85 g of pulses is about two to three katoris of cooked dal or rajma-chhole. 400 g of vegetables is about two katoris of cooked sabzi plus a plate of salad. 27 g of oil is about 5–6 teaspoons — for all the day’s cooking, not for one dish.',
      ) },
      { h: 'A sample vegetarian day', html: VEGDAY.en + p('Eating cereal with dal is a good habit: NIN says combining cereals and pulses in about a 3:1 ratio improves protein quality. Vegetarians can meet their protein needs with dal, beans, peas and milk or curd.') },
      { h: 'A sample non-vegetarian day', html: NVDAY.en + p('Eggs, fish, chicken or meat can replace part of the dal — don’t drop dal completely. NIN suggests marine fish such as mackerel or tuna, about 200 g a week, for omega-3 fats. Cook meat in little oil, roasted or in a curry, and avoid frequent deep frying.') },
      { h: 'A balanced plate on a small budget', html: ul([
        'Buy seasonal, local vegetables and fruit — cheaper and fresher. Guava, banana, papaya and amla are good choices.',
        'Have a green leafy vegetable (spinach, methi, sarson, chaulai, drumstick leaves) in some form every day.',
        'Mix millets such as bajra, jowar and ragi with wheat and rice.',
        'Instead of costly dry fruits, groundnuts, sesame and roasted chana also give protein and good fats.',
        'Home-set curd and buttermilk are cheaper and better than packaged drinks.',
        'Growing coriander, spinach or methi in pots is also part of NIN’s advice.',
      ]) },
      { h: 'Limits for salt, sugar and oil', html: ul([
        '<b>Salt:</b> added salt at most 5 g a day (about one teaspoon). Use iodised salt. Count the hidden salt in pickles, papad, sauces, chips, namkeen and biscuits.',
        '<b>Sugar:</b> under 5% of the day’s energy — about 25 g on 2,000 kcal. NIN’s plate says to restrict sugar to 25–30 g a day and to cut cereals by the same calories if you take sugar. No added sugar at all for children under 2.',
        '<b>Oil:</b> about 27 g for the whole day. Rotate different oils instead of using only one. Limit ghee and butter, avoid vanaspati (hydrogenated fat), and never reheat used frying oil again and again.',
        '<b>Packaged food:</b> NIN asks us to keep ultra-processed foods to a minimum — soft drinks, packaged juices, cakes and biscuits, instant noodles, breakfast cereals, “health drinks”. Adding vitamins to them does not make them wholesome.',
      ]) },
      { h: 'How to read a food label', html: ul([
        'Check the date of manufacture and the expiry or best-before date.',
        'Ingredients are listed in descending order — the one used most comes first. If sugar, maida or oil is first or second, take note.',
        'Nutrition values are given per 100 g/100 ml or per serving. If a pack has two servings and you eat it all, you get double the calories.',
        'The lower the sodium, sugar, saturated fat and trans fat, the better; more fibre and protein is better.',
        '“Fat-free” does not mean “calorie-free”. Cross-check the claims on the pack with the ingredients and the nutrition table.',
        'Allergens (milk, nuts, egg, fish, soy, wheat) are declared on the label — read it if you have an allergy. Look for the FSSAI logo and licence number too.',
      ]) },
      { h: 'Common myths', html: ul([
        '<b>“Fruit juice is as good as fruit”</b> — no. NIN says to eat whole fresh fruit; juice loses fibre and its sugar is absorbed fast.',
        '<b>“You need protein powder for muscles”</b> — NIN says protein powders are unnecessary for a normal healthy life, and excess protein supplements over long periods can affect health. Get protein from dal, milk, eggs and fish, and do strength exercise.',
        '<b>“Vitamin pills make up for a poor diet”</b> — NIN says no supplement can match a balanced plate; nutrients from food are absorbed better. Take pills only when a doctor advises.',
        '<b>“Home food is always healthy”</b> — home food cooked with a lot of oil, ghee, sugar or salt can also be harmful.',
        '<b>“Stop oil completely”</b> — no, the body needs essential fats. Keep the amount small and vary the oil.',
      ]) },
      { h: 'Who should ask a doctor or dietitian before changing their diet', html: ul([
        'People with diabetes, high blood pressure, or kidney, liver or heart disease',
        'Pregnant and breastfeeding women (they need extra food and care)',
        'Young children, teenagers and people over 60 — their needs are different',
        'Anyone with a food allergy or on regular medicines',
      ]) + p('Along with this plate, 30–45 minutes of brisk walking or other moderate exercise a day matters too — NIN treats it as part of the dietary guidelines. Check your BMI with the <a href="/en/calculator/bmi/">BMI calculator</a> and your daily calories with the <a href="/en/calculator/bmr-calorie/">BMR calorie calculator</a>.') },
    ],
    faq: [
      ['How many rotis should I eat in a day?', 'ICMR-NIN’s plate has 250 g of cereals a day at 2,000 kcal. That is all the day’s cereal together — roti, rice, poha, dalia. Roughly, it is 5–6 medium rotis and a katori of rice. Eat less if you are not very active.'],
      ['Should I stop eating rice?', 'No. Rice is a cereal too; watch the quantity and eat it with dal, vegetables and curd. Mixing millets with wheat and rice is a good idea.'],
      ['How much salt is fine in a day?', 'ICMR-NIN says added salt up to 5 g a day. Use iodised salt and count the hidden salt in packaged foods.'],
      ['How much sugar is fine in a day?', 'Under 5% of total energy — about 25 g on 2,000 kcal. NIN’s plate gives a limit of 25–30 g a day. This includes sugar in tea, sweets and drinks.'],
      ['Should I take protein powder?', 'According to ICMR-NIN, healthy people do not need it. Dal, milk and curd, eggs, fish, chicken and nuts can meet protein needs.'],
      ['How can vegetarians get enough protein?', 'Have dal, beans or chhole-rajma, milk and curd, and groundnuts or sesame every day. Eating cereals and dal together improves protein quality.'],
      ['When should I eat fruit?', 'There is no strict rule. Eat whole fruit with breakfast or between meals, instead of juice.'],
    ],
  },
  hinglish: {
    title: 'Santulit Aahar: Indian Diet Plan (ICMR-NIN) | NextGrade',
    desc: 'ICMR-NIN ki "My Plate for the Day" ke hisaab se roz kitna anaaj, daal, sabzi, phal, doodh aur tel — veg aur non-veg din ka namuna, kam budget ke tips.',
    h1: '🥗 Santulit Aahar — Indian Diet Plan',
    card: 'Roz ki thali mein kitna anaaj, daal, sabzi, phal, doodh aur tel — ICMR-NIN ke hisaab se',
    lead: 'Achhi sehat ke liye mehenge diet plan ki zaroorat nahi hai. Bharat ke National Institute of Nutrition (ICMR-NIN, Hyderabad) ne 2024 mein "Dietary Guidelines for Indians" aur "My Plate for the Day" jaari kiye. Is page par humne unhi ko aasaan bhasha mein samjhaya hai — roz kis cheez ki kitni maatra chahiye, ek aam Bharatiya ghar mein woh thali kaisi dikhegi, aur namak-cheeni-tel ki seema kya hai.',
    sections: [
      { h: 'ICMR-NIN ki "My Plate for the Day" kya hai', html: p(
        'Yeh ek aadarsh thali ka model hai jo lagbhag 2000 kilo-calorie roz ke hisaab se bana hai — yaani ek saamanya, swasth adult jo halka-phulka kaam karta hai. NIN kehta hai ki poshak tatva kam se kam 8 se 10 tarah ke khaane ke groups se aane chahiye, aur thali ka lagbhag aadha hissa sabziyon, hari pattedar sabziyon, kand-mool aur phalon ka hona chahiye. Baaki mein anaaj aur mote anaaj, phir daalein, meve aur tel aate hain.',
        'NIN ke survey mein paaya gaya ki bahut se log zaroorat se kahin zyada anaaj kha rahe hain aur daal, doodh, meve, sabzi aur phal kam. Saath hi chips, biscuit, mithai aur juice jaisi cheezein din ki 10% se zyada calorie de rahi thin. Yeh thali isi asantulan ko theek karne ke liye hai.',
        'Dhyaan rakhein: kisi ki zaroorat uske wazan aur mehnat par nirbhar karti hai. Mehnat kam hai to anaaj thoda ghataayein, zyada hai to thoda badhaayein — lekin sabzi, phal aur doodh ka hissa waisa hi rakhein. Yeh thali kisi bimari ke ilaaj ke liye nahi hai; bimari mein doctor ya dietitian ki batayi diet hi lein.',
      ) },
      { h: 'Roz kitna khaayein — poori table', html: PLATE.hinglish + p(
        'Ye maatraayein kachche wazan ki hain — yaani pakaane se pehle ka aata, chawal ya daal. Is thali se din ki lagbhag 15% energy protein se aur lagbhag 30% fat se aati hai.',
        'Ghar ke hisaab se mota andaaza (hamara anumaan, taulkar ek baar dekh lein): 250 gram anaaj ka matlab hai din bhar mein lagbhag 5–6 medium rotiyan aur ek katori paka chawal. 85 gram daal ka matlab lagbhag do se teen katori paki daal ya rajma-chhole. 400 gram sabzi ka matlab do katori paki sabzi aur ek plate salad. 27 gram tel lagbhag 5–6 chhote chammach hota hai — aur yeh poore din ke khaane ka hai, sirf ek sabzi ka nahi.',
      ) },
      { h: 'Shaakahari din ka namuna', html: VEGDAY.hinglish + p('Daal ke saath anaaj khaana achha hai: NIN ke anusaar anaaj aur daal ko lagbhag 3:1 ke anupaat mein milaane se protein ki quality behtar hoti hai. Shaakahari log daal, beans, matar aur doodh-dahi se apna protein poora kar sakte hain.') },
      { h: 'Maansahari din ka namuna', html: NVDAY.hinglish + p('Anda, machhli, chicken ya meat daal ke ek hisse ki jagah le sakte hain — daal poori tarah band na karein. NIN samudri machhli (jaise mackerel/bangda, tuna) ko hafte mein lagbhag 200 gram tak achha maanta hai, kyunki usmein omega-3 fat hota hai. Meat ko kam tel mein, bhoonkar ya curry mein pakaayein; baar-baar talne se bachein.') },
      { h: 'Kam budget mein bhi santulit thali', html: ul([
        'Mausami aur local sabziyan-phal lein — ye saste bhi hote hain aur taaze bhi. Amrood, kela, papita, aanwla achhe vikalp hain.',
        'Hari pattedar sabzi (palak, methi, sarson, chaulai, sahjan ke patte) roz kisi na kisi roop mein lein.',
        'Gehun-chawal ke saath bajra, jowar, ragi jaise mote anaaj milaayein.',
        'Mehenge mevon ki jagah moongphali, til aur bhune chane bhi protein aur achha fat dete hain.',
        'Ghar ka dahi aur chhaachh packet wale drinks se saste aur behtar hain.',
        'Ghar mein gamle ya aangan mein dhaniya, palak, methi ugaana bhi NIN ki salah mein hai.',
      ]) },
      { h: 'Namak, cheeni aur tel ki seema', html: ul([
        '<b>Namak:</b> upar se daala gaya namak din mein zyada se zyada 5 gram (lagbhag ek chhota chammach). Iodine wala namak lein. Achaar, papad, chutney-sauce, chips, namkeen aur biscuit mein chhupa namak bhi ginein.',
        '<b>Cheeni:</b> din ki kul energy ka 5% se kam — 2000 calorie par yeh lagbhag 25 gram baithta hai. NIN ki thali mein likha hai ki cheeni 25–30 gram roz tak seemit rakhein, aur jitni cheeni lein utna anaaj kam karein. 2 saal se chhote bachchon ko upar se cheeni bilkul na dein.',
        '<b>Tel:</b> poore din ka lagbhag 27 gram. Ek hi tel ki jagah alag-alag tel badalkar istemaal karein. Ghee-makkhan seemit rakhein, vanaspati (Dalda jaisi hydrogenated fat) se bachein, aur talne ke baad bache tel ko baar-baar garam karke dobara istemaal na karein.',
        '<b>Packet wala khaana:</b> NIN ke anusaar bahut zyada process kiya gaya khaana (cold drink, packet juice, cake-biscuit, instant noodles, breakfast cereal, "health drink") kam se kam lein. Usmein vitamin mila dene se woh paushtik nahi ho jaata.',
      ]) },
      { h: 'Packet ka label kaise padhein', html: ul([
        'Banne ki tareekh aur "expiry" ya "best before" ki tareekh dekhein.',
        'Saamagri ki list ghat-te kram mein hoti hai — jo cheez sabse zyada daali gayi hai, woh sabse pehle likhi hoti hai. Agar cheeni, maida ya tel pehle-doosre number par hai, to samajh lein.',
        'Poshan ki jaankari prati 100 gram/100 ml ya prati "serving" hoti hai. Ek packet mein do serving hain aur aapne poora kha liya, to calorie bhi dogni hui.',
        'Sodium (namak), cheeni, saturated fat aur trans fat jitne kam hon, utna achha; fibre aur protein zyada hon to achha.',
        '"Fat-free" ka matlab "calorie-free" nahi hai. Packet par likhe daavon ko saamagri aur poshan table se milaakar dekhein.',
        'Allergy wali cheezein (doodh, moongphali, anda, machhli, soya, gehun) label par likhi jaati hain — allergy ho to zaroor padhein. Packet par FSSAI ka logo aur licence number bhi dekhein.',
      ]) },
      { h: 'Aam galatfehmiyan', html: ul([
        '<b>"Phal ka juice, phal jitna hi achha hai"</b> — nahi. NIN saabut taaza phal khaane ko kehta hai, juice mein fibre nikal jaata hai aur cheeni jaldi shareer mein jaati hai.',
        '<b>"Muscles ke liye protein powder zaroori hai"</b> — NIN ke anusaar saamanya swasth jeevan ke liye protein powder ki zaroorat nahi hai; lambe samay tak zyada protein supplement sehat par asar daal sakte hain. Daal, doodh, anda, machhli se protein lein aur saath mein kasrat karein.',
        '<b>"Vitamin ki goli se khaane ki kami poori ho jaati hai"</b> — NIN kehta hai ki koi bhi supplement santulit thali ki barabari nahi kar sakta; khaane se mile poshak tatva behtar tarah se shareer mein jaate hain. Goli sirf doctor ke kehne par lein.',
        '<b>"Ghar ka khaana hamesha sehatmand hota hai"</b> — zyada tel, ghee, cheeni ya namak se bana ghar ka khaana bhi nuksaan kar sakta hai.',
        '<b>"Tel bilkul band kar dein"</b> — nahi, shareer ko zaroori fat chahiye. Maatra seemit rakhein aur tel badalte rahein.',
      ]) },
      { h: 'Kise doctor ya dietitian se poochkar badlaav karna chahiye', html: ul([
        'Diabetes, high BP, kidney, liver ya dil ki bimari wale log',
        'Garbhvati aur doodh pilaane wali maataayein (inhe atirikt bhojan aur dekhbhaal chahiye)',
        'Chhote bachche, kishor aur 60 saal se upar ke buzurg — inki zarooratein alag hoti hain',
        'Jinhe kisi khaane se allergy hai ya jinki koi dawa chal rahi hai',
      ]) + p('Is thali ke saath roz 30–45 minute tez chalna ya koi medium kasrat bhi zaroori hai — NIN ise aahar dishanirdeshon ka hissa maanta hai. Apna BMI <a href="/hinglish/calculator/bmi/">BMI calculator</a> se aur roz ki calorie <a href="/hinglish/calculator/bmr-calorie/">BMR calorie calculator</a> se dekh sakte hain.') },
    ],
    faq: [
      ['Ek din mein kitni roti khaani chahiye?', 'ICMR-NIN ki thali mein 2000 calorie par 250 gram anaaj roz hai. Yeh poore din ka anaaj hai — roti, chawal, poha, daliya sab milaakar. Mote taur par yeh 5–6 medium roti aur ek katori chawal jitna hai. Mehnat kam hai to kam karein.'],
      ['Kya chawal khaana band kar dena chahiye?', 'Nahi. Chawal bhi anaaj hai; maatra par dhyaan dein aur uske saath daal, sabzi aur dahi lein. Gehun-chawal ke saath mote anaaj milaana achha hai.'],
      ['Din mein kitna namak theek hai?', 'ICMR-NIN ke anusaar upar se daala gaya namak din mein 5 gram tak. Iodine wala namak lein aur packet wale khaane mein chhupe namak ko bhi ginein.'],
      ['Din mein kitni cheeni theek hai?', 'Din ki kul energy ka 5% se kam — 2000 calorie par lagbhag 25 gram. NIN ki thali 25–30 gram roz tak ki seema batati hai. Ismein chai, mithai aur drinks ki cheeni bhi shaamil hai.'],
      ['Kya protein powder lena chahiye?', 'ICMR-NIN ke anusaar saamanya swasth logon ko iski zaroorat nahi hai. Daal, doodh-dahi, anda, machhli, chicken aur mevon se protein poora ho sakta hai.'],
      ['Shaakahari log protein kaise poora karein?', 'Roz daal, beans ya chhole-rajma, doodh-dahi aur moongphali-til lein. Anaaj aur daal ko saath khaane se protein ki quality badhti hai.'],
      ['Phal kab khaana chahiye?', 'Iska koi sakht niyam nahi hai. Naashte ke saath ya do bhojan ke beech saabut phal khaayein, juice ki jagah.'],
    ],
  },
};

// ---------------------------------------------------------------- weight-loss-diet
const BMI_T = {
  hi: tbl(['BMI (किलो/मीटर²)', 'भारतीयों के लिए (इंडियन कंसेंसस 2009)'], [
    ['18.5 से कम', 'कम वज़न'], ['18.5 – 22.9', 'सामान्य'], ['23.0 – 24.9', 'ज़्यादा वज़न (ओवरवेट)'], ['25 या ज़्यादा', 'मोटापा'],
  ]),
  en: tbl(['BMI (kg/m²)', 'For Indians (Indian consensus 2009)'], [
    ['Below 18.5', 'Underweight'], ['18.5 – 22.9', 'Normal'], ['23.0 – 24.9', 'Overweight'], ['25 or more', 'Obese'],
  ]),
  hinglish: tbl(['BMI (kg/m²)', 'Bharatiyon ke liye (Indian consensus 2009)'], [
    ['18.5 se kam', 'Kam wazan'], ['18.5 – 22.9', 'Saamanya'], ['23.0 – 24.9', 'Zyada wazan (overweight)'], ['25 ya zyada', 'Motapa'],
  ]),
};

const WLDAY = {
  hi: tbl(['समय', 'क्या खाएँ (लगभग)'], [
    ['नाश्ता', 'सब्ज़ी वाला दलिया या 2 मूँग-दाल चीले, बिना चीनी की चाय'],
    ['बीच में', 'एक फल (अमरूद, सेब, संतरा या पपीते का कटोरा)'],
    ['दोपहर', 'आधी प्लेट सब्ज़ी और सलाद, एक कटोरी दाल, 2 रोटी (या 1 रोटी + थोड़ा चावल), एक कटोरी दही'],
    ['शाम', 'भुने चने या स्प्राउट्स, छाछ'],
    ['रात (सोने से 2–3 घंटे पहले)', 'एक कटोरी दाल या पनीर/अंडा/मछली, दो कटोरी सब्ज़ी, 1–2 रोटी'],
  ]),
  en: tbl(['Time', 'What to eat (roughly)'], [
    ['Breakfast', 'Vegetable dalia or 2 moong-dal cheelas, tea without sugar'],
    ['Mid-morning', 'One fruit (guava, apple, orange or a bowl of papaya)'],
    ['Lunch', 'Half a plate of vegetables and salad, a katori of dal, 2 rotis (or 1 roti + a little rice), a katori of curd'],
    ['Evening', 'Roasted chana or sprouts, buttermilk'],
    ['Dinner (2–3 hours before bed)', 'A katori of dal or paneer/egg/fish, two katoris of vegetables, 1–2 rotis'],
  ]),
  hinglish: tbl(['Samay', 'Kya khaayein (lagbhag)'], [
    ['Naashta', 'Sabzi wala daliya ya 2 moong-daal cheele, bina cheeni ki chai'],
    ['Beech mein', 'Ek phal (amrood, seb, santra ya papite ka katora)'],
    ['Dopahar', 'Aadhi plate sabzi aur salad, ek katori daal, 2 roti (ya 1 roti + thoda chawal), ek katori dahi'],
    ['Shaam', 'Bhune chane ya sprouts, chhaachh'],
    ['Raat (sone se 2–3 ghante pehle)', 'Ek katori daal ya paneer/anda/machhli, do katori sabzi, 1–2 roti'],
  ]),
};

const WEIGHT_LOSS = {
  slug: 'weight-loss-diet', emoji: '⚖️', updated: '2027-01-01',
  sources: [
    ...SRC_COMMON,
    { url: 'https://vikaspedia.in/health/nutrition/dietary-guidelines-1/obesity-and-nutrition', name: 'Vikaspedia (Govt of India) — Dietary guidelines: obesity and nutrition' },
    { url: 'https://pubmed.ncbi.nlm.nih.gov/19582986/', name: 'Misra A et al. — Consensus statement on obesity for Asian Indians, JAPI 2009 (PubMed)' },
  ],
  hi: {
    title: 'वज़न घटाने का सही डाइट प्लान — ICMR-NIN के हिसाब से | NextGrade',
    desc: 'भारतीयों के लिए BMI और कमर की सीमा, हफ़्ते में आधा किलो का सुरक्षित लक्ष्य, थाली में क्या घटाएँ-बढ़ाएँ, एक दिन का नमूना और किसे डॉक्टर से पूछना ज़रूरी है।',
    h1: '⚖️ वज़न घटाने का सही डाइट प्लान',
    card: 'धीरे-धीरे, सुरक्षित तरीक़े से वज़न कम करें — BMI, कमर, थाली और दिनचर्या',
    lead: 'वज़न घटाने के लिए भूखा रहने या किसी "जादुई" ड्रिंक की ज़रूरत नहीं है। ICMR-NIN के आहार दिशानिर्देश साफ़ कहते हैं कि वज़न धीरे-धीरे और लगातार घटाना चाहिए; बहुत तेज़ तरीक़े सेहत के लिए ख़तरनाक हो सकते हैं। इस पेज पर हम बताएँगे कि कैसे पता करें कि वज़न घटाना ज़रूरी है या नहीं, कितनी रफ़्तार सुरक्षित है, थाली में क्या बदलें, और किन लोगों को पहले डॉक्टर से बात करनी चाहिए।',
    sections: [
      { h: 'पहले नापें: BMI और कमर', html: p('BMI (बॉडी मास इंडेक्स) = वज़न (किलो) ÷ लंबाई (मीटर) का वर्ग। भारतीय लोगों में कम BMI पर भी पेट के आसपास चर्बी और डायबिटीज़-दिल की बीमारी का ख़तरा दिखता है, इसलिए भारत के डॉक्टरों की 2009 की सहमति (इंडियन कंसेंसस) ने भारतीयों के लिए कम सीमाएँ रखीं:') + BMI_T.hi + p(
        'सिर्फ़ BMI काफ़ी नहीं है। ICMR-NIN के अनुसार पेट का मोटापा (कमर का ज़्यादा घेरा) अलग से ख़तरे का संकेत है — पुरुषों में कमर 90 सेमी से ज़्यादा और महिलाओं में 80 सेमी से ज़्यादा होने पर कई लंबी बीमारियों का ख़तरा बढ़ता है। कमर नाभि के पास, सामान्य साँस छोड़कर, फ़ीते से नापें।',
        'अपना BMI <a href="/calculator/bmi/">BMI कैलकुलेटर</a> में तुरंत देख सकते हैं।',
      ) },
      { h: 'कितनी तेज़ी से वज़न घटाएँ', html: ul([
        'ICMR-NIN के दिशानिर्देशों के अनुसार हफ़्ते में लगभग आधा किलो वज़न घटाना सुरक्षित माना जाता है।',
        'बहुत तेज़ी से वज़न घटाने वाले तरीक़े और बिना डॉक्टर के मोटापे की दवाएँ लेने से बचना चाहिए।',
        'NIN के अनुसार वज़न घटाने वाली डाइट भी दिन में 1000 किलो-कैलोरी से कम नहीं होनी चाहिए और उसमें सारे पोषक तत्व होने चाहिए।',
        'मतलब: एक महीने में 2 किलो के आसपास का लक्ष्य रखें। शुरू के हफ़्तों में पानी की वजह से ज़्यादा घट सकता है, फिर रफ़्तार धीमी होगी — यह सामान्य है।',
      ]) },
      { h: 'थाली में क्या बदलें', html: ul([
        '<b>अनाज घटाएँ, सब्ज़ी नहीं:</b> NIN की "माय प्लेट" में लिखा है कि वज़न घटाने वाले अनाज की मात्रा कम कर सकते हैं। रोटी-चावल थोड़े घटाएँ और आधी थाली सब्ज़ी-सलाद से भरें।',
        '<b>दाल और प्रोटीन बनाए रखें:</b> दाल, दही, पनीर, अंडा, मछली से पेट देर तक भरा रहता है और मांसपेशियाँ बची रहती हैं।',
        '<b>मैदा की जगह साबुत अनाज और मोटे अनाज:</b> गेहूँ का चोकर-समेत आटा, बाजरा, ज्वार, रागी, दलिया।',
        '<b>चीनी, नमक, ज़्यादा तेल, तली चीज़ें कम:</b> NIN इन्हें घटाने और कोल्ड ड्रिंक व शराब से बचने को कहता है।',
        '<b>फल साबुत खाएँ, जूस नहीं।</b>',
        '<b>पैकेट वाली चीज़ें कम:</b> बिस्कुट, नमकीन, बेकरी और "डाइट" लिखे स्नैक्स में भी अक्सर ज़्यादा कैलोरी होती है — लेबल पढ़ें।',
      ]) },
      { h: 'एक दिन का नमूना', html: WLDAY.hi + p(
        'यह सिर्फ़ उदाहरण है। मात्रा आपकी उम्र, लंबाई, वज़न और मेहनत पर निर्भर करेगी। कितनी कैलोरी चाहिए इसका अंदाज़ा <a href="/calculator/bmr-calorie/">BMR कैलोरी कैलकुलेटर</a> से लगाएँ, और उससे बहुत ज़्यादा कम न करें।',
        'खाना धीरे-धीरे चबाकर खाएँ, टीवी या फ़ोन देखते हुए नहीं। थाली छोटी रखें और दोबारा लेने से पहले 10 मिनट रुकें — पेट भरने का एहसास थोड़ी देर से आता है।',
      ) },
      { h: 'प्रोटीन और फ़ाइबर क्यों ज़रूरी हैं', html: p(
        'वज़न घटाते समय कैलोरी कम होती है, पर शरीर की मांसपेशियाँ नहीं घटनी चाहिए। ICMR-NIN कहता है कि अच्छी गुणवत्ता का प्रोटीन (अनाज-दाल का मेल, दूध, अंडा, मछली) और नियमित ताक़त वाली कसरत मांसपेशियाँ बनाए रखने में मदद करते हैं। प्रोटीन पाउडर की सामान्य तौर पर ज़रूरत नहीं होती।',
        'फ़ाइबर साबुत अनाज, मोटे अनाज, दालों, मेवों और सब्ज़ियों से आता है। यह पेट भरा रखता है और पाचन ठीक रखता है। फ़ाइबर बढ़ाएँ तो पानी भी पर्याप्त पिएँ।',
      ) },
      { h: 'नींद, चलना और स्क्रीन', html: ul([
        'ICMR-NIN के अनुसार रोज़ 6–8 घंटे की अच्छी नींद ज़रूरी है — कम नींद से ग़लत समय पर और ज़्यादा खाने की आदत बनती है।',
        'वयस्कों के लिए रोज़ कम से कम 30–45 मिनट तेज़ चलना या मध्यम कसरत; योग भी फ़ायदेमंद है।',
        'बिना ज़रूरत के स्क्रीन टाइम कम करें। लंबे समय बैठते हैं तो हर घंटे उठकर थोड़ा चलें।',
        'NIN के अनुसार वज़न अक्सर 20 साल की उम्र के आसपास और महिलाओं में बच्चे के जन्म के बाद बढ़ता है — इन समयों में ख़ास ध्यान रखें।',
      ]) },
      { h: 'क्रैश डाइट क्यों न करें', html: p(
        'कई दिन सिर्फ़ जूस, सिर्फ़ सूप, या एक वक़्त खाना — ऐसे तरीक़ों से वज़न जल्दी घटता दिखता है, पर अक्सर उसमें पानी और मांसपेशियाँ घटती हैं। NIN साफ़ कहता है कि वज़न घटाने के अति वाले तरीक़े सेहत के लिए ख़तरनाक हो सकते हैं, और अंधाधुंध डाइटिंग से बचना चाहिए। ऐसे तरीक़े छोड़ते ही वज़न वापस आ जाता है।',
        'सबसे टिकाऊ तरीक़ा वही है जो आप सालों तक निभा सकें: वही घर का खाना, सही मात्रा में, और रोज़ थोड़ी कसरत।',
      ) },
      { h: 'प्रगति कैसे देखें और रुक जाए तो क्या करें', html: ul([
        'वज़न हफ़्ते में एक बार, एक ही दिन, सुबह ख़ाली पेट, एक ही मशीन पर लें। रोज़ तौलने से पानी की वजह से होने वाले उतार-चढ़ाव से मन ख़राब होता है।',
        'महीने में एक बार कमर भी नापें — कई बार वज़न कम नहीं दिखता पर कमर घटती है, यह भी अच्छी प्रगति है।',
        'अगर 3–4 हफ़्ते तक कुछ न बदले, तो ईमानदारी से देखें: क्या तेल, चीनी, मीठे पेय या बाहर का खाना चुपके से बढ़ गया है? क्या चलना कम हो गया है? क्या नींद कम है?',
        'खाना और कम करने से पहले रोज़ की चाल बढ़ाएँ। 1000 किलो-कैलोरी से नीचे न जाएँ।',
        'शादी, त्योहार या बाहर खाने के दिन पूरी थाली छोड़ने की ज़रूरत नहीं — छोटी प्लेट लें, पहले सलाद-दाल लें, मिठाई बाँटकर खाएँ, और अगले दिन सामान्य दिनचर्या पर लौट आएँ।',
      ]) },
      { h: 'इन लोगों को पहले डॉक्टर से ज़रूर पूछना चाहिए', html: ul([
        'डायबिटीज़ वाले — ख़ासकर जो दवा या इंसुलिन लेते हैं; खाना अचानक कम करने से शुगर बहुत नीचे जा सकती है।',
        'थायराइड, हाई बीपी, किडनी, लीवर या दिल की बीमारी वाले।',
        'गर्भवती और दूध पिलाने वाली माताएँ — इस समय वज़न घटाने की डाइट न करें।',
        'किशोर (टीनएजर) — बढ़ती उम्र में भोजन कम करना नुक़सान कर सकता है; माता-पिता और डॉक्टर से बात करें।',
        '60 साल से ऊपर के लोग, और जिनका वज़न बिना कोशिश के तेज़ी से घट रहा है (यह किसी बीमारी का संकेत हो सकता है)।',
        'जिन्हें खाने से जुड़ी कोई परेशानी रही हो, जैसे बहुत कम खाना या बार-बार ज़्यादा खाकर पछताना।',
      ]) },
    ],
    faq: [
      ['एक महीने में कितना वज़न घटाना सुरक्षित है?', 'ICMR-NIN के अनुसार हफ़्ते में लगभग आधा किलो, यानी महीने में लगभग 2 किलो सुरक्षित माना जाता है। इससे तेज़ घटाने की कोशिश डॉक्टर की देखरेख में ही करें।'],
      ['भारतीयों के लिए सही BMI क्या है?', 'भारतीय कंसेंसस (2009) के अनुसार 18.5 से 22.9 सामान्य है, 23 से 24.9 ज़्यादा वज़न और 25 या ज़्यादा मोटापा।'],
      ['कमर का घेरा कितना होना चाहिए?', 'ICMR-NIN के अनुसार पुरुषों में 90 सेमी और महिलाओं में 80 सेमी से ज़्यादा कमर होने पर लंबी बीमारियों का ख़तरा बढ़ता है।'],
      ['क्या रोटी-चावल पूरी तरह बंद कर दूँ?', 'नहीं। NIN अनाज की मात्रा कम करने को कहता है, बंद करने को नहीं। सब्ज़ी-दाल बढ़ाएँ और साबुत अनाज चुनें।'],
      ['दिन में कितनी कैलोरी से कम नहीं खाना चाहिए?', 'NIN के अनुसार वज़न घटाने वाली डाइट 1000 किलो-कैलोरी रोज़ से कम नहीं होनी चाहिए। आपकी ज़रूरत कितनी है, यह BMR कैलोरी कैलकुलेटर से देखें।'],
      ['क्या सिर्फ़ डाइट से वज़न घट जाएगा?', 'डाइट सबसे बड़ा हिस्सा है, पर NIN रोज़ 30–45 मिनट की मध्यम कसरत और 6–8 घंटे की नींद को भी ज़रूरी मानता है।'],
      ['वज़न घटाने की दवा लें या नहीं?', 'NIN बिना डॉक्टर के मोटापे की दवाओं से बचने को कहता है। कोई भी दवा सिर्फ़ डॉक्टर की सलाह और देखरेख में लें।'],
    ],
  },
  en: {
    title: 'Healthy Weight Loss Diet Plan for Indians (ICMR-NIN) | NextGrade',
    desc: 'BMI and waist cut-offs for Indians, the safe half-kilo-a-week target, what to change on your plate, a sample day and who must see a doctor first.',
    h1: '⚖️ A Healthy Weight Loss Diet Plan',
    card: 'Lose weight slowly and safely — BMI, waist, your plate and daily habits',
    lead: 'Losing weight does not need starving or a “magic” drink. ICMR-NIN’s dietary guidelines say weight should come down slowly and steadily; extreme methods can harm health. This page shows how to check whether you need to lose weight, what pace is safe, what to change on your plate, and who should talk to a doctor first.',
    sections: [
      { h: 'Measure first: BMI and waist', html: p('BMI (body mass index) = weight (kg) ÷ height (m) squared. Indians tend to carry belly fat and face diabetes and heart risk at lower BMIs, so a 2009 consensus of Indian doctors set lower cut-offs for Asian Indians:') + BMI_T.en + p(
        'BMI alone is not enough. ICMR-NIN treats abdominal obesity (a large waist) as a separate warning sign — a waist above 90 cm in men and above 80 cm in women raises the risk of several chronic diseases. Measure at the navel, after breathing out normally, with a tape.',
        'Check your BMI instantly with the <a href="/en/calculator/bmi/">BMI calculator</a>.',
      ) },
      { h: 'How fast should you lose weight?', html: ul([
        'Under ICMR-NIN’s guidelines, losing about half a kilo a week is considered safe.',
        'Rapid weight-loss methods and anti-obesity drugs taken without a doctor should be avoided.',
        'NIN says a weight-reduction diet should still not go below 1,000 kcal a day and must provide all nutrients.',
        'In practice: aim for around 2 kg a month. You may lose more in the first weeks because of water, then it slows — that is normal.',
      ]) },
      { h: 'What to change on your plate', html: ul([
        '<b>Cut cereals, not vegetables:</b> NIN’s “My Plate” says people trying to lose weight can reduce cereals. Eat a little less roti and rice, and fill half the plate with vegetables and salad.',
        '<b>Keep dal and protein:</b> dal, curd, paneer, eggs and fish keep you full longer and help protect muscle.',
        '<b>Whole grains and millets instead of maida:</b> whole-wheat atta, bajra, jowar, ragi, dalia.',
        '<b>Less sugar, salt, refined oil and fried food:</b> NIN asks us to cut these and avoid soft drinks and alcohol.',
        '<b>Eat whole fruit, not juice.</b>',
        '<b>Fewer packaged foods:</b> biscuits, namkeen, bakery items and even snacks labelled “diet” are often calorie-dense — read the label.',
      ]) },
      { h: 'A sample day', html: WLDAY.en + p(
        'This is only an example. Quantities depend on your age, height, weight and activity. Estimate your calorie needs with the <a href="/en/calculator/bmr-calorie/">BMR calorie calculator</a> and don’t cut far below it.',
        'Eat slowly and chew well, not in front of the TV or phone. Use a smaller plate and wait 10 minutes before a second helping — fullness takes a little time to register.',
      ) },
      { h: 'Why protein and fibre matter', html: p(
        'When you eat fewer calories, you still want to keep your muscles. ICMR-NIN says good-quality protein (cereal-dal combinations, milk, eggs, fish) plus regular strength exercise helps maintain muscle. Protein powders are generally unnecessary.',
        'Fibre comes from whole grains, millets, pulses, nuts and vegetables. It keeps you full and helps digestion. When you add fibre, drink enough water too.',
      ) },
      { h: 'Sleep, walking and screens', html: ul([
        'ICMR-NIN says 6–8 hours of good sleep a day matters — short sleep drives eating at odd hours and eating more.',
        'At least 30–45 minutes of brisk walking or moderate exercise a day for adults; yoga helps too.',
        'Cut non-essential screen time. If you sit for long hours, get up and walk a little every hour.',
        'NIN notes that weight often goes up around age 20, and in women after childbirth — be watchful at these times.',
      ]) },
      { h: 'Why not a crash diet?', html: p(
        'Days of only juice, only soup, or one meal a day can make the scale drop fast, but much of that loss is water and muscle. NIN says extreme approaches to weight loss can be hazardous and that indiscriminate dieting should be discouraged. The weight usually returns once you stop.',
        'The method that lasts is one you can keep for years: the same home food, in the right amounts, plus a little exercise every day.',
        'A simple test for any diet you see online or on WhatsApp: does it cut out a whole food group, promise more than a kilo a week, ask you to buy a special powder, tea or pill, or say you can eat “anything” as long as you drink it? If the answer is yes to any of these, it does not match ICMR-NIN’s advice. A good plan looks boring — ordinary dal, roti, sabzi, fruit and curd in sensible amounts — and that is exactly why it works over months.',
      ) },
      { h: 'Tracking progress, and what to do when it stalls', html: ul([
        'Weigh yourself once a week, on the same day, in the morning before eating, on the same scale. Daily weighing shows water swings that only discourage you.',
        'Measure your waist once a month too — sometimes the scale does not move but the waist shrinks, which is real progress.',
        'If nothing changes for 3–4 weeks, look honestly: have oil, sugar, sweet drinks or eating out crept back? Are you walking less? Sleeping less?',
        'Before cutting food further, add more daily walking. Don’t go below 1,000 kcal.',
        'On wedding, festival or eating-out days you need not skip the meal — take a small plate, start with salad and dal, share the sweets, and return to your usual routine the next day.',
      ]) },
      { h: 'Talk to a doctor first if you are…', html: ul([
        'Diabetic — especially on tablets or insulin; cutting food suddenly can drop blood sugar too low.',
        'Living with thyroid disease, high blood pressure, or kidney, liver or heart disease.',
        'Pregnant or breastfeeding — this is not the time for a weight-loss diet.',
        'A teenager — eating too little while still growing can cause harm; talk to your parents and a doctor.',
        'Over 60, or losing weight quickly without trying (this can be a sign of illness).',
        'Someone who has had problems with eating, such as eating very little or bingeing and feeling guilty.',
      ]) },
    ],
    faq: [
      ['How much weight is safe to lose in a month?', 'ICMR-NIN considers about half a kilo a week safe — around 2 kg a month. Aim for faster loss only under a doctor’s supervision.'],
      ['What is a healthy BMI for Indians?', 'Under the Indian consensus (2009), 18.5 to 22.9 is normal, 23 to 24.9 is overweight and 25 or more is obese.'],
      ['What should my waist size be?', 'ICMR-NIN says a waist above 90 cm in men and above 80 cm in women raises the risk of chronic diseases.'],
      ['Should I stop roti and rice completely?', 'No. NIN says to reduce cereals, not to stop them. Add more vegetables and dal and choose whole grains.'],
      ['What is the minimum calorie intake while dieting?', 'According to NIN, a weight-reduction diet should not go below 1,000 kcal a day. Check your own needs with the BMR calorie calculator.'],
      ['Can diet alone help me lose weight?', 'Diet is the biggest part, but NIN also treats 30–45 minutes of moderate exercise a day and 6–8 hours of sleep as essential.'],
      ['Should I take weight-loss medicines?', 'NIN advises avoiding anti-obesity drugs without a doctor. Take any medicine only on a doctor’s advice and under supervision.'],
    ],
  },
  hinglish: {
    title: 'Wazan Ghataane ka Sahi Diet Plan (ICMR-NIN) | NextGrade',
    desc: 'Bharatiyon ke liye BMI aur kamar ki seema, hafte mein aadha kilo ka surakshit lakshya, thali mein kya badlein, ek din ka namuna aur kab doctor se poochhein.',
    h1: '⚖️ Wazan Ghataane ka Sahi Diet Plan',
    card: 'Dheere-dheere, surakshit tareeke se wazan kam karein — BMI, kamar, thali aur dincharya',
    lead: 'Wazan ghataane ke liye bhookha rehne ya kisi "jaadui" drink ki zaroorat nahi hai. ICMR-NIN ke aahar dishanirdesh saaf kehte hain ki wazan dheere-dheere aur lagataar ghataana chahiye; bahut tez tareeke sehat ke liye khatarnaak ho sakte hain. Is page par hum batayenge ki kaise pata karein ki wazan ghataana zaroori hai ya nahi, kitni raftaar surakshit hai, thali mein kya badlein, aur kin logon ko pehle doctor se baat karni chahiye.',
    sections: [
      { h: 'Pehle naapein: BMI aur kamar', html: p('BMI (body mass index) = wazan (kilo) ÷ lambai (meter) ka varg. Bharatiya logon mein kam BMI par bhi pet ke aaspaas charbi aur diabetes-dil ki bimari ka khatra dikhta hai, isliye Bharat ke doctoron ki 2009 ki sahmati (Indian consensus) ne Bharatiyon ke liye kam seemaayein rakhin:') + BMI_T.hinglish + p(
        'Sirf BMI kaafi nahi hai. ICMR-NIN ke anusaar pet ka motapa (kamar ka zyada ghera) alag se khatre ka sanket hai — purushon mein kamar 90 cm se zyada aur mahilaon mein 80 cm se zyada hone par kai lambi bimariyon ka khatra badhta hai. Kamar naabhi ke paas, saamanya saans chhodkar, feete se naapein.',
        'Apna BMI <a href="/hinglish/calculator/bmi/">BMI calculator</a> mein turant dekh sakte hain.',
      ) },
      { h: 'Kitni tezi se wazan ghataayein', html: ul([
        'ICMR-NIN ke dishanirdeshon ke anusaar hafte mein lagbhag aadha kilo wazan ghataana surakshit maana jaata hai.',
        'Bahut tezi se wazan ghataane wale tareeke aur bina doctor ke motape ki dawaayein lene se bachna chahiye.',
        'NIN ke anusaar wazan ghataane wali diet bhi din mein 1000 kilo-calorie se kam nahi honi chahiye aur usmein saare poshak tatva hone chahiye.',
        'Matlab: ek mahine mein 2 kilo ke aaspaas ka lakshya rakhein. Shuru ke hafton mein paani ki wajah se zyada ghat sakta hai, phir raftaar dheemi hogi — yeh saamanya hai.',
      ]) },
      { h: 'Thali mein kya badlein', html: ul([
        '<b>Anaaj ghataayein, sabzi nahi:</b> NIN ki "My Plate" mein likha hai ki wazan ghataane wale anaaj ki maatra kam kar sakte hain. Roti-chawal thode ghataayein aur aadhi thali sabzi-salad se bharein.',
        '<b>Daal aur protein banaaye rakhein:</b> daal, dahi, paneer, anda, machhli se pet der tak bhara rehta hai aur maanspeshiyan bachi rehti hain.',
        '<b>Maida ki jagah saabut anaaj aur mote anaaj:</b> gehun ka chokar-sahit aata, bajra, jowar, ragi, daliya.',
        '<b>Cheeni, namak, zyada tel, tali cheezein kam:</b> NIN inhe ghataane aur cold drink va sharaab se bachne ko kehta hai.',
        '<b>Phal saabut khaayein, juice nahi.</b>',
        '<b>Packet wali cheezein kam:</b> biscuit, namkeen, bakery aur "diet" likhe snacks mein bhi aksar zyada calorie hoti hai — label padhein.',
      ]) },
      { h: 'Ek din ka namuna', html: WLDAY.hinglish + p(
        'Yeh sirf udaharan hai. Maatra aapki umar, lambai, wazan aur mehnat par nirbhar karegi. Kitni calorie chahiye iska andaaza <a href="/hinglish/calculator/bmr-calorie/">BMR calorie calculator</a> se lagaayein, aur usse bahut zyada kam na karein.',
        'Khaana dheere-dheere chabaakar khaayein, TV ya phone dekhte hue nahi. Thali chhoti rakhein aur dobara lene se pehle 10 minute rukein — pet bharne ka ehsaas thodi der se aata hai.',
      ) },
      { h: 'Protein aur fibre kyon zaroori hain', html: p(
        'Wazan ghataate samay calorie kam hoti hai, par shareer ki maanspeshiyan nahi ghatni chahiye. ICMR-NIN kehta hai ki achhi quality ka protein (anaaj-daal ka mel, doodh, anda, machhli) aur niyamit taakat wali kasrat maanspeshiyan banaaye rakhne mein madad karte hain. Protein powder ki saamanya taur par zaroorat nahi hoti.',
        'Fibre saabut anaaj, mote anaaj, daalon, mevon aur sabziyon se aata hai. Yeh pet bhara rakhta hai aur paachan theek rakhta hai. Fibre badhaayein to paani bhi paryaapt piyein.',
      ) },
      { h: 'Neend, chalna aur screen', html: ul([
        'ICMR-NIN ke anusaar roz 6–8 ghante ki achhi neend zaroori hai — kam neend se galat samay par aur zyada khaane ki aadat banti hai.',
        'Adults ke liye roz kam se kam 30–45 minute tez chalna ya medium kasrat; yoga bhi faaydemand hai.',
        'Bina zaroorat ke screen time kam karein. Lambe samay baithte hain to har ghante uthkar thoda chalein.',
        'NIN ke anusaar wazan aksar 20 saal ki umar ke aaspaas aur mahilaon mein bachche ke janm ke baad badhta hai — in samayon mein khaas dhyaan rakhein.',
      ]) },
      { h: 'Crash diet kyon na karein', html: p(
        'Kai din sirf juice, sirf soup, ya ek waqt khaana — aise tareekon se wazan jaldi ghatta dikhta hai, par aksar usmein paani aur maanspeshiyan ghatti hain. NIN saaf kehta hai ki wazan ghataane ke ati wale tareeke sehat ke liye khatarnaak ho sakte hain, aur andhadhundh dieting se bachna chahiye. Aise tareeke chhodte hi wazan waapas aa jaata hai.',
        'Sabse tikaau tareeka wahi hai jo aap saalon tak nibha sakein: wahi ghar ka khaana, sahi maatra mein, aur roz thodi kasrat.',
      ) },
      { h: 'Pragati kaise dekhein aur ruk jaaye to kya karein', html: ul([
        'Wazan hafte mein ek baar, ek hi din, subah khaali pet, ek hi machine par lein. Roz taulne se paani ki wajah se hone wale utaar-chadhaav se mann kharaab hota hai.',
        'Mahine mein ek baar kamar bhi naapein — kai baar wazan kam nahi dikhta par kamar ghatti hai, yeh bhi achhi pragati hai.',
        'Agar 3–4 hafte tak kuch na badle, to imaandaari se dekhein: kya tel, cheeni, meethe drinks ya bahar ka khaana chupke se badh gaya hai? Kya chalna kam ho gaya hai? Kya neend kam hai?',
        'Khaana aur kam karne se pehle roz ki chaal badhaayein. 1000 kilo-calorie se neeche na jaayein.',
        'Shaadi, tyohaar ya bahar khaane ke din poori thali chhodne ki zaroorat nahi — chhoti plate lein, pehle salad-daal lein, mithai baantkar khaayein, aur agle din saamanya dincharya par laut aayein.',
      ]) },
      { h: 'In logon ko pehle doctor se zaroor poochhna chahiye', html: ul([
        'Diabetes wale — khaaskar jo dawa ya insulin lete hain; khaana achaanak kam karne se sugar bahut neeche ja sakti hai.',
        'Thyroid, high BP, kidney, liver ya dil ki bimari wale.',
        'Garbhvati aur doodh pilaane wali maataayein — is samay wazan ghataane ki diet na karein.',
        'Kishor (teenager) — badhti umar mein bhojan kam karna nuksaan kar sakta hai; mata-pita aur doctor se baat karein.',
        '60 saal se upar ke log, aur jinka wazan bina koshish ke tezi se ghat raha hai (yeh kisi bimari ka sanket ho sakta hai).',
        'Jinhe khaane se judi koi pareshaani rahi ho, jaise bahut kam khaana ya baar-baar zyada khaakar pachhtaana.',
      ]) },
    ],
    faq: [
      ['Ek mahine mein kitna wazan ghataana surakshit hai?', 'ICMR-NIN ke anusaar hafte mein lagbhag aadha kilo, yaani mahine mein lagbhag 2 kilo surakshit maana jaata hai. Isse tez ghataane ki koshish doctor ki dekhrekh mein hi karein.'],
      ['Bharatiyon ke liye sahi BMI kya hai?', 'Indian consensus (2009) ke anusaar 18.5 se 22.9 saamanya hai, 23 se 24.9 zyada wazan aur 25 ya zyada motapa.'],
      ['Kamar ka ghera kitna hona chahiye?', 'ICMR-NIN ke anusaar purushon mein 90 cm aur mahilaon mein 80 cm se zyada kamar hone par lambi bimariyon ka khatra badhta hai.'],
      ['Kya roti-chawal poori tarah band kar doon?', 'Nahi. NIN anaaj ki maatra kam karne ko kehta hai, band karne ko nahi. Sabzi-daal badhaayein aur saabut anaaj chunein.'],
      ['Din mein kitni calorie se kam nahi khaana chahiye?', 'NIN ke anusaar wazan ghataane wali diet 1000 kilo-calorie roz se kam nahi honi chahiye. Aapki zaroorat kitni hai, yeh BMR calorie calculator se dekhein.'],
      ['Kya sirf diet se wazan ghat jaayega?', 'Diet sabse bada hissa hai, par NIN roz 30–45 minute ki medium kasrat aur 6–8 ghante ki neend ko bhi zaroori maanta hai.'],
      ['Wazan ghataane ki dawa lein ya nahi?', 'NIN bina doctor ke motape ki dawaon se bachne ko kehta hai. Koi bhi dawa sirf doctor ki salah aur dekhrekh mein lein.'],
    ],
  },
};

export const PAGES = [DIET_PLAN, WEIGHT_LOSS];
