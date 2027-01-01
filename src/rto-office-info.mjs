/**
 * RTO office details for the RTO code pages that get real Search clicks (25 Dec 2026, after the 21 Dec ranking drop:
 * make these pages useful, not template pages). Only facts we could check in an official source (state transport
 * department, MoRTH, district NIC site) or, where marked, a named news report. Text is our own words.
 * If a fact could not be checked it is left out — never guess an address or a phone number.
 *
 * code → { checked, hi: { rows, notes, faq }, en: { … }, sources: [{ url, en, hi, seen }] }
 *   rows  = [label, value] lines for the office table
 *   notes = short paragraphs (practical points for a vehicle owner)
 *   faq   = 1–2 questions built only from these facts (they also go into the page's FAQPage JSON-LD)
 *   seen  = when/how we saw the source ("Dec 2026" = live page; "copy of …" = official page via web.archive.org,
 *           because the live site did not open for us)
 * Codes in scope with nothing verifiable (no block shown): GJ-39, HP-99, HR-70.
 */

const MH_SITE = 'https://transport.maharashtra.gov.in/1184/Regional-Offices';
const MH_PDF = 'https://transport.maharashtra.gov.in/Site/Upload/Pdf/office_address2026.pdf';
const RJ_LIST = 'https://transport.rajasthan.gov.in/content/transportportal/en/transport/contactus/telephoneNo1.html';
const UP_CODES = 'https://uptransport.upsdc.gov.in/en-us/RTO-Code';
const UP_LKO = 'https://uptransport.upsdc.gov.in/en-us/RTO-LUCKNOW';
const TG_DIR = 'https://www.transport.telangana.gov.in/html/aboutus-contactdirectory-district-offices.html';
const TG_GAZ = 'https://morth.gov.in/sites/default/files/notifications_document/8-SO%201306(E)%2012%20March%202024%20TG%20registration%20mark%20Telangana.pdf';

const src = {
  mhSite: { url: MH_SITE, en: 'Maharashtra Motor Vehicles Department — regional offices', hi: 'महाराष्ट्र परिवहन विभाग — क्षेत्रीय कार्यालयों की सूची', seen: 'Dec 2026' },
  mhPdf: { url: MH_PDF, en: 'Maharashtra Motor Vehicles Department — office addresses 2026 (PDF)', hi: 'महाराष्ट्र परिवहन विभाग — कार्यालयों के पते 2026 (PDF)', seen: 'Dec 2026' },
  rjList: { url: RJ_LIST, en: 'Rajasthan Transport Department — contact list', hi: 'राजस्थान परिवहन विभाग — संपर्क सूची', seen: 'copy of May 2026' },
  upCodes: { url: UP_CODES, en: 'UP Transport Department — RTO code list', hi: 'यूपी परिवहन विभाग — RTO कोड सूची', seen: 'copy of Oct 2020' },
  upLko: { url: UP_LKO, en: 'UP Transport Department — RTO Lucknow region offices', hi: 'यूपी परिवहन विभाग — RTO लखनऊ संभाग के कार्यालय', seen: 'copy of Sep 2020' },
  tgDir: { url: TG_DIR, en: 'Telangana Transport Department — district offices directory', hi: 'तेलंगाना परिवहन विभाग — ज़िला कार्यालयों की सूची', seen: 'Dec 2026' },
  tgGaz: { url: TG_GAZ, en: 'MoRTH notification S.O. 1306(E), 12 March 2024 (TS → TG)', hi: 'सड़क परिवहन मंत्रालय की अधिसूचना S.O. 1306(E), 12 मार्च 2024 (TS → TG)', seen: 'Dec 2026' },
};
const district = (url, en, hi) => ({ url, en, hi, seen: 'Dec 2026' });

// Rajasthan: the department's list names these offices; addresses are not in it, so we show phone + office email only
const RJ_JAIPUR = {
  en: {
    rows: [
      ['RTO Jaipur-I', 'Office phone 0141-2708318 · rto.jaipur.tport@rajasthan.gov.in'],
      ['Jaipur-I offices', 'Jhalana (licence, non-transport vehicles, enforcement; phone 0141-2709477) and Jagatpura (licence, passenger vehicles; artojaipur.tport@rajasthan.gov.in)'],
      ['RTO Jaipur-II', 'Office phone 0141-2957271 · rto.jaipur2@rajasthan.gov.in'],
      ['Other offices in the Jaipur area', 'District transport offices (DTO) at Chomu, Dudu, Kotputli and Shahpura'],
    ],
    notes: ['Jaipur city is split between two regional transport offices, RTO Jaipur-I and RTO Jaipur-II. Your RC shows which office registered the vehicle; for work on an old vehicle (transfer, NOC, duplicate RC) go to that same office, or start the request online on parivahan.gov.in first.'],
  },
  hi: {
    rows: [
      ['RTO जयपुर-प्रथम', 'ऑफ़िस फ़ोन 0141-2708318 · rto.jaipur.tport@rajasthan.gov.in'],
      ['जयपुर-प्रथम के ऑफ़िस', 'झालाना (लाइसेंस, निजी वाहन, प्रवर्तन; फ़ोन 0141-2709477) और जगतपुरा (लाइसेंस, यात्री वाहन; artojaipur.tport@rajasthan.gov.in)'],
      ['RTO जयपुर-द्वितीय', 'ऑफ़िस फ़ोन 0141-2957271 · rto.jaipur2@rajasthan.gov.in'],
      ['जयपुर इलाक़े के दूसरे ऑफ़िस', 'चौमूं, दूदू, कोटपूतली और शाहपुरा में ज़िला परिवहन कार्यालय (DTO)'],
    ],
    notes: ['जयपुर शहर का काम दो क्षेत्रीय परिवहन कार्यालयों में बँटा है — RTO जयपुर-प्रथम और RTO जयपुर-द्वितीय। आपकी गाड़ी किस ऑफ़िस में रजिस्टर हुई, यह RC पर लिखा होता है। पुरानी गाड़ी का काम (ट्रांसफ़र, NOC, डुप्लीकेट RC) उसी ऑफ़िस में होता है; पहले parivahan.gov.in पर ऑनलाइन आवेदन शुरू कर लें।'],
  },
};
const rjJaipur = (code, extra = {}) => ({
  checked: 'Dec 2026',
  en: {
    rows: RJ_JAIPUR.en.rows, notes: [...RJ_JAIPUR.en.notes, ...(extra.enNotes || [])],
    faq: [[`What is the phone number of the Jaipur RTO for ${code}?`, `As per the Rajasthan transport department's contact list, RTO Jaipur-I can be reached on 0141-2708318 (rto.jaipur.tport@rajasthan.gov.in) and RTO Jaipur-II on 0141-2957271 (rto.jaipur2@rajasthan.gov.in). Jaipur-I also has offices at Jhalana and Jagatpura.`]],
  },
  hi: {
    rows: RJ_JAIPUR.hi.rows, notes: [...RJ_JAIPUR.hi.notes, ...(extra.hiNotes || [])],
    faq: [[`${code} वाले जयपुर RTO का फ़ोन नंबर क्या है?`, `राजस्थान परिवहन विभाग की संपर्क सूची के अनुसार RTO जयपुर-प्रथम का फ़ोन 0141-2708318 (rto.jaipur.tport@rajasthan.gov.in) और RTO जयपुर-द्वितीय का 0141-2957271 (rto.jaipur2@rajasthan.gov.in) है। जयपुर-प्रथम के ऑफ़िस झालाना और जगतपुरा में भी हैं।`]],
  },
  sources: [src.rjList, ...(extra.sources || [])],
});

