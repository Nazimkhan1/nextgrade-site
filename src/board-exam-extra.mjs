/**
 * Search P2 (18 Dec 2026): own-text guide sections for the CBSE Class 10 / 12 date sheet pages (hi + en).
 * Facts checked 18 Dec 2026 against Careers360 (6 Nov 2026) and Careerindia (7 Nov 2026) reports of the CBSE date sheet:
 * theory 16 Feb – 9 Apr 2027 (Class 12), 10:30 am start; practicals 1 Jan – 13 Feb 2027 (winter-bound 9 Nov – 19 Dec 2026).
 * Class 12 Mathematics: Careers360 9 Mar, Careerindia 2 Mar — the page keeps the flag and points to cbse.gov.in.
 * Admit card and result dates are NOT announced: the text says "usually" and points to cbse.gov.in.
 * Streams: [hi name, en name, [subject row indexes in C12]] — the tables are worked out from the date sheet in board-exam.mjs.
 */
export const STREAMS = [
  ['विज्ञान — PCM (गणित)', 'Science — PCM (Maths)', ['Physics', 'Chemistry', 'English Core / Elective', 'Mathematics / Applied Mathematics', 'Computer Science / Informatics Practices / IT']],
  ['विज्ञान — PCB (बायोलॉजी)', 'Science — PCB (Biology)', ['Physics', 'Chemistry', 'English Core / Elective', 'Biology', 'Physical Education']],
  ['कॉमर्स', 'Commerce', ['Accountancy', 'English Core / Elective', 'Mathematics / Applied Mathematics', 'Economics', 'Business Studies']],
  ['आर्ट्स / ह्यूमैनिटीज़', 'Arts / Humanities', ['Geography', 'English Core / Elective', 'Hindi Core / Elective', 'Political Science', 'History', 'Sociology']],
];

