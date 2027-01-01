/**
 * RTO office details for south-India RTO code pages (1 Jan 2027). Same shape and rules as src/rto-office-info.mjs:
 * only facts read in an official source (state transport department lists, district NIC sites) or, where marked,
 * a named news report. Text is our own words. Officer names are left out on purpose (they change often).
 * Never guess an address or a phone number: if a list gives no landline, none is shown.
 *
 * Sources read on 1 Jan 2027:
 *   Kerala MVD office directory (live page) · Karnataka Transport Dept "Regional and Assistant Regional Transport
 *   officers" (live page) · Telangana Transport Dept district offices directory (live page) · Tamil Nadu Transport
 *   Dept Monthly Information Booklet, March 2025 (PDF on tnsta.gov.in) · Puducherry Transport Dept regional offices
 *   (live page) · MoRTH notification S.O. 1306(E) (TS → TG).
 * AP-28 is not here: it already has a block in src/rto-office-info.mjs.
 */

const KL_DIR = { url: 'https://mvd.kerala.gov.in/en/directory', en: 'Kerala Motor Vehicles Department — office directory', hi: 'केरल मोटर वाहन विभाग — कार्यालयों की सूची', seen: 'Jan 2027' };
const KA_DIR = { url: 'https://transport.karnataka.gov.in/12/regional-and-assistant-regional-transport-officers/en', en: 'Karnataka Transport Department — regional and assistant regional transport offices', hi: 'कर्नाटक परिवहन विभाग — क्षेत्रीय और सहायक क्षेत्रीय परिवहन कार्यालयों की सूची', seen: 'Jan 2027' };
const TG_DIR = { url: 'https://www.transport.telangana.gov.in/html/aboutus-contactdirectory-district-offices.html', en: 'Telangana Transport Department — district offices directory', hi: 'तेलंगाना परिवहन विभाग — ज़िला कार्यालयों की सूची', seen: 'Jan 2027' };
const TG_GAZ = { url: 'https://morth.gov.in/sites/default/files/notifications_document/8-SO%201306(E)%2012%20March%202024%20TG%20registration%20mark%20Telangana.pdf', en: 'MoRTH notification S.O. 1306(E), 12 March 2024 (TS → TG)', hi: 'सड़क परिवहन मंत्रालय की अधिसूचना S.O. 1306(E), 12 मार्च 2024 (TS → TG)', seen: 'Dec 2026' };
const TN_BOOK = { url: 'https://tnsta.gov.in/pdfpage/pdfpage_tn_9whfknJ_2025_08_06.pdf', en: 'Tamil Nadu Transport Department — Monthly Information Booklet, March 2025 (PDF)', hi: 'तमिलनाडु परिवहन विभाग — मासिक सूचना पुस्तिका, मार्च 2025 (PDF)', seen: 'Jan 2027' };
const PY_DIR = { url: 'https://transport.py.gov.in/Regional%20Offices/Checkposts', en: 'Puducherry Transport Department — regional offices', hi: 'पुदुचेरी परिवहन विभाग — क्षेत्रीय कार्यालय', seen: 'Jan 2027' };
const KA_RENAME = { url: 'https://www.deccanherald.com/india/karnataka/bengaluru/its-official-ramanagara-becomes-bengaluru-south-even-as-kumaraswamy-vows-to-undo-decision-3555130', en: 'Deccan Herald (news report) — Ramanagara district renamed Bengaluru South, May 2025', hi: 'डेक्कन हेराल्ड (ख़बर) — रामनगर ज़िले का नाम बेंगलुरु दक्षिण, मई 2025', seen: 'Jan 2027' };

// ───────────────────────── Kerala ─────────────────────────
// Each sub-RTO in the MVD directory has an office landline, a "general enquiry" mobile and an office email.
const klSub = ({ code, en, hi, addrEn, addrHi, phone, enq, email, distEn, distHi, mainEn, mainHi, othersEn, othersHi, notesEn = [], notesHi = [] }) => ({
  checked: 'Jan 2027',
  en: {
    rows: [
      ['Office', `Sub-RTO ${en}, headed by a Joint RTO`],
      ['Address', addrEn],
      ['Phone', `${phone} · general enquiry ${enq}`],
      ['Email', email],
      [`Main RTO of ${distEn} district`, mainEn],
      ...(othersEn ? [['Other offices in the district', othersEn]] : []),
    ],
    notes: [
      ...notesEn,
      `The Kerala Motor Vehicles Department gives every office a separate "general enquiry" mobile number (${enq} for ${code}). Calling it before you go saves a trip if a document is missing or the work can be done online on the Parivahan portal.`,
    ],
    faq: [
      [`What is the address of the ${code} ${en} RTO office?`, `As per the Kerala Motor Vehicles Department directory, Sub-RTO ${en} (${code}) is at ${addrEn}. Phone ${phone}, general enquiry ${enq}, email ${email}.`],
      [`Is ${code} a full RTO?`, `No. ${code} is a sub-RTO (SRTO) headed by a Joint RTO. The main RTO of ${distEn} district is ${mainEn.split(' — ')[0]}.`],
    ],
  },
  hi: {
    rows: [
      ['ऑफ़िस', `सब-RTO ${hi} (प्रमुख: जॉइंट RTO)`],
      ['पता', addrHi],
      ['फ़ोन', `${phone} · पूछताछ ${enq}`],
      ['ईमेल', email],
      [`${distHi} ज़िले का मुख्य RTO`, mainHi],
      ...(othersHi ? [['ज़िले के दूसरे ऑफ़िस', othersHi]] : []),
    ],
    notes: [
      ...notesHi,
      `केरल मोटर वाहन विभाग ने हर ऑफ़िस को एक अलग "पूछताछ" मोबाइल नंबर दिया है (${code} के लिए ${enq})। जाने से पहले इस पर फ़ोन कर लें — कोई काग़ज़ कम हो या काम Parivahan पोर्टल पर ऑनलाइन हो सकता हो, तो चक्कर बच जाता है।`,
    ],
    faq: [
      [`${code} ${hi} RTO ऑफ़िस का पता क्या है?`, `केरल मोटर वाहन विभाग की सूची के अनुसार सब-RTO ${hi} (${code}) का पता है: ${addrHi}। फ़ोन ${phone}, पूछताछ ${enq}, ईमेल ${email}।`],
      [`क्या ${code} पूरा RTO है?`, `नहीं। ${code} सब-RTO (SRTO) है, जिसके प्रमुख जॉइंट RTO होते हैं। ${distHi} ज़िले का मुख्य RTO ${mainHi.split(' — ')[0]} है।`],
    ],
  },
  sources: [KL_DIR],
});

const KL_ALP_MAIN = { en: 'KL-04 Alappuzha — Civil Station, Alappuzha 688001, phone 0477-2253160', hi: 'KL-04 आलप्पुझा — सिविल स्टेशन, आलप्पुझा 688001, फ़ोन 0477-2253160' };
const KL_EKM_MAIN = { en: 'KL-07 Ernakulam — 2nd Floor, Civil Station, Kakkanad, Thrikkakara P.O. 682030, phone 0484-2422246', hi: 'KL-07 एर्णाकुलम — दूसरी मंज़िल, सिविल स्टेशन, कक्कनाड, तृक्काकरा P.O. 682030, फ़ोन 0484-2422246' };
const KL_EKM_OTHERS = (skip) => {
  const all = [['KL-39', 'Tripunithura', 'तृप्पूणित्तुरा'], ['KL-42', 'North Paravur', 'नॉर्थ परवूर'], ['KL-43', 'Mattancherry', 'मट्टांचेरी']].filter((x) => x[0] !== skip);
  return { en: `${all.map((x) => `${x[0]} ${x[1]}`).join(' · ')} (sub-RTOs)`, hi: `${all.map((x) => `${x[0]} ${x[2]}`).join(' · ')} (सब-RTO)` };
};
const KL_KNR_MAIN = { en: 'KL-13 Kannur — Civil Station, Kannur 670002, phone 0497-2700566', hi: 'KL-13 कण्णूर — सिविल स्टेशन, कण्णूर 670002, फ़ोन 0497-2700566' };

