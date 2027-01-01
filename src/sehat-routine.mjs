/**
 * /sehat/dincharya/ and /sehat/paani-kitna-piye/ — daily routine and water (1 Jan 2027, NextGrade team).
 * Shape: see src/sehat-build.mjs. Facts and where they come from: MY-PLANS/traffic/FACTS-SEHAT-ROUTINE.md.
 * Only numbers we could read in the source itself; no cure claims; who should ask a doctor first is on every page.
 */
const PRE = { hi: '', en: '/en', hinglish: '/hinglish' };
const a = (code, path, text) => `<a href="${PRE[code]}${path}">${text}</a>`;

const NIN = { url: 'https://www.nin.res.in/dietaryguidelines/pdfjs/locale/DGI_2024.pdf', name: 'ICMR-NIN — Dietary Guidelines for Indians 2024 (guidelines 10 and 14, diet charts)' };
const NSF = { url: 'https://pubmed.ncbi.nlm.nih.gov/29073412/', name: 'National Sleep Foundation — sleep duration recommendations (Sleep Health, 2015)' };
const AASM = { url: 'https://www.aasm.org/resources/pdf/adultsleepdurationconsensus.pdf', name: 'American Academy of Sleep Medicine and Sleep Research Society — adult sleep duration consensus (2015)' };
const AAO = { url: 'https://www.aao.org/newsroom/news-releases/detail/protect-your-eyes-in-home-office', name: 'American Academy of Ophthalmology — tips for eye strain from screens (20-20-20 rule)' };
const WHO_PA = { url: 'https://www.who.int/news/item/25-11-2020-every-move-counts-towards-better-health-says-who', name: 'WHO — Guidelines on physical activity and sedentary behaviour (2020)' };
const CDC_HANDS = { url: 'https://www.cdc.gov/clean-hands/faq/index.html', name: 'CDC — Hand hygiene: frequently asked questions (20 seconds of scrubbing)' };
const WHO_HANDS = { url: 'https://afro.who.int/sites/default/files/pdf/Health%20topics/Hand_Hygiene_Why_How_and_When_Brochure.pdf', name: 'WHO — Hand hygiene: why, how and when (40–60 seconds for the whole wash)' };
const EFSA = { url: 'https://www.efsa.europa.eu/en/efsajournal/pub/1459', name: 'EFSA — Scientific opinion on dietary reference values for water (2010)' };
const NASEM = { url: 'https://nationalacademies.org/news/2004/02/report-sets-dietary-intake-levels-for-water-salt-and-potassium-to-maintain-health-and-reduce-chronic-disease-risk', name: 'US National Academies — dietary reference intakes for water (2004)' };
const WHO_ORS = { url: 'https://applications.emro.who.int/docs/WHOEMCSR594E-eng.pdf', name: 'WHO EMRO — oral rehydration: home-made solution' };
const NHS_DEH = { url: 'https://www.nhs.uk/conditions/dehydration/', name: 'NHS — Dehydration: symptoms and when to get help' };
const NHS_KID = { url: 'https://www.royalfree.nhs.uk/patients-and-visitors/patient-information-leaflets/kidney-patients-how-manage-your-fluid', name: 'NHS (Royal Free) — kidney patients: how to manage your fluid' };
const SCIAM = { url: 'https://www.scientificamerican.com/article/fact-or-fiction-you-must-drink-8-glasses-of-water-daily/', name: 'Scientific American — Fact or fiction: you must drink 8 glasses of water daily' };

// ───────────────────────── 1. Dincharya ─────────────────────────
const DIN = { slug: 'dincharya', emoji: '🌅', updated: '2027-01-01', sources: [NIN, NSF, AASM, AAO, WHO_PA, CDC_HANDS, WHO_HANDS] };

