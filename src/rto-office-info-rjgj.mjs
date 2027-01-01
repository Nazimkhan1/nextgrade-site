/**
 * Checked RTO office details for more Rajasthan and Gujarat codes (1 Jan 2027). Same shape as src/rto-office-info.mjs:
 * code → { checked, en: { rows, notes, faq }, hi: { … }, sources: [{ url, en, hi, seen }] }
 *
 * Rajasthan: every phone and office email below is from the Rajasthan transport department's contact list, read
 * live on 1 Jan 2027. We show only the office phone and office email, never an officer's name or mobile number.
 * Where the list has no office phone (Dudu, Kekri) or a number that is clearly broken (Pali: STD "76039"), we show
 * the email only. District changes (Dec 2024) are from the All India Radio (newsonair.gov.in) report.
 *
 * Gujarat: the Commissionerate of Transport site (cot.gujarat.gov.in) gave a server / certificate error when we
 * tried to open it on 1 Jan 2027, so the Gujarat facts come from the search engine's copy of its RTO/ARTO page.
 * Only facts that the copy states without conflict are used. Where its two pages disagree (Patan address) we leave
 * the address out.
 *
 * Codes in scope with nothing verifiable, left out: GJ-27 (Vastral / Ahmedabad East: no address or phone in the
 * official copy), GJ-39 (Anjar: not in the official copy).
 * Codes in scope that already have a block in src/rto-office-info.mjs, not repeated here: RJ-14, RJ-20, RJ-32,
 * RJ-40, RJ-45, RJ-58, GJ-40.
 */

const RJ_LIST = 'https://transport.rajasthan.gov.in/content/transportportal/en/transport/contactus/telephoneNo1.html';
const src = {
  rjList: { url: RJ_LIST, en: 'Rajasthan Transport Department — contact list', hi: 'राजस्थान परिवहन विभाग — संपर्क सूची', seen: 'Jan 2027' },
  rjDistricts: { url: 'https://www.newsonair.gov.in/rajasthan-govt-announces-to-dissolve-9-out-of-17-districts-created-by-previous-govt', en: 'All India Radio — Rajasthan dissolves 9 of the 17 new districts (28 Dec 2024)', hi: 'ऑल इंडिया रेडियो — राजस्थान ने 17 में से 9 नए ज़िले ख़त्म किए (28 दिसंबर 2024)', seen: 'Jan 2027' },
  gjList: { url: 'https://cot.gujarat.gov.in/rto-arto.htm', en: 'Gujarat Commissionerate of Transport — RTO/ARTO offices', hi: 'गुजरात परिवहन आयुक्तालय — RTO/ARTO कार्यालयों की सूची', seen: 'search copy, Jan 2027 (live page gave an error)' },
};