const SHARED = {
  en: {
    streamH: 'Stream-wise Class 12 schedule: how many days you get before each paper',
    streamL: 'Most students take five subjects, so the full date sheet hides what matters to you: the days between your own papers. These tables take the usual subject groups and count the free days before each paper. If your fifth subject is different, use the study timetable maker, which works it out for any set of subjects.',
    paper: 'Paper', date: 'Date', free: 'Free days before',
    sections: [
      { h: 'Practical exams and internal assessment', paras: [
        'Practical exams, project work and internal assessment for the 2027 board exams run from 1 January to 13 February 2027 in most schools. Schools in winter-bound areas (mainly hilly and snow-bound regions) hold them earlier, from 9 November to 19 December 2026.',
        'Your own school fixes the exact day for each practical and tells you; CBSE appoints an outside examiner for most practicals. The marks are uploaded by the school on the same day, so missing a practical is hard to fix later. If you are ill on your practical day, tell your school at once and keep the medical papers.',
      ] },
      { h: 'Admit card 2027: when and how', paras: [
        'CBSE has not yet given a date for the 2027 admit cards. In recent years they came out in early February, about two weeks before the first paper.',
        'Regular students do not download the admit card themselves: the school downloads it from CBSE’s portal, the principal signs and stamps it, and the school gives it to you. Private candidates download theirs from cbse.gov.in with their application number or previous roll number.',
      ], list: ['Check your name, your parents’ names, photo and date of birth.', 'Check every subject name and code against what you study.', 'Check the exam centre name and visit it once before the first paper.', 'Any mistake: tell your school the same day; only the school and CBSE can correct it.'] },
      { h: 'How to get the official date sheet PDF', paras: [
        'Only CBSE’s own PDF is final. Open cbse.gov.in, go to the main website and look under “Latest @ CBSE” or “Circulars” for the date sheet of the 2027 Class 10 and Class 12 examinations. The PDF lists every subject with its code; find your subject codes on your registration slip or admit card and match them.',
        'If a news site, a coaching app or a WhatsApp message gives a different date, believe the CBSE PDF. CBSE also sends changes to schools as circulars, so your school notice board is the second place to check.',
      ] },
      { h: 'On the exam day', paras: ['Every theory paper starts at 10:30 am. Most papers are three hours long (10:30 am to 1:30 pm); some skill subjects end at 12:30 pm. You get 15 minutes before the start to read the question paper.'],
        list: ['Reach the centre by 10 am; in recent years CBSE has not let students in after 10 am.', 'Carry the admit card, your school ID, blue or royal-blue pens, pencil, eraser, scale and geometry box.', 'A transparent water bottle is allowed; a phone, smartwatch, calculator or any paper chits are not.', 'Wear the school uniform (regular students) and keep the admit card safe after the exam: you need it for the result and the marksheet.'] },
      { h: 'How to use the gaps between papers', paras: [
        'A long gap is not a holiday. Plan it in three parts: the first half for the hardest chapters, the next part for sample papers under a timer, and the last day only for your one-page notes and formulas.',
        'A gap of one or two days is for revision only. Do not start a new chapter then; read your notes, the NCERT examples and the questions you got wrong in practice. Sleep at your normal time the night before every paper.',
        'Right after a paper, do not discuss answers for long. Eat, rest for an hour and start the next subject: the date sheet is long, and steady days do more than a few very long ones.',
      ] },
    ],
  },
  hi: {
    streamH: 'कक्षा 12 स्ट्रीम के हिसाब से: हर पेपर से पहले कितने दिन मिलेंगे',
    streamL: 'ज़्यादातर बच्चे पाँच विषय लेते हैं, इसलिए पूरी डेट शीट में अपने काम की बात छिप जाती है: अपने पेपरों के बीच कितने दिन हैं। नीचे आम विषय-समूहों के हिसाब से हर पेपर से पहले के ख़ाली दिन गिने गए हैं। आपका पाँचवाँ विषय अलग है तो टाइम टेबल मेकर में अपने विषय चुनें, वह किसी भी विषय-समूह का हिसाब लगा देता है।',
    paper: 'पेपर', date: 'तारीख़', free: 'पहले ख़ाली दिन',
    sections: [
      { h: 'प्रैक्टिकल परीक्षा और इंटरनल असेसमेंट', paras: [
        '2027 की बोर्ड परीक्षा के प्रैक्टिकल, प्रोजेक्ट और इंटरनल असेसमेंट ज़्यादातर स्कूलों में 1 जनवरी से 13 फ़रवरी 2027 तक होंगे। विंटर-बाउंड (ठंडे, बर्फ़ वाले पहाड़ी) इलाक़ों के स्कूलों में ये पहले, 9 नवंबर से 19 दिसंबर 2026 तक हुए।',
        'हर प्रैक्टिकल का दिन आपका स्कूल तय करता है और बताता है; ज़्यादातर प्रैक्टिकल में CBSE बाहर से परीक्षक भेजता है। नंबर उसी दिन स्कूल अपलोड करता है, इसलिए प्रैक्टिकल छूट जाए तो बाद में ठीक करना मुश्किल होता है। उस दिन बीमार हों तो तुरंत स्कूल को बताएँ और डॉक्टर के काग़ज़ संभाल कर रखें।',
      ] },
      { h: 'एडमिट कार्ड 2027: कब और कैसे', paras: [
        'CBSE ने 2027 के एडमिट कार्ड की तारीख़ अभी नहीं बताई है। पिछले कुछ सालों में ये फ़रवरी की शुरुआत में, पहले पेपर से लगभग दो हफ़्ते पहले आए।',
        'रेगुलर छात्र एडमिट कार्ड ख़ुद डाउनलोड नहीं करते: स्कूल CBSE के पोर्टल से डाउनलोड करता है, प्रिंसिपल साइन और मुहर लगाते हैं, फिर स्कूल आपको देता है। प्राइवेट छात्र cbse.gov.in से अपने एप्लिकेशन नंबर या पिछले रोल नंबर से डाउनलोड करते हैं।',
      ], list: ['अपना नाम, माता-पिता के नाम, फ़ोटो और जन्म तारीख़ जाँचें।', 'हर विषय का नाम और कोड अपने पढ़े विषयों से मिलाएँ।', 'परीक्षा केंद्र का नाम देखें और पहले पेपर से पहले एक बार वहाँ जाकर देख आएँ।', 'कोई ग़लती हो तो उसी दिन स्कूल को बताएँ; उसे स्कूल और CBSE ही ठीक कर सकते हैं।'] },
      { h: 'ऑफ़िशियल डेट शीट PDF कैसे देखें', paras: [
        'आख़िरी बात सिर्फ़ CBSE की अपनी PDF है। cbse.gov.in खोलें, मुख्य वेबसाइट पर "Latest @ CBSE" या "Circulars" में 2027 की कक्षा 10 और 12 परीक्षा की डेट शीट ढूँढें। PDF में हर विषय उसके कोड के साथ है; अपने विषय-कोड रजिस्ट्रेशन स्लिप या एडमिट कार्ड पर देखकर मिलाएँ।',
        'कोई न्यूज़ साइट, कोचिंग ऐप या WhatsApp मैसेज अलग तारीख़ बताए तो CBSE की PDF को सही मानें। CBSE बदलाव स्कूलों को सर्कुलर से भी भेजता है, इसलिए स्कूल का नोटिस बोर्ड दूसरी जगह है जहाँ देखना है।',
      ] },
      { h: 'परीक्षा के दिन', paras: ['हर थ्योरी पेपर सुबह 10:30 बजे शुरू होता है। ज़्यादातर पेपर तीन घंटे के हैं (10:30 से 1:30); कुछ स्किल विषय 12:30 बजे ख़त्म होते हैं। शुरू होने से पहले प्रश्न-पत्र पढ़ने के लिए 15 मिनट मिलते हैं।'],
        list: ['सुबह 10 बजे तक केंद्र पहुँच जाएँ; पिछले सालों में CBSE ने 10 बजे के बाद अंदर नहीं जाने दिया।', 'एडमिट कार्ड, स्कूल ID, नीले या रॉयल ब्लू पेन, पेंसिल, रबर, स्केल और ज्योमेट्री बॉक्स साथ रखें।', 'पारदर्शी पानी की बोतल ले जा सकते हैं; फ़ोन, स्मार्टवॉच, कैलकुलेटर या कोई पर्ची नहीं।', 'रेगुलर छात्र स्कूल यूनिफ़ॉर्म पहनें; परीक्षा के बाद भी एडमिट कार्ड संभाल कर रखें, रिज़ल्ट और मार्कशीट के लिए यही चाहिए।'] },
      { h: 'दो पेपरों के बीच के दिन कैसे इस्तेमाल करें', paras: [
        'लंबा गैप छुट्टी नहीं है। उसे तीन हिस्सों में बाँटें: पहले आधे में सबसे कठिन चैप्टर, फिर घड़ी लगाकर सैंपल पेपर, और आख़िरी दिन सिर्फ़ अपने एक पन्ने के नोट्स और फ़ॉर्मूले।',
        'एक-दो दिन का गैप सिर्फ़ रिवीज़न के लिए है। तब कोई नया चैप्टर शुरू न करें; अपने नोट्स, NCERT के उदाहरण और प्रैक्टिस में ग़लत हुए सवाल दोबारा देखें। हर पेपर से पहले की रात रोज़ वाले समय पर सोएँ।',
        'पेपर के बाद देर तक जवाबों पर बहस न करें। खाना खाएँ, एक घंटा आराम करें और अगला विषय शुरू करें: डेट शीट लंबी है, रोज़ थोड़ी-थोड़ी लगातार पढ़ाई कुछ बहुत लंबे दिनों से ज़्यादा काम आती है।',
      ] },
    ],
  },
};

