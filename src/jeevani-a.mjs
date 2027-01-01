/**
 * Jeevan parichay, batch A (1 Jan 2027): Kabir Das, Tulsidas, Surdas, Munshi Premchand, Mahadevi Verma.
 * Own words. Disputed old dates are marked "maana jaata hai" with the years usually taught in school, and the other
 * view is named. Facts and sources: MY-PLANS/traffic/FACTS-JEEVANI-A-2027-01-01.md.
 */
const p = (...t) => t.map((x) => `<p>${x}</p>`).join('\n');
const ul = (items) => `<ul>${items.map((t) => `<li>${t}</li>`).join('')}</ul>`;
const LBL = {
  hi: ['जन्म', 'मृत्यु', 'जन्म-स्थान', 'प्रमुख रचनाएँ', 'भाषा'],
  en: ['Born', 'Died', 'Birthplace', 'Main works', 'Language'],
  hinglish: ['Janm', 'Mrityu', 'Janm-sthan', 'Pramukh rachnayein', 'Bhasha'],
};
const facts = (l, vals) => `<table>${LBL[l].map((k, i) => `<tr><th>${k}</th><td>${vals[i]}</td></tr>`).join('')}</table>`;
const ans = (t) => `<p class="jp-ans">${t}</p>`;
const H = {
  hi: { f: 'एक नज़र में', j: 'जीवन', s: 'शिक्षा और गुरु', r: 'प्रमुख रचनाएँ', b: 'भाषा-शैली', st: 'साहित्य में स्थान', e: 'परीक्षा में जीवन परिचय कैसे लिखें (नमूना उत्तर)', y: 'याद रखने लायक़ बातें' },
  en: { f: 'At a glance', j: 'Life', s: 'Education and teacher', r: 'Main works', b: 'Language and style', st: 'Place in Hindi literature', e: 'How to write it in the exam (model answer)', y: 'Points to remember' },
  hinglish: { f: 'Ek nazar mein', j: 'Jeevan', s: 'Shiksha aur guru', r: 'Pramukh rachnayein', b: 'Bhasha-shaili', st: 'Sahitya mein sthan', e: 'Exam mein jeevan parichay kaise likhein (namoona uttar)', y: 'Yaad rakhne layak baatein' },
};
const EXAM_TIP = {
  hi: 'ऊपर का उत्तर लगभग 130 शब्दों का है। 2-3 अंक के सवाल में जन्म, दो रचनाएँ, भाषा और मृत्यु काफ़ी हैं; 5 अंक के सवाल में पूरा उत्तर लिखें।',
  en: 'The answer above is about 130 words. For a 2–3 mark question, birth, two works, language and death are enough; for 5 marks, write the full answer.',
  hinglish: 'Upar ka uttar lagbhag 130 shabdon ka hai. 2-3 ank ke sawaal mein janm, do rachnayein, bhasha aur mrityu kaafi hain; 5 ank ke sawaal mein poora uttar likhein.',
};
const secs = (l, v) => [
  { h: H[l].f, html: facts(l, v.facts) },
  { h: H[l].j, html: p(...v.j) },
  { h: H[l].s, html: p(...v.s) },
  { h: H[l].r, html: ul(v.r) + (v.r2 ? p(v.r2) : '') },
  { h: H[l].b, html: p(...v.b) },
  { h: H[l].st, html: p(...v.st) },
  { h: H[l].e, html: ans(v.e) + p(EXAM_TIP[l]) },
  { h: H[l].y, html: ul(v.y) },
];
const page = (o) => ({ slug: o.slug, emoji: o.emoji, updated: '2027-01-01', sources: o.sources,
  ...Object.fromEntries(['hi', 'en', 'hinglish'].map((l) => [l, { title: o[l].title, desc: o[l].desc, h1: o[l].h1, lead: o[l].lead, card: o[l].card, sections: secs(l, o[l]), faq: o[l].faq }])) });

