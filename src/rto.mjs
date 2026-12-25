/**
 * RTO / vehicle number codes (plan R1, 26 Nov 2026): /rto/ (search), /rto/<state>/ (4 languages) and /rto/<code>/
 * (Hindi + English only, to avoid thin duplicates). Data: src/rto-data.mjs (Wikipedia list, CC BY-SA — credited on page).
 */
import { RTO } from './rto-data.mjs';
import { hubExtraHtml } from './hub-extra.mjs';
import { CITIES } from './weather-cities.mjs';
import { RTO_HI } from './rto-hi-names.mjs';
import { STATE_GUIDE } from './rto-state-guides.mjs';
import { stateName } from './weather.mjs';
import { RTO_OFFICE } from './rto-office-info.mjs';

const slug = (c) => c.toLowerCase();
const byState = {};
RTO.forEach((r) => (byState[r[1]] ||= []).push(r));
const STATES = Object.keys(byState).sort((a, b) => byState[a][0][2].localeCompare(byState[b][0][2]));
const cityFor = (r) => { const t = `${r[3]} ${r[4]}`.toLowerCase(); return CITIES.find((c) => c.state === r[2] && c.pop > 50000 && new RegExp(`\\b${c.en.toLowerCase()}\\b`).test(t)); };

// "UP-65" → "UP 65" (how people type it; GSC 3 Dec: "up 65 district name", "mh 61 which city", "... kahan ka number hai")
const sp = (c) => c.replace('-', ' ');
// Hindi pages, Hindi-belt states (GSC 14 Dec: Hindi RTO pages 265k impressions at pos 7–10, 0.09% CTR; people type
// "यूपी 16 कहां का है"): title/h1/answer use the searcher's words and the place in Devanagari (src/rto-hi-names.mjs)
const DEV = { UP: 'यूपी', RJ: 'आरजे', MP: 'एमपी', BR: 'बीआर', UK: 'यूके', JH: 'जेएच', CG: 'सीजी', DL: 'डीएल', HR: 'एचआर', HP: 'एचपी' };
const devCode = (c) => { const [a, b] = c.split('-'); return DEV[a] ? `${DEV[a]} ${b}` : ''; };
const hiPlace = (c) => { const h = RTO_HI[c]; return h ? (h[1] && !h[0].includes(h[1]) ? `${h[0]} (${h[1]})` : h[0]) : ''; };
const HI_MON = { Jan: 'जनवरी', Feb: 'फ़रवरी', Mar: 'मार्च', Apr: 'अप्रैल', May: 'मई', Jun: 'जून', Jul: 'जुलाई', Aug: 'अगस्त', Sep: 'सितंबर', Oct: 'अक्टूबर', Nov: 'नवंबर', Dec: 'दिसंबर' };
const clip = (t) => (t.length <= 158 ? t : `${t.slice(0, 155).replace(/[\s,;:।.]+[^\s]*$/, '')}…`);
const TX = {
  hi: { nav: 'RTO कोड', faqH: 'अक्सर पूछे जाने वाले सवाल', faqMore: (c, office, area, sn, n, same) => [
    [`${c} का RTO ऑफ़िस कहाँ है?`, `${c} कोड ${office} RTO का है${area ? ` (इलाक़ा: ${area})` : ''}, ${sn} में। ऑफ़िस का पूरा पता और समय ${sn} परिवहन विभाग की वेबसाइट या parivahan.gov.in पर देखें।`],
    [`${office} में ${c} के अलावा और कौन-से कोड हैं?`, same.length ? `इसी ऑफ़िस/इलाक़े के दूसरे कोड: ${same.join(', ')}।` : `सूची के अनुसार ${office} का यही एक कोड है। ${sn} में कुल ${n} RTO कोड हैं।`],
    [`${c} नंबर वाली गाड़ी किसकी है, कैसे पता करें?`, 'parivahan.gov.in पर "Know Your Vehicle Details" या mParivahan ऐप में पूरा नंबर डालें — गाड़ी का मॉडल, रजिस्ट्रेशन की तारीख़, बीमा और फ़िटनेस दिखेगी। मालिक का पूरा नाम निजता के लिए छिपा रहता है।'],
    [`क्या ${c} की गाड़ी दूसरे राज्य में चला सकते हैं?`, 'हाँ, भारत में कहीं भी चला सकते हैं। लेकिन दूसरे राज्य में 12 महीने से ज़्यादा रहना हो तो पुराने RTO से NOC लेकर नए राज्य में रजिस्ट्रेशन बदलवाना होता है। सरकारी/बड़ी कंपनियों के कर्मचारी BH सीरीज़ ले सकते हैं।'],
  ], hubTitle: 'RTO कोड लिस्ट — गाड़ी का नंबर किस ज़िले/शहर का है? (सभी राज्य) | NextGrade', hubDesc: 'गाड़ी नंबर का RTO कोड डालें और जानें वह किस शहर/ज़िले का है — UP, बिहार, दिल्ली, महाराष्ट्र, बंगाल समेत सभी राज्यों की 1,300 RTO कोड की लिस्ट।', hubH1: '🚗 RTO कोड — गाड़ी का नंबर कहाँ का है?', hubLead: 'नंबर प्लेट के पहले दो अक्षर राज्य बताते हैं और उसके बाद के अंक RTO (ज़िला परिवहन कार्यालय)। नीचे कोड लिखें — जैसे UP 32 या BR 01।', search: 'RTO कोड लिखें (जैसे UP 32)', notFound: 'यह कोड हमारी सूची में नहीं मिला।', statesH: 'राज्य चुनें', stTitle: (s, sc) => `${s} RTO कोड लिस्ट (${sc}) — सभी ज़िलों के गाड़ी नंबर कोड | NextGrade`, stDesc: (s, sc, n) => `${s} के सभी ${n} RTO कोड (${sc}-01 से): कौन-सा नंबर किस शहर/ज़िले का है, RTO ऑफ़िस और क्षेत्र।`, stH1: (s, sc) => `🚗 ${s} RTO कोड लिस्ट (${sc})`, cols: ['कोड', 'RTO ऑफ़िस', 'क्षेत्र / ज़िला'], title: (c, o, s) => `${c} किस ज़िले का नंबर है? ${o} RTO, ${s} — ${sp(c)} kahan ka hai | NextGrade`, desc: (c, o, s, a, same) => clip(`${sp(c)} कहाँ का नंबर है? ${c} = ${o} RTO, ${s}।${a ? ` इलाक़ा: ${a}।` : ''}${same.length ? ` इसी ऑफ़िस के दूसरे कोड: ${same.slice(0, 3).join(', ')}।` : ''} गाड़ी की जानकारी कैसे निकालें।`), h1: (c) => `🚗 ${c} किस ज़िले का नंबर है?`, ans: (c, o, s, d) => `${c} = ${o} RTO${d ? ` (${d})` : ''}, ${s}`, officeL: 'RTO ऑफ़िस', areaL: 'क्षेत्र', noteL: 'ख़ास बात', stateL: 'राज्य', plateH: 'नंबर प्लेट कैसे पढ़ें', plate: (c) => [`पहले 2 अक्षर — राज्य (जैसे ${c.slice(0, 2)})`, `फिर 2 अंक — RTO कोड (जैसे ${c.slice(3)})`, 'फिर 1–2 अक्षर — सीरीज़ (जैसे AB)', 'आख़िर में 4 अंक — गाड़ी का नंबर (0001–9999)', 'BH सीरीज़ (जैसे 22 BH 1234 AA) किसी एक राज्य की नहीं — नौकरी में राज्य बदलने वालों के लिए'], nearH: 'इसी राज्य के और कोड', weatherL: (n) => `🌦️ ${n} का मौसम`, src: 'स्रोत: Wikipedia की RTO सूची (CC BY-SA) — कोड बदल सकते हैं; आधिकारिक जानकारी parivahan.gov.in या राज्य परिवहन विभाग पर देखें।', vahan: 'किसी गाड़ी की पूरी जानकारी (मालिक का नाम छोड़कर) parivahan.gov.in के "Know Your Vehicle Details" पर देखी जा सकती है।' },
  hinglish: { nav: 'RTO code', hubTitle: 'RTO Code List — Gaadi ka Number Kis Zile/Sheher ka Hai? (Sabhi Rajya) | NextGrade', hubDesc: 'Gaadi number ka RTO code daalein aur jaanein woh kis sheher/zile ka hai — UP, Bihar, Delhi, Maharashtra, Bengal samet sabhi rajyon ke 1,300 RTO code.', hubH1: '🚗 RTO code — gaadi ka number kahan ka hai?', hubLead: 'Number plate ke pehle do akshar rajya batate hain aur uske baad ke ank RTO (zila parivahan karyalay). Neeche code likhein — jaise UP 32 ya BR 01.', search: 'RTO code likhein (jaise UP 32)', notFound: 'Yeh code hamari list mein nahi mila.', statesH: 'Rajya chunein', stTitle: (s, sc) => `${s} RTO Code List (${sc}) — Sabhi Zilon ke Gaadi Number Code | NextGrade`, stDesc: (s, sc, n) => `${s} ke sabhi ${n} RTO code (${sc}-01 se): kaun sa number kis sheher/zile ka hai, RTO office aur kshetra.`, stH1: (s, sc) => `🚗 ${s} RTO code list (${sc})`, cols: ['Code', 'RTO office', 'Kshetra / zila'], title: () => '', desc: () => '', h1: () => '', ans: () => '', officeL: '', areaL: '', noteL: '', stateL: '', plateH: '', plate: () => [], nearH: '', weatherL: () => '', src: 'Source: Wikipedia ki RTO list (CC BY-SA) — code badal sakte hain; official jaankari parivahan.gov.in ya rajya parivahan vibhaag par dekhein.', vahan: '' },
  en: { nav: 'RTO codes', faqH: 'Frequently asked questions', faqMore: (c, office, area, sn, n, same) => [
    [`Where is the RTO office for ${c}?`, `${c} belongs to ${office} RTO${area ? ` (area: ${area})` : ''} in ${sn}. Check the exact address and timings on the ${sn} transport department website or parivahan.gov.in.`],
    [`Which other codes does ${office} have besides ${c}?`, same.length ? `Other codes for the same office/area: ${same.join(', ')}.` : `As per the list, ${c} is the only code for ${office}. ${sn} has ${n} RTO codes in all.`],
    [`How do I find out whose vehicle a ${c} number is?`, 'Enter the full number in "Know Your Vehicle Details" on parivahan.gov.in or in the mParivahan app — you will see the model, registration date, insurance and fitness. The owner\'s full name is masked for privacy.'],
    [`Can a ${c} vehicle be driven in another state?`, 'Yes, anywhere in India. But if you move to another state for more than 12 months, you need an NOC from the old RTO and re-registration in the new state. Government and large-company employees can get the BH series instead.'],
  ], hubTitle: 'RTO Code List — Which City or District Is This Vehicle Number From? (All States) | NextGrade', hubDesc: 'Type the RTO code of a vehicle number and see which city or district it belongs to — all 1,300 RTO codes of UP, Bihar, Delhi, Maharashtra, West Bengal and every state.', hubH1: '🚗 RTO codes — where is this vehicle number from?', hubLead: 'The first two letters of a number plate are the state, the next two digits the RTO (district transport office). Type a code below — e.g. UP 32 or BR 01.', search: 'Type an RTO code (e.g. UP 32)', notFound: 'This code is not in our list.', statesH: 'Pick a state', stTitle: (s, sc) => `${s} RTO Code List (${sc}) — Vehicle Registration Codes of All Districts | NextGrade`, stDesc: (s, sc, n) => `All ${n} RTO codes of ${s} (${sc}-01 onwards): which number belongs to which city/district, RTO office and area.`, stH1: (s, sc) => `🚗 ${s} RTO code list (${sc})`, cols: ['Code', 'RTO office', 'Area / district'], title: (c, o, s) => `${sp(c)} Which District / City? ${o} RTO, ${s} — District Name | NextGrade`, desc: (c, o, s, a, same) => clip(`${sp(c)} district name: ${o} RTO, ${s}.${a ? ` Area: ${a}.` : ''}${same.length ? ` Other codes of this office: ${same.slice(0, 3).join(', ')}.` : ''} How to check vehicle details.`), h1: (c) => `🚗 Which district is ${c}?`, ans: (c, o, s, d) => `${c} = ${o} RTO${d ? ` (${d})` : ''}, ${s}`, officeL: 'RTO office', areaL: 'Area', noteL: 'Note', stateL: 'State', plateH: 'How to read a number plate', plate: (c) => [`First 2 letters — the state (e.g. ${c.slice(0, 2)})`, `Next 2 digits — the RTO code (e.g. ${c.slice(3)})`, 'Then 1–2 letters — the series (e.g. AB)', 'Last 4 digits — the vehicle number (0001–9999)', 'BH series (e.g. 22 BH 1234 AA) belongs to no single state — for people whose jobs move them between states'], nearH: 'More codes in this state', weatherL: (n) => `🌦️ ${n} weather`, src: 'Source: Wikipedia’s RTO list (CC BY-SA) — codes can change; see parivahan.gov.in or the state transport department for official information.', vahan: 'Basic details of any vehicle (except the owner’s name) can be checked under "Know Your Vehicle Details" on parivahan.gov.in.' },
  bn: { nav: 'RTO কোড', hubTitle: 'RTO কোড তালিকা — গাড়ির নম্বর কোন জেলা/শহরের? (সব রাজ্য) | NextGrade', hubDesc: 'গাড়ির নম্বরের RTO কোড লিখুন আর জানুন সেটা কোন শহর/জেলার — পশ্চিমবঙ্গ, বিহার, দিল্লি, মহারাষ্ট্রসহ সব রাজ্যের ১,৩০০ RTO কোড।', hubH1: '🚗 RTO কোড — গাড়ির নম্বর কোথাকার?', hubLead: 'নম্বর প্লেটের প্রথম দুই অক্ষর রাজ্য, পরের দুই অঙ্ক RTO (জেলা পরিবহণ অফিস)। নিচে কোড লিখুন — যেমন WB 02 বা BR 01।', search: 'RTO কোড লিখুন (যেমন WB 02)', notFound: 'এই কোড আমাদের তালিকায় নেই।', statesH: 'রাজ্য বাছুন', stTitle: (s, sc) => `${s} RTO কোড তালিকা (${sc}) — সব জেলার গাড়ির নম্বর কোড | NextGrade`, stDesc: (s, sc, n) => `${s}-এর সব ${n}টি RTO কোড (${sc}-01 থেকে): কোন নম্বর কোন শহর/জেলার, RTO অফিস আর এলাকা।`, stH1: (s, sc) => `🚗 ${s} RTO কোড তালিকা (${sc})`, cols: ['কোড', 'RTO অফিস', 'এলাকা / জেলা'], title: () => '', desc: () => '', h1: () => '', ans: () => '', officeL: '', areaL: '', noteL: '', stateL: '', plateH: '', plate: () => [], nearH: '', weatherL: () => '', src: 'উৎস: Wikipedia-র RTO তালিকা (CC BY-SA) — কোড বদলাতে পারে; অফিসিয়াল তথ্য parivahan.gov.in বা রাজ্য পরিবহণ দপ্তরে দেখুন।', vahan: '' },
};
// Next-step links for vehicle owners (9 Dec 2026): GA showed ~1.7 views per visitor; RTO visitors usually leave after
// the answer, so offer the pages they need next. All four targets exist in hi, en, hinglish and bn.
const MORE = {
  hi: ['गाड़ी वालों के काम की चीज़ें', [['/sarkari-guide/vehicle-ownership-transfer/', '🚙 गाड़ी का ओनरशिप ट्रांसफ़र (RC में नाम बदलना)'], ['/sarkari-guide/learner-licence-apply/', '🪪 लर्नर लाइसेंस ऑनलाइन कैसे बनाएँ'], ['/sarkari-guide/digilocker/', '📱 DigiLocker में RC और DL रखें'], ['/calculator/mileage/', '⛽ माइलेज और सफ़र का ख़र्च'], ['/calculator/emi/', '🚗 गाड़ी लोन EMI कैलकुलेटर']]],
  hinglish: ['Gaadi walon ke kaam ki cheezein', [['/sarkari-guide/vehicle-ownership-transfer/', '🚙 Gaadi ka ownership transfer (RC mein naam)'], ['/sarkari-guide/learner-licence-apply/', '🪪 Learner licence online kaise banayein'], ['/sarkari-guide/digilocker/', '📱 DigiLocker mein RC aur DL rakhein'], ['/calculator/mileage/', '⛽ Mileage aur safar ka kharcha'], ['/calculator/emi/', '🚗 Gaadi loan EMI calculator']]],
  en: ['Useful for vehicle owners', [['/sarkari-guide/vehicle-ownership-transfer/', '🚙 Transfer vehicle ownership (name on RC)'], ['/sarkari-guide/learner-licence-apply/', '🪪 Apply for a learner licence online'], ['/sarkari-guide/digilocker/', '📱 Keep your RC and DL in DigiLocker'], ['/calculator/mileage/', '⛽ Mileage and trip cost calculator'], ['/calculator/emi/', '🚗 Car / bike loan EMI calculator']]],
  bn: ['গাড়ির মালিকদের কাজের জিনিস', [['/sarkari-guide/vehicle-ownership-transfer/', '🚙 গাড়ির মালিকানা বদল (RC-তে নাম)'], ['/sarkari-guide/learner-licence-apply/', '🪪 অনলাইনে লার্নার লাইসেন্স'], ['/sarkari-guide/digilocker/', '📱 DigiLocker-এ RC আর DL রাখুন'], ['/calculator/mileage/', '⛽ মাইলেজ আর যাত্রার খরচ'], ['/calculator/emi/', '🚗 গাড়ি লোন EMI ক্যালকুলেটর']]],
};
export const RTO_NAV = Object.fromEntries(Object.entries(TX).map(([k, v]) => [k, v.nav]));