const CLASS10 = {
  en: {
    sections: [{ h: 'Two board exams for Class 10', paras: [
      'From 2026 CBSE holds the Class 10 board exam twice a year. The February–March exam is the main one and every student must take it. A second exam a few months later is optional: students who want to improve their marks can sit it in up to three subjects, and the better score counts.',
      'Do not plan to “fix it in the second exam”. The second exam comes soon after the result, it covers the same syllabus, and only some subjects are allowed. Prepare for February as if it is the only chance. The rules for 2027 come in CBSE’s own circulars on cbse.gov.in.',
    ] }],
    faq: [
      ['When do the CBSE Class 10 board exams 2027 start?', 'The Class 10 exams run from 16 February to 9 March 2027, as per the date sheet released in November 2026. The first main paper is Mathematics (Standard and Basic) on 17 February.'],
      ['What time does the Class 10 exam start?', 'Every theory paper starts at 10:30 am. You get 15 minutes to read the question paper before that; reach the centre by 10 am.'],
      ['When are the Class 10 practical exams?', 'Between 1 January and 13 February 2027 in most schools (9 November to 19 December 2026 in winter-bound schools). Your school gives the exact day.'],
      ['When will the Class 10 admit card come?', 'CBSE has not announced the date. In recent years admit cards came in early February; regular students get theirs from the school.'],
      ['Is there a gap before every paper?', 'Yes. Between the five main papers (Maths, Science, English, Hindi, Social Science) there are 3 or 4 free days; the table above shows the gap before every paper.'],
    ],
  },
  hi: {
    sections: [{ h: 'कक्षा 10 की दो बोर्ड परीक्षाएँ', paras: [
      '2026 से CBSE कक्षा 10 की बोर्ड परीक्षा साल में दो बार लेता है। फ़रवरी–मार्च वाली परीक्षा मुख्य है और सबको देनी है। कुछ महीने बाद वाली दूसरी परीक्षा अपनी मर्ज़ी की है: जो छात्र नंबर सुधारना चाहें वे तीन विषयों तक में बैठ सकते हैं, और दोनों में जो बेहतर हो वह गिना जाता है।',
      '"दूसरी परीक्षा में ठीक कर लेंगे" सोचकर न चलें। दूसरी परीक्षा रिज़ल्ट के जल्दी बाद आती है, सिलेबस वही रहता है और सिर्फ़ कुछ विषयों की इजाज़त है। फ़रवरी की तैयारी ऐसे करें जैसे यही एक मौक़ा है। 2027 के नियम CBSE के सर्कुलर में cbse.gov.in पर आएँगे।',
    ] }],
    faq: [
      ['CBSE कक्षा 10 बोर्ड परीक्षा 2027 कब से शुरू है?', 'नवंबर 2026 में जारी डेट शीट के अनुसार कक्षा 10 की परीक्षाएँ 16 फ़रवरी से 9 मार्च 2027 तक हैं। पहला मुख्य पेपर गणित (स्टैंडर्ड और बेसिक) 17 फ़रवरी को है।'],
      ['कक्षा 10 का पेपर कितने बजे शुरू होता है?', 'हर थ्योरी पेपर सुबह 10:30 बजे शुरू होता है। उससे पहले प्रश्न-पत्र पढ़ने के 15 मिनट मिलते हैं; केंद्र पर 10 बजे तक पहुँचें।'],
      ['कक्षा 10 के प्रैक्टिकल कब होंगे?', 'ज़्यादातर स्कूलों में 1 जनवरी से 13 फ़रवरी 2027 के बीच (विंटर-बाउंड स्कूलों में 9 नवंबर से 19 दिसंबर 2026)। पक्की तारीख़ आपका स्कूल बताएगा।'],
      ['कक्षा 10 का एडमिट कार्ड कब आएगा?', 'CBSE ने तारीख़ नहीं बताई है। पिछले सालों में एडमिट कार्ड फ़रवरी की शुरुआत में आए; रेगुलर छात्रों को स्कूल से मिलता है।'],
      ['क्या हर पेपर से पहले छुट्टी है?', 'हाँ। पाँच मुख्य पेपरों (गणित, विज्ञान, अंग्रेज़ी, हिंदी, सामाजिक विज्ञान) के बीच 3 या 4 दिन ख़ाली हैं; ऊपर की टेबल में हर पेपर से पहले का गैप दिया है।'],
    ],
  },
};