DIN.hi = {
  title: 'स्वस्थ दिनचर्या — नींद, धूप, खाने का समय और आदतें | NextGrade',
  desc: 'रोज़ की सही दिनचर्या: उम्र के हिसाब से नींद, सुबह की धूप, खाने का समय, स्क्रीन ब्रेक, कम बैठना, हाथ धोना और छात्र, ऑफ़िस, गृहिणी, बुज़ुर्ग की टाइम-टेबल।',
  h1: '🌅 स्वस्थ दिनचर्या — रोज़ की आदतें जो सच में काम आती हैं',
  card: 'नींद, धूप, खाने का समय, स्क्रीन ब्रेक और चार तरह के लोगों की टाइम-टेबल',
  lead: 'अच्छी सेहत के लिए कोई बड़ा बदलाव नहीं, बल्कि रोज़ की छोटी-छोटी आदतें चाहिए — समय पर सोना, थोड़ी धूप, तय समय पर खाना, बीच-बीच में उठना और साफ़ हाथ। नीचे हर बात ICMR-NIN (राष्ट्रीय पोषण संस्थान), WHO और नींद-आँखों की विशेषज्ञ संस्थाओं की सलाह से मिलाकर लिखी है।',
  sections: [
    { h: '😴 1. नींद: उम्र के हिसाब से कितने घंटे?', html: `<p>नींद को लोग अक्सर "ख़ाली समय" समझते हैं, पर शरीर इसी समय थकान उतारता है। अमेरिका की नींद विशेषज्ञ संस्था AASM कहती है कि बड़ों को <b>नियमित रूप से रोज़ 7 घंटे या उससे ज़्यादा</b> सोना चाहिए; लगातार 6 घंटे या कम नींद सेहत और सुरक्षा के लिए काफ़ी नहीं मानी गई। ICMR-NIN की गाइडलाइन में भी दिन के 24 घंटों के बँटवारे में नींद के लिए 480 मिनट (8 घंटे) रखे गए हैं।</p>
<table><tr><th>उम्र</th><th>सुझाई गई नींद (National Sleep Foundation, 2015)</th></tr>
<tr><td>किशोर (14–17 साल)</td><td>8–10 घंटे</td></tr>
<tr><td>युवा और वयस्क (18–64 साल)</td><td>7–9 घंटे</td></tr>
<tr><td>बुज़ुर्ग (65+ साल)</td><td>7–8 घंटे</td></tr></table>
<p>छोटे बच्चों को इससे ज़्यादा नींद चाहिए; उनकी सही मात्रा बच्चों के डॉक्टर से पूछें। अच्छी नींद के आसान नियम: रोज़ एक ही समय सोना और जागना (छुट्टी के दिन भी), सोने से पहले मोबाइल दूर रखना, कमरा अँधेरा और शांत रखना, और शाम के बाद चाय-कॉफ़ी कम करना। अगर ज़ोर से खर्राटे आते हैं, नींद में साँस रुकती लगती है या पूरे दिन नींद आती रहती है, तो यह नींद की बीमारी हो सकती है — डॉक्टर को दिखाएँ।</p>` },
    { h: '☀️ 2. सुबह या दोपहर की थोड़ी धूप', html: `<p>विटामिन D का सबसे आसान स्रोत धूप है। ICMR-NIN की गाइडलाइन कहती है कि <b>लगभग 30 मिनट की धूप, हो सके तो सुबह 11 से दोपहर 2 बजे के बीच</b>, विटामिन D ठीक रखती है, जो कैल्शियम को शरीर में लगने में मदद करता है। गर्भवती महिलाओं के लिए गाइडलाइन में कम से कम 15 मिनट सीधी धूप की बात है। धूप चेहरे और हाथ-पैर पर लगे, काँच के पीछे बैठने से यह फ़ायदा नहीं मिलता।</p>
<p>ध्यान रखें: गर्मी के मौसम में दोपहर की तेज़ धूप में लू का ख़तरा होता है — उस समय छाँव में रहें और पानी पीते रहें। त्वचा जल्दी जलती हो, तो कम समय से शुरू करें। अपने शहर में सूरज कब निकलता और डूबता है, यह ${'{SUN}'} पर देखें।</p>` },
    { h: '🍽️ 3. खाने का तय समय', html: `<p>ICMR-NIN के डाइट चार्ट में आम वयस्क के लिए नाश्ता सुबह लगभग 8–10 बजे, दोपहर का खाना 1–2 बजे, शाम को हल्का नाश्ता और रात का खाना लगभग 7–8 बजे रखा गया है। यही समय पत्थर की लकीर नहीं है — पर रोज़ लगभग एक ही समय पर खाने से भूख, पाचन और नींद तीनों ठीक रहते हैं।</p>
<ul><li><b>नाश्ता न छोड़ें:</b> सुबह का खाना दिन भर की ऊर्जा देता है; छोड़ने पर दोपहर में ज़्यादा और तला-भुना खाने का मन करता है।</li>
<li><b>खाने के साथ चाय नहीं:</b> गाइडलाइन कहती है कि चाय खाने से मिलने वाले आयरन को बाँध लेती है, इसलिए खाने से कम से कम एक घंटा पहले, साथ में और ठीक बाद चाय न पिएँ।</li>
<li><b>रात का खाना हल्का और जल्दी:</b> देर रात भारी खाना नींद ख़राब करता है।</li>
<li><b>स्क्रीन के सामने खाना नहीं:</b> ध्यान खाने पर रहे तो पेट भरने का पता चलता है।</li></ul>` },
    { h: '📱 4. स्क्रीन और आँखें: 20-20-20 नियम', html: `<p>पढ़ाई और काम अब ज़्यादातर मोबाइल-लैपटॉप पर है। अमेरिकन एकेडमी ऑफ़ ऑफ़्थैल्मोलॉजी (आँखों के डॉक्टरों की संस्था) सलाह देती है: <b>हर 20 मिनट पर 20 फ़ुट (लगभग 6 मीटर) दूर किसी चीज़ को 20 सेकंड देखें।</b> इससे आँखें आराम करती हैं और पलकें झपकाना याद रहता है। फ़ोन में टाइमर लगा लें — ${'{TIMER}'} भी काम आएगा। ICMR-NIN भी बेवजह का स्क्रीन टाइम कम करने को कहता है, क्योंकि ज़्यादा स्क्रीन और कम नींद, दोनों वज़न बढ़ने से जुड़े हैं।</p>
<p>आँखों में लगातार जलन, धुंधलापन या सिरदर्द रहे, तो आँखों के डॉक्टर से जाँच कराएँ — हो सकता है चश्मे का नंबर बदल गया हो।</p>` },
    { h: '🪑 5. कम बैठें, ज़्यादा चलें', html: `<p>WHO की 2020 की गाइडलाइन कहती है कि हर उम्र के लोग बैठे रहने का समय कम करें; बैठने की कोई "सुरक्षित सीमा" तय करने लायक सबूत नहीं है, इसलिए जितना कम, उतना अच्छा। वयस्कों के लिए हफ़्ते में 150–300 मिनट मध्यम कसरत (जैसे तेज़ चलना) सुझाई गई है। ICMR-NIN के आसान सुझाव:</p>
<ul><li>काम पर हर आधे घंटे में खड़े हों; हर कुछ घंटों में 5–10 मिनट चलें।</li>
<li>फ़ोन पर बात चलते-चलते करें।</li><li>लिफ़्ट की जगह सीढ़ियाँ लें।</li>
<li>गाड़ी थोड़ी दूर खड़ी करें और बाक़ी रास्ता पैदल चलें।</li>
<li>टीवी देखते समय हर कुछ मिनट पर उठें।</li></ul>
<p>सुबह के लिए ${'{SURYA}'} या ${'{PRANAYAM}'} भी अच्छी शुरुआत है। अगर अब तक बिल्कुल कसरत नहीं की है, तो ICMR-NIN के अनुसार शुरू करने से पहले डॉक्टर से पूछना समझदारी है, और तेज़ी धीरे-धीरे बढ़ाएँ। साँस बहुत फूलना, दर्द, उल्टी या सिरदर्द रुकने के संकेत हैं।</p>` },
    { h: '🧼 6. हाथ धोने की आदत', html: `<p>कई बीमारियाँ गंदे हाथों से मुँह तक पहुँचती हैं। अमेरिका की CDC कहती है कि साबुन से <b>कम से कम 20 सेकंड</b> हाथ रगड़ें; WHO के पर्चे में पूरी प्रक्रिया (गीला करना, साबुन, उँगलियों के बीच, अँगूठे, नाख़ून, धोना) 40–60 सेकंड की बताई गई है। कब धोएँ: खाना बनाने और खाने से पहले, शौचालय के बाद, बच्चे का डायपर बदलने के बाद, बाहर से आने पर, खाँसने-छींकने के बाद और जानवर छूने के बाद।</p>` },
    { h: '🗓️ 7. चार तरह के लोगों की नमूना टाइम-टेबल', html: `<p>ये सिर्फ़ उदाहरण हैं — अपनी नौकरी, स्कूल और मौसम के हिसाब से समय आगे-पीछे करें। असली बात है रोज़ एक जैसा समय।</p>
<table><tr><th>समय</th><th>छात्र</th><th>ऑफ़िस वाले</th><th>गृहिणी</th><th>बुज़ुर्ग</th></tr>
<tr><td>सुबह</td><td>6:30 उठना, पानी, 20 मिनट खेल/योग</td><td>6:30 उठना, 30 मिनट तेज़ चलना</td><td>6:00 उठना, 15 मिनट स्ट्रेचिंग</td><td>6:00 उठना, हल्की सैर या संतुलन वाली कसरत</td></tr>
<tr><td>नाश्ता</td><td>7:30 स्कूल से पहले</td><td>8:30</td><td>8:30 (परिवार के बाद नहीं, साथ में)</td><td>8:00</td></tr>
<tr><td>दिन</td><td>पढ़ाई में हर 20 मिनट पर 20-20-20</td><td>हर आधे घंटे खड़े होना, दोपहर 1–2 बजे खाना</td><td>काम के बीच 10 मिनट आराम, 1–2 बजे खाना</td><td>11–2 के बीच थोड़ी धूप, 1 बजे खाना</td></tr>
<tr><td>शाम</td><td>1 घंटा बाहर खेल</td><td>10 मिनट की सैर, हल्का नाश्ता</td><td>शाम की सैर</td><td>पड़ोसियों से मिलना, हल्की सैर</td></tr>
<tr><td>रात</td><td>7:30–8 खाना, 9:30–10 सोना</td><td>8 बजे खाना, 10:30 सोना</td><td>8 बजे खाना, 10:30 सोना</td><td>7:30 खाना, 9:30–10 सोना</td></tr></table>` },
    { h: '🪜 8. आदत कैसे बनाएँ — एक-एक क़दम', html: `<ol><li><b>एक आदत से शुरू करें:</b> पहले हफ़्ते सिर्फ़ सोने का समय तय करें। सब एक साथ बदलेंगे तो जल्दी छूट जाएगा।</li>
<li><b>छोटा रखें:</b> "रोज़ 1 घंटा कसरत" की जगह "खाने के बाद 10 मिनट चलना"।</li>
<li><b>पुरानी आदत से जोड़ें:</b> "सुबह की चाय के बाद 5 मिनट स्ट्रेचिंग" — पुरानी आदत नई को याद दिलाती है।</li>
<li><b>लिखें या टिक लगाएँ:</b> कैलेंडर पर रोज़ का निशान हौसला देता है।</li>
<li><b>एक दिन छूटे तो छोड़ें नहीं:</b> अगले दिन फिर शुरू करें; दो दिन लगातार न छूटे, बस।</li>
<li><b>परिवार को साथ लें:</b> साथ में सैर करना अकेले से आसान है।</li></ol>` },
    { h: '⚕️ किन्हें पहले डॉक्टर से पूछना चाहिए', html: `<p>डायबिटीज़, दिल की बीमारी, हाई BP, गर्भावस्था, हाल की सर्जरी, जोड़ों की पुरानी तकलीफ़ या कोई रोज़ की दवा हो, तो कसरत, खाने के समय या उपवास में बदलाव से पहले डॉक्टर से बात करें। बहुत ज़्यादा थकान, नींद न आना या उदासी हफ़्तों तक रहे, तो इसे "आलस" न समझें — यह जाँच का संकेत है।</p>` },
  ],
  faq: [
    ['बड़ों को रोज़ कितनी नींद चाहिए?', 'अमेरिकन एकेडमी ऑफ़ स्लीप मेडिसिन के अनुसार नियमित रूप से 7 घंटे या ज़्यादा; National Sleep Foundation 18–64 साल के लिए 7–9 घंटे और 65 से ऊपर के लिए 7–8 घंटे बताती है।'],
    ['विटामिन D के लिए कितनी धूप लें?', 'ICMR-NIN के अनुसार लगभग 30 मिनट, हो सके तो सुबह 11 से दोपहर 2 बजे के बीच। गर्मी में तेज़ धूप और लू से बचें।'],
    ['20-20-20 नियम क्या है?', 'हर 20 मिनट स्क्रीन देखने के बाद 20 फ़ुट दूर किसी चीज़ को 20 सेकंड देखें। यह अमेरिकन एकेडमी ऑफ़ ऑफ़्थैल्मोलॉजी की सलाह है।'],
    ['खाने के साथ चाय क्यों न पिएँ?', 'ICMR-NIN के अनुसार चाय खाने के आयरन को बाँध लेती है, इसलिए खाने से एक घंटा पहले, साथ में और ठीक बाद चाय से बचें।'],
    ['ऑफ़िस में पूरा दिन बैठना पड़ता है, क्या करें?', 'हर आधे घंटे खड़े हों, हर कुछ घंटों में 5–10 मिनट चलें, फ़ोन पर चलते हुए बात करें और सीढ़ियाँ लें — ये ICMR-NIN के सुझाव हैं।'],
    ['हाथ कितनी देर धोने चाहिए?', 'CDC के अनुसार साबुन से कम से कम 20 सेकंड रगड़ें; WHO पूरी प्रक्रिया 40–60 सेकंड की बताता है।'],
    ['नई आदत कितने दिन में बनती है?', 'हर व्यक्ति में अलग है। एक छोटी आदत से शुरू करें, रोज़ एक ही समय पर करें और एक दिन छूटे तो अगले दिन फिर करें।'],
  ],
};