// UP: the department's code list ties each code to a district; tehsils come from the district's own NIC website
const upDistrict = ({ code, en, hi, kindEn, kindHi, regionEn = '', regionHi = '', tehsilsEn, tehsilsHi, site, extraRowsEn = [], extraRowsHi = [], notesEn = [], notesHi = [], sources = [] }) => ({
  checked: 'Dec 2026',
  en: {
    rows: [['Office type', kindEn], ...(regionEn ? [['Regional office above it', regionEn]] : []), [`Tehsils of ${en} district`, tehsilsEn], ...extraRowsEn],
    notes: [`The UP transport department's code list gives ${code} to ${en} district, so vehicles registered anywhere in the district (all ${tehsilsEn.split(',').length} tehsils) get this code.`, ...notesEn],
    faq: [[`Which areas come under ${code}?`, `${code} is the code of ${en} district in the UP transport department's list. The district has these tehsils: ${tehsilsEn}. Office type: ${kindEn}${regionEn ? `; the regional office above it is ${regionEn}` : ''}.`]],
  },
  hi: {
    rows: [['ऑफ़िस का प्रकार', kindHi], ...(regionHi ? [['ऊपर का संभागीय ऑफ़िस', regionHi]] : []), [`${hi} ज़िले की तहसीलें`, tehsilsHi], ...extraRowsHi],
    notes: [`यूपी परिवहन विभाग की कोड सूची में ${code} ${hi} ज़िले का कोड है, यानी ज़िले की सभी ${tehsilsHi.split(',').length} तहसीलों में रजिस्टर होने वाली गाड़ियों को यही कोड मिलता है।`, ...notesHi],
    faq: [[`${code} में कौन-कौन से इलाक़े आते हैं?`, `यूपी परिवहन विभाग की सूची में ${code} ${hi} ज़िले का कोड है। ज़िले की तहसीलें: ${tehsilsHi}। ऑफ़िस का प्रकार: ${kindHi}${regionHi ? `; इसके ऊपर का संभागीय ऑफ़िस ${regionHi} है` : ''}।`]],
  },
  sources: [src.upCodes, ...sources, district(site, `${en} district website — tehsils`, `${hi} ज़िले की वेबसाइट — तहसीलें`)],
});