const KL = {
  'KL-11': {
    checked: 'Jan 2027',
    en: {
      rows: [
        ['Office', 'RTO Kozhikode — the main RTO of Kozhikode district, with a Joint RTO'],
        ['Address', 'Civil Station, Malaparamba, Kozhikode 673020'],
        ['Phone', '0495-2371705 · general enquiry 9188917311'],
        ['Email', 'kl11.mvd@kerala.gov.in'],
        ['RTO (Enforcement) Kozhikode', '1st Floor, IDTR Motor Vehicles Testing Ground, Chevayoor P.O., Kozhikode 673017 · 0495-2355588'],
        ['Other RTO in the district', 'KL-18 Vadakara — Mini Civil Station, Vadakara 673101, phone 0496-2526234'],
        ['Sub-RTO in the district', 'KL-56 Koyilandy'],
      ],
      notes: [
        'Kozhikode has two different transport offices with "RTO" in the name. Registration, licence and RC work is done at the RTO in the Civil Station at Malaparamba. The RTO (Enforcement) office at the IDTR testing ground in Chevayoor handles checking and fines; go there only for an enforcement matter.',
        'The North Zone office of the Deputy Transport Commissioner is in the same Civil Station at Malaparamba. It is a zonal office; ordinary vehicle work still goes to the KL-11 counter.',
        'The Kerala Motor Vehicles Department gives every office a separate "general enquiry" mobile number (9188917311 for KL-11). Call it before you go if you are not sure which papers to carry.',
      ],
      faq: [
        ['What is the address of the KL-11 Kozhikode RTO office?', 'As per the Kerala Motor Vehicles Department directory, RTO Kozhikode (KL-11) is at the Civil Station, Malaparamba, Kozhikode 673020. Phone 0495-2371705, general enquiry 9188917311, email kl11.mvd@kerala.gov.in.'],
        ['Which other codes are in Kozhikode district?', 'The Kerala MVD directory lists KL-18 Vadakara as a second RTO in the district and KL-56 Koyilandy as a sub-RTO. The enforcement wing (RTO Enforcement) sits at the IDTR testing ground, Chevayoor.'],
      ],
    },
    hi: {
      rows: [
        ['ऑफ़िस', 'RTO कोझिकोड — कोझिकोड ज़िले का मुख्य RTO (साथ में जॉइंट RTO)'],
        ['पता', 'सिविल स्टेशन, मलापरम्बा, कोझिकोड 673020'],
        ['फ़ोन', '0495-2371705 · पूछताछ 9188917311'],
        ['ईमेल', 'kl11.mvd@kerala.gov.in'],
        ['RTO (एनफ़ोर्समेंट) कोझिकोड', 'पहली मंज़िल, IDTR मोटर वाहन टेस्टिंग ग्राउंड, चेवायूर P.O., कोझिकोड 673017 · 0495-2355588'],
        ['ज़िले का दूसरा RTO', 'KL-18 वडकरा — मिनी सिविल स्टेशन, वडकरा 673101, फ़ोन 0496-2526234'],
        ['ज़िले का सब-RTO', 'KL-56 कोयिलांडी'],
      ],
      notes: [
        'कोझिकोड में "RTO" नाम वाले दो अलग ऑफ़िस हैं। रजिस्ट्रेशन, लाइसेंस और RC का काम मलापरम्बा के सिविल स्टेशन वाले RTO में होता है। चेवायूर के IDTR टेस्टिंग ग्राउंड वाला RTO (एनफ़ोर्समेंट) ऑफ़िस जाँच और चालान देखता है; वहाँ सिर्फ़ चालान या जाँच के मामले में जाएँ।',
        'उप परिवहन आयुक्त (नॉर्थ ज़ोन) का ऑफ़िस भी मलापरम्बा के इसी सिविल स्टेशन में है। यह ज़ोन का ऑफ़िस है; गाड़ी का आम काम KL-11 के काउंटर पर ही होता है।',
        'केरल मोटर वाहन विभाग ने हर ऑफ़िस को एक अलग "पूछताछ" मोबाइल नंबर दिया है (KL-11 के लिए 9188917311)। कौन-से काग़ज़ ले जाने हैं, पक्का न हो तो जाने से पहले फ़ोन कर लें।',
      ],
      faq: [
        ['KL-11 कोझिकोड RTO ऑफ़िस का पता क्या है?', 'केरल मोटर वाहन विभाग की सूची के अनुसार RTO कोझिकोड (KL-11) सिविल स्टेशन, मलापरम्बा, कोझिकोड 673020 में है। फ़ोन 0495-2371705, पूछताछ 9188917311, ईमेल kl11.mvd@kerala.gov.in।'],
        ['कोझिकोड ज़िले में और कौन-से कोड हैं?', 'केरल MVD की सूची में ज़िले का दूसरा RTO KL-18 वडकरा है और KL-56 कोयिलांडी सब-RTO है। जाँच-चालान वाला RTO (एनफ़ोर्समेंट) चेवायूर के IDTR टेस्टिंग ग्राउंड में बैठता है।'],
      ],
    },
    sources: [KL_DIR],
  },
  'KL-29': klSub({
    code: 'KL-29', en: 'Kayamkulam', hi: 'कायमकुलम',
    addrEn: 'Mini Civil Station, near KSRTC Bus Stand, Kayamkulam 690101', addrHi: 'मिनी सिविल स्टेशन, KSRTC बस स्टैंड के पास, कायमकुलम 690101',
    phone: '0479-2447760', enq: '9188917329', email: 'kl29.mvd@kerala.gov.in',
    distEn: 'Alappuzha', distHi: 'आलप्पुझा', mainEn: KL_ALP_MAIN.en, mainHi: KL_ALP_MAIN.hi,
    othersEn: 'KL-31 Mavelikkara (sub-RTO)', othersHi: 'KL-31 मावेलिक्करा (सब-RTO)',
    notesEn: ['The office is in the Mini Civil Station next to the KSRTC bus stand, so it is easy to reach by bus from Haripad, Karthikappally and the other places in this area.'],
    notesHi: ['ऑफ़िस KSRTC बस स्टैंड के पास मिनी सिविल स्टेशन में है, इसलिए हरिपाड, कार्तिकप्पल्ली और आसपास की जगहों से बस से पहुँचना आसान है।'],
  }),
  'KL-39': klSub({
    code: 'KL-39', en: 'Tripunithura', hi: 'तृप्पूणित्तुरा',
    addrEn: '1st Floor, Mini Civil Station, near Old Bus Stand, Tripunithura 682301', addrHi: 'पहली मंज़िल, मिनी सिविल स्टेशन, पुराने बस स्टैंड के पास, तृप्पूणित्तुरा 682301',
    phone: '0484-2774166', enq: '9188917339', email: 'kl39.mvd@kerala.gov.in',
    distEn: 'Ernakulam', distHi: 'एर्णाकुलम', mainEn: KL_EKM_MAIN.en, mainHi: KL_EKM_MAIN.hi,
    othersEn: KL_EKM_OTHERS('KL-39').en, othersHi: KL_EKM_OTHERS('KL-39').hi,
    notesEn: ['The office is on the first floor of the Mini Civil Station near the old bus stand, not in Kakkanad. Kakkanad is the Ernakulam RTO (KL-07), which is a different office.'],
    notesHi: ['ऑफ़िस पुराने बस स्टैंड के पास मिनी सिविल स्टेशन की पहली मंज़िल पर है, कक्कनाड में नहीं। कक्कनाड में एर्णाकुलम RTO (KL-07) है, जो अलग ऑफ़िस है।'],
  }),
  'KL-42': klSub({
    code: 'KL-42', en: 'North Paravur', hi: 'नॉर्थ परवूर',
    addrEn: 'Abul Memorial Shopping Complex, Perumpadanna, North Paravur, Ernakulam 683513', addrHi: 'अबुल मेमोरियल शॉपिंग कॉम्प्लेक्स, पेरुम्पडन्ना, नॉर्थ परवूर, एर्णाकुलम 683513',
    phone: '0484-2442522', enq: '9188917342', email: 'kl42.mvd@kerala.gov.in',
    distEn: 'Ernakulam', distHi: 'एर्णाकुलम', mainEn: KL_EKM_MAIN.en, mainHi: KL_EKM_MAIN.hi,
    othersEn: KL_EKM_OTHERS('KL-42').en, othersHi: KL_EKM_OTHERS('KL-42').hi,
    notesEn: ['The office works from a shopping complex at Perumpadanna in North Paravur town. Vypin and the islands are in this office\'s area in our list, so people from there come to North Paravur, not to Kakkanad.'],
    notesHi: ['ऑफ़िस नॉर्थ परवूर शहर के पेरुम्पडन्ना में एक शॉपिंग कॉम्प्लेक्स से चलता है। हमारी सूची में वायपिन और आसपास के द्वीप इसी ऑफ़िस में आते हैं, इसलिए वहाँ के लोग कक्कनाड नहीं, नॉर्थ परवूर आते हैं।'],
  }),
  'KL-43': klSub({
    code: 'KL-43', en: 'Mattancherry', hi: 'मट्टांचेरी',
    addrEn: 'Chemmeens Junction, Thoppumpady P.O., Kochi 682005', addrHi: 'चेम्मीन्स जंक्शन, थोप्पुम्पडी P.O., कोच्चि 682005',
    phone: '0484-2229200', enq: '9188917343', email: 'kl43.mvd@kerala.gov.in',
    distEn: 'Ernakulam', distHi: 'एर्णाकुलम', mainEn: KL_EKM_MAIN.en, mainHi: KL_EKM_MAIN.hi,
    othersEn: KL_EKM_OTHERS('KL-43').en, othersHi: KL_EKM_OTHERS('KL-43').hi,
    notesEn: ['The name says Mattancherry, but the office address in the directory is at Chemmeens Junction in Thoppumpady (PIN 682005). Look for it there, not in Mattancherry or Fort Kochi town.'],
    notesHi: ['नाम मट्टांचेरी है, पर सूची में ऑफ़िस का पता थोप्पुम्पडी के चेम्मीन्स जंक्शन (PIN 682005) का है। इसे वहीं ढूँढें, मट्टांचेरी या फ़ोर्ट कोच्चि बाज़ार में नहीं।'],
  }),
  'KL-56': klSub({
    code: 'KL-56', en: 'Koyilandy', hi: 'कोयिलांडी',
    addrEn: 'Dream Mall, East Road, opposite New Bus Stand, Koyilandy 673305', addrHi: 'ड्रीम मॉल, ईस्ट रोड, नए बस स्टैंड के सामने, कोयिलांडी 673305',
    phone: '0496-2623215', enq: '9188917356', email: 'kl56.mvd@kerala.gov.in',
    distEn: 'Kozhikode', distHi: 'कोझिकोड', mainEn: 'KL-11 Kozhikode — Civil Station, Malaparamba 673020, phone 0495-2371705', mainHi: 'KL-11 कोझिकोड — सिविल स्टेशन, मलापरम्बा 673020, फ़ोन 0495-2371705',
    othersEn: 'KL-18 Vadakara (RTO) — Mini Civil Station, Vadakara 673101, phone 0496-2526234', othersHi: 'KL-18 वडकरा (RTO) — मिनी सिविल स्टेशन, वडकरा 673101, फ़ोन 0496-2526234',
    notesEn: ['The office is inside Dream Mall on East Road, right opposite the new bus stand. Payyoli and the nearby areas in our list come under this office.'],
    notesHi: ['ऑफ़िस ईस्ट रोड पर ड्रीम मॉल के अंदर है, नए बस स्टैंड के ठीक सामने। हमारी सूची में पय्योली और आसपास के इलाक़े इसी ऑफ़िस में आते हैं।'],
  }),
  'KL-59': klSub({
    code: 'KL-59', en: 'Thaliparamba', hi: 'तलिप्परम्बा',
    addrEn: '6/140 N, Katti Complex, Manna, Thaliparamba, Kannur 670141', addrHi: '6/140 N, कट्टी कॉम्प्लेक्स, मन्ना, तलिप्परम्बा, कण्णूर 670141',
    phone: '0460-2206580', enq: '9188917359', email: 'kl59.mvd@kerala.gov.in',
    distEn: 'Kannur', distHi: 'कण्णूर', mainEn: KL_KNR_MAIN.en, mainHi: KL_KNR_MAIN.hi,
    othersEn: 'KL-58 Thalassery · KL-78 Iritty (sub-RTOs)', othersHi: 'KL-58 तलश्शेरी · KL-78 इरिट्टी (सब-RTO)',
    notesEn: ['The office is at Manna in Thaliparamba, in the Katti Complex. The hill areas such as Alakode, Sreekandapuram and Payyavoor in our list also come here.'],
    notesHi: ['ऑफ़िस तलिप्परम्बा के मन्ना में कट्टी कॉम्प्लेक्स में है। हमारी सूची में आलक्कोड, श्रीकंडापुरम और पय्यावूर जैसे पहाड़ी इलाक़े भी यहीं आते हैं।'],
  }),
  'KL-78': klSub({
    code: 'KL-78', en: 'Iritty', hi: 'इरिट्टी',
    addrEn: 'Falcon Plaza, NP Road, Iritty, Kannur 670703', addrHi: 'फ़ाल्कन प्लाज़ा, NP रोड, इरिट्टी, कण्णूर 670703',
    phone: '0490-2490001', enq: '9188917378', email: 'kl78.mvd@kerala.gov.in',
    distEn: 'Kannur', distHi: 'कण्णूर', mainEn: KL_KNR_MAIN.en, mainHi: KL_KNR_MAIN.hi,
    othersEn: 'KL-58 Thalassery · KL-59 Thaliparamba (sub-RTOs)', othersHi: 'KL-58 तलश्शेरी · KL-59 तलिप्परम्बा (सब-RTO)',
    notesEn: ['Iritty is a sub-RTO of Kannur district. It serves the eastern hill areas in our list, such as Mattannur, Peravoor and Kottiyoor, so people there do not have to travel to Kannur town.'],
    notesHi: ['इरिट्टी कण्णूर ज़िले का सब-RTO है। यह हमारी सूची के पूर्वी पहाड़ी इलाक़ों — जैसे मट्टनूर, पेरावूर और कोट्टियूर — का काम देखता है, ताकि वहाँ के लोगों को कण्णूर शहर न जाना पड़े।'],
  }),
};

