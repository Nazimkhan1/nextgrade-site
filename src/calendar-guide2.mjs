/**
 * Holiday guide for the March–December 2027 calendar pages (29 Dec 2026, plan traffic/PLAN-PAGES-2027-01.md step 3;
 * these pages were ~260–330 words while Jan/Feb have the guide from calendar-guide.mjs). hi + en, same shape as CAL_GUIDE.
 * Central list: DoPT OM F. No. 12/2/2023-JCA dated 16 Jul 2026 (Delhi/New Delhi lists), read from the scanned OM on
 * staffnews.in / gconnect.in; see MY-PLANS/traffic/FACTS-2027-HOLIDAYS-CBSE.md (checked 29 Dec 2026). No substitute
 * holiday when a holiday falls on a weekend (OM para 3.2). Moon-dependent: Id-ul-Fitr, Id-ul-Zuha, Muharram, Milad-un-Nabi.
 * Banks: every Sunday + 2nd and 4th Saturday (Govt notification 20 Aug 2015). Weekdays and working-day counts computed.
 * CBSE 2027: theory 16 Feb – 9 Mar (Class 10) and – 9 Apr (Class 12), date sheet of 6 Nov 2026.
 * rows: [ymd, en occasion, hi occasion, type key, en note, hi note]
 */