// ---------------------------------------------------------------- Kabir Das
const KABIR = page({
  slug: 'kabir-das', emoji: '🧵',
  sources: [
    { url: 'https://www.britannica.com/biography/Kabir', name: 'Encyclopaedia Britannica — Kabir' },
    { url: 'https://www.encyclopedia.com/international/encyclopedias-almanacs-transcripts-and-maps/kabir', name: 'Encyclopedia.com — Kabir' },
    { url: 'https://archive.org/details/bijakofkabirtran00kabiuoft', name: 'The Bijak of Kabir (Ahmad Shah translation, 1917) — Internet Archive' },
  ],
  hi: {
    title: 'कबीर दास का जीवन परिचय — रचनाएँ, भाषा-शैली, स्थान | NextGrade',
    desc: 'संत कबीर दास का जीवन परिचय: जन्म (1398 माना जाता है), गुरु रामानंद, बीजक (साखी, सबद, रमैनी), सधुक्कड़ी भाषा और परीक्षा के लिए नमूना उत्तर।',
    h1: '🧵 कबीर दास का जीवन परिचय',
    lead: 'कबीर दास भक्ति काल की निर्गुण धारा के सबसे बड़े संत-कवि हैं। उन्होंने सीधी, बोलचाल की भाषा में पाखंड, जाति-भेद और दिखावे पर चोट की। बोर्ड परीक्षा में उनका जीवन परिचय अक्सर पूछा जाता है।',
    card: 'निर्गुण भक्ति के संत-कवि — साखी, सबद, रमैनी; सधुक्कड़ी भाषा',
    facts: ['1398 ई. (माना जाता है; कुछ विद्वान 1440 मानते हैं)', '1518 ई., मगहर (उत्तर प्रदेश)', 'काशी (वाराणसी) — लहरतारा तालाब के पास मिले, ऐसा माना जाता है', 'बीजक — साखी, सबद, रमैनी', 'सधुक्कड़ी या "पंचमेल खिचड़ी" (अवधी, ब्रज, भोजपुरी, राजस्थानी, पंजाबी के शब्द)'],
    j: [
      'कबीर के जन्म के बारे में पक्की जानकारी नहीं मिलती। आम तौर पर पढ़ाया जाता है कि उनका जन्म 1398 ई. में काशी में हुआ। एक प्रचलित कथा के अनुसार वे काशी के लहरतारा तालाब के पास एक शिशु के रूप में मिले, और नीरू और नीमा नाम के एक जुलाहा (बुनकर) दंपति ने उन्हें पाला। कुछ इतिहासकार उनका समय 1440 से 1518 ई. के बीच मानते हैं।',
      'कबीर ने जुलाहे का काम किया — कपड़ा बुनना ही उनकी रोज़ी थी। वे गृहस्थ थे; परंपरा में उनकी पत्नी का नाम लोई और बेटे-बेटी का नाम कमाल और कमाली बताया जाता है, पर इसके भी पक्के प्रमाण नहीं हैं।',
      'अपने जीवन के अंत में कबीर मगहर चले गए। उस समय यह माना जाता था कि काशी में मरने से मोक्ष मिलता है और मगहर में मरने से नहीं। कबीर ने इस अंधविश्वास को तोड़ने के लिए जानबूझकर मगहर को चुना। 1518 ई. में वहीं उनका देहांत हुआ, ऐसा माना जाता है।',
    ],
    s: [
      'कबीर ने किसी पाठशाला में पढ़ाई नहीं की। वे ख़ुद कहते हैं कि उन्होंने काग़ज़-क़लम नहीं छुआ — "मसि कागद छुयो नहीं, क़लम गही नहिं हाथ।" उनका ज्ञान अनुभव, सत्संग और साधु-संतों की संगति से आया।',
      'परंपरा के अनुसार उनके गुरु स्वामी रामानंद थे। एक प्रसिद्ध कथा है कि कबीर पंचगंगा घाट की सीढ़ियों पर लेट गए, सुबह स्नान को जाते रामानंद का पैर उन पर पड़ा और उनके मुँह से "राम-राम" निकला — कबीर ने इसी को गुरु-मंत्र मान लिया। परीक्षा में इतना लिखना काफ़ी है कि "उनके गुरु रामानंद माने जाते हैं।"',
    ],
    r: [
      '<b>बीजक</b> — कबीर की वाणी का सबसे प्रसिद्ध संग्रह, जिसे उनके शिष्यों ने बाद में लिखित रूप दिया। इसके तीन भाग हैं:',
      '<b>साखी</b> — दोहों में लिखी सीख। "साखी" शब्द "साक्षी" से बना है, यानी जो आँखों से देखा-परखा सच।',
      '<b>सबद</b> — गाए जाने वाले पद, जिनमें भक्ति और प्रेम की बातें हैं।',
      '<b>रमैनी</b> — चौपाई-दोहा शैली में लिखी रचनाएँ, जिनमें दर्शन और रहस्य की बातें हैं।',
      'कबीर के कई पद सिखों के <b>गुरु ग्रंथ साहिब</b> में भी शामिल हैं।',
    ],
    r2: 'कबीर ने ख़ुद कुछ नहीं लिखा; जो कहा, वह लोगों ने याद रखा और गाया। इसलिए उनकी रचनाओं के अलग-अलग संग्रहों में पाठ थोड़ा-थोड़ा अलग मिलता है।',
    b: [
      'कबीर की भाषा को <b>सधुक्कड़ी</b> या <b>पंचमेल खिचड़ी</b> कहा जाता है, क्योंकि उसमें अवधी, ब्रज, भोजपुरी, राजस्थानी और पंजाबी — कई बोलियों के शब्द मिलते हैं। वे साधुओं की तरह घूम-घूमकर लोगों से मिले, इसलिए उनकी भाषा भी सबकी समझ में आने वाली बनी।',
      'उनकी शैली सीधी और चोट करने वाली है। वे उपदेश देते हैं, व्यंग्य करते हैं और रोज़ की चीज़ों — चक्की, माला, दीया, कुम्हार — से उदाहरण लेते हैं। आचार्य हज़ारी प्रसाद द्विवेदी ने उन्हें "वाणी का डिक्टेटर" कहा, यानी भाषा उनके इशारे पर चलती थी। दोहा और पद उनके मुख्य छंद हैं।',
    ],
    st: [
      'कबीर हिंदी साहित्य के भक्ति काल की <b>निर्गुण ज्ञानाश्रयी शाखा</b> के सबसे बड़े कवि हैं। उन्होंने ईश्वर को मूर्ति या अवतार में नहीं, मन के भीतर खोजने की बात कही।',
      'उन्होंने हिंदू और मुसलमान दोनों के पाखंड पर खुलकर बोला और जाति-पाँति का विरोध किया। इसी कारण उन्हें समाज-सुधारक कवि भी कहा जाता है। आज भी उनके दोहे रोज़ की बातचीत में कहावत की तरह बोले जाते हैं — यही उनकी सबसे बड़ी सफलता है।',
    ],
    e: 'संत कबीर दास का जन्म 1398 ई. में काशी में हुआ माना जाता है। उनका पालन-पोषण नीरू और नीमा नामक जुलाहा दंपति ने किया। उन्होंने विधिवत शिक्षा नहीं पाई; उनके गुरु स्वामी रामानंद माने जाते हैं। कबीर जुलाहे का काम करते थे और साधु-संतों की संगति में उन्होंने ज्ञान पाया। <b>रचनाएँ:</b> उनकी वाणी का संग्रह "बीजक" है, जिसके तीन भाग हैं — साखी, सबद और रमैनी। <b>भाषा-शैली:</b> उनकी भाषा सधुक्कड़ी या पंचमेल खिचड़ी है, जिसमें कई बोलियों के शब्द हैं; शैली सरल, उपदेशात्मक और व्यंग्यपूर्ण है। <b>साहित्य में स्थान:</b> कबीर भक्ति काल की निर्गुण ज्ञानाश्रयी शाखा के प्रमुख कवि और समाज-सुधारक थे। 1518 ई. में मगहर में उनका देहांत हुआ।',
    y: ['जन्म 1398 ई. (माना जाता है), मृत्यु 1518 ई. मगहर', 'गुरु — रामानंद; पालन — नीरू-नीमा', 'रचना — बीजक (साखी, सबद, रमैनी)', 'भाषा — सधुक्कड़ी / पंचमेल खिचड़ी', 'निर्गुण ज्ञानाश्रयी शाखा के कवि'],
    faq: [
      ['कबीर दास का जन्म कब हुआ था?', 'आम तौर पर माना जाता है कि कबीर का जन्म 1398 ई. में काशी में हुआ। इस पर मतभेद है — कुछ इतिहासकार उनका जन्म 1440 ई. के आसपास मानते हैं। परीक्षा में अपनी किताब में दिया वर्ष लिखें।'],
      ['कबीर की भाषा को पंचमेल खिचड़ी क्यों कहते हैं?', 'क्योंकि उनकी भाषा में अवधी, ब्रज, भोजपुरी, राजस्थानी, पंजाबी जैसी कई बोलियों के शब्द मिले हुए हैं। इसे सधुक्कड़ी भाषा भी कहते हैं।'],
      ['बीजक के कितने भाग हैं?', 'तीन — साखी (दोहे), सबद (गेय पद) और रमैनी (चौपाई-दोहा शैली की रचनाएँ)।'],
      ['कबीर ने मृत्यु के लिए मगहर क्यों चुना?', 'उस समय माना जाता था कि काशी में मरने से मोक्ष मिलता है और मगहर में नहीं। कबीर इस अंधविश्वास को ग़लत साबित करना चाहते थे, इसलिए वे अंत में मगहर गए।'],
    ],
  },
  en: {
    title: 'Kabir Das Biography (Jeevan Parichay) — Works, Style | NextGrade',
    desc: 'Life of Sant Kabir Das: birth (believed 1398), guru Ramananda, the Bijak (Sakhi, Sabad, Ramaini), his Sadhukkadi language, and a model exam answer.',
    h1: '🧵 Kabir Das — Jeevan Parichay',
    lead: 'Kabir Das is the greatest saint-poet of the nirgun stream of the Bhakti period. In plain, spoken language he attacked hypocrisy, caste and show. His life sketch is a common board exam question.',
    card: 'Saint-poet of nirgun bhakti — Sakhi, Sabad, Ramaini; Sadhukkadi language',
    facts: ['1398 CE (believed; some scholars say about 1440)', '1518 CE, Maghar (Uttar Pradesh)', 'Kashi (Varanasi) — believed to have been found near Lahartara pond', 'Bijak — Sakhi, Sabad, Ramaini', 'Sadhukkadi or "panchmel khichdi" (words from Awadhi, Braj, Bhojpuri, Rajasthani, Punjabi)'],
    j: [
      'There is no firm record of Kabir’s birth. Schools usually teach that he was born in 1398 CE in Kashi. A popular story says he was found as a baby near Lahartara pond in Kashi and was raised by a Muslim weaver couple, Niru and Nima. Some historians instead place his life between about 1440 and 1518 CE.',
      'Kabir worked as a weaver; weaving cloth was how he earned his living. He was a householder. Tradition names his wife Loi and his children Kamal and Kamali, but there is no firm proof of this either.',
      'Towards the end of his life Kabir moved to Maghar. People then believed that dying in Kashi brought liberation (moksha) and dying in Maghar did not. Kabir chose Maghar on purpose to break this belief. He is believed to have died there in 1518 CE.',
    ],
    s: [
      'Kabir never went to a school. He himself says he never touched ink or paper and never held a pen. His knowledge came from experience, from satsang and from the company of saints.',
      'By tradition his guru was Swami Ramananda. A well-known story says Kabir lay on the steps of Panchganga Ghat; Ramananda, going for his morning bath, stepped on him and said "Ram, Ram" — and Kabir took this as his guru-mantra. In the exam it is enough to write "his guru is believed to be Ramananda".',
    ],
    r: [
      '<b>Bijak</b> — the best-known collection of Kabir’s sayings, written down later by his followers. It has three parts:',
      '<b>Sakhi</b> — lessons in dohas (couplets). The word comes from "sakshi", a witness: truth seen and tested.',
      '<b>Sabad</b> — songs (pads) meant to be sung, about devotion and love.',
      '<b>Ramaini</b> — verses in chaupai-doha form about philosophy and mystery.',
      'Many of Kabir’s verses are also included in the <b>Guru Granth Sahib</b> of the Sikhs.',
    ],
    r2: 'Kabir did not write anything himself; people remembered and sang what he said. That is why different collections of his verses have slightly different texts.',
    b: [
      'Kabir’s language is called <b>Sadhukkadi</b> or <b>panchmel khichdi</b> ("a mix of five"), because it has words from many dialects — Awadhi, Braj, Bhojpuri, Rajasthani and Punjabi. He travelled like a wandering sadhu and met all kinds of people, so his language became one everybody could follow.',
      'His style is direct and sharp. He teaches, he mocks, and he takes examples from everyday things — the grinding stone, the rosary, the lamp, the potter. Acharya Hazari Prasad Dwivedi called him a "dictator of speech", meaning language did what he wanted. The doha and the pad are his main verse forms.',
    ],
    st: [
      'Kabir is the leading poet of the <b>nirgun gyanashrayi</b> (knowledge-based, formless God) branch of the Bhakti period of Hindi literature. He said God is to be found within the mind, not in an idol or an avatar.',
      'He spoke openly against the hypocrisy of both Hindus and Muslims and opposed caste. That is why he is also called a social-reformer poet. His dohas are still used like proverbs in everyday speech — his greatest success.',
    ],
    e: 'Sant Kabir Das is believed to have been born in 1398 CE in Kashi. He was raised by a weaver couple, Niru and Nima. He had no formal schooling; his guru is believed to be Swami Ramananda. Kabir worked as a weaver and gained knowledge in the company of saints. <b>Works:</b> his sayings are collected in the "Bijak", which has three parts — Sakhi, Sabad and Ramaini. <b>Language and style:</b> his language is Sadhukkadi or panchmel khichdi, with words from many dialects; his style is simple, teaching and satirical. <b>Place in literature:</b> Kabir was the leading poet of the nirgun gyanashrayi branch of the Bhakti period and a social reformer. He died in Maghar in 1518 CE.',
    y: ['Born 1398 CE (believed), died 1518 CE at Maghar', 'Guru — Ramananda; raised by Niru and Nima', 'Work — Bijak (Sakhi, Sabad, Ramaini)', 'Language — Sadhukkadi / panchmel khichdi', 'Poet of the nirgun gyanashrayi branch'],
    faq: [
      ['When was Kabir Das born?', 'Kabir is usually said to have been born in 1398 CE in Kashi. This is disputed — some historians place his birth around 1440 CE. In the exam, write the year given in your textbook.'],
      ['Why is Kabir’s language called panchmel khichdi?', 'Because it mixes words from several dialects such as Awadhi, Braj, Bhojpuri, Rajasthani and Punjabi. It is also called Sadhukkadi.'],
      ['How many parts does the Bijak have?', 'Three — Sakhi (couplets), Sabad (songs) and Ramaini (verses in chaupai-doha form).'],
      ['Why did Kabir choose Maghar to die?', 'People believed that dying in Kashi brought liberation and dying in Maghar did not. Kabir wanted to prove this belief wrong, so he went to Maghar at the end.'],
    ],
  },
  hinglish: {
    title: 'Kabir Das ka Jeevan Parichay — Rachnayein, Bhasha-Shaili | NextGrade',
    desc: 'Sant Kabir Das ka jeevan parichay: janm (1398 maana jaata hai), guru Ramanand, Bijak (Sakhi, Sabad, Ramaini), Sadhukkadi bhasha aur exam ke liye namoona uttar.',
    h1: '🧵 Kabir Das ka Jeevan Parichay',
    lead: 'Kabir Das bhakti kaal ki nirgun dhaara ke sabse bade sant-kavi hain. Unhone seedhi, bolchaal ki bhasha mein paakhand, jaati-bhed aur dikhaave par chot ki. Board exam mein unka jeevan parichay aksar poochha jaata hai.',
    card: 'Nirgun bhakti ke sant-kavi — Sakhi, Sabad, Ramaini; Sadhukkadi bhasha',
    facts: ['1398 ee. (maana jaata hai; kuch vidwan 1440 maante hain)', '1518 ee., Maghar (Uttar Pradesh)', 'Kashi (Varanasi) — Lahartara taalaab ke paas mile, aisa maana jaata hai', 'Bijak — Sakhi, Sabad, Ramaini', 'Sadhukkadi ya "panchmel khichdi" (Awadhi, Braj, Bhojpuri, Rajasthani, Punjabi ke shabd)'],
    j: [
      'Kabir ke janm ke baare mein pakki jaankari nahi milti. Aam taur par padhaya jaata hai ki unka janm 1398 ee. mein Kashi mein hua. Ek prachlit katha ke anusaar woh Kashi ke Lahartara taalaab ke paas ek shishu ke roop mein mile, aur Neeru aur Neema naam ke ek julaha (bunkar) dampati ne unhe paala. Kuch itihaaskaar unka samay 1440 se 1518 ee. ke beech maante hain.',
      'Kabir ne julahe ka kaam kiya — kapda bunna hi unki rozi thi. Woh grihasth the; parampara mein unki patni ka naam Loi aur bete-beti ka naam Kamal aur Kamali bataya jaata hai, par iske bhi pakke pramaan nahi hain.',
      'Apne jeevan ke ant mein Kabir Maghar chale gaye. Us samay yeh maana jaata tha ki Kashi mein marne se moksh milta hai aur Maghar mein marne se nahi. Kabir ne is andhvishwas ko todne ke liye jaanboojhkar Maghar ko chuna. 1518 ee. mein wahin unka dehaant hua, aisa maana jaata hai.',
    ],
    s: [
      'Kabir ne kisi paathshaala mein padhai nahi ki. Woh khud kehte hain ki unhone kaagaz-kalam nahi chhua — "masi kaagad chhuyo nahin, kalam gahi nahin haath." Unka gyaan anubhav, satsang aur saadhu-santon ki sangati se aaya.',
      'Parampara ke anusaar unke guru Swami Ramanand the. Ek prasiddh katha hai ki Kabir Panchganga Ghat ki seedhiyon par let gaye, subah snaan ko jaate Ramanand ka pair un par pada aur unke munh se "Ram-Ram" nikla — Kabir ne isi ko guru-mantra maan liya. Exam mein itna likhna kaafi hai ki "unke guru Ramanand maane jaate hain."',
    ],
    r: [
      '<b>Bijak</b> — Kabir ki vaani ka sabse prasiddh sangrah, jise unke shishyon ne baad mein likhit roop diya. Iske teen bhaag hain:',
      '<b>Sakhi</b> — dohon mein likhi seekh. "Sakhi" shabd "saakshi" se bana hai, yaani jo aankhon se dekha-parkha sach.',
      '<b>Sabad</b> — gaaye jaane wale pad, jinmein bhakti aur prem ki baatein hain.',
      '<b>Ramaini</b> — chaupai-doha shaili mein likhi rachnayein, jinmein darshan aur rahasya ki baatein hain.',
      'Kabir ke kai pad Sikhon ke <b>Guru Granth Sahib</b> mein bhi shaamil hain.',
    ],
    r2: 'Kabir ne khud kuch nahi likha; jo kaha, woh logon ne yaad rakha aur gaaya. Isliye unki rachnaon ke alag-alag sangrahon mein paath thoda-thoda alag milta hai.',
    b: [
      'Kabir ki bhasha ko <b>Sadhukkadi</b> ya <b>panchmel khichdi</b> kaha jaata hai, kyunki usmein Awadhi, Braj, Bhojpuri, Rajasthani aur Punjabi — kai boliyon ke shabd milte hain. Woh saadhuon ki tarah ghoom-ghoomkar logon se mile, isliye unki bhasha bhi sabki samajh mein aane wali bani.',
      'Unki shaili seedhi aur chot karne wali hai. Woh updesh dete hain, vyangya karte hain aur roz ki cheezon — chakki, maala, diya, kumhaar — se udaaharan lete hain. Acharya Hazari Prasad Dwivedi ne unhe "vaani ka dictator" kaha, yaani bhasha unke ishaare par chalti thi. Doha aur pad unke mukhya chhand hain.',
    ],
    st: [
      'Kabir Hindi sahitya ke bhakti kaal ki <b>nirgun gyanashrayi shaakha</b> ke sabse bade kavi hain. Unhone Ishwar ko moorti ya avtaar mein nahi, mann ke bheetar khojne ki baat kahi.',
      'Unhone Hindu aur Musalmaan dono ke paakhand par khulkar bola aur jaati-paanti ka virodh kiya. Isi kaaran unhe samaaj-sudhaarak kavi bhi kaha jaata hai. Aaj bhi unke dohe roz ki baatcheet mein kahaavat ki tarah bole jaate hain — yahi unki sabse badi safalta hai.',
    ],
    e: 'Sant Kabir Das ka janm 1398 ee. mein Kashi mein hua maana jaata hai. Unka paalan-poshan Neeru aur Neema naamak julaha dampati ne kiya. Unhone vidhivat shiksha nahi paayi; unke guru Swami Ramanand maane jaate hain. Kabir julahe ka kaam karte the aur saadhu-santon ki sangati mein unhone gyaan paaya. <b>Rachnayein:</b> unki vaani ka sangrah "Bijak" hai, jiske teen bhaag hain — Sakhi, Sabad aur Ramaini. <b>Bhasha-shaili:</b> unki bhasha Sadhukkadi ya panchmel khichdi hai, jismein kai boliyon ke shabd hain; shaili saral, updeshatmak aur vyangyapoorn hai. <b>Sahitya mein sthan:</b> Kabir bhakti kaal ki nirgun gyanashrayi shaakha ke pramukh kavi aur samaaj-sudhaarak the. 1518 ee. mein Maghar mein unka dehaant hua.',
    y: ['Janm 1398 ee. (maana jaata hai), mrityu 1518 ee. Maghar', 'Guru — Ramanand; paalan — Neeru-Neema', 'Rachna — Bijak (Sakhi, Sabad, Ramaini)', 'Bhasha — Sadhukkadi / panchmel khichdi', 'Nirgun gyanashrayi shaakha ke kavi'],
    faq: [
      ['Kabir Das ka janm kab hua tha?', 'Aam taur par maana jaata hai ki Kabir ka janm 1398 ee. mein Kashi mein hua. Is par matbhed hai — kuch itihaaskaar unka janm 1440 ee. ke aaspaas maante hain. Exam mein apni kitaab mein diya varsh likhein.'],
      ['Kabir ki bhasha ko panchmel khichdi kyun kehte hain?', 'Kyunki unki bhasha mein Awadhi, Braj, Bhojpuri, Rajasthani, Punjabi jaisi kai boliyon ke shabd mile hue hain. Ise Sadhukkadi bhasha bhi kehte hain.'],
      ['Bijak ke kitne bhaag hain?', 'Teen — Sakhi (dohe), Sabad (gaane wale pad) aur Ramaini (chaupai-doha shaili ki rachnayein).'],
      ['Kabir ne mrityu ke liye Maghar kyun chuna?', 'Us samay maana jaata tha ki Kashi mein marne se moksh milta hai aur Maghar mein nahi. Kabir is andhvishwas ko galat saabit karna chahte the, isliye woh ant mein Maghar gaye.'],
    ],
  },
});

