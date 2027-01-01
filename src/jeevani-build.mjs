/**
 * /jeevan-parichay/ — life sketches of Hindi poets and writers for board-exam students (1 Jan 2027).
 * Class 10 and 12 Hindi papers ask "kavi / lekhak ka jeevan parichay". Each page: quick facts, life, education,
 * works, language and style, place in literature, and a model exam answer — in our own words, never a textbook's.
 * Where old dates are disputed (Kabir, Surdas, Tulsidas) the page says so and gives the commonly taught years.
 * Facts and sources: MY-PLANS/traffic/FACTS-JEEVANI-*.md.
 *
 * Page modules (src/jeevani-a.mjs, src/jeevani-b.mjs) export arrays in the /sehat/ page shape:
 *   { slug, emoji, updated: 'YYYY-MM-DD', sources: [{ url, name }],
 *     hi|en|hinglish: { title, desc, h1, lead, card, sections: [{ h, html }], faq: [[q, a]] } }
 *   `html` is our own trusted markup (p, ul, ol, li, b, table, tr, th, td, a to site paths only).
 */
import { JEEVANI_A } from './jeevani-a.mjs';
import { JEEVANI_B } from './jeevani-b.mjs';

export const JEEVANI_PAGES = [...JEEVANI_A, ...JEEVANI_B];
export const JEEVANI_LANGS = ['hi', 'en', 'hinglish'];

