/**
 * /sehat/ — daily health guides (user, 1 Jan 2027: diet, routine, exercise habits).
 * HEALTH CONTENT (Google "YMYL"): every fact from a named public-health source (ICMR-NIN Dietary Guidelines for
 * Indians 2024, WHO, MoHFW, FSSAI); no cure claims, no medicine or supplement doses; each page says who should ask a
 * doctor first and lists its sources. Written by the NextGrade team in our own words.
 *
 * Page modules (src/sehat-*.mjs) export `PAGES`, an array of:
 *   { slug, emoji, updated: 'YYYY-MM-DD', sources: [{ url, name }],
 *     hi|en|hinglish: { title, desc, h1, lead, card, sections: [{ h, html }], faq: [[q, a]] } }
 *   `html` is our own trusted markup (p, ul, ol, li, b, table, tr, th, td, a to site paths only).
 */
import { PAGES as DIET } from './sehat-diet.mjs';
import { PAGES as ROUTINE } from './sehat-routine.mjs';
import { PAGES as EXERCISE } from './sehat-exercise.mjs';
import { PAGES as NUTRIENTS } from './sehat-nutrients.mjs';
import { PAGES as FOOD } from './sehat-food.mjs';
import { PAGES as MORE1 } from './sehat-more1.mjs';
import { PAGES as MORE2 } from './sehat-more2.mjs';

export const SEHAT_PAGES = [...DIET, ...ROUTINE, ...EXERCISE, ...NUTRIENTS, ...FOOD, ...MORE1, ...MORE2];
export const SEHAT_LANGS = ['hi', 'en', 'hinglish'];

export const SEHAT_UI = {
  hi: { hub: 'सेहत और दिनचर्या', menu: 'सेहत', title: 'सेहत, डाइट और दिनचर्या — आसान, भरोसेमंद जानकारी | NextGrade', desc: 'भारतीय थाली का डाइट प्लान, सही दिनचर्या, पानी, नींद, घर पर एक्सरसाइज़ और वॉकिंग — ICMR-NIN और WHO की गाइडलाइन पर आधारित, आसान हिंदी में।', lead: 'रोज़ की छोटी आदतें ही सेहत बनाती हैं। यहाँ हर बात सरकारी या मान्य स्वास्थ्य संस्थाओं की गाइडलाइन से मिलाकर लिखी है — कोई चमत्कारी इलाज नहीं, सिर्फ़ वही जो सच में काम आता है।', disc: 'यह जानकारी सामान्य जागरूकता के लिए है, डॉक्टर की सलाह की जगह नहीं। कोई बीमारी, गर्भावस्था या दवा चल रही हो तो बदलाव से पहले डॉक्टर से पूछें।', src: 'स्रोत', upd: 'अपडेट', faq: 'अक्सर पूछे जाने वाले सवाल', more: 'सेहत के और पेज', nuskhe: 'घरेलू नुस्खे', by: 'NextGrade टीम' },
  en: { hub: 'Health and Daily Routine', menu: 'Health', title: 'Health, Diet and Daily Routine — Simple, Trusted Guides | NextGrade', desc: 'An Indian thali diet plan, a healthy daily routine, water, sleep, home exercise and walking — based on ICMR-NIN and WHO guidelines, in simple words.', lead: 'Small daily habits build good health. Every point here is checked against government or recognised health bodies — no miracle cures, only what really helps.', disc: 'This is general information for awareness, not a substitute for a doctor’s advice. If you have an illness, are pregnant or take medicines, ask your doctor before making changes.', src: 'Sources', upd: 'Updated', faq: 'Frequently asked questions', more: 'More health guides', nuskhe: 'Home remedies', by: 'NextGrade team' },
  hinglish: { hub: 'Sehat aur Dincharya', menu: 'Sehat', title: 'Sehat, Diet aur Dincharya — Aasaan, Bharosemand Jaankari | NextGrade', desc: 'Indian thali ka diet plan, sahi dincharya, paani, neend, ghar par exercise aur walking — ICMR-NIN aur WHO ki guidelines par aadhaarit, aasaan bhasha mein.', lead: 'Roz ki chhoti aadatein hi sehat banati hain. Yahan har baat sarkari ya maanya health sansthaon ki guidelines se milakar likhi hai — koi chamatkari ilaaj nahi, sirf wahi jo sach mein kaam aata hai.', disc: 'Yeh jaankari saamanya jaagrukta ke liye hai, doctor ki salah ki jagah nahi. Koi bimari, pregnancy ya dawa chal rahi ho to badlaav se pehle doctor se poochein.', src: 'Srot (sources)', upd: 'Update', faq: 'Aksar poochhe jaane wale sawaal', more: 'Sehat ke aur page', nuskhe: 'Gharelu nuskhe', by: 'NextGrade team' },
};

