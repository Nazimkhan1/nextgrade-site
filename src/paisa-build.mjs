/**
 * /paisa/ — money guides (1 Jan 2027: CIBIL score, PPF vs FD, FD vs RD, how EMI is calculated, TDS on FD interest).
 * MONEY CONTENT (Google "YMYL"): every rule and number from an official source (RBI, Income Tax Department, India
 * Post / NSI, DICGC, PIB); no investment advice, no product or bank recommended or sold; rates change, so each page
 * says "check the current rate with your bank / post office" and shows the date its facts were checked.
 * Facts and their sources: MY-PLANS/traffic/FACTS-PAISA-2027-01-01.md. Written by the NextGrade team in our own words.
 *
 * Page modules export `PAGES`, the same shape as the /sehat/ pages:
 *   { slug, emoji, updated: 'YYYY-MM-DD', sources: [{ url, name }],
 *     hi|en|hinglish: { title, desc, h1, lead, card, sections: [{ h, html }], faq: [[q, a]] } }
 *   `html` is our own trusted markup (p, ul, ol, li, b, table, tr, th, td, a to site paths only).
 */
import { PAGES as GUIDES } from './paisa-guides.mjs';

export const PAISA_PAGES = GUIDES;
export const PAISA_LANGS = ['hi', 'en', 'hinglish'];

export const PAISA_UI = {
  hi: { hub: 'पैसे की समझ', menu: 'पैसे की गाइड', title: 'पैसे की आसान गाइड — CIBIL, PPF, FD, RD, EMI और TDS | NextGrade', desc: 'CIBIL स्कोर, PPF या FD, FD या RD, EMI का हिसाब और FD पर TDS — RBI, आयकर विभाग और डाकघर के नियमों से मिलाकर, आसान हिंदी में। कोई प्रोडक्ट नहीं बेचते।', lead: 'बचत, लोन और टैक्स के नियम समझ में आ जाएँ तो ग़लत फ़ैसले से बचना आसान हो जाता है। यहाँ हर नियम सरकारी स्रोत से मिलाकर लिखा है, और हर पेज से जुड़ा कैलकुलेटर भी है।', disc: 'यह सामान्य जानकारी है, निवेश या टैक्स की सलाह नहीं। ब्याज दरें और नियम बदलते रहते हैं — पेज पर लिखी तारीख़ तक के नियम हैं। पैसा लगाने से पहले अपने बैंक, डाकघर या टैक्स सलाहकार से ताज़ा जानकारी लें।', src: 'स्रोत', faq: 'अक्सर पूछे जाने वाले सवाल', more: 'पैसे की और गाइड', calc: 'सभी कैलकुलेटर' },
  en: { hub: 'Money Basics', menu: 'Money guides', title: 'Simple Money Guides — CIBIL, PPF, FD, RD, EMI and TDS | NextGrade', desc: 'CIBIL score, PPF or FD, FD or RD, how EMI works and TDS on FD interest — checked against RBI, Income Tax Department and India Post rules. We sell nothing.', lead: 'When you understand the rules of saving, loans and tax, it is much easier to avoid a costly mistake. Every rule here is checked against an official source, and each guide links to a calculator you can try.', disc: 'This is general information, not investment or tax advice. Interest rates and rules change — this page shows the rules as on the date given. Before you put in money, confirm the latest details with your bank, post office or a tax adviser.', src: 'Sources', faq: 'Frequently asked questions', more: 'More money guides', calc: 'All calculators' },
  hinglish: { hub: 'Paise ki Samajh', menu: 'Paise ki guide', title: 'Paise ki Aasaan Guide — CIBIL, PPF, FD, RD, EMI aur TDS | NextGrade', desc: 'CIBIL score, PPF ya FD, FD ya RD, EMI ka hisaab aur FD par TDS — RBI, Income Tax Department aur Post Office ke niyamon se milakar. Koi product nahi bechte.', lead: 'Bachat, loan aur tax ke niyam samajh aa jaayein to galat faisle se bachna aasaan ho jaata hai. Yahan har niyam sarkari srot se milakar likha hai, aur har page ke saath uska calculator bhi hai.', disc: 'Yeh saamanya jaankari hai, nivesh ya tax ki salah nahi. Byaaj dar aur niyam badalte rehte hain — page par likhi tareekh tak ke niyam hain. Paisa lagane se pehle apne bank, post office ya tax salahkaar se taaza jaankari lein.', src: 'Srot (sources)', faq: 'Aksar poochhe jaane wale sawaal', more: 'Paise ki aur guide', calc: 'Sabhi calculators' },
};