// ---------------------------------------------------------------- Tulsidas
const TULSI = page({
  slug: 'tulsidas', emoji: '📖',
  sources: [
    { url: 'https://www.britannica.com/biography/Tulsidas', name: 'Encyclopaedia Britannica — Tulsidas' },
    { url: 'https://www.encyclopedia.com/religion/dictionaries-thesauruses-pictures-and-press-releases/tulsidas', name: 'Encyclopedia.com — Tulsidas' },
    { url: 'https://www.britannica.com/topic/Ramcharitmanas', name: 'Encyclopaedia Britannica — Ramcharitmanas' },
  ],
  hi: {
    title: 'तुलसीदास का जीवन परिचय — रामचरितमानस, भाषा-शैली, स्थान | NextGrade',
    desc: 'गोस्वामी तुलसीदास का जीवन परिचय: जन्म (1532 माना जाता है), गुरु नरहरिदास, रामचरितमानस, विनय पत्रिका, अवधी-ब्रज भाषा और परीक्षा के लिए नमूना उत्तर।',
    h1: '📖 तुलसीदास का जीवन परिचय',
    lead: 'गोस्वामी तुलसीदास भक्ति काल की सगुण रामभक्ति शाखा के सबसे बड़े कवि हैं। उनकी "रामचरितमानस" उत्तर भारत के घर-घर में पढ़ी जाती है। यहाँ उनका जीवन, रचनाएँ और परीक्षा के लिए नमूना उत्तर है।',
    card: 'रामभक्ति शाखा के कवि — रामचरितमानस, विनय पत्रिका; अवधी और ब्रज',
    facts: ['1532 ई. (ज़्यादातर यही माना जाता है; 1497 और 1511 भी कहे जाते हैं)', '1623 ई., काशी (वाराणसी)', 'राजापुर, ज़िला बाँदा/चित्रकूट (उत्तर प्रदेश) — ज़्यादातर विद्वानों के अनुसार', 'रामचरितमानस, विनय पत्रिका, कवितावली, गीतावली, दोहावली', 'अवधी (रामचरितमानस) और ब्रज (विनय पत्रिका, कवितावली)'],
    j: [
      'तुलसीदास के जन्म-वर्ष पर विद्वानों में मतभेद है। ज़्यादातर किताबों में 1532 ई. दिया जाता है, पर कुछ विद्वान 1497 या 1511 ई. भी मानते हैं। उनका जन्म-स्थान ज़्यादातर विद्वान राजापुर (आज का बाँदा/चित्रकूट क्षेत्र, उत्तर प्रदेश) मानते हैं। पिता का नाम आत्माराम दुबे और माता का नाम हुलसी बताया जाता है।',
      'कहा जाता है कि बचपन में ही उन्होंने माता-पिता को खो दिया और कठिनाई में पले। उनका विवाह रत्नावली से हुआ। एक प्रचलित कथा है कि पत्नी के प्रति बहुत मोह देखकर रत्नावली ने उन्हें ताना दिया कि जितना प्रेम मुझसे है, उतना राम से होता तो जीवन सफल हो जाता। इस बात ने उनका जीवन बदल दिया और वे राम-भक्ति में लग गए।',
      'उन्होंने अयोध्या, काशी और चित्रकूट जैसी जगहों पर जीवन बिताया। 1623 ई. में काशी में उनका देहांत हुआ।',
    ],
    s: [
      'परंपरा के अनुसार उनके गुरु नरहरिदास (नरहरि बाबा) थे, जिनसे उन्होंने राम-कथा सुनी। बाद में काशी में उन्होंने संस्कृत, वेद-पुराण और शास्त्रों का अध्ययन किया।',
      'यही गहरी पढ़ाई उनकी रचनाओं में दिखती है — वे संस्कृत ग्रंथों का ज्ञान रखते थे, पर लिखा जनता की भाषा में, ताकि आम लोग राम-कथा समझ सकें।',
    ],
    r: [
      '<b>रामचरितमानस</b> — अवधी में लिखा महाकाव्य, सात कांडों में। परंपरा के अनुसार इसे 1574 ई. (संवत 1631) में रामनवमी के दिन अयोध्या में लिखना शुरू किया गया।',
      '<b>विनय पत्रिका</b> — ब्रज भाषा में राम से विनती के पद।',
      '<b>कवितावली</b> — ब्रज में कवित्त-सवैया छंदों में राम-कथा।',
      '<b>गीतावली</b> और <b>कृष्ण गीतावली</b> — गाए जाने वाले पद।',
      '<b>दोहावली</b>, <b>बरवै रामायण</b>, <b>जानकी मंगल</b>, <b>पार्वती मंगल</b> — अन्य रचनाएँ।',
    ],
    b: [
      'तुलसीदास ने दोनों बड़ी काव्य-भाषाओं — <b>अवधी</b> और <b>ब्रज</b> — पर बराबर अधिकार से लिखा। रामचरितमानस अवधी में है, जबकि विनय पत्रिका और कवितावली ब्रज में। उनकी भाषा में संस्कृत के शब्द भी सहजता से आते हैं।',
      'उन्होंने अपने समय के लगभग सभी छंद अपनाए — दोहा, चौपाई, सोरठा, कवित्त, सवैया, बरवै और पद। अलंकारों का प्रयोग स्वाभाविक है, ज़बरदस्ती का नहीं। उनकी शैली में भक्ति, मर्यादा और लोक-कल्याण की भावना सबसे ऊपर है।',
    ],
    st: [
      'तुलसीदास भक्ति काल की <b>सगुण भक्ति धारा की रामभक्ति शाखा</b> के सर्वश्रेष्ठ कवि हैं। उन्होंने राम को "मर्यादा पुरुषोत्तम" के रूप में सामने रखा — आदर्श बेटा, भाई, पति और राजा।',
      'रामचरितमानस ने उत्तर भारत के धर्म, संस्कृति और भाषा पर गहरा असर डाला। इसे लोक-जीवन का ग्रंथ कहा जाता है। हिंदी साहित्य में तुलसी को "लोकनायक" कवि माना जाता है।',
    ],
    e: 'गोस्वामी तुलसीदास का जन्म 1532 ई. में राजापुर (उत्तर प्रदेश) में हुआ माना जाता है। उनके पिता का नाम आत्माराम दुबे और माता का नाम हुलसी था। उनके गुरु नरहरिदास थे; काशी में उन्होंने शास्त्रों का अध्ययन किया। पत्नी रत्नावली की सीख से वे राम-भक्ति में लग गए। <b>रचनाएँ:</b> रामचरितमानस, विनय पत्रिका, कवितावली, गीतावली, दोहावली। <b>भाषा-शैली:</b> उन्होंने अवधी और ब्रज दोनों में लिखा; दोहा, चौपाई, कवित्त, सवैया जैसे छंद अपनाए; शैली भक्तिपूर्ण और मर्यादित है। <b>साहित्य में स्थान:</b> तुलसीदास सगुण भक्ति की रामभक्ति शाखा के सर्वश्रेष्ठ कवि और लोकनायक हैं। 1623 ई. में काशी में उनका देहांत हुआ।',
    y: ['जन्म 1532 ई. (माना जाता है), राजापुर; मृत्यु 1623 ई. काशी', 'पिता आत्माराम दुबे, माता हुलसी, पत्नी रत्नावली', 'गुरु — नरहरिदास', 'रामचरितमानस — अवधी, सात कांड; 1574 ई. में आरंभ', 'रामभक्ति शाखा के सर्वश्रेष्ठ कवि'],
    faq: [
      ['तुलसीदास का जन्म कब और कहाँ हुआ?', 'ज़्यादातर किताबों के अनुसार 1532 ई. में राजापुर (उत्तर प्रदेश) में। जन्म-वर्ष पर मतभेद है, इसलिए परीक्षा में अपनी किताब वाला वर्ष लिखें।'],
      ['रामचरितमानस किस भाषा में है?', 'अवधी भाषा में। इसमें सात कांड हैं और मुख्य छंद दोहा और चौपाई हैं।'],
      ['तुलसीदास के गुरु कौन थे?', 'परंपरा के अनुसार उनके गुरु नरहरिदास (नरहरि बाबा) थे।'],
      ['तुलसीदास ने ब्रज भाषा में कौन-सी रचनाएँ लिखीं?', 'विनय पत्रिका, कवितावली और गीतावली ब्रज भाषा में हैं।'],
    ],
  },
  en: {
    title: 'Tulsidas Jeevan Parichay — Ramcharitmanas, Works, Style | NextGrade',
    desc: 'Life of Goswami Tulsidas: birth (believed 1532), guru Naraharidas, Ramcharitmanas, Vinay Patrika, Awadhi and Braj language, and a model exam answer.',
    h1: '📖 Tulsidas — Jeevan Parichay',
    lead: 'Goswami Tulsidas is the greatest poet of the Ram-bhakti branch of the Bhakti period. His Ramcharitmanas is read in homes all over North India. Here are his life, his works and a model answer for the exam.',
    card: 'Poet of Ram-bhakti — Ramcharitmanas, Vinay Patrika; Awadhi and Braj',
    facts: ['1532 CE (the year most often accepted; 1497 and 1511 are also given)', '1623 CE, Kashi (Varanasi)', 'Rajapur, Banda/Chitrakoot area (Uttar Pradesh) — according to most scholars', 'Ramcharitmanas, Vinay Patrika, Kavitavali, Gitavali, Dohavali', 'Awadhi (Ramcharitmanas) and Braj (Vinay Patrika, Kavitavali)'],
    j: [
      'Scholars disagree on Tulsidas’s year of birth. Most books give 1532 CE, though some say 1497 or 1511. Most scholars take his birthplace to be Rajapur, in today’s Banda/Chitrakoot area of Uttar Pradesh. His father is named as Atmaram Dubey and his mother as Hulsi.',
      'He is said to have lost his parents early and grown up in hardship. He married Ratnavali. A well-known story says that, seeing his deep attachment to her, Ratnavali told him that if he loved Ram as much as he loved her, his life would be fulfilled. The remark changed his life and he turned to devotion to Ram.',
      'He lived in places such as Ayodhya, Kashi and Chitrakoot. He died in Kashi in 1623 CE.',
    ],
    s: [
      'By tradition his guru was Naraharidas (Narhari Baba), from whom he heard the story of Ram. Later, in Kashi, he studied Sanskrit, the Vedas, Puranas and other scriptures.',
      'That deep study shows in his works — he knew the Sanskrit texts well, but he wrote in the people’s language so that ordinary people could understand the Ram story.',
    ],
    r: [
      '<b>Ramcharitmanas</b> — an epic in Awadhi, in seven kands (books). By tradition he began it in Ayodhya in 1574 CE (Samvat 1631) on Ram Navami.',
      '<b>Vinay Patrika</b> — songs of prayer to Ram, in Braj.',
      '<b>Kavitavali</b> — the Ram story in kavitt and savaiya metres, in Braj.',
      '<b>Gitavali</b> and <b>Krishna Gitavali</b> — songs meant to be sung.',
      '<b>Dohavali</b>, <b>Barvai Ramayan</b>, <b>Janaki Mangal</b>, <b>Parvati Mangal</b> — other works.',
    ],
    b: [
      'Tulsidas wrote with equal mastery in both great poetic languages of his time — <b>Awadhi</b> and <b>Braj</b>. The Ramcharitmanas is in Awadhi, while Vinay Patrika and Kavitavali are in Braj. Sanskrit words come naturally into his language.',
      'He used almost every metre of his day — doha, chaupai, sortha, kavitt, savaiya, barvai and pad. His figures of speech feel natural, not forced. Devotion, dignity (maryada) and the good of the people stand above everything in his style.',
    ],
    st: [
      'Tulsidas is the finest poet of the <b>Ram-bhakti branch of the sagun stream</b> of the Bhakti period. He presented Ram as "Maryada Purushottam" — the ideal son, brother, husband and king.',
      'The Ramcharitmanas deeply shaped the religion, culture and language of North India and is called a book of the people’s life. In Hindi literature Tulsi is regarded as a "lok-nayak" (people’s leader) poet.',
    ],
    e: 'Goswami Tulsidas is believed to have been born in 1532 CE at Rajapur (Uttar Pradesh). His father was Atmaram Dubey and his mother Hulsi. His guru was Naraharidas; in Kashi he studied the scriptures. A remark by his wife Ratnavali turned him to devotion to Ram. <b>Works:</b> Ramcharitmanas, Vinay Patrika, Kavitavali, Gitavali, Dohavali. <b>Language and style:</b> he wrote in both Awadhi and Braj and used metres such as doha, chaupai, kavitt and savaiya; his style is devotional and dignified. <b>Place in literature:</b> Tulsidas is the greatest poet of the Ram-bhakti branch of sagun bhakti and a poet of the people. He died in Kashi in 1623 CE.',
    y: ['Born 1532 CE (believed), Rajapur; died 1623 CE, Kashi', 'Father Atmaram Dubey, mother Hulsi, wife Ratnavali', 'Guru — Naraharidas', 'Ramcharitmanas — Awadhi, seven kands; begun 1574 CE', 'Greatest poet of the Ram-bhakti branch'],
    faq: [
      ['When and where was Tulsidas born?', 'According to most books, in 1532 CE at Rajapur (Uttar Pradesh). The year is disputed, so write the year in your textbook in the exam.'],
      ['In which language is the Ramcharitmanas written?', 'In Awadhi. It has seven kands and its main metres are the doha and the chaupai.'],
      ['Who was the guru of Tulsidas?', 'By tradition, Naraharidas (Narhari Baba).'],
      ['Which works of Tulsidas are in Braj?', 'Vinay Patrika, Kavitavali and Gitavali are in Braj.'],
    ],
  },
  hinglish: {
    title: 'Tulsidas ka Jeevan Parichay — Ramcharitmanas, Bhasha | NextGrade',
    desc: 'Goswami Tulsidas ka jeevan parichay: janm (1532 maana jaata hai), guru Naraharidas, Ramcharitmanas, Vinay Patrika, Awadhi-Braj bhasha aur exam ka namoona uttar.',
    h1: '📖 Tulsidas ka Jeevan Parichay',
    lead: 'Goswami Tulsidas bhakti kaal ki sagun Rambhakti shaakha ke sabse bade kavi hain. Unki "Ramcharitmanas" uttar Bharat ke ghar-ghar mein padhi jaati hai. Yahan unka jeevan, rachnayein aur exam ke liye namoona uttar hai.',
    card: 'Rambhakti shaakha ke kavi — Ramcharitmanas, Vinay Patrika; Awadhi aur Braj',
    facts: ['1532 ee. (zyaadatar yahi maana jaata hai; 1497 aur 1511 bhi kahe jaate hain)', '1623 ee., Kashi (Varanasi)', 'Rajapur, zila Banda/Chitrakoot (Uttar Pradesh) — zyaadatar vidwanon ke anusaar', 'Ramcharitmanas, Vinay Patrika, Kavitavali, Gitavali, Dohavali', 'Awadhi (Ramcharitmanas) aur Braj (Vinay Patrika, Kavitavali)'],
    j: [
      'Tulsidas ke janm-varsh par vidwanon mein matbhed hai. Zyaadatar kitaabon mein 1532 ee. diya jaata hai, par kuch vidwan 1497 ya 1511 ee. bhi maante hain. Unka janm-sthan zyaadatar vidwan Rajapur (aaj ka Banda/Chitrakoot kshetra, Uttar Pradesh) maante hain. Pita ka naam Atmaram Dubey aur mata ka naam Hulsi bataya jaata hai.',
      'Kaha jaata hai ki bachpan mein hi unhone mata-pita ko kho diya aur kathinaai mein pale. Unka vivaah Ratnavali se hua. Ek prachlit katha hai ki patni ke prati bahut moh dekhkar Ratnavali ne unhe taana diya ki jitna prem mujhse hai, utna Ram se hota to jeevan safal ho jaata. Is baat ne unka jeevan badal diya aur woh Ram-bhakti mein lag gaye.',
      'Unhone Ayodhya, Kashi aur Chitrakoot jaisi jagahon par jeevan bitaya. 1623 ee. mein Kashi mein unka dehaant hua.',
    ],
    s: [
      'Parampara ke anusaar unke guru Naraharidas (Narhari Baba) the, jinse unhone Ram-katha suni. Baad mein Kashi mein unhone Sanskrit, Ved-Puran aur shaastron ka adhyayan kiya.',
      'Yahi gehri padhai unki rachnaon mein dikhti hai — woh Sanskrit granthon ka gyaan rakhte the, par likha janta ki bhasha mein, taaki aam log Ram-katha samajh sakein.',
    ],
    r: [
      '<b>Ramcharitmanas</b> — Awadhi mein likha mahakavya, saat kaandon mein. Parampara ke anusaar ise 1574 ee. (samvat 1631) mein Ram Navami ke din Ayodhya mein likhna shuru kiya gaya.',
      '<b>Vinay Patrika</b> — Braj bhasha mein Ram se vinti ke pad.',
      '<b>Kavitavali</b> — Braj mein kavitt-savaiya chhandon mein Ram-katha.',
      '<b>Gitavali</b> aur <b>Krishna Gitavali</b> — gaaye jaane wale pad.',
      '<b>Dohavali</b>, <b>Barvai Ramayan</b>, <b>Janaki Mangal</b>, <b>Parvati Mangal</b> — anya rachnayein.',
    ],
    b: [
      'Tulsidas ne dono badi kaavya-bhashaon — <b>Awadhi</b> aur <b>Braj</b> — par barabar adhikaar se likha. Ramcharitmanas Awadhi mein hai, jabki Vinay Patrika aur Kavitavali Braj mein. Unki bhasha mein Sanskrit ke shabd bhi sahajta se aate hain.',
      'Unhone apne samay ke lagbhag sabhi chhand apnaaye — doha, chaupai, sortha, kavitt, savaiya, barvai aur pad. Alankaaron ka prayog swabhaavik hai, zabardasti ka nahi. Unki shaili mein bhakti, maryada aur lok-kalyan ki bhaavna sabse upar hai.',
    ],
    st: [
      'Tulsidas bhakti kaal ki <b>sagun bhakti dhaara ki Rambhakti shaakha</b> ke sarvashreshth kavi hain. Unhone Ram ko "Maryada Purushottam" ke roop mein saamne rakha — aadarsh beta, bhai, pati aur raja.',
      'Ramcharitmanas ne uttar Bharat ke dharm, sanskriti aur bhasha par gehra asar daala. Ise lok-jeevan ka granth kaha jaata hai. Hindi sahitya mein Tulsi ko "loknayak" kavi maana jaata hai.',
    ],
    e: 'Goswami Tulsidas ka janm 1532 ee. mein Rajapur (Uttar Pradesh) mein hua maana jaata hai. Unke pita ka naam Atmaram Dubey aur mata ka naam Hulsi tha. Unke guru Naraharidas the; Kashi mein unhone shaastron ka adhyayan kiya. Patni Ratnavali ki seekh se woh Ram-bhakti mein lag gaye. <b>Rachnayein:</b> Ramcharitmanas, Vinay Patrika, Kavitavali, Gitavali, Dohavali. <b>Bhasha-shaili:</b> unhone Awadhi aur Braj dono mein likha; doha, chaupai, kavitt, savaiya jaise chhand apnaaye; shaili bhaktipoorn aur maryadit hai. <b>Sahitya mein sthan:</b> Tulsidas sagun bhakti ki Rambhakti shaakha ke sarvashreshth kavi aur loknayak hain. 1623 ee. mein Kashi mein unka dehaant hua.',
    y: ['Janm 1532 ee. (maana jaata hai), Rajapur; mrityu 1623 ee. Kashi', 'Pita Atmaram Dubey, mata Hulsi, patni Ratnavali', 'Guru — Naraharidas', 'Ramcharitmanas — Awadhi, saat kaand; 1574 ee. mein aarambh', 'Rambhakti shaakha ke sarvashreshth kavi'],
    faq: [
      ['Tulsidas ka janm kab aur kahan hua?', 'Zyaadatar kitaabon ke anusaar 1532 ee. mein Rajapur (Uttar Pradesh) mein. Janm-varsh par matbhed hai, isliye exam mein apni kitaab wala varsh likhein.'],
      ['Ramcharitmanas kis bhasha mein hai?', 'Awadhi bhasha mein. Ismein saat kaand hain aur mukhya chhand doha aur chaupai hain.'],
      ['Tulsidas ke guru kaun the?', 'Parampara ke anusaar unke guru Naraharidas (Narhari Baba) the.'],
      ['Tulsidas ne Braj bhasha mein kaun-si rachnayein likhin?', 'Vinay Patrika, Kavitavali aur Gitavali Braj bhasha mein hain.'],
    ],
  },
});