const HOW = {"hi": {"h": "हम सेहत के पेज कैसे लिखते हैं", "p": ["सेहत की ग़लत जानकारी नुक़सान कर सकती है, इसलिए इस हिस्से के हर पेज के लिए हमारे कुछ पक्के नियम हैं।", "<b>स्रोत:</b> हर अंक और हर सलाह किसी सरकारी या मान्य संस्था से मिलाकर लिखी जाती है — जैसे ICMR-राष्ट्रीय पोषण संस्थान (ICMR-NIN) की भारतीयों के लिए आहार गाइडलाइन 2024, विश्व स्वास्थ्य संगठन (WHO), स्वास्थ्य मंत्रालय (MoHFW/NCDC) और FSSAI। हर पेज के नीचे उसके स्रोतों की पूरी सूची और लिंक है, ताकि आप ख़ुद भी पढ़ सकें।", "<b>क्या नहीं लिखते:</b> किसी बीमारी को ठीक करने का दावा, दवा या सप्लीमेंट की मात्रा, और ऐसी बातें जिनका भरोसेमंद सबूत नहीं मिला। जहाँ अलग-अलग संस्थाओं की राय अलग है, वहाँ हम यह साफ़ लिखते हैं।", "<b>डॉक्टर कब:</b> हर पेज पर लिखा है कि किन लोगों को बदलाव से पहले डॉक्टर से पूछना चाहिए — जैसे डायबिटीज़, BP, किडनी या दिल की बीमारी, गर्भावस्था, छोटे बच्चे और बुज़ुर्ग।", "<b>अपडेट:</b> हर पेज पर लिखी तारीख़ वह दिन है जब उसकी जानकारी आख़िरी बार जाँची गई। गाइडलाइन बदलने पर हम पेज बदलते हैं। कोई ग़लती दिखे तो हमारे संपर्क पेज से बताएँ।", "यहाँ के पेज NextGrade टीम लिखती है। ये आपकी जानकारी बढ़ाने के लिए हैं — इलाज के लिए हमेशा डॉक्टर से मिलें।"]}, "en": {"h": "How we write our health pages", "p": ["Wrong health advice can do harm, so every page in this section follows a few firm rules.", "<b>Sources:</b> every number and every piece of advice is checked against a government or recognised body — such as the ICMR–National Institute of Nutrition (ICMR-NIN) Dietary Guidelines for Indians 2024, the World Health Organization (WHO), India’s Ministry of Health (MoHFW/NCDC) and FSSAI. Each page ends with its full list of sources and links, so you can read them yourself.", "<b>What we don’t write:</b> claims that something cures a disease, doses of medicines or supplements, and anything we could not find good evidence for. Where expert bodies disagree, we say so plainly.", "<b>When to see a doctor:</b> every page says who should ask a doctor before making changes — for example people with diabetes, high BP, kidney or heart disease, pregnant women, young children and older people.", "<b>Updates:</b> the date on each page is the day its facts were last checked. When guidelines change, we change the page. If you spot a mistake, please tell us through our contact page.", "These pages are written by the NextGrade team. They are here to help you understand — for treatment, always see a doctor."]}, "hinglish": {"h": "Hum sehat ke page kaise likhte hain", "p": ["Sehat ki galat jaankari nuksaan kar sakti hai, isliye is hisse ke har page ke liye hamare kuch pakke niyam hain.", "<b>Srot:</b> har ank aur har salah kisi sarkari ya maanya sanstha se milakar likhi jaati hai — jaise ICMR-National Institute of Nutrition (ICMR-NIN) ki Bharatiyon ke liye aahaar guideline 2024, World Health Organization (WHO), Swasthya Mantralaya (MoHFW/NCDC) aur FSSAI. Har page ke neeche uske srot ki poori list aur link hai, taaki aap khud bhi padh sakein.", "<b>Kya nahi likhte:</b> kisi bimari ko theek karne ka daava, dawa ya supplement ki matra, aur aisi baatein jinka bharosemand saboot nahi mila. Jahan alag-alag sansthaon ki raay alag hai, wahan hum yeh saaf likhte hain.", "<b>Doctor kab:</b> har page par likha hai ki kin logon ko badlaav se pehle doctor se poochna chahiye — jaise diabetes, BP, kidney ya dil ki bimari, pregnancy, chhote bachche aur buzurg.", "<b>Update:</b> har page par likhi tareekh woh din hai jab uski jaankari aakhri baar jaanchi gayi. Guideline badalne par hum page badalte hain. Koi galti dikhe to hamare contact page se batayein.", "Yahan ke page NextGrade team likhti hai. Yeh aapki jaankari badhane ke liye hain — ilaaj ke liye hamesha doctor se milein."]}}; // trusted own markup (<b> only)