export function buildRto(L, { page, write, P, esc, T, breadcrumbLd, LANGS }) {
  const code = L.code, X = TX[code], hub = '/rto/';
  const css = '<style>.rt-t{width:100%;border-collapse:collapse}.rt-t td,.rt-t th{padding:8px 8px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top;font-size:15px}.rt-t td:first-child{font-weight:800;white-space:nowrap}.rt-ans{color:#2b2118;font-size:24px;font-weight:800;padding:16px 18px;border-radius:16px;background:linear-gradient(135deg,#e7f5ff,#fff9db);border:1px solid var(--line);margin:12px 0}.rt-s{display:flex;gap:8px;flex-wrap:wrap}.rt-s input{flex:1 1 220px;padding:12px;border-radius:12px;border:2px solid var(--line);font:inherit;font-size:18px;text-transform:uppercase;background:var(--surface);color:var(--text)}#rt-out{margin-top:10px;font-weight:700}</style>';
  const stName = (r) => stateName(code, r[2]);
  const more = `<h2>${esc(MORE[code][0])}</h2><p class="chips">${MORE[code][1].map(([u, t]) => `<a class="tag" href="${P(L, u)}">${esc(t)}</a>`).join(' ')}</p>`;
  const search = `<div class="rt-s"><input id="rt-q" placeholder="${esc(X.search)}" aria-label="${esc(X.search)}" autocomplete="off"></div><div id="rt-out"></div><script>(function(){var D=${JSON.stringify(Object.fromEntries(RTO.map((r) => [r[0], [r[3], stName(r)]])))},q=document.getElementById('rt-q'),o=document.getElementById('rt-out'),hasCode=${code === 'hi' || code === 'en'};q.addEventListener('input',function(){var v=q.value.toUpperCase().replace(/[^A-Z0-9]/g,''),m=v.match(/^([A-Z]{2})(\\d{1,2})/);if(!m){o.textContent='';return}var k=m[1]+'-'+('0'+m[2]).slice(-2),x=D[k];if(!x){o.textContent=${JSON.stringify(X.notFound)};return}o.innerHTML=(hasCode?'<a href="${P(L, hub)}'+k.toLowerCase()+'/">':'')+k+' → '+x[0].replace(/</g,'')+', '+x[1]+(hasCode?' →</a>':'');});})();</script>`;
  const stLinks = STATES.map((s) => `<a class="tag" href="${P(L, `${hub}${s.toLowerCase()}/`)}">${esc(s)} · ${esc(stateName(code, byState[s][0][2]))}</a>`).join(' ');
  write(L, hub, page(L, {
    path: hub, title: X.hubTitle, description: X.hubDesc,
    jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [X.nav, hub]])],
    body: `${css}<div class="wrap narrow article"><p class="crumbs"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › ${esc(X.nav)}</p>
<h1>${esc(X.hubH1)}</h1><p class="lead">${esc(X.hubLead)}</p>${search}
<h2>${esc(X.statesH)}</h2><p class="chips">${stLinks}</p><div class="ad" aria-hidden="true"></div>
${hubExtraHtml('rto', code, esc)}<p class="note">${esc(X.src)}</p></div>`,
  }));
  const codeLinks = code === 'hi' || code === 'en';
  for (const s of STATES) {
    const list = byState[s], sn = stateName(code, list[0][2]), path = `${hub}${s.toLowerCase()}/`;
    // AdSense A5 (15 Dec 2026): state-specific guide, hi + en, top 12 states by GSC impressions (src/rto-state-guides.mjs)
    const gd = STATE_GUIDE[s] && STATE_GUIDE[s][code], GL = code === 'hi' ? { steps: 'ज़रूरी काम, एक-एक करके', docs: 'आम तौर पर लगने वाले कागज़', mist: 'लोग ये ग़लतियाँ करते हैं', faq: 'अक्सर पूछे जाने वाले सवाल', links: 'सरकारी वेबसाइटें', checked: 'आख़िरी बार जाँचा' } : { steps: 'Common tasks, step by step', docs: 'Documents usually needed', mist: 'Mistakes people make', faq: 'Frequently asked questions', links: 'Official websites', checked: 'Last checked' };
    const guide = gd ? `<section class="rt-guide"><h2>${esc(gd.h)}</h2>${gd.paras.map((t) => `<p>${esc(t)}</p>`).join('')}<h3>${esc(GL.steps)}</h3>${gd.steps.map(([h, t]) => `<p><b>${esc(h)}:</b> ${esc(t)}</p>`).join('')}<h3>${esc(GL.docs)}</h3><ul>${gd.docs.map((t) => `<li>${esc(t)}</li>`).join('')}</ul><h3>${esc(GL.mist)}</h3><ul>${gd.mistakes.map((t) => `<li>${esc(t)}</li>`).join('')}</ul><h3>${esc(GL.faq)}</h3>${gd.faq.map(([q, a]) => `<h4>${esc(q)}</h4><p>${esc(a)}</p>`).join('')}<h3>${esc(GL.links)}</h3><ul>${gd.links.map(([u, t]) => `<li><a href="${esc(u)}" rel="noopener" target="_blank">${esc(t)}</a></li>`).join('')}</ul><p class="note">${esc(GL.checked)}: ${esc(STATE_GUIDE[s].checked)}</p></section>` : '';
    write(L, path, page(L, {
      path, title: X.stTitle(sn, s), description: X.stDesc(sn, s, list.length),
      jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [X.nav, hub], [sn, path]]), ...(gd ? [{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: gd.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }] : [])],
      body: `${css}<div class="wrap article"><p class="crumbs"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › <a href="${P(L, hub)}">${esc(X.nav)}</a> › ${esc(sn)}</p>
<h1>${esc(X.stH1(sn, s))}</h1>${search}
<div class="table-wrap"><table class="rt-t"><tr>${X.cols.map((c) => `<th>${esc(c)}</th>`).join('')}</tr>${list.map((r) => `<tr><td>${codeLinks ? `<a href="${P(L, `${hub}${slug(r[0])}/`)}">${esc(r[0])}</a>` : esc(r[0])}</td><td>${code === 'hi' && RTO_HI[r[0]] ? `${esc(RTO_HI[r[0]][0])}<br><small style="color:var(--muted)">${esc(r[3])}</small>` : esc(r[3])}</td><td>${esc(r[4])}${r[5] ? `<br><small style="color:var(--muted)">${esc(r[5])}</small>` : ''}</td></tr>`).join('')}</table></div>
<div class="ad" aria-hidden="true"></div>${guide}${more}<h2>${esc(X.statesH)}</h2><p class="chips">${stLinks}</p><p class="note">${esc(X.src)}</p></div>`,
    }));
  }
  if (!codeLinks) return;
  const langs = LANGS.filter((l) => l.code === 'hi' || l.code === 'en');
  for (const r of RTO) {
    // clean Wikipedia leftovers ("Medchal (Hyderabad)*", "East Delhi District-I:") and pick a short district label for the
    // answer and title, since people search "tn 75 which district"
    const [c, sc, , office0, area0, note] = r, office = office0.replace(/\*/g, '').trim(), area = area0.replace(/[\s:*]+$/, '').trim();
    const d = area && area.length <= 34 && !/[,(;]/.test(area) && !office.toLowerCase().includes(area.toLowerCase().replace(/\s*district.*$/i, '')) ? area : '';
    const sn = stName(r), path = `${hub}${slug(c)}/`, list = byState[sc], k = list.indexOf(r);
    const near = list.slice(Math.max(0, k - 6), k + 7).filter((x) => x !== r), city = cityFor(r);
    const same = list.filter((x) => x !== r && (x[3] === office0 || (area0 && x[4] === area0))).map((x) => x[0]);
    const dc = devCode(c), hp = hiPlace(c), hiOk = code === 'hi' && dc && hp;
    // 25 Dec 2026: checked office facts for the codes with real clicks (src/rto-office-info.mjs). Their FAQ answers
    // replace the generic "where is the office" one; the block itself renders under the answer table.
    const oi = RTO_OFFICE[c], info = oi && oi[code], fm = X.faqMore(c, office, area, sn, list.length, same);
    const faq = [hiOk ? [`${dc} कहां का नंबर है?`, `${c} (${dc}) ${hp} का नंबर है — ${sn}। RTO ऑफ़िस: ${office}${d ? ` (${d})` : ''}।`] : [X.h1(c).replace(/^\S+\s/, ''), X.ans(c, office, sn, d)], ...(info ? [...info.faq, ...fm.slice(1)] : fm)];
    const OL = code === 'hi' ? { h: `📍 ${c} RTO ऑफ़िस की जानकारी`, lead: 'नीचे की हर बात हमने सरकारी स्रोत (या जहाँ लिखा है, किसी नामी ख़बर) से मिलाकर लिखी है। जो बात पक्की नहीं हो सकी, वह यहाँ नहीं है। ऑफ़िस का समय और नियम बदल सकते हैं, इसलिए जाने से पहले फ़ोन कर लें।', src: 'स्रोत', as: (m) => `${m} में जाँचा — NextGrade टीम`, copy: 'सरकारी पेज की web.archive.org कॉपी' } : { h: `📍 ${c} RTO office details`, lead: 'We checked every line below against an official source (or, where it says so, a named news report). Anything we could not confirm is left out. Office hours and rules can change, so call before you go.', src: 'Sources', as: (m) => `Checked ${m} — NextGrade team`, copy: 'web.archive.org copy of the official page' };
    const mon = (t) => (code === 'hi' ? t.replace(/[A-Z][a-z]{2}/, (m) => HI_MON[m] || m) : t);
    const seen = (s) => (/^copy of /.test(s.seen) ? ` (${OL.copy}, ${mon(s.seen.replace(/^copy of /, ''))})` : '');
    const officeBlock = info ? `<section class="rt-guide rt-office"><h2>${esc(OL.h)}</h2><p>${esc(OL.lead)}</p>
<table class="rt-t">${info.rows.map(([k, v]) => `<tr><td>${esc(k)}</td><td>${esc(v)}</td></tr>`).join('')}</table>
${info.notes.map((t) => `<p>${esc(t)}</p>`).join('')}
<p class="note">${esc(OL.src)}: ${oi.sources.map((s) => `<a href="${esc(s.url)}" rel="noopener" target="_blank">${esc(s[code])}</a>${esc(seen(s))}`).join(' · ')}${code === 'hi' ? '।' : '.'} ${esc(OL.as(mon(oi.checked)))}</p></section>` : '';
    write(L, path, page(L, {
      path, langs, title: hiOk ? `${dc} कहां का है? ${c} = ${hp}, ${sn} RTO | NextGrade` : ((o) => (d && X.title(c, `${o} (${d})`, sn).length <= 70) || (d && X.title(c, o, sn).length > 70) ? X.title(c, `${o} (${d})`, sn) : X.title(c, o, sn))(office.replace(/\s*\(.*?\)\s*/g, ' ').trim()), description: hiOk ? clip(`${dc} कहां का नंबर है? ${c} (${sp(c)}) = ${hp} RTO, ${sn} — ऑफ़िस: ${office}.${same.length ? ` इसी ऑफ़िस के दूसरे कोड: ${same.join(', ')}।` : ''} गाड़ी की जानकारी कैसे निकालें।`) : X.desc(c, office, sn, area, same),
      jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [X.nav, hub], [sn, `${hub}${sc.toLowerCase()}/`], [c, path]]), { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }],
      body: `${css}<div class="wrap narrow article"><p class="crumbs"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › <a href="${P(L, hub)}">${esc(X.nav)}</a> › <a href="${P(L, `${hub}${sc.toLowerCase()}/`)}">${esc(sn)}</a> › ${esc(c)}</p>
<h1>${esc(hiOk ? `🚗 ${dc} (${c}) कहां का नंबर है?` : X.h1(c))}</h1><p class="rt-ans">${esc(hiOk ? `${dc} कहां का है? ${c} = ${hp}, ${sn}। RTO ऑफ़िस: ${office}${d ? ` (${d})` : ''}।${d ? ` ${dc} का जिला: ${d}।` : ''}` : X.ans(c, office, sn, d))}</p>
<table class="rt-t"><tr><td>${esc(X.officeL)}</td><td>${esc(office)}</td></tr>${area ? `<tr><td>${esc(X.areaL)}</td><td>${esc(area)}</td></tr>` : ''}<tr><td>${esc(X.stateL)}</td><td>${esc(sn)} (${esc(sc)})</td></tr>${note ? `<tr><td>${esc(X.noteL)}</td><td>${esc(note)}</td></tr>` : ''}${same.length ? `<tr><td>${esc(code === 'hi' ? 'इसी ऑफ़िस के दूसरे कोड' : 'Other codes, same office')}</td><td>${same.map((x) => `<a href="${P(L, `${hub}${slug(x)}/`)}">${esc(x)}</a>`).join(', ')}</td></tr>` : ''}<tr><td>${esc(code === 'hi' ? 'नंबर ऐसे दिखता है' : 'Number looks like')}</td><td>${esc(sp(c))} AB 1234</td></tr></table>
<p class="note">${esc(code === 'hi' ? 'ऐसे भी खोजा जाता है' : 'Also searched as')}: ${esc(c.replace('-', ''))} · ${esc(sp(c))} · ${esc(c)} · ${esc(sp(c))} ${esc(code === 'hi' ? 'kahan ka number hai' : 'district name')}${code === 'hi' ? ` · ${esc(sp(c))} district name` : ''}${hiOk ? ` · ${esc(dc)} कहां का है · ${esc(dc)} किस ज़िले का नंबर है · ${esc(dc)} कौन सा जिला · ${esc(dc)} जिला नाम` : ''}</p>
${officeBlock}
${city ? `<p><a class="tag" href="${P(L, `/mausam/${city.slug}/`)}">${esc(X.weatherL(code === 'hi' ? city.hi : city.en))}</a></p>` : ''}
<div class="ad" aria-hidden="true"></div>
<h2>${esc(X.plateH)}</h2><ul>${X.plate(c).map((t) => `<li>${esc(t)}</li>`).join('')}</ul><p>${esc(X.vahan)}</p>
<h2>${esc(X.nearH)}</h2><p class="chips">${near.map((x) => `<a class="tag" href="${P(L, `${hub}${slug(x[0])}/`)}">${esc(x[0])} · ${esc(x[3].slice(0, 28))}</a>`).join(' ')} <a class="tag" href="${P(L, `${hub}${sc.toLowerCase()}/`)}">${esc(sn)} →</a></p>
${more}
<h2>${esc(X.faqH)}</h2>${faq.slice(1).map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('')}
<p><a class="btn btn-ghost" href="${P(L, hub)}">🔎 ${esc(X.search)}</a></p>
<p class="note">${esc(X.src)}</p></div>`,
    }));
  }
}
