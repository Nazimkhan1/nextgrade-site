// Extra, number-specific content for /number-in-words/<n>/ pages (SEO audit 29 Nov 2026: pages were thin, ~150 words).
// Everything here is computed for that one number (place value, maths facts, lakh ↔ million) or a short real note for
// numbers people actually look up (shagun amounts, 108, 365…) — no filler text.
const PL = { // Indian place names, smallest first
  hi: ['इकाई', 'दहाई', 'सैकड़ा', 'हज़ार', 'दस हज़ार', 'लाख', 'दस लाख', 'करोड़', 'दस करोड़', 'अरब'],
  en: ['ones', 'tens', 'hundreds', 'thousands', 'ten thousands', 'lakhs', 'ten lakhs', 'crores', 'ten crores', 'arabs (hundred crores)'],
  hinglish: ['ikai (ones)', 'dahai (tens)', 'sau (hundreds)', 'hazaar', 'das hazaar', 'lakh', 'das lakh', 'crore', 'das crore', 'arab'],
  bn: ['একক', 'দশক', 'শতক', 'হাজার', 'অযুত (দশ হাজার)', 'লক্ষ', 'নিযুত (দশ লক্ষ)', 'কোটি', 'দশ কোটি', 'শত কোটি'],
};
const S = {
  hi: {
    placeH: '🧮 स्थानीय मान (ऐसे बनता है)', placeCol: ['अंक', 'स्थान', 'मान'],
    mathH: '➗ गणित की बातें', factors: (n, l) => `${n} के गुणनखंड: ${l}`, factorCount: (n, c) => `${n} के कुल ${c} गुणनखंड हैं`,
    divBy: (n, l) => `${n} पूरा-पूरा बँटता है: ${l}`, divNone: (n) => `${n} न 2, न 3, न 5 से पूरा बँटता है`,
    sq: (n, a, b) => `${n} का वर्ग ${a} और घन ${b} है`, root: (n, r) => `${n} एक पूर्ण वर्ग है: √${n} = ${r}`,
    halfDouble: (h, d) => `आधा: ${h} · दोगुना: ${d}`, digits: (n, d, z) => `${n} में ${d} अंक हैं${z ? ` और ${z} शून्य` : ''}`,
    bridgeH: '🌍 लाख-करोड़ और मिलियन का हिसाब', bridge: (f, ind, intl) => `भारत में ${f} को "${ind}" कहते हैं; दुनिया में (मिलियन वाले तरीक़े से) यही "${intl}" है। याद रखें: 1 लाख = 100 हज़ार, 10 लाख = 1 मिलियन, 1 करोड़ = 10 मिलियन।`,
    noteH: '📌 यह नंबर कहाँ काम आता है',
    fq: { even: (f, ev) => [`क्या ${f} सम संख्या है?`, ev ? `हाँ, ${f} सम संख्या है (2 से पूरा बँटता है)।` : `नहीं, ${f} विषम संख्या है।`], prime: (f, p) => [`क्या ${f} अभाज्य (prime) संख्या है?`, p ? `हाँ, ${f} अभाज्य है — यह सिर्फ़ 1 और ख़ुद से बँटता है।` : `नहीं, ${f} अभाज्य नहीं है।`], roman: (f, r) => [`${f} को रोमन अंकों में कैसे लिखते हैं?`, `${f} = ${r}`], zeros: (f, z) => [`${f} में कितने शून्य होते हैं?`, `${f} में ${z} शून्य होते हैं।`] },
  },
  en: {
    placeH: '🧮 Place value (how it is made)', placeCol: ['Digit', 'Place', 'Value'],
    mathH: '➗ Maths facts', factors: (n, l) => `Factors of ${n}: ${l}`, factorCount: (n, c) => `${n} has ${c} factors in all`,
    divBy: (n, l) => `${n} is divisible by: ${l}`, divNone: (n) => `${n} is not divisible by 2, 3 or 5`,
    sq: (n, a, b) => `The square of ${n} is ${a} and its cube is ${b}`, root: (n, r) => `${n} is a perfect square: √${n} = ${r}`,
    halfDouble: (h, d) => `Half: ${h} · Double: ${d}`, digits: (n, d, z) => `${n} has ${d} digit${d > 1 ? 's' : ''}${z ? ` and ${z} zero${z > 1 ? 's' : ''}` : ''}`,
    bridgeH: '🌍 Lakh-crore vs million', bridge: (f, ind, intl) => `In India ${f} is read as "${ind}"; in the international (million) system it is "${intl}". Remember: 1 lakh = 100 thousand, 10 lakh = 1 million, 1 crore = 10 million.`,
    noteH: '📌 Where you meet this number',
    fq: { even: (f, ev) => [`Is ${f} an even number?`, ev ? `Yes, ${f} is even (divisible by 2).` : `No, ${f} is an odd number.`], prime: (f, p) => [`Is ${f} a prime number?`, p ? `Yes, ${f} is prime — it is divisible only by 1 and itself.` : `No, ${f} is not a prime number.`], roman: (f, r) => [`How do you write ${f} in Roman numerals?`, `${f} = ${r}`], zeros: (f, z) => [`How many zeros are in ${f}?`, `${f} has ${z} zeros.`] },
    spell: (n) => (n > 20 && n < 100 && n % 10 ? 'Spelling tip: numbers from 21 to 99 take a hyphen (e.g. "forty-five"). Note "forty", not "fourty".' : n % 10 === 0 && n >= 40 && n <= 90 ? 'Spelling tip: it is "forty" (no u), and "ninety" keeps the e.' : ''),
  },
  hinglish: {
    placeH: '🧮 Sthaniya maan (aise banta hai)', placeCol: ['Ank', 'Sthaan', 'Maan'],
    mathH: '➗ Ganit ki baatein', factors: (n, l) => `${n} ke gunankhand (factors): ${l}`, factorCount: (n, c) => `${n} ke kul ${c} factors hain`,
    divBy: (n, l) => `${n} poora-poora bantta hai: ${l}`, divNone: (n) => `${n} na 2, na 3, na 5 se poora bantta hai`,
    sq: (n, a, b) => `${n} ka varg (square) ${a} aur ghan (cube) ${b} hai`, root: (n, r) => `${n} ek perfect square hai: √${n} = ${r}`,
    halfDouble: (h, d) => `Aadha: ${h} · Dugna: ${d}`, digits: (n, d, z) => `${n} mein ${d} ank hain${z ? ` aur ${z} zero` : ''}`,
    bridgeH: '🌍 Lakh-crore aur million ka hisaab', bridge: (f, ind, intl) => `India mein ${f} ko "${ind}" padhte hain; international (million) tareeke mein yahi "${intl}" hai. Yaad rakhein: 1 lakh = 100 thousand, 10 lakh = 1 million, 1 crore = 10 million.`,
    noteH: '📌 Ye number kahan kaam aata hai',
    fq: { even: (f, ev) => [`Kya ${f} even (sam) number hai?`, ev ? `Haan, ${f} even hai (2 se poora bantta hai).` : `Nahi, ${f} odd (visham) number hai.`], prime: (f, p) => [`Kya ${f} prime number hai?`, p ? `Haan, ${f} prime hai — sirf 1 aur khud se bantta hai.` : `Nahi, ${f} prime number nahi hai.`], roman: (f, r) => [`${f} ko Roman numerals mein kaise likhte hain?`, `${f} = ${r}`], zeros: (f, z) => [`${f} mein kitne zero hote hain?`, `${f} mein ${z} zero hote hain.`] },
    spell: (n) => (n > 20 && n < 100 && n % 10 ? 'Spelling tip: 21 se 99 tak English mein hyphen lagta hai (jaise "forty-five"). "forty" likhein, "fourty" nahi.' : n % 10 === 0 && n >= 40 && n <= 90 ? 'Spelling tip: "forty" (bina u), aur "ninety" mein e rehta hai.' : ''),
  },
  bn: {
    placeH: '🧮 স্থানীয় মান (এভাবে তৈরি)', placeCol: ['অঙ্ক', 'স্থান', 'মান'],
    mathH: '➗ অঙ্কের কথা', factors: (n, l) => `${n}-এর উৎপাদক: ${l}`, factorCount: (n, c) => `${n}-এর মোট ${c}টি উৎপাদক`,
    divBy: (n, l) => `${n} পুরোপুরি বিভাজ্য: ${l}`, divNone: (n) => `${n} 2, 3 বা 5 দিয়ে বিভাজ্য নয়`,
    sq: (n, a, b) => `${n}-এর বর্গ ${a} আর ঘন ${b}`, root: (n, r) => `${n} একটি পূর্ণবর্গ: √${n} = ${r}`,
    halfDouble: (h, d) => `অর্ধেক: ${h} · দ্বিগুণ: ${d}`, digits: (n, d, z) => `${n}-এ ${d}টি অঙ্ক${z ? ` আর ${z}টি শূন্য` : ''}`,
    bridgeH: '🌍 লক্ষ-কোটি আর মিলিয়নের হিসাব', bridge: (f, ind, intl) => `ভারতে ${f} পড়া হয় "${ind}"; আন্তর্জাতিক (মিলিয়ন) নিয়মে এটি "${intl}"। মনে রাখুন: 1 লক্ষ = 100 হাজার, 10 লক্ষ = 1 মিলিয়ন, 1 কোটি = 10 মিলিয়ন।`,
    noteH: '📌 এই সংখ্যা কোথায় কাজে লাগে',
    fq: { even: (f, ev) => [`${f} কি জোড় সংখ্যা?`, ev ? `হ্যাঁ, ${f} জোড় (2 দিয়ে বিভাজ্য)।` : `না, ${f} বিজোড় সংখ্যা।`], prime: (f, p) => [`${f} কি মৌলিক সংখ্যা?`, p ? `হ্যাঁ, ${f} মৌলিক — শুধু 1 আর নিজে দিয়ে বিভাজ্য।` : `না, ${f} মৌলিক সংখ্যা নয়।`], roman: (f, r) => [`${f} রোমান সংখ্যায় কীভাবে লেখে?`, `${f} = ${r}`], zeros: (f, z) => [`${f}-এ কটা শূন্য?`, `${f}-এ ${z}টি শূন্য আছে।`] },
  },
};
// short real notes for numbers people look up for a reason [hi, en, hinglish, bn]
const SHAGUN = ['शगुन (शादी, जन्मदिन, त्योहार) में ऊपर 1 रुपया जोड़कर देने का रिवाज़ है — यह रक़म शुभ मानी जाती है।', 'A common shagun amount: Indians add ₹1 on top (101, 501, 1,001, 2,100…) when giving cash at weddings, birthdays and festivals — the extra 1 is for good luck.', 'Shagun ki rakam: shaadi, janmdin, tyohar par upar ₹1 jodkar dene ka rivaaj hai — ye shubh maana jaata hai.', 'শগুনের টাকা: বিয়ে, জন্মদিন, উৎসবে ওপরে ₹1 যোগ করে দেওয়ার রীতি — এটা শুভ ধরা হয়।'];
const NOTES = {
  7: ['हफ़्ते में 7 दिन होते हैं; इंद्रधनुष में 7 रंग।', 'A week has 7 days; a rainbow has 7 colours.', 'Hafte mein 7 din hote hain; indradhanush mein 7 rang.', 'সপ্তাহে 7 দিন; রামধনুতে 7 রং।'],
  12: ['साल में 12 महीने और 12 राशियाँ होती हैं; एक दर्जन = 12।', 'A year has 12 months and 12 zodiac signs; a dozen = 12.', 'Saal mein 12 mahine aur 12 rashiyan; ek darjan = 12.', 'বছরে 12 মাস আর 12 রাশি; এক ডজন = 12।'],
  24: ['एक दिन में 24 घंटे होते हैं।', 'A day has 24 hours.', 'Ek din mein 24 ghante hote hain.', 'একদিনে 24 ঘণ্টা।'],
  52: ['साल में लगभग 52 हफ़्ते होते हैं; ताश की गड्डी में 52 पत्ते।', 'A year has about 52 weeks; a deck has 52 playing cards.', 'Saal mein lagbhag 52 hafte; taash ki gaddi mein 52 patte.', 'বছরে প্রায় 52 সপ্তাহ; তাসের প্যাকেটে 52টি তাস।'],
  60: ['1 घंटे में 60 मिनट और 1 मिनट में 60 सेकंड।', 'An hour has 60 minutes and a minute has 60 seconds.', '1 ghante mein 60 minute aur 1 minute mein 60 second.', '1 ঘণ্টায় 60 মিনিট, 1 মিনিটে 60 সেকেন্ড।'],
  100: ['100 = एक सौ; 100 पैसे = 1 रुपया; क्रिकेट में 100 रन = शतक।', '100 = one hundred; 100 paise = 1 rupee; 100 runs in cricket = a century.', '100 = ek sau; 100 paise = 1 rupaya; cricket mein 100 run = shatak (century).', '100 = একশো; 100 পয়সা = 1 টাকা; ক্রিকেটে 100 রান = সেঞ্চুরি।'],
  108: ['108 हिंदू, बौद्ध और जैन परंपरा में शुभ संख्या है — जप माला में 108 मनके होते हैं।', '108 is a sacred number in Hindu, Buddhist and Jain tradition — a prayer mala has 108 beads.', '108 Hindu, Buddh aur Jain parampara mein shubh sankhya hai — jap mala mein 108 manke hote hain.', '108 হিন্দু, বৌদ্ধ ও জৈন ঐতিহ্যে শুভ সংখ্যা — জপমালায় 108টি দানা।'],
  365: ['साल में 365 दिन होते हैं (लीप वर्ष में 366)।', 'A year has 365 days (366 in a leap year).', 'Saal mein 365 din hote hain (leap year mein 366).', 'বছরে 365 দিন (অধিবর্ষে 366)।'],
  100000: ['1,00,000 = 1 लाख = 100 हज़ार (अंग्रेज़ी में one hundred thousand)।', '1,00,000 = 1 lakh = 100 thousand (one hundred thousand).', '1,00,000 = 1 lakh = 100 thousand.', '1,00,000 = 1 লক্ষ = 100 হাজার।'],
  1000000: ['10,00,000 = 10 लाख = 1 मिलियन।', '10,00,000 = 10 lakh = 1 million.', '10,00,000 = 10 lakh = 1 million.', '10,00,000 = 10 লক্ষ = 1 মিলিয়ন।'],
  10000000: ['1,00,00,000 = 1 करोड़ = 10 मिलियन = 100 लाख।', '1,00,00,000 = 1 crore = 10 million = 100 lakh.', '1,00,00,000 = 1 crore = 10 million = 100 lakh.', '1,00,00,000 = 1 কোটি = 10 মিলিয়ন = 100 লক্ষ।'],
  1000000000: ['1,00,00,00,000 = 1 अरब = 100 करोड़ = 1 बिलियन।', '1,00,00,00,000 = 1 arab = 100 crore = 1 billion.', '1,00,00,00,000 = 1 arab = 100 crore = 1 billion.', '1,00,00,00,000 = 100 কোটি = 1 বিলিয়ন।'],
};
[101, 151, 251, 501, 1001, 1100, 2100, 5100, 11000, 21000, 51000].forEach((n) => { NOTES[n] = SHAGUN; });
const LI = { hi: 0, en: 1, hinglish: 2, bn: 3 };

