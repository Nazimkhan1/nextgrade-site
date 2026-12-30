/**
 * State guides for five north-eastern states (AR, ML, MN, MZ, NL), hi + en, written 29 Dec 2026 by the NextGrade team.
 * Same shape as STATE_GUIDE in src/rto-state-guides.mjs.
 * Code facts come from src/rto-data.mjs. State-specific facts were checked on 29 Dec 2026 only where an official page opened:
 *  - Meghalaya: megtransport.gov.in (opened)
 *  - Mizoram: transport.mizoram.gov.in (opened)
 *  - Manipur: manipur.mygov.in/group/department-transport/ (opened; manipurtransport.gov.in did not open)
 *  - Arunachal Pradesh: tirap.nic.in notice on Vahan 4.0 (opened; no state transport site could be found or opened)
 *  - Nagaland: no official transport site opened, so the guide stays general
 *  - sarathi.parivahan.gov.in (opened; all five states are in its state list)
 * No fees, tax rates, fines or deadlines are given; readers are sent to the official pages.
 */

const VAHAN_HI = [`https://vahan.parivahan.gov.in/vahanservice/`, `Vahan — RC से जुड़ी ऑनलाइन सेवाएँ`];
const VAHAN_EN = [`https://vahan.parivahan.gov.in/vahanservice/`, `Vahan — online RC services`];
const SARATHI_HI = [`https://sarathi.parivahan.gov.in/sarathiservice/stateSelection.do`, `Sarathi — ड्राइविंग लाइसेंस की ऑनलाइन सेवाएँ`];
const SARATHI_EN = [`https://sarathi.parivahan.gov.in/sarathiservice/stateSelection.do`, `Sarathi — online driving licence services`];
const CHALLAN_HI = [`https://echallan.parivahan.gov.in/`, `ई-चालान देखें और भरें`];
const CHALLAN_EN = [`https://echallan.parivahan.gov.in/`, `Check and pay e-challans`];

// Steps that work the same way in all five states (national Vahan/Sarathi process)
const STEPS_HI = {
  newReg: [`नई गाड़ी का रजिस्ट्रेशन`, `नई गाड़ी का रजिस्ट्रेशन आमतौर पर शोरूम (डीलर) Vahan पोर्टल पर करता है। डीलर को अपना सही पता प्रमाण और वही मोबाइल नंबर दें जो आप चलाते हैं, क्योंकि RC और आगे के सारे OTP इसी से जुड़ते हैं।`],
  transfer: [`पुरानी गाड़ी का ओनरशिप ट्रांसफ़र`, `Vahan पर अपना राज्य और RTO चुनकर "Transfer of Ownership" सेवा लें, फ़ॉर्म 29 और 30 भरें और फ़ीस ऑनलाइन जमा करें। आवेदन की रसीद रखें, क्योंकि दस्तावेज़ जाँच के लिए RTO/DTO दफ़्तर में बुलाया जा सकता है।`],
  address: [`RC में पता बदलना`, `घर बदलने पर Vahan पर "Change of Address" चुनें और नए पते का प्रमाण लगाएँ। नंबर वही रहता है, सिर्फ़ RC पर पता बदलता है।`],
  noc: [`दूसरे राज्य के लिए NOC`, `गाड़ी लेकर हमेशा के लिए दूसरे राज्य जा रहे हों तो Vahan पर "NOC" सेवा से अपने RTO/DTO से अनापत्ति प्रमाण पत्र लें। पहले सारे चालान और टैक्स साफ़ कर लें।`],
  dl: [`ड्राइविंग लाइसेंस`, `लर्नर लाइसेंस, पक्का लाइसेंस, नवीनीकरण और पता बदलने का काम Sarathi पोर्टल पर होता है। Sarathi की राज्य सूची में इस राज्य का नाम चुनें, फिर सेवा चुनें; ड्राइविंग टेस्ट के लिए दफ़्तर जाना पड़ता है।`],
};
const STEPS_EN = {
  newReg: [`New vehicle registration`, `For a new vehicle, the showroom (dealer) normally does the registration on Vahan. Give the dealer correct address proof and a mobile number you actually use, because the RC and every later OTP depend on it.`],
  transfer: [`Ownership transfer of a used vehicle`, `On Vahan, pick your state and RTO, choose "Transfer of Ownership", fill Forms 29 and 30 and pay the fee online. Keep the receipt, because the RTO/DTO office may call you in to check documents.`],
  address: [`Address change on the RC`, `After moving house, choose "Change of Address" on Vahan and attach proof of the new address. The number stays the same; only the address on the RC changes.`],
  noc: [`NOC for another state`, `If you are moving to another state for good, apply on Vahan for an NOC from your RTO/DTO. Clear all challans and taxes first.`],
  dl: [`Driving licence`, `Learner's licence, permanent licence, renewal and address change are done on the Sarathi portal. Pick this state from Sarathi's state list, then the service; the driving test still needs a visit to the office.`],
};

