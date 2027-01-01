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
  // ---- Indian income tax, FY 2026-27 (new + old regime) ----
  function slabTax(t, slabs) { var tax = 0, prev = 0; for (var i = 0; i < slabs.length; i++) { var lim = slabs[i][0], rate = slabs[i][1]; if (t > prev) tax += (Math.min(t, lim) - prev) * rate; prev = lim; } return tax; }
  function surcharge(t, base, newR, slabs) {
    var steps = newR ? [[2e7, .25], [1e7, .15], [5e6, .10]] : [[5e7, .37], [2e7, .25], [1e7, .15], [5e6, .10]];
    for (var i = 0; i < steps.length; i++) if (t > steps[i][0]) {
      var th = steps[i][0], sur = base * steps[i][1];
      // marginal relief: tax + surcharge may not exceed (tax + surcharge at the threshold) + income above it
      var atTh = slabTax(th, slabs), nextLower = steps[i + 1] ? steps[i + 1][1] : 0, cap = atTh * (1 + nextLower) + (t - th);
      return Math.max(0, Math.min(sur, cap - base));
    }
    return 0;
  }
  function regime(t, newR, age) {
    t = Math.max(0, t);
    var slabs = newR ? [[4e5, 0], [8e5, .05], [12e5, .10], [16e5, .15], [20e5, .20], [24e5, .25], [Infinity, .30]]
      : [[age === '80' ? 5e5 : age === '60' ? 3e5 : 2.5e5, 0], [5e5, .05], [10e5, .20], [Infinity, .30]];
    if (!newR && age === '80') slabs = [[5e5, 0], [10e5, .20], [Infinity, .30]];
    var slab = slabTax(t, slabs), reb = 0;
    if (newR) { if (t <= 12e5) reb = Math.min(slab, 60000); else if (slab > t - 12e5) reb = slab - (t - 12e5); }
    else if (t <= 5e5) reb = Math.min(slab, 12500);
    var base = slab - reb, sur = surcharge(t, base, newR, slabs), cess = (base + sur) * 0.04;
    return { taxable: t, slab: slab, reb: reb, sur: sur, cess: cess, total: Math.round(base + sur + cess) };
  }
  function itaxBoth(inc, sal, age, c80, d80, hra, home, oth, nps) {
    var n = regime(inc - (sal ? 75000 : 0) - nps, true, age);
    var o = regime(inc - (sal ? 50000 : 0) - Math.min(c80, 150000) - d80 - hra - Math.min(home, 200000) - oth - nps, false, age);
    return { n: n, o: o };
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

  // forms with a "mode" select: show only the fields for the chosen mode (label[data-mode])
  var modeSel = form.elements.mode;
  if (modeSel && modeSel.tagName === 'SELECT') {
    var syncMode = function () {
      var m = modeSel.value, ls = form.querySelectorAll('label[data-mode]');
      for (var i = 0; i < ls.length; i++) ls[i].hidden = ls[i].getAttribute('data-mode') !== m;
      if (out) out.hidden = true;
    };
    modeSel.addEventListener('change', syncMode);
    syncMode();
  }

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
      // labels come as templates ({n}, {p}, {r}) so each language keeps its own word order
      var T = function (k, d, o) { return S(k, d).replace(/\{(\w)\}/g, function (_, c) { return o[c] != null ? o[c] : ''; }); };
      var work = function (w) { return row(S('work', 'Working'), w); };
      if (mode === 'xofy') { // X% of Y
        var p = num('p'), y = num('y');
        if (isNaN(p) || isNaN(y)) return err(S('fill', 'Please fill the numbers.'));
        show(row(T('amtT', '{p}% of {n}', { p: fmt(p), n: fmt(y) }), '<b>' + fmt(p * y / 100) + '</b>', true) +
          work('(' + fmt(p) + ' × ' + fmt(y) + ') ÷ 100 = ' + fmt(p * y / 100)));
      } else if (mode === 'xisy') { // X is what % of Y
        var x = num('x'), yy = num('y2');
        if (isNaN(x) || isNaN(yy) || yy === 0) return err(S('fill', 'Please fill the numbers.'));
        show(row(T('isT', '{x} out of {y} as a percent', { x: fmt(x), y: fmt(yy) }), '<b>' + fmt(x / yy * 100) + '%</b>', true) +
          work('(' + fmt(x) + ' ÷ ' + fmt(yy) + ') × 100 = ' + fmt(x / yy * 100) + '%'));
      } else if (mode === 'change') { // change from A to B
        var a = num('a'), b = num('b');
        if (isNaN(a) || isNaN(b) || a === 0) return err(S('fill', 'Please fill the numbers.'));
        var ch = (b - a) / a * 100;
        show(row(S('change', 'Change'), '<b>' + (ch >= 0 ? '+' : '') + fmt(ch) + '%</b> ' + (ch >= 0 ? S('up', 'increase') : S('down', 'decrease')), true) +
          row(S('diff', 'Difference'), (b - a >= 0 ? '+' : '') + fmt(b - a)) +
          work('(' + fmt(b) + ' − ' + fmt(a) + ') ÷ ' + fmt(a) + ' × 100 = ' + fmt(ch) + '%'));
      } else if (mode === 'addsub') { // N + X% and N − X% together (GST, discount, hike)
        var n = num('n'), q = num('p2');
        if (isNaN(n) || isNaN(q)) return err(S('fill', 'Please fill the numbers.'));
        var part = n * q / 100, o = { n: fmt(n), p: fmt(q) };
        show(row(T('plusT', '{n} + {p}%', o), '<b>' + fmt(n + part) + '</b>', true) +
          row(T('minusT', '{n} − {p}%', o), '<b>' + fmt(n - part) + '</b>', true) +
          row(T('amtT', '{p}% of {n}', o), fmt(part)) +
          work(fmt(n) + ' × ' + fmt(1 + q / 100, 4).replace(/\.?0+$/, '') + ' = ' + fmt(n + part) + '; ' + fmt(n) + ' × ' + fmt(1 - q / 100, 4).replace(/\.?0+$/, '') + ' = ' + fmt(n - part)));
      } else { // reverse: R is P% of what? and the value before a P% rise / fall
        var r = num('r'), pp = num('p3');
        if (isNaN(r) || isNaN(pp) || pp === 0) return err(S('fill', 'Please fill the numbers.'));
        var o2 = { r: fmt(r), p: fmt(pp) };
        var html = row(T('origT', 'Number whose {p}% is {r}', o2), '<b>' + fmt(r * 100 / pp) + '</b>', true) +
          row(T('upT', 'Before a {p}% increase', o2), fmt(r / (1 + pp / 100)));
        if (pp < 100) html += row(T('downT', 'Before a {p}% decrease', o2), fmt(r / (1 - pp / 100)));
        show(html + work(fmt(r) + ' × 100 ÷ ' + fmt(pp) + ' = ' + fmt(r * 100 / pp) + '; ' + fmt(r) + ' ÷ ' + fmt(1 + pp / 100, 4).replace(/\.?0+$/, '') + ' = ' + fmt(r / (1 + pp / 100))));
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
    itax: function () {
      // FY 2026-27 (rates unchanged by Budget 2026). Returns both regimes; see src/calc-money.mjs for sources.
      var inc = num('inc'); if (isNaN(inc) || inc <= 0) return err(S('fill', 'Please enter your yearly income.'));
      var sal = val('sal') !== 'no', age = val('age') || 'lt60';
      var z = function (n) { n = num(n); return isNaN(n) || n < 0 ? 0 : n; };
      var r = itaxBoth(inc, sal, age, z('c80'), z('d80'), z('hra'), z('home'), z('oth'), z('nps'));
      var col = function (x, name, best) {
        return '<div class="calc-col' + (best ? ' best' : '') + '"><h3>' + name + (best ? ' ✓' : '') + '</h3>' + row(S('taxable', 'Taxable income'), '₹ ' + fmt(x.taxable, 0)) + row(S('tax', 'Tax'), '₹ ' + fmt(x.slab, 0)) +
          (x.reb ? row(S('reb', 'Rebate'), '− ₹ ' + fmt(x.reb, 0)) : '') + (x.sur ? row(S('sur', 'Surcharge'), '₹ ' + fmt(x.sur, 0)) : '') + row(S('cess', 'Cess 4%'), '₹ ' + fmt(x.cess, 0)) +
          row(S('total', 'Total tax'), '₹ ' + fmt(x.total, 0), true) + row(S('month', 'Per month'), '₹ ' + fmt(x.total / 12, 0)) + row(S('eff', 'Effective rate'), fmt(inc ? x.total / inc * 100 : 0, 1) + '%') + '</div>';
      };
      var d = r.o.total - r.n.total, bn = d >= 0;
      show('<p class="calc-verdict">' + (Math.abs(d) < 1 ? S('same', 'Same tax in both') : S('better', 'Cheaper for you') + ': <b>' + (bn ? S('newR', 'New regime') : S('oldR', 'Old regime')) + '</b> — ' + S('save', 'You save') + ' ₹ ' + fmt(Math.abs(d), 0)) + '</p><div class="calc-cols">' + col(r.n, S('newR', 'New regime'), bn && Math.abs(d) >= 1) + col(r.o, S('oldR', 'Old regime'), !bn) + '</div><p class="calc-note">' + S('note', '') + '</p>');
    },
    hra: function () {
      // HRA exemption = least of: HRA received; rent − 10% of (basic + DA); 50% (8 cities from FY 2026-27, 4 before) or 40% of (basic + DA)
      var b = num('basic'), h = num('hra'), r = num('rent'), da = num('da'), m = num('mon');
      if (isNaN(b) || b <= 0 || isNaN(h) || h <= 0 || isNaN(r) || r < 0) return err(S('fill', 'Please fill basic salary, HRA and rent.'));
      if (isNaN(da) || da < 0) da = 0; if (isNaN(m) || m <= 0) m = 12; m = Math.min(12, Math.round(m));
      var city = val('city') || 'other', yr = val('yr') || '2627';
      var big = yr === '2526' ? ['delhi', 'mumbai', 'kolkata', 'chennai'] : ['delhi', 'mumbai', 'kolkata', 'chennai', 'bengaluru', 'hyderabad', 'pune', 'ahmedabad'];
      var p = big.indexOf(city) >= 0 ? 50 : 40, sal = (b + da) * m;
      var l1 = h * m, l2 = Math.max(0, r * m - sal * 0.1), l3 = sal * p / 100, ex = Math.min(l1, l2, l3);
      var tag = function (v) { return v === ex ? ' <small>' + S('least', '← the lowest') + '</small>' : ''; };
      var needRent = h + (b + da) * 0.1, html = row(S('exempt', 'HRA exemption'), '₹ ' + fmt(ex, 0), true) + row(S('taxable', 'Taxable HRA'), '₹ ' + fmt(l1 - ex, 0)) + row(S('perMonth', 'Exempt per month'), '₹ ' + fmt(ex / m, 0)) +
        row(S('l1', 'HRA received'), '₹ ' + fmt(l1, 0) + tag(l1)) + row(S('l2', 'Rent − 10%'), '₹ ' + fmt(l2, 0) + tag(l2)) + row(S('l3', '{p}% of basic+DA').replace('{p}', p), '₹ ' + fmt(l3, 0) + tag(l3));
      var notes = [];
      if (ex >= l1) notes.push(S('allFree', 'Your whole HRA is tax-free.'));
      else if (l2 === 0) notes.push(S('noRent', 'No exemption.'));
      if (ex < l1 && l3 >= l1) notes.push(S('full', 'Rent needed: ₹{r}').replace('{r}', fmt(Math.ceil(needRent), 0)));
      if (r * m > 100000) notes.push(S('pan', 'Landlord PAN needed.'));
      notes.push(S('newReg', 'Old regime only.'));
      show(html + notes.map(function (n) { return '<p class="calc-note">' + n + '</p>'; }).join(''));
    },
    zakat: function () {
      // Nisab: 87.48 g gold (7.5 tola) or 612.36 g silver (52.5 tola) at the rate the user types; zakat 2.5% of net wealth.
      var z = function (n) { n = num(n); return isNaN(n) || n < 0 ? 0 : n; };
      var gr = z('grate'), sr = z('srate'), basis = val('basis') || 'silver', k = parseFloat(val('karat') || '22');
      if ((basis === 'gold' && !gr) || (basis === 'silver' && !sr)) return err(S('fill', 'Please enter today’s gold or silver rate.'));
      var gv = z('goldg') * gr * k / 24, sv = z('silverg') * sr;
      var total = gv + sv + z('cash') + z('bank') + z('invest') + z('stock') + z('lent'), debt = Math.min(z('debt'), total), net = total - debt;
      var nG = 87.48 * gr, nS = 612.36 * sr, nis = basis === 'gold' ? nG : nS, oth = basis === 'gold' ? nS : nG;
      var due = net >= nis && net > 0 ? net * 0.025 : 0;
      var html = row(S('due', 'Zakat due (2.5%)'), '₹ ' + fmt(due, 0), true) + row(S('total', 'Total zakatable wealth'), '₹ ' + fmt(total, 0)) +
        (gv ? row(S('goldv', 'Value of gold'), '₹ ' + fmt(gv, 0)) : '') + (sv ? row(S('silverv', 'Value of silver'), '₹ ' + fmt(sv, 0)) : '') +
        (debt ? row(S('minus', 'Debts subtracted'), '− ₹ ' + fmt(debt, 0)) : '') + row(S('net', 'Net wealth'), '₹ ' + fmt(net, 0)) + row(S('nisab', 'Nisab'), '₹ ' + fmt(nis, 0));
      var notes = [due ? S('yes', 'Zakat is due.') : S('notDue', 'Zakat is not due.')];
      if (oth) notes.push(S('other', 'By the other nisab: {n}').replace('{n}', '₹ ' + fmt(oth, 0)));
      if (due) notes.push(S('perMonth', '{m} a month').replace('{m}', '₹ ' + fmt(due / 12, 0)));
      notes.push(S('note', ''));
      show(html + notes.filter(Boolean).map(function (n) { return '<p class="calc-note">' + n + '</p>'; }).join(''));
    },
    salary: function () {
      var ctc = num('ctc'); if (isNaN(ctc) || ctc <= 0) return err(S('fill', 'Please enter your yearly CTC.'));
      var bp = parseFloat(val('bp') || '40') / 100, pfm = val('pf') || 'cap', gr = val('gr') === 'yes', reg = val('reg') || 'new';
      var pt = num('pt'); if (isNaN(pt) || pt < 0) pt = 200;
      // basic is a share of CTC; employer PF and gratuity come out of CTC (solve: CTC = gross + erPF + grat)
      var basic = ctc * bp, pf = pfm === 'none' ? 0 : pfm === 'cap' ? Math.min(basic * 0.12, 21600) : basic * 0.12, grat = gr ? basic * 0.0481 : 0;
      var gross = ctc - pf - grat;
      var r = reg === 'old' ? itaxBoth(gross, true, 'lt60', Math.min(pf, 150000), 0, 0, 0, 0, 0).o : itaxBoth(gross, true, 'lt60', 0, 0, 0, 0, 0, 0).n;
      var inY = gross - pf - pt * 12 - r.total;
      show(row(S('inhand', 'In hand every month'), '₹ ' + fmt(inY / 12, 0), true) + row(S('inhandY', 'In hand for the year'), '₹ ' + fmt(inY, 0)) +
        row(S('gross', 'Gross salary (month)'), '₹ ' + fmt(gross / 12, 0)) + row(S('basic', 'Basic (month)'), '₹ ' + fmt(basic / 12, 0)) +
        row(S('epf', 'Your PF (month)'), '− ₹ ' + fmt(pf / 12, 0)) + row(S('pt', 'Professional tax'), '− ₹ ' + fmt(pt, 0)) + row(S('tax', 'Income tax (month)'), '− ₹ ' + fmt(r.total / 12, 0)) +
        row(S('erpf', 'Employer PF (from CTC)'), '₹ ' + fmt(pf / 12, 0)) + (gr ? row(S('grat', 'Gratuity (from CTC)'), '₹ ' + fmt(grat / 12, 0)) : '') + '<p class="calc-note">' + S('note', '') + '</p>');
    },
    paycomm: function () {
      // 8th Pay Commission estimate: new basic = current basic × fitment factor (factor not final yet)
      var b = num('basic'), da = num('dap'), ff = parseFloat(val('ff'));
      if (isNaN(b) || b <= 0 || isNaN(ff)) return err(S('fill', 'Please enter your basic pay.'));
      if (isNaN(da) || da < 0) da = 0;
      var now = b + b * da / 100, nb = Math.round(b * ff / 100) * 100, up = nb - now;
      show(row(S('newBasic', 'New basic pay (estimate)'), '₹ ' + fmt(nb, 0), true) + row(S('nowGross', 'Basic + DA today'), '₹ ' + fmt(now, 0)) +
        row(S('rise', 'Rise over basic + DA'), (up >= 0 ? '+ ' : '− ') + '₹ ' + fmt(Math.abs(up), 0) + ' (' + fmt(up / now * 100, 1) + '%)') + row(S('factor', 'Fitment factor used'), '× ' + ff));
    },
    da: function () {
      var b = num('basic'), d1 = num('dold'), d2 = num('dnew');
      if (isNaN(b) || b <= 0 || isNaN(d1)) return err(S('fill', 'Please enter basic pay and DA %.'));
      var a1 = b * d1 / 100, h = row(S('daAmt', 'DA amount'), '₹ ' + fmt(a1, 0), true) + row(S('total', 'Basic + DA'), '₹ ' + fmt(b + a1, 0));
      if (!isNaN(d2)) { var a2 = b * d2 / 100; h += row(S('daNew', 'DA at the new rate'), '₹ ' + fmt(a2, 0)) + row(S('more', 'More per month'), '₹ ' + fmt(a2 - a1, 0)) + row(S('year', 'More per year'), '₹ ' + fmt((a2 - a1) * 12, 0)); }
      show(h);
    },
    creator: function () {
      // RPM ranges (₹ per 1000 views, creator's share) for a general topic and Indian viewers, then topic/audience factors
      var v = num('views'), plat = val('plat') || 'yt', niche = val('niche') || 'general', aud = val('aud') || 'in';
      if (isNaN(v) || v <= 0) return err(S('fill', 'Please enter monthly views.'));
      var base = { yt: [25, 90], shorts: [1.5, 6], fb: [10, 45], blog: [40, 160] }[plat];
      var nf = { general: 1, edu: 1.3, tech: 1.6, finance: 2.5, ent: 0.7, kids: 0.6 }[niche], af = { 'in': 1, mix: 2, world: 4 }[aud];
      var lo = base[0] * nf * af, hi = base[1] * nf * af, m1 = v / 1000 * lo, m2 = v / 1000 * hi;
      show(row(S('month', 'Estimated monthly earning'), '₹ ' + fmt(m1, 0) + ' – ₹ ' + fmt(m2, 0), true) +
        row(S('year', 'Estimated yearly earning'), '₹ ' + fmt(m1 * 12, 0) + ' – ₹ ' + fmt(m2 * 12, 0)) +
        row(S('day', 'Daily average'), '₹ ' + fmt(m1 / 30, 0) + ' – ₹ ' + fmt(m2 / 30, 0)) +
        row(S('rpm', 'RPM (per 1000 views)'), '₹ ' + fmt(lo, 1) + ' – ₹ ' + fmt(hi, 1)) +
        '<p class="calc-note">' + S('note', '') + '</p>');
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
    cgpa: function () {
      var c = num('cgpa');
      if (isNaN(c) || c < 0 || c > 10) return err(S('fill', 'Please enter a CGPA between 0 and 10.'));
      var pct = c * 9.5;
      show(row(S('percentage', 'Approximate percentage'), '<b>' + fmt(pct, 2) + '%</b>', true) + row(S('formula', 'Working'), fmt(c, 2) + ' × 9.5 = ' + fmt(pct, 2) + '%'));
    },
    ppf: function () {
      var d = num('d'), r = num('r'), n = Math.round(num('n'));
      if (isNaN(d) || isNaN(r) || isNaN(n) || d <= 0 || n <= 0) return err(S('fill', 'Please fill the yearly deposit, rate and years.'));
      if (d < 500 || d > 150000) return err(S('range', 'PPF allows only ₹500 to ₹1,50,000 a year.'));
      var q = r / 100, m = q === 0 ? d * n : d * ((Math.pow(1 + q, n) - 1) / q) * (1 + q); // deposit at the start of each year
      show(row(S('maturity', 'Maturity amount'), '₹ ' + fmt(m, 0), true) + row(S('invested', 'You deposit in total'), '₹ ' + fmt(d * n, 0)) + row(S('interest', 'Interest earned'), '₹ ' + fmt(m - d * n, 0)));
    },
    gratuity: function () {
      var s = num('s'), y = num('y'), mo = num('m');
      if (isNaN(s) || isNaN(y) || s <= 0 || y < 0) return err(S('fill', 'Please fill basic + DA and years of service.'));
      if (isNaN(mo)) mo = 0;
      var yrs = Math.floor(y) + (mo > 6 ? 1 : 0), g = s * 15 * yrs / 26, html = row(S('grat', 'Gratuity'), '₹ ' + fmt(Math.min(g, 2000000), 0), true) + row(S('years', 'Years counted'), String(yrs));
      if (g > 2000000) html += '<p class="calc-note">' + S('cap', 'The legal ceiling is ₹20 lakh.') + '</p>';
      if (yrs < 5) html += '<p class="calc-note">' + S('less5', 'Gratuity usually needs 5 years of service.') + '</p>';
      show(html);
    },
    lumpsum: function () {
      var p = num('p'), r = num('r'), t = num('t');
      if (isNaN(p) || isNaN(r) || isNaN(t) || p <= 0 || t <= 0) return err(S('fill', 'Please fill the amount, return and years.'));
      var v = p * Math.pow(1 + r / 100, t), html = row(S('value', 'Estimated value'), '₹ ' + fmt(v, 0), true) + row(S('invested', 'Invested'), '₹ ' + fmt(p, 0)) + row(S('gain', 'Estimated gain'), '₹ ' + fmt(v - p, 0));
      if (r > 0) html += row(S('double', 'Years to double (rule of 72)'), fmt(72 / r, 1));
      show(html);
    },
    ssy: function () {
      var d = num('d'), r = num('r'), y = Math.round(num('y'));
      if (isNaN(d) || isNaN(r) || d <= 0) return err(S('fill', 'Please fill the yearly deposit, rate and year.'));
      if (d < 250 || d > 150000) return err(S('range', 'Sukanya accounts allow only ₹250 to ₹1,50,000 a year.'));
      var q = r / 100, v15 = q === 0 ? d * 15 : d * ((Math.pow(1 + q, 15) - 1) / q) * (1 + q), m = v15 * Math.pow(1 + q, 6); // 15 yearly deposits at the start of the year, then 6 years of interest only
      var html = row(S('maturity', 'Maturity amount'), '₹ ' + fmt(m, 0), true) + row(S('invested', 'You deposit in total'), '₹ ' + fmt(d * 15, 0)) + row(S('interest', 'Interest earned'), '₹ ' + fmt(m - d * 15, 0));
      if (!isNaN(y) && y > 2014 && y < 2100) html += row(S('lastDep', 'Year of the last deposit'), String(y + 14)) + row(S('matYear', 'Year the account matures'), String(y + 21));
      show(html);
    },
    nps: function () {
      var m = num('m'), a = Math.round(num('a')), r = num('r'), ar = num('ar'), govt = val('sec') === 'govt';
      if (isNaN(m) || isNaN(a) || isNaN(r) || m <= 0) return err(S('fill', 'Please fill the monthly contribution, age and return.'));
      if (a < 18 || a > 59) return err(S('age', 'Age should be between 18 and 59.'));
      if (isNaN(ar) || ar < 0) ar = 6;
      var n = (60 - a) * 12, i = r / 1200, c = i === 0 ? m * n : m * ((Math.pow(1 + i, n) - 1) / i) * (1 + i); // start-of-month contributions
      var lumpPct = govt ? 0.6 : 0.8, lump = c * lumpPct, ann = c - lump;
      show(row(S('corpus', 'Total fund at 60'), '₹ ' + fmt(c, 0), true) + row(S('invested', 'You put in'), '₹ ' + fmt(m * n, 0)) + row(S('gain', 'Estimated growth'), '₹ ' + fmt(c - m * n, 0)) +
        row(S('lump', 'Lump sum') + ' (' + Math.round(lumpPct * 100) + '%)', '₹ ' + fmt(lump, 0)) + row(S('annuity', 'Goes to annuity') + ' (' + Math.round((1 - lumpPct) * 100) + '%)', '₹ ' + fmt(ann, 0)) +
        row(S('pension', 'Monthly pension'), '<b>₹ ' + fmt(ann * ar / 1200, 0) + '</b>', true) + '<p class="calc-note">' + S('note', 'Returns are not guaranteed.') + '</p>');
    },
    duedate: function () {
      var l = val('lmp'), c = Math.round(num('c'));
      if (!l) return err(S('need', 'Please choose the first day of your last period.'));
      if (isNaN(c)) c = 28;
      if (c < 21 || c > 45) return err(S('cycle', 'Enter a cycle between 21 and 45 days.'));
      var p = l.split('-'), L = Date.UTC(+p[0], +p[1] - 1, +p[2]), t = new Date(), T = Date.UTC(t.getFullYear(), t.getMonth(), t.getDate()), D = 86400000;
      if (isNaN(L)) return err(S('need', 'Please choose a valid date.'));
      if (L > T) return err(S('future', 'This date is after today.'));
      var g = Math.round((T - L) / D) - (c - 28); // gestational age in days, adjusted for cycle length
      if (g > 44 * 7) return err(S('old', 'This date is more than 44 weeks ago.'));
      var lang = (document.documentElement.lang || 'en').slice(0, 2), loc = lang === 'hi' ? 'hi-IN' : lang === 'bn' ? 'bn-IN' : 'en-IN';
      var F = function (ms) { return new Date(ms).toLocaleDateString(loc, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }); };
      var off = (c - 28) * D, due = L + 280 * D + off, at = function (w, d) { return L + (w * 7 + (d || 0)) * D + off; };
      var html = row(S('due', 'Estimated due date'), '<b>' + F(due) + '</b>', true);
      if (g >= 0) {
        var tri = g < 98 ? S('t1', 'First trimester') : g < 196 ? S('t2', 'Second trimester') : S('t3', 'Third trimester');
        html += row(S('now', 'Pregnancy today'), Math.floor(g / 7) + ' ' + S('weeks', 'weeks') + ' ' + (g % 7) + ' ' + S('days', 'days')) + row(S('tri', 'Trimester'), tri);
        if (due >= T) html += row(S('left', 'Days to the due date'), fmt(Math.round((due - T) / D), 0));
      }
      html += row(S('conc', 'Likely conception date'), F(at(2))) + row(S('nt', 'NT scan'), F(at(11)) + ' ' + S('to', 'to') + ' ' + F(at(13, 6))) +
        row(S('anom', 'Anomaly scan'), F(at(18)) + ' ' + S('to', 'to') + ' ' + F(at(22))) + row(S('term', 'Full term from'), F(at(37))) +
        '<p class="calc-note">' + S('note', 'This is only an estimate.') + '</p>';
      show(html);
    },
    hours: function () {
      var mode = val('mode') || 'span', H = S('h', 'h'), M = S('m', 'min');
      var hm = function (t) { var neg = t < 0; t = Math.abs(Math.round(t)); return (neg ? '−' : '') + Math.floor(t / 60) + ' ' + H + ' ' + (t % 60) + ' ' + M; };
      if (mode === 'span') {
        var a = val('t1'), b = val('t2'), brk = num('brk'), rate = num('rate');
        if (!/^\d\d:\d\d/.test(a) || !/^\d\d:\d\d/.test(b)) return err(S('fill', 'Please fill the start and end time.'));
        var toMin = function (x) { return +x.slice(0, 2) * 60 + +x.slice(3, 5); };
        var st = toMin(a), en = toMin(b), over = en < st, d = (en - st + 1440) % 1440;
        if (isNaN(brk) || brk < 0) brk = 0;
        if (brk > d) return err(S('brkBig', 'The break is longer than the time worked.'));
        var w = d - brk, html = row(S('worked', 'Time worked'), '<b>' + hm(w) + '</b>', true) + row(S('dec', 'In decimal hours'), fmt(w / 60, 2)) + row(S('span', 'Start to end'), hm(d));
        if (!isNaN(rate) && rate > 0) html += row(S('pay', 'Pay'), '₹ ' + fmt(rate * w / 60, 2));
        if (over) html += '<p class="calc-note">' + S('overnight', 'The end time is before the start, so it is taken as the next day (night shift).') + '</p>';
        return show(html);
      }
      var h1 = num('h1'), m1 = num('m1'), h2 = num('h2'), m2 = num('m2'), minus = val('op') === 'minus';
      if (isNaN(h1) && isNaN(m1)) return err(S('fill2', 'Please fill the first duration.'));
      var x = (h1 || 0) * 60 + (m1 || 0), y = (h2 || 0) * 60 + (m2 || 0), t = minus ? x - y : x + y;
      show(row(S('result', 'Result'), '<b>' + hm(t) + '</b>', true) + row(S('dec', 'In decimal hours'), fmt(t / 60, 2)) + row(S('inMin', 'In minutes'), fmt(t, 0)));
    },
    attend: function () {
      var h = Math.round(num('h')), a = Math.round(num('a')), t = num('t');
      if (isNaN(h) || isNaN(a) || h <= 0 || a < 0) return err(S('fill', 'Please fill classes held and attended.'));
      if (a > h) return err(S('more', 'Attended classes cannot be more than classes held.'));
      if (isNaN(t) || t <= 0 || t > 100) t = 75;
      var pct = a * 100 / h, html = row(S('now', 'Your attendance now'), '<b>' + fmt(pct, 2) + '%</b>', true);
      if (pct >= t) {
        var k = Math.floor((a * 100 - t * h) / t + 1e-9);
        html += row(S('canMiss', 'Classes you can still miss'), String(k)) + '<p class="calc-note">' + S('safe', 'You are above the target. After missing these, attend every class to stay safe.') + '</p>';
      } else if (t >= 100) {
        html += '<p class="calc-note">' + S('never', 'A 100% target cannot be reached once a class is missed.') + '</p>';
      } else {
        var n = Math.ceil((t * h - 100 * a) / (100 - t) - 1e-9);
        html += row(S('need', 'Classes to attend in a row'), '<b>' + n + '</b>') + row(S('after', 'Attendance after that'), fmt((a + n) * 100 / (h + n), 2) + '%');
      }
      show(html);
    },
    epf: function () {
      var b = num('b'), age = Math.round(num('a')), ra = Math.round(num('ra')), inc = num('inc'), r = num('r'), bal = num('bal'), eps = val('eps') !== 'no';
      if (isNaN(b) || isNaN(age) || isNaN(r) || b <= 0) return err(S('fill', 'Please fill basic + DA, age and rate.'));
      if (isNaN(ra)) ra = 58;
      if (age < 15 || age >= ra) return err(S('age', 'Age must be below the retirement age.'));
      if (isNaN(inc) || inc < 0) inc = 0;
      if (isNaN(bal) || bal < 0) bal = 0;
      var CEIL = 25000, emp = 0, er = 0, interest = 0, epsTot = 0, sal = b, i = r / 1200, open = bal;
      for (var y = age; y < ra; y++) {
        var e = sal * 0.12, pen = eps ? Math.min(sal, CEIL) * 0.0833 : 0, erEpf = sal * 0.12 - pen, yInt = 0;
        for (var mo = 0; mo < 12; mo++) { bal += e + erEpf; yInt += bal * i; } // interest on the month-end running balance, credited once a year
        bal += yInt; emp += 12 * e; er += 12 * erEpf; interest += yInt; epsTot += 12 * pen; sal *= 1 + inc / 100;
      }
      var html = row(S('corpus', 'EPF balance at retirement'), '₹ ' + fmt(bal, 0), true) + row(S('emp', 'Your share (12%)'), '₹ ' + fmt(emp, 0)) + row(S('er', 'Employer share to EPF'), '₹ ' + fmt(er, 0)) + row(S('int', 'Interest earned'), '₹ ' + fmt(interest, 0));
      if (open > 0) html += row(S('open', 'Balance you started with'), '₹ ' + fmt(open, 0));
      if (eps) html += row(S('eps', 'Went to EPS (pension), not in this balance'), '₹ ' + fmt(epsTot, 0));
      show(html + '<p class="calc-note">' + S('note', 'Estimate. The rate is set every year.') + '</p>');
    },
    swp: function () {
      var c = num('c'), w = num('w'), r = num('r'), y = num('y');
      if (isNaN(c) || isNaN(w) || isNaN(r) || isNaN(y) || c <= 0 || w <= 0 || y <= 0) return err(S('fill', 'Please fill the amount, withdrawal, return and years.'));
      var i = r / 1200, n = Math.round(y * 12), bal = c, out = 0, end = 0;
      for (var k = 1; k <= n; k++) { bal = bal * (1 + i); if (bal < w) { out += bal; bal = 0; end = k; break; } bal -= w; out += w; } // growth for the month, then the withdrawal
      var html = row(S('left', 'Balance left after the period'), '₹ ' + fmt(bal, 0), true) + row(S('total', 'Total withdrawn'), '₹ ' + fmt(out, 0));
      if (end) html += row(S('runs', 'Money runs out in'), Math.floor((end - 1) / 12) + ' ' + S('yr', 'years') + ' ' + ((end - 1) % 12 + 1) + ' ' + S('mo', 'months')) + '<p class="calc-note">' + S('lower', 'Lower the monthly withdrawal to make the money last.') + '</p>';
      else if (w <= c * i) html += '<p class="calc-note">' + S('forever', 'Your withdrawal is within the monthly return, so the amount does not shrink.') + '</p>';
      show(html);
    },
    cagr: function () {
      var mode = val('mode') || 'rate';
      if (mode === 'rate') {
        var s = num('s'), e = num('e'), t = num('t');
        if (isNaN(s) || isNaN(e) || isNaN(t) || s <= 0 || e <= 0 || t <= 0) return err(S('fill', 'Please fill the start value, end value and years.'));
        var g = (Math.pow(e / s, 1 / t) - 1) * 100;
        return show(row(S('cagr', 'CAGR (yearly growth)'), '<b>' + fmt(g, 2) + '%</b>', true) + row(S('abs', 'Total (absolute) return'), fmt((e / s - 1) * 100, 2) + '%') + row(S('gain', 'Gain'), '₹ ' + fmt(e - s, 0)));
      }
      var p = num('p'), g2 = num('g'), t2 = num('t2');
      if (isNaN(p) || isNaN(g2) || isNaN(t2) || p <= 0 || t2 <= 0) return err(S('fill2', 'Please fill the amount, growth rate and years.'));
      var v = p * Math.pow(1 + g2 / 100, t2);
      show(row(S('fv', 'Value after the years'), '₹ ' + fmt(v, 0), true) + row(S('gain', 'Gain'), '₹ ' + fmt(v - p, 0)));
    },
    inflation: function () {
      var a = num('a'), r = num('r'), y = num('y');
      if (isNaN(a) || isNaN(r) || isNaN(y) || a <= 0 || y <= 0) return err(S('fill', 'Please fill the amount, inflation and years.'));
      var f = Math.pow(1 + r / 100, y);
      show(row(S('future', 'Cost of the same things then'), '₹ ' + fmt(a * f, 0), true) + row(S('power', 'What today’s money will buy then'), '₹ ' + fmt(a / f, 0)) + row(S('loss', 'Value lost'), fmt((1 - 1 / f) * 100, 1) + '%'));
    },
    pomis: function () {
      var d = num('d'), r = num('r'), joint = val('ac') === 'joint', lim = joint ? 1500000 : 900000;
      if (isNaN(d) || isNaN(r) || d <= 0) return err(S('fill', 'Please fill the deposit and rate.'));
      if (d < 1000 || d > lim) return err(joint ? S('rangeJ', 'A joint MIS account takes ₹1,000 to ₹15,00,000.') : S('range', 'A single MIS account takes ₹1,000 to ₹9,00,000.'));
      var m = d * r / 1200; // simple interest paid every month, 5 years
      show(row(S('monthly', 'Interest every month'), '₹ ' + fmt(m, 0), true) + row(S('yearly', 'Interest in a year'), '₹ ' + fmt(m * 12, 0)) + row(S('total', 'Total interest in 5 years'), '₹ ' + fmt(m * 60, 0)) + row(S('back', 'Deposit back after 5 years'), '₹ ' + fmt(d, 0)));
    },
    scss: function () {
      var d = num('d'), r = num('r');
      if (isNaN(d) || isNaN(r) || d <= 0) return err(S('fill', 'Please fill the deposit and rate.'));
      if (d < 1000 || d > 3000000) return err(S('range', 'SCSS takes ₹1,000 to ₹30,00,000.'));
      var q = d * r / 400, html = row(S('quarterly', 'Interest every quarter'), '₹ ' + fmt(q, 0), true) + row(S('monthly', 'That is, per month'), '₹ ' + fmt(q / 3, 0)) + row(S('yearly', 'Interest in a year'), '₹ ' + fmt(q * 4, 0)) + row(S('total', 'Total interest in 5 years'), '₹ ' + fmt(q * 20, 0)) + row(S('back', 'Deposit back after 5 years'), '₹ ' + fmt(d, 0));
      if (q * 4 > 100000) html += '<p class="calc-note">' + S('tds', 'Yearly interest is over ₹1 lakh, so TDS may be cut.') + '</p>';
      show(html);
    },
    nsc: function () {
      var d = num('d'), r = num('r');
      if (isNaN(d) || isNaN(r) || d <= 0) return err(S('fill', 'Please fill the amount and rate.'));
      if (d < 1000) return err(S('range', 'NSC starts at ₹1,000.'));
      var q = r / 100, bal = d, rows = '';
      for (var k = 1; k <= 5; k++) { var it = bal * q; bal += it; rows += row(S('year', 'Year') + ' ' + k, '₹ ' + fmt(it, 0)); } // compounded yearly, paid at maturity
      show(row(S('maturity', 'Maturity value after 5 years'), '₹ ' + fmt(bal, 0), true) + row(S('invested', 'You invest'), '₹ ' + fmt(d, 0)) + row(S('interest', 'Total interest'), '₹ ' + fmt(bal - d, 0)) + '<p class="calc-note">' + S('yearH', 'Interest added each year:') + '</p>' + rows);
    },
    kvp: function () {
      var d = num('d'), r = num('r');
      if (isNaN(d) || isNaN(r) || d <= 0 || r <= 0) return err(S('fill', 'Please fill the amount and rate.'));
      if (d < 1000) return err(S('range', 'KVP starts at ₹1,000 (in multiples of ₹100).'));
      var mo = Math.round(12 * Math.log(2) / Math.log(1 + r / 100)); // months to double, compounded yearly
      show(row(S('value', 'Amount at maturity'), '₹ ' + fmt(d * 2, 0), true) + row(S('period', 'Money doubles in'), mo + ' ' + S('months', 'months') + ' (' + Math.floor(mo / 12) + ' ' + S('yr', 'years') + ' ' + (mo % 12) + ' ' + S('mo', 'months') + ')') + row(S('interest', 'Interest earned'), '₹ ' + fmt(d, 0)));
    },
    stepupsip: function () {
      var m = num('m'), s = num('s'), r = num('r'), y = Math.round(num('y'));
      if (isNaN(m) || isNaN(s) || isNaN(r) || isNaN(y) || m <= 0 || y <= 0) return err(S('fill', 'Please fill the SIP, step-up, return and years.'));
      var i = r / 1200, bal = 0, flat = 0, inv = 0, cur = m;
      for (var k = 0; k < y * 12; k++) { if (k && k % 12 === 0) cur = cur * (1 + s / 100); bal = (bal + cur) * (1 + i); flat = (flat + m) * (1 + i); inv += cur; } // start-of-month SIP, like /calculator/sip/
      show(row(S('fv', 'Value with step-up'), '₹ ' + fmt(bal, 0), true) + row(S('invested', 'You invest in total'), '₹ ' + fmt(inv, 0)) + row(S('gain', 'Estimated gain'), '₹ ' + fmt(bal - inv, 0)) + row(S('lastSip', 'SIP in the last year'), '₹ ' + fmt(cur, 0)) +
        row(S('flat', 'Same SIP without step-up'), '₹ ' + fmt(flat, 0) + ' (' + S('flatInv', 'invested') + ' ₹ ' + fmt(m * y * 12, 0) + ')') + row(S('extra', 'Extra from step-up'), '₹ ' + fmt(bal - flat, 0)));
    },
    bmr: function () {
      var f = val('sex') === 'f', a = num('a'), h = num('h'), w = num('w'), act = val('act') || 'sed';
      if (isNaN(a) || isNaN(h) || isNaN(w) || a <= 0 || h <= 0 || w <= 0) return err(S('fill', 'Please fill age, height and weight.'));
      if (a < 15 || a > 90) return err(S('age', 'This formula is for ages 15 to 90.'));
      var F = { sed: 1.2, light: 1.375, mod: 1.55, active: 1.725, very: 1.9 }[act] || 1.2;
      var b = 10 * w + 6.25 * h - 5 * a + (f ? -161 : 5), t = b * F, floor = f ? 1200 : 1500; // Mifflin-St Jeor
      var R = function (k, d, kcal) { return row(S(k, d), fmt(Math.round(kcal / 10) * 10, 0) + ' kcal' + (kcal < floor ? ' ⚠️' : '')); };
      var html = row(S('bmr', 'BMR (at complete rest)'), fmt(Math.round(b), 0) + ' kcal', false) + row(S('tdee', 'Calories to keep your weight'), '<b>' + fmt(Math.round(t / 10) * 10, 0) + ' kcal</b>', true) +
        R('lose1', 'Slow weight loss (about 0.25 kg a week)', t - 250) + R('lose2', 'Weight loss (about 0.5 kg a week)', t - 500) + R('gain1', 'Slow weight gain', t + 250) + R('gain2', 'Weight gain', t + 500);
      if (t - 500 < floor) html += '<p class="calc-note">⚠️ ' + S('low', 'Going below this level is not advised without a doctor or dietitian.') + '</p>';
      show(html + '<p class="calc-note">' + S('note', 'An estimate for healthy adults. Ask a doctor or dietitian for illness, pregnancy or medicines.') + '</p>');
    },
    prepay: function () {
      var P = num('p'), r = num('r'), n = Math.round(num('n') * 12), pp = num('pp'), pm = Math.round(num('pm')), yx = num('yx');
      if (isNaN(P) || isNaN(r) || isNaN(n) || P <= 0 || r <= 0 || n <= 0) return err(S('fill', 'Please fill the loan, rate and tenure.'));
      if (isNaN(pp)) pp = 0; if (isNaN(pm) || pm < 1) pm = 1; if (isNaN(yx)) yx = 0;
      if (pp <= 0 && yx <= 0) return err(S('none', 'Enter a one-time prepayment or a yearly extra payment.'));
      var i = r / 1200, amort = function (b, m) { return b * i * Math.pow(1 + i, m) / (Math.pow(1 + i, m) - 1); }, E = amort(P, n);
      var sim = function (keepEmi) {
        var bal = P, emi = E, int = 0, k = 0, firstEmi = 0;
        while (bal > 0.5 && k < n) {
          k++; var it = bal * i; int += it; var pay = Math.min(emi, bal + it); bal = bal + it - pay;
          var extra = (k === pm ? pp : 0) + (yx > 0 && k % 12 === 0 ? yx : 0);
          if (extra > 0 && bal > 0) { bal = Math.max(0, bal - extra); if (!keepEmi && bal > 0 && n - k > 0) { emi = amort(bal, n - k); if (!firstEmi) firstEmi = emi; } }
        }
        return { int: int, months: k, emi: firstEmi || E };
      };
      var base = E * n - P, A = sim(true), B = sim(false), ym = function (m) { return Math.floor(m / 12) + ' ' + S('yr', 'yr') + ' ' + (m % 12) + ' ' + S('mo', 'mo'); };
      show(row(S('emi', 'Current EMI'), '₹ ' + fmt(E, 0)) + row(S('base', 'Interest without prepayment'), '₹ ' + fmt(base, 0)) +
        '<p class="calc-note"><b>' + S('optA', 'Option 1: keep the EMI, finish sooner') + '</b></p>' + row(S('saveA', 'Interest saved'), '<b>₹ ' + fmt(base - A.int, 0) + '</b>', true) + row(S('newTenure', 'Loan ends in'), ym(A.months) + ' (' + S('cut', 'cut by') + ' ' + ym(n - A.months) + ')') +
        '<p class="calc-note"><b>' + S('optB', 'Option 2: keep the tenure, lower the EMI') + '</b></p>' + row(S('saveB', 'Interest saved'), '₹ ' + fmt(base - B.int, 0)) + row(S('newEmi', 'EMI after the first prepayment'), '₹ ' + fmt(B.emi, 0)) + (yx > 0 ? '<p class="calc-note">' + S('yearlyNote', 'With a yearly extra payment the EMI goes down again after each one.') + '</p>' : ''));
    },
    retire: function () {
      var a = Math.round(num('a')), ra = Math.round(num('ra')), le = Math.round(num('le')), e = num('e'), inf = num('inf'), pre = num('pre'), post = num('post');
      if ([a, ra, le, e, inf, pre, post].some(isNaN) || e <= 0) return err(S('fill', 'Please fill all the fields.'));
      if (!(a < ra && ra < le)) return err(S('ages', 'Check the ages: now < retirement < life expectancy.'));
      var eR = e * Math.pow(1 + inf / 100, ra - a), yrs = le - ra, real = (1 + post / 100) / (1 + inf / 100) - 1, yearly = eR * 12;
      var corpus = Math.abs(real) < 1e-9 ? yearly * yrs : yearly * (1 - Math.pow(1 + real, -yrs)) / real * (1 + real); // yearly expense at the start of each year, rising with inflation
      var m = (ra - a) * 12, i = pre / 1200, sip = i === 0 ? corpus / m : corpus / (((Math.pow(1 + i, m) - 1) / i) * (1 + i));
      show(row(S('corpus', 'Corpus needed at retirement'), '₹ ' + fmt(corpus, 0), true) + row(S('expR', 'Monthly expense at retirement'), '₹ ' + fmt(eR, 0)) + row(S('sip', 'Monthly SIP needed from now'), '<b>₹ ' + fmt(sip, 0) + '</b>', true) + row(S('years', 'Years to save / years in retirement'), (ra - a) + ' / ' + yrs) +
        '<p class="calc-note">' + S('note', 'Returns and inflation are assumptions, not guarantees.') + '</p>');
    },
    admage: function () {
      var b = val('dob'), y = Math.round(num('y')), old = val('rule') === 'old';
      if (!b) return err(S('need', 'Please choose the date of birth.'));
      if (isNaN(y) || y < 2000 || y > 2100) return err(S('year', 'Please enter the year the session starts, for example 2027.'));
      var p = b.split('-'), by = +p[0], bm = +p[1], bd = +p[2];
      if (!by || !bm || !bd) return err(S('need', 'Please choose a valid date of birth.'));
      if (by > y || (by === y && bm > 3)) return err(S('young', 'This date of birth is after 31 March of that year.'));
      var ageOn = function (Y, M, D) { // full years, months, days on D/M/Y
        var yy = Y - by, mm = M - bm, dd = D - bd;
        if (dd < 0) { mm--; dd += new Date(Date.UTC(Y, M - 1, 0)).getUTCDate(); }
        if (mm < 0) { yy--; mm += 12; }
        return [yy, mm, dd];
      };
      var a = ageOn(y, 3, 31), e = ageOn(y, 4, 1)[0]; // a child born on 1 April is also counted (KVS)
      var one = old ? 5 : 6, keys = ['b1', 'b2', 'b3', 'c1'], names = { b1: S('b1', 'Nursery / Balvatika-1'), b2: S('b2', 'LKG / Balvatika-2'), b3: S('b3', 'UKG / Balvatika-3'), c1: S('c1', 'Class 1') };
      var ses = function (s) { return s + '-' + String(s + 1).slice(2); };
      var cls, k = e - (one - 3);
      if (k < 0) cls = S('tooYoung', 'Too young for pre-school this session');
      else if (k > 4) cls = S('older', 'Past the class 1 age: ask the school about class 2 or above');
      else cls = names[keys[Math.min(k, 3)]];
      var y1 = (bm < 4 || (bm === 4 && bd === 1)) ? by + one : by + one + 1; // first session in which the child is `one`+ by 1 April
      var html = row(S('age', 'Age on 31 March') + ' ' + y, a[0] + ' ' + S('years', 'years') + ' ' + a[1] + ' ' + S('months', 'months') + ' ' + a[2] + ' ' + S('days', 'days')) +
        row(S('cls', 'Class for session') + ' ' + ses(y), '<b>' + cls + '</b>', true) + row(S('one', 'Class 1 in session'), '<b>' + ses(y1) + '</b>');
      html += '<p class="calc-note">' + S('plan', 'Year by year:') + '</p>';
      for (var i = 0; i < 4; i++) html += row(names[keys[i]], ses(y1 - 3 + i));
      if (bm === 4 && bd === 1) html += '<p class="calc-note">' + S('apr1', 'Born on 1 April: KVS counts this child as having completed the age on 31 March.') + '</p>';
      show(html + '<p class="calc-note">' + S('note', 'Rules differ by state and school. Check the admission notice of your school.') + '</p>');
    },
    cbsepass: function () {
      var c = val('cls') || '10', sp = (val('split') || '80-20').split('-'), T = +sp[0], P = +sp[1], th = num('th'), pr = num('pr');
      var m = function (x) { return Math.round(x * 0.33); }; // CBSE quotes 26/80, 23/70, 10/30, 7/20
      if (!isNaN(th) && (th < 0 || th > T)) return err(S('thBad', 'Theory marks must be between 0 and') + ' ' + T + '.');
      if (!isNaN(pr) && (pr < 0 || pr > P)) return err(S('prBad', 'Practical / internal marks must be between 0 and') + ' ' + P + '.');
      var html = row(S('total', 'Pass marks in the subject'), '<b>33 / 100</b>', true) + row(S('thMin', 'Theory: 33% of') + ' ' + T, m(T) + ' (' + fmt(T * 0.33, 1) + ')');
      if (P) html += row(S('prMin', 'Practical / internal: 33% of') + ' ' + P, m(P) + ' (' + fmt(P * 0.33, 1) + ')');
      if (c === '12') html += '<p class="calc-note">' + S('sep12', 'Class 12: you must get 33% in theory and 33% in practical separately.') + '</p>';
      else html += '<p class="calc-note">' + S('comb10', 'Class 10: the 33% is counted on theory + internal assessment together.') + '</p>';
      if (c === '10' && !isNaN(pr) && isNaN(th)) html += row(S('needTh', 'With your internal marks, theory needed'), '<b>' + Math.max(0, 33 - pr) + ' / ' + T + '</b>', true);
      if (!isNaN(th) && (!P || !isNaN(pr))) {
        var tot = th + (P ? pr : 0), ok, why = '';
        if (c === '12') {
          ok = th >= m(T) && (!P || pr >= m(P)) && tot >= 33;
          if (th < m(T)) why += S('shortTh', 'Short in theory by') + ' ' + (m(T) - th) + '. ';
          if (P && pr < m(P)) why += S('shortPr', 'Short in practical by') + ' ' + (m(P) - pr) + '. ';
        } else { ok = tot >= 33; if (!ok) why = S('shortTot', 'Short in total by') + ' ' + (33 - tot) + '. '; }
        html += row(S('yourTot', 'Your total'), fmt(tot, 0) + ' / ' + (T + P)) + row(S('result', 'Result'), '<b>' + (ok ? S('pass', 'Pass ✅') : S('fail', 'Not yet pass ❌')) + '</b>', true);
        if (!ok) html += '<p class="calc-note">' + why + (c === '12' ? S('supp12', 'In class 12 you can take the supplementary exam in July.') : S('supp10', 'In class 10 the second board exam in May is the next chance.')) + '</p>';
      }
      show(html + '<p class="calc-note">' + S('note', 'Check the latest CBSE circular for your year.') + '</p>');
    },
    fyear: function () {
      var d = val('d'), t = new Date(), p = d ? d.split('-') : [t.getFullYear(), t.getMonth() + 1, t.getDate()];
      var Y = +p[0], M = +p[1], D = +p[2];
      if (!Y || !M || !D) return err(S('need', 'Please choose a date.'));
      var s = M >= 4 ? Y : Y - 1, yr = function (a) { return a + '-' + String(a + 1).slice(2); };
      var html = row(S('fy', 'Financial year (FY)'), '<b>' + yr(s) + '</b>', true);
      if (s >= 2026) html += row(S('ty', 'Tax year (Income-tax Act, 2025)'), '<b>' + S('tyw', 'Tax year') + ' ' + yr(s) + '</b>') + row(S('ayOld', 'Same year in the old AY style'), 'AY ' + yr(s + 1));
      else html += row(S('ay', 'Assessment year (AY), Income-tax Act 1961'), '<b>AY ' + yr(s + 1) + '</b>');
      var q = M >= 4 ? Math.floor((M - 4) / 3) + 1 : 4;
      html += row(S('q', 'Quarter'), S('q' + q, ['', 'Q1 (April–June)', 'Q2 (July–September)', 'Q3 (October–December)', 'Q4 (January–March)'][q]));
      var left = Math.round((Date.UTC(s + 1, 2, 31) - Date.UTC(Y, M - 1, D)) / 86400000);
      html += row(S('left', 'Days left in this year (to 31 March)'), fmt(left, 0));
      html += row(S('dueSal', 'Return due: salary etc., no audit'), S('jul', '31 July') + ' ' + (s + 1)) + row(S('dueBiz', 'Return due: business, no audit'), (s >= 2025 ? S('aug', '31 August') : S('jul', '31 July')) + ' ' + (s + 1)) + row(S('dueAud', 'Return due: audit cases'), S('oct', '31 October') + ' ' + (s + 1));
      show(html + '<p class="calc-note">' + (s >= 2026 ? S('newAct', 'Income from 1 April 2026 falls under the Income-tax Act, 2025, which uses one “tax year” instead of PY and AY.') : S('oldAct', 'Income up to 31 March 2026 stays under the Income-tax Act, 1961 (PY and AY).')) + '</p>');
    },
    protein: function () { // ICMR-NIN RDA 2020, Table 2a (g/kg/day; reference body weight and g/day)
      var w = num('w'), g = val('g') || 'man', st = val('st') || 'none', q = val('q') || 'good';
      var T = { man: [0.83, 65, 54.0], woman: [0.83, 55, 45.7], b16: [0.86, 64.4, 55.4], g16: [0.83, 55.7, 46.2], b13: [0.89, 50.5, 44.9], g13: [0.87, 49.6, 43.2], b10: [0.91, 34.9, 31.8], g10: [0.90, 36.4, 32.8], c7: [0.92, 25.3, 23.3], c4: [0.87, 18.3, 15.9], c1: [0.97, 12.9, 12.5] };
      var ADD = { none: 0, p1: 0, p2: 9.5, p3: 22.0, l1: 16.9, l2: 13.2 };
      if (isNaN(w) || w < 5 || w > 250) return err(S('w', 'Please enter your weight in kg (5–250).'));
      if (!T[g]) g = 'man';
      if (st !== 'none' && g !== 'woman') return err(S('stOnly', 'Pregnancy and breastfeeding apply only to the “adult woman” option.'));
      var adult = g === 'man' || g === 'woman', perKg = (adult && q === 'cereal') ? 1.0 : T[g][0], base = perKg * w, add = ADD[st] || 0, total = base + add;
      var html = row(S('total', 'Protein a day'), '<b>' + fmt(Math.round(total), 0) + ' g</b>', true) +
        row(S('perKg', 'Per kg of body weight'), fmt(perKg, 2) + ' g × ' + fmt(w, 1) + ' kg = ' + fmt(base, 1) + ' g');
      if (add) html += row(S('extra', 'Extra for pregnancy / breastfeeding'), '+ ' + fmt(add, 1) + ' g');
      html += row(S('ref', 'ICMR-NIN figure for this group (reference weight)'), fmt(T[g][2], 1) + ' g (' + fmt(T[g][1], 1) + ' kg)');
      html += row(S('meal', 'Spread over 3 meals, about'), fmt(Math.round(total / 3), 0) + ' g ' + S('each', 'each'));
      if (st === 'p1') html += '<p class="calc-note">' + S('p1', 'ICMR-NIN adds extra protein from the second trimester; in the first three months the need is the same as before pregnancy.') + '</p>';
      if (adult && w > T[g][1] * 1.3) html += '<p class="calc-note">' + S('heavy', 'ICMR-NIN figures are for a healthy body weight. If you are overweight, a dietitian may base your protein on a healthy weight instead.') + '</p>';
      if (adult && q === 'cereal') html += '<p class="calc-note">' + S('cereal', 'Mostly cereal-based diet: ICMR-NIN uses 1 g per kg, because cereal protein is of lower quality.') + '</p>';
      html += '<p class="calc-note">' + S('act', 'ICMR-NIN gives the same protein per kg for sedentary, moderate and heavy work — more activity raises the energy (calorie) need, not protein.') + '</p>';
      show(html + '<p class="calc-note">' + S('note', 'For healthy people. With kidney disease or on a special diet, ask your doctor.') + '</p>');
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
    // Electricity units + bill (bijli-bill): rows of [watts, how many, hours a day]; rate and fixed charge are the user's own
    bijli: function () {
      var rows = form.querySelectorAll('.bj-table tbody tr'), items = [], day = 0;
      for (var i = 0; i < rows.length; i++) {
        var ins = rows[i].querySelectorAll('input');
        var w = parseFloat(ins[0].value) || 0, n = parseFloat(ins[1].value) || 0, h = Math.min(24, parseFloat(ins[2].value) || 0);
        var u = w * n * h / 1000;
        if (u > 0) { items.push([rows[i].cells[0].textContent, u]); day += u; }
      }
      if (!day) return err(S('fill', 'Fill the number and hours for at least one appliance.'));
      var d = num('days'); if (isNaN(d) || d <= 0) d = 30;
      var month = day * d, rate = num('rate'), fixed = num('fixed'), unit = S('unit', 'units');
      var html = row(S('perMonth', 'Units per month'), '<b>' + fmt(month, 1) + '</b> ' + unit, true) + row(S('perDay', 'Units per day'), fmt(day, 2));
      if (!isNaN(rate) && rate > 0) {
        var energy = month * rate, fx = !isNaN(fixed) && fixed > 0 ? fixed : 0;
        html += row(S('bill', 'Estimated bill'), '₹ ' + fmt(energy + fx, 0), true) + row(S('energy', 'Units × rate'), '₹ ' + fmt(energy, 0)) + (fx ? row(S('fixedRow', 'Fixed charge'), '₹ ' + fmt(fx, 0)) : '');
      } else html += '<p class="calc-note">' + S('noRate', 'Enter the rate from your bill to see the bill.') + '</p>';
      items.sort(function (a, b) { return b[1] - a[1]; });
      var safe = function (t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;'); };
      html += '<p class="calc-note"><b>' + S('top', 'Biggest users of power') + '</b></p>';
      for (var j = 0; j < Math.min(5, items.length); j++) html += row(safe(items[j][0]), fmt(items[j][1] * d, 1) + ' ' + unit + ' (' + Math.round(items[j][1] / day * 100) + '%)');
      show(html + '<p class="calc-note">' + S('note', 'This is an estimate.') + '</p>');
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
    }
  };

  function run() { if (calc[type]) calc[type](); }
  form.addEventListener('submit', function (e) { e.preventDefault(); run(); });
  form.addEventListener('input', function () { if (out && !out.hidden) run(); });
  // Prefill "age on" with today
  var onEl = form.elements['on'];
  if (onEl && !onEl.value) onEl.value = new Date().toISOString().slice(0, 10);
})();
