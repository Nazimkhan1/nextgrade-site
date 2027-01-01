/**
 * Health calculators for the /sehat/ work (1 Jan 2027): protein requirement. 4 languages, own text.
 * Maths in src/assets/calc.js (type `protein`). Facts read on 1 Jan 2027 in the source (MY-PLANS/traffic/FACTS-SEHAT-FOOD.md):
 *  - ICMR-NIN RDA 2020 brief note, Table 2a: adults 0.83 g/kg/day (EAR 0.66); reference weights 65 kg man (54.0 g/day),
 *    55 kg woman (45.7 g/day); same for sedentary, moderate and heavy work. Pregnancy +9.5 g (2nd trimester), +22.0 g
 *    (3rd); lactation +16.9 g (0–6 months), +13.2 g (6–12 months). Children/teens (g/kg; ref kg; g/day): 1–3 y 0.97, 12.9,
 *    12.5 · 4–6 y 0.87, 18.3, 15.9 · 7–9 y 0.92, 25.3, 23.3 · boys 10–12 0.91, 34.9, 31.8 · girls 10–12 0.90, 36.4, 32.8 ·
 *    boys 13–15 0.89, 50.5, 44.9 · girls 13–15 0.87, 49.6, 43.2 · boys 16–18 0.86, 64.4, 55.4 · girls 16–18 0.83, 55.7, 46.2.
 *    Footnote: 1 g/kg/day for people on cereal-based diets with low-quality protein. Cereal : legume : milk = 3 : 1 : 2.5.
 *  - ICMR-NIN Dietary Guidelines for Indians 2024: protein powders unnecessary for normal healthy life; excess protein
 *    supplements for long periods can affect health; cereal : pulse 3 : 1 improves protein quality.
 * Worked examples (calc.js): 60 kg man → 0.83 × 60 = 49.8 → 50 g; 55 kg woman, 3rd trimester → 45.65 + 22 = 67.65 → 68 g;
 *   60 kg adult on a mostly cereal diet → 60 g; girl 13–15 at 45 kg → 0.87 × 45 = 39.15 → 39 g.
 */
const UPD = '2027-01-01';