// Rajasthan regional offices (RTO) and the district offices (DTO) the department's list places under each
const RJ_REGION = {
  jodhpur: { en: 'RTO Jodhpur', hi: 'RTO जोधपुर', phone: '0291-2544191', email: 'rto.jodhpur.tport@rajasthan.gov.in', dtoEn: 'Balotra, Barmer, Jaisalmer, Phalodi, Pipar City and Pokaran', dtoHi: 'बालोतरा, बाड़मेर, जैसलमेर, फलोदी, पीपाड़ सिटी और पोकरण' },
  ajmer: { en: 'RTO Ajmer', hi: 'RTO अजमेर', phone: '0145-2787047', email: 'rto.ajmer.tport@rajasthan.gov.in', dtoEn: 'Beawar, Didwana, Kekri, Kishangarh, Nagaur and Tonk', dtoHi: 'ब्यावर, डीडवाना, केकड़ी, किशनगढ़, नागौर और टोंक' },
  sikar: { en: 'RTO Sikar', hi: 'RTO सीकर', phone: '01572-248546', email: 'rto.sikar.tport@rajasthan.gov.in', dtoEn: 'Churu, Jhunjhunu, Sujangarh and a sub-office at Khetri', dtoHi: 'चूरू, झुंझुनूं, सुजानगढ़ और खेतड़ी का उप-कार्यालय' },
  bharatpur: { en: 'RTO Bharatpur', hi: 'RTO भरतपुर', phone: '05644-299280', email: 'rto.bharatpur.tport@rajasthan.gov.in', dtoEn: 'Bharatpur and Dholpur', dtoHi: 'भरतपुर और धौलपुर' },
  pali: { en: 'RTO Pali', hi: 'RTO पाली', phone: '', email: 'rto.pali.tport@rajasthan.gov.in', dtoEn: 'Abu Road, Bhinmal, Jalore, Sirohi and Sumerpur', dtoHi: 'आबू रोड, भीनमाल, जालोर, सिरोही और सुमेरपुर' },
  dausa: { en: 'RTO Dausa', hi: 'RTO दौसा', phone: '01427-223225', email: 'rto.dausa.tport@rajasthan.gov.in', dtoEn: 'Karauli and Sawai Madhopur', dtoHi: 'करौली और सवाई माधोपुर' },
  udaipur: { en: 'RTO Udaipur', hi: 'RTO उदयपुर', phone: '0294-2471522', email: 'rto.udaipur.tport@rajasthan.gov.in', dtoEn: 'Banswara, Dungarpur, Rajsamand and Salumbar', dtoHi: 'बांसवाड़ा, डूंगरपुर, राजसमंद और सलूंबर' },
  chittorgarh: { en: 'RTO Chittorgarh', hi: 'RTO चित्तौड़गढ़', phone: '01472-241292', email: 'rto.chittorgarh.tport@rajasthan.gov.in', dtoEn: 'Bhilwara, Pratapgarh and Shahpura', dtoHi: 'भीलवाड़ा, प्रतापगढ़ और शाहपुरा' },
  jaipur1: { en: 'RTO Jaipur-I', hi: 'RTO जयपुर-प्रथम', phone: '0141-2708318', email: 'rto.jaipur.tport@rajasthan.gov.in', dtoEn: 'Dudu, plus the Jhalana and Jagatpura offices in Jaipur city', dtoHi: 'दूदू, और जयपुर शहर में झालाना व जगतपुरा के ऑफ़िस' },
};

const PRACTICAL_EN = 'Most work — a new or renewed licence, RC transfer, duplicate RC, address change, NOC, tax — is started online on parivahan.gov.in (Vahan for vehicles, Sarathi for licences). You pick this office while applying and visit only for the steps that need you in person, such as the driving test or vehicle inspection. Carry the originals of every document you uploaded.';
const PRACTICAL_HI = 'ज़्यादातर काम — नया या रिन्यू लाइसेंस, RC ट्रांसफ़र, डुप्लीकेट RC, पता बदलना, NOC, टैक्स — parivahan.gov.in पर ऑनलाइन शुरू होता है (गाड़ी के लिए वाहन, लाइसेंस के लिए सारथी)। आवेदन करते समय यही ऑफ़िस चुनें और सिर्फ़ उन कामों के लिए जाएँ जिनमें आपका होना ज़रूरी है, जैसे ड्राइविंग टेस्ट या गाड़ी की जाँच। जो भी काग़ज़ अपलोड किए हों, उनके असली काग़ज़ साथ ले जाएँ।';
const HQ_EN = 'If a number does not answer, the department\'s list asks people to contact its admin section at the Jaipur headquarters on 0141-2850613 for updated details.';
const HQ_HI = 'अगर कोई नंबर न लगे, तो विभाग की सूची में लिखा है कि ताज़ा जानकारी के लिए जयपुर मुख्यालय के एडमिन सेक्शन से 0141-2850613 पर बात करें।';

/**
 * One Rajasthan office. kind: 'DTO' (district transport office under a regional office) or 'RTO' (the regional office).
 */
