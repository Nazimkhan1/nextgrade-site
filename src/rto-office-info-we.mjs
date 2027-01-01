/**
 * RTO office details, batch "west + east" (1 Jan 2027), for thin RTO code pages that stay indexed.
 * Same shape and rules as src/rto-office-info.mjs: only facts read in an official source, our own words,
 * nothing guessed. Officer names are left out on purpose (they change, and the page is about the office).
 *
 * Checked and left out (no official source found or the code–office link could not be confirmed):
 *   MH-57 (already in rto-office-info.mjs), WB-09, WB-74, WB-84, WB-91, WB-99, OD-17, AR-20.
 */

const MH_PDF = 'https://transport.maharashtra.gov.in/Site/Upload/Pdf/office_address2026.pdf';
const MH_SITE = 'https://transport.maharashtra.gov.in/1184/Regional-Offices';
const WB_LIST = 'https://transport.wb.gov.in/about-us/departmental-functionaries/';

const src = {
  mhPdf: { url: MH_PDF, en: 'Maharashtra Motor Vehicles Department — office addresses 2026 (PDF)', hi: 'महाराष्ट्र परिवहन विभाग — कार्यालयों के पते 2026 (PDF)', seen: 'Jan 2027' },
  mhSite: { url: MH_SITE, en: 'Maharashtra Motor Vehicles Department — regional offices', hi: 'महाराष्ट्र परिवहन विभाग — क्षेत्रीय कार्यालयों की सूची', seen: 'Jan 2027' },
  wbList: { url: WB_LIST, en: 'West Bengal Transport Department — departmental functionaries (RTO list, updated 10 Sep 2026)', hi: 'पश्चिम बंगाल परिवहन विभाग — विभागीय अधिकारी (RTO सूची, 10 सितंबर 2026 को अपडेट)', seen: 'Jan 2027' },
  chirang: { url: 'https://chirang.assam.gov.in/sites/default/files/public_utility/dtochirang.pdf', en: 'Chirang district (Assam) — overview of the District Transport Office, Kajalgaon (PDF)', hi: 'चिरांग ज़िला (असम) — ज़िला परिवहन कार्यालय, काजलगाँव का परिचय (PDF)', seen: 'Jan 2027' },
  chirangPage: { url: 'https://chirang.assam.gov.in/departments/transport', en: 'Chirang district website — Transport', hi: 'चिरांग ज़िले की वेबसाइट — परिवहन', seen: 'Jan 2027' },
  sikkim: { url: 'https://www.sikkim.gov.in/departments/transport-department', en: 'Government of Sikkim — Transport Department', hi: 'सिक्किम सरकार — परिवहन विभाग', seen: 'Jan 2027' },
  gangtok: { url: 'https://gangtokdistrict.nic.in/service/parivahan/', en: 'Gangtok district website — Parivahan Sewa (Motor Vehicle Department)', hi: 'गंगटोक ज़िले की वेबसाइट — परिवहन सेवा (मोटर वाहन विभाग)', seen: 'Jan 2027' },
};

// Shared closing note: true for every office here (registration on VAHAN, licences on SARATHI, both on parivahan.gov.in)
const ONLINE_EN = 'Most registration work (transfer, address change, duplicate RC, NOC) and licence work (learner licence, renewal) starts online on parivahan.gov.in; the office visit is then for the test, the vehicle check or the documents the form asks for.';
const ONLINE_HI = 'रजिस्ट्रेशन का ज़्यादातर काम (ट्रांसफ़र, पता बदलना, डुप्लीकेट RC, NOC) और लाइसेंस का काम (लर्नर लाइसेंस, रिन्यूअल) parivahan.gov.in पर ऑनलाइन शुरू होता है; ऑफ़िस सिर्फ़ टेस्ट, गाड़ी की जाँच या फ़ॉर्म में माँगे गए काग़ज़ों के लिए जाना होता है।';

