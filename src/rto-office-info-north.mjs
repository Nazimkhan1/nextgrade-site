/**
 * RTO office details, north India (1 Jan 2027): Haryana, Himachal, Uttarakhand, Delhi, Jharkhand.
 * Same shape and rules as src/rto-office-info.mjs: only facts found in an official source (state transport department,
 * district NIC website); text in our own words; a fact we could not check is left out — never a guessed address or phone.
 * Officer names and personal mobiles are left out on purpose (they change with transfers).
 *
 * Haryana: the department site (haryanatransport.gov.in) did not open for us on 1 Jan 2027, so its telephone directory and
 * "Where to apply" pages were read from the search-engine copy (seen: 'search copy, 2025').
 * Not covered (nothing we could check ties the code to an office, or only an officer's mobile was listed):
 * HR-99, PB-13, PB-19, PB-32, PB-65, JH-03, BR-10, BR-22, BR-26, BR-27, BR-32, BR-55.
 */

const HR_DIR = { url: 'https://haryanatransport.gov.in/en/telephone-directory', en: 'Haryana Transport Department — telephone directory (offices and registration series)', hi: 'हरियाणा परिवहन विभाग — टेलीफ़ोन डायरेक्टरी (ऑफ़िस और रजिस्ट्रेशन सीरीज़)', seen: 'search copy, 2025' };
const HR_WHERE = { url: 'https://haryanatransport.gov.in/en/content/where-apply-1', en: 'Haryana Transport Department — where to apply', hi: 'हरियाणा परिवहन विभाग — कहाँ आवेदन करें', seen: 'search copy, 2025' };
const HR_FAQ = { url: 'https://haryanatransport.gov.in/en/faq-page', en: 'Haryana Transport Department — FAQ (who registers which vehicle)', hi: 'हरियाणा परिवहन विभाग — FAQ (कौन-सी गाड़ी कौन रजिस्टर करता है)', seen: 'search copy, 2025' };
const HR_NEW = { url: 'https://haryanatransport.gov.in/en/content/registration-new-motor-vehicle', en: 'Haryana Transport Department — registration of a new motor vehicle', hi: 'हरियाणा परिवहन विभाग — नई गाड़ी का रजिस्ट्रेशन', seen: 'search copy, 2025' };

// Haryana: the same two rules apply to every code, so they are shared notes
const HR_RULE = {
  en: 'In Haryana the Sub-Divisional Officer (Civil) — SDO(C), the SDM\'s office — is the registering authority for every vehicle except transport vehicles, and for vehicles with up to 6+1 seats. The Secretary of the Regional Transport Authority (RTA) registers the rest, mainly goods and passenger transport vehicles. Licences are split the same way: SDO(C) for ordinary vehicles, RTA for transport vehicles and buses.',
  hi: 'हरियाणा में उप-मंडल अधिकारी (नागरिक) — SDO(C), यानी SDM ऑफ़िस — ट्रांसपोर्ट गाड़ियों को छोड़कर बाक़ी सभी गाड़ियों और 6+1 सीट तक की गाड़ियों का रजिस्ट्रेशन करता है। बाक़ी गाड़ियाँ, ख़ासकर माल और सवारी ढोने वाली ट्रांसपोर्ट गाड़ियाँ, क्षेत्रीय परिवहन प्राधिकरण (RTA) के सचिव रजिस्टर करते हैं। लाइसेंस भी इसी तरह बँटे हैं: आम गाड़ियों का SDO(C), ट्रांसपोर्ट गाड़ियों और बसों का RTA।',
};
const HR_NEWCAR = {
  en: 'A new vehicle has to be put up for registration within seven days of delivery (travel time not counted). For a new private vehicle the dealer applies on the VAHAN portal, the number comes from VAHAN, and the dealer must fit the high-security number plate (HSRP) before the vehicle leaves the showroom.',
  hi: 'नई गाड़ी का रजिस्ट्रेशन डिलीवरी के सात दिन के अंदर करवाना होता है (रास्ते का समय नहीं गिना जाता)। नई निजी गाड़ी के लिए डीलर VAHAN पोर्टल पर आवेदन करता है, नंबर VAHAN से मिलता है, और शोरूम से निकलने से पहले हाई-सिक्योरिटी नंबर प्लेट (HSRP) लगवाना डीलर की ज़िम्मेदारी है।',
};

const hr = ({ code, offEn, offHi, phone, districtEn, districtHi, seriesEn, seriesHi, notesEn = [], notesHi = [], faqEn, faqHi, sources = [] }) => ({
  checked: 'Jan 2027',
  en: {
    rows: [['Office', offEn], ...(phone ? [['Office phone', phone]] : []), [`Other series in ${districtEn}`, seriesEn]],
    notes: [...notesEn, HR_RULE.en, HR_NEWCAR.en],
    faq: [[`Which office issues ${code} numbers?`, faqEn]],
  },
  hi: {
    rows: [['ऑफ़िस', offHi], ...(phone ? [['ऑफ़िस फ़ोन', phone]] : []), [`${districtHi} की दूसरी सीरीज़`, seriesHi]],
    notes: [...notesHi, HR_RULE.hi, HR_NEWCAR.hi],
    faq: [[`${code} नंबर कौन-सा ऑफ़िस देता है?`, faqHi]],
  },
  sources: [HR_DIR, HR_WHERE, HR_FAQ, HR_NEW, ...sources],
});

const GGN_SERIES_EN = 'HR-26 SDO(C) Gurugram North (0124-2321808) · HR-72 SDO(C) Gurugram South (0124-2225042) · HR-76 SDO(C) Pataudi (0124-2672900) · HR-55 RTA Gurugram (0124-2224444)';
const GGN_SERIES_HI = 'HR-26 SDO(C) गुरुग्राम उत्तर (0124-2321808) · HR-72 SDO(C) गुरुग्राम दक्षिण (0124-2225042) · HR-76 SDO(C) पटौदी (0124-2672900) · HR-55 RTA गुरुग्राम (0124-2224444)';
const DADRI_EN = 'HR-19 SDO(C) Charkhi Dadri (01250-220053) · HR-84 RTA Charkhi Dadri (01250-221023) · HR-88';
const DADRI_HI = 'HR-19 SDO(C) चरखी दादरी (01250-220053) · HR-84 RTA चरखी दादरी (01250-221023) · HR-88';

