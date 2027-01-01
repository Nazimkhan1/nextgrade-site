/**
 * Checked district facts for the thin UP RTO code pages (1 Jan 2027). Same shape as RTO_OFFICE in
 * src/rto-office-info.mjs: code → { checked, en: { rows, notes, faq }, hi: { … }, sources }.
 *
 * Every fact below was read on the district's own NIC website (tehsil, block and about/history pages,
 * opened 1 Jan 2027). The code → district link is the UP transport department's RTO code list (the same
 * source the existing entries use). We do not say whether an office is an RTO or an ARTO, and we give no
 * address or phone, because the transport department's live site did not open for us on 1 Jan 2027.
 *
 * Left out (nothing checkable): UP-24 Budaun (district tehsil page returns 404; badaun.nic.in did not open).
 * Not repeated here: UP-14 and UP-16 already have entries in src/rto-office-info.mjs.
 */

const upCodes = { url: 'https://uptransport.upsdc.gov.in/en-us/RTO-Code', en: 'UP Transport Department — RTO code list', hi: 'यूपी परिवहन विभाग — RTO कोड सूची', seen: 'copy of Oct 2020' };
const nic = (slug, page, en, hi) => ({ url: `https://${slug}.nic.in/${page}/`, en, hi, seen: 'Jan 2027' });

/**
 * d = { code, en, hi, slug, tehsilsEn: [], tehsilsHi: [], blocksEn?: [], blocksHi?: [], blockPage?,
 *       rowsEn?: [[k, v]], rowsHi?: [[k, v]], notesEn?: [], notesHi?: [], faqEn?: [[q, a]], faqHi?: [[q, a]], aboutPage? }
 */
const upDist = (d) => {
  const tE = d.tehsilsEn.join(', '), tH = d.tehsilsHi.join(', ');
  const nT = d.tehsilsEn.length;
  const bE = d.blocksEn && d.blocksEn.join(', '), bH = d.blocksHi && d.blocksHi.join(', ');
  const nB = d.blocksEn ? d.blocksEn.length : 0;
  return {
    checked: 'Jan 2027',
    en: {
      rows: [
        ['District', `${d.en} (Uttar Pradesh)`],
        [`Tehsils (${nT})`, tE],
        ...(nB ? [[`Development blocks (${nB})`, bE]] : []),
        ...(d.rowsEn || []),
      ],
      notes: [
        `${d.code} is the code of ${d.en} district in the UP transport department's list. A vehicle registered anywhere in the district — in any of its ${nT} tehsils (${tE}) — normally gets this code; the letters and number after it show the series and the vehicle.`,
        ...(d.notesEn || []),
      ],
      faq: [
        [`Which areas come under ${d.code}?`, `The whole of ${d.en} district. The district website lists ${nT} tehsils: ${tE}.${nB ? ` It has ${nB} development blocks.` : ''}`],
        ...(d.faqEn || []),
      ],
    },
    hi: {
      rows: [
        ['ज़िला', `${d.hi} (उत्तर प्रदेश)`],
        [`तहसीलें (${nT})`, tH],
        ...(nB ? [[`विकास खंड / ब्लॉक (${nB})`, bH]] : []),
        ...(d.rowsHi || []),
      ],
      notes: [
        `यूपी परिवहन विभाग की सूची में ${d.code} ${d.hi} ज़िले का कोड है। ज़िले की किसी भी तहसील (${tH}) में रजिस्टर होने वाली गाड़ी को आम तौर पर यही कोड मिलता है; इसके बाद के अक्षर और अंक सीरीज़ और गाड़ी का नंबर बताते हैं।`,
        ...(d.notesHi || []),
      ],
      faq: [
        [`${d.code} में कौन-कौन से इलाक़े आते हैं?`, `पूरा ${d.hi} ज़िला। ज़िले की वेबसाइट पर ${nT} तहसीलें दर्ज हैं: ${tH}।${nB ? ` ज़िले में ${nB} विकास खंड (ब्लॉक) हैं।` : ''}`],
        ...(d.faqHi || []),
      ],
    },
    sources: [
      upCodes,
      nic(d.slug, d.tehsilPage || 'tehsil', `${d.en} district website — tehsils`, `${d.hi} ज़िले की वेबसाइट — तहसीलें`),
      ...(nB ? [nic(d.slug, d.blockPage || 'block', `${d.en} district website — blocks`, `${d.hi} ज़िले की वेबसाइट — ब्लॉक`)] : []),
      ...(d.aboutPage ? [nic(d.slug, d.aboutPage, `${d.en} district website — about the district`, `${d.hi} ज़िले की वेबसाइट — ज़िले के बारे में`)] : []),
    ],
  };
};

/** "split from" helper: a district made from an older one keeps a different code from its parent */
const splitEn = (en, when, parent, pcode, extra = '') => `${en} became a separate district on ${when}, made from ${parent} district${extra}. That is why it has its own code: ${parent} vehicles carry ${pcode}.`;
const splitHi = (hi, when, parent, pcode, extra = '') => `${hi} ${when} को ${parent} ज़िले से${extra} अलग होकर नया ज़िला बना। इसीलिए इसका अपना कोड है; ${parent} की गाड़ियों पर ${pcode} लगता है।`;
const oldEn = (en, parent, pcode) => [`Is an old ${pcode} vehicle from this area now ${en}'s code?`, `No. A registration number does not change when district borders change; a vehicle registered with ${pcode} (${parent}) before the split keeps that number. New registrations in ${en} district get its own code.`];
const oldHi = (hi, parent, pcode) => [`बँटवारे से पहले ${pcode} (${parent}) में रजिस्टर गाड़ी का नंबर क्या बदल जाता है?`, `नहीं। ज़िले की सीमा बदलने से रजिस्ट्रेशन नंबर नहीं बदलता; पहले ${pcode} पर रजिस्टर गाड़ी वही नंबर रखती है। ${hi} ज़िले में नई रजिस्टर होने वाली गाड़ियों को उसका अपना कोड मिलता है।`];

