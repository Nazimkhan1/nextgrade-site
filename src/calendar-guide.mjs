/**
 * Search P5 (18 Dec 2026): holiday guide for the January and February 2027 calendar pages (hi + en; other languages unchanged).
 * Central list: DoPT OM of 16 Jul 2026 for 2027, as reported by staffnews.in / govtstaff.com / banaka.in (checked 18 Dec 2026):
 * gazetted 26 Jan (Tue); restricted 1 Jan, 14 Jan (Makar Sankranti / Magha Bihu), 15 Jan (Pongal / Guru Gobind Singh's birthday),
 * 11 Feb (Basant Panchami), 19 Feb (Shivaji Jayanti), 20 Feb (Guru Ravidas's birthday).
 * Banks: every Sunday plus the 2nd and 4th Saturday (RBI rule since 2015); state holidays from RBI's own list.
 * Weekdays checked: 1 Jan 2027 = Friday, 1 Feb 2027 = Monday.
 * rows: [ymd, en occasion, hi occasion, type key, en note, hi note]
 */
const TYPE = {
  en: { g: 'Gazetted holiday (all India)', r: 'Restricted (optional) holiday', s: 'State / local holiday only', n: 'Not a holiday' },
  hi: { g: 'राजपत्रित छुट्टी (पूरे भारत में)', r: 'प्रतिबंधित (वैकल्पिक) छुट्टी', s: 'सिर्फ़ राज्य / स्थानीय छुट्टी', n: 'छुट्टी नहीं' },
};
const HEAD = {
  en: { h: (m) => `Holidays in ${m} 2027 at a glance`, cols: ['Date', 'Occasion', 'Holiday type', 'Note'], l: 'The central government list (DoPT, July 2026) has three kinds of days: gazetted holidays when every central office is closed, restricted holidays from which an employee may pick any two in the year, and days that are holidays only where a state government declares them. Schools and private offices follow their own state or company list.' },
  hi: { h: (m) => `${m} 2027 की छुट्टियाँ एक नज़र में`, cols: ['तारीख़', 'मौक़ा', 'छुट्टी का प्रकार', 'नोट'], l: 'केंद्र सरकार की सूची (DoPT, जुलाई 2026) में तीन तरह के दिन हैं: राजपत्रित छुट्टी, जब हर केंद्रीय दफ़्तर बंद रहता है; प्रतिबंधित छुट्टी, जिनमें से कर्मचारी साल में कोई दो चुन सकते हैं; और वे दिन जो सिर्फ़ उन्हीं राज्यों में छुट्टी हैं जहाँ राज्य सरकार घोषित करे। स्कूल और प्राइवेट दफ़्तर अपने राज्य या कंपनी की सूची मानते हैं।' },
};

import { CAL_GUIDE2 } from './calendar-guide2.mjs'; // 29 Dec 2026: March–December