// Himachal: district tables of Registering & Licensing Authorities (R&LA) on himachal.nic.in, opened 1 Jan 2027
const HP_SHIMLA = { url: 'https://himachal.nic.in/ControlsAsync/ViewFTPFile?qs=KI3gZ53zz1yE7zQVTWhaOzP+eb3cLZ68p63GiWXU6hwk6rioqTWavU1B1TumqSFVg7jGeWOT1iWSJ6bXOrTSK1jbdKPRxeP+', en: 'HP Transport Department — RTO/R&LA list, Shimla district (PDF)', hi: 'हिमाचल परिवहन विभाग — RTO/R&LA सूची, शिमला ज़िला (PDF)', seen: 'Jan 2027' };
const HP_KANGRA = { url: 'https://himachal.nic.in/ControlsAsync/ViewFTPFile?qs=KI3gZ53zz1yE7zQVTWhaOzP+eb3cLZ68p63GiWXU6hweLkSvDI7nQr6AeaBEPkok73k6uWdnr3jCMD2fTeKjrHf4DbVs5zWU', en: 'HP Transport Department — RTO/R&LA list, Kangra district (PDF)', hi: 'हिमाचल परिवहन विभाग — RTO/R&LA सूची, कांगड़ा ज़िला (PDF)', seen: 'Jan 2027' };
const HP_RTOS = { url: 'https://himachal.nic.in/ControlsAsync/ViewFTPFile?qs=KI3gZ53zz1yE7zQVTWhaOzP+eb3cLZ68p63GiWXU6hxm0YUJhNIkLEa24lB+9Y33w1YrgWB6l6Dit4G+AgZCHsPSMlioIVV1', en: 'HP Transport Department — list of Regional Transport Offices (PDF)', hi: 'हिमाचल परिवहन विभाग — क्षेत्रीय परिवहन कार्यालयों की सूची (PDF)', seen: 'Jan 2027' };
const HP_RULE = {
  en: 'Himachal has two kinds of offices with their own codes: the SDO (Civil) of each sub-division works as the Registering and Licensing Authority (R&LA), and the Regional Transport Officer (RTO) of the district has a separate code. The department\'s lists give every office its own code, address and email.',
  hi: 'हिमाचल में दो तरह के ऑफ़िस के अपने-अपने कोड हैं: हर उप-मंडल का SDO (नागरिक) रजिस्ट्रेशन एवं लाइसेंसिंग अथॉरिटी (R&LA) का काम करता है, और ज़िले के क्षेत्रीय परिवहन अधिकारी (RTO) का कोड अलग होता है। विभाग की सूची में हर ऑफ़िस का अपना कोड, पता और ईमेल दिया है।',
};

// Uttarakhand: office pages on transport.uk.gov.in, opened 1 Jan 2027
const UK_SRO = (slug, en, hi) => ({ url: `https://transport.uk.gov.in/organization/office-${slug}/`, en: `Uttarakhand Transport Department — ${en} office page`, hi: `उत्तराखंड परिवहन विभाग — ${hi} ऑफ़िस का पेज`, seen: 'Jan 2027' });
const UK_RO = { url: 'https://transport.uk.gov.in/organization-type/regional-offices/', en: 'Uttarakhand Transport Department — regional offices', hi: 'उत्तराखंड परिवहन विभाग — क्षेत्रीय कार्यालय', seen: 'Jan 2027' };
const UK_RULE = {
  en: 'Uttarakhand was formed on 9 November 2000, so vehicles registered before that date carry the old Uttar Pradesh-era series listed by the department, not the UK code. Their papers are still handled by the same office.',
  hi: 'उत्तराखंड 9 नवंबर 2000 को बना, इसलिए उससे पहले रजिस्टर हुई गाड़ियों पर UK कोड नहीं, बल्कि विभाग की सूची में दी गई पुरानी (उत्तर प्रदेश के समय की) सीरीज़ होती है। उनका काम भी इसी ऑफ़िस में होता है।',
};