const HOW = {
  hi: { h: 'हम पैसे के पेज कैसे लिखते हैं', p: [
    'पैसे से जुड़ी ग़लत जानकारी से सीधा नुक़सान हो सकता है, इसलिए इस हिस्से के हर पेज के लिए हमारे पक्के नियम हैं।',
    '<b>सिर्फ़ सरकारी स्रोत:</b> हर नियम और हर अंक भारतीय रिज़र्व बैंक (RBI), आयकर विभाग, डाक विभाग (India Post) / राष्ट्रीय बचत संस्थान, DICGC या PIB की सूचना से मिलाकर लिखा जाता है। हर पेज के नीचे उसके स्रोत के लिंक हैं।',
    '<b>कोई सलाह नहीं, कुछ बेचते नहीं:</b> हम यह नहीं बताते कि आपको कौन-सी स्कीम, बैंक या लोन लेना चाहिए। हम सिर्फ़ यह समझाते हैं कि चीज़ें कैसे काम करती हैं और तुलना कैसे करें। किसी बैंक या कंपनी से हमें पैसे नहीं मिलते।',
    '<b>दरें बदलती हैं:</b> FD, RD और छोटी बचत योजनाओं की ब्याज दरें बदलती रहती हैं। जहाँ हम कोई दर लिखते हैं, साथ में यह भी लिखते हैं कि वह किस तारीख़ या तिमाही की है। पैसा लगाने से पहले बैंक या डाकघर से ताज़ा दर ज़रूर पूछें।',
    '<b>उदाहरण:</b> EMI और ब्याज के उदाहरण हमने ख़ुद गिनकर जाँचे हैं। असली रक़म बैंक के तरीक़े, तारीख़ों और फ़ीस से थोड़ी अलग हो सकती है।',
    '<b>अपडेट:</b> हर पेज पर लिखी तारीख़ वह दिन है जब उसके नियम आख़िरी बार जाँचे गए। कोई ग़लती दिखे तो हमारे संपर्क पेज से बताएँ।',
  ] },
  en: { h: 'How we write our money pages', p: [
    'Wrong money information can cost you directly, so every page in this section follows firm rules.',
    '<b>Official sources only:</b> every rule and number is checked against the Reserve Bank of India (RBI), the Income Tax Department, India Post / the National Savings Institute, DICGC or PIB. Each page ends with links to its sources.',
    '<b>No advice, nothing to sell:</b> we do not tell you which scheme, bank or loan to pick. We explain how things work and how to compare them. No bank or company pays us.',
    '<b>Rates change:</b> interest rates on FDs, RDs and small savings schemes keep changing. Wherever we give a rate, we say which date or quarter it is for. Always ask your bank or post office for the current rate before you invest.',
    '<b>Examples:</b> we worked out every EMI and interest example ourselves and checked it. The real amount can differ slightly because of the bank’s method, dates and fees.',
    '<b>Updates:</b> the date on each page is the day its rules were last checked. If you spot a mistake, please tell us through our contact page.',
  ] },
  hinglish: { h: 'Hum paise ke page kaise likhte hain', p: [
    'Paise se judi galat jaankari se seedha nuksaan ho sakta hai, isliye is hisse ke har page ke liye hamare pakke niyam hain.',
    '<b>Sirf sarkari srot:</b> har niyam aur har ank Reserve Bank of India (RBI), Income Tax Department, India Post / National Savings Institute, DICGC ya PIB ki soochna se milakar likha jaata hai. Har page ke neeche uske srot ke link hain.',
    '<b>Koi salah nahi, kuch bechte nahi:</b> hum yeh nahi batate ki aapko kaunsi scheme, bank ya loan lena chahiye. Hum sirf samjhate hain ki cheezein kaise kaam karti hain aur tulna kaise karein. Kisi bank ya company se humein paise nahi milte.',
    '<b>Dar badalti hai:</b> FD, RD aur chhoti bachat yojanaon ki byaaj dar badalti rehti hai. Jahan hum koi dar likhte hain, saath mein yeh bhi likhte hain ki woh kis tareekh ya quarter ki hai. Paisa lagane se pehle bank ya post office se taaza dar zaroor poochhein.',
    '<b>Udaharan:</b> EMI aur byaaj ke udaharan humne khud gin kar jaanche hain. Asli rakam bank ke tareeke, tareekhon aur fees se thodi alag ho sakti hai.',
    '<b>Update:</b> har page par likhi tareekh woh din hai jab uske niyam aakhri baar jaanche gaye. Koi galti dikhe to hamare contact page se batayein.',
  ] },
}; // trusted own markup (<b> only)

