/*
 * moon.js — moonrise, moonset, phase and illumination, worked out in the browser.
 * Moon position: the main terms of the lunar series in Jean Meeus, "Astronomical
 * Algorithms" (2nd ed.), chapter 47 (ELP-2000/82 truncation; error about 0.01°).
 * Sun position: Meeus chapter 25 (low precision, about 0.01°).
 * Rise/set: the moment the Moon's upper limb touches the horizon, with standard
 * refraction and parallax (Meeus ch. 15: h0 = 0.7275·π − 34′). Search step 10 min,
 * then bisection to under a second. Set-up idea follows SunCalc (MIT, © Vladimir Agafonkin),
 * written afresh here with the fuller Meeus series.
 * Times are plain Date objects (UTC inside); the page formats them in the chosen zone.
 */
(function (root) {
  'use strict';
  const RAD = Math.PI / 180, DEG = 180 / Math.PI;
  const sin = Math.sin, cos = Math.cos, asin = Math.asin, atan2 = Math.atan2;
  const norm = (a) => ((a % 360) + 360) % 360;
  const jd = (date) => date.getTime() / 864e5 + 2440587.5;
  const fromJd = (j) => new Date((j - 2440587.5) * 864e5);

  // Table 47.A: D, M, M', F, Σl (1e-6°), Σr (0.001 km)
  const LR = [
    [0, 0, 1, 0, 6288774, -20905355], [2, 0, -1, 0, 1274027, -3699111], [2, 0, 0, 0, 658314, -2955968],
    [0, 0, 2, 0, 213618, -569925], [0, 1, 0, 0, -185116, 48888], [0, 0, 0, 2, -114332, -3149],
    [2, 0, -2, 0, 58793, 246158], [2, -1, -1, 0, 57066, -152138], [2, 0, 1, 0, 53322, -170733],
    [2, -1, 0, 0, 45758, -204586], [0, 1, -1, 0, -40923, -129620], [1, 0, 0, 0, -34720, 108743],
    [0, 1, 1, 0, -30383, 104755], [2, 0, 0, -2, 15327, 10321], [0, 0, 1, 2, -12528, 0],
    [0, 0, 1, -2, 10980, 79661], [4, 0, -1, 0, 10675, -34782], [0, 0, 3, 0, 10034, -23210],
    [4, 0, -2, 0, 8548, -21636], [2, 1, -1, 0, -7888, 24208], [2, 1, 0, 0, -6766, 30824],
    [1, 0, -1, 0, -5163, -8379], [1, 1, 0, 0, 4987, -16675], [2, -1, 1, 0, 4036, -12831],
    [2, 0, 2, 0, 3994, -10445], [4, 0, 0, 0, 3861, -11650], [2, 0, -3, 0, 3665, 14403],
    [0, 1, -2, 0, -2689, -7003], [2, 0, -1, 2, -2602, 0], [2, -1, -2, 0, 2390, 10056],
    [1, 0, 1, 0, -2348, 6322], [2, -2, 0, 0, 2236, -9884], [0, 1, 2, 0, -2120, 5751],
    [0, 2, 0, 0, -2069, 0], [2, -2, -1, 0, 2048, -4950], [2, 0, 1, -2, -1773, 4130],
    [2, 0, 0, 2, -1595, 0], [4, -1, -1, 0, 1215, -3958], [0, 0, 2, 2, -1110, 0],
    [3, 0, -1, 0, -892, 3258], [2, 1, 1, 0, -810, 2616], [4, -1, -2, 0, 759, -1897],
    [0, 2, -1, 0, -713, -2117], [2, 2, -1, 0, -700, 2354], [2, 1, -2, 0, 691, 0],
    [2, -1, 0, -2, 596, 0], [4, 0, 1, 0, 549, -1423], [0, 0, 4, 0, 537, -1117],
    [4, -1, 0, 0, 520, -1571], [1, 0, -2, 0, -487, -1739],
  ];
  // Table 47.B: D, M, M', F, Σb (1e-6°)
  const B = [
    [0, 0, 0, 1, 5128122], [0, 0, 1, 1, 280602], [0, 0, 1, -1, 277693], [2, 0, 0, -1, 173237],
    [2, 0, -1, 1, 55413], [2, 0, -1, -1, 46271], [2, 0, 0, 1, 32573], [0, 0, 2, 1, 17198],
    [2, 0, 1, -1, 9266], [0, 0, 2, -1, 8822], [2, -1, 0, -1, 8216], [2, 0, -2, -1, 4324],
    [2, 0, 1, 1, 4200], [2, 1, 0, -1, -3359], [2, -1, -1, 1, 2463], [2, -1, 0, 1, 2211],
    [2, -1, -1, -1, 2065], [0, 1, -1, -1, -1870], [4, 0, -1, -1, 1828], [0, 1, 0, 1, -1794],
    [0, 0, 0, 3, -1749], [0, 1, -1, 1, -1565], [1, 0, 0, 1, -1491], [0, 1, 1, 1, -1475],
    [0, 1, 1, -1, -1410], [0, 1, 0, -1, -1344], [1, 0, 0, -1, -1335], [0, 0, 3, 1, 1107],
    [4, 0, 0, -1, 1021], [4, 0, -1, 1, 833],
  ];

  /** Geocentric ecliptic Moon: lon, lat (deg), dist (km). */
  // Terrestrial time runs about 69 s ahead of UT (ΔT, IERS 2026); the series use TT.
  const DT = 69.2 / 86400;
  function moonEcl(jUt) {
    const j = jUt + DT, T = (j - 2451545) / 36525, T2 = T * T, T3 = T2 * T, T4 = T3 * T;
    const Lp = norm(218.3164477 + 481267.88123421 * T - 0.0015786 * T2 + T3 / 538841 - T4 / 65194000);
    const D = norm(297.8501921 + 445267.1114034 * T - 0.0018819 * T2 + T3 / 545868 - T4 / 113065000);
    const M = norm(357.5291092 + 35999.0502909 * T - 0.0001536 * T2 + T3 / 24490000);
    const Mp = norm(134.9633964 + 477198.8675055 * T + 0.0087414 * T2 + T3 / 69699 - T4 / 14712000);
    const F = norm(93.272095 + 483202.0175233 * T - 0.0036539 * T2 - T3 / 3526000 + T4 / 863310000);
    const E = 1 - 0.002516 * T - 0.0000074 * T2;
    const A1 = norm(119.75 + 131.849 * T), A2 = norm(53.09 + 479264.29 * T), A3 = norm(313.45 + 481266.484 * T);
    let sl = 0, sr = 0, sb = 0;
    for (const [d, m, mp, f, l, r] of LR) {
      const arg = (d * D + m * M + mp * Mp + f * F) * RAD, e = m === 0 ? 1 : Math.abs(m) === 1 ? E : E * E;
      sl += l * e * sin(arg); sr += r * e * cos(arg);
    }
    for (const [d, m, mp, f, b] of B) {
      const e = m === 0 ? 1 : Math.abs(m) === 1 ? E : E * E;
      sb += b * e * sin((d * D + m * M + mp * Mp + f * F) * RAD);
    }
    sl += 3958 * sin(A1 * RAD) + 1962 * sin((Lp - F) * RAD) + 318 * sin(A2 * RAD);
    sb += -2235 * sin(Lp * RAD) + 382 * sin(A3 * RAD) + 175 * sin((A1 - F) * RAD) + 175 * sin((A1 + F) * RAD) + 127 * sin((Lp - Mp) * RAD) - 115 * sin((Lp + Mp) * RAD);
    return { lon: norm(Lp + sl / 1e6), lat: sb / 1e6, dist: 385000.56 + sr / 1000 };
  }

  /** Geocentric ecliptic Sun: lon (deg), dist (km). */
  function sunEcl(jUt) {
    const T = (jUt + DT - 2451545) / 36525;
    const L0 = 280.46646 + 36000.76983 * T + 0.0003032 * T * T;
    const M = 357.52911 + 35999.05029 * T - 0.0001537 * T * T, Mr = M * RAD;
    const e = 0.016708634 - 0.000042037 * T;
    const C = (1.914602 - 0.004817 * T - 0.000014 * T * T) * sin(Mr) + (0.019993 - 0.000101 * T) * sin(2 * Mr) + 0.000289 * sin(3 * Mr);
    const nu = (M + C) * RAD, R = 1.000001018 * (1 - e * e) / (1 + e * cos(nu));
    const om = (125.04 - 1934.136 * T) * RAD;
    return { lon: norm(L0 + C - 0.00569 - 0.00478 * sin(om)), lat: 0, dist: R * 149597870.7 };
  }

  const obliq = (j) => 23.4392911 - 0.0130042 * (j - 2451545) / 36525;
  function eq(lon, lat, j) {
    const e = obliq(j) * RAD, l = lon * RAD, b = lat * RAD;
    return { ra: atan2(sin(l) * cos(e) - Math.tan(b) * sin(e), cos(l)), dec: asin(sin(b) * cos(e) + cos(b) * sin(e) * sin(l)) };
  }
  const gmst = (j) => norm(280.46061837 + 360.98564736629 * (j - 2451545)) * RAD;
  function altAz(ra, dec, j, lat, lon) {
    const H = gmst(j) + lon * RAD - ra, p = lat * RAD;
    const alt = asin(sin(p) * sin(dec) + cos(p) * cos(dec) * cos(H));
    const az = atan2(sin(H), cos(H) * sin(p) - Math.tan(dec) * cos(p)); // from south, westward
    return { alt: alt * DEG, az: norm(az * DEG + 180) }; // az from north, eastward
  }

  /** Moon altitude minus the rise/set altitude h0 (deg). */
  function moonH(j, lat, lon) {
    const m = moonEcl(j), q = eq(m.lon, m.lat, j), par = asin(6378.14 / m.dist) * DEG;
    const h = altAz(q.ra, q.dec, j, lat, lon);
    return { v: h.alt - (0.7275 * par - 0.5667), az: h.az, alt: h.alt };
  }
  function sunH(j, lat, lon) {
    const s = sunEcl(j), q = eq(s.lon, 0, j), h = altAz(q.ra, q.dec, j, lat, lon);
    return { v: h.alt + 0.8333, az: h.az, alt: h.alt };
  }

  /** Crossings of f over [j0, j0+1): returns { rise, set, riseAz, setAz, always }. */
  function crossings(f, j0, lat, lon) {
    const step = 10 / 1440, out = { rise: null, set: null, riseAz: null, setAz: null };
    let a = j0, fa = f(a, lat, lon).v;
    for (let i = 1; i <= 144; i++) {
      const b = j0 + i * step, fb = f(b, lat, lon).v;
      if ((fa < 0) !== (fb < 0)) {
        let lo = a, hi = b, flo = fa;
        for (let k = 0; k < 24; k++) { const mid = (lo + hi) / 2, fm = f(mid, lat, lon).v; if ((fm < 0) === (flo < 0)) { lo = mid; flo = fm; } else hi = mid; }
        const t = (lo + hi) / 2, az = f(t, lat, lon).az;
        if (fa < 0 && out.rise === null) { out.rise = fromJd(t); out.riseAz = az; }
        if (fa >= 0 && out.set === null) { out.set = fromJd(t); out.setAz = az; }
      }
      a = b; fa = fb;
    }
    if (out.rise === null && out.set === null) out.always = fa >= 0 ? 'up' : 'down';
    return out;
  }

  /** Local day = [midnight, next midnight) in a zone `tz` hours ahead of UTC. ymd = 'YYYY-MM-DD'. */
  const dayStartJd = (ymd, tz) => jd(new Date(`${ymd}T00:00:00Z`)) - tz / 24;

  function moonTimes(ymd, lat, lon, tz) { return crossings(moonH, dayStartJd(ymd, tz), lat, lon); }
  function sunTimes(ymd, lat, lon, tz) { return crossings(sunH, dayStartJd(ymd, tz), lat, lon); }

  /** Illumination, phase angle, elongation and age at a moment. */
  function illumination(date) {
    const j = jd(date), m = moonEcl(j), s = sunEcl(j);
    const el = norm(m.lon - s.lon); // 0 new, 180 full; < 180 waxing
    const psi = Math.acos(cos(m.lat * RAD) * cos((m.lon - s.lon) * RAD));
    const i = atan2(s.dist * sin(psi), m.dist - s.dist * cos(psi));
    return { fraction: (1 + cos(i)) / 2, elong: el, waxing: el < 180, distKm: m.dist };
  }
  /** Phase key from elongation: new, waxCres, firstQ, waxGib, full, wanGib, lastQ, wanCres. */
  function phaseKey(el) {
    if (el < 6 || el >= 354) return 'new';
    if (el < 84) return 'waxCres';
    if (el < 96) return 'firstQ';
    if (el < 174) return 'waxGib';
    if (el < 186) return 'full';
    if (el < 264) return 'wanGib';
    if (el < 276) return 'lastQ';
    return 'wanCres';
  }

  /** Next moment after `date` when elongation equals target (0 = new, 180 = full, 90, 270). */
  function nextPhase(date, target) {
    const f = (j) => { const m = moonEcl(j), s = sunEcl(j); return ((norm(m.lon - s.lon - target) + 180) % 360) - 180; };
    let j = jd(date), fj = f(j);
    // step forward in 1-day steps until the function goes from negative to positive
    for (let k = 0; k < 40; k++) {
      const j2 = j + 1, f2 = f(j2);
      if (fj < 0 && f2 >= 0) {
        let lo = j, hi = j2;
        for (let n = 0; n < 40; n++) { const mid = (lo + hi) / 2; if (f(mid) < 0) lo = mid; else hi = mid; }
        return fromJd((lo + hi) / 2);
      }
      j = j2; fj = f2;
    }
    return null;
  }
  /** Last new moon before `date` (for the Moon's age). */
  function prevNew(date) {
    let n = nextPhase(new Date(date.getTime() - 32 * 864e5), 0), last = null;
    while (n && n < date) { last = n; n = nextPhase(new Date(n.getTime() + 864e5), 0); }
    return last;
  }

  root.MoonCalc = { moonEcl, sunEcl, moonTimes, sunTimes, illumination, phaseKey, nextPhase, prevNew, jd, fromJd, moonH, sunH };
})(typeof window !== 'undefined' ? window : globalThis);
