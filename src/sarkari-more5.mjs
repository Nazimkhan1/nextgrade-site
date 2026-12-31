/**
 * Sarkari Guide batch 3 (31 Dec 2026): Census 2027, Phase II (Population Enumeration). Hindi, English, Hinglish.
 * Plan: MY-PLANS/traffic/PLAN-PAGES-2027-01.md ("Census 2027 Hindi guide"). Same shape as src/sarkari-more4.mjs (G5).
 * Every fact is from these official papers, read on 31 Dec 2026:
 *  - Gazette S.O. 5913(E), 30 Oct 2026 (ORGI, censusindia.gov.in nada/catalog/47179): for all States/UTs except Manipur
 *    (until further notice), Goa, UP, Punjab, Uttarakhand, Ladakh and snow-bound HP / J&K — enumeration 25 Jan–28 Feb 2027,
 *    revisional round 1–5 Mar 2027, self-enumeration 10–24 Jan 2027, reference date 00:00 hours of 1 Mar 2027.
 *  - Gazette S.O. 4505(E), 14 Aug 2026 (nada/catalog/47163): the 40 items of the Household Schedule (incl. item 10
 *    "SC/ST/Caste"; Aadhaar, voter ID, mobile "if available").
 *  - PIB backgrounder "Census 2027: India's First Digital Enumeration Exercise", 25 Apr 2026: se.census.gov.in, 16
 *    languages, SE ID shared with the enumerator, Census Act Section 15 confidentiality, caste decision of 30 Apr 2025.
 *  - censusindia.gov.in/census.website (updated 29 Dec 2026): UP/Punjab/Goa/Uttarakhand dates; helpline 1855.
 * Left out on purpose: login details (OTP etc.) that no official page we could read spells out — the page sends people to
 * the user guide on the portal itself.
 */
const C = '2026-12-31';
const SE = 'https://se.census.gov.in/';
const CEN = 'https://censusindia.gov.in/census.website/';

