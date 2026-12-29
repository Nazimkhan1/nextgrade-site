// Number-in-words hub: a fuller guide under the converter (29 Dec 2026, plan traffic/PLAN-PAGES-2027-01.md step 1).
// GSC (3 months to 27 Dec): /en/number-in-words/ 3,141 impressions at position 12.9; per-number pages are noindex.
// Own words. Facts: Indian place values (lakh 10^5, crore 10^7, arab 10^9, kharab 10^11), international short scale,
// Negotiable Instruments Act 1881 s.18 (words prevail when words and figures differ).
// bn keeps only the older block in hub-extra.mjs until a Bangla speaker checks new text.

const PLACES = [ // [zeros, Indian (hi), Indian (en), international]
  [0, 'इकाई', 'One (unit)', 'One'],
  [1, 'दहाई', 'Ten', 'Ten'],
  [2, 'सैकड़ा', 'Hundred', 'Hundred'],
  [3, 'हज़ार', 'Thousand', 'Thousand'],
  [4, 'दस हज़ार', 'Ten thousand', 'Ten thousand'],
  [5, 'लाख', 'Lakh', 'Hundred thousand'],
  [6, 'दस लाख', 'Ten lakh', 'Million'],
  [7, 'करोड़', 'Crore', 'Ten million'],
  [8, 'दस करोड़', 'Ten crore', 'Hundred million'],
  [9, 'अरब', 'Arab (hundred crore)', 'Billion'],
  [11, 'खरब', 'Kharab', 'Hundred billion'],
  [12, 'दस खरब', 'Lakh crore', 'Trillion'],
];
const fmt = (z) => { const s = '1' + '0'.repeat(z); if (s.length <= 3) return s; const last3 = s.slice(-3), rest = s.slice(0, -3); return rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + last3; };