DIN.en = {
  title: 'Healthy Daily Routine — Sleep, Sunlight, Meals, Habits | NextGrade',
  desc: 'A healthy daily routine: sleep by age, sunlight, meal times, screen breaks, sitting less, handwashing, and timetables for students, office workers and elders.',
  h1: '🌅 A Healthy Daily Routine — Habits That Really Help',
  card: 'Sleep, sunlight, meal times, screen breaks and timetables for four kinds of days',
  lead: 'Good health rarely needs a dramatic change. It comes from small daily habits: sleeping on time, a little sunlight, regular meals, getting up often and clean hands. Every point below is checked against ICMR-NIN (India’s National Institute of Nutrition), WHO and expert bodies on sleep and eyes.',
  sections: [
    { h: '😴 1. Sleep: how many hours by age?', html: `<p>Sleep is when the body recovers. The American Academy of Sleep Medicine says adults should <b>regularly sleep 7 or more hours a night</b>; six hours or less on a regular basis was judged not enough for health and safety. ICMR-NIN’s own split of a 24-hour day also keeps 480 minutes (8 hours) for sleep.</p>
<table><tr><th>Age</th><th>Recommended sleep (National Sleep Foundation, 2015)</th></tr>
<tr><td>Teenagers (14–17)</td><td>8–10 hours</td></tr>
<tr><td>Young adults and adults (18–64)</td><td>7–9 hours</td></tr>
<tr><td>Older adults (65+)</td><td>7–8 hours</td></tr></table>
<p>Younger children need more; ask your paediatrician what is right for your child. Simple rules for better sleep: the same bedtime and wake-up time every day (holidays too), phone away before bed, a dark and quiet room, and less tea or coffee after the afternoon. Loud snoring, pauses in breathing at night or sleepiness all day can mean a sleep disorder — see a doctor.</p>` },
    { h: '☀️ 2. A little sunlight every day', html: `<p>Sunlight is the easiest source of vitamin D. ICMR-NIN’s guidelines say <b>about 30 minutes of sunlight, preferably between 11 am and 2 pm</b>, keeps vitamin D levels up, which helps the body use calcium. For pregnant women the guidelines mention at least 15 minutes of direct sunlight. The sun should reach your face, arms and legs; sitting behind a glass window does not give the same benefit.</p>
<p>Be careful in summer: strong midday sun brings a risk of heat stroke, so stay in the shade and keep drinking water then. If your skin burns easily, start with shorter times. See when the sun rises and sets in your city on ${'{SUN}'}.</p>` },
    { h: '🍽️ 3. Regular meal times', html: `<p>ICMR-NIN’s sample diet charts for adults place breakfast at about 8–10 am, lunch at 1–2 pm, a light evening snack, and dinner at about 7–8 pm. These are not rigid — but eating at roughly the same times each day helps appetite, digestion and sleep.</p>
<ul><li><b>Don’t skip breakfast:</b> skipping it often leads to overeating fried food later.</li>
<li><b>No tea with meals:</b> the guidelines say tea binds the iron in food, so avoid it for at least an hour before, during and soon after a meal.</li>
<li><b>An early, lighter dinner:</b> a heavy late meal disturbs sleep.</li>
<li><b>No screens while eating:</b> you notice when you are full.</li></ul>` },
    { h: '📱 4. Screens and eyes: the 20-20-20 rule', html: `<p>Much of study and work now happens on phones and laptops. The American Academy of Ophthalmology advises: <b>every 20 minutes, look at something about 20 feet (6 metres) away for 20 seconds.</b> It rests the eyes and reminds you to blink. Set a reminder — our ${'{TIMER}'} works for this. ICMR-NIN also asks people to cut non-essential screen time, because long screen hours and short sleep are both linked to weight gain.</p>
<p>If your eyes keep burning, blurring or giving you headaches, get them checked — your glasses may need a new number.</p>` },
    { h: '🪑 5. Sit less, move more', html: `<p>WHO’s 2020 guidelines ask people of every age to cut down on sitting; there was not enough evidence to set a “safe” limit, so less is better. For adults they recommend 150–300 minutes a week of moderate activity such as brisk walking. ICMR-NIN’s practical tips:</p>
<ul><li>At work, stand every half hour; walk for 5–10 minutes every few hours.</li>
<li>Take phone calls while walking.</li><li>Use stairs instead of the lift.</li>
<li>Park a little farther away and walk the rest.</li>
<li>While watching TV, get up every few minutes.</li></ul>
<p>${'{SURYA}'} or ${'{PRANAYAM}'} make a good morning start. If you have been inactive so far, ICMR-NIN says it is wise to ask a doctor before starting an exercise programme, and to build up slowly. Severe breathlessness, pain, nausea, vomiting or headache are signs to stop and rest.</p>` },
    { h: '🧼 6. The handwashing habit', html: `<p>Many infections travel from dirty hands to the mouth. The US CDC says to scrub with soap for <b>at least 20 seconds</b>; WHO’s leaflet gives 40–60 seconds for the whole routine (wet, soap, between the fingers, thumbs, nails, rinse). Wash before cooking and eating, after the toilet, after changing a nappy, after coming home, after coughing or sneezing, and after touching animals.</p>` },
    { h: '🗓️ 7. Sample timetables for four kinds of days', html: `<p>These are only examples — shift the times to fit your job, school and season. What matters is keeping them roughly the same every day.</p>
<table><tr><th>Time</th><th>Student</th><th>Office worker</th><th>Homemaker</th><th>Older adult</th></tr>
<tr><td>Morning</td><td>Up at 6:30, water, 20 min play or yoga</td><td>Up at 6:30, 30 min brisk walk</td><td>Up at 6:00, 15 min stretching</td><td>Up at 6:00, light walk or balance exercises</td></tr>
<tr><td>Breakfast</td><td>7:30, before school</td><td>8:30</td><td>8:30 (with the family, not after)</td><td>8:00</td></tr>
<tr><td>Day</td><td>20-20-20 breaks while studying</td><td>Stand every half hour, lunch 1–2 pm</td><td>10 min rest between chores, lunch 1–2 pm</td><td>Some sun between 11 and 2, lunch at 1</td></tr>
<tr><td>Evening</td><td>An hour of outdoor play</td><td>10 min walk, light snack</td><td>Evening walk</td><td>Meet neighbours, short walk</td></tr>
<tr><td>Night</td><td>Dinner 7:30–8, sleep 9:30–10</td><td>Dinner at 8, sleep 10:30</td><td>Dinner at 8, sleep 10:30</td><td>Dinner 7:30, sleep 9:30–10</td></tr></table>` },
    { h: '🪜 8. Building a habit, one step at a time', html: `<ol><li><b>Start with one habit:</b> in week one, fix only your bedtime. Changing everything at once rarely lasts.</li>
<li><b>Keep it small:</b> “a 10-minute walk after dinner” beats “an hour of exercise daily”.</li>
<li><b>Tie it to an old habit:</b> “five minutes of stretching after morning tea” — the old habit becomes the reminder.</li>
<li><b>Tick it off:</b> a mark on the calendar each day keeps you going.</li>
<li><b>Miss a day, don’t quit:</b> restart the next day; just don’t miss two in a row.</li>
<li><b>Bring the family:</b> walking together is easier than walking alone.</li></ol>` },
    { h: '⚕️ Who should ask a doctor first', html: `<p>If you have diabetes, heart disease, high blood pressure, are pregnant, had recent surgery, long-standing joint pain or take a daily medicine, talk to your doctor before changing exercise, meal timing or fasting. Tiredness, sleeplessness or low mood that lasts for weeks is not “laziness” — it is a reason to get checked.</p>` },
  ],
  faq: [
    ['How much sleep do adults need?', 'The American Academy of Sleep Medicine says 7 or more hours regularly; the National Sleep Foundation gives 7–9 hours for ages 18–64 and 7–8 hours for 65 and older.'],
    ['How much sunlight do I need for vitamin D?', 'ICMR-NIN suggests about 30 minutes, preferably between 11 am and 2 pm. Avoid harsh sun and heat stroke in summer.'],
    ['What is the 20-20-20 rule?', 'After every 20 minutes of screen time, look at something 20 feet away for 20 seconds. It is advice from the American Academy of Ophthalmology.'],
    ['Why avoid tea with meals?', 'ICMR-NIN says tea binds the iron in food, so avoid it for an hour before, during and soon after meals.'],
    ['I sit all day at the office. What can I do?', 'Stand every half hour, walk 5–10 minutes every few hours, take calls while walking and use the stairs — these are ICMR-NIN’s tips.'],
    ['How long should I wash my hands?', 'The CDC says scrub with soap for at least 20 seconds; WHO gives 40–60 seconds for the whole routine.'],
    ['How long does a new habit take to form?', 'It differs from person to person. Start with one small habit, do it at the same time daily, and restart the next day if you miss one.'],
  ],
};

