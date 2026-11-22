/**
 * NextGrade calculators engine. One small script powers every /calculator/<slug>/ page.
 * The page provides a <form data-calc="<type>"> with named inputs and a .calc-result box.
 * Everything runs in the browser; nothing is sent anywhere.
 */
(function () {
  'use strict';
  var form = document.querySelector('form[data-calc]');
  if (!form) return;
  var type = form.getAttribute('data-calc');
  var out = document.querySelector('.calc-result');
  var strings = {};
  try { strings = JSON.parse(form.getAttribute('data-strings') || '{}'); } catch (e) { strings = {}; }

  function num(name) {
    var el = form.elements[name];
    if (!el) return NaN;
    return parseFloat(String(el.value).replace(/,/g, '').trim());
  }
  function val(name) {
    var el = form.elements[name];
    return el ? el.value : '';
  }
  function fmt(n, dp) {
    if (!isFinite(n)) return '—';
    var s = Number(n).toFixed(dp == null ? 2 : dp);
    // strip trailing .00
    if (dp == null && /\.00$/.test(s)) s = s.slice(0, -3);
    var parts = s.split('.');
    // Indian grouping: 10,00,000 (lakh / crore), not 1,000,000
    var neg = parts[0].charAt(0) === '-', ip = neg ? parts[0].slice(1) : parts[0];
    if (ip.length > 3) ip = ip.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + ip.slice(-3);
    parts[0] = (neg ? '-' : '') + ip;
    return parts.join('.');
  }
  function row(label, value, strong) {
    return '<div class="calc-row' + (strong ? ' calc-strong' : '') + '"><span>' + label + '</span><b>' + value + '</b></div>';
  }
  function show(html) { if (out) { out.innerHTML = html; out.hidden = false; } }
  function err(msg) { if (out) { out.innerHTML = '<p class="calc-err">' + msg + '</p>'; out.hidden = false; } }

  var S = function (k, d) { return strings[k] != null ? strings[k] : d; };

  var calc = {
    age: function () {
      var from = val('dob'), to = val('on') || new Date().toISOString().slice(0, 10);
      if (!from) return err(S('needDob', 'Please choose your date of birth.'));
      var a = new Date(from), b = new Date(to);
      if (isNaN(a) || isNaN(b)) return err(S('badDate', 'Please enter valid dates.'));
      if (b < a) return err(S('future', 'The date of birth is after the chosen date.'));
      var y = b.getFullYear() - a.getFullYear();
      var m = b.getMonth() - a.getMonth();
      var d = b.getDate() - a.getDate();
      if (d < 0) { m -= 1; d += new Date(b.getFullYear(), b.getMonth(), 0).getDate(); }
      if (m < 0) { y -= 1; m += 12; }
      var totalDays = Math.floor((b - a) / 86400000);
      var months = y * 12 + m;
      // whole days in UTC, so a birthday today gives 0 (not 365)
      var bU = Date.UTC(b.getFullYear(), b.getMonth(), b.getDate());
      var next = Date.UTC(b.getFullYear(), a.getMonth(), a.getDate());
      if (next < bU) next = Date.UTC(b.getFullYear() + 1, a.getMonth(), a.getDate());
      var toBday = Math.round((next - bU) / 86400000);
      show(
        row(S('age', 'Age'), '<b>' + y + '</b> ' + S('years', 'years') + ', ' + m + ' ' + S('months', 'months') + ', ' + d + ' ' + S('days', 'days'), true) +
        row(S('inMonths', 'In months'), fmt(months, 0) + ' ' + S('months', 'months')) +
        row(S('inWeeks', 'In weeks'), fmt(Math.floor(totalDays / 7), 0)) +
        row(S('inDays', 'In days'), fmt(totalDays, 0)) +
        row(S('nextBday', 'Next birthday in'), toBday + ' ' + S('days', 'days'))
      );
    },
    percentage: function () {
      var mode = val('mode') || 'xofy';
      if (mode === 'xofy') { // X% of Y
        var p = num('p'), y = num('y');
        if (isNaN(p) || isNaN(y)) return err(S('fill', 'Please fill the numbers.'));
        show(row(S('result', 'Result'), fmt(p) + '% ' + S('of', 'of') + ' ' + fmt(y) + ' = <b>' + fmt(p * y / 100) + '</b>', true));
      } else if (mode === 'xisy') { // X is what % of Y
        var x = num('x'), yy = num('y2');
        if (isNaN(x) || isNaN(yy) || yy === 0) return err(S('fill', 'Please fill the numbers.'));
        show(row(S('result', 'Result'), fmt(x) + ' ' + S('isPct', 'is') + ' <b>' + fmt(x / yy * 100) + '%</b> ' + S('of', 'of') + ' ' + fmt(yy), true));
      } else { // change from A to B
        var a = num('a'), b = num('b');
        if (isNaN(a) || isNaN(b) || a === 0) return err(S('fill', 'Please fill the numbers.'));
        var ch = (b - a) / a * 100;
        show(row(S('change', 'Change'), (ch >= 0 ? '+' : '') + fmt(ch) + '%', true));
      }
    },
    emi: function () {
      var p = num('p'), r = num('r'), n = num('n'), unit = val('nunit') || 'years';
      if (isNaN(p) || isNaN(r) || isNaN(n) || p <= 0 || n <= 0) return err(S('fill', 'Please fill loan amount, rate and tenure.'));
      var months = unit === 'months' ? n : n * 12;
      var i = r / 12 / 100;
      var emi = i === 0 ? p / months : p * i * Math.pow(1 + i, months) / (Math.pow(1 + i, months) - 1);
      var total = emi * months, interest = total - p;
      show(
        row(S('emi', 'Monthly EMI'), '₹ ' + fmt(emi), true) +
        row(S('principal', 'Principal'), '₹ ' + fmt(p)) +
        row(S('interest', 'Total interest'), '₹ ' + fmt(interest)) +
        row(S('total', 'Total payment'), '₹ ' + fmt(total))
      );
    },
    sip: function () {
      var m = num('m'), r = num('r'), y = num('n');
      if (isNaN(m) || isNaN(r) || isNaN(y) || m <= 0 || y <= 0) return err(S('fill', 'Please fill the amount, rate and years.'));
      var months = Math.round(y * 12), i = r / 12 / 100;
      var fv = i === 0 ? m * months : m * ((Math.pow(1 + i, months) - 1) / i) * (1 + i);
      var invested = m * months, gain = fv - invested;
      show(
        row(S('future', 'Future value'), '₹ ' + fmt(fv), true) +
        row(S('invested', 'You invested'), '₹ ' + fmt(invested)) +
        row(S('returns', 'Estimated returns'), '₹ ' + fmt(gain))
      );
    },
    gst: function () {
      var amt = num('amt'), r = num('r'), mode = val('mode') || 'add';
      if (isNaN(amt) || isNaN(r) || amt < 0) return err(S('fill', 'Please fill the amount and GST rate.'));
      if (mode === 'add') {
        var g = amt * r / 100;
        show(row(S('base', 'Base amount'), '₹ ' + fmt(amt)) + row('GST (' + fmt(r) + '%)', '₹ ' + fmt(g)) + row(S('total', 'Total (with GST)'), '₹ ' + fmt(amt + g), true));
      } else {
        var base = amt * 100 / (100 + r), gg = amt - base;
        show(row(S('total', 'Total (with GST)'), '₹ ' + fmt(amt)) + row('GST (' + fmt(r) + '%)', '₹ ' + fmt(gg)) + row(S('base', 'Base amount'), '₹ ' + fmt(base), true));
      }
    },
    discount: function () {
      var mrp = num('mrp'), d = num('d');
      if (isNaN(mrp) || isNaN(d) || mrp < 0) return err(S('fill', 'Please fill the price and discount.'));
      var saved = mrp * d / 100;
      show(row(S('final', 'Final price'), '₹ ' + fmt(mrp - saved), true) + row(S('saved', 'You save'), '₹ ' + fmt(saved)) + row(S('mrp', 'Original price'), '₹ ' + fmt(mrp)));
    },
    datediff: function () {
      var from = val('from'), to = val('to');
      if (!from || !to) return err(S('needDates', 'Please choose both dates.'));
      var a = new Date(from), b = new Date(to);
      if (isNaN(a) || isNaN(b)) return err(S('badDate', 'Please enter valid dates.'));
      if (b < a) { var t = a; a = b; b = t; }
      var days = Math.round((b - a) / 86400000);
      var y = b.getFullYear() - a.getFullYear(), mo = b.getMonth() - a.getMonth(), d = b.getDate() - a.getDate();
      if (d < 0) { mo -= 1; d += new Date(b.getFullYear(), b.getMonth(), 0).getDate(); }
      if (mo < 0) { y -= 1; mo += 12; }
      show(
        row(S('total', 'Total difference'), y + ' ' + S('years', 'yr') + ', ' + mo + ' ' + S('months', 'mo') + ', ' + d + ' ' + S('days', 'days'), true) +
        row(S('inDays', 'In days'), fmt(days, 0)) +
        row(S('inWeeks', 'In weeks'), fmt(Math.floor(days / 7), 0) + ' + ' + (days % 7) + ' ' + S('days', 'days'))
      );
    },
    si: function () {
      var p = num('p'), r = num('r'), t = num('t');
      if (isNaN(p) || isNaN(r) || isNaN(t) || p < 0) return err(S('fill', 'Please fill principal, rate and time.'));
      var si = p * r * t / 100;
      show(row(S('interest', 'Interest'), '₹ ' + fmt(si), true) + row(S('principal', 'Principal'), '₹ ' + fmt(p)) + row(S('total', 'Total amount'), '₹ ' + fmt(p + si)));
    },
    ci: function () {
      var p = num('p'), r = num('r'), t = num('t'), n = parseFloat(val('n')) || 1;
      if (isNaN(p) || isNaN(r) || isNaN(t) || p < 0) return err(S('fill', 'Please fill principal, rate and time.'));
      var a = p * Math.pow(1 + r / (100 * n), n * t), ci = a - p;
      show(row(S('interest', 'Compound interest'), '₹ ' + fmt(ci), true) + row(S('principal', 'Principal'), '₹ ' + fmt(p)) + row(S('total', 'Total amount'), '₹ ' + fmt(a)));
    },
    fd: function () {
      var p = num('p'), r = num('r'), t = num('t');
      if (isNaN(p) || isNaN(r) || isNaN(t) || p < 0) return err(S('fill', 'Please fill deposit, rate and time.'));
      var a = p * Math.pow(1 + r / 400, 4 * t), it = a - p; // compounded quarterly
      show(row(S('maturity', 'Maturity amount'), '₹ ' + fmt(a), true) + row(S('principal', 'Deposit'), '₹ ' + fmt(p)) + row(S('interest', 'Interest earned'), '₹ ' + fmt(it)));
    },
    mileage: function () {
      var dist = num('dist'), fuel = num('fuel'), price = num('price');
      if (isNaN(dist) || isNaN(fuel) || fuel <= 0 || dist <= 0) return err(S('fill', 'Please fill distance and fuel.'));
      var mil = dist / fuel, html = row(S('mileage', 'Mileage'), '<b>' + fmt(mil, 1) + '</b> km/l', true);
      if (!isNaN(price) && price > 0) {
        html += row(S('tripCost', 'Fuel cost for this distance'), '₹ ' + fmt(fuel * price)) + row(S('perKm', 'Cost per km'), '₹ ' + fmt(fuel * price / dist));
      }
      show(html);
    },
    marks: function () {
      var got = num('got'), total = num('total');
      if (isNaN(got) || isNaN(total) || total <= 0) return err(S('fill', 'Please fill marks obtained and total.'));
      var pct = got / total * 100;
      var grade = pct >= 90 ? 'A+' : pct >= 80 ? 'A' : pct >= 70 ? 'B+' : pct >= 60 ? 'B' : pct >= 50 ? 'C' : pct >= 33 ? 'D' : 'F';
      show(row(S('percentage', 'Percentage'), '<b>' + fmt(pct, 2) + '%</b>', true) + row(S('obtained', 'Marks'), fmt(got) + ' / ' + fmt(total)) + row(S('grade', 'Grade'), grade));
    },
    rd: function () {
      var m = num('m'), r = num('r'), months = num('n');
      if (isNaN(m) || isNaN(r) || isNaN(months) || m <= 0 || months <= 0) return err(S('fill', 'Please fill the monthly deposit, rate and months.'));
      var maturity = 0;
      for (var k = 1; k <= Math.round(months); k++) {
        var remYears = (Math.round(months) - k + 1) / 12;
        maturity += m * Math.pow(1 + r / 400, 4 * remYears); // quarterly compounding
      }
      var invested = m * Math.round(months), interest = maturity - invested;
      show(row(S('maturity', 'Maturity amount'), '₹ ' + fmt(maturity), true) + row(S('invested', 'You deposit'), '₹ ' + fmt(invested)) + row(S('interest', 'Interest earned'), '₹ ' + fmt(interest)));
    },
    loaneli: function () {
      var emi = num('emi'), r = num('r'), t = num('t');
      if (isNaN(emi) || isNaN(r) || isNaN(t) || emi <= 0 || t <= 0) return err(S('fill', 'Please fill the EMI, rate and tenure.'));
      var i = r / 1200, n = t * 12;
      var p = i === 0 ? emi * n : emi * (Math.pow(1 + i, n) - 1) / (i * Math.pow(1 + i, n));
      var total = emi * n;
      show(row(S('eligible', 'Loan you can get'), '₹ ' + fmt(p), true) + row(S('emiRow', 'Monthly EMI'), '₹ ' + fmt(emi)) + row(S('interest', 'Total interest'), '₹ ' + fmt(total - p)) + row(S('total', 'Total payment'), '₹ ' + fmt(total)));
    },
    bmi: function () {
      var w = num('w'), h = num('h'), unit = val('hunit') || 'cm';
      if (isNaN(w) || isNaN(h) || w <= 0 || h <= 0) return err(S('fill', 'Please enter weight and height.'));
      var m = unit === 'cm' ? h / 100 : (unit === 'ft' ? h * 0.3048 : h);
      var bmi = w / (m * m);
      var cat = bmi < 18.5 ? S('under', 'Underweight') : bmi < 25 ? S('normal', 'Normal') : bmi < 30 ? S('over', 'Overweight') : S('obese', 'Obese');
      show(
        row('BMI', '<b>' + fmt(bmi, 1) + '</b>', true) +
        row(S('category', 'Category'), cat) +
        '<p class="calc-note">' + S('healthy', 'A BMI of 18.5–24.9 is usually considered healthy for adults.') + '</p>'
      );
    },
    gratuity: function () {
      var sal = num('sal'), yrs = num('yrs');
      if (isNaN(sal) || isNaN(yrs) || sal <= 0 || yrs <= 0) return err(S('fill', 'Please fill last salary and years of service.'));
      var y = Math.floor(yrs); if (yrs - y >= 0.5) y += 1;
      var g = sal * 15 / 26 * y, capped = Math.min(g, 2000000);
      var html = row(S('gratuity', 'Gratuity amount'), '₹ ' + fmt(capped), true) + row(S('yearsUsed', 'Years counted'), y + '');
      if (g > 2000000) html += '<p class="calc-note">' + S('capNote', 'Gratuity is tax-free up to ₹20,00,000; the amount shown is capped at that limit.') + '</p>';
      if (yrs < 5) html += '<p class="calc-note">' + S('fiveNote', 'Gratuity usually needs 5+ years of continuous service (except on death or disability).') + '</p>';
      show(html);
    },
    hra: function () {
      var basic = num('basic'), hra = num('hra'), rent = num('rent'), metro = val('metro') || 'no';
      if (isNaN(basic) || isNaN(hra) || isNaN(rent) || basic <= 0) return err(S('fill', 'Please fill basic salary, HRA received and rent paid.'));
      var pct = metro === 'yes' ? 0.5 : 0.4;
      var exempt = Math.max(0, Math.min(hra, rent - 0.10 * basic, pct * basic));
      var taxable = Math.max(0, hra - exempt);
      show(
        row(S('exempt', 'HRA exempt (tax-free)'), '₹ ' + fmt(exempt), true) +
        row(S('taxable', 'Taxable HRA'), '₹ ' + fmt(taxable)) +
        '<p class="calc-note">' + S('note', 'Exemption = least of: HRA received, rent − 10% of basic, and 50% (metro) / 40% (non-metro) of basic. Applies under the old tax regime.') + '</p>'
      );
    },
    takehome: function () {
      var ctc = num('ctc');
      if (isNaN(ctc) || ctc <= 0) return err(S('fill', 'Please enter your annual CTC.'));
      var basic = 0.5 * ctc, epfEmployer = 0.12 * basic, grat = 0.0481 * basic;
      var gross = ctc - epfEmployer - grat, epfEmp = 0.12 * basic, pt = 2400;
      var inHandY = gross - epfEmp - pt, inHandM = inHandY / 12;
      show(
        row(S('monthly', 'Approx in-hand / month'), '₹ ' + fmt(inHandM), true) +
        row(S('yearly', 'In-hand / year'), '₹ ' + fmt(inHandY)) +
        row(S('gross', 'Gross salary / year'), '₹ ' + fmt(gross)) +
        row(S('deductions', 'PF + prof. tax / year'), '₹ ' + fmt(epfEmp + pt)) +
        '<p class="calc-note">' + S('note', 'Estimate using common assumptions: Basic = 50% of CTC, PF = 12% of basic, gratuity = 4.81%, professional tax ≈ ₹200/month. Income tax (TDS) is NOT deducted here; your actual payslip may differ.') + '</p>'
      );
    }
  };

  function run() { if (calc[type]) calc[type](); }
  form.addEventListener('submit', function (e) { e.preventDefault(); run(); });
  form.addEventListener('input', function () { if (out && !out.hidden) run(); });
  // Prefill "age on" with today
  var onEl = form.elements['on'];
  if (onEl && !onEl.value) onEl.value = new Date().toISOString().slice(0, 10);
})();
