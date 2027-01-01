/**
 * RTO office details for Madhya Pradesh and Chhattisgarh codes (1 Jan 2027). Same shape and rules as
 * src/rto-office-info.mjs: only facts from an official source, our own words, never a guessed address or phone.
 *
 * MP: the transport department's officers directory (transport.mp.gov.in) did not open for us, so the office phone
 * and office email come from its saved copy of Jan 2023. Officer names and personal mobile numbers are left out
 * (they change); an office landline that the list shows for two different districts is left out too.
 * The MP list gives no street addresses, so none is shown. It does not label offices RTO or DTO either: we call the
 * 10 listed first (Bhopal, Gwalior, Hoshangabad, Indore, Jabalpur, Morena, Rewa, Sagar, Shahdol, Ujjain) regional
 * offices and the rest district offices, as the Jhabua, Neemuch and Sehore district websites name theirs.
 * CG: the Chhattisgarh transport department's office list (cgtransport.gov.in/OfficeList.aspx), seen Jan 2027.
 * Codes in scope with nothing verifiable (no block shown): MP-01 (Governor's vehicles), MP-73 (Maihar, a district
 * made in 2023 that is not in the saved list), CG-02 (state government vehicles).
 */

const mpDir = { url: 'https://transport.mp.gov.in/about-us/officers-directory', en: 'MP Transport Department — officers directory', hi: 'मध्य प्रदेश परिवहन विभाग — अधिकारियों की सूची', seen: 'copy of Jan 2023' };
const mpOnline = { url: 'https://sehore.nic.in/en/district-transport-office/', en: 'Sehore district website — District Transport Office (online services)', hi: 'सीहोर ज़िले की वेबसाइट — ज़िला परिवहन कार्यालय (ऑनलाइन सेवाएँ)', seen: 'Jan 2027' };
const cgList = { url: 'https://cgtransport.gov.in/OfficeList.aspx', en: 'Chhattisgarh Transport Department — office list', hi: 'छत्तीसगढ़ परिवहन विभाग — कार्यालयों की सूची', seen: 'Jan 2027' };

// district: [en, hi]; kind: 'rto' | 'dto'; phone: office landline or ''; div: [en, hi, landline or ''] division office
const DIV = {
  bpl: ['Bhopal division', 'भोपाल संभाग', '0755-2429772, 0755-2421266'],
  ind: ['Indore division', 'इंदौर संभाग', '0731-2862352'],
  ujj: ['Ujjain division', 'उज्जैन संभाग', ''],
  gwl: ['Gwalior-Chambal division', 'ग्वालियर-चंबल संभाग', ''],
  rew: ['Rewa division', 'रीवा संभाग', ''],
  sgr: ['Sagar division', 'सागर संभाग', ''],
  shd: ['Shahdol division', 'शहडोल संभाग', ''],
  jbp: ['Jabalpur division', 'जबलपुर संभाग', ''],
};