export const CAL_GUIDE2 = {
  2: { // March
    rows: [
      ['2027-03-06', 'Maha Shivratri', 'महाशिवरात्रि', 'r', 'Saturday; state holiday in several states', 'शनिवार; कई राज्यों में राज्य की छुट्टी'],
      ['2027-03-10', 'Id-ul-Fitr', 'ईद-उल-फ़ित्र', 'g', 'Depends on the moon; may shift by a day', 'चाँद पर निर्भर; एक दिन आगे-पीछे हो सकती है'],
      ['2027-03-22', 'Holika Dahan / Dolyatra', 'होलिका दहन / डोलयात्रा', 'r', 'Many panchangs keep Holika Dahan on the evening of 21 March', 'कई पंचांग होलिका दहन 21 मार्च की शाम बताते हैं'],
      ['2027-03-23', 'Holi', 'होली', 'g', 'Central holiday; many panchangs put colour Holi on 22 March', 'केंद्र की छुट्टी; कई पंचांग रंग वाली होली 22 मार्च बताते हैं'],
      ['2027-03-26', 'Good Friday', 'गुड फ़्राइडे', 'g', 'Banks closed in most states', 'ज़्यादातर राज्यों में बैंक बंद'],
      ['2027-03-31', 'End of the financial year', 'वित्त वर्ष का आख़िरी दिन', 'n', 'Last day for many tax-saving payments for 2026-27', '2026-27 के कई टैक्स-बचत भुगतानों का आख़िरी दिन'],
    ],
    en: {
      sections: [
        { h: 'Long weekends in March 2027', list: [
          '20–23 March (Saturday to Tuesday): take Monday 22 March off and Holi gives you four days in a row.',
          '26–28 March (Friday to Sunday): Good Friday, with Easter on the Sunday.',
        ] },
        { h: 'Holi 2027: 22 or 23 March?', paras: [
          'Two dates are in circulation and both are right for their purpose. Many panchangs place Holika Dahan on the evening of Sunday 21 March and the colour festival on Monday 22 March. The central government list keeps Holika Dahan as a restricted holiday on 22 March and gives the gazetted Holi holiday on Tuesday 23 March. Offices and schools follow their own state list, so check it before planning travel.',
        ] },
        { h: 'Bank holidays in March 2027', paras: [
          'Banks close on every Sunday and on the second and fourth Saturday: 13 and 27 March. Holi, Id-ul-Fitr and Good Friday are bank holidays in most states, but the exact list is set state by state by the Reserve Bank of India; check rbi.org.in before a branch visit. 31 March is the last working day of the financial year, and banks usually stay open for government receipts even when it is busy.',
        ] },
        { h: 'Planning March 2027', paras: [
          'March 2027 has 31 days and starts on a Monday. A Monday-to-Friday office has 23 weekdays; take away Id-ul-Fitr, Holi and Good Friday and 20 working days are left.',
          'It is exam month: CBSE Class 10 theory papers end on 9 March and Class 12 papers continue into April. Ramzan ends with Id-ul-Fitr around 10 March, depending on the moon. It is also the end of the financial year, so tax-saving investments for 2026-27 and pending office claims are usually closed before 31 March.',
        ] },
      ],
      faq: [
        ['When is Holi 2027?', 'Many panchangs: Holika Dahan on 21 March evening, colour Holi on 22 March. The central government holiday is Tuesday 23 March.'],
        ['Is Good Friday 2027 a holiday?', 'Yes, Friday 26 March 2027 is a gazetted central holiday, and banks are closed in most states.'],
        ['How many working days are there in March 2027?', 'For a Monday-to-Friday office: 23 weekdays minus 3 holidays (Id-ul-Fitr, Holi, Good Friday) = 20 working days.'],
      ],
    },
    hi: {
      sections: [
        { h: 'मार्च 2027 के लंबे वीकेंड', list: [
          '20–23 मार्च (शनिवार से मंगलवार): सोमवार 22 मार्च की छुट्टी ले लें तो होली के साथ लगातार चार दिन।',
          '26–28 मार्च (शुक्रवार से रविवार): गुड फ़्राइडे, और रविवार को ईस्टर।',
        ] },
        { h: 'होली 2027: 22 या 23 मार्च?', paras: [
          'दो तारीख़ें चल रही हैं और दोनों अपनी जगह सही हैं। कई पंचांग होलिका दहन रविवार 21 मार्च की शाम और रंग वाली होली सोमवार 22 मार्च बताते हैं। केंद्र सरकार की सूची में होलिका दहन 22 मार्च को प्रतिबंधित छुट्टी है और होली की राजपत्रित छुट्टी मंगलवार 23 मार्च को। दफ़्तर और स्कूल अपने राज्य की सूची मानते हैं, इसलिए यात्रा से पहले उसे देख लें।',
        ] },
        { h: 'मार्च 2027 में बैंक की छुट्टियाँ', paras: [
          'बैंक हर रविवार और महीने के दूसरे व चौथे शनिवार को बंद रहते हैं: 13 और 27 मार्च। होली, ईद-उल-फ़ित्र और गुड फ़्राइडे ज़्यादातर राज्यों में बैंक की छुट्टी हैं, पर पक्की सूची रिज़र्व बैंक हर राज्य के लिए अलग बनाता है — शाखा जाने से पहले rbi.org.in देख लें। 31 मार्च वित्त वर्ष का आख़िरी कामकाजी दिन है।',
        ] },
        { h: 'मार्च 2027 की प्लानिंग', paras: [
          'मार्च 2027 में 31 दिन हैं और यह सोमवार से शुरू होता है। सोमवार से शुक्रवार वाले दफ़्तर में 23 कामकाजी दिन हैं; ईद-उल-फ़ित्र, होली और गुड फ़्राइडे घटाएँ तो 20 बचते हैं।',
          'यह परीक्षा का महीना है: CBSE कक्षा 10 के पेपर 9 मार्च को ख़त्म होते हैं और कक्षा 12 के अप्रैल तक चलते हैं। रमज़ान चाँद के हिसाब से लगभग 10 मार्च को ईद-उल-फ़ित्र के साथ ख़त्म होता है। वित्त वर्ष भी ख़त्म होता है, इसलिए 2026-27 के टैक्स-बचत निवेश और दफ़्तर के बाक़ी क्लेम 31 मार्च से पहले निपटा लिए जाते हैं।',
        ] },
      ],
      faq: [
        ['होली 2027 कब है?', 'कई पंचांग: होलिका दहन 21 मार्च की शाम, रंग वाली होली 22 मार्च। केंद्र सरकार की छुट्टी मंगलवार 23 मार्च को।'],
        ['क्या गुड फ़्राइडे 2027 को छुट्टी है?', 'हाँ, शुक्रवार 26 मार्च 2027 केंद्र की राजपत्रित छुट्टी है, और ज़्यादातर राज्यों में बैंक बंद रहते हैं।'],
        ['मार्च 2027 में कितने कामकाजी दिन हैं?', 'सोमवार से शुक्रवार वाले दफ़्तर में: 23 में से 3 छुट्टियाँ (ईद, होली, गुड फ़्राइडे) घटाकर 20 दिन।'],
      ],
    },
  },
  3: { // April
    rows: [
      ['2027-04-01', 'New financial year begins', 'नया वित्त वर्ष शुरू', 'n', 'Banks close their yearly accounts; counters may be closed to the public in some banks', 'बैंक सालाना खाते बंद करते हैं; कुछ बैंकों में काउंटर बंद रह सकते हैं'],
      ['2027-04-07', 'Chaitra Navratri begins / Gudi Padwa / Ugadi / Cheti Chand', 'चैत्र नवरात्रि शुरू / गुड़ी पड़वा / उगादि / चेटी चंड', 'r', 'Hindu new year in many regions', 'कई इलाक़ों में हिंदू नव वर्ष'],
      ['2027-04-14', 'Vaisakhi / Vishu / Tamil New Year; Ambedkar Jayanti', 'बैसाखी / विशु / तमिल नव वर्ष; आंबेडकर जयंती', 'r', 'Ambedkar Jayanti is not on the central list but is a holiday in many states and banks', 'आंबेडकर जयंती केंद्र की सूची में नहीं, पर कई राज्यों और बैंकों में छुट्टी'],
      ['2027-04-15', 'Ram Navami', 'राम नवमी', 'g', 'Also Bengali New Year and Bohag Bihu (restricted)', 'इसी दिन बंगाली नव वर्ष और बोहाग बिहू (प्रतिबंधित)'],
      ['2027-04-19', 'Mahavir Jayanti', 'महावीर जयंती', 'g', 'Monday', 'सोमवार'],
    ],
    en: {
      sections: [
        { h: 'Long weekends in April 2027', list: [
          '15–19 April (Thursday to Monday): Ram Navami on Thursday and Mahavir Jayanti on Monday. One day of leave on Friday 16 April gives five days in a row, the best break of the first half of the year.',
        ] },
        { h: 'Bank holidays in April 2027', paras: [
          'Banks close on every Sunday and on 10 and 24 April (second and fourth Saturday). On 1 April banks close their yearly accounts and in many states counters are not open to the public that day, though UPI and ATMs work. Ambedkar Jayanti (14 April) is a bank holiday in most states even though it is not on the central office list; check RBI’s list for your state.',
        ] },
        { h: 'Planning April 2027', paras: [
          'April 2027 has 30 days and starts on a Thursday, so it has five Thursdays and five Fridays. A Monday-to-Friday office has 22 weekdays; take away Ram Navami and Mahavir Jayanti and 20 working days are left.',
          'It is the start of the new financial year and of the new school session in CBSE schools. CBSE Class 12 papers end on 9 April. Chaitra Navratri runs from 7 April to Ram Navami on 15 April, and harvest new years (Vaisakhi, Vishu, Puthandu, Bohag Bihu, Pohela Boishakh) fall on 14–15 April. Summer heat builds through the month in north and central India.',
        ] },
      ],
      faq: [
        ['When is Ram Navami 2027?', 'Thursday 15 April 2027, a gazetted central holiday.'],
        ['Is 14 April 2027 a bank holiday?', 'In most states yes, for Ambedkar Jayanti, though it is not on the central government office list. Check RBI’s list for your state.'],
        ['How many working days are there in April 2027?', '22 weekdays minus Ram Navami and Mahavir Jayanti = 20 working days.'],
      ],
    },
    hi: {
      sections: [
        { h: 'अप्रैल 2027 के लंबे वीकेंड', list: [
          '15–19 अप्रैल (गुरुवार से सोमवार): गुरुवार को राम नवमी और सोमवार को महावीर जयंती। शुक्रवार 16 अप्रैल की एक छुट्टी ले लें तो लगातार पाँच दिन — साल के पहले आधे का सबसे अच्छा ब्रेक।',
        ] },
        { h: 'अप्रैल 2027 में बैंक की छुट्टियाँ', paras: [
          'बैंक हर रविवार और 10 व 24 अप्रैल (दूसरा और चौथा शनिवार) को बंद रहते हैं। 1 अप्रैल को बैंक सालाना खाते बंद करते हैं और कई राज्यों में उस दिन काउंटर आम लोगों के लिए नहीं खुलते, पर UPI और ATM चलते हैं। आंबेडकर जयंती (14 अप्रैल) केंद्र के दफ़्तरों की सूची में नहीं है, फिर भी ज़्यादातर राज्यों में बैंक की छुट्टी है; अपने राज्य की RBI सूची देखें।',
        ] },
        { h: 'अप्रैल 2027 की प्लानिंग', paras: [
          'अप्रैल 2027 में 30 दिन हैं और यह गुरुवार से शुरू होता है, इसलिए इसमें पाँच गुरुवार और पाँच शुक्रवार हैं। सोमवार से शुक्रवार वाले दफ़्तर में 22 कामकाजी दिन; राम नवमी और महावीर जयंती घटाकर 20।',
          'नया वित्त वर्ष और CBSE स्कूलों का नया सत्र शुरू होता है। CBSE कक्षा 12 के पेपर 9 अप्रैल को ख़त्म होते हैं। चैत्र नवरात्रि 7 अप्रैल से राम नवमी (15 अप्रैल) तक चलती है, और फ़सल के नए साल — बैसाखी, विशु, पुथांडु, बोहाग बिहू, पोइला बोइशाख — 14–15 अप्रैल को आते हैं। उत्तर और मध्य भारत में गर्मी बढ़ने लगती है।',
        ] },
      ],
      faq: [
        ['राम नवमी 2027 कब है?', 'गुरुवार, 15 अप्रैल 2027 — केंद्र की राजपत्रित छुट्टी।'],
        ['क्या 14 अप्रैल 2027 को बैंक बंद रहेंगे?', 'ज़्यादातर राज्यों में हाँ, आंबेडकर जयंती के लिए, हालाँकि यह केंद्र के दफ़्तरों की सूची में नहीं है। अपने राज्य की RBI सूची देखें।'],
        ['अप्रैल 2027 में कितने कामकाजी दिन हैं?', '22 में से राम नवमी और महावीर जयंती घटाकर 20 दिन।'],
      ],
    },
  },
  4: { // May
    rows: [
      ['2027-05-01', 'Labour Day / Maharashtra Day / Gujarat Day', 'मज़दूर दिवस / महाराष्ट्र दिवस / गुजरात दिवस', 's', 'State holiday in some states; banks closed there', 'कुछ राज्यों में छुट्टी; वहाँ बैंक बंद'],
      ['2027-05-09', 'Rabindranath Tagore Jayanti', 'रवींद्रनाथ टैगोर जयंती', 'r', 'Sunday', 'रविवार'],
      ['2027-05-17', 'Id-ul-Zuha (Bakrid)', 'ईद-उल-ज़ुहा (बकरीद)', 'g', 'Depends on the moon', 'चाँद पर निर्भर'],
      ['2027-05-20', 'Buddha Purnima', 'बुद्ध पूर्णिमा', 'g', 'Thursday', 'गुरुवार'],
    ],
    en: {
      sections: [
        { h: 'Long weekends in May 2027', list: [
          '15–17 May (Saturday to Monday): Bakrid on Monday, if the moon keeps it on 17 May.',
          '20–23 May (Thursday to Sunday): Buddha Purnima on Thursday; take Friday 21 May off for four days.',
        ] },
        { h: 'Bank holidays in May 2027', paras: [
          'Banks close on every Sunday and on 8 and 22 May. Bakrid and Buddha Purnima are bank holidays in most states; 1 May is a bank holiday only in states that observe Labour Day or their state day, such as Maharashtra. Check RBI’s list for your state.',
        ] },
        { h: 'Planning May 2027', paras: [
          'May 2027 has 31 days and starts on a Saturday, so it has five Saturdays and five Sundays and only 21 weekdays. Take away Bakrid and Buddha Purnima and a Monday-to-Friday office has 19 working days, the fewest of any month in 2027.',
          'Summer vacations begin in most north Indian schools, and board exam results usually come out in May. It is the hottest month across much of the plains, so outdoor travel is easier in the hills. The new Form 16 and income tax return forms for the year normally become available from around this time.',
        ] },
      ],
      faq: [
        ['When is Bakrid 2027?', 'Expected on Monday 17 May 2027 (central list); the final date depends on the moon.'],
        ['When is Buddha Purnima 2027?', 'Thursday 20 May 2027, a gazetted central holiday.'],
        ['How many working days are there in May 2027?', '21 weekdays minus Bakrid and Buddha Purnima = 19 working days.'],
      ],
    },
    hi: {
      sections: [
        { h: 'मई 2027 के लंबे वीकेंड', list: [
          '15–17 मई (शनिवार से सोमवार): सोमवार को बकरीद, अगर चाँद के हिसाब से 17 मई ही रहे।',
          '20–23 मई (गुरुवार से रविवार): गुरुवार को बुद्ध पूर्णिमा; शुक्रवार 21 मई की छुट्टी लें तो चार दिन।',
        ] },
        { h: 'मई 2027 में बैंक की छुट्टियाँ', paras: [
          'बैंक हर रविवार और 8 व 22 मई को बंद रहते हैं। बकरीद और बुद्ध पूर्णिमा ज़्यादातर राज्यों में बैंक की छुट्टी हैं; 1 मई सिर्फ़ उन राज्यों में जहाँ मज़दूर दिवस या राज्य दिवस (जैसे महाराष्ट्र) मनाया जाता है। अपने राज्य की RBI सूची देखें।',
        ] },
        { h: 'मई 2027 की प्लानिंग', paras: [
          'मई 2027 में 31 दिन हैं और यह शनिवार से शुरू होता है, इसलिए पाँच शनिवार और पाँच रविवार हैं और सिर्फ़ 21 कामकाजी दिन। बकरीद और बुद्ध पूर्णिमा घटाकर 19 — 2027 का सबसे कम कामकाजी दिनों वाला महीना।',
          'उत्तर भारत के ज़्यादातर स्कूलों में गर्मी की छुट्टियाँ शुरू होती हैं, और बोर्ड परीक्षा के नतीजे आम तौर पर मई में आते हैं। मैदानों में यह सबसे गर्म महीना है, इसलिए घूमने के लिए पहाड़ बेहतर हैं। साल के नए Form 16 और इनकम टैक्स रिटर्न के फ़ॉर्म भी आम तौर पर इसी समय से मिलने लगते हैं।',
        ] },
      ],
      faq: [
        ['बकरीद 2027 कब है?', 'केंद्र की सूची में सोमवार, 17 मई 2027; पक्की तारीख़ चाँद पर निर्भर है।'],
        ['बुद्ध पूर्णिमा 2027 कब है?', 'गुरुवार, 20 मई 2027 — केंद्र की राजपत्रित छुट्टी।'],
        ['मई 2027 में कितने कामकाजी दिन हैं?', '21 में से बकरीद और बुद्ध पूर्णिमा घटाकर 19 दिन।'],
      ],
    },
  },
  5: { // June
    rows: [
      ['2027-06-16', 'Muharram (Ashura)', 'मुहर्रम (आशूरा)', 'g', 'Depends on the moon', 'चाँद पर निर्भर'],
      ['2027-06-21', 'International Yoga Day', 'अंतरराष्ट्रीय योग दिवस', 'n', 'Not a holiday', 'छुट्टी नहीं'],
    ],
    en: {
      sections: [
        { h: 'Holidays and long weekends in June 2027', paras: [
          'June 2027 has one central holiday: Muharram on Wednesday 16 June, which falls mid-week, so there is no natural long weekend this month. Banks close on every Sunday and on 12 and 26 June, and on Muharram in most states.',
        ] },
        { h: 'Planning June 2027', paras: [
          'June 2027 has 30 days and starts on a Tuesday. A Monday-to-Friday office has 22 weekdays; take away Muharram and 21 working days are left.',
          'The south-west monsoon normally reaches Kerala around 1 June and spreads north through the month, so travel plans for the hills and the coast should allow for rain. Schools in south India reopen in early June; in the north most reopen at the end of the month or in early July. The income tax return season starts in earnest, with the usual due date for most salaried people at the end of July; check the current date on incometax.gov.in.',
        ] },
      ],
      faq: [
        ['When is Muharram 2027?', 'Expected on Wednesday 16 June 2027 (central list); it depends on the moon.'],
        ['How many working days are there in June 2027?', '22 weekdays minus Muharram = 21 working days.'],
      ],
    },
    hi: {
      sections: [
        { h: 'जून 2027 की छुट्टियाँ और वीकेंड', paras: [
          'जून 2027 में केंद्र की एक ही छुट्टी है: बुधवार 16 जून को मुहर्रम, जो हफ़्ते के बीच में है — इसलिए इस महीने कोई स्वाभाविक लंबा वीकेंड नहीं। बैंक हर रविवार, 12 और 26 जून को, और ज़्यादातर राज्यों में मुहर्रम पर बंद रहते हैं।',
        ] },
        { h: 'जून 2027 की प्लानिंग', paras: [
          'जून 2027 में 30 दिन हैं और यह मंगलवार से शुरू होता है। सोमवार से शुक्रवार वाले दफ़्तर में 22 दिन; मुहर्रम घटाकर 21 कामकाजी दिन।',
          'दक्षिण-पश्चिम मानसून आम तौर पर 1 जून के आसपास केरल पहुँचता है और महीने भर में उत्तर की ओर बढ़ता है, इसलिए पहाड़ और समुद्र तट की यात्रा में बारिश का ध्यान रखें। दक्षिण भारत के स्कूल जून की शुरुआत में खुलते हैं; उत्तर में ज़्यादातर महीने के अंत या जुलाई की शुरुआत में। इनकम टैक्स रिटर्न का मौसम भी ज़ोर पकड़ता है — ज़्यादातर नौकरीपेशा लोगों की आम आख़िरी तारीख़ जुलाई के अंत में होती है; ताज़ा तारीख़ incometax.gov.in पर देखें।',
        ] },
      ],
      faq: [
        ['मुहर्रम 2027 कब है?', 'केंद्र की सूची में बुधवार, 16 जून 2027; चाँद पर निर्भर।'],
        ['जून 2027 में कितने कामकाजी दिन हैं?', '22 में से मुहर्रम घटाकर 21 दिन।'],
      ],
    },
  },
  6: { // July
    rows: [
      ['2027-07-05', 'Rath Yatra', 'रथ यात्रा', 'r', 'State holiday in Odisha', 'ओडिशा में राज्य की छुट्टी'],
    ],
    en: {
      sections: [
        { h: 'Holidays in July 2027', paras: [
          'July 2027 has no gazetted central holiday. Rath Yatra on Monday 5 July is a restricted holiday and a state holiday in Odisha. Banks close on every Sunday and on 10 and 24 July; some states add local festivals, so check RBI’s list for yours.',
        ] },
        { h: 'Planning July 2027', paras: [
          'July 2027 has 31 days and starts on a Thursday, with five Thursdays, Fridays and Saturdays. With no central holiday, a Monday-to-Friday office has all 22 weekdays as working days, the most of any month in the first half of the year.',
          'It is the heart of the monsoon: landslides can close hill roads, so check the weather before a trip. The income tax return season peaks; filing early avoids the last-week rush on the portal. The holy month of Sawan begins in July in north India, with Kanwar Yatra traffic on some highways.',
        ] },
      ],
      faq: [
        ['Is there any holiday in July 2027?', 'No gazetted central holiday. Rath Yatra (5 July) is a restricted holiday and a state holiday in Odisha.'],
        ['How many working days are there in July 2027?', '22 weekdays, all working days for a Monday-to-Friday office.'],
      ],
    },
    hi: {
      sections: [
        { h: 'जुलाई 2027 की छुट्टियाँ', paras: [
          'जुलाई 2027 में केंद्र की कोई राजपत्रित छुट्टी नहीं है। सोमवार 5 जुलाई को रथ यात्रा प्रतिबंधित छुट्टी है और ओडिशा में राज्य की छुट्टी। बैंक हर रविवार और 10 व 24 जुलाई को बंद रहते हैं; कुछ राज्य स्थानीय त्योहार जोड़ते हैं, इसलिए अपने राज्य की RBI सूची देखें।',
        ] },
        { h: 'जुलाई 2027 की प्लानिंग', paras: [
          'जुलाई 2027 में 31 दिन हैं और यह गुरुवार से शुरू होता है — पाँच गुरुवार, शुक्रवार और शनिवार। केंद्र की कोई छुट्टी न होने से सोमवार से शुक्रवार वाले दफ़्तर में पूरे 22 कामकाजी दिन हैं।',
          'यह मानसून का बीच का समय है: भूस्खलन से पहाड़ी सड़कें बंद हो सकती हैं, इसलिए यात्रा से पहले मौसम देखें। इनकम टैक्स रिटर्न का मौसम चरम पर होता है; जल्दी फ़ाइल करने से आख़िरी हफ़्ते की भीड़ से बचते हैं। उत्तर भारत में सावन का पवित्र महीना जुलाई में शुरू होता है, और कुछ राजमार्गों पर कांवड़ यात्रा की भीड़ रहती है।',
        ] },
      ],
      faq: [
        ['क्या जुलाई 2027 में कोई छुट्टी है?', 'केंद्र की कोई राजपत्रित छुट्टी नहीं। रथ यात्रा (5 जुलाई) प्रतिबंधित छुट्टी है और ओडिशा में राज्य की छुट्टी।'],
        ['जुलाई 2027 में कितने कामकाजी दिन हैं?', '22 दिन — सोमवार से शुक्रवार वाले दफ़्तर के लिए सब कामकाजी।'],
      ],
    },
  },
  7: { // August
    rows: [
      ['2027-08-15', 'Independence Day; Milad-un-Nabi; Parsi New Year', 'स्वतंत्रता दिवस; मिलाद-उन-नबी; पारसी नव वर्ष', 'g', 'All on Sunday; no substitute holiday', 'सब रविवार को; बदले में छुट्टी नहीं'],
      ['2027-08-17', 'Raksha Bandhan', 'रक्षा बंधन', 'r', 'Tuesday; state holiday in some states', 'मंगलवार; कुछ राज्यों में छुट्टी'],
      ['2027-08-25', 'Janmashtami (Vaishnav)', 'जन्माष्टमी (वैष्णव)', 'g', 'Smarta tradition keeps it on 24 August', 'स्मार्त परंपरा में 24 अगस्त'],
    ],
    en: {
      sections: [
        { h: 'Holidays in August 2027', paras: [
          'Independence Day falls on Sunday 15 August, the same day as Milad-un-Nabi on the central list and the Parsi New Year. The central rules give no substitute holiday when a holiday falls on a weekend, so offices do not get a Monday off. Raksha Bandhan on Tuesday 17 August is a restricted holiday, and Janmashtami on Wednesday 25 August is a gazetted one.',
          'Banks close on every Sunday and on 14 and 28 August. Saturday 14 August is the second Saturday, so many people get 14–15 August as a two-day break before Independence Day without taking leave.',
        ] },
        { h: 'Janmashtami 2027: 24 or 25 August?', paras: [
          'Panchangs give two dates. The Smarta tradition, followed in many homes, keeps the fast and midnight puja on Tuesday 24 August; the Vaishnav tradition, followed by ISKCON and Mathura-Vrindavan temples, keeps it on Wednesday 25 August. The central government holiday is on 25 August.',
        ] },
        { h: 'Planning August 2027', paras: [
          'August 2027 has 31 days and starts on a Sunday. A Monday-to-Friday office has 22 weekdays; take away Janmashtami and 21 working days are left. The monsoon continues, and schools hold Independence Day programmes, speech and essay competitions in the week before 15 August.',
        ] },
      ],
      faq: [
        ['Is there a holiday on Monday 16 August 2027?', 'No. Independence Day is on Sunday, and central rules give no substitute holiday.'],
        ['When is Raksha Bandhan 2027?', 'Tuesday 17 August 2027; it is a restricted holiday on the central list.'],
        ['How many working days are there in August 2027?', '22 weekdays minus Janmashtami = 21 working days.'],
      ],
    },
    hi: {
      sections: [
        { h: 'अगस्त 2027 की छुट्टियाँ', paras: [
          'स्वतंत्रता दिवस रविवार 15 अगस्त को है — केंद्र की सूची में उसी दिन मिलाद-उन-नबी और पारसी नव वर्ष भी। केंद्र के नियमों में वीकेंड पर पड़ने वाली छुट्टी के बदले छुट्टी नहीं मिलती, इसलिए सोमवार को दफ़्तर खुले रहेंगे। मंगलवार 17 अगस्त को रक्षा बंधन प्रतिबंधित छुट्टी है, और बुधवार 25 अगस्त को जन्माष्टमी राजपत्रित।',
          'बैंक हर रविवार और 14 व 28 अगस्त को बंद रहते हैं। शनिवार 14 अगस्त दूसरा शनिवार है, इसलिए बहुत से लोगों को बिना छुट्टी लिए 14–15 अगस्त का दो दिन का ब्रेक मिलता है।',
        ] },
        { h: 'जन्माष्टमी 2027: 24 या 25 अगस्त?', paras: [
          'पंचांग दो तारीख़ें देते हैं। स्मार्त परंपरा, जिसे बहुत से घर मानते हैं, व्रत और आधी रात की पूजा मंगलवार 24 अगस्त को रखती है; वैष्णव परंपरा — इस्कॉन और मथुरा-वृंदावन के मंदिर — बुधवार 25 अगस्त को। केंद्र सरकार की छुट्टी 25 अगस्त को है।',
        ] },
        { h: 'अगस्त 2027 की प्लानिंग', paras: [
          'अगस्त 2027 में 31 दिन हैं और यह रविवार से शुरू होता है। सोमवार से शुक्रवार वाले दफ़्तर में 22 दिन; जन्माष्टमी घटाकर 21 कामकाजी दिन। मानसून जारी रहता है, और स्कूलों में 15 अगस्त से पहले के हफ़्ते में भाषण और निबंध प्रतियोगिताएँ होती हैं।',
        ] },
      ],
      faq: [
        ['क्या सोमवार 16 अगस्त 2027 को छुट्टी है?', 'नहीं। स्वतंत्रता दिवस रविवार को है, और केंद्र के नियमों में बदले में छुट्टी नहीं मिलती।'],
        ['रक्षा बंधन 2027 कब है?', 'मंगलवार, 17 अगस्त 2027; केंद्र की सूची में प्रतिबंधित छुट्टी।'],
        ['अगस्त 2027 में कितने कामकाजी दिन हैं?', '22 में से जन्माष्टमी घटाकर 21 दिन।'],
      ],
    },
  },
  8: { // September
    rows: [
      ['2027-09-04', 'Ganesh Chaturthi', 'गणेश चतुर्थी', 'r', 'Saturday; state holiday in Maharashtra, Karnataka and others', 'शनिवार; महाराष्ट्र, कर्नाटक आदि में राज्य की छुट्टी'],
      ['2027-09-05', 'Teachers’ Day', 'शिक्षक दिवस', 'n', 'Sunday; schools celebrate on the nearest working day', 'रविवार; स्कूल पास के कामकाजी दिन मनाते हैं'],
      ['2027-09-12', 'Onam (Thiruvonam)', 'ओणम (तिरुवोणम)', 'r', 'Sunday; state holiday in Kerala', 'रविवार; केरल में राज्य की छुट्टी'],
      ['2027-09-14', 'Hindi Diwas', 'हिंदी दिवस', 'n', 'Not a holiday', 'छुट्टी नहीं'],
      ['2027-09-30', 'Sharad Navratri begins', 'शारदीय नवरात्रि शुरू', 'n', 'Dussehra on 9 October', 'दशहरा 9 अक्टूबर को'],
    ],
    en: {
      sections: [
        { h: 'Holidays in September 2027', paras: [
          'September 2027 has no gazetted central holiday. Ganesh Chaturthi (Saturday 4 September) and Onam (Sunday 12 September) are restricted holidays and fall on a weekend this year. Banks close on every Sunday and on 11 and 25 September, plus Ganesh Chaturthi in Maharashtra and nearby states and Onam days in Kerala.',
        ] },
        { h: 'Planning September 2027', paras: [
          'September 2027 has 30 days and starts on a Wednesday. With no central holiday, a Monday-to-Friday office has all 22 weekdays as working days.',
          'Teachers’ Day falls on a Sunday this year, so schools celebrate on Friday 3 or Monday 6 September. The Ganeshotsav runs from 4 September for up to ten days, ending with immersion around 14 September. Pitru Paksha, the fortnight for remembering ancestors, comes in the second half of the month, and Sharad Navratri begins on 30 September. The monsoon begins to withdraw from north-west India towards the end of the month.',
        ] },
      ],
      faq: [
        ['When is Ganesh Chaturthi 2027?', 'Saturday 4 September 2027.'],
        ['Is there any central holiday in September 2027?', 'No gazetted holiday. Ganesh Chaturthi and Onam are restricted holidays, and both fall on a weekend.'],
        ['When does Navratri 2027 start?', 'Sharad Navratri begins on Thursday 30 September 2027, and Dussehra is on 9 October.'],
      ],
    },
    hi: {
      sections: [
        { h: 'सितंबर 2027 की छुट्टियाँ', paras: [
          'सितंबर 2027 में केंद्र की कोई राजपत्रित छुट्टी नहीं है। गणेश चतुर्थी (शनिवार 4 सितंबर) और ओणम (रविवार 12 सितंबर) प्रतिबंधित छुट्टियाँ हैं और इस साल दोनों वीकेंड पर हैं। बैंक हर रविवार और 11 व 25 सितंबर को बंद रहते हैं, साथ ही महाराष्ट्र और आसपास के राज्यों में गणेश चतुर्थी पर और केरल में ओणम के दिनों में।',
        ] },
        { h: 'सितंबर 2027 की प्लानिंग', paras: [
          'सितंबर 2027 में 30 दिन हैं और यह बुधवार से शुरू होता है। केंद्र की कोई छुट्टी न होने से सोमवार से शुक्रवार वाले दफ़्तर में पूरे 22 कामकाजी दिन हैं।',
          'इस साल शिक्षक दिवस रविवार को है, इसलिए स्कूल शुक्रवार 3 या सोमवार 6 सितंबर को मनाएँगे। गणेशोत्सव 4 सितंबर से दस दिन तक चलता है और लगभग 14 सितंबर को विसर्जन के साथ ख़त्म होता है। पितरों को याद करने का पखवाड़ा, पितृ पक्ष, महीने के दूसरे आधे में आता है, और शारदीय नवरात्रि 30 सितंबर से शुरू होती है। महीने के आख़िर तक उत्तर-पश्चिम भारत से मानसून लौटने लगता है।',
        ] },
      ],
      faq: [
        ['गणेश चतुर्थी 2027 कब है?', 'शनिवार, 4 सितंबर 2027।'],
        ['क्या सितंबर 2027 में केंद्र की कोई छुट्टी है?', 'कोई राजपत्रित छुट्टी नहीं। गणेश चतुर्थी और ओणम प्रतिबंधित छुट्टियाँ हैं, और दोनों वीकेंड पर हैं।'],
        ['नवरात्रि 2027 कब से है?', 'शारदीय नवरात्रि गुरुवार, 30 सितंबर 2027 से; दशहरा 9 अक्टूबर को।'],
      ],
    },
  },
  9: { // October
    rows: [
      ['2027-10-02', 'Gandhi Jayanti', 'गांधी जयंती', 'g', 'Saturday', 'शनिवार'],
      ['2027-10-06', 'Durga Puja: Saptami', 'दुर्गा पूजा: सप्तमी', 'r', 'Durga Puja days are state holidays in West Bengal and the east', 'पश्चिम बंगाल और पूर्व में दुर्गा पूजा के दिन राज्य की छुट्टी'],
      ['2027-10-07', 'Durga Puja: Mahashtami', 'दुर्गा पूजा: महाअष्टमी', 'r', '', ''],
      ['2027-10-08', 'Durga Puja: Mahanavami', 'दुर्गा पूजा: महानवमी', 'r', '', ''],
      ['2027-10-09', 'Dussehra (Vijaya Dashami)', 'दशहरा (विजयादशमी)', 'g', 'Saturday; also the second Saturday (banks closed)', 'शनिवार; इसी दिन दूसरा शनिवार (बैंक बंद)'],
      ['2027-10-15', 'Valmiki Jayanti', 'वाल्मीकि जयंती', 'r', '', ''],
      ['2027-10-18', 'Karwa Chauth', 'करवा चौथ', 'r', 'Monday', 'सोमवार'],
      ['2027-10-28', 'Naraka Chaturdashi (Choti Diwali)', 'नरक चतुर्दशी (छोटी दिवाली)', 'r', '', ''],
      ['2027-10-29', 'Diwali', 'दिवाली', 'g', 'Friday', 'शुक्रवार'],
      ['2027-10-30', 'Govardhan Puja', 'गोवर्धन पूजा', 'r', 'Saturday', 'शनिवार'],
      ['2027-10-31', 'Bhai Dooj', 'भाई दूज', 'r', 'Sunday', 'रविवार'],
    ],
    en: {
      sections: [
        { h: 'Long weekends in October 2027', list: [
          '6–10 October (Wednesday to Sunday): Durga Puja and Dussehra. Saptami, Ashtami and Navami are restricted holidays; with two of them and Dussehra on Saturday, many people get a five-day break, and in West Bengal and the east these are state holidays anyway.',
          '28–31 October (Thursday to Sunday): Choti Diwali, Diwali on Friday, Govardhan Puja on Saturday and Bhai Dooj on Sunday. One restricted holiday on Thursday makes it four days.',
        ] },
        { h: 'Bank holidays in October 2027', paras: [
          'Banks close on every Sunday and on 9 and 23 October. Gandhi Jayanti falls on Saturday 2 October, which is the first Saturday, so banks close for it that day; Dussehra on 9 October is also the second Saturday. Diwali on 29 October is a bank holiday everywhere; Durga Puja days and Bhai Dooj are bank holidays only in some states.',
        ] },
        { h: 'Planning October 2027', paras: [
          'October 2027 has 31 days and starts on a Friday, so it has five Fridays, Saturdays and Sundays. A Monday-to-Friday office has 21 weekdays; Gandhi Jayanti and Dussehra fall on Saturdays, so only Diwali comes off and 20 working days are left.',
          'This is the peak festive season: train and flight fares for Diwali week rise early, so book well ahead. Festive sales by online shops usually run in the weeks before Dussehra and Diwali. The weather turns pleasant across most of India by the end of the month, and air quality in the north often drops after Diwali.',
        ] },
      ],
      faq: [
        ['When is Diwali 2027?', 'Friday 29 October 2027 (central list); Choti Diwali on 28 October, Govardhan Puja on 30 and Bhai Dooj on 31 October.'],
        ['When is Dussehra 2027?', 'Saturday 9 October 2027, a gazetted holiday that falls on the second Saturday.'],
        ['When is Karwa Chauth 2027?', 'Monday 18 October 2027.'],
      ],
    },
    hi: {
      sections: [
        { h: 'अक्टूबर 2027 के लंबे वीकेंड', list: [
          '6–10 अक्टूबर (बुधवार से रविवार): दुर्गा पूजा और दशहरा। सप्तमी, अष्टमी और नवमी प्रतिबंधित छुट्टियाँ हैं; इनमें से दो और शनिवार के दशहरे के साथ बहुत से लोगों को पाँच दिन मिलते हैं, और पश्चिम बंगाल व पूर्व में ये वैसे भी राज्य की छुट्टियाँ हैं।',
          '28–31 अक्टूबर (गुरुवार से रविवार): छोटी दिवाली, शुक्रवार को दिवाली, शनिवार को गोवर्धन पूजा और रविवार को भाई दूज। गुरुवार की एक प्रतिबंधित छुट्टी से चार दिन।',
        ] },
        { h: 'अक्टूबर 2027 में बैंक की छुट्टियाँ', paras: [
          'बैंक हर रविवार और 9 व 23 अक्टूबर को बंद रहते हैं। गांधी जयंती शनिवार 2 अक्टूबर को है, जो पहला शनिवार है, इसलिए उस दिन बैंक उसी के लिए बंद रहेंगे; 9 अक्टूबर का दशहरा दूसरा शनिवार भी है। दिवाली (29 अक्टूबर) हर जगह बैंक की छुट्टी है; दुर्गा पूजा और भाई दूज सिर्फ़ कुछ राज्यों में।',
        ] },
        { h: 'अक्टूबर 2027 की प्लानिंग', paras: [
          'अक्टूबर 2027 में 31 दिन हैं और यह शुक्रवार से शुरू होता है — पाँच शुक्रवार, शनिवार और रविवार। सोमवार से शुक्रवार वाले दफ़्तर में 21 दिन; गांधी जयंती और दशहरा शनिवार को हैं, इसलिए सिर्फ़ दिवाली घटेगी और 20 कामकाजी दिन बचेंगे।',
          'यह त्योहारों का सबसे बड़ा मौसम है: दिवाली वाले हफ़्ते के ट्रेन और हवाई टिकट जल्दी महँगे होते हैं, इसलिए पहले से बुक करें। ऑनलाइन दुकानों की त्योहारी सेल आम तौर पर दशहरा और दिवाली से पहले के हफ़्तों में चलती है। महीने के अंत तक ज़्यादातर भारत में मौसम सुहाना हो जाता है, और उत्तर में दिवाली के बाद अक्सर हवा ख़राब होती है।',
        ] },
      ],
      faq: [
        ['दिवाली 2027 कब है?', 'शुक्रवार, 29 अक्टूबर 2027 (केंद्र की सूची); छोटी दिवाली 28, गोवर्धन पूजा 30 और भाई दूज 31 अक्टूबर को।'],
        ['दशहरा 2027 कब है?', 'शनिवार, 9 अक्टूबर 2027 — राजपत्रित छुट्टी, जो दूसरे शनिवार को पड़ रही है।'],
        ['करवा चौथ 2027 कब है?', 'सोमवार, 18 अक्टूबर 2027।'],
      ],
    },
  },
  10: { // November
    rows: [
      ['2027-11-04', 'Chhath Puja', 'छठ पूजा', 'r', 'State holiday in Bihar and Jharkhand', 'बिहार और झारखंड में राज्य की छुट्टी'],
      ['2027-11-14', 'Guru Nanak Jayanti; Children’s Day', 'गुरु नानक जयंती; बाल दिवस', 'g', 'Sunday; no substitute holiday', 'रविवार; बदले में छुट्टी नहीं'],
      ['2027-11-24', 'Guru Tegh Bahadur Martyrdom Day', 'गुरु तेग बहादुर शहीदी दिवस', 'r', 'Wednesday', 'बुधवार'],
    ],
    en: {
      sections: [
        { h: 'Holidays in November 2027', paras: [
          'Guru Nanak Jayanti, the only gazetted holiday of the month, falls on Sunday 14 November, the same day as Children’s Day, so offices get no weekday off. Chhath Puja on Thursday 4 November is a restricted holiday and a state holiday in Bihar and Jharkhand, and Guru Tegh Bahadur’s Martyrdom Day on 24 November is a restricted holiday.',
          'Banks close on every Sunday and on 13 and 27 November. Saturday 13 November is the second Saturday, so 13–14 November is a two-day break for bank staff and customers alike.',
        ] },
        { h: 'Planning November 2027', paras: [
          'November 2027 has 30 days and starts on a Monday. With Guru Nanak Jayanti on a Sunday, a Monday-to-Friday office has all 22 weekdays as working days.',
          'Chhath brings heavy train traffic to Bihar and eastern Uttar Pradesh in the first week; book early. The wedding season picks up after Dev Uthani Ekadashi, and winter arrives in north India with fog on some mornings by the end of the month. Pensioners usually submit their yearly life certificate in November.',
        ] },
      ],
      faq: [
        ['When is Guru Nanak Jayanti 2027?', 'Sunday 14 November 2027, a gazetted holiday, the same day as Children’s Day.'],
        ['When is Chhath Puja 2027?', 'The main evening offering is on Thursday 4 November 2027 on the central list.'],
        ['How many working days are there in November 2027?', '22, since the only gazetted holiday falls on a Sunday.'],
      ],
    },
    hi: {
      sections: [
        { h: 'नवंबर 2027 की छुट्टियाँ', paras: [
          'महीने की इकलौती राजपत्रित छुट्टी गुरु नानक जयंती रविवार 14 नवंबर को है — उसी दिन बाल दिवस भी — इसलिए दफ़्तरों को हफ़्ते के बीच कोई छुट्टी नहीं मिलती। गुरुवार 4 नवंबर को छठ पूजा प्रतिबंधित छुट्टी है और बिहार-झारखंड में राज्य की छुट्टी, और 24 नवंबर को गुरु तेग बहादुर शहीदी दिवस प्रतिबंधित छुट्टी है।',
          'बैंक हर रविवार और 13 व 27 नवंबर को बंद रहते हैं। शनिवार 13 नवंबर दूसरा शनिवार है, इसलिए 13–14 नवंबर बैंक के लिए दो दिन का ब्रेक है।',
        ] },
        { h: 'नवंबर 2027 की प्लानिंग', paras: [
          'नवंबर 2027 में 30 दिन हैं और यह सोमवार से शुरू होता है। गुरु नानक जयंती रविवार को होने से सोमवार से शुक्रवार वाले दफ़्तर में पूरे 22 कामकाजी दिन हैं।',
          'पहले हफ़्ते में छठ के लिए बिहार और पूर्वी उत्तर प्रदेश की ट्रेनों में भारी भीड़ होती है; जल्दी बुक करें। देवउठनी एकादशी के बाद शादियों का मौसम तेज़ होता है, और महीने के अंत तक उत्तर भारत में सर्दी और कुछ सुबहों में कोहरा आ जाता है। पेंशनर आम तौर पर अपना सालाना जीवन प्रमाण पत्र नवंबर में जमा करते हैं।',
        ] },
      ],
      faq: [
        ['गुरु नानक जयंती 2027 कब है?', 'रविवार, 14 नवंबर 2027 — राजपत्रित छुट्टी, उसी दिन बाल दिवस।'],
        ['छठ पूजा 2027 कब है?', 'केंद्र की सूची में मुख्य शाम का अर्घ्य गुरुवार, 4 नवंबर 2027 को।'],
        ['नवंबर 2027 में कितने कामकाजी दिन हैं?', '22, क्योंकि इकलौती राजपत्रित छुट्टी रविवार को है।'],
      ],
    },
  },
  11: { // December
    rows: [
      ['2027-12-12', 'Hazrat Ali’s Birthday', 'हज़रत अली का जन्मदिन', 'r', 'Sunday', 'रविवार'],
      ['2027-12-24', 'Christmas Eve', 'क्रिसमस की पूर्व संध्या', 'r', 'Friday', 'शुक्रवार'],
      ['2027-12-25', 'Christmas', 'क्रिसमस', 'g', 'Saturday; also the fourth Saturday (banks closed)', 'शनिवार; इसी दिन चौथा शनिवार (बैंक बंद)'],
      ['2027-12-31', 'New Year’s Eve', 'नए साल की पूर्व संध्या', 'n', 'Friday; not a holiday', 'शुक्रवार; छुट्टी नहीं'],
    ],
    en: {
      sections: [
        { h: 'Long weekends in December 2027', list: [
          '24–26 December (Friday to Sunday): Christmas Eve is a restricted holiday on Friday and Christmas falls on Saturday.',
          '31 December – 2 January (Friday to Sunday): New Year’s Eve is on a Friday, and 1 January 2028 is a Saturday.',
        ] },
        { h: 'Bank holidays in December 2027', paras: [
          'Banks close on every Sunday and on 11 and 25 December; Christmas coincides with the fourth Saturday. Some north-eastern states add extra Christmas days, so check RBI’s list for your state.',
        ] },
        { h: 'Planning December 2027', paras: [
          'December 2027 has 31 days and starts on a Wednesday. Christmas falls on a Saturday, so a Monday-to-Friday office has all 23 weekdays as working days, the most of any month in 2027.',
          'Winter vacations in north India usually begin in the last week and are often extended during a cold wave; each state announces its own dates. Hill stations and Goa are at their busiest between Christmas and New Year, so book stays early. For students it is the last stretch before practical and board exams in the new year.',
        ] },
      ],
      faq: [
        ['Is Christmas 2027 a holiday?', 'Yes. Saturday 25 December 2027 is a gazetted holiday; it is also the fourth Saturday, so banks are closed.'],
        ['How many working days are there in December 2027?', '23, because Christmas falls on a Saturday.'],
      ],
    },
    hi: {
      sections: [
        { h: 'दिसंबर 2027 के लंबे वीकेंड', list: [
          '24–26 दिसंबर (शुक्रवार से रविवार): शुक्रवार को क्रिसमस की पूर्व संध्या (प्रतिबंधित छुट्टी) और शनिवार को क्रिसमस।',
          '31 दिसंबर – 2 जनवरी (शुक्रवार से रविवार): नए साल की पूर्व संध्या शुक्रवार को है, और 1 जनवरी 2028 शनिवार को।',
        ] },
        { h: 'दिसंबर 2027 में बैंक की छुट्टियाँ', paras: [
          'बैंक हर रविवार और 11 व 25 दिसंबर को बंद रहते हैं; क्रिसमस चौथे शनिवार के साथ पड़ रहा है। पूर्वोत्तर के कुछ राज्य क्रिसमस के लिए और दिन जोड़ते हैं, इसलिए अपने राज्य की RBI सूची देखें।',
        ] },
        { h: 'दिसंबर 2027 की प्लानिंग', paras: [
          'दिसंबर 2027 में 31 दिन हैं और यह बुधवार से शुरू होता है। क्रिसमस शनिवार को होने से सोमवार से शुक्रवार वाले दफ़्तर में पूरे 23 कामकाजी दिन हैं — 2027 में सबसे ज़्यादा।',
          'उत्तर भारत में सर्दी की छुट्टियाँ आम तौर पर आख़िरी हफ़्ते में शुरू होती हैं और शीतलहर में अक्सर बढ़ा दी जाती हैं; हर राज्य अपनी तारीख़ें बताता है। क्रिसमस से नए साल के बीच हिल स्टेशन और गोवा सबसे ज़्यादा भरे रहते हैं, इसलिए ठहरने की बुकिंग जल्दी करें। छात्रों के लिए नए साल में होने वाली प्रैक्टिकल और बोर्ड परीक्षाओं से पहले का आख़िरी दौर।',
        ] },
      ],
      faq: [
        ['क्या क्रिसमस 2027 को छुट्टी है?', 'हाँ। शनिवार, 25 दिसंबर 2027 राजपत्रित छुट्टी है; इसी दिन चौथा शनिवार भी है, इसलिए बैंक बंद।'],
        ['दिसंबर 2027 में कितने कामकाजी दिन हैं?', '23, क्योंकि क्रिसमस शनिवार को है।'],
      ],
    },
  },
};
