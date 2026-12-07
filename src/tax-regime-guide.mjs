/**
 * "New or old tax regime — which should I choose?" guide (7 Dec 2026; MY-PLANS NEXT-WORK-PLAN #7 "Which regime should I pick").
 * Page: /income-tax/new-vs-old-regime/ in Hindi and English. Every number is worked out with the same regime() as the
 * calculator and the salary pages (FY 2026-27 rules), so the break-even table and the four worked examples stay correct
 * if the rules in tax-pages.mjs change. Estimate only, not tax advice.
 */
import { regime } from './tax-pages.mjs';
import { TAX_CHECKED } from './calc-money.mjs';

const inr = (n) => `₹${Math.round(n).toLocaleString('en-IN')}`;
const lakhs = (n) => `₹${+(n / 1e5).toFixed(2)} ${'lakh'}`;
const newTax = (v) => regime(v - 75000, true).total;
const oldTax = (v, ded) => regime(v - 50000 - ded, false).total;
// deductions (beyond the old regime's ₹50,000 standard deduction) at which the old regime costs no more than the new
const breakEven = (v) => {
  const n = newTax(v); if (!n) return null;
  let lo = 0, hi = 20e5; if (oldTax(v, hi) > n) return Infinity;
  for (let k = 0; k < 40; k++) { const m = (lo + hi) / 2; if (oldTax(v, m) <= n) hi = m; else lo = m; }
  return Math.ceil(hi / 1000) * 1000;
};
const TABLE = [8e5, 10e5, 12e5, 12.75e5, 13e5, 14e5, 15e5, 16e5, 18e5, 20e5, 22e5, 25e5, 30e5, 40e5, 50e5];

// four salaried people; deductions are the old-regime claims on top of the ₹50,000 standard deduction
const CASES = [
  { v: 12e5, ded: 175000, k: 'a' },
  { v: 18e5, ded: 495000, k: 'b' },
  { v: 20e5, ded: 775000, k: 'c' },
  { v: 30e5, ded: 475000, k: 'd' },
];