DIN.hinglish = {
  title: 'Swasth Dincharya — Neend, Dhoop, Khana aur Aadatein | NextGrade',
  desc: 'Roz ki sahi dincharya: umar ke hisaab se neend, dhoop, khane ka samay, screen break, kam baithna, haath dhona aur student, office, buzurg ki time-table.',
  h1: '🌅 Swasth Dincharya — Roz ki Aadatein jo Sach mein Kaam Aati Hain',
  card: 'Neend, dhoop, khane ka samay, screen break aur chaar tarah ke logon ki time-table',
  lead: 'Achhi sehat ke liye koi bada badlaav nahi, balki roz ki chhoti-chhoti aadatein chahiye — samay par sona, thodi dhoop, tay samay par khana, beech-beech mein uthna aur saaf haath. Neeche har baat ICMR-NIN (Rashtriya Poshan Sansthan), WHO aur neend-aankhon ki visheshagya sansthaon ki salah se milakar likhi hai.',
  sections: [
    { h: '😴 1. Neend: umar ke hisaab se kitne ghante?', html: `<p>Neend ko log aksar "khaali samay" samajhte hain, par shareer isi samay thakaan utaarta hai. America ki neend visheshagya sanstha AASM kehti hai ki badon ko <b>niyamit roop se roz 7 ghante ya usse zyada</b> sona chahiye; lagataar 6 ghante ya kam neend sehat aur suraksha ke liye kaafi nahi maani gayi. ICMR-NIN ki guideline mein bhi din ke 24 ghanton ke bantwaare mein neend ke liye 480 minute (8 ghante) rakhe gaye hain.</p>
<table><tr><th>Umar</th><th>Sujhaayi gayi neend (National Sleep Foundation, 2015)</th></tr>
<tr><td>Kishor (14–17 saal)</td><td>8–10 ghante</td></tr>
<tr><td>Yuva aur vayask (18–64 saal)</td><td>7–9 ghante</td></tr>
<tr><td>Buzurg (65+ saal)</td><td>7–8 ghante</td></tr></table>
<p>Chhote bachchon ko isse zyada neend chahiye; unki sahi maatra bachchon ke doctor se poochein. Achhi neend ke aasaan niyam: roz ek hi samay sona aur jaagna (chhutti ke din bhi), sone se pehle mobile door rakhna, kamra andhera aur shaant rakhna, aur shaam ke baad chai-coffee kam karna. Agar zor se kharraate aate hain, neend mein saans rukti lagti hai ya poore din neend aati rehti hai, to yeh neend ki bimari ho sakti hai — doctor ko dikhayein.</p>` },
    { h: '☀️ 2. Subah ya dopahar ki thodi dhoop', html: `<p>Vitamin D ka sabse aasaan srot dhoop hai. ICMR-NIN ki guideline kehti hai ki <b>lagbhag 30 minute ki dhoop, ho sake to subah 11 se dopahar 2 baje ke beech</b>, vitamin D theek rakhti hai, jo calcium ko shareer mein lagne mein madad karta hai. Pregnant mahilaon ke liye guideline mein kam se kam 15 minute seedhi dhoop ki baat hai. Dhoop chehre aur haath-pair par lage; kaanch ke peechhe baithne se yeh fayda nahi milta.</p>
<p>Dhyaan rakhein: garmi ke mausam mein dopahar ki tez dhoop mein loo ka khatra hota hai — us samay chhaanv mein rahein aur paani peete rahein. Skin jaldi jalti ho, to kam samay se shuru karein. Apne shehar mein suraj kab nikalta aur doobta hai, yeh ${'{SUN}'} par dekhein.</p>` },
    { h: '🍽️ 3. Khane ka tay samay', html: `<p>ICMR-NIN ke diet chart mein aam vayask ke liye naashta subah lagbhag 8–10 baje, dopahar ka khana 1–2 baje, shaam ko halka naashta aur raat ka khana lagbhag 7–8 baje rakha gaya hai. Yahi samay pathar ki lakeer nahi hai — par roz lagbhag ek hi samay par khaane se bhookh, paachan aur neend teeno theek rehte hain.</p>
<ul><li><b>Naashta na chhodein:</b> subah ka khana din bhar ki energy deta hai; chhodne par dopahar mein zyada aur tala-bhuna khaane ka mann karta hai.</li>
<li><b>Khane ke saath chai nahi:</b> guideline kehti hai ki chai khaane se milne wale iron ko baandh leti hai, isliye khaane se kam se kam ek ghanta pehle, saath mein aur theek baad chai na piyein.</li>
<li><b>Raat ka khana halka aur jaldi:</b> der raat bhaari khana neend kharaab karta hai.</li>
<li><b>Screen ke saamne khana nahi:</b> dhyaan khaane par rahe to pet bharne ka pata chalta hai.</li></ul>` },
    { h: '📱 4. Screen aur aankhein: 20-20-20 niyam', html: `<p>Padhai aur kaam ab zyadatar mobile-laptop par hai. American Academy of Ophthalmology (aankhon ke doctoron ki sanstha) salah deti hai: <b>har 20 minute par 20 feet (lagbhag 6 meter) door kisi cheez ko 20 second dekhein.</b> Isse aankhein aaraam karti hain aur palkein jhapkana yaad rehta hai. Phone mein timer laga lein — ${'{TIMER}'} bhi kaam aayega. ICMR-NIN bhi bewajah ka screen time kam karne ko kehta hai, kyunki zyada screen aur kam neend, dono wazan badhne se jude hain.</p>
<p>Aankhon mein lagataar jalan, dhundhlapan ya sirdard rahe, to aankhon ke doctor se jaanch karayein — ho sakta hai chashme ka number badal gaya ho.</p>` },
    { h: '🪑 5. Kam baithein, zyada chalein', html: `<p>WHO ki 2020 ki guideline kehti hai ki har umar ke log baithe rehne ka samay kam karein; baithne ki koi "surakshit seema" tay karne laayak saboot nahi hai, isliye jitna kam, utna achha. Vayaskon ke liye hafte mein 150–300 minute madhyam kasrat (jaise tez chalna) sujhaayi gayi hai. ICMR-NIN ke aasaan sujhaav:</p>
<ul><li>Kaam par har aadhe ghante mein khade hon; har kuch ghanton mein 5–10 minute chalein.</li>
<li>Phone par baat chalte-chalte karein.</li><li>Lift ki jagah seedhiyaan lein.</li>
<li>Gaadi thodi door khadi karein aur baaki raasta paidal chalein.</li>
<li>TV dekhte samay har kuch minute par uthein.</li></ul>
<p>Subah ke liye ${'{SURYA}'} ya ${'{PRANAYAM}'} bhi achhi shuruaat hai. Agar ab tak bilkul kasrat nahi ki hai, to ICMR-NIN ke anusaar shuru karne se pehle doctor se poochhna samajhdaari hai, aur tezi dheere-dheere badhayein. Saans bahut phoolna, dard, ulti ya sirdard rukne ke sanket hain.</p>` },
    { h: '🧼 6. Haath dhone ki aadat', html: `<p>Kai bimariyaan gande haathon se munh tak pahunchti hain. America ki CDC kehti hai ki sabun se <b>kam se kam 20 second</b> haath ragdein; WHO ke parche mein poori prakriya (geela karna, sabun, ungliyon ke beech, angootha, naakhoon, dhona) 40–60 second ki batayi gayi hai. Kab dhoyein: khana banane aur khaane se pehle, shauchalay ke baad, bachche ka diaper badalne ke baad, bahar se aane par, khaansne-chheenkne ke baad aur jaanwar chhoone ke baad.</p>` },
    { h: '🗓️ 7. Chaar tarah ke logon ki namoona time-table', html: `<p>Ye sirf udaharan hain — apni naukri, school aur mausam ke hisaab se samay aage-peechhe karein. Asli baat hai roz ek jaisa samay.</p>
<table><tr><th>Samay</th><th>Student</th><th>Office wale</th><th>Grihini</th><th>Buzurg</th></tr>
<tr><td>Subah</td><td>6:30 uthna, paani, 20 minute khel/yoga</td><td>6:30 uthna, 30 minute tez chalna</td><td>6:00 uthna, 15 minute stretching</td><td>6:00 uthna, halki sair ya santulan wali kasrat</td></tr>
<tr><td>Naashta</td><td>7:30 school se pehle</td><td>8:30</td><td>8:30 (parivaar ke baad nahi, saath mein)</td><td>8:00</td></tr>
<tr><td>Din</td><td>Padhai mein har 20 minute par 20-20-20</td><td>Har aadhe ghante khade hona, dopahar 1–2 baje khana</td><td>Kaam ke beech 10 minute aaraam, 1–2 baje khana</td><td>11–2 ke beech thodi dhoop, 1 baje khana</td></tr>
<tr><td>Shaam</td><td>1 ghanta bahar khel</td><td>10 minute ki sair, halka naashta</td><td>Shaam ki sair</td><td>Padosiyon se milna, halki sair</td></tr>
<tr><td>Raat</td><td>7:30–8 khana, 9:30–10 sona</td><td>8 baje khana, 10:30 sona</td><td>8 baje khana, 10:30 sona</td><td>7:30 khana, 9:30–10 sona</td></tr></table>` },
    { h: '🪜 8. Aadat kaise banayein — ek-ek kadam', html: `<ol><li><b>Ek aadat se shuru karein:</b> pehle hafte sirf sone ka samay tay karein. Sab ek saath badlenge to jaldi chhoot jaayega.</li>
<li><b>Chhota rakhein:</b> "roz 1 ghanta kasrat" ki jagah "khaane ke baad 10 minute chalna".</li>
<li><b>Purani aadat se jodein:</b> "subah ki chai ke baad 5 minute stretching" — purani aadat nayi ko yaad dilaati hai.</li>
<li><b>Likhein ya tick lagayein:</b> calendar par roz ka nishaan hausla deta hai.</li>
<li><b>Ek din chhoote to chhodein nahi:</b> agle din phir shuru karein; do din lagataar na chhoote, bas.</li>
<li><b>Parivaar ko saath lein:</b> saath mein sair karna akele se aasaan hai.</li></ol>` },
    { h: '⚕️ Kinhein pehle doctor se poochhna chahiye', html: `<p>Diabetes, dil ki bimari, high BP, pregnancy, haal ki surgery, jodon ki purani takleef ya koi roz ki dawa ho, to kasrat, khaane ke samay ya upvaas mein badlaav se pehle doctor se baat karein. Bahut zyada thakaan, neend na aana ya udaasi hafton tak rahe, to ise "aalas" na samjhein — yeh jaanch ka sanket hai.</p>` },
  ],
  faq: [
    ['Badon ko roz kitni neend chahiye?', 'American Academy of Sleep Medicine ke anusaar niyamit roop se 7 ghante ya zyada; National Sleep Foundation 18–64 saal ke liye 7–9 ghante aur 65 se upar ke liye 7–8 ghante batati hai.'],
    ['Vitamin D ke liye kitni dhoop lein?', 'ICMR-NIN ke anusaar lagbhag 30 minute, ho sake to subah 11 se dopahar 2 baje ke beech. Garmi mein tez dhoop aur loo se bachein.'],
    ['20-20-20 niyam kya hai?', 'Har 20 minute screen dekhne ke baad 20 feet door kisi cheez ko 20 second dekhein. Yeh American Academy of Ophthalmology ki salah hai.'],
    ['Khaane ke saath chai kyun na piyein?', 'ICMR-NIN ke anusaar chai khaane ke iron ko baandh leti hai, isliye khaane se ek ghanta pehle, saath mein aur theek baad chai se bachein.'],
    ['Office mein poora din baithna padta hai, kya karein?', 'Har aadhe ghante khade hon, har kuch ghanton mein 5–10 minute chalein, phone par chalte hue baat karein aur seedhiyaan lein — ye ICMR-NIN ke sujhaav hain.'],
    ['Haath kitni der dhone chahiye?', 'CDC ke anusaar sabun se kam se kam 20 second ragdein; WHO poori prakriya 40–60 second ki batata hai.'],
    ['Nayi aadat kitne din mein banti hai?', 'Har vyakti mein alag hai. Ek chhoti aadat se shuru karein, roz ek hi samay par karein aur ek din chhoote to agle din phir karein.'],
  ],
};