export const RTO_OFFICE = {
  'MH-61': {
    checked: 'Dec 2026',
    en: {
      rows: [
        ['Office', 'Regional Transport Office (RTO) Pune — the same office that issued MH-12'],
        ['Address 1', 'Dr. Ambedkar Road, near Sangam Bridge, Pune 411001'],
        ['Address 2', 'S. No. 120/A-2, Alandi Road, Yerawada, Pune 411006 (the department lists this one for vehicle conversion / alteration work)'],
        ['Phone', '020-26058080, 020-26058282, 020-26058555'],
        ['Email', 'rto.12-mh@gov.in'],
        ['Other codes in Pune district', 'MH-14 Pimpri-Chinchwad (Sub-RTO, Moshi, 020-27492828) · MH-42 Baramati (Sub-RTO, Bhigwan Road, 02112-243111)'],
      ],
      notes: [
        'MH-61 is not a new office. Pune RTO ran out of MH-12 numbers (all number series were used up) and started giving MH-61 numbers to new vehicles from the end of August / early September 2026. The state transport commissioner called it a temporary step until a new format that keeps the MH-12 identity is approved. Old MH-12 vehicles keep their numbers.',
        'So for an MH-61 vehicle you go to the same Pune RTO as for MH-12. Pimpri-Chinchwad and Baramati have their own offices and codes.',
      ],
      faq: [
        ['What is the address of the MH-61 RTO office?', 'MH-61 numbers are issued by Pune RTO. As per the Maharashtra transport department, it works from Dr. Ambedkar Road near Sangam Bridge, Pune 411001, and from S. No. 120/A-2, Alandi Road, Yerawada, Pune 411006. Phone: 020-26058080 / 26058282 / 26058555; email rto.12-mh@gov.in.'],
        ['Why do Pune vehicles now get MH-61 instead of MH-12?', 'All MH-12 number series were used up, so from the end of August / early September 2026 Pune RTO gives MH-61 to new vehicles. The transport commissioner said it is temporary; vehicles that already have MH-12 numbers do not change.'],
      ],
    },
    hi: {
      rows: [
        ['ऑफ़िस', 'प्रादेशिक परिवहन कार्यालय (RTO) पुणे — वही ऑफ़िस जो MH-12 नंबर देता था'],
        ['पता 1', 'डॉ. आंबेडकर रोड, संगम पुल के पास, पुणे 411001'],
        ['पता 2', 'स. नं. 120/ए-2, आळंदी रोड, येरवडा, पुणे 411006 (विभाग इसे गाड़ी में बदलाव / रूपांतरण के काम के लिए बताता है)'],
        ['फ़ोन', '020-26058080, 020-26058282, 020-26058555'],
        ['ईमेल', 'rto.12-mh@gov.in'],
        ['पुणे ज़िले के दूसरे कोड', 'MH-14 पिंपरी-चिंचवड (उप-RTO, मोशी, 020-27492828) · MH-42 बारामती (उप-RTO, भिगवण रोड, 02112-243111)'],
      ],
      notes: [
        'MH-61 कोई नया ऑफ़िस नहीं है। पुणे RTO में MH-12 की सारी नंबर सीरीज़ भर गईं, इसलिए अगस्त 2026 के आख़िर / सितंबर की शुरुआत से नई गाड़ियों को MH-61 नंबर मिलने लगे। राज्य के परिवहन आयुक्त ने इसे अस्थायी इंतज़ाम बताया है, जब तक MH-12 की पहचान वाला नया फ़ॉर्मेट मंज़ूर न हो जाए। पुरानी MH-12 गाड़ियों के नंबर नहीं बदलते।',
        'यानी MH-61 गाड़ी के काम के लिए वही पुणे RTO जाना है जो MH-12 के लिए था। पिंपरी-चिंचवड और बारामती के अपने अलग ऑफ़िस और कोड हैं।',
      ],
      faq: [
        ['MH-61 RTO ऑफ़िस का पता क्या है?', 'MH-61 नंबर पुणे RTO देता है। महाराष्ट्र परिवहन विभाग के अनुसार इसके ऑफ़िस डॉ. आंबेडकर रोड, संगम पुल के पास, पुणे 411001 और स. नं. 120/ए-2, आळंदी रोड, येरवडा, पुणे 411006 पर हैं। फ़ोन: 020-26058080 / 26058282 / 26058555; ईमेल rto.12-mh@gov.in।'],
        ['पुणे की गाड़ियों को अब MH-12 की जगह MH-61 क्यों मिल रहा है?', 'MH-12 की सारी नंबर सीरीज़ भर गईं, इसलिए अगस्त 2026 के आख़िर / सितंबर की शुरुआत से पुणे RTO नई गाड़ियों को MH-61 देता है। परिवहन आयुक्त के मुताबिक़ यह अस्थायी है; जिनके पास पहले से MH-12 नंबर है, उनका नंबर नहीं बदलता।'],
      ],
    },
    sources: [src.mhSite, src.mhPdf, { url: 'https://theprint.in/india/from-mh-12-to-mh-61-pune-vehicles-to-get-new-registration-code-as-old-series-runs-out/3028451/', en: 'ThePrint (PTI), 29 Aug 2026 — MH-12 to MH-61', hi: 'ThePrint (PTI), 29 अगस्त 2026 — MH-12 से MH-61', seen: 'Dec 2026' }],
  },

  'MH-57': {
    checked: 'Dec 2026',
    en: {
      rows: [
        ['Office', 'Sub-Regional Transport Office (Sub-RTO) Vaijapur'],
        ['Address', 'Gat No. 76, first floor, BSNL building, Taluka Vaijapur, Chhatrapati Sambhajinagar district 423701'],
        ['Phone', '02436-225757'],
        ['Email', 'dyrto.57-mh@gov.in'],
        ['Regional office (RTO)', 'Chhatrapati Sambhajinagar, MH-20 — Railway Station Road, 431005, phone 0240-2331135, rto.20-mh@gov.in'],
      ],
      notes: ['Vaijapur is a sub-RTO, so it is listed together with the regional office at Chhatrapati Sambhajinagar (MH-20). For work the sub-RTO does not handle, that regional office is the next stop.'],
      faq: [['What is the address of the MH-57 Vaijapur RTO office?', 'As per the Maharashtra transport department\'s 2026 office list, Sub-RTO Vaijapur is at Gat No. 76, first floor, BSNL building, Taluka Vaijapur 423701. Phone 02436-225757, email dyrto.57-mh@gov.in.']],
    },
    hi: {
      rows: [
        ['ऑफ़िस', 'उप-प्रादेशिक परिवहन कार्यालय (उप-RTO) वैजापुर'],
        ['पता', 'गट नं. 76, पहली मंज़िल, BSNL इमारत, तालुका वैजापुर, ज़िला छत्रपति संभाजीनगर 423701'],
        ['फ़ोन', '02436-225757'],
        ['ईमेल', 'dyrto.57-mh@gov.in'],
        ['क्षेत्रीय ऑफ़िस (RTO)', 'छत्रपति संभाजीनगर, MH-20 — रेलवे स्टेशन रोड, 431005, फ़ोन 0240-2331135, rto.20-mh@gov.in'],
      ],
      notes: ['वैजापुर एक उप-RTO है, इसलिए विभाग की सूची में यह छत्रपति संभाजीनगर (MH-20) के क्षेत्रीय ऑफ़िस के साथ दिखता है। जो काम उप-RTO में न हो, उसके लिए अगला ऑफ़िस वही क्षेत्रीय ऑफ़िस है।'],
      faq: [['MH-57 वैजापुर RTO ऑफ़िस का पता क्या है?', 'महाराष्ट्र परिवहन विभाग की 2026 की सूची के अनुसार उप-RTO वैजापुर गट नं. 76, पहली मंज़िल, BSNL इमारत, तालुका वैजापुर 423701 में है। फ़ोन 02436-225757, ईमेल dyrto.57-mh@gov.in।']],
    },
    sources: [src.mhPdf, src.mhSite],
  },

  'KL-22': {
    checked: 'Dec 2026',
    en: {
      rows: [
        ['Office', 'Sub-RTO Kazhakkoottam, headed by a Joint RTO'],
        ['Address', '2TC 3/1885/4, Vengal, Kattaikonam P.O., Thiruvananthapuram 695584'],
        ['Phone', '0471-2411400 · general enquiry 9188917322'],
        ['Email', 'kl22.mvd@kerala.gov.in'],
        ['Main RTO of the district', 'KL-01 Thiruvananthapuram — 5th floor, KSRTC Terminal, Thampanoor 695023, phone 0471-2339223'],
        ['Other codes in the district', 'KL-16 Attingal (RTO) · KL-19 Parassala · KL-20 Neyyattinkara · KL-21 Nedumangad · KL-74 Kattakada (sub-RTOs)'],
      ],
      notes: ['Note the address: the Kerala MVD directory places the KL-22 office at Vengal, Kattaikonam (PIN 695584), not at Kazhakkoottam junction. Check before you travel, because some older listings on other websites still show a different address.'],
      faq: [['What is the address of the KL-22 Kazhakkoottam RTO office?', 'As per the Kerala Motor Vehicles Department directory, Sub-RTO Kazhakkoottam (KL-22) is at 2TC 3/1885/4, Vengal, Kattaikonam P.O., Thiruvananthapuram 695584. Phone 0471-2411400, general enquiry 9188917322, email kl22.mvd@kerala.gov.in.']],
    },
    hi: {
      rows: [
        ['ऑफ़िस', 'सब-RTO कझकूट्टम (प्रमुख: जॉइंट RTO)'],
        ['पता', '2TC 3/1885/4, वेंगल, कट्टाइकोणम P.O., तिरुवनंतपुरम 695584'],
        ['फ़ोन', '0471-2411400 · पूछताछ 9188917322'],
        ['ईमेल', 'kl22.mvd@kerala.gov.in'],
        ['ज़िले का मुख्य RTO', 'KL-01 तिरुवनंतपुरम — 5वीं मंज़िल, KSRTC टर्मिनल, तंपानूर 695023, फ़ोन 0471-2339223'],
        ['ज़िले के दूसरे कोड', 'KL-16 अट्टिंगल (RTO) · KL-19 पारस्साला · KL-20 नेय्याट्टिनकरा · KL-21 नेडुमंगाड · KL-74 कट्टाकडा (सब-RTO)'],
      ],
      notes: ['पता ध्यान से देखें: केरल मोटर वाहन विभाग की सूची में KL-22 का ऑफ़िस वेंगल, कट्टाइकोणम (PIN 695584) में है, कझकूट्टम जंक्शन पर नहीं। जाने से पहले एक बार फ़ोन कर लें, क्योंकि दूसरी वेबसाइटों की कुछ पुरानी सूचियों में अब भी अलग पता लिखा है।'],
      faq: [['KL-22 कझकूट्टम RTO ऑफ़िस का पता क्या है?', 'केरल मोटर वाहन विभाग की सूची के अनुसार सब-RTO कझकूट्टम (KL-22) 2TC 3/1885/4, वेंगल, कट्टाइकोणम P.O., तिरुवनंतपुरम 695584 में है। फ़ोन 0471-2411400, पूछताछ 9188917322, ईमेल kl22.mvd@kerala.gov.in।']],
    },
    sources: [{ url: 'https://mvd.kerala.gov.in/en/directory', en: 'Kerala Motor Vehicles Department — office directory', hi: 'केरल मोटर वाहन विभाग — कार्यालयों की सूची', seen: 'copy of Jul 2025' }],
  },

  'TG-08': {
    checked: 'Dec 2026',
    en: {
      rows: [
        ['District office', 'DTO Medchal — phone 040-27230388 · dto-mdl-td@telangana.gov.in'],
        ['RTA Uppal', 'Phone 040-27502750 · rto-uppal-td@telangana.gov.in'],
        ['Unit office Kukatpally', 'Phone 040-29390133 (run by a Motor Vehicle Inspector)'],
      ],
      notes: [
        'Medchal-Malkajgiri district has three transport offices in the Telangana directory: the DTO office, the RTA office at Uppal and a smaller unit office at Kukatpally. Call first and ask which one handles your area.',
        'Telangana vehicles registered before March 2024 carry TS-08; the code changed from TS to TG by a central notification of 12 March 2024. Old TS-08 numbers stay valid and are not changed.',
      ],
      faq: [
        ['What is the phone number of the TG-08 RTO office?', 'As per the Telangana transport department directory, DTO Medchal can be reached on 040-27230388 (dto-mdl-td@telangana.gov.in), RTA Uppal on 040-27502750 (rto-uppal-td@telangana.gov.in) and the Kukatpally unit office on 040-29390133.'],
        ['Is TS-08 the same as TG-08?', 'Yes. The Ministry of Road Transport changed Telangana\'s mark from TS to TG on 12 March 2024. New vehicles get TG-08; vehicles that already had TS-08 keep it.'],
      ],
    },
    hi: {
      rows: [
        ['ज़िला ऑफ़िस', 'DTO मेडचल — फ़ोन 040-27230388 · dto-mdl-td@telangana.gov.in'],
        ['RTA उप्पल', 'फ़ोन 040-27502750 · rto-uppal-td@telangana.gov.in'],
        ['यूनिट ऑफ़िस कूकटपल्ली', 'फ़ोन 040-29390133 (मोटर वाहन निरीक्षक का ऑफ़िस)'],
      ],
      notes: [
        'तेलंगाना की सूची में मेडचल-मलकाजगिरी ज़िले के तीन परिवहन ऑफ़िस हैं: DTO ऑफ़िस, उप्पल का RTA ऑफ़िस और कूकटपल्ली का छोटा यूनिट ऑफ़िस। जाने से पहले फ़ोन करके पूछ लें कि आपका इलाक़ा किस ऑफ़िस में आता है।',
        'मार्च 2024 से पहले रजिस्टर हुई तेलंगाना की गाड़ियों पर TS-08 लिखा है; केंद्र की 12 मार्च 2024 की अधिसूचना से कोड TS से TG हुआ। पुराने TS-08 नंबर चलते रहेंगे, बदलने की ज़रूरत नहीं।',
      ],
      faq: [
        ['TG-08 RTO ऑफ़िस का फ़ोन नंबर क्या है?', 'तेलंगाना परिवहन विभाग की सूची के अनुसार DTO मेडचल का फ़ोन 040-27230388 (dto-mdl-td@telangana.gov.in), RTA उप्पल का 040-27502750 (rto-uppal-td@telangana.gov.in) और कूकटपल्ली यूनिट ऑफ़िस का 040-29390133 है।'],
        ['क्या TS-08 और TG-08 एक ही हैं?', 'हाँ। सड़क परिवहन मंत्रालय ने 12 मार्च 2024 को तेलंगाना का निशान TS से बदलकर TG किया। नई गाड़ियों को TG-08 मिलता है; जिनके पास TS-08 है, उनका नंबर वही रहता है।'],
      ],
    },
    sources: [src.tgDir, src.tgGaz],
  },

  'AP-28': {
    checked: 'Dec 2026',
    en: {
      rows: [
        ['Code status', 'Old code from undivided Andhra Pradesh; no new AP-28 numbers are given'],
        ['District office today', 'DTO Rangareddy — phone 040-24019355 · dto-rr-td@telangana.gov.in'],
        ['RTA Ibrahimpatnam', 'Phone 040-29301382 · rto-ibpm-td@telangana.gov.in'],
        ['Unit office', 'Shadnagar (run by a Motor Vehicle Inspector)'],
      ],
      notes: ['An AP-28 vehicle is still valid on the road; the number does not have to be changed just because Telangana now uses TG. For RC work (transfer, address change, NOC) go to the Rangareddy transport office that now holds the record. In our list the same Attapur office carries TG-07 for new vehicles.'],
      faq: [['Where do I go for an AP-28 vehicle now?', 'AP-28 was the Rangareddy (Attapur) code before Telangana was formed. As per the Telangana transport department directory, the district office today is DTO Rangareddy (040-24019355, dto-rr-td@telangana.gov.in), with an RTA office at Ibrahimpatnam (040-29301382) and a unit office at Shadnagar.']],
    },
    hi: {
      rows: [
        ['कोड की स्थिति', 'संयुक्त आंध्र प्रदेश के समय का पुराना कोड; अब नए AP-28 नंबर नहीं मिलते'],
        ['आज का ज़िला ऑफ़िस', 'DTO रंगारेड्डी — फ़ोन 040-24019355 · dto-rr-td@telangana.gov.in'],
        ['RTA इब्राहिमपट्टनम', 'फ़ोन 040-29301382 · rto-ibpm-td@telangana.gov.in'],
        ['यूनिट ऑफ़िस', 'शादनगर (मोटर वाहन निरीक्षक का ऑफ़िस)'],
      ],
      notes: ['AP-28 नंबर वाली गाड़ी आज भी पूरी तरह वैध है; तेलंगाना में TG आने से नंबर बदलवाना ज़रूरी नहीं। RC के काम (ट्रांसफ़र, पता बदलना, NOC) के लिए रंगारेड्डी के उस परिवहन ऑफ़िस जाएँ जहाँ अब रिकॉर्ड है। हमारी सूची में अत्तापुर का यही ऑफ़िस नई गाड़ियों के लिए TG-07 देता है।'],
      faq: [['AP-28 गाड़ी के काम के लिए अब कहाँ जाएँ?', 'AP-28 तेलंगाना बनने से पहले रंगारेड्डी (अत्तापुर) का कोड था। तेलंगाना परिवहन विभाग की सूची के अनुसार आज ज़िले का ऑफ़िस DTO रंगारेड्डी है (040-24019355, dto-rr-td@telangana.gov.in); इसके अलावा इब्राहिमपट्टनम में RTA ऑफ़िस (040-29301382) और शादनगर में यूनिट ऑफ़िस है।']],
    },
    sources: [src.tgDir],
  },

  'RJ-14': rjJaipur('RJ-14'),
  'RJ-45': rjJaipur('RJ-45'),
  'RJ-60': rjJaipur('RJ-60', {
    enNotes: ['A Jaipur news report of May 2023 said RJ-60 numbers would be given at RTO Jaipur-I because the RJ-14 and RJ-45 series were running out.'],
    hiNotes: ['मई 2023 की एक जयपुर ख़बर के अनुसार RJ-14 और RJ-45 की सीरीज़ ख़त्म होने पर RJ-60 नंबर RTO जयपुर-प्रथम में दिए जाने थे।'],
    sources: [{ url: 'https://www.jaipurstuff.com/jaipur-launches-new-rj-60-series-for-vehicle-registration-as-rj-45-series-is-over', en: 'JaipurStuff news, 26 May 2023 — RJ-60 series', hi: 'JaipurStuff ख़बर, 26 मई 2023 — RJ-60 सीरीज़', seen: 'Dec 2026' }],
  }),

  'RJ-32': {
    checked: 'Dec 2026',
    en: {
      rows: [['Office', 'District Transport Office (DTO) Kotputli'], ['Comes under', 'RTO Jaipur-II'], ['Office phone', '01421-249256'], ['Email', 'dto.kotputli.tport@rajasthan.gov.in']],
      notes: ['Kotputli is a DTO office, one level below an RTO. In the Rajasthan transport department\'s list it sits under RTO Jaipur-II (0141-2957271).'],
      faq: [['What is the phone number of the RJ-32 Kotputli DTO office?', 'As per the Rajasthan transport department\'s contact list, DTO Kotputli\'s office phone is 01421-249256 and its email is dto.kotputli.tport@rajasthan.gov.in. It comes under RTO Jaipur-II.']],
    },
    hi: {
      rows: [['ऑफ़िस', 'ज़िला परिवहन कार्यालय (DTO) कोटपूतली'], ['किसके अंतर्गत', 'RTO जयपुर-द्वितीय'], ['ऑफ़िस फ़ोन', '01421-249256'], ['ईमेल', 'dto.kotputli.tport@rajasthan.gov.in']],
      notes: ['कोटपूतली DTO ऑफ़िस है, जो RTO से एक स्तर नीचे होता है। राजस्थान परिवहन विभाग की सूची में यह RTO जयपुर-द्वितीय (0141-2957271) के अंतर्गत है।'],
      faq: [['RJ-32 कोटपूतली DTO ऑफ़िस का फ़ोन नंबर क्या है?', 'राजस्थान परिवहन विभाग की संपर्क सूची के अनुसार DTO कोटपूतली का ऑफ़िस फ़ोन 01421-249256 और ईमेल dto.kotputli.tport@rajasthan.gov.in है। यह RTO जयपुर-द्वितीय के अंतर्गत आता है।']],
    },
    sources: [src.rjList],
  },

  'RJ-40': {
    checked: 'Dec 2026',
    en: {
      rows: [['Office', 'District Transport Office (DTO) Bhiwadi'], ['Comes under', 'RTO Alwar (office phone 0144-2731335, rto.alwar.tport@rajasthan.gov.in)'], ['Office phone', '01493-230047'], ['Email', 'dto.bhiwadi.tport@rajasthan.gov.in']],
      notes: ['Bhiwadi is a DTO office; in the Rajasthan transport department\'s list it comes under RTO Alwar, the regional office for this area.'],
      faq: [['What is the phone number of the RJ-40 Bhiwadi DTO office?', 'As per the Rajasthan transport department\'s contact list, DTO Bhiwadi\'s office phone is 01493-230047 and its email is dto.bhiwadi.tport@rajasthan.gov.in. It comes under RTO Alwar (0144-2731335).']],
    },
    hi: {
      rows: [['ऑफ़िस', 'ज़िला परिवहन कार्यालय (DTO) भिवाड़ी'], ['किसके अंतर्गत', 'RTO अलवर (ऑफ़िस फ़ोन 0144-2731335, rto.alwar.tport@rajasthan.gov.in)'], ['ऑफ़िस फ़ोन', '01493-230047'], ['ईमेल', 'dto.bhiwadi.tport@rajasthan.gov.in']],
      notes: ['भिवाड़ी DTO ऑफ़िस है; राजस्थान परिवहन विभाग की सूची में यह RTO अलवर के अंतर्गत है, जो इस इलाक़े का क्षेत्रीय ऑफ़िस है।'],
      faq: [['RJ-40 भिवाड़ी DTO ऑफ़िस का फ़ोन नंबर क्या है?', 'राजस्थान परिवहन विभाग की संपर्क सूची के अनुसार DTO भिवाड़ी का ऑफ़िस फ़ोन 01493-230047 और ईमेल dto.bhiwadi.tport@rajasthan.gov.in है। यह RTO अलवर (0144-2731335) के अंतर्गत आता है।']],
    },
    sources: [src.rjList],
  },

  'RJ-20': {
    checked: 'Dec 2026',
    en: {
      rows: [['Office', 'Regional Transport Office (RTO) Kota'], ['Office phone', '0744-2363316'], ['Email', 'rto.kota.tport@rajasthan.gov.in'], ['DTO offices under RTO Kota', 'Baran (07453-230105), Bundi (0747-2443420), Jhalawar (07432-232307) and Ramganjmandi']],
      notes: ['Kota is a full regional office: besides the city it oversees the DTO offices of Baran, Bundi, Jhalawar and Ramganjmandi.'],
      faq: [['What is the phone number of the RJ-20 Kota RTO office?', 'As per the Rajasthan transport department\'s contact list, RTO Kota\'s office phone is 0744-2363316 and its email is rto.kota.tport@rajasthan.gov.in.']],
    },
    hi: {
      rows: [['ऑफ़िस', 'प्रादेशिक परिवहन कार्यालय (RTO) कोटा'], ['ऑफ़िस फ़ोन', '0744-2363316'], ['ईमेल', 'rto.kota.tport@rajasthan.gov.in'], ['RTO कोटा के अंतर्गत DTO', 'बारां (07453-230105), बूंदी (0747-2443420), झालावाड़ (07432-232307) और रामगंजमंडी']],
      notes: ['कोटा पूरा क्षेत्रीय ऑफ़िस है: शहर के अलावा यह बारां, बूंदी, झालावाड़ और रामगंजमंडी के DTO ऑफ़िस भी देखता है।'],
      faq: [['RJ-20 कोटा RTO ऑफ़िस का फ़ोन नंबर क्या है?', 'राजस्थान परिवहन विभाग की संपर्क सूची के अनुसार RTO कोटा का ऑफ़िस फ़ोन 0744-2363316 और ईमेल rto.kota.tport@rajasthan.gov.in है।']],
    },
    sources: [src.rjList],
  },

  'RJ-58': {
    checked: 'Dec 2026',
    en: {
      rows: [['Code given', 'July 2022, by the Rajasthan transport department'], ['For', 'All vehicles registered at the Salumbar office'], ['Along with', 'RJ-27, the Udaipur code, which continues']],
      notes: ['RJ-58 came in July 2022 as an extra series for Salumbar, which was then part of Udaipur district; RJ-27 continued for Udaipur. So an older Salumbar vehicle may still carry RJ-27. We could not find the Salumbar office address or phone in an official list, so check with the office before you go.'],
      faq: [['Since when does Salumbar have the RJ-58 code?', 'As per a July 2022 report, the Rajasthan transport department gave RJ-58 to vehicles registered at Salumbar (then in Udaipur district), in addition to Udaipur\'s RJ-27.']],
    },
    hi: {
      rows: [['कोड कब मिला', 'जुलाई 2022, राजस्थान परिवहन विभाग से'], ['किसके लिए', 'सलूंबर ऑफ़िस में रजिस्टर होने वाली सभी गाड़ियाँ'], ['साथ में', 'उदयपुर का कोड RJ-27, जो चलता रहा']],
      notes: ['RJ-58 जुलाई 2022 में सलूंबर के लिए अलग सीरीज़ के तौर पर आया; तब सलूंबर उदयपुर ज़िले का हिस्सा था और उदयपुर का RJ-27 चलता रहा। इसलिए सलूंबर की पुरानी गाड़ी पर RJ-27 भी हो सकता है। सलूंबर ऑफ़िस का पता या फ़ोन हमें किसी सरकारी सूची में नहीं मिला, इसलिए जाने से पहले ऑफ़िस से पूछ लें।'],
      faq: [['सलूंबर को RJ-58 कोड कब से मिला?', 'जुलाई 2022 की एक ख़बर के अनुसार राजस्थान परिवहन विभाग ने सलूंबर (तब उदयपुर ज़िले में) में रजिस्टर होने वाली गाड़ियों के लिए RJ-58 दिया, उदयपुर के RJ-27 के साथ।']],
    },
    sources: [{ url: 'https://udaipurtimes.com/administration/RJ-58-Salumber/cid8007065.htm', en: 'Udaipur Times, 11 Jul 2022 — RJ-58 for Salumbar', hi: 'Udaipur Times, 11 जुलाई 2022 — सलूंबर के लिए RJ-58', seen: 'Dec 2026' }],
  },

  'MP-70': {
    checked: 'Dec 2026',
    en: {
      rows: [['Office', 'District transport office, Agar Malwa'], ['Email', 'rtoagr@mp.gov.in'], ['District', 'Agar Malwa — formed on 16 August 2013 out of Shajapur district'], ['Tehsils', 'Agar, Barode, Susner, Nalkheda, Soyat']],
      notes: ['Agar Malwa got its own code when it became a separate district; before 2013 this area was part of Shajapur. So an older vehicle from Agar, Susner or Nalkheda can carry a Shajapur number.'],
      faq: [['Which areas come under MP-70?', 'MP-70 is the code of Agar Malwa district. As per the district website the district has the tehsils Agar, Barode, Susner, Nalkheda and Soyat; it was carved out of Shajapur district on 16 August 2013. The transport office email in the MP transport department directory is rtoagr@mp.gov.in.']],
    },
    hi: {
      rows: [['ऑफ़िस', 'ज़िला परिवहन कार्यालय, आगर मालवा'], ['ईमेल', 'rtoagr@mp.gov.in'], ['ज़िला', 'आगर मालवा — 16 अगस्त 2013 को शाजापुर ज़िले से अलग होकर बना'], ['तहसीलें', 'आगर, बड़ौद, सुसनेर, नलखेड़ा, सोयत']],
      notes: ['आगर मालवा को अलग ज़िला बनने पर अपना कोड मिला; 2013 से पहले यह इलाक़ा शाजापुर में था। इसलिए आगर, सुसनेर या नलखेड़ा की किसी पुरानी गाड़ी पर शाजापुर का नंबर भी हो सकता है।'],
      faq: [['MP-70 में कौन-से इलाक़े आते हैं?', 'MP-70 आगर मालवा ज़िले का कोड है। ज़िले की वेबसाइट के अनुसार इसकी तहसीलें आगर, बड़ौद, सुसनेर, नलखेड़ा और सोयत हैं; यह ज़िला 16 अगस्त 2013 को शाजापुर से अलग हुआ। MP परिवहन विभाग की सूची में परिवहन ऑफ़िस का ईमेल rtoagr@mp.gov.in है।']],
    },
    sources: [{ url: 'https://transport.mp.gov.in/about-us/officers-directory', en: 'MP Transport Department — officers directory', hi: 'मध्य प्रदेश परिवहन विभाग — अधिकारियों की सूची', seen: 'copy of Jan 2023' }, district('https://agarmalwa.nic.in/tehsil/', 'Agar Malwa district website — tehsils', 'आगर मालवा ज़िले की वेबसाइट — तहसीलें'), district('https://agarmalwa.nic.in/about-district/', 'Agar Malwa district website — about the district', 'आगर मालवा ज़िले की वेबसाइट — ज़िले के बारे में')],
  },

  'UP-16': upDistrict({ code: 'UP-16', en: 'Gautam Buddha Nagar', hi: 'गौतम बुद्ध नगर', kindEn: 'ARTO office (Assistant Regional Transport Office), Noida', kindHi: 'ARTO ऑफ़िस (सहायक संभागीय परिवहन कार्यालय), नोएडा', tehsilsEn: 'Sadar, Dadri, Jewar', tehsilsHi: 'सदर, दादरी, जेवर', site: 'https://gbnagar.nic.in/tehsil/', notesEn: ['Noida and Greater Noida are in this one district, so both get UP-16; Ghaziabad next door is UP-14.'], notesHi: ['नोएडा और ग्रेटर नोएडा दोनों इसी ज़िले में हैं, इसलिए दोनों को UP-16 मिलता है; पड़ोस का गाज़ियाबाद UP-14 है।'], sources: [{ url: 'https://uptransport.upsdc.gov.in/en-us/About-us/Email-Directory', en: 'UP Transport Department — email directory (ARTO GBN, Noida)', hi: 'यूपी परिवहन विभाग — ईमेल डायरेक्टरी (ARTO गौतम बुद्ध नगर, नोएडा)', seen: 'copy of Oct 2020' }] }),
  'UP-14': upDistrict({ code: 'UP-14', en: 'Ghaziabad', hi: 'गाज़ियाबाद', kindEn: 'RTO office (regional office) with an ARTO office', kindHi: 'RTO ऑफ़िस (संभागीय कार्यालय), साथ में ARTO ऑफ़िस', tehsilsEn: 'Ghaziabad, Modinagar, Loni', tehsilsHi: 'गाज़ियाबाद, मोदीनगर, लोनी', site: 'https://ghaziabad.nic.in/tehsil/', notesEn: ['Ghaziabad is a regional office (RTO), not only an ARTO: the UP transport department\'s directory lists both an RTO and an ARTO here.'], notesHi: ['गाज़ियाबाद सिर्फ़ ARTO नहीं, संभागीय ऑफ़िस (RTO) भी है: यूपी परिवहन विभाग की सूची में यहाँ RTO और ARTO दोनों दर्ज हैं।'], sources: [{ url: 'https://uptransport.upsdc.gov.in/en-us/About-us/Telephone-Directory', en: 'UP Transport Department — telephone directory', hi: 'यूपी परिवहन विभाग — टेलीफ़ोन डायरेक्टरी', seen: 'copy of Oct 2020' }] }),
  'UP-32': upDistrict({ code: 'UP-32', en: 'Lucknow', hi: 'लखनऊ', kindEn: 'RTO office (regional office) with ARTO offices', kindHi: 'RTO ऑफ़िस (संभागीय कार्यालय), साथ में ARTO ऑफ़िस', tehsilsEn: 'Sadar, Sarojini Nagar, Bakshi Ka Talab, Malihabad, Mohanlalganj', tehsilsHi: 'सदर, सरोजनी नगर, बख़्शी का तालाब, मलिहाबाद, मोहनलालगंज', site: 'https://lucknow.nic.in/tehsil/', extraRowsEn: [['ARTO offices in the city', 'Transport Nagar and Trans Gomti']], extraRowsHi: [['शहर के ARTO ऑफ़िस', 'ट्रांसपोर्ट नगर और ट्रांस गोमती']], notesEn: ['Lucknow city has two ARTO offices, one at Transport Nagar and one for Trans Gomti; the RTO Lucknow region also covers Hardoi, Sitapur, Unnao, Raebareli and Lakhimpur.'], notesHi: ['लखनऊ शहर में दो ARTO ऑफ़िस हैं — एक ट्रांसपोर्ट नगर में और एक ट्रांस गोमती के लिए; RTO लखनऊ संभाग में हरदोई, सीतापुर, उन्नाव, रायबरेली और लखीमपुर भी आते हैं।'], sources: [src.upLko] }),
  'UP-30': upDistrict({ code: 'UP-30', en: 'Hardoi', hi: 'हरदोई', kindEn: 'ARTO office (Assistant Regional Transport Office), Hardoi', kindHi: 'ARTO ऑफ़िस (सहायक संभागीय परिवहन कार्यालय), हरदोई', regionEn: 'RTO Lucknow', regionHi: 'RTO लखनऊ', tehsilsEn: 'Sadar, Sandila, Bilgram, Shahabad, Sawayajpur', tehsilsHi: 'सदर, संडीला, बिलग्राम, शाहाबाद, सवायजपुर', site: 'https://hardoi.nic.in/tehsil/', notesEn: ['Hardoi is an ARTO office, one level below a regional office. In the department\'s list it is one of the offices of the RTO Lucknow region, together with Lucknow, Sitapur, Unnao, Raebareli and Lakhimpur.'], notesHi: ['हरदोई ARTO ऑफ़िस है, जो संभागीय ऑफ़िस से एक स्तर नीचे होता है। विभाग की सूची में यह RTO लखनऊ संभाग के ऑफ़िसों में है — लखनऊ, सीतापुर, उन्नाव, रायबरेली और लखीमपुर के साथ।'], sources: [src.upLko] }),
  'UP-34': upDistrict({ code: 'UP-34', en: 'Sitapur', hi: 'सीतापुर', kindEn: 'ARTO office (Assistant Regional Transport Office), Sitapur', kindHi: 'ARTO ऑफ़िस (सहायक संभागीय परिवहन कार्यालय), सीतापुर', regionEn: 'RTO Lucknow', regionHi: 'RTO लखनऊ', tehsilsEn: 'Sitapur Sadar, Mishrikh, Maholi, Mahmudabad, Biswan, Sidhauli, Laharpur', tehsilsHi: 'सीतापुर सदर, मिश्रिख, महोली, महमूदाबाद, बिसवां, सिधौली, लहरपुर', site: 'https://sitapur.nic.in/tehsil/', notesEn: ['Sitapur is an ARTO office, one level below a regional office. In the department\'s list it is one of the offices of the RTO Lucknow region, together with Lucknow, Hardoi, Unnao, Raebareli and Lakhimpur.'], notesHi: ['सीतापुर ARTO ऑफ़िस है, जो संभागीय ऑफ़िस से एक स्तर नीचे होता है। विभाग की सूची में यह RTO लखनऊ संभाग के ऑफ़िसों में है — लखनऊ, हरदोई, उन्नाव, रायबरेली और लखीमपुर के साथ।'], sources: [src.upLko] }),
  'UP-52': upDistrict({ code: 'UP-52', en: 'Deoria', hi: 'देवरिया', kindEn: 'ARTO office (Assistant Regional Transport Office), Deoria', kindHi: 'ARTO ऑफ़िस (सहायक संभागीय परिवहन कार्यालय), देवरिया', regionEn: 'RTO Gorakhpur', regionHi: 'RTO गोरखपुर', tehsilsEn: 'Deoria Sadar, Salempur, Rudrapur, Barhaj, Bhatpar Rani', tehsilsHi: 'देवरिया सदर, सलेमपुर, रुद्रपुर, बरहज, भाटपार रानी', site: 'https://deoria.nic.in/tehsil/', notesEn: ['Deoria is an ARTO office, one level below a regional office. In the department\'s list it belongs to the RTO Gorakhpur region (Gorakhpur is UP-53), together with Maharajganj and Kushinagar.'], notesHi: ['देवरिया ARTO ऑफ़िस है, जो संभागीय ऑफ़िस से एक स्तर नीचे होता है। विभाग की सूची में यह RTO गोरखपुर संभाग (गोरखपुर का कोड UP-53) में है, महराजगंज और कुशीनगर के साथ।'], sources: [{ url: 'https://uptransport.upsdc.gov.in/en-us/RTO-LUCKNOW/RTO-GORAKHPUR', en: 'UP Transport Department — RTO Gorakhpur region offices', hi: 'यूपी परिवहन विभाग — RTO गोरखपुर संभाग के कार्यालय', seen: 'copy of Sep 2020' }] }),

  'GJ-40': {
    checked: 'Dec 2026',
    en: {
      rows: [['Code given', 'May 2026, by the Gujarat government'], ['For', 'All categories of vehicles registered in Vav-Tharad district'], ['District', 'Vav-Tharad, carved out of Banaskantha district']],
      notes: ['Vav-Tharad got its own code after it became a separate district. Before that this area was registered under GJ-08 (Palanpur, Banaskantha), so older vehicles from Tharad or Vav carry GJ-08 numbers, which stay valid. We could not find the office address or phone in an official list yet.'],
      faq: [['Since when does Tharad have the GJ-40 code?', 'As per a report of 30 May 2026, the Gujarat government gave the separate code GJ-40 to the new Vav-Tharad district; registration, ownership transfer and other transport work for vehicles of the district now runs under GJ-40.']],
    },
    hi: {
      rows: [['कोड कब मिला', 'मई 2026, गुजरात सरकार से'], ['किसके लिए', 'वाव-थराद ज़िले में रजिस्टर होने वाली हर तरह की गाड़ी'], ['ज़िला', 'वाव-थराद, बनासकांठा ज़िले से अलग होकर बना']],
      notes: ['वाव-थराद को अलग ज़िला बनने के बाद अपना कोड मिला। उससे पहले यहाँ की गाड़ियाँ GJ-08 (पालनपुर, बनासकांठा) में रजिस्टर होती थीं, इसलिए थराद या वाव की पुरानी गाड़ियों पर GJ-08 नंबर हैं और वे वैध रहेंगे। ऑफ़िस का पता या फ़ोन अभी किसी सरकारी सूची में हमें नहीं मिला।'],
      faq: [['थराद को GJ-40 कोड कब से मिला?', '30 मई 2026 की एक ख़बर के अनुसार गुजरात सरकार ने नए वाव-थराद ज़िले को अलग कोड GJ-40 दिया; ज़िले की गाड़ियों का रजिस्ट्रेशन, ओनरशिप ट्रांसफ़र और परिवहन के दूसरे काम अब GJ-40 में होते हैं।']],
    },
    sources: [{ url: 'https://deshgujarat.com/2026/05/30/gujarat-govt-allots-gj40-rto-code-to-vav-tharad-district/', en: 'DeshGujarat, 30 May 2026 — GJ-40 for Vav-Tharad', hi: 'DeshGujarat, 30 मई 2026 — वाव-थराद के लिए GJ-40', seen: 'Dec 2026' }],
  },
};

// 1 Jan 2027: checked office/district facts for the other thin RTO code pages that Google still indexes
// (one file per region; same shape). MP: only the entries with more than a phone + email (the rest would stay template-like).
import { RTO_OFFICE_UP } from './rto-office-info-up.mjs';
import { RTO_OFFICE_MP } from './rto-office-info-mp.mjs';
import { RTO_OFFICE_RJGJ } from './rto-office-info-rjgj.mjs';
import { RTO_OFFICE_WE } from './rto-office-info-we.mjs';
import { RTO_OFFICE_SOUTH } from './rto-office-info-south.mjs';
import { RTO_OFFICE_NORTH } from './rto-office-info-north.mjs';
const MP_KEEP = ['MP-07', 'MP-45', 'CG-09', 'CG-10', 'CG-15'];
for (const add of [RTO_OFFICE_UP, Object.fromEntries(MP_KEEP.map((k) => [k, RTO_OFFICE_MP[k]])), RTO_OFFICE_RJGJ, RTO_OFFICE_WE, RTO_OFFICE_SOUTH, RTO_OFFICE_NORTH]) {
  for (const [k, v] of Object.entries(add)) if (!RTO_OFFICE[k]) RTO_OFFICE[k] = v;
}