// ───────────────────────── Karnataka ─────────────────────────
const kaOffice = ({ code, kindEn, kindHi, addrEn, addrHi, phone, email, rowsEn = [], rowsHi = [], notesEn = [], notesHi = [], faqEn = [], faqHi = [], sources = [] }) => ({
  checked: 'Jan 2027',
  en: {
    rows: [['Office', kindEn], ['Address', addrEn], ['Phone', phone], ['Email', email], ...rowsEn],
    notes: [...notesEn, 'Most RC and licence services in Karnataka start online on the Parivahan portal (Vahan for vehicles, Sarathi for licences); the office visit is then only for the test, inspection or document check. Office hours and rules can change, so call before you go.'],
    faq: [[`What is the address of the ${code} RTO office?`, `As per the Karnataka Transport Department's list, the ${code} office (${kindEn}) is at ${addrEn}. Phone ${phone}, email ${email}.`], ...faqEn],
  },
  hi: {
    rows: [['ऑफ़िस', kindHi], ['पता', addrHi], ['फ़ोन', phone], ['ईमेल', email], ...rowsHi],
    notes: [...notesHi, 'कर्नाटक में RC और लाइसेंस के ज़्यादातर काम Parivahan पोर्टल पर ऑनलाइन शुरू होते हैं (गाड़ी के लिए Vahan, लाइसेंस के लिए Sarathi); ऑफ़िस सिर्फ़ टेस्ट, गाड़ी की जाँच या काग़ज़ दिखाने जाना पड़ता है। समय और नियम बदल सकते हैं, इसलिए जाने से पहले फ़ोन कर लें।'],
    faq: [[`${code} RTO ऑफ़िस का पता क्या है?`, `कर्नाटक परिवहन विभाग की सूची के अनुसार ${code} का ऑफ़िस (${kindHi}) ${addrHi} में है। फ़ोन ${phone}, ईमेल ${email}।`], ...faqHi],
  },
  sources: [KA_DIR, ...sources],
});

const BLR_OTHERS_EN = 'KA-01 Central (HSR Layout) · KA-02 West (Rajajinagar) · KA-03 East (Kasturi Nagar) · KA-04 North (Yeshwanthpur) · KA-05 South (Anjanapura, J.P. Nagar 9th Stage) · KA-41 Jnanabharathi (Mallathahalli) · KA-50 Yelahanka · KA-51 Electronic City · KA-53 K.R. Puram';
const BLR_OTHERS_HI = 'KA-01 सेंट्रल (HSR लेआउट) · KA-02 वेस्ट (राजाजीनगर) · KA-03 ईस्ट (कस्तूरी नगर) · KA-04 नॉर्थ (यशवंतपुर) · KA-05 साउथ (अंजनापुरा, जे.पी. नगर 9वाँ स्टेज) · KA-41 ज्ञानभारती (मल्लतहल्ली) · KA-50 येलहंका · KA-51 इलेक्ट्रॉनिक सिटी · KA-53 के.आर. पुरम';
const blrNoteEn = 'Bengaluru has many RTOs, and each takes a part of the city. The office for a new vehicle is decided by the owner\'s address, so check which RTO covers your area before you pay the fee; a dealer usually knows this.';
const blrNoteHi = 'बेंगलुरु में कई RTO हैं और हर एक शहर का एक हिस्सा देखता है। नई गाड़ी किस ऑफ़िस में रजिस्टर होगी, यह मालिक के पते से तय होता है, इसलिए फ़ीस भरने से पहले देख लें कि आपका इलाक़ा किस RTO में है; डीलर को यह आम तौर पर पता होता है।';