// ───────────────────────── 2. Paani kitna piyein ─────────────────────────
const WATER = { slug: 'paani-kitna-piye', emoji: '💧', updated: '2027-01-01', sources: [NIN, EFSA, NASEM, WHO_ORS, NHS_DEH, NHS_KID, SCIAM] };

WATER.hi = {
  title: 'रोज़ कितना पानी पिएँ? ICMR-NIN की सलाह, ORS और सावधानियाँ | NextGrade',
  desc: 'रोज़ कितना पानी पीना चाहिए — ICMR-NIN के 2 लीटर (8 गिलास), गर्मी-कसरत में ज़्यादा, पानी की कमी के लक्षण, घर का ORS, किन्हें पानी सीमित रखना है और आम भ्रम।',
  h1: '💧 रोज़ कितना पानी पिएँ? — सही मात्रा, लक्षण और सावधानियाँ',
  card: 'ICMR-NIN की सलाह, गर्मी में कितना, पानी की कमी के लक्षण, घर का ORS',
  lead: '"रोज़ 8 गिलास पानी" — यह बात सबने सुनी है, पर इसका मतलब क्या है, और क्या यह सबके लिए एक जैसी है? यहाँ ICMR-NIN (राष्ट्रीय पोषण संस्थान), यूरोप की EFSA और अमेरिका की नेशनल एकेडमीज़ की सलाह से समझिए कि आपको कितना पानी चाहिए, कब ज़्यादा, और किन्हें डॉक्टर से पूछकर ही पानी पीना है।',
  sections: [
    { h: '📏 1. ICMR-NIN क्या कहता है', html: `<p>भारत के लिए सबसे सीधी सलाह ICMR-NIN की 2024 की गाइडलाइन में है: <b>एक सामान्य स्वस्थ व्यक्ति को रोज़ लगभग आठ गिलास (करीब दो लीटर) पानी पीना चाहिए, जिसमें दूसरे पेय भी गिने जाते हैं।</b> बहुत गर्म मौसम में और मेहनत वाली कसरत करते समय यह ज़रूरत बढ़ जाती है, क्योंकि पसीने में काफ़ी पानी निकल जाता है। गाइडलाइन बताती है कि हमारे शरीर के वज़न का लगभग 70% पानी है, और यही पानी ख़ून बनाता है, गंदगी बाहर निकालता है और शरीर का तापमान सँभालता है।</p>
<p>बुज़ुर्गों के लिए भी गाइडलाइन रोज़ दो लीटर पानी की बात करती है, ताकि पानी की कमी और कब्ज़ न हो। बुज़ुर्गों को प्यास देर से लगती है, इसलिए उन्हें समय-समय पर पानी याद दिलाना पड़ता है।</p>` },
    { h: '🌍 2. दूसरी संस्थाओं के आँकड़े — और उनमें फ़र्क़ क्यों है', html: `<p>कई बार इंटरनेट पर 3 या 3.7 लीटर जैसे आँकड़े मिलते हैं। ये <b>कुल पानी</b> के हैं — यानी पीने का पानी + दूसरे पेय + खाने में मौजूद पानी (दाल, सब्ज़ी, फल, दूध)।</p>
<table><tr><th>संस्था</th><th>महिला</th><th>पुरुष</th><th>किस बात का आँकड़ा</th></tr>
<tr><td>EFSA, यूरोप (2010)</td><td>2.0 लीटर</td><td>2.5 लीटर</td><td>कुल पानी, सामान्य तापमान और सामान्य मेहनत में</td></tr>
<tr><td>नेशनल एकेडमीज़, अमेरिका (2004)</td><td>2.7 लीटर</td><td>3.7 लीटर</td><td>कुल पानी; इसका लगभग 80% पेय से आता है</td></tr>
<tr><td>ICMR-NIN, भारत (2024)</td><td colspan="2">लगभग 2 लीटर (8 गिलास) पानी और पेय</td><td>पीने का पानी + पेय</td></tr></table>
<p>तो घबराएँ नहीं: ये आँकड़े आपस में टकराते नहीं, बस अलग चीज़ गिनते हैं। आम भारतीय घर के लिए ICMR-NIN का "लगभग 2 लीटर, गर्मी और मेहनत में ज़्यादा" सबसे काम का नियम है।</p>` },
    { h: '☀️ 3. कब ज़्यादा पानी चाहिए', html: `<ul><li><b>गर्मी और लू:</b> पसीने से पानी और नमक दोनों निकलते हैं। बाहर जाते समय पानी साथ रखें। मौसम का हाल ${'{MAUSAM}'} पर देखें।</li>
<li><b>कसरत और मेहनत का काम:</b> खेत, मज़दूरी, खेल — काम से पहले, बीच में और बाद में थोड़ा-थोड़ा पिएँ।</li>
<li><b>बुख़ार, दस्त या उल्टी:</b> शरीर से पानी तेज़ी से निकलता है; नीचे ORS वाला हिस्सा देखें।</li>
<li><b>दूध पिलाने वाली माँ:</b> EFSA ने स्तनपान कराने वाली महिलाओं के लिए लगभग 700 ml रोज़ ज़्यादा की बात कही है। गर्भावस्था में ICMR-NIN 2 लीटर से ज़्यादा तरल की सलाह देता है।</li></ul>
<p>नारियल पानी और नींबू पानी भी प्यास बुझाते हैं — ICMR-NIN इन्हें तरल की ज़रूरत पूरी करने में उपयोगी मानता है। पर किडनी या दिल के जिन मरीज़ों में पोटैशियम बढ़ने का ख़तरा है, उनके लिए गाइडलाइन नारियल पानी से बचने को कहती है।</p>` },
    { h: '🚨 4. पानी की कमी (डिहाइड्रेशन) के लक्षण', html: `<p>इंग्लैंड की सरकारी स्वास्थ्य सेवा NHS ये लक्षण बताती है:</p>
<ul><li>प्यास लगना</li><li>गहरा पीला और तेज़ गंध वाला पेशाब</li><li>सामान्य से कम बार पेशाब आना</li><li>चक्कर या सिर हल्का लगना</li><li>सिरदर्द, थकान, मुँह-होंठ सूखना</li></ul>
<p><b>तुरंत डॉक्टर या अस्पताल जाएँ अगर:</b> त्वचा, होंठ या जीभ नीली-सफ़ेद या धब्बेदार दिखे, साँस तेज़ चले, व्यक्ति उलझा हुआ लगे या जगाने पर भी न जागे। छोटे बच्चे में सिर का नरम हिस्सा (तालू) धँसा दिखे, तो यह गंभीर कमी का संकेत है। पानी पीने पर भी लक्षण न जाएँ, तो डॉक्टर को दिखाएँ।</p>` },
    { h: '🥤 5. घर का ORS — सही अनुपात ही ज़रूरी', html: `<p>दस्त या उल्टी में सबसे अच्छा है दवा की दुकान या आंगनवाड़ी/स्वास्थ्य केंद्र से मिलने वाला <b>ORS का पैकेट</b>, जिसे पैकेट पर लिखे पानी में घोलें। पैकेट न हो, तो WHO का घरेलू घोल:</p>
<ul><li>1 लीटर साफ़ पीने का पानी (उबालकर ठंडा किया हुआ)</li><li>6 समतल चम्मच चीनी</li><li>आधा समतल चम्मच नमक</li></ul>
<p>नमक ज़्यादा न डालें — ज़्यादा नमक नुक़सान करता है, और ज़्यादा चीनी दस्त बढ़ा सकती है। घोल 24 घंटे में इस्तेमाल करें। बच्चे, बुज़ुर्ग या कमज़ोर मरीज़ में दस्त-उल्टी न रुके, ख़ून आए या पेशाब बंद हो जाए, तो घर पर न रुकें — डॉक्टर के पास जाएँ।</p>` },
    { h: '🩺 6. किन्हें पानी सीमित रखना पड़ सकता है', html: `<p>हर किसी के लिए "ज़्यादा पानी = ज़्यादा अच्छा" नहीं है। <b>किडनी की बीमारी, डायलिसिस, दिल की कमज़ोरी (हार्ट फ़ेलियर) और कुछ लिवर की बीमारियों</b> में डॉक्टर रोज़ का पानी गिनकर तय करते हैं। NHS के किडनी विभाग कहते हैं कि यह मात्रा हर मरीज़ के लिए अलग होती है — बीमारी की स्टेज, इलाज, BP और वज़न पर निर्भर। इसलिए इन बीमारियों में इंटरनेट का कोई भी आँकड़ा (इस पेज का भी) न अपनाएँ, अपने डॉक्टर की बताई मात्रा ही पिएँ।</p>` },
    { h: '🧐 7. आम भ्रम और सच', html: `<ul><li><b>"8 गिलास सादा पानी ही गिना जाता है":</b> नहीं। ICMR-NIN की 8 गिलास की बात में दूसरे पेय भी शामिल हैं, और खाने से भी पानी मिलता है। साइंटिफ़िक अमेरिकन के अनुसार 1945 की अमेरिकी सलाह में भी कहा गया था कि ज़्यादातर पानी खाने से आ सकता है — यह हिस्सा बाद में भुला दिया गया।</li>
<li><b>"खड़े होकर पानी पीने से घुटने/किडनी ख़राब होते हैं":</b> इसका कोई पक्का वैज्ञानिक सबूत नहीं मिला। बस एक साथ बहुत तेज़ गटकने से पेट फूल सकता है या गले में अटक सकता है — आराम से, घूँट-घूँट पिएँ, बैठकर या खड़े होकर।</li>
<li><b>"जितना ज़्यादा पानी, उतना अच्छा":</b> नहीं। बहुत कम समय में बहुत ज़्यादा पानी भी नुक़सान कर सकता है, और ऊपर बताई बीमारियों में तो सीमा ज़रूरी है।</li>
<li><b>"चाय-कॉफ़ी से पानी की कमी होती है":</b> ये भी तरल हैं, पर ICMR-NIN कैफ़ीन वाले पेय कम रखने और खाने के साथ चाय न पीने को कहता है।</li></ul>` },
    { h: '👵 बच्चे और बुज़ुर्ग — ख़ास ध्यान', html: `<p>छोटे बच्चे खेल में प्यास भूल जाते हैं और बुज़ुर्गों को प्यास देर से लगती है — दोनों में पानी की कमी जल्दी होती है। बच्चों के बस्ते में पानी की बोतल रखें और खेल के बीच पानी पीने की आदत डालें। छह महीने से छोटे शिशु को सिर्फ़ माँ का दूध चाहिए; उसे अलग से पानी देने से पहले बच्चों के डॉक्टर से पूछें। बुज़ुर्गों के लिए दिन में तय समय पर एक-एक गिलास पानी रखें, और अगर वे पेशाब की वजह से पानी कम पीते हैं, तो यह बात डॉक्टर को बताएँ — इसका इलाज है, पानी रोकना नहीं।</p>` },
    { h: '🚰 8. साफ़ पानी — उतना ही ज़रूरी', html: `<p>पानी कितना पिया, उतना ही ज़रूरी है कि पानी साफ़ हो। ICMR-NIN के अनुसार सबसे आसान तरीक़ा है पानी छानकर 10–15 मिनट उबालना — इससे बीमारी फैलाने वाले कीटाणु मरते हैं (हालाँकि रसायन नहीं निकलते)। बाहर का खुला पानी, बर्फ़ और कटे फल गर्मी-बरसात में बीमारियों की बड़ी वजह हैं।</p>
<p><b>आसान आदतें:</b> सुबह उठकर एक गिलास पानी; हर खाने के साथ एक गिलास; काम की मेज़ पर पानी की बोतल; और पेशाब का रंग हल्का पीला रहे — यही सबसे आसान जाँच है।</p>` },
  ],
  faq: [
    ['रोज़ कितना पानी पीना चाहिए?', 'ICMR-NIN के अनुसार एक सामान्य स्वस्थ व्यक्ति को लगभग 8 गिलास (करीब 2 लीटर) पानी और पेय रोज़ चाहिए; गर्मी और मेहनत में ज़्यादा।'],
    ['3.7 लीटर वाला आँकड़ा कहाँ से आता है?', 'यह अमेरिका की नेशनल एकेडमीज़ का पुरुषों के लिए कुल पानी (पेय + खाने का पानी) का आँकड़ा है; महिलाओं के लिए 2.7 लीटर।'],
    ['पानी की कमी कैसे पहचानें?', 'प्यास, गहरा पीला पेशाब, कम पेशाब, चक्कर, सिरदर्द और थकान (NHS)। उलझन, तेज़ साँस या बेहोशी हो तो तुरंत अस्पताल जाएँ।'],
    ['घर पर ORS कैसे बनाएँ?', 'WHO के अनुसार 1 लीटर साफ़ पानी, 6 समतल चम्मच चीनी और आधा समतल चम्मच नमक। पैकेट वाला ORS मिले तो वही बेहतर है।'],
    ['किडनी के मरीज़ कितना पानी पिएँ?', 'यह हर मरीज़ के लिए अलग है; अपने डॉक्टर या किडनी टीम की बताई मात्रा ही पिएँ।'],
    ['क्या खड़े होकर पानी पीना नुक़सानदेह है?', 'इसका कोई पक्का वैज्ञानिक सबूत नहीं मिला। बस एक साथ तेज़ी से न गटकें।'],
    ['क्या नारियल पानी सबके लिए अच्छा है?', 'ज़्यादातर लोगों के लिए अच्छा पेय है, पर ICMR-NIN के अनुसार जिन किडनी या दिल के मरीज़ों में पोटैशियम बढ़ने का ख़तरा है, वे इससे बचें।'],
  ],
};