const CLASS12 = {
  en: {
    sections: [],
    faq: [
      ['When do the CBSE Class 12 board exams 2027 start?', 'On 16 February 2027 with Physics, as per the date sheet released in November 2026. The exams end on 9 April 2027.'],
      ['When is the Class 12 Mathematics exam in 2027?', 'Most reports give 9 March 2027 for Mathematics and Applied Mathematics; one report gives 2 March. Check the official PDF on cbse.gov.in.'],
      ['What time does the Class 12 exam start?', 'At 10:30 am. Most papers end at 1:30 pm; some skill subjects end at 12:30 pm. Reach the centre by 10 am.'],
      ['When are the Class 12 practical exams?', 'Between 1 January and 13 February 2027 in most schools; your school fixes the exact day for each subject.'],
      ['Is there any paper on Holi?', 'Holi is on 22 March 2027. Only a few small subjects are listed that day; no main subject such as Physics, Chemistry, Maths or Biology.'],
      ['When will the Class 12 result come?', 'CBSE has not given a date. In recent years Class 12 results came in May.'],
    ],
  },
  hi: {
    sections: [],
    faq: [
      ['CBSE कक्षा 12 बोर्ड परीक्षा 2027 कब से शुरू है?', 'नवंबर 2026 में जारी डेट शीट के अनुसार 16 फ़रवरी 2027 को फ़िज़िक्स से। परीक्षाएँ 9 अप्रैल 2027 को ख़त्म होंगी।'],
      ['कक्षा 12 का गणित का पेपर 2027 में कब है?', 'ज़्यादातर ख़बरों में गणित और एप्लाइड मैथ्स 9 मार्च 2027 को है; एक ख़बर में 2 मार्च लिखा है। cbse.gov.in की ऑफ़िशियल PDF देखकर पक्का करें।'],
      ['कक्षा 12 का पेपर कितने बजे शुरू होता है?', 'सुबह 10:30 बजे। ज़्यादातर पेपर 1:30 बजे ख़त्म होते हैं; कुछ स्किल विषय 12:30 बजे। केंद्र पर 10 बजे तक पहुँचें।'],
      ['कक्षा 12 के प्रैक्टिकल कब होंगे?', 'ज़्यादातर स्कूलों में 1 जनवरी से 13 फ़रवरी 2027 के बीच; हर विषय का दिन आपका स्कूल तय करेगा।'],
      ['क्या होली के दिन कोई पेपर है?', 'होली 22 मार्च 2027 को है। उस दिन सिर्फ़ कुछ छोटे विषयों के पेपर हैं; फ़िज़िक्स, केमिस्ट्री, गणित या बायोलॉजी जैसा कोई मुख्य विषय नहीं।'],
      ['कक्षा 12 का रिज़ल्ट कब आएगा?', 'CBSE ने तारीख़ नहीं बताई है। पिछले सालों में कक्षा 12 का रिज़ल्ट मई में आया।'],
    ],
  },
};

export const boardExtra = (code, cls) => ({ shared: SHARED[code], own: (cls === 10 ? CLASS10 : CLASS12)[code] });