const TX = {
  hi: {
    nav: 'नई या पुरानी टैक्स व्यवस्था', crumb: 'सैलरी पर टैक्स',
    title: 'नई या पुरानी टैक्स व्यवस्था — कौन-सी चुनें? FY 2026-27 | NextGrade',
    desc: 'FY 2026-27 में नई या पुरानी टैक्स व्यवस्था? हर सैलरी पर कितनी छूट के बाद पुरानी सस्ती (टेबल), 4 उदाहरण, कौन-सी छूट कहाँ मिलती है, व्यवस्था कब बदलें।',
    h1: '⚖️ नई या पुरानी टैक्स व्यवस्था — कौन-सी चुनें? (FY 2026-27)',
    ans: 'छोटा जवाब: ज़्यादातर नौकरी करने वालों के लिए नई व्यवस्था सस्ती है। ₹12.75 लाख तक की सैलरी पर नई व्यवस्था में टैक्स शून्य है। उससे ऊपर पुरानी व्यवस्था तभी सस्ती पड़ती है जब आपकी कुल छूटें (80C, 80D, HRA, होम लोन ब्याज, NPS वग़ैरह) नीचे की टेबल में दी रक़म से ज़्यादा हों — आम तौर पर ₹5 से ₹8 लाख। इतनी छूट अक्सर तभी बनती है जब बड़ा HRA और होम लोन ब्याज दोनों हों।',
    tblH: 'हर सैलरी पर: पुरानी व्यवस्था कितनी छूट के बाद सस्ती?', tblCols: ['सालाना सैलरी', 'नई व्यवस्था में टैक्स', 'पुरानी तभी सस्ती जब छूटें इससे ज़्यादा हों'],
    zero: 'नई में टैक्स ₹0 — पुरानी कभी सस्ती नहीं', never: 'पुरानी कभी सस्ती नहीं',
    tblNote: 'छूटें = 80C, 80D, HRA, होम लोन ब्याज, NPS 80CCD(1B), 80E वग़ैरह का कुल जोड़ (पुरानी व्यवस्था के ₹50,000 स्टैंडर्ड डिडक्शन के अलावा)। नई व्यवस्था में ₹75,000 स्टैंडर्ड डिडक्शन लिया है; सेस सहित, 60 साल से कम उम्र के लिए।',
    exH: '4 उदाहरण — अपने जैसा केस देखें',
    ex: {
      a: (n, o) => `रवि, ₹12 लाख सैलरी, 80C ₹1.5 लाख + 80D ₹25,000: नई व्यवस्था में टैक्स ${n}, पुरानी में ${o}। नई साफ़ बेहतर — 12 लाख तक की टैक्स योग्य आय पर पूरा टैक्स रिबेट में माफ़ है।`,
      b: (n, o) => `प्रिया, ₹18 लाख, दिल्ली में ₹30,000 किराया (HRA छूट ₹2.7 लाख) + 80C ₹1.5 लाख + 80D ₹25,000 + NPS ₹50,000 = ₹4.95 लाख छूट: नई में ${n}, पुरानी में ${o}। इतनी छूट के बाद भी नई सस्ती।`,
      c: (n, o) => `अमन, ₹20 लाख, मुंबई में ₹45,000 किराया (HRA छूट ₹4.4 लाख) + 80C ₹1.5 लाख + 80D ₹75,000 (ख़ुद ₹25,000, बुज़ुर्ग माता-पिता ₹50,000) + NPS ₹50,000 + एजुकेशन लोन ब्याज ₹60,000 = ₹7.75 लाख छूट: नई में ${n}, पुरानी में ${o}। यहाँ पुरानी सस्ती।`,
      d: (n, o) => `सीमा, ₹30 लाख, अपना घर, होम लोन ब्याज ₹2 लाख + 80C ₹1.5 लाख + 80D ₹75,000 + NPS ₹50,000 = ₹4.75 लाख छूट: नई में ${n}, पुरानी में ${o}। ऊँची सैलरी पर भी नई सस्ती।`,
    },
    allowH: 'कौन-सी छूट किस व्यवस्था में मिलती है',
    allowCols: ['छूट', 'नई व्यवस्था', 'पुरानी व्यवस्था'],
    allow: [['स्टैंडर्ड डिडक्शन (सैलरी/पेंशन)', '₹75,000', '₹50,000'], ['कंपनी का NPS योगदान — 80CCD(2)', '✅ बेसिक का 14% तक', '✅ बेसिक का 10% तक'], ['80C (PF, PPF, LIC, ELSS, बच्चों की फ़ीस, होम लोन मूलधन)', '❌', '✅ ₹1.5 लाख तक'], ['अपना NPS — 80CCD(1B)', '❌', '✅ ₹50,000 तक'], ['हेल्थ इंश्योरेंस — 80D', '❌', '✅ ₹25,000 (60+ ₹50,000) + माता-पिता के लिए अलग'], ['HRA (किराये का घर)', '❌', '✅ नियम के हिसाब से'], ['अपने घर के होम लोन का ब्याज', '❌', '✅ ₹2 लाख तक'], ['एजुकेशन लोन ब्याज — 80E', '❌', '✅ पूरा ब्याज'], ['दान — 80G', '❌', '✅'], ['बचत खाते का ब्याज — 80TTA / 80TTB', '❌', '✅ ₹10,000 (60+ ₹50,000)'], ['12 लाख तक टैक्स शून्य (रिबेट)', '✅ ₹60,000 तक', '❌ (सिर्फ़ ₹5 लाख तक, ₹12,500)']],
    howH: 'तीन सवालों में फ़ैसला',
    how: ['सैलरी ₹12.75 लाख या कम है? → नई व्यवस्था। टैक्स शून्य है, कुछ और सोचने की ज़रूरत नहीं।', 'अपनी सारी छूटें जोड़िए (ऊपर की टेबल की "पुरानी" वाली)। जोड़ टेबल में अपनी सैलरी के सामने की रक़म से कम है? → नई व्यवस्था।', 'ज़्यादा है? → पुरानी व्यवस्था सस्ती पड़ेगी। पक्का करने के लिए इनकम टैक्स कैलकुलेटर में अपने असली आँकड़े डालें।'],
    switchH: 'व्यवस्था कब और कैसे चुनें या बदलें',
    switch: ['नई व्यवस्था अपने-आप लागू है। पुरानी चाहिए तो साल की शुरुआत में अपनी कंपनी (HR/पे-रोल) को लिखकर बताइए, ताकि हर महीने का TDS उसी हिसाब से कटे। न बताने पर कंपनी नई व्यवस्था के हिसाब से TDS काटती है।', 'सिर्फ़ सैलरी, पेंशन, ब्याज जैसी आय वाले (बिज़नेस/प्रोफ़ेशन की आय नहीं) हर साल ITR भरते समय फिर से चुन सकते हैं — भले ही साल भर कंपनी ने दूसरी व्यवस्था से TDS काटा हो। ज़्यादा कटा टैक्स रिफ़ंड में वापस आता है, कम कटा तो बाक़ी जमा करना होता है। पुरानी व्यवस्था के लिए ITR समय पर (आम तौर पर 31 जुलाई तक) भरना ज़रूरी है।', 'जिनकी बिज़नेस या प्रोफ़ेशन की आय है, वे पुरानी व्यवस्था में जाने के लिए फ़ॉर्म भरते हैं और नई में लौटने का मौक़ा ज़िंदगी में सीमित बार ही मिलता है — इसलिए सोचकर फ़ैसला करें और CA से पूछ लें।', 'छूट का फ़ायदा तभी है जब निवेश/ख़र्च असली हो और उसके काग़ज़ (रसीद, स्टेटमेंट) हों। सिर्फ़ टैक्स बचाने के लिए ग़ैरज़रूरी LIC या निवेश न लें — पहले देखें कि उस छूट के बिना भी नई व्यवस्था सस्ती तो नहीं।'],
    mistakesH: 'आम ग़लतियाँ',
    mistakes: ['कंपनी का PF (12%) भी 80C में गिना जाता है — कई लोग इसे भूलकर ₹1.5 लाख का नया निवेश कर देते हैं।', 'HRA छूट पूरा किराया नहीं होती: यह मिले HRA, (किराया − बेसिक का 10%) और बेसिक का 50%/40% में से सबसे कम रक़म होती है।', 'नई व्यवस्था में भी कंपनी का NPS (80CCD(2)) छूट देता है — ऊँची सैलरी पर यह बड़ी बचत है।', 'आमदनी ₹12 लाख से थोड़ा ऊपर होने पर मार्जिनल रिलीफ़ मिलता है, इसलिए टैक्स अचानक बहुत नहीं बढ़ता।'],
    faqH: 'अक्सर पूछे जाने वाले सवाल',
    faq: [['FY 2026-27 में कौन-सी टैक्स व्यवस्था डिफ़ॉल्ट है?', 'नई व्यवस्था। पुरानी चाहिए तो कंपनी को बताना और ITR में चुनना होता है।'], ['क्या नौकरी वाले हर साल व्यवस्था बदल सकते हैं?', 'हाँ। जिनकी बिज़नेस/प्रोफ़ेशन की आय नहीं है, वे हर साल ITR भरते समय नई या पुरानी चुन सकते हैं।'], ['₹15 लाख सैलरी पर कौन-सी बेहतर है?', `नई व्यवस्था में टैक्स ${inr(newTax(15e5))} है। पुरानी तभी सस्ती है जब कुल छूटें लगभग ₹${+(breakEven(15e5) / 1e5).toFixed(2)} लाख से ज़्यादा हों।`], ['क्या नई व्यवस्था में होम लोन का कोई फ़ायदा है?', 'अपने रहने वाले घर के ब्याज की छूट नहीं मिलती। किराये पर दिए घर के लोन का ब्याज उस किराये की आय से घटाया जा सकता है।'], ['यह आँकड़ा कितना पक्का है?', `यह FY 2026-27 के नियमों पर अनुमान है (नियम जाँचे गए: ${TAX_CHECKED}), टैक्स सलाह नहीं। फ़ाइल करने से पहले Form 16/AIS देखें या CA से पूछें।`]],
    calc: '🧾 अपने आँकड़ों से तुलना करें — इनकम टैक्स कैलकुलेटर', hra: '🏠 HRA छूट कैलकुलेटर', sal: '💰 हर सैलरी पर टैक्स (5 लाख से 1 करोड़)', note: `अनुमान, टैक्स सलाह नहीं — नियम जाँचे गए: ${TAX_CHECKED}। धारा नंबर पुराने (1961 के) क़ानून वाले लिखे हैं, जो लोग जानते हैं; नए Income-tax Act, 2025 में नंबर बदले हैं, दरें और सीमाएँ वही हैं।`,
  },
  en: {
    nav: 'New or old tax regime', crumb: 'Tax on salary',
    title: 'New vs Old Tax Regime: Which to Choose? FY 2026-27 | NextGrade',
    desc: 'New or old tax regime for FY 2026-27? Deductions at which the old regime wins for each salary, 4 worked examples, allowed deductions and switching rules.',
    h1: '⚖️ New or old tax regime — which should you choose? (FY 2026-27)',
    ans: 'Short answer: for most salaried people the new regime is cheaper. A salary up to ₹12.75 lakh pays no tax at all in the new regime. Above that, the old regime wins only if your total deductions (80C, 80D, HRA, home-loan interest, NPS and so on) are more than the amount in the table below — usually ₹5 to ₹8 lakh. That much usually needs both a large HRA and home-loan interest.',
    tblH: 'For each salary: the deductions at which the old regime wins', tblCols: ['Yearly salary', 'Tax in the new regime', 'Old regime is cheaper only if deductions are more than'],
    zero: '₹0 in the new regime — old never cheaper', never: 'Old never cheaper',
    tblNote: 'Deductions = 80C, 80D, HRA, home-loan interest, NPS 80CCD(1B), 80E and so on, all together (on top of the old regime’s ₹50,000 standard deduction). The new regime uses the ₹75,000 standard deduction; including cess, for people below 60.',
    exH: '4 worked examples — find a case like yours',
    ex: {
      a: (n, o) => `Ravi, ₹12 lakh salary, 80C ₹1.5 lakh + 80D ₹25,000: new regime tax ${n}, old ${o}. The new regime clearly wins — taxable income up to ₹12 lakh is fully rebated.`,
      b: (n, o) => `Priya, ₹18 lakh, pays ₹30,000 rent in Delhi (HRA exemption ₹2.7 lakh) + 80C ₹1.5 lakh + 80D ₹25,000 + NPS ₹50,000 = ₹4.95 lakh of deductions: new ${n}, old ${o}. Even with all that, the new regime is cheaper.`,
      c: (n, o) => `Aman, ₹20 lakh, pays ₹45,000 rent in Mumbai (HRA exemption ₹4.4 lakh) + 80C ₹1.5 lakh + 80D ₹75,000 (self ₹25,000, senior-citizen parents ₹50,000) + NPS ₹50,000 + education-loan interest ₹60,000 = ₹7.75 lakh: new ${n}, old ${o}. Here the old regime wins.`,
      d: (n, o) => `Seema, ₹30 lakh, own home, home-loan interest ₹2 lakh + 80C ₹1.5 lakh + 80D ₹75,000 + NPS ₹50,000 = ₹4.75 lakh: new ${n}, old ${o}. Even at a high salary the new regime is cheaper.`,
    },
    allowH: 'Which deduction is allowed in which regime',
    allowCols: ['Deduction', 'New regime', 'Old regime'],
    allow: [['Standard deduction (salary/pension)', '₹75,000', '₹50,000'], ['Employer’s NPS contribution — 80CCD(2)', '✅ up to 14% of basic', '✅ up to 10% of basic'], ['80C (PF, PPF, LIC, ELSS, children’s tuition fees, home-loan principal)', '❌', '✅ up to ₹1.5 lakh'], ['Your own NPS — 80CCD(1B)', '❌', '✅ up to ₹50,000'], ['Health insurance — 80D', '❌', '✅ ₹25,000 (₹50,000 at 60+) + separately for parents'], ['HRA (rented home)', '❌', '✅ as per the rule'], ['Home-loan interest on your own home', '❌', '✅ up to ₹2 lakh'], ['Education-loan interest — 80E', '❌', '✅ full interest'], ['Donations — 80G', '❌', '✅'], ['Savings-account interest — 80TTA / 80TTB', '❌', '✅ ₹10,000 (₹50,000 at 60+)'], ['No tax up to ₹12 lakh (rebate)', '✅ up to ₹60,000', '❌ (only up to ₹5 lakh, ₹12,500)']],
    howH: 'Decide in three questions',
    how: ['Is your salary ₹12.75 lakh or less? → New regime. Your tax is zero; nothing more to think about.', 'Add up all your deductions (the "old regime" ones in the table above). Is the total below the amount next to your salary in the table? → New regime.', 'Is it above? → The old regime will be cheaper. Confirm with your real numbers in the income tax calculator.'],
    switchH: 'When and how to choose or switch',
    switch: ['The new regime applies by default. If you want the old regime, tell your employer (HR/payroll) in writing at the start of the year so the monthly TDS is cut that way. If you say nothing, your employer deducts TDS under the new regime.', 'If you only have salary, pension, interest and similar income (no business or professional income), you can choose again every year when you file your ITR — even if your employer deducted TDS under the other regime. Extra tax cut comes back as a refund; any shortfall you pay. To use the old regime, file your ITR on time (usually by 31 July).', 'If you have business or professional income, you opt for the old regime with a form, and you get only a limited number of chances in your life to come back to the new one — decide carefully and ask a CA.', 'A deduction only helps if the investment or expense is real and you have the papers (receipts, statements). Don’t buy an LIC policy or other investment you don’t need just to save tax — first check whether the new regime is cheaper even without it.'],
    mistakesH: 'Common mistakes',
    mistakes: ['Your employer’s PF (12%) already counts towards 80C — many people forget this and make a fresh ₹1.5 lakh investment.', 'HRA exemption is not your whole rent: it is the lowest of HRA received, (rent − 10% of basic) and 50%/40% of basic.', 'Employer NPS (80CCD(2)) is allowed even in the new regime — a big saving at higher salaries.', 'Just above ₹12 lakh of taxable income, marginal relief applies, so the tax does not jump suddenly.'],
    faqH: 'Frequently asked questions',
    faq: [['Which tax regime is the default in FY 2026-27?', 'The new regime. For the old one, tell your employer and choose it in your ITR.'], ['Can salaried people switch regimes every year?', 'Yes. If you have no business or professional income, you can pick the new or old regime each year when you file your ITR.'], ['Which is better on a ₹15 lakh salary?', `The new regime tax is ${inr(newTax(15e5))}. The old regime is cheaper only if your total deductions are more than about ${lakhs(breakEven(15e5))}.`], ['Does a home loan help in the new regime?', 'Interest on the home you live in is not allowed. Interest on a loan for a let-out house can be set against that rent income.'], ['How exact are these figures?', `They are estimates under FY 2026-27 rules (checked ${TAX_CHECKED}), not tax advice. Before filing, check your Form 16/AIS or ask a CA.`]],
    calc: '🧾 Compare with your own numbers — income tax calculator', hra: '🏠 HRA exemption calculator', sal: '💰 Tax on every salary (₹5 lakh to ₹1 crore)', note: `Estimate, not tax advice — rules checked ${TAX_CHECKED}. Section numbers are the familiar ones from the 1961 Act; the new Income-tax Act, 2025 renumbers them, with the same rates and limits.`,
  },
};