export const RTO_OFFICE_WE = {
  // ───────────── Maharashtra (all from the department's 2026 office-address list) ─────────────
  'MH-06': {
    checked: 'Jan 2027',
    en: {
      rows: [
        ['Office', 'Sub-Regional Transport Office (Sub-RTO) Pen, Raigad district'],
        ['Address', 'Gat No. 28/1, Mauje Jite, Pen, Raigad district 410214'],
        ['Phone', '02143-252234'],
        ['Email', 'dyrto.06-mh@gov.in'],
        ['Other office in Raigad', 'RTO Panvel (MH-46), Sector 36, Kharghar node — phone 022-27424444'],
      ],
      notes: [
        'Raigad district has two transport offices in the department\'s 2026 list: the sub-RTO at Pen, which gives MH-06, and the RTO at Panvel (Kharghar), which gives MH-46. The Pen office is not in Pen town itself but at Jite, so check the map before you set out.',
        'Which of the two offices registered your vehicle is printed on the RC. Work on an old vehicle, such as transfer of ownership, hypothecation removal or a duplicate RC, is done by that same office.',
        ONLINE_EN,
      ],
      faq: [
        ['What is the address of the MH-06 Pen RTO office?', 'As per the Maharashtra transport department\'s 2026 office list, Sub-RTO Pen is at Gat No. 28/1, Mauje Jite, Pen, Raigad 410214. Phone 02143-252234, email dyrto.06-mh@gov.in.'],
        ['Is MH-06 the same office as MH-46?', 'No. Both are in Raigad district, but MH-06 is the sub-RTO at Pen (Jite) and MH-46 is the RTO at Panvel, whose office is in Sector 36, Kharghar.'],
      ],
    },
    hi: {
      rows: [
        ['ऑफ़िस', 'उप-प्रादेशिक परिवहन कार्यालय (उप-RTO) पेण, ज़िला रायगढ़'],
        ['पता', 'गट नं. 28/1, मौजे जिते, पेण, ज़िला रायगढ़ 410214'],
        ['फ़ोन', '02143-252234'],
        ['ईमेल', 'dyrto.06-mh@gov.in'],
        ['रायगढ़ का दूसरा ऑफ़िस', 'RTO पनवेल (MH-46), सेक्टर 36, खारघर — फ़ोन 022-27424444'],
      ],
      notes: [
        'विभाग की 2026 की सूची में रायगढ़ ज़िले के दो परिवहन ऑफ़िस हैं: पेण का उप-RTO, जो MH-06 देता है, और पनवेल (खारघर) का RTO, जो MH-46 देता है। पेण वाला ऑफ़िस पेण शहर में नहीं, जिते गाँव में है, इसलिए निकलने से पहले नक्शा देख लें।',
        'आपकी गाड़ी किस ऑफ़िस में रजिस्टर हुई, यह RC पर छपा होता है। पुरानी गाड़ी का काम, जैसे मालिकाना ट्रांसफ़र, लोन (हाइपोथिकेशन) हटवाना या डुप्लीकेट RC, उसी ऑफ़िस से होता है।',
        ONLINE_HI,
      ],
      faq: [
        ['MH-06 पेण RTO ऑफ़िस का पता क्या है?', 'महाराष्ट्र परिवहन विभाग की 2026 की सूची के अनुसार उप-RTO पेण गट नं. 28/1, मौजे जिते, पेण, ज़िला रायगढ़ 410214 में है। फ़ोन 02143-252234, ईमेल dyrto.06-mh@gov.in।'],
        ['क्या MH-06 और MH-46 एक ही ऑफ़िस हैं?', 'नहीं। दोनों रायगढ़ ज़िले में हैं, पर MH-06 पेण (जिते) का उप-RTO है और MH-46 पनवेल का RTO है, जिसका ऑफ़िस खारघर के सेक्टर 36 में है।'],
      ],
    },
    sources: [src.mhPdf, src.mhSite],
  },

  'MH-46': {
    checked: 'Jan 2027',
    en: {
      rows: [
        ['Office', 'Regional Transport Office (RTO) Panvel'],
        ['Address', 'Valley Shilp Co-op. Housing Society, Building No. H-1, second floor, Sector 36, Kharghar node, Taluka Panvel, Raigad district 410210'],
        ['Phone', '022-27424444'],
        ['Email', 'rto.46-mh@gov.in'],
        ['Other office in Raigad', 'Sub-RTO Pen (MH-06), Gat No. 28/1, Mauje Jite, Pen — phone 02143-252234'],
      ],
      notes: [
        'The office is called RTO Panvel, but its address in the department\'s 2026 list is in Kharghar: Sector 36, in a housing-society building (H-1, second floor). People often look for it in Panvel town by mistake.',
        'Panvel is a full regional office (RTO). The other office in Raigad district, the sub-RTO at Pen, gives the MH-06 code. Nearby Navi Mumbai offices have their own codes too: Vashi is MH-43.',
        ONLINE_EN,
      ],
      faq: [
        ['Where is the MH-46 Panvel RTO office?', 'As per the Maharashtra transport department\'s 2026 list, RTO Panvel is at Valley Shilp Co-op. Housing Society, Building H-1, second floor, Sector 36, Kharghar node, Taluka Panvel 410210. Phone 022-27424444, email rto.46-mh@gov.in.'],
        ['Is Vashi (Navi Mumbai) the same RTO as MH-46?', 'No. The department lists a separate sub-RTO for Navi Mumbai at Vashi with the code MH-43 (Sector 13, plots 8 and 9, Nerul East, phone 022-27830702).'],
      ],
    },
    hi: {
      rows: [
        ['ऑफ़िस', 'प्रादेशिक परिवहन कार्यालय (RTO) पनवेल'],
        ['पता', 'व्हॅली शिल्प को-ऑप. हाउसिंग सोसाइटी, बिल्डिंग नं. H-1, दूसरी मंज़िल, सेक्टर 36, खारघर नोड, तालुका पनवेल, ज़िला रायगढ़ 410210'],
        ['फ़ोन', '022-27424444'],
        ['ईमेल', 'rto.46-mh@gov.in'],
        ['रायगढ़ का दूसरा ऑफ़िस', 'उप-RTO पेण (MH-06), गट नं. 28/1, मौजे जिते, पेण — फ़ोन 02143-252234'],
      ],
      notes: [
        'ऑफ़िस का नाम RTO पनवेल है, पर विभाग की 2026 की सूची में इसका पता खारघर का है: सेक्टर 36, एक हाउसिंग सोसाइटी की बिल्डिंग (H-1, दूसरी मंज़िल)। लोग अक्सर ग़लती से इसे पनवेल शहर में ढूँढते हैं।',
        'पनवेल पूरा क्षेत्रीय ऑफ़िस (RTO) है। रायगढ़ ज़िले का दूसरा ऑफ़िस, पेण का उप-RTO, MH-06 कोड देता है। पास के नवी मुंबई के ऑफ़िसों का अपना कोड है: वाशी का कोड MH-43 है।',
        ONLINE_HI,
      ],
      faq: [
        ['MH-46 पनवेल RTO ऑफ़िस कहाँ है?', 'महाराष्ट्र परिवहन विभाग की 2026 की सूची के अनुसार RTO पनवेल व्हॅली शिल्प को-ऑप. हाउसिंग सोसाइटी, बिल्डिंग H-1, दूसरी मंज़िल, सेक्टर 36, खारघर नोड, तालुका पनवेल 410210 में है। फ़ोन 022-27424444, ईमेल rto.46-mh@gov.in।'],
        ['क्या वाशी (नवी मुंबई) और MH-46 एक ही RTO हैं?', 'नहीं। विभाग की सूची में नवी मुंबई के लिए वाशी में अलग उप-RTO है, जिसका कोड MH-43 है (सेक्टर 13, प्लॉट 8 और 9, नेरुल पूर्व, फ़ोन 022-27830702)।'],
      ],
    },
    sources: [src.mhPdf, src.mhSite],
  },

  'MH-47': {
    checked: 'Jan 2027',
    en: {
      rows: [
        ['Office', 'Regional Transport Office (RTO) Borivali'],
        ['Address', 'CTS No. 53/4, BMC Road, depot building, Kandarpada, Dahisar, Mumbai 400068'],
        ['Phone', '022-28919768'],
        ['Email', 'dyrto.47-mh@gov.in'],
        ['Other Mumbai RTOs', 'Mumbai Central MH-01 (Tardeo), Mumbai West MH-02 (Andheri West), Mumbai East MH-03 (Wadala)'],
      ],
      notes: [
        'Although it is called RTO Borivali, the address in the department\'s 2026 list is at Kandarpada in Dahisar, in a depot building on BMC Road.',
        'Mumbai has four regional offices in that list, each with its own code: MH-01 at Tardeo (Mumbai Central), MH-02 at Andheri West, MH-03 at the Wadala truck terminal and MH-47 at Dahisar. The office that registered your vehicle is printed on the RC, and work on that vehicle goes to the same office.',
        ONLINE_EN,
      ],
      faq: [
        ['What is the address of the MH-47 Borivali RTO?', 'As per the Maharashtra transport department\'s 2026 list, RTO Borivali is at CTS No. 53/4, BMC Road, depot building, Kandarpada, Dahisar, Mumbai 400068. Phone 022-28919768, email dyrto.47-mh@gov.in.'],
        ['How many RTOs are there in Mumbai?', 'The department\'s list has four in Mumbai city and suburbs: Mumbai Central (MH-01, Tardeo), Mumbai West (MH-02, Andheri West), Mumbai East (MH-03, Wadala) and Borivali (MH-47, Dahisar).'],
      ],
    },
    hi: {
      rows: [
        ['ऑफ़िस', 'प्रादेशिक परिवहन कार्यालय (RTO) बोरीवली'],
        ['पता', 'CTS नं. 53/4, BMC रोड, डेपो बिल्डिंग, कांदरपाडा, दहिसर, मुंबई 400068'],
        ['फ़ोन', '022-28919768'],
        ['ईमेल', 'dyrto.47-mh@gov.in'],
        ['मुंबई के दूसरे RTO', 'मुंबई मध्य MH-01 (ताडदेव), मुंबई पश्चिम MH-02 (अंधेरी पश्चिम), मुंबई पूर्व MH-03 (वडाला)'],
      ],
      notes: [
        'नाम RTO बोरीवली है, पर विभाग की 2026 की सूची में इसका पता दहिसर के कांदरपाडा का है, BMC रोड की एक डेपो बिल्डिंग में।',
        'उस सूची में मुंबई के चार क्षेत्रीय ऑफ़िस हैं और हर एक का अपना कोड है: MH-01 ताडदेव (मुंबई मध्य), MH-02 अंधेरी पश्चिम, MH-03 वडाला ट्रक टर्मिनल और MH-47 दहिसर। गाड़ी किस ऑफ़िस में रजिस्टर हुई, यह RC पर छपा होता है, और उस गाड़ी का काम उसी ऑफ़िस में होता है।',
        ONLINE_HI,
      ],
      faq: [
        ['MH-47 बोरीवली RTO का पता क्या है?', 'महाराष्ट्र परिवहन विभाग की 2026 की सूची के अनुसार RTO बोरीवली CTS नं. 53/4, BMC रोड, डेपो बिल्डिंग, कांदरपाडा, दहिसर, मुंबई 400068 में है। फ़ोन 022-28919768, ईमेल dyrto.47-mh@gov.in।'],
        ['मुंबई में कितने RTO हैं?', 'विभाग की सूची में मुंबई शहर और उपनगरों के चार RTO हैं: मुंबई मध्य (MH-01, ताडदेव), मुंबई पश्चिम (MH-02, अंधेरी पश्चिम), मुंबई पूर्व (MH-03, वडाला) और बोरीवली (MH-47, दहिसर)।'],
      ],
    },
    sources: [src.mhPdf, src.mhSite],
  },

  'MH-58': {
    checked: 'Jan 2027',
    en: {
      rows: [
        ['Office', 'Sub-Regional Transport Office (Sub-RTO) Mira-Bhayandar'],
        ['Set up', 'Under a state government resolution dated 28 March 2025'],
        ['Address', 'Near the MBMT bus depot, Ghodbunder village, Mira Road (East) 401107'],
        ['Email', 'dyrto.58-mh@gov.in (no phone number is given in the list)'],
        ['Nearby offices', 'RTO Vasai MH-48 (Chandansar–Bhatpada, Virar East) and RTO Thane MH-04'],
      ],
      notes: [
        'MH-58 is one of Maharashtra\'s newest codes. The department\'s 2026 list says the Mira-Bhayandar sub-RTO was set up under a government resolution of 28 March 2025, so older vehicles from the area carry other codes.',
        'The list gives only an email for this office, not a phone number. For questions before a visit, write to dyrto.58-mh@gov.in, or start the work online and take the printed form along.',
        ONLINE_EN,
      ],
      faq: [
        ['Where is the MH-58 Mira-Bhayandar RTO office?', 'As per the Maharashtra transport department\'s 2026 list, the Mira-Bhayandar sub-RTO is near the MBMT bus depot, Ghodbunder village, Mira Road (East) 401107. Email dyrto.58-mh@gov.in.'],
        ['When did MH-58 start?', 'The department\'s list says the Mira-Bhayandar sub-RTO was set up under a state government resolution dated 28 March 2025.'],
      ],
    },
    hi: {
      rows: [
        ['ऑफ़िस', 'उप-प्रादेशिक परिवहन कार्यालय (उप-RTO) मीरा-भाईंदर'],
        ['कब बना', 'राज्य सरकार के 28 मार्च 2025 के शासन निर्णय से'],
        ['पता', 'MBMT बस डेपो के पास, घोडबंदर गाँव, मीरा रोड (पूर्व) 401107'],
        ['ईमेल', 'dyrto.58-mh@gov.in (सूची में फ़ोन नंबर नहीं दिया है)'],
        ['पास के ऑफ़िस', 'RTO वसई MH-48 (चंदनसार–भाटपाडा, विरार पूर्व) और RTO ठाणे MH-04'],
      ],
      notes: [
        'MH-58 महाराष्ट्र के सबसे नए कोड में से है। विभाग की 2026 की सूची के अनुसार मीरा-भाईंदर का उप-RTO 28 मार्च 2025 के शासन निर्णय से बना, इसलिए इलाक़े की पुरानी गाड़ियों पर दूसरे कोड मिलते हैं।',
        'सूची में इस ऑफ़िस का सिर्फ़ ईमेल है, फ़ोन नंबर नहीं। जाने से पहले कुछ पूछना हो तो dyrto.58-mh@gov.in पर लिखें, या काम ऑनलाइन शुरू करके छपा हुआ फ़ॉर्म साथ ले जाएँ।',
        ONLINE_HI,
      ],
      faq: [
        ['MH-58 मीरा-भाईंदर RTO ऑफ़िस कहाँ है?', 'महाराष्ट्र परिवहन विभाग की 2026 की सूची के अनुसार मीरा-भाईंदर उप-RTO MBMT बस डेपो के पास, घोडबंदर गाँव, मीरा रोड (पूर्व) 401107 में है। ईमेल dyrto.58-mh@gov.in।'],
        ['MH-58 कब शुरू हुआ?', 'विभाग की सूची के अनुसार मीरा-भाईंदर उप-RTO राज्य सरकार के 28 मार्च 2025 के शासन निर्णय से बना।'],
      ],
    },
    sources: [src.mhPdf, src.mhSite],
  },

  'MH-51': {
    checked: 'Jan 2027',
    en: {
      rows: [
        ['Office', 'Sub-Regional Transport Office (Sub-RTO) Ichalkaranji'],
        ['Working since', '9 March 2024'],
        ['Address', 'Circuit House, Shahapur, Taluka Hatkanangale, Kolhapur district 416115'],
        ['Email', 'dyrto.51-mh@gov.in (no phone number is given in the list)'],
        ['Regional office nearby', 'RTO Kolhapur MH-09 — 213, E Ward, Tarabai Park, Kolhapur 416003, phone 0231-2663131'],
      ],
      notes: [
        'The department\'s 2026 list says the Ichalkaranji sub-RTO has been working since 9 March 2024. Its office is in the Circuit House at Shahapur, in Hatkanangale taluka.',
        'The other transport office in Kolhapur district is the RTO at Tarabai Park in Kolhapur city (MH-09). If your RC shows Kolhapur as the registering office, work on that vehicle goes there, not to Ichalkaranji.',
        ONLINE_EN,
      ],
      faq: [
        ['What is the address of the MH-51 Ichalkaranji RTO?', 'As per the Maharashtra transport department\'s 2026 list, Sub-RTO Ichalkaranji is at the Circuit House, Shahapur, Taluka Hatkanangale, Kolhapur 416115. Email dyrto.51-mh@gov.in.'],
        ['Since when does the Ichalkaranji office work?', 'The department\'s list says the Ichalkaranji sub-RTO has been working since 9 March 2024.'],
      ],
    },
    hi: {
      rows: [
        ['ऑफ़िस', 'उप-प्रादेशिक परिवहन कार्यालय (उप-RTO) इचलकरंजी'],
        ['कब से काम कर रहा है', '9 मार्च 2024'],
        ['पता', 'सर्किट हाउस, शहापुर, तालुका हातकणंगले, ज़िला कोल्हापुर 416115'],
        ['ईमेल', 'dyrto.51-mh@gov.in (सूची में फ़ोन नंबर नहीं दिया है)'],
        ['पास का क्षेत्रीय ऑफ़िस', 'RTO कोल्हापुर MH-09 — 213, ई वार्ड, ताराबाई पार्क, कोल्हापुर 416003, फ़ोन 0231-2663131'],
      ],
      notes: [
        'विभाग की 2026 की सूची के अनुसार इचलकरंजी का उप-RTO 9 मार्च 2024 से काम कर रहा है। इसका ऑफ़िस हातकणंगले तालुका के शहापुर में सर्किट हाउस में है।',
        'कोल्हापुर ज़िले का दूसरा परिवहन ऑफ़िस कोल्हापुर शहर के ताराबाई पार्क में RTO (MH-09) है। अगर आपकी RC पर रजिस्टर करने वाला ऑफ़िस कोल्हापुर लिखा है, तो उस गाड़ी का काम वहीं होगा, इचलकरंजी में नहीं।',
        ONLINE_HI,
      ],
      faq: [
        ['MH-51 इचलकरंजी RTO का पता क्या है?', 'महाराष्ट्र परिवहन विभाग की 2026 की सूची के अनुसार उप-RTO इचलकरंजी सर्किट हाउस, शहापुर, तालुका हातकणंगले, ज़िला कोल्हापुर 416115 में है। ईमेल dyrto.51-mh@gov.in।'],
        ['इचलकरंजी ऑफ़िस कब से काम कर रहा है?', 'विभाग की सूची के अनुसार इचलकरंजी उप-RTO 9 मार्च 2024 से काम कर रहा है।'],
      ],
    },
    sources: [src.mhPdf, src.mhSite],
  },

  'MH-26': {
    checked: 'Jan 2027',
    en: {
      rows: [
        ['Office', 'Regional Transport Office (RTO) Nanded'],
        ['Address', 'P-149, MIDC, CIDCO, Nanded 431603'],
        ['Phone', '0246-2259900 (as printed in the list)'],
        ['Email', 'rto.26-mh@gov.in'],
        ['Nearby offices', 'Sub-RTO Parbhani MH-22 (Mauje Asola, phone 0245-2221100) and Sub-RTO Hingoli MH-38 (Mauje Jamwadi, Aundha road, phone 02456-248048)'],
      ],
      notes: [
        'Nanded is a full regional office (RTO). In the department\'s 2026 list its address is in the MIDC area of CIDCO, New Nanded, not in the old city.',
        'Parbhani (MH-22) and Hingoli (MH-38) have their own sub-RTOs with their own codes, so a vehicle from those districts is not registered under MH-26.',
        ONLINE_EN,
      ],
      faq: [
        ['What is the address of the MH-26 Nanded RTO?', 'As per the Maharashtra transport department\'s 2026 list, RTO Nanded is at P-149, MIDC, CIDCO, Nanded 431603. Email rto.26-mh@gov.in.'],
        ['Are Parbhani and Hingoli under MH-26?', 'No. The department\'s list has a separate sub-RTO at Parbhani (MH-22) and at Hingoli (MH-38), each with its own code.'],
      ],
    },
    hi: {
      rows: [
        ['ऑफ़िस', 'प्रादेशिक परिवहन कार्यालय (RTO) नांदेड़'],
        ['पता', 'P-149, MIDC, सिडको, नांदेड़ 431603'],
        ['फ़ोन', '0246-2259900 (जैसा सूची में छपा है)'],
        ['ईमेल', 'rto.26-mh@gov.in'],
        ['पास के ऑफ़िस', 'उप-RTO परभणी MH-22 (मौजे असोला, फ़ोन 0245-2221100) और उप-RTO हिंगोली MH-38 (मौजे जामवाडी, औंढा रोड, फ़ोन 02456-248048)'],
      ],
      notes: [
        'नांदेड़ पूरा क्षेत्रीय ऑफ़िस (RTO) है। विभाग की 2026 की सूची में इसका पता सिडको (नया नांदेड़) के MIDC इलाक़े का है, पुराने शहर का नहीं।',
        'परभणी (MH-22) और हिंगोली (MH-38) के अपने उप-RTO और अपने कोड हैं, इसलिए उन ज़िलों की गाड़ी MH-26 में रजिस्टर नहीं होती।',
        ONLINE_HI,
      ],
      faq: [
        ['MH-26 नांदेड़ RTO का पता क्या है?', 'महाराष्ट्र परिवहन विभाग की 2026 की सूची के अनुसार RTO नांदेड़ P-149, MIDC, सिडको, नांदेड़ 431603 में है। ईमेल rto.26-mh@gov.in।'],
        ['क्या परभणी और हिंगोली MH-26 में आते हैं?', 'नहीं। विभाग की सूची में परभणी (MH-22) और हिंगोली (MH-38) के अलग उप-RTO हैं, और दोनों का अपना कोड है।'],
      ],
    },
    sources: [src.mhPdf, src.mhSite],
  },

  'MH-27': {
    checked: 'Jan 2027',
    en: {
      rows: [
        ['Office', 'Regional Transport Office (RTO) Amravati'],
        ['Address', 'Behind the Collector office, Camp, Amravati 444602'],
        ['Phone', '0721-2662032'],
        ['Email', 'rto.27-mh@gov.in'],
        ['Nearby offices', 'Sub-RTO Yavatmal MH-29, RTO Akola MH-30, Sub-RTO Washim MH-37'],
      ],
      notes: [
        'Amravati is a full regional office (RTO). In the department\'s 2026 list it sits right behind the District Collector\'s office in the Camp area, which makes it easy to find.',
        'The neighbouring districts each have their own office and code: Yavatmal (MH-29), Akola (MH-30), Washim (MH-37) and Buldhana (MH-28). A vehicle is registered where its owner lives, so check the RC before going.',
        ONLINE_EN,
      ],
      faq: [
        ['What is the address of the MH-27 Amravati RTO?', 'As per the Maharashtra transport department\'s 2026 list, RTO Amravati is behind the Collector office, Camp, Amravati 444602. Phone 0721-2662032, email rto.27-mh@gov.in.'],
        ['Which nearby districts have other codes?', 'The department\'s list gives Yavatmal MH-29, Akola MH-30, Buldhana MH-28 and Washim MH-37, each with its own office.'],
      ],
    },
    hi: {
      rows: [
        ['ऑफ़िस', 'प्रादेशिक परिवहन कार्यालय (RTO) अमरावती'],
        ['पता', 'ज़िलाधिकारी (कलेक्टर) कार्यालय के पीछे, कैंप, अमरावती 444602'],
        ['फ़ोन', '0721-2662032'],
        ['ईमेल', 'rto.27-mh@gov.in'],
        ['पास के ऑफ़िस', 'उप-RTO यवतमाल MH-29, RTO अकोला MH-30, उप-RTO वाशिम MH-37'],
      ],
      notes: [
        'अमरावती पूरा क्षेत्रीय ऑफ़िस (RTO) है। विभाग की 2026 की सूची में यह कैंप इलाक़े में कलेक्टर ऑफ़िस के ठीक पीछे है, इसलिए ढूँढना आसान है।',
        'पड़ोस के हर ज़िले का अपना ऑफ़िस और कोड है: यवतमाल (MH-29), अकोला (MH-30), वाशिम (MH-37) और बुलढाणा (MH-28)। गाड़ी वहीं रजिस्टर होती है जहाँ मालिक रहता है, इसलिए जाने से पहले RC देख लें।',
        ONLINE_HI,
      ],
      faq: [
        ['MH-27 अमरावती RTO का पता क्या है?', 'महाराष्ट्र परिवहन विभाग की 2026 की सूची के अनुसार RTO अमरावती कलेक्टर ऑफ़िस के पीछे, कैंप, अमरावती 444602 में है। फ़ोन 0721-2662032, ईमेल rto.27-mh@gov.in।'],
        ['पास के किन ज़िलों के कोड अलग हैं?', 'विभाग की सूची में यवतमाल MH-29, अकोला MH-30, बुलढाणा MH-28 और वाशिम MH-37 हैं, और हर एक का अपना ऑफ़िस है।'],
      ],
    },
    sources: [src.mhPdf, src.mhSite],
  },

  'MH-37': {
    checked: 'Jan 2027',
    en: {
      rows: [
        ['Office', 'Sub-Regional Transport Office (Sub-RTO) Washim'],
        ['Address', 'Near ITI, New IUDP Colony, Washim 444505'],
        ['Phone', '07252-235244'],
        ['Email', 'dyrto.37-mh@gov.in'],
        ['Nearby offices', 'RTO Akola MH-30 (Mangrulpir Road, Khadki) and RTO Amravati MH-27'],
      ],
      notes: [
        'Washim has a sub-RTO of its own, so vehicles of the district get MH-37. In the department\'s 2026 list the office is near the ITI in the New IUDP Colony.',
        'Akola (MH-30) and Amravati (MH-27) are the nearest full regional offices. Work on a vehicle registered in Washim stays with the Washim office.',
        ONLINE_EN,
      ],
      faq: [
        ['What is the address of the MH-37 Washim RTO?', 'As per the Maharashtra transport department\'s 2026 list, Sub-RTO Washim is near ITI, New IUDP Colony, Washim 444505. Phone 07252-235244, email dyrto.37-mh@gov.in.'],
        ['Is Washim under the Akola code?', 'No. Washim has its own sub-RTO and code, MH-37; Akola is MH-30.'],
      ],
    },
    hi: {
      rows: [
        ['ऑफ़िस', 'उप-प्रादेशिक परिवहन कार्यालय (उप-RTO) वाशिम'],
        ['पता', 'ITI के पास, नई IUDP कॉलोनी, वाशिम 444505'],
        ['फ़ोन', '07252-235244'],
        ['ईमेल', 'dyrto.37-mh@gov.in'],
        ['पास के ऑफ़िस', 'RTO अकोला MH-30 (मंगरूळपीर रोड, खडकी) और RTO अमरावती MH-27'],
      ],
      notes: [
        'वाशिम का अपना उप-RTO है, इसलिए ज़िले की गाड़ियों को MH-37 मिलता है। विभाग की 2026 की सूची में यह ऑफ़िस नई IUDP कॉलोनी में ITI के पास है।',
        'अकोला (MH-30) और अमरावती (MH-27) सबसे पास के पूरे क्षेत्रीय ऑफ़िस हैं। वाशिम में रजिस्टर गाड़ी का काम वाशिम ऑफ़िस में ही होता है।',
        ONLINE_HI,
      ],
      faq: [
        ['MH-37 वाशिम RTO का पता क्या है?', 'महाराष्ट्र परिवहन विभाग की 2026 की सूची के अनुसार उप-RTO वाशिम ITI के पास, नई IUDP कॉलोनी, वाशिम 444505 में है। फ़ोन 07252-235244, ईमेल dyrto.37-mh@gov.in।'],
        ['क्या वाशिम अकोला के कोड में आता है?', 'नहीं। वाशिम का अपना उप-RTO और कोड MH-37 है; अकोला का कोड MH-30 है।'],
      ],
    },
    sources: [src.mhPdf, src.mhSite],
  },

  'MH-31': {
    checked: 'Jan 2027',
    en: {
      rows: [
        ['Office', 'Regional Transport Office (RTO) Nagpur (City)'],
        ['Address', 'Opposite Giripeth Post Office, Amravati Road, Nagpur 440010'],
        ['Phone', '0712-2561698 / 2560781'],
        ['Email', 'dyrto.31-mh@gov.in'],
        ['Other Nagpur office', 'Sub-RTO Nagpur (East) MH-49 — Khasra 83, 84/1, Mauja Chikhli Devasthan, Kalamna Ring Road, next to the flyover, Nagpur 440035, phone 0712-2956725'],
      ],
      notes: [
        'The department\'s 2026 list calls the MH-31 office "RTO Nagpur (City)". It is on Amravati Road, opposite the Giripeth post office.',
        'Nagpur has a second office for the east of the city, Sub-RTO Nagpur (East), which gives MH-49 and sits on the Kalamna Ring Road. The office that registered your vehicle is printed on the RC.',
        ONLINE_EN,
      ],
      faq: [
        ['What is the address of the MH-31 Nagpur RTO?', 'As per the Maharashtra transport department\'s 2026 list, RTO Nagpur (City) is opposite Giripeth Post Office, Amravati Road, Nagpur 440010. Phone 0712-2561698 / 2560781, email dyrto.31-mh@gov.in.'],
        ['What is the difference between MH-31 and MH-49?', 'Both are in Nagpur. MH-31 is RTO Nagpur (City) on Amravati Road; MH-49 is Sub-RTO Nagpur (East) on the Kalamna Ring Road.'],
      ],
    },
    hi: {
      rows: [
        ['ऑफ़िस', 'प्रादेशिक परिवहन कार्यालय (RTO) नागपुर (शहर)'],
        ['पता', 'गिरीपेठ पोस्ट ऑफ़िस के सामने, अमरावती रोड, नागपुर 440010'],
        ['फ़ोन', '0712-2561698 / 2560781'],
        ['ईमेल', 'dyrto.31-mh@gov.in'],
        ['नागपुर का दूसरा ऑफ़िस', 'उप-RTO नागपुर (पूर्व) MH-49 — खसरा 83, 84/1, मौजा चिखली देवस्थान, कळमना रिंग रोड, फ़्लाईओवर के पास, नागपुर 440035, फ़ोन 0712-2956725'],
      ],
      notes: [
        'विभाग की 2026 की सूची में MH-31 वाले ऑफ़िस का नाम "RTO नागपुर (शहर)" है। यह अमरावती रोड पर गिरीपेठ पोस्ट ऑफ़िस के सामने है।',
        'शहर के पूर्वी हिस्से के लिए नागपुर में दूसरा ऑफ़िस भी है — उप-RTO नागपुर (पूर्व), जो MH-49 देता है और कळमना रिंग रोड पर है। गाड़ी किस ऑफ़िस में रजिस्टर हुई, यह RC पर छपा होता है।',
        ONLINE_HI,
      ],
      faq: [
        ['MH-31 नागपुर RTO का पता क्या है?', 'महाराष्ट्र परिवहन विभाग की 2026 की सूची के अनुसार RTO नागपुर (शहर) गिरीपेठ पोस्ट ऑफ़िस के सामने, अमरावती रोड, नागपुर 440010 में है। फ़ोन 0712-2561698 / 2560781, ईमेल dyrto.31-mh@gov.in।'],
        ['MH-31 और MH-49 में क्या फ़र्क़ है?', 'दोनों नागपुर में हैं। MH-31 अमरावती रोड वाला RTO नागपुर (शहर) है; MH-49 कळमना रिंग रोड वाला उप-RTO नागपुर (पूर्व) है।'],
      ],
    },
    sources: [src.mhPdf, src.mhSite],
  },

  'MH-44': {
    checked: 'Jan 2027',
    en: {
      rows: [
        ['Office', 'Sub-Regional Transport Office (Sub-RTO) Ambejogai, Beed district'],
        ['Address', 'Jogaiwadi, Taluka Ambejogai, Beed district'],
        ['Email', 'dyrto.44-mh@gov.in (no phone number is given in the list)'],
        ['Other office in Beed district', 'Sub-RTO Beed MH-23 — Namalgaon Phata, Jalna Road, Beed'],
      ],
      notes: [
        'Beed district has two sub-RTOs in the department\'s 2026 list: Beed town (MH-23, on Jalna Road) and Ambejogai (MH-44, at Jogaiwadi). The RC shows which of the two registered your vehicle.',
        'The list gives only an email for the Ambejogai office. To ask something before a visit, write to dyrto.44-mh@gov.in, or begin the work online and carry the printed form.',
        ONLINE_EN,
      ],
      faq: [
        ['Where is the MH-44 Ambejogai RTO office?', 'As per the Maharashtra transport department\'s 2026 list, Sub-RTO Ambejogai is at Jogaiwadi, Taluka Ambejogai, Beed district. Email dyrto.44-mh@gov.in.'],
        ['Is MH-44 the same as MH-23 Beed?', 'No. Both are sub-RTOs in Beed district, but MH-23 is at Beed (Namalgaon Phata, Jalna Road) and MH-44 is at Ambejogai (Jogaiwadi).'],
      ],
    },
    hi: {
      rows: [
        ['ऑफ़िस', 'उप-प्रादेशिक परिवहन कार्यालय (उप-RTO) अंबाजोगाई, ज़िला बीड'],
        ['पता', 'जोगाईवाडी, तालुका अंबाजोगाई, ज़िला बीड'],
        ['ईमेल', 'dyrto.44-mh@gov.in (सूची में फ़ोन नंबर नहीं दिया है)'],
        ['बीड ज़िले का दूसरा ऑफ़िस', 'उप-RTO बीड MH-23 — नामलगाँव फाटा, जालना रोड, बीड'],
      ],
      notes: [
        'विभाग की 2026 की सूची में बीड ज़िले के दो उप-RTO हैं: बीड शहर (MH-23, जालना रोड) और अंबाजोगाई (MH-44, जोगाईवाडी)। आपकी गाड़ी इनमें से किसमें रजिस्टर हुई, यह RC पर दिखता है।',
        'सूची में अंबाजोगाई ऑफ़िस का सिर्फ़ ईमेल है। जाने से पहले कुछ पूछना हो तो dyrto.44-mh@gov.in पर लिखें, या काम ऑनलाइन शुरू करके छपा फ़ॉर्म साथ ले जाएँ।',
        ONLINE_HI,
      ],
      faq: [
        ['MH-44 अंबाजोगाई RTO ऑफ़िस कहाँ है?', 'महाराष्ट्र परिवहन विभाग की 2026 की सूची के अनुसार उप-RTO अंबाजोगाई जोगाईवाडी, तालुका अंबाजोगाई, ज़िला बीड में है। ईमेल dyrto.44-mh@gov.in।'],
        ['क्या MH-44 और MH-23 बीड एक ही हैं?', 'नहीं। दोनों बीड ज़िले के उप-RTO हैं, पर MH-23 बीड (नामलगाँव फाटा, जालना रोड) में है और MH-44 अंबाजोगाई (जोगाईवाडी) में।'],
      ],
    },
    sources: [src.mhPdf, src.mhSite],
  },

  // ───────────── West Bengal (district RTOs from the transport department's list) ─────────────
  'WB-02': {
    checked: 'Jan 2027',
    en: {
      rows: [
        ['Office', 'Public Vehicles Department (PVD), Kolkata — the Kolkata RTO'],
        ['Address', '38, Beltala Road, Kolkata 700020'],
        ['Phone / fax', '2474-9263 / 2486-0222 (Kolkata landline, code 033)'],
        ['Email', 'aopvdkolkata@gmail.com, rto-kol-wb@nic.in'],
        ['Other PVD offices', 'PVD Kasba (CSTC depot, Kasba, Kolkata 700107, phone 2442-0088) and PVD Salt Lake (CSTC depot, Salt Lake, Kolkata 700091, phone 2367-6722)'],
      ],
      notes: [
        'In Kolkata the registering authority is called the Public Vehicles Department (PVD), not "RTO". Its main office is on Beltala Road, which is why WB-02 is often called the Beltala code.',
        'The West Bengal transport department lists two more PVD offices in the city, at the CSTC depots in Kasba and in Salt Lake. The office that registered your vehicle is printed on the RC.',
        ONLINE_EN,
      ],
      faq: [
        ['What is the address of the Beltala (WB-02) office?', 'As per the West Bengal transport department\'s list, PVD Kolkata is at 38, Beltala Road, Kolkata 700020. Phone 2474-9263, email aopvdkolkata@gmail.com or rto-kol-wb@nic.in.'],
        ['What is PVD in Kolkata?', 'PVD (Public Vehicles Department) is the name of the Kolkata registering authority. Besides Beltala Road it has offices at the CSTC depots in Kasba and Salt Lake.'],
      ],
    },
    hi: {
      rows: [
        ['ऑफ़िस', 'पब्लिक व्हीकल्स डिपार्टमेंट (PVD), कोलकाता — कोलकाता का RTO'],
        ['पता', '38, बेलतला रोड, कोलकाता 700020'],
        ['फ़ोन / फ़ैक्स', '2474-9263 / 2486-0222 (कोलकाता लैंडलाइन, कोड 033)'],
        ['ईमेल', 'aopvdkolkata@gmail.com, rto-kol-wb@nic.in'],
        ['PVD के दूसरे ऑफ़िस', 'PVD कसबा (CSTC डिपो, कसबा, कोलकाता 700107, फ़ोन 2442-0088) और PVD सॉल्ट लेक (CSTC डिपो, सॉल्ट लेक, कोलकाता 700091, फ़ोन 2367-6722)'],
      ],
      notes: [
        'कोलकाता में रजिस्टर करने वाले ऑफ़िस को "RTO" नहीं, पब्लिक व्हीकल्स डिपार्टमेंट (PVD) कहते हैं। इसका मुख्य ऑफ़िस बेलतला रोड पर है, इसीलिए WB-02 को अक्सर बेलतला वाला कोड कहा जाता है।',
        'पश्चिम बंगाल परिवहन विभाग की सूची में शहर के दो और PVD ऑफ़िस हैं — कसबा और सॉल्ट लेक के CSTC डिपो में। गाड़ी किस ऑफ़िस में रजिस्टर हुई, यह RC पर छपा होता है।',
        ONLINE_HI,
      ],
      faq: [
        ['बेलतला (WB-02) ऑफ़िस का पता क्या है?', 'पश्चिम बंगाल परिवहन विभाग की सूची के अनुसार PVD कोलकाता 38, बेलतला रोड, कोलकाता 700020 में है। फ़ोन 2474-9263, ईमेल aopvdkolkata@gmail.com या rto-kol-wb@nic.in।'],
        ['कोलकाता में PVD क्या है?', 'PVD (पब्लिक व्हीकल्स डिपार्टमेंट) कोलकाता में गाड़ी रजिस्टर करने वाले ऑफ़िस का नाम है। बेलतला रोड के अलावा इसके ऑफ़िस कसबा और सॉल्ट लेक के CSTC डिपो में भी हैं।'],
      ],
    },
    sources: [src.wbList],
  },

  'WB-12': {
    checked: 'Jan 2027',
    en: {
      rows: [
        ['Office', 'RTO Howrah — Motor Vehicles Section, Office of the District Magistrate'],
        ['Address', 'Office of the District Magistrate, Howrah 711101'],
        ['Phone / fax', '2641-2435 / 2641-3367 (landline, code 033)'],
        ['Email', 'rtohowrah@gmail.com, rto-hrh@nic.in'],
      ],
      notes: [
        'In West Bengal the district RTO works as the Motor Vehicles Section inside the District Magistrate\'s office. For Howrah that means the DM office complex in Howrah town.',
        'The department\'s list gives two email addresses for RTO Howrah, a Gmail one and an official nic.in one; either can be used for a written question before a visit.',
        ONLINE_EN,
      ],
      faq: [
        ['Where is the WB-12 Howrah RTO office?', 'As per the West Bengal transport department\'s list, RTO Howrah is the Motor Vehicles Section in the Office of the District Magistrate, Howrah 711101. Phone 2641-2435, email rtohowrah@gmail.com or rto-hrh@nic.in.'],
        ['Why is the Howrah RTO inside the DM office?', 'In West Bengal each district RTO is run as the Motor Vehicles Section of the District Magistrate\'s office, so the address is the DM office.'],
      ],
    },
    hi: {
      rows: [
        ['ऑफ़िस', 'RTO हावड़ा — मोटर व्हीकल्स सेक्शन, ज़िलाधिकारी (DM) कार्यालय'],
        ['पता', 'ज़िलाधिकारी कार्यालय, हावड़ा 711101'],
        ['फ़ोन / फ़ैक्स', '2641-2435 / 2641-3367 (लैंडलाइन, कोड 033)'],
        ['ईमेल', 'rtohowrah@gmail.com, rto-hrh@nic.in'],
      ],
      notes: [
        'पश्चिम बंगाल में ज़िले का RTO, ज़िलाधिकारी (DM) कार्यालय के अंदर मोटर व्हीकल्स सेक्शन के रूप में काम करता है। हावड़ा में इसका मतलब है हावड़ा शहर का DM ऑफ़िस परिसर।',
        'विभाग की सूची में RTO हावड़ा के दो ईमेल हैं — एक Gmail का और एक सरकारी nic.in का; जाने से पहले लिखकर कुछ पूछना हो तो किसी पर भी लिख सकते हैं।',
        ONLINE_HI,
      ],
      faq: [
        ['WB-12 हावड़ा RTO ऑफ़िस कहाँ है?', 'पश्चिम बंगाल परिवहन विभाग की सूची के अनुसार RTO हावड़ा, ज़िलाधिकारी कार्यालय, हावड़ा 711101 का मोटर व्हीकल्स सेक्शन है। फ़ोन 2641-2435, ईमेल rtohowrah@gmail.com या rto-hrh@nic.in।'],
        ['हावड़ा RTO DM ऑफ़िस में क्यों है?', 'पश्चिम बंगाल में हर ज़िले का RTO ज़िलाधिकारी कार्यालय के मोटर व्हीकल्स सेक्शन के रूप में चलता है, इसलिए पता DM ऑफ़िस का होता है।'],
      ],
    },
    sources: [src.wbList],
  },

  'WB-20': {
    checked: 'Jan 2027',
    en: {
      rows: [
        ['Office', 'RTO South 24 Parganas — Motor Vehicles Section, Office of the District Magistrate'],
        ['Address', 'Office of the District Magistrate, South 24 Parganas, Alipore, Kolkata 700027'],
        ['Phone', '2479-1943 (landline, code 033)'],
        ['Email', 'rto-ali@nic.in'],
      ],
      notes: [
        'WB-20 is known as the Alipore code because the South 24 Parganas district RTO works from the District Magistrate\'s office at Alipore. The department\'s list spells it "Alipur".',
        'Alipore is a district office, separate from the Kolkata PVD offices at Beltala, Kasba and Salt Lake. Check the RC to see which office registered the vehicle.',
        ONLINE_EN,
      ],
      faq: [
        ['Where is the WB-20 Alipore RTO office?', 'As per the West Bengal transport department\'s list, RTO South 24 Parganas is the Motor Vehicles Section in the Office of the District Magistrate, Alipore 700027. Phone 2479-1943, email rto-ali@nic.in.'],
        ['Is Alipore RTO the same as PVD Beltala?', 'No. Alipore is the district RTO of South 24 Parganas; Beltala Road is the Kolkata PVD (WB-02).'],
      ],
    },
    hi: {
      rows: [
        ['ऑफ़िस', 'RTO दक्षिण 24 परगना — मोटर व्हीकल्स सेक्शन, ज़िलाधिकारी कार्यालय'],
        ['पता', 'ज़िलाधिकारी कार्यालय, दक्षिण 24 परगना, अलीपुर, कोलकाता 700027'],
        ['फ़ोन', '2479-1943 (लैंडलाइन, कोड 033)'],
        ['ईमेल', 'rto-ali@nic.in'],
      ],
      notes: [
        'WB-20 को अलीपुर का कोड कहते हैं, क्योंकि दक्षिण 24 परगना ज़िले का RTO अलीपुर के ज़िलाधिकारी कार्यालय से काम करता है।',
        'अलीपुर ज़िले का ऑफ़िस है और कोलकाता के PVD ऑफ़िसों (बेलतला, कसबा, सॉल्ट लेक) से अलग है। गाड़ी किस ऑफ़िस में रजिस्टर हुई, यह RC पर देख लें।',
        ONLINE_HI,
      ],
      faq: [
        ['WB-20 अलीपुर RTO ऑफ़िस कहाँ है?', 'पश्चिम बंगाल परिवहन विभाग की सूची के अनुसार RTO दक्षिण 24 परगना, ज़िलाधिकारी कार्यालय, अलीपुर 700027 का मोटर व्हीकल्स सेक्शन है। फ़ोन 2479-1943, ईमेल rto-ali@nic.in।'],
        ['क्या अलीपुर RTO और PVD बेलतला एक ही हैं?', 'नहीं। अलीपुर दक्षिण 24 परगना ज़िले का RTO है; बेलतला रोड कोलकाता का PVD (WB-02) है।'],
      ],
    },
    sources: [src.wbList],
  },

  'WB-30': {
    checked: 'Jan 2027',
    en: {
      rows: [
        ['Office', 'RTO Purba Medinipur — Motor Vehicles Section, Office of the District Magistrate'],
        ['Address', 'Office of the District Magistrate, Purba Medinipur, Tamluk 721648'],
        ['Phone', '03228-263094'],
        ['Email', 'rto-tmk@nic.in'],
        ['Neighbouring district RTO', 'RTO Paschim Medinipur, DM office, Medinipur 721101 — phone 03222-275312'],
      ],
      notes: [
        'Tamluk is the headquarters of Purba Medinipur district, and the district RTO works from the District Magistrate\'s office there. That is why WB-30 is called the Tamluk code.',
        'Paschim Medinipur is a different district with its own RTO at Medinipur town, so vehicles from there do not go to Tamluk.',
        ONLINE_EN,
      ],
      faq: [
        ['Where is the WB-30 Tamluk RTO office?', 'As per the West Bengal transport department\'s list, RTO Purba Medinipur is the Motor Vehicles Section in the Office of the District Magistrate, Tamluk 721648. Phone 03228-263094, email rto-tmk@nic.in.'],
        ['Is Tamluk the RTO for Paschim Medinipur too?', 'No. Paschim Medinipur has its own RTO at the DM office in Medinipur (phone 03222-275312).'],
      ],
    },
    hi: {
      rows: [
        ['ऑफ़िस', 'RTO पूर्व मेदिनीपुर — मोटर व्हीकल्स सेक्शन, ज़िलाधिकारी कार्यालय'],
        ['पता', 'ज़िलाधिकारी कार्यालय, पूर्व मेदिनीपुर, तमलुक 721648'],
        ['फ़ोन', '03228-263094'],
        ['ईमेल', 'rto-tmk@nic.in'],
        ['पड़ोसी ज़िले का RTO', 'RTO पश्चिम मेदिनीपुर, DM कार्यालय, मेदिनीपुर 721101 — फ़ोन 03222-275312'],
      ],
      notes: [
        'तमलुक पूर्व मेदिनीपुर ज़िले का मुख्यालय है, और ज़िले का RTO वहीं के ज़िलाधिकारी कार्यालय से काम करता है। इसीलिए WB-30 को तमलुक का कोड कहते हैं।',
        'पश्चिम मेदिनीपुर अलग ज़िला है और उसका अपना RTO मेदिनीपुर शहर में है, इसलिए वहाँ की गाड़ियाँ तमलुक नहीं जातीं।',
        ONLINE_HI,
      ],
      faq: [
        ['WB-30 तमलुक RTO ऑफ़िस कहाँ है?', 'पश्चिम बंगाल परिवहन विभाग की सूची के अनुसार RTO पूर्व मेदिनीपुर, ज़िलाधिकारी कार्यालय, तमलुक 721648 का मोटर व्हीकल्स सेक्शन है। फ़ोन 03228-263094, ईमेल rto-tmk@nic.in।'],
        ['क्या तमलुक पश्चिम मेदिनीपुर का भी RTO है?', 'नहीं। पश्चिम मेदिनीपुर का अपना RTO मेदिनीपुर के DM कार्यालय में है (फ़ोन 03222-275312)।'],
      ],
    },
    sources: [src.wbList],
  },

  'WB-53': {
    checked: 'Jan 2027',
    en: {
      rows: [
        ['Office', 'RTO Birbhum — Motor Vehicles Section, Office of the District Magistrate'],
        ['Address', 'Office of the District Magistrate, Birbhum, Suri 731101'],
        ['Phone', '03462-255517'],
        ['Email', 'rto.birbhum@gmail.com, rto-bir@nic.in'],
      ],
      notes: [
        'The Birbhum district RTO works from the District Magistrate\'s office at Suri, the district headquarters. The department\'s list gives its phone as 03462-255517.',
        'WB-53 is usually described as the Birbhum code for commercial vehicles. Whether your vehicle was registered here is printed on its RC; any later work on that vehicle goes to the same office.',
        ONLINE_EN,
      ],
      faq: [
        ['Where is the WB-53 Birbhum RTO office?', 'As per the West Bengal transport department\'s list, RTO Birbhum is the Motor Vehicles Section in the Office of the District Magistrate, Suri 731101. Phone 03462-255517, email rto.birbhum@gmail.com or rto-bir@nic.in.'],
        ['In which town is the Birbhum RTO?', 'At Suri, the headquarters of Birbhum district, inside the District Magistrate\'s office.'],
      ],
    },
    hi: {
      rows: [
        ['ऑफ़िस', 'RTO बीरभूम — मोटर व्हीकल्स सेक्शन, ज़िलाधिकारी कार्यालय'],
        ['पता', 'ज़िलाधिकारी कार्यालय, बीरभूम, सिउड़ी 731101'],
        ['फ़ोन', '03462-255517'],
        ['ईमेल', 'rto.birbhum@gmail.com, rto-bir@nic.in'],
      ],
      notes: [
        'बीरभूम ज़िले का RTO ज़िला मुख्यालय सिउड़ी के ज़िलाधिकारी कार्यालय से काम करता है। विभाग की सूची में इसका फ़ोन 03462-255517 है।',
        'WB-53 को आम तौर पर बीरभूम का कमर्शियल गाड़ियों वाला कोड बताया जाता है। आपकी गाड़ी यहाँ रजिस्टर हुई या नहीं, यह RC पर छपा होता है; उस गाड़ी का आगे का काम उसी ऑफ़िस में होता है।',
        ONLINE_HI,
      ],
      faq: [
        ['WB-53 बीरभूम RTO ऑफ़िस कहाँ है?', 'पश्चिम बंगाल परिवहन विभाग की सूची के अनुसार RTO बीरभूम, ज़िलाधिकारी कार्यालय, सिउड़ी 731101 का मोटर व्हीकल्स सेक्शन है। फ़ोन 03462-255517, ईमेल rto.birbhum@gmail.com या rto-bir@nic.in।'],
        ['बीरभूम RTO किस शहर में है?', 'बीरभूम ज़िले के मुख्यालय सिउड़ी में, ज़िलाधिकारी कार्यालय के अंदर।'],
      ],
    },
    sources: [src.wbList],
  },

  'WB-66': {
    checked: 'Jan 2027',
    en: {
      rows: [
        ['Office', 'RTO Malda — Motor Vehicles Section, Office of the District Magistrate'],
        ['Address', 'Office of the District Magistrate, Malda 732101'],
        ['Phone', '03512-252059'],
        ['Email', 'rto-mldh@nic.in'],
      ],
      notes: [
        'The Malda district RTO works from the District Magistrate\'s office in Malda town (English Bazar), which is why WB-66 is called the Malda City code.',
        'The department\'s list gives one official email for this office, rto-mldh@nic.in, useful for a written question before you go.',
        ONLINE_EN,
      ],
      faq: [
        ['Where is the WB-66 Malda RTO office?', 'As per the West Bengal transport department\'s list, RTO Malda is the Motor Vehicles Section in the Office of the District Magistrate, Malda 732101. Phone 03512-252059, email rto-mldh@nic.in.'],
        ['What is the phone number of Malda RTO?', 'The department\'s list gives 03512-252059.'],
      ],
    },
    hi: {
      rows: [
        ['ऑफ़िस', 'RTO मालदा — मोटर व्हीकल्स सेक्शन, ज़िलाधिकारी कार्यालय'],
        ['पता', 'ज़िलाधिकारी कार्यालय, मालदा 732101'],
        ['फ़ोन', '03512-252059'],
        ['ईमेल', 'rto-mldh@nic.in'],
      ],
      notes: [
        'मालदा ज़िले का RTO मालदा शहर (इंग्लिश बाज़ार) के ज़िलाधिकारी कार्यालय से काम करता है, इसीलिए WB-66 को मालदा सिटी का कोड कहते हैं।',
        'विभाग की सूची में इस ऑफ़िस का एक सरकारी ईमेल है — rto-mldh@nic.in — जाने से पहले लिखकर कुछ पूछने के काम आता है।',
        ONLINE_HI,
      ],
      faq: [
        ['WB-66 मालदा RTO ऑफ़िस कहाँ है?', 'पश्चिम बंगाल परिवहन विभाग की सूची के अनुसार RTO मालदा, ज़िलाधिकारी कार्यालय, मालदा 732101 का मोटर व्हीकल्स सेक्शन है। फ़ोन 03512-252059, ईमेल rto-mldh@nic.in।'],
        ['मालदा RTO का फ़ोन नंबर क्या है?', 'विभाग की सूची में 03512-252059 दिया है।'],
      ],
    },
    sources: [src.wbList],
  },

  // ───────────── North-east ─────────────
  'AS-26': {
    checked: 'Jan 2027',
    en: {
      rows: [
        ['Office', 'District Transport Office (DTO) Chirang, Kajalgaon — the DTO is also Secretary of the Regional Transport Authority, Chirang'],
        ['Building', 'Own office building at Kajalgaon since 2011 (earlier a rented building at BRPL Main Gate, Dhaligaon)'],
        ['Office opened', '12 October 2007'],
        ['Staff roles', 'DTO (registration, licences, permits, revenue), Motor Vehicle Inspector (tests), Enforcement Inspector'],
      ],
      notes: [
        'Chirang district was formed in 2003 from parts of the old Kokrajhar and Bongaigaon districts, in the Bodoland area. The district\'s own overview says its first registration, a government car for the Deputy Commissioner, was done at the DTO Bongaigaon office from 30 April 2005, before Chirang had an office of its own.',
        'The Chirang DTO office was formally opened on 12 October 2007 in a rented building at Dhaligaon and moved to its permanent building at Kajalgaon in 2011. Transport is one of the departments handed over to the Bodoland Territorial Council.',
        'The office gives registration and driving-licence services online through VAHAN and SARATHI on parivahan.gov.in, like other districts of Assam.',
      ],
      faq: [
        ['Where is the AS-26 Chirang DTO office?', 'According to the Chirang district overview, the District Transport Office has worked from its own building at Kajalgaon since 2011. Before that it was in a rented building at BRPL Main Gate, Dhaligaon.'],
        ['When did the Chirang transport office start?', 'It was formally opened on 12 October 2007. Before that, from 30 April 2005, Chirang\'s registration work was done at the DTO Bongaigaon office.'],
      ],
    },
    hi: {
      rows: [
        ['ऑफ़िस', 'ज़िला परिवहन कार्यालय (DTO) चिरांग, काजलगाँव — DTO ही क्षेत्रीय परिवहन प्राधिकरण (RTA), चिरांग का सचिव है'],
        ['इमारत', '2011 से काजलगाँव में अपनी इमारत (पहले धालीगाँव में BRPL मेन गेट पर किराए की इमारत)'],
        ['ऑफ़िस खुला', '12 अक्टूबर 2007'],
        ['कौन क्या करता है', 'DTO (रजिस्ट्रेशन, लाइसेंस, परमिट, राजस्व), मोटर व्हीकल इंस्पेक्टर (टेस्ट), एनफ़ोर्समेंट इंस्पेक्टर'],
      ],
      notes: [
        'चिरांग ज़िला 2003 में पुराने कोकराझार और बोंगाईगाँव ज़िलों के हिस्सों से बोडोलैंड इलाक़े में बना। ज़िले के अपने परिचय के अनुसार इसका पहला रजिस्ट्रेशन — डिप्टी कमिश्नर की सरकारी कार — 30 अप्रैल 2005 से DTO बोंगाईगाँव के ऑफ़िस में हुआ, जब चिरांग का अपना ऑफ़िस नहीं था।',
        'चिरांग DTO ऑफ़िस 12 अक्टूबर 2007 को धालीगाँव की किराए की इमारत में औपचारिक रूप से खुला और 2011 में काजलगाँव की अपनी इमारत में गया। परिवहन उन विभागों में है जो बोडोलैंड टेरिटोरियल काउंसिल को सौंपे गए हैं।',
        'असम के दूसरे ज़िलों की तरह यह ऑफ़िस भी रजिस्ट्रेशन और ड्राइविंग लाइसेंस की सेवाएँ parivahan.gov.in पर VAHAN और SARATHI से ऑनलाइन देता है।',
      ],
      faq: [
        ['AS-26 चिरांग DTO ऑफ़िस कहाँ है?', 'चिरांग ज़िले के परिचय के अनुसार ज़िला परिवहन कार्यालय 2011 से काजलगाँव में अपनी इमारत से काम कर रहा है। उससे पहले यह धालीगाँव में BRPL मेन गेट पर किराए की इमारत में था।'],
        ['चिरांग का परिवहन ऑफ़िस कब शुरू हुआ?', 'यह 12 अक्टूबर 2007 को औपचारिक रूप से खुला। उससे पहले, 30 अप्रैल 2005 से, चिरांग का रजिस्ट्रेशन का काम DTO बोंगाईगाँव के ऑफ़िस में होता था।'],
      ],
    },
    sources: [src.chirang, src.chirangPage],
  },

  'SK-01': {
    checked: 'Jan 2027',
    en: {
      rows: [
        ['Office', 'Motor Vehicle Division, Transport Department, Government of Sikkim'],
        ['Department address', 'Yatayat Bhawan, below Manan Bhawan, Gangtok 737101'],
        ['Department phone', '03592-202773'],
        ['Department email', 'sntd@yahoo.com'],
        ['Gangtok district listing', 'Motor Vehicle Department, SNT Complex, Gangtok 737101'],
      ],
      notes: [
        'In Sikkim there is no separate transport corporation: the Transport Department itself runs the buses (SNT) and, through its Motor Vehicle Division, registers vehicles and issues licences. The Gangtok district website lists the Motor Vehicle Department at the SNT Complex in Gangtok.',
        'The state\'s own page says vehicle transport was started in Sikkim in 1944 as Sikkim State Transport and renamed Sikkim Nationalised Transport (SNT) in 1955. Until 1975 nearly all passengers and goods in the state moved by SNT buses and trucks or under its control.',
        ONLINE_EN,
      ],
      faq: [
        ['Where is the SK-01 Gangtok transport office?', 'The Gangtok district website lists the Motor Vehicle Department at the SNT Complex, Gangtok 737101. The state Transport Department\'s address is Yatayat Bhawan, below Manan Bhawan, Gangtok 737101, phone 03592-202773.'],
        ['What is SNT in Sikkim?', 'Sikkim Nationalised Transport, the state\'s Transport Department. It began in 1944 as Sikkim State Transport and got its present name in 1955; its Motor Vehicle Division handles registration and licences.'],
      ],
    },
    hi: {
      rows: [
        ['ऑफ़िस', 'मोटर व्हीकल डिवीज़न, परिवहन विभाग, सिक्किम सरकार'],
        ['विभाग का पता', 'यातायात भवन, मनन भवन के नीचे, गंगटोक 737101'],
        ['विभाग का फ़ोन', '03592-202773'],
        ['विभाग का ईमेल', 'sntd@yahoo.com'],
        ['गंगटोक ज़िले की सूची में', 'मोटर व्हीकल डिपार्टमेंट, SNT कॉम्प्लेक्स, गंगटोक 737101'],
      ],
      notes: [
        'सिक्किम में अलग परिवहन निगम नहीं है: परिवहन विभाग ख़ुद बसें (SNT) चलाता है और अपने मोटर व्हीकल डिवीज़न से गाड़ियों का रजिस्ट्रेशन और लाइसेंस करता है। गंगटोक ज़िले की वेबसाइट पर मोटर व्हीकल डिपार्टमेंट का पता गंगटोक का SNT कॉम्प्लेक्स दिया है।',
        'राज्य के अपने पेज के अनुसार सिक्किम में गाड़ियों से परिवहन 1944 में "सिक्किम स्टेट ट्रांसपोर्ट" के नाम से शुरू हुआ और 1955 में इसका नाम "सिक्किम नेशनलाइज़्ड ट्रांसपोर्ट" (SNT) हुआ। 1975 तक राज्य में लगभग सारी सवारियाँ और सामान SNT की बसों-ट्रकों से या उसकी देखरेख में ही जाते थे।',
        ONLINE_HI,
      ],
      faq: [
        ['SK-01 गंगटोक का परिवहन ऑफ़िस कहाँ है?', 'गंगटोक ज़िले की वेबसाइट पर मोटर व्हीकल डिपार्टमेंट का पता SNT कॉम्प्लेक्स, गंगटोक 737101 है। राज्य परिवहन विभाग का पता यातायात भवन, मनन भवन के नीचे, गंगटोक 737101 है, फ़ोन 03592-202773।'],
        ['सिक्किम में SNT क्या है?', 'सिक्किम नेशनलाइज़्ड ट्रांसपोर्ट, यानी राज्य का परिवहन विभाग। यह 1944 में सिक्किम स्टेट ट्रांसपोर्ट के रूप में शुरू हुआ और 1955 में इसे यह नाम मिला; इसका मोटर व्हीकल डिवीज़न रजिस्ट्रेशन और लाइसेंस देखता है।'],
      ],
    },
    sources: [src.sikkim, src.gangtok],
  },
};
