/**
 * Festival wish strip (user 18 Dec 2026): a thin bar under the header on every page when a festival with a wish page
 * is 0–7 days away (7, 6 … 1, and the day itself); nothing otherwise. Not a popup (Google / AdSense: no intrusive
 * interstitials). ✕ hides it for that festival only. Not shown on the wish page it points to.
 * Dates: the panchang list (festival-dates.mjs) where it has the festival, else the fixed or moon-estimate dates
 * below (the same estimates as the wish pages say, "~"). Writes docs/assets/fest-strip.js (dynamic: the visitor's
 * own date decides, no rebuild needed day to day).
 */
import fs from 'node:fs';
import { DATES } from './festival-dates.mjs';

// slug of the wish page, emoji, where the date comes from (festival-dates key, 'MM-DD' every year, or fixed days)
const F = [
  ['merry-christmas', '🎄', { md: '12-25' }, ['क्रिसमस', 'Christmas', 'Christmas', 'বড়দিন']],
  ['happy-new-year', '🎆', { md: '01-01' }, ['नया साल', 'New Year', 'Naya Saal', 'নতুন বছর']],
  ['shab-e-meraj', '🌙', { d: ['2027-01-05'] }, ['शब-ए-मेराज', 'Shab-e-Meraj', 'Shab-e-Meraj', 'শবে মেরাজ']],
  ['lohri', '🔥', { k: 'lohri' }, ['लोहड़ी', 'Lohri', 'Lohri', 'লোহরি']],
  ['makar-sankranti', '🪁', { k: 'makar-sankranti' }, ['मकर संक्रांति', 'Makar Sankranti', 'Makar Sankranti', 'মকর সংক্রান্তি']],
  ['happy-pongal', '🌾', { k: 'pongal' }, ['पोंगल', 'Pongal', 'Pongal', 'পোঙ্গল']],
  ['happy-guru-gobind-singh-jayanti', '🙏', { k: 'guru-gobind-singh-jayanti' }, ['गुरु गोबिंद सिंह जयंती', 'Guru Gobind Singh Jayanti', 'Guru Gobind Singh Jayanti', 'গুরু গোবিন্দ সিং জয়ন্তী']],
  ['shab-e-barat', '🌙', { d: ['2027-01-24'] }, ['शब-ए-बरात', 'Shab-e-Barat', 'Shab-e-Barat', 'শবে বরাত']],
  ['happy-republic-day', '🇮🇳', { md: '01-26' }, ['गणतंत्र दिवस', 'Republic Day', 'Republic Day', 'প্রজাতন্ত্র দিবস']],
  ['rose-day', '🌹', { md: '02-07' }, ['रोज़ डे', 'Rose Day', 'Rose Day', 'রোজ ডে']],
  ['propose-day', '💍', { md: '02-08' }, ['प्रपोज़ डे', 'Propose Day', 'Propose Day', 'প্রপোজ ডে']],
  ['chocolate-day', '🍫', { md: '02-09' }, ['चॉकलेट डे', 'Chocolate Day', 'Chocolate Day', 'চকলেট ডে']],
  ['ramzan-mubarak', '🌙', { d: ['2027-02-09'] }, ['रमज़ान', 'Ramadan', 'Ramzan', 'রমজান']],
  ['teddy-day', '🧸', { md: '02-10' }, ['टेडी डे', 'Teddy Day', 'Teddy Day', 'টেডি ডে']],
  ['promise-day', '🤞', { md: '02-11' }, ['प्रॉमिस डे', 'Promise Day', 'Promise Day', 'প্রমিস ডে']],
  ['happy-vasant-panchami', '🌼', { k: 'vasant-panchami' }, ['वसंत पंचमी', 'Vasant Panchami', 'Vasant Panchami', 'বসন্ত পঞ্চমী']],
  ['hug-day', '🤗', { md: '02-12' }, ['हग डे', 'Hug Day', 'Hug Day', 'হাগ ডে']],
  ['happy-valentines-day', '❤️', { md: '02-14' }, ['वैलेंटाइन डे', "Valentine's Day", "Valentine's Day", 'ভালোবাসা দিবস']],
  ['happy-maha-shivratri', '🔱', { k: 'maha-shivratri' }, ['महाशिवरात्रि', 'Maha Shivratri', 'Maha Shivratri', 'মহাশিবরাত্রি']],
];

