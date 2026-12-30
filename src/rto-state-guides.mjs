/**
 * State guides for the RTO state hub pages (/rto/<state>/, hi + en), written 15 Dec 2026 by the NextGrade team.
 * Code facts come from src/rto-data.mjs. State-specific facts were checked on the official sites named in the text
 * on 15 Dec 2026 (state transport department home pages, parivahan.gov.in). No fees, tax rates or deadlines are given
 * because they change often; readers are sent to the official pages for them.
 * Shape: STATE_GUIDE[stateCode] = { checked, hi: {h, paras, steps, docs, mistakes, faq, links}, en: {...} }
 */

// Official national portals (all opened on 15 Dec 2026)
const VAHAN_HI = [`https://vahan.parivahan.gov.in/vahanservice/`, `Vahan — RC से जुड़ी ऑनलाइन सेवाएँ`];
const VAHAN_EN = [`https://vahan.parivahan.gov.in/vahanservice/`, `Vahan — online RC services`];
const PARIVAHAN_HI = [`https://parivahan.gov.in/`, `परिवहन सेवा (parivahan.gov.in)`];
const PARIVAHAN_EN = [`https://parivahan.gov.in/`, `Parivahan Sewa (parivahan.gov.in)`];
const CHALLAN_HI = [`https://echallan.parivahan.gov.in/`, `ई-चालान देखें और भरें`];
const CHALLAN_EN = [`https://echallan.parivahan.gov.in/`, `Check and pay e-challans`];

import { GUIDES_NORTH } from './rto-guides-north.mjs';
import { GUIDES_EAST } from './rto-guides-east.mjs';
import { GUIDES_NE } from './rto-guides-ne.mjs';
import { GUIDES_SOUTH } from './rto-guides-south.mjs';