const KA = {
  'KA-03': kaOffice({
    code: 'KA-03', kindEn: 'Regional Transport Office, Bengaluru (East)', kindHi: 'क्षेत्रीय परिवहन कार्यालय, बेंगलुरु (ईस्ट)',
    addrEn: 'CA-15, N.G.E.F. East, Kasturi Nagar, Bengaluru 560043', addrHi: 'CA-15, N.G.E.F. ईस्ट, कस्तूरी नगर, बेंगलुरु 560043',
    phone: '080-29735218', email: 'rtobnge-ka@nic.in',
    rowsEn: [['Other RTOs in Bengaluru', BLR_OTHERS_EN]], rowsHi: [['बेंगलुरु के दूसरे RTO', BLR_OTHERS_HI]],
    notesEn: ['KA-03 used to work from the BDA Complex in Indiranagar, and many websites still show that old address. The Karnataka Transport Department list now gives the office at N.G.E.F. East, Kasturi Nagar (PIN 560043).', blrNoteEn],
    notesHi: ['KA-03 पहले इंदिरानगर के BDA कॉम्प्लेक्स से चलता था, और कई वेबसाइटें अब भी वही पुराना पता दिखाती हैं। कर्नाटक परिवहन विभाग की सूची में अब ऑफ़िस N.G.E.F. ईस्ट, कस्तूरी नगर (PIN 560043) में है।', blrNoteHi],
    faqEn: [['Is the KA-03 RTO still in Indiranagar?', 'No. The Karnataka Transport Department list gives the Bengaluru (East) RTO at CA-15, N.G.E.F. East, Kasturi Nagar, Bengaluru 560043. The Indiranagar BDA Complex address seen on older websites is out of date.']],
    faqHi: [['क्या KA-03 RTO अब भी इंदिरानगर में है?', 'नहीं। कर्नाटक परिवहन विभाग की सूची में बेंगलुरु (ईस्ट) RTO का पता CA-15, N.G.E.F. ईस्ट, कस्तूरी नगर, बेंगलुरु 560043 है। पुरानी वेबसाइटों पर दिखने वाला इंदिरानगर BDA कॉम्प्लेक्स का पता अब पुराना है।']],
  }),
  'KA-04': kaOffice({
    code: 'KA-04', kindEn: 'Regional Transport Office, Bengaluru (North)', kindHi: 'क्षेत्रीय परिवहन कार्यालय, बेंगलुरु (नॉर्थ)',
    addrEn: '3rd Floor, Shopping Complex, Railway Station Road, Yeshwanthpur, Bengaluru 560022', addrHi: 'तीसरी मंज़िल, शॉपिंग कॉम्प्लेक्स, रेलवे स्टेशन रोड, यशवंतपुर, बेंगलुरु 560022',
    phone: '080-23376039 / 23371538', email: 'rtobngn-ka@nic.in',
    rowsEn: [['Other RTOs in Bengaluru', BLR_OTHERS_EN]], rowsHi: [['बेंगलुरु के दूसरे RTO', BLR_OTHERS_HI]],
    notesEn: ['The office is on the third floor of the shopping complex on Railway Station Road, close to Yeshwanthpur railway station. Yelahanka in the north has its own RTO (KA-50), so it is not in KA-04.', blrNoteEn],
    notesHi: ['ऑफ़िस यशवंतपुर रेलवे स्टेशन के पास रेलवे स्टेशन रोड के शॉपिंग कॉम्प्लेक्स की तीसरी मंज़िल पर है। उत्तर में येलहंका का अपना RTO (KA-50) है, इसलिए वह KA-04 में नहीं आता।', blrNoteHi],
  }),
  'KA-05': kaOffice({
    code: 'KA-05', kindEn: 'Regional Transport Office, Bengaluru (South)', kindHi: 'क्षेत्रीय परिवहन कार्यालय, बेंगलुरु (साउथ)',
    addrEn: 'Survey No. 64/1, Anjanapura, Uttarahalli Hobli, J.P. Nagar 9th Stage, Bengaluru 560108', addrHi: 'सर्वे नंबर 64/1, अंजनापुरा, उत्तरहल्ली होबली, जे.पी. नगर 9वाँ स्टेज, बेंगलुरु 560108',
    phone: '080-26630989 / 26633853', email: 'rtobngs-ka@nic.in',
    rowsEn: [['Other RTOs in Bengaluru', BLR_OTHERS_EN]], rowsHi: [['बेंगलुरु के दूसरे RTO', BLR_OTHERS_HI]],
    notesEn: ['KA-05 was known as the Jayanagar RTO. The Karnataka Transport Department list now gives its address at Anjanapura, J.P. Nagar 9th Stage (PIN 560108), on the southern edge of the city, so do not go to Jayanagar.', blrNoteEn],
    notesHi: ['KA-05 को जयनगर RTO के नाम से जाना जाता था। कर्नाटक परिवहन विभाग की सूची में अब इसका पता अंजनापुरा, जे.पी. नगर 9वाँ स्टेज (PIN 560108) है, जो शहर के दक्षिणी किनारे पर है — इसलिए जयनगर न जाएँ।', blrNoteHi],
    faqEn: [['Where is the KA-05 Jayanagar RTO now?', 'As per the Karnataka Transport Department list, the Bengaluru (South) RTO is at Survey No. 64/1, Anjanapura, Uttarahalli Hobli, J.P. Nagar 9th Stage, Bengaluru 560108.']],
    faqHi: [['KA-05 जयनगर RTO अब कहाँ है?', 'कर्नाटक परिवहन विभाग की सूची के अनुसार बेंगलुरु (साउथ) RTO सर्वे नंबर 64/1, अंजनापुरा, उत्तरहल्ली होबली, जे.पी. नगर 9वाँ स्टेज, बेंगलुरु 560108 में है।']],
  }),
  'KA-31': kaOffice({
    code: 'KA-31', kindEn: 'Regional Transport Office, Sirsi', kindHi: 'क्षेत्रीय परिवहन कार्यालय, सिरसी',
    addrEn: 'Basattikere, Basaveshwara Colony, Sirsi, Uttara Kannada 581402', addrHi: 'बसट्टिकेरे, बसवेश्वर कॉलोनी, सिरसी, उत्तर कन्नड़ 581402',
    phone: '08384-233090 / 234259', email: 'rtosrs-ka@nic.in',
    rowsEn: [['Other offices in Uttara Kannada', 'KA-30 Karwar (RTO, 08382-226364) · KA-47 Honnavar (ARTO, 08387-220033) · KA-65 Dandeli (ARTO, 08284-230916)']],
    rowsHi: [['उत्तर कन्नड़ के दूसरे ऑफ़िस', 'KA-30 कारवार (RTO, 08382-226364) · KA-47 होन्नावर (ARTO, 08387-220033) · KA-65 दांडेली (ARTO, 08284-230916)']],
    notesEn: ['Uttara Kannada district has four transport offices in the department\'s list: RTOs at Karwar (KA-30) and Sirsi (KA-31), and assistant RTOs at Honnavar (KA-47) and Dandeli (KA-65). Sirsi is the full RTO for the inland, hilly part of the district.'],
    notesHi: ['विभाग की सूची में उत्तर कन्नड़ ज़िले में चार परिवहन ऑफ़िस हैं: कारवार (KA-30) और सिरसी (KA-31) में RTO, और होन्नावर (KA-47) व दांडेली (KA-65) में सहायक RTO। ज़िले के अंदरूनी, पहाड़ी हिस्से के लिए सिरसी पूरा RTO है।'],
    faqEn: [['Which other RTO offices are in Uttara Kannada district?', 'The Karnataka Transport Department list gives KA-30 Karwar (RTO, near PWD Inspection Bungalow, Karwar 581301, phone 08382-226364), KA-47 Honnavar (assistant RTO, 08387-220033) and KA-65 Dandeli (assistant RTO, 08284-230916), besides KA-31 Sirsi.']],
    faqHi: [['उत्तर कन्नड़ ज़िले में और कौन-से RTO ऑफ़िस हैं?', 'कर्नाटक परिवहन विभाग की सूची में KA-31 सिरसी के अलावा KA-30 कारवार (RTO, PWD इंस्पेक्शन बंगले के पास, कारवार 581301, फ़ोन 08382-226364), KA-47 होन्नावर (सहायक RTO, 08387-220033) और KA-65 दांडेली (सहायक RTO, 08284-230916) हैं।']],
  }),
  'KA-35': kaOffice({
    code: 'KA-35', kindEn: 'Regional Transport Office, Hosapete', kindHi: 'क्षेत्रीय परिवहन कार्यालय, होसपेटे',
    addrEn: 'No. 180, near Harihara Road, Amaravathi, Hosapete 583201', addrHi: 'नंबर 180, हरिहर रोड के पास, अमरावती, होसपेटे 583201',
    phone: '08394-230766 / 231982', email: 'rtohsp-ka@nic.in',
    rowsEn: [['Neighbouring RTO', 'KA-34 Ballari — Bellary-Hospet Road, Cantonment, Ballari 583101, phone 08392-240048']],
    rowsHi: [['पड़ोस का RTO', 'KA-34 बल्लारी — बेल्लारी-होसपेट रोड, कैंटोनमेंट, बल्लारी 583101, फ़ोन 08392-240048']],
    notesEn: ['Hosapete (also written Hospet) is the headquarters of Vijayanagara district, which was carved out of Ballari district. The RTO code stayed KA-35; Ballari town keeps KA-34. The office is in the Amaravathi area near Harihara Road.'],
    notesHi: ['होसपेटे (होस्पेट भी लिखा जाता है) विजयनगर ज़िले का मुख्यालय है, जो बल्लारी ज़िले से अलग होकर बना। RTO का कोड KA-35 ही रहा; बल्लारी शहर का कोड KA-34 है। ऑफ़िस हरिहर रोड के पास अमरावती इलाक़े में है।'],
    faqEn: [['Is KA-35 Hosapete the same as KA-34 Ballari?', 'No. They are two separate RTOs in the Karnataka Transport Department list: KA-35 at Amaravathi, Hosapete (08394-230766) and KA-34 on Bellary-Hospet Road, Cantonment, Ballari (08392-240048).']],
    faqHi: [['क्या KA-35 होसपेटे और KA-34 बल्लारी एक ही हैं?', 'नहीं। कर्नाटक परिवहन विभाग की सूची में ये दो अलग RTO हैं: KA-35 अमरावती, होसपेटे में (08394-230766) और KA-34 बेल्लारी-होसपेट रोड, कैंटोनमेंट, बल्लारी में (08392-240048)।']],
  }),
  'KA-42': kaOffice({
    code: 'KA-42', kindEn: 'Regional Transport Office, Ramanagara', kindHi: 'क्षेत्रीय परिवहन कार्यालय, रामनगर',
    addrEn: 'Near Ghousia College, Mysuru Road, Ramanagara 562159', addrHi: 'गौसिया कॉलेज के पास, मैसूरु रोड, रामनगर 562159',
    phone: '27273471 (tel-fax, as printed in the list)', email: 'rtormgm-ka@nic.in',
    notesEn: ['The Karnataka government renamed Ramanagara district as Bengaluru South district in May 2025 (news report); Ramanagara town stays the headquarters. The vehicle code did not change: new vehicles here still get KA-42, and the office name in the transport list is still RTO Ramanagara.'],
    notesHi: ['कर्नाटक सरकार ने मई 2025 में रामनगर ज़िले का नाम बदलकर बेंगलुरु दक्षिण ज़िला किया (ख़बर के अनुसार); मुख्यालय रामनगर शहर ही है। गाड़ी का कोड नहीं बदला: यहाँ नई गाड़ियों को अब भी KA-42 मिलता है, और परिवहन विभाग की सूची में ऑफ़िस का नाम अब भी RTO रामनगर है।'],
    faqEn: [['Did KA-42 change after Ramanagara became Bengaluru South district?', 'No. The district was renamed in May 2025, but the Karnataka Transport Department list still shows RTO Ramanagara with code KA-42, near Ghousia College on Mysuru Road.']],
    faqHi: [['रामनगर ज़िले का नाम बेंगलुरु दक्षिण होने के बाद क्या KA-42 बदला?', 'नहीं। ज़िले का नाम मई 2025 में बदला, पर कर्नाटक परिवहन विभाग की सूची में अब भी RTO रामनगर का कोड KA-42 है, जो मैसूरु रोड पर गौसिया कॉलेज के पास है।']],
    sources: [KA_RENAME],
  }),
  'KA-55': kaOffice({
    code: 'KA-55', kindEn: 'Regional Transport Office, Mysuru (East)', kindHi: 'क्षेत्रीय परिवहन कार्यालय, मैसूरु (ईस्ट)',
    addrEn: 'Rajeev Nagar, Mysuru (East) 570019', addrHi: 'राजीव नगर, मैसूरु (ईस्ट) 570019',
    phone: '0821-2570700', email: 'rtomyse-ka@nic.in',
    rowsEn: [['Other RTO in Mysuru', 'KA-09 Mysuru (West) — Chamaraja Puram, Mysuru 570005, phone 0821-2330364 / 2334430']],
    rowsHi: [['मैसूरु का दूसरा RTO', 'KA-09 मैसूरु (वेस्ट) — चामराज पुरम, मैसूरु 570005, फ़ोन 0821-2330364 / 2334430']],
    notesEn: ['Mysuru city has two RTOs: West (KA-09) at Chamaraja Puram and East (KA-55) at Rajeev Nagar. Some websites give the KA-55 address as Triveni Circle or use the KA-09 phone number; the department\'s list gives Rajeev Nagar and 0821-2570700.'],
    notesHi: ['मैसूरु शहर में दो RTO हैं: चामराज पुरम का वेस्ट (KA-09) और राजीव नगर का ईस्ट (KA-55)। कुछ वेबसाइटें KA-55 का पता त्रिवेणी सर्कल बताती हैं या KA-09 का फ़ोन नंबर देती हैं; विभाग की सूची में राजीव नगर और 0821-2570700 है।'],
    faqEn: [['What is the difference between KA-09 and KA-55?', 'Both are Mysuru city RTOs. KA-09 is Mysuru (West) at Chamaraja Puram (0821-2330364); KA-55 is Mysuru (East) at Rajeev Nagar (0821-2570700, rtomyse-ka@nic.in). Your address decides which one registers your vehicle.']],
    faqHi: [['KA-09 और KA-55 में क्या फ़र्क़ है?', 'दोनों मैसूरु शहर के RTO हैं। KA-09 चामराज पुरम का मैसूरु (वेस्ट) है (0821-2330364); KA-55 राजीव नगर का मैसूरु (ईस्ट) है (0821-2570700, rtomyse-ka@nic.in)। आपकी गाड़ी कौन-सा ऑफ़िस रजिस्टर करेगा, यह आपके पते से तय होता है।']],
  }),
};

