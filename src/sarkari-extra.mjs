// G7 (18 Dec 2026): GSC "how to get a passport" 196 impr @ 7.2. More own text for the passport guide (hi + en).
// Kept to stable rules (validity, re-issue, Tatkaal, minors, e-passport); fees stay in the guide's own quick table.
// Shape: SG_EXTRA[slug][code] = { sections: [{ h, p?, list? }], faq: [[q, a]] }
export const SG_EXTRA = {
  'passport-apply': {
    en: {
      sections: [
        { h: 'Normal or Tatkaal?', p: ['Both need the same documents and the same visit to the Passport Seva Kendra. Tatkaal costs more and gets you an earlier appointment and faster printing; in many cases the police check is done after the passport is sent. Choose Tatkaal only when you truly need to travel soon, for example for a job, studies or a family emergency.'] },
        { h: 'Passport for a child', list: ['A child’s passport is valid for 5 years or until the child turns 18, whichever comes first.', 'Apply on the parent’s login; both parents’ names and, where they have them, their passport details go in the form.', 'Carry the child’s birth certificate and a declaration signed by both parents (the portal shows which annexure to use). If only one parent applies, the portal lists the extra form needed.', 'The appointment is in the child’s name, and the child comes to the Passport Seva Kendra with a parent.'] },
        { h: 'Renewing a passport (re-issue)', list: ['An adult passport is valid for 10 years. Apply for “Re-issue” up to a year before it expires, or any time after.', 'Carry the old passport in original; it is cancelled and given back to you.', 'If nothing has changed, the police check is usually simpler than for a fresh passport.', 'Change of address or name, or pages running out, are also done through Re-issue.'] },
        { h: 'e-Passport with a chip', p: ['Many Passport Seva Kendras now issue e-passports with a small chip in the cover that stores your details and photo. You do not have to apply separately for it. An older passport without a chip stays valid until its expiry date, so there is no need to change it early.'] },
      ],
      faq: [
        ['How long is an Indian passport valid?', '10 years for adults. For a child, 5 years or until the child turns 18, whichever comes first.'],
        ['When should I renew my passport?', 'Apply for re-issue up to a year before it expires. Many countries want at least 6 months of validity left when you travel.'],
        ['Is the police check needed for Tatkaal?', 'Yes, but in many Tatkaal cases it is done after the passport has been sent, so you get it sooner.'],
      ],
    },
    hi: {
      sections: [
        { h: 'नॉर्मल या तत्काल?', p: ['दोनों में वही दस्तावेज़ और पासपोर्ट सेवा केंद्र पर वही हाज़िरी लगती है। तत्काल महँगा है, अपॉइंटमेंट जल्दी मिलता है और पासपोर्ट जल्दी छपता है; कई मामलों में पुलिस जाँच पासपोर्ट भेजने के बाद होती है। तत्काल तभी चुनें जब सच में जल्दी सफ़र करना हो, जैसे नौकरी, पढ़ाई या परिवार की कोई इमरजेंसी।'] },
        { h: 'बच्चे का पासपोर्ट', list: ['बच्चे का पासपोर्ट 5 साल या 18 साल की उम्र तक, जो पहले हो, तब तक चलता है।', 'माता-पिता के लॉगिन से आवेदन करें; फ़ॉर्म में दोनों के नाम और अगर हों तो उनके पासपोर्ट की जानकारी भरें।', 'बच्चे का जन्म प्रमाण पत्र और माता-पिता दोनों का साइन किया हुआ घोषणा-पत्र ले जाएँ (कौन-सा एनेक्शर लगेगा, पोर्टल बताता है)। सिर्फ़ एक माता या पिता आवेदन करे तो पोर्टल अतिरिक्त फ़ॉर्म बताता है।', 'अपॉइंटमेंट बच्चे के नाम से होता है, और बच्चा माता या पिता के साथ पासपोर्ट सेवा केंद्र आता है।'] },
        { h: 'पासपोर्ट का नवीनीकरण (री-इश्यू)', list: ['बड़ों का पासपोर्ट 10 साल चलता है। ख़त्म होने से एक साल पहले तक या उसके बाद कभी भी "Re-issue" के लिए आवेदन करें।', 'पुराना पासपोर्ट असली साथ ले जाएँ; उसे रद्द करके आपको वापस दे दिया जाता है।', 'अगर कुछ नहीं बदला है तो पुलिस जाँच आम तौर पर नए पासपोर्ट से आसान रहती है।', 'पता या नाम बदलना हो, या पन्ने भर गए हों, तो भी Re-issue से ही होता है।'] },
        { h: 'चिप वाला ई-पासपोर्ट', p: ['कई पासपोर्ट सेवा केंद्र अब ई-पासपोर्ट देते हैं, जिसके कवर में एक छोटी चिप होती है जिसमें आपकी जानकारी और फ़ोटो रहती है। इसके लिए अलग से आवेदन नहीं करना होता। बिना चिप वाला पुराना पासपोर्ट अपनी आख़िरी तारीख़ तक चलता रहेगा, उसे पहले बदलवाने की ज़रूरत नहीं।'] },
      ],
      faq: [
        ['भारतीय पासपोर्ट कितने साल चलता है?', 'बड़ों के लिए 10 साल। बच्चों के लिए 5 साल या 18 साल की उम्र तक, जो पहले हो।'],
        ['पासपोर्ट का नवीनीकरण कब कराएँ?', 'ख़त्म होने से एक साल पहले तक Re-issue के लिए आवेदन कर सकते हैं। कई देश सफ़र के समय पासपोर्ट में कम से कम 6 महीने की वैधता माँगते हैं।'],
        ['क्या तत्काल में भी पुलिस जाँच होती है?', 'हाँ, पर तत्काल के कई मामलों में यह पासपोर्ट भेजने के बाद होती है, इसलिए पासपोर्ट जल्दी मिल जाता है।'],
      ],
    },
  },
};