// ---------------------------------------------------------------- Surdas
const SUR = page({
  slug: 'surdas', emoji: '🪈',
  sources: [
    { url: 'https://www.britannica.com/biography/Surdas', name: 'Encyclopaedia Britannica — Surdas' },
    { url: 'https://www.britannica.com/topic/Ashtachap', name: 'Encyclopaedia Britannica — Ashtachap' },
    { url: 'https://www.encyclopedia.com/religion/dictionaries-thesauruses-pictures-and-press-releases/surdas', name: 'Encyclopedia.com — Surdas' },
  ],
  hi: {
    title: 'सूरदास का जीवन परिचय — सूरसागर, भाषा-शैली, स्थान | NextGrade',
    desc: 'सूरदास का जीवन परिचय: जन्म (1478 माना जाता है), गुरु वल्लभाचार्य, अष्टछाप, सूरसागर, ब्रज भाषा, वात्सल्य-श्रृंगार रस और परीक्षा के लिए नमूना उत्तर।',
    h1: '🪈 सूरदास का जीवन परिचय',
    lead: 'सूरदास भक्ति काल की सगुण कृष्णभक्ति शाखा के सबसे बड़े कवि हैं। बाल कृष्ण की लीलाओं और माँ यशोदा के प्रेम का जैसा वर्णन सूर ने किया, वैसा हिंदी में कहीं और नहीं मिलता।',
    card: 'कृष्णभक्ति शाखा के कवि — सूरसागर; ब्रज भाषा; वात्सल्य के सम्राट',
    facts: ['1478 ई. (माना जाता है; कुछ स्रोत 1483 ई. देते हैं)', '1583 ई., पारसौली (ब्रज) — माना जाता है (कुछ स्रोत 1563 ई. देते हैं)', 'सीही गाँव, फ़रीदाबाद (हरियाणा) — माना जाता है; कुछ विद्वान रुनकता (आगरा) मानते हैं', 'सूरसागर, सूरसारावली, साहित्य लहरी', 'ब्रज भाषा'],
    j: [
      'सूरदास के जीवन की ज़्यादातर बातें परंपरा और भक्तों की कथाओं से मिलती हैं, इसलिए तारीख़ों पर मतभेद है। स्कूल की किताबों में आम तौर पर उनका जन्म 1478 ई. और मृत्यु 1583 ई. दी जाती है; कुछ स्रोत उनका जीवन-काल 1483 से 1563 ई. बताते हैं। जन्म-स्थान के बारे में भी दो मत हैं — सीही गाँव (आज का फ़रीदाबाद, हरियाणा) या रुनकता (आगरा के पास)।',
      'सूरदास दृष्टिहीन थे। वे जन्म से दृष्टिहीन थे या बाद में हुए, इस पर भी विद्वान एकमत नहीं हैं। उनकी कविता में रंगों और दृश्यों का इतना बारीक वर्णन है कि कई लोग मानते हैं कि उन्होंने कभी दुनिया देखी होगी।',
      'युवावस्था में वे आगरा और मथुरा के बीच यमुना किनारे गऊघाट पर रहते थे और विनय के पद गाते थे। जीवन का बड़ा हिस्सा ब्रज में श्रीनाथ जी के मंदिर में कीर्तन करते बीता। ब्रज के पारसौली गाँव में उनका देहांत हुआ, ऐसा माना जाता है।',
    ],
    s: [
      'गऊघाट पर सूरदास की भेंट <b>महाप्रभु वल्लभाचार्य</b> से हुई, जो पुष्टिमार्ग के संस्थापक थे। वल्लभाचार्य ने उन्हें दीक्षा दी और दीनता भरे विनय के पदों की जगह कृष्ण की लीलाओं का गान करने को कहा। यहीं से सूर की कविता का रूप बदल गया।',
      'बाद में वल्लभाचार्य के पुत्र विट्ठलनाथ ने आठ कृष्णभक्त कवियों का एक समूह बनाया, जिसे <b>अष्टछाप</b> कहते हैं। सूरदास अष्टछाप के सबसे प्रमुख कवि थे।',
    ],
    r: [
      '<b>सूरसागर</b> — सूरदास के पदों का विशाल संग्रह; कृष्ण के बचपन, माखन-चोरी, गोपियों के प्रेम और उद्धव-गोपी संवाद ("भ्रमरगीत") के पद इसी में हैं। विद्वान मानते हैं कि इसमें बाद के कवियों के कुछ पद भी सूर के नाम से जुड़ गए।',
      '<b>सूरसारावली</b> — सूर के नाम से जुड़ी एक और रचना।',
      '<b>साहित्य लहरी</b> — दृष्टकूट (पहेली जैसे अर्थ वाले) पदों का संग्रह।',
    ],
    r2: 'परीक्षा में रचनाओं के नाम में "सूरसागर, सूरसारावली, साहित्य लहरी" लिखना पर्याप्त है।',
    b: [
      'सूरदास ने <b>ब्रज भाषा</b> में लिखा और ब्रज को साहित्य की ऊँचाई तक पहुँचाया। उनकी भाषा मधुर, कोमल और गेय है — उनके सभी पद गाने के लिए रचे गए, इसलिए उनकी शैली को <b>गीति शैली</b> या पद शैली कहते हैं।',
      'सूर को <b>वात्सल्य रस</b> का सम्राट कहा जाता है — बाल कृष्ण का घुटनों चलना, माखन चुराना, माँ से शिकायत करना, इन सबका सजीव चित्र उनके पदों में है। <b>श्रृंगार रस</b> के संयोग और वियोग, दोनों पक्ष भी उन्होंने गहराई से लिखे; भ्रमरगीत में गोपियों का विरह इसका उदाहरण है। उपमा, रूपक और उत्प्रेक्षा जैसे अलंकार उनकी कविता में सहज रूप से आते हैं।',
    ],
    st: [
      'सूरदास भक्ति काल की <b>सगुण भक्ति धारा की कृष्णभक्ति शाखा</b> के सर्वश्रेष्ठ कवि हैं। हिंदी में एक प्रसिद्ध दोहा कहा जाता है — "सूर सूर तुलसी ससी" — यानी सूर सूरज हैं और तुलसी चंद्रमा।',
      'वात्सल्य और श्रृंगार के वर्णन में उनका कोई सानी नहीं माना जाता। ब्रज भाषा को कविता की मुख्य भाषा बनाने में उनका सबसे बड़ा योगदान है।',
    ],
    e: 'महाकवि सूरदास का जन्म 1478 ई. में सीही गाँव (फ़रीदाबाद) में हुआ माना जाता है; कुछ विद्वान उनका जन्म-स्थान रुनकता (आगरा) मानते हैं। वे दृष्टिहीन थे। गऊघाट पर उनकी भेंट महाप्रभु वल्लभाचार्य से हुई, जिन्होंने उन्हें दीक्षा दी और कृष्ण-लीला गाने की प्रेरणा दी। वे अष्टछाप के प्रमुख कवि थे। <b>रचनाएँ:</b> सूरसागर, सूरसारावली, साहित्य लहरी। <b>भाषा-शैली:</b> उन्होंने मधुर ब्रज भाषा में गेय पद लिखे; वात्सल्य और श्रृंगार रस का सुंदर वर्णन किया। <b>साहित्य में स्थान:</b> सूरदास कृष्णभक्ति शाखा के सर्वश्रेष्ठ कवि और वात्सल्य रस के सम्राट हैं। 1583 ई. में पारसौली में उनका देहांत हुआ माना जाता है।',
    y: ['जन्म 1478 ई. (माना जाता है), सीही; मृत्यु 1583 ई. पारसौली (माना जाता है)', 'गुरु — वल्लभाचार्य; अष्टछाप के प्रमुख कवि', 'रचनाएँ — सूरसागर, सूरसारावली, साहित्य लहरी', 'भाषा — ब्रज; शैली — गीति (पद) शैली', 'वात्सल्य रस के सम्राट'],
    faq: [
      ['सूरदास के गुरु कौन थे?', 'महाप्रभु वल्लभाचार्य, जो पुष्टिमार्ग के संस्थापक थे। उन्होंने सूरदास को गऊघाट पर दीक्षा दी।'],
      ['अष्टछाप क्या है?', 'वल्लभाचार्य के पुत्र विट्ठलनाथ द्वारा बनाया गया आठ कृष्णभक्त कवियों का समूह। सूरदास इसके सबसे प्रमुख कवि थे।'],
      ['सूरदास को वात्सल्य रस का सम्राट क्यों कहते हैं?', 'क्योंकि बाल कृष्ण की लीलाओं और माँ यशोदा के प्रेम का जितना सजीव और भावपूर्ण वर्णन सूर ने किया, उतना हिंदी में किसी और कवि ने नहीं किया।'],
      ['सूरदास की भाषा कौन-सी है?', 'ब्रज भाषा। उनके सभी पद गाने के लिए लिखे गए हैं, इसलिए उनकी शैली गीति शैली कहलाती है।'],
    ],
  },
  en: {
    title: 'Surdas Biography (Jeevan Parichay) — Sursagar, Style | NextGrade',
    desc: 'Life of Surdas: birth (believed 1478), guru Vallabhacharya, the Ashtachap, Sursagar, Braj Bhasha, vatsalya and shringar ras, and a model exam answer.',
    h1: '🪈 Surdas — Jeevan Parichay',
    lead: 'Surdas is the greatest poet of the Krishna-bhakti branch of the Bhakti period. No one in Hindi has described the child Krishna’s play and mother Yashoda’s love the way Sur did.',
    card: 'Poet of Krishna-bhakti — Sursagar; Braj Bhasha; master of vatsalya',
    facts: ['1478 CE (believed; some sources give 1483 CE)', '1583 CE, Parsauli (Braj) — believed (some sources give 1563 CE)', 'Sihi village, Faridabad (Haryana) — believed; some scholars say Runkata (Agra)', 'Sursagar, Sursaravali, Sahitya Lahari', 'Braj Bhasha'],
    j: [
      'Most of what we know about Surdas comes from tradition and devotional stories, so dates are disputed. School books usually give his birth as 1478 CE and death as 1583 CE; some sources give his lifespan as 1483 to 1563 CE. There are two views on his birthplace too — Sihi village (today’s Faridabad, Haryana) or Runkata (near Agra).',
      'Surdas was blind. Whether he was blind from birth or lost his sight later is also debated. His poems describe colours and scenes so finely that many believe he must have seen the world at some time.',
      'As a young man he lived at Gaughat on the Yamuna between Agra and Mathura and sang songs of humble prayer (vinay). He spent most of his life singing kirtan at the Shrinathji temple in Braj. He is believed to have died in Parsauli village in Braj.',
    ],
    s: [
      'At Gaughat, Surdas met <b>Mahaprabhu Vallabhacharya</b>, founder of the Pushtimarg. Vallabhacharya initiated him and asked him to sing of Krishna’s leelas instead of only humble prayers. This changed the shape of Sur’s poetry.',
      'Later, Vallabhacharya’s son Vitthalnath formed a group of eight Krishna-devotee poets called the <b>Ashtachap</b>. Surdas was its most important poet.',
    ],
    r: [
      '<b>Sursagar</b> ("Ocean of Sur") — a huge collection of his songs: Krishna’s childhood, butter-stealing, the gopis’ love, and the Uddhav–gopi dialogue (Bhramargeet). Scholars believe some songs by later poets also came to be added under Sur’s name.',
      '<b>Sursaravali</b> — another work linked with Sur’s name.',
      '<b>Sahitya Lahari</b> — a collection of drishtkoot (riddle-like) verses.',
    ],
    r2: 'In the exam, writing "Sursagar, Sursaravali, Sahitya Lahari" for his works is enough.',
    b: [
      'Surdas wrote in <b>Braj Bhasha</b> and raised it to the height of literature. His language is sweet, soft and musical — all his pads were made to be sung, so his style is called the <b>geeti (lyrical) style</b> or pad style.',
      'Sur is called the master of <b>vatsalya ras</b> (parental love) — little Krishna crawling, stealing butter and complaining to his mother all come alive in his songs. He also wrote both sides of <b>shringar ras</b>, union and separation; the gopis’ longing in the Bhramargeet is an example. Figures of speech like upama, rupak and utpreksha come naturally in his verse.',
    ],
    st: [
      'Surdas is the finest poet of the <b>Krishna-bhakti branch of the sagun stream</b> of the Bhakti period. A famous Hindi saying goes "Sur sur Tulsi sasi" — Sur is the sun and Tulsi the moon.',
      'He is considered unmatched in describing parental love and romantic love. His biggest contribution is making Braj Bhasha the main language of poetry.',
    ],
    e: 'The great poet Surdas is believed to have been born in 1478 CE in Sihi village (Faridabad); some scholars name Runkata (Agra) as his birthplace. He was blind. At Gaughat he met Mahaprabhu Vallabhacharya, who initiated him and inspired him to sing of Krishna’s leelas. He was the leading poet of the Ashtachap. <b>Works:</b> Sursagar, Sursaravali, Sahitya Lahari. <b>Language and style:</b> he wrote songs in sweet Braj Bhasha and described vatsalya and shringar ras beautifully. <b>Place in literature:</b> Surdas is the greatest poet of the Krishna-bhakti branch and the master of vatsalya ras. He is believed to have died at Parsauli in 1583 CE.',
    y: ['Born 1478 CE (believed), Sihi; died 1583 CE at Parsauli (believed)', 'Guru — Vallabhacharya; leading poet of the Ashtachap', 'Works — Sursagar, Sursaravali, Sahitya Lahari', 'Language — Braj; style — geeti (pad) style', 'Master of vatsalya ras'],
    faq: [
      ['Who was the guru of Surdas?', 'Mahaprabhu Vallabhacharya, founder of the Pushtimarg. He initiated Surdas at Gaughat.'],
      ['What is the Ashtachap?', 'A group of eight Krishna-devotee poets formed by Vallabhacharya’s son Vitthalnath. Surdas was its leading poet.'],
      ['Why is Surdas called the master of vatsalya ras?', 'Because no other Hindi poet has described the child Krishna’s play and mother Yashoda’s love as vividly and tenderly as Sur.'],
      ['Which language did Surdas write in?', 'Braj Bhasha. All his pads were written to be sung, so his style is called the geeti style.'],
    ],
  },
  hinglish: {
    title: 'Surdas ka Jeevan Parichay — Sursagar, Bhasha-Shaili, Sthan | NextGrade',
    desc: 'Surdas ka jeevan parichay: janm (1478 maana jaata hai), guru Vallabhacharya, Ashtachap, Sursagar, Braj bhasha, vatsalya-shringar ras aur exam ka namoona uttar.',
    h1: '🪈 Surdas ka Jeevan Parichay',
    lead: 'Surdas bhakti kaal ki sagun Krishnabhakti shaakha ke sabse bade kavi hain. Baal Krishna ki leelaon aur maa Yashoda ke prem ka jaisa varnan Sur ne kiya, waisa Hindi mein kahin aur nahi milta.',
    card: 'Krishnabhakti shaakha ke kavi — Sursagar; Braj bhasha; vatsalya ke samraat',
    facts: ['1478 ee. (maana jaata hai; kuch srot 1483 ee. dete hain)', '1583 ee., Parsauli (Braj) — maana jaata hai (kuch srot 1563 ee. dete hain)', 'Sihi gaon, Faridabad (Haryana) — maana jaata hai; kuch vidwan Runkata (Agra) maante hain', 'Sursagar, Sursaravali, Sahitya Lahari', 'Braj bhasha'],
    j: [
      'Surdas ke jeevan ki zyaadatar baatein parampara aur bhakton ki kathaon se milti hain, isliye tareekhon par matbhed hai. School ki kitaabon mein aam taur par unka janm 1478 ee. aur mrityu 1583 ee. di jaati hai; kuch srot unka jeevan-kaal 1483 se 1563 ee. batate hain. Janm-sthan ke baare mein bhi do mat hain — Sihi gaon (aaj ka Faridabad, Haryana) ya Runkata (Agra ke paas).',
      'Surdas drishtiheen the. Woh janm se drishtiheen the ya baad mein hue, is par bhi vidwan ekmat nahi hain. Unki kavita mein rangon aur drishyon ka itna bareek varnan hai ki kai log maante hain ki unhone kabhi duniya dekhi hogi.',
      'Yuvavastha mein woh Agra aur Mathura ke beech Yamuna kinaare Gaughat par rehte the aur vinay ke pad gaate the. Jeevan ka bada hissa Braj mein Shrinath ji ke mandir mein kirtan karte beeta. Braj ke Parsauli gaon mein unka dehaant hua, aisa maana jaata hai.',
    ],
    s: [
      'Gaughat par Surdas ki bhent <b>Mahaprabhu Vallabhacharya</b> se hui, jo Pushtimarg ke sansthaapak the. Vallabhacharya ne unhe deeksha di aur deenta bhare vinay ke padon ki jagah Krishna ki leelaon ka gaan karne ko kaha. Yahin se Sur ki kavita ka roop badal gaya.',
      'Baad mein Vallabhacharya ke putra Vitthalnath ne aath Krishnabhakt kaviyon ka ek samooh banaya, jise <b>Ashtachap</b> kehte hain. Surdas Ashtachap ke sabse pramukh kavi the.',
    ],
    r: [
      '<b>Sursagar</b> — Surdas ke padon ka vishaal sangrah; Krishna ke bachpan, maakhan-chori, gopiyon ke prem aur Uddhav-gopi samvaad ("Bhramargeet") ke pad isi mein hain. Vidwan maante hain ki ismein baad ke kaviyon ke kuch pad bhi Sur ke naam se jud gaye.',
      '<b>Sursaravali</b> — Sur ke naam se judi ek aur rachna.',
      '<b>Sahitya Lahari</b> — drishtkoot (paheli jaise arth wale) padon ka sangrah.',
    ],
    r2: 'Exam mein rachnaon ke naam mein "Sursagar, Sursaravali, Sahitya Lahari" likhna kaafi hai.',
    b: [
      'Surdas ne <b>Braj bhasha</b> mein likha aur Braj ko sahitya ki oonchaai tak pahunchaya. Unki bhasha madhur, komal aur geya hai — unke sabhi pad gaane ke liye rache gaye, isliye unki shaili ko <b>geeti shaili</b> ya pad shaili kehte hain.',
      'Sur ko <b>vatsalya ras</b> ka samraat kaha jaata hai — baal Krishna ka ghutnon chalna, maakhan churana, maa se shikayat karna, in sabka sajeev chitra unke padon mein hai. <b>Shringar ras</b> ke sanyog aur viyog, dono paksh bhi unhone gehraai se likhe; Bhramargeet mein gopiyon ka virah iska udaaharan hai. Upma, roopak aur utpreksha jaise alankaar unki kavita mein sahaj roop se aate hain.',
    ],
    st: [
      'Surdas bhakti kaal ki <b>sagun bhakti dhaara ki Krishnabhakti shaakha</b> ke sarvashreshth kavi hain. Hindi mein ek prasiddh doha kaha jaata hai — "Sur sur Tulsi sasi" — yaani Sur sooraj hain aur Tulsi chandrama.',
      'Vatsalya aur shringar ke varnan mein unka koi saani nahi maana jaata. Braj bhasha ko kavita ki mukhya bhasha banane mein unka sabse bada yogdaan hai.',
    ],
    e: 'Mahakavi Surdas ka janm 1478 ee. mein Sihi gaon (Faridabad) mein hua maana jaata hai; kuch vidwan unka janm-sthan Runkata (Agra) maante hain. Woh drishtiheen the. Gaughat par unki bhent Mahaprabhu Vallabhacharya se hui, jinhone unhe deeksha di aur Krishna-leela gaane ki prerna di. Woh Ashtachap ke pramukh kavi the. <b>Rachnayein:</b> Sursagar, Sursaravali, Sahitya Lahari. <b>Bhasha-shaili:</b> unhone madhur Braj bhasha mein geya pad likhe; vatsalya aur shringar ras ka sundar varnan kiya. <b>Sahitya mein sthan:</b> Surdas Krishnabhakti shaakha ke sarvashreshth kavi aur vatsalya ras ke samraat hain. 1583 ee. mein Parsauli mein unka dehaant hua maana jaata hai.',
    y: ['Janm 1478 ee. (maana jaata hai), Sihi; mrityu 1583 ee. Parsauli (maana jaata hai)', 'Guru — Vallabhacharya; Ashtachap ke pramukh kavi', 'Rachnayein — Sursagar, Sursaravali, Sahitya Lahari', 'Bhasha — Braj; shaili — geeti (pad) shaili', 'Vatsalya ras ke samraat'],
    faq: [
      ['Surdas ke guru kaun the?', 'Mahaprabhu Vallabhacharya, jo Pushtimarg ke sansthaapak the. Unhone Surdas ko Gaughat par deeksha di.'],
      ['Ashtachap kya hai?', 'Vallabhacharya ke putra Vitthalnath dwara banaya gaya aath Krishnabhakt kaviyon ka samooh. Surdas iske sabse pramukh kavi the.'],
      ['Surdas ko vatsalya ras ka samraat kyun kehte hain?', 'Kyunki baal Krishna ki leelaon aur maa Yashoda ke prem ka jitna sajeev aur bhaavpoorn varnan Sur ne kiya, utna Hindi mein kisi aur kavi ne nahi kiya.'],
      ['Surdas ki bhasha kaun-si hai?', 'Braj bhasha. Unke sabhi pad gaane ke liye likhe gaye hain, isliye unki shaili geeti shaili kehlaati hai.'],
    ],
  },
});