const G = {
  en: {
    tableH: 'Indian and international place values at a glance',
    cols: ['Number', 'Zeros', 'Indian system', 'International system'],
    secs: [
      ['Where the commas go', [
        'The Indian system puts the first comma after three digits from the right and then one after every two digits: 12,34,56,789. The international system puts one after every three digits: 123,456,789. It is the same number, read as "twelve crore thirty-four lakh fifty-six thousand seven hundred eighty-nine" in India and "one hundred twenty-three million four hundred fifty-six thousand seven hundred eighty-nine" abroad.',
        'Indian banks, salary slips, school forms and government papers use the Indian commas. Company results, foreign invoices and most international websites use the international ones. When a figure moves from one to the other, check the commas again before reading it aloud: a misplaced comma is the most common reason a lakh is read as a million.',
      ]],
      ['Converting lakh and crore to million and billion', [
        'Ten lakh make one million, so divide lakh by 10 to get millions: 25 lakh = 2.5 million. One crore is ten million, so multiply crore by 10: 3 crore = 30 million. One hundred crore make one billion: 1,500 crore = 15 billion. A lakh crore (1 followed by 12 zeros) is one trillion, which is why the Union Budget and the size of the economy are often given both as "lakh crore" and "trillion".',
      ]],
      ['Writing the amount on a cheque: what the law says', [
        'Under Section 18 of the Negotiable Instruments Act, 1881, when the amount in words and the amount in figures do not match, the amount in words is the one that counts. In practice, though, banks usually return such a cheque unpaid instead of guessing, so both should always match. Write the words first, read them back, and then fill in the figures.',
        'Leave no gap between words, finish with "Only", and draw a line through the empty space. In the figure box write the rupee sign, the Indian commas and "/-" at the end, for example ₹1,50,000/-. Paise go after the rupees: ₹2,499.75 is "Rupees Two Thousand Four Hundred Ninety Nine and Paise Seventy Five Only".',
      ]],
      ['Ordinal numbers (1st, 2nd, 3rd)', [
        'Most ordinals take "th": 4th, 9th, 100th. Numbers ending in 1, 2 and 3 take "st", "nd" and "rd" (21st, 32nd, 53rd), except 11th, 12th and 13th, which keep "th" because they are read "eleventh", "twelfth" and "thirteenth". In words: first, second, third, fifth, eighth, ninth and twelfth are the spellings people most often get wrong.',
      ]],
      ['Dates and years in words', [
        'Some school and admission forms ask for the date of birth in words. 05/03/2019 is written "Fifth March Two Thousand Nineteen". Years from 2000 onwards are read "two thousand" plus the rest: 2027 is "two thousand twenty-seven"; "twenty twenty-seven" is common in speech but forms usually expect the first.',
      ]],
    ],
    faqH: 'More questions',
    faq: [
      ['How many zeros are in one lakh, one crore and one arab?', 'One lakh has 5 zeros (1,00,000), ten lakh 6, one crore 7 (1,00,00,000), one arab 9 and one kharab 11.'],
      ['How many lakh make one million?', 'Ten lakh make one million, and one crore is ten million.'],
      ['Is it "5 lakh" or "5 lakhs"?', 'In formal writing "lakh" and "crore" do not take an "s": 5 lakh, 3 crore. "Lakhs" is common in speech and is not wrong in casual use, but cheques and forms read better without it.'],
      ['What is one trillion in crore?', 'One trillion is one lakh crore (1 followed by 12 zeros).'],
    ],
  },
  hi: {
    tableH: 'भारतीय और अंतरराष्ट्रीय गिनती: एक नज़र में',
    cols: ['संख्या', 'ज़ीरो', 'भारतीय गिनती', 'अंतरराष्ट्रीय गिनती'],
    secs: [
      ['कॉमा (,) कहाँ लगता है', [
        'भारतीय गिनती में दाईं ओर से पहले तीन अंकों के बाद कॉमा लगता है, फिर हर दो अंकों के बाद: 12,34,56,789। अंतरराष्ट्रीय गिनती में हर तीन अंकों के बाद: 123,456,789। संख्या वही है — भारत में इसे "बारह करोड़ चौंतीस लाख छप्पन हज़ार सात सौ नवासी" पढ़ते हैं।',
        'बैंक, सैलरी स्लिप, स्कूल के फ़ॉर्म और सरकारी काग़ज़ों में भारतीय कॉमा चलते हैं; कंपनियों के नतीजों, विदेशी बिल और ज़्यादातर अंतरराष्ट्रीय वेबसाइटों पर अंतरराष्ट्रीय। एक से दूसरे में जाते समय कॉमा दोबारा देखें — लाख को मिलियन पढ़ लेने की सबसे आम वजह गलत जगह लगा कॉमा ही है।',
      ]],
      ['सवा, डेढ़, ढाई, साढ़े और पौने', [
        'बोलचाल की हिंदी में रक़में अक्सर इन शब्दों से कही जाती हैं, और फ़ॉर्म भरते समय इन्हें अंकों में बदलना पड़ता है। सवा मतलब एक चौथाई ज़्यादा: सवा लाख = 1,25,000। डेढ़ = एक और आधा: डेढ़ लाख = 1,50,000। ढाई = दो और आधा: ढाई लाख = 2,50,000।',
        'साढ़े तीन से आगे की संख्याओं के साथ आता है और आधा जोड़ता है: साढ़े सात लाख = 7,50,000। पौने मतलब एक चौथाई कम: पौने दो लाख = 1,75,000, पौने तीन करोड़ = 2,75,00,000। "साढ़े एक" और "साढ़े दो" नहीं बोले जाते — उनकी जगह डेढ़ और ढाई हैं।',
      ]],
      ['लाख-करोड़ को मिलियन-बिलियन में बदलना', [
        'दस लाख = एक मिलियन, इसलिए लाख को 10 से भाग दें: 25 लाख = 2.5 मिलियन। एक करोड़ = दस मिलियन, इसलिए करोड़ को 10 से गुणा करें: 3 करोड़ = 30 मिलियन। सौ करोड़ = एक बिलियन (एक अरब): 1,500 करोड़ = 15 बिलियन। एक लाख करोड़ (1 के बाद 12 ज़ीरो) = एक ट्रिलियन — इसीलिए बजट और अर्थव्यवस्था की बात "लाख करोड़" और "ट्रिलियन" दोनों में होती है।',
      ]],
      ['चेक पर रक़म: क़ानून क्या कहता है', [
        'परक्राम्य लिखत अधिनियम (Negotiable Instruments Act), 1881 की धारा 18 के अनुसार अगर शब्दों और अंकों में लिखी रक़म अलग हो, तो शब्दों वाली रक़म मानी जाती है। फिर भी बैंक ऐसे चेक को अक्सर बिना भुगतान लौटा देते हैं, इसलिए दोनों हमेशा एक जैसी हों। पहले शब्द लिखें, पढ़कर जाँचें, फिर अंक भरें।',
        'शब्दों के बीच जगह न छोड़ें, आख़िर में "Only" लिखें और खाली जगह पर लाइन खींचें। अंकों के बॉक्स में ₹ का चिह्न, भारतीय कॉमा और आख़िर में "/-" लिखें, जैसे ₹1,50,000/-। पैसे रुपयों के बाद: ₹2,499.75 = "Rupees Two Thousand Four Hundred Ninety Nine and Paise Seventy Five Only"।',
      ]],
    ],
    faqH: 'और सवाल',
    faq: [
      ['एक लाख, एक करोड़ और एक अरब में कितने ज़ीरो होते हैं?', 'एक लाख में 5 ज़ीरो (1,00,000), दस लाख में 6, एक करोड़ में 7 (1,00,00,000), एक अरब में 9 और एक खरब में 11।'],
      ['एक मिलियन में कितने लाख होते हैं?', 'दस लाख = एक मिलियन, और एक करोड़ = दस मिलियन।'],
      ['डेढ़ लाख अंकों में कैसे लिखें?', '1,50,000 — शब्दों में "एक लाख पचास हज़ार", English में "One Lakh Fifty Thousand"।'],
      ['एक ट्रिलियन कितने करोड़ का होता है?', 'एक ट्रिलियन = एक लाख करोड़ (1 के बाद 12 ज़ीरो)।'],
    ],
  },
  hinglish: {
    tableH: 'Indian aur international ginti: ek nazar mein',
    cols: ['Number', 'Zero', 'Indian ginti', 'International ginti'],
    secs: [
      ['Comma (,) kahan lagta hai', [
        'Indian ginti mein right side se pehle teen digits ke baad comma lagta hai, phir har do digits ke baad: 12,34,56,789. International ginti mein har teen digits ke baad: 123,456,789. Number wahi hai — India mein ise "baarah crore chauntees lakh chhappan hazaar saat sau navaasi" padhte hain.',
        'Bank, salary slip, school form aur sarkari kaagzon mein Indian comma chalte hain; companies ke results, videshi bill aur zyaadatar international websites par international. Ek se doosre mein jaate waqt comma dobara dekhein — lakh ko million padh lene ki sabse aam wajah galat jagah laga comma hi hai.',
      ]],
      ['Sawa, dedh, dhaai, saadhe aur paune', [
        'Bolchaal ki Hindi mein rakam aksar in shabdon se kahi jaati hai, aur form bharte waqt inhe ankon mein badalna padta hai. Sawa matlab ek chauthaai zyada: sawa lakh = 1,25,000. Dedh = ek aur aadha: dedh lakh = 1,50,000. Dhaai = do aur aadha: dhaai lakh = 2,50,000.',
        'Saadhe teen se aage ki sankhyaaon ke saath aata hai aur aadha jodta hai: saadhe saat lakh = 7,50,000. Paune matlab ek chauthaai kam: paune do lakh = 1,75,000, paune teen crore = 2,75,00,000. "Saadhe ek" aur "saadhe do" nahi bole jaate — unki jagah dedh aur dhaai hain.',
      ]],
      ['Lakh-crore ko million-billion mein badalna', [
        'Das lakh = ek million, isliye lakh ko 10 se bhaag dein: 25 lakh = 2.5 million. Ek crore = das million, isliye crore ko 10 se guna karein: 3 crore = 30 million. Sau crore = ek billion (ek arab): 1,500 crore = 15 billion. Ek lakh crore (1 ke baad 12 zero) = ek trillion — isiliye budget aur economy ki baat "lakh crore" aur "trillion" dono mein hoti hai.',
      ]],
      ['Cheque par rakam: kanoon kya kehta hai', [
        'Negotiable Instruments Act, 1881 ki dhara 18 ke hisaab se agar shabdon aur ankon mein likhi rakam alag ho, to shabdon wali rakam maani jaati hai. Phir bhi bank aise cheque ko aksar bina payment lauta dete hain, isliye dono hamesha ek jaisi hon. Pehle shabd likhein, padh kar jaanchein, phir ank bharein.',
        'Shabdon ke beech jagah na chhodein, aakhir mein "Only" likhein aur khaali jagah par line kheenchein. Ankon ke box mein ₹ ka nishaan, Indian comma aur aakhir mein "/-" likhein, jaise ₹1,50,000/-. Paise rupayon ke baad: ₹2,499.75 = "Rupees Two Thousand Four Hundred Ninety Nine and Paise Seventy Five Only".',
      ]],
    ],
    faqH: 'Aur sawaal',
    faq: [
      ['Ek lakh, ek crore aur ek arab mein kitne zero hote hain?', 'Ek lakh mein 5 zero (1,00,000), das lakh mein 6, ek crore mein 7 (1,00,00,000), ek arab mein 9 aur ek kharab mein 11.'],
      ['Ek million mein kitne lakh hote hain?', 'Das lakh = ek million, aur ek crore = das million.'],
      ['Dedh lakh ankon mein kaise likhein?', '1,50,000 — shabdon mein "ek lakh pachaas hazaar", English mein "One Lakh Fifty Thousand".'],
      ['Ek trillion kitne crore ka hota hai?', 'Ek trillion = ek lakh crore (1 ke baad 12 zero).'],
    ],
  },
};

export const numwordsGuideHtml = (code, esc) => {
  const g = G[code]; if (!g) return '';
  const name = (r) => (code === 'hi' ? r[1] : code === 'hinglish' ? r[2].replace('One (unit)', 'Ikaai') : r[2]);
  const table = `<h2>${esc(g.tableH)}</h2><div style="overflow-x:auto"><table class="nw-t"><tr>${g.cols.map((c) => `<td><b>${esc(c)}</b></td>`).join('')}</tr>${PLACES.map((r) => `<tr><td>${fmt(r[0])}</td><td>${r[0]}</td><td>${esc(name(r))}</td><td>${esc(r[3])}</td></tr>`).join('')}</table></div>`;
  const secs = g.secs.map(([h, ps]) => `<h2>${esc(h)}</h2>${ps.map((p) => `<p>${esc(p)}</p>`).join('')}`).join('\n');
  const faq = `<h2>${esc(g.faqH)}</h2>${g.faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('')}`;
  return `${table}\n${secs}\n${faq}`;
};
export const numwordsGuideFaq = (code) => (G[code] ? G[code].faq : []);
