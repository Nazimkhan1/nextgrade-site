/**
 * State guides for the RTO state hub pages (/rto/<state>/, hi + en): Andhra Pradesh, Goa, Puducherry,
 * Dadra & Nagar Haveli and Daman & Diu, Lakshadweep. Written 29 Dec 2026 by the NextGrade team.
 * Code facts come from src/rto-data.mjs. State-specific facts were checked on 29 Dec 2026 on the official pages
 * listed in each guide's links. No fees, tax rates, fines or deadlines are given because they change; readers are
 * sent to the official pages for them.
 * Shape: GUIDES_SOUTH[stateCode] = { checked, hi: {h, paras, steps, docs, mistakes, faq, links}, en: {...} }
 */

// Official national portals
const VAHAN_HI = [`https://vahan.parivahan.gov.in/vahanservice/`, `Vahan — RC से जुड़ी ऑनलाइन सेवाएँ`];
const VAHAN_EN = [`https://vahan.parivahan.gov.in/vahanservice/`, `Vahan — online RC services`];
const SARATHI_HI = [`https://sarathi.parivahan.gov.in/`, `Sarathi — ड्राइविंग लाइसेंस की ऑनलाइन सेवाएँ`];
const SARATHI_EN = [`https://sarathi.parivahan.gov.in/`, `Sarathi — online driving licence services`];
const PARIVAHAN_HI = [`https://parivahan.gov.in/`, `परिवहन सेवा (parivahan.gov.in)`];
const PARIVAHAN_EN = [`https://parivahan.gov.in/`, `Parivahan Sewa (parivahan.gov.in)`];
const CHALLAN_HI = [`https://echallan.parivahan.gov.in/`, `ई-चालान देखें और भरें`];
const CHALLAN_EN = [`https://echallan.parivahan.gov.in/`, `Check and pay e-challans`];