export const JEEVANI_UI = {
  hi: {
    hub: 'कवि और लेखक का जीवन परिचय', menu: 'जीवन परिचय',
    title: 'जीवन परिचय — कबीर, तुलसी, सूर, प्रेमचंद, महादेवी | NextGrade',
    desc: 'हिंदी के कवियों और लेखकों का जीवन परिचय: जन्म, शिक्षा, रचनाएँ, भाषा-शैली और साहित्य में स्थान — कक्षा 10 और 12 की परीक्षा के लिए आसान भाषा में।',
    lead: 'बोर्ड परीक्षा में हिंदी के पेपर में लगभग हर साल किसी कवि या लेखक का जीवन परिचय पूछा जाता है। यहाँ हर पेज पर एक छोटी तालिका, पूरा जीवन परिचय और परीक्षा में लिखने लायक़ एक नमूना उत्तर है।',
    howH: 'परीक्षा में जीवन परिचय कैसे लिखें',
    how: [
      'जीवन परिचय का उत्तर आम तौर पर 80 से 150 शब्दों का होता है (अपने बोर्ड और अंकों के हिसाब से)। उत्तर को पाँच छोटे हिस्सों में बाँट लें, तो कुछ छूटता नहीं और परीक्षक को पढ़ने में आसानी होती है।',
      '<b>1. जन्म:</b> जन्म का वर्ष और स्थान, माता-पिता का नाम (अगर पता हो)। जहाँ तारीख़ पर विद्वानों में मतभेद है, वहाँ लिखें "माना जाता है"।',
      '<b>2. शिक्षा और जीवन:</b> गुरु, पढ़ाई, नौकरी या जीवन की कोई बड़ी घटना — दो-तीन वाक्य काफ़ी हैं।',
      '<b>3. रचनाएँ:</b> तीन-चार प्रमुख रचनाओं के नाम। सबसे मशहूर रचना सबसे पहले लिखें।',
      '<b>4. भाषा-शैली:</b> किस भाषा में लिखा (अवधी, ब्रज, खड़ी बोली, सधुक्कड़ी) और शैली की एक-दो ख़ास बातें।',
      '<b>5. साहित्य में स्थान:</b> एक वाक्य में बताएँ कि हिंदी साहित्य में उनकी पहचान क्या है, और मृत्यु का वर्ष।',
      'नाम, वर्ष और रचनाओं के नामों को रेखांकित (underline) करें। बहुत लंबी कहानी न लिखें — परीक्षक तथ्य और क्रम देखता है।',
    ],
    factsH: 'हम तथ्य कैसे जाँचते हैं',
    facts: 'हर तारीख़ और रचना का नाम मान्य स्रोतों (जैसे Britannica, साहित्य अकादमी, सरकारी प्रकाशन) से मिलाया गया है और हर पेज के नीचे स्रोतों की सूची है। पुराने कवियों की जन्म-तिथि पर विद्वानों में मतभेद है; वहाँ हम वही वर्ष लिखते हैं जो आम तौर पर पढ़ाया जाता है और साफ़ बताते हैं कि यह "माना जाता है"। आपकी किताब में कोई वर्ष अलग हो तो परीक्षा में किताब वाला ही लिखें। कोई ग़लती दिखे तो हमें संपर्क पेज से बताएँ।',
    src: 'स्रोत', faq: 'अक्सर पूछे जाने वाले सवाल', more: 'और जीवन परिचय', nibandh: 'निबंध भी पढ़ें',
  },
  en: {
    hub: 'Life Sketches of Hindi Poets and Writers', menu: 'Jeevan Parichay',
    title: 'Jeevan Parichay — Kabir, Tulsidas, Surdas, Premchand | NextGrade',
    desc: 'Life sketches of Hindi poets and writers: birth, education, works, language and style, and place in literature — simple notes for Class 10 and 12 exams.',
    lead: 'Almost every year, the board exam Hindi paper asks for the life sketch (jeevan parichay) of a poet or writer. Each page here has a quick-facts table, the full life sketch and a model answer you can learn from.',
    howH: 'How to write a jeevan parichay in the exam',
    how: [
      'A life-sketch answer is usually 80 to 150 words, depending on your board and the marks. Split it into five short parts so nothing is missed and the examiner can read it easily.',
      '<b>1. Birth:</b> year and place of birth, and the parents’ names if known. Where scholars disagree on the date, write "it is believed".',
      '<b>2. Education and life:</b> teacher (guru), studies, job or one big event in life — two or three sentences are enough.',
      '<b>3. Works:</b> names of three or four main works, the best-known one first.',
      '<b>4. Language and style:</b> the language used (Awadhi, Braj, Khari Boli, Sadhukkadi) and one or two features of the style.',
      '<b>5. Place in literature:</b> one sentence on what they are known for in Hindi literature, and the year of death.',
      'Underline names, years and titles of works. Do not write a long story — the examiner looks for facts in the right order.',
    ],
    factsH: 'How we check facts',
    facts: 'Every date and title is checked against recognised sources (such as Britannica, the Sahitya Akademi and government publications), listed at the end of each page. Scholars disagree on the birth dates of the old poets; there we give the years usually taught and say clearly that they are "believed". If your textbook gives a different year, use the textbook’s year in the exam. If you spot a mistake, tell us through the contact page.',
    src: 'Sources', faq: 'Frequently asked questions', more: 'More life sketches', nibandh: 'Also read the essays',
  },
  hinglish: {
    hub: 'Kavi aur Lekhak ka Jeevan Parichay', menu: 'Jeevan Parichay',
    title: 'Jeevan Parichay — Kabir, Tulsi, Sur, Premchand, Mahadevi | NextGrade',
    desc: 'Hindi ke kaviyon aur lekhakon ka jeevan parichay: janm, shiksha, rachnayein, bhasha-shaili aur sahitya mein sthan — Class 10 aur 12 exam ke liye aasaan bhasha mein.',
    lead: 'Board exam ke Hindi paper mein lagbhag har saal kisi kavi ya lekhak ka jeevan parichay poochha jaata hai. Yahan har page par ek chhoti table, poora jeevan parichay aur exam mein likhne layak ek namoona uttar hai.',
    howH: 'Exam mein jeevan parichay kaise likhein',
    how: [
      'Jeevan parichay ka uttar aam taur par 80 se 150 shabdon ka hota hai (apne board aur ankon ke hisaab se). Uttar ko paanch chhote hisson mein baant lein, to kuch chhootta nahi aur examiner ko padhne mein aasaani hoti hai.',
      '<b>1. Janm:</b> janm ka varsh aur sthan, mata-pita ka naam (agar pata ho). Jahan tareekh par vidwanon mein matbhed hai, wahan likhein "maana jaata hai".',
      '<b>2. Shiksha aur jeevan:</b> guru, padhai, naukri ya jeevan ki koi badi ghatna — do-teen vakya kaafi hain.',
      '<b>3. Rachnayein:</b> teen-chaar pramukh rachnaon ke naam. Sabse mashhoor rachna sabse pehle likhein.',
      '<b>4. Bhasha-shaili:</b> kis bhasha mein likha (Awadhi, Braj, Khadi Boli, Sadhukkadi) aur shaili ki ek-do khaas baatein.',
      '<b>5. Sahitya mein sthan:</b> ek vakya mein batayein ki Hindi sahitya mein unki pehchaan kya hai, aur mrityu ka varsh.',
      'Naam, varsh aur rachnaon ke naam underline karein. Bahut lambi kahani na likhein — examiner tathya aur kram dekhta hai.',
    ],
    factsH: 'Hum tathya kaise jaanchte hain',
    facts: 'Har tareekh aur rachna ka naam maanya sroton (jaise Britannica, Sahitya Akademi, sarkari prakashan) se milaya gaya hai aur har page ke neeche sroton ki list hai. Purane kaviyon ki janm-tithi par vidwanon mein matbhed hai; wahan hum wahi varsh likhte hain jo aam taur par padhaya jaata hai aur saaf batate hain ki yeh "maana jaata hai". Aapki kitaab mein koi varsh alag ho to exam mein kitaab wala hi likhein. Koi galti dikhe to humein contact page se batayein.',
    src: 'Srot (sources)', faq: 'Aksar poochhe jaane wale sawaal', more: 'Aur jeevan parichay', nibandh: 'Nibandh bhi padhein',
  },
};

