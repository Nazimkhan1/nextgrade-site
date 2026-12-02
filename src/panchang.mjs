/**
 * Panchang calculator for festival dates (no npm, runs in the build).
 *
 * Sun: Meeus ch. 25 (≈0.01°). Moon: Meeus ch. 47 (main 60 longitude terms, ≈0.003°). Sidereal = Lahiri
 * ayanamsa. Place: New Delhi (as Drik Panchang's default), Onam: Kochi. Times are JD (UT); civil dates IST.
 * Months are amanta (start at new moon): 0 Chaitra … 11 Phalguna; a month without a sankranti is adhik and
 * skipped. Tithi 1–15 shukla, 16–30 krishna (30 = amavasya).
 *
 * Checked by `node scripts/test-panchang.mjs` against published dates (2024–2027). Hand-checked dates in
 * festival-dates.mjs always win over these; this only fills the years nobody has typed in yet.
 */
const D2R = Math.PI / 180;
const sin = (d) => Math.sin(d * D2R), cos = (d) => Math.cos(d * D2R);
const norm = (d) => ((d % 360) + 360) % 360;
const sgn180 = (d) => norm(d + 180) - 180;

const jdOfDate = (ymd) => Date.parse(`${ymd}T00:00:00Z`) / 864e5 + 2440587.5; // 0h UT
const istDate = (jd) => new Date((jd - 2440587.5) * 864e5 + 5.5 * 36e5).toISOString().slice(0, 10);
const addDays = (ymd, n) => new Date(Date.parse(`${ymd}T00:00:00Z`) + n * 864e5).toISOString().slice(0, 10);

const deltaT = (jd) => 69 + 0.3 * ((jd - 2460676.5) / 365.25); // seconds; ≈69 s around 2025
const TT = (jd) => (jd + deltaT(jd) / 86400 - 2451545) / 36525;

/** Sun: apparent tropical longitude (deg), plus RA/dec for sunrise. */
const sunTrue = (T) => {
  const L0 = 280.46646 + 36000.76983 * T + 0.0003032 * T * T;
  const M = 357.52911 + 35999.05029 * T - 0.0001537 * T * T;
  const C = (1.914602 - 0.004817 * T - 0.000014 * T * T) * sin(M) + (0.019993 - 0.000101 * T) * sin(2 * M) + 0.000289 * sin(3 * M);
  return L0 + C;
};
const nutLon = (T) => -0.00478 * sin(125.04 - 1934.136 * T);
const sunLon = (jd) => { const T = TT(jd); return norm(sunTrue(T) - 0.00569 + nutLon(T)); };

// Meeus table 47.A (longitude): D, M, M', F, coefficient (1e-6 deg)
const ML = [
  [0, 0, 1, 0, 6288774], [2, 0, -1, 0, 1274027], [2, 0, 0, 0, 658314], [0, 0, 2, 0, 213618], [0, 1, 0, 0, -185116],
  [0, 0, 0, 2, -114332], [2, 0, -2, 0, 58793], [2, -1, -1, 0, 57066], [2, 0, 1, 0, 53322], [2, -1, 0, 0, 45758],
  [0, 1, -1, 0, -40923], [1, 0, 0, 0, -34720], [0, 1, 1, 0, -30383], [2, 0, 0, -2, 15327], [0, 0, 1, 2, -12528],
  [0, 0, 1, -2, 10980], [4, 0, -1, 0, 10675], [0, 0, 3, 0, 10034], [4, 0, -2, 0, 8548], [2, 1, -1, 0, -7888],
  [2, 1, 0, 0, -6766], [1, 0, -1, 0, -5163], [1, 1, 0, 0, 4987], [2, -1, 1, 0, 4036], [2, 0, 2, 0, 3994],
  [4, 0, 0, 0, 3861], [2, 0, -3, 0, 3665], [0, 1, -2, 0, -2689], [2, 0, -1, 2, -2602], [2, -1, -2, 0, 2390],
  [1, 0, 1, 0, -2348], [2, -2, 0, 0, 2236], [0, 1, 2, 0, -2120], [0, 2, 0, 0, -2069], [2, -2, -1, 0, 2048],
  [2, 0, 1, -2, -1773], [2, 0, 0, 2, -1595], [4, -1, -1, 0, 1215], [0, 0, 2, 2, -1110], [3, 0, -1, 0, -892],
  [2, 1, 1, 0, -810], [4, -1, -2, 0, 759], [0, 2, -1, 0, -713], [2, 2, -1, 0, -700], [2, 1, -2, 0, 691],
  [2, -1, 0, -2, 596], [4, 0, 1, 0, 549], [0, 0, 4, 0, 537], [4, -1, 0, 0, 520], [1, 0, -2, 0, -487],
  [2, 1, 0, -2, -399], [0, 0, 2, -2, -381], [1, 1, 1, 0, 351], [3, 0, -2, 0, -340], [4, 0, -3, 0, 330],
  [2, -1, 2, 0, 327], [0, 2, 1, 0, -323], [1, 1, -1, 0, 299], [2, 0, 3, 0, 294],
];
const moonLon = (jd) => {
  const T = TT(jd), T2 = T * T, T3 = T2 * T, T4 = T3 * T;
  const Lp = 218.3164477 + 481267.88123421 * T - 0.0015786 * T2 + T3 / 538841 - T4 / 65194000;
  const D = 297.8501921 + 445267.1114034 * T - 0.0018819 * T2 + T3 / 545868 - T4 / 113065000;
  const M = 357.5291092 + 35999.0502909 * T - 0.0001536 * T2 + T3 / 24490000;
  const Mp = 134.9633964 + 477198.8675055 * T + 0.0087414 * T2 + T3 / 69699 - T4 / 14712000;
  const F = 93.272095 + 483202.0175233 * T - 0.0036539 * T2 - T3 / 3526000 + T4 / 863310000;
  const E = 1 - 0.002516 * T - 0.0000074 * T2;
  let s = 0;
  for (const [d, m, mp, f, c] of ML) s += c * (m === 0 ? 1 : Math.abs(m) === 1 ? E : E * E) * sin(d * D + m * M + mp * Mp + f * F);
  s += 3958 * sin(119.75 + 131.849 * T) + 1962 * sin(Lp - F) + 318 * sin(53.09 + 479264.29 * T);
  return norm(Lp + s / 1e6 + nutLon(T));
};

