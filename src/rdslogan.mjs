/**
 * 26 January slogans + short poem (28 Nov 2026, plan §Z1): /26-january-slogan/ in hi, en, bn. All slogans and the poem
 * are our own writing; the "famous slogans" section lists well-known freedom-movement phrases with who gave them
 * (short phrases, historical). No film songs, no modern poets (e.g. "Jhanda ooncha rahe hamara" is avoided).
 * Tap a slogan to copy it; WhatsApp share of the page.
 */
const FAMOUS = {
  hi: [['जय हिंद', 'नेताजी सुभाष चंद्र बोस की आज़ाद हिंद फ़ौज ने इसे पूरे देश का अभिवादन बना दिया।'], ['स्वराज मेरा जन्मसिद्ध अधिकार है और मैं इसे लेकर रहूँगा', 'बाल गंगाधर तिलक'], ['तुम मुझे ख़ून दो, मैं तुम्हें आज़ादी दूँगा', 'नेताजी सुभाष चंद्र बोस'], ['दिल्ली चलो', 'नेताजी सुभाष चंद्र बोस, आज़ाद हिंद फ़ौज के लिए'], ['करो या मरो', 'महात्मा गांधी, भारत छोड़ो आंदोलन (1942)'], ['इंक़लाब ज़िंदाबाद', 'मौलाना हसरत मोहानी ने दिया, भगत सिंह और साथियों ने इसे घर-घर पहुँचाया'], ['जय जवान, जय किसान', 'लाल बहादुर शास्त्री (1965)'], ['वंदे मातरम्', 'बंकिमचंद्र चट्टोपाध्याय का गीत, आज़ादी की लड़ाई का नारा बना'], ['सत्यमेव जयते', 'मुण्डक उपनिषद से; आज राष्ट्रीय प्रतीक के नीचे लिखा है']],
  en: [['Jai Hind', 'Made the national greeting by Netaji Subhas Chandra Bose’s Azad Hind Fauj.'], ['Swaraj is my birthright and I shall have it', 'Bal Gangadhar Tilak'], ['Give me blood and I will give you freedom', 'Netaji Subhas Chandra Bose'], ['Dilli Chalo (On to Delhi)', 'Netaji Subhas Chandra Bose, to the Azad Hind Fauj'], ['Do or Die (Karo ya Maro)', 'Mahatma Gandhi, Quit India Movement (1942)'], ['Inquilab Zindabad (Long live the revolution)', 'Coined by Maulana Hasrat Mohani, carried to every home by Bhagat Singh and his comrades'], ['Jai Jawan, Jai Kisan', 'Lal Bahadur Shastri (1965)'], ['Vande Mataram', 'Bankim Chandra Chattopadhyay’s song, which became the freedom movement’s cry'], ['Satyameva Jayate (Truth alone triumphs)', 'From the Mundaka Upanishad; written below the national emblem']],
  bn: [['জয় হিন্দ', 'নেতাজি সুভাষচন্দ্র বসুর আজাদ হিন্দ ফৌজ এটিকে সারা দেশের অভিবাদন করে তোলে।'], ['স্বরাজ আমার জন্মগত অধিকার, আমি তা আদায় করবই', 'বাল গঙ্গাধর তিলক'], ['তোমরা আমাকে রক্ত দাও, আমি তোমাদের স্বাধীনতা দেব', 'নেতাজি সুভাষচন্দ্র বসু'], ['দিল্লি চলো', 'নেতাজি সুভাষচন্দ্র বসু, আজাদ হিন্দ ফৌজের উদ্দেশে'], ['করেঙ্গে ইয়া মরেঙ্গে (করো অথবা মরো)', 'মহাত্মা গান্ধী, ভারত ছাড়ো আন্দোলন (১৯৪২)'], ['ইনকিলাব জিন্দাবাদ', 'মৌলানা হসরত মোহানির দেওয়া, ভগৎ সিং ও তাঁর সঙ্গীরা ঘরে ঘরে পৌঁছে দেন'], ['জয় জওয়ান, জয় কিষান', 'লাল বাহাদুর শাস্ত্রী (১৯৬৫)'], ['বন্দে মাতরম্', 'বঙ্কিমচন্দ্র চট্টোপাধ্যায়ের গান, স্বাধীনতা আন্দোলনের স্লোগান হয়ে ওঠে'], ['সত্যমেব জয়তে', 'মুণ্ডক উপনিষদ থেকে; জাতীয় প্রতীকের নিচে লেখা']],
};