const CSS = '<style>.jp-note{background:var(--soft);border:1px solid var(--line);border-radius:12px;padding:10px 14px;font-size:15px}.jp-src{font-size:14px}.jp-src li{margin:4px 0}.article table{border-collapse:collapse;width:100%;margin:10px 0;font-size:15px}.article th,.article td{border:1px solid var(--line);padding:6px 8px;text-align:left;vertical-align:top}.article th{background:var(--surface);width:34%}.jp-ans{border-left:4px solid var(--brand);padding:8px 14px;background:var(--surface);border-radius:0 12px 12px 0}</style>';

export function buildJeevani(L, { page, write, P, esc, T, breadcrumbLd, articleLd, LANGS }) {
  const code = L.code;
  if (!JEEVANI_LANGS.includes(code)) return;
  const U = JEEVANI_UI[code], hub = '/jeevan-parichay/';
  const GL = LANGS.filter((l) => JEEVANI_LANGS.includes(l.code)); // hreflang only to the languages we wrote
  const card = (pg) => `<a class="card" href="${P(L, `${hub}${pg.slug}/`)}"><span class="emoji" aria-hidden="true">${pg.emoji}</span><h3>${esc(pg[code].h1.replace(/^\S+\s/, ''))}</h3><p>${esc(pg[code].card)}</p></a>`;
  const contact = (t) => t.replace('संपर्क पेज', `<a href="${P(L, '/contact/')}">संपर्क पेज</a>`).replace('contact page', `<a href="${P(L, '/contact/')}">contact page</a>`);
  write(L, hub, page(L, {
    path: hub, title: U.title, description: U.desc, langs: GL,
    jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [U.hub, hub]])],
    body: `${CSS}<div class="wrap narrow article">
<p class="crumbs"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › ${esc(U.hub)}</p>
<h1>📜 ${esc(U.hub)}</h1>
<p class="lead">${esc(U.lead)}</p>
<div class="grid">${JEEVANI_PAGES.map(card).join('')}</div>
<h2>${esc(U.howH)}</h2>
${U.how.map((t) => `<p>${t}</p>`).join('\n')}
<h2>${esc(U.factsH)}</h2>
<p class="jp-note">${contact(esc(U.facts))}</p>
<p><a class="btn btn-ghost" href="${P(L, '/nibandh/')}">📝 ${esc(U.nibandh)}</a></p>
</div>`,
  }));
  for (const pg of JEEVANI_PAGES) {
    const x = pg[code], path = `${hub}${pg.slug}/`, name = x.h1.replace(/^\S+\s/, '');
    const others = JEEVANI_PAGES.filter((o) => o !== pg);
    write(L, path, page(L, {
      path, title: x.title, description: x.desc, langs: GL,
      jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [U.hub, hub], [name, path]]), articleLd(L, name, path),
        { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: x.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }],
      body: `${CSS}<div class="wrap narrow article">
<p class="crumbs"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › <a href="${P(L, hub)}">${esc(U.hub)}</a> › ${esc(name)}</p>
<h1>${esc(x.h1)}</h1>
<p class="lead">${esc(x.lead)}</p>
${x.sections.map((s) => `<h2>${esc(s.h)}</h2>\n${s.html}`).join('\n')}
<h2>${esc(U.faq)}</h2>
${x.faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('\n')}
<h2>${esc(U.src)}</h2>
<ul class="jp-src">${pg.sources.map((s) => `<li><a href="${esc(s.url)}" rel="noopener" target="_blank">${esc(s.name)}</a></li>`).join('')}</ul>
<p class="jp-note">${contact(esc(U.facts))}</p>
<h2>${esc(U.more)}</h2>
<div class="grid">${others.map(card).join('')}<a class="card" href="${P(L, hub)}"><span class="emoji" aria-hidden="true">📜</span><h3>${esc(U.hub)}</h3><p>${esc(U.howH)}</p></a></div>
</div>`,
    }));
  }
}