export const RTO_OFFICE_NORTH = {
  // ---------- Haryana ----------
  'HR-04': hr({
    code: 'HR-04', offEn: 'SDO(C) Naraingarh, Ambala district', offHi: 'SDO(C) नारायणगढ़, अंबाला ज़िला', phone: '01734-284008',
    districtEn: 'Ambala district', districtHi: 'अंबाला ज़िले', seriesEn: 'HR-01 SDO(C) Ambala · HR-54 SDO(C) Barara · HR-37 RTA Ambala', seriesHi: 'HR-01 SDO(C) अंबाला · HR-54 SDO(C) बराड़ा · HR-37 RTA अंबाला',
    faqEn: 'The Haryana transport department lists HR-04 under SDO(C) Naraingarh in Ambala district, office phone 01734-284008. Transport vehicles of the district are registered by RTA Ambala (HR-37).',
    faqHi: 'हरियाणा परिवहन विभाग की सूची में HR-04 अंबाला ज़िले के SDO(C) नारायणगढ़ का कोड है, ऑफ़िस फ़ोन 01734-284008। ज़िले की ट्रांसपोर्ट गाड़ियाँ RTA अंबाला (HR-37) में रजिस्टर होती हैं।',
  }),
  'HR-06': hr({
    code: 'HR-06', offEn: 'SDO(C) Panipat', offHi: 'SDO(C) पानीपत', phone: '0180-2651303',
    districtEn: 'Panipat district', districtHi: 'पानीपत ज़िले', seriesEn: 'HR-60 and HR-67 are also listed for Panipat district · RTA Panipat 0180-2668668 · SDO(C) Samalkha 0180-2571100', seriesHi: 'पानीपत ज़िले के लिए HR-60 और HR-67 भी दर्ज हैं · RTA पानीपत 0180-2668668 · SDO(C) समालखा 0180-2571100',
    faqEn: 'HR-06 is the series of SDO(C) Panipat (office phone 0180-2651303) in the Haryana transport department\'s directory. Transport vehicles go to RTA Panipat (0180-2668668).',
    faqHi: 'हरियाणा परिवहन विभाग की डायरेक्टरी में HR-06 SDO(C) पानीपत की सीरीज़ है (ऑफ़िस फ़ोन 0180-2651303)। ट्रांसपोर्ट गाड़ियों का काम RTA पानीपत (0180-2668668) में होता है।',
  }),
  'HR-10': hr({
    code: 'HR-10', offEn: 'SDO(C) Sonipat', offHi: 'SDO(C) सोनीपत', phone: '0130-2222100',
    districtEn: 'Sonipat district', districtHi: 'सोनीपत ज़िले', seriesEn: 'HR-11, HR-42, HR-79 · HR-69 RTA Sonipat (0130-2221937)', seriesHi: 'HR-11, HR-42, HR-79 · HR-69 RTA सोनीपत (0130-2221937)',
    notesEn: ['HR-10 is an old, busy series: the department announced the opening of the HR10AS series for Sonipat on 28 May 2024.'],
    notesHi: ['HR-10 पुरानी और भरी-पूरी सीरीज़ है: विभाग ने सोनीपत के लिए HR10AS सीरीज़ 28 मई 2024 को खोलने की सूचना दी थी।'],
    faqEn: 'HR-10 belongs to SDO(C) Sonipat (office phone 0130-2222100) as per the Haryana transport department. Transport vehicles of Sonipat district are registered by RTA Sonipat, HR-69.',
    faqHi: 'हरियाणा परिवहन विभाग के अनुसार HR-10 SDO(C) सोनीपत का कोड है (ऑफ़िस फ़ोन 0130-2222100)। सोनीपत ज़िले की ट्रांसपोर्ट गाड़ियाँ RTA सोनीपत (HR-69) में रजिस्टर होती हैं।',
    sources: [{ url: 'https://haryanatransport.gov.in/en/content/opening-series-hr10as-sonipat-28052024-1200-noon-0', en: 'Haryana Transport Department — opening of series HR10AS (Sonipat), 28 May 2024', hi: 'हरियाणा परिवहन विभाग — HR10AS सीरीज़ (सोनीपत) खुलने की सूचना, 28 मई 2024', seen: 'search copy, 2025' }],
  }),
  'HR-19': hr({
    code: 'HR-19', offEn: 'SDO(C) Charkhi Dadri', offHi: 'SDO(C) चरखी दादरी', phone: '01250-220053',
    districtEn: 'Charkhi Dadri district', districtHi: 'चरखी दादरी ज़िले', seriesEn: DADRI_EN, seriesHi: DADRI_HI,
    faqEn: 'HR-19 is the series of SDO(C) Charkhi Dadri, office phone 01250-220053. Commercial and other transport vehicles of the district get HR-84 from RTA Charkhi Dadri (01250-221023).',
    faqHi: 'HR-19 SDO(C) चरखी दादरी की सीरीज़ है, ऑफ़िस फ़ोन 01250-220053। ज़िले की कमर्शियल और दूसरी ट्रांसपोर्ट गाड़ियों को RTA चरखी दादरी (01250-221023) से HR-84 मिलता है।',
  }),
  'HR-25': hr({
    code: 'HR-25', offEn: 'SDO(C) Dabwali (Mandi Dabwali), Sirsa district', offHi: 'SDO(C) डबवाली (मंडी डबवाली), सिरसा ज़िला', phone: '01668-222997',
    districtEn: 'Sirsa district', districtHi: 'सिरसा ज़िले', seriesEn: 'HR-24, HR-44 · HR-57 RTA Sirsa (01666-244025)', seriesHi: 'HR-24, HR-44 · HR-57 RTA सिरसा (01666-244025)',
    faqEn: 'HR-25 belongs to SDO(C) Dabwali in Sirsa district, office phone 01668-222997. Transport vehicles of Sirsa district are registered by RTA Sirsa, HR-57 (01666-244025).',
    faqHi: 'HR-25 सिरसा ज़िले के SDO(C) डबवाली का कोड है, ऑफ़िस फ़ोन 01668-222997। सिरसा ज़िले की ट्रांसपोर्ट गाड़ियाँ RTA सिरसा (HR-57, 01666-244025) में रजिस्टर होती हैं।',
  }),
  'HR-26': hr({
    code: 'HR-26', offEn: 'SDO(C) Gurugram North', offHi: 'SDO(C) गुरुग्राम उत्तर', phone: '0124-2321808',
    districtEn: 'Gurugram district', districtHi: 'गुरुग्राम ज़िले', seriesEn: GGN_SERIES_EN, seriesHi: GGN_SERIES_HI,
    notesEn: ['Gurugram has four registration series: which one a private vehicle gets depends on the sub-division (north, south or Pataudi) where the owner lives. HR-26 is one of the busiest series in the state; the department announced the HR26FL series for SDM Gurugram on 2 July 2024.'],
    notesHi: ['गुरुग्राम में चार रजिस्ट्रेशन सीरीज़ हैं: निजी गाड़ी को कौन-सी मिलेगी, यह मालिक के उप-मंडल (उत्तर, दक्षिण या पटौदी) पर निर्भर है। HR-26 राज्य की सबसे ज़्यादा चलने वाली सीरीज़ में से है; विभाग ने SDM गुरुग्राम के लिए HR26FL सीरीज़ 2 जुलाई 2024 को खोलने की सूचना दी थी।'],
    faqEn: 'HR-26 numbers are issued by SDO(C) Gurugram North (office phone 0124-2321808), as per the Haryana transport department. Gurugram South uses HR-72, Pataudi HR-76, and transport vehicles get HR-55 from RTA Gurugram.',
    faqHi: 'हरियाणा परिवहन विभाग के अनुसार HR-26 नंबर SDO(C) गुरुग्राम उत्तर देता है (ऑफ़िस फ़ोन 0124-2321808)। गुरुग्राम दक्षिण का कोड HR-72, पटौदी का HR-76 है, और ट्रांसपोर्ट गाड़ियों को RTA गुरुग्राम से HR-55 मिलता है।',
    sources: [{ url: 'https://haryanatransport.gov.in/en/content/opening-series-hr26fl-sdm-gurugram-02072024-1200-pm', en: 'Haryana Transport Department — opening of series HR26FL (SDM Gurugram), 2 July 2024', hi: 'हरियाणा परिवहन विभाग — HR26FL सीरीज़ (SDM गुरुग्राम) खुलने की सूचना, 2 जुलाई 2024', seen: 'search copy, 2025' }],
  }),
  'HR-32': hr({
    code: 'HR-32', offEn: 'SDO(C) Narwana, Jind district', offHi: 'SDO(C) नरवाना, जींद ज़िला', phone: '', // 1 Jan 2027: number not paired to Narwana in the source — left out
    districtEn: 'Jind district', districtHi: 'जींद ज़िले', seriesEn: 'HR-31, HR-33 and HR-56 (the department lists these with HR-32 under Jind district)', seriesHi: 'HR-31, HR-33 और HR-56 (विभाग ने इन्हें HR-32 के साथ जींद ज़िले में रखा है)',
    faqEn: 'HR-32 is the Narwana series of Jind district in the Haryana transport department\'s directory; call the Jind district transport office for the current Narwana number.',
    faqHi: 'हरियाणा परिवहन विभाग की डायरेक्टरी में HR-32 जींद ज़िले की नरवाना सीरीज़ है; नरवाना ऑफ़िस का ताज़ा नंबर जींद ज़िले के परिवहन ऑफ़िस से पूछें।',
  }),
  'HR-55': hr({
    code: 'HR-55', offEn: 'Secretary, Regional Transport Authority (RTA) Gurugram', offHi: 'सचिव, क्षेत्रीय परिवहन प्राधिकरण (RTA) गुरुग्राम', phone: '0124-2224444',
    districtEn: 'Gurugram district', districtHi: 'गुरुग्राम ज़िले', seriesEn: GGN_SERIES_EN, seriesHi: GGN_SERIES_HI,
    notesEn: ['HR-55 is the RTA series, so it is seen mostly on taxis, cabs, trucks and other commercial vehicles of Gurugram. A private car of a Gurugram resident gets HR-26, HR-72 or HR-76 instead.'],
    notesHi: ['HR-55 RTA की सीरीज़ है, इसलिए यह ज़्यादातर गुरुग्राम की टैक्सी, कैब, ट्रक और दूसरी कमर्शियल गाड़ियों पर दिखती है। गुरुग्राम के किसी निवासी की निजी कार को HR-26, HR-72 या HR-76 मिलता है।'],
    faqEn: 'HR-55 is issued by the Secretary, RTA Gurugram (office phone 0124-2224444). The RTA registers transport vehicles such as taxis and goods vehicles.',
    faqHi: 'HR-55 सचिव, RTA गुरुग्राम देते हैं (ऑफ़िस फ़ोन 0124-2224444)। RTA टैक्सी और माल-गाड़ी जैसी ट्रांसपोर्ट गाड़ियों का रजिस्ट्रेशन करता है।',
  }),
  'HR-62': hr({
    code: 'HR-62', offEn: 'Secretary, Regional Transport Authority (RTA) Fatehabad', offHi: 'सचिव, क्षेत्रीय परिवहन प्राधिकरण (RTA) फ़तेहाबाद', phone: '01667-226388',
    districtEn: 'Fatehabad district', districtHi: 'फ़तेहाबाद ज़िले', seriesEn: 'HR-22, HR-23, HR-59 (SDO(C) offices of the district)', seriesHi: 'HR-22, HR-23, HR-59 (ज़िले के SDO(C) ऑफ़िस)',
    notesEn: ['Because HR-62 is the RTA series, it is mostly seen on commercial vehicles of Fatehabad district.'],
    notesHi: ['HR-62 RTA की सीरीज़ है, इसलिए यह ज़्यादातर फ़तेहाबाद ज़िले की कमर्शियल गाड़ियों पर दिखती है।'],
    faqEn: 'HR-62 is the series of RTA Fatehabad, office phone 01667-226388, in the Haryana transport department\'s directory.',
    faqHi: 'हरियाणा परिवहन विभाग की डायरेक्टरी में HR-62 RTA फ़तेहाबाद की सीरीज़ है, ऑफ़िस फ़ोन 01667-226388।',
  }),
  'HR-70': hr({
    code: 'HR-70', offEn: 'Office of the Transport Commissioner, Haryana, Chandigarh', offHi: 'परिवहन आयुक्त, हरियाणा का ऑफ़िस, चंडीगढ़', phone: '0172-2700514',
    districtEn: 'the state list', districtHi: 'राज्य की सूची', seriesEn: 'The same entry also covers numbers 1 to 100 of each series', seriesHi: 'इसी एंट्री में हर सीरीज़ के 1 से 100 तक के नंबर भी शामिल हैं',
    notesEn: ['HR-70 is not a district code. The department\'s directory puts it under the Transport Commissioner\'s office in Chandigarh, together with numbers 1 to 100 of each series.'],
    notesHi: ['HR-70 किसी ज़िले का कोड नहीं है। विभाग की डायरेक्टरी में यह चंडीगढ़ में परिवहन आयुक्त के ऑफ़िस के नाम है, साथ में हर सीरीज़ के 1 से 100 तक के नंबर भी।'],
    faqEn: 'The Haryana transport department\'s directory lists HR-70 (and numbers 1 to 100 of each series) under the Transport Commissioner\'s office in Chandigarh, phone 0172-2700514.',
    faqHi: 'हरियाणा परिवहन विभाग की डायरेक्टरी में HR-70 (और हर सीरीज़ के 1 से 100 तक के नंबर) चंडीगढ़ में परिवहन आयुक्त के ऑफ़िस के नाम हैं, फ़ोन 0172-2700514।',
  }),
  'HR-76': hr({
    code: 'HR-76', offEn: 'SDO(C) Pataudi, Gurugram district', offHi: 'SDO(C) पटौदी, गुरुग्राम ज़िला', phone: '0124-2672900',
    districtEn: 'Gurugram district', districtHi: 'गुरुग्राम ज़िले', seriesEn: GGN_SERIES_EN, seriesHi: GGN_SERIES_HI,
    faqEn: 'HR-76 numbers are issued by SDO(C) Pataudi in Gurugram district (office phone 0124-2672900), as per the Haryana transport department.',
    faqHi: 'हरियाणा परिवहन विभाग के अनुसार HR-76 नंबर गुरुग्राम ज़िले का SDO(C) पटौदी देता है (ऑफ़िस फ़ोन 0124-2672900)।',
  }),
  'HR-84': hr({
    code: 'HR-84', offEn: 'Secretary, Regional Transport Authority (RTA) Charkhi Dadri', offHi: 'सचिव, क्षेत्रीय परिवहन प्राधिकरण (RTA) चरखी दादरी', phone: '01250-221023',
    districtEn: 'Charkhi Dadri district', districtHi: 'चरखी दादरी ज़िले', seriesEn: DADRI_EN, seriesHi: DADRI_HI,
    notesEn: ['HR-84 is the RTA series of Charkhi Dadri, so it is mostly seen on commercial vehicles. Private vehicles of the district get HR-19.'],
    notesHi: ['HR-84 चरखी दादरी के RTA की सीरीज़ है, इसलिए यह ज़्यादातर कमर्शियल गाड़ियों पर दिखती है। ज़िले की निजी गाड़ियों को HR-19 मिलता है।'],
    faqEn: 'HR-84 is issued by RTA Charkhi Dadri, office phone 01250-221023 (Haryana transport department, "Where to apply").',
    faqHi: 'HR-84 RTA चरखी दादरी देता है, ऑफ़िस फ़ोन 01250-221023 (हरियाणा परिवहन विभाग, "कहाँ आवेदन करें")।',
  }),
  'HR-87': hr({
    code: 'HR-87', offEn: 'SDO(C) Badkhal, Faridabad district', offHi: 'SDO(C) बड़खल, फ़रीदाबाद ज़िला', phone: '0129-2422090 (SDO(C) Badkhal, district website)',
    districtEn: 'Faridabad district', districtHi: 'फ़रीदाबाद ज़िले', seriesEn: 'HR-29 SDO(C) Ballabgarh · HR-51 SDO(C) Faridabad · HR-38 RTA Faridabad (0129-2285777)', seriesHi: 'HR-29 SDO(C) बल्लभगढ़ · HR-51 SDO(C) फ़रीदाबाद · HR-38 RTA फ़रीदाबाद (0129-2285777)',
    faqEn: 'The Haryana transport department\'s "Where to apply" list gives HR-87 to SDO(C) Badkhal in Faridabad district. The Faridabad district website lists the SDO(C) Badkhal office on 0129-2422090.',
    faqHi: 'हरियाणा परिवहन विभाग की "कहाँ आवेदन करें" सूची में HR-87 फ़रीदाबाद ज़िले के SDO(C) बड़खल का कोड है। फ़रीदाबाद ज़िले की वेबसाइट पर SDO(C) बड़खल ऑफ़िस का नंबर 0129-2422090 है।',
    sources: [{ url: 'https://faridabad.nic.in/organisational-chart/', en: 'Faridabad district website — organisational chart (SDO(C) Badkhal)', hi: 'फ़रीदाबाद ज़िले की वेबसाइट — संगठन चार्ट (SDO(C) बड़खल)', seen: 'search copy, 2026' }],
  }),

  // ---------- Himachal Pradesh ----------
  'HP-63': {
    checked: 'Jan 2027',
    en: {
      rows: [
        ['Office', 'Regional Transport Office (RTO) Shimla'],
        ['Address', 'Directorate of Transport, Parivahan Bhawan, Shimla 171004'],
        ['Phone', '0177-2658379'],
        ['Email', 'rto-shi-hp@nic.in'],
        ['Other offices in Shimla district', 'HP-03 R&LA Shimla Urban (0177-2657007) · HP-51 R&LA Shimla Rural (0177-2657009) · HP-09 Theog · HP-10 Rohru · HP-06 Rampur · HP-92 RTO Rampur'],
      ],
      notes: [HP_RULE.en, 'So an HP-63 number was issued by the RTO at Parivahan Bhawan, not by the SDM offices of Shimla Urban (HP-03) or Shimla Rural (HP-51). For work on an old vehicle (transfer, NOC, duplicate RC) go to the office that registered it; most of these requests can be started on parivahan.gov.in first.'],
      faq: [['Where is the HP-63 RTO office?', 'As per the Himachal transport department, RTO Shimla (HP-63) works from the Directorate of Transport, Parivahan Bhawan, Shimla 171004. Phone 0177-2658379, email rto-shi-hp@nic.in.']],
    },
    hi: {
      rows: [
        ['ऑफ़िस', 'क्षेत्रीय परिवहन कार्यालय (RTO) शिमला'],
        ['पता', 'परिवहन निदेशालय, परिवहन भवन, शिमला 171004'],
        ['फ़ोन', '0177-2658379'],
        ['ईमेल', 'rto-shi-hp@nic.in'],
        ['शिमला ज़िले के दूसरे ऑफ़िस', 'HP-03 R&LA शिमला शहरी (0177-2657007) · HP-51 R&LA शिमला ग्रामीण (0177-2657009) · HP-09 ठियोग · HP-10 रोहड़ू · HP-06 रामपुर · HP-92 RTO रामपुर'],
      ],
      notes: [HP_RULE.hi, 'यानी HP-63 नंबर परिवहन भवन वाले RTO ने दिया है, शिमला शहरी (HP-03) या शिमला ग्रामीण (HP-51) के SDM ऑफ़िस ने नहीं। पुरानी गाड़ी का काम (ट्रांसफ़र, NOC, डुप्लीकेट RC) उसी ऑफ़िस में होता है जहाँ गाड़ी रजिस्टर हुई; ज़्यादातर आवेदन पहले parivahan.gov.in पर शुरू किए जा सकते हैं।'],
      faq: [['HP-63 RTO ऑफ़िस कहाँ है?', 'हिमाचल परिवहन विभाग के अनुसार RTO शिमला (HP-63) परिवहन निदेशालय, परिवहन भवन, शिमला 171004 में है। फ़ोन 0177-2658379, ईमेल rto-shi-hp@nic.in।']],
    },
    sources: [HP_SHIMLA, HP_RTOS],
  },
  'HP-88': {
    checked: 'Jan 2027',
    en: {
      rows: [
        ['Office', 'Registering & Licensing Authority (R&LA) Fatehpur — Sub-Divisional Officer (Civil), Fatehpur'],
        ['Address', 'SDO (Civil) Fatehpur, District Kangra 176053'],
        ['Phone', '01893-256222'],
        ['Email', 'sdmfat-kan-hp@nic.in'],
        ['RTO of the district', 'HP-68 RTO Kangra at Dharamshala 176215 · 01892-222055 · rto-dha-hp@nic.in'],
      ],
      notes: [HP_RULE.en, 'Kangra district has many R&LA codes — among them HP-39 Dharamshala, HP-40 Kangra, HP-37 Palampur, HP-38 Nurpur, HP-36 Dehra and HP-88 Fatehpur — so an HP-88 vehicle was registered at the Fatehpur SDM office. For work on it, go there or start online on parivahan.gov.in.'],
      faq: [['Where is the HP-88 Fatehpur office?', 'As per the Himachal transport department\'s Kangra list, HP-88 is the R&LA of the SDO (Civil) Fatehpur, District Kangra 176053. Phone 01893-256222, email sdmfat-kan-hp@nic.in.']],
    },
    hi: {
      rows: [
        ['ऑफ़िस', 'रजिस्ट्रेशन एवं लाइसेंसिंग अथॉरिटी (R&LA) फ़तेहपुर — उप-मंडल अधिकारी (नागरिक), फ़तेहपुर'],
        ['पता', 'SDO (नागरिक) फ़तेहपुर, ज़िला कांगड़ा 176053'],
        ['फ़ोन', '01893-256222'],
        ['ईमेल', 'sdmfat-kan-hp@nic.in'],
        ['ज़िले का RTO', 'HP-68 RTO कांगड़ा, धर्मशाला 176215 · 01892-222055 · rto-dha-hp@nic.in'],
      ],
      notes: [HP_RULE.hi, 'कांगड़ा ज़िले में कई R&LA कोड हैं — जैसे HP-39 धर्मशाला, HP-40 कांगड़ा, HP-37 पालमपुर, HP-38 नूरपुर, HP-36 देहरा और HP-88 फ़तेहपुर — इसलिए HP-88 वाली गाड़ी फ़तेहपुर के SDM ऑफ़िस में रजिस्टर हुई है। उसके काम के लिए वहीं जाएँ या parivahan.gov.in पर ऑनलाइन शुरू करें।'],
      faq: [['HP-88 फ़तेहपुर ऑफ़िस कहाँ है?', 'हिमाचल परिवहन विभाग की कांगड़ा सूची के अनुसार HP-88 SDO (नागरिक) फ़तेहपुर, ज़िला कांगड़ा 176053 की R&LA है। फ़ोन 01893-256222, ईमेल sdmfat-kan-hp@nic.in।']],
    },
    sources: [HP_KANGRA, HP_RTOS],
  },
  'HP-99': {
    checked: 'Jan 2027',
    en: {
      rows: [
        ['Office', 'Registering & Licensing Authority (R&LA) Kotkhai — Sub-Divisional Officer (Civil), Kotkhai'],
        ['Address', 'SDO (Civil) Kotkhai, District Shimla 171202'],
        ['Phone', 'Not given in the department\'s list'],
        ['Nearby offices in the list', 'HP-75 R&LA Jubbal · HP-09 R&LA Theog (01783-238502) · HP-63 RTO Shimla (0177-2658379)'],
      ],
      notes: [HP_RULE.en, 'HP-99 is the code of the Kotkhai sub-division in Shimla district, not a temporary or special series. The department\'s list gives the office address but no phone number, so call the Shimla RTO or check parivahan.gov.in if you cannot reach Kotkhai.'],
      faq: [['Which office issues HP-99 numbers?', 'The Himachal transport department\'s Shimla list gives HP-99 to the R&LA Kotkhai, run by the SDO (Civil), Kotkhai, District Shimla 171202.']],
    },
    hi: {
      rows: [
        ['ऑफ़िस', 'रजिस्ट्रेशन एवं लाइसेंसिंग अथॉरिटी (R&LA) कोटखाई — उप-मंडल अधिकारी (नागरिक), कोटखाई'],
        ['पता', 'SDO (नागरिक) कोटखाई, ज़िला शिमला 171202'],
        ['फ़ोन', 'विभाग की सूची में नहीं दिया गया'],
        ['सूची के आस-पास के ऑफ़िस', 'HP-75 R&LA जुब्बल · HP-09 R&LA ठियोग (01783-238502) · HP-63 RTO शिमला (0177-2658379)'],
      ],
      notes: [HP_RULE.hi, 'HP-99 शिमला ज़िले के कोटखाई उप-मंडल का कोड है, कोई अस्थायी या ख़ास सीरीज़ नहीं। विभाग की सूची में ऑफ़िस का पता है पर फ़ोन नंबर नहीं, इसलिए कोटखाई से बात न हो पाए तो शिमला RTO को फ़ोन करें या parivahan.gov.in देखें।'],
      faq: [['HP-99 नंबर कौन-सा ऑफ़िस देता है?', 'हिमाचल परिवहन विभाग की शिमला सूची में HP-99 R&LA कोटखाई का कोड है, जिसे SDO (नागरिक), कोटखाई, ज़िला शिमला 171202 चलाते हैं।']],
    },
    sources: [HP_SHIMLA, HP_RTOS],
  },

  // ---------- Uttarakhand ----------
  'UK-05': {
    checked: 'Jan 2027',
    en: {
      rows: [
        ['Office', 'Sub-Regional Transport Office (office of the Assistant Regional Transport Officer), Pithoragarh'],
        ['Address', 'Silpata, near Don Bosco School, Rai, Pithoragarh, Uttarakhand 262501'],
        ['Phone', '9411112152'],
        ['Email', 'artopit-trans-uk@nic.in'],
        ['Regional office above it', 'RTO Almora (UK-01) — Kosi, Matela, Almora 263601 · 05962-298435 · rtoalm-trans-uk@nic.in'],
        ['Old series (before 9 Nov 2000)', 'USZ, UP03'],
      ],
      notes: ['The Pithoragarh office is a sub-regional office under the Almora region. It has an ARTO for administration (registration, licences) and one for enforcement.', UK_RULE.en],
      faq: [['What is the address of the UK-05 Pithoragarh RTO office?', 'As per the Uttarakhand transport department, the UK-05 office (ARTO Pithoragarh) is at Silpata, near Don Bosco School, Rai, Pithoragarh 262501. Phone 9411112152, email artopit-trans-uk@nic.in.']],
    },
    hi: {
      rows: [
        ['ऑफ़िस', 'उप-संभागीय परिवहन कार्यालय (सहायक संभागीय परिवहन अधिकारी का ऑफ़िस), पिथौरागढ़'],
        ['पता', 'सिलपाटा, डॉन बॉस्को स्कूल के पास, राई, पिथौरागढ़, उत्तराखंड 262501'],
        ['फ़ोन', '9411112152'],
        ['ईमेल', 'artopit-trans-uk@nic.in'],
        ['ऊपर का संभागीय ऑफ़िस', 'RTO अल्मोड़ा (UK-01) — कोसी, मटेला, अल्मोड़ा 263601 · 05962-298435 · rtoalm-trans-uk@nic.in'],
        ['पुरानी सीरीज़ (9 नवंबर 2000 से पहले)', 'USZ, UP03'],
      ],
      notes: ['पिथौरागढ़ ऑफ़िस अल्मोड़ा संभाग के नीचे उप-संभागीय ऑफ़िस है। इसमें एक ARTO प्रशासन (रजिस्ट्रेशन, लाइसेंस) और एक प्रवर्तन के लिए है।', UK_RULE.hi],
      faq: [['UK-05 पिथौरागढ़ RTO ऑफ़िस का पता क्या है?', 'उत्तराखंड परिवहन विभाग के अनुसार UK-05 ऑफ़िस (ARTO पिथौरागढ़) सिलपाटा, डॉन बॉस्को स्कूल के पास, राई, पिथौरागढ़ 262501 में है। फ़ोन 9411112152, ईमेल artopit-trans-uk@nic.in।']],
    },
    sources: [UK_SRO('pithoragarh', 'Pithoragarh', 'पिथौरागढ़'), UK_RO],
  },
  'UK-14': {
    checked: 'Jan 2027',
    en: {
      rows: [
        ['Office', 'Sub-Regional Transport Office (office of the Assistant Regional Transport Officer), Rishikesh'],
        ['Address', 'Rishikesh–Haridwar Bypass Road, near THDC, Bibiwala, Rishikesh, Dehradun, Uttarakhand 249201'],
        ['Phone', '0135-2430623'],
        ['Email', 'artoris-trans-uk@nic.in'],
        ['Regional office above it', 'RTO Dehradun (UK-07) — 105 Rajpur Road, Dehradun 248001 · 0135-2743432 · rtodeh-trans-uk@nic.in'],
        ['Old series (before 9 Nov 2000)', 'UA07C, UA07R, UA07Y, UP07C, UAW, UGA, UGY, UHQ, URM, USK'],
      ],
      notes: ['Rishikesh is in Dehradun district but has its own code, UK-14, and its own sub-regional office under the Dehradun region (UK-07). Vehicles registered at Rishikesh go back to this office for transfer, NOC or duplicate RC; most of these can be started on parivahan.gov.in.', UK_RULE.en],
      faq: [['What is the address of the UK-14 Rishikesh RTO office?', 'As per the Uttarakhand transport department, the UK-14 office (ARTO Rishikesh) is on the Rishikesh–Haridwar Bypass Road near THDC, Bibiwala, Rishikesh 249201. Phone 0135-2430623, email artoris-trans-uk@nic.in.']],
    },
    hi: {
      rows: [
        ['ऑफ़िस', 'उप-संभागीय परिवहन कार्यालय (सहायक संभागीय परिवहन अधिकारी का ऑफ़िस), ऋषिकेश'],
        ['पता', 'ऋषिकेश–हरिद्वार बाईपास रोड, THDC के पास, बीबीवाला, ऋषिकेश, देहरादून, उत्तराखंड 249201'],
        ['फ़ोन', '0135-2430623'],
        ['ईमेल', 'artoris-trans-uk@nic.in'],
        ['ऊपर का संभागीय ऑफ़िस', 'RTO देहरादून (UK-07) — 105 राजपुर रोड, देहरादून 248001 · 0135-2743432 · rtodeh-trans-uk@nic.in'],
        ['पुरानी सीरीज़ (9 नवंबर 2000 से पहले)', 'UA07C, UA07R, UA07Y, UP07C, UAW, UGA, UGY, UHQ, URM, USK'],
      ],
      notes: ['ऋषिकेश देहरादून ज़िले में है, पर इसका अपना कोड UK-14 और देहरादून संभाग (UK-07) के नीचे अपना उप-संभागीय ऑफ़िस है। ऋषिकेश में रजिस्टर गाड़ियों का ट्रांसफ़र, NOC या डुप्लीकेट RC इसी ऑफ़िस से होता है; ज़्यादातर आवेदन parivahan.gov.in पर शुरू किए जा सकते हैं।', UK_RULE.hi],
      faq: [['UK-14 ऋषिकेश RTO ऑफ़िस का पता क्या है?', 'उत्तराखंड परिवहन विभाग के अनुसार UK-14 ऑफ़िस (ARTO ऋषिकेश) ऋषिकेश–हरिद्वार बाईपास रोड पर THDC के पास, बीबीवाला, ऋषिकेश 249201 में है। फ़ोन 0135-2430623, ईमेल artoris-trans-uk@nic.in।']],
    },
    sources: [UK_SRO('rishikesh', 'Rishikesh', 'ऋषिकेश'), UK_RO],
  },

  // ---------- Delhi ----------
  'DL-09': {
    checked: 'Jan 2027',
    en: {
      rows: [
        ['Office', 'Transport Department zonal office, South-West (DL-09)'],
        ['Address', 'DTC Depot, Dwarka Sector-10, Delhi 110075'],
        ['Email', 'mloz9.delhi@delhi.gov.in'],
        ['Areas in the zone (department\'s zonal list)', 'Inderpuri, Naraina, Mayapuri, Najafgarh, Kapashera, Zafarpur Kalan, Dwarka, Vasant Vihar, R.K. Puram, Sarojini Nagar, Vasant Kunj, Delhi Cantt., Dabri'],
        ['Series', 'DL-9C onwards and DL-9S onwards (some sub-series are shared with other zones)'],
      ],
      notes: ['Delhi registers vehicles by zone: the zonal office of the area where you live gives the number. If your address is in one of the areas above, your car gets a DL-9C… number and a two-wheeler a DL-9S… number. Work on an old vehicle (transfer, address change, NOC) is done through the zone that holds its record; most services start online on parivahan.gov.in.'],
      faq: [['Where is the DL-09 Dwarka RTO office?', 'As per the Delhi transport department, the South-West zonal office (DL-09) is at the DTC Depot, Dwarka Sector-10, Delhi 110075; email mloz9.delhi@delhi.gov.in.']],
    },
    hi: {
      rows: [
        ['ऑफ़िस', 'परिवहन विभाग का ज़ोनल ऑफ़िस, दक्षिण-पश्चिम (DL-09)'],
        ['पता', 'DTC डिपो, द्वारका सेक्टर-10, दिल्ली 110075'],
        ['ईमेल', 'mloz9.delhi@delhi.gov.in'],
        ['ज़ोन के इलाक़े (विभाग की ज़ोनल सूची)', 'इंद्रपुरी, नारायणा, मायापुरी, नजफ़गढ़, कापसहेड़ा, ज़फ़रपुर कलां, द्वारका, वसंत विहार, आर.के. पुरम, सरोजिनी नगर, वसंत कुंज, दिल्ली कैंट, डाबड़ी'],
        ['सीरीज़', 'DL-9C से आगे और DL-9S से आगे (कुछ उप-सीरीज़ दूसरे ज़ोन के साथ बँटी हैं)'],
      ],
      notes: ['दिल्ली में रजिस्ट्रेशन ज़ोन के हिसाब से होता है: आप जिस इलाक़े में रहते हैं, उसी ज़ोन का ऑफ़िस नंबर देता है। पता ऊपर के किसी इलाक़े में है तो कार को DL-9C… और दोपहिया को DL-9S… नंबर मिलता है। पुरानी गाड़ी का काम (ट्रांसफ़र, पता बदलना, NOC) उसी ज़ोन से होता है जहाँ उसका रिकॉर्ड है; ज़्यादातर सेवाएँ parivahan.gov.in पर ऑनलाइन शुरू होती हैं।'],
      faq: [['DL-09 द्वारका RTO ऑफ़िस कहाँ है?', 'दिल्ली परिवहन विभाग के अनुसार दक्षिण-पश्चिम ज़ोनल ऑफ़िस (DL-09) DTC डिपो, द्वारका सेक्टर-10, दिल्ली 110075 में है; ईमेल mloz9.delhi@delhi.gov.in।']],
    },
    sources: [
      { url: 'https://transport.delhi.gov.in/transport/whos-who', en: 'Delhi Transport Department — Who\'s Who (zonal offices)', hi: 'दिल्ली परिवहन विभाग — कौन क्या है (ज़ोनल ऑफ़िस)', seen: 'Jan 2027' },
      { url: 'https://transport.delhi.gov.in/sites/default/files/Transport/generic_multiple_files/new_zonal_office_informations_0.pdf', en: 'Delhi Transport Department — location of zonal offices (PDF)', hi: 'दिल्ली परिवहन विभाग — ज़ोनल ऑफ़िसों की जगह (PDF)', seen: 'Jan 2027' },
    ],
  },

  // ---------- Jharkhand ----------
  'JH-05': {
    checked: 'Jan 2027',
    en: {
      rows: [
        ['Office', 'District Transport Office (DTO), East Singhbhum, Jamshedpur'],
        ['Phone', '0657-2941783'],
        ['Email', 'dto-es-jhr@nic.in'],
        ['Work done here', 'Registration of new vehicles, learner and driving licences, licence renewal, road tax'],
      ],
      notes: ['In Jharkhand the District Transport Officer handles registration and licences for the whole district, so JH-05 vehicles from Jamshedpur and the rest of East Singhbhum have their papers at this office. The district website also carries the office orders and the list of pollution-check centres. Most services (licence, RC, tax) can be started on parivahan.gov.in before a visit.'],
      faq: [['What is the contact of the JH-05 Jamshedpur DTO office?', 'The East Singhbhum district website lists the District Transport Officer, Jamshedpur on 0657-2941783, email dto-es-jhr@nic.in.']],
    },
    hi: {
      rows: [
        ['ऑफ़िस', 'ज़िला परिवहन कार्यालय (DTO), पूर्वी सिंहभूम, जमशेदपुर'],
        ['फ़ोन', '0657-2941783'],
        ['ईमेल', 'dto-es-jhr@nic.in'],
        ['यहाँ होने वाले काम', 'नई गाड़ी का रजिस्ट्रेशन, लर्नर और ड्राइविंग लाइसेंस, लाइसेंस रिन्यू, रोड टैक्स'],
      ],
      notes: ['झारखंड में ज़िला परिवहन अधिकारी पूरे ज़िले का रजिस्ट्रेशन और लाइसेंस देखते हैं, इसलिए जमशेदपुर और पूरे पूर्वी सिंहभूम की JH-05 गाड़ियों के काग़ज़ इसी ऑफ़िस में हैं। ज़िले की वेबसाइट पर ऑफ़िस के आदेश और प्रदूषण जाँच केंद्रों की सूची भी है। ज़्यादातर सेवाएँ (लाइसेंस, RC, टैक्स) जाने से पहले parivahan.gov.in पर शुरू की जा सकती हैं।'],
      faq: [['JH-05 जमशेदपुर DTO ऑफ़िस का संपर्क क्या है?', 'पूर्वी सिंहभूम ज़िले की वेबसाइट पर ज़िला परिवहन अधिकारी, जमशेदपुर का फ़ोन 0657-2941783 और ईमेल dto-es-jhr@nic.in दिया है।']],
    },
    sources: [
      { url: 'https://jamshedpur.nic.in/telephone-directory/', en: 'East Singhbhum district website — telephone directory', hi: 'पूर्वी सिंहभूम ज़िले की वेबसाइट — टेलीफ़ोन डायरेक्टरी', seen: 'Jan 2027' },
      { url: 'https://jamshedpur.nic.in/departments/transport/', en: 'East Singhbhum district website — Transport', hi: 'पूर्वी सिंहभूम ज़िले की वेबसाइट — परिवहन', seen: 'Jan 2027' },
    ],
  },
};
