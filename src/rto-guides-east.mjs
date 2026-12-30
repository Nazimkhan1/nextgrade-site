/**
 * State guides for the RTO state hub pages (/rto/<state>/, hi + en) — eastern and north-eastern states
 * (WB, OD, JH, AS, SK, TR), written 29 Dec 2026 by the NextGrade team.
 * Code facts come from src/rto-data.mjs. State-specific facts were checked on the official sites listed in each
 * guide's `links` on 29 Dec 2026. No fees, tax rates, fines or deadlines are given because they change often;
 * readers are sent to the official pages for them.
 * Shape (same as src/rto-state-guides.mjs): GUIDES_EAST[stateCode] = { checked, hi: {h, paras, steps, docs, mistakes, faq, links}, en: {...} }
 */

// Official national portals (all opened on 29 Dec 2026)
const VAHAN_HI = [`https://vahan.parivahan.gov.in/vahanservice/`, `Vahan — RC से जुड़ी ऑनलाइन सेवाएँ`];
const VAHAN_EN = [`https://vahan.parivahan.gov.in/vahanservice/`, `Vahan — online RC services`];
const SARATHI_HI = [`https://sarathi.parivahan.gov.in/sarathiservice/stateSelection.do`, `Sarathi — ड्राइविंग लाइसेंस सेवाएँ`];
const SARATHI_EN = [`https://sarathi.parivahan.gov.in/sarathiservice/stateSelection.do`, `Sarathi — driving licence services`];
const CHALLAN_HI = [`https://echallan.parivahan.gov.in/`, `ई-चालान देखें और भरें`];
const CHALLAN_EN = [`https://echallan.parivahan.gov.in/`, `Check and pay e-challans`];