const rj = ({ code, kind, en, hi, phone = '', email, region, notesEn = [], notesHi = [], sources = [] }) => {
  const R = RJ_REGION[region];
  const isRto = kind === 'RTO';
  const contactEn = [phone && `office phone ${phone}`, `email ${email}`].filter(Boolean).join(' · ');
  const contactHi = [phone && `ऑफ़िस फ़ोन ${phone}`, `ईमेल ${email}`].filter(Boolean).join(' · ');
  const regionContactEn = [R.phone && `phone ${R.phone}`, R.email].filter(Boolean).join(' · ');
  const regionContactHi = [R.phone && `फ़ोन ${R.phone}`, R.email].filter(Boolean).join(' · ');
  const officeEn = isRto ? `Regional Transport Office (RTO) ${en}` : `District Transport Office (DTO) ${en}`;
  const officeHi = isRto ? `क्षेत्रीय परिवहन कार्यालय (RTO) ${hi}` : `ज़िला परिवहन कार्यालय (DTO) ${hi}`;
  return {
    checked: 'Jan 2027',
    en: {
      rows: [
        ['Office', officeEn],
        ['Contact', contactEn.charAt(0).toUpperCase() + contactEn.slice(1)],
        ...(isRto ? [['District offices under it', R.dtoEn]] : [['Regional office above it', `${R.en} (${regionContactEn})`], [`Other district offices under ${R.en}`, R.dtoEn]]),
      ],
      notes: [
        isRto
          ? `${code} belongs to ${R.en}, one of the regional transport offices in the Rajasthan transport department's contact list. The same list places the district transport offices at ${R.dtoEn} under this regional office, so appeals and some permit work for those districts also come here.`
          : `${code} is linked to the district transport office at ${en}. In the Rajasthan transport department's contact list this office sits under ${R.en}, which also looks after the offices at ${R.dtoEn}. Routine work is done at the DTO; some permit and appeal matters go to ${R.en}.`,
        ...notesEn,
        PRACTICAL_EN,
        HQ_EN,
      ],
      faq: [[`What is the ${isRto ? 'RTO' : 'DTO'} ${en} phone number for ${code}?`,
        phone
          ? `As per the Rajasthan transport department's contact list, ${officeEn} can be reached on ${phone} (${email}).${isRto ? '' : ` It comes under ${R.en}${R.phone ? ` (${R.phone})` : ''}.`}`
          : `The Rajasthan transport department's contact list gives no working office phone for ${officeEn}; its office email is ${email}.${isRto ? '' : ` It comes under ${R.en}${R.phone ? `, phone ${R.phone}` : ''}.`}`]],
    },
    hi: {
      rows: [
        ['ऑफ़िस', officeHi],
        ['संपर्क', contactHi],
        ...(isRto ? [['इसके नीचे के ज़िला ऑफ़िस', R.dtoHi]] : [['ऊपर का क्षेत्रीय ऑफ़िस', `${R.hi} (${regionContactHi})`], [`${R.hi} के नीचे के दूसरे ज़िला ऑफ़िस`, R.dtoHi]]),
      ],
      notes: [
        isRto
          ? `${code} ${R.hi} का कोड है। राजस्थान परिवहन विभाग की संपर्क सूची में ${R.dtoHi} के ज़िला परिवहन कार्यालय इसी क्षेत्रीय ऑफ़िस के नीचे हैं, इसलिए उन ज़िलों की अपील और कुछ परमिट के काम भी यहीं आते हैं।`
          : `${code} ${hi} के ज़िला परिवहन कार्यालय (DTO) से जुड़ा है। राजस्थान परिवहन विभाग की संपर्क सूची में यह ऑफ़िस ${R.hi} के नीचे है, जो ${R.dtoHi} के ऑफ़िस भी देखता है। रोज़ का काम DTO में होता है; कुछ परमिट और अपील के मामले ${R.hi} जाते हैं।`,
        ...notesHi,
        PRACTICAL_HI,
        HQ_HI,
      ],
      faq: [[`${code} वाले ${hi} ${isRto ? 'RTO' : 'DTO'} का फ़ोन नंबर क्या है?`,
        phone
          ? `राजस्थान परिवहन विभाग की संपर्क सूची के अनुसार ${officeHi} का फ़ोन ${phone} और ईमेल ${email} है।${isRto ? '' : ` यह ${R.hi}${R.phone ? ` (${R.phone})` : ''} के अंतर्गत आता है।`}`
          : `राजस्थान परिवहन विभाग की संपर्क सूची में ${officeHi} का कोई चालू ऑफ़िस फ़ोन नहीं दिया है; ऑफ़िस का ईमेल ${email} है।${isRto ? '' : ` यह ${R.hi}${R.phone ? ` (फ़ोन ${R.phone})` : ''} के अंतर्गत आता है।`}`]],
    },
    sources: [src.rjList, ...sources],
  };
};