// ───────────────────────── Telangana ─────────────────────────
const TS_NOTE_EN = (c) => `Telangana vehicles registered before March 2024 carry TS-${c}; the code changed from TS to TG by a central notification of 12 March 2024. Old TS-${c} numbers stay valid and do not have to be changed.`;
const TS_NOTE_HI = (c) => `मार्च 2024 से पहले रजिस्टर हुई तेलंगाना की गाड़ियों पर TS-${c} लिखा है; केंद्र की 12 मार्च 2024 की अधिसूचना से कोड TS से TG हुआ। पुराने TS-${c} नंबर चलते रहेंगे, बदलवाने की ज़रूरत नहीं।`;
const tgDistrict = ({ code, en, hi, phone, email, unitsEn = '', unitsHi = '', notesEn = [], notesHi = [] }) => {
  const n = code.slice(3);
  return {
    checked: 'Jan 2027',
    en: {
      rows: [['District office', `DTO ${en}${phone ? ` — phone ${phone}` : ''} · ${email}`], ...(unitsEn ? [['Unit offices', unitsEn]] : []), ['Old code', `TS-${n} (before March 2024)`]],
      notes: [...notesEn, TS_NOTE_EN(n), 'The Telangana directory lists the district office with its email address; write to it with your registration number if you cannot visit. Fees and most applications go through the Telangana transport portal or Parivahan.'],
      faq: [
        [`What is the contact of the ${code} RTO office?`, `As per the Telangana transport department directory, the district office is DTO ${en}${phone ? `, phone ${phone}` : ''}, email ${email}.${unitsEn ? ` Unit offices: ${unitsEn}.` : ''}`],
        [`Is TS-${n} the same as ${code}?`, `Yes. The Ministry of Road Transport changed Telangana's mark from TS to TG on 12 March 2024. New vehicles get ${code}; vehicles that already had TS-${n} keep it.`],
      ],
    },
    hi: {
      rows: [['ज़िला ऑफ़िस', `DTO ${hi}${phone ? ` — फ़ोन ${phone}` : ''} · ${email}`], ...(unitsHi ? [['यूनिट ऑफ़िस', unitsHi]] : []), ['पुराना कोड', `TS-${n} (मार्च 2024 से पहले)`]],
      notes: [...notesHi, TS_NOTE_HI(n), 'तेलंगाना की सूची में ज़िला ऑफ़िस का ईमेल दिया है; जा न सकें तो अपने गाड़ी नंबर के साथ इस पर लिख सकते हैं। फ़ीस और ज़्यादातर आवेदन तेलंगाना परिवहन पोर्टल या Parivahan से होते हैं।'],
      faq: [
        [`${code} RTO ऑफ़िस का संपर्क क्या है?`, `तेलंगाना परिवहन विभाग की सूची के अनुसार ज़िले का ऑफ़िस DTO ${hi} है${phone ? `, फ़ोन ${phone}` : ''}, ईमेल ${email}।${unitsHi ? ` यूनिट ऑफ़िस: ${unitsHi}।` : ''}`],
        [`क्या TS-${n} और ${code} एक ही हैं?`, `हाँ। सड़क परिवहन मंत्रालय ने 12 मार्च 2024 को तेलंगाना का निशान TS से बदलकर TG किया। नई गाड़ियों को ${code} मिलता है; जिनके पास TS-${n} है, उनका नंबर वही रहता है।`],
      ],
    },
    sources: [TG_DIR, TG_GAZ],
  };
};