/** Lahiri ayanamsa (mean), and sidereal longitudes (nutation taken out again). */
const ayanamsa = (jd) => { const T = TT(jd); return 23.857092 + (5029.0966 * T + 1.11113 * T * T) / 3600; };
const sidSun = (jd) => norm(sunLon(jd) - nutLon(TT(jd)) - ayanamsa(jd));
const sidMoon = (jd) => norm(moonLon(jd) - nutLon(TT(jd)) - ayanamsa(jd));
const elong = (jd) => norm(moonLon(jd) - sunLon(jd));

/** Newton search: time near `jd` where f (deg, increasing at ~rate/day) equals target. */
const solve = (f, target, jd, rate) => { for (let i = 0; i < 30; i++) { const d = sgn180(target - f(jd)); jd += d / rate; if (Math.abs(d) < 1e-7) break; } return jd; };
const elongAt = (target, jd) => solve(elong, target, jd, 12.19);
const sankrantiNear = (sign, jd) => solve(sidSun, sign * 30, jd, 0.9856);

// ---- Sunrise / sunset (upper limb, refraction: h0 = −0.833°)
const PLACES = { delhi: [28.6139, 77.209], kochi: [9.9312, 76.2673] };
const sunEq = (jd) => {
  const T = TT(jd), lam = sunLon(jd), eps = 23.439291 - 0.0130042 * T;
  return { ra: norm(Math.atan2(cos(eps) * sin(lam), cos(lam)) / D2R), dec: Math.asin(sin(eps) * sin(lam)) / D2R };
};
const gmst = (jd) => norm(280.46061837 + 360.98564736629 * (jd - 2451545));
const solarEvent = (ymd, kind, place = 'delhi') => {
  const [lat, lon] = PLACES[place];
  let jd = jdOfDate(ymd) + ((kind === 'rise' ? 6 : kind === 'set' ? 18 : 12) - 5.5) / 24 - (lon - 82.5) / 360;
  for (let i = 0; i < 8; i++) {
    const { ra, dec } = sunEq(jd);
    const H0 = Math.acos((sin(-0.8333) - sin(lat) * sin(dec)) / (cos(lat) * cos(dec))) / D2R;
    const want = kind === 'rise' ? -H0 : kind === 'set' ? H0 : 0;
    jd -= sgn180(gmst(jd) + lon - ra - want) / 360.98564736629;
  }
  return jd;
};
const sunrise = (ymd, p) => solarEvent(ymd, 'rise', p);
const sunset = (ymd, p) => solarEvent(ymd, 'set', p);