export const G6 = [
  ['census-2027-self-enumeration', '🧮', [CEN, SE, SE, SE, CEN], SE, {
    checked: C,
    hi: {
      title: 'जनगणना 2027: स्व-गणना 10–24 जनवरी, घर-घर गिनती 25 जनवरी से — पूरी गाइड | NextGrade',
      desc: 'जनगणना 2027 का दूसरा चरण: 10 से 24 जनवरी 2027 तक se.census.gov.in पर ख़ुद फ़ॉर्म भरें, 25 जनवरी से 28 फ़रवरी तक गणनाकार घर आएँगे। 40 सवाल कौन-से हैं, SE ID क्या है, कौन-से राज्य अलग हैं और धोखे से कैसे बचें।',
      statusH: '🔍 फ़ॉर्म भरने के बाद क्या होगा',
      rejectH: '❌ ये ग़लतियाँ न करें',
      h1: '🧮 जनगणना 2027: स्व-गणना और घर-घर गिनती की पूरी गाइड',
      intro: [
        'भारत की जनगणना 2027 दो चरणों में हो रही है। पहला चरण — मकान सूचीकरण और आवास जनगणना — 2026 में पूरा हो चुका है। अब दूसरा चरण, यानी जनसंख्या की गणना, होना है। इसमें घर के हर व्यक्ति का नाम, उम्र, पढ़ाई, काम, भाषा, धर्म और जाति जैसी जानकारी दर्ज की जाती है।',
        'भारत के राजपत्र (30 अक्टूबर 2026 की अधिसूचना) के अनुसार ज़्यादातर राज्यों और केंद्र शासित प्रदेशों में गणनाकार 25 जनवरी से 28 फ़रवरी 2027 तक घर-घर आएँगे, और 1 से 5 मार्च 2027 तक छूटे घरों के लिए पुनरीक्षण दौर चलेगा। इससे ठीक पहले, 10 से 24 जनवरी 2027 तक, आप चाहें तो ख़ुद ऑनलाइन फ़ॉर्म भर सकते हैं — इसे स्व-गणना (self-enumeration) कहते हैं। यह पहली बार हो रहा है और पूरी तरह वैकल्पिक है।',
        'जनगणना की संदर्भ तारीख़ 1 मार्च 2027 की रात 00:00 बजे है। यानी गिनती में उस समय की स्थिति मानी जाएगी — जैसे उम्र उसी तारीख़ के हिसाब से। उत्तर प्रदेश, पंजाब, गोवा और उत्तराखंड के बर्फ़ से न ढके इलाक़ों में यह चरण पहले (दिसंबर 2026–जनवरी 2027) कराया गया है, और लद्दाख व हिमाचल-जम्मू-कश्मीर के बर्फ़ीले इलाक़ों में अक्टूबर 2026 की संदर्भ तारीख़ से। मणिपुर की तारीख़ें बाद में घोषित होंगी।',
      ],
      quick: [
        ['स्व-गणना (ख़ुद ऑनलाइन)', '10 जनवरी से 24 जनवरी 2027 — se.census.gov.in पर, 16 भाषाओं में'],
        ['घर-घर गिनती', '25 जनवरी से 28 फ़रवरी 2027'],
        ['पुनरीक्षण दौर', '1 मार्च से 5 मार्च 2027 (छूटे हुए घर और लोग)'],
        ['संदर्भ तारीख़', '1 मार्च 2027, रात 00:00 बजे'],
        ['कितने सवाल', 'हर व्यक्ति के लिए 40 बिंदु (राजपत्र, 14 अगस्त 2026)'],
        ['जाति', 'हाँ — सवाल नंबर 10: अनुसूचित जाति/अनुसूचित जनजाति/जाति'],
        ['फ़ीस', 'कोई फ़ीस नहीं; कोई दस्तावेज़ अपलोड नहीं करना'],
        ['अलग तारीख़ वाले राज्य', 'UP, पंजाब, गोवा, उत्तराखंड: घर-घर गिनती 1 दिसंबर 2026–4 जनवरी 2027, पुनरीक्षण 5–9 जनवरी 2027; मणिपुर: बाद में'],
        ['हेल्पलाइन', 'टोल-फ़्री 1855 (जनगणना वेबसाइट पर दिया गया नंबर)'],
      ],
      docs: [
        'कोई काग़ज़ अपलोड नहीं करना है — बस घर के हर सदस्य की सही जानकारी पास रखें',
        'हर सदस्य का पूरा नाम, मुखिया से रिश्ता, जन्मतिथि (या उम्र), वैवाहिक स्थिति',
        'धर्म, अनुसूचित जाति/जनजाति या जाति, मातृभाषा और दूसरी भाषाएँ जो आती हैं',
        'पढ़ाई: अभी पढ़ रहे हैं या नहीं, सबसे ऊँची पढ़ाई और विषय',
        'काम: पिछले साल कोई काम किया या नहीं, किस तरह का काम/व्यवसाय, काम पर कैसे जाते हैं',
        'जन्म स्थान, पिछला निवास और यहाँ आने की वजह (अगर कहीं और से आए हैं)',
        'आधार, वोटर ID, मोबाइल नंबर — राजपत्र में ये "यदि उपलब्ध हो" लिखे हैं; पासपोर्ट नंबर सिर्फ़ भारतीय पासपोर्ट वालों के लिए',
        'एक चालू मोबाइल फ़ोन या कंप्यूटर और इंटरनेट (सिर्फ़ अगर ख़ुद ऑनलाइन भरना है)',
      ],
      steps: [
        ['अपने राज्य की तारीख़ देखें', 'ज़्यादातर राज्यों में स्व-गणना 10 से 24 जनवरी 2027 तक है। अगर आप UP, पंजाब, गोवा या उत्तराखंड में रहते हैं, तो आपके यहाँ यह चरण दिसंबर 2026 में शुरू हो चुका है — स्व-गणना 16–30 नवंबर 2026 तक थी और घर-घर गिनती 4 जनवरी 2027 तक है। जनगणना की आधिकारिक वेबसाइट पर अपने राज्य की तारीख़ एक बार देख लें।', ['राज्य/केंद्र शासित प्रदेश', 'आपके इलाक़े की तारीख़']],
        ['se.census.gov.in खोलें और भाषा चुनें', 'स्व-गणना पोर्टल का पता se.census.gov.in है — "gov.in" पर ख़त्म होने वाला यही पता। यह 16 भाषाओं में है: असमिया, बंगाली, अंग्रेज़ी, गुजराती, हिंदी, कन्नड़, कोंकणी, मलयालम, मणिपुरी, मराठी, नेपाली, ओड़िया, पंजाबी, तमिल, तेलुगु और उर्दू। पोर्टल पर ही यूज़र गाइड, फ़्लो चार्ट, FAQ और ट्यूटोरियल वीडियो दिए गए हैं; लॉग-इन उसी के अनुसार करें।', ['भाषा', 'राज्य', 'पोर्टल जो लॉग-इन जानकारी माँगे']],
        ['घर के हर सदस्य की जानकारी भरें', 'हर व्यक्ति के लिए नाम, मुखिया से रिश्ता, लिंग, जन्मतिथि और उम्र, वैवाहिक स्थिति, धर्म, जाति, भाषा, पढ़ाई, काम और प्रवास से जुड़े सवाल आते हैं — कुल 40 बिंदु। हर सवाल के पास "टूल टिप" में मदद लिखी होती है। जो व्यक्ति 1 मार्च 2027 को आम तौर पर आपके घर में रहता है, उसे शामिल करें; कोई सदस्य छूटे नहीं और किसी को दो बार न लिखें।', ['हर सदस्य का नाम और जन्मतिथि', 'पढ़ाई और काम', 'भाषा, धर्म, जाति']],
        ['जमा करें और SE ID संभालकर रखें', 'फ़ॉर्म जमा होने पर एक अलग स्व-गणना ID (SE ID) बनती है। इसे लिखकर, स्क्रीनशॉट लेकर या फ़ोन में सेव करके रखें। यह ID किसी अनजान को न बताएँ — यह सिर्फ़ उस गणनाकार के लिए है जो आपके घर आएगा।', ['SE ID नोट करें']],
        ['गणनाकार आए तो SE ID दें', '25 जनवरी से 28 फ़रवरी 2027 के बीच गणनाकार आपके घर आएगा। उसे SE ID बताएँ; वह उसी से आपकी भरी जानकारी देखकर पक्की करेगा। जिसने ऑनलाइन नहीं भरा, उसकी पूरी जानकारी गणनाकार ख़ुद मोबाइल ऐप में दर्ज करेगा — इसलिए ऑनलाइन न भर पाएँ तो चिंता न करें।', ['गणनाकार को SE ID', 'कोई बदलाव हो तो उसी समय बताएँ']],
      ],
      status: 'स्व-गणना के बाद आपको कुछ और नहीं करना है — बस SE ID संभालकर रखें। गिनती का असली काम गणनाकार की विज़िट पर पूरा होता है। अगर 28 फ़रवरी तक कोई नहीं आया, तो 1 से 5 मार्च के पुनरीक्षण दौर में छूटे घरों को जोड़ा जाता है। किसी सवाल के लिए जनगणना हेल्पलाइन 1855 पर फ़ोन करें या censusindia.gov.in देखें।',
      reject: [
        'किसी नक़ली वेबसाइट पर फ़ॉर्म भरना — पता ध्यान से देखें, असली पोर्टल se.census.gov.in है',
        'घर का कोई सदस्य छोड़ देना, या जो सदस्य दूसरे शहर में अपने घर में रहता है उसे यहाँ भी लिख देना (दो जगह गिनती)',
        'उम्र या जन्मतिथि अंदाज़े से भरना — जहाँ तक हो, सही तारीख़ लिखें',
        'SE ID खो देना या किसी दूसरे को बता देना',
        'फ़ोन पर, SMS या WhatsApp पर "जनगणना" के नाम से OTP, बैंक या UPI की जानकारी माँगने वाले को कुछ बताना',
        'आख़िरी दिन (24 जनवरी) तक रुकना — भीड़ में पोर्टल धीमा हो सकता है',
      ],
      faq: [
        ['जनगणना 2027 में स्व-गणना कब से कब तक है?', 'ज़्यादातर राज्यों और केंद्र शासित प्रदेशों में 10 जनवरी से 24 जनवरी 2027 तक, se.census.gov.in पर। उत्तर प्रदेश, पंजाब, गोवा और उत्तराखंड में स्व-गणना 16–30 नवंबर 2026 को हो चुकी है।'],
        ['क्या ऑनलाइन स्व-गणना करना ज़रूरी है?', 'नहीं, यह वैकल्पिक है। जो ऑनलाइन नहीं भरेगा, उसके घर गणनाकार 25 जनवरी से 28 फ़रवरी 2027 के बीच आकर पूरी जानकारी ख़ुद दर्ज करेगा।'],
        ['जनगणना 2027 में कितने और कौन-से सवाल पूछे जाएँगे?', 'राजपत्र (14 अगस्त 2026) में हर व्यक्ति के लिए 40 बिंदु हैं: नाम, मुखिया से रिश्ता, लिंग, जन्मतिथि और उम्र, वैवाहिक स्थिति, शादी के समय उम्र, पति/पत्नी का नाम, राष्ट्रीयता, धर्म, SC/ST/जाति, पिता और माता का विवरण, दिव्यांगता, मातृभाषा, साक्षरता और डिजिटल साक्षरता, पढ़ाई, काम और व्यवसाय, काम पर जाने का साधन, जन्म स्थान और प्रवास, बच्चों की संख्या (महिलाओं से), कोविड-19 टीका कहाँ लगा, बैंक खातों की संख्या, और मोबाइल, आधार, वोटर ID, पासपोर्ट नंबर व ड्राइविंग लाइसेंस की जानकारी।'],
        ['क्या जनगणना 2027 में जाति पूछी जाएगी?', 'हाँ। केंद्र सरकार ने 30 अप्रैल 2025 को जाति गणना को शामिल करने का फ़ैसला किया था, और राजपत्र की प्रश्न-सूची में सवाल नंबर 10 "अनुसूचित जाति/अनुसूचित जनजाति/जाति" है।'],
        ['क्या आधार नंबर देना ज़रूरी है?', 'राजपत्र की सूची में आधार नंबर, वोटर ID नंबर और मोबाइल नंबर के आगे "यदि उपलब्ध हो" लिखा है। स्व-गणना में कोई दस्तावेज़ अपलोड नहीं करना होता।'],
        ['मेरी जानकारी कहीं और तो इस्तेमाल नहीं होगी?', 'जनगणना अधिनियम 1948 की धारा 15 के तहत लोगों की दी गई निजी जानकारी गोपनीय रहती है। PIB के अनुसार इसे RTI में सार्वजनिक नहीं किया जा सकता, किसी अदालत में सबूत के तौर पर इस्तेमाल नहीं किया जा सकता और किसी संस्था के साथ साझा नहीं किया जा सकता।'],
        ['संदर्भ तारीख़ का क्या मतलब है?', 'गिनती में 1 मार्च 2027 की रात 00:00 बजे की स्थिति मानी जाएगी। उदाहरण: उस समय तक जन्मा बच्चा गिना जाएगा; उम्र भी उसी तारीख़ के हिसाब से लिखी जाती है।'],
      ],
    },
    en: {
      title: 'Census 2027: Self-Enumeration 10–24 Jan, House Visits from 25 Jan — Full Guide | NextGrade',
      desc: 'Census 2027 Phase II: fill your own form on se.census.gov.in from 10 to 24 January 2027; enumerators visit from 25 January to 28 February. The 40 questions, what the SE ID is, which states differ, and how to stay safe from fraud.',
      statusH: '🔍 What happens after you submit',
      rejectH: '❌ Mistakes to avoid',
      h1: '🧮 Census 2027: full guide to self-enumeration and the house visit',
      intro: [
        'India’s Census 2027 runs in two phases. The first — houselisting and housing census — was finished in 2026. The second, population enumeration, is next. It records each person in the house: name, age, education, work, language, religion, caste and more.',
        'Under the Gazette of India notification of 30 October 2026, in most States and Union Territories enumerators will visit homes from 25 January to 28 February 2027, with a revisional round from 1 to 5 March 2027 for anyone missed. Just before that, from 10 to 24 January 2027, you can fill in the form online yourself if you wish — this is called self-enumeration. It is the first time India offers it, and it is optional.',
        'The reference date is 00:00 hours on 1 March 2027: the count describes things as they are at that moment, and ages are taken as on that date. In Uttar Pradesh, Punjab, Goa and the non-snow-bound areas of Uttarakhand this phase was held earlier (December 2026 to January 2027), and the snow-bound areas of Ladakh, Himachal Pradesh and Jammu & Kashmir used a reference date in October 2026. Manipur’s dates will be announced later.',
      ],
      quick: [
        ['Self-enumeration (online)', '10 January to 24 January 2027 — on se.census.gov.in, in 16 languages'],
        ['House-to-house enumeration', '25 January to 28 February 2027'],
        ['Revisional round', '1 March to 5 March 2027 (homes and people missed)'],
        ['Reference date', '00:00 hours, 1 March 2027'],
        ['Number of questions', '40 items for each person (Gazette, 14 August 2026)'],
        ['Caste', 'Yes — item 10: Scheduled Caste / Scheduled Tribe / Caste'],
        ['Fee', 'None; no documents to upload'],
        ['States with other dates', 'UP, Punjab, Goa, Uttarakhand: house visits 1 December 2026–4 January 2027, revisional round 5–9 January 2027; Manipur: later'],
        ['Helpline', 'Toll-free 1855 (as given on the census website)'],
      ],
      docs: [
        'No papers to upload — just keep correct details of every member of the household at hand',
        'Each member’s full name, relationship to the head, date of birth (or age), marital status',
        'Religion, Scheduled Caste/Tribe or caste, mother tongue and other languages known',
        'Education: studying now or not, highest level reached and subject',
        'Work: worked in the last year or not, kind of work or occupation, how you travel to work',
        'Place of birth, last place of residence and why you moved (if you came from elsewhere)',
        'Aadhaar, voter ID, mobile number — the Gazette marks these “if available”; passport number only for Indian passport holders',
        'A working phone or computer with internet (only if you want to fill it online yourself)',
      ],
      steps: [
        ['Check your state’s dates', 'In most states self-enumeration is from 10 to 24 January 2027. If you live in UP, Punjab, Goa or Uttarakhand, this phase started in December 2026 — self-enumeration ran from 16 to 30 November 2026 and house visits run until 4 January 2027. Check your state’s dates once on the official census website.', ['State/UT', 'Dates for your area']],
        ['Open se.census.gov.in and pick a language', 'The self-enumeration portal is se.census.gov.in — this exact address, ending in “gov.in”. It is in 16 languages: Assamese, Bengali, English, Gujarati, Hindi, Kannada, Konkani, Malayalam, Manipuri, Marathi, Nepali, Odia, Punjabi, Tamil, Telugu and Urdu. A user guide, flow chart, FAQs and a tutorial video are on the portal itself; log in the way it explains.', ['Language', 'State', 'Whatever login details the portal asks for']],
        ['Fill in details for every member', 'For each person you answer about name, relationship to the head, sex, date of birth and age, marital status, religion, caste, languages, education, work and migration — 40 items in all. Tool tips next to each question explain what to write. Include everyone who usually lives in your house on 1 March 2027; leave no one out and list no one twice.', ['Each member’s name and date of birth', 'Education and work', 'Language, religion, caste']],
        ['Submit and keep the SE ID safe', 'When you submit, a unique Self-Enumeration ID (SE ID) is generated. Write it down, take a screenshot or save it on your phone. Do not share it with strangers — it is only for the enumerator who comes to your home.', ['Note the SE ID']],
        ['Give the SE ID to the enumerator', 'Between 25 January and 28 February 2027 an enumerator will visit. Give them the SE ID; they use it to see and confirm what you filled. For homes that did not fill it online, the enumerator enters everything in the mobile app — so do not worry if you cannot do it online.', ['SE ID to the enumerator', 'Any change, told at the same time']],
      ],
      status: 'After self-enumeration there is nothing else to do — just keep the SE ID. The count is completed at the enumerator’s visit. If nobody has come by 28 February, homes that were missed are added in the revisional round from 1 to 5 March. For questions, call the census helpline 1855 or see censusindia.gov.in.',
      reject: [
        'Filling the form on a fake website — check the address; the real portal is se.census.gov.in',
        'Leaving out a member, or also listing someone who lives in their own home in another city (counted twice)',
        'Guessing age or date of birth — write the real date wherever you can',
        'Losing the SE ID or sharing it with someone else',
        'Giving an OTP, bank or UPI details to anyone who asks by phone, SMS or WhatsApp “for the census”',
        'Waiting for the last day (24 January) — the portal may be slow when many people log in',
      ],
      faq: [
        ['When is self-enumeration for Census 2027?', 'In most States and UTs, from 10 January to 24 January 2027 on se.census.gov.in. In Uttar Pradesh, Punjab, Goa and Uttarakhand it already took place from 16 to 30 November 2026.'],
        ['Is online self-enumeration compulsory?', 'No, it is optional. For homes that do not fill it online, an enumerator will visit between 25 January and 28 February 2027 and record everything.'],
        ['How many questions are asked in Census 2027, and which?', 'The Gazette (14 August 2026) lists 40 items per person: name, relationship to head, sex, date of birth and age, marital status, age at marriage, spouse’s name, nationality, religion, SC/ST/caste, father’s and mother’s particulars, disability, mother tongue, literacy and digital literacy, education, work and occupation, travel to work, birthplace and migration, number of children (asked of women), place of Covid-19 vaccination, number of bank accounts, and mobile, Aadhaar, voter ID and passport numbers and driving licence.'],
        ['Will caste be asked in Census 2027?', 'Yes. The Cabinet Committee on Political Affairs decided on 30 April 2025 to include caste enumeration, and item 10 of the Gazette list is “Scheduled Caste / Scheduled Tribe / Caste”.'],
        ['Do I have to give my Aadhaar number?', 'In the Gazette list, Aadhaar number, voter ID number and mobile number are marked “if available”. Self-enumeration does not ask you to upload any document.'],
        ['Can my information be used for anything else?', 'Under Section 15 of the Census Act, 1948, personal information given to the census is confidential. According to PIB, it cannot be made public under RTI, used as evidence in any court, or shared with any institution.'],
        ['What does the reference date mean?', 'The count describes things as at 00:00 hours on 1 March 2027. For example, a baby born before that moment is counted, and ages are written as on that date.'],
      ],
    },
    hinglish: {
      title: 'Census 2027: Self-Enumeration 10–24 Jan, Ghar-Ghar Ginti 25 Jan se — Poori Guide | NextGrade',
      desc: 'Census 2027 ka doosra charan: 10 se 24 January 2027 tak se.census.gov.in par khud form bharein, 25 January se 28 February tak ganak ghar aayenge. 40 sawaal kaun se hain, SE ID kya hai, kaun se rajya alag hain aur dhokhe se kaise bachein.',
      statusH: '🔍 Form bharne ke baad kya hoga',
      rejectH: '❌ Yeh galtiyan na karein',
      h1: '🧮 Census 2027: self-enumeration aur ghar-ghar ginti ki poori guide',
      intro: [
        'Bharat ki Janganana (Census) 2027 do charan mein ho rahi hai. Pehla charan — makaan soochikaran aur aawas janganana — 2026 mein poora ho chuka hai. Ab doosra charan, yaani jansankhya ki ginti, hona hai. Ismein ghar ke har vyakti ka naam, umar, padhai, kaam, bhasha, dharm aur jaati jaisi jaankari darj hoti hai.',
        'Bharat ke Rajpatra (Gazette, 30 October 2026) ke hisaab se zyaadatar rajyon aur UT mein ganak (enumerator) 25 January se 28 February 2027 tak ghar-ghar aayenge, aur 1 se 5 March 2027 tak chhoote gharon ke liye punarikshan daur chalega. Isse theek pehle, 10 se 24 January 2027 tak, aap chahein to khud online form bhar sakte hain — ise self-enumeration (sva-ganana) kehte hain. Yeh pehli baar ho raha hai aur poori tarah optional hai.',
        'Census ki sandarbh tareekh (reference date) 1 March 2027 ki raat 00:00 baje hai — ginti mein usi samay ki sthiti maani jaayegi, aur umar bhi usi tareekh ke hisaab se. UP, Punjab, Goa aur Uttarakhand ke barf-rahit ilaakon mein yeh charan pehle (December 2026–January 2027) hua hai, aur Ladakh, Himachal aur J&K ke barfeele ilaakon mein October 2026 ki reference date se. Manipur ki tareekhein baad mein ghoshit hongi.',
      ],
      quick: [
        ['Self-enumeration (khud online)', '10 January se 24 January 2027 — se.census.gov.in par, 16 bhashaon mein'],
        ['Ghar-ghar ginti', '25 January se 28 February 2027'],
        ['Punarikshan daur', '1 March se 5 March 2027 (chhoote ghar aur log)'],
        ['Reference date', '1 March 2027, raat 00:00 baje'],
        ['Kitne sawaal', 'Har vyakti ke liye 40 bindu (Gazette, 14 August 2026)'],
        ['Jaati', 'Haan — sawaal number 10: SC / ST / Jaati'],
        ['Fees', 'Koi fees nahi; koi document upload nahi karna'],
        ['Alag tareekh wale rajya', 'UP, Punjab, Goa, Uttarakhand: ghar-ghar ginti 1 December 2026–4 January 2027, punarikshan 5–9 January 2027; Manipur: baad mein'],
        ['Helpline', 'Toll-free 1855 (Census website par diya gaya number)'],
      ],
      docs: [
        'Koi kaagaz upload nahi karna — bas ghar ke har sadasya ki sahi jaankari paas rakhein',
        'Har sadasya ka poora naam, mukhiya se rishta, janmtithi (ya umar), vaivahik sthiti',
        'Dharm, SC/ST ya jaati, matribhasha aur doosri bhashayein jo aati hain',
        'Padhai: abhi padh rahe hain ya nahi, sabse oonchi padhai aur vishay',
        'Kaam: pichhle saal koi kaam kiya ya nahi, kis tarah ka kaam, kaam par kaise jaate hain',
        'Janm sthaan, pichhla niwas aur yahan aane ki wajah (agar kahin aur se aaye hain)',
        'Aadhaar, Voter ID, mobile number — Gazette mein inke aage "yadi uplabdh ho" likha hai; passport number sirf Bharatiya passport walon ke liye',
        'Ek chaalu phone ya computer aur internet (sirf agar khud online bharna hai)',
      ],
      steps: [
        ['Apne rajya ki tareekh dekhein', 'Zyaadatar rajyon mein self-enumeration 10 se 24 January 2027 tak hai. Agar aap UP, Punjab, Goa ya Uttarakhand mein rehte hain, to aapke yahan yeh charan December 2026 mein shuru ho chuka hai — self-enumeration 16–30 November 2026 tak thi aur ghar-ghar ginti 4 January 2027 tak hai. Census ki official website par apne rajya ki tareekh ek baar dekh lein.', ['Rajya/UT', 'Aapke ilaake ki tareekh']],
        ['se.census.gov.in kholein aur bhasha chunein', 'Self-enumeration portal ka pata se.census.gov.in hai — "gov.in" par khatam hone wala yahi pata. Yeh 16 bhashaon mein hai: Assamese, Bangla, English, Gujarati, Hindi, Kannada, Konkani, Malayalam, Manipuri, Marathi, Nepali, Odia, Punjabi, Tamil, Telugu aur Urdu. Portal par hi user guide, flow chart, FAQ aur tutorial video diye gaye hain; login unhi ke hisaab se karein.', ['Bhasha', 'Rajya', 'Portal jo login jaankari maange']],
        ['Ghar ke har sadasya ki jaankari bharein', 'Har vyakti ke liye naam, mukhiya se rishta, ling, janmtithi aur umar, vaivahik sthiti, dharm, jaati, bhasha, padhai, kaam aur pravaas se jude sawaal aate hain — kul 40 bindu. Har sawaal ke paas "tool tip" mein madad likhi hoti hai. Jo vyakti 1 March 2027 ko aam taur par aapke ghar mein rehta hai, use shaamil karein; koi chhoote nahi aur kisi ko do baar na likhein.', ['Har sadasya ka naam aur janmtithi', 'Padhai aur kaam', 'Bhasha, dharm, jaati']],
        ['Jama karein aur SE ID sambhaal kar rakhein', 'Form jama hone par ek alag Self-Enumeration ID (SE ID) banti hai. Ise likh kar, screenshot le kar ya phone mein save karke rakhein. Yeh ID kisi anjaan ko na batayein — yeh sirf us ganak ke liye hai jo aapke ghar aayega.', ['SE ID note karein']],
        ['Ganak aaye to SE ID dein', '25 January se 28 February 2027 ke beech ganak aapke ghar aayega. Use SE ID batayein; woh usi se aapki bhari jaankari dekh kar pakki karega. Jisne online nahi bhara, uski poori jaankari ganak khud mobile app mein darj karega — isliye online na bhar paayein to chinta na karein.', ['Ganak ko SE ID', 'Koi badlaav ho to usi samay batayein']],
      ],
      status: 'Self-enumeration ke baad aapko kuch aur nahi karna — bas SE ID sambhaal kar rakhein. Ginti ka asli kaam ganak ki visit par poora hota hai. Agar 28 February tak koi nahi aaya, to 1 se 5 March ke punarikshan daur mein chhoote ghar jode jaate hain. Kisi sawaal ke liye Census helpline 1855 par call karein ya censusindia.gov.in dekhein.',
      reject: [
        'Kisi nakli website par form bharna — pata dhyaan se dekhein, asli portal se.census.gov.in hai',
        'Ghar ka koi sadasya chhod dena, ya jo doosre sheher mein apne ghar mein rehta hai use yahan bhi likh dena (do jagah ginti)',
        'Umar ya janmtithi andaaze se bharna — jahan tak ho, sahi tareekh likhein',
        'SE ID kho dena ya kisi doosre ko bata dena',
        'Phone, SMS ya WhatsApp par "Census" ke naam se OTP, bank ya UPI ki jaankari maangne wale ko kuch batana',
        'Aakhri din (24 January) tak rukna — bheed mein portal dheema ho sakta hai',
      ],
      faq: [
        ['Census 2027 mein self-enumeration kab se kab tak hai?', 'Zyaadatar rajyon aur UT mein 10 January se 24 January 2027 tak, se.census.gov.in par. UP, Punjab, Goa aur Uttarakhand mein self-enumeration 16–30 November 2026 ko ho chuki hai.'],
        ['Kya online self-enumeration zaroori hai?', 'Nahi, yeh optional hai. Jo online nahi bharega, uske ghar ganak 25 January se 28 February 2027 ke beech aakar poori jaankari khud darj karega.'],
        ['Census 2027 mein kitne aur kaun se sawaal poochhe jaayenge?', 'Gazette (14 August 2026) mein har vyakti ke liye 40 bindu hain: naam, mukhiya se rishta, ling, janmtithi aur umar, vaivahik sthiti, shaadi ke samay umar, pati/patni ka naam, rashtriyata, dharm, SC/ST/jaati, pita aur mata ka vivran, divyangta, matribhasha, saksharta aur digital saksharta, padhai, kaam aur vyavsaay, kaam par jaane ka saadhan, janm sthaan aur pravaas, bachchon ki sankhya (mahilaon se), Covid-19 teeka kahan laga, bank khaaton ki sankhya, aur mobile, Aadhaar, Voter ID, passport number aur driving licence ki jaankari.'],
        ['Kya Census 2027 mein jaati poochhi jaayegi?', 'Haan. Kendra sarkar ne 30 April 2025 ko jaati ganana ko shaamil karne ka faisla kiya tha, aur Gazette ki list mein sawaal number 10 "SC / ST / Jaati" hai.'],
        ['Kya Aadhaar number dena zaroori hai?', 'Gazette ki list mein Aadhaar number, Voter ID number aur mobile number ke aage "yadi uplabdh ho" likha hai. Self-enumeration mein koi document upload nahi karna hota.'],
        ['Meri jaankari kahin aur to istemaal nahi hogi?', 'Census Act 1948 ki Section 15 ke tahat di gayi niji jaankari gopniya rehti hai. PIB ke anusaar ise RTI mein public nahi kiya ja sakta, kisi adaalat mein saboot ke taur par istemaal nahi kiya ja sakta aur kisi sanstha ke saath share nahi kiya ja sakta.'],
        ['Reference date ka kya matlab hai?', 'Ginti mein 1 March 2027 ki raat 00:00 baje ki sthiti maani jaayegi. Jaise: us samay tak janma bachcha gina jaayega; umar bhi usi tareekh ke hisaab se likhi jaati hai.'],
      ],
    },
  }],
];