export const GUIDES_EAST = {
  WB: {
    checked: '2026-12-29',
    hi: {
      h: `पश्चिम बंगाल में गाड़ी के काम: रजिस्ट्रेशन, ट्रांसफ़र, लाइसेंस`,
      paras: [
        `हमारी सूची में पश्चिम बंगाल के 99 RTO कोड हैं, WB-01 से WB-99 तक, बीच में कोई नंबर ख़ाली नहीं। बंगाल का तरीका बाक़ी राज्यों से अलग है: यहाँ ज़्यादातर दफ़्तरों के दो कोड हैं — विषम (odd) नंबर कमर्शियल गाड़ियों के लिए और उसके बाद का सम (even) नंबर निजी गाड़ियों के लिए। जैसे हावड़ा में WB-11 कमर्शियल और WB-12 निजी, आसनसोल में WB-37 और WB-38, सिलीगुड़ी में WB-73 और WB-74। इसलिए बंगाल में नंबर देखकर अक्सर यह भी पता चल जाता है कि गाड़ी टैक्सी/मालवाहक है या निजी।`,
        `कोलकाता की बात और अलग है। बेलतला दफ़्तर के चार कोड हैं: WB-01 दोपहिया, WB-02 निजी चारपहिया, WB-03 मालवाहक और WB-04 सवारी वाली कमर्शियल गाड़ियाँ। इसके अलावा कसबा (WB-05/06), सॉल्ट लेक (WB-07/08) और बेहाला (WB-09/10) के कोड हैं। कुछ दफ़्तरों का एक ही कोड सब तरह की गाड़ियों के लिए है, जैसे कटवा WB-75, मानबाज़ार WB-80, कैनिंग WB-98 और कांदी WB-99। सूची के मुताबिक़ दुर्गापुर के कमर्शियल कोड WB-39 पर SBSTC की बसें और कूचबिहार के WB-63 पर NBSTC की बसें भी रजिस्टर होती हैं।`,
        `राज्य में यह काम परिवहन विभाग, पश्चिम बंगाल सरकार देखता है (transport.wb.gov.in)। 29 दिसंबर 2026 को विभाग की साइट पर लिखा था कि ज़िलों में रजिस्ट्रेशन का काम ज़िला मुख्यालय की रीजनल ट्रांसपोर्ट अथॉरिटी (RTA) और कुछ सब-डिविज़न शहरों के अतिरिक्त दफ़्तर करते हैं, जबकि कोलकाता नगर निगम के इलाक़े में यह काम पब्लिक व्हीकल्स डिपार्टमेंट (PVD) के पास है। साइट से Vahan और Sarathi के लिंक मिलते हैं, परमिट के आवेदन भी Vahan पोर्टल पर ऑनलाइन बताए गए हैं, और "गतिधारा" नाम की सरकारी योजना का ऑनलाइन फ़ॉर्म (लग्ज़री टैक्सी परमिट के लिए) भी दिया है। साइट पर हमें कोई हेल्पलाइन नंबर नहीं दिखा।`,
      ],
      steps: [
        [`नई गाड़ी का रजिस्ट्रेशन`, `नई गाड़ी का रजिस्ट्रेशन शोरूम (डीलर) Vahan पर करता है। निजी गाड़ी को आपके पते वाले दफ़्तर का सम (even) नंबर वाला कोड मिलता है; कोलकाता के बेलतला दफ़्तर में निजी चारपहिया को WB-02 और दोपहिया को WB-01 मिलता है। डीलर को सही पता और मोबाइल नंबर दें, क्योंकि दफ़्तर और RC इन्हीं से तय होते हैं।`],
        [`ओनरशिप ट्रांसफ़र`, `Vahan पर "Transfer of Ownership" चुनें, फ़ॉर्म 29 और 30 पर दोनों पक्षों के दस्तख़त लें, फ़ीस ऑनलाइन दें और ज़रूरत हो तो कागज़ दफ़्तर में जमा करें। कोलकाता नगर निगम इलाक़े की गाड़ी का काम PVD में होता है, बाक़ी जगह ज़िले के RTA दफ़्तर में। पूरा तरीका हमारी गाइड "गाड़ी का ओनरशिप ट्रांसफ़र" में है।`],
        [`RC में पता बदलना`, `हावड़ा से सॉल्ट लेक जैसी जगह बदलने पर नंबर नहीं बदलता, सिर्फ़ RC का पता और रिकॉर्ड वाला दफ़्तर बदलता है। Vahan पर "Change of Address" चुनकर नए पते का प्रमाण अपलोड करें।`],
        [`डुप्लीकेट RC`, `RC खोने पर पहले पुलिस में गुमशुदगी की रिपोर्ट दर्ज कराएँ, फिर Vahan पर "Duplicate RC" का आवेदन रिपोर्ट की कॉपी के साथ करें।`],
        [`दूसरे राज्य के लिए NOC`, `गाड़ी लेकर हमेशा के लिए दूसरे राज्य जा रहे हैं तो Vahan पर NOC का आवेदन करें। NOC से पहले टैक्स और सारे चालान साफ़ होने चाहिए, और लोन हो तो बैंक की सहमति लगती है।`],
        [`ड्राइविंग लाइसेंस`, `लर्नर और पक्के लाइसेंस के आवेदन Sarathi पोर्टल पर "West Bengal" चुनकर होते हैं। फ़ॉर्म भरने के बाद टेस्ट की तारीख़ उसी पोर्टल पर मिलती है।`],
      ],
      docs: [`आधार कार्ड (मोबाइल नंबर जुड़ा हुआ)`, `पते का प्रमाण`, `गाड़ी की मूल RC`, `वैध बीमा की कॉपी`, `वैध PUC प्रमाण पत्र`, `फ़ॉर्म 29 और 30 (ट्रांसफ़र के लिए)`, `बैंक का NOC या फ़ॉर्म 35, अगर गाड़ी पर लोन था`],
      mistakes: [
        `विषम (odd) कोड वाली गाड़ी को निजी समझकर ख़रीद लेना। ज़्यादातर दफ़्तरों में विषम कोड कमर्शियल गाड़ियों का होता है (बेलतला का WB-01 दोपहिया वाला अपवाद है), इसलिए RC में गाड़ी की श्रेणी ज़रूर देखें।`,
        `पुरानी गाड़ी लेने से पहले echallan.parivahan.gov.in पर पेंडिंग चालान और Vahan पर लोन (हाइपोथिकेशन) न देखना।`,
        `कोलकाता नगर निगम इलाक़े का काम ज़िले के RTA दफ़्तर में ले जाना, या उल्टा। पहले देखें कि आपकी गाड़ी का रिकॉर्ड किस दफ़्तर में है।`,
        `बेचने के बाद ट्रांसफ़र टालना — RC में नाम बदलने तक चालान और हादसे की ज़िम्मेदारी पुराने मालिक पर ही आती है।`,
        `Vahan में पुराना मोबाइल नंबर रहना, जिससे OTP नहीं आता। पहले Vahan की "Mobile Number Update" सेवा से नंबर ठीक करें।`,
      ],
      faq: [
        [`पश्चिम बंगाल में RTO के कितने कोड हैं?`, `हमारी सूची में WB-01 से WB-99 तक 99 कोड हैं। ज़्यादातर दफ़्तरों के दो कोड हैं, एक कमर्शियल और एक निजी गाड़ियों के लिए।`],
        [`कोलकाता का RTO कोड क्या है?`, `कोलकाता के कई कोड हैं: बेलतला के WB-01 (दोपहिया), WB-02 (निजी चारपहिया), WB-03 और WB-04 (कमर्शियल), और कसबा WB-05/06, सॉल्ट लेक WB-07/08, बेहाला WB-09/10।`],
        [`WB-11 और WB-12 में क्या फ़र्क़ है?`, `दोनों हावड़ा के कोड हैं। WB-11 कमर्शियल गाड़ियों का है और WB-12 निजी गाड़ियों का।`],
        [`बंगाल में परमिट का आवेदन कहाँ करें?`, `परिवहन विभाग की साइट के मुताबिक़ नए परमिट और परमिट के नवीकरण, रद्द करने या ट्रांसफ़र के आवेदन Vahan पोर्टल पर ऑनलाइन होते हैं।`],
      ],
      links: [[`https://transport.wb.gov.in/`, `परिवहन विभाग, पश्चिम बंगाल`], VAHAN_HI, SARATHI_HI, CHALLAN_HI],
    },
    en: {
      h: `Vehicle work in West Bengal: registration, transfer, licence`,
      paras: [
        `Our list has 99 RTO codes for West Bengal, WB-01 to WB-99 with no gaps. Bengal works differently from most states: most offices have two codes — an odd number for commercial vehicles and the next even number for private vehicles. Howrah, for example, has WB-11 (commercial) and WB-12 (private), Asansol WB-37 and WB-38, and Siliguri WB-73 and WB-74. So in Bengal the number often tells you whether a vehicle is a taxi or goods carrier or a private one.`,
        `Kolkata is different again. The Beltala office has four codes: WB-01 for two-wheelers, WB-02 for private four-wheelers, WB-03 for goods carriers and WB-04 for passenger commercial vehicles. Kolkata also has Kasba (WB-05/06), Salt Lake (WB-07/08) and Behala (WB-09/10). A few offices use one code for every kind of vehicle, such as Katwa WB-75, Manbazar WB-80, Canning WB-98 and Kandi WB-99. The list also notes that SBSTC buses are registered under Durgapur's commercial code WB-39 and NBSTC buses under Cooch Behar's WB-63.`,
        `The work is handled by the Transport Department, Government of West Bengal (transport.wb.gov.in). When we opened its site on 29 December 2026, it said that in the districts registration is done by the Regional Transport Authorities (RTAs) at district headquarters and by additional offices in some sub-divisional towns, while inside the Kolkata Municipal Corporation area the Public Vehicles Department (PVD) does this work. The site links to Vahan and Sarathi, says permit applications are made online on the Vahan portal, and offers an online form for a government scheme called "Gatidhara" (a luxury taxi permit). We did not see a helpline number on the site.`,
      ],
      steps: [
        [`New vehicle registration`, `The dealer registers a new vehicle on Vahan. A private vehicle gets the even-numbered code of the office covering your address; at Kolkata's Beltala office it is WB-02 for a private car and WB-01 for a two-wheeler. Give the dealer your correct address and mobile number, because they decide the office and the RC details.`],
        [`Ownership transfer`, `Choose "Transfer of Ownership" on Vahan, get Forms 29 and 30 signed by both parties, pay online and submit papers at the office if asked. Vehicles from the Kolkata Municipal Corporation area are handled by the PVD; elsewhere it is the district RTA. Our guide "Vehicle ownership transfer" has the full process.`],
        [`Address change on the RC`, `Moving from, say, Howrah to Salt Lake does not change your number; only the address on the RC and the office holding the record change. Choose "Change of Address" on Vahan and upload proof of the new address.`],
        [`Duplicate RC`, `If the RC is lost, first file a loss report with the police, then apply for "Duplicate RC" on Vahan with a copy of that report.`],
        [`NOC for another state`, `If you are moving to another state for good, apply for an NOC on Vahan. Tax and all challans must be cleared first, and if there is a loan the bank's consent is needed.`],
        [`Driving licence`, `Learner's and permanent licence applications are made on the Sarathi portal after choosing "West Bengal". The test date is booked on the same portal after the form is filled.`],
      ],
      docs: [`Aadhaar card (with mobile number linked)`, `Address proof`, `Original RC of the vehicle`, `Valid insurance copy`, `Valid PUC certificate`, `Forms 29 and 30 (for transfer)`, `Bank NOC or Form 35 if the vehicle had a loan`],
      mistakes: [
        `Buying a vehicle with an odd-numbered code thinking it is private. In most offices the odd code is for commercial vehicles (Beltala's WB-01 for two-wheelers is the exception), so check the vehicle class on the RC.`,
        `Skipping the pending-challan check on echallan.parivahan.gov.in and the loan (hypothecation) check on Vahan before buying a used vehicle.`,
        `Taking work for a Kolkata Municipal Corporation vehicle to a district RTA, or the other way round. First check which office holds your vehicle's record.`,
        `Putting off the transfer after a sale — until the RC shows the new name, challans and accident liability still point to the old owner.`,
        `Leaving an old mobile number in Vahan so the OTP never arrives. Fix it first with Vahan's "Mobile Number Update" service.`,
      ],
      faq: [
        [`How many RTO codes does West Bengal have?`, `Our list has 99 codes, WB-01 to WB-99. Most offices have two codes, one for commercial and one for private vehicles.`],
        [`What is Kolkata's RTO code?`, `Kolkata has several: Beltala's WB-01 (two-wheelers), WB-02 (private four-wheelers), WB-03 and WB-04 (commercial), plus Kasba WB-05/06, Salt Lake WB-07/08 and Behala WB-09/10.`],
        [`What is the difference between WB-11 and WB-12?`, `Both are Howrah codes. WB-11 is for commercial vehicles and WB-12 for private vehicles.`],
        [`Where do I apply for a permit in Bengal?`, `According to the transport department site, applications for new permits and for renewal, cancellation or transfer of permits are made online on the Vahan portal.`],
      ],
      links: [[`https://transport.wb.gov.in/`, `Transport Department, West Bengal`], VAHAN_EN, SARATHI_EN, CHALLAN_EN],
    },
  },

  OD: {
    checked: '2026-12-29',
    hi: {
      h: `ओडिशा में गाड़ी के काम: रजिस्ट्रेशन, ट्रांसफ़र, लाइसेंस`,
      paras: [
        `हमारी सूची में ओडिशा के 35 RTO कोड हैं, OD-01 से OD-35 तक, बिना किसी ख़ाली नंबर के। ज़्यादातर ज़िलों का एक कोड है: बालेश्वर OD-01, भुवनेश्वर OD-02, कटक OD-05, पुरी OD-13 और संबलपुर OD-15। ध्यान रखें कि दफ़्तर का नाम हमेशा ज़िले का नाम नहीं होता — गंजाम ज़िले का मुख्य दफ़्तर छत्रपुर (OD-07) में है, कालाहांडी का भवानीपटना (OD-08) में, कंधमाल का फूलबनी (OD-12) में और गजपति का पारलाखेमुंडी (OD-20) में।`,
        `कुछ ज़िलों में दो दफ़्तर हैं, इसलिए एक ज़िले की गाड़ियों पर दो अलग कोड दिख सकते हैं: खुर्दा ज़िले में भुवनेश्वर OD-02 और भुवनेश्वर-II OD-33, सुंदरगढ़ ज़िले में राउरकेला OD-14 और सुंदरगढ़ OD-16, गंजाम में छत्रपुर OD-07 और भंजनगर OD-32, जाजपुर में चंडीखोल OD-04 और जाजपुर OD-34, और अंगुल में अंगुल OD-19 और तालचेर OD-35।`,
        `राज्य में यह काम ओडिशा मोटर व्हीकल विभाग (स्टेट ट्रांसपोर्ट अथॉरिटी) देखता है, जिसकी साइट odishatransport.gov.in है। 29 दिसंबर 2026 को इस साइट पर RC की सेवाएँ (डुप्लीकेट RC, प्रमाणित कॉपी, पता बदलना, ओनरशिप ट्रांसफ़र, हाइपोथिकेशन, मोबाइल नंबर अपडेट फ़ॉर्म), लर्नर लाइसेंस का ऑनलाइन मॉक टेस्ट, ई-चालान की जानकारी, PUC केंद्रों की सूची, HSRP बुकिंग का लिंक और EV चार्जिंग स्टेशनों का नक़्शा दिखा। शिकायत के लिए "e-Abhijoga" (janasunani.odisha.gov.in) का लिंक है। नोटिस में 1 अप्रैल 2019 से पहले रजिस्टर हुई पुरानी गाड़ियों पर HSRP लगाने, इंटरनेशनल ड्राइविंग परमिट के ऑनलाइन आवेदन और EV सब्सिडी के आवेदन की बात भी है। हेल्पलाइन नंबर साइट पर PDF में हैं, जो हमसे नहीं खुले, इसलिए हम कोई नंबर नहीं दे रहे।`,
      ],
      steps: [
        [`नई गाड़ी का रजिस्ट्रेशन`, `नई गाड़ी का रजिस्ट्रेशन डीलर Vahan पर करता है। इलेक्ट्रिक गाड़ी ले रहे हैं तो विभाग की साइट पर EV सब्सिडी के आवेदन का लिंक भी देख लें, और डीलर से आवेदन नंबर ले लें ताकि Vahan पर स्थिति ख़ुद देख सकें।`],
        [`ओनरशिप ट्रांसफ़र`, `Vahan पर "Transfer of Ownership" चुनें, फ़ॉर्म 29-30 पर दोनों के दस्तख़त लें और फ़ीस ऑनलाइन भरें। गाड़ी जिस दफ़्तर में रजिस्टर है, आवेदन वहीं से चलता है — भुवनेश्वर में देख लें कि गाड़ी OD-02 की है या OD-33 की। पूरा तरीका हमारी गाइड "गाड़ी का ओनरशिप ट्रांसफ़र" में है।`],
        [`RC में पता बदलना`, `कटक से भुवनेश्वर जैसी जगह बदलने पर Vahan पर "Change of Address" करें और नए पते का प्रमाण लगाएँ। नंबर वही रहता है।`],
        [`डुप्लीकेट RC और HSRP`, `RC खोने पर पुलिस रिपोर्ट के साथ Vahan पर "Duplicate RC" का आवेदन करें। पुरानी गाड़ी पर HSRP न लगी हो तो विभाग की साइट पर दिए लिंक से ही बुक करें और बुकिंग की रसीद संभाल कर रखें।`],
        [`NOC और लाइसेंस`, `दूसरे राज्य जाने पर Vahan से NOC लें; पहले टैक्स और चालान साफ़ करें। लाइसेंस के लिए Sarathi पर "Odisha" चुनें; टेस्ट से पहले विभाग की साइट का ऑनलाइन LL मॉक टेस्ट दे सकते हैं।`],
      ],
      docs: [`आधार कार्ड`, `पते का प्रमाण`, `मूल RC`, `बीमा की कॉपी`, `PUC प्रमाण पत्र`, `फ़ॉर्म 29 और 30 (ट्रांसफ़र) / फ़ॉर्म 28 (NOC)`, `बैंक का NOC (अगर लोन था)`],
      mistakes: [
        `भुवनेश्वर, राउरकेला या तालचेर में गाड़ी का काम ग़लत दफ़्तर में ले जाना। एक ही ज़िले में दो कोड हैं, इसलिए RC पर लिखा दफ़्तर देखकर ही जाएँ।`,
        `HSRP के लिए अनजान वेबसाइट पर पैसे भरना। विभाग की साइट पर दिया बुकिंग लिंक ही इस्तेमाल करें।`,
        `पुरानी गाड़ी ख़रीदते समय echallan.parivahan.gov.in पर चालान और Vahan पर लोन न देखना।`,
        `Vahan में पुराना मोबाइल नंबर रहना। विभाग की साइट पर मोबाइल नंबर अपडेट का फ़ॉर्म भी दिया गया है।`,
      ],
      faq: [
        [`ओडिशा में RTO के कितने कोड हैं?`, `हमारी सूची में OD-01 से OD-35 तक 35 कोड हैं। कुछ ज़िलों, जैसे खुर्दा, सुंदरगढ़, गंजाम, जाजपुर और अंगुल, में दो-दो दफ़्तर हैं।`],
        [`भुवनेश्वर का RTO कोड क्या है?`, `भुवनेश्वर के दो कोड हैं: OD-02 और भुवनेश्वर-II का OD-33, दोनों खुर्दा ज़िले में।`],
        [`राउरकेला का कोड क्या है?`, `राउरकेला OD-14 है। उसी सुंदरगढ़ ज़िले के सुंदरगढ़ दफ़्तर का कोड OD-16 है।`],
        [`ओडिशा में शिकायत कहाँ करें?`, `परिवहन विभाग की साइट पर शिकायत के लिए "e-Abhijoga" (janasunani.odisha.gov.in) का लिंक दिया है।`],
      ],
      links: [[`https://odishatransport.gov.in/`, `मोटर व्हीकल विभाग, ओडिशा`], VAHAN_HI, SARATHI_HI, CHALLAN_HI],
    },
    en: {
      h: `Vehicle work in Odisha: registration, transfer, licence`,
      paras: [
        `Our list has 35 RTO codes for Odisha, OD-01 to OD-35 with no gaps. Most districts have one code: Balasore OD-01, Bhubaneswar OD-02, Cuttack OD-05, Puri OD-13 and Sambalpur OD-15. Note that the office name is not always the district name — Ganjam's main office is at Chatrapur (OD-07), Kalahandi's at Bhawanipatna (OD-08), Kandhamal's at Phulbani (OD-12) and Gajapati's at Paralakhemundi (OD-20).`,
        `Some districts have two offices, so vehicles from one district can carry two different codes: in Khurda, Bhubaneswar OD-02 and Bhubaneswar-II OD-33; in Sundargarh, Rourkela OD-14 and Sundargarh OD-16; in Ganjam, Chatrapur OD-07 and Bhanjanagar OD-32; in Jajpur, Chandikhol OD-04 and Jajpur OD-34; and in Angul, Angul OD-19 and Talcher OD-35.`,
        `The work is handled by the Odisha Motor Vehicle Department (State Transport Authority) at odishatransport.gov.in. On 29 December 2026 the site showed RC services (duplicate RC, certified copy, address change, ownership transfer, hypothecation, a mobile-number update form), an online learner's licence mock test, e-challan information, a list of PUC centres, an HSRP booking link and a map of EV charging stations. Complaints go through "e-Abhijoga" (janasunani.odisha.gov.in). Its notices also cover fitting HSRP on older vehicles registered before 1 April 2019, online applications for an International Driving Permit, and applying for the EV subsidy. Helpline numbers are in PDFs on the site that did not open for us, so we do not give a number here.`,
      ],
      steps: [
        [`New vehicle registration`, `The dealer registers a new vehicle on Vahan. If you are buying an electric vehicle, also look at the EV subsidy application link on the department site, and take the application number from the dealer so you can track it on Vahan yourself.`],
        [`Ownership transfer`, `Choose "Transfer of Ownership" on Vahan, get Forms 29 and 30 signed by both parties and pay online. The application runs from the office where the vehicle is registered — in Bhubaneswar, check whether it is OD-02 or OD-33. Our guide "Vehicle ownership transfer" has the full process.`],
        [`Address change on the RC`, `When you move, say from Cuttack to Bhubaneswar, use "Change of Address" on Vahan with proof of the new address. The number stays the same.`],
        [`Duplicate RC and HSRP`, `If the RC is lost, apply for "Duplicate RC" on Vahan with a police report. If an older vehicle has no HSRP yet, book it only through the link on the department site and keep the booking receipt.`],
        [`NOC and licence`, `To move to another state, take an NOC on Vahan after clearing tax and challans. For a licence, choose "Odisha" on Sarathi; before the test you can try the online LL mock test on the department site.`],
      ],
      docs: [`Aadhaar card`, `Address proof`, `Original RC`, `Insurance copy`, `PUC certificate`, `Forms 29 and 30 (transfer) / Form 28 (NOC)`, `Bank NOC (if there was a loan)`],
      mistakes: [
        `Going to the wrong office in Bhubaneswar, Rourkela or Talcher. One district can have two codes, so go by the office written on the RC.`,
        `Paying for HSRP on unknown websites. Use only the booking link on the department site.`,
        `Buying a used vehicle without checking challans on echallan.parivahan.gov.in and the loan status on Vahan.`,
        `Leaving an old mobile number in Vahan. The department site also has a mobile-number update form.`,
      ],
      faq: [
        [`How many RTO codes does Odisha have?`, `Our list has 35 codes, OD-01 to OD-35. Some districts — Khurda, Sundargarh, Ganjam, Jajpur and Angul — have two offices each.`],
        [`What is Bhubaneswar's RTO code?`, `Bhubaneswar has two: OD-02 and OD-33 (Bhubaneswar-II), both in Khurda district.`],
        [`What is Rourkela's code?`, `Rourkela is OD-14. The Sundargarh office in the same district is OD-16.`],
        [`Where can I file a complaint in Odisha?`, `The transport department site links to "e-Abhijoga" (janasunani.odisha.gov.in) for grievances.`],
      ],
      links: [[`https://odishatransport.gov.in/`, `Motor Vehicle Department, Odisha`], VAHAN_EN, SARATHI_EN, CHALLAN_EN],
    },
  },

  JH: {
    checked: '2026-12-29',
    hi: {
      h: `झारखंड में गाड़ी के काम: रजिस्ट्रेशन, ट्रांसफ़र, लाइसेंस`,
      paras: [
        `हमारी सूची में झारखंड के 24 RTO कोड हैं, JH-01 से JH-24 तक — यानी हर ज़िले का एक कोड। सबसे जाने-पहचाने कोड हैं रांची JH-01, जमशेदपुर (पूर्वी सिंहभूम) JH-05, बोकारो JH-09 और धनबाद JH-10। बाक़ी में हज़ारीबाग JH-02, डालटनगंज (पलामू) JH-03, दुमका JH-04, चाईबासा (पश्चिमी सिंहभूम) JH-06, गिरिडीह JH-11, देवघर JH-15 और साहिबगंज JH-18 हैं।`,
        `बाद में बने ज़िलों को आख़िर के नंबर मिले हैं: जामताड़ा JH-21, सरायकेला-खरसावां JH-22, खूंटी JH-23 और रामगढ़ JH-24। इसलिए इन ज़िलों की कुछ पुरानी गाड़ियों पर अब भी उस ज़िले का कोड दिख सकता है जिससे ये ज़िले अलग हुए थे। इससे गाड़ी के काग़ज़ में कोई गड़बड़ी नहीं होती, बस रिकॉर्ड पुराने दफ़्तर में रह सकता है।`,
        `राज्य में यह काम परिवहन विभाग, झारखंड सरकार देखता है (transport.jharkhand.gov.in)। 29 दिसंबर 2026 को इस साइट पर ई-चालान भरने, मोटर वाहन टैक्स भरने और उसकी स्थिति देखने, Vahan और Sarathi सेवाओं, गाड़ी और गाड़ी के NOC की खोज, फ़ैंसी नंबर बुकिंग और ऑनलाइन चेकपोस्ट के लिंक दिखे। कमर्शियल गाड़ियों के लिए अलग स्टेट परमिट पोर्टल (spermit.jharkhand.gov.in) है, फ़िटनेस जाँच का अपॉइंटमेंट ऑनलाइन लेने की सूचना है, और डीलर के यहाँ HSRP लगाने व पुरानी गाड़ियों पर HSRP से जुड़े दस्तावेज़ भी साइट पर हैं। ई-चालान के भुगतान में दिक़्क़त के लिए साइट पर अलग संपर्क दिया गया है; हमें कोई टोल-फ़्री हेल्पलाइन नहीं दिखी।`,
      ],
      steps: [
        [`नई गाड़ी का रजिस्ट्रेशन`, `नई गाड़ी का रजिस्ट्रेशन और HSRP दोनों डीलर के यहाँ से होते हैं। डिलीवरी से पहले डीलर से आवेदन नंबर ले लें और Vahan पर देख लें कि टैक्स जमा हो गया है।`],
        [`ओनरशिप ट्रांसफ़र`, `Vahan पर "Transfer of Ownership" चुनें, फ़ॉर्म 29-30 पर दोनों के दस्तख़त लें और फ़ीस ऑनलाइन भरें। पुरानी गाड़ी किसी डीलर से ले रहे हैं तो पूछ लें कि उसके पास पुरानी गाड़ियों के डीलर का प्रमाण पत्र (Dealer Authorisation Certificate) है या नहीं — विभाग की साइट पर इसकी प्रक्रिया दी है। पूरा तरीका हमारी गाइड "गाड़ी का ओनरशिप ट्रांसफ़र" में है।`],
        [`RC में पता बदलना`, `धनबाद से रांची जैसा ज़िला बदलने पर Vahan पर "Change of Address" करें। नंबर वही रहता है, रिकॉर्ड नए पते वाले ज़िले में चला जाता है।`],
        [`डुप्लीकेट RC और NOC`, `RC खोने पर पुलिस रिपोर्ट के साथ Vahan पर "Duplicate RC" का आवेदन करें। दूसरे राज्य जाने पर Vahan से NOC लें; विभाग की साइट पर "Vehicle NOC Search" से NOC की स्थिति देखी जा सकती है।`],
        [`टैक्स, फ़िटनेस और लाइसेंस`, `कमर्शियल गाड़ी का टैक्स और फ़िटनेस अपॉइंटमेंट विभाग की साइट के लिंक से ऑनलाइन होता है। लाइसेंस के लिए Sarathi पर "Jharkhand" चुनें।`],
      ],
      docs: [`आधार कार्ड`, `पते का प्रमाण`, `मूल RC`, `बीमा की कॉपी`, `PUC प्रमाण पत्र`, `फ़ॉर्म 29 और 30 (ट्रांसफ़र के लिए)`, `बैंक का NOC या फ़ॉर्म 35 (अगर लोन था)`],
      mistakes: [
        `पुरानी गाड़ी ख़रीदते समय पेंडिंग चालान और बकाया टैक्स न देखना। झारखंड की साइट पर "Know your MV Tax" और ई-चालान दोनों के लिंक हैं।`,
        `रामगढ़, खूंटी या जामताड़ा की पुरानी गाड़ी के लिए नए ज़िले के दफ़्तर में जाना, जबकि रिकॉर्ड अभी पुराने ज़िले में है। RC पर लिखा दफ़्तर देखें।`,
        `कमर्शियल गाड़ी में फ़िटनेस के लिए Vahan में पुराना मोबाइल नंबर रहना — विभाग ने अपॉइंटमेंट के लिए मोबाइल नंबर अपडेट करने को कहा है।`,
        `बेचने के बाद ट्रांसफ़र टालना — RC में नाम बदलने तक चालान पुराने मालिक के नाम आते रहते हैं।`,
      ],
      faq: [
        [`झारखंड में RTO के कितने कोड हैं?`, `हमारी सूची में JH-01 से JH-24 तक 24 कोड हैं, हर ज़िले का एक।`],
        [`जमशेदपुर का RTO कोड क्या है?`, `जमशेदपुर (पूर्वी सिंहभूम) का कोड JH-05 है। पास के सरायकेला-खरसावां का JH-22 है।`],
        [`धनबाद और बोकारो के कोड क्या हैं?`, `धनबाद JH-10 और बोकारो JH-09 है।`],
        [`झारखंड में गाड़ी का टैक्स ऑनलाइन कहाँ भरें?`, `परिवहन विभाग की साइट transport.jharkhand.gov.in पर "Pay MV Tax" और "Know your MV Tax" के लिंक हैं। टैक्स की दर वहीं देखें, क्योंकि यह बदलती रहती है।`],
      ],
      links: [[`https://transport.jharkhand.gov.in/`, `परिवहन विभाग, झारखंड`], VAHAN_HI, SARATHI_HI, CHALLAN_HI],
    },
    en: {
      h: `Vehicle work in Jharkhand: registration, transfer, licence`,
      paras: [
        `Our list has 24 RTO codes for Jharkhand, JH-01 to JH-24 — one per district. The best-known are Ranchi JH-01, Jamshedpur (East Singhbhum) JH-05, Bokaro JH-09 and Dhanbad JH-10. Others include Hazaribagh JH-02, Daltonganj (Palamu) JH-03, Dumka JH-04, Chaibasa (West Singhbhum) JH-06, Giridih JH-11, Deoghar JH-15 and Sahibganj JH-18.`,
        `Districts formed later got the last numbers: Jamtara JH-21, Seraikela Kharsawan JH-22, Khunti JH-23 and Ramgarh JH-24. So some older vehicles from these districts can still carry the code of the district they were carved out of. That does not make the papers wrong; the record may simply still sit with the old office.`,
        `The work is handled by the Transport Department, Government of Jharkhand (transport.jharkhand.gov.in). On 29 December 2026 the site had links for paying e-challans, paying motor vehicle tax and checking its status, Vahan and Sarathi services, vehicle and vehicle-NOC search, fancy number booking and online checkpost services. Commercial vehicles have a separate state permit portal (spermit.jharkhand.gov.in), there is a notice about booking fitness appointments online, and the site carries documents on fitting HSRP at the dealer and on older vehicles. It lists a separate contact for e-challan payment problems; we did not see a toll-free helpline.`,
      ],
      steps: [
        [`New vehicle registration`, `For a new vehicle, both registration and HSRP are done through the dealer. Before delivery, take the application number and check on Vahan that the tax has been paid.`],
        [`Ownership transfer`, `Choose "Transfer of Ownership" on Vahan, get Forms 29 and 30 signed by both parties and pay online. If you are buying a used vehicle from a dealer, ask whether the dealer holds a Dealer Authorisation Certificate for pre-owned vehicles — the department site explains that process. Our guide "Vehicle ownership transfer" has the full steps.`],
        [`Address change on the RC`, `When you move district, say from Dhanbad to Ranchi, use "Change of Address" on Vahan. The number stays the same; the record moves to the district of the new address.`],
        [`Duplicate RC and NOC`, `If the RC is lost, apply for "Duplicate RC" on Vahan with a police report. To move to another state, take an NOC on Vahan; the department site's "Vehicle NOC Search" shows its status.`],
        [`Tax, fitness and licence`, `Tax and fitness appointments for commercial vehicles are done online through the department site's links. For a licence, choose "Jharkhand" on Sarathi.`],
      ],
      docs: [`Aadhaar card`, `Address proof`, `Original RC`, `Insurance copy`, `PUC certificate`, `Forms 29 and 30 (for transfer)`, `Bank NOC or Form 35 (if there was a loan)`],
      mistakes: [
        `Buying a used vehicle without checking pending challans and unpaid tax. The Jharkhand site links to both "Know your MV Tax" and e-challan.`,
        `Going to the new district's office for an older Ramgarh, Khunti or Jamtara vehicle whose record is still with the parent district. Check the office on the RC.`,
        `Keeping an old mobile number in Vahan for a commercial vehicle — the department has asked owners to update mobile numbers for fitness appointments.`,
        `Putting off the transfer after a sale — challans keep coming in the old owner's name until the RC changes.`,
      ],
      faq: [
        [`How many RTO codes does Jharkhand have?`, `Our list has 24 codes, JH-01 to JH-24, one for each district.`],
        [`What is Jamshedpur's RTO code?`, `Jamshedpur (East Singhbhum) is JH-05. Neighbouring Seraikela Kharsawan is JH-22.`],
        [`What are the codes for Dhanbad and Bokaro?`, `Dhanbad is JH-10 and Bokaro is JH-09.`],
        [`Where do I pay vehicle tax online in Jharkhand?`, `The transport department site, transport.jharkhand.gov.in, has "Pay MV Tax" and "Know your MV Tax" links. Check the rate there, since it changes.`],
      ],
      links: [[`https://transport.jharkhand.gov.in/`, `Transport Department, Jharkhand`], VAHAN_EN, SARATHI_EN, CHALLAN_EN],
    },
  },

  AS: {
    checked: '2026-12-29',
    hi: {
      h: `असम में गाड़ी के काम: रजिस्ट्रेशन, ट्रांसफ़र, लाइसेंस`,
      paras: [
        `हमारी सूची में असम के 33 RTO कोड हैं, AS-01 से AS-34 तक; AS-28 सूची में नहीं है। ज़्यादातर कोड ज़िलों के हैं: गुवाहाटी AS-01, नगांव AS-02, जोरहाट AS-03, डिब्रूगढ़ AS-06, सिलचर (कछार) AS-11, तेज़पुर (सोनितपुर) AS-12 और तिनसुकिया AS-23। कामरूप ज़िले के दो कोड दर्ज हैं: गुवाहाटी का AS-01 और कामरूप का AS-25। बाद में बने ज़िलों को आख़िरी नंबर मिले हैं: माजुली AS-29, होजाई AS-31, बिश्वनाथ चारियाली AS-32, चराइदेव AS-33 और हटसिंगीमारी (दक्षिण सालमारा-मनकाचर) AS-34।`,
        `दो कोड किसी ज़िले के नहीं हैं: AS-20 पूरे राज्य में असम राज्य परिवहन निगम (ASTC) की गाड़ियों के लिए है और AS-30 असम पुलिस के लिए। इसलिए AS-20 या AS-30 नंबर वाली गाड़ी आम लोगों की निजी गाड़ी नहीं होती।`,
        `असम में यह काम परिवहन विभाग के तहत परिवहन आयुक्त (Commissioner of Transport) का दफ़्तर देखता है, और ज़िलों में ज़िला परिवहन अधिकारी (DTO) के दफ़्तर हैं। 29 दिसंबर 2026 को comtransport.assam.gov.in पर गाड़ी रजिस्ट्रेशन, लर्नर लाइसेंस, ड्राइविंग लाइसेंस जारी/नवीकरण, परमिट और टैक्स ढाँचे के पन्ने और DTOs की संपर्क सूची दिखी। विभाग की मुख्य साइट transport.assam.gov.in से parivahan.gov.in और असम लोक सेवा अधिकार (RTPS) पोर्टल rtps.assam.gov.in के लिंक मिलते हैं। साइट पर बिना भरे चालानों और टैक्स/फ़िटनेस में पिछड़ी गाड़ियों के लिए वन-टाइम सेटलमेंट से जुड़ी सूचनाएँ भी थीं। HSRP या कोई हेल्पलाइन नंबर हमें इन पन्नों पर नहीं दिखा।`,
      ],
      steps: [
        [`नई गाड़ी का रजिस्ट्रेशन`, `नई गाड़ी का रजिस्ट्रेशन डीलर Vahan पर करता है, और गाड़ी आपके पते वाले DTO दफ़्तर के कोड पर रजिस्टर होती है। डीलर से आवेदन नंबर ले लें ताकि Vahan पर स्थिति देख सकें।`],
        [`ओनरशिप ट्रांसफ़र`, `Vahan पर "Transfer of Ownership" चुनें, फ़ॉर्म 29-30 भरें और फ़ीस ऑनलाइन दें। ज़रूरत हो तो कागज़ उस DTO दफ़्तर में दिखाएँ जहाँ गाड़ी रजिस्टर है। पूरा तरीका हमारी गाइड "गाड़ी का ओनरशिप ट्रांसफ़र" में है।`],
        [`RC में पता बदलना`, `डिब्रूगढ़ से गुवाहाटी जैसी जगह बदलने पर Vahan पर "Change of Address" करें। नंबर वही रहता है, रिकॉर्ड नए DTO दफ़्तर में चला जाता है।`],
        [`डुप्लीकेट RC और NOC`, `RC खोने पर पुलिस रिपोर्ट के साथ Vahan पर "Duplicate RC" का आवेदन करें। राज्य से बाहर जाने पर Vahan से NOC लें — पहले बकाया चालान और टैक्स भरें, क्योंकि असम विभाग ने बिना भरे चालानों पर सूचना जारी की है।`],
        [`ड्राइविंग लाइसेंस`, `लर्नर और पक्के लाइसेंस के लिए Sarathi पर "Assam" चुनें। परिवहन आयुक्त की साइट पर लाइसेंस जारी और नवीकरण की जानकारी के पन्ने भी हैं।`],
      ],
      docs: [`आधार कार्ड`, `पते का प्रमाण`, `मूल RC`, `बीमा की कॉपी`, `PUC प्रमाण पत्र`, `फ़ॉर्म 29 और 30 (ट्रांसफ़र के लिए)`, `बैंक का NOC या फ़ॉर्म 35 (अगर लोन था)`],
      mistakes: [
        `AS-20 या AS-30 नंबर वाली गाड़ी को आम निजी गाड़ी समझ लेना — ये ASTC और असम पुलिस की सीरीज़ हैं।`,
        `पुरानी गाड़ी लेते समय बकाया टैक्स, फ़िटनेस और चालान न देखना। Vahan और echallan.parivahan.gov.in पर नंबर डालकर पहले जाँच लें।`,
        `नए ज़िलों (जैसे माजुली, होजाई, बिश्वनाथ) की पुरानी गाड़ी के लिए यह मान लेना कि रिकॉर्ड नए दफ़्तर में है। RC पर लिखा दफ़्तर देखें।`,
        `बेचने के बाद ट्रांसफ़र टालना — RC में नाम बदलने तक ज़िम्मेदारी पुराने मालिक की रहती है।`,
      ],
      faq: [
        [`असम में RTO के कितने कोड हैं?`, `हमारी सूची में AS-01 से AS-34 के बीच 33 कोड हैं; AS-28 सूची में नहीं है।`],
        [`गुवाहाटी का RTO कोड क्या है?`, `गुवाहाटी का कोड AS-01 है। कामरूप का अलग कोड AS-25 भी सूची में है।`],
        [`AS-20 किसका कोड है?`, `AS-20 पूरे असम में असम राज्य परिवहन निगम (ASTC) की गाड़ियों के लिए है, और AS-30 असम पुलिस के लिए।`],
        [`असम में DTO दफ़्तर का नंबर कहाँ मिलेगा?`, `परिवहन आयुक्त की साइट comtransport.assam.gov.in पर "DTOs Name and Contact Number" नाम की सूची है। हम यहाँ नंबर नहीं दे रहे क्योंकि वे बदलते रहते हैं।`],
      ],
      links: [[`https://comtransport.assam.gov.in/`, `परिवहन आयुक्त, असम`], [`https://transport.assam.gov.in/`, `परिवहन विभाग, असम`], [`https://rtps.assam.gov.in/`, `RTPS असम (लोक सेवा अधिकार पोर्टल)`], VAHAN_HI, SARATHI_HI, CHALLAN_HI],
    },
    en: {
      h: `Vehicle work in Assam: registration, transfer, licence`,
      paras: [
        `Our list has 33 RTO codes for Assam, between AS-01 and AS-34; AS-28 is not in the list. Most codes belong to districts: Guwahati AS-01, Nagaon AS-02, Jorhat AS-03, Dibrugarh AS-06, Silchar (Cachar) AS-11, Tezpur (Sonitpur) AS-12 and Tinsukia AS-23. Kamrup district has two codes in the list: Guwahati's AS-01 and Kamrup's AS-25. Districts formed later got the last numbers: Majuli AS-29, Hojai AS-31, Biswanath Chariali AS-32, Charaideo AS-33 and Hatsingimari (South Salmara-Mankachar) AS-34.`,
        `Two codes are not district codes: AS-20 is used across the state for Assam State Transport Corporation (ASTC) vehicles, and AS-30 for Assam Police. So a vehicle with AS-20 or AS-30 is not an ordinary private vehicle.`,
        `In Assam the work is run by the office of the Commissioner of Transport under the Transport Department, with District Transport Officer (DTO) offices in the districts. On 29 December 2026, comtransport.assam.gov.in had pages on vehicle registration, learner's licence, driving licence issue and renewal, permits and the tax structure, plus a contact list of DTOs. The department's main site, transport.assam.gov.in, links to parivahan.gov.in and to the Assam Right to Public Services (RTPS) portal, rtps.assam.gov.in. It also carried notices about unpaid challans and a one-time settlement for vehicles behind on tax or fitness. We did not see HSRP information or a helpline number on these pages.`,
      ],
      steps: [
        [`New vehicle registration`, `The dealer registers a new vehicle on Vahan, under the code of the DTO office covering your address. Take the application number from the dealer so you can track it on Vahan.`],
        [`Ownership transfer`, `Choose "Transfer of Ownership" on Vahan, fill Forms 29 and 30 and pay online. If asked, show the papers at the DTO office where the vehicle is registered. Our guide "Vehicle ownership transfer" has the full process.`],
        [`Address change on the RC`, `When you move, say from Dibrugarh to Guwahati, use "Change of Address" on Vahan. The number stays the same; the record moves to the new DTO office.`],
        [`Duplicate RC and NOC`, `If the RC is lost, apply for "Duplicate RC" on Vahan with a police report. To leave the state, take an NOC on Vahan — clear pending challans and tax first, as the Assam department has issued a notice on unpaid challans.`],
        [`Driving licence`, `For learner's and permanent licences, choose "Assam" on Sarathi. The Commissioner of Transport's site also has pages on licence issue and renewal.`],
      ],
      docs: [`Aadhaar card`, `Address proof`, `Original RC`, `Insurance copy`, `PUC certificate`, `Forms 29 and 30 (for transfer)`, `Bank NOC or Form 35 (if there was a loan)`],
      mistakes: [
        `Treating an AS-20 or AS-30 vehicle as an ordinary private one — these are the ASTC and Assam Police series.`,
        `Buying a used vehicle without checking unpaid tax, fitness and challans. Enter the number on Vahan and echallan.parivahan.gov.in first.`,
        `Assuming an older vehicle from a newer district (such as Majuli, Hojai or Biswanath) is recorded at the new office. Check the office on the RC.`,
        `Putting off the transfer after a sale — the old owner stays liable until the RC shows the new name.`,
      ],
      faq: [
        [`How many RTO codes does Assam have?`, `Our list has 33 codes between AS-01 and AS-34; AS-28 is not in the list.`],
        [`What is Guwahati's RTO code?`, `Guwahati is AS-01. The list also has a separate Kamrup code, AS-25.`],
        [`Whose code is AS-20?`, `AS-20 is for Assam State Transport Corporation (ASTC) vehicles across the state, and AS-30 is for Assam Police.`],
        [`Where can I find a DTO office's number in Assam?`, `The Commissioner of Transport's site, comtransport.assam.gov.in, has a "DTOs Name and Contact Number" list. We do not copy numbers here because they change.`],
      ],
      links: [[`https://comtransport.assam.gov.in/`, `Commissioner of Transport, Assam`], [`https://transport.assam.gov.in/`, `Transport Department, Assam`], [`https://rtps.assam.gov.in/`, `RTPS Assam (Right to Public Services portal)`], VAHAN_EN, SARATHI_EN, CHALLAN_EN],
    },
  },

  SK: {
    checked: '2026-12-29',
    hi: {
      h: `सिक्किम में गाड़ी के काम: रजिस्ट्रेशन, ट्रांसफ़र, लाइसेंस`,
      paras: [
        `हमारी सूची में सिक्किम के 8 RTO कोड हैं, SK-01 से SK-08 तक: गंगटोक SK-01, ग्यालशिंग SK-02, मंगन SK-03, जोरेथांग SK-04, नामची SK-05, सोरेंग SK-06, पाकयोंग SK-07 और सिंगताम SK-08। जोरेथांग और नामची दोनों नामची ज़िले में हैं, इसलिए उस ज़िले की गाड़ियों पर दो कोड दिखते हैं।`,
        `राज्य में यह काम परिवहन विभाग, सिक्किम सरकार देखता है। 29 दिसंबर 2026 को sikkim.gov.in पर विभाग के पन्ने पर ड्राइविंग लाइसेंस, गाड़ी रजिस्ट्रेशन और जुर्माने के हिस्से दिखे, साथ में राज्य की ई-सेवाओं का पोर्टल (sso.sikkim.gov.in) और "Vehicle Pass" पोर्टल (vehiclepass.sikkim.gov.in) का लिंक था। विभाग का दफ़्तर का नंबर वहाँ 03592 202773 लिखा था; कोई अलग हेल्पलाइन नहीं दिखी।`,
        `विभाग की बस सेवा सिक्किम नेशनलाइज़्ड ट्रांसपोर्ट (SNT) के नाम से चलती है, जिसकी साइट sntd.in पर बस समय-सारणी और ऑनलाइन टिकट बुकिंग है। गाड़ी के RC और लाइसेंस के ऑनलाइन काम राष्ट्रीय Vahan और Sarathi पोर्टल से होते हैं।`,
      ],
      steps: [
        [`नई गाड़ी का रजिस्ट्रेशन`, `डीलर Vahan पर रजिस्ट्रेशन करता है और गाड़ी आपके पते वाले दफ़्तर के कोड पर रजिस्टर होती है। डीलर से आवेदन नंबर ले लें।`],
        [`ओनरशिप ट्रांसफ़र`, `Vahan पर "Transfer of Ownership" चुनें, फ़ॉर्म 29-30 भरें और फ़ीस ऑनलाइन दें। ज़रूरत हो तो कागज़ उस दफ़्तर में दिखाएँ जहाँ गाड़ी रजिस्टर है। पूरा तरीका हमारी गाइड "गाड़ी का ओनरशिप ट्रांसफ़र" में है।`],
        [`पता बदलना और डुप्लीकेट RC`, `घर बदलने पर Vahan पर "Change of Address" करें। RC खोने पर पुलिस रिपोर्ट के साथ "Duplicate RC" का आवेदन करें।`],
        [`NOC और लाइसेंस`, `गाड़ी दूसरे राज्य ले जानी हो तो Vahan से NOC लें। लाइसेंस के लिए Sarathi पर "Sikkim" चुनें।`],
      ],
      docs: [`आधार कार्ड`, `पते का प्रमाण`, `मूल RC`, `बीमा की कॉपी`, `PUC प्रमाण पत्र`, `फ़ॉर्म 29 और 30 (ट्रांसफ़र के लिए)`],
      mistakes: [
        `नामची ज़िले में गाड़ी का काम ग़लत दफ़्तर में ले जाना — RC पर देखें कि गाड़ी जोरेथांग (SK-04) की है या नामची (SK-05) की।`,
        `पुरानी गाड़ी लेने से पहले Vahan पर लोन और echallan.parivahan.gov.in पर चालान न देखना।`,
        `बेचने के बाद ट्रांसफ़र टालना — RC में नाम बदलने तक ज़िम्मेदारी पुराने मालिक की रहती है।`,
        `Vahan में पुराना मोबाइल नंबर रहना, जिससे OTP नहीं आता।`,
      ],
      faq: [
        [`सिक्किम में RTO के कितने कोड हैं?`, `हमारी सूची में SK-01 से SK-08 तक 8 कोड हैं। गंगटोक का कोड SK-01 है।`],
        [`पाकयोंग और सोरेंग के कोड क्या हैं?`, `पाकयोंग SK-07 और सोरेंग SK-06 है।`],
        [`सिक्किम परिवहन विभाग का नंबर क्या है?`, `sikkim.gov.in पर विभाग के पन्ने पर 03592 202773 लिखा था (29 दिसंबर 2026 को देखा)। कॉल से पहले वहीं एक बार जाँच लें।`],
      ],
      links: [[`https://sikkim.gov.in/departments/transport-department`, `परिवहन विभाग, सिक्किम`], [`https://sntd.in/`, `सिक्किम नेशनलाइज़्ड ट्रांसपोर्ट (बस सेवा)`], VAHAN_HI, SARATHI_HI, CHALLAN_HI],
    },
    en: {
      h: `Vehicle work in Sikkim: registration, transfer, licence`,
      paras: [
        `Our list has 8 RTO codes for Sikkim, SK-01 to SK-08: Gangtok SK-01, Gyalshing SK-02, Mangan SK-03, Jorethang SK-04, Namchi SK-05, Soreng SK-06, Pakyong SK-07 and Singtam SK-08. Jorethang and Namchi are both in Namchi district, so vehicles from that district carry one of two codes.`,
        `The work is handled by the Transport Department, Government of Sikkim. On 29 December 2026 the department's page on sikkim.gov.in had sections on driving licences, vehicle registration and penalties, with links to the state e-services portal (sso.sikkim.gov.in) and a "Vehicle Pass" portal (vehiclepass.sikkim.gov.in). It listed the department's office number as 03592 202773; we did not see a separate helpline.`,
        `The department's bus service runs as Sikkim Nationalised Transport (SNT); its site, sntd.in, has bus timetables and online ticket booking. Online RC and licence work goes through the national Vahan and Sarathi portals.`,
      ],
      steps: [
        [`New vehicle registration`, `The dealer registers the vehicle on Vahan under the code of the office covering your address. Take the application number from the dealer.`],
        [`Ownership transfer`, `Choose "Transfer of Ownership" on Vahan, fill Forms 29 and 30 and pay online. If asked, show the papers at the office where the vehicle is registered. Our guide "Vehicle ownership transfer" has the full process.`],
        [`Address change and duplicate RC`, `After moving, use "Change of Address" on Vahan. If the RC is lost, apply for "Duplicate RC" with a police report.`],
        [`NOC and licence`, `To take the vehicle to another state, get an NOC on Vahan. For a licence, choose "Sikkim" on Sarathi.`],
      ],
      docs: [`Aadhaar card`, `Address proof`, `Original RC`, `Insurance copy`, `PUC certificate`, `Forms 29 and 30 (for transfer)`],
      mistakes: [
        `Going to the wrong office in Namchi district — check on the RC whether the vehicle is Jorethang (SK-04) or Namchi (SK-05).`,
        `Buying a used vehicle without checking the loan on Vahan and challans on echallan.parivahan.gov.in.`,
        `Putting off the transfer after a sale — the old owner stays liable until the RC shows the new name.`,
        `Leaving an old mobile number in Vahan so the OTP never arrives.`,
      ],
      faq: [
        [`How many RTO codes does Sikkim have?`, `Our list has 8 codes, SK-01 to SK-08. Gangtok is SK-01.`],
        [`What are the codes for Pakyong and Soreng?`, `Pakyong is SK-07 and Soreng is SK-06.`],
        [`What is the Sikkim transport department's number?`, `The department's page on sikkim.gov.in listed 03592 202773 (seen on 29 December 2026). Check there again before calling.`],
      ],
      links: [[`https://sikkim.gov.in/departments/transport-department`, `Transport Department, Sikkim`], [`https://sntd.in/`, `Sikkim Nationalised Transport (bus service)`], VAHAN_EN, SARATHI_EN, CHALLAN_EN],
    },
  },

  TR: {
    checked: '2026-12-29',
    hi: {
      h: `त्रिपुरा में गाड़ी के काम: रजिस्ट्रेशन, ट्रांसफ़र, लाइसेंस`,
      paras: [
        `हमारी सूची में त्रिपुरा के 8 RTO कोड हैं, TR-01 से TR-08 तक, हर ज़िले का एक: अगरतला (पश्चिम त्रिपुरा) TR-01, कैलाशहर (ऊनाकोटी) TR-02, उदयपुर (गोमती) TR-03, अंबासा (धलाई) TR-04, धर्मनगर (उत्तर त्रिपुरा) TR-05, तेलियामुरा (खोवाई) TR-06, बिश्रामगंज (सिपाहीजला) TR-07 और शांतिरबाज़ार (दक्षिण त्रिपुरा) TR-08। यहाँ दफ़्तर का नाम ज़िले के मुख्यालय वाले शहर पर है, ज़िले के नाम पर नहीं।`,
        `राज्य में यह काम परिवहन विभाग, त्रिपुरा सरकार देखता है (transport.tripura.gov.in), और ज़िलों में DTO दफ़्तर हैं। 29 दिसंबर 2026 को साइट पर Vahan 4.0 (गाड़ी), Sarathi 4.0 (लाइसेंस), ई-चालान और Vahan PUCC के लिंक, PUC केंद्रों और HSRP केंद्रों की सूची, और गाड़ी स्क्रैपिंग नीति की सूचना दिखी। DTO दफ़्तरों की जानकारी "DTO Information" पन्ने पर है। हमें कोई हेल्पलाइन नंबर नहीं दिखा।`,
        `त्रिपुरा के काम के लिए सबसे ज़रूरी बात यही है कि लगभग सारे आवेदन Vahan और Sarathi पर होते हैं, और HSRP लगवाने के लिए विभाग की साइट पर दी गई केंद्रों की सूची देखनी चाहिए।`,
      ],
      steps: [
        [`नई गाड़ी का रजिस्ट्रेशन`, `डीलर Vahan 4.0 पर रजिस्ट्रेशन करता है और गाड़ी आपके ज़िले के कोड पर रजिस्टर होती है। डीलर से आवेदन नंबर ले लें।`],
        [`ओनरशिप ट्रांसफ़र`, `Vahan पर "Transfer of Ownership" चुनें, फ़ॉर्म 29-30 भरें, फ़ीस ऑनलाइन दें और ज़रूरत हो तो कागज़ अपने DTO दफ़्तर में दिखाएँ। पूरा तरीका हमारी गाइड "गाड़ी का ओनरशिप ट्रांसफ़र" में है।`],
        [`पता बदलना, डुप्लीकेट RC, HSRP`, `पता बदलने पर Vahan पर "Change of Address" करें; RC खोने पर पुलिस रिपोर्ट के साथ "Duplicate RC" लें। HSRP के लिए विभाग की साइट पर दी HSRP केंद्रों की सूची देखें।`],
        [`NOC और लाइसेंस`, `दूसरे राज्य जाने पर Vahan से NOC लें। लाइसेंस के लिए Sarathi पर "Tripura" चुनें।`],
      ],
      docs: [`आधार कार्ड`, `पते का प्रमाण`, `मूल RC`, `बीमा की कॉपी`, `PUC प्रमाण पत्र`, `फ़ॉर्म 29 और 30 (ट्रांसफ़र के लिए)`],
      mistakes: [
        `HSRP किसी अनजान जगह से लगवाना। विभाग की साइट पर HSRP केंद्रों की सूची दी है, उसी में से चुनें।`,
        `पुरानी गाड़ी लेने से पहले Vahan पर लोन और echallan.parivahan.gov.in पर चालान न देखना।`,
        `बेचने के बाद ट्रांसफ़र टालना — RC में नाम बदलने तक ज़िम्मेदारी पुराने मालिक की रहती है।`,
        `PUC ख़त्म होने देना। PUC केंद्रों की सूची भी विभाग की साइट पर है।`,
      ],
      faq: [
        [`त्रिपुरा में RTO के कितने कोड हैं?`, `हमारी सूची में TR-01 से TR-08 तक 8 कोड हैं, हर ज़िले का एक। अगरतला का कोड TR-01 है।`],
        [`TR-03 किस जगह का कोड है?`, `TR-03 उदयपुर (गोमती ज़िला) का कोड है।`],
        [`त्रिपुरा में HSRP कहाँ लगवाएँ?`, `परिवहन विभाग की साइट transport.tripura.gov.in पर HSRP केंद्रों की सूची (PDF) दी है।`],
      ],
      links: [[`https://transport.tripura.gov.in/`, `परिवहन विभाग, त्रिपुरा`], VAHAN_HI, SARATHI_HI, CHALLAN_HI],
    },
    en: {
      h: `Vehicle work in Tripura: registration, transfer, licence`,
      paras: [
        `Our list has 8 RTO codes for Tripura, TR-01 to TR-08, one per district: Agartala (West Tripura) TR-01, Kailasahar (Unakoti) TR-02, Udaipur (Gomati) TR-03, Ambassa (Dhalai) TR-04, Dharmanagar (North Tripura) TR-05, Teliamura (Khowai) TR-06, Bishramganj (Sipahijala) TR-07 and Santirbazar (South Tripura) TR-08. Offices are named after the district headquarters town, not the district.`,
        `The work is handled by the Transport Department, Government of Tripura (transport.tripura.gov.in), with DTO offices in the districts. On 29 December 2026 the site had links to Vahan 4.0 (vehicles), Sarathi 4.0 (licences), e-challan and Vahan PUCC, lists of PUC centres and HSRP centres, and a notice on the vehicle scrapping policy. Office details are on its "DTO Information" page. We did not see a helpline number.`,
        `The main thing to know in Tripura is that almost every application goes through Vahan and Sarathi, and for HSRP you should use the list of centres on the department site.`,
      ],
      steps: [
        [`New vehicle registration`, `The dealer registers the vehicle on Vahan 4.0 under your district's code. Take the application number from the dealer.`],
        [`Ownership transfer`, `Choose "Transfer of Ownership" on Vahan, fill Forms 29 and 30, pay online and show the papers at your DTO office if asked. Our guide "Vehicle ownership transfer" has the full process.`],
        [`Address change, duplicate RC, HSRP`, `After moving, use "Change of Address" on Vahan; if the RC is lost, apply for "Duplicate RC" with a police report. For HSRP, see the list of HSRP centres on the department site.`],
        [`NOC and licence`, `To move to another state, take an NOC on Vahan. For a licence, choose "Tripura" on Sarathi.`],
      ],
      docs: [`Aadhaar card`, `Address proof`, `Original RC`, `Insurance copy`, `PUC certificate`, `Forms 29 and 30 (for transfer)`],
      mistakes: [
        `Getting HSRP fitted at an unknown place. The department site lists HSRP centres; pick one from there.`,
        `Buying a used vehicle without checking the loan on Vahan and challans on echallan.parivahan.gov.in.`,
        `Putting off the transfer after a sale — the old owner stays liable until the RC shows the new name.`,
        `Letting the PUC lapse. The department site also lists PUC centres.`,
      ],
      faq: [
        [`How many RTO codes does Tripura have?`, `Our list has 8 codes, TR-01 to TR-08, one per district. Agartala is TR-01.`],
        [`Which place is TR-03?`, `TR-03 is Udaipur (Gomati district).`],
        [`Where do I get HSRP in Tripura?`, `The transport department site, transport.tripura.gov.in, has a list (PDF) of HSRP centres.`],
      ],
      links: [[`https://transport.tripura.gov.in/`, `Transport Department, Tripura`], VAHAN_EN, SARATHI_EN, CHALLAN_EN],
    },
  },
};
