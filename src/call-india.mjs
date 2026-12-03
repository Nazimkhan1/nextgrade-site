/**
 * W5 "Call India" helpers (MY-PLANS/WORLDWIDE-PLAN.md, user 3 Dec 2026).
 *  - callBlock(): on every /time/<place>/ page, the real overlap of waking hours (8 am–10 pm on both sides),
 *    worked out for today's offset (DST-aware), plus "midnight in India = ? here" for New Year / birthdays.
 *  - buildTimeIndia(): /time/india/ "India time now" (IST), with the same facts for every place.
 *  - midnightWidget(): a line for the New Year / birthday wish pages, computed in the visitor's own browser.
 */
import { PLACES } from './world.mjs';

const IN = 330; // IST offset, minutes
export const offAt = (tz, ms) => { const p = new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric' }).formatToParts(new Date(ms)); const g = (k) => +p.find((x) => x.type === k).value; return (Date.UTC(g('year'), g('month') - 1, g('day'), g('hour'), g('minute')) - Math.floor(ms / 60000) * 60000) / 60000; };
const hm = (LOC, min) => new Intl.DateTimeFormat(LOC, { hour: 'numeric', minute: '2-digit', timeZone: 'UTC' }).format(new Date(Date.UTC(2026, 0, 1, 0, ((min % 1440) + 1440) % 1440)));

// waking-hour overlap: list of [placeStart, placeEnd] in place minutes (15-min steps: Nepal is UTC+5:45)
export function overlap(off) {
  const awake = (m) => { const x = ((m % 1440) + 1440) % 1440; return x >= 8 * 60 && x < 22 * 60; };
  const ok = Array.from({ length: 96 }, (_, i) => awake(i * 15) && awake(i * 15 + IN - off));
  const out = []; let s = null;
  ok.forEach((v, i) => { if (v && s == null) s = i; if (!v && s != null) { out.push([s * 15, i * 15]); s = null; } });
  if (s != null) out.push([s * 15, 96 * 15]);
  return out;
}

const TX = {
  hi: {
    rng: (n, a, b, c, d) => `${n} में ${a} से ${b} तक (भारत में ${c} से ${d})`, both: 'जब दोनों तरफ़ लोग जगे हों (सुबह 8 से रात 10 बजे), वह समय:',
    same: 'भारत जैसा ही समय है — सुबह 8 से रात 10 बजे तक कभी भी फ़ोन कर सकते हैं।', tip: 'छुट्टी वाले दिन (शुक्रवार/शनिवार/रविवार) घर पर सबके साथ बात करने का सबसे अच्छा मौक़ा होता है।',
    midH: '🎆 भारत में रात 12 बजे यहाँ कितने बजे?', mid: (n, t) => `भारत में रात 12 बजे (किसी का जन्मदिन) = ${n} में ${t}।`, ny: (n, t) => `नया साल 2027: भारत में 1 जनवरी की रात 12 बजे = ${n} में ${t}। इसी समय फ़ोन या मैसेज करें, तो घरवालों को ठीक आधी रात को बधाई मिलेगी।`,
    iT: 'भारत में अभी कितने बजे हैं? — भारतीय समय (IST) लाइव | NextGrade', iD: 'भारत का अभी का समय (IST, UTC+5:30) लाइव घड़ी में। दुबई, सऊदी, लंदन, अमेरिका, कनाडा से भारत का अंतर, फ़ोन करने का अच्छा समय और भारत की आधी रात वहाँ कब।', iH1: '🇮🇳 भारत में अभी कितने बजे हैं?',
    iLead: 'पूरे भारत में एक ही समय चलता है — भारतीय मानक समय (IST), जो UTC से 5 घंटे 30 मिनट आगे है। भारत में गर्मियों में घड़ी नहीं बदलती।', tH: 'दुनिया से भारत', cols: ['जगह', 'वहाँ अभी', 'फ़ोन का अच्छा समय (वहाँ का)', 'भारत की रात 12 = वहाँ'],
    faq: [['भारत का टाइम ज़ोन क्या है?', 'भारतीय मानक समय (IST), UTC+5:30। यह पूरे देश में एक ही है और पूरे साल नहीं बदलता।'], ['IST को किस जगह से मापा जाता है?', 'IST 82.5° पूर्वी देशांतर पर आधारित है, जो उत्तर प्रदेश के मिर्ज़ापुर के पास से गुज़रता है।'], ['क्या भारत में डेलाइट सेविंग (समर टाइम) होता है?', 'नहीं। इसलिए जिन देशों में घड़ी बदलती है (UK, अमेरिका, कनाडा, ऑस्ट्रेलिया), उनसे भारत का अंतर साल में दो बार बदलता है।']],
    link: '🇮🇳 भारत में अभी कितने बजे हैं →',
  },
  hinglish: {
    rng: (n, a, b, c, d) => `${n} mein ${a} se ${b} tak (India mein ${c} se ${d})`, both: 'Jab dono taraf log jage hon (subah 8 se raat 10 baje), woh time:',
    same: 'India jaisa hi time hai — subah 8 se raat 10 baje tak kabhi bhi phone kar sakte hain.', tip: 'Chhutti wale din (Friday/Saturday/Sunday) ghar par sabke saath baat karne ka sabse achha mauka hota hai.',
    midH: '🎆 India mein raat 12 baje yahan kitne baje?', mid: (n, t) => `India mein raat 12 baje (kisi ka birthday) = ${n} mein ${t}.`, ny: (n, t) => `Naya saal 2027: India mein 1 January ki raat 12 baje = ${n} mein ${t}. Isi time phone ya message karein, to gharwalon ko theek aadhi raat ko badhai milegi.`,
    iT: 'India mein Abhi Kitne Baje Hain? — Indian Time (IST) Live | NextGrade', iD: 'India ka abhi ka time (IST, UTC+5:30) live ghadi mein. Dubai, Saudi, London, America, Canada se India ka antar, phone karne ka achha time aur India ki aadhi raat wahan kab.', iH1: '🇮🇳 India mein abhi kitne baje hain?',
    iLead: 'Poore India mein ek hi time chalta hai — Indian Standard Time (IST), jo UTC se 5 ghante 30 minute aage hai. India mein garmiyon mein ghadi nahi badalti.', tH: 'Duniya se India', cols: ['Jagah', 'Wahan abhi', 'Phone ka achha time (wahan ka)', 'India ki raat 12 = wahan'],
    faq: [['India ka time zone kya hai?', 'Indian Standard Time (IST), UTC+5:30. Yeh poore desh mein ek hi hai aur poore saal nahi badalta.'], ['IST kis jagah se maapa jaata hai?', 'IST 82.5° East longitude par based hai, jo Uttar Pradesh ke Mirzapur ke paas se guzarti hai.'], ['Kya India mein daylight saving (summer time) hota hai?', 'Nahi. Isliye jin deshon mein ghadi badalti hai (UK, America, Canada, Australia), unse India ka antar saal mein do baar badalta hai.']],
    link: '🇮🇳 India mein abhi kitne baje hain →',
  },
  en: {
    rng: (n, a, b, c, d) => `${a} to ${b} in ${n} (${c} to ${d} in India)`, both: 'When people on both sides are awake (8 am to 10 pm):',
    same: 'Same time as India — call any time between 8 am and 10 pm.', tip: 'Weekends (Friday/Saturday/Sunday) are usually the best time to talk to the whole family at home.',
    midH: '🎆 Midnight in India — what time is it here?', mid: (n, t) => `Midnight in India (for a birthday) = ${t} in ${n}.`, ny: (n, t) => `New Year 2027: midnight on 1 January in India = ${t} in ${n}. Call or message then, and your family gets your wish exactly at midnight.`,
    iT: 'Time in India Now — Indian Standard Time (IST) Live Clock | NextGrade', iD: 'Current time in India (IST, UTC+5:30) on a live clock. Difference from Dubai, Saudi, London, the USA and Canada, the best time to call, and when Indian midnight falls there.', iH1: '🇮🇳 What time is it in India now?',
    iLead: 'All of India uses one time zone — Indian Standard Time (IST), 5 hours 30 minutes ahead of UTC. India does not change its clocks in summer.', tH: 'From the world to India', cols: ['Place', 'Time there now', 'Good time to call (their time)', 'Indian midnight = there'],
    faq: [['What is the time zone of India?', 'Indian Standard Time (IST), UTC+5:30. It is the same in the whole country and does not change during the year.'], ['Where is IST measured from?', 'IST is based on 82.5° East longitude, which passes near Mirzapur in Uttar Pradesh.'], ['Does India have daylight saving time?', 'No. So the difference from countries that change their clocks (UK, USA, Canada, Australia) changes twice a year.']],
    link: '🇮🇳 What time is it in India now →',
  },
  bn: {
    rng: (n, a, b, c, d) => `${n}-এ ${a} থেকে ${b} (ভারতে ${c} থেকে ${d})`, both: 'যখন দুই দিকেই মানুষ জেগে থাকে (সকাল ৮টা থেকে রাত ১০টা), সেই সময়:',
    same: 'ভারতের একই সময় — সকাল ৮টা থেকে রাত ১০টার মধ্যে যেকোনো সময় ফোন করা যায়।', tip: 'ছুটির দিনে (শুক্র/শনি/রবি) বাড়ির সবার সঙ্গে কথা বলার সবচেয়ে ভালো সুযোগ।',
    midH: '🎆 ভারতে রাত ১২টা মানে এখানে কটা?', mid: (n, t) => `ভারতে রাত ১২টা (কারও জন্মদিন) = ${n}-এ ${t}।`, ny: (n, t) => `নববর্ষ ২০২৭: ভারতে ১ জানুয়ারির রাত ১২টা = ${n}-এ ${t}। এই সময়ে ফোন বা মেসেজ করলে বাড়ির লোক ঠিক মাঝরাতে শুভেচ্ছা পাবে।`,
    iT: 'ভারতে এখন কটা বাজে? — ভারতীয় সময় (IST) লাইভ | NextGrade', iD: 'ভারতের এখনকার সময় (IST, UTC+5:30) লাইভ ঘড়িতে। দুবাই, সৌদি, লন্ডন, আমেরিকা, কানাডা থেকে ভারতের তফাত, ফোন করার ভালো সময় আর ভারতের মাঝরাত সেখানে কখন।', iH1: '🇮🇳 ভারতে এখন কটা বাজে?',
    iLead: 'সারা ভারতে একটাই সময় — ভারতীয় মান সময় (IST), যা UTC-র চেয়ে ৫ ঘণ্টা ৩০ মিনিট এগিয়ে। ভারতে গরমে ঘড়ি বদলায় না।', tH: 'বিশ্ব থেকে ভারত', cols: ['জায়গা', 'সেখানে এখন', 'ফোনের ভালো সময় (সেখানকার)', 'ভারতের রাত ১২টা = সেখানে'],
    faq: [['ভারতের টাইম জোন কী?', 'ভারতীয় মান সময় (IST), UTC+5:30। সারা দেশে একই, আর সারা বছর বদলায় না।'], ['IST কোথা থেকে মাপা হয়?', 'IST ৮২.৫° পূর্ব দ্রাঘিমার ওপর ভিত্তি করে, যা উত্তরপ্রদেশের মির্জাপুরের কাছ দিয়ে যায়।'], ['ভারতে কি ডেলাইট সেভিং (গ্রীষ্মকালীন সময়) আছে?', 'না। তাই যেসব দেশে ঘড়ি বদলায় (UK, আমেরিকা, কানাডা, অস্ট্রেলিয়া), তাদের সঙ্গে ভারতের তফাত বছরে দুবার বদলায়।']],
    link: '🇮🇳 ভারতে এখন কটা বাজে →',
  },
};
export const CALL_LINK = Object.fromEntries(Object.entries(TX).map(([k, v]) => [k, v.link]));

const midTxt = (LOC, tz, ms) => new Intl.DateTimeFormat(LOC, { timeZone: tz, weekday: 'short', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }).format(new Date(ms));
const NY = Date.UTC(2027, 0, 1, 0, 0) - IN * 60000; // 1 Jan 2027 00:00 IST
const nextMidnightIST = (now) => { const d = new Date(now + IN * 60000); return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() + 1) - IN * 60000; };