WATER.en = {
  title: 'How Much Water to Drink Daily? ICMR-NIN Advice, ORS | NextGrade',
  desc: 'How much water to drink a day: ICMR-NIN’s 2 litres (8 glasses), more in heat, signs of dehydration, home-made ORS, who must limit fluids, and myths.',
  h1: '💧 How Much Water Should You Drink? — Amounts, Signs and Cautions',
  card: 'ICMR-NIN advice, more in summer, signs of dehydration, home-made ORS',
  lead: '“Eight glasses a day” — everyone has heard it, but what does it really mean, and is it the same for everyone? Here is what ICMR-NIN (India’s National Institute of Nutrition), Europe’s EFSA and the US National Academies say about how much you need, when you need more, and who should drink only what their doctor advises.',
  sections: [
    { h: '📏 1. What ICMR-NIN says', html: `<p>The clearest advice for India is in ICMR-NIN’s 2024 guidelines: <b>a normal healthy person needs to drink about eight glasses (roughly two litres) of water a day, including other beverages.</b> The need rises in very hot weather and during vigorous exercise, because a lot of water is lost in sweat. The guidelines note that water makes up about 70% of body weight; it is part of blood, carries away waste and controls body temperature.</p>
<p>For older people the guidelines also mention two litres a day to prevent dehydration and constipation. Older people feel thirst later, so they often need reminders to drink.</p>` },
    { h: '🌍 2. Other bodies’ figures — and why they differ', html: `<p>You will often see numbers like 3 or 3.7 litres online. These are <b>total water</b> — drinking water plus other drinks plus the water in food (dal, vegetables, fruit, milk).</p>
<table><tr><th>Body</th><th>Women</th><th>Men</th><th>What the number covers</th></tr>
<tr><td>EFSA, Europe (2010)</td><td>2.0 litres</td><td>2.5 litres</td><td>Total water, at moderate temperature and activity</td></tr>
<tr><td>National Academies, USA (2004)</td><td>2.7 litres</td><td>3.7 litres</td><td>Total water; about 80% comes from drinks</td></tr>
<tr><td>ICMR-NIN, India (2024)</td><td colspan="2">About 2 litres (8 glasses) of water and drinks</td><td>Drinking water + beverages</td></tr></table>
<p>So don’t worry: the figures don’t contradict each other; they count different things. For an ordinary Indian household, ICMR-NIN’s “about 2 litres, more in heat and hard work” is the most useful rule.</p>` },
    { h: '☀️ 3. When you need more', html: `<ul><li><b>Heat and heatwaves:</b> sweat takes out water and salt. Carry water when you go out. Check the weather on ${'{MAUSAM}'}.</li>
<li><b>Exercise and physical work:</b> farm work, labour, sport — sip before, during and after.</li>
<li><b>Fever, diarrhoea or vomiting:</b> the body loses water fast; see the ORS section below.</li>
<li><b>Breastfeeding mothers:</b> EFSA suggests about 700 ml a day more. In pregnancy, ICMR-NIN advises more than 2 litres of fluids.</li></ul>
<p>Tender coconut water and lemon water also quench thirst — ICMR-NIN counts them as useful for meeting fluid needs. But it advises patients prone to high potassium (in kidney and heart disease) to avoid coconut water.</p>` },
    { h: '🚨 4. Signs of dehydration', html: `<p>The UK’s NHS lists these signs:</p>
<ul><li>Feeling thirsty</li><li>Dark yellow, strong-smelling urine</li><li>Passing urine less often than usual</li><li>Feeling dizzy or light-headed</li><li>Headache, tiredness, dry mouth and lips</li></ul>
<p><b>Get urgent help if:</b> skin, lips or tongue look blue, grey, pale or blotchy, breathing is fast, the person seems confused or is hard to wake. In a baby, a sunken soft spot on the head is a sign of serious dehydration. If symptoms continue despite drinking, see a doctor.</p>` },
    { h: '🥤 5. Home-made ORS — the ratio matters', html: `<p>For diarrhoea or vomiting, the best option is a <b>packet of ORS</b> from a chemist, anganwadi or health centre, mixed with the amount of water printed on it. If you don’t have one, WHO’s home-made solution is:</p>
<ul><li>1 litre of clean drinking water (boiled and cooled)</li><li>6 level teaspoons of sugar</li><li>Half a level teaspoon of salt</li></ul>
<p>Don’t add extra salt — too much salt is harmful, and too much sugar can make diarrhoea worse. Use the solution within 24 hours. If diarrhoea or vomiting doesn’t stop in a child, an older person or someone weak, or there is blood, or urine stops, don’t wait at home — see a doctor.</p>` },
    { h: '🩺 6. Who may need to limit fluids', html: `<p>“More water is always better” is not true for everyone. In <b>kidney disease, dialysis, heart failure and some liver diseases</b>, doctors often set a daily fluid amount. NHS kidney teams say the amount is individual — it depends on the stage of disease, treatment, blood pressure and weight. If you have one of these conditions, don’t follow any figure from the internet (including this page); drink what your doctor advises.</p>` },
    { h: '🧐 7. Common myths and the facts', html: `<ul><li><b>“Only plain water counts toward 8 glasses”:</b> No. ICMR-NIN’s eight glasses include other drinks, and food adds water too. According to Scientific American, the original 1945 US advice also said most of the water could come from food — a part that was later forgotten.</li>
<li><b>“Drinking water standing up harms the knees or kidneys”:</b> We found no solid scientific evidence for this. Gulping a lot very fast can cause bloating or choking — just sip calmly, sitting or standing.</li>
<li><b>“The more water, the better”:</b> No. Too much water in a very short time can also be harmful, and in the conditions above a limit is essential.</li>
<li><b>“Tea and coffee dehydrate you”:</b> They are fluids too, but ICMR-NIN advises limiting caffeinated drinks and not taking tea with meals.</li></ul>` },
    { h: '👵 Children and older people — extra care', html: `<p>Young children forget to drink while playing, and older people feel thirst late — both get dehydrated faster. Put a water bottle in your child’s school bag and make a habit of a drink break during play. Babies under six months need only breast milk; ask your paediatrician before giving them water separately. For older family members, set fixed times for a glass of water through the day, and if they drink less because of frequent urination, tell the doctor — there is treatment for that, and cutting water is not the answer.</p>` },
    { h: '🚰 8. Safe water matters as much', html: `<p>How much you drink matters, and so does how clean it is. ICMR-NIN says the simplest method is to strain water and boil it for 10–15 minutes — this kills disease-causing germs (though it does not remove chemicals). Open street water, ice and cut fruit are common causes of illness in summer and the monsoon.</p>
<p><b>Easy habits:</b> a glass of water on waking; one with each meal; a bottle on your desk; and keep your urine a light yellow — the simplest check of all.</p>` },
  ],
  faq: [
    ['How much water should I drink a day?', 'ICMR-NIN says a normal healthy person needs about 8 glasses (roughly 2 litres) of water and other drinks a day, more in heat and during hard work.'],
    ['Where does the 3.7-litre figure come from?', 'It is the US National Academies’ figure for total water (drinks plus water in food) for men; for women it is 2.7 litres.'],
    ['How do I know I am dehydrated?', 'Thirst, dark yellow urine, peeing less, dizziness, headache and tiredness (NHS). Confusion, fast breathing or fainting needs urgent help.'],
    ['How do I make ORS at home?', 'WHO’s recipe: 1 litre of clean water, 6 level teaspoons of sugar and half a level teaspoon of salt. A packet of ORS is better if you can get one.'],
    ['How much water should kidney patients drink?', 'It is different for each patient; drink only the amount your doctor or kidney team advises.'],
    ['Is drinking water standing up harmful?', 'We found no solid scientific evidence for that. Just don’t gulp a lot very fast.'],
    ['Is coconut water good for everyone?', 'It is a good drink for most people, but ICMR-NIN advises kidney or heart patients at risk of high potassium to avoid it.'],
  ],
};