const CSS = '<style>.sh-warn{background:#fff7e6;border:1px solid #f0c36d;border-radius:12px;padding:10px 14px;font-size:15px}.sh-src{font-size:14px}.sh-src li{margin:4px 0}.article table{border-collapse:collapse;width:100%;margin:10px 0;font-size:15px}.article th,.article td{border:1px solid var(--line);padding:6px 8px;text-align:left;vertical-align:top}.article th{background:var(--surface)}</style>';

export function buildSehat(L, { page, write, P, esc, T, breadcrumbLd, articleLd, LANGS }) {
  const code = L.code;
  if (!SEHAT_LANGS.includes(code)) return;
  const U = SEHAT_UI[code], hub = '/sehat/';
  const GL = LANGS.filter((l) => SEHAT_LANGS.includes(l.code)); // hreflang only to the languages we wrote
  const card = (pg) => `<a class="card" href="${P(L, `${hub}${pg.slug}/`)}"><span class="emoji" aria-hidden="true">${pg.emoji}</span><h3>${esc(pg[code].h1.replace(/^\S+\s/, ''))}</h3><p>${esc(pg[code].card)}</p></a>`;
  write(L, hub, page(L, {
    path: hub, title: U.title, description: U.desc, langs: GL,
    jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [U.hub, hub]])],
    body: `${CSS}<div class="wrap narrow article">
<p class="crumbs"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › ${esc(U.hub)}</p>
<h1>💪 ${esc(U.hub)}</h1>
<p class="lead">${esc(U.lead)}</p>
<div class="grid">${SEHAT_PAGES.map(card).join('')}<a class="card" href="${P(L, '/nuskhe/')}"><span class="emoji" aria-hidden="true">🌿</span><h3>${esc(U.nuskhe)}</h3><p></p></a></div>
<h2>${esc(HOW[code].h)}</h2>
${HOW[code].p.map((t) => `<p>${t.replace('संपर्क पेज', `<a href="${P(L, '/contact/')}">संपर्क पेज</a>`).replace('contact page', `<a href="${P(L, '/contact/')}">contact page</a>`)}</p>`).join('\n')}
<p class="sh-warn">⚠️ ${esc(U.disc)}</p>
</div>`,
  }));
  for (const pg of SEHAT_PAGES) {
    const x = pg[code], path = `${hub}${pg.slug}/`, name = x.h1.replace(/^\S+\s/, '');
    const others = SEHAT_PAGES.filter((o) => o !== pg);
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