// ---------------------------------------------------------------- Munshi Premchand
const PREM = page({
  slug: 'munshi-premchand', emoji: '✍️',
  sources: [
    { url: 'https://www.britannica.com/biography/Premchand', name: 'Encyclopaedia Britannica — Premchand' },
    { url: 'https://www.encyclopedia.com/arts/encyclopedias-almanacs-transcripts-and-maps/premcand', name: 'Encyclopedia.com — Premchand' },
    { url: 'https://newindiasamachar.pib.gov.in/WriteReadData/flipbook/2024/Jul/2nd/English/files/basic-html/page8.html', name: 'New India Samachar (PIB), July 2024 — Premchand' },
    { url: 'https://www.rekhta.org/authors/premchand/profile', name: 'Rekhta — Premchand profile' },
  ],
  hi: {
    title: 'मुंशी प्रेमचंद का जीवन परिचय — रचनाएँ, भाषा-शैली, स्थान | NextGrade',
    desc: 'मुंशी प्रेमचंद का जीवन परिचय: जन्म 31 जुलाई 1880 लमही, असली नाम धनपत राय, गोदान, गबन, निर्मला, मानसरोवर, भाषा-शैली और परीक्षा के लिए नमूना उत्तर।',
    h1: '✍️ मुंशी प्रेमचंद का जीवन परिचय',
    lead: 'मुंशी प्रेमचंद हिंदी और उर्दू के सबसे बड़े कथाकार हैं। उन्होंने किसानों, मज़दूरों, स्त्रियों और ग़रीबों के जीवन को कहानी और उपन्यास का केंद्र बनाया। उन्हें "उपन्यास सम्राट" कहा जाता है।',
    card: 'उपन्यास सम्राट — गोदान, गबन, निर्मला, मानसरोवर; सरल हिंदुस्तानी',
    facts: ['31 जुलाई 1880', '8 अक्टूबर 1936, वाराणसी', 'लमही गाँव, वाराणसी के पास (उत्तर प्रदेश)', 'गोदान, गबन, निर्मला, सेवासदन, कर्मभूमि, रंगभूमि; कहानी-संग्रह मानसरोवर', 'हिंदी और उर्दू — सरल, बोलचाल की हिंदुस्तानी'],
    j: [
      'प्रेमचंद का जन्म 31 जुलाई 1880 को वाराणसी के पास लमही गाँव में हुआ। उनका असली नाम <b>धनपत राय श्रीवास्तव</b> था। पिता अजायब राय डाकख़ाने में क्लर्क थे और माता का नाम आनंदी देवी था। बचपन में ही माँ का देहांत हो गया और कुछ साल बाद पिता का भी, इसलिए उनका बचपन आर्थिक तंगी में बीता।',
      'उन्होंने पहले उर्दू में <b>नवाब राय</b> नाम से लिखा। 1908 में उनका कहानी-संग्रह "सोज़-ए-वतन" छपा, जिसमें देशप्रेम की कहानियाँ थीं। अंग्रेज़ सरकार ने इसे देशद्रोही मानकर ज़ब्त कर लिया और प्रतियाँ जलवा दीं। इसके बाद उन्होंने "प्रेमचंद" नाम से लिखना शुरू किया।',
      'वे सरकारी स्कूल में अध्यापक और फिर स्कूलों के डिप्टी इंस्पेक्टर रहे। 1921 में गांधीजी के असहयोग आंदोलन के समय उन्होंने सरकारी नौकरी छोड़ दी। बाद में उन्होंने "हंस" पत्रिका निकाली। 8 अक्टूबर 1936 को वाराणसी में उनका देहांत हुआ।',
    ],
    s: [
      'प्रेमचंद की शुरुआती पढ़ाई गाँव के मदरसे में उर्दू और फ़ारसी में हुई — इसी से उनकी उर्दू इतनी पक्की थी। ग़रीबी के बीच ट्यूशन पढ़ाकर उन्होंने पढ़ाई जारी रखी और मैट्रिक पास किया।',
      'नौकरी करते हुए उन्होंने आगे पढ़ाई की और बी.ए. किया। उनका कोई साहित्यिक गुरु नहीं था; गाँव का जीवन, किसानों की परेशानियाँ और अपने संघर्ष ही उनकी सबसे बड़ी पाठशाला थे।',
    ],
    r: [
      '<b>उपन्यास:</b> गोदान (उनका अंतिम पूरा उपन्यास, 1936), गबन, निर्मला, सेवासदन, प्रेमाश्रम, रंगभूमि, कर्मभूमि। "मंगलसूत्र" अधूरा रह गया।',
      '<b>कहानी-संग्रह:</b> उनकी लगभग 300 कहानियाँ "मानसरोवर" के आठ भागों में संकलित हैं।',
      '<b>प्रसिद्ध कहानियाँ:</b> ईदगाह, पूस की रात, कफ़न, पंच परमेश्वर, नमक का दारोगा, बड़े घर की बेटी, दो बैलों की कथा, बूढ़ी काकी।',
      '<b>पत्रिका:</b> हंस (संपादन); "जागरण" पत्र भी निकाला।',
    ],
    r2: 'हमारी साइट पर <a href="/kahani/idgah/">ईदगाह</a> और <a href="/kahani/do-bailon-ki-katha/">दो बैलों की कथा</a> बच्चों के लिए अपने शब्दों में छोटे रूप में हैं।',
    b: [
      'प्रेमचंद की भाषा <b>सरल, सहज और बोलचाल की हिंदुस्तानी</b> है, जिसमें हिंदी और उर्दू दोनों के शब्द घुले-मिले हैं। मुहावरे और कहावतें उनकी भाषा को जीवंत बनाते हैं। पात्र जैसे होते हैं, वैसी ही बोली बोलते हैं — किसान किसान की तरह, ज़मींदार ज़मींदार की तरह।',
      'उनकी शैली <b>वर्णनात्मक</b> और <b>यथार्थवादी</b> है। वे जीवन को बिना सजाए, जैसा है वैसा दिखाते हैं, पर उसमें करुणा और आदर्श की झलक भी रहती है — इसलिए उन्हें "आदर्शोन्मुख यथार्थवादी" कहा जाता है। संवाद छोटे और असरदार होते हैं, और कहानियों का अंत अक्सर मन को छू जाता है।',
    ],
    st: [
      'प्रेमचंद को <b>"उपन्यास सम्राट"</b> और <b>"कथा सम्राट"</b> कहा जाता है। उन्होंने हिंदी कहानी को राजा-रानी और जादू की कथाओं से निकालकर आम आदमी के जीवन तक पहुँचाया।',
      'हिंदी कथा-साहित्य के इतिहास में 1918 से 1936 तक के समय को "प्रेमचंद युग" कहा जाता है। गोदान को भारतीय किसान के जीवन का महाकाव्य माना जाता है।',
    ],
    e: 'मुंशी प्रेमचंद का जन्म 31 जुलाई 1880 को वाराणसी के पास लमही गाँव में हुआ। उनका असली नाम धनपत राय श्रीवास्तव था। पिता अजायब राय डाकख़ाने में क्लर्क थे। उन्होंने बी.ए. तक पढ़ाई की और अध्यापक तथा डिप्टी इंस्पेक्टर रहे; 1921 में असहयोग आंदोलन के समय नौकरी छोड़ दी। पहले वे नवाब राय नाम से उर्दू में लिखते थे। <b>रचनाएँ:</b> उपन्यास — गोदान, गबन, निर्मला, सेवासदन, कर्मभूमि; कहानी-संग्रह — मानसरोवर (आठ भाग)। <b>भाषा-शैली:</b> सरल, मुहावरेदार हिंदुस्तानी; शैली वर्णनात्मक और यथार्थवादी। <b>साहित्य में स्थान:</b> वे हिंदी के "उपन्यास सम्राट" हैं। 8 अक्टूबर 1936 को उनका देहांत हुआ।',
    y: ['जन्म 31 जुलाई 1880, लमही; मृत्यु 8 अक्टूबर 1936, वाराणसी', 'असली नाम धनपत राय श्रीवास्तव; पहला उपनाम नवाब राय', 'सोज़-ए-वतन (1908) अंग्रेज़ों ने ज़ब्त किया', 'गोदान — अंतिम पूरा उपन्यास; मानसरोवर — आठ भाग', '"उपन्यास सम्राट"; पत्रिका — हंस'],
    faq: [
      ['प्रेमचंद का असली नाम क्या था?', 'धनपत राय श्रीवास्तव। उन्होंने पहले "नवाब राय" नाम से उर्दू में लिखा और बाद में "प्रेमचंद" नाम अपनाया।'],
      ['प्रेमचंद को उपन्यास सम्राट क्यों कहते हैं?', 'क्योंकि उन्होंने हिंदी उपन्यास को आम आदमी, किसान और समाज की असली समस्याओं से जोड़ा। गोदान, गबन, निर्मला जैसे उपन्यास आज भी हिंदी के सबसे बड़े उपन्यासों में गिने जाते हैं।'],
      ['प्रेमचंद का अंतिम उपन्यास कौन-सा है?', 'गोदान (1936) उनका अंतिम पूरा उपन्यास है। "मंगलसूत्र" अधूरा रह गया था।'],
      ['मानसरोवर क्या है?', 'प्रेमचंद की कहानियों का संग्रह, जो आठ भागों में छपा है। इसमें उनकी लगभग 300 कहानियाँ हैं।'],
    ],
  },
  en: {
    title: 'Premchand Biography (Jeevan Parichay) — Works, Style | NextGrade',
    desc: 'Life of Munshi Premchand: born 31 July 1880 at Lamhi, real name Dhanpat Rai; Godaan, Gaban, Nirmala, Mansarovar; language, style and a model exam answer.',
    h1: '✍️ Munshi Premchand — Jeevan Parichay',
    lead: 'Munshi Premchand is the greatest story-writer of Hindi and Urdu. He put the lives of farmers, workers, women and the poor at the centre of his stories and novels. He is called the "Upanyas Samrat" (emperor of the novel).',
    card: 'Emperor of the Hindi novel — Godaan, Gaban, Nirmala, Mansarovar',
    facts: ['31 July 1880', '8 October 1936, Varanasi', 'Lamhi village near Varanasi (Uttar Pradesh)', 'Godaan, Gaban, Nirmala, Sevasadan, Karmabhoomi, Rangbhoomi; story collection Mansarovar', 'Hindi and Urdu — simple, spoken Hindustani'],
    j: [
      'Premchand was born on 31 July 1880 in Lamhi village near Varanasi. His real name was <b>Dhanpat Rai Srivastava</b>. His father, Ajayab Rai, was a clerk in the post office and his mother was Anandi Devi. He lost his mother as a child and his father a few years later, so he grew up in money trouble.',
      'He first wrote in Urdu under the name <b>Nawab Rai</b>. In 1908 his story collection "Soz-e-Watan", full of patriotic stories, came out. The British government called it seditious, seized it and had copies burnt. After that he began writing as "Premchand".',
      'He worked as a government school teacher and then as a deputy inspector of schools. In 1921, during Gandhiji’s Non-Cooperation Movement, he left his government job. Later he brought out the magazine "Hans". He died in Varanasi on 8 October 1936.',
    ],
    s: [
      'Premchand’s early schooling was in Urdu and Persian at a village madrasa — which is why his Urdu was so strong. Amid poverty he kept studying by giving tuition and passed his matriculation.',
      'While working he continued his studies and completed his BA. He had no literary guru; village life, the troubles of farmers and his own struggles were his biggest school.',
    ],
    r: [
      '<b>Novels:</b> Godaan (his last completed novel, 1936), Gaban, Nirmala, Sevasadan, Premashram, Rangbhoomi, Karmabhoomi. "Mangalsutra" remained unfinished.',
      '<b>Story collection:</b> about 300 of his stories are collected in the eight volumes of "Mansarovar".',
      '<b>Famous stories:</b> Idgah, Poos ki Raat, Kafan, Panch Parmeshwar, Namak ka Daroga, Bade Ghar ki Beti, Do Bailon ki Katha, Boodhi Kaki.',
      '<b>Magazine:</b> Hans (editor); he also ran the paper "Jagran".',
    ],
    r2: 'Short retellings for children of <a href="/en/kahani/idgah/">Idgah</a> and <a href="/en/kahani/do-bailon-ki-katha/">Do Bailon ki Katha</a> are on our site, in our own words.',
    b: [
      'Premchand’s language is <b>simple, natural, spoken Hindustani</b>, a blend of Hindi and Urdu words. Idioms and proverbs make it lively. His characters speak as they really would — a farmer like a farmer, a landlord like a landlord.',
      'His style is <b>descriptive</b> and <b>realistic</b>. He shows life as it is, without decoration, but with a touch of compassion and ideals — so he is called an "idealistic realist" (adarshonmukh yatharthvadi). His dialogues are short and strong, and his stories often end in a way that stays with the reader.',
    ],
    st: [
      'Premchand is called the <b>"Upanyas Samrat"</b> (emperor of the novel) and <b>"Katha Samrat"</b>. He took the Hindi story away from tales of kings, queens and magic and brought it to the life of the common person.',
      'In the history of Hindi fiction, the years 1918 to 1936 are called the "Premchand era". Godaan is considered the epic of the Indian farmer’s life.',
    ],
    e: 'Munshi Premchand was born on 31 July 1880 in Lamhi village near Varanasi. His real name was Dhanpat Rai Srivastava; his father Ajayab Rai was a post-office clerk. He studied up to BA and worked as a teacher and deputy inspector of schools; he left the job in 1921 during the Non-Cooperation Movement. He first wrote in Urdu as Nawab Rai. <b>Works:</b> novels — Godaan, Gaban, Nirmala, Sevasadan, Karmabhoomi; story collection — Mansarovar (eight volumes). <b>Language and style:</b> simple, idiomatic Hindustani; descriptive and realistic style. <b>Place in literature:</b> he is the "Upanyas Samrat" of Hindi. He died on 8 October 1936.',
    y: ['Born 31 July 1880, Lamhi; died 8 October 1936, Varanasi', 'Real name Dhanpat Rai Srivastava; first pen name Nawab Rai', 'Soz-e-Watan (1908) seized by the British', 'Godaan — last completed novel; Mansarovar — eight volumes', '"Upanyas Samrat"; magazine — Hans'],
    faq: [
      ['What was Premchand’s real name?', 'Dhanpat Rai Srivastava. He first wrote in Urdu as "Nawab Rai" and later took the name "Premchand".'],
      ['Why is Premchand called Upanyas Samrat?', 'Because he connected the Hindi novel with the real problems of common people, farmers and society. Novels like Godaan, Gaban and Nirmala are still counted among the greatest in Hindi.'],
      ['Which is Premchand’s last novel?', 'Godaan (1936) is his last completed novel. "Mangalsutra" was left unfinished.'],
      ['What is Mansarovar?', 'A collection of Premchand’s stories published in eight volumes, with about 300 stories.'],
    ],
  },
  hinglish: {
    title: 'Munshi Premchand ka Jeevan Parichay — Rachnayein, Shaili | NextGrade',
    desc: 'Munshi Premchand ka jeevan parichay: janm 31 July 1880 Lamhi, asli naam Dhanpat Rai; Godaan, Gaban, Nirmala, Mansarovar aur exam ka namoona uttar.',
    h1: '✍️ Munshi Premchand ka Jeevan Parichay',
    lead: 'Munshi Premchand Hindi aur Urdu ke sabse bade kathakaar hain. Unhone kisaanon, mazdooron, striyon aur gareebon ke jeevan ko kahani aur upanyas ka kendra banaya. Unhe "Upanyas Samrat" kaha jaata hai.',
    card: 'Upanyas samraat — Godaan, Gaban, Nirmala, Mansarovar; saral Hindustani',
    facts: ['31 July 1880', '8 October 1936, Varanasi', 'Lamhi gaon, Varanasi ke paas (Uttar Pradesh)', 'Godaan, Gaban, Nirmala, Sevasadan, Karmabhoomi, Rangbhoomi; kahani-sangrah Mansarovar', 'Hindi aur Urdu — saral, bolchaal ki Hindustani'],
    j: [
      'Premchand ka janm 31 July 1880 ko Varanasi ke paas Lamhi gaon mein hua. Unka asli naam <b>Dhanpat Rai Srivastava</b> tha. Pita Ajayab Rai daakkhaane mein clerk the aur mata ka naam Anandi Devi tha. Bachpan mein hi maa ka dehaant ho gaya aur kuch saal baad pita ka bhi, isliye unka bachpan aarthik tangi mein beeta.',
      'Unhone pehle Urdu mein <b>Nawab Rai</b> naam se likha. 1908 mein unka kahani-sangrah "Soz-e-Watan" chhapa, jismein deshprem ki kahaniyan thin. Angrez sarkar ne ise deshdrohi maankar zabt kar liya aur pratiyan jalwa deen. Iske baad unhone "Premchand" naam se likhna shuru kiya.',
      'Woh sarkari school mein adhyapak aur phir schoolon ke deputy inspector rahe. 1921 mein Gandhiji ke Asahyog Andolan ke samay unhone sarkari naukri chhod di. Baad mein unhone "Hans" patrika nikaali. 8 October 1936 ko Varanasi mein unka dehaant hua.',
    ],
    s: [
      'Premchand ki shuruaati padhai gaon ke madarse mein Urdu aur Farsi mein hui — isi se unki Urdu itni pakki thi. Gareebi ke beech tuition padhakar unhone padhai jaari rakhi aur matric paas kiya.',
      'Naukri karte hue unhone aage padhai ki aur BA kiya. Unka koi sahityik guru nahi tha; gaon ka jeevan, kisaanon ki pareshaniyan aur apne sangharsh hi unki sabse badi paathshaala the.',
    ],
    r: [
      '<b>Upanyas:</b> Godaan (unka antim poora upanyas, 1936), Gaban, Nirmala, Sevasadan, Premashram, Rangbhoomi, Karmabhoomi. "Mangalsutra" adhoora reh gaya.',
      '<b>Kahani-sangrah:</b> unki lagbhag 300 kahaniyan "Mansarovar" ke aath bhaagon mein sankalit hain.',
      '<b>Prasiddh kahaniyan:</b> Idgah, Poos ki Raat, Kafan, Panch Parmeshwar, Namak ka Daroga, Bade Ghar ki Beti, Do Bailon ki Katha, Boodhi Kaki.',
      '<b>Patrika:</b> Hans (sampadan); "Jagran" patra bhi nikaala.',
    ],
    r2: 'Hamari site par <a href="/hinglish/kahani/idgah/">Idgah</a> aur <a href="/hinglish/kahani/do-bailon-ki-katha/">Do Bailon ki Katha</a> bachchon ke liye apne shabdon mein chhote roop mein hain.',
    b: [
      'Premchand ki bhasha <b>saral, sahaj aur bolchaal ki Hindustani</b> hai, jismein Hindi aur Urdu dono ke shabd ghule-mile hain. Muhavare aur kahaavatein unki bhasha ko jeevant banate hain. Paatra jaise hote hain, waisi hi boli bolte hain — kisaan kisaan ki tarah, zameendaar zameendaar ki tarah.',
      'Unki shaili <b>varnanatmak</b> aur <b>yathaarthvaadi</b> hai. Woh jeevan ko bina sajaaye, jaisa hai waisa dikhate hain, par usmein karuna aur aadarsh ki jhalak bhi rehti hai — isliye unhe "aadarshonmukh yathaarthvaadi" kaha jaata hai. Samvaad chhote aur asardaar hote hain, aur kahaniyon ka ant aksar mann ko chhoo jaata hai.',
    ],
    st: [
      'Premchand ko <b>"Upanyas Samrat"</b> aur <b>"Katha Samrat"</b> kaha jaata hai. Unhone Hindi kahani ko raja-rani aur jaadu ki kathaon se nikaalkar aam aadmi ke jeevan tak pahunchaya.',
      'Hindi katha-sahitya ke itihaas mein 1918 se 1936 tak ke samay ko "Premchand yug" kaha jaata hai. Godaan ko Bharatiya kisaan ke jeevan ka mahakavya maana jaata hai.',
    ],
    e: 'Munshi Premchand ka janm 31 July 1880 ko Varanasi ke paas Lamhi gaon mein hua. Unka asli naam Dhanpat Rai Srivastava tha. Pita Ajayab Rai daakkhaane mein clerk the. Unhone BA tak padhai ki aur adhyapak tatha deputy inspector rahe; 1921 mein Asahyog Andolan ke samay naukri chhod di. Pehle woh Nawab Rai naam se Urdu mein likhte the. <b>Rachnayein:</b> upanyas — Godaan, Gaban, Nirmala, Sevasadan, Karmabhoomi; kahani-sangrah — Mansarovar (aath bhaag). <b>Bhasha-shaili:</b> saral, muhavredaar Hindustani; shaili varnanatmak aur yathaarthvaadi. <b>Sahitya mein sthan:</b> woh Hindi ke "Upanyas Samrat" hain. 8 October 1936 ko unka dehaant hua.',
    y: ['Janm 31 July 1880, Lamhi; mrityu 8 October 1936, Varanasi', 'Asli naam Dhanpat Rai Srivastava; pehla upnaam Nawab Rai', 'Soz-e-Watan (1908) angrezon ne zabt kiya', 'Godaan — antim poora upanyas; Mansarovar — aath bhaag', '"Upanyas Samrat"; patrika — Hans'],
    faq: [
      ['Premchand ka asli naam kya tha?', 'Dhanpat Rai Srivastava. Unhone pehle "Nawab Rai" naam se Urdu mein likha aur baad mein "Premchand" naam apnaaya.'],
      ['Premchand ko Upanyas Samrat kyun kehte hain?', 'Kyunki unhone Hindi upanyas ko aam aadmi, kisaan aur samaaj ki asli samasyaon se joda. Godaan, Gaban, Nirmala jaise upanyas aaj bhi Hindi ke sabse bade upanyason mein gine jaate hain.'],
      ['Premchand ka antim upanyas kaun-sa hai?', 'Godaan (1936) unka antim poora upanyas hai. "Mangalsutra" adhoora reh gaya tha.'],
      ['Mansarovar kya hai?', 'Premchand ki kahaniyon ka sangrah, jo aath bhaagon mein chhapa hai. Ismein unki lagbhag 300 kahaniyan hain.'],
    ],
  },
});