export const CAL_GUIDE = {
  0: {
    rows: [
      ['2027-01-01', 'New Year’s Day', 'नए साल का दिन', 'r', 'Banks open in most states', 'ज़्यादातर राज्यों में बैंक खुले'],
      ['2027-01-13', 'Lohri', 'लोहड़ी', 'n', 'Not on the central list; celebrated mainly in Punjab, Haryana and Delhi', 'केंद्र की सूची में नहीं; मुख्य रूप से पंजाब, हरियाणा और दिल्ली में मनाई जाती है'],
      ['2027-01-14', 'Makar Sankranti / Magha Bihu (central list)', 'मकर संक्रांति / माघ बिहू (केंद्र की सूची)', 'r', 'Many panchangs keep the festival on 15 January', 'कई पंचांग त्योहार 15 जनवरी को मानते हैं'],
      ['2027-01-15', 'Pongal / Guru Gobind Singh Jayanti', 'पोंगल / गुरु गोबिंद सिंह जयंती', 'r', 'State holiday in Tamil Nadu (Pongal) and Punjab (Gurpurab)', 'तमिलनाडु (पोंगल) और पंजाब (गुरपुरब) में राज्य की छुट्टी'],
      ['2027-01-23', 'Netaji Subhas Chandra Bose Jayanti', 'नेताजी सुभाष चंद्र बोस जयंती', 's', 'West Bengal and some eastern states; also the 4th Saturday (banks closed)', 'पश्चिम बंगाल और पूर्व के कुछ राज्य; इसी दिन चौथा शनिवार (बैंक बंद)'],
      ['2027-01-26', 'Republic Day', 'गणतंत्र दिवस', 'g', 'Banks, schools and offices closed everywhere', 'हर जगह बैंक, स्कूल और दफ़्तर बंद'],
    ],
    en: {
      sections: [
        { h: 'Long weekends in January 2027', list: [
          '1–3 January (Friday to Sunday): New Year falls on a Friday, so offices that give it off get three days in a row.',
          '15–17 January (Friday to Sunday): Pongal and Guru Gobind Singh Jayanti fall on a Friday.',
          '23–26 January (Saturday to Tuesday): take one day of leave on Monday 25 January and Republic Day gives you four days.',
        ] },
        { h: 'Bank holidays in January 2027', paras: [
          'Banks in India close on every Sunday and on the second and fourth Saturday of the month: in January 2027 those Saturdays are 9 and 23 January. Republic Day, 26 January, is a bank holiday in every state.',
          'Every other bank holiday is fixed state by state by the Reserve Bank of India under the Negotiable Instruments Act; for example Pongal in Tamil Nadu. Before a bank visit, check RBI’s holiday list for your state on rbi.org.in. UPI, net banking and ATMs keep working on bank holidays.',
        ] },
        { h: 'Planning January 2027', paras: [
          'January 2027 has 31 days and starts on a Friday, so it has five Fridays, five Saturdays and five Sundays. A Monday-to-Friday office has 21 weekdays; take away Republic Day and 20 working days are left.',
          'For students it is a busy month: CBSE practical exams and internal assessment run from 1 January to 13 February, and the theory exams begin on 16 February. Winter vacation dates for schools are set by each state, and in north India they are often extended when there is a cold wave.',
          'In the Islamic calendar, Sha’ban begins around 9–10 January, so Shab-e-Barat (the night of 15 Sha’ban) falls around the night of 23 January in India, depending on the moon.',
        ] },
      ],
      faq: [
        ['Is 1 January 2027 a holiday?', 'Only a restricted (optional) holiday for central government employees. Most banks, schools and offices stay open unless your state or company declares it a holiday.'],
        ['Is Makar Sankranti 2027 on 14 or 15 January?', 'The sun enters Makar on 14 January 2027, which is the date on the central restricted list. Many panchangs keep the festival, bath and daan on 15 January; follow your local panchang.'],
        ['How many working days are there in January 2027?', 'For a Monday-to-Friday office: 21 weekdays minus Republic Day = 20 working days.'],
        ['Are banks closed on 23 January 2027?', 'Yes, it is the fourth Saturday of the month, when banks close in every state.'],
      ],
    },
    hi: {
      sections: [
        { h: 'जनवरी 2027 के लंबे वीकेंड', list: [
          '1–3 जनवरी (शुक्रवार से रविवार): नया साल शुक्रवार को है, तो जिन दफ़्तरों में उस दिन छुट्टी है उन्हें लगातार तीन दिन मिलेंगे।',
          '15–17 जनवरी (शुक्रवार से रविवार): पोंगल और गुरु गोबिंद सिंह जयंती शुक्रवार को हैं।',
          '23–26 जनवरी (शनिवार से मंगलवार): सोमवार 25 जनवरी की एक छुट्टी ले लें तो गणतंत्र दिवस के साथ चार दिन मिलेंगे।',
        ] },
        { h: 'जनवरी 2027 में बैंक की छुट्टियाँ', paras: [
          'भारत में बैंक हर रविवार और महीने के दूसरे और चौथे शनिवार को बंद रहते हैं: जनवरी 2027 में ये शनिवार 9 और 23 जनवरी हैं। गणतंत्र दिवस, 26 जनवरी, हर राज्य में बैंक की छुट्टी है।',
          'बाक़ी बैंक छुट्टियाँ भारतीय रिज़र्व बैंक हर राज्य के लिए अलग तय करता है (नेगोशिएबल इंस्ट्रूमेंट्स एक्ट के तहत), जैसे तमिलनाडु में पोंगल। बैंक जाने से पहले rbi.org.in पर अपने राज्य की सूची देख लें। बैंक की छुट्टी में भी UPI, नेट बैंकिंग और ATM चलते रहते हैं।',
        ] },
        { h: 'जनवरी 2027 की प्लानिंग', paras: [
          'जनवरी 2027 में 31 दिन हैं और महीना शुक्रवार से शुरू होता है, इसलिए इसमें पाँच शुक्रवार, पाँच शनिवार और पाँच रविवार हैं। सोमवार से शुक्रवार वाले दफ़्तर में 21 कामकाजी दिन हैं; गणतंत्र दिवस घटाकर 20 बचते हैं।',
          'छात्रों के लिए यह व्यस्त महीना है: CBSE के प्रैक्टिकल और इंटरनल असेसमेंट 1 जनवरी से 13 फ़रवरी तक हैं, और थ्योरी परीक्षाएँ 16 फ़रवरी से। स्कूलों की सर्दी की छुट्टियाँ हर राज्य तय करता है; उत्तर भारत में शीतलहर हो तो अक्सर बढ़ा दी जाती हैं।',
          'इस्लामी कैलेंडर में शाबान लगभग 9–10 जनवरी से शुरू होगा, इसलिए भारत में शब-ए-बारात (15 शाबान की रात) चाँद के हिसाब से लगभग 23 जनवरी की रात होगी।',
        ] },
      ],
      faq: [
        ['क्या 1 जनवरी 2027 को छुट्टी है?', 'केंद्र सरकार के कर्मचारियों के लिए यह सिर्फ़ प्रतिबंधित (वैकल्पिक) छुट्टी है। ज़्यादातर बैंक, स्कूल और दफ़्तर खुले रहते हैं, जब तक आपका राज्य या कंपनी छुट्टी घोषित न करे।'],
        ['मकर संक्रांति 2027 14 जनवरी को है या 15 को?', 'सूर्य 14 जनवरी 2027 को मकर राशि में जाते हैं, केंद्र की प्रतिबंधित सूची में यही तारीख़ है। कई पंचांग त्योहार, स्नान और दान 15 जनवरी को मानते हैं; अपना स्थानीय पंचांग देखें।'],
        ['जनवरी 2027 में कितने कामकाजी दिन हैं?', 'सोमवार से शुक्रवार वाले दफ़्तर के लिए: 21 दिन में से गणतंत्र दिवस घटाकर 20 कामकाजी दिन।'],
        ['क्या 23 जनवरी 2027 को बैंक बंद हैं?', 'हाँ, यह महीने का चौथा शनिवार है, जब हर राज्य में बैंक बंद रहते हैं।'],
      ],
    },
  },
  1: {
    rows: [
      ['2027-02-01', 'Union Budget', 'केंद्रीय बजट', 'n', 'Presented in Parliament; a normal working day', 'संसद में पेश होता है; आम कामकाजी दिन'],
      ['2027-02-11', 'Vasant Panchami / Saraswati Puja', 'वसंत पंचमी / सरस्वती पूजा', 'r', 'State holiday in West Bengal and some eastern states', 'पश्चिम बंगाल और पूर्व के कुछ राज्यों में राज्य की छुट्टी'],
      ['2027-02-19', 'Chhatrapati Shivaji Maharaj Jayanti', 'छत्रपति शिवाजी महाराज जयंती', 'r', 'State holiday in Maharashtra', 'महाराष्ट्र में राज्य की छुट्टी'],
      ['2027-02-20', 'Guru Ravidas Jayanti', 'गुरु रविदास जयंती', 'r', 'Magh Purnima; state holiday in Punjab', 'माघ पूर्णिमा; पंजाब में राज्य की छुट्टी'],
    ],
    en: {
      sections: [
        { h: 'Is there any holiday in February 2027?', paras: [
          'February 2027 has no gazetted holiday, so central government offices, banks and most schools work every weekday. The days off are state holidays: Saraswati Puja (Vasant Panchami) on 11 February in West Bengal, Shivaji Jayanti on 19 February in Maharashtra and Guru Ravidas Jayanti on 20 February in Punjab. In Maharashtra, Shivaji Jayanti on a Friday makes a three-day weekend from 19 to 21 February.',
          'Banks close on the second and fourth Saturdays, 13 and 27 February, and on every Sunday. Maha Shivratri, which many people expect in February, falls on 6 March in 2027.',
        ] },
        { h: 'Planning February 2027', paras: [
          'February 2027 has 28 days (2027 is not a leap year) and starts on a Monday, so it has exactly four of every weekday: 20 working days for a Monday-to-Friday office.',
          'It is exam month. CBSE theory exams begin on 16 February 2027 (Physics for Class 12), and most state boards start in February or early March. The Union Budget is presented on 1 February, and income tax changes announced in it usually apply from 1 April.',
          'Ramadan is expected to begin around 8–9 February 2027; in India the first fast depends on the moon being seen, often a day after Saudi Arabia. The month of fasting then runs into early March.',
        ] },
      ],
      faq: [
        ['Is there a public holiday in February 2027?', 'There is no gazetted (all-India) holiday. Vasant Panchami, Shivaji Jayanti and Guru Ravidas Jayanti are restricted holidays and are state holidays in some states.'],
        ['When is Vasant Panchami 2027?', 'Thursday, 11 February 2027. Saraswati Puja is held on the same day.'],
        ['When does Ramadan 2027 start in India?', 'Around 9–10 February 2027, depending on the moon. In Saudi Arabia it is expected to begin around 8 February.'],
        ['When is Maha Shivratri 2027?', 'Saturday, 6 March 2027, not in February.'],
      ],
    },
    hi: {
      sections: [
        { h: 'क्या फ़रवरी 2027 में कोई छुट्टी है?', paras: [
          'फ़रवरी 2027 में कोई राजपत्रित छुट्टी नहीं है, इसलिए केंद्र सरकार के दफ़्तर, बैंक और ज़्यादातर स्कूल हर कामकाजी दिन खुले रहेंगे। छुट्टियाँ राज्यों की हैं: 11 फ़रवरी को पश्चिम बंगाल में सरस्वती पूजा (वसंत पंचमी), 19 फ़रवरी को महाराष्ट्र में शिवाजी जयंती और 20 फ़रवरी को पंजाब में गुरु रविदास जयंती। महाराष्ट्र में शिवाजी जयंती शुक्रवार को है, तो 19 से 21 फ़रवरी तक तीन दिन का वीकेंड बनता है।',
          'बैंक दूसरे और चौथे शनिवार, 13 और 27 फ़रवरी, और हर रविवार को बंद रहेंगे। महाशिवरात्रि, जिसे बहुत लोग फ़रवरी में समझते हैं, 2027 में 6 मार्च को है।',
        ] },
        { h: 'फ़रवरी 2027 की प्लानिंग', paras: [
          'फ़रवरी 2027 में 28 दिन हैं (2027 लीप ईयर नहीं है) और महीना सोमवार से शुरू होता है, इसलिए हर वार ठीक चार बार आता है: सोमवार से शुक्रवार वाले दफ़्तर में 20 कामकाजी दिन।',
          'यह परीक्षा का महीना है। CBSE की थ्योरी परीक्षाएँ 16 फ़रवरी 2027 से शुरू हैं (कक्षा 12 में फ़िज़िक्स से), और ज़्यादातर राज्य बोर्ड फ़रवरी या मार्च की शुरुआत में शुरू होते हैं। केंद्रीय बजट 1 फ़रवरी को पेश होता है; उसमें घोषित इनकम टैक्स बदलाव आम तौर पर 1 अप्रैल से लागू होते हैं।',
          'रमज़ान लगभग 8–9 फ़रवरी 2027 से शुरू होने की उम्मीद है; भारत में पहला रोज़ा चाँद दिखने पर निर्भर है, अक्सर सऊदी अरब से एक दिन बाद। रोज़ों का महीना मार्च की शुरुआत तक चलेगा।',
        ] },
      ],
      faq: [
        ['क्या फ़रवरी 2027 में कोई सरकारी छुट्टी है?', 'कोई राजपत्रित (पूरे भारत की) छुट्टी नहीं है। वसंत पंचमी, शिवाजी जयंती और गुरु रविदास जयंती प्रतिबंधित छुट्टियाँ हैं, और कुछ राज्यों में राज्य की छुट्टी।'],
        ['वसंत पंचमी 2027 कब है?', 'गुरुवार, 11 फ़रवरी 2027। सरस्वती पूजा भी इसी दिन है।'],
        ['भारत में रमज़ान 2027 कब से शुरू है?', 'चाँद के हिसाब से लगभग 9–10 फ़रवरी 2027 से। सऊदी अरब में लगभग 8 फ़रवरी से शुरू होने की उम्मीद है।'],
        ['महाशिवरात्रि 2027 कब है?', 'शनिवार, 6 मार्च 2027; फ़रवरी में नहीं।'],
      ],
    },
  },
};

