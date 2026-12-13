/**
 * Bihar Board (BSEB) 2027 time table — /board-exam/bihar-board-2027/ (hi + en). 13 Dec 2026 (user: high-traffic pages; GSC: CBSE date sheet 5k impr).
 * Sources read 13 Dec 2026: BSEB exam calendar announced 3 Dec 2026 by the BSEB chairman, as reported by Careers360 (3 Dec), India TV Hindi (3 Dec),
 * Prabhat Khabar, SkillUP Bihar (11 Dec). The official site (biharboardonline.bihar.gov.in) did not serve the PDF to us, so the page says so.
 * All reports agree on: Inter 1–12 Feb, Matric 17–26 Feb, shifts 9:30–12:45 and 2:00–5:15, practicals, admit-card dates.
 * Matric subject order: India TV Hindi + SkillUP (Maths 18 Feb, 2nd language 19 Feb, Social Science 22 Feb) — Careers360 lists a different order;
 * the page tells students to check the official PDF / admit card. Inter Accountancy: 10 Feb (Careers360) — one report says 12 Feb; noted.
 * Row: [date, shift 1|2|B, class 10 hi, class 10 en, class 12 hi, class 12 en]
 */
export const BIHAR_CHECKED = '13 Dec 2026';
const OFFICIAL = 'https://biharboardonline.bihar.gov.in/';
const R = [
  ['2027-02-01', '1', '', '', 'जीव विज्ञान (विज्ञान), दर्शनशास्त्र (कला)', 'Biology (Science), Philosophy (Arts)'],
  ['2027-02-01', '2', '', '', 'अर्थशास्त्र (कला, वाणिज्य)', 'Economics (Arts, Commerce)'],
  ['2027-02-02', '1', '', '', 'गणित (विज्ञान, कला)', 'Mathematics (Science, Arts)'],
  ['2027-02-02', '2', '', '', 'राजनीति विज्ञान (कला), फ़ाउंडेशन कोर्स (व्यावसायिक)', 'Political Science (Arts), Foundation Course (Vocational)'],
  ['2027-02-03', '1', '', '', 'भौतिकी (विज्ञान)', 'Physics (Science)'],
  ['2027-02-03', '2', '', '', 'भूगोल (कला), व्यवसाय अध्ययन (वाणिज्य)', 'Geography (Arts), Business Studies (Commerce)'],
  ['2027-02-04', '1', '', '', 'अंग्रेज़ी (विज्ञान, वाणिज्य)', 'English (Science, Commerce)'],
  ['2027-02-04', '2', '', '', 'हिंदी (कला, व्यावसायिक)', 'Hindi (Arts, Vocational)'],
  ['2027-02-05', '1', '', '', 'रसायन विज्ञान (विज्ञान)', 'Chemistry (Science)'],
  ['2027-02-05', '2', '', '', 'अंग्रेज़ी (कला, व्यावसायिक)', 'English (Arts, Vocational)'],
  ['2027-02-06', '1', '', '', 'हिंदी (विज्ञान, वाणिज्य)', 'Hindi (Science, Commerce)'],
  ['2027-02-06', '2', '', '', 'इतिहास (कला), कृषि (विज्ञान), ट्रेड पेपर 1 (व्यावसायिक)', 'History (Arts), Agriculture (Science), Trade paper 1 (Vocational)'],
  ['2027-02-08', '1', '', '', 'भाषा विषय (अतिरिक्त/ऐच्छिक भाषाएँ)', 'Language subjects (additional/optional languages)'],
  ['2027-02-08', '2', '', '', 'मनोविज्ञान (कला), उद्यमिता (वाणिज्य)', 'Psychology (Arts), Entrepreneurship (Commerce)'],
  ['2027-02-09', '1', '', '', 'संगीत (कला)', 'Music (Arts)'],
  ['2027-02-09', '2', '', '', 'गृह विज्ञान (कला), ट्रेड पेपर 2 (व्यावसायिक)', 'Home Science (Arts), Trade paper 2 (Vocational)'],
  ['2027-02-10', '1', '', '', 'समाजशास्त्र (कला), लेखाशास्त्र (वाणिज्य)*', 'Sociology (Arts), Accountancy (Commerce)*'],
  ['2027-02-10', '2', '', '', 'व्यावसायिक ट्रेड विषय', 'Vocational trade subjects'],
  ['2027-02-12', '1', '', '', 'बाक़ी भाषा विषय', 'Remaining language subjects'],
  ['2027-02-12', '2', '', '', 'कंप्यूटर साइंस, मल्टीमीडिया और वेब टेक्नोलॉजी, योग और शारीरिक शिक्षा, व्यावसायिक विषय', 'Computer Science, Multimedia and Web Technology, Yoga and Physical Education, vocational subjects'],
  ['2027-02-17', 'B', 'मातृभाषा — हिंदी, बांग्ला, उर्दू, मैथिली', 'Mother tongue — Hindi, Bangla, Urdu, Maithili', '', ''],
  ['2027-02-18', 'B', 'गणित (या उसकी जगह गृह विज्ञान)†', 'Mathematics (or Home Science in its place)†', '', ''],
  ['2027-02-19', 'B', 'द्वितीय भारतीय भाषा — संस्कृत, अरबी, फ़ारसी, भोजपुरी, हिंदी (अहिंदी भाषियों के लिए)†', 'Second Indian language — Sanskrit, Arabic, Persian, Bhojpuri, Hindi (non-Hindi speakers)†', '', ''],
  ['2027-02-22', 'B', 'सामाजिक विज्ञान†', 'Social Science†', '', ''],
  ['2027-02-23', 'B', 'विज्ञान (या संगीत सैद्धांतिक)', 'Science (or Music theory)', '', ''],
  ['2027-02-24', 'B', 'अंग्रेज़ी (सामान्य)', 'English (General)', '', ''],
  ['2027-02-25', 'B', 'ऐच्छिक विषय', 'Optional (elective) subject', '', ''],
  ['2027-02-26', '1', 'व्यावसायिक ऐच्छिक विषय', 'Vocational elective subject', '', ''],
];
const SHIFT = { 1: ['पहली पाली 9:30–12:45', 'Shift 1, 9:30 am–12:45 pm', '09:30'], 2: ['दूसरी पाली 2:00–5:15', 'Shift 2, 2:00–5:15 pm', '14:00'], B: ['दोनों पालियाँ — आपकी पाली एडमिट कार्ड पर', 'Both shifts — your shift is on the admit card', '09:30'] };
const LOC = { hi: 'hi-IN', en: 'en-IN' };
const dl = (code, ymd) => new Intl.DateTimeFormat(LOC[code], { day: 'numeric', month: 'long', weekday: 'long', timeZone: 'UTC' }).format(new Date(`${ymd}T00:00:00Z`));
const rowsFor = (cls, code) => R.filter((r) => r[cls === 10 ? 2 : 4]).map((r) => ({ d: r[0], s: r[1], sub: r[(cls === 10 ? 2 : 4) + (code === 'en' ? 1 : 0)] }));