const mp = (code, en, hi, kind, phone, email, div, extra = {}) => {
  const d = DIV[div];
  const kEn = kind === 'rto' ? `Regional Transport Office (RTO) ${en}` : `District Transport Office (DTO) ${en}`;
  const kHi = kind === 'rto' ? `क्षेत्रीय परिवहन कार्यालय (RTO) ${hi}` : `ज़िला परिवहन कार्यालय (DTO) ${hi}`;
  const contactEn = phone ? `phone ${phone}, email ${email}` : `email ${email} (the saved list shows no office landline)`;
  const contactHi = phone ? `फ़ोन ${phone}, ईमेल ${email}` : `ईमेल ${email} (सूची में ऑफ़िस का लैंडलाइन नहीं है)`;
  return {
    checked: 'Jan 2027',
    en: {
      rows: [
        ['Office', kEn],
        ...(phone ? [['Office phone', phone]] : []),
        ['Office email', email],
        ['Division', `${d[0]}${d[2] ? ` — Deputy Transport Commissioner's office, phone ${d[2]}` : ''}`],
        ['Online services', 'Vehicle registration: vahan.parivahan.gov.in · Licence: sarathi.parivahan.gov.in · Challan: echallan.parivahan.gov.in'],
        ...(extra.enRows || []),
      ],
      notes: [
        `${code} is the code of the ${kEn}. The MP transport department's directory lists it with ${contactEn}. The phone number and email are from the copy of that list saved in January 2023, so call or write before you travel: a number can change.`,
        `Most work no longer needs a visit. A new registration, transfer of ownership, change of address in the RC, a duplicate RC and the learner's licence test start online on the central Parivahan portals (Vahan for vehicles, Sarathi for licences); the office is needed mainly for document checks, the driving test and vehicle inspection, on the slot you book.`,
        ...(extra.en || []),
      ],
      faq: [[`How do I contact the ${code} ${en} transport office?`, `As per the MP transport department's officers directory (copy of January 2023), the ${kEn} can be reached on ${contactEn}. Check the number before you go, as office numbers can change.`], ...(extra.enFaq || [])],
    },
    hi: {
      rows: [
        ['ऑफ़िस', kHi],
        ...(phone ? [['ऑफ़िस फ़ोन', phone]] : []),
        ['ऑफ़िस ईमेल', email],
        ['संभाग', `${d[1]}${d[2] ? ` — उप परिवहन आयुक्त का ऑफ़िस, फ़ोन ${d[2]}` : ''}`],
        ['ऑनलाइन सेवाएँ', 'गाड़ी रजिस्ट्रेशन: vahan.parivahan.gov.in · लाइसेंस: sarathi.parivahan.gov.in · चालान: echallan.parivahan.gov.in'],
        ...(extra.hiRows || []),
      ],
      notes: [
        `${code} ${kHi} का कोड है। मध्य प्रदेश परिवहन विभाग की अधिकारियों वाली सूची में इसका ${contactHi} दिया है। यह फ़ोन और ईमेल उस सूची की जनवरी 2023 में सहेजी गई कॉपी से है, इसलिए जाने से पहले फ़ोन या ईमेल करके पक्का कर लें — नंबर बदल सकता है।`,
        'ज़्यादातर काम के लिए अब ऑफ़िस जाने की ज़रूरत नहीं। नया रजिस्ट्रेशन, ओनरशिप ट्रांसफ़र, RC में पता बदलना, डुप्लिकेट RC और लर्निंग लाइसेंस का टेस्ट — ये सब केंद्र के परिवहन पोर्टल पर ऑनलाइन शुरू होते हैं (गाड़ी के लिए वाहन, लाइसेंस के लिए सारथी)। ऑफ़िस ज़्यादातर कागज़ जाँच, ड्राइविंग टेस्ट और गाड़ी की जाँच के लिए जाना पड़ता है, उसी स्लॉट पर जो आपने बुक किया हो।',
        ...(extra.hi || []),
      ],
      faq: [[`${code} ${hi} परिवहन ऑफ़िस से संपर्क कैसे करें?`, `मध्य प्रदेश परिवहन विभाग की अधिकारियों वाली सूची (जनवरी 2023 की कॉपी) के अनुसार ${kHi} का ${contactHi} है। जाने से पहले नंबर पक्का कर लें, क्योंकि ऑफ़िस के नंबर बदल सकते हैं।`], ...(extra.hiFaq || [])],
    },
    sources: [mpDir, mpOnline, ...(extra.sources || [])],
  };
};

const HQ_EN = ['The MP Transport Commissioner\'s head office is in Gwalior (office of the Transport Commissioner, phone 0751-2457006, commtransport@mp.nic.in, as listed on the Gwalior district website).'];
const HQ_HI = ['मध्य प्रदेश के परिवहन आयुक्त का मुख्यालय ग्वालियर में है (परिवहन आयुक्त कार्यालय, फ़ोन 0751-2457006, commtransport@mp.nic.in — ग्वालियर ज़िले की वेबसाइट के अनुसार)।'];
const gwlNic = { url: 'https://gwalior.nic.in/en/directory/transport/', en: 'Gwalior district website — Transport directory', hi: 'ग्वालियर ज़िले की वेबसाइट — परिवहन निर्देशिका', seen: 'Jan 2027' };
const jhbNic = { url: 'https://jhabua.nic.in/en/district-transport-office/', en: 'Jhabua district website — District Transport Office', hi: 'झाबुआ ज़िले की वेबसाइट — ज़िला परिवहन कार्यालय', seen: 'Jan 2027' };

const cg = (code, kind, en, hi, addrEn, addrHi, phone, near) => {
  const kEn = `${kind} ${en}`, kHi = `${kind === 'RTO' ? 'क्षेत्रीय परिवहन कार्यालय (RTO)' : 'ज़िला परिवहन कार्यालय (DTO)'} ${hi}`;
  return {
    checked: 'Jan 2027',
    en: {
      rows: [['Office', kind === 'RTO' ? `Regional Transport Office (RTO) ${en}` : `District Transport Office (DTO) ${en}`], ['Address', addrEn], ['Phone', phone || 'not given in the department\'s list'], ...near.map((n) => [`Nearby: ${n[0]}`, n[2]])],
      notes: [
        `The Chhattisgarh transport department's office list (seen January 2027) gives ${code} as ${kEn}, at ${addrEn}${phone ? `, phone ${phone}` : ''}.`,
        'Registration, ownership transfer, licence and challan work starts online on the Parivahan portals (vahan.parivahan.gov.in, sarathi.parivahan.gov.in); the office visit is for document checks, the driving test or vehicle inspection on your booked slot.',
      ],
      faq: [[`What is the address of the ${code} ${en} transport office?`, `As per the Chhattisgarh transport department's office list, ${kEn} is at ${addrEn}.${phone ? ` Phone: ${phone}.` : ' The list gives no phone number.'}`]],
    },
    hi: {
      rows: [['ऑफ़िस', kHi], ['पता', addrHi], ['फ़ोन', phone || 'विभाग की सूची में नहीं दिया'], ...near.map((n) => [`पास में: ${n[1]}`, n[3]])],
      notes: [
        `छत्तीसगढ़ परिवहन विभाग की कार्यालय सूची (जनवरी 2027 में देखी) के अनुसार ${code} ${kHi} का कोड है — पता: ${addrHi}${phone ? `, फ़ोन ${phone}` : ''}।`,
        'रजिस्ट्रेशन, ओनरशिप ट्रांसफ़र, लाइसेंस और चालान का काम परिवहन पोर्टल (vahan.parivahan.gov.in, sarathi.parivahan.gov.in) पर ऑनलाइन शुरू होता है; ऑफ़िस कागज़ जाँच, ड्राइविंग टेस्ट या गाड़ी की जाँच के लिए, बुक किए स्लॉट पर जाना होता है।',
      ],
      faq: [[`${code} ${hi} परिवहन ऑफ़िस का पता क्या है?`, `छत्तीसगढ़ परिवहन विभाग की सूची के अनुसार ${kHi} का पता है: ${addrHi}।${phone ? ` फ़ोन: ${phone}।` : ' सूची में फ़ोन नंबर नहीं दिया है।'}`]],
    },
    sources: [cgList],
  };
};

export const RTO_OFFICE_MP = {
  'MP-06': mp('MP-06', 'Morena', 'मुरैना', 'rto', '', 'rtomor@mp.gov.in', 'gwl'),
  'MP-07': mp('MP-07', 'Gwalior', 'ग्वालियर', 'rto', '', 'rto.gwl@mp.gov.in', 'gwl', { en: HQ_EN, hi: HQ_HI, sources: [gwlNic] }),
  'MP-08': mp('MP-08', 'Guna', 'गुना', 'dto', '07542-221905', 'rtogun@mp.gov.in', 'gwl'),
  'MP-09': mp('MP-09', 'Indore', 'इंदौर', 'rto', '0731-2363151', 'rto.ind@mp.gov.in', 'ind'),
  'MP-14': mp('MP-14', 'Mandsaur', 'मंदसौर', 'dto', '07422-255364', 'rtomnd@mp.gov.in', 'ujj'),
  'MP-17': mp('MP-17', 'Rewa', 'रीवा', 'rto', '07662-251077', 'rtorew@mp.gov.in', 'rew'),
  'MP-19': mp('MP-19', 'Satna', 'सतना', 'dto', '07672-226320, 07672-224664', 'rtostn@mp.gov.in', 'rew'),
  'MP-20': mp('MP-20', 'Jabalpur', 'जबलपुर', 'rto', '0761-2621328, 0761-4045626', 'rtojbl@mp.gov.in', 'jbp'),
  'MP-32': mp('MP-32', 'Datia', 'दतिया', 'dto', '07522-234745', 'rtodta@mp.gov.in', 'gwl'),
  'MP-33': mp('MP-33', 'Shivpuri', 'शिवपुरी', 'dto', '07492-223435', 'rto.svp@mp.gov.in', 'gwl'),
  'MP-34': mp('MP-34', 'Damoh', 'दमोह', 'dto', '07812-222930', 'rtodmh@mp.gov.in', 'sgr'),
  'MP-35': mp('MP-35', 'Panna', 'पन्ना', 'dto', '', 'rtopna@mp.gov.in', 'sgr'),
  'MP-37': mp('MP-37', 'Sehore', 'सीहोर', 'dto', '07562-227428', 'rtoseh@mp.gov.in', 'bpl'),
  'MP-41': mp('MP-41', 'Dewas', 'देवास', 'dto', '07272-228422', 'rtodws@mp.gov.in', 'ujj'),
  'MP-43': mp('MP-43', 'Ratlam', 'रतलाम', 'dto', '07414-222443', 'rtortm@mp.gov.in', 'ujj'),
  'MP-45': mp('MP-45', 'Jhabua', 'झाबुआ', 'dto', '07392-243557', 'rto.jhb@mp.gov.in', 'ind', {
    en: ['The Jhabua district website describes the office\'s work: vehicle registration, fitness, permits and driving licences, plus tax recovery, action against vehicles running without papers, and road safety. It also mentions the Pink Driving Licence (free licences for women and girls) and a 50% bus-fare concession for persons with disabilities.'],
    hi: ['झाबुआ ज़िले की वेबसाइट इस ऑफ़िस का काम बताती है: गाड़ी का रजिस्ट्रेशन, फ़िटनेस, परमिट और ड्राइविंग लाइसेंस, साथ में टैक्स वसूली, बिना कागज़ चलने वाली गाड़ियों पर कार्रवाई और सड़क सुरक्षा। वहाँ पिंक ड्राइविंग लाइसेंस (महिलाओं और लड़कियों को मुफ़्त लाइसेंस) और दिव्यांगों को बस किराए में 50% छूट का भी ज़िक्र है।'],
    sources: [jhbNic],
  }),
  'MP-65': mp('MP-65', 'Anuppur', 'अनूपपुर', 'dto', '', 'rtoanp@mp.gov.in', 'shd'),
  'MP-66': mp('MP-66', 'Singrauli', 'सिंगरौली', 'dto', '', 'rtosgl@mp.gov.in', 'rew'),
  'MP-70': mp('MP-70', 'Agar Malwa', 'आगर मालवा', 'dto', '', 'rtoagr@mp.gov.in', 'ujj'),
  'CG-09': cg('CG-09', 'DTO', 'Kabirdham', 'कबीरधाम', 'Chhirpani Colony, Kabirdham (Kawardha), Chhattisgarh', 'छिरपानी कॉलोनी, कबीरधाम (कवर्धा), छत्तीसगढ़', '07741-233556',
    [['CG-28 Mungeli', 'CG-28 मुंगेली', 'DTO Mungeli, Gram Bachhera, Post Bhatgaon, Tehsil Pathariya', 'DTO मुंगेली, ग्राम बछेरा, पोस्ट भटगांव, तहसील पथरिया'], ['CG-25 Bemetara', 'CG-25 बेमेतरा', 'DTO Bemetara, Raipur Road NH-30, near District Jail, Gunarbod · 07824-299005', 'DTO बेमेतरा, रायपुर रोड NH-30, ज़िला जेल के पास, गुनरबोड़ · 07824-299005']]),
  'CG-10': cg('CG-10', 'RTO', 'Bilaspur', 'बिलासपुर', 'Traffic Park, Sipat Road, Gram Lagra, Bilaspur, Chhattisgarh', 'ट्रैफ़िक पार्क, सीपत रोड, ग्राम लगरा, बिलासपुर, छत्तीसगढ़', '',
    [['CG-28 Mungeli', 'CG-28 मुंगेली', 'DTO Mungeli, Gram Bachhera, Post Bhatgaon, Tehsil Pathariya', 'DTO मुंगेली, ग्राम बछेरा, पोस्ट भटगांव, तहसील पथरिया'], ['CG-12 Korba', 'CG-12 कोरबा', 'DTO Korba, near Tehsil office, Rampur, Korba', 'DTO कोरबा, तहसील ऑफ़िस के पास, रामपुर, कोरबा'], ['CG-11 Janjgir-Champa', 'CG-11 जांजगीर-चांपा', 'DTO Janjgir-Champa, Jarve Road, Janjgir', 'DTO जांजगीर-चांपा, जर्वे रोड, जांजगीर']]),
  'CG-15': cg('CG-15', 'RTO', 'Ambikapur', 'अंबिकापुर', 'Pratappur Road, Sarganva, Ambikapur (Surguja), Chhattisgarh', 'प्रतापपुर रोड, सरगंवा, अंबिकापुर (सरगुजा), छत्तीसगढ़', '07774-220725',
    [['CG-29 Surajpur', 'CG-29 सूरजपुर', 'DTO Surajpur, Village Namadgiri, Ring Road', 'DTO सूरजपुर, ग्राम नमदगिरी, रिंग रोड'], ['CG-30 Balrampur', 'CG-30 बलरामपुर', 'DTO Balrampur, old Janpad building, in front of the Collector\'s bungalow, Main Road', 'DTO बलरामपुर, पुराना जनपद भवन, कलेक्टर बंगले के सामने, मेन रोड'], ['CG-16 Baikunthpur', 'CG-16 बैकुंठपुर', 'DTO Baikunthpur, Rampur Colony, near St. Joseph School · 07836-296313', 'DTO बैकुंठपुर, रामपुर कॉलोनी, सेंट जोसेफ़ स्कूल के पास · 07836-296313']]),
};