const C = {
  hi: {
    t: '26 जनवरी पर नारे (स्लोगन) हिंदी में — गणतंत्र दिवस के 35+ नारे और कविता | NextGrade', d: 'गणतंत्र दिवस के लिए हिंदी नारे: पोस्टर के छोटे नारे, तुकबंदी वाले नारे, बच्चों के नारे, स्वतंत्रता सेनानियों के प्रसिद्ध नारे और एक छोटी कविता — टैप करके कॉपी करें, WhatsApp पर भेजें।',
    h1: '🇮🇳 26 जनवरी के नारे — गणतंत्र दिवस स्लोगन हिंदी में', lead: 'स्कूल की प्रभात फेरी, पोस्टर, चार्ट पेपर, भाषण के आख़िर में या WhatsApp स्टेटस के लिए गणतंत्र दिवस के नारे। ये नारे हमने ख़ुद लिखे हैं — किसी भी नारे पर टैप करें, वह कॉपी हो जाएगा।',
    tap: 'टैप करें = कॉपी', copied: 'कॉपी हो गया ✓',
    groups: [
      ['पोस्टर और चार्ट के लिए छोटे नारे', ['संविधान हमारा गौरव', 'एक भारत, एक संकल्प', 'हक़ के साथ फ़र्ज़ भी', 'गणतंत्र अमर रहे', 'जय हिंद, जय संविधान', 'हम भारत के लोग', 'तीन रंग, एक दिल', 'सबको बराबर हक़']],
      ['तुकबंदी वाले नारे (प्रभात फेरी के लिए)', ['संविधान है देश की शान, इसका रखें हम सब मान।', 'छब्बीस जनवरी आई है, ख़ुशियाँ संग में लाई है।', 'तीन रंगों का मान बढ़ाएँ, मिलकर देश को आगे ले जाएँ।', 'वोट डालना है अधिकार, यही है गणतंत्र का आधार।', 'न जात-पात, न भेदभाव — सबको बराबर, यही संविधान का भाव।', 'एकता में है शक्ति अपार, यही है गणतंत्र का सार।', 'बेटा-बेटी एक समान, यही कहता है संविधान।', 'खेत में किसान, सीमा पर जवान — दोनों से है देश की शान।', 'अलग भाषा, अलग पहनावा, फिर भी एक है भारत हमारा।', 'वीर जवानों को सलाम, जिनसे सुरक्षित है हिंदुस्तान।', 'गणतंत्र का यही संदेश — मिलकर आगे बढ़े देश।', 'क़ानून का पालन, देश का सम्मान — यही है अच्छे नागरिक की पहचान।']],
      ['बच्चों के लिए आसान नारे', ['हर बच्चा पढ़े, हर बच्चा बढ़े — तभी मेरा भारत आगे चले।', 'किताब हाथ में, तिरंगा दिल में।', 'साफ़ रहे गली, साफ़ रहे गाँव — यही है सच्चे नागरिक का भाव।', 'हम छोटे हैं, पर सपने बड़े — भारत के लिए हम सदा खड़े।', 'देश की मिट्टी, देश का मान — इसका रखें हम सब ध्यान।', 'हम सब हैं भारत की शान, मिलकर करें देश का निर्माण।']],
      ['संविधान और कर्तव्य पर नारे', ['अधिकार भी, कर्तव्य भी — यही सिखाता संविधान सभी।', 'संविधान पढ़ें, संविधान समझें — अपने हक़ और फ़र्ज़ को जानें।', '"हम, भारत के लोग" — ये तीन शब्द, पूरे देश की ताक़त।', 'नियम सबके लिए एक — यही है गणतंत्र की टेक।']],
    ],
    famousH: 'स्वतंत्रता आंदोलन के प्रसिद्ध नारे (किसने दिया)', famousNote: 'ये ऐतिहासिक नारे भाषण में जोड़ें तो नाम ज़रूर बताएँ:',
    poemH: 'छोटी कविता: छब्बीस जनवरी प्यारी', poem: ['सुबह-सवेरे बजा नगाड़ा, आया छब्बीस जनवरी प्यारा,', 'तीन रंग का झंडा लहराया, हर आँगन में उजियारा छाया।', 'हमने अपना संविधान बनाया, हर इंसान को बराबर बताया,', 'हक़ भी दिए, फ़र्ज़ भी सिखाए, मिलकर रहना हमें सिखाया।', 'खेत में किसान, सीमा पर जवान, कक्षा में बैठा नन्हा विद्वान,', 'सब मिलकर गाएँ एक ही गान — सबसे प्यारा हिंदुस्तान।'], poemNote: 'यह कविता NextGrade की अपनी रचना है; स्कूल के कार्यक्रम में बेझिझक सुनाएँ।',
    tipsH: 'नारे कैसे इस्तेमाल करें', tips: ['प्रभात फेरी में एक बच्चा पहली आधी लाइन बोले, बाक़ी सब दूसरी आधी लाइन दोहराएँ — "संविधान है देश की शान" / "इसका रखें हम सब मान"।', 'पोस्टर पर एक ही छोटा नारा बड़े अक्षरों में लिखें; लंबा नारा दूर से पढ़ा नहीं जाता।', 'भाषण के आख़िर में एक तुकबंदी वाला नारा बोलें और "जय हिंद" से ख़त्म करें।', 'अपना नारा बनाना हो तो दो छोटी लाइनें लें जिनके आख़िरी शब्द मिलते हों (शान–मान, किसान–जवान)।'],
    faq: [['26 जनवरी का सबसे अच्छा छोटा नारा कौन-सा है?', 'पोस्टर के लिए "संविधान हमारा गौरव" या "एक भारत, एक संकल्प" अच्छे हैं; प्रभात फेरी के लिए "संविधान है देश की शान, इसका रखें हम सब मान"।'], ['"जय जवान, जय किसान" किसने कहा?', 'लाल बहादुर शास्त्री ने 1965 में।'], ['क्या ये नारे कॉपी करके इस्तेमाल कर सकते हैं?', 'हाँ, स्कूल, पोस्टर और सोशल मीडिया के लिए मुफ़्त हैं। ये हमारे अपने लिखे हैं।'], ['गणतंत्र दिवस और स्वतंत्रता दिवस के नारों में क्या फ़र्क़ है?', 'स्वतंत्रता दिवस के नारे आज़ादी की लड़ाई पर होते हैं; गणतंत्र दिवस के नारों में संविधान, बराबरी, वोट और नागरिक के कर्तव्य की बात ज़्यादा होती है।']],
    rel: [['26 जनवरी भाषण', '/speech/republic-day/'], ['गणतंत्र दिवस निबंध', '/nibandh/gantantra-diwas/'], ['26 जनवरी क्विज़', '/26-january-quiz/'], ['मंच संचालन स्क्रिप्ट', '/manch-sanchalan/26-january/'], ['राष्ट्रगान अर्थ सहित', '/rashtragan/jana-gana-mana/'], ['तिरंगा फहराने के नियम', '/tiranga-niyam/']],
    share: 'WhatsApp पर भेजें',
  },
  en: {
    t: 'Republic Day Slogans in English — 30+ Slogans for 26 January + Short Poem | NextGrade', d: 'Republic Day slogans in English: short poster slogans, slogans on the Constitution and unity, easy lines for kids, famous freedom-movement slogans with who gave them, and a short poem — tap to copy, share on WhatsApp.',
    h1: '🇮🇳 Republic Day Slogans — 26 January', lead: 'Slogans for school rallies, posters, chart paper, the end of a speech or a WhatsApp status. We wrote these ourselves — tap any slogan to copy it.',
    tap: 'Tap = copy', copied: 'Copied ✓',
    groups: [
      ['Short slogans for posters', ['One flag, one Constitution, one billion dreams.', 'Proud to be Indian.', 'Rights in our hands, duties in our hearts.', 'Different languages, one nation.', 'Unity in diversity is our strength.', 'Know your rights, do your duties.', 'We, the people.', 'Long live the Republic!']],
      ['Slogans on the Constitution and democracy', ['The Constitution is the voice of every Indian.', 'A republic lives when its citizens care.', 'Equal before the law, united in spirit.', 'Vote, read, respect — that is a good citizen.', 'Freedom won in 1947, a republic born in 1950.', '“We, the people” — let’s live up to those words.', 'Respect the law, respect each other.', 'Every child in school, every voice in the vote.']],
      ['Slogans on the flag, soldiers and farmers', ['Saffron for courage, white for peace, green for growth.', 'Our flag flies high when we stand together.', 'Salute the soldiers, respect the farmers, serve the nation.', 'Soldiers guard the border, farmers feed the nation — both make India strong.']],
      ['Easy slogans for kids', ['Small citizens today, builders of India tomorrow.', 'Books in my hand, the tricolour in my heart.', 'Clean streets, clear minds, a strong republic.', 'Happy Republic Day — let’s keep the promise of 1950!']],
    ],
    famousH: 'Famous slogans of the freedom movement (and who gave them)', famousNote: 'If you use these historic slogans in a speech, name the person who gave them:',
    poemH: 'Short poem: The Morning of the Republic', poem: ['The drums are beating, the morning is bright,', 'Three colours rise in the winter light.', 'In nineteen-fifty we made a vow,', 'To rule ourselves — and we keep it now.', 'Rights for each, and duties too,', 'Equal for me and equal for you.', 'Farmer and soldier, students in rows,', 'One nation together — and onward it goes.'], poemNote: 'This poem is NextGrade’s own writing; feel free to recite it at school.',
    tipsH: 'How to use these slogans', tips: ['In a school rally, one child calls the first half and everyone answers with the second half — “Rights in our hands” / “duties in our hearts”.', 'Write only one short slogan on a poster, in big letters; long lines can’t be read from far away.', 'End your speech with one slogan and “Jai Hind”.', 'To make your own slogan, take two short lines that end in rhyming words, or a pattern of three (“Vote, read, respect”).'],
    faq: [['What is a good short slogan for Republic Day?', '“One flag, one Constitution, one billion dreams” or “Rights in our hands, duties in our hearts”.'], ['Who gave the slogan “Jai Jawan, Jai Kisan”?', 'Lal Bahadur Shastri, in 1965.'], ['Can I copy these slogans for school or social media?', 'Yes, they are free to use. We wrote them ourselves.'], ['How are Republic Day slogans different from Independence Day slogans?', 'Independence Day slogans are about the freedom struggle; Republic Day slogans talk more about the Constitution, equality, voting and a citizen’s duties.']],
    rel: [['Republic Day speech', '/speech/republic-day/'], ['Republic Day essay', '/nibandh/gantantra-diwas/'], ['Republic Day quiz', '/26-january-quiz/'], ['Anchoring script', '/manch-sanchalan/26-january/'], ['Jana Gana Mana with meaning', '/rashtragan/jana-gana-mana/'], ['Flag rules', '/tiranga-niyam/']],
    share: 'Share on WhatsApp',
  },
  bn: {
    t: 'প্রজাতন্ত্র দিবসের স্লোগান বাংলায় — ২৬ জানুয়ারির ৩০+ স্লোগান ও ছোট কবিতা | NextGrade', d: 'প্রজাতন্ত্র দিবসের বাংলা স্লোগান: পোস্টারের ছোট স্লোগান, ছন্দ মেলানো স্লোগান, ছোটদের স্লোগান, স্বাধীনতা আন্দোলনের বিখ্যাত স্লোগান (কে দিয়েছিলেন) ও একটি ছোট কবিতা — ট্যাপ করে কপি করুন, WhatsApp-এ পাঠান।',
    h1: '🇮🇳 ২৬ জানুয়ারির স্লোগান — প্রজাতন্ত্র দিবস', lead: 'স্কুলের প্রভাতফেরি, পোস্টার, চার্ট পেপার, ভাষণের শেষে বা WhatsApp স্ট্যাটাসের জন্য প্রজাতন্ত্র দিবসের স্লোগান। এগুলি আমাদের নিজেদের লেখা — যেকোনো স্লোগানে ট্যাপ করলেই কপি হবে।',
    tap: 'ট্যাপ = কপি', copied: 'কপি হয়েছে ✓',
    groups: [
      ['পোস্টারের জন্য ছোট স্লোগান', ['সংবিধান আমাদের গর্ব', 'এক ভারত, এক অঙ্গীকার', 'অধিকারের সঙ্গে কর্তব্যও', 'প্রজাতন্ত্র দীর্ঘজীবী হোক', 'আমরা, ভারতের জনগণ', 'তিন রং, এক মন']],
      ['ছন্দ মেলানো স্লোগান (প্রভাতফেরির জন্য)', ['এক দেশ, এক পতাকা, এক সংবিধান — সবার জন্য সমান সম্মান।', 'তিন রঙের পতাকা উড়ুক উঁচুতে, ঐক্য থাকুক সবার বুকে।', 'ছেলে-মেয়ে সমান, বলে সংবিধান।', 'ভোট দেওয়া অধিকার, গণতন্ত্রের আধার।', 'সীমান্তে জওয়ান, মাঠে কৃষক — দুজনেই দেশের রক্ষক।', 'ঐক্যেই শক্তি, ঐক্যেই মুক্তি।', 'ভাষা আলাদা, পোশাক আলাদা — তবু আমরা এক সুতোয় বাঁধা।', 'বীর শহিদদের প্রণাম, তাঁদের জন্যই আজ এই সম্মান।']],
      ['ছোটদের জন্য সহজ স্লোগান', ['প্রতিটি শিশু স্কুলে যাক, দেশ এগিয়ে যাক।', 'ছোট হাতে তেরঙা, বড় স্বপ্ন দেশ গড়া।', 'পরিষ্কার পাড়া, পরিষ্কার গ্রাম — এটাই সত্যিকারের দেশপ্রেমের নাম।', 'আইন মানি, দেশকে ভালোবাসি।']],
      ['সংবিধান ও কর্তব্য নিয়ে স্লোগান', ['অধিকার যেমন, কর্তব্যও তেমন — এই শেখায় আমাদের সংবিধান।', '"আমরা, ভারতের জনগণ" — এই কথার মান রাখি সবজন।', 'সংবিধানকে জানি, সংবিধানকে মানি।']],
    ],
    famousH: 'স্বাধীনতা আন্দোলনের বিখ্যাত স্লোগান (কে দিয়েছিলেন)', famousNote: 'ভাষণে এই ঐতিহাসিক স্লোগান বললে যিনি দিয়েছিলেন তাঁর নামও বলুন:',
    poemH: 'ছোট কবিতা: প্রজাতন্ত্রের ভোর', poem: ['ভোরের আলোয় বাজল ঢাক, এল প্রজাতন্ত্র দিন,', 'তিন রঙা পতাকা উড়ছে আকাশে, মন হল রঙিন।', 'সংবিধান দিল সমান অধিকার, শেখাল কর্তব্য আর,', 'সবাই মিলে থাকব এক হয়ে — এই আমাদের অঙ্গীকার।', 'মাঠে কৃষক, সীমান্তে জওয়ান, স্কুলে ছোট্ট ছাত্রদল,', 'সবাই মিলে গাই একটাই গান — ভারত হোক উজ্জ্বল।'], poemNote: 'কবিতাটি NextGrade-এর নিজস্ব লেখা; স্কুলের অনুষ্ঠানে নির্দ্বিধায় আবৃত্তি করুন।',
    tipsH: 'স্লোগান কীভাবে ব্যবহার করবেন', tips: ['প্রভাতফেরিতে একজন প্রথম অর্ধেক বলবে, বাকিরা দ্বিতীয় অর্ধেক — "ছেলে-মেয়ে সমান" / "বলে সংবিধান"।', 'পোস্টারে একটাই ছোট স্লোগান বড় অক্ষরে লিখুন; লম্বা লাইন দূর থেকে পড়া যায় না।', 'ভাষণের শেষে একটি স্লোগান বলে "জয় হিন্দ" দিয়ে শেষ করুন।', 'নিজের স্লোগান বানাতে দুটি ছোট লাইন নিন যার শেষ শব্দে মিল আছে (সমান–সংবিধান, অধিকার–আধার)।'],
    faq: [['প্রজাতন্ত্র দিবসের ভালো ছোট স্লোগান কোনটি?', 'পোস্টারের জন্য "সংবিধান আমাদের গর্ব" বা "এক ভারত, এক অঙ্গীকার"; প্রভাতফেরির জন্য "ছেলে-মেয়ে সমান, বলে সংবিধান"।'], ['"জয় জওয়ান, জয় কিষান" কে বলেছিলেন?', 'লাল বাহাদুর শাস্ত্রী, ১৯৬৫ সালে।'], ['এই স্লোগানগুলি কপি করে ব্যবহার করা যাবে?', 'হ্যাঁ, স্কুল, পোস্টার ও সোশ্যাল মিডিয়ার জন্য বিনামূল্যে। এগুলি আমাদের নিজেদের লেখা।'], ['প্রজাতন্ত্র দিবস আর স্বাধীনতা দিবসের স্লোগানে পার্থক্য কী?', 'স্বাধীনতা দিবসের স্লোগান স্বাধীনতা সংগ্রাম নিয়ে; প্রজাতন্ত্র দিবসের স্লোগানে সংবিধান, সমতা, ভোট ও নাগরিকের কর্তব্যের কথা বেশি।']],
    rel: [['প্রজাতন্ত্র দিবস কুইজ', '/26-january-quiz/'], ['জন গণ মন অর্থসহ', '/rashtragan/jana-gana-mana/'], ['পতাকা তোলার নিয়ম', '/tiranga-niyam/'], ['প্রজাতন্ত্র দিবস ভাষণ', '/speech/republic-day/'], ['গণতন্ত্র দিবস রচনা', '/nibandh/gantantra-diwas/']],
    share: 'WhatsApp-এ পাঠান',
  },
};