export function nwMore(code, n, NW, esc) {
  const s = S[code], fmt = (x) => NW.indianFmt(x), f = fmt(n), parts = [], faq = [];
  // place value (Indian)
  const ds = String(n).split('').reverse();
  const rows = ds.map((d, i) => [d, i]).filter(([d]) => d !== '0').reverse().map(([d, i]) => `<tr><td><b>${d}</b></td><td>${esc(PL[code][Math.min(i, 9)])}</td><td>${fmt(+d * 10 ** i)}</td></tr>`);
  if (n >= 10) parts.push(`<h2>${esc(s.placeH)}</h2><table class="nw-t"><tr>${s.placeCol.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>${rows.join('')}</table><p>${f} = ${ds.map((d, i) => [d, i]).filter(([d]) => d !== '0').reverse().map(([d, i]) => fmt(+d * 10 ** i)).join(' + ')}</p>`);
  // maths facts
  const facts = [];
  if (n <= 100000) {
    const fs = []; for (let i = 1; i * i <= n; i++) if (n % i === 0) { fs.push(i); if (i * i !== n) fs.push(n / i); }
    fs.sort((a, b) => a - b);
    facts.push(fs.length <= 24 ? s.factors(f, fs.map(fmt).join(', ')) : s.factorCount(f, fs.length));
  }
  const dv = [2, 3, 4, 5, 9, 10].filter((d) => n % d === 0);
  facts.push(dv.length ? s.divBy(f, dv.join(', ')) : s.divNone(f));
  if (n <= 1000) facts.push(s.sq(f, fmt(n * n), fmt(n * n * n)));
  const r = Math.round(Math.sqrt(n)); if (r * r === n && n > 1) facts.push(s.root(f, fmt(r)));
  facts.push(s.halfDouble(n % 2 ? String(n / 2) : fmt(n / 2), fmt(n * 2)));
  const zeros = (String(n).match(/0/g) || []).length;
  facts.push(s.digits(f, String(n).length, zeros));
  parts.push(`<h2>${esc(s.mathH)}</h2><ul>${facts.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`);
  if (s.spell && s.spell(n)) parts.push(`<p>✍️ ${esc(s.spell(n))}</p>`);
  // lakh ↔ million
  if (n >= 100000) parts.push(`<h2>${esc(s.bridgeH)}</h2><p>${esc(s.bridge(f, NW.enIndian(n), NW.enIntl(n)))}</p>`);
  // real note
  if (NOTES[n]) parts.push(`<h2>${esc(s.noteH)}</h2><p>${esc(NOTES[n][LI[code]])}</p>`);
  // FAQ additions
  faq.push(s.fq.even(f, n % 2 === 0));
  if (n <= 1e7) faq.push(s.fq.prime(f, NW.isPrime(n)));
  if (NW.roman(n)) faq.push(s.fq.roman(f, NW.roman(n)));
  if (zeros) faq.push(s.fq.zeros(f, zeros));
  return { html: parts.join('\n'), faq };
}
