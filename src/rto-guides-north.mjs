/**
 * State guides for the RTO state hub pages (/rto/<state>/, hi + en) — north India: DL, PB, HP, UK, JK, LA.
 * Written 29 Dec 2026 by the NextGrade team. Same shape as STATE_GUIDE in src/rto-state-guides.mjs.
 * Code facts come from src/rto-data.mjs. State-specific facts were checked on 29 Dec 2026 on the official pages
 * given in each guide's links (transport.delhi.gov.in, transport.punjab.gov.in, himachal.nic.in/transport,
 * transport.uk.gov.in, transport.jk.gov.in, jammu.nic.in, ladakh.gov.in) and on parivahan.gov.in.
 * No fees, tax rates, fines or deadlines are given because they change; readers are sent to the official pages.
 */

// Official national portals (all opened on 29 Dec 2026)
const VAHAN_HI = [`https://vahan.parivahan.gov.in/vahanservice/`, `Vahan — RC से जुड़ी ऑनलाइन सेवाएँ`];
const VAHAN_EN = [`https://vahan.parivahan.gov.in/vahanservice/`, `Vahan — online RC services`];
const SARATHI_HI = [`https://sarathi.parivahan.gov.in/sarathiservice/`, `Sarathi — लर्नर और ड्राइविंग लाइसेंस`];
const SARATHI_EN = [`https://sarathi.parivahan.gov.in/sarathiservice/`, `Sarathi — learner and driving licence`];
const PARIVAHAN_HI = [`https://parivahan.gov.in/`, `परिवहन सेवा (parivahan.gov.in)`];
const PARIVAHAN_EN = [`https://parivahan.gov.in/`, `Parivahan Sewa (parivahan.gov.in)`];
const CHALLAN_HI = [`https://echallan.parivahan.gov.in/`, `ई-चालान देखें और भरें`];
const CHALLAN_EN = [`https://echallan.parivahan.gov.in/`, `Check and pay e-challans`];