export const sehatCalcs = [
  {
    slug: 'protein-requirement', emoji: '🥚', type: 'protein', updated: UPD,
    fields: [
      { name: 'w', kind: 'number', step: '0.1', value: 60 },
      { name: 'g', kind: 'select', options: ['man', 'woman', 'b16', 'g16', 'b13', 'g13', 'b10', 'g10', 'c7', 'c4', 'c1'] },
      { name: 'st', kind: 'select', options: ['none', 'p1', 'p2', 'p3', 'l1', 'l2'] },
      { name: 'q', kind: 'select', options: ['good', 'cereal'] },
      { name: 'act', kind: 'select', options: ['sed', 'mod', 'heavy'] },
    ],
    hi: {
      title: 'प्रोटीन कैलकुलेटर — रोज़ कितना प्रोटीन चाहिए (ICMR-NIN) | NextGrade',
      desc: 'वज़न और उम्र डालें: ICMR-NIN 2020 के हिसाब से रोज़ कितने ग्राम प्रोटीन चाहिए — बड़े, बच्चे, किशोर, गर्भावस्था और स्तनपान में भी।',
      h1: '🥚 प्रोटीन कैलकुलेटर — रोज़ कितना प्रोटीन चाहिए',
      lead: 'अपना वज़न, उम्र का समूह और हालत चुनें — ICMR-NIN की 2020 की सिफ़ारिश (RDA) के हिसाब से पता चलेगा कि रोज़ लगभग कितने ग्राम प्रोटीन चाहिए और तीन बार के खाने में कैसे बाँटें।',
      label: { w: 'आपका वज़न (kg)', g: 'उम्र का समूह', st: 'गर्भावस्था / स्तनपान', q: 'आपका खाना ज़्यादातर कैसा है', act: 'काम-काज' },
      opt: { man: 'बड़े पुरुष (18+)', woman: 'बड़ी महिला (18+)', b16: 'लड़का 16–18 साल', g16: 'लड़की 16–18 साल', b13: 'लड़का 13–15 साल', g13: 'लड़की 13–15 साल', b10: 'लड़का 10–12 साल', g10: 'लड़की 10–12 साल', c7: 'बच्चा 7–9 साल', c4: 'बच्चा 4–6 साल', c1: 'बच्चा 1–3 साल', none: 'लागू नहीं', p1: 'गर्भावस्था — पहले 3 महीने', p2: 'गर्भावस्था — दूसरी तिमाही', p3: 'गर्भावस्था — तीसरी तिमाही', l1: 'स्तनपान — 0–6 महीने', l2: 'स्तनपान — 6–12 महीने', good: 'दाल, दूध-दही, अंडा/मांस भी रोज़', cereal: 'ज़्यादातर अनाज (रोटी-चावल), दाल-दूध कम', sed: 'बैठकर काम', mod: 'मध्यम मेहनत', heavy: 'भारी मेहनत' },
      btn: 'प्रोटीन देखें',
      strings: { w: 'कृपया अपना वज़न किलो में लिखें (5–250)।', stOnly: 'गर्भावस्था और स्तनपान का विकल्प सिर्फ़ "बड़ी महिला" के साथ चुनें।', total: 'रोज़ का प्रोटीन', perKg: 'प्रति किलो वज़न', extra: 'गर्भावस्था / स्तनपान के लिए अतिरिक्त', ref: 'इस समूह का ICMR-NIN आँकड़ा (संदर्भ वज़न)', meal: 'तीन बार के खाने में, हर बार लगभग', each: '', p1: 'ICMR-NIN दूसरी तिमाही से अतिरिक्त प्रोटीन जोड़ता है; पहले तीन महीने ज़रूरत गर्भ से पहले जितनी ही है।', heavy: 'ICMR-NIN के आँकड़े स्वस्थ वज़न के लिए हैं। वज़न ज़्यादा हो तो डाइटीशियन आपके स्वस्थ वज़न से हिसाब लगा सकते हैं।', cereal: 'ज़्यादातर अनाज वाला खाना: ICMR-NIN ऐसे में 1 ग्राम प्रति किलो मानता है, क्योंकि अनाज के प्रोटीन की गुणवत्ता कम होती है।', act: 'ICMR-NIN बैठकर काम, मध्यम और भारी मेहनत — तीनों के लिए प्रति किलो प्रोटीन एक ही रखता है; ज़्यादा मेहनत से कैलोरी की ज़रूरत बढ़ती है, प्रोटीन की नहीं।', note: 'यह स्वस्थ लोगों के लिए है। किडनी की बीमारी हो या कोई ख़ास डाइट चल रही हो तो डॉक्टर से पूछें।' },
      introH: 'रोज़ कितना प्रोटीन चाहिए — ICMR-NIN 2020',
      intro: [
        'प्रोटीन शरीर की मांसपेशियों, ख़ून, त्वचा, बालों और रोग से लड़ने वाली कोशिकाओं को बनाने और उनकी मरम्मत के लिए ज़रूरी है। भारत में प्रोटीन की ज़रूरत सरकारी संस्था ICMR-राष्ट्रीय पोषण संस्थान (ICMR-NIN) तय करती है। 2020 की नई सिफ़ारिश (RDA 2020) में स्वस्थ बड़ों के लिए 0.83 ग्राम प्रोटीन प्रति किलो वज़न प्रति दिन रखा गया है — 2010 में यह 1 ग्राम था।',
        'ICMR-NIN के संदर्भ वज़न पर इसका मतलब है: 65 किलो के पुरुष को रोज़ लगभग 54 ग्राम और 55 किलो की महिला को लगभग 45.7 ग्राम प्रोटीन। यह मात्रा बैठकर काम करने वाले, मध्यम मेहनत वाले और भारी मेहनत वाले — तीनों के लिए एक ही है। ज़्यादा मेहनत से कैलोरी (ऊर्जा) की ज़रूरत बढ़ती है, प्रोटीन की नहीं।',
        'एक ज़रूरी बात: यह आँकड़ा अच्छी गुणवत्ता वाले प्रोटीन के लिए है। ICMR-NIN की तालिका के नीचे लिखा है कि जो लोग ज़्यादातर अनाज पर आधारित खाना खाते हैं, जिसमें प्रोटीन की गुणवत्ता कम है, उनके लिए ज़रूरत 1 ग्राम प्रति किलो है। इसलिए कैलकुलेटर में "खाना ज़्यादातर कैसा है" का विकल्प है।',
      ],
      formulaH: 'हिसाब कैसे होता है',
      formula: [
        'रोज़ का प्रोटीन = वज़न (kg) × प्रति किलो की ज़रूरत। बड़ों के लिए प्रति किलो ज़रूरत 0.83 ग्राम (ज़्यादातर अनाज वाले खाने में 1 ग्राम)। बच्चों और किशोरों के लिए ICMR-NIN ने हर उम्र का अलग आँकड़ा दिया है — जैसे 1–3 साल 0.97, 7–9 साल 0.92, 13–15 साल के लड़कों के लिए 0.89 और 16–18 साल की लड़कियों के लिए 0.83 ग्राम प्रति किलो।',
        'गर्भावस्था में दूसरी तिमाही से रोज़ 9.5 ग्राम और तीसरी तिमाही में 22 ग्राम अतिरिक्त जोड़ा जाता है। स्तनपान में पहले 6 महीने 16.9 ग्राम और 6–12 महीने में 13.2 ग्राम अतिरिक्त। पहले तीन महीनों में अतिरिक्त प्रोटीन नहीं जोड़ा गया है।',
      ],
      exampleH: 'उदाहरण',
      example: [
        '60 किलो के पुरुष: 0.83 × 60 = 49.8, यानी रोज़ लगभग 50 ग्राम — तीन बार के खाने में लगभग 17-17 ग्राम।',
        '55 किलो की गर्भवती महिला, तीसरी तिमाही: 0.83 × 55 = 45.65 + 22 = लगभग 68 ग्राम। 60 किलो के व्यक्ति का खाना ज़्यादातर रोटी-चावल का हो तो 1 × 60 = 60 ग्राम। 13–15 साल की 45 किलो की लड़की: 0.87 × 45 = लगभग 39 ग्राम।',
      ],
      more: [
        { h: 'प्रोटीन खाने से कैसे पूरा करें', list: [
          'अनाज और दाल को लगभग 3:1 में मिलाएँ — दाल-चावल, दाल-रोटी, इडली-सांभर, खिचड़ी। ICMR-NIN कहता है कि इससे प्रोटीन की गुणवत्ता सुधरती है।',
          'शाकाहारी: दालें, राजमा, छोले, सोयाबीन, अंकुरित अनाज, दूध, दही, पनीर, मूँगफली और बीज।',
          'मांसाहारी: इनके साथ अंडा, मछली, चिकन या मटन।',
          'हर खाने में थोड़ा-थोड़ा प्रोटीन रखें, एक बार में सारा नहीं।',
          'नाश्ते के आसान प्रोटीन विकल्प: बेसन या मूँग का चीला, अंकुरित चाट, दही, उबला अंडा — सेहत सेक्शन में "हेल्दी नाश्ता" पेज देखें।',
        ] },
        { h: 'प्रोटीन पाउडर की ज़रूरत है क्या?', p: [
          'ICMR-NIN की 2024 की भारतीय आहार गाइडलाइन साफ़ कहती है कि सामान्य स्वस्थ जीवन के लिए प्रोटीन पाउडर ज़रूरी नहीं हैं, और ज़्यादातर खिलाड़ी भी सही खाने से अपनी ज़रूरत पूरी कर सकते हैं। लंबे समय तक बिना सोचे-समझे ज़्यादा प्रोटीन सप्लीमेंट लेना सेहत पर असर डाल सकता है।',
          'मांसपेशी बनाने के लिए गाइडलाइन अच्छी गुणवत्ता वाला प्रोटीन और नियमित ताक़त वाली कसरत — दोनों की बात करती है। घर पर कसरत के लिए सेहत सेक्शन में "घर पर एक्सरसाइज़" पेज देखें।',
        ] },
        { h: 'किसे डॉक्टर से पूछना चाहिए', list: [
          'किडनी की बीमारी वाले — इनमें प्रोटीन की मात्रा डॉक्टर तय करते हैं।',
          'डायबिटीज़, लीवर की बीमारी, या कोई ख़ास डाइट चल रही हो।',
          'गर्भवती महिलाएँ — पूरी डाइट और गोलियाँ सरकारी जाँच (ANC) में डॉक्टर या ANM से।',
          'बहुत ज़्यादा या बहुत कम वज़न वाले, और बढ़ते बच्चों के वज़न को लेकर चिंता हो तो।',
        ] },
      ],
      faq: [
        ['रोज़ कितना प्रोटीन चाहिए?', 'ICMR-NIN के RDA 2020 के अनुसार स्वस्थ बड़ों को 0.83 ग्राम प्रति किलो वज़न — 65 किलो के पुरुष को लगभग 54 ग्राम और 55 किलो की महिला को लगभग 46 ग्राम।'],
        ['क्या जिम जाने वालों को ज़्यादा प्रोटीन चाहिए?', 'ICMR-NIN की तालिका में मेहनत के हिसाब से प्रति किलो प्रोटीन नहीं बदलता, और 2024 की गाइडलाइन कहती है कि ज़्यादातर खिलाड़ी सही खाने से ज़रूरत पूरी कर सकते हैं। ख़ास ट्रेनिंग हो तो योग्य डाइटीशियन से पूछें।'],
        ['गर्भावस्था में कितना अतिरिक्त प्रोटीन चाहिए?', 'दूसरी तिमाही में रोज़ 9.5 ग्राम और तीसरी तिमाही में 22 ग्राम अतिरिक्त। स्तनपान में पहले 6 महीने 16.9 ग्राम और फिर 13.2 ग्राम।'],
        ['क्या शाकाहारी खाने से पूरा प्रोटीन मिल सकता है?', 'हाँ। ICMR-NIN के अनुसार दालें, बीन्स, मटर और दूध-दही सही मात्रा में लें; अनाज और दाल का 3:1 मेल प्रोटीन की गुणवत्ता सुधारता है।'],
        ['क्या प्रोटीन पाउडर लेना चाहिए?', 'सामान्य स्वस्थ व्यक्ति को नहीं। ICMR-NIN की 2024 की गाइडलाइन इसे ग़ैर-ज़रूरी मानती है और लंबे समय तक ज़्यादा सप्लीमेंट से नुक़सान की चेतावनी देती है।'],
      ],
    },
    en: {
      title: 'Protein Calculator: How Much Protein a Day (ICMR-NIN) | NextGrade',
      desc: 'Enter your weight and age group: daily protein in grams as per ICMR-NIN 2020 — for adults, children, teens, pregnancy and breastfeeding.',
      h1: '🥚 Protein Calculator — How Much Protein Do You Need a Day',
      lead: 'Choose your weight, age group and situation — using ICMR-NIN’s 2020 recommendation (RDA), see about how many grams of protein you need a day and how to split it over three meals.',
      label: { w: 'Your weight (kg)', g: 'Age group', st: 'Pregnancy / breastfeeding', q: 'What your food is mostly like', act: 'Work / activity' },
      opt: { man: 'Adult man (18+)', woman: 'Adult woman (18+)', b16: 'Boy 16–18 years', g16: 'Girl 16–18 years', b13: 'Boy 13–15 years', g13: 'Girl 13–15 years', b10: 'Boy 10–12 years', g10: 'Girl 10–12 years', c7: 'Child 7–9 years', c4: 'Child 4–6 years', c1: 'Child 1–3 years', none: 'Not applicable', p1: 'Pregnancy — first 3 months', p2: 'Pregnancy — second trimester', p3: 'Pregnancy — third trimester', l1: 'Breastfeeding — 0–6 months', l2: 'Breastfeeding — 6–12 months', good: 'Dal, milk/curd, egg/meat every day too', cereal: 'Mostly cereals (roti-rice), little dal or milk', sed: 'Sitting work', mod: 'Moderate work', heavy: 'Heavy work' },
      btn: 'Show protein',
      strings: { w: 'Please enter your weight in kg (5–250).', stOnly: 'Pregnancy and breastfeeding apply only to the “adult woman” option.', total: 'Protein a day', perKg: 'Per kg of body weight', extra: 'Extra for pregnancy / breastfeeding', ref: 'ICMR-NIN figure for this group (reference weight)', meal: 'Spread over 3 meals, about', each: 'each', p1: 'ICMR-NIN adds extra protein from the second trimester; in the first three months the need is the same as before pregnancy.', heavy: 'ICMR-NIN figures are for a healthy body weight. If you are overweight, a dietitian may base your protein on a healthy weight instead.', cereal: 'Mostly cereal-based diet: ICMR-NIN uses 1 g per kg, because cereal protein is of lower quality.', act: 'ICMR-NIN gives the same protein per kg for sitting, moderate and heavy work — more activity raises the energy (calorie) need, not protein.', note: 'For healthy people. With kidney disease or on a special diet, ask your doctor.' },
      introH: 'How much protein you need — ICMR-NIN 2020',
      intro: [
        'Protein builds and repairs muscles, blood, skin, hair and the cells that fight infection. In India, protein requirements are set by the government’s ICMR–National Institute of Nutrition (ICMR-NIN). Its 2020 recommendation (RDA 2020) puts healthy adults at 0.83 g of protein per kg of body weight per day — down from 1 g in 2010.',
        'At ICMR-NIN’s reference weights, that means about 54 g a day for a 65 kg man and about 45.7 g for a 55 kg woman. The figure is the same for people doing sitting work, moderate work and heavy work. More activity raises the calorie (energy) need, not the protein need.',
        'One important point: this figure assumes good-quality protein. A footnote under the ICMR-NIN table says that for people on mostly cereal-based diets with low-quality protein, the need is 1 g per kg. That is why the calculator asks what your food is mostly like.',
      ],
      formulaH: 'How it is worked out',
      formula: [
        'Daily protein = weight (kg) × need per kg. For adults the need is 0.83 g per kg (1 g on a mostly cereal diet). For children and teens ICMR-NIN gives a separate figure for each age — for example 0.97 at 1–3 years, 0.92 at 7–9 years, 0.89 for boys 13–15 and 0.83 g per kg for girls 16–18.',
        'In pregnancy, an extra 9.5 g a day is added in the second trimester and 22 g in the third. While breastfeeding, an extra 16.9 g in the first 6 months and 13.2 g from 6 to 12 months. No extra is added in the first three months of pregnancy.',
      ],
      exampleH: 'Examples',
      example: [
        'A 60 kg man: 0.83 × 60 = 49.8, so about 50 g a day — about 17 g at each of three meals.',
        'A 55 kg pregnant woman in the third trimester: 0.83 × 55 = 45.65 + 22 = about 68 g. A 60 kg person eating mostly roti and rice: 1 × 60 = 60 g. A 45 kg girl aged 13–15: 0.87 × 45 = about 39 g.',
      ],
      more: [
        { h: 'Meeting your protein from food', list: [
          'Combine cereals and pulses roughly 3:1 — dal-rice, dal-roti, idli-sambar, khichdi. ICMR-NIN says this improves protein quality.',
          'Vegetarian: dals, rajma, chole, soybean, sprouts, milk, curd, paneer, peanuts and seeds.',
          'Non-vegetarian: add eggs, fish, chicken or mutton to these.',
          'Have a little protein at every meal rather than all at once.',
          'Easy protein at breakfast: besan or moong chilla, sprout chaat, curd, a boiled egg — see the “Healthy Nashta” page in the Health section.',
        ] },
        { h: 'Do you need protein powder?', p: [
          'ICMR-NIN’s 2024 Dietary Guidelines for Indians say clearly that protein powders are unnecessary for a normal healthy life, and that most athletes can meet their needs through the right choice of foods. Using large amounts of protein supplements for long periods, without thought, can affect health.',
          'For building muscle, the guidelines talk about both good-quality protein and a regular strength-exercise routine. For exercise at home, see the “Home exercise” page in the Health section.',
        ] },
        { h: 'Who should ask a doctor', list: [
          'People with kidney disease — the doctor decides the protein amount.',
          'People with diabetes, liver disease, or on a special diet.',
          'Pregnant women — the full diet and tablets come through antenatal care (ANC) from the doctor or ANM.',
          'People who are very overweight or underweight, and parents worried about a growing child’s weight.',
        ] },
      ],
      faq: [
        ['How much protein do I need a day?', 'Per ICMR-NIN’s RDA 2020, healthy adults need 0.83 g per kg of body weight — about 54 g for a 65 kg man and about 46 g for a 55 kg woman.'],
        ['Do gym-goers need more protein?', 'In the ICMR-NIN table, protein per kg does not change with activity, and the 2024 guidelines say most athletes can meet their needs from food. For special training, ask a qualified dietitian.'],
        ['How much extra protein in pregnancy?', 'An extra 9.5 g a day in the second trimester and 22 g in the third. While breastfeeding, 16.9 g in the first 6 months and then 13.2 g.'],
        ['Can a vegetarian diet give enough protein?', 'Yes. ICMR-NIN says to take enough pulses, beans, peas and milk or curd; combining cereals and pulses 3:1 improves protein quality.'],
        ['Should I take protein powder?', 'Not if you are a normal healthy person. ICMR-NIN’s 2024 guidelines call it unnecessary and warn that excess supplements over long periods can affect health.'],
      ],
    },
    hinglish: {
      title: 'Protein Calculator — Roz Kitna Protein Chahiye (ICMR-NIN) | NextGrade',
      desc: 'Vazan aur umar daalein: ICMR-NIN 2020 ke hisaab se roz kitne gram protein chahiye — bade, bachche, kishor, pregnancy aur stanpaan mein bhi.',
      h1: '🥚 Protein Calculator — Roz Kitna Protein Chahiye',
      lead: 'Apna vazan, umar ka samooh aur haalat chunein — ICMR-NIN ki 2020 ki sifarish (RDA) ke hisaab se pata chalega ki roz lagbhag kitne gram protein chahiye aur teen baar ke khaane mein kaise baantein.',
      label: { w: 'Aapka vazan (kg)', g: 'Umar ka samooh', st: 'Pregnancy / stanpaan', q: 'Aapka khaana zyadatar kaisa hai', act: 'Kaam-kaaj' },
      opt: { man: 'Bade purush (18+)', woman: 'Badi mahila (18+)', b16: 'Ladka 16–18 saal', g16: 'Ladki 16–18 saal', b13: 'Ladka 13–15 saal', g13: 'Ladki 13–15 saal', b10: 'Ladka 10–12 saal', g10: 'Ladki 10–12 saal', c7: 'Bachcha 7–9 saal', c4: 'Bachcha 4–6 saal', c1: 'Bachcha 1–3 saal', none: 'Laagu nahi', p1: 'Pregnancy — pehle 3 mahine', p2: 'Pregnancy — doosri timaahi', p3: 'Pregnancy — teesri timaahi', l1: 'Stanpaan — 0–6 mahine', l2: 'Stanpaan — 6–12 mahine', good: 'Daal, doodh-dahi, anda/maans bhi roz', cereal: 'Zyadatar anaaj (roti-chaawal), daal-doodh kam', sed: 'Baithkar kaam', mod: 'Madhyam mehnat', heavy: 'Bhaari mehnat' },
      btn: 'Protein dekhein',
      strings: { w: 'Kripya apna vazan kilo mein likhein (5–250).', stOnly: 'Pregnancy aur stanpaan ka option sirf "Badi mahila" ke saath chunein.', total: 'Roz ka protein', perKg: 'Prati kilo vazan', extra: 'Pregnancy / stanpaan ke liye atirikt', ref: 'Is samooh ka ICMR-NIN aankda (sandarbh vazan)', meal: 'Teen baar ke khaane mein, har baar lagbhag', each: '', p1: 'ICMR-NIN doosri timaahi se atirikt protein jodta hai; pehle teen mahine zaroorat garbh se pehle jitni hi hai.', heavy: 'ICMR-NIN ke aankde swasth vazan ke liye hain. Vazan zyada ho to dietitian aapke swasth vazan se hisaab laga sakte hain.', cereal: 'Zyadatar anaaj wala khaana: ICMR-NIN aise mein 1 gram prati kilo maanta hai, kyunki anaaj ke protein ki quality kam hoti hai.', act: 'ICMR-NIN baithkar kaam, madhyam aur bhaari mehnat — teeno ke liye prati kilo protein ek hi rakhta hai; zyada mehnat se calorie ki zaroorat badhti hai, protein ki nahi.', note: 'Yeh swasth logon ke liye hai. Kidney ki bimari ho ya koi khaas diet chal rahi ho to doctor se poochein.' },
      introH: 'Roz kitna protein chahiye — ICMR-NIN 2020',
      intro: [
        'Protein sharir ki maanspeshiyon, khoon, tvacha, baalon aur rog se ladne wali koshikaon ko banane aur unki marammat ke liye zaroori hai. Bharat mein protein ki zaroorat sarkari sanstha ICMR-Rashtriya Poshan Sansthan (ICMR-NIN) tay karti hai. 2020 ki nayi sifarish (RDA 2020) mein swasth badon ke liye 0.83 gram protein prati kilo vazan prati din rakha gaya hai — 2010 mein yeh 1 gram tha.',
        'ICMR-NIN ke sandarbh vazan par iska matlab hai: 65 kilo ke purush ko roz lagbhag 54 gram aur 55 kilo ki mahila ko lagbhag 45.7 gram protein. Yeh maatra baithkar kaam karne wale, madhyam mehnat wale aur bhaari mehnat wale — teeno ke liye ek hi hai. Zyada mehnat se calorie (urja) ki zaroorat badhti hai, protein ki nahi.',
        'Ek zaroori baat: yeh aankda achhi quality wale protein ke liye hai. ICMR-NIN ki table ke neeche likha hai ki jo log zyadatar anaaj par aadhaarit khaana khaate hain, jismein protein ki quality kam hai, unke liye zaroorat 1 gram prati kilo hai. Isliye calculator mein "khaana zyadatar kaisa hai" ka option hai.',
      ],
      formulaH: 'Hisaab kaise hota hai',
      formula: [
        'Roz ka protein = vazan (kg) × prati kilo ki zaroorat. Badon ke liye prati kilo zaroorat 0.83 gram (zyadatar anaaj wale khaane mein 1 gram). Bachchon aur kishoron ke liye ICMR-NIN ne har umar ka alag aankda diya hai — jaise 1–3 saal 0.97, 7–9 saal 0.92, 13–15 saal ke ladkon ke liye 0.89 aur 16–18 saal ki ladkiyon ke liye 0.83 gram prati kilo.',
        'Pregnancy mein doosri timaahi se roz 9.5 gram aur teesri timaahi mein 22 gram atirikt joda jaata hai. Stanpaan mein pehle 6 mahine 16.9 gram aur 6–12 mahine mein 13.2 gram atirikt. Pehle teen mahinon mein atirikt protein nahi joda gaya hai.',
      ],
      exampleH: 'Udaharan',
      example: [
        '60 kilo ke purush: 0.83 × 60 = 49.8, yaani roz lagbhag 50 gram — teen baar ke khaane mein lagbhag 17-17 gram.',
        '55 kilo ki pregnant mahila, teesri timaahi: 0.83 × 55 = 45.65 + 22 = lagbhag 68 gram. 60 kilo ke vyakti ka khaana zyadatar roti-chaawal ka ho to 1 × 60 = 60 gram. 13–15 saal ki 45 kilo ki ladki: 0.87 × 45 = lagbhag 39 gram.',
      ],
      more: [
        { h: 'Protein khaane se kaise poora karein', list: [
          'Anaaj aur daal ko lagbhag 3:1 mein milaayein — daal-chaawal, daal-roti, idli-sambar, khichdi. ICMR-NIN kehta hai ki isse protein ki quality sudharti hai.',
          'Shaakahaari: daalein, rajma, chhole, soyabean, ankurit anaaj, doodh, dahi, paneer, moongphali aur beej.',
          'Maansaahaari: inke saath anda, machhli, chicken ya mutton.',
          'Har khaane mein thoda-thoda protein rakhein, ek baar mein saara nahi.',
          'Naashte ke aasaan protein options: besan ya moong ka cheela, ankurit chaat, dahi, ubla anda — Sehat section mein "Healthy Nashta" page dekhein.',
        ] },
        { h: 'Protein powder ki zaroorat hai kya?', p: [
          'ICMR-NIN ki 2024 ki Bharatiya aahaar guideline saaf kehti hai ki saamanya swasth jeevan ke liye protein powder zaroori nahi hain, aur zyadatar khiladi bhi sahi khaane se apni zaroorat poori kar sakte hain. Lambe samay tak bina soche-samjhe zyada protein supplement lena sehat par asar daal sakta hai.',
          'Maanspeshi banane ke liye guideline achhi quality wala protein aur niyamit taakat wali kasrat — dono ki baat karti hai. Ghar par kasrat ke liye Sehat section mein "Ghar par exercise" page dekhein.',
        ] },
        { h: 'Kise doctor se poochna chahiye', list: [
          'Kidney ki bimari wale — inmein protein ki maatra doctor tay karte hain.',
          'Diabetes, liver ki bimari, ya koi khaas diet chal rahi ho.',
          'Pregnant mahilaayein — poori diet aur goliyan sarkari jaanch (ANC) mein doctor ya ANM se.',
          'Bahut zyada ya bahut kam vazan wale, aur badhte bachchon ke vazan ko lekar chinta ho to.',
        ] },
      ],
      faq: [
        ['Roz kitna protein chahiye?', 'ICMR-NIN ke RDA 2020 ke anusaar swasth badon ko 0.83 gram prati kilo vazan — 65 kilo ke purush ko lagbhag 54 gram aur 55 kilo ki mahila ko lagbhag 46 gram.'],
        ['Kya gym jaane walon ko zyada protein chahiye?', 'ICMR-NIN ki table mein mehnat ke hisaab se prati kilo protein nahi badalta, aur 2024 ki guideline kehti hai ki zyadatar khiladi sahi khaane se zaroorat poori kar sakte hain. Khaas training ho to yogya dietitian se poochein.'],
        ['Pregnancy mein kitna atirikt protein chahiye?', 'Doosri timaahi mein roz 9.5 gram aur teesri timaahi mein 22 gram atirikt. Stanpaan mein pehle 6 mahine 16.9 gram aur phir 13.2 gram.'],
        ['Kya shaakahaari khaane se poora protein mil sakta hai?', 'Haan. ICMR-NIN ke anusaar daalein, beans, matar aur doodh-dahi sahi maatra mein lein; anaaj aur daal ka 3:1 mel protein ki quality sudhaarta hai.'],
        ['Kya protein powder lena chahiye?', 'Saamanya swasth vyakti ko nahi. ICMR-NIN ki 2024 ki guideline ise gair-zaroori maanti hai aur lambe samay tak zyada supplement se nuksaan ki chetaavni deti hai.'],
      ],
    },
    bn: {
      title: 'প্রোটিন ক্যালকুলেটর — রোজ কত প্রোটিন দরকার (ICMR-NIN) | NextGrade',
      desc: 'ওজন আর বয়স দিন: ICMR-NIN 2020 অনুযায়ী রোজ কত গ্রাম প্রোটিন দরকার — বড়, শিশু, কিশোর, গর্ভাবস্থা ও স্তন্যদানে।',
      h1: '🥚 প্রোটিন ক্যালকুলেটর — রোজ কত প্রোটিন দরকার',
      lead: 'ওজন, বয়সের দল আর অবস্থা বাছুন — ICMR-NIN-এর 2020 সালের সুপারিশ (RDA) অনুযায়ী দেখুন রোজ মোটামুটি কত গ্রাম প্রোটিন দরকার।',
      label: { w: 'আপনার ওজন (kg)', g: 'বয়সের দল', st: 'গর্ভাবস্থা / স্তন্যদান', q: 'খাবার বেশিরভাগ কেমন', act: 'কাজকর্ম' },
      opt: { man: 'প্রাপ্তবয়স্ক পুরুষ (18+)', woman: 'প্রাপ্তবয়স্ক মহিলা (18+)', b16: 'ছেলে 16–18 বছর', g16: 'মেয়ে 16–18 বছর', b13: 'ছেলে 13–15 বছর', g13: 'মেয়ে 13–15 বছর', b10: 'ছেলে 10–12 বছর', g10: 'মেয়ে 10–12 বছর', c7: 'শিশু 7–9 বছর', c4: 'শিশু 4–6 বছর', c1: 'শিশু 1–3 বছর', none: 'প্রযোজ্য নয়', p1: 'গর্ভাবস্থা — প্রথম 3 মাস', p2: 'গর্ভাবস্থা — দ্বিতীয় ত্রৈমাসিক', p3: 'গর্ভাবস্থা — তৃতীয় ত্রৈমাসিক', l1: 'স্তন্যদান — 0–6 মাস', l2: 'স্তন্যদান — 6–12 মাস', good: 'ডাল, দুধ-দই, ডিম/মাছ-মাংসও রোজ', cereal: 'বেশিরভাগ ভাত-রুটি, ডাল-দুধ কম', sed: 'বসে কাজ', mod: 'মাঝারি পরিশ্রম', heavy: 'ভারী পরিশ্রম' },
      btn: 'প্রোটিন দেখুন',
      strings: { w: 'দয়া করে ওজন কেজিতে লিখুন (5–250)।', stOnly: 'গর্ভাবস্থা ও স্তন্যদান শুধু "প্রাপ্তবয়স্ক মহিলা"-র সঙ্গে বাছুন।', total: 'রোজের প্রোটিন', perKg: 'প্রতি কেজি ওজনে', extra: 'গর্ভাবস্থা / স্তন্যদানের জন্য বাড়তি', ref: 'এই দলের ICMR-NIN সংখ্যা (রেফারেন্স ওজন)', meal: 'তিন বেলার খাবারে, প্রতিবার প্রায়', each: '', p1: 'ICMR-NIN দ্বিতীয় ত্রৈমাসিক থেকে বাড়তি প্রোটিন যোগ করে; প্রথম তিন মাসে প্রয়োজন আগের মতোই।', heavy: 'ICMR-NIN-এর সংখ্যা সুস্থ ওজনের জন্য। ওজন বেশি হলে ডায়েটিশিয়ান সুস্থ ওজন ধরে হিসাব করতে পারেন।', cereal: 'বেশিরভাগ শস্যভিত্তিক খাবার: ICMR-NIN এক্ষেত্রে প্রতি কেজিতে 1 গ্রাম ধরে।', act: 'ICMR-NIN বসে কাজ, মাঝারি ও ভারী পরিশ্রম — তিনটিতেই প্রতি কেজিতে একই প্রোটিন রাখে; পরিশ্রমে ক্যালোরির প্রয়োজন বাড়ে, প্রোটিনের নয়।', note: 'এটি সুস্থ মানুষের জন্য। কিডনির অসুখ বা বিশেষ ডায়েট থাকলে ডাক্তারকে জিজ্ঞেস করুন।' },
      introH: 'রোজ কত প্রোটিন — ICMR-NIN 2020',
      intro: [
        'পেশি, রক্ত, ত্বক, চুল আর রোগ প্রতিরোধের কোষ তৈরিতে প্রোটিন দরকার। ICMR-জাতীয় পুষ্টি সংস্থানের (ICMR-NIN) 2020 সালের সুপারিশে সুস্থ প্রাপ্তবয়স্কদের জন্য প্রতি কেজি ওজনে রোজ 0.83 গ্রাম প্রোটিন — 2010-এ এটি ছিল 1 গ্রাম।',
        'রেফারেন্স ওজনে এর মানে: 65 কেজির পুরুষের রোজ প্রায় 54 গ্রাম, 55 কেজির মহিলার প্রায় 45.7 গ্রাম। বসে কাজ, মাঝারি বা ভারী পরিশ্রম — সবার জন্য একই। বেশিরভাগ শস্যভিত্তিক খাবারে প্রতি কেজিতে 1 গ্রাম ধরা হয়।',
      ],
      formulaH: 'হিসাব কীভাবে হয়',
      formula: ['রোজের প্রোটিন = ওজন (kg) × প্রতি কেজির প্রয়োজন। গর্ভাবস্থায় দ্বিতীয় ত্রৈমাসিকে রোজ 9.5 গ্রাম আর তৃতীয়তে 22 গ্রাম বাড়তি; স্তন্যদানে প্রথম 6 মাস 16.9 গ্রাম, তারপর 13.2 গ্রাম।'],
      exampleH: 'উদাহরণ',
      example: ['60 কেজির পুরুষ: 0.83 × 60 = প্রায় 50 গ্রাম। 55 কেজির গর্ভবতী মহিলা, তৃতীয় ত্রৈমাসিক: 45.65 + 22 = প্রায় 68 গ্রাম।'],
      more: [
        { h: 'খাবার থেকে প্রোটিন', list: ['ভাত/রুটি আর ডাল প্রায় 3:1 অনুপাতে মেলান — ডাল-ভাত, খিচুড়ি।', 'নিরামিষ: ডাল, রাজমা, ছোলা, সয়াবিন, অঙ্কুরিত শস্য, দুধ, দই, পনির, চিনাবাদাম।', 'আমিষ: সঙ্গে ডিম, মাছ, মুরগি বা মাংস।', 'ICMR-NIN-এর 2024 নির্দেশিকা বলে, সাধারণ সুস্থ জীবনে প্রোটিন পাউডার দরকার নেই।'] },
      ],
      faq: [
        ['রোজ কত প্রোটিন দরকার?', 'ICMR-NIN RDA 2020 অনুযায়ী সুস্থ প্রাপ্তবয়স্কদের প্রতি কেজি ওজনে 0.83 গ্রাম।'],
        ['গর্ভাবস্থায় কত বাড়তি প্রোটিন?', 'দ্বিতীয় ত্রৈমাসিকে রোজ 9.5 গ্রাম, তৃতীয়তে 22 গ্রাম।'],
        ['প্রোটিন পাউডার কি দরকার?', 'সাধারণ সুস্থ মানুষের জন্য নয় — ICMR-NIN-এর 2024 নির্দেশিকা তাই বলে।'],
      ],
    },
  },
];
