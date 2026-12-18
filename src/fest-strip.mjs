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
st.textContent = '.ng-fw{display:flex;align-items:center;gap:8px;background:linear-gradient(90deg,var(--soft,#fff0e3),#ffe3cc);border-bottom:1px solid var(--line,#eadfce);padding:7px 12px;font-size:14px;font-weight:700;line-height:1.3;color:var(--text,#2b2118)}.ng-fw .e{font-size:20px}.ng-fw .t{flex:1;min-width:0}.ng-fw a{flex:none;background:var(--brand,#d9480f);color:var(--brand-ink,#fff);text-decoration:none;border-radius:999px;padding:6px 12px;font-weight:800;white-space:nowrap}.ng-fw .bs{display:flex;gap:8px;order:2}.ng-fw .x{order:3;flex:none;}.ng-fw.two{flex-wrap:wrap}.ng-fw.two .t{flex:1 1 60%}.ng-fw.two .bs{order:4;flex-basis:100%;flex-wrap:wrap;padding-left:28px}.ng-fw .x{border:0;background:none;font-size:18px;color:var(--muted,#6f6257);cursor:pointer;padding:2px 4px}@media (prefers-color-scheme:dark){html:not([data-theme=light]) .ng-fw{background:var(--soft,#2a2018)}}[data-theme=dark] .ng-fw{background:#2a2018}@media print{.ng-fw{display:none}}';
document.head.appendChild(st);
const put = () => { const h = document.querySelector('.ngc-top:not([hidden])') || document.querySelector('header.site-head') || document.body.firstElementChild; h.after(el); };
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', put); else put();
})();
`;
  fs.writeFileSync(`${outDir}/assets/fest-strip.js`, js);
  return list.length;
}
if (import.meta.url === `file://${process.argv[1]}`) console.log('fest-strip days', buildFestStrip(process.argv[2] || 'docs'));