const DISTRICT_KEPT_EN = (d) => `${d} became a separate district in 2023. When the state cabinet reviewed the new districts on 28 Dec 2024 it kept ${d} as a district (nine others, such as Dudu and Kekri, were dissolved).`;
const DISTRICT_KEPT_HI = (d) => `${d} 2023 में अलग ज़िला बना। 28 दिसंबर 2024 को राज्य मंत्रिमंडल ने नए ज़िलों की समीक्षा की, तब ${d} ज़िला बना रहा (दूदू, केकड़ी जैसे नौ दूसरे ज़िले ख़त्म किए गए)।`;
const DISTRICT_GONE_EN = (d, old) => `${d} was made a separate district in 2023, but the state cabinet dissolved it on 28 Dec 2024 along with eight other new districts, so the area is again counted with ${old} district. The DTO office at ${d} is still in the transport department's contact list, and vehicles registered there keep their number.`;
const DISTRICT_GONE_HI = (d, old) => `${d} 2023 में अलग ज़िला बना था, पर 28 दिसंबर 2024 को राज्य मंत्रिमंडल ने आठ दूसरे नए ज़िलों के साथ इसे ख़त्म कर दिया, इसलिए यह इलाक़ा फिर ${old} ज़िले में गिना जाता है। ${d} का DTO ऑफ़िस परिवहन विभाग की संपर्क सूची में अब भी है, और यहाँ रजिस्टर हुई गाड़ियों का नंबर वही रहता है।`;

// Gujarat: one office each, from the Commissionerate's RTO/ARTO page (search copy)
const gj = ({ code, kindEn, kindHi, en, hi, addrEn = '', addrHi = '', phone, email, areaEn, areaHi, notesEn = [], notesHi = [] }) => ({
  checked: 'Jan 2027',
  en: {
    rows: [
      ['Office', `${kindEn} ${en}`],
      ...(addrEn ? [['Address', addrEn]] : []),
      ['Contact', `Office phone ${phone}${email ? ` · ${email}` : ''}`],
      ['Area', areaEn],
    ],
    notes: [
      `The Gujarat Commissionerate of Transport lists ${code} for the ${kindEn} at ${en}. ${areaEn} is the area its registrations cover.`,
      ...notesEn,
      PRACTICAL_EN,
      'Gujarat also runs its transport services on parivahan.gov.in; office timings and counters can change, so call before you travel.',
    ],
    faq: [[`What is the ${kindEn} ${en} phone number for ${code}?`, `The Gujarat Commissionerate of Transport lists the ${kindEn} at ${en} with office phone ${phone}${email ? ` and email ${email}` : ''}.${addrEn ? ` Address: ${addrEn}.` : ''}`]],
  },
  hi: {
    rows: [
      ['ऑफ़िस', `${kindHi} ${hi}`],
      ...(addrHi ? [['पता', addrHi]] : []),
      ['संपर्क', `ऑफ़िस फ़ोन ${phone}${email ? ` · ${email}` : ''}`],
      ['इलाक़ा', areaHi],
    ],
    notes: [
      `गुजरात परिवहन आयुक्तालय की सूची में ${code} ${hi} के ${kindHi} का कोड है। ${areaHi} — इसी इलाक़े की गाड़ियाँ यहाँ रजिस्टर होती हैं।`,
      ...notesHi,
      PRACTICAL_HI,
      'गुजरात में भी परिवहन की सेवाएँ parivahan.gov.in पर चलती हैं; ऑफ़िस का समय और काउंटर बदल सकते हैं, इसलिए जाने से पहले फ़ोन कर लें।',
    ],
    faq: [[`${code} वाले ${hi} ${kindHi} का फ़ोन नंबर क्या है?`, `गुजरात परिवहन आयुक्तालय की सूची में ${hi} ${kindHi} का ऑफ़िस फ़ोन ${phone}${email ? ` और ईमेल ${email}` : ''} है।${addrHi ? ` पता: ${addrHi}।` : ''}`]],
  },
  sources: [src.gjList],
});