Object.assign(CAL_GUIDE, CAL_GUIDE2);

// returns { html, faq } for month index m and language code, or null
export function calGuide(m, code, { esc, fmt, weekday, monthName }) {
  const G = CAL_GUIDE[m]; if (!G || !G[code]) return null;
  const X = G[code], H = HEAD[code], TY = TYPE[code], k = code === 'hi' ? 1 : 0;
  const table = `<h2>${esc(H.h(monthName))}</h2><p>${esc(H.l)}</p><div class="table-wrap"><table class="cg-t"><tr>${H.cols.map((c) => `<th>${esc(c)}</th>`).join('')}</tr>${G.rows.map((r) => `<tr${r[3] === 'g' ? ' class="g"' : ''}><td><b>${esc(fmt(code, r[0]).replace(/ \d{4}$/, ''))}</b><br><small>${esc(weekday(code, r[0]))}</small></td><td>${esc(r[1 + k])}</td><td>${esc(TY[r[3]])}</td><td>${esc(r[4 + k])}</td></tr>`).join('')}</table></div>`;
  const secs = X.sections.map((s) => `<h2>${esc(s.h)}</h2>${(s.paras || []).map((p) => `<p>${esc(p)}</p>`).join('')}${s.list ? `<ul>${s.list.map((li) => `<li>${esc(li)}</li>`).join('')}</ul>` : ''}`).join('');
  const css = '<style>.cg-t{width:100%;border-collapse:collapse}.cg-t td,.cg-t th{padding:7px 8px;border-bottom:1px solid var(--line);font-size:15px;text-align:left;vertical-align:top}.cg-t tr.g td{background:rgba(214,51,108,.10)}</style>';
  return { table: css + table, html: secs, faq: X.faq };
}
