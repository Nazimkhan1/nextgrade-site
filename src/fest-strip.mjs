/**
 * Festival wish card (user 18 Dec 2026): a small card that slides in at the bottom right when a festival with a wish page
 * is 0–7 days away (7, 6 … 1, and the day itself); nothing otherwise. Not a popup (Google / AdSense: no intrusive
 * interstitials). ✕ hides it for the rest of that day (it comes back the next day, user 20 Dec 2026). Not shown on the wish page it points to.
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
  ['happy-womens-day', '💐', { md: '03-08' }, ['महिला दिवस', "Women's Day", "Women's Day", 'নারী দিবস']],
  ['eid-mubarak', '🌙', { k: 'eid-ul-fitr' }, ['ईद', 'Eid', 'Eid', 'ঈদ']],
  ['happy-holi', '🎨', { k: 'holi' }, ['होली', 'Holi', 'Holi', 'হোলি']],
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
// second, small link to the Wishes app (user 20 Dec 2026): a surprise card that opens at midnight, first one free (no price here: the site says "100% free")
const W2 = ['रात 12 बजे का सरप्राइज़ कार्ड · फ़्री', 'Midnight surprise card · free', 'Raat 12 baje ka surprise card · free', 'রাত ১২টার সারপ্রাইজ কার্ড · ফ্রি'];
// twinkling Wish Drop ✦ icon in place of 🎁, so the eye goes to this link (user picked design A, 20 Dec 2026)
const SPK = '<svg class="spk" viewBox="0 0 24 24" aria-hidden="true"><path class="s1" fill="#ff3d9a" d="M12 3c.6 4.6 2.4 6.4 7 7-4.6.6-6.4 2.4-7 7-.6-4.6-2.4-6.4-7-7 4.6-.6 6.4-2.4 7-7z"/><path class="s2" fill="#8fc400" d="M20 0c.2 1.8.9 2.5 2.7 2.7-1.8.2-2.5.9-2.7 2.7-.2-1.8-.9-2.5-2.7-2.7C19.1 2.5 19.8 1.8 20 0z"/><path class="s3" fill="#ffb700" d="M4 16c.2 1.6.8 2.2 2.4 2.4-1.6.2-2.2.8-2.4 2.4-.2-1.6-.8-2.2-2.4-2.4 1.6-.2 2.2-.8 2.4-2.4z"/></svg>'; // shorter (user 20 Dec)
const WC = { 'merry-christmas': 'secret-santa', 'happy-new-year': 'newyear', 'happy-holi': 'holi', 'happy-valentines-day': 'swipe-right', 'rose-day': 'swipe-right', 'propose-day': 'swipe-right', 'hug-day': 'swipe-right', 'promise-day': 'swipe-right', 'teddy-day': 'swipe-right', 'chocolate-day': 'swipe-right' };
const wurl = (slug) => 'https://wishes.nextgrade.in/' + (WC[slug] ? 'make?card=' + WC[slug] + '&' : '?') + 'from=nextgrade';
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
const st = document.createElement('style');
st.textContent = '.ng-fwm{position:fixed;right:12px;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:950;width:min(340px,calc(100vw - 24px));display:flex;gap:10px;align-items:flex-start;background:var(--surface,#fff);color:var(--text,#2b2118);border:1px solid var(--line,#eadfce);border-left:5px solid var(--brand,#d9480f);border-radius:6px;padding:12px 34px 14px 12px;box-shadow:0 12px 34px rgba(0,0,0,.18);overflow:hidden;transform:translateX(calc(100% + 24px));transition:transform .4s cubic-bezier(.2,.9,.3,1.2)}.ng-fwm.on{transform:none}.ng-fwm .em{font-size:36px;line-height:1;flex:none}.ng-fwm .tx{min-width:0}.ng-fwm b{display:block;font-size:1rem;line-height:1.3}.ng-fwm .d{display:block;margin:2px 0 8px;font-size:.88rem;font-weight:700;color:var(--brand,#d9480f)}.ng-fwm .go{display:inline-block;background:var(--brand,#d9480f);color:var(--brand-ink,#fff);text-decoration:none;border-radius:6px;padding:7px 14px;font-weight:800;font-size:.92rem}.ng-fwm .w2{display:flex;align-items:center;gap:7px;margin-top:9px;font-size:.84rem;font-weight:700;line-height:1.35;color:var(--text,#2b2118);text-decoration:underline;text-decoration-color:var(--brand,#d9480f);text-underline-offset:3px}.ng-fwm .x{position:absolute;top:6px;right:6px;border:0;background:none;font-size:17px;color:var(--muted,#6f6257);cursor:pointer;padding:4px}.ng-fwm .bar{position:absolute;left:0;bottom:0;height:3px;width:100%;background:var(--brand,#d9480f);opacity:.5;transform-origin:left;animation:ngfwb 10s linear forwards}.ng-fwm.hold .bar{animation-play-state:paused}@keyframes ngfwb{to{transform:scaleX(0)}}@media (prefers-reduced-motion:reduce){.ng-fwm{transition:none}.ng-fwm .spk *{animation:none!important}}.ng-fwm .spk{width:26px;height:26px;flex:none;overflow:visible}.ng-fwm .spk .s1{transform-origin:12px 12px;animation:ngtw 1.4s ease-in-out infinite}.ng-fwm .spk .s2{transform-origin:20px 3px;animation:ngtw 1.4s .5s ease-in-out infinite}.ng-fwm .spk .s3{transform-origin:4px 18px;animation:ngtw 1.4s .9s ease-in-out infinite}@keyframes ngtw{0%,100%{transform:scale(.72) rotate(0);opacity:.55}50%{transform:scale(1.15) rotate(45deg);opacity:1}}@keyframes ngfw{from{opacity:0}}@media print{.ng-fwm{display:none}}';
document.head.appendChild(st);
// (the strip under the header was removed: user 18 Dec 2026, 'top me patti wala nhi chahiye'; only the card)
// Popup (user 18 Dec 2026): until the visitor taps ✕ or the wish button (then never again for that festival); never on the first page straight from search: only on the
// 2nd page of a visit, or after 15 s on the first one. A small card with ✕ and "Later", never over another sheet.
const mk = 'ng-fwm-' + show[0][1] + '-' + show[0][0];
let pv = 0; try { pv = +sessionStorage.getItem('ng-pv') + 1; sessionStorage.setItem('ng-pv', pv); } catch (e) { /* private mode */ }
const pop = () => {
  const seen = ls(mk); if (seen === '1' || seen === now || document.querySelector('.ng-fwm')) return; // '1' = wished; a date = ✕ on that day
  if (document.querySelector('.ng-sheet')) { setTimeout(pop, 15000); return; }
  const m = M[i], go = BASE[i] + 'wishes/' + show[0][1] + '/';
  const w = document.createElement('div'); w.className = 'ng-fwm'; w.setAttribute('role', 'complementary'); w.setAttribute('aria-labelledby', 'ng-fwm-h');
  w.innerHTML = '<div class="em" aria-hidden="true">' + show[0][2] + '</div><div class="tx"><b id="ng-fwm-h"></b><span class="d"></span><a class="go" href="' + go + '"></a><a class="w2" href="' + wurl(show[0][1]) + '"></a></div><button type="button" class="x" aria-label="' + t[4] + '">✕</button><i class="bar" aria-hidden="true"></i>';
  w.querySelector('#ng-fwm-h').textContent = m[0].replace('{f}', show[0][3][i]);
  w.querySelector('.d').textContent = msg; w.querySelector('.go').textContent = m[2] + ' →'; w.querySelector('.w2').innerHTML = SPK + '<span></span>'; w.querySelector('.w2 span').textContent = W2[i] + ' →';
  const close = () => { w.classList.remove('on'); setTimeout(() => w.remove(), 400); };
  // ✕ = not again today, back tomorrow (user 20 Dec 2026); a tap on 'Make a wish' = done for this festival; going away by itself = again on the next page
  w.querySelector('.x').onclick = () => { ls(mk, now); close(); };
  w.querySelector('.go').addEventListener('click', () => ls(mk, '1')); w.querySelector('.w2').addEventListener('click', () => ls(mk, '1'));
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