// ---------------------------------------------------------------- Mahadevi Verma
const MAHADEVI = page({
  slug: 'mahadevi-verma', emoji: '🪔',
  sources: [
    { url: 'https://www.britannica.com/biography/Mahadevi-Varma', name: 'Encyclopaedia Britannica — Mahadevi Varma' },
    { url: 'https://sahitya-akademi.gov.in/fellows/sahitya_akademi_fellowship.jsp', name: 'Sahitya Akademi — list of Fellows' },
    { url: 'https://jnanpith.net/laureates', name: 'Bharatiya Jnanpith — list of laureates' },
    { url: 'https://www.padmaawards.gov.in/', name: 'Padma Awards — Government of India' },
  ],
  hi: {
    title: 'महादेवी वर्मा का जीवन परिचय — रचनाएँ, भाषा-शैली, पुरस्कार | NextGrade',
    desc: 'महादेवी वर्मा का जीवन परिचय: जन्म 26 मार्च 1907 फ़र्रुख़ाबाद, छायावाद, नीहार, रश्मि, यामा (ज्ञानपीठ 1982), भाषा-शैली और परीक्षा के लिए नमूना उत्तर।',
    h1: '🪔 महादेवी वर्मा का जीवन परिचय',
    lead: 'महादेवी वर्मा छायावाद के चार प्रमुख कवियों में से एक हैं। उनकी कविता में वेदना, करुणा और रहस्य की गहरी झलक है, इसलिए उन्हें "आधुनिक युग की मीरा" कहा जाता है। वे एक बड़ी गद्य-लेखिका और शिक्षाविद् भी थीं।',
    card: 'छायावाद की कवयित्री — नीहार, रश्मि, यामा; "आधुनिक मीरा"',
    facts: ['26 मार्च 1907', '11 सितंबर 1987, प्रयागराज (इलाहाबाद)', 'फ़र्रुख़ाबाद (उत्तर प्रदेश)', 'नीहार, रश्मि, नीरजा, सांध्यगीत, दीपशिखा, यामा; गद्य — अतीत के चलचित्र, स्मृति की रेखाएँ, श्रृंखला की कड़ियाँ', 'खड़ी बोली हिंदी (संस्कृतनिष्ठ)'],
    j: [
      'महादेवी वर्मा का जन्म 26 मार्च 1907 को उत्तर प्रदेश के फ़र्रुख़ाबाद में हुआ। उनके पिता गोविंद प्रसाद वर्मा एक कॉलेज में प्राध्यापक थे और माता हेमरानी देवी धार्मिक स्वभाव की थीं। माँ से उन्हें भक्ति के पद और संस्कार मिले।',
      'बहुत छोटी उम्र में उनका विवाह कर दिया गया था, पर उन्होंने अपना जीवन पढ़ाई, लेखन और समाज-सेवा को समर्पित किया। वे लंबे समय तक प्रयाग (इलाहाबाद) में रहीं।',
      'उन्होंने लड़कियों की शिक्षा के लिए बहुत काम किया और <b>प्रयाग महिला विद्यापीठ</b> की प्रधानाचार्या रहीं। स्त्रियों के अधिकारों पर उनके लेख आज भी पढ़े जाते हैं। 11 सितंबर 1987 को प्रयागराज (इलाहाबाद) में उनका देहांत हुआ।',
    ],
    s: [
      'उनकी शुरुआती पढ़ाई इंदौर में हुई, फिर वे इलाहाबाद के क्रॉस्थवेट गर्ल्स कॉलेज में पढ़ीं। बाद में उन्होंने इलाहाबाद (प्रयाग) विश्वविद्यालय से <b>संस्कृत में एम.ए.</b> किया।',
      'कॉलेज के दिनों में ही उनकी कविताएँ पत्रिकाओं में छपने लगी थीं। वहीं उनकी मित्रता कवयित्री सुभद्रा कुमारी चौहान से हुई, जो उनकी सीनियर थीं।',
    ],
    r: [
      '<b>काव्य-संग्रह:</b> नीहार, रश्मि, नीरजा, सांध्यगीत, दीपशिखा। इनमें से चार — नीहार, रश्मि, नीरजा और सांध्यगीत — की कविताएँ <b>"यामा"</b> में एक साथ छपीं।',
      '<b>गद्य (रेखाचित्र और संस्मरण):</b> अतीत के चलचित्र, स्मृति की रेखाएँ, पथ के साथी, मेरा परिवार (पशु-पक्षियों पर संस्मरण)।',
      '<b>निबंध:</b> श्रृंखला की कड़ियाँ (स्त्रियों की स्थिति पर)।',
      '<b>पत्रिका:</b> उन्होंने "चाँद" पत्रिका का संपादन किया।',
    ],
    b: [
      'महादेवी की भाषा <b>शुद्ध, संस्कृतनिष्ठ खड़ी बोली</b> है — कोमल, मधुर और चित्रमय। उनकी कविताओं में <b>गीति शैली</b> है; लगभग हर कविता एक गीत है, जिसमें लय और संगीत है।',
      'उनकी कविता का मुख्य भाव <b>वेदना</b> (दुःख) और <b>रहस्य</b> है — अज्ञात प्रियतम (ईश्वर) से मिलने की तड़प। दीपक, बादल, रात, आँसू जैसे प्रतीक उनकी कविता में बार-बार आते हैं। गद्य में उनकी शैली <b>संस्मरणात्मक</b> और <b>भावात्मक</b> है; रेखाचित्रों में वे शब्दों से किसी व्यक्ति या प्राणी का जीता-जागता चित्र बना देती हैं।',
    ],
    st: [
      'महादेवी वर्मा जयशंकर प्रसाद, सूर्यकांत त्रिपाठी "निराला" और सुमित्रानंदन पंत के साथ <b>छायावाद के चार स्तंभों</b> में गिनी जाती हैं। वेदना और करुणा के कारण उन्हें <b>"आधुनिक युग की मीरा"</b> कहा जाता है।',
      '<b>सम्मान:</b> पद्म भूषण (1956), साहित्य अकादमी फ़ेलोशिप (1979 — यह पाने वाली पहली महिला), ज्ञानपीठ पुरस्कार (1982, "यामा" के लिए) और पद्म विभूषण (1988, मरणोपरांत)।',
    ],
    e: 'महादेवी वर्मा का जन्म 26 मार्च 1907 को फ़र्रुख़ाबाद (उत्तर प्रदेश) में हुआ। उनके पिता गोविंद प्रसाद वर्मा प्राध्यापक और माता हेमरानी देवी धार्मिक स्वभाव की थीं। उन्होंने इलाहाबाद विश्वविद्यालय से संस्कृत में एम.ए. किया और प्रयाग महिला विद्यापीठ की प्रधानाचार्या रहीं। <b>रचनाएँ:</b> काव्य — नीहार, रश्मि, नीरजा, सांध्यगीत, दीपशिखा, यामा; गद्य — अतीत के चलचित्र, स्मृति की रेखाएँ, श्रृंखला की कड़ियाँ। <b>भाषा-शैली:</b> संस्कृतनिष्ठ, कोमल खड़ी बोली; गीति शैली; वेदना और रहस्य का भाव। <b>साहित्य में स्थान:</b> वे छायावाद के चार स्तंभों में से एक और "आधुनिक मीरा" हैं। 1982 में "यामा" के लिए ज्ञानपीठ पुरस्कार मिला। 11 सितंबर 1987 को उनका देहांत हुआ।',
    y: ['जन्म 26 मार्च 1907, फ़र्रुख़ाबाद; मृत्यु 11 सितंबर 1987, प्रयागराज', 'छायावाद के चार स्तंभों में एक; "आधुनिक मीरा"', 'यामा — ज्ञानपीठ पुरस्कार 1982', 'पद्म भूषण 1956, पद्म विभूषण 1988', 'गद्य — अतीत के चलचित्र, स्मृति की रेखाएँ'],
    faq: [
      ['महादेवी वर्मा को "आधुनिक मीरा" क्यों कहते हैं?', 'क्योंकि मीरा की तरह उनकी कविताओं में भी अपने अज्ञात प्रियतम (ईश्वर) के लिए गहरी वेदना, प्रेम और तड़प है।'],
      ['महादेवी वर्मा को ज्ञानपीठ पुरस्कार किस रचना के लिए मिला?', '"यामा" के लिए, 1982 में। यामा में उनके चार काव्य-संग्रहों — नीहार, रश्मि, नीरजा, सांध्यगीत — की कविताएँ एक साथ हैं।'],
      ['छायावाद के चार स्तंभ कौन हैं?', 'जयशंकर प्रसाद, सूर्यकांत त्रिपाठी "निराला", सुमित्रानंदन पंत और महादेवी वर्मा।'],
      ['महादेवी वर्मा की प्रमुख गद्य रचनाएँ कौन-सी हैं?', 'अतीत के चलचित्र, स्मृति की रेखाएँ, पथ के साथी, मेरा परिवार (संस्मरण और रेखाचित्र) और श्रृंखला की कड़ियाँ (निबंध)।'],
    ],
  },
  en: {
    title: 'Mahadevi Verma Biography (Jeevan Parichay) — Works, Awards | NextGrade',
    desc: 'Life of Mahadevi Verma: born 26 March 1907 in Farrukhabad, Chhayavad, Nihar, Rashmi, Yama (Jnanpith 1982), her language and style, and a model exam answer.',
    h1: '🪔 Mahadevi Verma — Jeevan Parichay',
    lead: 'Mahadevi Verma is one of the four leading poets of Chhayavad. Her poetry is full of pain, compassion and mystery, which is why she is called the "Meera of the modern age". She was also a major prose writer and educationist.',
    card: 'Poet of Chhayavad — Nihar, Rashmi, Yama; the "modern Meera"',
    facts: ['26 March 1907', '11 September 1987, Prayagraj (Allahabad)', 'Farrukhabad (Uttar Pradesh)', 'Nihar, Rashmi, Neerja, Sandhyageet, Deepshikha, Yama; prose — Ateet ke Chalchitra, Smriti ki Rekhayein, Shrinkhala ki Kadiyan', 'Khari Boli Hindi (Sanskrit-rich)'],
    j: [
      'Mahadevi Verma was born on 26 March 1907 in Farrukhabad, Uttar Pradesh. Her father, Govind Prasad Verma, taught at a college and her mother, Hemrani Devi, was deeply religious. From her mother she learned devotional songs and values.',
      'She was married at a very young age, but she gave her life to study, writing and social work. She lived for a long time in Prayag (Allahabad).',
      'She worked hard for girls’ education and was principal of the <b>Prayag Mahila Vidyapeeth</b>. Her essays on women’s rights are still read today. She died in Prayagraj (Allahabad) on 11 September 1987.',
    ],
    s: [
      'Her early schooling was in Indore; then she studied at Crosthwaite Girls’ College in Allahabad. Later she did her <b>MA in Sanskrit</b> at Allahabad (Prayag) University.',
      'Her poems began appearing in magazines while she was still in college. There she became friends with the poet Subhadra Kumari Chauhan, who was her senior.',
    ],
    r: [
      '<b>Poetry collections:</b> Nihar, Rashmi, Neerja, Sandhyageet, Deepshikha. The poems of four of them — Nihar, Rashmi, Neerja and Sandhyageet — were published together as <b>"Yama"</b>.',
      '<b>Prose (sketches and memoirs):</b> Ateet ke Chalchitra, Smriti ki Rekhayein, Path ke Sathi, Mera Parivar (memoirs of animals and birds).',
      '<b>Essays:</b> Shrinkhala ki Kadiyan (on the condition of women).',
      '<b>Magazine:</b> she edited the magazine "Chand".',
    ],
    b: [
      'Mahadevi’s language is <b>pure, Sanskrit-rich Khari Boli</b> — soft, sweet and full of images. Her poems are in the <b>geeti (lyrical) style</b>; almost every poem is a song with rhythm and music.',
      'The main feelings of her poetry are <b>vedana</b> (pain) and <b>mystery</b> — the longing to meet an unknown beloved (God). Symbols like the lamp, cloud, night and tears appear again and again. In prose her style is <b>memoir-like</b> and <b>emotional</b>; in her sketches she paints a living picture of a person or an animal in words.',
    ],
    st: [
      'Mahadevi Verma is counted among the <b>four pillars of Chhayavad</b>, with Jaishankar Prasad, Suryakant Tripathi "Nirala" and Sumitranandan Pant. Because of her pain and compassion she is called the <b>"Meera of the modern age"</b>.',
      '<b>Honours:</b> Padma Bhushan (1956), Sahitya Akademi Fellowship (1979 — the first woman to receive it), Jnanpith Award (1982, for "Yama") and Padma Vibhushan (1988, after her death).',
    ],
    e: 'Mahadevi Verma was born on 26 March 1907 in Farrukhabad (Uttar Pradesh). Her father Govind Prasad Verma was a college teacher and her mother Hemrani Devi was religious. She did her MA in Sanskrit at Allahabad University and was principal of the Prayag Mahila Vidyapeeth. <b>Works:</b> poetry — Nihar, Rashmi, Neerja, Sandhyageet, Deepshikha, Yama; prose — Ateet ke Chalchitra, Smriti ki Rekhayein, Shrinkhala ki Kadiyan. <b>Language and style:</b> soft, Sanskrit-rich Khari Boli; lyrical style; feelings of pain and mystery. <b>Place in literature:</b> she is one of the four pillars of Chhayavad and the "modern Meera". She received the Jnanpith Award in 1982 for "Yama". She died on 11 September 1987.',
    y: ['Born 26 March 1907, Farrukhabad; died 11 September 1987, Prayagraj', 'One of the four pillars of Chhayavad; the "modern Meera"', 'Yama — Jnanpith Award 1982', 'Padma Bhushan 1956, Padma Vibhushan 1988', 'Prose — Ateet ke Chalchitra, Smriti ki Rekhayein'],
    faq: [
      ['Why is Mahadevi Verma called the "modern Meera"?', 'Because, like Meera, her poems are full of deep pain, love and longing for an unknown beloved (God).'],
      ['For which work did Mahadevi Verma get the Jnanpith Award?', 'For "Yama", in 1982. Yama brings together the poems of four of her collections — Nihar, Rashmi, Neerja and Sandhyageet.'],
      ['Who are the four pillars of Chhayavad?', 'Jaishankar Prasad, Suryakant Tripathi "Nirala", Sumitranandan Pant and Mahadevi Verma.'],
      ['What are Mahadevi Verma’s main prose works?', 'Ateet ke Chalchitra, Smriti ki Rekhayein, Path ke Sathi, Mera Parivar (memoirs and sketches) and Shrinkhala ki Kadiyan (essays).'],
    ],
  },
  hinglish: {
    title: 'Mahadevi Verma ka Jeevan Parichay — Rachnayein, Puraskar | NextGrade',
    desc: 'Mahadevi Verma ka jeevan parichay: janm 26 March 1907 Farrukhabad, Chhayavad, Nihar, Rashmi, Yama (Jnanpith 1982), bhasha-shaili aur exam ka namoona uttar.',
    h1: '🪔 Mahadevi Verma ka Jeevan Parichay',
    lead: 'Mahadevi Verma Chhayavad ke chaar pramukh kaviyon mein se ek hain. Unki kavita mein vedana, karuna aur rahasya ki gehri jhalak hai, isliye unhe "aadhunik yug ki Meera" kaha jaata hai. Woh ek badi gadya-lekhika aur shikshavid bhi thin.',
    card: 'Chhayavad ki kavayitri — Nihar, Rashmi, Yama; "aadhunik Meera"',
    facts: ['26 March 1907', '11 September 1987, Prayagraj (Allahabad)', 'Farrukhabad (Uttar Pradesh)', 'Nihar, Rashmi, Neerja, Sandhyageet, Deepshikha, Yama; gadya — Ateet ke Chalchitra, Smriti ki Rekhayein, Shrinkhala ki Kadiyan', 'Khadi Boli Hindi (Sanskritnishth)'],
    j: [
      'Mahadevi Verma ka janm 26 March 1907 ko Uttar Pradesh ke Farrukhabad mein hua. Unke pita Govind Prasad Verma ek college mein praadhyaapak the aur mata Hemrani Devi dhaarmik swabhaav ki thin. Maa se unhe bhakti ke pad aur sanskaar mile.',
      'Bahut chhoti umar mein unka vivaah kar diya gaya tha, par unhone apna jeevan padhai, lekhan aur samaaj-seva ko samarpit kiya. Woh lambe samay tak Prayag (Allahabad) mein rahin.',
      'Unhone ladkiyon ki shiksha ke liye bahut kaam kiya aur <b>Prayag Mahila Vidyapeeth</b> ki pradhanacharya rahin. Striyon ke adhikaaron par unke lekh aaj bhi padhe jaate hain. 11 September 1987 ko Prayagraj (Allahabad) mein unka dehaant hua.',
    ],
    s: [
      'Unki shuruaati padhai Indore mein hui, phir woh Allahabad ke Crosthwaite Girls College mein padhin. Baad mein unhone Allahabad (Prayag) Vishwavidyalaya se <b>Sanskrit mein MA</b> kiya.',
      'College ke dinon mein hi unki kavitayein patrikaon mein chhapne lagi thin. Wahin unki mitrata kavayitri Subhadra Kumari Chauhan se hui, jo unki senior thin.',
    ],
    r: [
      '<b>Kaavya-sangrah:</b> Nihar, Rashmi, Neerja, Sandhyageet, Deepshikha. Inmein se chaar — Nihar, Rashmi, Neerja aur Sandhyageet — ki kavitayein <b>"Yama"</b> mein ek saath chhapin.',
      '<b>Gadya (rekhachitra aur sansmaran):</b> Ateet ke Chalchitra, Smriti ki Rekhayein, Path ke Saathi, Mera Parivar (pashu-pakshiyon par sansmaran).',
      '<b>Nibandh:</b> Shrinkhala ki Kadiyan (striyon ki sthiti par).',
      '<b>Patrika:</b> unhone "Chaand" patrika ka sampadan kiya.',
    ],
    b: [
      'Mahadevi ki bhasha <b>shuddh, Sanskritnishth Khadi Boli</b> hai — komal, madhur aur chitramay. Unki kavitaon mein <b>geeti shaili</b> hai; lagbhag har kavita ek geet hai, jismein lay aur sangeet hai.',
      'Unki kavita ka mukhya bhaav <b>vedana</b> (dukh) aur <b>rahasya</b> hai — agyaat priyatam (Ishwar) se milne ki tadap. Deepak, baadal, raat, aansu jaise prateek unki kavita mein baar-baar aate hain. Gadya mein unki shaili <b>sansmaranatmak</b> aur <b>bhaavatmak</b> hai; rekhachitron mein woh shabdon se kisi vyakti ya praani ka jeeta-jaagta chitra bana deti hain.',
    ],
    st: [
      'Mahadevi Verma Jaishankar Prasad, Suryakant Tripathi "Nirala" aur Sumitranandan Pant ke saath <b>Chhayavad ke chaar stambhon</b> mein gini jaati hain. Vedana aur karuna ke kaaran unhe <b>"aadhunik yug ki Meera"</b> kaha jaata hai.',
      '<b>Samman:</b> Padma Bhushan (1956), Sahitya Akademi Fellowship (1979 — yeh paane wali pehli mahila), Jnanpith Puraskar (1982, "Yama" ke liye) aur Padma Vibhushan (1988, maranoprant).',
    ],
    e: 'Mahadevi Verma ka janm 26 March 1907 ko Farrukhabad (Uttar Pradesh) mein hua. Unke pita Govind Prasad Verma praadhyaapak aur mata Hemrani Devi dhaarmik swabhaav ki thin. Unhone Allahabad Vishwavidyalaya se Sanskrit mein MA kiya aur Prayag Mahila Vidyapeeth ki pradhanacharya rahin. <b>Rachnayein:</b> kaavya — Nihar, Rashmi, Neerja, Sandhyageet, Deepshikha, Yama; gadya — Ateet ke Chalchitra, Smriti ki Rekhayein, Shrinkhala ki Kadiyan. <b>Bhasha-shaili:</b> Sanskritnishth, komal Khadi Boli; geeti shaili; vedana aur rahasya ka bhaav. <b>Sahitya mein sthan:</b> woh Chhayavad ke chaar stambhon mein se ek aur "aadhunik Meera" hain. 1982 mein "Yama" ke liye Jnanpith Puraskar mila. 11 September 1987 ko unka dehaant hua.',
    y: ['Janm 26 March 1907, Farrukhabad; mrityu 11 September 1987, Prayagraj', 'Chhayavad ke chaar stambhon mein ek; "aadhunik Meera"', 'Yama — Jnanpith Puraskar 1982', 'Padma Bhushan 1956, Padma Vibhushan 1988', 'Gadya — Ateet ke Chalchitra, Smriti ki Rekhayein'],
    faq: [
      ['Mahadevi Verma ko "aadhunik Meera" kyun kehte hain?', 'Kyunki Meera ki tarah unki kavitaon mein bhi apne agyaat priyatam (Ishwar) ke liye gehri vedana, prem aur tadap hai.'],
      ['Mahadevi Verma ko Jnanpith Puraskar kis rachna ke liye mila?', '"Yama" ke liye, 1982 mein. Yama mein unke chaar kaavya-sangrahon — Nihar, Rashmi, Neerja, Sandhyageet — ki kavitayein ek saath hain.'],
      ['Chhayavad ke chaar stambh kaun hain?', 'Jaishankar Prasad, Suryakant Tripathi "Nirala", Sumitranandan Pant aur Mahadevi Verma.'],
      ['Mahadevi Verma ki pramukh gadya rachnayein kaun-si hain?', 'Ateet ke Chalchitra, Smriti ki Rekhayein, Path ke Saathi, Mera Parivar (sansmaran aur rekhachitra) aur Shrinkhala ki Kadiyan (nibandh).'],
    ],
  },
});

export const JEEVANI_A = [KABIR, TULSI, SUR, PREM, MAHADEVI];