const HYD_ZONES_EN = 'Central (Khairatabad) 040-23312895 · North (Secunderabad) 040-27742568 · East (Malakpet) 040-24548999 · South (Bandlaguda) 040-24442726 · West (Tolichowki) 040-23525253';
const HYD_ZONES_HI = 'सेंट्रल (खैरताबाद) 040-23312895 · नॉर्थ (सिकंदराबाद) 040-27742568 · ईस्ट (मलकपेट) 040-24548999 · साउथ (बंडलागुडा) 040-24442726 · वेस्ट (टोलीचौकी) 040-23525253';

const hydSouth = (code, old) => ({
  checked: 'Jan 2027',
  en: {
    rows: [
      ['Office', 'RTO Hyderabad South Zone (Bandlaguda)'],
      ['Phone', '040-24442726'],
      ['Email', 'rto-sz-td@telangana.gov.in'],
      ...(old ? [['Code status', 'Old code from undivided Andhra Pradesh; no new AP-12 numbers are given']] : [['Old code', 'TS-12 (before March 2024); AP-12 before Telangana was formed']]),
      ['All five Hyderabad zones', HYD_ZONES_EN],
    ],
    notes: [
      'Hyderabad district has five RTO zones in the Telangana directory. The south zone office is listed at Bandlaguda; older code lists name this office Kishanbagh, so look for it at Bandlaguda.',
      ...(old
        ? ['An AP-12 vehicle is still valid on the road; the number does not have to be changed because Telangana now uses TG. For RC work (transfer, address change, NOC, hypothecation) the record is with the Hyderabad South Zone office, which gives TG-12 to new vehicles.']
        : [TS_NOTE_EN('12')]),
      'Driving tests for Hyderabad are also held at the Nagole driving test track, which the directory lists separately. Check your slot letter for the place before you go.',
    ],
    faq: [
      [`What is the phone number of the ${code} RTO office?`, 'As per the Telangana transport department directory, RTO Hyderabad South Zone (Bandlaguda) can be reached on 040-24442726, email rto-sz-td@telangana.gov.in.'],
      old
        ? ['Where do I go for an AP-12 vehicle now?', 'AP-12 was the Hyderabad South zone code before Telangana was formed. The record is now with RTO Hyderabad South Zone, Bandlaguda (040-24442726), which gives TG-12 to new vehicles.']
        : ['Is TS-12 the same as TG-12?', 'Yes. The Ministry of Road Transport changed Telangana\'s mark from TS to TG on 12 March 2024. New vehicles get TG-12; vehicles that already had TS-12 (or AP-12) keep their number.'],
    ],
  },
  hi: {
    rows: [
      ['ऑफ़िस', 'RTO हैदराबाद साउथ ज़ोन (बंडलागुडा)'],
      ['फ़ोन', '040-24442726'],
      ['ईमेल', 'rto-sz-td@telangana.gov.in'],
      ...(old ? [['कोड की स्थिति', 'संयुक्त आंध्र प्रदेश के समय का पुराना कोड; अब नए AP-12 नंबर नहीं मिलते']] : [['पुराना कोड', 'TS-12 (मार्च 2024 से पहले); तेलंगाना बनने से पहले AP-12']]),
      ['हैदराबाद के पाँचों ज़ोन', HYD_ZONES_HI],
    ],
    notes: [
      'तेलंगाना की सूची में हैदराबाद ज़िले के पाँच RTO ज़ोन हैं। साउथ ज़ोन का ऑफ़िस बंडलागुडा में लिखा है; पुरानी कोड सूचियों में इसका नाम किशनबाग़ है, इसलिए इसे बंडलागुडा में ढूँढें।',
      ...(old
        ? ['AP-12 नंबर वाली गाड़ी आज भी पूरी तरह वैध है; तेलंगाना में TG आने से नंबर बदलवाना ज़रूरी नहीं। RC के काम (ट्रांसफ़र, पता बदलना, NOC, लोन की एंट्री) के लिए रिकॉर्ड हैदराबाद साउथ ज़ोन ऑफ़िस में है, जो नई गाड़ियों को TG-12 देता है।']
        : [TS_NOTE_HI('12')]),
      'हैदराबाद के ड्राइविंग टेस्ट नागोल ड्राइविंग टेस्ट ट्रैक पर भी होते हैं, जिसे सूची में अलग से दिखाया गया है। जाने से पहले अपनी स्लॉट की पर्ची में जगह देख लें।',
    ],
    faq: [
      [`${code} RTO ऑफ़िस का फ़ोन नंबर क्या है?`, 'तेलंगाना परिवहन विभाग की सूची के अनुसार RTO हैदराबाद साउथ ज़ोन (बंडलागुडा) का फ़ोन 040-24442726 और ईमेल rto-sz-td@telangana.gov.in है।'],
      old
        ? ['AP-12 गाड़ी के काम के लिए अब कहाँ जाएँ?', 'AP-12 तेलंगाना बनने से पहले हैदराबाद साउथ ज़ोन का कोड था। अब रिकॉर्ड RTO हैदराबाद साउथ ज़ोन, बंडलागुडा (040-24442726) में है, जो नई गाड़ियों को TG-12 देता है।']
        : ['क्या TS-12 और TG-12 एक ही हैं?', 'हाँ। सड़क परिवहन मंत्रालय ने 12 मार्च 2024 को तेलंगाना का निशान TS से बदलकर TG किया। नई गाड़ियों को TG-12 मिलता है; जिनके पास TS-12 (या AP-12) है, उनका नंबर वही रहता है।'],
    ],
  },
  sources: old ? [TG_DIR] : [TG_DIR, TG_GAZ],
});

const TG = {
  'TG-01': tgDistrict({
    code: 'TG-01', en: 'Adilabad', hi: 'आदिलाबाद', phone: '08732-226562', email: 'dto-adb-td@telangana.gov.in',
    notesEn: ['The old Adilabad district was split in 2016. Nirmal, Mancherial and Komaram Bheem (Asifabad) now have their own district transport offices in the Telangana directory, so vehicles from those districts no longer go to the Adilabad office.'],
    notesHi: ['पुराना आदिलाबाद ज़िला 2016 में बँटा। तेलंगाना की सूची में अब निर्मल, मंचेरियल और कोमराम भीम (आसिफ़ाबाद) के अपने ज़िला परिवहन ऑफ़िस हैं, इसलिए उन ज़िलों की गाड़ियाँ अब आदिलाबाद ऑफ़िस नहीं आतीं।'],
  }),
  'TG-02': tgDistrict({
    code: 'TG-02', en: 'Karimnagar', hi: 'करीमनगर', phone: '', email: 'dto-knr-td@telangana.gov.in',
    unitsEn: 'Huzurabad (run by a Motor Vehicle Inspector)', unitsHi: 'हुज़ूराबाद (मोटर वाहन निरीक्षक का ऑफ़िस)',
    notesEn: ['Karimnagar district has the DTO office in Karimnagar town and a smaller unit office at Huzurabad. The directory gives no landline for the DTO office, only its email, so use that or the Telangana transport portal for questions.'],
    notesHi: ['करीमनगर ज़िले में करीमनगर शहर में DTO ऑफ़िस है और हुज़ूराबाद में एक छोटा यूनिट ऑफ़िस। सूची में DTO ऑफ़िस का लैंडलाइन नहीं, सिर्फ़ ईमेल दिया है, इसलिए सवाल के लिए वही या तेलंगाना परिवहन पोर्टल इस्तेमाल करें।'],
  }),
  'TG-12': hydSouth('TG-12', false),
  'TG-15': tgDistrict({
    code: 'TG-15', en: 'Sangareddy', hi: 'संगारेड्डी', phone: '', email: 'dto-srd-td@telangana.gov.in',
    unitsEn: 'Zaheerabad and Patancheru (each run by a Motor Vehicle Inspector)', unitsHi: 'ज़हीराबाद और पटानचेरु (दोनों में मोटर वाहन निरीक्षक का ऑफ़िस)',
    notesEn: ['Sangareddy district has three transport offices in the directory: the DTO office at Sangareddy and unit offices at Zaheerabad and Patancheru. Ask the DTO office which one covers your mandal.'],
    notesHi: ['सूची में संगारेड्डी ज़िले के तीन परिवहन ऑफ़िस हैं: संगारेड्डी में DTO ऑफ़िस और ज़हीराबाद व पटानचेरु में यूनिट ऑफ़िस। आपका मंडल किस ऑफ़िस में है, यह DTO ऑफ़िस से पूछ लें।'],
  }),
  'TG-26': tgDistrict({
    code: 'TG-26', en: 'Mahabubabad', hi: 'महबूबाबाद', phone: '', email: 'dto-mabd-td@telangana.gov.in',
    notesEn: ['Mahabubabad became a separate district in the 2016 reorganisation (it was part of Warangal before). Its own district transport office gives TG-26; Warangal and Hanumakonda have separate offices of their own.'],
    notesHi: ['महबूबाबाद 2016 के पुनर्गठन में अलग ज़िला बना (पहले यह वरंगल का हिस्सा था)। इसका अपना ज़िला परिवहन ऑफ़िस TG-26 देता है; वरंगल और हनुमकोंडा के अपने अलग ऑफ़िस हैं।'],
  }),
  'TG-38': tgDistrict({
    code: 'TG-38', en: 'Narayanpet', hi: 'नारायणपेट', phone: '', email: 'dto-nrpt-td@telangana.gov.in',
    notesEn: ['Narayanpet is one of Telangana\'s newer districts, formed in 2019 from Mahabubnagar. It has its own district transport office, so local vehicles no longer have to go to Mahabubnagar for registration.'],
    notesHi: ['नारायणपेट तेलंगाना के नए ज़िलों में से है, जो 2019 में महबूबनगर से अलग होकर बना। इसका अपना ज़िला परिवहन ऑफ़िस है, इसलिए यहाँ की गाड़ियों को रजिस्ट्रेशन के लिए अब महबूबनगर नहीं जाना पड़ता।'],
  }),
  'AP-12': hydSouth('AP-12', true),
};