/** Parts of the civil day `ymd` used by the festival rules, as [start, end] JD. */
const kala = (ymd, name) => {
  const r = sunrise(ymd), s = sunset(ymd), day = s - r, night = sunrise(addDays(ymd, 1)) - s;
  switch (name) {
    case 'sunrise': return [r, r + 1e-6];
    case 'purvahna': return [r, r + day / 2]; // sunrise → midday
    case 'madhyahna': return [r + (2 * day) / 5, r + (3 * day) / 5];
    case 'aparahna': return [r + (3 * day) / 5, r + (4 * day) / 5];
    case 'pradosh': return [s, s + night / 5]; // 3 muhurtas after sunset
    case 'nishita': { const m = s + night / 2; return [m - night / 30, m + night / 30]; }
    default: throw new Error(`kala ${name}`);
  }
};

/** Lunar months (amanta) between two JDs: { start, end, month 0–11, adhik }. */
const lunarMonths = (fromJd, toJd) => {
  const out = [];
  let k = Math.floor((fromJd - 2451550.1) / 29.530588853) - 1;
  let prev = elongAt(0, 2451550.1 + k * 29.530588853);
  while (prev < toJd + 40) {
    k++;
    const next = elongAt(0, 2451550.1 + k * 29.530588853);
    const s1 = Math.floor(sidSun(prev) / 30), s2 = Math.floor(sidSun(next) / 30);
    out.push({ start: prev, end: next, month: (s1 + 1) % 12, adhik: s1 === s2 });
    prev = next;
  }
  return out;
};

/** Start/end JD of tithi t (1–30) inside a lunar month. */
const tithiSpan = (m, t) => {
  const g = m.start + (t - 1) * (m.end - m.start) / 30;
  return [elongAt((t - 1) * 12, g), elongAt((t % 30) * 12, g + 0.98)];
};

const overlap = (a, b) => Math.max(0, Math.min(a[1], b[1]) - Math.max(a[0], b[0]));
/** Civil date (IST) of the day whose `kala` holds the tithi span best; no overlap → the day at whose sunrise
 * it runs, else (kshaya tithi) the day it starts in. */
const pickDay = ([s, e], k) => {
  const first = istDate(s - 0.5);
  let best = null, bestOv = 0;
  for (let i = 0; i < 4; i++) {
    const d = addDays(first, i), ov = overlap([s, e], kala(d, k));
    if (ov > bestOv + 1e-9 || (k === 'sunrise' && ov > 0 && !best)) { best = d; bestOv = ov; }
  }
  if (best) return best;
  for (let i = 0; i < 4; i++) { const d = addDays(first, i), r = sunrise(d); if (r >= s && r < e) return d; }
  for (let i = 0; i < 4; i++) { const d = addDays(first, i); if (s >= sunrise(d) && s < sunrise(addDays(d, 1))) return d; }
  return istDate(s);
};

// Tithi festivals: amanta month, tithi, part of the day (Drik Panchang rules, simplified).
const TITHI_FEST = {
  'vasant-panchami': [10, 5, 'purvahna'],
  'maha-shivratri': [10, 29, 'nishita'],
  'ram-navami': [0, 9, 'madhyahna'],
  janmashtami: [4, 23, 'nishita'], // Bhadrapada krishna ashtami (purnimanta), smarta
  'ganesh-chaturthi': [5, 4, 'madhyahna'],
  navratri: [6, 1, 'sunrise'],
  dussehra: [6, 10, 'aparahna'],
  diwali: [6, 30, 'pradosh'],
  'chhath-puja': [7, 6, 'sunrise'],
  'guru-nanak-jayanti': [7, 15, 'sunrise'],
  'guru-gobind-singh-jayanti': [9, 7, 'sunrise'],
};

/** Purnima after bhadra (bhadra = first half of the tithi): first day whose `order` kalas hold it
 * (Raksha Bandhan: aparahna, else sunrise, else pradosh; Holika Dahan: pradosh, else sunrise). */
const purnimaAfterBhadra = (m, order) => {
  const [s, e] = tithiSpan(m, 15), eff = [(s + e) / 2, e], first = istDate(s - 0.5);
  const days = [0, 1, 2, 3].map((i) => addDays(first, i));
  for (const k of order) {
    const d = k === 'sunrise' ? days.find((x) => { const r = sunrise(x); return r >= eff[0] && r < eff[1]; }) : days.find((x) => overlap(eff, kala(x, k)) > 0);
    if (d) return d;
  }
  return istDate(eff[0]);
};
const rakhi = (m) => purnimaAfterBhadra(m, ['aparahna', 'sunrise', 'pradosh']);
/** Holika Dahan (Drik): the first evening on which purnima runs between sunset and midnight (if bhadra covers
 * pradosh, Drik still keeps that evening and gives bhadra-punchha / after-bhadra timings). Holi is the day after. */
