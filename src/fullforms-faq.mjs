// Search P4 (18 Dec 2026): own FAQ for the full-form pages Google shows most (GSC 17 Dec: uk 3,105 impr, uae 1,946,
// vip 1,828 … at position 10–12). They replace the generic "Why do full forms matter?" answer (hi + en; other languages keep it).
// Facts kept stable (no prices or names that go stale). Keyed by ffSlug.
export const FF_FAQ = {
  uk: {
    en: [
      ['Are the UK and England the same?', 'No. England is one of the four parts of the UK; the others are Scotland, Wales and Northern Ireland. Great Britain is the island with England, Scotland and Wales.'],
      ['What does UK mean on a number plate in India?', 'Uttarakhand. Its RTO codes run from UK 01 to UK 20; for example UK 07 is Dehradun.'],
      ['What is the capital and currency of the UK?', 'The capital is London and the currency is the pound sterling (GBP, £).'],
    ],
    hi: [
      ['क्या UK और इंग्लैंड एक ही हैं?', 'नहीं। इंग्लैंड UK के चार हिस्सों में से एक है; बाक़ी स्कॉटलैंड, वेल्स और उत्तरी आयरलैंड हैं। ग्रेट ब्रिटेन वह द्वीप है जिस पर इंग्लैंड, स्कॉटलैंड और वेल्स हैं।'],
      ['गाड़ी के नंबर में UK का मतलब क्या है?', 'उत्तराखंड। इसके RTO कोड UK 01 से UK 20 तक हैं; जैसे UK 07 देहरादून है।'],
      ['UK की राजधानी और मुद्रा क्या है?', 'राजधानी लंदन है और मुद्रा पाउंड स्टर्लिंग (GBP, £)।'],
    ],
  },
  uae: {
    en: [
      ['How many emirates are there in the UAE?', 'Seven: Abu Dhabi, Dubai, Sharjah, Ajman, Umm Al Quwain, Ras Al Khaimah and Fujairah.'],
      ['Is Dubai the capital of the UAE?', 'No. The capital is Abu Dhabi. Dubai is the largest city and one of the seven emirates.'],
      ['What is the time difference between India and the UAE?', 'India is 1 hour 30 minutes ahead of the UAE. The UAE does not change its clocks in summer.'],
    ],
    hi: [
      ['UAE में कितने अमीरात हैं?', 'सात: अबू धाबी, दुबई, शारजाह, अजमान, उम्म अल क़ुवैन, रास अल ख़ैमा और फ़ुजैरा।'],
      ['क्या दुबई UAE की राजधानी है?', 'नहीं। राजधानी अबू धाबी है। दुबई सबसे बड़ा शहर और सात अमीरात में से एक है।'],
      ['भारत और UAE के समय में कितना फ़र्क़ है?', 'भारत UAE से 1 घंटा 30 मिनट आगे है। UAE गर्मियों में घड़ी नहीं बदलता।'],
    ],
  },
  usa: {
    en: [
      ['Are the US and the USA the same?', 'Yes. US, USA and America are all used for the United States of America.'],
      ['How many states are there in the USA?', '50 states, plus Washington, D.C., the capital, which is not part of any state.'],
      ['How far ahead of the USA is India in time?', 'India is 9 hours 30 minutes to 13 hours 30 minutes ahead, depending on the city and whether US summer time is on. New York is 10:30 hours behind India in winter.'],
    ],
    hi: [
      ['क्या US और USA एक ही हैं?', 'हाँ। US, USA और अमेरिका, तीनों United States of America के लिए बोले जाते हैं।'],
      ['USA में कितने राज्य हैं?', '50 राज्य, और राजधानी वॉशिंगटन डी.सी., जो किसी राज्य का हिस्सा नहीं है।'],
      ['भारत USA से समय में कितना आगे है?', 'शहर और अमेरिका के गर्मी वाले समय (समर टाइम) के हिसाब से 9 घंटे 30 मिनट से 13 घंटे 30 मिनट तक। सर्दियों में न्यूयॉर्क भारत से 10:30 घंटे पीछे होता है।'],
    ],
  },
  // G8 (20 Dec 2026): GSC "mbbs का फुल फॉर्म हिंदी में" 142, "icc" 171 at pos 13.8 — Hindi-first answers
  icc: {
    en: [
      ['What is ICC in Hindi?', 'Antarrashtriya Cricket Parishad (अंतर्राष्ट्रीय क्रिकेट परिषद), the International Cricket Council.'],
      ['Is ICC the same as BCCI?', 'No. The ICC runs world cricket and its world events; the BCCI (Board of Control for Cricket in India) runs cricket inside India and is one of the ICC’s 12 full members.'],
      ['What else can ICC stand for?', 'International Criminal Court (The Hague, since 2002; India is not a member) and Indian Chamber of Commerce (Kolkata, 1925). In cricket news it always means the International Cricket Council.'],
    ],
    hi: [
      ['ICC को हिंदी में क्या कहते हैं?', 'अंतर्राष्ट्रीय क्रिकेट परिषद। अंग्रेज़ी में International Cricket Council।'],
      ['क्या ICC और BCCI एक ही हैं?', 'नहीं। ICC पूरी दुनिया का क्रिकेट और वर्ल्ड कप जैसे टूर्नामेंट चलाता है। BCCI (भारतीय क्रिकेट कंट्रोल बोर्ड) भारत के अंदर क्रिकेट चलाता है और ICC के 12 पूर्ण सदस्यों में से एक है।'],
      ['ICC का दूसरा मतलब क्या है?', 'International Criminal Court (अंतरराष्ट्रीय अपराध अदालत, हेग, 2002 से; भारत सदस्य नहीं) और Indian Chamber of Commerce (कोलकाता, 1925)। क्रिकेट की ख़बरों में ICC का मतलब हमेशा अंतर्राष्ट्रीय क्रिकेट परिषद होता है।'],
    ],
  },
  mbbs: {
    en: [
      ['What is the full form of MBBS in Hindi?', 'Chikitsa snatak aur shalya chikitsa snatak (चिकित्सा स्नातक और शल्य चिकित्सा स्नातक), from the English Bachelor of Medicine, Bachelor of Surgery.'],
      ['Why is it MBBS and not BMBS?', 'The letters come from the Latin name, Medicinae Baccalaureus, Baccalaureus Chirurgiae.'],
      ['How many years is MBBS?', 'Five and a half years: four and a half years of study and one year of compulsory internship. Admission is through NEET-UG.'],
    ],
    hi: [
      ['MBBS का फुल फॉर्म हिंदी में क्या है?', 'चिकित्सा स्नातक और शल्य चिकित्सा स्नातक। अंग्रेज़ी में Bachelor of Medicine, Bachelor of Surgery (बैचलर ऑफ़ मेडिसिन, बैचलर ऑफ़ सर्जरी)।'],
      ['इसे BMBS की जगह MBBS क्यों कहते हैं?', 'अक्षर लैटिन नाम से आते हैं: Medicinae Baccalaureus, Baccalaureus Chirurgiae।'],
      ['MBBS कितने साल का होता है?', 'साढ़े पाँच साल: साढ़े चार साल पढ़ाई और एक साल ज़रूरी इंटर्नशिप। दाख़िला NEET-UG परीक्षा से होता है।'],
    ],
  },
  ceo: {
    en: [
      ['What does CEO mean in elections?', 'Chief Electoral Officer: every state and union territory has one, who runs elections and the voter list there under the Election Commission of India.'],
      ['What is the difference between a CEO and an MD?', 'In Indian companies the Managing Director is a director on the board under the Companies Act; a CEO runs the business and may or may not sit on the board. In many companies one person holds both posts.'],
      ['What is the full form of CEO in Hindi?', 'मुख्य कार्यकारी अधिकारी (Chief Executive Officer). In elections, मुख्य निर्वाचन अधिकारी (Chief Electoral Officer).'],
    ],
    hi: [
      ['चुनाव में CEO का मतलब क्या है?', 'मुख्य निर्वाचन अधिकारी (Chief Electoral Officer): हर राज्य और केंद्र शासित प्रदेश में एक होता है, जो भारत निर्वाचन आयोग के तहत वहाँ के चुनाव और वोटर लिस्ट का काम देखता है।'],
      ['CEO और MD में क्या फ़र्क़ है?', 'भारतीय कंपनियों में मैनेजिंग डायरेक्टर कंपनी क़ानून के तहत बोर्ड का डायरेक्टर होता है; CEO कारोबार चलाता है और बोर्ड में हो भी सकता है, नहीं भी। कई कंपनियों में दोनों पद एक ही व्यक्ति के पास होते हैं।'],
      ['CEO का हिंदी में फुल फॉर्म क्या है?', 'मुख्य कार्यकारी अधिकारी (Chief Executive Officer)। चुनाव के संदर्भ में मुख्य निर्वाचन अधिकारी (Chief Electoral Officer)।'],
    ],
  },
  vip: {
    en: [
      ['What is the full form of VVIP?', 'Very Very Important Person: used for the highest office-holders, whose visits need the most security.'],
      ['What is VIP darshan?', 'A paid or special-pass entry at many temples that lets you skip the general queue. Rules and fees differ from temple to temple; check the temple trust’s own website.'],
      ['What is a VIP number for a car?', 'A “fancy” registration number such as 0001 or 9999. State transport departments sell them, often by online auction.'],
    ],
    hi: [
      ['VVIP का फुल फॉर्म क्या है?', 'Very Very Important Person: सबसे ऊँचे पदों पर बैठे लोगों के लिए, जिनके दौरे में सबसे ज़्यादा सुरक्षा लगती है।'],
      ['VIP दर्शन क्या होता है?', 'कई मंदिरों में पैसे या ख़ास पास से मिलने वाला दर्शन, जिसमें आम लाइन में नहीं लगना पड़ता। नियम और फ़ीस हर मंदिर में अलग हैं; मंदिर ट्रस्ट की अपनी वेबसाइट देखें।'],
      ['गाड़ी का VIP नंबर क्या है?', '0001 या 9999 जैसा "फ़ैंसी" रजिस्ट्रेशन नंबर। राज्य का परिवहन विभाग इन्हें बेचता है, अक्सर ऑनलाइन नीलामी से।'],
    ],
  },
  dob: {
    en: [
      ['How do I write DOB on a form in India?', 'Most Indian forms want DD/MM/YYYY: 5 March 2010 is 05/03/2010. Check the hint on the form, because some online forms use YYYY-MM-DD.'],
      ['Which document is proof of date of birth?', 'A birth certificate is the main proof. A Class 10 marksheet, passport or PAN card is also accepted in many places.'],
      ['How do I correct my DOB in Aadhaar?', 'Visit an Aadhaar enrolment or update centre with a valid date-of-birth proof. UIDAI allows a date of birth change only in limited cases, so get it right once.'],
    ],
    hi: [
      ['फ़ॉर्म में DOB कैसे लिखें?', 'ज़्यादातर भारतीय फ़ॉर्म DD/MM/YYYY माँगते हैं: 5 मार्च 2010 = 05/03/2010। फ़ॉर्म पर लिखा संकेत देखें, क्योंकि कुछ ऑनलाइन फ़ॉर्म YYYY-MM-DD लेते हैं।'],
      ['जन्म तारीख़ का सबूत कौन-सा दस्तावेज़ है?', 'जन्म प्रमाण पत्र मुख्य सबूत है। कक्षा 10 की मार्कशीट, पासपोर्ट या PAN कार्ड भी कई जगह माने जाते हैं।'],
      ['आधार में DOB कैसे ठीक करें?', 'जन्म तारीख़ के सही सबूत के साथ आधार नामांकन या अपडेट केंद्र जाएँ। UIDAI जन्म तारीख़ बदलने की इजाज़त सीमित बार ही देता है, इसलिए एक बार में सही कराएँ।'],
    ],
  },
  gif: {
    en: [
      ['How do you say GIF: “gif” or “jif”?', 'Both are heard. Its creator said “jif”, but many people say “gif” with a hard g, and both are understood.'],
      ['When was GIF made?', 'In 1987, by CompuServe, to share pictures quickly over slow connections.'],
      ['Why do GIFs look grainy?', 'A GIF can use only 256 colours in a picture, so photos lose detail. For photos use JPG or WebP; for short clips a video file is smaller.'],
    ],
    hi: [
      ['GIF को "गिफ़" बोलें या "जिफ़"?', 'दोनों सुने जाते हैं। इसे बनाने वाले "जिफ़" कहते थे, पर बहुत लोग "गिफ़" बोलते हैं, और दोनों समझे जाते हैं।'],
      ['GIF कब बना?', '1987 में CompuServe ने बनाया, ताकि धीमे इंटरनेट पर तस्वीरें जल्दी भेजी जा सकें।'],
      ['GIF धुँधले क्यों दिखते हैं?', 'एक GIF तस्वीर में सिर्फ़ 256 रंग हो सकते हैं, इसलिए फ़ोटो की बारीकी चली जाती है। फ़ोटो के लिए JPG या WebP, और छोटी क्लिप के लिए वीडियो फ़ाइल छोटी पड़ती है।'],
    ],
  },
  ipl: {
    en: [
      ['When did the IPL start?', 'The first IPL season was played in 2008. It is run by the BCCI.'],
      ['How many teams are there in the IPL?', 'Ten teams since 2022, when two new teams joined the earlier eight.'],
      ['What is the full form of IPL in Hindi?', 'इंडियन प्रीमियर लीग (Indian Premier League).'],
    ],
    hi: [
      ['IPL कब शुरू हुआ?', 'IPL का पहला सीज़न 2008 में खेला गया। इसे BCCI चलाता है।'],
      ['IPL में कितनी टीमें हैं?', '2022 से दस टीमें, जब पहले की आठ टीमों में दो नई टीमें जुड़ीं।'],
      ['IPL का हिंदी में फुल फॉर्म क्या है?', 'इंडियन प्रीमियर लीग (Indian Premier League)।'],
    ],
  },
};