const DOCS_HI = [`आधार कार्ड (मोबाइल नंबर जुड़ा हुआ)`, `पते का प्रमाण`, `गाड़ी की मौजूदा RC`, `वैध बीमा (इंश्योरेंस) की कॉपी`, `वैध PUC प्रमाण पत्र`, `फ़ॉर्म 29 और 30 (ट्रांसफ़र के लिए)`, `बैंक का NOC या फ़ॉर्म 35, अगर गाड़ी पर लोन था`];
const DOCS_EN = [`Aadhaar card (with mobile number linked)`, `Address proof`, `Current RC of the vehicle`, `Valid insurance copy`, `Valid PUC certificate`, `Forms 29 and 30 (for transfer)`, `Bank NOC or Form 35 if the vehicle had a loan`];

export const GUIDES_NE = {
  AR: {
    checked: '2026-12-29',
    hi: {
      h: `अरुणाचल प्रदेश में गाड़ी के काम: रजिस्ट्रेशन, ट्रांसफ़र, लाइसेंस`,
      paras: [
        `हमारी सूची में अरुणाचल प्रदेश के 18 RTO कोड हैं, जो AR-03 तवांग से शुरू होते हैं। यहाँ कोड ज़िला मुख्यालय वाले क़स्बे के नाम से जाने जाते हैं: AR-04 बोमडिला (पश्चिम कामेंग), AR-06 ज़ीरो (लोअर सुबनसिरी), AR-08 आलो/अलोंग (पश्चिम सियांग), AR-09 पासीघाट (पूर्व सियांग), AR-11 तेज़ू (लोहित), AR-13 खोंसा (तिरप) और AR-16 रोइंग। नए ज़िलों को भी अलग कोड मिले हैं: नामसाई ज़िला 2014 में लोहित से अलग बना और उसका कोड AR-20 है, जबकि 2018 में पश्चिम सियांग से अलग हुए लोअर सियांग का कोड AR-22 (सिजी) है।`,
        `इसका मतलब है कि नामसाई या लोअर सियांग की पुरानी गाड़ियों पर अब भी लोहित (AR-11) या पश्चिम सियांग (AR-08) का नंबर मिल सकता है — यह ग़लत नहीं है, नंबर गाड़ी के रजिस्ट्रेशन के समय के ज़िले से बनता है। राज्य में ज़िला परिवहन दफ़्तर (DTO) Vahan 4.0 पर काम करते हैं; मसलन तिरप ज़िले की सरकारी वेबसाइट पर 2019 का नोटिस है कि खोंसा DTO ने परिवहन निदेशालय, अरुणाचल प्रदेश के निर्देश पर रजिस्ट्रेशन Vahan 4.0 पर ले लिया।`,
        `29 दिसंबर 2026 को हमें राज्य परिवहन विभाग की कोई चालू आधिकारिक वेबसाइट नहीं मिली, इसलिए यहाँ हम सिर्फ़ वही तरीका बता रहे हैं जो राष्ट्रीय Vahan और Sarathi पोर्टल पर हर राज्य के लिए एक जैसा है। फ़ीस, टैक्स और दफ़्तर का समय अपने DTO से या Vahan पर ही पक्का करें।`,
      ],
      steps: [STEPS_HI.newReg, STEPS_HI.transfer, STEPS_HI.address, STEPS_HI.noc, STEPS_HI.dl],
      docs: DOCS_HI,
      mistakes: [
        `नए ज़िले में रहते हुए Vahan पर पुराना ज़िला/RTO चुन लेना। आवेदन उसी दफ़्तर के नाम से भरें जहाँ आपकी गाड़ी अभी दर्ज है — यह RC पर लिखा होता है।`,
        `पुरानी गाड़ी ख़रीदने से पहले चालान और लोन न देखना। echallan.parivahan.gov.in पर नंबर डालकर देखें, और RC पर लोन दिखे तो पहले बैंक का NOC लें।`,
        `बेचने के बाद ट्रांसफ़र टालना — जब तक RC में नाम नहीं बदलता, ज़िम्मेदारी पुराने मालिक की रहती है।`,
        `Vahan में पुराना मोबाइल नंबर रहना, जिससे OTP नहीं आता। पहले मोबाइल नंबर अपडेट करवाएँ।`,
      ],
      faq: [
        [`अरुणाचल प्रदेश में RTO के कितने कोड हैं?`, `हमारी सूची में 18 कोड हैं, AR-03 (तवांग) से AR-22 (सिजी, लोअर सियांग) तक। उदाहरण: पासीघाट AR-09, तेज़ू AR-11, नामसाई AR-20।`],
        [`AR-20 किस ज़िले का कोड है?`, `AR-20 नामसाई ज़िले का कोड है। नामसाई 17 नवंबर 2014 को लोहित ज़िले से अलग होकर बना था, इसलिए वहाँ की पुरानी गाड़ियों पर AR-11 (लोहित) भी दिख सकता है।`],
        [`अरुणाचल में ड्राइविंग लाइसेंस के लिए ऑनलाइन कहाँ आवेदन करें?`, `Sarathi पोर्टल (sarathi.parivahan.gov.in) पर राज्य सूची में "Arunachal Pradesh" चुनें। लर्नर लाइसेंस, नवीनीकरण जैसी सेवाएँ वहीं हैं; टेस्ट के लिए DTO दफ़्तर जाना होता है।`],
      ],
      links: [[`https://tirap.nic.in/vahan-4-0-implemented-at-tirap-district/`, `तिरप ज़िला: खोंसा DTO में Vahan 4.0 (नोटिस)`], VAHAN_HI, SARATHI_HI, CHALLAN_HI],
    },
    en: {
      h: `Vehicle work in Arunachal Pradesh: registration, transfer, licence`,
      paras: [
        `Our list has 18 RTO codes for Arunachal Pradesh, starting at AR-03 for Tawang. The codes are known by the district headquarters town: AR-04 Bomdila (West Kameng), AR-06 Ziro (Lower Subansiri), AR-08 Along/Aalo (West Siang), AR-09 Pasighat (East Siang), AR-11 Tezu (Lohit), AR-13 Khonsa (Tirap) and AR-16 Roing. Newer districts got their own codes too: Namsai district was carved out of Lohit in 2014 and uses AR-20, and Lower Siang, carved out of West Siang in 2018, uses AR-22 (Siji).`,
        `So older vehicles in Namsai or Lower Siang can still carry a Lohit (AR-11) or West Siang (AR-08) number. That is normal: the number reflects the district where the vehicle was first registered. District Transport Offices (DTOs) in the state work on Vahan 4.0; for example, the Tirap district website carries a 2019 notice that the Khonsa DTO moved its registration work to Vahan 4.0 on the instructions of the Directorate of Transport, Arunachal Pradesh.`,
        `On 29 December 2026 we could not find a working official website for the state transport department, so this guide sticks to the process that is the same for every state on the national Vahan and Sarathi portals. Confirm fees, taxes and office timings with your DTO or on Vahan.`,
      ],
      steps: [STEPS_EN.newReg, STEPS_EN.transfer, STEPS_EN.address, STEPS_EN.noc, STEPS_EN.dl],
      docs: DOCS_EN,
      mistakes: [
        `Picking the wrong district or RTO on Vahan after a district split. Apply under the office where the vehicle is registered now; it is printed on the RC.`,
        `Buying a used vehicle without checking challans and loans. Enter the number on echallan.parivahan.gov.in, and if the RC shows a loan, get the bank NOC first.`,
        `Putting off the transfer after a sale: until the RC shows the new name, liability stays with the old owner.`,
        `Leaving an old mobile number in Vahan, so the OTP never arrives. Update the mobile number first.`,
      ],
      faq: [
        [`How many RTO codes does Arunachal Pradesh have?`, `Our list has 18 codes, from AR-03 (Tawang) to AR-22 (Siji, Lower Siang). Examples: Pasighat AR-09, Tezu AR-11, Namsai AR-20.`],
        [`Which district is AR-20?`, `AR-20 is Namsai district. Namsai was carved out of Lohit district on 17 November 2014, so older vehicles there may still show AR-11 (Lohit).`],
        [`Where do I apply online for a driving licence in Arunachal?`, `On the Sarathi portal (sarathi.parivahan.gov.in), choose "Arunachal Pradesh" from the state list. Learner's licence, renewal and other services are there; the test needs a visit to the DTO office.`],
      ],
      links: [[`https://tirap.nic.in/vahan-4-0-implemented-at-tirap-district/`, `Tirap district: Vahan 4.0 at Khonsa DTO (notice)`], VAHAN_EN, SARATHI_EN, CHALLAN_EN],
    },
  },

  ML: {
    checked: '2026-12-29',
    hi: {
      h: `मेघालय में गाड़ी के काम: रजिस्ट्रेशन, ट्रांसफ़र, लाइसेंस`,
      paras: [
        `हमारी सूची में मेघालय के 9 RTO कोड हैं। इनमें दो ख़ास सीरीज़ हैं: ML-01 राज्य सरकार की गाड़ियों के लिए और ML-02 मेघालय पुलिस की गाड़ियों के लिए। बाक़ी कोड ज़िलों के दफ़्तरों के हैं: ML-05 शिलांग, ML-04 जोवाई (जयंतिया हिल्स), ML-06 नोंगस्टोइन (पश्चिम खासी हिल्स), ML-07 विलियमनगर (पूर्व गारो हिल्स), ML-08 तुरा (पश्चिम गारो हिल्स), ML-09 बाघमारा (दक्षिण गारो हिल्स) और ML-10 नोंगपोह (री-भोई)।`,
        `राज्य में गाड़ी और लाइसेंस का काम परिवहन एवं नागरिक उड्डयन विभाग (Department of Transport and Civil Aviation) देखता है, जिसकी वेबसाइट megtransport.gov.in है। 29 दिसंबर 2026 को हमने यह साइट खोली: वहाँ लिखा है कि सारे DTO दफ़्तर Vahan और Sarathi पर पूरी तरह कंप्यूटरीकृत हैं, और वहीं से वाहन रजिस्ट्रेशन (Vahan), ड्राइविंग लाइसेंस (Sarathi), RC और DL की स्थिति देखने, नेशनल परमिट और PUC के लिंक मिलते हैं।`,
        `उसी दिन साइट पर तीन बातें ख़ास दिखीं: कमर्शियल गाड़ियों के बकाये पर छूट के लिए वन-टाइम सेटलमेंट (OTS) योजना, इलेक्ट्रिक गाड़ी (EV) सब्सिडी के लिए ऑनलाइन आवेदन, और यह सूचना कि ई-चालान व्यवस्था जल्द शुरू होने वाली है, इसलिए गाड़ी चलाते समय काग़ज़ पूरे रखें। साइट पर कोई हेल्पलाइन नंबर या HSRP बुकिंग का लिंक नहीं दिखा। योजना की शर्तें और तारीख़ें बदल सकती हैं, इसलिए उन्हें विभाग की साइट पर ही पढ़ें।`,
      ],
      steps: [
        STEPS_HI.newReg,
        STEPS_HI.transfer,
        STEPS_HI.address,
        STEPS_HI.noc,
        STEPS_HI.dl,
        [`EV सब्सिडी`, `इलेक्ट्रिक गाड़ी ख़रीदी है तो megtransport.gov.in पर "EV Subsidy" वाला ऑनलाइन आवेदन देखें। पात्रता और रक़म वहीं लिखी शर्तों से तय होती है, इसलिए आवेदन से पहले उन्हें पूरा पढ़ें।`],
      ],
      docs: DOCS_HI,
      mistakes: [
        `ML-01 या ML-02 नंबर वाली पुरानी गाड़ी ख़रीदते समय यह न देखना कि वह सरकारी या पुलिस सीरीज़ की है। ऐसी गाड़ी की नीलामी/बिक्री के काग़ज़ और RC की स्थिति Vahan पर ज़रूर जाँचें।`,
        `कमर्शियल गाड़ी का बकाया टैक्स छोड़ देना। विभाग की साइट पर OTS योजना की जानकारी देखें, फिर ही NOC या ट्रांसफ़र का आवेदन करें।`,
        `पुरानी गाड़ी लेते समय RC पर चढ़ा लोन (हाइपोथिकेशन) न देखना। बैंक का NOC लेकर पहले लोन हटवाएँ।`,
        `HSRP के लिए अनजान वेबसाइट पर पैसे भर देना। बुकिंग के लिए सिर्फ़ सरकारी पोर्टल या अपने DTO से पूछकर बताया गया लिंक ही इस्तेमाल करें।`,
      ],
      faq: [
        [`मेघालय में RTO के कितने कोड हैं?`, `हमारी सूची में 9 कोड हैं। ML-01 सरकारी और ML-02 पुलिस गाड़ियों के लिए हैं; बाक़ी ज़िलों के हैं, जैसे शिलांग ML-05, तुरा ML-08 और जोवाई ML-04।`],
        [`शिलांग का RTO कोड क्या है?`, `हमारी सूची में शिलांग का कोड ML-05 है।`],
        [`मेघालय परिवहन विभाग की वेबसाइट कौन-सी है?`, `megtransport.gov.in — यहाँ Vahan, Sarathi, RC/DL स्थिति, नेशनल परमिट, PUC और EV सब्सिडी के लिंक हैं (29 दिसंबर 2026 को देखा)।`],
        [`क्या मेघालय में ई-चालान चालू है?`, `29 दिसंबर 2026 को विभाग की साइट पर लिखा था कि ई-चालान व्यवस्था जल्द शुरू होगी। चालू होने के बाद चालान echallan.parivahan.gov.in पर देखे जा सकते हैं।`],
      ],
      links: [[`https://megtransport.gov.in/`, `परिवहन एवं नागरिक उड्डयन विभाग, मेघालय`], VAHAN_HI, SARATHI_HI, CHALLAN_HI],
    },
    en: {
      h: `Vehicle work in Meghalaya: registration, transfer, licence`,
      paras: [
        `Our list has 9 RTO codes for Meghalaya. Two are special series: ML-01 for state government vehicles and ML-02 for Meghalaya Police vehicles. The rest belong to district offices: ML-05 Shillong, ML-04 Jowai (Jaintia Hills), ML-06 Nongstoin (West Khasi Hills), ML-07 Williamnagar (East Garo Hills), ML-08 Tura (West Garo Hills), ML-09 Baghmara (South Garo Hills) and ML-10 Nongpoh (Ri-Bhoi).`,
        `Vehicles and licences in the state are handled by the Department of Transport and Civil Aviation, at megtransport.gov.in. When we opened the site on 29 December 2026, it said all DTOs are fully computerised on Vahan and Sarathi, and it linked to vehicle registration (Vahan), driving licences (Sarathi), RC and DL status checks, national permits and PUC.`,
        `Three things stood out on the site that day: a One-Time Settlement (OTS) scheme offering a waiver on dues for commercial vehicles, online applications for electric vehicle (EV) subsidy, and a note that the e-challan system will go live shortly, so drivers should carry valid documents. We did not see a helpline number or an HSRP booking link. Scheme terms and dates can change, so read them on the department site.`,
      ],
      steps: [
        STEPS_EN.newReg,
        STEPS_EN.transfer,
        STEPS_EN.address,
        STEPS_EN.noc,
        STEPS_EN.dl,
        [`EV subsidy`, `If you bought an electric vehicle, look for the online "EV Subsidy" application on megtransport.gov.in. Eligibility and amounts follow the conditions written there, so read them fully before applying.`],
      ],
      docs: DOCS_EN,
      mistakes: [
        `Buying a used ML-01 or ML-02 vehicle without noticing it is a government or police series. Check the auction or sale papers and the RC status on Vahan.`,
        `Leaving tax dues on a commercial vehicle. Read about the OTS scheme on the department site before applying for an NOC or transfer.`,
        `Missing a loan (hypothecation) on the RC of a used vehicle. Get the bank NOC and have the loan removed first.`,
        `Paying for HSRP on unknown websites. Use only a government portal or a link your DTO confirms.`,
      ],
      faq: [
        [`How many RTO codes does Meghalaya have?`, `Our list has 9 codes. ML-01 is for government and ML-02 for police vehicles; the rest are districts, such as Shillong ML-05, Tura ML-08 and Jowai ML-04.`],
        [`What is the RTO code for Shillong?`, `In our list, Shillong is ML-05.`],
        [`What is the Meghalaya transport department website?`, `megtransport.gov.in. It links to Vahan, Sarathi, RC/DL status, national permits, PUC and the EV subsidy (seen on 29 December 2026).`],
        [`Is e-challan live in Meghalaya?`, `On 29 December 2026 the department site said the e-challan system would go live shortly. Once live, challans can be checked on echallan.parivahan.gov.in.`],
      ],
      links: [[`https://megtransport.gov.in/`, `Department of Transport and Civil Aviation, Meghalaya`], VAHAN_EN, SARATHI_EN, CHALLAN_EN],
    },
  },

  MN: {
    checked: '2026-12-29',
    hi: {
      h: `मणिपुर में गाड़ी के काम: रजिस्ट्रेशन, ट्रांसफ़र, लाइसेंस`,
      paras: [
        `हमारी सूची में मणिपुर के 8 RTO कोड हैं, MN-01 से MN-08 तक। इम्फ़ाल के दो कोड हैं: MN-01 इम्फ़ाल पश्चिम और MN-06 इम्फ़ाल पूर्व। बाक़ी हैं MN-02 चुराचांदपुर, MN-03 कांगपोकपी, MN-04 थौबाल, MN-05 बिष्णुपुर, MN-07 उखरुल और MN-08 सेनापति।`,
        `इम्फ़ाल शहर में रहने वाले अक्सर उलझते हैं कि उनकी गाड़ी MN-01 है या MN-06 — यह इस पर निर्भर करता है कि रजिस्ट्रेशन के समय पता इम्फ़ाल पश्चिम ज़िले में था या इम्फ़ाल पूर्व में। Vahan पर कोई भी आवेदन करते समय वही दफ़्तर चुनें जो आपकी RC पर लिखा है।`,
        `राज्य में परिवहन विभाग, मणिपुर सरकार मोटर वाहन अधिनियम और मणिपुर मोटर वाहन कराधान अधिनियम के तहत गाड़ियों का रजिस्ट्रेशन, ड्राइविंग लाइसेंस, परमिट और वाहन टैक्स का काम देखता है — यह जानकारी विभाग के MyGov मणिपुर पेज पर है, जिसे हमने 29 दिसंबर 2026 को खोला। उस दिन विभाग की अपनी वेबसाइट (manipurtransport.gov.in) नहीं खुली, और MyGov पेज पर कोई हेल्पलाइन नंबर नहीं था, इसलिए नीचे हम Vahan और Sarathi का सामान्य तरीका दे रहे हैं।`,
      ],
      steps: [STEPS_HI.newReg, STEPS_HI.transfer, STEPS_HI.address, STEPS_HI.noc, STEPS_HI.dl],
      docs: DOCS_HI,
      mistakes: [
        `Vahan पर MN-01 और MN-06 का दफ़्तर उलट चुन लेना। RC पर लिखा दफ़्तर ही चुनें, नहीं तो आवेदन ग़लत जगह पहुँचता है।`,
        `पुरानी गाड़ी लेने से पहले पेंडिंग चालान और बकाया टैक्स न देखना। echallan.parivahan.gov.in और Vahan पर नंबर डालकर देखें।`,
        `RC पर चढ़ा लोन (हाइपोथिकेशन) न हटवाना — इसके रहते ट्रांसफ़र नहीं होता।`,
        `Vahan में पुराना मोबाइल नंबर रहना, जिससे OTP नहीं आता। पहले नंबर अपडेट करवाएँ।`,
      ],
      faq: [
        [`मणिपुर में RTO के कितने कोड हैं?`, `हमारी सूची में 8 कोड हैं, MN-01 (इम्फ़ाल पश्चिम) से MN-08 (सेनापति) तक।`],
        [`MN-01 और MN-06 में क्या फ़र्क़ है?`, `MN-01 इम्फ़ाल पश्चिम का कोड है और MN-06 इम्फ़ाल पूर्व का। दोनों इम्फ़ाल इलाक़े के हैं, पर अलग ज़िले हैं।`],
        [`मणिपुर में ड्राइविंग लाइसेंस के लिए कहाँ आवेदन करें?`, `Sarathi पोर्टल (sarathi.parivahan.gov.in) पर राज्य सूची में "Manipur" चुनें। ड्राइविंग टेस्ट के लिए अपने ज़िले के दफ़्तर जाना होगा।`],
      ],
      links: [[`https://manipur.mygov.in/group/department-transport/`, `परिवहन विभाग, मणिपुर (MyGov मणिपुर)`], VAHAN_HI, SARATHI_HI, CHALLAN_HI],
    },
    en: {
      h: `Vehicle work in Manipur: registration, transfer, licence`,
      paras: [
        `Our list has 8 RTO codes for Manipur, MN-01 to MN-08. Imphal has two: MN-01 for Imphal West and MN-06 for Imphal East. The others are MN-02 Churachandpur, MN-03 Kangpokpi, MN-04 Thoubal, MN-05 Bishnupur, MN-07 Ukhrul and MN-08 Senapati.`,
        `People in Imphal often wonder whether their vehicle is MN-01 or MN-06. It depends on whether the address at registration was in Imphal West or Imphal East district. Whenever you apply on Vahan, choose the office printed on your RC.`,
        `The Department of Transport, Government of Manipur, handles vehicle registration, driving licences, permits and motor vehicle tax under the Motor Vehicles Act and the Manipur Motor Vehicles Taxation Act; this is stated on the department's MyGov Manipur page, which we opened on 29 December 2026. The department's own website (manipurtransport.gov.in) did not open that day, and the MyGov page shows no helpline number, so the steps below follow the general Vahan and Sarathi process.`,
      ],
      steps: [STEPS_EN.newReg, STEPS_EN.transfer, STEPS_EN.address, STEPS_EN.noc, STEPS_EN.dl],
      docs: DOCS_EN,
      mistakes: [
        `Choosing the MN-01 office instead of MN-06 (or the reverse) on Vahan. Pick the office on your RC, or the application lands in the wrong place.`,
        `Buying a used vehicle without checking pending challans and tax dues. Enter the number on echallan.parivahan.gov.in and on Vahan.`,
        `Not removing a loan (hypothecation) from the RC; the transfer will not go through while it is there.`,
        `Leaving an old mobile number in Vahan, so the OTP never arrives. Update it first.`,
      ],
      faq: [
        [`How many RTO codes does Manipur have?`, `Our list has 8 codes, from MN-01 (Imphal West) to MN-08 (Senapati).`],
        [`What is the difference between MN-01 and MN-06?`, `MN-01 is Imphal West and MN-06 is Imphal East. Both are in the Imphal area but are separate districts.`],
        [`Where do I apply for a driving licence in Manipur?`, `On the Sarathi portal (sarathi.parivahan.gov.in), choose "Manipur" from the state list. The driving test needs a visit to your district office.`],
      ],
      links: [[`https://manipur.mygov.in/group/department-transport/`, `Department of Transport, Manipur (MyGov Manipur)`], VAHAN_EN, SARATHI_EN, CHALLAN_EN],
    },
  },

  MZ: {
    checked: '2026-12-29',
    hi: {
      h: `मिज़ोरम में गाड़ी के काम: रजिस्ट्रेशन, ट्रांसफ़र, लाइसेंस`,
      paras: [
        `हमारी सूची में मिज़ोरम के 8 RTO कोड हैं, सभी MZ से शुरू होने वाले: MZ-01 आइज़ोल, MZ-02 लुंगलेई, MZ-03 सैहा, MZ-04 चम्फाई, MZ-05 कोलासिब, MZ-06 सेरछिप, MZ-07 लॉन्गतलाई और MZ-08 मामित। ध्यान रहे, MN पड़ोसी राज्य मणिपुर का कोड है, मिज़ोरम का नहीं।`,
        `राज्य में यह काम परिवहन विभाग, मिज़ोरम सरकार (Transport Department) देखता है, जिसकी वेबसाइट transport.mizoram.gov.in है। 29 दिसंबर 2026 को हमने साइट खोली: वहाँ "Motor Vehicles Related" के तहत Vahan और "Driving Licence Related" के तहत Sarathi के लिंक हैं, DL और गाड़ी की स्थिति जाँचने के लिंक हैं, ऑनलाइन लर्नर लाइसेंस और ऑनलाइन स्पेशल परमिट के लिए समझाने वाले पेज हैं, और फ़ॉर्म डाउनलोड करने का हिस्सा है।`,
        `सार्वजनिक सेवा वाली गाड़ियों (जैसे टैक्सी, बस) के मालिकों के लिए साइट पर VLT (वाहन ट्रैकिंग डिवाइस) और इमरजेंसी बटन से जुड़े दस्तावेज़ और SOP हैं, और किराए (फ़ेयर) के आदेश भी वहीं छपते हैं — कई सूचनाएँ मिज़ो भाषा में हैं। साइट पर उस दिन हमें कोई हेल्पलाइन नंबर, HSRP बुकिंग या ई-चालान का लिंक नहीं दिखा।`,
      ],
      steps: [
        STEPS_HI.newReg,
        STEPS_HI.transfer,
        STEPS_HI.address,
        STEPS_HI.noc,
        [`ड्राइविंग लाइसेंस`, `लर्नर लाइसेंस, पक्का लाइसेंस और नवीनीकरण Sarathi पर होते हैं। विभाग की साइट पर ऑनलाइन लर्नर लाइसेंस का ट्यूटोरियल है — आवेदन से पहले उसे देख लें, फिर Sarathi पर "Mizoram" चुनकर आवेदन करें।`],
        [`टैक्सी/कमर्शियल गाड़ी`, `सार्वजनिक सेवा वाली गाड़ी है तो विभाग की साइट पर VLT डिवाइस, स्पेशल परमिट और किराए से जुड़े ताज़ा आदेश देखें, क्योंकि ये नियम समय-समय पर बदलते हैं।`],
      ],
      docs: DOCS_HI,
      mistakes: [
        `मिज़ोरम (MZ) और मणिपुर (MN) के कोड को एक समझ लेना। MZ मिज़ोरम है, MN मणिपुर।`,
        `पुरानी गाड़ी लेने से पहले चालान और लोन न देखना। Vahan और echallan.parivahan.gov.in पर नंबर डालकर जाँचें।`,
        `बेचने के बाद ट्रांसफ़र टालना — RC में नाम बदलने तक ज़िम्मेदारी पुराने मालिक की रहती है।`,
        `टैक्सी चलाने वालों का किराए या VLT के नए आदेश न पढ़ना। विभाग की साइट के "Latest Updates" समय-समय पर देखें।`,
      ],
      faq: [
        [`मिज़ोरम में RTO के कितने कोड हैं?`, `हमारी सूची में 8 कोड हैं, MZ-01 (आइज़ोल) से MZ-08 (मामित) तक।`],
        [`आइज़ोल का RTO कोड क्या है?`, `आइज़ोल का कोड MZ-01 है।`],
        [`मिज़ोरम परिवहन विभाग की वेबसाइट कौन-सी है?`, `transport.mizoram.gov.in — यहाँ Vahan, Sarathi, DL/गाड़ी की स्थिति, फ़ॉर्म और परमिट से जुड़ी जानकारी है (29 दिसंबर 2026 को देखा)।`],
      ],
      links: [[`https://transport.mizoram.gov.in/`, `परिवहन विभाग, मिज़ोरम`], VAHAN_HI, SARATHI_HI, CHALLAN_HI],
    },
    en: {
      h: `Vehicle work in Mizoram: registration, transfer, licence`,
      paras: [
        `Our list has 8 RTO codes for Mizoram, all starting with MZ: MZ-01 Aizawl, MZ-02 Lunglei, MZ-03 Saiha, MZ-04 Champhai, MZ-05 Kolasib, MZ-06 Serchhip, MZ-07 Lawngtlai and MZ-08 Mamit.`,
        `The work is handled by the Transport Department, Government of Mizoram, at transport.mizoram.gov.in. When we opened the site on 29 December 2026, it linked to Vahan under "Motor Vehicles Related" and Sarathi under "Driving Licence Related", had links to check DL and vehicle status, tutorial pages for the online learner's licence and the online special permit, and a forms download section.`,
        `For owners of public service vehicles such as taxis and buses, the site carries documents and an SOP on VLT (vehicle location tracking) devices and emergency buttons, and it publishes fare orders; many notices are in Mizo. We did not see a helpline number, an HSRP booking link or an e-challan link on the site that day.`,
      ],
      steps: [
        STEPS_EN.newReg,
        STEPS_EN.transfer,
        STEPS_EN.address,
        STEPS_EN.noc,
        [`Driving licence`, `Learner's licence, permanent licence and renewal are done on Sarathi. The department site has a tutorial for the online learner's licence; read it first, then apply on Sarathi after choosing "Mizoram".`],
        [`Taxi or commercial vehicle`, `For a public service vehicle, check the department site for the latest orders on VLT devices, special permits and fares, because these rules change from time to time.`],
      ],
      docs: DOCS_EN,
      mistakes: [
        `Mixing up Mizoram (MZ) and Manipur (MN) codes. MZ is Mizoram; MN is Manipur.`,
        `Buying a used vehicle without checking challans and loans. Enter the number on Vahan and echallan.parivahan.gov.in.`,
        `Putting off the transfer after a sale: until the RC shows the new name, liability stays with the old owner.`,
        `Taxi drivers missing new fare or VLT orders. Check "Latest Updates" on the department site now and then.`,
      ],
      faq: [
        [`How many RTO codes does Mizoram have?`, `Our list has 8 codes, from MZ-01 (Aizawl) to MZ-08 (Mamit).`],
        [`What is the RTO code for Aizawl?`, `Aizawl is MZ-01.`],
        [`What is the Mizoram transport department website?`, `transport.mizoram.gov.in. It has Vahan and Sarathi links, DL and vehicle status checks, forms and permit information (seen on 29 December 2026).`],
      ],
      links: [[`https://transport.mizoram.gov.in/`, `Transport Department, Mizoram`], VAHAN_EN, SARATHI_EN, CHALLAN_EN],
    },
  },

  NL: {
    checked: '2026-12-29',
    hi: {
      h: `नागालैंड में गाड़ी के काम: रजिस्ट्रेशन, ट्रांसफ़र, लाइसेंस`,
      paras: [
        `हमारी सूची में नागालैंड के 10 RTO कोड हैं। ज़िलों के कोड हैं NL-01 कोहिमा, NL-02 मोकोकचुंग, NL-03 त्युएनसांग, NL-04 मोन, NL-05 वोखा, NL-06 ज़ुन्हेबोटो और NL-08 फ़ेक। NL-07 एक साथ तीन ज़िलों — चुमौकेदिमा, दीमापुर और निउलैंड — के लिए दर्ज है, इसलिए दीमापुर इलाक़े की गाड़ियाँ आमतौर पर NL-07 पर मिलती हैं।`,
        `दो कोड पूरे राज्य की सरकारी गाड़ियों के लिए हैं: NL-09 नागालैंड सरकार की नॉन-ट्रांसपोर्ट (निजी इस्तेमाल वाली) गाड़ियों के लिए और NL-10 सरकार की ट्रांसपोर्ट (सवारी/माल ढोने वाली) गाड़ियों के लिए।`,
        `29 दिसंबर 2026 को हमें नागालैंड के मोटर वाहन विभाग की कोई चालू आधिकारिक वेबसाइट नहीं खुली, इसलिए यहाँ हम सिर्फ़ Vahan और Sarathi का वह तरीका दे रहे हैं जो हर राज्य में एक जैसा है। Sarathi की राज्य सूची में नागालैंड मौजूद है। फ़ीस, टैक्स और दफ़्तर से जुड़ी बातें अपने ज़िले के दफ़्तर से या Vahan पर ही पक्की करें।`,
      ],
      steps: [STEPS_HI.newReg, STEPS_HI.transfer, STEPS_HI.address, STEPS_HI.noc, STEPS_HI.dl],
      docs: DOCS_HI,
      mistakes: [
        `NL-09 या NL-10 नंबर वाली पुरानी गाड़ी ख़रीदते समय यह न देखना कि वह सरकारी सीरीज़ की है। बिक्री/नीलामी के काग़ज़ और Vahan पर RC की स्थिति ज़रूर जाँचें।`,
        `दीमापुर, चुमौकेदिमा या निउलैंड में रहते हुए Vahan पर ग़लत दफ़्तर चुनना। RC पर लिखा दफ़्तर ही चुनें।`,
        `पुरानी गाड़ी लेने से पहले चालान और लोन न देखना। echallan.parivahan.gov.in पर नंबर डालें, और लोन हो तो बैंक का NOC लें।`,
        `Vahan में पुराना मोबाइल नंबर रहना, जिससे OTP नहीं आता। पहले नंबर अपडेट करवाएँ।`,
      ],
      faq: [
        [`नागालैंड में RTO के कितने कोड हैं?`, `हमारी सूची में 10 कोड हैं, NL-01 (कोहिमा) से NL-10 तक। इनमें NL-09 और NL-10 सरकारी गाड़ियों के लिए हैं।`],
        [`दीमापुर का RTO कोड क्या है?`, `हमारी सूची में NL-07 चुमौकेदिमा, दीमापुर और निउलैंड — तीनों ज़िलों के लिए दर्ज है।`],
        [`NL-09 और NL-10 में क्या फ़र्क़ है?`, `दोनों नागालैंड सरकार की गाड़ियों के हैं: NL-09 नॉन-ट्रांसपोर्ट गाड़ियों के लिए और NL-10 ट्रांसपोर्ट गाड़ियों के लिए।`],
      ],
      links: [VAHAN_HI, SARATHI_HI, CHALLAN_HI],
    },
    en: {
      h: `Vehicle work in Nagaland: registration, transfer, licence`,
      paras: [
        `Our list has 10 RTO codes for Nagaland. The district codes are NL-01 Kohima, NL-02 Mokokchung, NL-03 Tuensang, NL-04 Mon, NL-05 Wokha, NL-06 Zünheboto and NL-08 Phek. NL-07 is listed for three districts together, Chümoukedima, Dimapur and Niuland, so vehicles from the Dimapur area usually carry NL-07.`,
        `Two codes cover government vehicles across the whole state: NL-09 for Government of Nagaland non-transport (private-use) vehicles and NL-10 for its transport (passenger or goods) vehicles.`,
        `On 29 December 2026 no official website of the Nagaland Motor Vehicles Department would open for us, so this guide gives only the Vahan and Sarathi process that is the same in every state. Nagaland is in Sarathi's state list. Confirm fees, taxes and office details with your district office or on Vahan.`,
      ],
      steps: [STEPS_EN.newReg, STEPS_EN.transfer, STEPS_EN.address, STEPS_EN.noc, STEPS_EN.dl],
      docs: DOCS_EN,
      mistakes: [
        `Buying a used NL-09 or NL-10 vehicle without noticing it is a government series. Check the sale or auction papers and the RC status on Vahan.`,
        `Choosing the wrong office on Vahan when you live in Dimapur, Chümoukedima or Niuland. Pick the office printed on your RC.`,
        `Buying a used vehicle without checking challans and loans. Enter the number on echallan.parivahan.gov.in, and get the bank NOC if there is a loan.`,
        `Leaving an old mobile number in Vahan, so the OTP never arrives. Update it first.`,
      ],
      faq: [
        [`How many RTO codes does Nagaland have?`, `Our list has 10 codes, from NL-01 (Kohima) to NL-10. NL-09 and NL-10 are for government vehicles.`],
        [`What is the RTO code for Dimapur?`, `In our list, NL-07 covers Chümoukedima, Dimapur and Niuland districts together.`],
        [`What is the difference between NL-09 and NL-10?`, `Both are Government of Nagaland vehicles: NL-09 for non-transport vehicles and NL-10 for transport vehicles.`],
      ],
      links: [VAHAN_EN, SARATHI_EN, CHALLAN_EN],
    },
  },
};