const STATE_GUIDE_15DEC = {
  UP: {
    checked: '2026-12-15',
    hi: {
      h: `उत्तर प्रदेश में गाड़ी के काम: रजिस्ट्रेशन, ट्रांसफ़र, लाइसेंस`,
      paras: [
        `हमारी सूची में उत्तर प्रदेश के 75 RTO कोड हैं, जो UP-11 से शुरू होकर UP-96 तक जाते हैं। यूपी में लगभग हर ज़िले का अपना एक कोड है, और कोड इलाक़े के हिसाब से गुच्छों में बँटे हैं: 11 से 27 तक पश्चिमी यूपी (सहारनपुर, मेरठ UP-15, ग़ाज़ियाबाद UP-14, नोएडा UP-16, मुरादाबाद, बरेली), 30 से 47 तक अवध (लखनऊ UP-32, अयोध्या UP-42), 50 से 67 तक पूर्वांचल (गोरखपुर UP-53, वाराणसी UP-65), 70 से 79 तक प्रयागराज–कानपुर इलाक़ा (प्रयागराज UP-70, कानपुर नगर UP-78), 80 से 87 तक आगरा–अलीगढ़ (आगरा UP-80, मथुरा UP-85) और 90 से 96 तक बुंदेलखंड (झाँसी UP-93)। इसलिए नंबर का पहला अंक देखकर ही अंदाज़ा लग जाता है कि गाड़ी प्रदेश के किस हिस्से की है।`,
        `सूची में कुछ ख़ास सीरीज़ भी दर्ज हैं: मुरादाबाद (UP-21) में 21G सरकारी और 21N कमर्शियल गाड़ियों के लिए, और रामपुर (UP-22) में 22G सरकारी और 22T कमर्शियल गाड़ियों के लिए बताई गई है। प्रदेश में गाड़ी और लाइसेंस का काम परिवहन विभाग, उत्तर प्रदेश सरकार देखता है, जिसकी वेबसाइट uptransport.upsdc.gov.in है।`,
        `15 दिसंबर 2026 को हमने विभाग की वेबसाइट खोलकर देखा: वहाँ एक ही जगह पर डुप्लीकेट RC, ओनरशिप ट्रांसफ़र, RC में पता बदलना, NOC, हाइपोथिकेशन (लोन) जोड़ना-हटाना, फ़ैंसी नंबर बुकिंग, ई-चालान और ऑनलाइन HSRP बुकिंग के लिंक दिए हैं — ये लिंक आख़िर में Vahan और Sarathi पोर्टल पर ही ले जाते हैं। वेबसाइट पर 24x7 परिवहन हेल्पलाइन 1800 1800 151 लिखी है, और मॉडिफ़ाइड साइलेंसर या तेज़ आवाज़ की शिकायत के लिए टोल-फ़्री 149 बताया गया है। विभाग ने "UP Raksha" नाम का ऐप (बीटा) भी शुरू किया है, और कई सेवाएँ जनहित गारंटी अधिनियम के तहत तय समय में देने वाली सेवाओं में गिनी गई हैं।`,
      ],
      steps: [
        [`नई गाड़ी का रजिस्ट्रेशन`, `नई गाड़ी का रजिस्ट्रेशन आमतौर पर शोरूम (डीलर) ही Vahan पोर्टल पर करता है, यानी आपको RTO जाने की ज़रूरत नहीं पड़ती। डीलर को अपना आधार/पता प्रमाण और मोबाइल नंबर सही दें, क्योंकि RC इन्हीं के आधार पर बनती है। RC बनने के बाद उसे Vahan या mParivahan से डाउनलोड कर सकते हैं।`],
        [`पुरानी गाड़ी का ओनरशिप ट्रांसफ़र`, `खरीदार और बेचने वाला दोनों Vahan पर "Transfer of Ownership" चुनकर आवेदन करते हैं, फ़ॉर्म 29 और 30 भरते हैं और फ़ीस ऑनलाइन जमा करते हैं। आधार से जुड़ा मोबाइल हो तो कई ज़िलों में यह काम बिना दफ़्तर गए भी हो जाता है। पूरा तरीका हमारी गाइड "गाड़ी का ओनरशिप ट्रांसफ़र" में है।`],
        [`RC में पता बदलना`, `घर बदलने पर Vahan पर "Change of Address" सेवा चुनें और नए पते का प्रमाण अपलोड करें। अगर नया पता किसी दूसरे ज़िले में है, तो आवेदन नए पते वाले RTO के नाम से जाता है, पर गाड़ी का नंबर वही रहता है।`],
        [`डुप्लीकेट RC`, `RC खो जाए या ख़राब हो जाए तो पहले पुलिस में गुमशुदगी की रिपोर्ट (कई ज़िलों में ऑनलाइन) करवाएँ। फिर Vahan पर "Duplicate RC" चुनकर रिपोर्ट की कॉपी के साथ आवेदन करें।`],
        [`दूसरे राज्य के लिए NOC`, `अगर गाड़ी लेकर हमेशा के लिए दूसरे राज्य जा रहे हैं तो Vahan पर "NOC" सेवा से अपने यूपी वाले RTO से अनापत्ति प्रमाण पत्र लें। NOC से पहले सारे चालान और टैक्स साफ़ होने चाहिए, नहीं तो आवेदन रुक जाता है।`],
      ],
      docs: [`आधार कार्ड (मोबाइल नंबर जुड़ा हुआ)`, `पते का प्रमाण (बिजली बिल, किराया-नामा, पासपोर्ट आदि)`, `गाड़ी की मौजूदा RC`, `वैध बीमा (इंश्योरेंस) की कॉपी`, `वैध PUC प्रमाण पत्र`, `फ़ॉर्म 29 और 30 (ट्रांसफ़र के लिए)`, `बैंक का NOC या फ़ॉर्म 35, अगर गाड़ी पर लोन था`, `पैन कार्ड या फ़ॉर्म 60 (नई गाड़ी के लिए)`],
      mistakes: [
        `नोएडा, ग़ाज़ियाबाद जैसे शहरों में पुरानी गाड़ी लेते समय लोग चालान नहीं देखते। ख़रीदने से पहले echallan.parivahan.gov.in पर नंबर डालकर पेंडिंग चालान ज़रूर देखें।`,
        `RC पर लोन (हाइपोथिकेशन) चढ़ा हो तो ट्रांसफ़र नहीं होगा। बेचने वाले से बैंक का NOC लेकर पहले लोन हटवाएँ।`,
        `बेचने के बाद ट्रांसफ़र टालना — जब तक RC में नाम नहीं बदलता, चालान और दुर्घटना की ज़िम्मेदारी पुराने मालिक की ही मानी जाती है।`,
        `HSRP के लिए अनजान वेबसाइट पर पैसे भर देना। बुकिंग के लिए परिवहन विभाग की वेबसाइट पर दिया लिंक ही इस्तेमाल करें।`,
        `Vahan में पुराना मोबाइल नंबर रहना, जिससे OTP नहीं आता। पहले "Mobile Update" सेवा से नंबर ठीक करवा लें।`,
      ],
      faq: [
        [`यूपी में RTO के कितने कोड हैं?`, `हमारी सूची में उत्तर प्रदेश के 75 कोड हैं, UP-11 से UP-96 तक। ज़्यादातर ज़िलों का एक कोड है, जैसे लखनऊ UP-32, कानपुर नगर UP-78 और वाराणसी UP-65।`],
        [`UP-16 और UP-14 में क्या फ़र्क़ है?`, `UP-16 गौतम बुद्ध नगर (नोएडा) का कोड है और UP-14 ग़ाज़ियाबाद का। दोनों दिल्ली से सटे हैं, इसलिए लोग अक्सर इन्हें एक समझ लेते हैं।`],
        [`यूपी परिवहन विभाग की हेल्पलाइन क्या है?`, `विभाग की वेबसाइट पर 24x7 हेल्पलाइन 1800 1800 151 दी गई है (15 दिसंबर 2026 को देखी)। नंबर बदल सकता है, इसलिए कॉल से पहले uptransport.upsdc.gov.in पर एक बार देख लें।`],
        [`यूपी में HSRP नंबर प्लेट कैसे बुक करें?`, `परिवहन विभाग की वेबसाइट के ऊपर "Online HSRP Booking" का लिंक है। वहीं से बुक करें और गाड़ी का नंबर, चेसिस और इंजन नंबर के आख़िरी अंक तैयार रखें।`],
      ],
      links: [[`https://uptransport.upsdc.gov.in/`, `परिवहन विभाग, उत्तर प्रदेश`], VAHAN_HI, CHALLAN_HI],
    },
    en: {
      h: `Vehicle work in Uttar Pradesh: registration, transfer, licence`,
      paras: [
        `Our list has 75 RTO codes for Uttar Pradesh, running from UP-11 to UP-96. Almost every district has exactly one code, and the codes come in regional blocks: 11–27 for western UP (Saharanpur, Meerut UP-15, Ghaziabad UP-14, Noida UP-16, Moradabad, Bareilly), 30–47 for Awadh (Lucknow UP-32, Ayodhya UP-42), 50–67 for Purvanchal (Gorakhpur UP-53, Varanasi UP-65), 70–79 for the Prayagraj–Kanpur belt (Prayagraj UP-70, Kanpur Nagar UP-78), 80–87 for the Agra–Aligarh area (Agra UP-80, Mathura UP-85) and 90–96 for Bundelkhand (Jhansi UP-93). So the first digit alone tells you roughly which part of the state a car comes from.`,
        `The list also records a few special series: Moradabad (UP-21) uses 21G for government and 21N for commercial vehicles, and Rampur (UP-22) uses 22G for government and 22T for commercial vehicles. Vehicles and licences in the state are handled by the Transport Department, Government of Uttar Pradesh, at uptransport.upsdc.gov.in.`,
        `When we opened the department site on 15 December 2026, it gathered in one menu the links for duplicate RC, transfer of ownership, change of address, NOC, adding or removing a loan (hypothecation), fancy number booking, e-challan and online HSRP booking; these links lead to the national Vahan and Sarathi portals. The site lists a 24x7 transport helpline, 1800 1800 151, and a toll-free number, 149, for complaints about modified silencers and noise. The department has also launched a "UP Raksha" app (beta), and several services are covered by the state's Janhit Guarantee Act, which sets time limits for delivering them.`,
      ],
      steps: [
        [`New vehicle registration`, `For a new vehicle, the showroom (dealer) normally does the registration on Vahan, so you do not visit the RTO. Give the dealer your correct Aadhaar or address proof and mobile number, because the RC is built from them. Once issued, the RC can be downloaded from Vahan or mParivahan.`],
        [`Ownership transfer of a used vehicle`, `Seller and buyer apply on Vahan under "Transfer of Ownership", fill Forms 29 and 30 and pay the fee online. With an Aadhaar-linked mobile number, many districts let you finish this without visiting the office. Our guide "Vehicle ownership transfer" walks through it step by step.`],
        [`Address change on the RC`, `After moving house, choose "Change of Address" on Vahan and upload proof of the new address. If the new address is in another district, the application goes to that district's RTO, but your number stays the same.`],
        [`Duplicate RC`, `If the RC is lost or damaged, first file a lost-document report with the police (online in many districts). Then apply for "Duplicate RC" on Vahan with a copy of that report.`],
        [`NOC for another state`, `If you are moving to another state for good, apply on Vahan for an NOC from your UP RTO. All challans and taxes must be cleared first, or the application gets stuck.`],
      ],
      docs: [`Aadhaar card (with mobile number linked)`, `Address proof (electricity bill, rent agreement, passport etc.)`, `Current RC of the vehicle`, `Valid insurance copy`, `Valid PUC certificate`, `Forms 29 and 30 (for transfer)`, `Bank NOC or Form 35 if the vehicle had a loan`, `PAN card or Form 60 (for a new vehicle)`],
      mistakes: [
        `In cities like Noida and Ghaziabad, buyers of used cars often skip the challan check. Before paying, enter the number on echallan.parivahan.gov.in and look for pending challans.`,
        `If the RC still shows a loan (hypothecation), the transfer will not go through. Get the bank NOC from the seller and have the loan removed first.`,
        `Putting off the transfer after a sale: until the RC shows the new name, challans and accident liability still point to the old owner.`,
        `Paying for HSRP on unknown websites. Use the booking link given on the transport department site.`,
        `Leaving an old mobile number in Vahan, so the OTP never arrives. Fix it first with the "Mobile Update" service.`,
      ],
      faq: [
        [`How many RTO codes does UP have?`, `Our list has 75 codes for Uttar Pradesh, from UP-11 to UP-96. Most districts have one code, for example Lucknow UP-32, Kanpur Nagar UP-78 and Varanasi UP-65.`],
        [`What is the difference between UP-16 and UP-14?`, `UP-16 is Gautam Buddh Nagar (Noida) and UP-14 is Ghaziabad. Both border Delhi, so people often mix them up.`],
        [`What is the UP transport department helpline?`, `The department website lists a 24x7 helpline, 1800 1800 151 (seen on 15 December 2026). Numbers can change, so check uptransport.upsdc.gov.in before calling.`],
        [`How do I book an HSRP number plate in UP?`, `The transport department website has an "Online HSRP Booking" link at the top. Book from there and keep the vehicle number and the last digits of the chassis and engine numbers ready.`],
      ],
      links: [[`https://uptransport.upsdc.gov.in/`, `Transport Department, Uttar Pradesh`], VAHAN_EN, CHALLAN_EN],
    },
  },

  MP: {
    checked: '2026-12-15',
    hi: {
      h: `मध्य प्रदेश में गाड़ी के काम: रजिस्ट्रेशन, ट्रांसफ़र, लाइसेंस`,
      paras: [
        `हमारी सूची में मध्य प्रदेश के 57 RTO कोड हैं, MP-01 से MP-79 तक, लेकिन बीच के कई नंबर ख़ाली हैं। सबसे ख़ास बात शुरू के तीन कोड हैं: MP-01 राज्यपाल की गाड़ियों के लिए, MP-02 राज्य सरकार की गाड़ियों के लिए और MP-03 पुलिस की गाड़ियों के लिए — ये तीनों भोपाल से जारी होते हैं पर पूरे प्रदेश की ऐसी गाड़ियों पर लगते हैं। आम लोगों के लिए भोपाल का कोड MP-04 है।`,
        `बड़े शहरों के कोड याद रखने लायक़ हैं: इंदौर MP-09, ग्वालियर MP-07, जबलपुर MP-20, उज्जैन MP-13, सागर MP-15 और रीवा MP-17। बाद में बने ज़िलों को नए नंबर मिले हैं, जैसे सिंगरौली MP-66, निवाड़ी MP-71, मैहर MP-73, पांढुर्णा MP-74 और मऊगंज MP-79। इसलिए नए ज़िलों की गाड़ियों पर पुराने और नए, दोनों तरह के कोड दिख सकते हैं।`,
        `प्रदेश में यह काम मध्य प्रदेश परिवहन विभाग के पास है (आधिकारिक वेबसाइट transport.mp.gov.in; 15 दिसंबर 2026 को यह साइट हमारे नेटवर्क से नहीं खुली)। मध्य प्रदेश की एक अलग बात यह है कि लाइसेंस और गाड़ी की कई सेवाओं के लिए MPOnline का पोर्टल sarathi.mponline.gov.in चलता है, जिसका नाम ही "Sarathi & Vahan MPOnline" है। यानी आप चाहें तो सीधे राष्ट्रीय Vahan पोर्टल पर जाएँ, या MPOnline के कियोस्क/पोर्टल के ज़रिए आवेदन करवाएँ।`,
      ],
      steps: [
        [`नई गाड़ी का रजिस्ट्रेशन`, `एमपी में भी नई गाड़ी का रजिस्ट्रेशन डीलर Vahan पर करता है। गाड़ी की डिलीवरी से पहले डीलर से पूछ लें कि टैक्स और रजिस्ट्रेशन का पैसा जमा हो गया है और आवेदन नंबर क्या है, ताकि आप Vahan पर स्थिति देख सकें।`],
        [`ओनरशिप ट्रांसफ़र`, `Vahan या sarathi.mponline.gov.in से "Transfer of Ownership" का आवेदन भरें, फ़ॉर्म 29-30 पर दोनों पक्षों के दस्तख़त लें और फ़ीस ऑनलाइन दें। ज़रूरत हो तो अपॉइंटमेंट लेकर कागज़ RTO में दिखाने होते हैं। विस्तार से तरीका हमारी गाइड "गाड़ी का ओनरशिप ट्रांसफ़र" में है।`],
        [`RC में पता बदलना`, `इंदौर से भोपाल जैसे ज़िले बदलने पर भी नंबर नहीं बदलता, सिर्फ़ RC में पता बदलता है। Vahan पर "Change of Address" चुनें, नए पते का प्रमाण लगाएँ और जिस RTO में नया पता आता है उसे चुनें।`],
        [`डुप्लीकेट RC`, `RC खोने पर थाने में या ऑनलाइन गुमशुदगी दर्ज कराएँ, फिर Vahan पर "Duplicate RC" का आवेदन करें। आवेदन के साथ बीमा और PUC की कॉपी भी तैयार रखें।`],
        [`दूसरे राज्य के लिए NOC`, `गाड़ी दूसरे राज्य में रजिस्टर करानी हो तो पहले अपने एमपी RTO से Vahan पर NOC लें। अगर गाड़ी पर लोन है तो NOC के आवेदन में बैंक की सहमति भी लगती है।`],
      ],
      docs: [`आधार कार्ड`, `पते का प्रमाण`, `मूल RC`, `बीमा की कॉपी`, `PUC प्रमाण पत्र`, `फ़ॉर्म 29, 30 (ट्रांसफ़र) / फ़ॉर्म 28 (NOC)`, `बैंक का NOC (अगर लोन था)`, `पासपोर्ट साइज़ फ़ोटो और दस्तख़त`],
      mistakes: [
        `MP-02 या MP-03 वाली गाड़ी को निजी गाड़ी समझ लेना — ये सरकारी और पुलिस गाड़ियों की सीरीज़ हैं, नीलामी के बिना आम लोगों को नहीं मिलतीं।`,
        `पुरानी गाड़ी ख़रीदते समय Vahan पर लोन (हाइपोथिकेशन) और echallan पर चालान न देखना।`,
        `नए ज़िले (जैसे मैहर या पांढुर्णा) में आने के बाद पुराने ज़िले के RTO में आवेदन कर देना। आवेदन से पहले देखें कि आपका पता अब किस ऑफ़िस में आता है।`,
        `किसी एजेंट को मूल RC और भरा हुआ फ़ॉर्म देकर रसीद न लेना। आवेदन नंबर ख़ुद लेकर Vahan पर स्थिति देखते रहें।`,
      ],
      faq: [
        [`एमपी में RTO के कितने कोड हैं?`, `हमारी सूची में मध्य प्रदेश के 57 कोड हैं। MP-01 से MP-03 सरकारी, राज्यपाल और पुलिस गाड़ियों के लिए हैं, और आम गाड़ियों के कोड MP-04 (भोपाल) से शुरू होते हैं।`],
        [`इंदौर का RTO कोड क्या है?`, `इंदौर का कोड MP-09 है। ग्वालियर MP-07 और जबलपुर MP-20 है।`],
        [`एमपी में गाड़ी का नंबर ऑनलाइन कैसे चेक करें?`, `parivahan.gov.in पर "Know Your Vehicle Details" या mParivahan ऐप में पूरा नंबर डालें। मॉडल, रजिस्ट्रेशन की तारीख़, बीमा और फ़िटनेस की जानकारी दिख जाती है।`],
        [`sarathi.mponline.gov.in क्या है?`, `यह MPOnline का पोर्टल है जो मध्य प्रदेश परिवहन विभाग की लाइसेंस और गाड़ी से जुड़ी सेवाओं के आवेदन लेता है। इससे राष्ट्रीय Vahan/Sarathi पोर्टल का काम बंद नहीं होता, दोनों रास्ते खुले हैं।`],
      ],
      links: [[`https://sarathi.mponline.gov.in/`, `Sarathi & Vahan MPOnline (मध्य प्रदेश)`], VAHAN_HI, PARIVAHAN_HI],
    },
    en: {
      h: `Vehicle work in Madhya Pradesh: registration, transfer, licence`,
      paras: [
        `Our list has 57 RTO codes for Madhya Pradesh, between MP-01 and MP-79, with many gaps in between. The first three are special: MP-01 is for the Governor's vehicles, MP-02 for state government vehicles and MP-03 for police vehicles — all issued from Bhopal but used on such vehicles across the state. For ordinary owners, Bhopal's code is MP-04.`,
        `The big-city codes are worth remembering: Indore MP-09, Gwalior MP-07, Jabalpur MP-20, Ujjain MP-13, Sagar MP-15 and Rewa MP-17. Districts formed later got new numbers, such as Singrauli MP-66, Niwari MP-71, Maihar MP-73, Pandhurna MP-74 and Mauganj MP-79, so vehicles from these areas can carry either the old parent-district code or the new one.`,
        `In the state this work sits with the Madhya Pradesh Transport Department (official site transport.mp.gov.in; it did not open from our network on 15 December 2026). Something specific to MP is that many licence and vehicle services are also offered through MPOnline's portal, sarathi.mponline.gov.in, titled "Sarathi & Vahan MPOnline". So you can either go straight to the national Vahan portal or apply through MPOnline's portal or kiosks.`,
      ],
      steps: [
        [`New vehicle registration`, `In MP too, the dealer registers a new vehicle on Vahan. Before delivery, ask the dealer whether tax and registration have been paid and note the application number so you can track it on Vahan yourself.`],
        [`Ownership transfer`, `Apply for "Transfer of Ownership" on Vahan or sarathi.mponline.gov.in, have both parties sign Forms 29 and 30, and pay online. Where required, book an appointment and show the papers at the RTO. Our guide "Vehicle ownership transfer" has the full process.`],
        [`Address change on the RC`, `Moving from, say, Indore to Bhopal does not change your number; only the address on the RC changes. Choose "Change of Address" on Vahan, attach proof of the new address and select the RTO that covers it.`],
        [`Duplicate RC`, `If the RC is lost, register a loss report with the police (at the station or online), then apply for "Duplicate RC" on Vahan. Keep insurance and PUC copies ready too.`],
        [`NOC for another state`, `To register the vehicle in another state, first take an NOC from your MP RTO on Vahan. If there is a loan on the vehicle, the bank's consent is also needed for the NOC.`],
      ],
      docs: [`Aadhaar card`, `Address proof`, `Original RC`, `Insurance copy`, `PUC certificate`, `Forms 29 and 30 (transfer) / Form 28 (NOC)`, `Bank NOC (if there was a loan)`, `Passport-size photo and signature`],
      mistakes: [
        `Treating an MP-02 or MP-03 vehicle as private — these series are for government and police vehicles and reach the public only through auctions.`,
        `Buying a used vehicle without checking the loan (hypothecation) on Vahan and challans on echallan.parivahan.gov.in.`,
        `Applying at the old district's RTO after your area moved to a new district (such as Maihar or Pandhurna). Check which office now covers your address before applying.`,
        `Handing an agent the original RC and signed forms without taking a receipt. Get the application number yourself and track it on Vahan.`,
      ],
      faq: [
        [`How many RTO codes are there in MP?`, `Our list has 57 codes for Madhya Pradesh. MP-01 to MP-03 are for the Governor, government and police vehicles, and ordinary codes start with MP-04 (Bhopal).`],
        [`What is Indore's RTO code?`, `Indore is MP-09. Gwalior is MP-07 and Jabalpur is MP-20.`],
        [`How can I check an MP vehicle number online?`, `Enter the full number in "Know Your Vehicle Details" on parivahan.gov.in or in the mParivahan app. You will see the model, registration date, insurance and fitness details.`],
        [`What is sarathi.mponline.gov.in?`, `It is MPOnline's portal that takes applications for the Madhya Pradesh Transport Department's licence and vehicle services. The national Vahan and Sarathi portals still work alongside it.`],
      ],
      links: [[`https://sarathi.mponline.gov.in/`, `Sarathi & Vahan MPOnline (Madhya Pradesh)`], VAHAN_EN, PARIVAHAN_EN],
    },
  },
  RJ: {
    checked: '2026-12-15',
    hi: {
      h: `राजस्थान में गाड़ी के काम: रजिस्ट्रेशन, ट्रांसफ़र, लाइसेंस`,
      paras: [
        `हमारी सूची में राजस्थान के 60 RTO कोड हैं, RJ-01 से RJ-60 तक, बिना किसी ख़ाली नंबर के। पहले 27 कोड पुराने ज़िलों के अंग्रेज़ी नाम के क्रम (A से U) में बँटे हैं: अजमेर RJ-01, अलवर RJ-02, बांसवाड़ा RJ-03 से लेकर उदयपुर RJ-27 तक। जोधपुर RJ-19, कोटा RJ-20 और बीकानेर RJ-07 भी इसी पुराने क्रम में आते हैं। इसके बाद के नंबर नए ज़िलों और ज़िलों के अंदर बने उप-परिवहन दफ़्तरों को मिले।`,
        `राजस्थान की ख़ास बात यह है कि एक ही ज़िले में कई दफ़्तर हैं। जयपुर ज़िले में जयपुर साउथ RJ-14, जयपुर नॉर्थ RJ-45, जयपुर (एडिशनल) RJ-60, चौमूं RJ-41, दूदू RJ-47 और शाहपुरा के RJ-52 व RJ-59 दर्ज हैं। अजमेर में किशनगढ़ RJ-42 और केकड़ी RJ-48, सिरोही में आबू रोड RJ-38, और खैरथल-तिजारा में भिवाड़ी RJ-40 है। ध्यान दें: "शाहपुरा" नाम के दो अलग दफ़्तर हैं — भीलवाड़ा वाला RJ-51 और जयपुर वाला। इसलिए जयपुर की हर गाड़ी RJ-14 नहीं होती।`,
        `यह काम राजस्थान परिवहन विभाग देखता है। उसकी वेबसाइट transport.rajasthan.gov.in ख़ुद को "परिवहन विभाग की ऑनलाइन सेवाओं का साझा प्लेटफ़ॉर्म" बताती है (15 दिसंबर 2026 को देखा)। इसी पोर्टल पर राजस्थान राज्य परिवहन अपीलीय अधिकरण (RSTAT, जयपुर) का हिस्सा भी है, जहाँ परमिट जैसे फ़ैसलों के ख़िलाफ़ अपील के केस की स्थिति और कॉज़लिस्ट देखी जा सकती है — यह बस-टैक्सी चलाने वालों के काम की चीज़ है।`,
      ],
      steps: [
        [`नई गाड़ी का रजिस्ट्रेशन`, `डीलर Vahan पर रजिस्ट्रेशन करता है और आपके पते वाला दफ़्तर अपने आप चुना जाता है। जयपुर जैसे बड़े ज़िले में देख लें कि आपका पता किस दफ़्तर (RJ-14, RJ-45 या कोई और) में आता है, ताकि बाद के काम उसी दफ़्तर से हों।`],
        [`ओनरशिप ट्रांसफ़र`, `Vahan पर "Transfer of Ownership" चुनें, फ़ॉर्म 29-30 भरें, फ़ीस ऑनलाइन जमा करें और ज़रूरत हो तो कागज़ दफ़्तर में जमा करें। अगर ख़रीदार किसी दूसरे दफ़्तर के इलाक़े का है तब भी आवेदन गाड़ी के मौजूदा दफ़्तर से शुरू होता है। तरीका हमारी गाइड "गाड़ी का ओनरशिप ट्रांसफ़र" में है।`],
        [`RC में पता बदलना`, `जोधपुर से जयपुर जैसा शहर बदलने पर Vahan पर "Change of Address" करें। नंबर वही रहता है; रिकॉर्ड नए पते वाले दफ़्तर में चला जाता है।`],
        [`डुप्लीकेट RC`, `पहले पुलिस में गुमशुदगी दर्ज कराएँ, फिर Vahan पर "Duplicate RC" का आवेदन करें। गाड़ी पर लोन हो तो बैंक की जानकारी भी देनी होती है।`],
        [`दूसरे राज्य के लिए NOC`, `गुजरात, हरियाणा या दिल्ली जैसी जगह हमेशा के लिए जाने पर अपने RTO से Vahan पर NOC लें। NOC लेने से पहले गाड़ी के सभी चालान भर दें।`],
      ],
      docs: [`आधार कार्ड`, `पते का प्रमाण`, `मूल RC`, `बीमा पॉलिसी`, `PUC प्रमाण पत्र`, `फ़ॉर्म 29 और 30`, `बैंक का NOC / फ़ॉर्म 35 (लोन ख़त्म होने पर)`],
      mistakes: [
        `यह मान लेना कि जयपुर की हर गाड़ी RJ-14 है। जयपुर ज़िले में कम से कम छह कोड हैं, आवेदन सही दफ़्तर में ही करें।`,
        `दो "शाहपुरा" दफ़्तरों में गड़बड़ करना — भीलवाड़ा वाला RJ-51 है और जयपुर वाला अलग है।`,
        `पुरानी गाड़ी लेते समय Vahan पर लोन और फ़िटनेस न देखना, ख़ासकर कमर्शियल गाड़ियों में।`,
        `बेचने के बाद गाड़ी के कागज़ (RC, बीमा) ख़रीदार के नाम न करवाना और सिर्फ़ स्टांप पेपर पर लिखा-पढ़ी पर भरोसा करना।`,
      ],
      faq: [
        [`राजस्थान में RTO के कितने कोड हैं?`, `हमारी सूची में राजस्थान के 60 कोड हैं, RJ-01 (अजमेर) से RJ-60 (जयपुर एडिशनल) तक।`],
        [`जयपुर का RTO कोड क्या है?`, `जयपुर के कई कोड हैं: RJ-14 (जयपुर साउथ), RJ-45 (जयपुर नॉर्थ) और RJ-60 (एडिशनल)। ज़िले में चौमूं RJ-41 और दूदू RJ-47 भी हैं।`],
        [`राजस्थान के कोड A–Z क्रम में क्यों हैं?`, `RJ-01 से RJ-27 तक के कोड पुराने ज़िलों को अंग्रेज़ी नाम के क्रम में दिए गए थे, इसलिए अजमेर 01 और उदयपुर 27 है। बाद में बने दफ़्तरों को 28 के बाद के नंबर मिले।`],
        [`RSTAT क्या है?`, `RSTAT राजस्थान राज्य परिवहन अपीलीय अधिकरण है, जो जयपुर में है। परमिट जैसे फ़ैसलों के ख़िलाफ़ अपील यहाँ सुनी जाती है, और केस की स्थिति परिवहन विभाग के पोर्टल पर दिखती है।`],
      ],
      links: [[`https://transport.rajasthan.gov.in/`, `परिवहन विभाग, राजस्थान`], VAHAN_HI, CHALLAN_HI],
    },
    en: {
      h: `Vehicle work in Rajasthan: registration, transfer, licence`,
      paras: [
        `Our list has 60 RTO codes for Rajasthan, RJ-01 to RJ-60 with no gaps. The first 27 follow the English alphabetical order of the old districts: Ajmer RJ-01, Alwar RJ-02, Banswara RJ-03 and so on up to Udaipur RJ-27. Bikaner RJ-07, Jodhpur RJ-19 and Kota RJ-20 sit in that same old sequence. Later numbers went to new districts and to sub-offices inside existing districts.`,
        `What stands out in Rajasthan is the number of offices within one district. Jaipur district alone has Jaipur South RJ-14, Jaipur North RJ-45, Jaipur (Additional) RJ-60, Chomu RJ-41, Dudu RJ-47 and two Shahpura entries, RJ-52 and RJ-59. Ajmer district has Kishangarh RJ-42 and Kekri RJ-48, Sirohi has Abu Road RJ-38, and Khairthal-Tijara has Bhiwadi RJ-40. Note that there are two different offices called Shahpura — RJ-51 is in Bhilwara district. So not every Jaipur vehicle is RJ-14.`,
        `This work is run by the Rajasthan Transport Department. Its website, transport.rajasthan.gov.in, describes itself as a common platform for the department's online services (seen on 15 December 2026). The same portal also hosts the Rajasthan State Transport Appellate Tribunal (RSTAT, Jaipur), where you can check case status and cause lists for appeals against decisions such as permits — useful for bus and taxi operators.`,
      ],
      steps: [
        [`New vehicle registration`, `The dealer registers the vehicle on Vahan and the office is picked from your address. In a big district like Jaipur, check which office (RJ-14, RJ-45 or another) covers your address so later work goes to the right place.`],
        [`Ownership transfer`, `Choose "Transfer of Ownership" on Vahan, fill Forms 29 and 30, pay online and submit papers at the office if asked. Even if the buyer lives under another office, the application starts at the vehicle's current office. Our guide "Vehicle ownership transfer" explains the steps.`],
        [`Address change on the RC`, `When you move city, say from Jodhpur to Jaipur, apply for "Change of Address" on Vahan. The number stays the same; the record moves to the office covering your new address.`],
        [`Duplicate RC`, `File a police loss report first, then apply for "Duplicate RC" on Vahan. If there is a loan on the vehicle, the bank details are needed too.`],
        [`NOC for another state`, `When moving for good to Gujarat, Haryana, Delhi or elsewhere, take an NOC from your RTO on Vahan. Clear all challans before applying.`],
      ],
      docs: [`Aadhaar card`, `Address proof`, `Original RC`, `Insurance policy`, `PUC certificate`, `Forms 29 and 30`, `Bank NOC / Form 35 (when a loan is closed)`],
      mistakes: [
        `Assuming every Jaipur vehicle is RJ-14. Jaipur district has at least six codes; apply at the right office.`,
        `Mixing up the two Shahpura offices — RJ-51 is in Bhilwara district, the other is in Jaipur district.`,
        `Buying a used vehicle without checking loan and fitness status on Vahan, especially for commercial vehicles.`,
        `Relying only on a stamp-paper sale agreement instead of getting the RC and insurance moved to the buyer's name.`,
      ],
      faq: [
        [`How many RTO codes does Rajasthan have?`, `Our list has 60 codes for Rajasthan, from RJ-01 (Ajmer) to RJ-60 (Jaipur Additional).`],
        [`What is Jaipur's RTO code?`, `Jaipur has several: RJ-14 (Jaipur South), RJ-45 (Jaipur North) and RJ-60 (Additional). The district also has Chomu RJ-41 and Dudu RJ-47.`],
        [`Why are Rajasthan codes in alphabetical order?`, `Codes RJ-01 to RJ-27 were given to the old districts in English alphabetical order, which is why Ajmer is 01 and Udaipur is 27. Offices created later got numbers after 27.`],
        [`What is RSTAT?`, `RSTAT is the Rajasthan State Transport Appellate Tribunal in Jaipur. It hears appeals against decisions such as permits, and case status is shown on the transport department portal.`],
      ],
      links: [[`https://transport.rajasthan.gov.in/`, `Transport Department, Rajasthan`], VAHAN_EN, CHALLAN_EN],
    },
  },

  MH: {
    checked: '2026-12-15',
    hi: {
      h: `महाराष्ट्र में गाड़ी के काम: रजिस्ट्रेशन, ट्रांसफ़र, लाइसेंस`,
      paras: [
        `हमारी सूची में महाराष्ट्र के 61 RTO कोड हैं, MH-01 से MH-61 तक। महाराष्ट्र में कोड हमेशा पूरे ज़िले के नहीं होते — कई दफ़्तर कुछ तालुकों या शहर के एक हिस्से के लिए हैं। मुंबई में ही चार कोड हैं: MH-01 (ताड़देव, मुंबई सेंट्रल), MH-02 (अंधेरी, बांद्रा से जोगेश्वरी), MH-03 (वडाला, कुर्ला से मुलुंड) और MH-47 (बोरीवली, गोरेगांव से दहिसर)। सूची के अनुसार गोरेगांव–दहिसर पहले MH-02 में आते थे और 2015 के बाद MH-47 में गए।`,
        `मुंबई के आसपास भी बँटवारा बारीक है: ठाणे MH-04, कल्याण MH-05, नवी मुंबई MH-43, पनवेल MH-46, वसई-विरार MH-48 और मीरा-भायंदर MH-58। पुणे शहर का कोड MH-12 है और पिंपरी-चिंचवड़ का MH-14; हमारी सूची में दर्ज है कि MH-12 की सारी सीरीज़ भर चुकी हैं और उसी इलाक़े के लिए नया कोड MH-61 दिया गया है। नागपुर में भी तीन कोड हैं: MH-31 (पश्चिम), MH-49 (पूर्व) और MH-40 (ग्रामीण)।`,
        `राज्य में यह काम मोटर वाहन विभाग, महाराष्ट्र (मोटार वाहन विभाग) के पास है, वेबसाइट transport.maharashtra.gov.in, जो मराठी और अंग्रेज़ी में है। 15 दिसंबर 2026 को इस वेबसाइट पर गाड़ियों की संख्या के आँकड़े, सीमा चेक-पोस्ट और वायुवेग पथक (फ़्लाइंग स्क्वॉड) की जानकारी, ऐप-आधारित टैक्सी कंपनियों के लिए महाराष्ट्र मोटर वाहन एग्रीगेटर नियम 2025 और 2026, स्कूल बस नियमों में 2026 का संशोधन, और RC-DL को डिजीलॉकर में मान्य करने वाली अधिसूचना रखी थी। गाड़ी के ऑनलाइन आवेदन राष्ट्रीय Vahan पोर्टल से ही होते हैं।`,
      ],
      steps: [
        [`नई गाड़ी का रजिस्ट्रेशन`, `डीलर Vahan पर रजिस्ट्रेशन करता है। पुणे या मुंबई जैसे शहरों में डीलर से पूछ लें कि आपके पते के हिसाब से कौन-सा दफ़्तर (जैसे MH-12/MH-61 या MH-14) लगेगा, क्योंकि आगे के सारे काम उसी दफ़्तर से होंगे।`],
        [`ओनरशिप ट्रांसफ़र`, `Vahan पर "Transfer of Ownership" चुनकर फ़ॉर्म 29-30 भरें और ऑनलाइन फ़ीस दें। आधार से जुड़ा मोबाइल हो तो कई सेवाएँ फ़ेसलेस तरीके से होती हैं, वरना दफ़्तर में कागज़ दिखाने पड़ते हैं। पूरा तरीका हमारी गाइड "गाड़ी का ओनरशिप ट्रांसफ़र" में है।`],
        [`RC में पता बदलना`, `मुंबई के अंदर भी घर बदलने पर दफ़्तर बदल सकता है (जैसे अंधेरी से बोरीवली = MH-02 से MH-47 का इलाक़ा)। Vahan पर "Change of Address" करें; नंबर वही रहता है।`],
        [`डुप्लीकेट RC`, `पुलिस में गुम हुई चीज़ की रिपोर्ट करवाएँ, फिर Vahan पर "Duplicate RC" का आवेदन करें। RC का डिजिटल रूप डिजीलॉकर या mParivahan में भी रख सकते हैं।`],
        [`दूसरे राज्य के लिए NOC`, `बेंगलुरु या हैदराबाद जैसी जगह शिफ़्ट होने पर अपने RTO से Vahan पर NOC लें। NOC से पहले चालान और बकाया साफ़ करें, और लोन हो तो बैंक की सहमति लें।`],
      ],
      docs: [`आधार कार्ड`, `पते का प्रमाण (बिजली बिल, लीव-एंड-लाइसेंस एग्रीमेंट आदि)`, `मूल RC`, `बीमा`, `PUC`, `फ़ॉर्म 29 और 30`, `बैंक का NOC / फ़ॉर्म 35`, `सोसाइटी का पत्र या किराया-नामा (किराये के घर में)`],
      mistakes: [
        `मुंबई या पुणे में ग़लत दफ़्तर में आवेदन करना — यहाँ दफ़्तर ज़िले से नहीं, तालुका और शहर के हिस्से से तय होता है।`,
        `MH-61 वाली गाड़ी को "दूसरे शहर" की समझ लेना; सूची के अनुसार यह पुणे (MH-12 वाले इलाक़े) का नया कोड है।`,
        `ऑनलाइन कैब में गाड़ी लगाने से पहले एग्रीगेटर नियम और परमिट न देखना।`,
        `पुरानी गाड़ी ख़रीदते समय Vahan पर लोन और ई-चालान न देखना।`,
        `किराये के घर का लीव-एंड-लाइसेंस एग्रीमेंट रजिस्टर न होना, जिससे पते का प्रमाण अटक जाता है।`,
      ],
      faq: [
        [`महाराष्ट्र में RTO के कितने कोड हैं?`, `हमारी सूची में महाराष्ट्र के 61 कोड हैं, MH-01 (मुंबई सेंट्रल) से MH-61 (पुणे, नया) तक।`],
        [`मुंबई के RTO कोड कौन-से हैं?`, `मुंबई शहर और उपनगर में MH-01, MH-02, MH-03 और MH-47 हैं। ठाणे MH-04, नवी मुंबई MH-43 और मीरा-भायंदर MH-58 अलग हैं।`],
        [`MH-61 किस शहर का नंबर है?`, `हमारी सूची के अनुसार MH-61 पुणे का नया कोड है, जो MH-12 की सीरीज़ ख़त्म होने के बाद उसी इलाक़े के लिए दिया गया।`],
        [`नागपुर का RTO कोड क्या है?`, `नागपुर शहर के पश्चिमी हिस्से का MH-31, पूर्वी हिस्से का MH-49 और ग्रामीण ज़िले का MH-40 है।`],
      ],
      links: [[`https://transport.maharashtra.gov.in/`, `मोटर वाहन विभाग, महाराष्ट्र`], VAHAN_HI, PARIVAHAN_HI],
    },
    en: {
      h: `Vehicle work in Maharashtra: registration, transfer, licence`,
      paras: [
        `Our list has 61 RTO codes for Maharashtra, MH-01 to MH-61. In Maharashtra a code often covers a few talukas or part of a city rather than a whole district. Mumbai alone has four: MH-01 (Tardeo, Mumbai Central), MH-02 (Andheri, Bandra to Jogeshwari), MH-03 (Wadala, Kurla to Mulund) and MH-47 (Borivali, Goregaon to Dahisar). The list notes that Goregaon–Dahisar was under MH-02 until 2015 and then moved to MH-47.`,
        `The split around Mumbai is just as fine: Thane MH-04, Kalyan MH-05, Navi Mumbai MH-43, Panvel MH-46, Vasai-Virar MH-48 and Mira-Bhayandar MH-58. Pune city is MH-12 and Pimpri-Chinchwad MH-14; our list records that every series under MH-12 has been used up and MH-61 was allotted for the same area. Nagpur has three codes too: MH-31 (west), MH-49 (east) and MH-40 (rural).`,
        `The state's Motor Vehicles Department runs this work, at transport.maharashtra.gov.in, in Marathi and English. On 15 December 2026 the site carried vehicle-population statistics, border check-post and flying-squad (Vayuveg Pathak) information, the Maharashtra Motor Vehicle Aggregator Rules 2025 and 2026 for app-based cab firms, a 2026 amendment to the school bus rules, and the notification accepting RC and DL in DigiLocker. Online vehicle applications still go through the national Vahan portal.`,
      ],
      steps: [
        [`New vehicle registration`, `The dealer registers the vehicle on Vahan. In Pune or Mumbai, ask the dealer which office your address falls under (for example MH-12/MH-61 or MH-14), since all later work goes through that office.`],
        [`Ownership transfer`, `Choose "Transfer of Ownership" on Vahan, fill Forms 29 and 30 and pay online. With an Aadhaar-linked mobile, many services are faceless; otherwise you show the papers at the office. Our guide "Vehicle ownership transfer" covers the full process.`],
        [`Address change on the RC`, `Even within Mumbai, moving house can change the office (Andheri to Borivali means MH-02 to MH-47 territory). Apply for "Change of Address" on Vahan; the number stays the same.`],
        [`Duplicate RC`, `Report the loss to the police, then apply for "Duplicate RC" on Vahan. You can also keep a digital RC in DigiLocker or mParivahan.`],
        [`NOC for another state`, `When shifting to Bengaluru, Hyderabad or elsewhere, take an NOC from your RTO on Vahan. Clear challans and dues first, and get the bank's consent if there is a loan.`],
      ],
      docs: [`Aadhaar card`, `Address proof (electricity bill, leave-and-licence agreement etc.)`, `Original RC`, `Insurance`, `PUC`, `Forms 29 and 30`, `Bank NOC / Form 35`, `Society letter or rent agreement (for rented homes)`],
      mistakes: [
        `Applying at the wrong office in Mumbai or Pune — here the office depends on the taluka or part of the city, not the district.`,
        `Treating an MH-61 vehicle as being from "another city"; per our list it is Pune's new code for the MH-12 area.`,
        `Putting a car on a cab app without checking the aggregator rules and permit first.`,
        `Buying a used vehicle without checking the loan on Vahan and e-challans.`,
        `An unregistered leave-and-licence agreement for a rented flat, which then fails as address proof.`,
      ],
      faq: [
        [`How many RTO codes does Maharashtra have?`, `Our list has 61 codes for Maharashtra, from MH-01 (Mumbai Central) to MH-61 (Pune, new).`],
        [`What are Mumbai's RTO codes?`, `Mumbai city and suburbs have MH-01, MH-02, MH-03 and MH-47. Thane MH-04, Navi Mumbai MH-43 and Mira-Bhayandar MH-58 are separate.`],
        [`Which city is MH-61?`, `Per our list, MH-61 is Pune's new code, allotted for the same area after the MH-12 series ran out.`],
        [`What is Nagpur's RTO code?`, `West Nagpur city is MH-31, east Nagpur city is MH-49, and the rural district is MH-40.`],
      ],
      links: [[`https://transport.maharashtra.gov.in/`, `Motor Vehicles Department, Maharashtra`], VAHAN_EN, PARIVAHAN_EN],
    },
  },
  KL: {
    checked: '2026-12-15',
    hi: {
      h: `केरल में गाड़ी के काम: रजिस्ट्रेशन, ट्रांसफ़र, लाइसेंस`,
      paras: [
        `हमारी सूची में केरल के 88 RTO कोड हैं, KL-01 से KL-99 तक। केरल छोटा राज्य है, फिर भी कोड इतने ज़्यादा इसलिए हैं क्योंकि यहाँ ज़िले के मुख्य RTO के अलावा लगभग हर तालुका या बड़े क़स्बे में सब-RTO है, और हर सब-RTO का अपना कोड है। KL-01 से KL-14 तक ज़्यादातर 14 ज़िलों के मुख्य दफ़्तर हैं (तिरुवनंतपुरम KL-01, कोल्लम KL-02, कोच्चि KL-07, त्रिशूर KL-08, कोझिकोड KL-11, कन्नूर KL-13, कासरगोड KL-14), और इसके बाद के नंबर सब-RTO के हैं।`,
        `कुछ कोड ख़ास कामों के लिए हैं: सूची के अनुसार ज़्यादातर सरकारी गाड़ियाँ और पुलिस की गाड़ियाँ KL-01 में दर्ज होती हैं, KL-15 सिर्फ़ KSRTC और KURTC की बसों के लिए है, और KL-90 "Nationalised Sector II" है जिसमें KL-90A राज्य सरकार, KL-90B केंद्र सरकार, KL-90C स्थानीय निकाय और KL-90D सरकारी उपक्रमों की गाड़ियों के लिए है। ग्रेटर कोच्चि अकेले कई कोड में बँटा है — KL-07 के अलावा त्रिपुनित्तुरा KL-39, आलुवा KL-41, नॉर्थ परवूर KL-42 और फ़ोर्ट कोच्चि-मट्टनचेरी KL-43। मलप्पुरम ज़िले में भी KL-10, KL-53, KL-54, KL-55, KL-65, KL-71 और KL-84 जैसे कई दफ़्तर हैं।`,
        `केरल में यह काम मोटर वाहन विभाग (MVD), केरल सरकार के पास है, वेबसाइट mvd.kerala.gov.in (मलयालम और अंग्रेज़ी)। 15 दिसंबर 2026 को इस वेबसाइट पर अक्षय केंद्रों और जनसेवन केंद्रों के लिए अलग लॉगिन, डीलर लॉगिन, ऑनलाइन टैक्स भुगतान, ड्राइविंग टेस्ट की तारीख़ बदलने की सुविधा, और Vahan के लंबित आवेदनों का डैशबोर्ड (Vahan pendency dashboard) दिखा। मतलब यह कि जो लोग ख़ुद ऑनलाइन आवेदन नहीं कर पाते, वे नज़दीकी अक्षय केंद्र से भी आवेदन करवा सकते हैं।`,
      ],
      steps: [
        [`नई गाड़ी का रजिस्ट्रेशन`, `डीलर Vahan पर रजिस्ट्रेशन करता है। केरल में दफ़्तर आपके तालुका/क़स्बे से तय होता है, इसलिए डीलर को पूरा और सही पता दें ताकि गाड़ी सही सब-RTO (जैसे आलुवा KL-41 या अंगमाली KL-63) में दर्ज हो।`],
        [`ओनरशिप ट्रांसफ़र`, `Vahan पर "Transfer of Ownership" का आवेदन करें या अक्षय केंद्र से करवाएँ। फ़ॉर्म 29-30, बीमा और PUC साथ रखें; दफ़्तर बुलाए तो गाड़ी या कागज़ दिखाने होते हैं। विस्तार हमारी गाइड "गाड़ी का ओनरशिप ट्रांसफ़र" में है।`],
        [`RC में पता बदलना`, `केरल के अंदर तालुका बदलने पर दफ़्तर भी बदल सकता है। Vahan पर "Change of Address" करें; रिकॉर्ड नए पते वाले सब-RTO में चला जाता है, नंबर वही रहता है।`],
        [`डुप्लीकेट RC`, `RC खोने पर पुलिस रिपोर्ट लें और Vahan पर "Duplicate RC" का आवेदन करें। स्थिति MVD की वेबसाइट पर "Application Status" से भी देख सकते हैं।`],
        [`दूसरे राज्य के लिए NOC`, `खाड़ी देशों या दूसरे राज्य में जाने से पहले गाड़ी बेचनी या ले जानी हो तो अपने RTO से Vahan पर NOC लें। लोन वाली गाड़ी के लिए बैंक की सहमति चाहिए।`],
      ],
      docs: [`आधार कार्ड`, `पते का प्रमाण`, `मूल RC`, `बीमा`, `PUC`, `फ़ॉर्म 29 और 30`, `बैंक का NOC (लोन ख़त्म होने पर)`],
      mistakes: [
        `यह सोचना कि ज़िले का एक ही RTO है — केरल में आपका दफ़्तर अक्सर तालुका का सब-RTO होता है।`,
        `KL-90 या KL-15 वाली गाड़ी को निजी गाड़ी समझना; ये सरकारी और KSRTC की सीरीज़ हैं।`,
        `विदेश जाने से पहले गाड़ी किसी रिश्तेदार को देकर ट्रांसफ़र न करना; बाद में चालान पुराने मालिक के नाम आते रहते हैं।`,
        `ड्राइविंग टेस्ट छूटने पर नया आवेदन कर देना, जबकि MVD की वेबसाइट पर टेस्ट की तारीख़ बदलने की सुविधा है।`,
      ],
      faq: [
        [`केरल में RTO के कितने कोड हैं?`, `हमारी सूची में केरल के 88 कोड हैं। इनमें 14 ज़िलों के मुख्य दफ़्तर और बाक़ी तालुका/क़स्बों के सब-RTO हैं।`],
        [`कोच्चि का RTO कोड क्या है?`, `कोच्चि (एर्णाकुलम) का मुख्य कोड KL-07 है। ग्रेटर कोच्चि में KL-39, KL-41, KL-42 और KL-43 भी हैं।`],
        [`KL-90 नंबर किसका होता है?`, `KL-90 सरकारी क्षेत्र की गाड़ियों के लिए है: 90A राज्य सरकार, 90B केंद्र सरकार, 90C स्थानीय निकाय और 90D सरकारी उपक्रम।`],
        [`क्या अक्षय केंद्र से RC का काम हो सकता है?`, `हाँ, MVD केरल की वेबसाइट पर अक्षय केंद्रों के लिए अलग लॉगिन है, इसलिए वहाँ से ऑनलाइन आवेदन करवाया जा सकता है। फ़ीस और सर्विस चार्ज केंद्र पर पूछ लें।`],
      ],
      links: [[`https://mvd.kerala.gov.in/`, `मोटर वाहन विभाग, केरल`], VAHAN_HI, PARIVAHAN_HI],
    },
    en: {
      h: `Vehicle work in Kerala: registration, transfer, licence`,
      paras: [
        `Our list has 88 RTO codes for Kerala, KL-01 to KL-99. Kerala is a small state, but it has so many codes because, besides the main RTO in each district, almost every taluk or large town has a sub-RTO with its own code. KL-01 to KL-14 are mostly the main offices of the 14 districts (Thiruvananthapuram KL-01, Kollam KL-02, Kochi KL-07, Thrissur KL-08, Kozhikode KL-11, Kannur KL-13, Kasaragod KL-14); the numbers after that are sub-RTOs.`,
        `Some codes have special uses. Per our list, most state government and police vehicles are registered under KL-01, KL-15 is only for KSRTC and KURTC buses, and KL-90 is "Nationalised Sector II", with KL-90A for the state government, KL-90B for the central government, KL-90C for local bodies and KL-90D for public sector undertakings. Greater Kochi alone is split across several codes — KL-07 plus Thripunithura KL-39, Aluva KL-41, North Paravur KL-42 and Fort Kochi–Mattancherry KL-43. Malappuram district likewise has KL-10, KL-53, KL-54, KL-55, KL-65, KL-71 and KL-84.`,
        `In Kerala the Motor Vehicles Department (MVD) runs this work, at mvd.kerala.gov.in (Malayalam and English). On 15 December 2026 the site showed separate logins for Akshaya centres and Janasevana Kendrams, a dealer login, online tax payment, an option to change the driving-test date, and a Vahan pendency dashboard. In practice, people who cannot apply online themselves can get it done through a nearby Akshaya centre.`,
      ],
      steps: [
        [`New vehicle registration`, `The dealer registers the vehicle on Vahan. In Kerala the office depends on your taluk or town, so give the dealer your full, correct address so the vehicle lands in the right sub-RTO (for example Aluva KL-41 or Angamaly KL-63).`],
        [`Ownership transfer`, `Apply for "Transfer of Ownership" on Vahan yourself or through an Akshaya centre. Keep Forms 29 and 30, insurance and PUC ready; if the office calls you, show the vehicle or papers. Our guide "Vehicle ownership transfer" has the details.`],
        [`Address change on the RC`, `Moving to another taluk inside Kerala can change your office. Apply for "Change of Address" on Vahan; the record moves to the new sub-RTO and the number stays.`],
        [`Duplicate RC`, `If the RC is lost, get a police report and apply for "Duplicate RC" on Vahan. You can also track it through "Application Status" on the MVD website.`],
        [`NOC for another state`, `Before moving abroad or to another state with the vehicle, take an NOC from your RTO on Vahan. A vehicle with a loan needs the bank's consent.`],
      ],
      docs: [`Aadhaar card`, `Address proof`, `Original RC`, `Insurance`, `PUC`, `Forms 29 and 30`, `Bank NOC (when the loan is closed)`],
      mistakes: [
        `Assuming a district has only one RTO — in Kerala your office is often the taluk's sub-RTO.`,
        `Mistaking a KL-90 or KL-15 vehicle for a private one; these are government and KSRTC series.`,
        `Leaving the vehicle with a relative before going abroad without transferring it; challans keep reaching the old owner.`,
        `Filing a fresh application after missing a driving test, when the MVD site lets you change the test date.`,
      ],
      faq: [
        [`How many RTO codes does Kerala have?`, `Our list has 88 codes for Kerala: main offices for the 14 districts and sub-RTOs for taluks and towns.`],
        [`What is Kochi's RTO code?`, `Kochi (Ernakulam) is mainly KL-07. Greater Kochi also has KL-39, KL-41, KL-42 and KL-43.`],
        [`Whose vehicles carry KL-90?`, `KL-90 is for public-sector vehicles: 90A state government, 90B central government, 90C local bodies and 90D public sector undertakings.`],
        [`Can I get RC work done at an Akshaya centre?`, `Yes. The MVD Kerala site has a separate login for Akshaya centres, so they can file online applications for you. Ask the centre about the fee and service charge.`],
      ],
      links: [[`https://mvd.kerala.gov.in/`, `Motor Vehicles Department, Kerala`], VAHAN_EN, PARIVAHAN_EN],
    },
  },

  HR: {
    checked: '2026-12-15',
    hi: {
      h: `हरियाणा में गाड़ी के काम: रजिस्ट्रेशन, ट्रांसफ़र, लाइसेंस`,
      paras: [
        `हमारी सूची में हरियाणा के 99 कोड हैं, HR-01 से HR-99 तक, यानी पूरी सीरीज़ भरी हुई है। हरियाणा में कोड ज़िले के नहीं बल्कि सब-डिवीज़न (तहसील) स्तर के दफ़्तरों के हिसाब से बँटे हैं: अंबाला HR-01, पानीपत HR-06, सोनीपत HR-10, रोहतक HR-12, हिसार HR-20 जैसे पुराने कोड के बाद गोहाना, मेहम, लोहारू, घरौंडा, कलायत जैसे छोटे क़स्बों के भी अपने कोड हैं।`,
        `हरियाणा की सबसे अलग बात यह है कि सूची में 22 कोड सिर्फ़ कमर्शियल (व्यावसायिक) गाड़ियों के लिए हैं — जैसे गुरुग्राम HR-55, फ़रीदाबाद HR-38, हिसार HR-39, करनाल HR-45, रोहतक HR-46 और पानीपत HR-67। इसलिए एक ही शहर की निजी कार और ट्रक/टैक्सी के कोड अलग होते हैं। गुरुग्राम में निजी गाड़ियों के लिए HR-26 (पुराना शहर, उत्तर), HR-98 (नया गुरुग्राम/बादशाहपुर, दक्षिण), HR-72 (सोहना) और HR-76 (पटौदी) हैं; फ़रीदाबाद में HR-51 (उत्तर), HR-29 (बल्लभगढ़, दक्षिण) और HR-87 (बड़खल, पश्चिम)। सूची के अनुसार HR-99 पूरे राज्य में नई गाड़ियों के अस्थायी नंबरों के लिए है, और HR-70 चंडीगढ़ में परिवहन आयुक्त की सीरीज़ है, जिससे ख़ास (VIP) और बारी से हटकर माँगे गए नंबर दिए जाते हैं।`,
        `राज्य में यह काम हरियाणा परिवहन विभाग का नियामक (रेगुलेटरी) विंग देखता है; भारत सरकार के india.gov.in पोर्टल पर इसकी आधिकारिक वेबसाइट haryanatransport.gov.in दर्ज है (15 दिसंबर 2026 को यह साइट हमारे नेटवर्क से नहीं खुली)। हरियाणा रोडवेज़ की बस सेवा उसी विभाग का अलग हिस्सा है। गाड़ी के रजिस्ट्रेशन, ट्रांसफ़र, पता बदलने और NOC के ऑनलाइन आवेदन राष्ट्रीय Vahan पोर्टल पर हरियाणा चुनकर होते हैं।`,
      ],
      steps: [
        [`नई गाड़ी का रजिस्ट्रेशन`, `डीलर Vahan पर आवेदन करता है और पक्का नंबर मिलने तक कई बार HR-99 सीरीज़ का अस्थायी नंबर दिखता है। पक्का नंबर आपके पते वाले दफ़्तर का होगा, इसलिए गुरुग्राम-फ़रीदाबाद जैसे शहरों में सही सेक्टर/गाँव का पता दें।`],
        [`ओनरशिप ट्रांसफ़र`, `Vahan पर "Transfer of Ownership" चुनें, फ़ॉर्म 29-30 भरें और फ़ीस ऑनलाइन दें। कमर्शियल गाड़ी हो तो परमिट और फ़िटनेस का ट्रांसफ़र भी साथ देखना होता है। तरीका हमारी गाइड "गाड़ी का ओनरशिप ट्रांसफ़र" में है।`],
        [`RC में पता बदलना`, `गुरुग्राम में ही HR-26 के इलाक़े से HR-98 के इलाक़े में जाने पर दफ़्तर बदल सकता है। Vahan पर "Change of Address" करें; नंबर नहीं बदलता।`],
        [`डुप्लीकेट RC`, `पुलिस में गुमशुदगी की रिपोर्ट लेकर Vahan पर "Duplicate RC" का आवेदन करें। लोन वाली गाड़ी में बैंक का ब्योरा भी देना होता है।`],
        [`दूसरे राज्य के लिए NOC`, `दिल्ली-NCR में रहने वाले अक्सर हरियाणा से दिल्ली या यूपी शिफ़्ट होते हैं। ऐसे में अपने हरियाणा RTO से Vahan पर NOC लें, और उससे पहले चालान साफ़ करें।`],
      ],
      docs: [`आधार कार्ड`, `पते का प्रमाण`, `मूल RC`, `बीमा`, `PUC`, `फ़ॉर्म 29 और 30`, `बैंक का NOC / फ़ॉर्म 35`, `परमिट और फ़िटनेस (कमर्शियल गाड़ी के लिए)`],
      mistakes: [
        `निजी कार को कमर्शियल कोड (जैसे HR-55) वाली गाड़ी समझ बैठना या उल्टा; कोड देखकर ही गाड़ी का इस्तेमाल पता चल जाता है।`,
        `HR-99 वाले अस्थायी नंबर पर लंबे समय तक गाड़ी चलाते रहना और पक्का नंबर न लगवाना।`,
        `दिल्ली-NCR में पुरानी गाड़ी ख़रीदते समय दिल्ली और हरियाणा, दोनों के चालान न देखना — echallan पोर्टल पर नंबर डालकर देख लें।`,
        `गुरुग्राम या फ़रीदाबाद में ग़लत दफ़्तर चुन लेना; एक ही शहर में तीन-चार दफ़्तर हैं।`,
      ],
      faq: [
        [`हरियाणा में RTO के कितने कोड हैं?`, `हमारी सूची में हरियाणा के 99 कोड हैं, HR-01 से HR-99 तक। इनमें 22 कोड सिर्फ़ कमर्शियल गाड़ियों के लिए हैं।`],
        [`गुरुग्राम का RTO कोड क्या है?`, `निजी गाड़ियों के लिए HR-26 (उत्तर), HR-98 (दक्षिण, बादशाहपुर), HR-72 (सोहना) और HR-76 (पटौदी); कमर्शियल के लिए HR-55।`],
        [`HR-99 नंबर क्या होता है?`, `सूची के अनुसार HR-99 पूरे हरियाणा में नई गाड़ियों के अस्थायी नंबरों के लिए है। पक्का रजिस्ट्रेशन होने पर गाड़ी को आपके दफ़्तर का कोड मिल जाता है।`],
        [`फ़रीदाबाद का RTO कोड क्या है?`, `फ़रीदाबाद में HR-51 (उत्तर), HR-29 (बल्लभगढ़) और HR-87 (बड़खल) हैं, और कमर्शियल गाड़ियों के लिए HR-38।`],
      ],
      links: [VAHAN_HI, CHALLAN_HI, PARIVAHAN_HI],
    },
    en: {
      h: `Vehicle work in Haryana: registration, transfer, licence`,
      paras: [
        `Our list has 99 codes for Haryana, HR-01 to HR-99 — the whole series is in use. Codes in Haryana follow sub-division (tehsil) level offices rather than districts: after older codes such as Ambala HR-01, Panipat HR-06, Sonipat HR-10, Rohtak HR-12 and Hisar HR-20, even small towns such as Gohana, Meham, Loharu, Gharaunda and Kalayat have their own codes.`,
        `What makes Haryana different is that 22 codes in the list are for commercial vehicles only — for example Gurugram HR-55, Faridabad HR-38, Hisar HR-39, Karnal HR-45, Rohtak HR-46 and Panipat HR-67. So a private car and a truck or taxi from the same city carry different codes. Private vehicles in Gurugram use HR-26 (old city, north), HR-98 (new Gurugram/Badshahpur, south), HR-72 (Sohna) and HR-76 (Pataudi); Faridabad has HR-51 (north), HR-29 (Ballabgarh, south) and HR-87 (Badkhal, west). Per the list, HR-99 is used across the state for temporary numbers on new vehicles, and HR-70 is the Transport Commissioner's series in Chandigarh, used for special (VIP) and out-of-turn numbers.`,
        `The regulatory wing of the Haryana Transport Department runs this work; the Government of India's india.gov.in portal lists its official site as haryanatransport.gov.in (it did not open from our network on 15 December 2026). Haryana Roadways, the bus service, is a separate wing of the same department. Online applications for registration, transfer, address change and NOC go through the national Vahan portal after choosing Haryana.`,
      ],
      steps: [
        [`New vehicle registration`, `The dealer applies on Vahan, and until the permanent number is issued you may see a temporary HR-99 number. The permanent number comes from the office covering your address, so in Gurugram or Faridabad give the correct sector or village.`],
        [`Ownership transfer`, `Choose "Transfer of Ownership" on Vahan, fill Forms 29 and 30 and pay online. For a commercial vehicle, the permit and fitness transfer also need attention. Our guide "Vehicle ownership transfer" has the steps.`],
        [`Address change on the RC`, `Even within Gurugram, moving from the HR-26 area to the HR-98 area can change your office. Apply for "Change of Address" on Vahan; the number does not change.`],
        [`Duplicate RC`, `Get a police loss report and apply for "Duplicate RC" on Vahan. For a vehicle with a loan, bank details are needed too.`],
        [`NOC for another state`, `NCR residents often move from Haryana to Delhi or UP. In that case take an NOC from your Haryana RTO on Vahan, after clearing challans.`],
      ],
      docs: [`Aadhaar card`, `Address proof`, `Original RC`, `Insurance`, `PUC`, `Forms 29 and 30`, `Bank NOC / Form 35`, `Permit and fitness (for commercial vehicles)`],
      mistakes: [
        `Confusing a private car with a commercial-code vehicle (such as HR-55) or the other way round; the code itself tells you the use.`,
        `Driving for a long time on a temporary HR-99 number without getting the permanent plate fitted.`,
        `In NCR, buying a used vehicle without checking challans in both Delhi and Haryana — enter the number on the e-challan portal.`,
        `Picking the wrong office in Gurugram or Faridabad; each city has three or four.`,
      ],
      faq: [
        [`How many RTO codes does Haryana have?`, `Our list has 99 codes for Haryana, HR-01 to HR-99, of which 22 are for commercial vehicles only.`],
        [`What is Gurugram's RTO code?`, `Private vehicles use HR-26 (north), HR-98 (south, Badshahpur), HR-72 (Sohna) and HR-76 (Pataudi); commercial vehicles use HR-55.`],
        [`What is an HR-99 number?`, `Per our list, HR-99 is used across Haryana for temporary numbers on new vehicles. After permanent registration the vehicle gets your office's code.`],
        [`What is Faridabad's RTO code?`, `Faridabad has HR-51 (north), HR-29 (Ballabgarh) and HR-87 (Badkhal), and HR-38 for commercial vehicles.`],
      ],
      links: [VAHAN_EN, CHALLAN_EN, PARIVAHAN_EN],
    },
  },
  BR: {
    checked: '2026-12-15',
    hi: {
      h: `बिहार में गाड़ी के काम: रजिस्ट्रेशन, ट्रांसफ़र, लाइसेंस`,
      paras: [
        `हमारी सूची में बिहार के 38 RTO कोड हैं, BR-01 से BR-56 तक, और बिहार में भी 38 ही ज़िले हैं — यानी यहाँ एक ज़िला, एक कोड का सीधा हिसाब है। सबसे पुराने 11 कोड बड़े पुराने केंद्रों के हैं: पटना BR-01, गया BR-02, आरा (भोजपुर) BR-03, छपरा (सारण) BR-04, मोतिहारी BR-05, मुज़फ़्फ़रपुर BR-06, दरभंगा BR-07, मुंगेर BR-08, बेगूसराय BR-09, भागलपुर BR-10 और पूर्णिया BR-11। इसके बाद के ज़िलों को BR-19 (सहरसा) से BR-56 (अरवल) तक के नंबर मिले हैं, और बीच के कई नंबर सूची में ख़ाली हैं।`,
        `कुछ ज़िलों का कोड उनके मुख्यालय के नाम से याद रखना आसान है: बिहार शरीफ़ (नालंदा) BR-21, बेतिया (पश्चिम चंपारण) BR-22, डेहरी (रोहतास) BR-24, हाजीपुर (वैशाली) BR-31, भभुआ (कैमूर) BR-45 और किशनगंज BR-37। सबसे नए कोड छोटे ज़िलों के हैं — शेखपुरा BR-52, लखीसराय BR-53, शिवहर BR-55 और अरवल BR-56।`,
        `राज्य में यह काम परिवहन विभाग, बिहार सरकार देखता है, जिसका दफ़्तर विश्वेश्वरैया भवन, बेली रोड, पटना में है (वेबसाइट state.bihar.gov.in/transport)। विभाग की वेबसाइट के अनुसार (15 दिसंबर 2026 को देखी) उसके पास 38 ज़िला परिवहन पदाधिकारी (DTO) और 9 क्षेत्रीय परिवहन प्राधिकार (RTA) हैं — यानी आम आदमी का काम ज़िले के DTO दफ़्तर में होता है, जबकि परमिट जैसे काम RTA देखते हैं। वेबसाइट पर बिहार लोक सेवाओं का अधिकार अधिनियम (BRTPS) 2011, "मुख्यमंत्री ग्राम परिवहन योजना", नंबर सीरीज़ के आदेश, और संशोधित फ़ीस व टैक्स ढाँचे के नोटिस भी रखे गए हैं।`,
      ],
      steps: [
        [`नई गाड़ी का रजिस्ट्रेशन`, `डीलर Vahan पर रजिस्ट्रेशन करता है और गाड़ी आपके ज़िले के DTO दफ़्तर में दर्ज होती है। गाड़ी उठाने से पहले डीलर से टैक्स की रसीद और आवेदन नंबर ज़रूर लें।`],
        [`ओनरशिप ट्रांसफ़र`, `Vahan पर "Transfer of Ownership" चुनकर फ़ॉर्म 29-30 भरें और फ़ीस ऑनलाइन दें। ज़रूरत हो तो DTO दफ़्तर में कागज़ जमा करें। पूरा तरीका हमारी गाइड "गाड़ी का ओनरशिप ट्रांसफ़र" में है।`],
        [`RC में पता बदलना`, `पटना से मुज़फ़्फ़रपुर जैसे ज़िले बदलने पर Vahan पर "Change of Address" करें। गाड़ी का नंबर वही रहता है, रिकॉर्ड नए ज़िले के DTO के पास चला जाता है।`],
        [`डुप्लीकेट RC`, `RC खोने पर थाने में सनहा (गुमशुदगी) दर्ज कराएँ और उसकी कॉपी के साथ Vahan पर "Duplicate RC" का आवेदन करें।`],
        [`दूसरे राज्य के लिए NOC`, `दिल्ली, पंजाब या किसी और राज्य में नौकरी के लिए गाड़ी ले जाकर वहीं रजिस्टर करानी हो तो अपने DTO से Vahan पर NOC लें। पहले टैक्स और चालान का बकाया साफ़ करें।`],
      ],
      docs: [`आधार कार्ड`, `पते का प्रमाण`, `मूल RC`, `बीमा`, `PUC`, `फ़ॉर्म 29 और 30`, `बैंक का NOC (लोन था तो)`, `थाने की सनहा की कॉपी (डुप्लीकेट RC के लिए)`],
      mistakes: [
        `सेकंड-हैंड बाइक "कागज़ बाद में दे देंगे" कहकर ख़रीद लेना। पैसे देने से पहले Vahan पर मालिक का नाम, लोन और echallan पर चालान देखें।`,
        `बेचने के बाद ट्रांसफ़र न करवाना — गाड़ी से दुर्घटना या चालान हुआ तो नोटिस पुराने मालिक के घर आता है।`,
        `गाड़ी दूसरे राज्य में सालों चलाते रहना और न NOC लेना, न वहाँ रजिस्ट्रेशन करवाना।`,
        `बिचौलिये को पूरा पैसा देकर ऑनलाइन रसीद न लेना। फ़ीस हमेशा Vahan पर ऑनलाइन जमा हो और रसीद आपके पास रहे।`,
      ],
      faq: [
        [`बिहार में RTO के कितने कोड हैं?`, `हमारी सूची में बिहार के 38 कोड हैं, जितने ज़िले हैं उतने ही। सबसे पहला BR-01 पटना का और सबसे नया BR-56 अरवल का है।`],
        [`BR-06 किस ज़िले का नंबर है?`, `BR-06 मुज़फ़्फ़रपुर का कोड है। दरभंगा BR-07 और भागलपुर BR-10 है।`],
        [`बिहार में गाड़ी का काम किस दफ़्तर में होता है?`, `आम तौर पर ज़िले के ज़िला परिवहन पदाधिकारी (DTO) के दफ़्तर में। विभाग की वेबसाइट के अनुसार राज्य में 38 DTO और 9 RTA हैं।`],
        [`बिहार में गाड़ी का नंबर ऑनलाइन कैसे चेक करें?`, `parivahan.gov.in पर "Know Your Vehicle Details" या mParivahan ऐप में पूरा नंबर डालें। गाड़ी का मॉडल, रजिस्ट्रेशन की तारीख़, बीमा और फ़िटनेस की जानकारी दिखती है।`],
      ],
      links: [[`https://state.bihar.gov.in/transport/`, `परिवहन विभाग, बिहार सरकार`], VAHAN_HI, CHALLAN_HI],
    },
    en: {
      h: `Vehicle work in Bihar: registration, transfer, licence`,
      paras: [
        `Our list has 38 RTO codes for Bihar, between BR-01 and BR-56, and Bihar also has 38 districts — so here it is simply one district, one code. The oldest 11 codes belong to the big old centres: Patna BR-01, Gaya BR-02, Arrah (Bhojpur) BR-03, Chhapra (Saran) BR-04, Motihari BR-05, Muzaffarpur BR-06, Darbhanga BR-07, Munger BR-08, Begusarai BR-09, Bhagalpur BR-10 and Purnia BR-11. Later districts got numbers from BR-19 (Saharsa) to BR-56 (Arwal), with several gaps in between.`,
        `Some districts are easier to remember by their headquarters: Bihar Sharif (Nalanda) BR-21, Bettiah (West Champaran) BR-22, Dehri (Rohtas) BR-24, Hajipur (Vaishali) BR-31, Bhabua (Kaimur) BR-45 and Kishanganj BR-37. The newest codes belong to small districts — Sheikhpura BR-52, Lakhisarai BR-53, Sheohar BR-55 and Arwal BR-56.`,
        `The Transport Department, Government of Bihar, runs this work from Vishweshwaraiya Bhawan, Bailey Road, Patna (website state.bihar.gov.in/transport). According to the department's site (seen 15 December 2026), it works through 38 District Transport Officers (DTOs) and 9 Regional Transport Authorities (RTAs) — so an ordinary owner's work is done at the district DTO office, while RTAs handle things like permits. The site also carries the Bihar Right to Public Services Act (BRTPS) 2011, the "Mukhyamantri Gram Parivahan Yojana", number-series orders and notices on the revised fee and tax structure.`,
      ],
      steps: [
        [`New vehicle registration`, `The dealer registers the vehicle on Vahan and it is recorded at your district's DTO office. Before taking delivery, get the tax receipt and application number from the dealer.`],
        [`Ownership transfer`, `Choose "Transfer of Ownership" on Vahan, fill Forms 29 and 30 and pay online. If required, submit the papers at the DTO office. Our guide "Vehicle ownership transfer" explains every step.`],
        [`Address change on the RC`, `When you move district, say from Patna to Muzaffarpur, apply for "Change of Address" on Vahan. The number stays; the record moves to the new district's DTO.`],
        [`Duplicate RC`, `If the RC is lost, file a "sanha" (loss report) at the police station and apply for "Duplicate RC" on Vahan with a copy of it.`],
        [`NOC for another state`, `If you take the vehicle to Delhi, Punjab or another state for work and want it registered there, take an NOC from your DTO on Vahan. Clear tax and challan dues first.`],
      ],
      docs: [`Aadhaar card`, `Address proof`, `Original RC`, `Insurance`, `PUC`, `Forms 29 and 30`, `Bank NOC (if there was a loan)`, `Copy of the police "sanha" (for duplicate RC)`],
      mistakes: [
        `Buying a second-hand bike on the promise that "papers will come later". Before paying, check the owner's name and loan on Vahan and challans on the e-challan portal.`,
        `Not transferring after a sale — if the vehicle has an accident or gets a challan, the notice goes to the old owner.`,
        `Running the vehicle in another state for years without taking an NOC or registering it there.`,
        `Paying a middleman in cash without an online receipt. The fee should always be paid on Vahan, with the receipt in your hands.`,
      ],
      faq: [
        [`How many RTO codes does Bihar have?`, `Our list has 38 codes for Bihar, one for each district. The first, BR-01, is Patna and the newest, BR-56, is Arwal.`],
        [`Which district is BR-06?`, `BR-06 is Muzaffarpur. Darbhanga is BR-07 and Bhagalpur is BR-10.`],
        [`Which office handles vehicle work in Bihar?`, `Usually the District Transport Officer (DTO) office of your district. According to the department's website, the state has 38 DTOs and 9 RTAs.`],
        [`How can I check a Bihar vehicle number online?`, `Enter the full number in "Know Your Vehicle Details" on parivahan.gov.in or in the mParivahan app. You will see the model, registration date, insurance and fitness details.`],
      ],
      links: [[`https://state.bihar.gov.in/transport/`, `Transport Department, Government of Bihar`], VAHAN_EN, CHALLAN_EN],
    },
  },

  TN: {
    checked: '2026-12-15',
    hi: {
      h: `तमिलनाडु में गाड़ी के काम: रजिस्ट्रेशन, ट्रांसफ़र, लाइसेंस`,
      paras: [
        `हमारी सूची में तमिलनाडु के 88 RTO कोड हैं, TN-01 से TN-99 तक। यहाँ कोड बड़े शहरों में दिशा के हिसाब से बँटे हैं। अकेले चेन्नई शहर में 11 कोड हैं — जैसे TN-01 (सेंट्रल, अयनावरम), TN-02 (अन्ना नगर), TN-07 (अड्यार), TN-09 (के.के. नगर), TN-10 (विरुगमबक्कम) और TN-22 (मीनमबक्कम) — और उसके आसपास तांबरम TN-11, पूनमल्ली TN-12, शोलिंगनल्लूर TN-14, कुंद्रत्तूर TN-85 और श्रीपेरुंबुदूर TN-87 हैं।`,
        `दूसरे बड़े शहरों का भी यही हाल है: कोयंबटूर में TN-37 (दक्षिण), TN-38 (उत्तर), TN-66 (सेंट्रल) और TN-99 (पश्चिम); मदुरै में TN-58, TN-59 और TN-64; सेलम में TN-30, TN-54 और TN-90। तमिलनाडु की एक ख़ास बात सरकारी बसों की "N" सीरीज़ है — सूची के अनुसार चेन्नई की MTC और SETC बसें TN 01 N XXXX में दर्ज होती हैं, और TNSTC के हर क्षेत्र की बसें अपने इलाक़े के कोड में N सीरीज़ से (जैसे विल्लुपुरम क्षेत्र की बसें TN-32 में)। सूची में TN-27 (सेलम) को "उपयोग में नहीं" बताया गया है।`,
        `राज्य में यह काम परिवहन और सड़क सुरक्षा आयुक्तालय (Commissionerate of Transport and Road Safety), तमिलनाडु सरकार के पास है, वेबसाइट tnsta.gov.in। 15 दिसंबर 2026 को वेबसाइट पर सरकारी आदेशों के साथ बताया गया था कि आधार को पहचान के रूप में इस्तेमाल करके लर्नर लाइसेंस, ड्राइविंग लाइसेंस का नवीनीकरण और DL में पता बदलना "बिना दफ़्तर गए" (contactless) सेवाओं में आते हैं। साइट पर फ़ैंसी नंबर बुकिंग, MV/ग्रीन टैक्स भुगतान, चेकपोस्ट और Vahan-Sarathi के लिंक भी हैं, और 1974 के तमिलनाडु मोटर वाहन कराधान क़ानून में 2023 के संशोधन (अधिनियम 30/2023) की सूचना भी रखी है — टैक्स की दर वहीं से देखें।`,
      ],
      steps: [
        [`नई गाड़ी का रजिस्ट्रेशन`, `डीलर Vahan पर रजिस्ट्रेशन करता है। अगर ख़ास नंबर चाहिए तो रजिस्ट्रेशन से पहले tnsta.gov.in पर दिए "Fancy Number Booking" लिंक से उपलब्धता देखें।`],
        [`ओनरशिप ट्रांसफ़र`, `Vahan पर "Transfer of Ownership" चुनें, फ़ॉर्म 29-30 भरें और ऑनलाइन फ़ीस दें; ज़रूरत हो तो RTO में कागज़ दिखाएँ। पूरा तरीका हमारी गाइड "गाड़ी का ओनरशिप ट्रांसफ़र" में है।`],
        [`RC में पता बदलना`, `चेन्नई के अंदर भी इलाक़ा बदलने पर RTO बदल सकता है (जैसे अड्यार TN-07 से अन्ना नगर TN-02)। Vahan पर "Change of Address" करें; नंबर वही रहता है।`],
        [`डुप्लीकेट RC`, `पुलिस से गुम हुए दस्तावेज़ की रिपोर्ट लें और Vahan पर "Duplicate RC" का आवेदन करें।`],
        [`दूसरे राज्य के लिए NOC`, `बेंगलुरु या हैदराबाद जैसे शहरों में शिफ़्ट होने वाले लोग अक्सर यह काम टालते हैं। अपने RTO से Vahan पर NOC लें और पहले चालान व टैक्स का बकाया साफ़ करें।`],
      ],
      docs: [`आधार कार्ड`, `पते का प्रमाण`, `मूल RC`, `बीमा`, `PUC`, `फ़ॉर्म 29 और 30`, `बैंक का NOC / फ़ॉर्म 35`],
      mistakes: [
        `चेन्नई में किसी भी नज़दीकी RTO में चले जाना — काम उसी दफ़्तर में होगा जिसमें आपकी गाड़ी या नया पता दर्ज है।`,
        `ग्रीन टैक्स या टैक्स का बकाया देखे बिना पुरानी कमर्शियल गाड़ी ख़रीदना।`,
        `"N" सीरीज़ वाली पुरानी सरकारी बस/गाड़ी नीलामी में लेकर ट्रांसफ़र की प्रक्रिया न समझना।`,
        `DL का पता बदलना जैसे काम के लिए दलाल को पैसे देना, जबकि यह आधार से बिना दफ़्तर गए हो सकता है।`,
      ],
      faq: [
        [`तमिलनाडु में RTO के कितने कोड हैं?`, `हमारी सूची में तमिलनाडु के 88 कोड हैं, TN-01 से TN-99 तक, बीच के कुछ नंबर ख़ाली हैं।`],
        [`चेन्नई के RTO कोड कौन-से हैं?`, `चेन्नई शहर में TN-01 से TN-07, TN-09, TN-10, TN-13 और TN-22 हैं। आसपास तांबरम TN-11, शोलिंगनल्लूर TN-14 और पूनमल्ली TN-12 हैं।`],
        [`TN 01 N वाली गाड़ी किसकी होती है?`, `सूची के अनुसार TN 01 N सीरीज़ में चेन्नई की MTC और SETC की सरकारी बसें दर्ज होती हैं।`],
        [`तमिलनाडु में बिना RTO गए कौन-से काम होते हैं?`, `tnsta.gov.in के अनुसार आधार से लर्नर लाइसेंस, DL नवीनीकरण और DL में पता बदलना बिना दफ़्तर गए हो सकते हैं। गाड़ी की सेवाओं के लिए Vahan देखें।`],
      ],
      links: [[`https://tnsta.gov.in/`, `परिवहन और सड़क सुरक्षा आयुक्तालय, तमिलनाडु`], VAHAN_HI, [`https://sarathi.parivahan.gov.in/`, `Sarathi — लाइसेंस सेवाएँ`]],
    },
    en: {
      h: `Vehicle work in Tamil Nadu: registration, transfer, licence`,
      paras: [
        `Our list has 88 RTO codes for Tamil Nadu, TN-01 to TN-99. In big cities the codes are split by direction. Chennai city alone has 11 — such as TN-01 (Central, Ayanavaram), TN-02 (Anna Nagar), TN-07 (Adyar), TN-09 (K.K. Nagar), TN-10 (Virugambakkam) and TN-22 (Meenambakkam) — and around it are Tambaram TN-11, Poonamallee TN-12, Sholinganallur TN-14, Kundrathur TN-85 and Sriperumbudur TN-87.`,
        `Other big cities follow the same pattern: Coimbatore has TN-37 (south), TN-38 (north), TN-66 (central) and TN-99 (west); Madurai has TN-58, TN-59 and TN-64; Salem has TN-30, TN-54 and TN-90. A Tamil Nadu speciality is the "N" series for government buses — per our list, Chennai's MTC and SETC buses are registered as TN 01 N XXXX, and each TNSTC region's buses use the N series under their local code (Villupuram region buses under TN-32, for example). The list marks TN-27 (Salem) as not in use.`,
        `The Commissionerate of Transport and Road Safety, Government of Tamil Nadu, runs this work, at tnsta.gov.in. On 15 December 2026 the site listed, with government orders, that learner licences, driving licence renewal and change of address in the DL are contactless services using Aadhaar as identity proof. It also links fancy number booking, MV/green tax payment, check-posts and Vahan–Sarathi, and carries notice of the 2023 amendment (Act 30 of 2023) to the Tamil Nadu Motor Vehicles Taxation Act, 1974 — check tax rates there.`,
      ],
      steps: [
        [`New vehicle registration`, `The dealer registers the vehicle on Vahan. If you want a special number, check availability through the "Fancy Number Booking" link on tnsta.gov.in before registration.`],
        [`Ownership transfer`, `Choose "Transfer of Ownership" on Vahan, fill Forms 29 and 30 and pay online; show papers at the RTO if asked. Our guide "Vehicle ownership transfer" has the full process.`],
        [`Address change on the RC`, `Even within Chennai, moving area can change your RTO (Adyar TN-07 to Anna Nagar TN-02, for example). Apply for "Change of Address" on Vahan; the number stays.`],
        [`Duplicate RC`, `Get a lost-document report from the police and apply for "Duplicate RC" on Vahan.`],
        [`NOC for another state`, `People shifting to Bengaluru or Hyderabad often put this off. Take an NOC from your RTO on Vahan after clearing challan and tax dues.`],
      ],
      docs: [`Aadhaar card`, `Address proof`, `Original RC`, `Insurance`, `PUC`, `Forms 29 and 30`, `Bank NOC / Form 35`],
      mistakes: [
        `Walking into any nearby RTO in Chennai — the work is done only at the office where your vehicle or new address is recorded.`,
        `Buying a used commercial vehicle without checking green tax or tax dues.`,
        `Buying an old "N" series government bus or vehicle at auction without understanding the transfer process.`,
        `Paying an agent for things like a DL address change, which can be done with Aadhaar without visiting the office.`,
      ],
      faq: [
        [`How many RTO codes does Tamil Nadu have?`, `Our list has 88 codes for Tamil Nadu, TN-01 to TN-99, with a few numbers unused.`],
        [`What are Chennai's RTO codes?`, `Chennai city has TN-01 to TN-07, TN-09, TN-10, TN-13 and TN-22. Nearby are Tambaram TN-11, Sholinganallur TN-14 and Poonamallee TN-12.`],
        [`Whose vehicles carry TN 01 N?`, `Per our list, the TN 01 N series is used for Chennai's MTC and SETC government buses.`],
        [`Which services in Tamil Nadu need no RTO visit?`, `According to tnsta.gov.in, learner licence, DL renewal and DL address change can be done with Aadhaar without visiting the office. For vehicle services, use Vahan.`],
      ],
      links: [[`https://tnsta.gov.in/`, `Commissionerate of Transport and Road Safety, Tamil Nadu`], VAHAN_EN, [`https://sarathi.parivahan.gov.in/`, `Sarathi — licence services`]],
    },
  },

  CG: {
    checked: '2026-12-15',
    hi: {
      h: `छत्तीसगढ़ में गाड़ी के काम: रजिस्ट्रेशन, ट्रांसफ़र, लाइसेंस`,
      paras: [
        `हमारी सूची में छत्तीसगढ़ के 30 RTO कोड हैं, CG-01 से CG-30 तक, बिना किसी ख़ाली नंबर के। मध्य प्रदेश की तरह यहाँ भी पहले तीन कोड ख़ास हैं: CG-01 राज्यपाल की गाड़ियों के लिए, CG-02 राज्य सरकार की गाड़ियों के लिए और CG-03 पुलिस की गाड़ियों के लिए, और ये तीनों पूरे राज्य में लागू हैं। आम गाड़ियों के कोड CG-04 रायपुर से शुरू होते हैं।`,
        `CG-04 से CG-21 तक ज़्यादातर पुराने ज़िले हैं — रायपुर CG-04, दुर्ग CG-07, राजनांदगांव CG-08, बिलासपुर CG-10, कोरबा CG-12, रायगढ़ CG-13, अंबिकापुर (सरगुजा) CG-15 और जगदलपुर (बस्तर) CG-17। CG-22 से CG-30 बाद में बने ज़िलों को मिले, जैसे बलौदा बाज़ार CG-22, बालोद CG-24, सुकमा CG-26, मुंगेली CG-28 और बलरामपुर CG-30। इसके बाद बने कुछ नए ज़िलों के कोड हमारी सूची में अभी नहीं हैं, इसलिए वहाँ के लोग अपने नज़दीकी ज़िला परिवहन दफ़्तर से कोड पक्का कर लें।`,
        `राज्य में यह काम परिवहन विभाग, छत्तीसगढ़ सरकार के पास है, वेबसाइट cgtransport.gov.in। 15 दिसंबर 2026 को इस वेबसाइट पर ऑनलाइन ई-चालान भरने की हिंदी-अंग्रेज़ी मार्गदर्शिका थी, जो echallan.parivahan.gov.in पर गाड़ी नंबर डालकर चालान देखने और भरने का तरीका बताती है। साथ ही छत्तीसगढ़ लोक सेवा गारंटी अधिनियम, राज्य की इलेक्ट्रिक वाहन (EV) नीति और राजपत्र अधिसूचनाओं के लिंक भी थे — EV पर टैक्स में छूट जैसी बातें वहीं की ताज़ा अधिसूचना से देखें।`,
      ],
      steps: [
        [`नई गाड़ी का रजिस्ट्रेशन`, `डीलर Vahan पर रजिस्ट्रेशन करता है। इलेक्ट्रिक गाड़ी ले रहे हैं तो ख़रीदने से पहले cgtransport.gov.in पर राज्य की EV नीति देख लें और डीलर से पूछें कि उसका फ़ायदा बिल में जुड़ा है या नहीं।`],
        [`ओनरशिप ट्रांसफ़र`, `Vahan पर "Transfer of Ownership" चुनें, फ़ॉर्म 29-30 भरें और फ़ीस ऑनलाइन दें; दफ़्तर बुलाए तो कागज़ दिखाएँ। पूरा तरीका हमारी गाइड "गाड़ी का ओनरशिप ट्रांसफ़र" में है।`],
        [`RC में पता बदलना`, `रायपुर से बिलासपुर जैसे ज़िले बदलने पर Vahan पर "Change of Address" करें। नंबर वही रहता है।`],
        [`डुप्लीकेट RC`, `थाने में गुमशुदगी दर्ज कराकर Vahan पर "Duplicate RC" का आवेदन करें। आवेदन के बाद मिलने वाला नंबर सँभालकर रखें, ताकि Vahan पर "Application Status" से स्थिति देख सकें।`],
        [`दूसरे राज्य के लिए NOC`, `ओडिशा, महाराष्ट्र या किसी दूसरे राज्य में हमेशा के लिए जाने पर अपने ज़िले के परिवहन दफ़्तर से Vahan पर NOC लें। पहले ई-चालान साफ़ करें।`],
      ],
      docs: [`आधार कार्ड`, `पते का प्रमाण`, `मूल RC`, `बीमा`, `PUC`, `फ़ॉर्म 29 और 30`, `बैंक का NOC (लोन था तो)`],
      mistakes: [
        `CG-02 या CG-03 वाली गाड़ी को निजी गाड़ी समझना; ये सरकारी और पुलिस की सीरीज़ हैं।`,
        `नए ज़िले में रहते हुए भी पुराने ज़िले के दफ़्तर का पता देकर आवेदन करना।`,
        `ई-चालान के नाम पर आए अनजान SMS लिंक पर पैसे भर देना। असली चालान देखने और भरने के लिए ख़ुद echallan.parivahan.gov.in खोलें और गाड़ी का नंबर डालें।`,
        `पुरानी गाड़ी ख़रीदते समय Vahan पर लोन (हाइपोथिकेशन) न देखना। रायपुर-दुर्ग-भिलाई जैसे बड़े बाज़ारों में फ़ाइनेंस वाली गाड़ियाँ बहुत बिकती हैं, इसलिए बैंक का NOC ज़रूर माँगें।`,
      ],
      faq: [
        [`छत्तीसगढ़ में RTO के कितने कोड हैं?`, `हमारी सूची में छत्तीसगढ़ के 30 कोड हैं, CG-01 से CG-30 तक। पहले तीन राज्यपाल, सरकार और पुलिस की गाड़ियों के लिए हैं।`],
        [`रायपुर का RTO कोड क्या है?`, `रायपुर का कोड CG-04 है। दुर्ग CG-07 और बिलासपुर CG-10 है।`],
        [`छत्तीसगढ़ में ई-चालान कैसे भरें?`, `परिवहन विभाग की वेबसाइट की मार्गदर्शिका के अनुसार echallan.parivahan.gov.in पर जाकर गाड़ी नंबर और कैप्चा डालें, चालान देखें और ऑनलाइन भुगतान करें।`],
        [`CG-03 नंबर किसका होता है?`, `सूची के अनुसार CG-03 छत्तीसगढ़ पुलिस की गाड़ियों के लिए है, और यह पूरे राज्य में इस्तेमाल होता है।`],
      ],
      links: [[`https://cgtransport.gov.in/`, `परिवहन विभाग, छत्तीसगढ़`], VAHAN_HI, CHALLAN_HI],
    },
    en: {
      h: `Vehicle work in Chhattisgarh: registration, transfer, licence`,
      paras: [
        `Our list has 30 RTO codes for Chhattisgarh, CG-01 to CG-30, with no gaps. As in Madhya Pradesh, the first three are special: CG-01 is for the Governor's vehicles, CG-02 for state government vehicles and CG-03 for police vehicles, all valid across the state. Ordinary codes start with CG-04, Raipur.`,
        `CG-04 to CG-21 are mostly the older districts — Raipur CG-04, Durg CG-07, Rajnandgaon CG-08, Bilaspur CG-10, Korba CG-12, Raigarh CG-13, Ambikapur (Surguja) CG-15 and Jagdalpur (Bastar) CG-17. CG-22 to CG-30 went to districts formed later, such as Baloda Bazar CG-22, Balod CG-24, Sukma CG-26, Mungeli CG-28 and Balrampur CG-30. Codes for some even newer districts are not yet in our list, so people there should confirm their code with the nearest district transport office.`,
        `The Transport Department, Government of Chhattisgarh, runs this work, at cgtransport.gov.in. On 15 December 2026 the site carried a Hindi–English guide to paying e-challans online, explaining how to enter the vehicle number on echallan.parivahan.gov.in, see the challan and pay it. It also linked the Chhattisgarh Lok Seva Guarantee Act, the state's electric vehicle (EV) policy and gazette notifications — check things like EV tax relief in the latest notification there.`,
      ],
      steps: [
        [`New vehicle registration`, `The dealer registers the vehicle on Vahan. If you are buying an electric vehicle, read the state EV policy on cgtransport.gov.in first and ask the dealer whether its benefit is reflected in the bill.`],
        [`Ownership transfer`, `Choose "Transfer of Ownership" on Vahan, fill Forms 29 and 30 and pay online; show papers if the office asks. Our guide "Vehicle ownership transfer" has the full steps.`],
        [`Address change on the RC`, `When moving district, say from Raipur to Bilaspur, apply for "Change of Address" on Vahan. The number stays the same.`],
        [`Duplicate RC`, `Register the loss at the police station and apply for "Duplicate RC" on Vahan. Keep the application number safe so you can follow it under "Application Status" on Vahan.`],
        [`NOC for another state`, `When moving for good to Odisha, Maharashtra or another state, take an NOC from your district transport office on Vahan. Clear e-challans first.`],
      ],
      docs: [`Aadhaar card`, `Address proof`, `Original RC`, `Insurance`, `PUC`, `Forms 29 and 30`, `Bank NOC (if there was a loan)`],
      mistakes: [
        `Mistaking a CG-02 or CG-03 vehicle for a private one; these are government and police series.`,
        `Applying with the old district's office even though you now live in a new district.`,
        `Paying through unknown SMS links that claim to be e-challans. To see and pay a real challan, open echallan.parivahan.gov.in yourself and enter the vehicle number.`,
        `Buying a used vehicle without checking the loan (hypothecation) on Vahan. Financed vehicles change hands often in big markets like Raipur and Durg-Bhilai, so always ask for the bank NOC.`,
      ],
      faq: [
        [`How many RTO codes does Chhattisgarh have?`, `Our list has 30 codes for Chhattisgarh, CG-01 to CG-30. The first three are for the Governor, government and police vehicles.`],
        [`What is Raipur's RTO code?`, `Raipur is CG-04. Durg is CG-07 and Bilaspur is CG-10.`],
        [`How do I pay an e-challan in Chhattisgarh?`, `As the transport department's guide explains, go to echallan.parivahan.gov.in, enter the vehicle number and captcha, view the challan and pay online.`],
        [`Whose vehicles carry CG-03?`, `Per our list, CG-03 is for Chhattisgarh Police vehicles and is used across the state.`],
      ],
      links: [[`https://cgtransport.gov.in/`, `Transport Department, Chhattisgarh`], VAHAN_EN, CHALLAN_EN],
    },
  },
  TG: {
    checked: '2026-12-15',
    hi: {
      h: `तेलंगाना में गाड़ी के काम: रजिस्ट्रेशन, ट्रांसफ़र, लाइसेंस`,
      paras: [
        `हमारी सूची में तेलंगाना के 38 नए कोड (TG-01 से TG-38) हैं, और साथ में 15 पुराने AP कोड भी, जो 2014 में राज्य बनने से पहले की गाड़ियों पर आज भी दिखते हैं — जैसे हैदराबाद के AP-09 से AP-13, रंगारेड्डी के AP-28 और AP-29, और वारंगल का AP-36। नए कोड में हर ज़िले का एक कोड है, पर हैदराबाद पाँच ज़ोन में बँटा है: TG-09 खैरताबाद (सेंट्रल), TG-10 सिकंदराबाद (नॉर्थ), TG-11 मलकपेट (ईस्ट), TG-12 किशनबाग (साउथ) और TG-13 टोलीचौकी (वेस्ट); TG-14 भी हैदराबाद के लिए रखा गया है।`,
        `शहर के आसपास के बड़े इलाक़े अलग कोड में हैं: रंगारेड्डी का अट्टापुर दफ़्तर TG-07 और मेडचल-मलकाजगिरी TG-08। तेलंगाना में बड़े दफ़्तरों के नीचे "सब-एजेंसी" (MVI दफ़्तर) भी हैं — जैसे TG-08 के नीचे उप्पल और कुकटपल्ली, TG-15 (संगारेड्डी) के नीचे पटनचेरु, और TG-28 (कोत्तागुडेम) के नीचे भद्राचलम। यहाँ RTO को आम बोलचाल और सरकारी काग़ज़ों में अक्सर "RTA" (क्षेत्रीय परिवहन प्राधिकरण) कहा जाता है।`,
        `सबसे बड़ा बदलाव 2024 का है: केंद्र सरकार के सड़क परिवहन मंत्रालय की 12 मार्च 2024 की अधिसूचना के बाद तेलंगाना का राज्य कोड TS से बदलकर TG हो गया (समाचार: Siasat, Telangana Today)। यह सिर्फ़ नए रजिस्ट्रेशन पर लागू है — पुरानी TS वाली नंबर प्लेट मान्य हैं, और परिवहन विभाग ने चेतावनी दी है कि अपने मन से प्लेट पर TS की जगह TG लिखवाना ग़लत है, क्योंकि वह नंबर किसी दूसरी असली TG गाड़ी का हो सकता है। विभाग की वेबसाइट transport.telangana.gov.in पर (15 दिसंबर 2026) बताया गया है कि DL का नवीनीकरण और डुप्लीकेट DL "T App Folio" मोबाइल ऐप से बिना RTA दफ़्तर गए हो सकता है; हेल्पलाइन 040-23370081/83/84 (कामकाजी दिनों में सुबह 10 से शाम 6 बजे) दी गई है।`,
      ],
      steps: [
        [`नई गाड़ी का रजिस्ट्रेशन`, `डीलर पहले अस्थायी रजिस्ट्रेशन और फिर पक्का रजिस्ट्रेशन करवाता है; नई गाड़ी को अब TG सीरीज़ का नंबर मिलता है। विभाग की वेबसाइट पर "Number Reservation" का हिस्सा भी है, अगर आप पसंद का नंबर चाहते हैं।`],
        [`ओनरशिप ट्रांसफ़र`, `तेलंगाना की वेबसाइट पर ट्रांसफ़र तीन तरह का बताया गया है: सामान्य (बिक्री), मालिक की मृत्यु पर, और नीलामी में ख़रीदी गाड़ी। अपनी स्थिति वाला विकल्प चुनें और फ़ॉर्म 29-30 के साथ आवेदन करें। सामान्य बिक्री का तरीका हमारी गाइड "गाड़ी का ओनरशिप ट्रांसफ़र" में है।`],
        [`RC में पता बदलना`, `हैदराबाद के अंदर भी ज़ोन बदलने पर दफ़्तर बदल सकता है (जैसे सिकंदराबाद TG-10 से टोलीचौकी TG-13)। "Address Change" का आवेदन करें; गाड़ी का नंबर, चाहे TS हो या TG, वही रहता है।`],
        [`डुप्लीकेट RC`, `पुलिस से गुमशुदगी का प्रमाण लेकर "Duplicate" RC का आवेदन करें। लोन वाली गाड़ी में HP (हायर-परचेज़) का ब्योरा भी देना होता है।`],
        [`दूसरे राज्य के लिए NOC`, `आंध्र प्रदेश, कर्नाटक या कहीं और शिफ़्ट होने पर अपने RTA दफ़्तर से "No Objection Certificate" लें। लोन हो तो पहले "HP Termination" करवाएँ या बैंक की सहमति लें।`],
      ],
      docs: [`आधार कार्ड`, `पते का प्रमाण`, `मूल RC`, `बीमा`, `PUC`, `फ़ॉर्म 29 और 30`, `बैंक का NOC / HP Termination का काग़ज़`, `मृत्यु प्रमाण पत्र और वारिस प्रमाण (मृत्यु पर ट्रांसफ़र के लिए)`],
      mistakes: [
        `अपनी पुरानी TS प्लेट पर ख़ुद TG लिखवा लेना — विभाग ने साफ़ कहा है कि ऐसा न करें, पुरानी TS प्लेट वैध है।`,
        `पुराने AP-09 से AP-13 वाले नंबर को आंध्र प्रदेश की गाड़ी समझ लेना; ये 2014 से पहले के हैदराबाद के नंबर हैं।`,
        `मालिक की मृत्यु के बाद गाड़ी को सामान्य बिक्री की तरह ट्रांसफ़र करने की कोशिश करना; इसके लिए अलग "Death" वाला रास्ता है।`,
        `DL नवीनीकरण के लिए दफ़्तर के चक्कर लगाना, जबकि यह T App Folio से हो सकता है।`,
      ],
      faq: [
        [`तेलंगाना में RTO के कितने कोड हैं?`, `हमारी सूची में तेलंगाना के 38 TG कोड हैं, TG-01 (आदिलाबाद) से TG-38 (नारायणपेट) तक। इसके अलावा 15 पुराने AP कोड पुरानी गाड़ियों पर दिखते हैं।`],
        [`TS से TG कब बदला?`, `सड़क परिवहन मंत्रालय की 12 मार्च 2024 की अधिसूचना के बाद। नई गाड़ियों को TG मिलता है, पुरानी TS प्लेट वैध हैं और उन्हें बदलने की ज़रूरत नहीं।`],
        [`हैदराबाद का RTO कोड क्या है?`, `हैदराबाद के पाँच ज़ोन के कोड TG-09 से TG-13 हैं। रंगारेड्डी (अट्टापुर) TG-07 और मेडचल TG-08 है।`],
        [`T App Folio से क्या काम होता है?`, `तेलंगाना परिवहन विभाग की वेबसाइट के अनुसार इस ऐप से DL का नवीनीकरण और डुप्लीकेट DL बिना RTA दफ़्तर गए हो सकता है।`],
      ],
      links: [[`https://transport.telangana.gov.in/`, `परिवहन विभाग, तेलंगाना`], VAHAN_HI, CHALLAN_HI],
    },
    en: {
      h: `Vehicle work in Telangana: registration, transfer, licence`,
      paras: [
        `Our list has 38 new codes for Telangana (TG-01 to TG-38) plus 15 old AP codes that still appear on vehicles registered before the state was formed in 2014 — such as Hyderabad's AP-09 to AP-13, Ranga Reddy's AP-28 and AP-29, and Warangal's AP-36. Among the new codes each district has one, but Hyderabad is split into five zones: TG-09 Khairatabad (Central), TG-10 Secunderabad (North), TG-11 Malakpet (East), TG-12 Kishanbagh (South) and TG-13 Tolichowki (West); TG-14 is also reserved for Hyderabad.`,
        `The large areas around the city have their own codes: Ranga Reddy's Attapur office is TG-07 and Medchal-Malkajgiri is TG-08. Telangana also has "sub-agencies" (MVI offices) under the bigger offices — Uppal and Kukatpally under TG-08, Patancheru under TG-15 (Sangareddy) and Bhadrachalam under TG-28 (Kothagudem). Locally and in official papers the RTO is often called the "RTA" (Regional Transport Authority).`,
        `The biggest recent change came in 2024: after the Union road transport ministry's notification of 12 March 2024, Telangana's state code changed from TS to TG (reported by Siasat and Telangana Today). It applies only to new registrations — existing TS plates remain valid, and the transport department has warned owners not to repaint TS as TG on their own, because that number may belong to a genuine TG vehicle. The department's site, transport.telangana.gov.in, said on 15 December 2026 that DL renewal and duplicate DL can be done through the "T App Folio" mobile app without visiting the RTA office, and listed helpline numbers 040-23370081/83/84 (10 am–6 pm on working days).`,
      ],
      steps: [
        [`New vehicle registration`, `The dealer handles temporary and then permanent registration; new vehicles now get a TG-series number. The department site also has a "Number Reservation" section if you want a number of your choice.`],
        [`Ownership transfer`, `Telangana's site lists three kinds of transfer: normal (sale), on the owner's death, and for vehicles bought at auction. Pick the one that fits and apply with Forms 29 and 30. Our guide "Vehicle ownership transfer" covers the normal sale case.`],
        [`Address change on the RC`, `Even within Hyderabad, changing zone can change your office (Secunderabad TG-10 to Tolichowki TG-13, for example). Apply for "Address Change"; your number, TS or TG, stays the same.`],
        [`Duplicate RC`, `Get proof of loss from the police and apply for a duplicate RC. For a financed vehicle, give the HP (hire-purchase) details too.`],
        [`NOC for another state`, `When shifting to Andhra Pradesh, Karnataka or elsewhere, take a "No Objection Certificate" from your RTA office. If there is a loan, complete "HP Termination" first or get the bank's consent.`],
      ],
      docs: [`Aadhaar card`, `Address proof`, `Original RC`, `Insurance`, `PUC`, `Forms 29 and 30`, `Bank NOC / HP termination papers`, `Death certificate and legal-heir proof (for transfer on death)`],
      mistakes: [
        `Repainting an old TS plate as TG yourself — the department has clearly said not to; old TS plates are valid.`,
        `Taking an old AP-09 to AP-13 number for an Andhra Pradesh vehicle; these are pre-2014 Hyderabad numbers.`,
        `Trying to transfer a deceased owner's vehicle as a normal sale; there is a separate "Death" route.`,
        `Visiting the office for DL renewal when T App Folio can do it.`,
      ],
      faq: [
        [`How many RTO codes does Telangana have?`, `Our list has 38 TG codes, from TG-01 (Adilabad) to TG-38 (Narayanpet), plus 15 old AP codes still seen on older vehicles.`],
        [`When did TS change to TG?`, `After the road transport ministry's notification of 12 March 2024. New vehicles get TG; old TS plates remain valid and need no change.`],
        [`What is Hyderabad's RTO code?`, `Hyderabad's five zones are TG-09 to TG-13. Ranga Reddy (Attapur) is TG-07 and Medchal is TG-08.`],
        [`What can I do with T App Folio?`, `According to the Telangana transport department website, the app lets you renew your DL and get a duplicate DL without visiting the RTA office.`],
      ],
      links: [[`https://transport.telangana.gov.in/`, `Transport Department, Telangana`], VAHAN_EN, CHALLAN_EN],
    },
  },

  GJ: {
    checked: '2026-12-15',
    hi: {
      h: `गुजरात में गाड़ी के काम: रजिस्ट्रेशन, ट्रांसफ़र, लाइसेंस`,
      paras: [
        `हमारी सूची में गुजरात के 40 कोड हैं, GJ-01 से GJ-40 तक। ज़्यादातर कोड पूरे ज़िले को कवर करते हैं — जैसे मेहसाणा GJ-02, राजकोट GJ-03, भावनगर GJ-04, वडोदरा GJ-06, जामनगर GJ-10 और गांधीनगर GJ-18। पर बड़े शहरों और बड़े ज़िलों को बाँटा गया है: अहमदाबाद शहर में साबरमती के पश्चिमी किनारे वाला हिस्सा GJ-01 (सुभाष ब्रिज) और पूर्वी हिस्सा GJ-27 (वस्त्राल) है, जबकि अहमदाबाद ग्रामीण (बावला, साणंद, विरमगाम) GJ-38 है।`,
        `सूरत में शहर और आसपास के तालुके GJ-05 हैं और पूर्वी सूरत ज़िला (बारडोली) GJ-19। कच्छ भी दो हिस्सों में है — पश्चिम (भुज, मुंद्रा, मांडवी) GJ-12 और पूर्व (अंजार, गांधीधाम, भचाऊ, रापर) GJ-39। सूची में GJ-28 सूरत के लिए और GJ-29 वडोदरा के लिए "आरक्षित, अभी आवंटित नहीं" दिखाए गए हैं। सबसे नया कोड GJ-40 थराद का है, जो नए वाव-थराद ज़िले के लिए है; यह इलाक़ा पहले GJ-08 (पालनपुर) में आता था।`,
        `राज्य में यह काम परिवहन आयुक्त कार्यालय (Commissionerate of Transport), गुजरात सरकार के पास है (वेबसाइट cot.gujarat.gov.in; 15 दिसंबर 2026 को यह साइट तकनीकी गड़बड़ी दिखा रही थी, इसलिए हमने इसका लिंक नहीं दिया)। गाड़ी और लाइसेंस के ऑनलाइन आवेदन राष्ट्रीय Vahan और Sarathi पोर्टल पर गुजरात चुनकर होते हैं। समाचारों के अनुसार (DeshGujarat, जुलाई 2025) परिवहन आयुक्त कार्यालय ने 7 जुलाई 2025 से लर्निंग लाइसेंस को आधार e-KYC वाली "फ़ेसलेस" सेवा बनाया, यानी लर्निंग लाइसेंस का टेस्ट घर से ऑनलाइन दिया जा सकता है।`,
      ],
      steps: [
        [`नई गाड़ी का रजिस्ट्रेशन`, `डीलर Vahan पर रजिस्ट्रेशन करता है। अहमदाबाद में पता नदी के किस किनारे है या ग्रामीण इलाक़ा है, इससे GJ-01, GJ-27 या GJ-38 तय होता है — डीलर को सही पता दें।`],
        [`ओनरशिप ट्रांसफ़र`, `Vahan पर "Transfer of Ownership" चुनें, फ़ॉर्म 29-30 भरें और फ़ीस ऑनलाइन दें। आधार से जुड़े मोबाइल से कई चरण बिना दफ़्तर गए पूरे होते हैं। पूरा तरीका हमारी गाइड "गाड़ी का ओनरशिप ट्रांसफ़र" में है।`],
        [`RC में पता बदलना`, `वडोदरा से सूरत जैसे शहर बदलने पर Vahan पर "Change of Address" करें। नंबर वही रहता है; रिकॉर्ड नए RTO में चला जाता है।`],
        [`डुप्लीकेट RC`, `पुलिस में गुमशुदगी दर्ज कराकर Vahan पर "Duplicate RC" का आवेदन करें।`],
        [`दूसरे राज्य के लिए NOC`, `मुंबई या राजस्थान जैसी जगह हमेशा के लिए जाने पर अपने RTO से Vahan पर NOC लें। चालान और टैक्स का बकाया पहले साफ़ करें।`],
      ],
      docs: [`आधार कार्ड`, `पते का प्रमाण`, `मूल RC`, `बीमा`, `PUC`, `फ़ॉर्म 29 और 30`, `बैंक का NOC / फ़ॉर्म 35`],
      mistakes: [
        `अहमदाबाद में पूर्व-पश्चिम का फ़र्क़ न समझकर ग़लत RTO (GJ-01 या GJ-27) में जाना।`,
        `थराद-वाव इलाक़े के लोगों का पुराने GJ-08 पालनपुर दफ़्तर में आवेदन करना, जबकि अब GJ-40 बन चुका है।`,
        `सेकंड-हैंड गाड़ी ख़रीदते समय Vahan पर लोन और echallan पर चालान न देखना।`,
        `लर्निंग लाइसेंस के लिए एजेंट को पैसे देना, जबकि यह आधार e-KYC से घर बैठे हो सकता है।`,
      ],
      faq: [
        [`गुजरात में RTO के कितने कोड हैं?`, `हमारी सूची में गुजरात के 40 कोड हैं, GJ-01 से GJ-40 तक। इनमें GJ-28 और GJ-29 अभी आवंटित नहीं हैं।`],
        [`अहमदाबाद का RTO कोड क्या है?`, `अहमदाबाद शहर का पश्चिमी हिस्सा GJ-01 और पूर्वी हिस्सा GJ-27 है। अहमदाबाद ग्रामीण (बावला) GJ-38 है।`],
        [`GJ-40 कहाँ का नंबर है?`, `GJ-40 थराद का कोड है, जो वाव-थराद ज़िले के लिए है। यह इलाक़ा पहले GJ-08 (पालनपुर) में आता था।`],
        [`सूरत के RTO कोड कौन-से हैं?`, `सूरत शहर GJ-05 है और बारडोली (पूर्वी सूरत) GJ-19। सूची में GJ-28 सूरत के लिए आरक्षित दिखाया गया है।`],
      ],
      links: [VAHAN_HI, [`https://sarathi.parivahan.gov.in/`, `Sarathi — लाइसेंस सेवाएँ`], CHALLAN_HI],
    },
    en: {
      h: `Vehicle work in Gujarat: registration, transfer, licence`,
      paras: [
        `Our list has 40 codes for Gujarat, GJ-01 to GJ-40. Most codes cover a whole district — Mehsana GJ-02, Rajkot GJ-03, Bhavnagar GJ-04, Vadodara GJ-06, Jamnagar GJ-10 and Gandhinagar GJ-18, for example. Big cities and large districts are split, though: Ahmedabad city's west bank of the Sabarmati is GJ-01 (Subhash Bridge) and the east bank GJ-27 (Vastral), while rural Ahmedabad (Bavla, Sanand, Viramgam) is GJ-38.`,
        `In Surat, the city and nearby talukas are GJ-05 and the eastern part of the district (Bardoli) is GJ-19. Kutch is also split — west (Bhuj, Mundra, Mandvi) is GJ-12 and east (Anjar, Gandhidham, Bhachau, Rapar) GJ-39. The list shows GJ-28 as reserved for Surat and GJ-29 for Vadodara, not yet allotted. The newest code, GJ-40, is Tharad, for the new Vav-Tharad district; this area used to fall under GJ-08 (Palanpur).`,
        `The Commissionerate of Transport, Government of Gujarat, runs this work (website cot.gujarat.gov.in; on 15 December 2026 it was showing a technical error, so we have not linked it). Online vehicle and licence applications go through the national Vahan and Sarathi portals after choosing Gujarat. According to news reports (DeshGujarat, July 2025), the Commissioner of Transport's office made the learning licence a faceless, Aadhaar e-KYC service from 7 July 2025, so the learner test can be taken online from home.`,
      ],
      steps: [
        [`New vehicle registration`, `The dealer registers the vehicle on Vahan. In Ahmedabad, which bank of the river you live on, or whether you are in the rural area, decides GJ-01, GJ-27 or GJ-38 — give the dealer your correct address.`],
        [`Ownership transfer`, `Choose "Transfer of Ownership" on Vahan, fill Forms 29 and 30 and pay online. With an Aadhaar-linked mobile, several steps can be done without visiting the office. Our guide "Vehicle ownership transfer" has the full process.`],
        [`Address change on the RC`, `When moving city, say from Vadodara to Surat, apply for "Change of Address" on Vahan. The number stays; the record moves to the new RTO.`],
        [`Duplicate RC`, `Report the loss to the police and apply for "Duplicate RC" on Vahan.`],
        [`NOC for another state`, `When moving for good to Mumbai, Rajasthan or elsewhere, take an NOC from your RTO on Vahan. Clear challan and tax dues first.`],
      ],
      docs: [`Aadhaar card`, `Address proof`, `Original RC`, `Insurance`, `PUC`, `Forms 29 and 30`, `Bank NOC / Form 35`],
      mistakes: [
        `Going to the wrong Ahmedabad RTO (GJ-01 or GJ-27) without checking the east–west split.`,
        `People in the Tharad–Vav area applying at the old GJ-08 Palanpur office even though GJ-40 now exists.`,
        `Buying a second-hand vehicle without checking the loan on Vahan and challans on the e-challan portal.`,
        `Paying an agent for a learning licence that can be done from home with Aadhaar e-KYC.`,
      ],
      faq: [
        [`How many RTO codes does Gujarat have?`, `Our list has 40 codes for Gujarat, GJ-01 to GJ-40. Of these, GJ-28 and GJ-29 are not yet allotted.`],
        [`What is Ahmedabad's RTO code?`, `The west side of Ahmedabad city is GJ-01 and the east side GJ-27. Rural Ahmedabad (Bavla) is GJ-38.`],
        [`Where is GJ-40 from?`, `GJ-40 is Tharad, for the Vav-Tharad district. The area was earlier under GJ-08 (Palanpur).`],
        [`What are Surat's RTO codes?`, `Surat city is GJ-05 and Bardoli (east Surat) is GJ-19. The list shows GJ-28 as reserved for Surat.`],
      ],
      links: [VAHAN_EN, [`https://sarathi.parivahan.gov.in/`, `Sarathi — licence services`], CHALLAN_EN],
    },
  },

  KA: {
    checked: '2026-12-15',
    hi: {
      h: `कर्नाटक में गाड़ी के काम: रजिस्ट्रेशन, ट्रांसफ़र, लाइसेंस`,
      paras: [
        `हमारी सूची में कर्नाटक के 67 कोड हैं, KA-01 से KA-71 तक (कुछ नंबर ख़ाली)। बेंगलुरु शहरी ज़िले में अकेले 11 कोड हैं: KA-01 (सेंट्रल, HSR लेआउट), KA-02 (वेस्ट, राजाजीनगर), KA-03 (ईस्ट, कस्तूरीनगर), KA-04 (नॉर्थ, यशवंतपुर), KA-05 (साउथ, जयप्रकाश नगर), KA-41 (ज्ञानभारती), KA-50 (येलहंका), KA-51 (इलेक्ट्रॉनिक सिटी), KA-53 (के.आर. पुरम), KA-59 (चंदापुरा) और KA-57 (शांतिनगर), जो सिर्फ़ KSRTC और BMTC की बसों के लिए है। सूची बताती है कि कुछ दफ़्तर अपनी जगह बदल चुके हैं — KA-01 पहले कोरमंगला में था, KA-03 इंदिरानगर में और KA-05 जयनगर में।`,
        `बेंगलुरु के बाहर भी बड़े ज़िलों में कई दफ़्तर हैं। बेलगावी ज़िले में सबसे ज़्यादा छह कोड हैं — बेलगावी KA-22, चिक्कोडी KA-23, बैलहोंगल KA-24, गोकाक KA-49, रामदुर्ग KA-69 और अथणी KA-71। मैसूरु में KA-09 (वेस्ट), KA-55 (ईस्ट) और हुनसूर KA-45 हैं; दक्षिण कन्नड़ में मंगलुरु KA-19, पुत्तूर KA-21 और बंटवाल KA-70; और उत्तर कन्नड़ में कारवार KA-30, सिरसी KA-31, होन्नावर KA-47 व दांडेली KA-65।`,
        `राज्य में यह काम परिवहन विभाग, कर्नाटक सरकार के पास है, वेबसाइट transport.karnataka.gov.in (कन्नड़ और अंग्रेज़ी)। 15 दिसंबर 2026 को वेबसाइट पर HSRP बुकिंग का लिंक था, और सूचना थी कि 1 अप्रैल 2019 से पहले रजिस्टर हुई गाड़ियों पर HSRP लगवाने की सुविधा www.siam.in के ज़रिए दी गई है। विभाग ने एक सूचना में यह भी कहा है कि परिवहन सेवाएँ लेने वाले लोग parivahan.gov.in पर अपना मोबाइल नंबर ज़रूर अपडेट करें, क्योंकि OTP और सूचनाएँ उसी पर आती हैं।`,
      ],
      steps: [
        [`नई गाड़ी का रजिस्ट्रेशन`, `डीलर Vahan पर रजिस्ट्रेशन करता है; नंबर प्लेट (HSRP) लगने तक डीलर से संपर्क बनाए रखें। बेंगलुरु में आपका पता किस RTO (जैसे KA-51 या KA-53) में आता है, यह डीलर से पक्का कर लें।`],
        [`ओनरशिप ट्रांसफ़र`, `Vahan पर "Transfer of Ownership" चुनें, फ़ॉर्म 29-30 भरें और ऑनलाइन फ़ीस दें। ट्रांसफ़र से पहले parivahan.gov.in पर ख़रीदार का मोबाइल नंबर सही हो, वरना OTP अटकेगा। पूरा तरीका हमारी गाइड "गाड़ी का ओनरशिप ट्रांसफ़र" में है।`],
        [`RC में पता बदलना`, `बेंगलुरु के अंदर घर बदलने पर भी RTO बदल सकता है (जैसे HSR लेआउट KA-01 से येलहंका KA-50)। Vahan पर "Change of Address" करें; नंबर नहीं बदलता।`],
        [`डुप्लीकेट RC`, `पुलिस में गुमशुदगी की रिपोर्ट (ऑनलाइन भी) करवाकर Vahan पर "Duplicate RC" का आवेदन करें।`],
        [`दूसरे राज्य के लिए NOC`, `बेंगलुरु में नौकरी बदलकर दूसरे राज्य जाने वाले लोग अपने RTO से Vahan पर NOC लें। आवेदन से पहले चालान और टैक्स का बकाया साफ़ करें।`],
      ],
      docs: [`आधार कार्ड`, `पते का प्रमाण (किराया-नामा भी चलता है)`, `मूल RC`, `बीमा`, `PUC`, `फ़ॉर्म 29 और 30`, `बैंक का NOC / फ़ॉर्म 35`],
      mistakes: [
        `पुरानी गाड़ी पर HSRP के लिए किसी अनजान वेबसाइट पर पैसे भरना; परिवहन विभाग की वेबसाइट पर दिए लिंक से ही बुक करें।`,
        `parivahan.gov.in पर पुराना मोबाइल नंबर रहने देना, जिससे ऑनलाइन सेवाओं का OTP नहीं आता।`,
        `KA-57 वाली गाड़ी को निजी गाड़ी समझना; यह सीरीज़ KSRTC और BMTC बसों की है।`,
        `बेंगलुरु में पुराने पते (जैसे कोरमंगला) पर RTO ढूँढना, जबकि दफ़्तर नई जगह चला गया है।`,
        `दूसरे राज्य की गाड़ी बेंगलुरु में लंबे समय तक चलाना और नियम न जानना — इसकी जानकारी परिवहन विभाग की वेबसाइट से लें।`,
      ],
      faq: [
        [`कर्नाटक में RTO के कितने कोड हैं?`, `हमारी सूची में कर्नाटक के 67 कोड हैं, KA-01 से KA-71 तक। अकेले बेंगलुरु शहरी ज़िले में 11 कोड हैं।`],
        [`बेंगलुरु का RTO कोड क्या है?`, `बेंगलुरु में KA-01 से KA-05, KA-41, KA-50, KA-51, KA-53 और KA-59 हैं; KA-57 सिर्फ़ सरकारी बसों के लिए है।`],
        [`कर्नाटक में पुरानी गाड़ी पर HSRP कैसे लगवाएँ?`, `परिवहन विभाग की वेबसाइट के अनुसार 1 अप्रैल 2019 से पहले की गाड़ियों के लिए HSRP www.siam.in के ज़रिए बुक होती है। वेबसाइट पर "HSRP Booking" का लिंक दिया है।`],
        [`मैसूरु का RTO कोड क्या है?`, `मैसूरु वेस्ट KA-09 और मैसूरु ईस्ट KA-55 है। ज़िले में हुनसूर KA-45 भी है।`],
      ],
      links: [[`https://transport.karnataka.gov.in/`, `परिवहन विभाग, कर्नाटक`], VAHAN_HI, PARIVAHAN_HI],
    },
    en: {
      h: `Vehicle work in Karnataka: registration, transfer, licence`,
      paras: [
        `Our list has 67 codes for Karnataka, KA-01 to KA-71 (a few numbers unused). Bengaluru Urban district alone has 11: KA-01 (Central, HSR Layout), KA-02 (West, Rajajinagar), KA-03 (East, Kasturinagar), KA-04 (North, Yeshwantpur), KA-05 (South, Jayaprakash Nagar), KA-41 (Jnana Bharathi), KA-50 (Yelahanka), KA-51 (Electronic City), KA-53 (K.R. Puram), KA-59 (Chandapura) and KA-57 (Shantinagar), which is only for KSRTC and BMTC buses. The list also notes that some offices have moved — KA-01 used to be in Koramangala, KA-03 in Indiranagar and KA-05 in Jayanagar.`,
        `Outside Bengaluru, large districts have several offices too. Belagavi district has the most, six codes — Belagavi KA-22, Chikkodi KA-23, Bailhongal KA-24, Gokak KA-49, Ramdurg KA-69 and Athani KA-71. Mysuru has KA-09 (West), KA-55 (East) and Hunsur KA-45; Dakshina Kannada has Mangaluru KA-19, Puttur KA-21 and Bantwal KA-70; and Uttara Kannada has Karwar KA-30, Sirsi KA-31, Honnavar KA-47 and Dandeli KA-65.`,
        `The Transport Department, Government of Karnataka, runs this work, at transport.karnataka.gov.in (Kannada and English). On 15 December 2026 the site had an HSRP booking link and a notice that HSRP fitting for vehicles registered before 1 April 2019 is offered through www.siam.in. Another department notice asks everyone using transport services to update their mobile number on parivahan.gov.in, since OTPs and updates go to that number.`,
      ],
      steps: [
        [`New vehicle registration`, `The dealer registers the vehicle on Vahan; stay in touch with the dealer until the HSRP number plate is fitted. In Bengaluru, confirm with the dealer which RTO (such as KA-51 or KA-53) covers your address.`],
        [`Ownership transfer`, `Choose "Transfer of Ownership" on Vahan, fill Forms 29 and 30 and pay online. Before the transfer, make sure the buyer's mobile number is correct on parivahan.gov.in, or the OTP step will fail. Our guide "Vehicle ownership transfer" has the full process.`],
        [`Address change on the RC`, `Even moving within Bengaluru can change your RTO (HSR Layout KA-01 to Yelahanka KA-50, for example). Apply for "Change of Address" on Vahan; the number does not change.`],
        [`Duplicate RC`, `File a police loss report (online is possible) and apply for "Duplicate RC" on Vahan.`],
        [`NOC for another state`, `If you leave Bengaluru for a job in another state, take an NOC from your RTO on Vahan. Clear challan and tax dues before applying.`],
      ],
      docs: [`Aadhaar card`, `Address proof (a rent agreement works too)`, `Original RC`, `Insurance`, `PUC`, `Forms 29 and 30`, `Bank NOC / Form 35`],
      mistakes: [
        `Paying for HSRP on an unknown website for an older vehicle; book only through the link on the transport department site.`,
        `Leaving an old mobile number on parivahan.gov.in, so OTPs for online services never arrive.`,
        `Mistaking a KA-57 vehicle for a private one; that series is for KSRTC and BMTC buses.`,
        `Looking for an RTO at its old Bengaluru address (such as Koramangala) after it has moved.`,
        `Driving an other-state vehicle in Bengaluru for a long time without knowing the rules — check them on the transport department site.`,
      ],
      faq: [
        [`How many RTO codes does Karnataka have?`, `Our list has 67 codes for Karnataka, KA-01 to KA-71. Bengaluru Urban district alone has 11.`],
        [`What is Bengaluru's RTO code?`, `Bengaluru has KA-01 to KA-05, KA-41, KA-50, KA-51, KA-53 and KA-59; KA-57 is only for government buses.`],
        [`How do I get HSRP on an old vehicle in Karnataka?`, `According to the transport department site, HSRP for vehicles registered before 1 April 2019 is booked through www.siam.in. The site has an "HSRP Booking" link.`],
        [`What is Mysuru's RTO code?`, `Mysuru West is KA-09 and Mysuru East is KA-55. The district also has Hunsur KA-45.`],
      ],
      links: [[`https://transport.karnataka.gov.in/`, `Transport Department, Karnataka`], VAHAN_EN, PARIVAHAN_EN],
    },
  },
};

// 29 Dec 2026: the other 22 states/UTs (checked on their official sites on 29 Dec; see each file's header).
export const STATE_GUIDE = { ...GUIDES_NORTH, ...GUIDES_EAST, ...GUIDES_NE, ...GUIDES_SOUTH, ...STATE_GUIDE_15DEC };
