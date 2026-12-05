/* Air quality on city weather pages (/mausam/<city>/), 6 Dec 2026.
   Data: Copernicus CAMS model via Open-Meteo Air Quality API (free, no key, CORS open; CC BY 4.0), cached 60 min.
   Shows India's National AQI (CPCB) worked out from the 24-hour average of PM2.5 and PM10 — the two pollutants that
   drive winter AQI in north India. It is a model estimate; station readings (CPCB / SAMEER app) can differ.
   Box: #aqi[data-lat][data-lon][data-lang]. window.NG_AQI exposes the maths for the self-test. */
(function () {
  // CPCB breakpoints: [concentration low, high, index low, high] (µg/m³, 24-hour average)
  var BP = {
    pm25: [[0, 30, 0, 50], [30, 60, 51, 100], [60, 90, 101, 200], [90, 120, 201, 300], [120, 250, 301, 400], [250, 380, 401, 500]],
    pm10: [[0, 50, 0, 50], [50, 100, 51, 100], [100, 250, 101, 200], [250, 350, 201, 300], [350, 430, 301, 400], [430, 600, 401, 500]],
  };
  function sub(kind, c) {
    if (c == null || isNaN(c)) return null;
    var t = BP[kind];
    for (var i = 0; i < t.length; i++) {
      var b = t[i];
      if (c <= b[1] || i === t.length - 1) return Math.min(500, Math.round(b[2] + (b[3] - b[2]) * (Math.min(c, b[1]) - b[0]) / (b[1] - b[0])));
    }
    return null;
  }
  function aqi(pm25, pm10) { var a = sub('pm25', pm25), b = sub('pm10', pm10); return a == null && b == null ? null : Math.max(a || 0, b || 0); }
  function cat(v) { return v <= 50 ? 0 : v <= 100 ? 1 : v <= 200 ? 2 : v <= 300 ? 3 : v <= 400 ? 4 : 5; }
  window.NG_AQI = { sub: sub, aqi: aqi, cat: cat };

  var box = document.getElementById('aqi');
  if (!box) return;
  var lang = box.dataset.lang || 'hi';
  var COL = ['#2b8a3e', '#74b816', '#f59f00', '#e8590c', '#c92a2a', '#7b1e1e'];
  var TX = {
    hi: { load: 'हवा की जानकारी लोड हो रही है…', err: 'अभी हवा की जानकारी नहीं मिल पाई — थोड़ी देर बाद दोबारा खोलें।', aqi: 'AQI (भारत)', avg: 'पिछले 24 घंटे का औसत', now: 'अभी', next: 'अगले घंटों में (हर घंटे का स्तर)',
      cats: ['अच्छी', 'संतोषजनक', 'मध्यम', 'ख़राब', 'बहुत ख़राब', 'गंभीर'],
      tips: ['हवा साफ़ है — बाहर टहलना, खेलना सब ठीक।', 'ज़्यादातर लोगों के लिए ठीक; बहुत संवेदनशील लोग लंबी कसरत थोड़ी कम करें।', 'दमा, दिल या फेफड़ों के मरीज़ बाहर ज़्यादा देर न रहें; बच्चे-बुज़ुर्ग भारी कसरत टालें।', 'सुबह-शाम की सैर टालें, बाहर जाएँ तो N95 मास्क पहनें; खिड़कियाँ बंद रखें।', 'बाहर कम से कम निकलें, N95 मास्क ज़रूर पहनें; बच्चे और बुज़ुर्ग घर के अंदर रहें, एयर प्यूरीफ़ायर हो तो चलाएँ।', 'हवा ख़तरनाक है — बाहर की हर गतिविधि टालें, N95 मास्क पहनें; साँस में तकलीफ़ हो तो डॉक्टर से मिलें।'],
      src: 'अनुमान: Copernicus (CAMS) मॉडल, Open-Meteo से; PM2.5 और PM10 के 24 घंटे के औसत से भारत के राष्ट्रीय AQI के नियम से निकाला। सरकारी स्टेशन (CPCB / SAMEER ऐप) की रीडिंग अलग हो सकती है।' },
    hinglish: { load: 'Hawa ki jaankari load ho rahi hai…', err: 'Abhi hawa ki jaankari nahi mil paayi — thodi der baad dobara kholein.', aqi: 'AQI (India)', avg: 'Pichhle 24 ghante ka average', now: 'Abhi', next: 'Agle ghanton mein (har ghante ka level)',
      cats: ['Achhi', 'Santoshjanak', 'Madhyam', 'Kharab', 'Bahut kharab', 'Gambhir'],
      tips: ['Hawa saaf hai — bahar tehalna, khelna sab theek.', 'Zyadatar logon ke liye theek; bahut sensitive log lambi exercise thodi kam karein.', 'Asthma, dil ya phephdon ke mareez bahar zyada der na rahein; bachche-buzurg bhaari exercise taalein.', 'Subah-shaam ki sair taalein, bahar jaayein to N95 mask pehnein; khidkiyan band rakhein.', 'Bahar kam se kam niklein, N95 mask zaroor pehnein; bachche aur buzurg ghar ke andar rahein, air purifier ho to chalayein.', 'Hawa khatarnaak hai — bahar ki har activity taalein, N95 mask pehnein; saans mein takleef ho to doctor se milein.'],
      src: 'Anumaan: Copernicus (CAMS) model, Open-Meteo se; PM2.5 aur PM10 ke 24 ghante ke average se Bharat ke National AQI ke niyam se nikala. Sarkari station (CPCB / SAMEER app) ki reading alag ho sakti hai.' },
    en: { load: 'Loading air quality…', err: 'Could not load air quality right now — please try again in a while.', aqi: 'AQI (India)', avg: 'Average of the last 24 hours', now: 'Now', next: 'Coming hours (hourly level)',
      cats: ['Good', 'Satisfactory', 'Moderate', 'Poor', 'Very poor', 'Severe'],
      tips: ['The air is clean — walks and outdoor play are fine.', 'Fine for most people; very sensitive people may cut long workouts a little.', 'People with asthma, heart or lung disease should limit time outdoors; children and the elderly should avoid heavy exercise.', 'Skip morning and evening walks, wear an N95 mask outside, keep windows shut.', 'Go out as little as possible and wear an N95 mask; keep children and the elderly indoors, run an air purifier if you have one.', 'The air is hazardous — avoid all outdoor activity, wear an N95 mask; see a doctor if breathing is hard.'],
      src: 'Estimate: Copernicus (CAMS) model via Open-Meteo; India’s National AQI worked out from the 24-hour average of PM2.5 and PM10. Official station readings (CPCB / SAMEER app) can differ.' },
    bn: { load: 'বাতাসের তথ্য লোড হচ্ছে…', err: 'এখন বাতাসের তথ্য পাওয়া গেল না — একটু পরে আবার খুলুন।', aqi: 'AQI (ভারত)', avg: 'গত 24 ঘণ্টার গড়', now: 'এখন', next: 'আগামী কয়েক ঘণ্টা (প্রতি ঘণ্টার মাত্রা)',
      cats: ['ভালো', 'সন্তোষজনক', 'মাঝারি', 'খারাপ', 'খুব খারাপ', 'গুরুতর'],
      tips: ['বাতাস পরিষ্কার — হাঁটা, খেলা সব ঠিক।', 'বেশিরভাগ মানুষের জন্য ঠিক; খুব সংবেদনশীলরা লম্বা ব্যায়াম একটু কমান।', 'হাঁপানি, হার্ট বা ফুসফুসের রোগীরা বাইরে বেশিক্ষণ থাকবেন না; শিশু-বয়স্করা ভারী ব্যায়াম এড়ান।', 'সকাল-সন্ধ্যার হাঁটা বাদ দিন, বাইরে N95 মাস্ক পরুন; জানালা বন্ধ রাখুন।', 'যতটা সম্ভব কম বেরোন, N95 মাস্ক অবশ্যই পরুন; শিশু ও বয়স্করা ঘরে থাকুন, এয়ার পিউরিফায়ার থাকলে চালান।', 'বাতাস বিপজ্জনক — বাইরের সব কাজ এড়ান, N95 মাস্ক পরুন; শ্বাসকষ্ট হলে ডাক্তার দেখান।'],
      src: 'আনুমানিক: Copernicus (CAMS) মডেল, Open-Meteo থেকে; PM2.5 আর PM10-এর 24 ঘণ্টার গড় থেকে ভারতের জাতীয় AQI নিয়মে হিসাব। সরকারি স্টেশনের (CPCB / SAMEER অ্যাপ) রিডিং আলাদা হতে পারে।' },
  }[lang] || null;
  if (!TX) return;
  var LOC = { hi: 'hi-IN', bn: 'bn-IN', en: 'en-IN', hinglish: 'en-IN' }[lang];
  var lat = box.dataset.lat, lon = box.dataset.lon;
  box.innerHTML = '<p class="note">' + TX.load + '</p>';
  var key = 'aqi:' + lat + ',' + lon;
  function get() {
    try { var c = JSON.parse(localStorage.getItem(key) || 'null'); if (c && Date.now() - c.at < 60 * 60e3) return Promise.resolve(c.d); } catch (e) {}
    return fetch('https://air-quality-api.open-meteo.com/v1/air-quality?latitude=' + lat + '&longitude=' + lon + '&hourly=pm10,pm2_5&past_days=1&forecast_days=2&timezone=Asia%2FKolkata')
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (d) { try { localStorage.setItem(key, JSON.stringify({ at: Date.now(), d: d })); } catch (e) {} return d; });
  }
  var avg = function (a) { a = a.filter(function (x) { return x != null; }); return a.length ? a.reduce(function (s, x) { return s + x; }, 0) / a.length : null; };
  get().then(function (d) {
    var h = d.hourly, now = Date.now(), idx = -1;
    // times are local IST "YYYY-MM-DDTHH:MM"; find the last hour that has started
    for (var i = 0; i < h.time.length; i++) if (Date.parse(h.time[i] + ':00+05:30') <= now) idx = i;
    if (idx < 23) throw new Error('short');
    var p25 = avg(h.pm2_5.slice(idx - 23, idx + 1)), p10 = avg(h.pm10.slice(idx - 23, idx + 1)), v = aqi(p25, p10);
    if (v == null) throw new Error('nodata');
    var c = cat(v), next = [];
    for (var j = idx + 1; j < Math.min(h.time.length, idx + 13); j++) { var hv = aqi(h.pm2_5[j], h.pm10[j]); if (hv != null) next.push([h.time[j], hv]); }
    var hour = function (t) { return new Intl.DateTimeFormat(LOC, { hour: 'numeric', timeZone: 'Asia/Kolkata' }).format(new Date(t + ':00+05:30')); };
    box.innerHTML = '<div class="aqi-card" style="border-color:' + COL[c] + '"><div class="aqi-num" style="background:' + COL[c] + '">' + v + '</div><div><div class="aqi-cat" style="color:' + COL[c] + '">' + TX.aqi + ': ' + TX.cats[c] + '</div>' +
      '<div class="aqi-pm">PM2.5 ' + Math.round(p25) + ' · PM10 ' + Math.round(p10) + ' µg/m³ <small>(' + TX.avg + ')</small></div><p class="aqi-tip">' + TX.tips[c] + '</p></div></div>' +
      (next.length ? '<p class="aqi-nh">' + TX.next + '</p><div class="aqi-row">' + next.map(function (x) { var k = cat(x[1]); return '<span style="background:' + COL[k] + '" title="' + TX.cats[k] + '"><b>' + x[1] + '</b><small>' + hour(x[0]) + '</small></span>'; }).join('') + '</div>' : '') +
      '<p class="aqi-src">' + TX.src + '</p>';
  }).catch(function () { box.innerHTML = '<p class="note">' + TX.err + '</p>'; });
})();