export const GUIDES_SOUTH = {
  AP: {
    checked: '2026-12-29',
    hi: {
      h: `आंध्र प्रदेश में गाड़ी के काम: रजिस्ट्रेशन, ट्रांसफ़र, लाइसेंस`,
      paras: [
        `हमारी सूची में आंध्र प्रदेश के 13 RTO कोड हैं, जो पुराने 13 ज़िलों के हिसाब से बने थे: अनंतपुरमु AP-02, चित्तूर AP-03, वाईएसआर कडपा AP-04, पूर्वी गोदावरी AP-05 (दफ़्तर काकीनाडा में), गुंटूर AP-07, कृष्णा AP-16 (दफ़्तर विजयवाड़ा में), कुरनूल AP-21, नेल्लोर AP-26, प्रकाशम AP-27, श्रीकाकुलम AP-30, विशाखापत्तनम AP-31, विजयनगरम AP-35 और पश्चिमी गोदावरी AP-37 (दफ़्तर एलुरु में)। सूची के अनुसार विशाखापत्तनम के लिए AP-32, AP-33 और AP-34 भी रखे गए थे, पर ये बहुत कम गाड़ियों को मिले।`,
        `यहाँ एक आम उलझन है: बीच के कई AP नंबर आंध्र प्रदेश के नहीं हैं। 2014 में तेलंगाना बनने से पहले पूरे संयुक्त राज्य का कोड AP था, इसलिए AP-01 (आदिलाबाद), AP-09 से AP-13 (हैदराबाद), AP-15 (करीमनगर), AP-28 और AP-29 (रंगारेड्डी) और AP-36 (वारंगल) जैसे कोड अब तेलंगाना की पुरानी गाड़ियों पर दिखते हैं। आंध्र प्रदेश परिवहन विभाग की वेबसाइट aptransport.org पर ज़िला-कोड की जो तालिका है (29 दिसंबर 2026 को देखी), वह भी इसी संयुक्त दौर की है; उसमें कुछ ज़िलों के एक से ज़्यादा नंबर दिए हैं — पूर्वी गोदावरी 05 और 06, गुंटूर 07 और 08, कृष्णा 16 से 19, पश्चिमी गोदावरी 37 और 38 — और लिखा है कि APSRTC की बसों की सीरीज़ Z से शुरू होती है तथा T, U, V, W, X और Y सीरीज़ सिर्फ़ ट्रांसपोर्ट (कमर्शियल) गाड़ियों के लिए हैं। नई गाड़ियों को मिलने वाली सीरीज़ पुराने ज़िला-कोड से अलग हो सकती है, इसलिए किसी गाड़ी का दफ़्तर जानना हो तो Vahan पर पूरा नंबर डालकर देखें।`,
        `वेबसाइट पर रजिस्ट्रेशन की लगभग हर सेवा का अलग पन्ना है: अस्थायी और पक्का रजिस्ट्रेशन, नवीनीकरण, डुप्लीकेट RC, ओनरशिप ट्रांसफ़र (सामान्य बिक्री, मालिक की मृत्यु, और नीलामी — तीनों अलग), पता बदलना, NOC, HP (लोन) चढ़ाना और हटाना, नंबर रिज़र्वेशन और री-असाइनमेंट। लाइसेंस में लर्नर, पक्का लाइसेंस, क्लास जोड़ना, नवीनीकरण, डुप्लीकेट और इंटरनेशनल ड्राइविंग परमिट दिए हैं। ऑनलाइन आवेदन के लिए साइट विभाग के पोर्टल aprtacitizen.epragathi.org पर भेजती है (29 दिसंबर को यह पोर्टल हमारे नेटवर्क से नहीं खुला), और शिकायत के लिए aprtagrievance.cgg.gov.in का लिंक है। विभाग की संपर्क-सूची में विशाखापत्तनम, गाजुवाका, अनकापल्ली, काकीनाडा, एलुरु, विजयवाड़ा, गुंटूर, तेनाली, नेल्लोर, चित्तूर, मदनपल्ले, कुरनूल, अनंतपुर और हिंदूपुर जैसे दफ़्तर दर्ज हैं।`,
      ],
      steps: [
        [`नई गाड़ी का रजिस्ट्रेशन`, `डीलर पहले अस्थायी रजिस्ट्रेशन करवाता है, फिर पक्का रजिस्ट्रेशन होता है। डीलर को अपना सही पता और आधार से जुड़ा मोबाइल नंबर दें। पसंद का नंबर चाहिए तो विभाग की वेबसाइट पर "Number Reservation" का पन्ना देखें और यह काम पक्के रजिस्ट्रेशन से पहले कर लें।`],
        [`ओनरशिप ट्रांसफ़र`, `विभाग के बताए तरीके में बेचने वाला फ़ॉर्म 29 देकर बिक्री की सूचना देता है और ख़रीदार फ़ॉर्म 30 के साथ RC, बीमा, PUC और (चार-पहिया के लिए) पैन कार्ड जमा करता है। अगर गाड़ी किसी दूसरे दफ़्तर में रजिस्टर्ड थी तो फ़ॉर्म 28 पर NOC भी लगता है। मालिक की मृत्यु या नीलामी वाली गाड़ी के लिए अलग रास्ता चुनें। आम बिक्री का पूरा तरीका हमारी गाइड "गाड़ी का ओनरशिप ट्रांसफ़र" में है।`],
        [`RC में पता बदलना`, `घर बदलने पर फ़ॉर्म 33 से RC में नया पता दर्ज कराएँ; साथ में RC और नए पते का प्रमाण लगता है। गाड़ी का नंबर नहीं बदलता।`],
        [`डुप्लीकेट RC`, `RC खोने पर पहले पुलिस में गुमशुदगी दर्ज कराएँ, फिर "Duplicate" RC का आवेदन करें। लोन वाली गाड़ी में बैंक (HP) का ब्योरा भी देना होता है।`],
        [`दूसरे राज्य के लिए NOC`, `हैदराबाद, बेंगलुरु या चेन्नई जैसी जगह हमेशा के लिए शिफ़्ट होने पर फ़ॉर्म 28 पर उस दफ़्तर से NOC लें जहाँ गाड़ी रजिस्टर्ड है। विभाग के पन्ने के अनुसार इसके साथ RC, बीमा, PUC और टैक्स भरे होने का सबूत लगता है।`],
        [`ड्राइविंग लाइसेंस`, `पहले लर्नर लाइसेंस, फिर टेस्ट देकर पक्का लाइसेंस। आवेदन विभाग के पोर्टल या राष्ट्रीय Sarathi पोर्टल से होता है; नवीनीकरण और डुप्लीकेट भी वहीं से।`],
      ],
      docs: [`आधार कार्ड (मोबाइल नंबर जुड़ा हुआ)`, `पते का प्रमाण`, `मूल RC`, `बीमा प्रमाण पत्र`, `PUC प्रमाण पत्र`, `फ़ॉर्म 29 और 30 (ट्रांसफ़र), फ़ॉर्म 28 (NOC), फ़ॉर्म 33 (पता बदलना)`, `पैन कार्ड (चार-पहिया के ट्रांसफ़र में)`, `बैंक का NOC (अगर लोन था)`],
      mistakes: [
        `AP-09 से AP-13 या AP-28 जैसे नंबर को आंध्र प्रदेश की गाड़ी समझ लेना — ये तेलंगाना (हैदराबाद, रंगारेड्डी) के पुराने कोड हैं।`,
        `पुरानी गाड़ी ख़रीदते समय टैक्स और चालान न देखना। NOC के लिए टैक्स भरे होने का सबूत माँगा जाता है, और पेंडिंग चालान echallan.parivahan.gov.in पर दिख जाते हैं।`,
        `मालिक की मृत्यु के बाद गाड़ी को सामान्य बिक्री वाले रास्ते से ट्रांसफ़र करने की कोशिश करना; विभाग ने इसके लिए अलग प्रक्रिया रखी है।`,
        `बेचने के बाद फ़ॉर्म 29 न देना — जब तक रिकॉर्ड नहीं बदलता, चालान पुराने मालिक के नाम आते रहते हैं।`,
      ],
      faq: [
        [`आंध्र प्रदेश में RTO के कितने कोड हैं?`, `हमारी सूची में 13 कोड हैं, पुराने 13 ज़िलों के हिसाब से — जैसे विशाखापत्तनम AP-31, कृष्णा (विजयवाड़ा) AP-16, गुंटूर AP-07 और चित्तूर AP-03।`],
        [`AP-09 किस राज्य का नंबर है?`, `AP-09 संयुक्त आंध्र प्रदेश के समय हैदराबाद (खैरताबाद) का कोड था। हैदराबाद अब तेलंगाना में है, इसलिए यह गाड़ी तेलंगाना के रिकॉर्ड में होती है।`],
        [`Z या T से शुरू होने वाली सीरीज़ का क्या मतलब है?`, `आंध्र प्रदेश परिवहन विभाग की कोड तालिका के अनुसार Z से शुरू होने वाली सीरीज़ APSRTC बसों की है और T, U, V, W, X, Y सीरीज़ ट्रांसपोर्ट गाड़ियों के लिए रखी गई हैं।`],
        [`ऑनलाइन आवेदन कहाँ करें?`, `विभाग की वेबसाइट aptransport.org हर सेवा के लिए aprtacitizen.epragathi.org पोर्टल पर भेजती है। वह न खुले तो राष्ट्रीय Vahan (RC) और Sarathi (लाइसेंस) पोर्टल पर राज्य के रूप में आंध्र प्रदेश चुनकर देखें।`],
      ],
      links: [[`https://aptransport.org/`, `परिवहन विभाग, आंध्र प्रदेश`], [`https://aptransport.org/html/registration-districtcodes.html`, `आंध्र प्रदेश — ज़िला कोड तालिका`], [`https://aprtacitizen.epragathi.org/`, `AP परिवहन — ऑनलाइन सेवा पोर्टल`], [`http://aprtagrievance.cgg.gov.in/`, `AP परिवहन — शिकायत पोर्टल`], VAHAN_HI, SARATHI_HI, CHALLAN_HI],
    },
    en: {
      h: `Vehicle work in Andhra Pradesh: registration, transfer, licence`,
      paras: [
        `Our list has 13 RTO codes for Andhra Pradesh, one for each of the old 13 districts: Ananthapuramu AP-02, Chittoor AP-03, YSR Kadapa AP-04, East Godavari AP-05 (office in Kakinada), Guntur AP-07, Krishna AP-16 (office in Vijayawada), Kurnool AP-21, Nellore AP-26, Prakasam AP-27, Srikakulam AP-30, Visakhapatnam AP-31, Vizianagaram AP-35 and West Godavari AP-37 (office in Eluru). The list notes that AP-32, AP-33 and AP-34 were also kept for Visakhapatnam, though only a few vehicles got them.`,
        `A common confusion: many AP numbers in between do not belong to Andhra Pradesh. Before Telangana was formed in 2014, the whole undivided state used AP, so codes such as AP-01 (Adilabad), AP-09 to AP-13 (Hyderabad), AP-15 (Karimnagar), AP-28 and AP-29 (Ranga Reddy) and AP-36 (Warangal) now appear on older Telangana vehicles. The district-code table on the AP Transport Department site, aptransport.org (seen on 29 December 2026), also dates from that undivided period. It gives some districts more than one number — East Godavari 05 and 06, Guntur 07 and 08, Krishna 16 to 19, West Godavari 37 and 38 — and says APSRTC buses use series starting with Z, while the T, U, V, W, X and Y series are kept for transport (commercial) vehicles. New vehicles may get a series different from the old district code, so to find a vehicle's office, enter the full number on Vahan.`,
        `The site has a separate page for almost every registration service: temporary and permanent registration, renewal, duplicate RC, ownership transfer (normal sale, death of owner and auction, each handled separately), address change, NOC, adding and removing a loan (HP endorsement and termination), number reservation and reassignment. For licences it lists learner's licence, permanent licence, adding a class, renewal, duplicate and International Driving Permit. For online applications the site sends you to the department's portal, aprtacitizen.epragathi.org (it did not open from our network on 29 December), and links a grievance portal at aprtagrievance.cgg.gov.in. The department's contact directory lists offices at places such as Visakhapatnam, Gajuwaka, Anakapalli, Kakinada, Eluru, Vijayawada, Guntur, Tenali, Nellore, Chittoor, Madanapalle, Kurnool, Anantapur and Hindupur.`,
      ],
      steps: [
        [`New vehicle registration`, `The dealer first gets temporary registration, followed by permanent registration. Give the dealer your correct address and Aadhaar-linked mobile number. If you want a number of your choice, see the "Number Reservation" page on the department site and do it before permanent registration.`],
        [`Ownership transfer`, `As the department describes it, the seller reports the sale on Form 29 and the buyer applies on Form 30 with the RC, insurance, PUC and (for four-wheelers) a PAN card. If the vehicle was registered at another office, an NOC on Form 28 is also needed. Transfers after the owner's death or of auctioned vehicles have their own route. Our guide "Vehicle ownership transfer" covers a normal sale in full.`],
        [`Address change on the RC`, `After moving house, record the new address on the RC with Form 33, attaching the RC and proof of the new address. The number stays the same.`],
        [`Duplicate RC`, `If the RC is lost, first report the loss to the police, then apply for a duplicate RC. For a financed vehicle, give the bank (HP) details too.`],
        [`NOC for another state`, `When moving for good to Hyderabad, Bengaluru, Chennai or elsewhere, apply on Form 28 for an NOC from the office where the vehicle is registered. The department page asks for the RC, insurance, PUC and proof that the vehicle tax is paid up to date.`],
        [`Driving licence`, `First a learner's licence, then a test for the permanent licence. Apply through the department portal or the national Sarathi portal; renewal and duplicate licences are handled there too.`],
      ],
      docs: [`Aadhaar card (with mobile number linked)`, `Address proof`, `Original RC`, `Insurance certificate`, `PUC certificate`, `Forms 29 and 30 (transfer), Form 28 (NOC), Form 33 (address change)`, `PAN card (for four-wheeler transfers)`, `Bank NOC (if there was a loan)`],
      mistakes: [
        `Taking an AP-09 to AP-13 or AP-28 number for an Andhra Pradesh vehicle — these are old Telangana (Hyderabad, Ranga Reddy) codes.`,
        `Buying a used vehicle without checking tax and challans. An NOC needs proof that tax is paid, and pending challans show up on echallan.parivahan.gov.in.`,
        `Transferring a deceased owner's vehicle through the normal-sale route; the department has a separate process for it.`,
        `Not filing Form 29 after selling — until the record changes, challans keep coming to the old owner.`,
      ],
      faq: [
        [`How many RTO codes does Andhra Pradesh have?`, `Our list has 13 codes, one per old district — for example Visakhapatnam AP-31, Krishna (Vijayawada) AP-16, Guntur AP-07 and Chittoor AP-03.`],
        [`Which state does AP-09 belong to?`, `AP-09 was Hyderabad (Khairatabad) in undivided Andhra Pradesh. Hyderabad is now in Telangana, so such a vehicle sits in Telangana's records.`],
        [`What do series starting with Z or T mean?`, `According to the AP Transport Department's code table, series starting with Z are for APSRTC buses, and the T, U, V, W, X and Y series are kept for transport vehicles.`],
        [`Where do I apply online?`, `The department site, aptransport.org, sends each service to the aprtacitizen.epragathi.org portal. If that does not open, try the national Vahan (RC) and Sarathi (licence) portals and pick Andhra Pradesh as the state.`],
      ],
      links: [[`https://aptransport.org/`, `Transport Department, Andhra Pradesh`], [`https://aptransport.org/html/registration-districtcodes.html`, `Andhra Pradesh — district code table`], [`https://aprtacitizen.epragathi.org/`, `AP Transport — online services portal`], [`http://aprtagrievance.cgg.gov.in/`, `AP Transport — grievance portal`], VAHAN_EN, SARATHI_EN, CHALLAN_EN],
    },
  },

  GA: {
    checked: '2026-12-29',
    hi: {
      h: `गोवा में गाड़ी के काम: रजिस्ट्रेशन, ट्रांसफ़र, लाइसेंस`,
      paras: [
        `हमारी सूची में गोवा के 12 RTO कोड हैं, GA-01 से GA-12 तक। गोवा में कोड ज़िले के बजाय तालुका के हिसाब से बँटे हैं: GA-03 म्हापसा (बार्देज़), GA-04 बिचोलिम (बिचोलिम और सत्तरी), GA-05 पोंडा, GA-06 वास्को-द-गामा (मुरगाँव), GA-07 पणजी (तिसवाड़ी), GA-08 मडगाँव (सालसेत), GA-09 केपे (केपे और सांगे), GA-10 काणकोण, GA-11 पेरनेम और GA-12 धारबांदोड़ा। सूची के अनुसार पुराने ज़िला-स्तर के कोड GA-01 (उत्तर गोवा, पणजी) और GA-02 (दक्षिण गोवा, मडगाँव) अब इस्तेमाल में नहीं हैं, पर पुरानी गाड़ियों पर ये दिख सकते हैं।`,
        `यह काम गोवा सरकार का परिवहन विभाग (Directorate of Transport) देखता है, जिसकी वेबसाइट goatransport.gov.in है। 29 दिसंबर 2026 को वहाँ "Online Services" में गाड़ी का रजिस्ट्रेशन, फ़ैंसी नंबर बुकिंग, MV टैक्स जानना और भरना, परमिट, ड्राइविंग लाइसेंस, गाड़ी/लाइसेंस/परमिट की जानकारी, चालान देखना और ऑनलाइन भरना, ट्रेड सर्टिफ़िकेट और HSRP प्लेट के लिंक थे। रजिस्ट्रेशन का लिंक Vahan पर और लाइसेंस का लिंक Sarathi पर जाता है। साइट पर कोई हेल्पलाइन नंबर नहीं दिखा, सिर्फ़ सहायता के लिए एक ईमेल दिया है।`,
      ],
      steps: [
        [`नई गाड़ी का रजिस्ट्रेशन`, `डीलर Vahan पर रजिस्ट्रेशन करता है, और आपके पते वाले तालुका का दफ़्तर चुना जाता है — जैसे बार्देज़ में रहते हैं तो म्हापसा (GA-03)। पसंद का नंबर चाहिए तो विभाग की साइट पर "Fancy Number Booking Portal" देखें।`],
        [`ओनरशिप ट्रांसफ़र`, `Vahan पर "Transfer of Ownership" चुनें, फ़ॉर्म 29-30 भरें और फ़ीस ऑनलाइन दें; ज़रूरत हो तो कागज़ अपने तालुका के दफ़्तर में दिखाएँ। पूरा तरीका हमारी गाइड "गाड़ी का ओनरशिप ट्रांसफ़र" में है।`],
        [`RC में पता बदलना`, `पणजी से मडगाँव जैसे तालुका बदलने पर Vahan पर "Change of Address" करें। नंबर वही रहता है, बस रिकॉर्ड नए तालुका के दफ़्तर में चला जाता है।`],
        [`दूसरे राज्य के लिए NOC`, `गाड़ी लेकर महाराष्ट्र या कर्नाटक जैसे राज्य में हमेशा के लिए जा रहे हैं तो Vahan पर NOC का आवेदन करें। पहले टैक्स और चालान साफ़ कर लें।`],
        [`लाइसेंस और चालान`, `लाइसेंस का काम Sarathi पर होता है। विभाग की साइट पर "Know Your Challan Details" और "Online Payment of Challans" के लिंक भी हैं।`],
      ],
      docs: [`आधार कार्ड`, `पते का प्रमाण`, `मूल RC`, `बीमा`, `PUC प्रमाण पत्र`, `फ़ॉर्म 29 और 30 (ट्रांसफ़र)`, `बैंक का NOC (अगर लोन था)`],
      mistakes: [
        `सिर्फ़ ज़िला देखकर दफ़्तर मान लेना — गोवा में दफ़्तर तालुका के हिसाब से है, इसलिए उत्तर गोवा में भी पणजी (GA-07), म्हापसा (GA-03) या पेरनेम (GA-11) अलग-अलग दफ़्तर हैं।`,
        `HSRP के लिए बिना जाँचे पैसे भर देना। 29 दिसंबर को विभाग की साइट का HSRP लिंक एक निजी कंपनी की वेबसाइट पर जा रहा था; भुगतान से पहले अपने RTO से पुष्टि कर लें कि वही अधिकृत विक्रेता है।`,
        `किराये (रेंट-अ-बाइक/कैब) के लिए निजी गाड़ी का इस्तेमाल — कमर्शियल काम के लिए परमिट और अलग रजिस्ट्रेशन चाहिए; विभाग की साइट का "Permits" हिस्सा देखें।`,
      ],
      faq: [
        [`गोवा में RTO के कितने कोड हैं?`, `हमारी सूची में 12 कोड हैं, GA-01 से GA-12। इनमें GA-01 और GA-02 अब इस्तेमाल में नहीं हैं; बाक़ी तालुका के हिसाब से हैं।`],
        [`पणजी और मडगाँव का RTO कोड क्या है?`, `पणजी (तिसवाड़ी) GA-07 और मडगाँव (सालसेत) GA-08 है। पुरानी गाड़ियों पर इनके लिए GA-01 और GA-02 दिख सकते हैं।`],
        [`गोवा परिवहन विभाग की वेबसाइट कौन-सी है?`, `goatransport.gov.in। वहाँ से रजिस्ट्रेशन, लाइसेंस, टैक्स, परमिट और चालान की ऑनलाइन सेवाओं तक पहुँचा जा सकता है।`],
      ],
      links: [[`https://www.goatransport.gov.in/`, `परिवहन विभाग, गोवा`], VAHAN_HI, SARATHI_HI, CHALLAN_HI],
    },
    en: {
      h: `Vehicle work in Goa: registration, transfer, licence`,
      paras: [
        `Our list has 12 RTO codes for Goa, GA-01 to GA-12. In Goa the codes follow talukas rather than districts: GA-03 Mapusa (Bardez), GA-04 Bicholim (Bicholim and Sattari), GA-05 Ponda, GA-06 Vasco da Gama (Mormugao), GA-07 Panaji (Tiswadi), GA-08 Margao (Salcette), GA-09 Quepem (Quepem and Sanguem), GA-10 Canacona, GA-11 Pernem and GA-12 Dharbandora. According to the list, the old district-level codes GA-01 (North Goa, Panaji) and GA-02 (South Goa, Margao) are no longer in use, though you will still see them on older vehicles.`,
        `This work is handled by the Department (Directorate) of Transport, Government of Goa, at goatransport.gov.in. On 29 December 2026 its "Online Services" menu had links for vehicle registration, fancy number booking, checking and paying MV tax, permits, driving licences, vehicle/licence/permit details, checking and paying challans, trade certificates and HSRP plates. The registration link goes to Vahan and the licence link to Sarathi. We saw no helpline number on the site, only a support email address.`,
      ],
      steps: [
        [`New vehicle registration`, `The dealer registers the vehicle on Vahan, and the office for your taluka is chosen — for example Mapusa (GA-03) if you live in Bardez. For a number of your choice, see the "Fancy Number Booking Portal" on the department site.`],
        [`Ownership transfer`, `Choose "Transfer of Ownership" on Vahan, fill Forms 29 and 30 and pay online; if asked, show the papers at your taluka office. Our guide "Vehicle ownership transfer" has the full process.`],
        [`Address change on the RC`, `When you move between talukas, say Panaji to Margao, apply for "Change of Address" on Vahan. The number stays the same; the record moves to the new taluka's office.`],
        [`NOC for another state`, `If you are moving the vehicle for good to Maharashtra, Karnataka or another state, apply for an NOC on Vahan. Clear tax and challans first.`],
        [`Licence and challans`, `Licence work happens on Sarathi. The department site also links "Know Your Challan Details" and "Online Payment of Challans".`],
      ],
      docs: [`Aadhaar card`, `Address proof`, `Original RC`, `Insurance`, `PUC certificate`, `Forms 29 and 30 (transfer)`, `Bank NOC (if there was a loan)`],
      mistakes: [
        `Assuming the office from the district alone — Goa's offices go by taluka, so even within North Goa, Panaji (GA-07), Mapusa (GA-03) and Pernem (GA-11) are separate offices.`,
        `Paying for HSRP without checking. On 29 December the HSRP link on the department site led to a private company's website; before paying, confirm with your RTO that it is the authorised vendor.`,
        `Using a private vehicle for rent-a-bike or cab work — commercial use needs a permit and separate registration; see the "Permits" section of the department site.`,
      ],
      faq: [
        [`How many RTO codes does Goa have?`, `Our list has 12 codes, GA-01 to GA-12. GA-01 and GA-02 are no longer in use; the rest follow talukas.`],
        [`What are the RTO codes for Panaji and Margao?`, `Panaji (Tiswadi) is GA-07 and Margao (Salcette) is GA-08. Older vehicles may show GA-01 and GA-02 for these places.`],
        [`What is the Goa transport department's website?`, `goatransport.gov.in. It links to online services for registration, licences, tax, permits and challans.`],
      ],
      links: [[`https://www.goatransport.gov.in/`, `Department of Transport, Goa`], VAHAN_EN, SARATHI_EN, CHALLAN_EN],
    },
  },

  PY: {
    checked: '2026-12-29',
    hi: {
      h: `पुदुचेरी में गाड़ी के काम: रजिस्ट्रेशन, ट्रांसफ़र, लाइसेंस`,
      paras: [
        `हमारी सूची में पुदुचेरी के 5 RTO कोड हैं: PY-01 पुदुचेरी, PY-02 कराईकल, PY-03 माहे, PY-04 यानम और PY-05 ओउलगरेट। पुदुचेरी के चारों हिस्से अलग-अलग राज्यों से घिरे हैं — कराईकल तमिलनाडु में, माहे केरल के पास और यानम आंध्र प्रदेश के पास — इसलिए माहे या यानम की गाड़ी पर PY नंबर देखकर हैरान न हों।`,
        `यह काम पुदुचेरी सरकार का परिवहन विभाग देखता है, जिसकी वेबसाइट transport.py.gov.in है। 29 दिसंबर 2026 को वहाँ लर्नर लाइसेंस/DL/नवीनीकरण के ऑनलाइन आवेदन, DL खोजना, लर्नर लाइसेंस प्रिंट करना, लर्नर टेस्ट का प्रश्न-बैंक और फ़ैंसी नंबर रजिस्ट्रेशन के लिंक थे। विभाग फ़ैंसी नंबरों की ई-नीलामी भी करता है, जिसकी तारीख़ें साइट पर डाली जाती हैं। साइट पर कोई हेल्पलाइन नंबर नहीं दिखा।`,
      ],
      steps: [
        [`नई गाड़ी का रजिस्ट्रेशन`, `डीलर Vahan पर रजिस्ट्रेशन करता है। पसंद का नंबर चाहिए तो विभाग की साइट पर फ़ैंसी नंबर और ई-नीलामी की सूचना देखें।`],
        [`ओनरशिप ट्रांसफ़र`, `Vahan पर "Transfer of Ownership" चुनें, फ़ॉर्म 29-30 भरें और फ़ीस ऑनलाइन दें। पूरा तरीका हमारी गाइड "गाड़ी का ओनरशिप ट्रांसफ़र" में है।`],
        [`RC में पता बदलना या NOC`, `पता बदलने पर Vahan पर "Change of Address" करें। तमिलनाडु या किसी और राज्य में हमेशा के लिए जा रहे हैं तो Vahan से NOC लें; पहले टैक्स और चालान साफ़ कर लें।`],
        [`ड्राइविंग लाइसेंस`, `विभाग की साइट पर "Apply Online LLR/DL/REN" से लर्नर, पक्के लाइसेंस और नवीनीकरण का आवेदन होता है। लर्नर टेस्ट से पहले साइट पर दिया प्रश्न-बैंक पढ़ लें।`],
      ],
      docs: [`आधार कार्ड`, `पते का प्रमाण`, `मूल RC`, `बीमा`, `PUC प्रमाण पत्र`, `फ़ॉर्म 29 और 30 (ट्रांसफ़र)`],
      mistakes: [
        `PY-05 (ओउलगरेट) और PY-01 (पुदुचेरी) को एक ही दफ़्तर समझ लेना — सूची में ये अलग कोड हैं, आवेदन से पहले देखें कि आपका पता किसमें आता है।`,
        `पुरानी गाड़ी ख़रीदते समय echallan.parivahan.gov.in पर चालान न देखना।`,
        `लर्नर टेस्ट बिना तैयारी के देना, जबकि विभाग ने प्रश्न-बैंक मुफ़्त में दिया है।`,
      ],
      faq: [
        [`पुदुचेरी में RTO के कितने कोड हैं?`, `हमारी सूची में 5 कोड हैं: PY-01 पुदुचेरी, PY-02 कराईकल, PY-03 माहे, PY-04 यानम और PY-05 ओउलगरेट।`],
        [`माहे की गाड़ी का कोड क्या है?`, `माहे का कोड PY-03 है। माहे केरल के पास है, पर वह पुदुचेरी का हिस्सा है।`],
        [`पुदुचेरी में लाइसेंस का आवेदन कहाँ करें?`, `परिवहन विभाग की साइट transport.py.gov.in पर "Apply Online LLR/DL/REN" का लिंक है; राष्ट्रीय Sarathi पोर्टल पर भी पुदुचेरी चुनकर आवेदन हो सकता है।`],
      ],
      links: [[`https://transport.py.gov.in/`, `परिवहन विभाग, पुदुचेरी`], VAHAN_HI, SARATHI_HI, CHALLAN_HI],
    },
    en: {
      h: `Vehicle work in Puducherry: registration, transfer, licence`,
      paras: [
        `Our list has 5 RTO codes for Puducherry: PY-01 Puducherry, PY-02 Karaikal, PY-03 Mahe, PY-04 Yanam and PY-05 Oulgaret. Puducherry's four parts sit inside or next to other states — Karaikal in Tamil Nadu, Mahe near Kerala and Yanam near Andhra Pradesh — so a PY number on a vehicle in Mahe or Yanam is normal.`,
        `This work is handled by the Transport Department, Government of Puducherry, at transport.py.gov.in. On 29 December 2026 the site had links to apply online for a learner's licence, DL or renewal, to search a DL, to print a learner's licence, a question bank for the learner's test, and fancy number registration. The department also runs e-auctions for fancy numbers, with dates posted on the site. We saw no helpline number on the site.`,
      ],
      steps: [
        [`New vehicle registration`, `The dealer registers the vehicle on Vahan. For a number of your choice, watch the department site for fancy number and e-auction notices.`],
        [`Ownership transfer`, `Choose "Transfer of Ownership" on Vahan, fill Forms 29 and 30 and pay online. Our guide "Vehicle ownership transfer" has the full process.`],
        [`Address change or NOC`, `After moving, apply for "Change of Address" on Vahan. If you are moving to Tamil Nadu or another state for good, take an NOC on Vahan; clear tax and challans first.`],
        [`Driving licence`, `Use "Apply Online LLR/DL/REN" on the department site for a learner's licence, permanent licence or renewal. Go through the question bank on the site before the learner's test.`],
      ],
      docs: [`Aadhaar card`, `Address proof`, `Original RC`, `Insurance`, `PUC certificate`, `Forms 29 and 30 (transfer)`],
      mistakes: [
        `Treating PY-05 (Oulgaret) and PY-01 (Puducherry) as one office — they are separate codes in the list; check which covers your address before applying.`,
        `Buying a used vehicle without checking challans on echallan.parivahan.gov.in.`,
        `Taking the learner's test unprepared when the department offers a free question bank.`,
      ],
      faq: [
        [`How many RTO codes does Puducherry have?`, `Our list has 5: PY-01 Puducherry, PY-02 Karaikal, PY-03 Mahe, PY-04 Yanam and PY-05 Oulgaret.`],
        [`What is the code for Mahe?`, `Mahe is PY-03. It lies near Kerala but is part of Puducherry.`],
        [`Where do I apply for a licence in Puducherry?`, `The transport department site, transport.py.gov.in, has an "Apply Online LLR/DL/REN" link; you can also apply on the national Sarathi portal by choosing Puducherry.`],
      ],
      links: [[`https://transport.py.gov.in/`, `Transport Department, Puducherry`], VAHAN_EN, SARATHI_EN, CHALLAN_EN],
    },
  },

  DD: {
    checked: '2026-12-29',
    hi: {
      h: `दादरा-नगर हवेली और दमन-दीव में गाड़ी के काम`,
      paras: [
        `हमारी सूची में इस केंद्र-शासित प्रदेश के 3 RTO कोड हैं: DD-01 सिलवासा (दादरा और नगर हवेली ज़िला), DD-02 दीव और DD-03 दमन। सूची के अनुसार दादरा-नगर हवेली और दमन-दीव के एक होने से पहले सिलवासा का कोड DN-09 था, इसलिए पुरानी गाड़ियों पर आज भी DN-09 दिखता है।`,
        `प्रशासन की वेबसाइट ddd.gov.in के "Transport Services" पन्ने पर (29 दिसंबर 2026 को देखा) 12 सेवाएँ दी हैं — लर्नर लाइसेंस, नया DL, डुप्लीकेट DL, DL में पता या फ़ोटो-दस्तख़त बदलना, DL बदलना, डुप्लीकेट RC, NOC, फ़िटनेस नवीनीकरण, लोन (हाइपोथिकेशन) चढ़ाना और हटाना, और नई गाड़ी का रजिस्ट्रेशन — और ये सब राष्ट्रीय parivahan.gov.in पोर्टल पर ले जाती हैं। प्रशासन के SUGAM पोर्टल पर नए DL की सेवा RTO के नाम से दर्ज है और आवेदन Sarathi पर होता है।`,
      ],
      steps: [
        [`नई गाड़ी और ट्रांसफ़र`, `नई गाड़ी का रजिस्ट्रेशन डीलर Vahan पर करता है। पुरानी गाड़ी के ट्रांसफ़र के लिए Vahan पर "Transfer of Ownership" चुनें और फ़ॉर्म 29-30 भरें; तरीका हमारी गाइड "गाड़ी का ओनरशिप ट्रांसफ़र" में है।`],
        [`डुप्लीकेट RC और लोन`, `RC खोने पर पुलिस रिपोर्ट के साथ Vahan पर डुप्लीकेट RC का आवेदन करें। लोन चुकाने के बाद बैंक के NOC के साथ "Hypothecation Termination" करवाएँ।`],
        [`NOC`, `गुजरात या महाराष्ट्र में हमेशा के लिए जा रहे हैं तो Vahan से NOC लें। पहले टैक्स और चालान साफ़ कर लें।`],
        [`ड्राइविंग लाइसेंस`, `लर्नर और नया DL Sarathi पर; प्रशासन की वेबसाइट और SUGAM पोर्टल वहीं का लिंक देते हैं।`],
      ],
      docs: [`आधार कार्ड`, `पते का प्रमाण`, `मूल RC`, `बीमा`, `PUC प्रमाण पत्र`, `फ़ॉर्म 29 और 30 (ट्रांसफ़र)`, `बैंक का NOC (अगर लोन था)`],
      mistakes: [
        `DN-09 वाली गाड़ी को किसी दूसरे राज्य की समझ लेना — यह सिलवासा का पुराना कोड है, जो अब DD-01 है।`,
        `दमन (DD-03) और दीव (DD-02) को एक दफ़्तर मान लेना; दोनों के कोड अलग हैं और दोनों जगहें भी दूर-दूर हैं।`,
        `पुरानी गाड़ी लेते समय echallan.parivahan.gov.in पर चालान न देखना।`,
      ],
      faq: [
        [`DD-01 कहाँ का कोड है?`, `DD-01 सिलवासा (दादरा और नगर हवेली) का है। इससे पहले यहाँ का कोड DN-09 था।`],
        [`दमन और दीव के कोड क्या हैं?`, `हमारी सूची में दमन DD-03 और दीव DD-02 है।`],
        [`ऑनलाइन आवेदन कहाँ करें?`, `ddd.gov.in के "Transport Services" पन्ने से हर सेवा parivahan.gov.in पर खुलती है; RC के काम Vahan पर और लाइसेंस के काम Sarathi पर होते हैं।`],
      ],
      links: [[`https://ddd.gov.in/service/transport-services/`, `DNH और DD प्रशासन — परिवहन सेवाएँ`], [`https://sugam.dddgov.in/od?pn=od_driving_license`, `SUGAM — ड्राइविंग लाइसेंस सेवा`], PARIVAHAN_HI, VAHAN_HI, SARATHI_HI],
    },
    en: {
      h: `Vehicle work in Dadra & Nagar Haveli and Daman & Diu`,
      paras: [
        `Our list has 3 RTO codes for this union territory: DD-01 Silvassa (Dadra and Nagar Haveli district), DD-02 Diu and DD-03 Daman. According to the list, Silvassa used DN-09 before Dadra & Nagar Haveli and Daman & Diu were merged, so older vehicles still show DN-09.`,
        `The "Transport Services" page on the administration's website, ddd.gov.in (seen on 29 December 2026), lists 12 services — learner's licence, new DL, duplicate DL, change of address or photo and signature on a DL, DL replacement, duplicate RC, NOC, fitness renewal, adding and removing a loan (hypothecation) and new vehicle registration — and all of them lead to the national parivahan.gov.in portal. On the administration's SUGAM portal, the new DL service is listed under the RTO, with the application made on Sarathi.`,
      ],
      steps: [
        [`New vehicle and transfer`, `The dealer registers a new vehicle on Vahan. For a used vehicle, choose "Transfer of Ownership" on Vahan and fill Forms 29 and 30; our guide "Vehicle ownership transfer" has the steps.`],
        [`Duplicate RC and loans`, `If the RC is lost, apply for a duplicate RC on Vahan with a police report. Once a loan is repaid, get "Hypothecation Termination" done with the bank's NOC.`],
        [`NOC`, `If you are moving to Gujarat or Maharashtra for good, take an NOC on Vahan. Clear tax and challans first.`],
        [`Driving licence`, `Learner's and new DL applications go through Sarathi; the administration's website and the SUGAM portal both link to it.`],
      ],
      docs: [`Aadhaar card`, `Address proof`, `Original RC`, `Insurance`, `PUC certificate`, `Forms 29 and 30 (transfer)`, `Bank NOC (if there was a loan)`],
      mistakes: [
        `Taking a DN-09 vehicle for one from another state — it is Silvassa's old code, now DD-01.`,
        `Treating Daman (DD-03) and Diu (DD-02) as one office; they have different codes and are far apart.`,
        `Buying a used vehicle without checking challans on echallan.parivahan.gov.in.`,
      ],
      faq: [
        [`Where is DD-01 from?`, `DD-01 is Silvassa (Dadra and Nagar Haveli). Before the merger its code was DN-09.`],
        [`What are the codes for Daman and Diu?`, `In our list Daman is DD-03 and Diu is DD-02.`],
        [`Where do I apply online?`, `Each service on the "Transport Services" page of ddd.gov.in opens on parivahan.gov.in; RC work happens on Vahan and licence work on Sarathi.`],
      ],
      links: [[`https://ddd.gov.in/service/transport-services/`, `DNH & DD administration — transport services`], [`https://sugam.dddgov.in/od?pn=od_driving_license`, `SUGAM — driving licence service`], PARIVAHAN_EN, VAHAN_EN, SARATHI_EN],
    },
  },

  LD: {
    checked: '2026-12-29',
    hi: {
      h: `लक्षद्वीप में गाड़ी के काम: रजिस्ट्रेशन और लाइसेंस`,
      paras: [
        `हमारी सूची में लक्षद्वीप के 9 RTO कोड हैं, लगभग हर बसे हुए द्वीप का एक: LD-01 कवरत्ती, LD-02 अगत्ती, LD-03 अमीनी, LD-04 एंड्रोथ, LD-05 कदमत, LD-06 किल्तान, LD-07 और LD-08 कल्पेनी, और LD-09 मिनिकॉय। सूची में कल्पेनी के सामने दो कोड दर्ज हैं।`,
        `लक्षद्वीप प्रशासन की वेबसाइट पर सड़क परिवहन विभाग के पन्ने (29 दिसंबर 2026 को देखा; पन्ना आख़िरी बार 2021 में अपडेट हुआ था) के अनुसार मोटर व्हीकल इंस्पेक्टर पूरे द्वीप-समूह के लिए लाइसेंसिंग अथॉरिटी और कवरत्ती के लिए रजिस्ट्रेशन अथॉरिटी है, जबकि दूसरे द्वीपों पर वहाँ के SDO या डिप्टी कलेक्टर अपने द्वीप की गाड़ियों का रजिस्ट्रेशन करते हैं। पन्ने पर लिखा है कि लाइसेंस और रजिस्ट्रेशन का काम NIC के Sarathi और Vahan सॉफ़्टवेयर पर होता है और HSRP प्लेट यहाँ 2012 से लागू है। बैटरी वाली गाड़ियों और ई-रिक्शा पर सब्सिडी की योजना का भी ज़िक्र है — अभी चल रही है या नहीं, यह विभाग से पूछ लें।`,
      ],
      steps: [
        [`नई गाड़ी का रजिस्ट्रेशन`, `कवरत्ती में रजिस्ट्रेशन मोटर व्हीकल इंस्पेक्टर के दफ़्तर से होता है, बाक़ी द्वीपों पर अपने द्वीप के SDO/डिप्टी कलेक्टर दफ़्तर से। रिकॉर्ड Vahan पर बनता है, इसलिए RC बाद में Vahan या mParivahan पर देखी जा सकती है।`],
        [`ट्रांसफ़र, पता बदलना, NOC`, `ये काम Vahan पर आवेदन करके और अपने द्वीप के रजिस्ट्रेशन दफ़्तर में कागज़ दिखाकर होते हैं। ट्रांसफ़र के लिए फ़ॉर्म 29-30 लगते हैं; तरीका हमारी गाइड "गाड़ी का ओनरशिप ट्रांसफ़र" में है।`],
        [`ड्राइविंग लाइसेंस`, `लाइसेंस पूरे लक्षद्वीप के लिए मोटर व्हीकल इंस्पेक्टर जारी करता है। आवेदन Sarathi पर लक्षद्वीप चुनकर शुरू करें।`],
      ],
      docs: [`आधार कार्ड`, `पते का प्रमाण`, `बीमा`, `PUC प्रमाण पत्र`, `मूल RC (पुरानी गाड़ी के काम में)`, `फ़ॉर्म 29 और 30 (ट्रांसफ़र)`],
      mistakes: [
        `कवरत्ती के बाहर रहते हुए रजिस्ट्रेशन के लिए कवरत्ती का इंतज़ार करना — अपने द्वीप का SDO/डिप्टी कलेक्टर दफ़्तर ही रजिस्ट्रेशन अथॉरिटी है।`,
        `वेबसाइट पर लिखी सब्सिडी को पक्का मान लेना; पन्ना पुराना है, इसलिए ख़रीद से पहले विभाग से पुष्टि करें।`,
      ],
      faq: [
        [`लक्षद्वीप में RTO के कितने कोड हैं?`, `हमारी सूची में 9 कोड हैं, LD-01 (कवरत्ती) से LD-09 (मिनिकॉय) तक।`],
        [`लक्षद्वीप में लाइसेंस कौन देता है?`, `प्रशासन की वेबसाइट के अनुसार मोटर व्हीकल इंस्पेक्टर पूरे लक्षद्वीप के लिए लाइसेंसिंग अथॉरिटी है।`],
        [`क्या लक्षद्वीप में भी HSRP लगती है?`, `हाँ, विभाग के पन्ने के अनुसार HSRP यहाँ 2012 से लागू है।`],
      ],
      links: [[`https://lakshadweep.gov.in/department-of-road-transport`, `सड़क परिवहन विभाग, लक्षद्वीप`], VAHAN_HI, SARATHI_HI, PARIVAHAN_HI],
    },
    en: {
      h: `Vehicle work in Lakshadweep: registration and licence`,
      paras: [
        `Our list has 9 RTO codes for Lakshadweep, roughly one per inhabited island: LD-01 Kavaratti, LD-02 Agatti, LD-03 Amini, LD-04 Androth, LD-05 Kadmat, LD-06 Kiltan, LD-07 and LD-08 Kalpeni, and LD-09 Minicoy. The list shows two codes against Kalpeni.`,
        `According to the Department of Road Transport page on the Lakshadweep administration's website (seen on 29 December 2026; last updated in 2021), the Motor Vehicle Inspector is the licensing authority for all the islands and the registration authority for Kavaratti, while on other islands the SDO or Deputy Collector registers vehicles of that island. The page says licence and registration work runs on NIC's Sarathi and Vahan software and that HSRP plates have been in force here since 2012. It also mentions subsidy schemes for battery vehicles and e-rickshaws — ask the department whether they are still running.`,
      ],
      steps: [
        [`New vehicle registration`, `In Kavaratti, registration is done by the Motor Vehicle Inspector's office; on other islands, by your island's SDO/Deputy Collector office. The record is created on Vahan, so you can later view the RC on Vahan or mParivahan.`],
        [`Transfer, address change, NOC`, `Apply on Vahan and show the papers at your island's registration office. A transfer needs Forms 29 and 30; our guide "Vehicle ownership transfer" has the steps.`],
        [`Driving licence`, `Licences for all of Lakshadweep are issued by the Motor Vehicle Inspector. Start the application on Sarathi by choosing Lakshadweep.`],
      ],
      docs: [`Aadhaar card`, `Address proof`, `Insurance`, `PUC certificate`, `Original RC (for work on an existing vehicle)`, `Forms 29 and 30 (transfer)`],
      mistakes: [
        `Waiting to go to Kavaratti for registration when you live on another island — your island's SDO/Deputy Collector office is the registration authority.`,
        `Counting on the subsidy shown on the website; the page is old, so confirm with the department before buying.`,
      ],
      faq: [
        [`How many RTO codes does Lakshadweep have?`, `Our list has 9 codes, from LD-01 (Kavaratti) to LD-09 (Minicoy).`],
        [`Who issues driving licences in Lakshadweep?`, `According to the administration's website, the Motor Vehicle Inspector is the licensing authority for all of Lakshadweep.`],
        [`Is HSRP required in Lakshadweep too?`, `Yes. The department page says HSRP has been in force here since 2012.`],
      ],
      links: [[`https://lakshadweep.gov.in/department-of-road-transport`, `Department of Road Transport, Lakshadweep`], VAHAN_EN, SARATHI_EN, PARIVAHAN_EN],
    },
  },
};