export const GUIDES_NORTH = {
  DL: {
    checked: '2026-12-29',
    hi: {
      h: `दिल्ली में गाड़ी के काम: रजिस्ट्रेशन, ट्रांसफ़र, लाइसेंस`,
      paras: [
        `हमारी सूची में दिल्ली के 13 RTO कोड हैं, DL-01 से DL-13 तक। यहाँ कोड ज़िलों के हिसाब से नहीं बल्कि ज़ोन वाले दफ़्तरों के हिसाब से बँटे हैं: DL-01 मॉल रोड (नॉर्थ दिल्ली), DL-02 इंद्रप्रस्थ डिपो (नई दिल्ली), DL-03 शेख सराय (साउथ दिल्ली), DL-04 जनकपुरी (वेस्ट दिल्ली), DL-05 लोनी रोड, शाहदरा (नॉर्थ-ईस्ट), DL-06 सराय काले ख़ाँ ISBT (सेंट्रल), DL-07 मयूर विहार (ईस्ट), DL-08 वज़ीरपुर, DL-09 द्वारका, DL-10 राजा गार्डन, DL-11 रोहिणी, DL-12 वसंत विहार और DL-13 सूरजमल विहार। यानी एक ही ज़िले के दो हिस्से अलग-अलग कोड ले सकते हैं, जैसे वेस्ट दिल्ली के लिए DL-04 और DL-10।`,
        `दिल्ली की नंबर प्लेट पर अक्सर कोड के बाद अक्षर भी आते हैं, जैसे DL-4C या DL-8S। हमारी सूची के नोट बताते हैं कि नए दफ़्तर बनने पर कुछ पुरानी सीरीज़ उन्हें दे दी गईं: DL-4CC से DL-4CM जैसी सीरीज़ राजा गार्डन (DL-10) के पास, DL-8CE से DL-8CX रोहिणी (DL-11) के पास और DL-7 की कई सीरीज़ सूरजमल विहार (DL-13) के पास हैं। इसलिए प्लेट पर DL-4 या DL-8 देखकर यह मान लेना ठीक नहीं कि गाड़ी उसी पुराने दफ़्तर की है — असली दफ़्तर Vahan पर नंबर डालकर देखें।`,
        `दिल्ली में यह काम परिवहन विभाग, दिल्ली सरकार (GNCTD) देखता है, जिसकी वेबसाइट transport.delhi.gov.in है। 29 दिसंबर 2026 को हमने इसे खोला: वहाँ ड्राइविंग लाइसेंस के लिए ऑनलाइन अपॉइंटमेंट और फ़ीस, लाइसेंस रिन्यूअल, डुप्लीकेट लाइसेंस, इंटरनेशनल ड्राइविंग परमिट, गाड़ी का रजिस्ट्रेशन और फ़िटनेस के लिंक हैं, साथ में HSRP का लिंक, Delhi EV Subsidy Portal और "End of life of vehicle" यानी पुरानी हो चुकी गाड़ियों से जुड़े नियम भी दिए हैं। वेबसाइट पर एक नोटिस यह भी है कि पेट्रोल पंप पर ईंधन केवल उन्हीं गाड़ियों को मिले जिनके पास वैध PUC प्रमाण पत्र हो — दिल्ली में PUC को हल्के में न लें। हमें वेबसाइट पर कोई अलग टोल-फ़्री हेल्पलाइन नहीं दिखी।`,
      ],
      steps: [
        [`नई गाड़ी का रजिस्ट्रेशन`, `दिल्ली में नई गाड़ी का रजिस्ट्रेशन डीलर Vahan पर करता है। अगर आप इलेक्ट्रिक गाड़ी ले रहे हैं तो डीलर से पूछ लें कि Delhi EV Subsidy Portal पर क्या भरा जाएगा, और अपना पता, मोबाइल नंबर व बैंक की जानकारी सही दें। RC बनने के बाद उसे Vahan, mParivahan या DigiLocker में देख सकते हैं।`],
        [`ओनरशिप ट्रांसफ़र`, `पुरानी गाड़ी बेचने या ख़रीदने पर Vahan पर "Transfer of Ownership" चुनें, फ़ॉर्म 29 और 30 भरें और फ़ीस ऑनलाइन दें। दिल्ली में पुरानी गाड़ी ख़रीदने से पहले यह ज़रूर देखें कि गाड़ी की उम्र "End of life" वाले नियमों में तो नहीं आती — इसके लिए विभाग की वेबसाइट का वही सेक्शन पढ़ें।`],
        [`RC में पता बदलना`, `दिल्ली के अंदर घर बदलने पर नंबर नहीं बदलता। Vahan पर "Change of Address" चुनें, नए पते का प्रमाण लगाएँ और वह RTO चुनें जिसके इलाक़े में नया पता आता है (जैसे द्वारका वाले पते के लिए DL-09)।`],
        [`डुप्लीकेट RC`, `RC खोने पर पहले दिल्ली पुलिस में गुम हुए दस्तावेज़ की रिपोर्ट (ऑनलाइन भी हो सकती है) करें, फिर Vahan पर "Duplicate RC" के लिए उसकी कॉपी के साथ आवेदन करें।`],
        [`NOC और दूसरे राज्य में ले जाना`, `गाड़ी को हमेशा के लिए दूसरे राज्य ले जा रहे हैं तो Vahan पर NOC के लिए आवेदन करें। पहले सारे ई-चालान भरें और लोन हो तो बैंक की सहमति लें, वरना NOC अटक जाता है।`],
        [`ड्राइविंग लाइसेंस`, `लर्नर और पक्का लाइसेंस Sarathi पोर्टल से बनता है। विभाग की वेबसाइट पर लाइसेंस टेस्ट के लिए ऑनलाइन अपॉइंटमेंट और फ़ीस भरने का लिंक है; विदेश जाने वालों के लिए इंटरनेशनल ड्राइविंग परमिट का आवेदन भी वहीं से शुरू होता है।`],
      ],
      docs: [`आधार कार्ड (मोबाइल नंबर जुड़ा हुआ)`, `दिल्ली के पते का प्रमाण`, `गाड़ी की मौजूदा RC`, `वैध बीमा की कॉपी`, `वैध PUC प्रमाण पत्र`, `फ़ॉर्म 29 और 30 (ट्रांसफ़र के लिए)`, `बैंक का NOC, अगर गाड़ी पर लोन था`],
      mistakes: [
        `PUC ख़त्म होने देना। दिल्ली में वैध PUC के बिना ईंधन न मिलने का नोटिस है, और ज़्यादातर ऑनलाइन RC सेवाओं में भी वैध PUC माँगा जाता है।`,
        `पुरानी डीज़ल या पेट्रोल गाड़ी सस्ते में ख़रीद लेना, बिना यह देखे कि वह "End of life" नियमों में आती है या नहीं। ऐसी गाड़ी दिल्ली में चलाना या रखना मुश्किल हो सकता है।`,
        `DL-4 या DL-8 सीरीज़ देखकर ग़लत दफ़्तर में आवेदन कर देना। कई सीरीज़ अब दूसरे दफ़्तरों के पास हैं, इसलिए Vahan पर गाड़ी का असली RTO देखें।`,
        `ख़रीदने से पहले ई-चालान न देखना। दिल्ली में कैमरों से बहुत चालान कटते हैं — echallan.parivahan.gov.in पर नंबर डालकर देखें।`,
        `HSRP किसी अनजान वेबसाइट से बुक करना। विभाग की वेबसाइट पर दिया HSRP लिंक ही इस्तेमाल करें।`,
      ],
      faq: [
        [`दिल्ली में कितने RTO कोड हैं?`, `हमारी सूची में दिल्ली के 13 कोड हैं, DL-01 से DL-13 तक। ये ज़ोन वाले दफ़्तरों के हैं, जैसे DL-03 शेख सराय, DL-09 द्वारका और DL-11 रोहिणी।`],
        [`DL-4C और DL-10 में क्या रिश्ता है?`, `DL-4 जनकपुरी (वेस्ट दिल्ली) का पुराना कोड है। हमारी सूची के अनुसार DL-4CC से DL-4CM जैसी कुछ सीरीज़ अब राजा गार्डन (DL-10) के पास हैं। पक्का जानने के लिए Vahan पर पूरा नंबर डालें।`],
        [`दिल्ली परिवहन विभाग की वेबसाइट क्या है?`, `transport.delhi.gov.in। वहाँ लाइसेंस, रजिस्ट्रेशन, फ़िटनेस, HSRP, EV सब्सिडी और पुरानी गाड़ियों (End of life) से जुड़े लिंक हैं (29 दिसंबर 2026 को देखा)।`],
        [`क्या दिल्ली में बिना PUC के पेट्रोल मिल सकता है?`, `विभाग की वेबसाइट पर नोटिस है कि ईंधन केवल वैध PUC वाली गाड़ियों को दिया जाए। ताज़ा नियम विभाग की वेबसाइट पर ही देखें, और PUC हमेशा वैध रखें।`],
      ],
      links: [[`https://transport.delhi.gov.in/`, `परिवहन विभाग, दिल्ली सरकार`], VAHAN_HI, SARATHI_HI, CHALLAN_HI],
    },
    en: {
      h: `Vehicle work in Delhi: registration, transfer, licence`,
      paras: [
        `Our list has 13 RTO codes for Delhi, DL-01 to DL-13. Here the codes follow zonal offices rather than whole districts: DL-01 Mall Road (North Delhi), DL-02 Indraprastha Depot (New Delhi), DL-03 Sheikh Sarai (South Delhi), DL-04 Janakpuri (West Delhi), DL-05 Loni Road, Shahdara (North East), DL-06 ISBT Sarai Kale Khan (Central), DL-07 Mayur Vihar (East), DL-08 Wazirpur, DL-09 Dwarka, DL-10 Raja Garden, DL-11 Rohini, DL-12 Vasant Vihar and DL-13 Surajmal Vihar. So one district can be split between two codes — West Delhi, for example, has DL-04 and DL-10.`,
        `Delhi plates often carry letters right after the number, such as DL-4C or DL-8S. The notes in our list show that when newer offices opened, some older series were handed to them: series like DL-4CC to DL-4CM now sit with Raja Garden (DL-10), DL-8CE to DL-8CX with Rohini (DL-11), and several DL-7 series with Surajmal Vihar (DL-13). So a DL-4 or DL-8 plate does not always mean the vehicle belongs to the original office — check the actual office on Vahan.`,
        `Vehicles and licences are handled by the Transport Department, Government of NCT of Delhi, at transport.delhi.gov.in. When we opened it on 29 December 2026, it had links for online appointment and fee payment for the driving licence, licence renewal, duplicate licence, International Driving Permit, vehicle registration and fitness, plus an HSRP link, the Delhi EV Subsidy Portal and a section on "End of life of vehicle" rules for old vehicles. A notice on the site also says fuel should be given only to vehicles with a valid PUC certificate, so in Delhi a lapsed PUC is a real problem. We did not see a separate toll-free helpline on the site.`,
      ],
      steps: [
        [`New vehicle registration`, `In Delhi the dealer registers a new vehicle on Vahan. If you are buying an electric vehicle, ask the dealer what will be filed on the Delhi EV Subsidy Portal, and give a correct address, mobile number and bank details. Once issued, the RC can be seen on Vahan, mParivahan or DigiLocker.`],
        [`Ownership transfer`, `When a used vehicle changes hands, choose "Transfer of Ownership" on Vahan, fill Forms 29 and 30 and pay online. Before buying an older car or bike in Delhi, check that its age does not fall under the department's "End of life" rules — read that section on the department site.`],
        [`Address change on the RC`, `Moving within Delhi does not change your number. Choose "Change of Address" on Vahan, attach proof of the new address and pick the RTO that covers it (for example DL-09 for a Dwarka address).`],
        [`Duplicate RC`, `If the RC is lost, first report the lost document to Delhi Police (this can be done online), then apply for "Duplicate RC" on Vahan with a copy of the report.`],
        [`NOC to move to another state`, `If the vehicle is moving to another state for good, apply for an NOC on Vahan. Clear all e-challans first and get the bank's consent if there is a loan, or the NOC gets stuck.`],
        [`Driving licence`, `Learner and permanent licences are made through the Sarathi portal. The department site links to online appointment and fee payment for the licence test; the International Driving Permit application also starts there.`],
      ],
      docs: [`Aadhaar card (with mobile number linked)`, `Proof of Delhi address`, `Current RC of the vehicle`, `Valid insurance copy`, `Valid PUC certificate`, `Forms 29 and 30 (for transfer)`, `Bank NOC if the vehicle had a loan`],
      mistakes: [
        `Letting the PUC lapse. Delhi has a notice about fuel only for vehicles with a valid PUC, and most online RC services ask for one too.`,
        `Buying a cheap old diesel or petrol vehicle without checking whether it falls under the "End of life" rules. Such a vehicle can be hard to run or keep in Delhi.`,
        `Applying at the wrong office because the plate says DL-4 or DL-8. Many series now belong to other offices, so check the actual RTO on Vahan.`,
        `Skipping the e-challan check before buying. Delhi's cameras issue many challans — enter the number on echallan.parivahan.gov.in.`,
        `Booking HSRP on an unknown website. Use the HSRP link given on the department site.`,
      ],
      faq: [
        [`How many RTO codes does Delhi have?`, `Our list has 13 codes for Delhi, DL-01 to DL-13. They belong to zonal offices, for example DL-03 Sheikh Sarai, DL-09 Dwarka and DL-11 Rohini.`],
        [`How are DL-4C and DL-10 related?`, `DL-4 is the older code of Janakpuri (West Delhi). According to our list, some series such as DL-4CC to DL-4CM now sit with Raja Garden (DL-10). Enter the full number on Vahan to be sure.`],
        [`What is the Delhi transport department website?`, `transport.delhi.gov.in. It has links for licences, registration, fitness, HSRP, the EV subsidy portal and old-vehicle (End of life) rules (seen on 29 December 2026).`],
        [`Can I get fuel in Delhi without a PUC?`, `The department site carries a notice that fuel should go only to vehicles with a valid PUC. Check the latest rule on the department site, and keep your PUC valid.`],
      ],
      links: [[`https://transport.delhi.gov.in/`, `Transport Department, Government of NCT of Delhi`], VAHAN_EN, SARATHI_EN, CHALLAN_EN],
    },
  },

  PB: {
    checked: '2026-12-29',
    hi: {
      h: `पंजाब में गाड़ी के काम: रजिस्ट्रेशन, ट्रांसफ़र, लाइसेंस`,
      paras: [
        `हमारी सूची में पंजाब के 94 RTO कोड हैं — PB-01 से PB-93 तक लगातार, और उसके बाद PB-99 (दीनानगर)। PB-02 से PB-13 तक पुराने बड़े ज़िलों के कोड हैं: अमृतसर PB-02, बठिंडा PB-03, फ़रीदकोट PB-04, फ़िरोज़पुर PB-05, गुरदासपुर PB-06, होशियारपुर PB-07, जालंधर PB-08, कपूरथला PB-09, लुधियाना (वेस्ट) PB-10, पटियाला PB-11, रूपनगर PB-12 और संगरूर PB-13। इसके बाद के ज़्यादातर कोड तहसील या सब-डिविज़न स्तर के हैं, जैसे खन्ना PB-26, मोगा PB-29, पठानकोट PB-35, फगवाड़ा PB-36, मोहाली PB-65 और डेराबस्सी PB-70।`,
        `बड़े शहरों में अब दो-दो कोड हैं: अमृतसर में PB-02 और PB-89, जालंधर में PB-08 और PB-90, और लुधियाना में PB-10 (वेस्ट) और PB-91 (ईस्ट)। PB-01 हमारी सूची में अलग है — यह चंडीगढ़ में किराए वाली और सेल्फ़-ड्राइव कारों तथा पंजाब की टैक्सी गाड़ियों के लिए दर्ज है, इसलिए PB-01 वाली गाड़ी अक्सर निजी नहीं होती।`,
        `राज्य में यह काम परिवहन विभाग, पंजाब सरकार (Department of Transport) देखता है, जिसकी वेबसाइट transport.punjab.gov.in है (पुराना पता punjabtransport.org भी यहीं ले आता है)। 29 दिसंबर 2026 को हमने इसे खोला: वहाँ लाइसेंस के लिए लर्नर लाइसेंस, नया ड्राइविंग लाइसेंस और ऑनलाइन LL मॉक टेस्ट, और RC के लिए डीलर पॉइंट पर नया रजिस्ट्रेशन, हाइपोथिकेशन जोड़ना-हटाना, दूसरे राज्य के लिए NOC, ओनरशिप ट्रांसफ़र (बिक्री, नीलामी, उत्तराधिकार), डुप्लीकेट RC, RC रिन्यूअल, पता बदलना और मोबाइल नंबर अपडेट जैसी सेवाएँ एक जगह दी हैं। साथ में ई-चालान, HSRP ("Get HSRP for Your Vehicle"), फ़ैंसी नंबर और गाड़ी स्क्रैप करने वाली सुविधाओं (RVSF) के लिंक भी हैं। ये सेवाएँ Vahan और Sarathi पोर्टल से ही चलती हैं। हमें वेबसाइट पर कोई अलग टोल-फ़्री हेल्पलाइन नहीं दिखी।`,
      ],
      steps: [
        [`नई गाड़ी का रजिस्ट्रेशन`, `पंजाब में नई गाड़ी का रजिस्ट्रेशन डीलर पॉइंट पर ही Vahan से होता है। डीलर को सही पता और मोबाइल नंबर दें, और डिलीवरी से पहले आवेदन नंबर ले लें ताकि Vahan पर ख़ुद स्टेटस देख सकें।`],
        [`ओनरशिप ट्रांसफ़र`, `विभाग की वेबसाइट पर ट्रांसफ़र के अलग-अलग रास्ते दिए हैं — बिक्री, नीलामी, उत्तराधिकार (मालिक की मृत्यु के बाद) और चोरी। सामान्य बिक्री में Vahan पर "Transfer of Ownership" चुनें, फ़ॉर्म 29 और 30 भरें और फ़ीस ऑनलाइन दें।`],
        [`लोन (हाइपोथिकेशन) हटाना`, `लोन चुकाने के बाद बैंक से NOC और फ़ॉर्म 35 लें, फिर Vahan पर "Hypothecation Termination" के लिए आवेदन करें। लोन हटे बिना बिक्री या NOC का काम आगे नहीं बढ़ता।`],
        [`RC में पता बदलना और डुप्लीकेट RC`, `पता बदलने पर "Change Of Address" चुनें। RC खो जाए तो पहले पुलिस में रिपोर्ट करें, फिर "Duplicate RC" के लिए आवेदन करें। दोनों के लिए Vahan पर दर्ज मोबाइल नंबर चालू होना चाहिए।`],
        [`दूसरे राज्य (जैसे चंडीगढ़ या हिमाचल) के लिए NOC`, `गाड़ी को हमेशा के लिए दूसरे राज्य या केंद्र शासित प्रदेश में रजिस्टर कराना है तो पहले अपने पंजाब वाले RTO से NOC लें। चालान और टैक्स साफ़ होने चाहिए।`],
        [`लर्नर और ड्राइविंग लाइसेंस`, `लर्नर लाइसेंस के लिए Sarathi पर आवेदन करें। विभाग की वेबसाइट पर ऑनलाइन LL मॉक टेस्ट का लिंक है — असली टेस्ट से पहले उससे अभ्यास कर लें।`],
      ],
      docs: [`आधार कार्ड (मोबाइल नंबर जुड़ा हुआ)`, `पते का प्रमाण`, `गाड़ी की मौजूदा RC`, `वैध बीमा और PUC`, `फ़ॉर्म 29 और 30 (ट्रांसफ़र के लिए)`, `बैंक का NOC और फ़ॉर्म 35 (लोन हटाने के लिए)`, `मृत्यु प्रमाण पत्र और वारिस होने का प्रमाण (उत्तराधिकार वाले ट्रांसफ़र में)`],
      mistakes: [
        `PB-01 वाली गाड़ी को आम निजी गाड़ी समझकर ख़रीद लेना। हमारी सूची में यह किराए/सेल्फ़-ड्राइव और टैक्सी गाड़ियों की सीरीज़ है — Vahan पर गाड़ी की श्रेणी ज़रूर देखें।`,
        `लुधियाना, अमृतसर या जालंधर में पुराने कोड वाला दफ़्तर मान लेना। इन शहरों में दो कोड हैं, इसलिए आवेदन से पहले देखें कि आपका पता किस दफ़्तर में आता है।`,
        `परिवार में मालिक की मृत्यु के बाद गाड़ी पुराने नाम पर ही चलाते रहना। वेबसाइट पर "Succession" वाला ट्रांसफ़र अलग से दिया है, उसे समय रहते करा लें।`,
        `पुरानी गाड़ी लेते समय लोन और चालान न देखना। Vahan पर हाइपोथिकेशन और echallan.parivahan.gov.in पर चालान ज़रूर जाँचें।`,
      ],
      faq: [
        [`पंजाब में कितने RTO कोड हैं?`, `हमारी सूची में पंजाब के 94 कोड हैं, PB-01 से PB-93 और PB-99। उदाहरण: अमृतसर PB-02, पटियाला PB-11, मोहाली PB-65।`],
        [`लुधियाना का RTO कोड क्या है?`, `लुधियाना के दो कोड हैं: PB-10 (वेस्ट) और PB-91 (ईस्ट)। इसी तरह अमृतसर के PB-02 और PB-89, और जालंधर के PB-08 और PB-90 हैं।`],
        [`PB-01 किसका कोड है?`, `हमारी सूची में PB-01 चंडीगढ़ में किराए और सेल्फ़-ड्राइव कारों तथा पंजाब की टैक्सी गाड़ियों के लिए दर्ज है।`],
        [`पंजाब परिवहन विभाग की वेबसाइट कौन सी है?`, `transport.punjab.gov.in। पुराना पता punjabtransport.org भी इसी पर ले जाता है (29 दिसंबर 2026 को देखा)।`],
      ],
      links: [[`https://transport.punjab.gov.in/en/`, `परिवहन विभाग, पंजाब`], VAHAN_HI, SARATHI_HI, CHALLAN_HI],
    },
    en: {
      h: `Vehicle work in Punjab: registration, transfer, licence`,
      paras: [
        `Our list has 94 RTO codes for Punjab — PB-01 to PB-93 without gaps, plus PB-99 (Dinanagar). PB-02 to PB-13 belong to the older big districts: Amritsar PB-02, Bathinda PB-03, Faridkot PB-04, Ferozpur PB-05, Gurdaspur PB-06, Hoshiarpur PB-07, Jalandhar PB-08, Kapurthala PB-09, Ludhiana (West) PB-10, Patiala PB-11, Rupnagar PB-12 and Sangrur PB-13. Most codes after that are for tehsil or sub-division offices, such as Khanna PB-26, Moga PB-29, Pathankot PB-35, Phagwara PB-36, Mohali PB-65 and Dera Bassi PB-70.`,
        `The big cities now have two codes each: Amritsar PB-02 and PB-89, Jalandhar PB-08 and PB-90, and Ludhiana PB-10 (West) and PB-91 (East). PB-01 stands apart in our list — it is recorded for rented and self-drive cars in Chandigarh and for taxis from Punjab, so a PB-01 vehicle is often not a private one.`,
        `In the state this work sits with the Department of Transport, Government of Punjab, at transport.punjab.gov.in (the old address punjabtransport.org redirects there). When we opened it on 29 December 2026, it gathered in one place the learner licence, new driving licence and an online LL mock test, and for RCs: new registration at dealer point, adding or ending hypothecation, NOC for moving to another state, transfer of ownership (sale, auction, succession, theft), duplicate RC, RC renewal, change of address and mobile number update. It also links to e-challan, HSRP ("Get HSRP for Your Vehicle"), fancy numbers and registered vehicle scrapping facilities (RVSF). These services run on the Vahan and Sarathi portals. We did not see a separate toll-free helpline on the site.`,
      ],
      steps: [
        [`New vehicle registration`, `In Punjab a new vehicle is registered at the dealer point on Vahan. Give the dealer your correct address and mobile number, and take the application number before delivery so you can track the status on Vahan yourself.`],
        [`Ownership transfer`, `The department site lists separate transfer routes — sale, auction, succession (after the owner's death) and theft. For a normal sale, choose "Transfer of Ownership" on Vahan, fill Forms 29 and 30 and pay online.`],
        [`Removing a loan (hypothecation)`, `After repaying the loan, get the bank's NOC and Form 35, then apply for "Hypothecation Termination" on Vahan. Without removing the loan, a sale or NOC does not move forward.`],
        [`Address change and duplicate RC`, `For a new address, choose "Change Of Address". If the RC is lost, report it to the police first, then apply for "Duplicate RC". Both need the mobile number registered on Vahan to be working.`],
        [`NOC for another state (e.g. Chandigarh or Himachal)`, `To register the vehicle permanently in another state or union territory, first get an NOC from your Punjab RTO. Challans and taxes must be clear.`],
        [`Learner and driving licence`, `Apply for the learner licence on Sarathi. The department site has an online LL mock test — practise with it before the real test.`],
      ],
      docs: [`Aadhaar card (with mobile number linked)`, `Address proof`, `Current RC of the vehicle`, `Valid insurance and PUC`, `Forms 29 and 30 (for transfer)`, `Bank NOC and Form 35 (to remove a loan)`, `Death certificate and proof of heirship (for succession transfers)`],
      mistakes: [
        `Buying a PB-01 vehicle as if it were an ordinary private one. In our list this series is for rented/self-drive cars and taxis — check the vehicle class on Vahan.`,
        `Assuming the older office in Ludhiana, Amritsar or Jalandhar. These cities have two codes, so check which office covers your address before applying.`,
        `Continuing to drive a family vehicle in the name of an owner who has died. The site lists a separate "Succession" transfer — do it in time.`,
        `Skipping the loan and challan checks on a used vehicle. Check hypothecation on Vahan and challans on echallan.parivahan.gov.in.`,
      ],
      faq: [
        [`How many RTO codes does Punjab have?`, `Our list has 94 codes for Punjab, PB-01 to PB-93 plus PB-99. Examples: Amritsar PB-02, Patiala PB-11, Mohali PB-65.`],
        [`What is Ludhiana's RTO code?`, `Ludhiana has two codes: PB-10 (West) and PB-91 (East). Likewise Amritsar has PB-02 and PB-89, and Jalandhar PB-08 and PB-90.`],
        [`What is PB-01 used for?`, `In our list PB-01 is recorded for rented and self-drive cars in Chandigarh and for taxis from Punjab.`],
        [`What is the Punjab transport department website?`, `transport.punjab.gov.in. The old address punjabtransport.org redirects there (seen on 29 December 2026).`],
      ],
      links: [[`https://transport.punjab.gov.in/en/`, `Department of Transport, Punjab`], VAHAN_EN, SARATHI_EN, CHALLAN_EN],
    },
  },

  HP: {
    checked: '2026-12-29',
    hi: {
      h: `हिमाचल प्रदेश में गाड़ी के काम: रजिस्ट्रेशन, ट्रांसफ़र, लाइसेंस`,
      paras: [
        `पहाड़ी राज्य होने के बावजूद हिमाचल में RTO कोड बहुत ज़्यादा हैं — हमारी सूची में 93 कोड हैं, HP-03 से HP-99 तक (बीच में HP-51, HP-52, HP-69 और HP-70 नहीं हैं)। वजह यह है कि यहाँ ज़िले के साथ-साथ छोटे सब-डिविज़न को भी अपना कोड मिला है, ताकि लोगों को दूर ज़िला मुख्यालय न जाना पड़े। उदाहरण: शिमला (अर्बन) HP-03, मंडी HP-05, रामपुर बुशहर HP-06, सोलन HP-14, ऊना HP-20, बिलासपुर HP-24, कुल्लू HP-34, पालमपुर HP-37, चंबा HP-48 और मनाली HP-58।`,
        `कई शहरों के एक से ज़्यादा कोड हैं: शिमला के HP-03, HP-07, HP-62 और HP-63, कुल्लू के HP-34, HP-61 और HP-66, और कांगड़ा/धर्मशाला के HP-04, HP-39, HP-40 और HP-68। हमारी सूची में HP-50 शिमला के ऑटो-रिक्शा के लिए दर्ज है। दूर-दराज़ के इलाक़ों के भी अपने कोड हैं, जैसे काज़ा HP-41, केलांग HP-42, पांगी HP-45 और किन्नौर का कल्पा HP-25।`,
        `यह काम हिमाचल प्रदेश परिवहन विभाग (Department of Transport) देखता है, जिसका पेज himachal.nic.in/transport पर है। 29 दिसंबर 2026 को हमने इसे खोला: वहाँ "Driving Licence Related" और "Vehicle Related Services" के लिंक हैं, जो Sarathi और Vahan पर ले जाते हैं। हिमाचल की एक ख़ास बात यह है कि उसी पेज पर दूसरे राज्यों की गाड़ियों के लिए टैक्स भरने ("Pay Tax - Other State Vehicles"), स्पेशल रोड टैक्स ("Pay SRT") और टोकन टैक्स भरने के लिंक भी हैं — यानी बाहर से घूमने आने वाली गाड़ियों का टैक्स ऑनलाइन भरा जा सकता है। पेज पर हमें कोई अलग हेल्पलाइन नहीं दिखी।`,
      ],
      steps: [
        [`नई गाड़ी का रजिस्ट्रेशन`, `नई गाड़ी का रजिस्ट्रेशन डीलर Vahan पर करता है। अपना पता उस सब-डिविज़न के हिसाब से सही लिखवाएँ, क्योंकि उसी से तय होता है कि गाड़ी को कौन सा HP कोड मिलेगा।`],
        [`ओनरशिप ट्रांसफ़र`, `Vahan पर "Transfer of Ownership" चुनें, फ़ॉर्म 29 और 30 भरें और फ़ीस ऑनलाइन दें। पहाड़ों में दफ़्तर दूर होते हैं, इसलिए पहले Vahan पर देख लें कि आपके RTO में कौन सी सेवा बिना दफ़्तर गए हो जाती है।`],
        [`RC में पता बदलना`, `हिमाचल के अंदर एक सब-डिविज़न से दूसरे में जाने पर नंबर नहीं बदलता; Vahan पर "Change of Address" से नया पता और नया दफ़्तर चुनें।`],
        [`डुप्लीकेट RC और NOC`, `RC खोने पर पुलिस रिपोर्ट के साथ Vahan पर "Duplicate RC" के लिए आवेदन करें। गाड़ी हमेशा के लिए दूसरे राज्य ले जानी है तो पहले NOC लें, और उससे पहले चालान व टैक्स साफ़ कर दें।`],
        [`बाहर की गाड़ी से हिमाचल आना`, `अगर आप दूसरे राज्य की गाड़ी लेकर हिमाचल घूमने आ रहे हैं तो परिवहन विभाग के पेज पर "Pay Tax - Other State Vehicles" देखें। कौन सा टैक्स, कितना और कब लगता है — यह वहीं से जाँचें; हम राशि नहीं लिखते क्योंकि वह बदलती रहती है।`],
        [`ड्राइविंग लाइसेंस`, `लर्नर और पक्के लाइसेंस के लिए Sarathi पर आवेदन करें और अपने नज़दीकी लाइसेंस दफ़्तर का स्लॉट लें।`],
      ],
      docs: [`आधार कार्ड (मोबाइल नंबर जुड़ा हुआ)`, `पते का प्रमाण`, `गाड़ी की मौजूदा RC`, `वैध बीमा और PUC`, `फ़ॉर्म 29 और 30 (ट्रांसफ़र के लिए)`, `बैंक का NOC, अगर गाड़ी पर लोन था`],
      mistakes: [
        `शहर का नाम देखकर कोड का अंदाज़ा लगाना। शिमला, कुल्लू या कांगड़ा में कई कोड हैं, इसलिए सही दफ़्तर Vahan पर गाड़ी नंबर डालकर देखें।`,
        `HP-50 जैसी सीरीज़ की गाड़ी को निजी समझ लेना — हमारी सूची में यह शिमला के ऑटो-रिक्शा के लिए दर्ज है।`,
        `बाहर की गाड़ी से हिमाचल आते समय एंट्री टैक्स के लिए अनजान वेबसाइट या एजेंट को पैसे देना। विभाग के पेज पर दिया लिंक ही इस्तेमाल करें।`,
        `पुरानी गाड़ी ख़रीदने से पहले Vahan पर लोन और echallan.parivahan.gov.in पर चालान न देखना।`,
      ],
      faq: [
        [`हिमाचल में कितने RTO कोड हैं?`, `हमारी सूची में हिमाचल प्रदेश के 93 कोड हैं, HP-03 से HP-99 तक। उदाहरण: शिमला (अर्बन) HP-03, मंडी HP-05, कुल्लू HP-34, मनाली HP-58।`],
        [`शिमला का RTO कोड क्या है?`, `शिमला के कई कोड हैं: HP-03 और HP-07 (अर्बन), HP-62 और HP-63। HP-50 शिमला के ऑटो-रिक्शा के लिए है।`],
        [`दूसरे राज्य की गाड़ी का हिमाचल में टैक्स कैसे भरें?`, `परिवहन विभाग के पेज himachal.nic.in/transport पर "Pay Tax - Other State Vehicles" का लिंक है (29 दिसंबर 2026 को देखा)। राशि और नियम वहीं देखें।`],
        [`हिमाचल परिवहन विभाग की वेबसाइट कौन सी है?`, `विभाग का पेज himachal.nic.in/transport है। वहाँ से लाइसेंस, गाड़ी, परमिट और टैक्स की सेवाओं के लिंक मिलते हैं।`],
      ],
      links: [[`https://himachal.nic.in/transport`, `परिवहन विभाग, हिमाचल प्रदेश`], VAHAN_HI, SARATHI_HI, CHALLAN_HI],
    },
    en: {
      h: `Vehicle work in Himachal Pradesh: registration, transfer, licence`,
      paras: [
        `For a hill state, Himachal has a lot of RTO codes — our list has 93, from HP-03 to HP-99 (HP-51, HP-52, HP-69 and HP-70 are missing). The reason is that small sub-divisions, not just districts, got their own codes so people do not have to travel far to the district headquarters. Examples: Shimla (Urban) HP-03, Mandi HP-05, Rampur Bushahr HP-06, Solan HP-14, Una HP-20, Bilaspur HP-24, Kullu HP-34, Palampur HP-37, Chamba HP-48 and Manali HP-58.`,
        `Several towns have more than one code: Shimla has HP-03, HP-07, HP-62 and HP-63; Kullu has HP-34, HP-61 and HP-66; and Kangra/Dharamshala has HP-04, HP-39, HP-40 and HP-68. In our list HP-50 is recorded for Shimla's auto-rickshaws. Remote areas have their own codes too, such as Kaza HP-41, Keylong HP-42, Pangi HP-45 and Kalpa (Kinnaur) HP-25.`,
        `This work is handled by the Himachal Pradesh Department of Transport, whose page is at himachal.nic.in/transport. When we opened it on 29 December 2026, it linked "Driving Licence Related" and "Vehicle Related Services" to Sarathi and Vahan. Something particular to Himachal is that the same page has links to pay tax for vehicles from other states ("Pay Tax - Other State Vehicles"), Special Road Tax ("Pay SRT") and token tax — so tourist vehicles coming in from outside can pay online. We did not see a separate helpline on the page.`,
      ],
      steps: [
        [`New vehicle registration`, `The dealer registers a new vehicle on Vahan. Make sure your address is written with the right sub-division, because that decides which HP code the vehicle gets.`],
        [`Ownership transfer`, `Choose "Transfer of Ownership" on Vahan, fill Forms 29 and 30 and pay online. Offices in the hills can be far apart, so first check on Vahan which services your RTO completes without a visit.`],
        [`Address change on the RC`, `Moving from one sub-division to another within Himachal does not change your number; use "Change of Address" on Vahan to give the new address and pick the new office.`],
        [`Duplicate RC and NOC`, `If the RC is lost, apply for "Duplicate RC" on Vahan with a police report. To take the vehicle to another state for good, get an NOC first, after clearing challans and taxes.`],
        [`Driving into Himachal with an outside vehicle`, `If you are visiting Himachal in a vehicle registered in another state, look at "Pay Tax - Other State Vehicles" on the transport department page. Check there which tax applies, how much and when — we do not give amounts because they change.`],
        [`Driving licence`, `Apply for learner and permanent licences on Sarathi and book a slot at your nearest licensing office.`],
      ],
      docs: [`Aadhaar card (with mobile number linked)`, `Address proof`, `Current RC of the vehicle`, `Valid insurance and PUC`, `Forms 29 and 30 (for transfer)`, `Bank NOC if the vehicle had a loan`],
      mistakes: [
        `Guessing the code from the town name. Shimla, Kullu and Kangra each have several codes, so check the right office on Vahan using the vehicle number.`,
        `Treating an HP-50 vehicle as private — in our list it is recorded for Shimla's auto-rickshaws.`,
        `Paying an unknown website or agent for entry tax when driving in from another state. Use the link on the department page.`,
        `Not checking the loan on Vahan and challans on echallan.parivahan.gov.in before buying a used vehicle.`,
      ],
      faq: [
        [`How many RTO codes does Himachal have?`, `Our list has 93 codes for Himachal Pradesh, HP-03 to HP-99. Examples: Shimla (Urban) HP-03, Mandi HP-05, Kullu HP-34, Manali HP-58.`],
        [`What is Shimla's RTO code?`, `Shimla has several: HP-03 and HP-07 (Urban), HP-62 and HP-63. HP-50 is for Shimla's auto-rickshaws.`],
        [`How do I pay Himachal tax for a vehicle from another state?`, `The transport department page himachal.nic.in/transport has a "Pay Tax - Other State Vehicles" link (seen on 29 December 2026). Check the amount and rules there.`],
        [`What is the Himachal transport department website?`, `The department's page is himachal.nic.in/transport. It links to licence, vehicle, permit and tax services.`],
      ],
      links: [[`https://himachal.nic.in/transport`, `Department of Transport, Himachal Pradesh`], VAHAN_EN, SARATHI_EN, CHALLAN_EN],
    },
  },

  UK: {
    checked: '2026-12-29',
    hi: {
      h: `उत्तराखंड में गाड़ी के काम: रजिस्ट्रेशन, ट्रांसफ़र, लाइसेंस`,
      paras: [
        `हमारी सूची में उत्तराखंड के 20 RTO कोड हैं, UK-01 से UK-20 तक, बिना किसी गैप के। पहले 13 कोड ज़िलों के हिसाब से हैं: अल्मोड़ा UK-01, बागेश्वर UK-02, चंपावत UK-03, हल्द्वानी (नैनीताल ज़िला) UK-04, पिथौरागढ़ UK-05, रुद्रपुर (ऊधम सिंह नगर) UK-06, देहरादून UK-07, हरिद्वार UK-08, टिहरी UK-09, उत्तरकाशी UK-10, गोपेश्वर (चमोली) UK-11, पौड़ी UK-12 और रुद्रप्रयाग UK-13।`,
        `इसके बाद के कोड बड़े ज़िलों के दूसरे दफ़्तरों के हैं: ऋषिकेश UK-14 और विकासनगर UK-16 (दोनों देहरादून ज़िले में), कोटद्वार UK-15 (पौड़ी), रुड़की UK-17 (हरिद्वार), काशीपुर UK-18 (ऊधम सिंह नगर), रामनगर UK-19 (नैनीताल) और रानीखेत UK-20 (अल्मोड़ा)। यानी देहरादून ज़िले में तीन कोड हैं — UK-07, UK-14 और UK-16 — और सही कोड इस पर निर्भर है कि आपका पता किस दफ़्तर के इलाक़े में आता है।`,
        `राज्य में यह काम परिवहन विभाग, उत्तराखंड सरकार देखता है, जिसकी वेबसाइट transport.uk.gov.in है। 29 दिसंबर 2026 को हमने इसे खोला: वहाँ गाड़ी की सेवाओं में टैक्स भरना, फ़िटनेस रिन्यूअल, पता बदलना, RC रिन्यूअल, डुप्लीकेट RC, मोबाइल नंबर अपडेट, NOC और ओनरशिप ट्रांसफ़र (बेचने वाले, ख़रीदने वाले और उत्तराधिकार के लिए अलग-अलग) दिए हैं; लाइसेंस के लिए लर्नर, ड्राइविंग लाइसेंस, स्लॉट बुकिंग और आवेदन स्टेटस हैं। उत्तराखंड की ख़ास बात यह है कि वहीं "Greencard/Trip Card", टूरिस्ट परमिट, ई-चालान का कंपाउंडिंग, फ़ैंसी नंबर और गाड़ी स्क्रैपिंग के लिंक भी हैं। वेबसाइट पर एक चेतावनी भी है कि केवल आधिकारिक वेबसाइट और ऐप ही इस्तेमाल करें और संदिग्ध लिंक से बचें। हमें वेबसाइट पर कोई हेल्पलाइन नंबर नहीं दिखा।`,
      ],
      steps: [
        [`नई गाड़ी का रजिस्ट्रेशन`, `नई गाड़ी का रजिस्ट्रेशन डीलर Vahan पर करता है। देहरादून, हरिद्वार या नैनीताल जैसे ज़िलों में एक से ज़्यादा दफ़्तर हैं, इसलिए पता सही लिखवाएँ ताकि गाड़ी सही दफ़्तर और कोड में दर्ज हो।`],
        [`ओनरशिप ट्रांसफ़र`, `विभाग की वेबसाइट पर ट्रांसफ़र के लिए बेचने वाले और ख़रीदने वाले के अलग लिंक हैं। पहले बेचने वाला अपनी तरफ़ से आवेदन करे, फिर ख़रीदार अपना हिस्सा पूरा करे; फ़ॉर्म 29 और 30 और फ़ीस ऑनलाइन। मालिक की मृत्यु के बाद "by Succession" वाला रास्ता चुनें।`],
        [`RC में पता बदलना`, `विभाग की वेबसाइट या Vahan पर "Change of Address" चुनें और नए पते का प्रमाण लगाएँ। उत्तराखंड के अंदर पता बदलने से नंबर नहीं बदलता।`],
        [`डुप्लीकेट RC और NOC`, `RC खोने पर पुलिस रिपोर्ट के साथ "Duplicate RC" के लिए आवेदन करें। गाड़ी को हमेशा के लिए दूसरे राज्य ले जाना हो तो "No Objection Certificate (NOC)" के लिए आवेदन करें।`],
        [`टैक्सी या बस का काम`, `अगर आप कमर्शियल गाड़ी चलाते हैं, तो वेबसाइट पर परमिट, "Greencard/Trip Card" और फ़िटनेस रिन्यूअल के लिंक देखें। फ़िटनेस अब ऑटोमेटेड टेस्टिंग स्टेशन (ATS) के ज़रिए भी होती है — ताज़ा प्रक्रिया वहीं देखें।`],
        [`ड्राइविंग लाइसेंस`, `लर्नर लाइसेंस से शुरू करें और Sarathi पर ही टेस्ट का स्लॉट बुक करें। आवेदन की स्थिति भी "Application Status" से देखी जा सकती है।`],
      ],
      docs: [`आधार कार्ड (मोबाइल नंबर जुड़ा हुआ)`, `पते का प्रमाण`, `गाड़ी की मौजूदा RC`, `वैध बीमा और PUC`, `फ़ॉर्म 29 और 30 (ट्रांसफ़र के लिए)`, `बैंक का NOC, अगर गाड़ी पर लोन था`, `मृत्यु प्रमाण पत्र और वारिस होने का प्रमाण (उत्तराधिकार में)`],
      mistakes: [
        `सिर्फ़ ख़रीदार की तरफ़ से ट्रांसफ़र शुरू करना। उत्तराखंड की वेबसाइट पर बेचने वाले और ख़रीदने वाले के लिए अलग-अलग कदम हैं — दोनों पूरे हों तभी काम आगे बढ़ता है।`,
        `ऋषिकेश या विकासनगर में रहते हुए भी देहरादून (UK-07) दफ़्तर चुन लेना। देहरादून ज़िले में तीन दफ़्तर हैं, अपने पते वाला दफ़्तर चुनें।`,
        `व्हाट्सऐप या SMS में आए किसी लिंक से चालान भरना। विभाग ख़ुद चेतावनी देता है कि केवल आधिकारिक वेबसाइट और ऐप इस्तेमाल करें; चालान echallan.parivahan.gov.in पर ही देखें।`,
        `पुराना मोबाइल नंबर Vahan/Sarathi में छोड़ देना। वेबसाइट पर "Update Mobile No." की सेवा है, पहले उसे ठीक करें।`,
      ],
      faq: [
        [`उत्तराखंड में कितने RTO कोड हैं?`, `हमारी सूची में उत्तराखंड के 20 कोड हैं, UK-01 से UK-20 तक। उदाहरण: देहरादून UK-07, हरिद्वार UK-08, हल्द्वानी UK-04।`],
        [`ऋषिकेश और रुड़की का RTO कोड क्या है?`, `ऋषिकेश UK-14 है और रुड़की UK-17। काशीपुर UK-18 और रामनगर UK-19 है।`],
        [`उत्तराखंड परिवहन विभाग की वेबसाइट कौन सी है?`, `transport.uk.gov.in। वहाँ गाड़ी, लाइसेंस, परमिट, फ़ैंसी नंबर, ई-चालान और स्क्रैपिंग के लिंक हैं (29 दिसंबर 2026 को देखा)।`],
        [`उत्तराखंड में ई-चालान कैसे निपटाएँ?`, `echallan.parivahan.gov.in पर नंबर डालकर चालान देखें। विभाग की वेबसाइट पर "Compounding of E-Challan" का लिंक भी है।`],
      ],
      links: [[`https://transport.uk.gov.in/`, `परिवहन विभाग, उत्तराखंड`], VAHAN_HI, SARATHI_HI, CHALLAN_HI],
    },
    en: {
      h: `Vehicle work in Uttarakhand: registration, transfer, licence`,
      paras: [
        `Our list has 20 RTO codes for Uttarakhand, UK-01 to UK-20, with no gaps. The first 13 follow the districts: Almora UK-01, Bageshwar UK-02, Champawat UK-03, Haldwani (Nainital district) UK-04, Pithoragarh UK-05, Rudrapur (Udham Singh Nagar) UK-06, Dehradun UK-07, Haridwar UK-08, Tehri UK-09, Uttarkashi UK-10, Gopeshwar (Chamoli) UK-11, Pauri UK-12 and Rudraprayag UK-13.`,
        `The later codes belong to second offices in the bigger districts: Rishikesh UK-14 and Vikasnagar UK-16 (both in Dehradun district), Kotdwar UK-15 (Pauri), Roorkee UK-17 (Haridwar), Kashipur UK-18 (Udham Singh Nagar), Ramnagar UK-19 (Nainital) and Ranikhet UK-20 (Almora). So Dehradun district has three codes — UK-07, UK-14 and UK-16 — and the right one depends on which office covers your address.`,
        `In the state this work sits with the Transport Department, Government of Uttarakhand, at transport.uk.gov.in. When we opened it on 29 December 2026, vehicle services included paying MV tax, fitness renewal, change of address, RC renewal, duplicate RC, mobile number update, NOC and transfer of ownership (with separate links for seller, purchaser and succession); licence services included learner licence, driving licence, slot booking and application status. Particular to Uttarakhand, the same site links to "Greencard/Trip Card", tourist permits, compounding of e-challans, fancy number booking and vehicle scrapping. The site also warns people to use only the official website and apps and to avoid suspicious links. We did not see a helpline number on the site.`,
      ],
      steps: [
        [`New vehicle registration`, `The dealer registers a new vehicle on Vahan. Districts like Dehradun, Haridwar and Nainital have more than one office, so give your address correctly so the vehicle lands in the right office and code.`],
        [`Ownership transfer`, `The department site has separate transfer links for the seller and the purchaser. The seller applies for their part first, then the buyer completes theirs; Forms 29 and 30 and the fee are online. After the owner's death, use the "by Succession" route.`],
        [`Address change on the RC`, `Choose "Change of Address" on the department site or Vahan and attach proof of the new address. Moving within Uttarakhand does not change your number.`],
        [`Duplicate RC and NOC`, `If the RC is lost, apply for "Duplicate RC" with a police report. To take the vehicle to another state for good, apply for a "No Objection Certificate (NOC)".`],
        [`Taxi or bus owners`, `If you run a commercial vehicle, see the permit, "Greencard/Trip Card" and fitness renewal links on the site. Fitness can now also be done through an Automated Testing Station (ATS) — check the current process there.`],
        [`Driving licence`, `Start with the learner licence and book the test slot on Sarathi. You can track the application with "Application Status".`],
      ],
      docs: [`Aadhaar card (with mobile number linked)`, `Address proof`, `Current RC of the vehicle`, `Valid insurance and PUC`, `Forms 29 and 30 (for transfer)`, `Bank NOC if the vehicle had a loan`, `Death certificate and proof of heirship (for succession)`],
      mistakes: [
        `Starting the transfer only from the buyer's side. Uttarakhand's site has separate seller and purchaser steps — the work moves only when both are done.`,
        `Choosing the Dehradun (UK-07) office while living in Rishikesh or Vikasnagar. Dehradun district has three offices; pick the one for your address.`,
        `Paying a challan through a link received on WhatsApp or SMS. The department itself warns to use only official websites and apps; check challans on echallan.parivahan.gov.in.`,
        `Leaving an old mobile number in Vahan/Sarathi. The site has an "Update Mobile No." service — fix that first.`,
      ],
      faq: [
        [`How many RTO codes does Uttarakhand have?`, `Our list has 20 codes for Uttarakhand, UK-01 to UK-20. Examples: Dehradun UK-07, Haridwar UK-08, Haldwani UK-04.`],
        [`What are the RTO codes for Rishikesh and Roorkee?`, `Rishikesh is UK-14 and Roorkee is UK-17. Kashipur is UK-18 and Ramnagar UK-19.`],
        [`What is the Uttarakhand transport department website?`, `transport.uk.gov.in. It links to vehicle, licence, permit, fancy number, e-challan and scrapping services (seen on 29 December 2026).`],
        [`How do I settle an e-challan in Uttarakhand?`, `Look up challans on echallan.parivahan.gov.in using your number. The department site also has a "Compounding of E-Challan" link.`],
      ],
      links: [[`https://transport.uk.gov.in/`, `Transport Department, Uttarakhand`], VAHAN_EN, SARATHI_EN, CHALLAN_EN],
    },
  },

  JK: {
    checked: '2026-12-29',
    hi: {
      h: `जम्मू-कश्मीर में गाड़ी के काम: रजिस्ट्रेशन, ट्रांसफ़र, लाइसेंस`,
      paras: [
        `हमारी सूची में जम्मू-कश्मीर के 20 RTO कोड हैं, जो JK-01 से JK-22 तक जाते हैं (JK-07 और JK-10 इस सूची में नहीं हैं)। हर ज़िले का अपना एक कोड है: श्रीनगर JK-01, जम्मू JK-02, अनंतनाग JK-03, बडगाम JK-04, बारामूला JK-05, डोडा JK-06, कठुआ (लखनपुर) JK-08, कुपवाड़ा JK-09, राजौरी JK-11, पुंछ JK-12, पुलवामा JK-13, उधमपुर JK-14, बांदीपोरा JK-15, गांदरबल JK-16, किश्तवाड़ JK-17, कुलगाम JK-18, रामबन JK-19, रियासी JK-20, सांबा JK-21 और शोपियां JK-22।`,
        `मोटे तौर पर कोड दो इलाक़ों में बँटे दिखते हैं — कश्मीर घाटी (जैसे JK-01, JK-03, JK-05, JK-13, JK-22) और जम्मू संभाग (जैसे JK-02, JK-06, JK-08, JK-11, JK-14, JK-21)। लेह और कारगिल अब अलग केंद्र शासित प्रदेश लद्दाख में हैं और उनके कोड LA-01 और LA-02 हैं, इसलिए लद्दाख की नई गाड़ियों पर JK नहीं लिखा होता।`,
        `यह काम जम्मू-कश्मीर सरकार का परिवहन विभाग (Department of Transport) देखता है, जिसके तहत मोटर व्हीकल डिपार्टमेंट काम करता है। विभाग की वेबसाइट transport.jk.gov.in है; 29 दिसंबर 2026 को हमने इसे खोला तो वहाँ Sarathi और Vahan सेवाओं के लिंक, विभाग की ई-बुक और ऑनलाइन सेवाओं का वीडियो दिखा, पर पेज पर "Last Updated" की तारीख़ काफ़ी पुरानी थी। जम्मू ज़िले के आधिकारिक पेज (jammu.nic.in) पर भी लाइसेंस और गाड़ी की सेवाओं के लिए सीधे parivahan.gov.in के Sarathi और Vahan लिंक दिए गए हैं। इसलिए जम्मू-कश्मीर में ज़्यादातर काम सीधे राष्ट्रीय पोर्टल से ही करना सबसे भरोसेमंद रास्ता है। हमें कोई टोल-फ़्री हेल्पलाइन नहीं दिखी।`,
      ],
      steps: [
        [`नई गाड़ी का रजिस्ट्रेशन`, `नई गाड़ी का रजिस्ट्रेशन डीलर Vahan पर करता है। डीलर से आवेदन नंबर लें और Vahan पर ख़ुद स्टेटस देखें। RC बनने के बाद mParivahan या DigiLocker में भी दिख जाती है।`],
        [`ओनरशिप ट्रांसफ़र`, `Vahan पर राज्य में "Jammu and Kashmir" चुनें, फिर "Transfer of Ownership" से आवेदन करें। फ़ॉर्म 29 और 30 दोनों पक्ष साइन करें और फ़ीस ऑनलाइन दें। ज़रूरत हो तो अपॉइंटमेंट लेकर अपने ज़िले के RTO/ARTO में काग़ज़ दिखाएँ।`],
        [`RC में पता बदलना`, `एक ज़िले से दूसरे ज़िले में जाने पर (जैसे श्रीनगर से जम्मू) नंबर नहीं बदलता। Vahan पर "Change of Address" से नया पता दें और नए पते वाला दफ़्तर चुनें।`],
        [`डुप्लीकेट RC`, `RC खो जाए तो पहले पुलिस में रिपोर्ट करें, फिर Vahan पर "Duplicate RC" के लिए आवेदन करें।`],
        [`दूसरे राज्य या लद्दाख के लिए NOC`, `गाड़ी को हमेशा के लिए दूसरे राज्य या लद्दाख में रजिस्टर कराना है तो पहले Vahan पर अपने JK वाले दफ़्तर से NOC लें। चालान और टैक्स पहले साफ़ करें।`],
        [`ड्राइविंग लाइसेंस`, `लर्नर और पक्के लाइसेंस के लिए Sarathi पर "Jammu and Kashmir" चुनकर आवेदन करें। लाइसेंस की जानकारी parivahan.gov.in के "Know Your License Details" से भी देख सकते हैं।`],
      ],
      docs: [`आधार कार्ड (मोबाइल नंबर जुड़ा हुआ)`, `पते का प्रमाण`, `गाड़ी की मौजूदा RC`, `वैध बीमा और PUC`, `फ़ॉर्म 29 और 30 (ट्रांसफ़र के लिए)`, `बैंक का NOC, अगर गाड़ी पर लोन था`],
      mistakes: [
        `पुरानी JK सीरीज़ वाली गाड़ी को लद्दाख की मानकर कागज़ बनवाना। लेह और कारगिल के कोड अब LA-01 और LA-02 हैं — गाड़ी का असली दफ़्तर Vahan पर नंबर डालकर देखें।`,
        `Vahan या Sarathi पर ग़लत राज्य चुन लेना। जम्मू-कश्मीर और लद्दाख अब अलग-अलग विकल्प हैं।`,
        `किसी पुरानी सरकारी वेबसाइट पर लिखी फ़ीस या प्रक्रिया को अंतिम मान लेना। ताज़ा जानकारी Vahan/Sarathi पोर्टल पर आवेदन करते समय ही दिखती है।`,
        `पुरानी गाड़ी लेते समय Vahan पर लोन और echallan.parivahan.gov.in पर चालान न देखना।`,
      ],
      faq: [
        [`जम्मू-कश्मीर में कितने RTO कोड हैं?`, `हमारी सूची में जम्मू-कश्मीर के 20 कोड हैं, JK-01 से JK-22 तक (JK-07 और JK-10 सूची में नहीं)। उदाहरण: श्रीनगर JK-01, जम्मू JK-02, अनंतनाग JK-03।`],
        [`श्रीनगर और जम्मू के RTO कोड क्या हैं?`, `श्रीनगर JK-01 है और जम्मू JK-02। बारामूला JK-05 और उधमपुर JK-14 है।`],
        [`लेह-लद्दाख की गाड़ियों पर कौन सा कोड होता है?`, `लद्दाख अब अलग केंद्र शासित प्रदेश है। हमारी सूची में कारगिल का कोड LA-01 और लेह का LA-02 है।`],
        [`जम्मू-कश्मीर परिवहन विभाग की वेबसाइट कौन सी है?`, `transport.jk.gov.in। वहाँ से Sarathi और Vahan के लिंक मिलते हैं (29 दिसंबर 2026 को देखा), पर ऑनलाइन आवेदन के लिए सीधे parivahan.gov.in भी इस्तेमाल कर सकते हैं।`],
      ],
      links: [[`https://transport.jk.gov.in/`, `परिवहन विभाग, जम्मू-कश्मीर`], [`https://jammu.nic.in/service/transport/`, `ज़िला जम्मू — परिवहन सेवाएँ`], VAHAN_HI, SARATHI_HI, PARIVAHAN_HI],
    },
    en: {
      h: `Vehicle work in Jammu & Kashmir: registration, transfer, licence`,
      paras: [
        `Our list has 20 RTO codes for Jammu & Kashmir, running from JK-01 to JK-22 (JK-07 and JK-10 are not in the list). Each district has one code: Srinagar JK-01, Jammu JK-02, Anantnag JK-03, Budgam JK-04, Baramulla JK-05, Doda JK-06, Kathua (Lakhanpur) JK-08, Kupwara JK-09, Rajouri JK-11, Poonch JK-12, Pulwama JK-13, Udhampur JK-14, Bandipora JK-15, Ganderbal JK-16, Kishtwar JK-17, Kulgam JK-18, Ramban JK-19, Reasi JK-20, Samba JK-21 and Shopian JK-22.`,
        `Broadly, the codes fall into two regions — the Kashmir valley (such as JK-01, JK-03, JK-05, JK-13, JK-22) and the Jammu division (such as JK-02, JK-06, JK-08, JK-11, JK-14, JK-21). Leh and Kargil are now in the separate union territory of Ladakh with the codes LA-01 and LA-02, so new vehicles from Ladakh do not carry JK.`,
        `This work is handled by the Department of Transport, Government of Jammu and Kashmir, under which the Motor Vehicle Department works. The department site is transport.jk.gov.in; when we opened it on 29 December 2026 it had links to the Sarathi and Vahan services, a department e-book and a video on online services, but its "Last Updated" date was quite old. The official Jammu district page (jammu.nic.in) also sends licence and vehicle services straight to the Sarathi and Vahan pages on parivahan.gov.in. So in J&K the most reliable route for most work is the national portal itself. We did not see a toll-free helpline.`,
      ],
      steps: [
        [`New vehicle registration`, `The dealer registers a new vehicle on Vahan. Take the application number from the dealer and track the status on Vahan yourself. Once issued, the RC also shows in mParivahan or DigiLocker.`],
        [`Ownership transfer`, `On Vahan choose "Jammu and Kashmir" as the state, then apply under "Transfer of Ownership". Both parties sign Forms 29 and 30 and the fee is paid online. If required, book an appointment and show the papers at your district RTO/ARTO.`],
        [`Address change on the RC`, `Moving from one district to another (say Srinagar to Jammu) does not change your number. Use "Change of Address" on Vahan and pick the office for the new address.`],
        [`Duplicate RC`, `If the RC is lost, report it to the police first, then apply for "Duplicate RC" on Vahan.`],
        [`NOC for another state or Ladakh`, `To register the vehicle permanently in another state or in Ladakh, first get an NOC from your J&K office on Vahan. Clear challans and taxes beforehand.`],
        [`Driving licence`, `Apply for learner and permanent licences on Sarathi after choosing "Jammu and Kashmir". You can also look up a licence with "Know Your License Details" on parivahan.gov.in.`],
      ],
      docs: [`Aadhaar card (with mobile number linked)`, `Address proof`, `Current RC of the vehicle`, `Valid insurance and PUC`, `Forms 29 and 30 (for transfer)`, `Bank NOC if the vehicle had a loan`],
      mistakes: [
        `Assuming an older JK-series vehicle belongs to Ladakh, or the other way round. Leh and Kargil now use LA-01 and LA-02 — check the vehicle's actual office on Vahan.`,
        `Choosing the wrong state on Vahan or Sarathi. Jammu & Kashmir and Ladakh are now separate options.`,
        `Treating a fee or process written on an old government page as final. The current details show up on the Vahan/Sarathi portal when you apply.`,
        `Skipping the loan check on Vahan and the challan check on echallan.parivahan.gov.in before buying a used vehicle.`,
      ],
      faq: [
        [`How many RTO codes does J&K have?`, `Our list has 20 codes for Jammu & Kashmir, JK-01 to JK-22 (JK-07 and JK-10 are not in the list). Examples: Srinagar JK-01, Jammu JK-02, Anantnag JK-03.`],
        [`What are the RTO codes for Srinagar and Jammu?`, `Srinagar is JK-01 and Jammu JK-02. Baramulla is JK-05 and Udhampur JK-14.`],
        [`Which code do Leh-Ladakh vehicles use?`, `Ladakh is now a separate union territory. In our list Kargil is LA-01 and Leh is LA-02.`],
        [`What is the J&K transport department website?`, `transport.jk.gov.in. It links to Sarathi and Vahan (seen on 29 December 2026), but you can also apply directly on parivahan.gov.in.`],
      ],
      links: [[`https://transport.jk.gov.in/`, `Department of Transport, Jammu & Kashmir`], [`https://jammu.nic.in/service/transport/`, `District Jammu — transport services`], VAHAN_EN, SARATHI_EN, PARIVAHAN_EN],
    },
  },

  LA: {
    checked: '2026-12-29',
    hi: {
      h: `लद्दाख में गाड़ी के काम: रजिस्ट्रेशन, ट्रांसफ़र, लाइसेंस`,
      paras: [
        `लद्दाख में सिर्फ़ दो RTO कोड हैं: कारगिल ज़िले के लिए LA-01 और लेह ज़िले के लिए LA-02। लद्दाख के केंद्र शासित प्रदेश बनने के बाद यहाँ की नई गाड़ियाँ LA सीरीज़ में दर्ज होती हैं, जबकि पुरानी गाड़ियों पर JK वाला नंबर भी दिख सकता है।`,
        `यह काम केंद्र शासित प्रदेश लद्दाख प्रशासन का परिवहन विभाग (Transport Department) देखता है, जिसके तहत लद्दाख मोटर व्हीकल डिपार्टमेंट काम करता है। विभाग के आदेश और सूचनाएँ ladakh.gov.in पर "Transport Department" सेक्शन में रखे जाते हैं। 29 दिसंबर 2026 को हमने वह सेक्शन खोला: दिसंबर 2026 में वहाँ डीलर पॉइंट पर नई गाड़ी के "फ़ेसलेस, ऑटो-अप्रूव्ड" रजिस्ट्रेशन की SOP (आदेश नंबर 33-Trans, बाद में आदेश 39-Trans से आंशिक बदलाव) जारी हुई है, यानी नई गाड़ी का रजिस्ट्रेशन डीलर के यहाँ से ही बिना दफ़्तर गए पूरा करने का रास्ता बनाया गया है। अगस्त 2026 में "Ladakh Road Safety Council" भी बनाई गई है।`,
        `लद्दाख के लिए हमें कोई अलग ऑनलाइन सेवा पोर्टल या हेल्पलाइन नहीं दिखी, इसलिए RC और लाइसेंस के काम राष्ट्रीय Vahan और Sarathi पोर्टल पर "Ladakh" चुनकर ही करें।`,
      ],
      steps: [
        [`नई गाड़ी का रजिस्ट्रेशन`, `डीलर Vahan पर रजिस्ट्रेशन करता है। विभाग की नई SOP के मुताबिक़ डीलर पॉइंट पर फ़ेसलेस रजिस्ट्रेशन का इंतज़ाम है — डीलर से आवेदन नंबर लें और Vahan पर स्टेटस देखें।`],
        [`ओनरशिप ट्रांसफ़र और पता बदलना`, `Vahan पर राज्य में "Ladakh" चुनें, फिर "Transfer of Ownership" या "Change of Address" से आवेदन करें। ट्रांसफ़र में फ़ॉर्म 29 और 30 लगते हैं।`],
        [`डुप्लीकेट RC और NOC`, `RC खोने पर पुलिस रिपोर्ट के साथ "Duplicate RC" के लिए आवेदन करें। गाड़ी को हमेशा के लिए दूसरे राज्य ले जाना हो तो Vahan से NOC लें।`],
        [`ड्राइविंग लाइसेंस`, `Sarathi पर "Ladakh" चुनकर लर्नर और पक्के लाइसेंस के लिए आवेदन करें, फिर लेह या कारगिल दफ़्तर में टेस्ट दें।`],
        [`पुराना JK नंबर`, `अगर आपकी गाड़ी पर पुराना JK नंबर है, तो Vahan पर नंबर डालकर देखें कि रिकॉर्ड अब किस दफ़्तर में है, और उसी के हिसाब से आवेदन करें।`],
      ],
      docs: [`आधार कार्ड (मोबाइल नंबर जुड़ा हुआ)`, `पते का प्रमाण`, `गाड़ी की मौजूदा RC`, `वैध बीमा और PUC`, `फ़ॉर्म 29 और 30 (ट्रांसफ़र के लिए)`],
      mistakes: [
        `Vahan या Sarathi पर "Jammu and Kashmir" चुन लेना। लद्दाख अब अलग विकल्प है।`,
        `पुराने JK नंबर वाली गाड़ी के लिए अंदाज़े से दफ़्तर चुनना — पहले Vahan पर रिकॉर्ड देखें।`,
        `पुरानी गाड़ी ख़रीदने से पहले लोन और ई-चालान (echallan.parivahan.gov.in) न देखना।`,
        `फ़ीस या नियम किसी पुराने लेख से मान लेना। ताज़ा आदेश ladakh.gov.in के Transport Department सेक्शन में देखें।`,
      ],
      faq: [
        [`लद्दाख में कितने RTO कोड हैं?`, `सिर्फ़ दो: कारगिल LA-01 और लेह LA-02।`],
        [`लेह का RTO कोड क्या है?`, `लेह का कोड LA-02 है।`],
        [`लद्दाख परिवहन विभाग की जानकारी कहाँ मिलेगी?`, `ladakh.gov.in पर "Transport Department" सेक्शन में विभाग के आदेश और सूचनाएँ हैं (29 दिसंबर 2026 को देखा)। ऑनलाइन आवेदन Vahan और Sarathi पर होते हैं।`],
        [`क्या लद्दाख में नई गाड़ी का रजिस्ट्रेशन डीलर से ही हो जाता है?`, `हाँ, विभाग ने दिसंबर 2026 में डीलर पॉइंट पर फ़ेसलेस, ऑटो-अप्रूव्ड रजिस्ट्रेशन की SOP जारी की है। अपने डीलर से इसकी पुष्टि कर लें।`],
      ],
      links: [[`https://ladakh.gov.in/document-category/transport-department/`, `लद्दाख प्रशासन — परिवहन विभाग के आदेश`], VAHAN_HI, SARATHI_HI, CHALLAN_HI],
    },
    en: {
      h: `Vehicle work in Ladakh: registration, transfer, licence`,
      paras: [
        `Ladakh has only two RTO codes: LA-01 for Kargil district and LA-02 for Leh district. Since Ladakh became a union territory, new vehicles here are registered in the LA series, though older vehicles may still carry a JK number.`,
        `The work is handled by the Transport Department of the Administration of the Union Territory of Ladakh, under which the Ladakh Motor Vehicle Department works. Its orders and notices are kept on ladakh.gov.in in the "Transport Department" section. When we opened that section on 29 December 2026, it showed that in December 2026 the department issued an SOP for "Faceless, Auto-Approved New Vehicle Registration at Dealer Point" (Order No. 33-Trans, later partly modified by Order No. 39-Trans) — meaning a new vehicle can be registered from the dealer without visiting the office. A "Ladakh Road Safety Council" was also set up in August 2026.`,
        `We did not find a separate online service portal or helpline for Ladakh, so do RC and licence work on the national Vahan and Sarathi portals by choosing "Ladakh".`,
      ],
      steps: [
        [`New vehicle registration`, `The dealer registers the vehicle on Vahan. Under the department's new SOP, faceless registration at the dealer point is available — take the application number from the dealer and track the status on Vahan.`],
        [`Ownership transfer and address change`, `On Vahan choose "Ladakh" as the state, then apply under "Transfer of Ownership" or "Change of Address". A transfer needs Forms 29 and 30.`],
        [`Duplicate RC and NOC`, `If the RC is lost, apply for "Duplicate RC" with a police report. To take the vehicle to another state for good, get an NOC through Vahan.`],
        [`Driving licence`, `Choose "Ladakh" on Sarathi and apply for the learner and permanent licence, then take the test at the Leh or Kargil office.`],
        [`An old JK number`, `If your vehicle still has an old JK number, enter it on Vahan to see which office now holds the record, and apply there.`],
      ],
      docs: [`Aadhaar card (with mobile number linked)`, `Address proof`, `Current RC of the vehicle`, `Valid insurance and PUC`, `Forms 29 and 30 (for transfer)`],
      mistakes: [
        `Choosing "Jammu and Kashmir" on Vahan or Sarathi. Ladakh is now a separate option.`,
        `Guessing the office for a vehicle with an old JK number — check the record on Vahan first.`,
        `Not checking the loan and e-challans (echallan.parivahan.gov.in) before buying a used vehicle.`,
        `Relying on fees or rules from an old article. Check current orders in the Transport Department section of ladakh.gov.in.`,
      ],
      faq: [
        [`How many RTO codes does Ladakh have?`, `Only two: Kargil LA-01 and Leh LA-02.`],
        [`What is Leh's RTO code?`, `Leh's code is LA-02.`],
        [`Where can I find Ladakh transport department information?`, `The "Transport Department" section on ladakh.gov.in holds the department's orders and notices (seen on 29 December 2026). Online applications go through Vahan and Sarathi.`],
        [`Can a new vehicle in Ladakh be registered at the dealer?`, `Yes — in December 2026 the department issued an SOP for faceless, auto-approved registration at the dealer point. Confirm with your dealer.`],
      ],
      links: [[`https://ladakh.gov.in/document-category/transport-department/`, `Ladakh Administration — Transport Department orders`], VAHAN_EN, SARATHI_EN, CHALLAN_EN],
    },
  },
};