export function callText(code, LOC, tz, short, now = Date.now()) {
  const X = TX[code], off = offAt(tz, now);
  if (off === IN) return X.same;
  const rs = overlap(off).map(([a, b]) => X.rng(short, hm(LOC, a), hm(LOC, b), hm(LOC, a + IN - off), hm(LOC, b + IN - off)));
  return `${X.both} ${rs.join('; ')}.`;
}
export function callBlock(code, LOC, tz, short, esc, now = Date.now()) {
  const X = TX[code], off = offAt(tz, now);
  const mid = off === IN ? '' : `<h2>${esc(X.midH)}</h2><p>${esc(X.mid(short, midTxt(LOC, tz, nextMidnightIST(now))))}</p>${now < NY ? `<p><b>${esc(X.ny(short, midTxt(LOC, tz, NY)))}</b></p>` : ''}`;
  return `<p>${esc(callText(code, LOC, tz, short, now))}</p><p class="note">${esc(X.tip)}</p>${mid}`;
}

export function buildTimeIndia(L, { page, write, P, esc, T, breadcrumbLd, X: WX }) {
  const code = L.code, X = TX[code], LOC = { hi: 'hi-IN', bn: 'bn-IN', en: 'en-IN', hinglish: 'en-IN' }[code], path = '/time/india/', now = Date.now();
  const rows = PLACES.map(([s, tz, fl, n]) => {
    const short = n[code].split(' (')[0], off = offAt(tz, now);
    const call = off === IN ? '—' : overlap(off).map(([a, b]) => `${hm(LOC, a)}–${hm(LOC, b)}`).join(', ');
    return `<tr><td>${fl} <a href="${P(L, `/time/${s}/`)}">${esc(short)}</a></td><td><b data-tz="${tz}"></b></td><td>${esc(call)}</td><td>${esc(off === IN ? '—' : midTxt(LOC, tz, nextMidnightIST(now)))}</td></tr>`;
  }).join('');
  const faq = X.faq;
  write(L, path, page(L, {
    path, title: X.iT, description: X.iD,
    jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [WX.tNav, '/time/'], [X.iH1.replace(/^🇮🇳 /, ''), path]]), { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }],
    body: `<style>.wt-clock{color:#1f2937;text-align:center;padding:18px;border-radius:18px;background:linear-gradient(135deg,#fff4e6,#ebfbee);border:1px solid var(--line);margin:12px 0}.wt-clock b{display:block;font-size:46px;font-weight:800;letter-spacing:1px}.wt-t{width:100%;border-collapse:collapse}.wt-t td,.wt-t th{padding:7px 8px;border-bottom:1px solid var(--line);text-align:left;font-size:14px}</style>
<div class="wrap narrow article"><p class="crumbs"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › <a href="${P(L, '/time/')}">${esc(WX.tNav)}</a> › IST</p>
<h1>${esc(X.iH1)}</h1><div class="wt-clock">🇮🇳 IST (UTC+5:30)<b id="in-time">—</b><span id="in-date"></span></div>
<p class="lead">${esc(X.iLead)}</p>
<h2>${esc(X.tH)}</h2><div class="table-wrap"><table class="wt-t"><tr>${X.cols.map((c) => `<th>${esc(c)}</th>`).join('')}</tr>${rows}</table></div>
<p class="note">${esc(X.tip)}</p><div class="ad" aria-hidden="true"></div>
<h2>${esc(T.faqH || { hi: 'अक्सर पूछे जाने वाले सवाल', hinglish: 'Aksar poochhe jaane wale sawaal', en: 'Frequently asked questions', bn: 'প্রায়ই জিজ্ঞেস করা প্রশ্ন' }[code])}</h2>${faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('')}
<p><a class="btn btn-ghost" href="${P(L, '/time/')}">${esc(WX.tNav)} →</a> <a class="btn btn-ghost" href="${P(L, '/currency/')}">${esc(WX.cNav)} →</a></p></div>
<script>(function(){function f(z,o){return new Intl.DateTimeFormat('${LOC}',Object.assign({timeZone:z},o)).format(new Date())}function t(){document.getElementById('in-time').textContent=f('Asia/Kolkata',{hour:'numeric',minute:'2-digit',second:'2-digit'});document.getElementById('in-date').textContent=f('Asia/Kolkata',{weekday:'long',day:'numeric',month:'long',year:'numeric'});document.querySelectorAll('[data-tz]').forEach(function(e){e.textContent=f(e.dataset.tz,{hour:'numeric',minute:'2-digit',weekday:'short'})})}t();setInterval(t,1000)})();</script>`,
  }));
}