const TX = {
  hi: {
    nav: 'बिहार बोर्ड 2027', t: 'Bihar Board Time Table 2027 — मैट्रिक और इंटर डेट शीट, एडमिट कार्ड, प्रैक्टिकल | NextGrade',
    d: 'बिहार बोर्ड (BSEB) परीक्षा 2027: इंटर 1–12 फ़रवरी, मैट्रिक 17–26 फ़रवरी। दोनों पालियों का समय, विषयवार टाइम टेबल, प्रैक्टिकल और एडमिट कार्ड की तारीख़ें, लाइव काउंटडाउन।',
    h1: '📝 बिहार बोर्ड परीक्षा 2027 — मैट्रिक और इंटर टाइम टेबल',
    ans: 'बिहार विद्यालय परीक्षा समिति (BSEB) की इंटर (कक्षा 12) परीक्षा 1 से 12 फ़रवरी 2027 और मैट्रिक (कक्षा 10) परीक्षा 17 से 26 फ़रवरी 2027 तक होगी। रोज़ दो पालियाँ हैं — पहली सुबह 9:30 से 12:45 और दूसरी दोपहर 2:00 से 5:15, हर पाली में शुरू के 15 मिनट प्रश्नपत्र पढ़ने (कूल-ऑफ़) के लिए।',
    c10: 'मैट्रिक (कक्षा 10)', c12: 'इंटर (कक्षा 12)', left: 'दिन बाक़ी', first: 'पहले पेपर तक',
    cols: ['तारीख़', 'पाली', 'विषय', 'बाक़ी'],
    datesH: 'प्रैक्टिकल, एडमिट कार्ड और रिज़ल्ट — ज़रूरी तारीख़ें',
    dates: [['इंटर प्रैक्टिकल परीक्षा', '11 से 21 जनवरी 2027'], ['इंटर प्रैक्टिकल का एडमिट कार्ड', '27 दिसंबर 2026 से (9 जनवरी तक)'], ['मैट्रिक आंतरिक मूल्यांकन / प्रैक्टिकल', '20 से 22 जनवरी 2027'], ['मैट्रिक एडमिट कार्ड', '8 से 15 जनवरी 2027 (स्कूल से)'], ['इंटर थ्योरी एडमिट कार्ड', '16 से 31 जनवरी 2027 (स्कूल से)'], ['इंटर थ्योरी परीक्षा', '1 से 12 फ़रवरी 2027'], ['मैट्रिक थ्योरी परीक्षा', '17 से 26 फ़रवरी 2027'], ['रिज़ल्ट (अनुमान)', 'मार्च का आख़िरी या अप्रैल का पहला हफ़्ता 2027'], ['कंपार्टमेंटल / विशेष परीक्षा', 'अप्रैल–मई 2027']],
    factsH: 'ज़रूरी बातें',
    facts: ['समिति ने 3 दिसंबर 2026 को 2027 का परीक्षा कैलेंडर घोषित किया। पिछले कुछ सालों की तरह इस बार भी बिहार बोर्ड देश में सबसे पहले परीक्षा कराने वाले बोर्डों में है — CBSE और UP बोर्ड से पहले।', 'मैट्रिक में हर विषय की परीक्षा दोनों पालियों में होती है, क्योंकि छात्र ज़्यादा हैं — आधे छात्र पहली पाली में, आधे दूसरी में। आपकी पाली और केंद्र एडमिट कार्ड पर लिखे होंगे।', 'एडमिट कार्ड छात्र सीधे नहीं, स्कूल के प्रधानाध्यापक समिति की वेबसाइट से डाउनलोड करते हैं; उस पर प्रधानाध्यापक के हस्ताक्षर और मुहर ज़रूरी है।', '† मैट्रिक के 18, 19 और 22 फ़रवरी के विषयों का क्रम अलग-अलग ख़बरों में अलग छपा है (एक रिपोर्ट में 18 को दूसरी भाषा और 19 को सामाजिक विज्ञान है)। हमने ज़्यादातर रिपोर्टों वाला क्रम दिया है — अपने एडमिट कार्ड और समिति की ऑफ़िशियल PDF से ज़रूर मिलाएँ।', '* इंटर लेखाशास्त्र (अकाउंटेंसी) 10 फ़रवरी को बताया गया है; एक रिपोर्ट में 12 फ़रवरी है — स्कूल से पक्का कर लें।'],
    tipsH: 'आख़िरी हफ़्तों की तैयारी',
    tips: ['इंटर विज्ञान: भौतिकी (3 फ़रवरी) और रसायन (5 फ़रवरी) के बीच एक ही दिन है, और जीव विज्ञान/गणित पहले दो दिन में — यानी पहला हफ़्ता सबसे भारी है। जनवरी के प्रैक्टिकल के साथ-साथ रिवीज़न चलता रहे।', 'मैट्रिक: गणित दूसरे ही दिन (18 फ़रवरी) है — जनवरी में रोज़ एक पुराना पेपर हल करें। विज्ञान और अंग्रेज़ी आख़िरी हफ़्ते में हैं।', 'बिहार बोर्ड में आधे नंबर के ऑब्जेक्टिव (बहुविकल्पीय) प्रश्न OMR पर होते हैं — OMR भरने की प्रैक्टिस पहले से करें, गलत गोला भरने पर नंबर कटता है।', 'पिछले सालों में केंद्र का गेट पाली शुरू होने से आधा घंटा पहले बंद हो जाता था — इसलिए पहली पाली के लिए 9:00 से पहले और दूसरी के लिए 1:30 से पहले पहुँचें; देर होने पर अंदर नहीं जाने दिया जाता।', 'एडमिट कार्ड की दो फ़ोटोकॉपी बनाकर रखें और नाम, फ़ोटो, विषय की स्पेलिंग अभी जाँच लें — गलती हो तो तुरंत स्कूल को बताएँ।'],
    faqH: 'अक्सर पूछे जाने वाले सवाल',
    faq: [['बिहार बोर्ड मैट्रिक परीक्षा 2027 कब से है?', '17 फ़रवरी 2027 (बुधवार) से 26 फ़रवरी 2027 (शुक्रवार) तक, दो पालियों में।'], ['बिहार बोर्ड इंटर परीक्षा 2027 कब से है?', '1 फ़रवरी 2027 (सोमवार) से 12 फ़रवरी 2027 (शुक्रवार) तक।'], ['बिहार बोर्ड परीक्षा का समय क्या है?', 'पहली पाली सुबह 9:30 से 12:45 और दूसरी पाली दोपहर 2:00 से 5:15। शुरू के 15 मिनट कूल-ऑफ़ समय है।'], ['बिहार बोर्ड एडमिट कार्ड 2027 कब आएगा?', 'मैट्रिक का 8 जनवरी 2027 से और इंटर (थ्योरी) का 16 जनवरी 2027 से, स्कूल के ज़रिए। इंटर प्रैक्टिकल का एडमिट कार्ड 27 दिसंबर 2026 से।'], ['बिहार बोर्ड रिज़ल्ट 2027 कब आएगा?', 'तारीख़ घोषित नहीं हुई है; पिछले सालों की तरह मार्च के आख़िर या अप्रैल की शुरुआत में आने की उम्मीद है।'], ['ऑफ़िशियल टाइम टेबल कहाँ मिलेगा?', 'biharboardonline.bihar.gov.in पर और अपने स्कूल के नोटिस बोर्ड पर।']],
    src: `स्रोत: 3 दिसंबर 2026 को घोषित BSEB परीक्षा कैलेंडर, जैसा प्रभात खबर, India TV और Careers360 ने छापा; हमने ${BIHAR_CHECKED} को जाँचा। समिति की वेबसाइट से PDF नहीं खुली, इसलिए विषयवार तारीख़ें अपने एडमिट कार्ड से ज़रूर मिलाएँ।`, pdf: 'बिहार बोर्ड की ऑफ़िशियल वेबसाइट', more: [['/board-exam/', 'CBSE 2027 डेट शीट →'], ['/board-exam/up-board-2027/', 'UP बोर्ड टाइम टेबल 2027 →']],
  },
  en: {
    nav: 'Bihar Board 2027', t: 'Bihar Board Time Table 2027 — Matric & Inter Date Sheet, Admit Card, Practicals | NextGrade',
    d: 'Bihar Board (BSEB) exams 2027: Inter 1–12 February, Matric 17–26 February. Shift timings, subject-wise time table, practical and admit card dates, and a live countdown.',
    h1: '📝 Bihar Board Exams 2027 — Matric and Inter time table',
    ans: 'The Bihar School Examination Board (BSEB) holds the Inter (Class 12) exams from 1 to 12 February 2027 and the Matric (Class 10) exams from 17 to 26 February 2027. There are two shifts a day — 9:30 am to 12:45 pm and 2:00 to 5:15 pm — each with a 15-minute cool-off at the start for reading the paper.',
    c10: 'Matric (Class 10)', c12: 'Inter (Class 12)', left: 'days left', first: 'to the first paper',
    cols: ['Date', 'Shift', 'Subject', 'Left'],
    datesH: 'Practicals, admit cards and results — key dates',
    dates: [['Inter practical exams', '11 to 21 January 2027'], ['Inter practical admit card', 'from 27 December 2026 (till 9 January)'], ['Matric internal assessment / practicals', '20 to 22 January 2027'], ['Matric admit card', '8 to 15 January 2027 (through the school)'], ['Inter theory admit card', '16 to 31 January 2027 (through the school)'], ['Inter theory exams', '1 to 12 February 2027'], ['Matric theory exams', '17 to 26 February 2027'], ['Result (expected)', 'last week of March or first week of April 2027'], ['Compartmental / special exams', 'April–May 2027']],
    factsH: 'Key facts',
    facts: ['The Board announced the 2027 exam calendar on 3 December 2026. As in recent years, Bihar Board is among the first boards in India to hold its exams — before CBSE and UP Board.', 'In Matric every subject is held in both shifts because there are so many students — about half sit in the morning and half in the afternoon. Your shift and centre are printed on your admit card.', 'Students do not download admit cards themselves: the head of the school downloads them from the Board’s website, and they must carry the head’s signature and stamp.', '† News reports print the Matric subjects for 18, 19 and 22 February in different orders (one puts the second language on 18 and Social Science on 19). We show the order most reports give — check it against your admit card and the Board’s official PDF.', '* Inter Accountancy is reported on 10 February; one report says 12 February — confirm with your school.'],
    tipsH: 'The last few weeks',
    tips: ['Inter science: only one day separates Physics (3 Feb) and Chemistry (5 Feb), and Biology/Maths come in the first two days — the first week is the heaviest. Keep revising alongside the January practicals.', 'Matric: Maths is on day two (18 Feb) — solve one old paper every day in January. Science and English come in the last week.', 'Bihar Board papers have objective (multiple-choice) questions worth half the marks, answered on an OMR sheet — practise filling OMR sheets; a wrong bubble costs marks.', 'In past years the centre gate closed half an hour before the shift began — so arrive before 9:00 am for shift 1 and before 1:30 pm for shift 2; late arrivals are not let in.', 'Keep two photocopies of your admit card and check your name, photo and subject spellings now — report any mistake to your school at once.'],
    faqH: 'Frequently asked questions',
    faq: [['When do Bihar Board Matric exams 2027 start?', 'On Wednesday 17 February 2027; they end on Friday 26 February 2027, in two shifts.'], ['When do Bihar Board Inter exams 2027 start?', 'On Monday 1 February 2027; they end on Friday 12 February 2027.'], ['What are the Bihar Board exam timings?', 'Shift 1 is 9:30 am to 12:45 pm and shift 2 is 2:00 to 5:15 pm, including a 15-minute cool-off at the start.'], ['When will the Bihar Board admit card 2027 come?', 'Matric from 8 January 2027 and Inter (theory) from 16 January 2027, through the school. The Inter practical admit card comes from 27 December 2026.'], ['When will the Bihar Board result 2027 come?', 'No date has been announced; like past years it is expected at the end of March or early April.'], ['Where is the official time table?', 'On biharboardonline.bihar.gov.in and on your school notice board.']],
    src: `Source: the BSEB exam calendar announced on 3 December 2026, as reported by Prabhat Khabar, India TV and Careers360; checked by us on ${BIHAR_CHECKED}. The Board’s website did not serve the PDF to us, so match the subject dates with your admit card.`, pdf: 'Bihar Board official website', more: [['/board-exam/', 'CBSE 2027 date sheet →'], ['/board-exam/up-board-2027/', 'UP Board time table 2027 →']],
  },
};
const CD = `<script>(function(){document.querySelectorAll('[data-up]').forEach(function(el){var t=Date.parse(el.getAttribute('data-up')+':00+05:30'),n=Math.ceil((t-Date.now())/864e5);el.textContent=n>0?n:0;});})();</script>`;

