/**
 * Sarkari Guide batch 2, part 4 (15 Dec 2026). Hindi + English. Same shape as src/sarkari-more3.mjs (G4).
 * Topic: RTE Act 2009, Section 12(1)(c) — 25% free seats in private unaided schools.
 * State portals opened and checked on 15 Dec 2026: UP (rte25.upsdc.gov.in), Delhi (ewsadmissions.delhi.gov.in),
 * Maharashtra (student.maharashtra.gov.in/adm_portal), Rajasthan (rajpsp.rajasthan.gov.in), MP (rteportal.mp.gov.in),
 * Bihar (gyandeep-rte.bihar.gov.in), Karnataka (schooleducation.karnataka.gov.in), Haryana (harprathmik.gov.in).
 * Left out on purpose: Gujarat (portal did not load when checked), any income limit, age cut-off or date — they are
 * set by each state every year.
 */
const C = '2026-12-15';
const UP = 'https://rte25.upsdc.gov.in/';
const DSEL = 'https://dsel.education.gov.in/'; // Dept of School Education & Literacy, Govt of India (checked 15 Dec 2026)
const NCPCR = 'https://ncpcr.gov.in/public/';

export const G5 = [
  ['rte-admission', '🎒', [DSEL, DSEL, DSEL, DSEL, DSEL, NCPCR], DSEL, { // national guide: state portals are listed in the text
    checked: C,
    hi: {
      title: 'RTE 25% कोटा एडमिशन — प्राइवेट स्कूल में मुफ़्त सीट: पात्रता, दस्तावेज़, ऑनलाइन फ़ॉर्म, लॉटरी और राज्यों के पोर्टल | NextGrade',
      desc: 'शिक्षा का अधिकार (RTE) क़ानून 2009 की धारा 12(1)(c) के तहत प्राइवेट स्कूलों की 25% सीटों पर मुफ़्त एडमिशन: कौन पात्र है, कौन-से काग़ज़ चाहिए, ऑनलाइन आवेदन, लॉटरी के बाद क्या करें, स्कूल मना करे तो शिकायत कहाँ करें, और बड़े राज्यों के आधिकारिक पोर्टल।',
      h1: '🎒 RTE 25% कोटा: प्राइवेट स्कूल में मुफ़्त एडमिशन कैसे लें',
      intro: [
        'शिक्षा का अधिकार क़ानून (Right of Children to Free and Compulsory Education Act, 2009) की धारा 12(1)(c) कहती है कि बिना सरकारी सहायता वाले प्राइवेट स्कूल अपनी शुरुआती कक्षा की कम से कम 25% सीटें आस-पड़ोस के कमज़ोर वर्ग (EWS) और वंचित समूह के बच्चों को देंगे। जिस स्कूल में प्री-स्कूल (नर्सरी/LKG) से पढ़ाई शुरू होती है, वहाँ यही नियम उस शुरुआती कक्षा पर लागू होता है। ऐसे बच्चे की पढ़ाई प्रारंभिक शिक्षा पूरी होने तक, यानी कक्षा 8 तक, मुफ़्त रहती है; स्कूल की फ़ीस का ख़र्च सरकार नियम के हिसाब से स्कूल को लौटाती है।',
        'यह क़ानून पूरे देश का है, लेकिन इसे चलाने का काम हर राज्य का है। इसलिए आय की सीमा, कौन-से वर्ग शामिल हैं, "पड़ोस" की दूरी, एडमिशन किस कक्षा में होगा, उम्र की कट-ऑफ़ तारीख़ और फ़ॉर्म भरने की तारीख़ें — सब आपका राज्य तय करता है और लगभग हर साल नया नोटिस निकालता है। इस गाइड में हम कोई संख्या अपनी तरफ़ से नहीं लिख रहे; आपके राज्य का उसी साल का नोटिस ही अंतिम माना जाए।',
        'ज़्यादातर बड़े राज्यों में पूरा काम ऑनलाइन होता है: फ़ॉर्म भरना, स्कूल चुनना, कंप्यूटर से लॉटरी, स्कूल का आवंटन (allotment) और फिर बच्चे को लेकर स्कूल में रिपोर्ट करना। इस पेज के "आधिकारिक वेबसाइट खोलें" बटन उत्तर प्रदेश का RTE पोर्टल खोलते हैं; दूसरे राज्यों के पोर्टल नीचे "एक नज़र में" वाली तालिका में हैं, जिन्हें हमने 15 दिसंबर 2026 को खोलकर जाँचा।',
      ],
      quick: [
        ['क़ानून', 'RTE Act 2009, धारा 12(1)(c) — प्राइवेट अनएडेड (गैर-अल्पसंख्यक) स्कूलों में शुरुआती कक्षा की कम से कम 25% सीटें'],
        ['कौन पात्र', 'कमज़ोर वर्ग (राज्य की तय आय-सीमा से कम आय) और वंचित समूह (SC, ST, सामाजिक-शैक्षिक रूप से पिछड़ा वर्ग, दिव्यांग बच्चे और राज्य द्वारा जोड़े गए अन्य वर्ग)'],
        ['फ़ीस', 'कक्षा 8 तक ट्यूशन फ़ीस नहीं; आवेदन मुफ़्त होता है'],
        ['आम समय', 'कई राज्यों में फ़ॉर्म जनवरी से मार्च के बीच, कुछ में अप्रैल तक — हर साल का नोटिस देखें'],
        ['उत्तर प्रदेश', 'rte25.upsdc.gov.in'],
        ['दिल्ली', 'ewsadmissions.delhi.gov.in (शिक्षा निदेशालय, EWS/DG एडमिशन)'],
        ['महाराष्ट्र', 'student.maharashtra.gov.in/adm_portal (RTE 25% Admission Portal)'],
        ['राजस्थान', 'rajpsp.rajasthan.gov.in (RTE पोर्टल)'],
        ['मध्य प्रदेश', 'rteportal.mp.gov.in'],
        ['बिहार', 'gyandeep-rte.bihar.gov.in (ज्ञानदीप पोर्टल)'],
        ['कर्नाटक', 'schooleducation.karnataka.gov.in (स्कूल शिक्षा विभाग की साइट पर RTE सेक्शन)'],
        ['हरियाणा', 'harprathmik.gov.in (प्रारंभिक शिक्षा विभाग; RTE नोटिस और आवेदन लिंक यहीं)'],
        ['बाक़ी राज्य', 'अपने राज्य के स्कूल शिक्षा विभाग की आधिकारिक वेबसाइट'],
      ],
      docs: [
        'बच्चे का जन्म प्रमाण पत्र (क़ानून कहता है कि उम्र का सबूत न होने पर एडमिशन से मना नहीं किया जा सकता; कई राज्य अस्पताल/आँगनवाड़ी का रिकॉर्ड या माता-पिता का शपथ-पत्र भी मानते हैं)',
        'आय प्रमाण पत्र — EWS श्रेणी के लिए, तहसील/सक्षम अधिकारी का बना हुआ और राज्य जितना नया माँगे उतना नया',
        'जाति प्रमाण पत्र — सिर्फ़ तब, जब आप SC/ST/OBC जैसे वंचित समूह में आवेदन कर रहे हों',
        'निवास/पते का प्रमाण — जैसे राशन कार्ड, बिजली का बिल, वोटर कार्ड या राज्य जो माने; पता स्कूल से दूरी तय करता है',
        'आधार — अगर आपका राज्य माँगता है (बच्चे का और/या माता-पिता का)',
        'बच्चे की हाल की पासपोर्ट साइज़ फ़ोटो',
        'दिव्यांगता, अनाथ होने या किसी विशेष श्रेणी में हों तो उसका प्रमाण पत्र (राज्य के नियम के अनुसार)',
        'चालू मोबाइल नंबर — लॉटरी और आवंटन की सूचना अक्सर SMS से आती है',
      ],
      steps: [
        ['राज्य का नोटिस पढ़ें और पात्रता जाँचें', 'अपने राज्य के RTE पोर्टल या स्कूल शिक्षा विभाग की वेबसाइट पर इस साल का नोटिस खोलें। उसमें आय की सीमा, शामिल वर्ग, एडमिशन वाली कक्षा (नर्सरी, LKG या कक्षा 1), उम्र की कट-ऑफ़ तारीख़ और फ़ॉर्म की आख़िरी तारीख़ लिखी होती है। अपने बच्चे की जन्मतिथि से मिलान करें कि वह किस कक्षा के लिए पात्र है। उम्र का नियम हर राज्य में अलग है, इसलिए पड़ोसी या रिश्तेदार के राज्य वाली जानकारी पर भरोसा न करें।', ['बच्चे की जन्मतिथि', 'परिवार की सालाना आय', 'श्रेणी: EWS या वंचित समूह']],
        ['काग़ज़ पहले से तैयार करें', 'आय और जाति प्रमाण पत्र बनने में समय लगता है, इसलिए फ़ॉर्म खुलने से पहले ही बनवा लें। सभी काग़ज़ों में बच्चे और माता-पिता का नाम, जन्मतिथि और पता एक जैसा हो। फ़ोटो और दस्तावेज़ों को पोर्टल पर बताए साइज़ (KB) में स्कैन करें।', ['प्रमाण पत्रों के नंबर और जारी होने की तारीख़', 'स्कैन की हुई कॉपी']],
        ['पोर्टल पर रजिस्ट्रेशन और फ़ॉर्म', 'पोर्टल पर "नया आवेदन/Registration" चुनें, मोबाइल नंबर से रजिस्टर करें और फ़ॉर्म भरें। ज़्यादातर राज्यों में घर का पता या वार्ड/गाँव चुनते ही पास के पात्र स्कूलों की सूची दिखती है। कुछ राज्य घर की लोकेशन नक़्शे पर भी माँगते हैं, क्योंकि स्कूल की दूरी उसी से तय होती है।', ['बच्चे का नाम, जन्मतिथि, लिंग', 'माता-पिता का नाम और मोबाइल', 'पूरा पता, वार्ड/गाँव', 'श्रेणी और प्रमाण पत्र का ब्योरा']],
        ['स्कूल चुनें और फ़ॉर्म जमा करें', 'सूची में से अपनी पसंद के स्कूल प्राथमिकता के क्रम में चुनें; राज्य जितने स्कूल चुनने दे, उतने चुनना समझदारी है, क्योंकि एक-दो स्कूल चुनने पर लॉटरी में नाम आने की संभावना कम रहती है। दस्तावेज़ अपलोड करें, फ़ॉर्म दोबारा पढ़ें और जमा करें। आवेदन नंबर और प्रिंट/PDF सँभालकर रखें।', ['स्कूलों की पसंद का क्रम', 'दस्तावेज़ अपलोड', 'आवेदन नंबर']],
        ['लॉटरी और स्कूल आवंटन', 'तय तारीख़ पर कंप्यूटर से लॉटरी निकलती है। कई राज्य एक से ज़्यादा चरण चलाते हैं और हर चरण के बाद लॉटरी होती है। नतीजा पोर्टल पर आवेदन नंबर से दिखता है और अक्सर SMS भी आता है। स्कूल मिलने पर आवंटन पत्र (allotment letter) डाउनलोड करें।', ['आवेदन नंबर', 'जन्मतिथि या मोबाइल OTP']],
        ['स्कूल में रिपोर्ट करें; मना करें तो शिकायत', 'आवंटन पत्र और सभी असली काग़ज़ लेकर तय तारीख़ों के भीतर स्कूल जाएँ। स्कूल दस्तावेज़ जाँचकर एडमिशन करता है। स्कूल बिना वजह मना करे, फ़ीस या डोनेशन माँगे, या बच्चे/माता-पिता का इंटरव्यू ले, तो उसी दिन लिखित शिकायत ज़िला शिक्षा अधिकारी (UP में बेसिक शिक्षा अधिकारी) या राज्य के RTE सेल/पोर्टल की शिकायत सुविधा पर करें। सुनवाई न हो तो राज्य बाल अधिकार संरक्षण आयोग (SCPCR) या राष्ट्रीय आयोग (NCPCR) में शिकायत दे सकते हैं।', ['आवंटन पत्र', 'असली दस्तावेज़', 'शिकायत में: स्कूल का नाम, तारीख़, क्या कहा गया']],
      ],
      status: 'अपने राज्य के RTE पोर्टल पर "आवेदन की स्थिति/Application Status" या "लॉटरी परिणाम" में आवेदन नंबर डालें। पहले चरण में नाम न आए तो निराश न हों: कई राज्य ख़ाली रह गई सीटों के लिए अगले चरण या प्रतीक्षा सूची चलाते हैं। स्कूल में रिपोर्ट करने की आख़िरी तारीख़ ज़रूर नोट करें, क्योंकि समय पर न पहुँचने से आवंटित सीट दूसरे बच्चे को जा सकती है।',
      reject: [
        'बच्चे की उम्र उस कक्षा की राज्य-तय सीमा में न होना, या ग़लत कक्षा के लिए आवेदन करना',
        'आय प्रमाण पत्र पुराना होना या आय राज्य की सीमा से ज़्यादा होना',
        'फ़ॉर्म में लिखा पता और पते के प्रमाण का पता अलग होना; ग़लत लोकेशन चुनने से दूर के स्कूल दिखना',
        'एक ही बच्चे के कई फ़ॉर्म भरना — कई राज्यों में इससे सारे आवेदन रद्द हो सकते हैं',
        'नाम या जन्मतिथि की वर्तनी काग़ज़ों में अलग-अलग होना',
        'बहुत कम स्कूल चुनना, जिससे लॉटरी में मौक़ा घटता है',
        'आवंटन के बाद तय तारीख़ तक स्कूल में रिपोर्ट न करना',
        'किसी एजेंट या साइबर कैफ़े पर भरोसा करके आवेदन नंबर और पासवर्ड न रखना',
      ],
      faq: [
        ['क्या RTE की सीट पर पूरी पढ़ाई मुफ़्त होती है?', 'क़ानून के तहत चुने गए बच्चे से स्कूल प्रारंभिक शिक्षा (कक्षा 8 तक) की फ़ीस नहीं ले सकता; बदले में सरकार नियम के हिसाब से स्कूल को भुगतान करती है। किताबें, यूनिफ़ॉर्म या दूसरे ख़र्च के बारे में राज्यों के नियम अलग हैं, इसलिए अपने राज्य का नोटिस या ज़िला शिक्षा कार्यालय से पूछें।'],
        ['आय की सीमा कितनी है?', 'यह हर राज्य अलग तय करता है और समय-समय पर बदलता है। अपने राज्य के इसी साल के RTE नोटिस में दी गई सीमा ही देखें। SC/ST जैसे वंचित समूह में आवेदन करने पर कई राज्यों में आय की शर्त अलग होती है या नहीं होती — यह भी नोटिस में लिखा होता है।'],
        ['बच्चा किस कक्षा में और किस उम्र में एडमिशन ले सकता है?', 'एडमिशन स्कूल की शुरुआती कक्षा में होता है — कहीं नर्सरी या LKG, कहीं कक्षा 1। उम्र किस तारीख़ तक कितनी होनी चाहिए, यह राज्य हर साल नोटिस में बताता है। उसी से मिलान करें।'],
        ['क्या हर प्राइवेट स्कूल को RTE सीट देनी होती है?', 'यह नियम बिना सरकारी सहायता वाले गैर-अल्पसंख्यक प्राइवेट स्कूलों पर है। अल्पसंख्यक संस्थान इसके दायरे से बाहर हैं। पोर्टल पर सिर्फ़ वही स्कूल दिखते हैं जिन पर राज्य ने यह नियम लागू माना है।'],
        ['स्कूल ने डोनेशन माँगा या एडमिशन से मना कर दिया, अब क्या करें?', 'RTE क़ानून कैपिटेशन फ़ीस (डोनेशन) और बच्चे या माता-पिता की स्क्रीनिंग/इंटरव्यू पर रोक लगाता है। आवंटन पत्र की कॉपी के साथ ज़िला शिक्षा अधिकारी को लिखित शिकायत दें और उसकी पावती लें; राज्य के RTE पोर्टल पर शिकायत की सुविधा हो (जैसे दिल्ली के पोर्टल पर "EWS/DG Admission Grievances") तो वहाँ भी दर्ज करें। फिर भी हल न हो तो SCPCR या NCPCR (ncpcr.gov.in) में शिकायत करें।'],
        ['लॉटरी में नाम नहीं आया, तो?', 'अगले चरण या प्रतीक्षा सूची का इंतज़ार करें, अगर आपका राज्य चलाता है। अगले साल उम्र और कक्षा के नियम देखकर फिर आवेदन कर सकते हैं, बशर्ते बच्चा उस साल भी किसी पात्र शुरुआती कक्षा में आता हो। इस बीच सरकारी स्कूल में मुफ़्त एडमिशन का रास्ता हमेशा खुला है।'],
      ],
    },
    en: {
      title: "RTE 25% Quota Admission — Free Seats in Private Schools: Eligibility, Documents, Online Form, Lottery and State Portals | NextGrade",
      desc: "Free admission on the 25% seats in private schools under Section 12(1)(c) of the Right to Education (RTE) Act 2009: who is eligible, documents, applying online, what to do after the lottery, where to complain if a school refuses, and official portals for big states.",
      h1: "🎒 RTE 25% quota: how to get a free seat in a private school",
      intro: [
        "Section 12(1)(c) of the Right of Children to Free and Compulsory Education Act, 2009 (the RTE Act) says that private schools which take no government aid must give at least 25% of the seats in their entry class to children from the weaker section (EWS) and disadvantaged groups living in the neighbourhood. Where a school starts with pre-school (nursery or LKG), the same rule applies to that first class. A child admitted this way studies free until elementary education is complete, that is up to Class 8; the government pays the school back according to the rules.",
        "The law is national, but each state runs the admissions. So the income limit, the groups that count, what “neighbourhood” means in distance, which class the admission is in, the age cut-off date and the form dates are all set by your state, usually in a fresh notice every year. We do not give any of those numbers here; your state's notice for that year is what counts.",
        "In most big states the whole process is online: fill in the form, choose schools, a computer lottery, school allotment, and then taking your child to report at the school. The “Open the official website” buttons on this page open Uttar Pradesh's RTE portal; portals for other states are in the “At a glance” table below. We opened and checked each of them on 15 December 2026.",
      ],
      quick: [
        ["The law", "RTE Act 2009, Section 12(1)(c) — at least 25% of entry-class seats in private unaided (non-minority) schools"],
        ["Who is eligible", "Weaker section (family income below the limit your state sets) and disadvantaged groups (SC, ST, socially and educationally backward classes, children with disabilities, and other groups your state adds)"],
        ["Fees", "No tuition fee up to Class 8; applying is free"],
        ["Usual timing", "Forms open between January and March in many states, in some until April — check that year's notice"],
        ["Uttar Pradesh", "rte25.upsdc.gov.in"],
        ["Delhi", "ewsadmissions.delhi.gov.in (Directorate of Education, EWS/DG admissions)"],
        ["Maharashtra", "student.maharashtra.gov.in/adm_portal (RTE 25% Admission Portal)"],
        ["Rajasthan", "rajpsp.rajasthan.gov.in (RTE portal)"],
        ["Madhya Pradesh", "rteportal.mp.gov.in"],
        ["Bihar", "gyandeep-rte.bihar.gov.in (Gyandeep portal)"],
        ["Karnataka", "schooleducation.karnataka.gov.in (RTE section of the School Education Department site)"],
        ["Haryana", "harprathmik.gov.in (Elementary Education Department; RTE notices and the application link are posted here)"],
        ["Other states", "Your state's school education department website"],
      ],
      docs: [
        "Child's birth certificate (the law says a child cannot be refused admission for lack of age proof; many states also accept a hospital or anganwadi record or a parent's affidavit)",
        "Income certificate — for the EWS category, issued by the tehsil or competent officer and as recent as your state asks",
        "Caste certificate — only if you apply under a disadvantaged group such as SC/ST/OBC",
        "Residence or address proof — such as a ration card, electricity bill, voter card or whatever your state accepts; the address decides which schools are near you",
        "Aadhaar — if your state asks for it (the child's and/or a parent's)",
        "A recent passport-size photo of the child",
        "Certificate for any special category such as disability or orphanhood (as per your state's rules)",
        "A working mobile number — lottery and allotment updates often come by SMS",
      ],
      steps: [
        ["Read your state's notice and check eligibility", "Open this year's notice on your state's RTE portal or school education department website. It lists the income limit, the groups covered, the entry class (nursery, LKG or Class 1), the age cut-off date and the last date for the form. Match your child's date of birth to see which class they qualify for. Age rules differ from state to state, so do not rely on what a neighbour or relative in another state was told.", ["Child's date of birth", "Family's yearly income", "Category: EWS or disadvantaged group"]],
        ["Get the papers ready early", "Income and caste certificates take time, so get them made before the form opens. The child's and parents' names, date of birth and address should match on every paper. Scan the photo and documents to the size (KB) the portal asks for.", ["Certificate numbers and issue dates", "Scanned copies"]],
        ["Register on the portal and fill in the form", "Choose “New application/Registration” on the portal, register with a mobile number and fill in the form. In most states, choosing your address or ward/village shows a list of eligible schools nearby. Some states also ask you to mark your home on a map, because that sets the distance to each school.", ["Child's name, date of birth, gender", "Parents' names and mobile", "Full address, ward/village", "Category and certificate details"]],
        ["Choose schools and submit", "Pick schools from the list in order of preference. Choosing as many as your state allows is sensible, because picking only one or two lowers your chance in the lottery. Upload the documents, read the form again and submit. Keep the application number and a print or PDF safe.", ["Order of school preferences", "Document uploads", "Application number"]],
        ["Lottery and school allotment", "On the set date a computer lottery is run. Many states run more than one round, with a lottery after each. The result shows on the portal against your application number, and an SMS often comes too. If you get a school, download the allotment letter.", ["Application number", "Date of birth or mobile OTP"]],
        ["Report to the school; complain if refused", "Go to the school within the given dates with the allotment letter and all original papers. The school checks the documents and admits the child. If the school refuses without a valid reason, asks for fees or a donation, or interviews the child or parents, make a written complaint the same day to the district education officer (the Basic Shiksha Adhikari in UP) or through the grievance option of your state's RTE cell or portal. If nothing happens, you can complain to the State Commission for Protection of Child Rights (SCPCR) or the National Commission (NCPCR).", ["Allotment letter", "Original documents", "In the complaint: school name, date, what was said"]],
      ],
      status: "On your state's RTE portal, enter the application number under “Application Status” or “Lottery Result”. Do not lose heart if the name is not in the first round: many states run more rounds or a waiting list for seats left empty. Note the last date to report to the school, because missing it can send the allotted seat to another child.",
      reject: [
        "The child's age is outside the state's limit for that class, or the form is for the wrong class",
        "The income certificate is old, or the income is above the state's limit",
        "The address in the form does not match the address proof; a wrong location shows far-away schools",
        "Filling more than one form for the same child — in many states this can cancel all of them",
        "Name or date of birth spelled differently on different papers",
        "Choosing too few schools, which cuts your chance in the lottery",
        "Not reporting to the school by the last date after allotment",
        "Leaving the application number and password with an agent or cyber cafe and not keeping them yourself",
      ],
      faq: [
        ["Is everything free on an RTE seat?", "Under the law, the school cannot charge a selected child fees for elementary education (up to Class 8); the government pays the school as per the rules. Rules on books, uniforms and other costs differ by state, so check your state's notice or ask the district education office."],
        ["What is the income limit?", "Each state sets its own and changes it from time to time. Go by the limit in your state's RTE notice for that year. For disadvantaged groups such as SC/ST, many states have a different income condition or none — the notice says which."],
        ["In which class and at what age can my child be admitted?", "Admission is in the school's entry class — nursery or LKG in some places, Class 1 in others. How old the child must be by which date is given in the state's notice each year. Match your child's date of birth to that."],
        ["Does every private school have to give RTE seats?", "The rule covers private unaided schools that are not minority institutions. Minority institutions are outside it. The portal shows only the schools your state has listed under the rule."],
        ["The school asked for a donation or refused admission. What now?", "The RTE Act bans capitation fees (donations) and any screening or interview of the child or parents. Give a written complaint with a copy of the allotment letter to the district education officer and keep the receipt; if your state's RTE portal has a grievance option (for example “EWS/DG Admission Grievances” on Delhi's portal), file it there too. If it is still not solved, complain to the SCPCR or the NCPCR (ncpcr.gov.in)."],
        ["My child's name did not come in the lottery. What next?", "Wait for the next round or waiting list if your state runs one. Next year you can apply again after checking the age and class rules, as long as your child still fits an eligible entry class that year. Meanwhile, free admission in a government school is always open."],
      ],
    },
  }],
];