// ───────────────────────── Tamil Nadu ─────────────────────────
// From the Monthly Information Booklet, March 2025: phone/email table, zone lists, unit offices, and
// "Regional Transport Office wise vehicular position as on 01.04.2025" (transport + non-transport = total).
const tnOffice = ({ code, en, hi, phone, email, zoneEn, zoneHi, unitsEn = '', unitsHi = '', veh, track, notesEn = [], notesHi = [] }) => ({
  checked: 'Jan 2027',
  en: {
    rows: [
      ['Office', `RTO ${en}`],
      ['Phone', phone],
      ['Email', email],
      ['Zone', zoneEn],
      ...(unitsEn ? [['Unit offices under it', unitsEn]] : []),
      ['Vehicles on its record (1 April 2025)', `${veh[2]} — ${veh[0]} transport, ${veh[1]} non-transport`],
      ...(track ? [['Driving test track', 'Yes, the office has its own test track']] : []),
    ],
    notes: [
      ...notesEn,
      `The vehicle count is from the Tamil Nadu transport department's own table of vehicles per RTO as on 1 April 2025. "Transport" means commercial vehicles such as taxis, goods vehicles and buses; "non-transport" means private vehicles such as two-wheelers and cars.`,
      'Most RC and licence work in Tamil Nadu starts online on the Parivahan portal; you then visit the office for the test or the vehicle check. Call first, because timings and officers change.',
    ],
    faq: [
      [`What is the phone number of the ${code} RTO office?`, `As per the Tamil Nadu transport department's information booklet, RTO ${en} (${code}) can be reached on ${phone}, email ${email}. It is in the ${zoneEn}.`],
      [`How many vehicles are registered at ${code}?`, `The department's table gives ${veh[2]} vehicles on the record of RTO ${en} as on 1 April 2025: ${veh[0]} transport and ${veh[1]} non-transport vehicles.`],
    ],
  },
  hi: {
    rows: [
      ['ऑफ़िस', `RTO ${hi}`],
      ['फ़ोन', phone],
      ['ईमेल', email],
      ['ज़ोन', zoneHi],
      ...(unitsHi ? [['इसके तहत यूनिट ऑफ़िस', unitsHi]] : []),
      ['रिकॉर्ड में गाड़ियाँ (1 अप्रैल 2025)', `${veh[2]} — ${veh[0]} कमर्शियल, ${veh[1]} निजी`],
      ...(track ? [['ड्राइविंग टेस्ट ट्रैक', 'हाँ, ऑफ़िस का अपना टेस्ट ट्रैक है']] : []),
    ],
    notes: [
      ...notesHi,
      'गाड़ियों की गिनती तमिलनाडु परिवहन विभाग की अपनी तालिका से है, जिसमें 1 अप्रैल 2025 तक हर RTO की गाड़ियाँ दी गई हैं। "कमर्शियल" यानी टैक्सी, माल गाड़ी और बस जैसी ट्रांसपोर्ट गाड़ियाँ; "निजी" यानी स्कूटर-बाइक और कार जैसी गाड़ियाँ।',
      'तमिलनाडु में RC और लाइसेंस का ज़्यादातर काम Parivahan पोर्टल पर ऑनलाइन शुरू होता है; फिर टेस्ट या गाड़ी की जाँच के लिए ऑफ़िस जाना होता है। पहले फ़ोन कर लें, क्योंकि समय और अधिकारी बदलते रहते हैं।',
    ],
    faq: [
      [`${code} RTO ऑफ़िस का फ़ोन नंबर क्या है?`, `तमिलनाडु परिवहन विभाग की सूचना पुस्तिका के अनुसार RTO ${hi} (${code}) का फ़ोन ${phone} और ईमेल ${email} है। यह ${zoneHi} में आता है।`],
      [`${code} में कितनी गाड़ियाँ रजिस्टर हैं?`, `विभाग की तालिका के अनुसार 1 अप्रैल 2025 तक RTO ${hi} के रिकॉर्ड में ${veh[2]} गाड़ियाँ थीं: ${veh[0]} कमर्शियल और ${veh[1]} निजी।`],
    ],
  },
  sources: [TN_BOOK],
});