export function buildFestStrip(outDir) {
  const y0 = new Date().getUTCFullYear(), today = new Date(Date.now() + 5.5 * 36e5).toISOString().slice(0, 10);
  const list = [];
  for (const [slug, e, src, names] of F) {
    let ds = src.md ? [y0, y0 + 1, y0 + 2].map((y) => `${y}-${src.md}`) : src.d ? src.d : (DATES[src.k] || []).map((x) => x.d);
    const lim = new Date(Date.parse(today) + 400 * 864e5).toISOString().slice(0, 10); // a year ahead is enough: every build renews it
    for (const d of ds) if (d >= today && d <= lim) list.push([d, slug, e, names]);
  }
  list.sort((a, b) => a[0].localeCompare(b[0]));
  const js = `/* festival wish strip: built by src/fest-strip.mjs, ${list.length} days */
(() => {
const L = ${JSON.stringify(list)};
const LG = { hi: 0, en: 1, 'hi-Latn': 2, bn: 3 }, BASE = ['/', '/en/', '/hinglish/', '/bn/'];
const T = [['{f} आ रहा है · {n} दिन बाकी', 'कल {f} है', 'आज {f} है', 'Wish भेजें', 'बंद करें'],
  ['{f} is in {n} days', '{f} is tomorrow', 'Today is {f}', 'Send a wish', 'Close'],
  ['{f} aa raha hai · {n} din baaki', 'Kal {f} hai', 'Aaj {f} hai', 'Wish bhejein', 'Band karein'],
  ['{f} আসছে · আর {n} দিন', 'কাল {f}', 'আজ {f}', 'শুভেচ্ছা পাঠান', 'বন্ধ করুন']];
const M = [['{f} की शुभकामनाएँ भेजें', 'अपनों के नाम से सुंदर Wish बनाइए और WhatsApp पर भेजिए — फ़्री।', 'Wish बनाएँ', 'बाद में'],
  ['Send {f} wishes', 'Make a lovely wish with their name and share it on WhatsApp — free.', 'Make a wish', 'Later'],
  ['{f} ki shubhkamnayein bhejein', 'Apno ke naam se sundar Wish banaiye aur WhatsApp par bhejiye — free.', 'Wish banayein', 'Baad mein'],
  ['{f}-এর শুভেচ্ছা পাঠান', 'প্রিয়জনের নাম দিয়ে সুন্দর শুভেচ্ছা বানিয়ে WhatsApp-এ পাঠান — ফ্রি।', 'শুভেচ্ছা বানান', 'পরে']];
const q = new URLSearchParams(location.search).get('festday'); // preview only: ?festday=2026-12-25
const now = q && /^\\d{4}-\\d\\d-\\d\\d$/.test(q) ? q : new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
const days = (d) => Math.round((Date.parse(d) - Date.parse(now)) / 864e5);
const hit = L.filter((x) => { const n = days(x[0]); return n >= 0 && n <= 7; });
if (!hit.length) return;
const n0 = days(hit[0][0]), same = hit.filter((x) => days(x[0]) === n0).slice(0, 2); // a day with two festivals: two buttons
const i = LG[document.documentElement.lang] ?? 0, t = T[i];
const key = (x) => 'ng-fw-' + x[1] + '-' + x[0];
const ls = (k, v) => { try { return v === undefined ? localStorage.getItem(k) : localStorage.setItem(k, v); } catch (e) { return null; } };
const show = same.filter((x) => !ls(key(x)) && !location.pathname.includes('/wishes/' + x[1] + '/'));
if (!show.length) return;
const sep = [' और ', ' and ', ' aur ', ' আর '][i], name = show.map((x) => x[3][i]).join(sep);
const msg = (n0 === 0 ? t[2] : n0 === 1 ? t[1] : t[0]).replace('{f}', name).replace('{n}', i === 3 ? String(n0).replace(/\\d/g, (c) => '০১২৩৪৫৬৭৮৯'[c]) : n0);
const el = document.createElement('div'); el.className = 'ng-fw'; el.setAttribute('role', 'region'); el.setAttribute('aria-label', name);
if (show.length > 1) el.classList.add('two');
el.innerHTML = '<span class="e" aria-hidden="true">' + show[0][2] + '</span><span class="t"></span><button type="button" class="x" aria-label="' + t[4] + '">✕</button><span class="bs">' +
  show.map((x) => '<a href="' + BASE[i] + 'wishes/' + x[1] + '/">' + (show.length > 1 ? x[2] + ' ' + x[3][i] : t[3]) + '</a>').join('') + '</span>';
el.querySelector('.t').textContent = msg;
el.querySelector('.x').onclick = () => { show.forEach((x) => ls(key(x), '1')); el.remove(); };
const st = document.createElement('style');
st.textContent = '.ng-fw{display:flex;align-items:center;gap:8px;background:linear-gradient(90deg,var(--soft,#fff0e3),#ffe3cc);border-bottom:1px solid var(--line,#eadfce);padding:7px 12px;font-size:14px;font-weight:700;line-height:1.3;color:var(--text,#2b2118)}.ng-fw .e{font-size:20px}.ng-fw .t{flex:1;min-width:0}.ng-fw a{flex:none;background:var(--brand,#d9480f);color:var(--brand-ink,#fff);text-decoration:none;border-radius:999px;padding:6px 12px;font-weight:800;white-space:nowrap}.ng-fw .bs{display:flex;gap:8px;order:2}.ng-fw .x{order:3;flex:none;}.ng-fw.two{flex-wrap:wrap}.ng-fw.two .t{flex:1 1 60%}.ng-fw.two .bs{order:4;flex-basis:100%;flex-wrap:wrap;padding-left:28px}.ng-fw .x{border:0;background:none;font-size:18px;color:var(--muted,#6f6257);cursor:pointer;padding:2px 4px}@media (prefers-color-scheme:dark){html:not([data-theme=light]) .ng-fw{background:var(--soft,#2a2018)}}[data-theme=dark] .ng-fw{background:#2a2018}.ng-fwm{position:fixed;right:12px;top:calc(12px + env(safe-area-inset-top,0px));z-index:950;width:min(340px,calc(100vw - 24px));display:flex;gap:10px;align-items:flex-start;background:var(--surface,#fff);color:var(--text,#2b2118);border:1px solid var(--line,#eadfce);border-left:5px solid var(--brand,#d9480f);border-radius:6px;padding:12px 34px 14px 12px;box-shadow:0 12px 34px rgba(0,0,0,.18);overflow:hidden;transform:translateX(calc(100% + 24px));transition:transform .4s cubic-bezier(.2,.9,.3,1.2)}.ng-fwm.on{transform:none}.ng-fwm .em{font-size:36px;line-height:1;flex:none}.ng-fwm .tx{min-width:0}.ng-fwm b{display:block;font-size:1rem;line-height:1.3}.ng-fwm .d{display:block;margin:2px 0 8px;font-size:.88rem;font-weight:700;color:var(--brand,#d9480f)}.ng-fwm .go{display:inline-block;background:var(--brand,#d9480f);color:var(--brand-ink,#fff);text-decoration:none;border-radius:6px;padding:7px 14px;font-weight:800;font-size:.92rem}.ng-fwm .x{position:absolute;top:6px;right:6px;border:0;background:none;font-size:17px;color:var(--muted,#6f6257);cursor:pointer;padding:4px}.ng-fwm .bar{position:absolute;left:0;bottom:0;height:3px;width:100%;background:var(--brand,#d9480f);opacity:.5;transform-origin:left;animation:ngfwb 10s linear forwards}.ng-fwm.hold .bar{animation-play-state:paused}@keyframes ngfwb{to{transform:scaleX(0)}}@media (prefers-reduced-motion:reduce){.ng-fwm{transition:none}}@keyframes ngfw{from{opacity:0}}@media print{.ng-fw,.ng-fwm{display:none}}';
document.head.appendChild(st);
const put = () => { const h = document.querySelector('.ngc-top:not([hidden])') || document.querySelector('header.site-head') || document.body.firstElementChild; h.after(el); };
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', put); else put();
// Popup (user 18 Dec 2026): once per festival per visitor, never on the first page straight from search: only on the
// 2nd page of a visit, or after 15 s on the first one. A small card with ✕ and "Later", never over another sheet.
const mk = 'ng-fwm-' + show[0][1] + '-' + show[0][0];
let pv = 0; try { pv = +sessionStorage.getItem('ng-pv') + 1; sessionStorage.setItem('ng-pv', pv); } catch (e) { /* private mode */ }
const pop = () => {
  if (ls(mk) || document.querySelector('.ng-fwm')) return;
  if (document.querySelector('.ng-sheet')) { setTimeout(pop, 15000); return; }
  ls(mk, '1'); const m = M[i], go = BASE[i] + 'wishes/' + show[0][1] + '/';
  const w = document.createElement('div'); w.className = 'ng-fwm'; w.setAttribute('role', 'complementary'); w.setAttribute('aria-labelledby', 'ng-fwm-h');
  w.innerHTML = '<div class="em" aria-hidden="true">' + show[0][2] + '</div><div class="tx"><b id="ng-fwm-h"></b><span class="d"></span><a class="go" href="' + go + '"></a></div><button type="button" class="x" aria-label="' + t[4] + '">✕</button><i class="bar" aria-hidden="true"></i>';
  w.querySelector('#ng-fwm-h').textContent = m[0].replace('{f}', show[0][3][i]);
  w.querySelector('.d').textContent = msg; w.querySelector('.go').textContent = m[2] + ' →';
  const close = () => { w.classList.remove('on'); setTimeout(() => w.remove(), 400); };
  w.querySelector('.x').onclick = close;
  // top right, just under the header and the strip when they are on screen (never over the menu buttons)
  const under = [document.querySelector('.ng-fw'), document.querySelector('.ngc-top:not([hidden]) header, header.site-head')].filter(Boolean).map((x) => x.getBoundingClientRect().bottom).filter((y) => y > 0 && y < innerHeight / 2);
  if (under.length) w.style.top = Math.round(Math.max(...under) + 8) + 'px';
  document.body.appendChild(w); requestAnimationFrame(() => requestAnimationFrame(() => w.classList.add('on')));
  // goes away by itself after 10 s; a finger or mouse on it holds it
  let left = 10000, t0 = Date.now(), tm = setTimeout(close, left);
  const hold = () => { clearTimeout(tm); left -= Date.now() - t0; w.classList.add('hold'); };
  const go2 = () => { t0 = Date.now(); w.classList.remove('hold'); tm = setTimeout(close, Math.max(left, 3000)); };
  w.addEventListener('pointerenter', hold); w.addEventListener('pointerleave', go2); w.addEventListener('focusin', hold);
};
if (new URLSearchParams(location.search).has('festpop')) setTimeout(pop, 300); // preview only
else if (pv >= 2) setTimeout(pop, 2500); else setTimeout(pop, 15000);
})();
`;
  fs.writeFileSync(`${outDir}/assets/fest-strip.js`, js);
  return list.length;
}
if (import.meta.url === `file://${process.argv[1]}`) console.log('fest-strip days', buildFestStrip(process.argv[2] || 'docs'));