export const RTO_OFFICE_RJGJ = {
  'RJ-04': rj({ code: 'RJ-04', kind: 'DTO', en: 'Barmer', hi: 'बाड़मेर', phone: '02982-220615', email: 'dto.barmer.tport@rajasthan.gov.in', region: 'jodhpur',
    notesEn: ['Balotra, once part of Barmer district, has its own DTO and its own code, RJ-39. A vehicle registered at Balotra before that may still carry RJ-04; the number does not change when the district does.'],
    notesHi: ['बालोतरा पहले बाड़मेर ज़िले में था; अब उसका अपना DTO और अपना कोड RJ-39 है। उससे पहले बालोतरा में रजिस्टर हुई गाड़ी पर RJ-04 हो सकता है; ज़िला बदलने से नंबर नहीं बदलता।'] }),
  'RJ-39': rj({ code: 'RJ-39', kind: 'DTO', en: 'Balotra', hi: 'बालोतरा', phone: '02988-225750', email: 'dto.balotra.tport@rajasthan.gov.in', region: 'jodhpur',
    notesEn: [DISTRICT_KEPT_EN('Balotra')], notesHi: [DISTRICT_KEPT_HI('बालोतरा')], sources: [src.rjDistricts] }),
  'RJ-19': rj({ code: 'RJ-19', kind: 'RTO', en: 'Jodhpur', hi: 'जोधपुर', phone: '0291-2544191', email: 'rto.jodhpur.tport@rajasthan.gov.in', region: 'jodhpur',
    notesEn: ['Jodhpur is one of the larger offices in the list: besides the RTO it has two assistant RTOs and district transport officers, including one for enforcement. For an old vehicle (transfer, NOC, duplicate RC) go to the office that first registered it — the RC says which.'],
    notesHi: ['सूची में जोधपुर बड़े ऑफ़िसों में है — RTO के अलावा दो सहायक RTO और ज़िला परिवहन अधिकारी, जिनमें एक प्रवर्तन (enforcement) का है। पुरानी गाड़ी का काम (ट्रांसफ़र, NOC, डुप्लीकेट RC) उसी ऑफ़िस में होता है जहाँ वह पहली बार रजिस्टर हुई थी — RC पर यह लिखा होता है।'] }),
  'RJ-10': rj({ code: 'RJ-10', kind: 'DTO', en: 'Churu', hi: 'चूरू', phone: '01562-250950', email: 'dto.churu.tport@rajasthan.gov.in', region: 'sikar',
    notesEn: ['Sujangarh, in Churu district, has its own district transport office in the list. If you live near Sujangarh, check whether your work is handled there before going to Churu.'],
    notesHi: ['चूरू ज़िले के सुजानगढ़ में सूची के अनुसार अलग ज़िला परिवहन कार्यालय है। सुजानगढ़ के पास रहते हैं तो चूरू जाने से पहले देख लें कि आपका काम वहीं तो नहीं होता।'] }),
  'RJ-11': rj({ code: 'RJ-11', kind: 'DTO', en: 'Dholpur', hi: 'धौलपुर', phone: '05642-224577', email: 'dto.dholpur.tport@rajasthan.gov.in', region: 'bharatpur',
    notesEn: ['Dholpur borders Uttar Pradesh and Madhya Pradesh. A vehicle bought in another state and kept in Dholpur for more than a year needs re-registration here with a NOC from the old office; start it on parivahan.gov.in.'],
    notesHi: ['धौलपुर उत्तर प्रदेश और मध्य प्रदेश की सीमा पर है। दूसरे राज्य से ली गई गाड़ी अगर धौलपुर में एक साल से ज़्यादा रहे, तो पुराने ऑफ़िस की NOC लेकर यहाँ दोबारा रजिस्ट्रेशन कराना होता है; यह parivahan.gov.in पर शुरू करें।'] }),
  'RJ-21': rj({ code: 'RJ-21', kind: 'DTO', en: 'Nagaur', hi: 'नागौर', phone: '01582-240540', email: 'dto.nagaur.tport@rajasthan.gov.in', region: 'ajmer',
    notesEn: ['Didwana, which was part of Nagaur district, now has its own DTO (phone 01580-222131, dto.didwana.tport@rajasthan.gov.in) in the same list. Didwana-Kuchaman was one of the new districts the state kept in its 28 Dec 2024 review.'],
    notesHi: ['डीडवाना, जो पहले नागौर ज़िले में था, अब उसी सूची में अपना DTO रखता है (फ़ोन 01580-222131, dto.didwana.tport@rajasthan.gov.in)। 28 दिसंबर 2024 की समीक्षा में राज्य ने डीडवाना-कुचामन ज़िले को बनाए रखा।'], sources: [src.rjDistricts] }),
  'RJ-36': rj({ code: 'RJ-36', kind: 'DTO', en: 'Beawar', hi: 'ब्यावर', phone: '01462-225841', email: 'dto.beawar.tport@rajasthan.gov.in', region: 'ajmer',
    notesEn: [DISTRICT_KEPT_EN('Beawar')], notesHi: [DISTRICT_KEPT_HI('ब्यावर')], sources: [src.rjDistricts] }),
  'RJ-48': rj({ code: 'RJ-48', kind: 'DTO', en: 'Kekri', hi: 'केकड़ी', email: 'dto.kekri.tport@rajasthan.gov.in', region: 'ajmer',
    notesEn: [DISTRICT_GONE_EN('Kekri', 'Ajmer')], notesHi: [DISTRICT_GONE_HI('केकड़ी', 'अजमेर')], sources: [src.rjDistricts] }),
  'RJ-47': rj({ code: 'RJ-47', kind: 'DTO', en: 'Dudu', hi: 'दूदू', email: 'dto.dudu.tport@rajasthan.gov.in', region: 'jaipur1',
    notesEn: [DISTRICT_GONE_EN('Dudu', 'Jaipur')], notesHi: [DISTRICT_GONE_HI('दूदू', 'जयपुर')], sources: [src.rjDistricts] }),
  'RJ-22': rj({ code: 'RJ-22', kind: 'RTO', en: 'Pali', hi: 'पाली', email: 'rto.pali.tport@rajasthan.gov.in', region: 'pali',
    notesEn: ['Pali was also made a division in 2023; the state dissolved the Pali division on 28 Dec 2024. The regional transport office at Pali is separate from that and is still in the department\'s list.'],
    notesHi: ['2023 में पाली को संभाग भी बनाया गया था; 28 दिसंबर 2024 को राज्य ने पाली संभाग ख़त्म कर दिया। पाली का क्षेत्रीय परिवहन कार्यालय इससे अलग है और विभाग की सूची में अब भी है।'], sources: [src.rjDistricts] }),
  'RJ-38': rj({ code: 'RJ-38', kind: 'DTO', en: 'Abu Road', hi: 'आबू रोड', phone: '02974-298128', email: 'dto.aburoad.tport@rajasthan.gov.in', region: 'pali',
    notesEn: ['Abu Road is in Sirohi district. The district headquarters has its own DTO at Sirohi (phone 02972-221688, dto.sirohi.tport@rajasthan.gov.in), so Sirohi-area vehicles may be registered at either office.'],
    notesHi: ['आबू रोड सिरोही ज़िले में है। ज़िला मुख्यालय सिरोही में अलग DTO है (फ़ोन 02972-221688, dto.sirohi.tport@rajasthan.gov.in), इसलिए सिरोही इलाक़े की गाड़ी दोनों में से किसी भी ऑफ़िस में रजिस्टर हो सकती है।'] }),
  'RJ-25': rj({ code: 'RJ-25', kind: 'DTO', en: 'Sawai Madhopur', hi: 'सवाई माधोपुर', phone: '07462-220274', email: 'dto.sawaimadhopur.tport@rajasthan.gov.in', region: 'dausa',
    notesEn: ['Gangapur City, in Sawai Madhopur district, was made a separate district in 2023 and dissolved again on 28 Dec 2024, so it is once more part of Sawai Madhopur district.'],
    notesHi: ['सवाई माधोपुर ज़िले का गंगापुर सिटी 2023 में अलग ज़िला बना और 28 दिसंबर 2024 को फिर ख़त्म कर दिया गया, इसलिए वह फिर सवाई माधोपुर ज़िले में है।'], sources: [src.rjDistricts] }),
  'RJ-27': rj({ code: 'RJ-27', kind: 'RTO', en: 'Udaipur', hi: 'उदयपुर', phone: '0294-2471522', email: 'rto.udaipur.tport@rajasthan.gov.in', region: 'udaipur',
    notesEn: ['The list also gives the assistant RTO at Udaipur a separate line, 0294-2471521. Salumbar, once in Udaipur district, now has its own DTO and the code RJ-58, so an older Salumbar vehicle may still show RJ-27.'],
    notesHi: ['सूची में उदयपुर के सहायक RTO (ARTO) का अलग फ़ोन 0294-2471521 भी है। सलूंबर पहले उदयपुर ज़िले में था; अब उसका अपना DTO और कोड RJ-58 है, इसलिए सलूंबर की पुरानी गाड़ी पर RJ-27 दिख सकता है।'] }),
  'RJ-35': rj({ code: 'RJ-35', kind: 'DTO', en: 'Pratapgarh', hi: 'प्रतापगढ़', phone: '01478-220699', email: 'dto.partapgarh.tport@rajasthan.gov.in', region: 'chittorgarh',
    notesEn: ['Note the spelling in the office email: "partapgarh". Pratapgarh district was carved out of Chittorgarh, Udaipur and Banswara districts in 2008, which is why it still comes under the Chittorgarh regional office.'],
    notesHi: ['ऑफ़िस के ईमेल में स्पेलिंग "partapgarh" है, ध्यान रखें। प्रतापगढ़ ज़िला 2008 में चित्तौड़गढ़, उदयपुर और बांसवाड़ा के हिस्सों से बना, इसलिए यह अब भी चित्तौड़गढ़ के क्षेत्रीय ऑफ़िस के नीचे है।'] }),

  'GJ-04': gj({ code: 'GJ-04', kindEn: 'RTO', kindHi: 'RTO', en: 'Bhavnagar', hi: 'भावनगर', addrEn: 'Dhanechi Vadla, Bhavnagar 364003', addrHi: 'धनेची वडला, भावनगर 364003', phone: '0278-2424004', email: '',
    areaEn: 'The whole of Bhavnagar district', areaHi: 'पूरा भावनगर ज़िला',
    notesEn: ['The Commissionerate\'s two pages give two different emails for this office, so we have left the email out; the phone (0278-2424004) and fax (0278-2424293) are the same on both.'],
    notesHi: ['आयुक्तालय के दो पेजों पर इस ऑफ़िस के दो अलग ईमेल हैं, इसलिए हमने ईमेल नहीं लिखा; फ़ोन (0278-2424004) और फ़ैक्स (0278-2424293) दोनों पर एक जैसे हैं।'] }),
  'GJ-24': gj({ code: 'GJ-24', kindEn: 'ARTO', kindHi: 'ARTO', en: 'Patan', hi: 'पाटन', phone: '02766-223100', email: 'arto-trans-ptn@gujarat.gov.in',
    areaEn: 'The whole of Patan district', areaHi: 'पूरा पाटन ज़िला',
    notesEn: ['Patan has an assistant regional transport office (ARTO). The Commissionerate\'s pages give two different addresses for it, so we have not printed one — call the office number, which is the same on both pages, before you go.'],
    notesHi: ['पाटन में सहायक क्षेत्रीय परिवहन कार्यालय (ARTO) है। आयुक्तालय के पेजों पर इसके दो अलग पते हैं, इसलिए हमने पता नहीं लिखा — जाने से पहले ऑफ़िस नंबर पर फ़ोन करें, जो दोनों पेजों पर एक ही है।'] }),
  'GJ-38': gj({ code: 'GJ-38', kindEn: 'ARTO', kindHi: 'ARTO', en: 'Bavla', hi: 'बावला', addrEn: 'Amrutbaug, near Swaminarayan Gate, Bavla, Ahmedabad district', addrHi: 'अमृतबाग, स्वामीनारायण गेट के पास, बावला, अहमदाबाद ज़िला', phone: '02714-232410 / 232411', email: 'artor-trans-ahd@gujarat.gov.in',
    areaEn: 'Rural Ahmedabad district outside the city offices', areaHi: 'शहर के ऑफ़िसों से बाहर का ग्रामीण अहमदाबाद ज़िला',
    notesEn: ['Ahmedabad city vehicles are registered at the city RTO (GJ-01) and the Ahmedabad East office (GJ-27). The Bavla office serves the rural part of the district; when you apply on parivahan.gov.in, choose the office that covers your address.'],
    notesHi: ['अहमदाबाद शहर की गाड़ियाँ शहर के RTO (GJ-01) और अहमदाबाद पूर्व ऑफ़िस (GJ-27) में रजिस्टर होती हैं। बावला ऑफ़िस ज़िले के ग्रामीण हिस्से के लिए है; parivahan.gov.in पर आवेदन करते समय वही ऑफ़िस चुनें जो आपके पते वाले इलाक़े का है।'] }),
};
