/** Pages for src/regional-wishes.mjs: /wishes/<language>/ and /wishes/<language>/<festival>/ (8 Indian languages).
 * One page per language (no translations of each other): English site chrome, content and <html lang> in the language. */
import { RLANGS, RFEST } from './regional-wishes.mjs';
import { DATES } from './festival-dates.mjs';

export { RLANGS };
const todayIST = () => new Date(Date.now() + 5.5 * 3600e3).toISOString().slice(0, 10);
const nextDate = (key) => (DATES[key] || []).map((x) => x.d).filter((d) => d >= todayIST()).sort()[0];


// A3 (audit 3 Dec 2026: hubs ~60 words, festival pages ~100): an English section on every page, for readers who
// speak the language but read English more easily (also abroad). Speakers = Census 2011 mother tongue.
const ABOUT = {
  mr: { sp: '8.3 crore (83 million)', where: 'Maharashtra and Goa', script: 'Devanagari', w: ['शुभेच्छा', 'shubhechchha', 'good wishes'], p: ['हार्दिक शुभेच्छा', 'hardik shubhechchha', 'heartfelt wishes'] },
  gu: { sp: '5.5 crore (55 million)', where: 'Gujarat and Dadra & Nagar Haveli and Daman & Diu', script: 'Gujarati', w: ['શુભેચ્છા', 'shubhechchha', 'good wishes'], p: ['સાલ મુબારક', 'saal mubarak', 'happy new year (said on Bestu Varas)'] },
  ta: { sp: '6.9 crore (69 million)', where: 'Tamil Nadu and Puducherry (also Sri Lanka, Singapore and Malaysia)', script: 'Tamil', w: ['வாழ்த்துகள்', 'vazhthukkal', 'wishes, greetings'], p: ['இனிய நல்வாழ்த்துகள்', 'iniya nalvazhthukkal', 'sweet good wishes'] },
  te: { sp: '8.1 crore (81 million)', where: 'Andhra Pradesh and Telangana', script: 'Telugu', w: ['శుభాకాంక్షలు', 'shubhakankshalu', 'good wishes'], p: ['హృదయపూర్వక శుభాకాంక్షలు', 'hrudayapoorvaka shubhakankshalu', 'heartfelt wishes'] },
  kn: { sp: '4.4 crore (44 million)', where: 'Karnataka', script: 'Kannada', w: ['ಶುಭಾಶಯಗಳು', 'shubhashayagalu', 'good wishes'], p: ['ಹಬ್ಬದ ಶುಭಾಶಯಗಳು', 'habbada shubhashayagalu', 'festival wishes'] },
  ml: { sp: '3.5 crore (35 million)', where: 'Kerala and Lakshadweep (and Mahe, Puducherry)', script: 'Malayalam', w: ['ആശംസകൾ', 'aashamsakal', 'wishes'], p: ['ഹൃദയം നിറഞ്ഞ ആശംസകൾ', 'hridayam niranja aashamsakal', 'heartfelt wishes'] },
  pa: { sp: '3.3 crore (33 million) in India', where: 'Punjab, Chandigarh, Haryana and Delhi', script: 'Gurmukhi', w: ['ਵਧਾਈਆਂ', 'vadhaiyan', 'congratulations, wishes'], p: ['ਲੱਖ ਲੱਖ ਵਧਾਈਆਂ', 'lakh lakh vadhaiyan', 'lakhs of wishes'] },
  or: { sp: '3.8 crore (38 million)', where: 'Odisha', script: 'Odia', w: ['ଶୁଭେଚ୍ଛା', 'shubhechha', 'good wishes'], p: ['ହାର୍ଦ୍ଦିକ ଶୁଭେଚ୍ଛା', 'hardika shubhechha', 'heartfelt wishes'] },
};
const enDate = (key) => { const d = key && nextDate(key); return d ? new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', weekday: 'long', timeZone: 'UTC' }).format(new Date(`${d}T00:00:00Z`)) : ''; };
const faqHtml = (esc, faq) => `<div class="faq">${faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>`;
const faqLd = (faq) => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });

export function buildRegionalWishes(EN, { page, write, esc, T, breadcrumbLd, liveFest = new Set() }) {
  const P = (_, p) => p;
  for (const rl of RLANGS) {
    const L = { ...EN, prefix: '', html: rl.html, hreflang: rl.html }, U = rl.ui, hub = `/wishes/${rl.slug}/`, list = RFEST[rl.code];
    const fonts = rl.font ? `&family=${rl.font}:wght@400;700` : '';
    const style = `<style>.rw .wish-list li{flex-wrap:wrap;gap:8px}.rw .wish-list li>span{flex:1 1 100%}.rw main,.rw .wish-list{font-family:${rl.font ? `"${rl.font.replace(/\+/g, ' ')}",` : ''}"Noto Sans Devanagari",system-ui,sans-serif}</style>`;
    const dateTxt = (f) => { const d = f[4] && nextDate(f[4]); return d ? new Intl.DateTimeFormat(`${rl.html}-IN`, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${d}T00:00:00Z`)) : f[5] ? `${U.usual}: ${f[5]}` : ''; };
    const items = (ws) => `<ul class="wish-list">${ws.map((w) => `<li><span>${esc(w)}</span><button class="copy" type="button" data-copy="${esc(w)}" data-done="Copied ✓">Copy</button> <a class="copy" href="https://wa.me/?text=${encodeURIComponent(`${w}\n\nhttps://nextgrade.in${hub}`)}" target="_blank" rel="noopener">WhatsApp</a></li>`).join('')}</ul>`;
    const others = RLANGS.filter((o) => o !== rl).map((o) => `<a class="tag" href="/wishes/${o.slug}/" lang="${o.html}">${esc(o.name)}</a>`).join(' ');
    const A = ABOUT[rl.code], total = list.reduce((n, f) => n + f[7].length, 0);
    const hubFaq = [
      ...list.slice(0, 3).map((f) => [`How do you wish ${f[3]} in ${rl.en}?`, `In ${rl.en}, ${f[3]} is written “${f[2]}”. A simple message is: “${f[7][0]}”`]),
      [`What is the ${rl.en} word for “wishes”?`, `${A.w[0]} (${A.w[1]}) means “${A.w[2]}”. A warmer form is ${A.p[0]} (${A.p[1]}), “${A.p[2]}”.`],
    ];
    const hubAbout = `<section lang="en"><h2>About ${esc(rl.en)} festival wishes</h2>
<p>${esc(rl.en)} (${esc(rl.name)}) is the mother tongue of about ${esc(A.sp)} people (Census 2011), mainly in ${esc(A.where)}. It is written in the ${esc(A.script)} script.</p>
<p>The everyday word for wishes is <b lang="${rl.html}">${esc(A.w[0])}</b> (<i>${esc(A.w[1])}</i>, “${esc(A.w[2])}”). A warmer form is <b lang="${rl.html}">${esc(A.p[0])}</b> (<i>${esc(A.p[1])}</i>, “${esc(A.p[2])}”) — you will see these words at the end of many messages here.</p>
<p>This page has ${list.length} festivals and ${total} short messages written for NextGrade in ${esc(rl.en)}. Each festival page shows the next date and has <b>Copy</b> and <b>WhatsApp</b> buttons. No ${esc(rl.en)} keyboard is needed: copy and paste, and the letters show correctly on any modern phone.</p>
<h2>Questions</h2>${faqHtml(esc, hubFaq)}</section>`;
    write(L, hub, page(L, {
      path: hub, title: `${U.hub} — ${rl.en} Festival Wishes | NextGrade`, description: `${U.hubLead} ${list.map((f) => f[2]).join(', ')}.`, langs: [L], extraFonts: fonts,
      jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [T.nav.wishes, '/wishes/'], [U.hub, hub]]), faqLd(hubFaq)],
      body: `${style}<div class="wrap article rw" lang="${rl.html}">
<p class="crumbs"><a href="/">${esc(T.nav.home)}</a> › <a href="/en/wishes/">${esc(T.nav.wishes)}</a> › ${esc(U.hub)}</p>
<h1>🌸 ${esc(U.hub)}</h1>
<p class="lead">${esc(U.hubLead)}</p>
<div class="grid">${list.map((f) => `<a class="card" href="${hub}${f[0]}/"><span class="emoji" aria-hidden="true">${f[1]}</span><h3>${esc(f[2])}</h3><p>${esc(dateTxt(f))}</p></a>`).join('')}</div>
${hubAbout}
<h2>🌐 ${esc(U.more)}</h2><p class="chips">${others}</p>
</div>`,
    }));
    for (const f of list) {
      const path = `${hub}${f[0]}/`, when = dateTxt(f), ed = enDate(f[4]);
      const fFaq = [
        [`How do I wish ${f[3]} in ${rl.en}?`, `Send a short message such as “${f[7][0]}” — or copy any of the ${f[7].length} messages on this page.`],
        [`When is ${f[3]}?`, ed ? `The next ${f[3]} is on ${ed}.` : `${f[3]} follows the regional calendar, so the date changes every year. Usually: ${f[5]}.`],
        [`How do you say “wishes” in ${rl.en}?`, `${A.w[0]} (${A.w[1]}) — “${A.w[2]}”. ${A.p[0]} (${A.p[1]}) means “${A.p[2]}”.`],
      ];
      const fAbout = `<section lang="en"><h2>${esc(f[3])} wishes in ${esc(rl.en)} — in English</h2>
<p>In ${esc(rl.en)}, ${esc(f[3])} is written <b lang="${rl.html}">${esc(f[2])}</b>.${ed ? ` The next ${esc(f[3])} is on <b>${esc(ed)}</b>.` : ''} The messages above end with words like <b lang="${rl.html}">${esc(A.w[0])}</b> (<i>${esc(A.w[1])}</i>, “${esc(A.w[2])}”). Tap <b>Copy</b> and paste the message into WhatsApp, or tap <b>WhatsApp</b> to send it straight away.</p>
${f[4] && liveFest.has(f[4]) ? `<p><a href="/en/festivals/${f[4]}/">Read about ${esc(f[3])}: date, meaning and how it is celebrated →</a></p>` : ''}
<h2>Questions</h2>${faqHtml(esc, fFaq)}</section>`;
      write(L, path, page(L, {
        // 6 Dec 2026: searchers type these in Roman letters ("gurpurab di lakh lakh vadhaiyan" 122 impr @ 10.6, "christmas wishes in tamil"),
        // so every regional festival page leads with "<Festival> Wishes in <Language>" and then the native-script name
        path, title: rl.code === 'pa' && f[0] === 'gurpurab' ? 'Gurpurab Diyan Lakh Lakh Vadhaiyan — ਗੁਰਪੁਰਬ ਦੀਆਂ ਵਧਾਈਆਂ | NextGrade' : `${f[3]} Wishes in ${rl.en}: ${f[2]} ${U.wishesH} | NextGrade`, description: (rl.code === 'pa' && f[0] === 'gurpurab' ? `Gurpurab diyan lakh lakh vadhaiyan in Punjabi — for Guru Nanak Dev Ji and Guru Gobind Singh Ji's Prakash Purab. ${f[7][0]}` : `${f[6]} ${f[7][0]}`).slice(0, 300), langs: [L], extraFonts: fonts,
        jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [U.hub, hub], [f[2], path]]), faqLd(fFaq)],
        body: `${style}<div class="wrap narrow article rw" lang="${rl.html}">
<p class="crumbs"><a href="/">${esc(T.nav.home)}</a> › <a href="${hub}">${esc(U.hub)}</a> › ${esc(f[2])}</p>
<h1>${f[1]} ${esc(f[2])} — ${esc(U.wishesH)}</h1>
${when ? `<p class="when-box"><b>${esc(U.when)}:</b> ${esc(when)}</p>` : ''}
<p class="lead">${esc(f[6])}</p>
<h2>${esc(U.wishesH)}</h2>
${items(f[7])}
<p class="note">${esc(U.how)}</p>
<div class="ad" aria-hidden="true"></div>
${fAbout}
<h2>${esc(U.more)}</h2>
<p class="chips">${list.filter((o) => o !== f).map((o) => `<a class="tag" href="${hub}${o[0]}/">${o[1]} ${esc(o[2])}</a>`).join(' ')}</p>
<p class="chips">${others}</p>
</div>`,
      }));
    }
  }
}