const TN = {
  'TN-13': tnOffice({
    code: 'TN-13', en: 'Ambattur', hi: 'अंबत्तूर', phone: '044-23450027', email: 'rtotn13@nic.in',
    zoneEn: 'Chennai North zone', zoneHi: 'चेन्नई नॉर्थ ज़ोन', veh: ['10,543', '4,54,090', '4,64,633'], track: false,
    notesEn: ['Ambattur is one of nine RTOs in the Chennai North zone. The booklet\'s table of upgraded offices shows it working as a full RTO from 19 February 2014 (G.O.Ms.No.934, Home (Tr.VII), 29 October 2013).', 'The booklet lists no own driving test track at Ambattur, so ask the office where your test will be held.'],
    notesHi: ['अंबत्तूर चेन्नई नॉर्थ ज़ोन के नौ RTO में से एक है। पुस्तिका की "अपग्रेड हुए ऑफ़िस" वाली तालिका के अनुसार यह 19 फ़रवरी 2014 से पूरे RTO के रूप में काम कर रहा है (G.O.Ms.No.934, गृह (Tr.VII), 29 अक्टूबर 2013)।', 'पुस्तिका में अंबत्तूर का अपना ड्राइविंग टेस्ट ट्रैक नहीं लिखा है, इसलिए ऑफ़िस से पूछ लें कि टेस्ट कहाँ होगा।'],
  }),
  'TN-28': tnOffice({
    code: 'TN-28', en: 'Namakkal (North)', hi: 'नामक्कल (नॉर्थ)', phone: '04286-280895', email: 'rtotn28@nic.in',
    zoneEn: 'Erode zone', zoneHi: 'ईरोड ज़ोन', unitsEn: 'Rasipuram (TN-28Z) — 04287-290100', unitsHi: 'रासीपुरम (TN-28Z) — 04287-290100',
    veh: ['41,225', '2,47,692', '2,88,917'], track: true,
    notesEn: ['Namakkal town has two RTOs: North (TN-28) and South (TN-88, phone 04286-275488). The Rasipuram unit office works under Namakkal North.'],
    notesHi: ['नामक्कल शहर में दो RTO हैं: नॉर्थ (TN-28) और साउथ (TN-88, फ़ोन 04286-275488)। रासीपुरम का यूनिट ऑफ़िस नामक्कल नॉर्थ के तहत काम करता है।'],
  }),
  'TN-34': tnOffice({
    code: 'TN-34', en: 'Tiruchengode', hi: 'तिरुचेंगोडु', phone: '04288-282322', email: 'rtotn34@nic.in',
    zoneEn: 'Erode zone', zoneHi: 'ईरोड ज़ोन', unitsEn: 'Kumarapalayam (TN-34MA)', unitsHi: 'कुमारपालयम (TN-34MA)',
    veh: ['8,376', '2,88,310', '2,96,686'], track: true,
    notesEn: ['Tiruchengode is in Namakkal district but is a separate RTO from Namakkal town. Kumarapalayam, across the river from Bhavani, has its own unit office with the series TN-34MA.'],
    notesHi: ['तिरुचेंगोडु नामक्कल ज़िले में है, पर नामक्कल शहर से अलग RTO है। भवानी के सामने नदी पार कुमारपालयम का अपना यूनिट ऑफ़िस है, जिसकी सीरीज़ TN-34MA है।'],
  }),
  'TN-59': tnOffice({
    code: 'TN-59', en: 'Madurai (North)', hi: 'मदुरै (नॉर्थ)', phone: '0452-2569181', email: 'rtotn59@nic.in',
    zoneEn: 'Madurai zone', zoneHi: 'मदुरै ज़ोन', unitsEn: 'Melur (TN-59Z) — 0452-2418100 · Vadipatti (TN-59V) — 0454-3255454', unitsHi: 'मेलूर (TN-59Z) — 0452-2418100 · वाडिपट्टी (TN-59V) — 0454-3255454',
    veh: ['13,042', '5,50,031', '5,63,073'], track: false,
    notesEn: ['Madurai city has three RTOs in the booklet: North (TN-59), South and Central. Madurai North is the biggest of them by vehicles on record. Melur and Vadipatti unit offices work under it, with their own series letters.'],
    notesHi: ['पुस्तिका में मदुरै शहर के तीन RTO हैं: नॉर्थ (TN-59), साउथ और सेंट्रल। रिकॉर्ड की गाड़ियों के हिसाब से मदुरै नॉर्थ इनमें सबसे बड़ा है। मेलूर और वाडिपट्टी के यूनिट ऑफ़िस इसके तहत अपनी अलग सीरीज़ के अक्षरों के साथ काम करते हैं।'],
  }),
  'TN-65': tnOffice({
    code: 'TN-65', en: 'Ramanathapuram', hi: 'रामनाथपुरम', phone: '04567-230722', email: 'rtotn65@nic.in',
    zoneEn: 'Virudhunagar zone', zoneHi: 'विरुधुनगर ज़ोन', unitsEn: 'Paramakudi (TN-65Z) — 04564-225345', unitsHi: 'परमकुडी (TN-65Z) — 04564-225345',
    veh: ['22,910', '3,11,974', '3,34,884'], track: true,
    notesEn: ['The booklet calls this office "RTO Ramnad", the short name of Ramanathapuram. Paramakudi has a unit office under it with the series TN-65Z, so people from that side can go there for many jobs.'],
    notesHi: ['पुस्तिका में इस ऑफ़िस को "RTO रामनाड" लिखा है, जो रामनाथपुरम का छोटा नाम है। परमकुडी में इसके तहत TN-65Z सीरीज़ वाला यूनिट ऑफ़िस है, इसलिए उस तरफ़ के लोग कई काम वहीं करा सकते हैं।'],
  }),
  'TN-95': tnOffice({
    code: 'TN-95', en: 'Sivakasi', hi: 'शिवकाशी', phone: '04562-230023', email: 'rto.tn95@nic.in',
    zoneEn: 'Virudhunagar zone', zoneHi: 'विरुधुनगर ज़ोन', veh: ['8,275', '7,447', '15,722'], track: true,
    notesEn: ['Sivakasi is a young RTO: the booklet shows it working as an RTO from 8 March 2017, and a government order of 26 November 2017 (G.O.Ms.No.867) sanctioned its own building and driving test track. Being new helps explain why far fewer vehicles are on its record than at older offices.'],
    notesHi: ['शिवकाशी नया RTO है: पुस्तिका के अनुसार यह 8 मार्च 2017 से RTO के रूप में काम कर रहा है, और 26 नवंबर 2017 के सरकारी आदेश (G.O.Ms.No.867) से इसकी अपनी इमारत और ड्राइविंग टेस्ट ट्रैक मंज़ूर हुआ। नया होना एक कारण है कि इसके रिकॉर्ड में पुराने ऑफ़िसों से काफ़ी कम गाड़ियाँ हैं।'],
  }),
};

// ───────────────────────── Puducherry ─────────────────────────
const PY = {
  'PY-03': {
    checked: 'Jan 2027',
    en: {
      rows: [
        ['Office', 'Regional Transport Unit Office, Mahe (run by an Assistant Motor Vehicle Inspector)'],
        ['Address', 'Transport Unit Office, Civil Station, Mahe'],
        ['Phone', '0490-2332560'],
        ['Head office', 'Transport Department, 100 Feet Road, Ozhandhaikeerapalayam, Mudaliarpet, Puducherry · RTO Puducherry 0413-2280170'],
      ],
      notes: [
        'Mahe is a small part of the Union Territory of Puducherry that lies inside Kerala, far from Puducherry town. Its vehicles get the Puducherry code PY-03, not a Kerala KL code, and the paperwork follows Puducherry\'s rules.',
        'The Mahe office is a unit office, not a full RTO. Routine work is done there; for anything the unit office cannot do, the Puducherry department\'s regional office decides. Call 0490-2332560 first.',
        'If a Mahe vehicle is kept in Kerala for more than 12 months, the Motor Vehicles Act (section 47) asks for it to be registered in Kerala; that starts with an NOC from the Mahe office.',
      ],
      faq: [
        ['Where is the PY-03 RTO office?', 'As per the Puducherry Transport Department, PY-03 is served by the Transport Unit Office at the Civil Station, Mahe, phone 0490-2332560.'],
        ['Why does Mahe use a PY code in Kerala?', 'Mahe is part of the Union Territory of Puducherry, even though it is surrounded by Kerala. So its vehicles are registered by the Puducherry transport department with the code PY-03.'],
      ],
    },
    hi: {
      rows: [
        ['ऑफ़िस', 'क्षेत्रीय परिवहन यूनिट ऑफ़िस, माहे (सहायक मोटर वाहन निरीक्षक का ऑफ़िस)'],
        ['पता', 'ट्रांसपोर्ट यूनिट ऑफ़िस, सिविल स्टेशन, माहे'],
        ['फ़ोन', '0490-2332560'],
        ['मुख्य ऑफ़िस', 'परिवहन विभाग, 100 फ़ीट रोड, ओझंदैकीरपालयम, मुदलियारपेट, पुदुचेरी · RTO पुदुचेरी 0413-2280170'],
      ],
      notes: [
        'माहे केंद्रशासित प्रदेश पुदुचेरी का एक छोटा हिस्सा है, जो पुदुचेरी शहर से बहुत दूर केरल के अंदर है। यहाँ की गाड़ियों को केरल का KL कोड नहीं, पुदुचेरी का PY-03 कोड मिलता है, और काग़ज़ी काम पुदुचेरी के नियमों से होता है।',
        'माहे का ऑफ़िस यूनिट ऑफ़िस है, पूरा RTO नहीं। रोज़ का काम वहीं होता है; जो काम यूनिट ऑफ़िस नहीं कर सकता, उसका फ़ैसला पुदुचेरी विभाग का क्षेत्रीय ऑफ़िस करता है। पहले 0490-2332560 पर फ़ोन कर लें।',
        'माहे की गाड़ी 12 महीने से ज़्यादा केरल में रहे तो मोटर वाहन अधिनियम (धारा 47) के अनुसार उसे केरल में रजिस्टर कराना होता है; इसकी शुरुआत माहे ऑफ़िस से NOC लेकर होती है।',
      ],
      faq: [
        ['PY-03 का RTO ऑफ़िस कहाँ है?', 'पुदुचेरी परिवहन विभाग के अनुसार PY-03 का काम सिविल स्टेशन, माहे के ट्रांसपोर्ट यूनिट ऑफ़िस में होता है, फ़ोन 0490-2332560।'],
        ['केरल में होते हुए भी माहे का कोड PY क्यों है?', 'माहे केंद्रशासित प्रदेश पुदुचेरी का हिस्सा है, भले ही चारों ओर केरल है। इसलिए यहाँ की गाड़ियाँ पुदुचेरी परिवहन विभाग में PY-03 कोड से रजिस्टर होती हैं।'],
      ],
    },
    sources: [PY_DIR],
  },
};

export const RTO_OFFICE_SOUTH = { ...KL, ...KA, ...TG, ...TN, ...PY };