export function buildRdSlogan(L, { page, write, P, esc, T, breadcrumbLd, LANGS }) {
  const code = L.code, U = C[code]; if (!U) return;
  const langs = LANGS.filter((l) => C[l.code]), path = '/26-january-slogan/';
  const faqLd = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: U.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
  const rel = U.rel.map(([n, p]) => `<a class="tag" href="${P(L, p)}">${esc(n)}</a>`).join(' ');
  const css = `<style>.sl-list{list-style:none;padding:0;display:grid;gap:8px}.sl-list li{border:1px solid var(--line,#ddd);border-left:4px solid #ff9933;border-radius:10px;padding:10px 12px;cursor:pointer}.sl-list li:nth-child(3n+2){border-left-color:#aaa}.sl-list li:nth-child(3n){border-left-color:#138808}.sl-list li.cp{background:#e3f6e8;color:#123}.sl-poem{font-size:1.1em;line-height:1.9;border:1px solid var(--line,#ddd);border-radius:12px;padding:14px 16px}</style>`;
  const js = `<script>(function(){var M=${JSON.stringify(U.copied)};document.querySelectorAll('.sl-list li').forEach(function(li){li.title=${JSON.stringify(U.tap)};li.onclick=function(){var t=li.dataset.t||li.textContent;var done=function(){var o=li.innerHTML;li.classList.add('cp');li.textContent=M;setTimeout(function(){li.innerHTML=o;li.classList.remove('cp');},900);};if(navigator.clipboard)navigator.clipboard.writeText(t).then(done,done);else done();};});
var w=document.getElementById('sl-wa');if(w)w.href='https://wa.me/?text='+encodeURIComponent(document.title.split(' | ')[0]+' '+location.href.split('#')[0]);})();</script>`;
  write(L, path, page(L, {
    path, title: U.t, description: U.d, langs, jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [U.h1.replace(/^\S+\s/, ''), path]]), faqLd],
    body: `${css}<div class="wrap narrow article"><p class="crumbs"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › ${esc(U.h1.replace(/^\S+\s/, ''))}</p><h1>${esc(U.h1)}</h1><p class="lead">${esc(U.lead)}</p>
${U.groups.map(([h, list], i) => `<h2>${esc(h)}</h2><ul class="sl-list">${list.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>${i === 1 ? '<div class="ad" aria-hidden="true"></div>' : ''}`).join('\n')}
<h2>${esc(U.poemH)}</h2><div class="sl-poem">${U.poem.map(esc).join('<br>')}</div><p><small>${esc(U.poemNote)}</small></p>
<h2>${esc(U.famousH)}</h2><p>${esc(U.famousNote)}</p><ul class="sl-list">${FAMOUS[code].map(([s, who]) => `<li data-t="${esc(s)}"><strong>${esc(s)}</strong><br><small>— ${esc(who)}</small></li>`).join('')}</ul>
<h2>${esc(U.tipsH)}</h2><ul>${U.tips.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
<p><a class="btn" id="sl-wa" href="#">${esc(U.share)}</a></p>
<h2>FAQ</h2>${U.faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('')}
<p class="chips">${rel}</p></div>${js}`,
  }));
}