WATER.hinglish = {
  title: 'Roz Kitna Paani Piyein? ICMR-NIN Salah, ORS, Saavdhaani | NextGrade',
  desc: 'Roz kitna paani peena chahiye — ICMR-NIN ke 2 litre (8 glass), garmi-kasrat mein zyada, paani ki kami ke lakshan, ghar ka ORS, kinhein paani seemit rakhna hai.',
  h1: '💧 Roz Kitna Paani Piyein? — Sahi Maatra, Lakshan aur Saavdhaaniyan',
  card: 'ICMR-NIN ki salah, garmi mein kitna, paani ki kami ke lakshan, ghar ka ORS',
  lead: '"Roz 8 glass paani" — yeh baat sabne suni hai, par iska matlab kya hai, aur kya yeh sabke liye ek jaisi hai? Yahan ICMR-NIN (Rashtriya Poshan Sansthan), Europe ki EFSA aur America ki National Academies ki salah se samjhiye ki aapko kitna paani chahiye, kab zyada, aur kinhein doctor se poochhkar hi paani peena hai.',
  sections: [
    { h: '📏 1. ICMR-NIN kya kehta hai', html: `<p>Bharat ke liye sabse seedhi salah ICMR-NIN ki 2024 ki guideline mein hai: <b>ek saamanya swasth vyakti ko roz lagbhag aath glass (kareeb do litre) paani peena chahiye, jismein doosre peya bhi gine jaate hain.</b> Bahut garm mausam mein aur mehnat wali kasrat karte samay yeh zaroorat badh jaati hai, kyunki paseene mein kaafi paani nikal jaata hai. Guideline batati hai ki hamare shareer ke wazan ka lagbhag 70% paani hai, aur yahi paani khoon banata hai, gandagi bahar nikaalta hai aur shareer ka taapmaan sambhaalta hai.</p>
<p>Buzurgon ke liye bhi guideline roz do litre paani ki baat karti hai, taaki paani ki kami aur kabz na ho. Buzurgon ko pyaas der se lagti hai, isliye unhein samay-samay par paani yaad dilaana padta hai.</p>` },
    { h: '🌍 2. Doosri sansthaon ke aankde — aur unmein farak kyun hai', html: `<p>Kai baar internet par 3 ya 3.7 litre jaise aankde milte hain. Ye <b>kul paani</b> ke hain — yaani peene ka paani + doosre peya + khaane mein maujood paani (daal, sabzi, phal, doodh).</p>
<table><tr><th>Sanstha</th><th>Mahila</th><th>Purush</th><th>Kis baat ka aankda</th></tr>
<tr><td>EFSA, Europe (2010)</td><td>2.0 litre</td><td>2.5 litre</td><td>Kul paani, saamanya taapmaan aur saamanya mehnat mein</td></tr>
<tr><td>National Academies, America (2004)</td><td>2.7 litre</td><td>3.7 litre</td><td>Kul paani; iska lagbhag 80% peya se aata hai</td></tr>
<tr><td>ICMR-NIN, Bharat (2024)</td><td colspan="2">Lagbhag 2 litre (8 glass) paani aur peya</td><td>Peene ka paani + peya</td></tr></table>
<p>To ghabrayein nahi: ye aankde aapas mein takraate nahi, bas alag cheez ginte hain. Aam Bharatiya ghar ke liye ICMR-NIN ka "lagbhag 2 litre, garmi aur mehnat mein zyada" sabse kaam ka niyam hai.</p>` },
    { h: '☀️ 3. Kab zyada paani chahiye', html: `<ul><li><b>Garmi aur loo:</b> paseene se paani aur namak dono nikalte hain. Bahar jaate samay paani saath rakhein. Mausam ka haal ${'{MAUSAM}'} par dekhein.</li>
<li><b>Kasrat aur mehnat ka kaam:</b> khet, mazdoori, khel — kaam se pehle, beech mein aur baad mein thoda-thoda piyein.</li>
<li><b>Bukhaar, dast ya ulti:</b> shareer se paani tezi se nikalta hai; neeche ORS wala hissa dekhein.</li>
<li><b>Doodh pilaane wali maa:</b> EFSA ne stanpaan karaane wali mahilaon ke liye lagbhag 700 ml roz zyada ki baat kahi hai. Pregnancy mein ICMR-NIN 2 litre se zyada taral ki salah deta hai.</li></ul>
<p>Nariyal paani aur nimbu paani bhi pyaas bujhaate hain — ICMR-NIN inhein taral ki zaroorat poori karne mein upyogi maanta hai. Par kidney ya dil ke jin mareezon mein potassium badhne ka khatra hai, unke liye guideline nariyal paani se bachne ko kehti hai.</p>` },
    { h: '🚨 4. Paani ki kami (dehydration) ke lakshan', html: `<p>England ki sarkari swasthya seva NHS ye lakshan batati hai:</p>
<ul><li>Pyaas lagna</li><li>Gehra peela aur tez gandh wala peshaab</li><li>Saamanya se kam baar peshaab aana</li><li>Chakkar ya sir halka lagna</li><li>Sirdard, thakaan, munh-honth sookhna</li></ul>
<p><b>Turant doctor ya hospital jaayein agar:</b> skin, honth ya jeebh neeli-safed ya dhabbedaar dikhe, saans tez chale, vyakti uljha hua lage ya jagaane par bhi na jaage. Chhote bachche mein sir ka naram hissa (taalu) dhansa dikhe, to yeh gambhir kami ka sanket hai. Paani peene par bhi lakshan na jaayein, to doctor ko dikhayein.</p>` },
    { h: '🥤 5. Ghar ka ORS — sahi anupaat hi zaroori', html: `<p>Dast ya ulti mein sabse achha hai dawa ki dukaan ya anganwadi/swasthya kendra se milne wala <b>ORS ka packet</b>, jise packet par likhe paani mein gholein. Packet na ho, to WHO ka gharelu ghol:</p>
<ul><li>1 litre saaf peene ka paani (ubaalkar thanda kiya hua)</li><li>6 samtal chammach cheeni</li><li>Aadha samtal chammach namak</li></ul>
<p>Namak zyada na daalein — zyada namak nuksaan karta hai, aur zyada cheeni dast badha sakti hai. Ghol 24 ghante mein istemaal karein. Bachche, buzurg ya kamzor mareez mein dast-ulti na ruke, khoon aaye ya peshaab band ho jaaye, to ghar par na rukein — doctor ke paas jaayein.</p>` },
    { h: '🩺 6. Kinhein paani seemit rakhna pad sakta hai', html: `<p>Har kisi ke liye "zyada paani = zyada achha" nahi hai. <b>Kidney ki bimari, dialysis, dil ki kamzori (heart failure) aur kuch liver ki bimariyon</b> mein doctor roz ka paani ginkar tay karte hain. NHS ke kidney vibhaag kehte hain ki yeh maatra har mareez ke liye alag hoti hai — bimari ki stage, ilaaj, BP aur wazan par nirbhar. Isliye in bimariyon mein internet ka koi bhi aankda (is page ka bhi) na apnayein, apne doctor ki batayi maatra hi piyein.</p>` },
    { h: '🧐 7. Aam bhram aur sach', html: `<ul><li><b>"8 glass saada paani hi gina jaata hai":</b> Nahi. ICMR-NIN ki 8 glass ki baat mein doosre peya bhi shaamil hain, aur khaane se bhi paani milta hai. Scientific American ke anusaar 1945 ki American salah mein bhi kaha gaya tha ki zyadatar paani khaane se aa sakta hai — yeh hissa baad mein bhula diya gaya.</li>
<li><b>"Khade hokar paani peene se ghutne/kidney kharaab hote hain":</b> Iska koi pakka vaigyanik saboot nahi mila. Bas ek saath bahut tez gatakne se pet phool sakta hai ya gale mein atak sakta hai — aaraam se, ghoont-ghoont piyein, baithkar ya khade hokar.</li>
<li><b>"Jitna zyada paani, utna achha":</b> Nahi. Bahut kam samay mein bahut zyada paani bhi nuksaan kar sakta hai, aur upar batayi bimariyon mein to seema zaroori hai.</li>
<li><b>"Chai-coffee se paani ki kami hoti hai":</b> Ye bhi taral hain, par ICMR-NIN caffeine wale peya kam rakhne aur khaane ke saath chai na peene ko kehta hai.</li></ul>` },
    { h: '👵 Bachche aur buzurg — khaas dhyaan', html: `<p>Chhote bachche khel mein pyaas bhool jaate hain aur buzurgon ko pyaas der se lagti hai — dono mein paani ki kami jaldi hoti hai. Bachchon ke baste mein paani ki bottle rakhein aur khel ke beech paani peene ki aadat daalein. Chhah mahine se chhote shishu ko sirf maa ka doodh chahiye; use alag se paani dene se pehle bachchon ke doctor se poochein. Buzurgon ke liye din mein tay samay par ek-ek glass paani rakhein, aur agar ve peshaab ki wajah se paani kam peete hain, to yeh baat doctor ko batayein — iska ilaaj hai, paani rokna nahi.</p>` },
    { h: '🚰 8. Saaf paani — utna hi zaroori', html: `<p>Paani kitna piya, utna hi zaroori hai ki paani saaf ho. ICMR-NIN ke anusaar sabse aasaan tareeka hai paani chhaankar 10–15 minute ubaalna — isse bimari phailaane wale keetaanu marte hain (haalaanki rasayan nahi nikalte). Bahar ka khula paani, barf aur kate phal garmi-barsaat mein bimariyon ki badi wajah hain.</p>
<p><b>Aasaan aadatein:</b> subah uthkar ek glass paani; har khaane ke saath ek glass; kaam ki mez par paani ki bottle; aur peshaab ka rang halka peela rahe — yahi sabse aasaan jaanch hai.</p>` },
  ],
  faq: [
    ['Roz kitna paani peena chahiye?', 'ICMR-NIN ke anusaar ek saamanya swasth vyakti ko lagbhag 8 glass (kareeb 2 litre) paani aur peya roz chahiye; garmi aur mehnat mein zyada.'],
    ['3.7 litre wala aankda kahan se aata hai?', 'Yeh America ki National Academies ka purushon ke liye kul paani (peya + khaane ka paani) ka aankda hai; mahilaon ke liye 2.7 litre.'],
    ['Paani ki kami kaise pehchaanein?', 'Pyaas, gehra peela peshaab, kam peshaab, chakkar, sirdard aur thakaan (NHS). Uljhan, tez saans ya behoshi ho to turant hospital jaayein.'],
    ['Ghar par ORS kaise banayein?', 'WHO ke anusaar 1 litre saaf paani, 6 samtal chammach cheeni aur aadha samtal chammach namak. Packet wala ORS mile to wahi behtar hai.'],
    ['Kidney ke mareez kitna paani piyein?', 'Yeh har mareez ke liye alag hai; apne doctor ya kidney team ki batayi maatra hi piyein.'],
    ['Kya khade hokar paani peena nuksaandeh hai?', 'Iska koi pakka vaigyanik saboot nahi mila. Bas ek saath tezi se na gatakein.'],
    ['Kya nariyal paani sabke liye achha hai?', 'Zyadatar logon ke liye achha peya hai, par ICMR-NIN ke anusaar jin kidney ya dil ke mareezon mein potassium badhne ka khatra hai, ve isse bachein.'],
  ],
};

// in-page links (language prefix added per page)
const LINKS = {
  SUN: { path: '/sunrise-sunset/', hi: 'सूर्योदय-सूर्यास्त पेज', en: 'our sunrise–sunset page', hinglish: 'sunrise-sunset page' },
  TIMER: { path: '/tools/timer/', hi: 'हमारा टाइमर', en: 'timer tool', hinglish: 'hamara timer' },
  SURYA: { path: '/surya-namaskar/', hi: 'सूर्य नमस्कार', en: 'Surya Namaskar', hinglish: 'Surya Namaskar' },
  PRANAYAM: { path: '/pranayam/', hi: 'प्राणायाम', en: 'pranayama', hinglish: 'pranayam' },
  MAUSAM: { path: '/mausam/', hi: 'मौसम पेज', en: 'our weather page', hinglish: 'mausam page' },
};
for (const pg of [DIN, WATER]) for (const code of ['hi', 'en', 'hinglish']) {
  for (const s of pg[code].sections) s.html = s.html.replace(/\{([A-Z]+)\}/g, (m, k) => (LINKS[k] ? a(code, LINKS[k].path, LINKS[k][code]) : m));
}

export const PAGES = [DIN, WATER];