// New Year / birthday wish pages: computed in the visitor's browser; hidden for visitors already on IST
const MW = {
  hi: ['🌍 विदेश में हैं? भारत में रात 12 बजे आपके यहाँ', 'बजेंगे — उसी समय मैसेज भेजें।'],
  hinglish: ['🌍 Videsh mein hain? India mein raat 12 baje aapke yahan', 'bajenge — usi time message bhejein.'],
  en: ['🌍 Abroad? Midnight in India is', 'where you are — send your wish then.'],
  bn: ['🌍 বিদেশে আছেন? ভারতে রাত ১২টা মানে আপনার ওখানে', '— তখনই শুভেচ্ছা পাঠান।'],
};
export function midnightWidget(code, P, L, target = 'next', indiaLive = false) {
  const [a, b] = MW[code] || MW.en, LOC = { hi: 'hi-IN', bn: 'bn-IN', en: 'en-IN', hinglish: 'en-IN' }[code] || 'en-IN';
  return `<p class="note" id="mid-in" hidden></p><script>(function(){try{var z=Intl.DateTimeFormat().resolvedOptions().timeZone;if(!z||z==='Asia/Kolkata'||z==='Asia/Calcutta')return;var n=Date.now(),t=${target === 'ny' ? `Date.UTC(new Date(n+19800000).getUTCFullYear()+1,0,1)-19800000` : `(function(){var d=new Date(n+19800000);return Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate()+1)-19800000})()`};var s=new Intl.DateTimeFormat('${LOC}',{timeZone:z,weekday:'short',day:'numeric',month:'short',hour:'numeric',minute:'2-digit'}).format(new Date(t));var e=document.getElementById('mid-in');e.innerHTML=${JSON.stringify(a)}+' <b>'+s+'</b> '+${JSON.stringify(b)}+'${indiaLive ? ` <a href="${P(L, '/time/india/')}">IST →</a>` : ''}';e.hidden=false}catch(x){}})();</script>`;
}