export const RTO_OFFICE_UP = {
  'UP-12': upDist({ code: 'UP-12', en: 'Muzaffarnagar', hi: 'मुज़फ़्फ़रनगर', slug: 'muzaffarnagar', blockPage: 'subdivision-blocks',
    tehsilsEn: ['Sadar', 'Jansath', 'Budhana', 'Khatauli'], tehsilsHi: ['सदर', 'जानसठ', 'बुढ़ाना', 'खतौली'],
    blocksEn: ['Sadar (Kukda)', 'Budhana', 'Baghra', 'Shahpur', 'Purquazi', 'Charthawal', 'Morna', 'Jansath', 'Khatauli'],
    blocksHi: ['सदर (कुकड़ा)', 'बुढ़ाना', 'बघरा', 'शाहपुर', 'पुरक़ाज़ी', 'चरथावल', 'मोरना', 'जानसठ', 'खतौली'],
    notesEn: ['Shamli, which now has its own code UP-19, was a tehsil of Muzaffarnagar before it became a district (Shamli district website). Kairana and Thana Bhawan are in Shamli district today, not in UP-12.'],
    notesHi: ['शामली, जिसका अब अपना कोड UP-19 है, ज़िला बनने से पहले मुज़फ़्फ़रनगर की तहसील था (शामली ज़िले की वेबसाइट)। कैराना और थाना भवन अब शामली ज़िले में हैं, UP-12 में नहीं।'] }),

  'UP-13': upDist({ code: 'UP-13', en: 'Bulandshahr', hi: 'बुलंदशहर', slug: 'bulandshahar', blockPage: 'subdivision-blocks',
    tehsilsEn: ['Bulandshahr (Sadar)', 'Sikandrabad', 'Syana', 'Anoopshahr', 'Debai', 'Shikarpur', 'Khurja'],
    tehsilsHi: ['बुलंदशहर (सदर)', 'सिकंदराबाद', 'स्याना', 'अनूपशहर', 'डिबाई', 'शिकारपुर', 'खुर्जा'],
    blocksEn: ['Bulandshahr', 'Agauta', 'Gulaothi', 'Lakhaoti', 'Sikandrabad', 'Khurja', 'Arnia', 'Anoopshahr', 'Jahangirabad', 'Shikarpur', 'Pahasu', 'Siyana', 'Unchagaon', 'B B Nagar', 'Dibai', 'Danpur'],
    blocksHi: ['बुलंदशहर', 'अगौता', 'गुलावठी', 'लखावटी', 'सिकंदराबाद', 'खुर्जा', 'अरनिया', 'अनूपशहर', 'जहाँगीराबाद', 'शिकारपुर', 'पहासू', 'स्याना', 'ऊँचागाँव', 'बी बी नगर', 'डिबाई', 'दानपुर'],
    notesEn: ['Khurja and Sikandrabad are towns of this district, so vehicles registered there also get UP-13. Ghaziabad (UP-14) and Gautam Buddh Nagar / Noida (UP-16) next door have their own codes.'],
    notesHi: ['खुर्जा और सिकंदराबाद इसी ज़िले के क़स्बे हैं, इसलिए वहाँ रजिस्टर गाड़ियों को भी UP-13 मिलता है। पड़ोस के गाज़ियाबाद (UP-14) और गौतम बुद्ध नगर / नोएडा (UP-16) के अपने कोड हैं।'] }),

  'UP-15': upDist({ code: 'UP-15', en: 'Meerut', hi: 'मेरठ', slug: 'meerut',
    tehsilsEn: ['Meerut', 'Mawana', 'Sardhana'], tehsilsHi: ['मेरठ', 'मवाना', 'सरधना'],
    rowsEn: [['Blocks in each tehsil', 'Meerut: Jaani, Kharkhoda, Machra, Meerut, Rajpura, Rohta · Mawana: Hastinapur, Machra, Mawana, Parikshitgarh · Sardhana: Daurala, Sardhana, Saroorpur'], ['Villages per tehsil', 'Meerut 302 · Mawana 224 · Sardhana 136']],
    rowsHi: [['हर तहसील के ब्लॉक', 'मेरठ: जानी, खरखौदा, माछरा, मेरठ, रजपुरा, रोहटा · मवाना: हस्तिनापुर, माछरा, मवाना, परीक्षितगढ़ · सरधना: दौराला, सरधना, सरूरपुर'], ['तहसील के हिसाब से गाँव', 'मेरठ 302 · मवाना 224 · सरधना 136']],
    notesEn: ['Hastinapur, Parikshitgarh and Daurala are in Meerut district (their blocks are in the Mawana and Sardhana tehsils), so vehicles registered there get UP-15 too.'],
    notesHi: ['हस्तिनापुर, परीक्षितगढ़ और दौराला मेरठ ज़िले में हैं (इनके ब्लॉक मवाना और सरधना तहसील में हैं), इसलिए वहाँ रजिस्टर गाड़ियों को भी UP-15 मिलता है।'] }),

  'UP-19': upDist({ code: 'UP-19', en: 'Shamli', hi: 'शामली', slug: 'shamli', aboutPage: 'about-district',
    tehsilsEn: ['Shamli', 'Kairana', 'Un'], tehsilsHi: ['शामली', 'कैराना', 'ऊन'],
    blocksEn: ['Shamli', 'Thana Bhawan', 'Kandhla', 'Kairana', 'Un'], blocksHi: ['शामली', 'थाना भवन', 'कांधला', 'कैराना', 'ऊन'],
    rowsEn: [['Distances (district website)', 'Delhi about 100 km · Muzaffarnagar 38 km · Panipat (Haryana) 38 km · Saharanpur 65 km']],
    rowsHi: [['दूरी (ज़िले की वेबसाइट)', 'दिल्ली लगभग 100 किमी · मुज़फ़्फ़रनगर 38 किमी · पानीपत (हरियाणा) 38 किमी · सहारनपुर 65 किमी']],
    notesEn: ['Before it became a district, Shamli was a tehsil of Muzaffarnagar district (UP-12). That is why older vehicles from Shamli can carry UP-12: a registration number does not change when district borders change.'],
    notesHi: ['ज़िला बनने से पहले शामली मुज़फ़्फ़रनगर ज़िले (UP-12) की तहसील था। इसीलिए शामली की कुछ पुरानी गाड़ियों पर UP-12 दिख सकता है: ज़िले की सीमा बदलने से रजिस्ट्रेशन नंबर नहीं बदलता।'],
    faqEn: [oldEn('Shamli', 'Muzaffarnagar', 'UP-12')], faqHi: [oldHi('शामली', 'मुज़फ़्फ़रनगर', 'UP-12')] }),

  'UP-22': upDist({ code: 'UP-22', en: 'Rampur', hi: 'रामपुर', slug: 'rampur', tehsilPage: 'tehsils',
    tehsilsEn: ['Sadar', 'Bilaspur', 'Milak', 'Shahabad', 'Swar', 'Tanda'], tehsilsHi: ['सदर', 'बिलासपुर', 'मिलक', 'शाहाबाद', 'स्वार', 'टांडा'],
    notesEn: ['Rampur city is the district headquarters (district website). Bilaspur, Milak, Shahabad, Swar and Tanda are tehsil towns of the same district, so all of them fall under UP-22. Moradabad (UP-21) and Bareilly (UP-25) next door have their own codes.'],
    notesHi: ['रामपुर शहर ज़िला मुख्यालय है (ज़िले की वेबसाइट)। बिलासपुर, मिलक, शाहाबाद, स्वार और टांडा इसी ज़िले की तहसीलें हैं, इसलिए ये सब UP-22 में आते हैं। पड़ोस के मुरादाबाद (UP-21) और बरेली (UP-25) के अपने कोड हैं।'] }),

  'UP-23': upDist({ code: 'UP-23', en: 'Amroha', hi: 'अमरोहा', slug: 'amroha', aboutPage: 'history',
    tehsilsEn: ['Amroha', 'Hasanpur', 'Dhanaura', 'Naugawan Sadat'], tehsilsHi: ['अमरोहा', 'हसनपुर', 'धनौरा', 'नौगांवा सादात'],
    blocksEn: ['Amroha', 'Joya', 'Hasanpur', 'Dhanaura', 'Gajraula', 'Gangeshwari'], blocksHi: ['अमरोहा', 'जोया', 'हसनपुर', 'धनौरा', 'गजरौला', 'गंगेश्वरी'],
    rowsEn: [['District formed', '15 April 1997, from Moradabad district; first named Jyotiba Phule Nagar']], rowsHi: [['ज़िला बना', '15 अप्रैल 1997, मुरादाबाद ज़िले से; पहला नाम ज्योतिबा फुले नगर']],
    notesEn: [splitEn('Amroha', '15 April 1997', 'Moradabad', 'UP-21', ' (the Amroha, Dhanaura and Hasanpur tehsils)') + ' The district was first called Jyotiba Phule Nagar, so older lists may show UP-23 as "J. P. Nagar". Gajraula is a block of this district.'],
    notesHi: [splitHi('अमरोहा', '15 अप्रैल 1997', 'मुरादाबाद', 'UP-21', ' (अमरोहा, धनौरा और हसनपुर तहसीलें)') + ' ज़िले का पहला नाम ज्योतिबा फुले नगर था, इसलिए पुरानी सूचियों में UP-23 के आगे "जे. पी. नगर" लिखा मिल सकता है। गजरौला इसी ज़िले का ब्लॉक है।'],
    faqEn: [oldEn('Amroha', 'Moradabad', 'UP-21')], faqHi: [oldHi('अमरोहा', 'मुरादाबाद', 'UP-21')] }),

  'UP-27': upDist({ code: 'UP-27', en: 'Shahjahanpur', hi: 'शाहजहाँपुर', slug: 'shahjahanpur', aboutPage: 'about-district',
    tehsilsEn: ['Sadar', 'Tilhar', 'Powayan', 'Jalalabad', 'Kalan'], tehsilsHi: ['सदर', 'तिलहर', 'पुवायां', 'जलालाबाद', 'कलान'],
    blocksEn: ['Kalan', 'Bhawalkhera', 'Banda', 'Jalalabad', 'Sindhauli', 'Nigohi', 'Khutar', 'Jaitipur', 'Dadraul', 'Tilhar', 'Powayan', 'Mirzapur', 'Madnapur', 'Kanth', 'Khudaganj'],
    blocksHi: ['कलान', 'भावलखेड़ा', 'बंडा', 'जलालाबाद', 'सिंधौली', 'निगोही', 'खुटार', 'जैतीपुर', 'ददरौल', 'तिलहर', 'पुवायां', 'मिर्ज़ापुर', 'मदनापुर', 'कांट', 'खुदागंज'],
    rowsEn: [['Area', 'about 4,575 sq km'], ['Neighbouring districts', 'Lakhimpur Kheri, Hardoi, Farrukhabad, Bareilly, Budaun, Pilibhit']],
    rowsHi: [['क्षेत्रफल', 'लगभग 4,575 वर्ग किमी'], ['पड़ोसी ज़िले', 'लखीमपुर खीरी, हरदोई, फ़र्रुख़ाबाद, बरेली, बदायूँ, पीलीभीत']],
    notesEn: ['Note the two look-alike names: Banda and Mirzapur here are blocks of Shahjahanpur district (UP-27), not the Banda (UP-90) and Mirzapur (UP-63) districts.'],
    notesHi: ['ध्यान दें: यहाँ के बंडा और मिर्ज़ापुर शाहजहाँपुर ज़िले (UP-27) के ब्लॉक हैं — बांदा ज़िला (UP-90) या मिर्ज़ापुर ज़िला (UP-63) नहीं।'] }),

  'UP-35': upDist({ code: 'UP-35', en: 'Unnao', hi: 'उन्नाव', slug: 'unnao', blockPage: 'subdivision-blocks', aboutPage: 'history',
    tehsilsEn: ['Unnao', 'Safipur', 'Hasanganj', 'Purwa', 'Bighapur', 'Bangarmau'], tehsilsHi: ['उन्नाव', 'सफ़ीपुर', 'हसनगंज', 'पुरवा', 'बीघापुर', 'बांगरमऊ'],
    blocksEn: ['Asoha', 'Auras', 'Bangarmau', 'Bichhiya', 'Bighapur', 'Fatehpur Chaurasi', 'Ganj Moradabad', 'Hasanganj', 'Hilauli', 'Mianganj', 'Nawabganj', 'Purwa', 'Safipur', 'Sikandarpur Karan', 'Sikandarpur Sarausi', 'Sumerpur'],
    blocksHi: ['असोहा', 'औरास', 'बांगरमऊ', 'बिछिया', 'बीघापुर', 'फ़तेहपुर चौरासी', 'गंज मुरादाबाद', 'हसनगंज', 'हिलौली', 'मियागंज', 'नवाबगंज', 'पुरवा', 'सफ़ीपुर', 'सिकंदरपुर करन', 'सिकंदरपुर सरौसी', 'सुमेरपुर'],
    notesEn: ['The district website says that after Awadh was annexed in February 1856 the district was first called Purwa, and its headquarters then moved from Purwa to Unnao. Unnao lies between Lucknow (UP-32) and Kanpur Nagar (UP-78), which have their own codes.'],
    notesHi: ['ज़िले की वेबसाइट के अनुसार फ़रवरी 1856 में अवध के अंग्रेज़ी राज में मिलने के बाद यह ज़िला पहले पुरवा कहलाता था, फिर मुख्यालय पुरवा से उन्नाव आ गया। उन्नाव लखनऊ (UP-32) और कानपुर नगर (UP-78) के बीच है, जिनके अपने कोड हैं।'] }),

  'UP-43': upDist({ code: 'UP-43', en: 'Gonda', hi: 'गोंडा', slug: 'gonda', blockPage: 'subdivision-blocks', aboutPage: 'about-district',
    tehsilsEn: ['Gonda', 'Colonelganj', 'Mankapur', 'Tarabganj'], tehsilsHi: ['गोंडा', 'कर्नलगंज', 'मनकापुर', 'तरबगंज'],
    blocksEn: ['Babhanjot', 'Belsar', 'Chhapia', 'Colonelganj', 'Haldharmau', 'Itia Thok', 'Jhanjhari', 'Katra Bazar', 'Mankapur', 'Mujehana', 'Nawabganj', 'Pandri Kripal', 'Paraspur', 'Rupaidih', 'Tarabganj', 'Wazirganj'],
    blocksHi: ['बभनजोत', 'बेलसर', 'छपिया', 'कर्नलगंज', 'हलधरमऊ', 'इटियाथोक', 'झंझरी', 'कटरा बाज़ार', 'मनकापुर', 'मुजेहना', 'नवाबगंज', 'पंडरी कृपाल', 'परसपुर', 'रुपईडीह', 'तरबगंज', 'वज़ीरगंज'],
    rowsEn: [['Area', '4,003 sq km'], ['Division', 'Gonda is the headquarters of the Devipatan division']],
    rowsHi: [['क्षेत्रफल', '4,003 वर्ग किमी'], ['मंडल', 'गोंडा देवीपाटन मंडल का मुख्यालय है']],
    notesEn: ['Gonda city is also the headquarters of the Devipatan division. Balrampur (UP-47) was part of Gonda district until 1997 (Balrampur district website), so some older vehicles from Balrampur carry UP-43.'],
    notesHi: ['गोंडा शहर देवीपाटन मंडल का मुख्यालय भी है। बलरामपुर (UP-47) 1997 तक गोंडा ज़िले का हिस्सा था (बलरामपुर ज़िले की वेबसाइट), इसलिए बलरामपुर की कुछ पुरानी गाड़ियों पर UP-43 दिखता है।'] }),

  'UP-47': upDist({ code: 'UP-47', en: 'Balrampur', hi: 'बलरामपुर', slug: 'balrampur', blockPage: 'subdivision-blocks', aboutPage: 'history',
    tehsilsEn: ['Balrampur', 'Tulsipur', 'Utraula'], tehsilsHi: ['बलरामपुर', 'तुलसीपुर', 'उतरौला'],
    blocksEn: ['Harriya Satgharwa', 'Balrampur', 'Tulsipur', 'Gainsari', 'Pachperwa', 'Sridattganj', 'Utraula', 'Gaindas Bujurg', 'Rehra Bazar'],
    blocksHi: ['हरैया सतघरवा', 'बलरामपुर', 'तुलसीपुर', 'गैंसड़ी', 'पचपेड़वा', 'श्रीदत्तगंज', 'उतरौला', 'गैंडास बुज़ुर्ग', 'रेहरा बाज़ार'],
    rowsEn: [['Villages per tehsil', 'Balrampur 267 · Tulsipur 387 · Utraula 363'], ['District formed', '1997, from Gonda district (state order dated 25 May 1997)']],
    rowsHi: [['तहसील के हिसाब से गाँव', 'बलरामपुर 267 · तुलसीपुर 387 · उतरौला 363'], ['ज़िला बना', '1997, गोंडा ज़िले से (राज्य का आदेश 25 मई 1997)']],
    notesEn: [splitEn('Balrampur', 'a 1997 state order (dated 25 May 1997)', 'Gonda', 'UP-43', ' (its northern tehsils Balrampur, Utraula and Tulsipur)') + ' Balrampur town, the headquarters, is on the Rapti river.'],
    notesHi: [splitHi('बलरामपुर', '1997 के राज्य आदेश (25 मई 1997)', 'गोंडा', 'UP-43', ' (उत्तरी तहसीलें बलरामपुर, उतरौला और तुलसीपुर)') + ' मुख्यालय बलरामपुर शहर राप्ती नदी के किनारे है।'],
    faqEn: [oldEn('Balrampur', 'Gonda', 'UP-43')], faqHi: [oldHi('बलरामपुर', 'गोंडा', 'UP-43')] }),

  'UP-54': upDist({ code: 'UP-54', en: 'Mau', hi: 'मऊ', slug: 'mau', aboutPage: 'about-district',
    tehsilsEn: ['Mau', 'Madhuban', 'Ghosi', 'Muhammadabad Gohna'], tehsilsHi: ['मऊ', 'मधुबन', 'घोसी', 'मुहम्मदाबाद गोहना'],
    rowsEn: [['District formed', '19 November 1988'], ['Lok Sabha seat', '70-Ghosi']], rowsHi: [['ज़िला बना', '19 नवंबर 1988'], ['लोकसभा सीट', '70-घोसी']],
    notesEn: ['Mau became a separate district on 19 November 1988 (district website); before that, people here had to travel about 45 km to the old district headquarters. Each tehsil matches an assembly seat: Madhuban, Ghosi, Muhammadabad Gohna and Mau.'],
    notesHi: ['मऊ 19 नवंबर 1988 को अलग ज़िला बना (ज़िले की वेबसाइट); उससे पहले यहाँ के लोगों को लगभग 45 किमी दूर पुराने ज़िला मुख्यालय जाना पड़ता था। हर तहसील के नाम की एक विधानसभा सीट भी है: मधुबन, घोसी, मुहम्मदाबाद गोहना और मऊ।'],
    faqEn: [['When did Mau get its own code?', 'Mau became a district on 19 November 1988; a separate district gets its own code in the state list, and for Mau that is UP-54.']],
    faqHi: [['मऊ को अपना कोड कब मिला?', 'मऊ 19 नवंबर 1988 को ज़िला बना; अलग ज़िले को राज्य की सूची में अपना कोड मिलता है, और मऊ का कोड UP-54 है।']] }),

  'UP-55': upDist({ code: 'UP-55', en: 'Siddharthnagar', hi: 'सिद्धार्थनगर', slug: 'siddharthnagar', aboutPage: 'about-district',
    tehsilsEn: ['Naugarh', 'Bansi', 'Dumariyaganj', 'Itwa', 'Shohratgarh'], tehsilsHi: ['नौगढ़', 'बांसी', 'डुमरियागंज', 'इटवा', 'शोहरतगढ़'],
    blocksEn: ['Naugarh', 'Barhni', 'Shohratgarh', 'Birdpur', 'Jogia', 'Uska Bazar', 'Bansi', 'Methwal', 'Khesraha', 'Bhanwapur', 'Itwa', 'Khuniyaon', 'Dumariyaganj', 'Lotan'],
    blocksHi: ['नौगढ़', 'बढ़नी', 'शोहरतगढ़', 'बर्डपुर', 'जोगिया', 'उसका बाज़ार', 'बांसी', 'मिठवल', 'खेसरहा', 'भनवापुर', 'इटवा', 'खुनियांव', 'डुमरियागंज', 'लोटन'],
    rowsEn: [['Headquarters', 'Naugarh'], ['District formed', '29 December 1988, from the northern part of Basti district']],
    rowsHi: [['मुख्यालय', 'नौगढ़'], ['ज़िला बना', '29 दिसंबर 1988, बस्ती ज़िले के उत्तरी हिस्से से']],
    notesEn: [splitEn('Siddharthnagar', '29 December 1988', 'Basti', 'UP-51', ' (its northern part)') + ' The headquarters is Naugarh town; Piprahwa is about 22 km from it.'],
    notesHi: [splitHi('सिद्धार्थनगर', '29 दिसंबर 1988', 'बस्ती', 'UP-51', ' (उत्तरी हिस्सा)') + ' मुख्यालय नौगढ़ शहर है; पिपरहवा यहाँ से लगभग 22 किमी है।'],
    faqEn: [oldEn('Siddharthnagar', 'Basti', 'UP-51')], faqHi: [oldHi('सिद्धार्थनगर', 'बस्ती', 'UP-51')] }),

  'UP-56': upDist({ code: 'UP-56', en: 'Maharajganj', hi: 'महराजगंज', slug: 'maharajganj', aboutPage: 'about-district',
    tehsilsEn: ['Maharajganj (Sadar)', 'Pharenda', 'Nichlaul', 'Nautanwa'], tehsilsHi: ['महराजगंज (सदर)', 'फरेंदा', 'निचलौल', 'नौतनवा'],
    blocksEn: ['Brijmanganj', 'Dhani', 'Partawal', 'Paniyara', 'Lakshmipur', 'Ghughali', 'Mithaura', 'Nautanwa', 'Pharenda', 'Nichlaul', 'Sadar', 'Siswa'],
    blocksHi: ['बृजमनगंज', 'धानी', 'परतावल', 'पनियरा', 'लक्ष्मीपुर', 'घुघली', 'मिठौरा', 'नौतनवा', 'फरेंदा', 'निचलौल', 'सदर', 'सिसवा'],
    rowsEn: [['District formed', '2 October 1989, from Gorakhpur district']], rowsHi: [['ज़िला बना', '2 अक्टूबर 1989, गोरखपुर ज़िले से']],
    notesEn: [splitEn('Maharajganj', '2 October 1989', 'Gorakhpur', 'UP-53') + ' Nautanwa, Pharenda and Nichlaul are its other tehsils.'],
    notesHi: [splitHi('महराजगंज', '2 अक्टूबर 1989', 'गोरखपुर', 'UP-53') + ' नौतनवा, फरेंदा और निचलौल इसकी दूसरी तहसीलें हैं।'],
    faqEn: [oldEn('Maharajganj', 'Gorakhpur', 'UP-53')], faqHi: [oldHi('महराजगंज', 'गोरखपुर', 'UP-53')] }),

  'UP-57': upDist({ code: 'UP-57', en: 'Kushinagar', hi: 'कुशीनगर', slug: 'kushinagar', aboutPage: 'about-district',
    tehsilsEn: ['Padrauna', 'Kasia', 'Hata', 'Tamkuhi Raj', 'Kaptanganj', 'Khadda'], tehsilsHi: ['पडरौना', 'कसया', 'हाटा', 'तमकुही राज', 'कप्तानगंज', 'खड्डा'],
    blocksEn: ['Padrauna', 'Bishunpura', 'Kasia', 'Hata', 'Motichak', 'Seorahi', 'Nebua Naurangia', 'Khadda', 'Dudhahi', 'Fazil Nagar', 'Sukrauli', 'Kaptanganj', 'Ramkola', 'Tamkuhi Raj'],
    blocksHi: ['पडरौना', 'बिशुनपुरा', 'कसया', 'हाटा', 'मोतीचक', 'सेवरही', 'नेबुआ नौरंगिया', 'खड्डा', 'दुदही', 'फ़ाज़िलनगर', 'सुकरौली', 'कप्तानगंज', 'रामकोला', 'तमकुही राज'],
    rowsEn: [['District formed', '13 May 1994'], ['Area', 'about 2,873.5 sq km']], rowsHi: [['ज़िला बना', '13 मई 1994'], ['क्षेत्रफल', 'लगभग 2,873.5 वर्ग किमी']],
    notesEn: ['Kushinagar became a district on 13 May 1994 (district website). Many lists name UP-57 after Padrauna, the district\'s first tehsil, because the code belongs to the whole district: Kasia, Hata, Tamkuhi Raj, Kaptanganj and Khadda too.'],
    notesHi: ['कुशीनगर 13 मई 1994 को ज़िला बना (ज़िले की वेबसाइट)। कई सूचियों में UP-57 के आगे पडरौना लिखा होता है, पर कोड पूरे ज़िले का है: कसया, हाटा, तमकुही राज, कप्तानगंज और खड्डा भी इसी में आते हैं।'],
    faqEn: [['Is UP-57 Padrauna or Kushinagar?', 'Both: Padrauna is a tehsil (and the name many lists use), and UP-57 covers all of Kushinagar district — Padrauna, Kasia, Hata, Tamkuhi Raj, Kaptanganj and Khadda.']],
    faqHi: [['UP-57 पडरौना है या कुशीनगर?', 'दोनों: पडरौना कुशीनगर ज़िले की तहसील है (कई सूचियाँ यही नाम लिखती हैं), और UP-57 पूरे ज़िले का कोड है — पडरौना, कसया, हाटा, तमकुही राज, कप्तानगंज और खड्डा।']] }),

  'UP-60': upDist({ code: 'UP-60', en: 'Ballia', hi: 'बलिया', slug: 'ballia', aboutPage: 'about-district',
    tehsilsEn: ['Ballia (Sadar)', 'Belthara Road', 'Bansdih', 'Bairia', 'Rasra', 'Sikandarpur'], tehsilsHi: ['बलिया (सदर)', 'बेल्थरा रोड', 'बांसडीह', 'बैरिया', 'रसड़ा', 'सिकंदरपुर'],
    blocksEn: ['Bansdih', 'Belhari', 'Beruarbari', 'Chilkahar', 'Dubhad', 'Garwar', 'Hanumanganj', 'Maniyar', 'Murli Chhapra', 'Nagra', 'Navanagar', 'Pandah', 'Rasra', 'Revati', 'Siar', 'Sohaon', 'Bairia'],
    blocksHi: ['बांसडीह', 'बेलहरी', 'बेरुआरबारी', 'चिलकहर', 'दुबहड़', 'गड़वार', 'हनुमानगंज', 'मनियर', 'मुरली छपरा', 'नगरा', 'नवानगर', 'पंदह', 'रसड़ा', 'रेवती', 'सियर', 'सोहांव', 'बैरिया'],
    rowsEn: [['Nearest airports (district website)', 'Varanasi about 130 km · Patna about 140 km']], rowsHi: [['नज़दीकी हवाई अड्डे (ज़िले की वेबसाइट)', 'वाराणसी लगभग 130 किमी · पटना लगभग 140 किमी']],
    notesEn: ['Ballia district has 6 tehsils and 17 blocks (district website). Belthara Road, Rasra and Sikandarpur are tehsils of this district, so their vehicles also get UP-60.'],
    notesHi: ['बलिया ज़िले में 6 तहसीलें और 17 ब्लॉक हैं (ज़िले की वेबसाइट)। बेल्थरा रोड, रसड़ा और सिकंदरपुर इसी ज़िले की तहसीलें हैं, इसलिए वहाँ की गाड़ियों को भी UP-60 मिलता है।'] }),

  'UP-62': upDist({ code: 'UP-62', en: 'Jaunpur', hi: 'जौनपुर', slug: 'jaunpur', blockPage: 'subdivision-blocks',
    tehsilsEn: ['Jaunpur (Sadar)', 'Badlapur', 'Kerakat', 'Machhlishahr', 'Mariyahu', 'Shahganj'], tehsilsHi: ['जौनपुर (सदर)', 'बदलापुर', 'केराकत', 'मछलीशहर', 'मड़ियाहूँ', 'शाहगंज'],
    blocksEn: ['Badlapur', 'Baksha', 'Barasathi', 'Dharmapur', 'Dobhi', 'Jalalpur', 'Karanjakala', 'Kerakat', 'Khuthan', 'Machhlishahr', 'Maharajganj', 'Mariyahu', 'Muftiganj', 'Mungra Badshahpur', 'Ramnagar', 'Rampur', 'Shahganj', 'Sikrara', 'Sirkoni', 'Suithakala', 'Sujanganj'],
    blocksHi: ['बदलापुर', 'बक्शा', 'बरसठी', 'धर्मापुर', 'डोभी', 'जलालपुर', 'करंजाकला', 'केराकत', 'खुटहन', 'मछलीशहर', 'महराजगंज', 'मड़ियाहूँ', 'मुफ़्तीगंज', 'मुंगरा बादशाहपुर', 'रामनगर', 'रामपुर', 'शाहगंज', 'सिकरारा', 'सिरकोनी', 'सुइथाकला', 'सुजानगंज'],
    notesEn: ['Jaunpur has 21 blocks. Two of them share names with other districts — Maharajganj and Rampur — but these are blocks of Jaunpur (UP-62), not the Maharajganj (UP-56) or Rampur (UP-22) districts.'],
    notesHi: ['जौनपुर में 21 ब्लॉक हैं। इनमें से महराजगंज और रामपुर के नाम दूसरे ज़िलों जैसे हैं, पर ये जौनपुर (UP-62) के ब्लॉक हैं — महराजगंज ज़िला (UP-56) या रामपुर ज़िला (UP-22) नहीं।'] }),

  'UP-67': upDist({ code: 'UP-67', en: 'Chandauli', hi: 'चंदौली', slug: 'chandauli', aboutPage: 'history',
    tehsilsEn: ['Chandauli (Sadar)', 'Sakaldiha', 'Chakia', 'Pt. Deen Dayal Upadhyay Nagar (Mughalsarai)', 'Naugarh'],
    tehsilsHi: ['चंदौली (सदर)', 'सकलडीहा', 'चकिया', 'पं. दीनदयाल उपाध्याय नगर (मुग़लसराय)', 'नौगढ़'],
    blocksEn: ['Barahani', 'Chandauli', 'Niyamatabad', 'Chahaniya', 'Sakaldiha', 'Dhanapur', 'Chakia', 'Shahabganj', 'Naugarh'],
    blocksHi: ['बरहनी', 'चंदौली', 'नियामताबाद', 'चहनियां', 'सकलडीहा', 'धानापुर', 'चकिया', 'शहाबगंज', 'नौगढ़'],
    rowsEn: [['District formed', '1997, from Varanasi district']], rowsHi: [['ज़िला बना', '1997, वाराणसी ज़िले से']],
    notesEn: [splitEn('Chandauli', 'in 1997', 'Varanasi', 'UP-65') + ' Pt. Deen Dayal Upadhyay Nagar (old name Mughalsarai) is a tehsil of Chandauli, so it falls under UP-67, not UP-65.'],
    notesHi: [splitHi('चंदौली', '1997 में', 'वाराणसी', 'UP-65') + ' पं. दीनदयाल उपाध्याय नगर (पुराना नाम मुग़लसराय) चंदौली की तहसील है, इसलिए यह UP-67 में आता है, UP-65 में नहीं।'],
    faqEn: [['Is Mughalsarai UP-65 or UP-67?', 'UP-67. Pt. Deen Dayal Upadhyay Nagar (Mughalsarai) is a tehsil of Chandauli district, which was made from Varanasi district in 1997. Vehicles registered there before the split can still carry UP-65 — the number does not change.']],
    faqHi: [['मुग़लसराय UP-65 है या UP-67?', 'UP-67। पं. दीनदयाल उपाध्याय नगर (मुग़लसराय) चंदौली ज़िले की तहसील है, जो 1997 में वाराणसी से बना। बँटवारे से पहले रजिस्टर गाड़ियों पर UP-65 रह सकता है — नंबर नहीं बदलता।']] }),

  'UP-70': upDist({ code: 'UP-70', en: 'Prayagraj', hi: 'प्रयागराज', slug: 'prayagraj',
    tehsilsEn: ['Sadar', 'Karchhana', 'Koraon', 'Phulpur', 'Bara', 'Meja', 'Soraon', 'Handia'], tehsilsHi: ['सदर', 'करछना', 'कोरांव', 'फूलपुर', 'बारा', 'मेजा', 'सोरांव', 'हंडिया'],
    rowsEn: [['Blocks in each tehsil', 'Karchhana: Chaka, Karchhana, Kaundhiyara · Koraon: Koraon · Phulpur: Bahariya, Phulpur, Bahadurpur, Sahson · Bara: Jasra, Shankargarh · Meja: Uruwa, Meja, Manda · Soraon: Kaurihar, Holagarh, Mauaima, Soraon, Shringverpur Dham, Bhagwatpur · Handia: Pratappur, Saidabad, Dhanupur, Handia'], ['Villages per tehsil', 'Handia 629 · Phulpur 567 · Soraon 452 · Meja 395 · Karchhana 356 · Bara 326 · Koraon 278 · Sadar 175']],
    rowsHi: [['हर तहसील के ब्लॉक', 'करछना: चाका, करछना, कौंधियारा · कोरांव: कोरांव · फूलपुर: बहरिया, फूलपुर, बहादुरपुर, सहसों · बारा: जसरा, शंकरगढ़ · मेजा: उरुवा, मेजा, मांडा · सोरांव: कौड़िहार, होलागढ़, मऊआइमा, सोरांव, श्रृंगवेरपुर धाम, भगवतपुर · हंडिया: प्रतापपुर, सैदाबाद, धनुपुर, हंडिया'], ['तहसील के हिसाब से गाँव', 'हंडिया 629 · फूलपुर 567 · सोरांव 452 · मेजा 395 · करछना 356 · बारा 326 · कोरांव 278 · सदर 175']],
    notesEn: ['Prayagraj district has 8 tehsils (district website). Besides Sadar, Phulpur, Handia, Soraon, Meja, Bara, Karchhana and Koraon are rural tehsils of the same district and all use UP-70.'],
    notesHi: ['प्रयागराज ज़िले में 8 तहसीलें हैं (ज़िले की वेबसाइट)। सदर के अलावा फूलपुर, हंडिया, सोरांव, मेजा, बारा, करछना और कोरांव इसी ज़िले की तहसीलें हैं और सब UP-70 में आती हैं।'] }),

  'UP-72': upDist({ code: 'UP-72', en: 'Pratapgarh', hi: 'प्रतापगढ़', slug: 'pratapgarh', blockPage: 'subdivision-blocks', aboutPage: 'history',
    tehsilsEn: ['Sadar', 'Patti', 'Lalganj', 'Kunda', 'Raniganj'], tehsilsHi: ['सदर', 'पट्टी', 'लालगंज', 'कुंडा', 'रानीगंज'],
    blocksEn: ['Babaganj', 'Bihar', 'Kalakankar', 'Rampur Sangramgarh', 'Sangipur', 'Laxmanpur', 'Mandhata', 'Sandwa Chandrika', 'Aspur Deosara', 'Baba Belkhar Nath Dham', 'Mangrora', 'Shivgarh', 'Gaura', 'Sadar', 'Patti', 'Kunda', 'Lalganj'],
    blocksHi: ['बाबागंज', 'बिहार', 'कालाकांकर', 'रामपुर संग्रामगढ़', 'सांगीपुर', 'लक्ष्मणपुर', 'मान्धाता', 'संडवा चंद्रिका', 'आसपुर देवसरा', 'बाबा बेलखरनाथ धाम', 'मंगरौरा', 'शिवगढ़', 'गौरा', 'सदर', 'पट्टी', 'कुंडा', 'लालगंज'],
    rowsEn: [['Headquarters', 'Bela (Bela Pratapgarh), since the district was made in 1858']], rowsHi: [['मुख्यालय', 'बेला (बेला प्रतापगढ़), 1858 में ज़िला बनने से']],
    notesEn: ['When the district was made in 1858, its headquarters was set up at Bela, which came to be called Bela Pratapgarh (district website). This Pratapgarh is in UP; Pratapgarh in Rajasthan has an RJ code, so do not mix the two.'],
    notesHi: ['1858 में ज़िला बनने पर मुख्यालय बेला में बना, जिसे बेला प्रतापगढ़ कहा जाने लगा (ज़िले की वेबसाइट)। यह यूपी का प्रतापगढ़ है; राजस्थान के प्रतापगढ़ का कोड RJ से शुरू होता है, दोनों को न मिलाएँ।'] }),

  'UP-74': upDist({ code: 'UP-74', en: 'Kannauj', hi: 'कन्नौज', slug: 'kannauj', aboutPage: 'about-district',
    tehsilsEn: ['Kannauj', 'Chhibramau', 'Tirwa'], tehsilsHi: ['कन्नौज', 'छिबरामऊ', 'तिर्वा'],
    rowsEn: [['District formed', '18 September 1997, from Farrukhabad district']], rowsHi: [['ज़िला बना', '18 सितंबर 1997, फ़र्रुख़ाबाद ज़िले से']],
    notesEn: [splitEn('Kannauj', '18 September 1997', 'Farrukhabad', 'UP-76') + ' Chhibramau and Tirwa are its other two tehsils.'],
    notesHi: [splitHi('कन्नौज', '18 सितंबर 1997', 'फ़र्रुख़ाबाद', 'UP-76') + ' छिबरामऊ और तिर्वा इसकी दूसरी दो तहसीलें हैं।'],
    faqEn: [oldEn('Kannauj', 'Farrukhabad', 'UP-76')], faqHi: [oldHi('कन्नौज', 'फ़र्रुख़ाबाद', 'UP-76')] }),

  'UP-75': upDist({ code: 'UP-75', en: 'Etawah', hi: 'इटावा', slug: 'etawah', blockPage: 'subdivision-blocks',
    tehsilsEn: ['Etawah', 'Bharthana', 'Jaswantnagar', 'Saifai', 'Chakarnagar', 'Takha'], tehsilsHi: ['इटावा', 'भरथना', 'जसवंतनगर', 'सैफ़ई', 'चकरनगर', 'ताखा'],
    blocksEn: ['Barhpura', 'Basrehar', 'Jaswantnagar', 'Mahewa', 'Saifai', 'Chakarnagar', 'Takha', 'Bharthana'],
    blocksHi: ['बढ़पुरा', 'बसरेहर', 'जसवंतनगर', 'महेवा', 'सैफ़ई', 'चकरनगर', 'ताखा', 'भरथना'],
    notesEn: ['Saifai and Jaswantnagar are tehsils of Etawah, so they use UP-75. Auraiya (UP-79) was made from two Etawah tehsils, Auraiya and Bidhuna, on 17 September 1997 (Auraiya district website), so some older vehicles there still carry UP-75.'],
    notesHi: ['सैफ़ई और जसवंतनगर इटावा की तहसीलें हैं, इसलिए ये UP-75 में आती हैं। औरैया (UP-79) 17 सितंबर 1997 को इटावा की दो तहसीलों — औरैया और बिधूना — से बना (औरैया ज़िले की वेबसाइट), इसलिए वहाँ की कुछ पुरानी गाड़ियों पर अब भी UP-75 है।'] }),

  'UP-76': upDist({ code: 'UP-76', en: 'Farrukhabad', hi: 'फ़र्रुख़ाबाद', slug: 'farrukhabad', aboutPage: 'about-district',
    tehsilsEn: ['Sadar (Farrukhabad)', 'Kaimganj', 'Amritpur'], tehsilsHi: ['सदर (फ़र्रुख़ाबाद)', 'कायमगंज', 'अमृतपुर'],
    rowsEn: [['District at a glance', '3 tehsils · 7 blocks · 603 gram panchayats · 1,020 revenue villages · 14 police stations'], ['Headquarters', 'Fatehgarh (about 5 km from Farrukhabad town)']],
    rowsHi: [['ज़िला एक नज़र में', '3 तहसीलें · 7 ब्लॉक · 603 ग्राम पंचायतें · 1,020 राजस्व गाँव · 14 थाने'], ['मुख्यालय', 'फ़तेहगढ़ (फ़र्रुख़ाबाद शहर से लगभग 5 किमी)']],
    notesEn: ['Farrukhabad and Fatehgarh are twin towns about 5 km apart: Farrukhabad is the tehsil headquarters and Fatehgarh the district headquarters (district website). Kannauj (UP-74) was part of this district until 18 September 1997.'],
    notesHi: ['फ़र्रुख़ाबाद और फ़तेहगढ़ लगभग 5 किमी दूर जुड़वाँ शहर हैं: फ़र्रुख़ाबाद तहसील मुख्यालय है और फ़तेहगढ़ ज़िला मुख्यालय (ज़िले की वेबसाइट)। कन्नौज (UP-74) 18 सितंबर 1997 तक इसी ज़िले में था।'],
    faqEn: [['Is Fatehgarh UP-76?', 'Yes. Fatehgarh is the headquarters of Farrukhabad district, and UP-76 covers the whole district — Sadar (Farrukhabad), Kaimganj and Amritpur tehsils.']],
    faqHi: [['क्या फ़तेहगढ़ UP-76 में आता है?', 'हाँ। फ़तेहगढ़ फ़र्रुख़ाबाद ज़िले का मुख्यालय है, और UP-76 पूरे ज़िले का कोड है — सदर (फ़र्रुख़ाबाद), कायमगंज और अमृतपुर तहसीलें।']] }),

  'UP-78': upDist({ code: 'UP-78', en: 'Kanpur Nagar', hi: 'कानपुर नगर', slug: 'kanpurnagar',
    tehsilsEn: ['Kanpur Sadar', 'Bilhaur', 'Ghatampur', 'Narwal'], tehsilsHi: ['कानपुर सदर', 'बिल्हौर', 'घाटमपुर', 'नरवल'],
    rowsEn: [['Blocks in each tehsil', 'Bilhaur: Kakwan, Bilhaur, Shivrajpur, Chaubeypur · Kanpur Sadar: Kalyanpur, Vidhnu · Narwal: Sarsaul, Bhitargaon · Ghatampur: Patara, Ghatampur'], ['Revenue villages', '1,110 (Bilhaur 410 · Kanpur Sadar 253 · Ghatampur 240 · Narwal 207)']],
    rowsHi: [['हर तहसील के ब्लॉक', 'बिल्हौर: ककवन, बिल्हौर, शिवराजपुर, चौबेपुर · कानपुर सदर: कल्याणपुर, विधनू · नरवल: सरसौल, भीतरगाँव · घाटमपुर: पतारा, घाटमपुर'], ['राजस्व गाँव', '1,110 (बिल्हौर 410 · कानपुर सदर 253 · घाटमपुर 240 · नरवल 207)']],
    notesEn: ['UP-78 is Kanpur Nagar district — the city plus Bilhaur, Ghatampur and Narwal tehsils. Kanpur Dehat is a separate district with its own code, so check which district the address is in.'],
    notesHi: ['UP-78 कानपुर नगर ज़िला है — शहर के साथ बिल्हौर, घाटमपुर और नरवल तहसीलें। कानपुर देहात अलग ज़िला है और उसका अपना कोड है, इसलिए पता किस ज़िले में है, यह देख लें।'],
    faqEn: [['Are Kanpur Nagar and Kanpur Dehat the same code?', 'No. Kanpur Nagar is UP-78; Kanpur Dehat is a separate district with its own code.']],
    faqHi: [['कानपुर नगर और कानपुर देहात का कोड एक है?', 'नहीं। कानपुर नगर UP-78 है; कानपुर देहात अलग ज़िला है, उसका कोड अलग है।']] }),

  'UP-79': upDist({ code: 'UP-79', en: 'Auraiya', hi: 'औरैया', slug: 'auraiya', blockPage: 'subdivision-blocks', aboutPage: 'about-district',
    tehsilsEn: ['Auraiya', 'Bidhuna', 'Ajitmal'], tehsilsHi: ['औरैया', 'बिधूना', 'अजीतमल'],
    blocksEn: ['Ajitmal', 'Bhagyanagar', 'Sahar', 'Bidhuna', 'Achalda', 'Erwakatra', 'Auraiya'], blocksHi: ['अजीतमल', 'भाग्यनगर', 'सहार', 'बिधूना', 'अछल्दा', 'एरवाकटरा', 'औरैया'],
    rowsEn: [['District formed', '17 September 1997, from the Auraiya and Bidhuna tehsils of Etawah']], rowsHi: [['ज़िला बना', '17 सितंबर 1997, इटावा की औरैया और बिधूना तहसीलों से']],
    notesEn: [splitEn('Auraiya', '17 September 1997', 'Etawah', 'UP-75', ' (its Auraiya and Bidhuna tehsils)') + ' Ajitmal is its third tehsil.'],
    notesHi: [splitHi('औरैया', '17 सितंबर 1997', 'इटावा', 'UP-75', ' (औरैया और बिधूना तहसीलें)') + ' अजीतमल इसकी तीसरी तहसील है।'],
    faqEn: [oldEn('Auraiya', 'Etawah', 'UP-75')], faqHi: [oldHi('औरैया', 'इटावा', 'UP-75')] }),

  'UP-83': upDist({ code: 'UP-83', en: 'Firozabad', hi: 'फ़िरोज़ाबाद', slug: 'firozabad', blockPage: 'subdivision-blocks',
    tehsilsEn: ['Firozabad (Sadar)', 'Shikohabad', 'Sirsaganj', 'Jasrana', 'Tundla'], tehsilsHi: ['फ़िरोज़ाबाद (सदर)', 'शिकोहाबाद', 'सिरसागंज', 'जसराना', 'टूंडला'],
    blocksEn: ['Firozabad', 'Shikohabad', 'Tundla', 'Jasrana', 'Eka', 'Narkhi', 'Madanpur', 'Araon', 'Hathwant'], blocksHi: ['फ़िरोज़ाबाद', 'शिकोहाबाद', 'टूंडला', 'जसराना', 'एका', 'नारखी', 'मदनपुर', 'अरांव', 'हाथवंत'],
    notesEn: ['Tundla and Shikohabad are tehsils of Firozabad district, so vehicles registered there get UP-83, not Agra\'s UP-80.'],
    notesHi: ['टूंडला और शिकोहाबाद फ़िरोज़ाबाद ज़िले की तहसीलें हैं, इसलिए वहाँ रजिस्टर गाड़ियों को UP-83 मिलता है, आगरा का UP-80 नहीं।'] }),

  'UP-87': upDist({ code: 'UP-87', en: 'Kasganj', hi: 'कासगंज', slug: 'kasganj', aboutPage: 'about-district',
    tehsilsEn: ['Kasganj', 'Patiyali', 'Sahawar'], tehsilsHi: ['कासगंज', 'पटियाली', 'सहावर'],
    rowsEn: [['Blocks in each tehsil', 'Kasganj: Kasganj, Soron · Patiyali: Patiyali, Ganjdundwara, Sidhpura · Sahawar: Sahawar, Amanpur'], ['District formed', '17 April 2008, from Etah district (named Kanshiram Nagar at first)'], ['Area', '1,993.08 sq km'], ['Division', 'Aligarh']],
    rowsHi: [['हर तहसील के ब्लॉक', 'कासगंज: कासगंज, सोरों · पटियाली: पटियाली, गंजडुंडवारा, सिढ़पुरा · सहावर: सहावर, अमांपुर'], ['ज़िला बना', '17 अप्रैल 2008, एटा ज़िले से (पहले नाम कांशीराम नगर)'], ['क्षेत्रफल', '1,993.08 वर्ग किमी'], ['मंडल', 'अलीगढ़']],
    notesEn: [splitEn('Kasganj', '17 April 2008', 'Etah', 'UP-82') + ' It was first named Kanshiram Nagar, so older lists may show that name. Soron and Ganjdundwara are in this district.'],
    notesHi: [splitHi('कासगंज', '17 अप्रैल 2008', 'एटा', 'UP-82') + ' इसका पहला नाम कांशीराम नगर था, इसलिए पुरानी सूचियों में यही नाम दिख सकता है। सोरों और गंजडुंडवारा इसी ज़िले में हैं।'],
    faqEn: [oldEn('Kasganj', 'Etah', 'UP-82')], faqHi: [oldHi('कासगंज', 'एटा', 'UP-82')] }),

  'UP-90': upDist({ code: 'UP-90', en: 'Banda', hi: 'बांदा', slug: 'banda', blockPage: 'subdivision-blocks', aboutPage: 'about-district',
    tehsilsEn: ['Banda', 'Baberu', 'Atarra', 'Pailani', 'Naraini'], tehsilsHi: ['बांदा', 'बबेरू', 'अतर्रा', 'पैलानी', 'नरैनी'],
    rowsEn: [['Blocks and their tehsils', 'Badokhar Khurd (Banda) · Mahuva (Naraini) · Baberu (Baberu) · Bisanda (Baberu/Atarra) · Kamasin (Baberu) · Jaspura (Pailani) · Naraini (Naraini/Atarra) · Tindwari (Banda/Pailani)'], ['Division', 'Banda is the headquarters of the Chitrakoot Dham division (Banda, Hamirpur, Mahoba, Chitrakoot)']],
    rowsHi: [['ब्लॉक और उनकी तहसील', 'बड़ोखर ख़ुर्द (बांदा) · महुआ (नरैनी) · बबेरू (बबेरू) · बिसंडा (बबेरू/अतर्रा) · कमासिन (बबेरू) · जसपुरा (पैलानी) · नरैनी (नरैनी/अतर्रा) · तिंदवारी (बांदा/पैलानी)'], ['मंडल', 'बांदा चित्रकूट धाम मंडल का मुख्यालय है (बांदा, हमीरपुर, महोबा, चित्रकूट)']],
    notesEn: ['Chitrakoot district was made out of Banda in 1998 (district website) and has its own code (UP-96, Chitrakoot Dham), so vehicles registered there since then do not get UP-90. Banda town is also the headquarters of the Chitrakoot Dham division.'],
    notesHi: ['चित्रकूट ज़िला 1998 में बांदा से बना (ज़िले की वेबसाइट) और उसका अपना कोड (UP-96, चित्रकूट धाम) है, इसलिए उसके बाद वहाँ रजिस्टर गाड़ियों को UP-90 नहीं मिलता। बांदा शहर चित्रकूट धाम मंडल का मुख्यालय भी है।'] }),

  'UP-92': upDist({ code: 'UP-92', en: 'Jalaun', hi: 'जालौन', slug: 'jalaun',
    tehsilsEn: ['Orai', 'Jalaun', 'Kalpi', 'Konch', 'Madhogarh'], tehsilsHi: ['उरई', 'जालौन', 'कालपी', 'कोंच', 'माधौगढ़'],
    rowsEn: [['Headquarters', 'Orai (not Jalaun town)']], rowsHi: [['मुख्यालय', 'उरई (जालौन क़स्बा नहीं)']],
    notesEn: ['The district is named Jalaun, but its headquarters is Orai (district website); Jalaun town is one of its five tehsils. So an Orai vehicle carries UP-92. The district is in the Bundelkhand region.'],
    notesHi: ['ज़िले का नाम जालौन है, पर मुख्यालय उरई है (ज़िले की वेबसाइट); जालौन क़स्बा इसकी पाँच तहसीलों में से एक है। इसलिए उरई की गाड़ी पर UP-92 लगता है। यह ज़िला बुंदेलखंड क्षेत्र में है।'],
    faqEn: [['Is Orai UP-92?', 'Yes. Orai is the headquarters of Jalaun district, and UP-92 covers all five tehsils: Orai, Jalaun, Kalpi, Konch and Madhogarh.']],
    faqHi: [['क्या उरई का कोड UP-92 है?', 'हाँ। उरई जालौन ज़िले का मुख्यालय है, और UP-92 पाँचों तहसीलों का कोड है: उरई, जालौन, कालपी, कोंच और माधौगढ़।']] }),
};