const holikaDahan = (m) => {
  const [s, e] = tithiSpan(m, 15);
  let d = istDate(s - 0.5);
  for (let i = 0; i < 3 && overlap([s, e], [sunset(d), (sunset(d) + sunrise(addDays(d, 1))) / 2]) === 0; i++) d = addDays(d, 1);
  return d;
};

/** Solar: when the Sun enters `sign` (sidereal; 0 Mesha, 9 Makara). transitDay = civil (IST) date;
 * day = next day if after sunset (Makar Sankranti, Pongal); hinduDay = sunrise-to-sunrise day (Baisakhi). */
const sankrantiDays = (sign, year) => {
  const jd = sankrantiNear(sign, jdOfDate(`${year}-01-01`) + norm(sign * 30 - sidSun(jdOfDate(`${year}-01-01`))) / 0.9856);
  const d = istDate(jd);
  return { jd, transitDay: d, day: jd < sunset(d) ? d : addDays(d, 1), hinduDay: jd < sunrise(d) ? addDays(d, -1) : d };
};

/** Onam (Thiruvonam): the day in Chingam (Sun in Simha) when Shravana nakshatra holds 2 h 24 min after Kochi sunrise. */
const onam = (year) => {
  for (let d = `${year}-08-10`; d < `${year}-09-25`; d = addDays(d, 1)) {
    const t = sunrise(d, 'kochi') + 0.1;
    if (Math.floor(sidSun(t) / 30) === 4 && Math.floor(sidMoon(t) / (360 / 27)) === 21) return d;
  }
  return null;
};

/** Eid (India): Umm al-Qura date + 1 day (the moon is usually seen in India a day after Saudi Arabia). */
const hijri = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', { timeZone: 'UTC', day: 'numeric', month: 'numeric', year: 'numeric' });
const hijriParts = (ymd) => Object.fromEntries(hijri.formatToParts(new Date(`${ymd}T12:00:00Z`)).filter((p) => p.type !== 'literal').map((p) => [p.type, +p.value]));
const eid = (year, hm, hd) => {
  const out = [];
  for (let d = `${year}-01-01`; d <= `${year}-12-31`; d = addDays(d, 1)) { const p = hijriParts(d); if (p.month === hm && p.day === hd) out.push(addDays(d, 1)); }
  return out;
};

/** All computed dates for `slug` whose day falls in years y0…y1 (inclusive). Returns sorted YYYY-MM-DD list. */
const cache = new Map();
const monthsFor = (y0, y1) => {
  const key = `${y0}-${y1}`;
  if (!cache.has(key)) cache.set(key, lunarMonths(jdOfDate(`${y0 - 1}-11-01`), jdOfDate(`${y1 + 1}-02-01`)));
  return cache.get(key);
};
const computeDates = (slug, y0, y1) => {
  const years = Array.from({ length: y1 - y0 + 1 }, (_, i) => y0 + i);
  let out = [];
  if (TITHI_FEST[slug]) {
    const [mo, t, k] = TITHI_FEST[slug];
    out = monthsFor(y0, y1).filter((m) => m.month === mo && !m.adhik).map((m) => pickDay(tithiSpan(m, t), k));
  } else if (slug === 'raksha-bandhan') out = monthsFor(y0, y1).filter((m) => m.month === 4 && !m.adhik).map(rakhi);
  else if (slug === 'holika-dahan' || slug === 'holi') { // Holi (Dhulandi) = the day after Holika Dahan
    out = monthsFor(y0, y1).filter((m) => m.month === 11 && !m.adhik).map(holikaDahan).map((d) => (slug === 'holi' ? addDays(d, 1) : d));
  } else if (slug === 'makar-sankranti' || slug === 'pongal') out = years.map((y) => sankrantiDays(9, y).day);
  else if (slug === 'lohri') out = years.map((y) => addDays(sankrantiDays(9, y).transitDay, -1));
  else if (slug === 'baisakhi') out = years.map((y) => sankrantiDays(0, y).hinduDay);
  else if (slug === 'onam') out = years.map(onam);
  else if (slug === 'eid-ul-fitr') out = years.flatMap((y) => eid(y, 10, 1));
  else if (slug === 'eid-ul-adha') out = years.flatMap((y) => eid(y, 12, 10));
  else return null;
  return [...new Set(out.filter((d) => d && +d.slice(0, 4) >= y0 && +d.slice(0, 4) <= y1))].sort();
};

export { computeDates, addDays, sunrise, sunset, istDate, elong, sidSun, lunarMonths };