export const REGIME_PATH = '/income-tax/new-vs-old-regime/';
export const REGIME_LINK = { hi: '⚖️ नई या पुरानी व्यवस्था — कौन-सी चुनें?', en: '⚖️ New or old regime — which to choose?' };

export function buildRegimeGuide(L, { page, write, P, esc, T, breadcrumbLd, LANGS }) {
  const X = TX[L.code]; if (!X) return;
  const langs = LANGS.filter((l) => TX[l.code]), path = REGIME_PATH, lk = L.code === 'hi' ? 'लाख' : 'lakh';
  const lk2 = (v) => `₹${+(v / 1e5).toFixed(2)} ${lk}`;
  const rows = TABLE.map((v) => { const n = newTax(v), b = breakEven(v); return `<tr><td><a href="${P(L, `/income-tax/${String(v / 1e5).replace('.', '-')}-lakh-salary/`)}">${lk2(v)}</a></td><td>${inr(n)}</td><td>${!n ? esc(X.zero) : b === Infinity ? esc(X.never) : `<b>${lk2(b)}</b>`}</td></tr>`; }).join('');
  const cases = CASES.map((c) => `<li>${esc(X.ex[c.k](inr(newTax(c.v)), inr(oldTax(c.v, c.ded))))}</li>`).join('');
  const faqLd = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: X.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
  const css = '<style>.tx-ans{font-size:1.1rem;padding:14px 16px;border-radius:14px;background:rgba(47,158,68,.12);margin:12px 0}.tx-t{width:100%;border-collapse:collapse}.tx-t td,.tx-t th{padding:8px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top;font-size:15px}</style>';
  write(L, path, page(L, {
    path, title: X.title, description: X.desc, langs,
    jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [X.crumb, '/income-tax/'], [X.nav, path]]), faqLd],
    body: `${css}<div class="wrap narrow article"><p class="crumbs"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › <a href="${P(L, '/income-tax/')}">${esc(X.crumb)}</a> › ${esc(X.nav)}</p>
<h1>${esc(X.h1)}</h1><p class="tx-ans">${esc(X.ans)}</p>
<h2>${esc(X.tblH)}</h2><div class="table-wrap"><table class="tx-t"><tr>${X.tblCols.map((c) => `<th>${esc(c)}</th>`).join('')}</tr>${rows}</table></div><p class="note">${esc(X.tblNote)}</p>
<div class="ad" aria-hidden="true"></div>
<h2>${esc(X.howH)}</h2><ol>${X.how.map((x) => `<li>${esc(x)}</li>`).join('')}</ol>
<p><a class="btn btn-primary" href="${P(L, '/calculator/income-tax/')}">${esc(X.calc)}</a></p>
<h2>${esc(X.exH)}</h2><ul>${cases}</ul>
<h2>${esc(X.allowH)}</h2><div class="table-wrap"><table class="tx-t"><tr>${X.allowCols.map((c) => `<th>${esc(c)}</th>`).join('')}</tr>${X.allow.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</table></div>
<h2>${esc(X.switchH)}</h2>${X.switch.map((x) => `<p>${esc(x)}</p>`).join('')}
<h2>${esc(X.mistakesH)}</h2><ul>${X.mistakes.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
<h2>${esc(X.faqH)}</h2>${X.faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('')}
<p class="chips"><a class="tag" href="${P(L, '/calculator/hra/')}">${esc(X.hra)}</a> <a class="tag" href="${P(L, '/income-tax/')}">${esc(X.sal)}</a> <a class="tag" href="${P(L, '/calculator/salary/')}">💼 ${L.code === 'hi' ? 'इन-हैंड सैलरी कैलकुलेटर' : 'In-hand salary calculator'}</a></p>
<p class="note">${esc(X.note)}</p></div>`,
  }));
}