export function buildBiharBoard(L, { page, write, P, esc, T, breadcrumbLd, LANGS }) {
  const code = L.code, X = TX[code]; if (!X) return;
  const path = '/board-exam/bihar-board-2027/', hub = '/board-exam/', langs = LANGS.filter((l) => TX[l.code]), si = code === 'en' ? 1 : 0;
  const table = (cls) => `<div class="table-wrap"><table class="rz-t"><tr>${X.cols.map((c) => `<th>${esc(c)}</th>`).join('')}</tr>${rowsFor(cls, code).map((r) => `<tr><td>${esc(dl(code, r.d))}</td><td>${esc(SHIFT[r.s][si])}</td><td><b>${esc(r.sub)}</b></td><td><span data-up="${r.d}T${SHIFT[r.s][2]}">—</span></td></tr>`).join('')}</table></div>`;
  const first = (cls) => { const r = rowsFor(cls, code)[0]; return `${r.d}T${SHIFT[r.s][2]}`; };
  const faqLd = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: X.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
  const css = '<style>.cd{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;margin:12px 0}.cd div{padding:16px;border-radius:16px;background:linear-gradient(135deg,rgba(51,154,240,.16),rgba(245,159,0,.12));text-align:center}.cd b{display:block;font-size:2.6rem;line-height:1.1}.tx-ans{font-size:1.12rem;padding:14px 16px;border-radius:14px;background:rgba(47,158,68,.12)}</style>';
  const hubName = code === 'hi' ? 'बोर्ड परीक्षा 2027' : 'Board exams 2027';
  write(L, path, page(L, {
    path, title: X.t, description: X.d, langs,
    jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [hubName, hub], [X.nav, path]]), faqLd],
    body: `${css}<div class="wrap narrow article"><p class="crumbs no-print"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › <a href="${P(L, hub)}">${hubName}</a> › ${esc(X.nav)}</p>
<h1>${esc(X.h1)}</h1><p class="tx-ans">${esc(X.ans)}</p>
<div class="cd no-print"><div><span>${esc(X.c12)}</span><b data-up="${first(12)}">—</b>${esc(X.left)} ${esc(X.first)}</div><div><span>${esc(X.c10)}</span><b data-up="${first(10)}">—</b>${esc(X.left)} ${esc(X.first)}</div></div>
<h2>${esc(X.c12)}</h2>${table(12)}
<div class="ad" aria-hidden="true"></div>
<h2>${esc(X.c10)}</h2>${table(10)}${CD}
<p class="note">${esc(X.src)} <a href="${OFFICIAL}" rel="noopener" target="_blank">${esc(X.pdf)}</a></p>
<h2>${esc(X.datesH)}</h2><div class="table-wrap"><table class="rz-t">${X.dates.map(([a, b]) => `<tr><td>${esc(a)}</td><td><b>${esc(b)}</b></td></tr>`).join('')}</table></div>
<h2>${esc(X.factsH)}</h2><ul>${X.facts.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
<h2>${esc(X.tipsH)}</h2><ul>${X.tips.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
<h2>${esc(X.faqH)}</h2>${X.faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('')}
<p class="chips no-print">${X.more.map(([h, t]) => `<a class="tag" href="${P(L, h)}">${esc(t)}</a>`).join(' ')}</p></div>`,
  }));
}