const CSS = '<style>.sh-warn{background:#fff7e6;border:1px solid #f0c36d;border-radius:12px;padding:10px 14px;font-size:15px}.sh-src{font-size:14px}.sh-src li{margin:4px 0}.article table{border-collapse:collapse;width:100%;margin:10px 0;font-size:15px}.article th,.article td{border:1px solid var(--line);padding:6px 8px;text-align:left;vertical-align:top}.article th{background:var(--surface)}</style>';

export function buildPaisa(L, { page, write, P, esc, T, breadcrumbLd, articleLd, LANGS }) {
  const code = L.code;
  if (!PAISA_LANGS.includes(code)) return;
  const U = PAISA_UI[code], hub = '/paisa/';
  const GL = LANGS.filter((l) => PAISA_LANGS.includes(l.code)); // hreflang only to the languages we wrote
  const card = (pg) => `<a class="card" href="${P(L, `${hub}${pg.slug}/`)}"><span class="emoji" aria-hidden="true">${pg.emoji}</span><h3>${esc(pg[code].h1.replace(/^\S+\s/, ''))}</h3><p>${esc(pg[code].card)}</p></a>`;
  write(L, hub, page(L, {
    path: hub, title: U.title, description: U.desc, langs: GL,
    jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [U.hub, hub]])],
    body: `${CSS}<div class="wrap narrow article">
<p class="crumbs"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › ${esc(U.hub)}</p>
<h1>💰 ${esc(U.hub)}</h1>
<p class="lead">${esc(U.lead)}</p>
<div class="grid">${PAISA_PAGES.map(card).join('')}<a class="card" href="${P(L, '/calculator/')}"><span class="emoji" aria-hidden="true">🧮</span><h3>${esc(U.calc)}</h3><p></p></a></div>
<h2>${esc(HOW[code].h)}</h2>
${HOW[code].p.map((t) => `<p>${t.replace('संपर्क पेज', `<a href="${P(L, '/contact/')}">संपर्क पेज</a>`).replace('contact page', `<a href="${P(L, '/contact/')}">contact page</a>`)}</p>`).join('\n')}
<p class="sh-warn">⚠️ ${esc(U.disc)}</p>
</div>`,
  }));
  for (const pg of PAISA_PAGES) {
    const x = pg[code], path = `${hub}${pg.slug}/`, name = x.h1.replace(/^\S+\s/, '');
    const others = PAISA_PAGES.filter((o) => o !== pg);
    write(L, path, page(L, {
      path, title: x.title, description: x.desc, langs: GL,
      jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [U.hub, hub], [name, path]]), articleLd(L, name, path),
        { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: x.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }],
      body: `${CSS}<div class="wrap narrow article">
<p class="crumbs"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › <a href="${P(L, hub)}">${esc(U.hub)}</a> › ${esc(name)}</p>
<h1>${esc(x.h1)}</h1>
<p class="lead">${esc(x.lead)}</p>
<p class="sh-warn">⚠️ ${esc(U.disc)}</p>
${x.sections.map((s) => `<h2>${esc(s.h)}</h2>\n${s.html}`).join('\n')}
<h2>${esc(U.faq)}</h2>
${x.faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('\n')}
<h2>${esc(U.src)}</h2>
<ul class="sh-src">${pg.sources.map((s) => `<li><a href="${esc(s.url)}" rel="noopener" target="_blank">${esc(s.name)}</a></li>`).join('')}</ul>
<p class="sh-warn">⚠️ ${esc(U.disc)}</p>
<h2>${esc(U.more)}</h2>
<div class="grid">${others.map(card).join('')}</div>
</div>`,
    }));
  }
}
