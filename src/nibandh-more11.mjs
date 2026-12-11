/**
 * Essays batch 8, part 4 (11 Dec 2026): Jansankhya Vriddhi, Rabindranath Tagore. Own writing, 4 languages.
 * Facts checked:
 * - Population: India became the world's most populous country in 2023 (UN World Population Prospects); over 140 crore
 *   people. Census 2011: about 121 crore. World Population Day 11 July (UN, since 1989). India started a national
 *   family planning programme in 1952, one of the first in the world. No current-year counts are quoted.
 * - Tagore: born 7 May 1861 (25 Baishakh) at Jorasanko, Kolkata; father Debendranath Tagore; Gitanjali; Nobel Prize in
 *   Literature 1913 (first Asian / first non-European); wrote Jana Gana Mana (India) and Amar Shonar Bangla
 *   (Bangladesh); founded the school at Santiniketan (1901) and Visva-Bharati (1921); gave up his knighthood after the
 *   Jallianwala Bagh massacre (1919); called "Gurudev"; died 7 Aug 1941 (22 Shraban). Rabindra Jayanti on 25 Baishakh.
 */
const hiFrame = 'नीचे छोटे बच्चों के लिए 10 लाइनें और छोटा निबंध है, और बड़ी कक्षाओं के लिए शीर्षकों के साथ लंबा निबंध।';
const enFrame = 'Below are 10 lines and a short essay for young children, and a long essay with headings for higher classes.';
const hgFrame = 'Neeche chhote bachchon ke liye 10 lines aur chhota nibandh hai, aur badi kakshaon ke liye headings ke saath lamba nibandh.';
const bnFrame = 'নিচে ছোটদের জন্য ১০টি লাইন আর ছোট রচনা, আর বড় ক্লাসের জন্য শিরোনাম সহ বড় রচনা।';
const H = { hi: ['छोटा निबंध (कक्षा 1 से 4)', 'लंबा निबंध (कक्षा 5 से 10)'], en: ['Short essay (Classes 1 to 4)', 'Long essay (Classes 5 to 10)'], hinglish: ['Chhota nibandh (Class 1 se 4)', 'Lamba nibandh (Class 5 se 10)'], bn: ['ছোট রচনা (শ্রেণি ১ থেকে ৪)', 'বড় রচনা (শ্রেণি ৫ থেকে ১০)'] };
const sec = (l) => ({ shortH: H[l][0], longH: H[l][1] });

export const moreEssays11 = [
  // ---------------------------------------------------------------- Population growth
  {
    slug: 'jansankhya-vriddhi', emoji: '👥',
    links: [['/nibandh/berojgari/', { hi: '💼 बेरोज़गारी पर निबंध', en: '💼 Essay on unemployment', hinglish: '💼 Berozgari par nibandh', bn: '💼 বেকারত্ব রচনা' }], ['/nibandh/pradushan/', { hi: '🏭 प्रदूषण पर निबंध', en: '🏭 Essay on pollution', hinglish: '🏭 Pradushan par nibandh', bn: '🏭 দূষণ রচনা' }]],
    hi: {
      title: 'जनसंख्या वृद्धि पर निबंध — 10 लाइनें, छोटा और लंबा निबंध | NextGrade',
      desc: 'जनसंख्या वृद्धि पर हिंदी निबंध: 10 आसान लाइनें, छोटा और लंबा निबंध — भारत की जनसंख्या, बढ़ने के कारण, दुष्परिणाम, समाधान, 11 जुलाई विश्व जनसंख्या दिवस और युवा शक्ति का सही उपयोग।',
      h1: '👥 जनसंख्या वृद्धि पर निबंध',
      lead: `किसी देश की आबादी का तेज़ी से बढ़ना जनसंख्या वृद्धि कहलाता है। 2023 में भारत दुनिया का सबसे ज़्यादा आबादी वाला देश बन गया। बढ़ती आबादी के लिए भोजन, पानी, घर, शिक्षा और रोज़गार जुटाना एक बड़ी चुनौती है। ${hiFrame}`,
      lines: [
        'किसी क्षेत्र में लोगों की कुल संख्या को जनसंख्या कहते हैं।',
        '2023 में भारत दुनिया का सबसे ज़्यादा आबादी वाला देश बना।',
        'भारत की आबादी 140 करोड़ से ज़्यादा है।',
        '2011 की जनगणना में भारत की आबादी लगभग 121 करोड़ थी।',
        'अशिक्षा और जागरूकता की कमी जनसंख्या बढ़ने के बड़े कारण हैं।',
        'बढ़ती आबादी से बेरोज़गारी और गरीबी बढ़ती है।',
        'इससे पानी, ज़मीन और जंगल जैसे संसाधनों पर दबाव पड़ता है।',
        'भारत ने 1952 में परिवार नियोजन कार्यक्रम शुरू किया।',
        'हर साल 11 जुलाई को विश्व जनसंख्या दिवस मनाया जाता है।',
        'शिक्षा, ख़ासकर लड़कियों की शिक्षा, इसका सबसे अच्छा समाधान है।',
      ],
      ...sec('hi'),
      short: [
        'हमारे देश की आबादी बहुत तेज़ी से बढ़ी है। आज भारत में 140 करोड़ से ज़्यादा लोग रहते हैं। जब लोग ज़्यादा होते हैं, तो बसों और ट्रेनों में भीड़ होती है, अस्पतालों में लंबी लाइनें लगती हैं और सबको अच्छी नौकरी नहीं मिल पाती।',
        'जनसंख्या को संतुलित रखने के लिए लोगों को छोटे परिवार का महत्व समझना चाहिए। हर बच्चे को अच्छी पढ़ाई और सेहत मिले, यही असली विकास है। "छोटा परिवार, सुखी परिवार" — यह बात सबको याद रखनी चाहिए।',
      ],
      long: [
        { h: 'प्रस्तावना', p: ['किसी देश के लोग ही उसकी सबसे बड़ी ताक़त होते हैं, लेकिन जब आबादी संसाधनों की तुलना में बहुत तेज़ी से बढ़ती है, तो वही ताक़त चुनौती बन जाती है। संयुक्त राष्ट्र के अनुमान के अनुसार 2023 में भारत ने चीन को पीछे छोड़कर दुनिया का सबसे ज़्यादा आबादी वाला देश होने का स्थान ले लिया। आज भारत में 140 करोड़ से ज़्यादा लोग रहते हैं, जबकि हमारे पास दुनिया की ज़मीन का केवल लगभग ढाई प्रतिशत हिस्सा है।'] },
        { h: 'जनसंख्या वृद्धि के कारण', p: ['आज़ादी के बाद चिकित्सा सुविधाएँ, टीके और साफ़-सफ़ाई बढ़ने से मृत्यु दर तेज़ी से घटी, लेकिन जन्म दर उतनी जल्दी नहीं घटी — इसलिए आबादी तेज़ी से बढ़ी। अशिक्षा, ख़ासकर लड़कियों की कम पढ़ाई, कम उम्र में विवाह, बेटे की चाह और परिवार नियोजन के बारे में जानकारी की कमी भी बड़े कारण हैं। कुछ परिवार गरीबी के कारण यह सोचते हैं कि ज़्यादा बच्चे होंगे तो कमाने वाले हाथ भी ज़्यादा होंगे।'] },
        { h: 'जनसंख्या वृद्धि के दुष्परिणाम', p: ['तेज़ी से बढ़ती आबादी के लिए सबको अच्छी नौकरी देना मुश्किल होता है, जिससे बेरोज़गारी और गरीबी बढ़ती है। स्कूलों, अस्पतालों, बसों और ट्रेनों में भीड़ बढ़ जाती है। रहने के लिए जंगल कटते हैं, पानी की कमी होती है और प्रदूषण बढ़ता है। शहरों में झुग्गियाँ बढ़ती हैं और सरकार की योजनाओं का लाभ हर व्यक्ति तक पहुँचाना कठिन हो जाता है।'] },
        { h: 'जनसंख्या: बोझ या ताक़त', p: ['बड़ी आबादी हमेशा बोझ नहीं होती। भारत में युवाओं की संख्या बहुत ज़्यादा है, जिसे "डेमोग्राफ़िक डिविडेंड" यानी जनसंख्या का लाभ कहा जाता है। अगर इन युवाओं को अच्छी शिक्षा, हुनर और रोज़गार मिले, तो यही आबादी देश को तेज़ी से आगे ले जा सकती है। इसलिए असली सवाल केवल संख्या का नहीं, बल्कि हर व्यक्ति की शिक्षा, सेहत और कौशल का है।'] },
        { h: 'समाधान', p: ['भारत 1952 में राष्ट्रीय परिवार नियोजन कार्यक्रम शुरू करने वाले शुरुआती देशों में से था। सबसे असरदार उपाय शिक्षा है — ख़ासकर लड़कियों की पढ़ाई, क्योंकि पढ़ी-लिखी माँ अपने परिवार के लिए बेहतर फ़ैसले लेती है। सही उम्र में विवाह, माँ और बच्चे की अच्छी सेहत, और परिवार नियोजन की जानकारी हर गाँव तक पहुँचनी चाहिए। बेटा-बेटी को बराबर मानने की सोच भी ज़रूरी है। हर साल 11 जुलाई को विश्व जनसंख्या दिवस इसी जागरूकता के लिए मनाया जाता है।'] },
        { h: 'उपसंहार', p: ['जनसंख्या वृद्धि एक ऐसी चुनौती है जिसे केवल सरकार नहीं, हर परिवार मिलकर ही सँभाल सकता है। अगर हर बच्चे को अच्छी पढ़ाई, पोषण और हुनर मिले, तो हमारी विशाल आबादी बोझ नहीं, बल्कि देश की सबसे बड़ी पूँजी बन जाएगी।'] },
      ],
      faq: [
        ['भारत दुनिया का सबसे ज़्यादा आबादी वाला देश कब बना?', 'संयुक्त राष्ट्र के अनुमान के अनुसार 2023 में भारत ने चीन को पीछे छोड़ दिया। भारत की आबादी 140 करोड़ से ज़्यादा है।'],
        ['विश्व जनसंख्या दिवस कब मनाया जाता है?', 'हर साल 11 जुलाई को।'],
        ['जनसंख्या वृद्धि पर निबंध में क्या-क्या लिखें?', 'प्रस्तावना, भारत की आबादी, बढ़ने के कारण, दुष्परिणाम, जनसंख्या बोझ या ताक़त, समाधान और उपसंहार।'],
      ],
    },
    en: {
      title: 'Essay on Population Growth — 10 Lines, Short and Long Essay | NextGrade',
      desc: 'Essay on population growth in English: 10 easy lines, a short and a long essay — India\'s population, causes, effects, solutions, World Population Day (11 July) and making good use of young people.',
      h1: '👥 Essay on Population Growth',
      lead: `A fast rise in the number of people in a country is called population growth. In 2023 India became the most populous country in the world. Finding food, water, homes, schools and jobs for a growing population is a big challenge. ${enFrame}`,
      lines: [
        'The total number of people living in a place is its population.',
        'In 2023 India became the most populous country in the world.',
        'India has more than 140 crore people.',
        'In the 2011 Census, India\'s population was about 121 crore.',
        'Illiteracy and lack of awareness are big causes of population growth.',
        'A growing population increases unemployment and poverty.',
        'It puts pressure on water, land and forests.',
        'India started a family planning programme in 1952.',
        'World Population Day is observed on 11 July every year.',
        'Education, especially of girls, is the best solution.',
      ],
      ...sec('en'),
      short: [
        'The population of our country has grown very fast. Today more than 140 crore people live in India. When there are too many people, buses and trains are crowded, hospitals have long queues and not everyone can find a good job.',
        'To keep the population balanced, people should understand the value of a small family. Every child should get good education and good health — that is real development. "Small family, happy family" is something we should all remember.',
      ],
      long: [
        { h: 'Introduction', p: ['A country\'s people are its greatest strength, but when the population grows much faster than its resources, that strength becomes a challenge. According to United Nations estimates, India overtook China in 2023 to become the most populous country in the world. More than 140 crore people live in India today, while we have only about two and a half per cent of the world\'s land.'] },
        { h: 'Causes of population growth', p: ['After Independence, better medicine, vaccines and sanitation brought the death rate down quickly, but the birth rate did not fall as fast — so the population grew rapidly. Illiteracy, especially low education among girls, early marriage, the preference for sons and a lack of information about family planning are other big causes. Some poor families believe that more children mean more hands to earn.'] },
        { h: 'Effects of population growth', p: ['It is hard to provide good jobs for a fast-growing population, so unemployment and poverty rise. Schools, hospitals, buses and trains become overcrowded. Forests are cut down for housing, water becomes scarce and pollution increases. Slums grow in cities, and it becomes harder for government schemes to reach every person.'] },
        { h: 'Population: burden or strength?', p: ['A large population is not always a burden. India has a very large number of young people, which is called the "demographic dividend". If these young people get good education, skills and jobs, the same population can take the country forward quickly. So the real question is not just numbers, but the education, health and skills of every person.'] },
        { h: 'Solutions', p: ['In 1952 India became one of the first countries to start a national family planning programme. The most effective step is education — especially of girls, because an educated mother makes better decisions for her family. Marriage at the right age, good health for mothers and children, and information about family planning must reach every village. Treating sons and daughters as equal is also essential. World Population Day is observed on 11 July every year to spread this awareness.'] },
        { h: 'Conclusion', p: ['Population growth is a challenge that the government alone cannot handle; every family has a role. If every child gets good education, nutrition and skills, our huge population will become not a burden but the country\'s greatest wealth.'] },
      ],
      faq: [
        ['When did India become the most populous country?', 'According to United Nations estimates, India overtook China in 2023. India has more than 140 crore people.'],
        ['When is World Population Day?', 'On 11 July every year.'],
        ['What should I write in an essay on population growth?', 'Introduction, India\'s population, causes, effects, population as burden or strength, solutions and a conclusion.'],
      ],
    },
    hinglish: {
      title: 'Jansankhya Vriddhi par Nibandh — 10 Lines, Chhota aur Lamba | NextGrade',
      desc: 'Jansankhya vriddhi (population growth) par nibandh: 10 aasaan lines, chhota aur lamba nibandh — Bharat ki aabaadi, kaaran, dushparinaam, samaadhaan aur 11 July Vishwa Jansankhya Diwas.',
      h1: '👥 Jansankhya Vriddhi par Nibandh',
      lead: `Kisi desh ki aabaadi ka tezi se badhna jansankhya vriddhi kehlaata hai. 2023 mein Bharat duniya ka sabse zyada aabaadi wala desh ban gaya. Badhti aabaadi ke liye bhojan, paani, ghar, shiksha aur rozgaar jutaana ek badi chunauti hai. ${hgFrame}`,
      lines: [
        'Kisi kshetra mein logon ki kul sankhya ko jansankhya kehte hain.',
        '2023 mein Bharat duniya ka sabse zyada aabaadi wala desh bana.',
        'Bharat ki aabaadi 140 crore se zyada hai.',
        '2011 ki janganana mein Bharat ki aabaadi lagbhag 121 crore thi.',
        'Ashiksha aur jaagrukta ki kami jansankhya badhne ke bade kaaran hain.',
        'Badhti aabaadi se berozgari aur gareebi badhti hai.',
        'Isse paani, zameen aur jangal jaise sansaadhanon par dabaav padta hai.',
        'Bharat ne 1952 mein parivar niyojan karyakram shuru kiya.',
        'Har saal 11 July ko Vishwa Jansankhya Diwas manaya jaata hai.',
        'Shiksha, khaaskar ladkiyon ki shiksha, iska sabse achchha samaadhaan hai.',
      ],
      ...sec('hinglish'),
      short: [
        'Hamare desh ki aabaadi bahut tezi se badhi hai. Aaj Bharat mein 140 crore se zyada log rehte hain. Jab log zyada hote hain, to buses aur trains mein bheed hoti hai, aspataalon mein lambi line lagti hai aur sabko achchhi naukri nahi mil paati.',
        'Jansankhya ko santulit rakhne ke liye logon ko chhote parivar ka mahatva samajhna chahiye. Har bachche ko achchhi padhai aur sehat mile, yahi asli vikas hai. "Chhota parivar, sukhi parivar" — ye baat sabko yaad rakhni chahiye.',
      ],
      long: [
        { h: 'Prastavana', p: ['Kisi desh ke log hi uski sabse badi taakat hote hain, lekin jab aabaadi sansaadhanon ki tulna mein bahut tezi se badhti hai, to wahi taakat chunauti ban jaati hai. Sanyukt Rashtra ke anumaan ke anusaar 2023 mein Bharat ne China ko peeche chhodkar duniya ka sabse zyada aabaadi wala desh hone ka sthaan le liya. Aaj Bharat mein 140 crore se zyada log rehte hain, jabki hamare paas duniya ki zameen ka sirf lagbhag dhaai pratishat hissa hai.'] },
        { h: 'Jansankhya vriddhi ke kaaran', p: ['Azaadi ke baad chikitsa suvidhaayein, teeke aur saaf-safaai badhne se mrityu dar tezi se ghati, lekin janm dar utni jaldi nahi ghati — isliye aabaadi tezi se badhi. Ashiksha, khaaskar ladkiyon ki kam padhai, kam umar mein vivaah, bete ki chaah aur parivar niyojan ke baare mein jaankari ki kami bhi bade kaaran hain.'] },
        { h: 'Jansankhya vriddhi ke dushparinaam', p: ['Tezi se badhti aabaadi ke liye sabko achchhi naukri dena mushkil hota hai, jisse berozgari aur gareebi badhti hai. Schoolon, aspataalon, buses aur trains mein bheed badh jaati hai. Rehne ke liye jangal katte hain, paani ki kami hoti hai aur pradushan badhta hai. Shehron mein jhuggiyan badhti hain.'] },
        { h: 'Jansankhya: bojh ya taakat', p: ['Badi aabaadi hamesha bojh nahi hoti. Bharat mein yuvaon ki sankhya bahut zyada hai, jise "demographic dividend" yaani jansankhya ka laabh kaha jaata hai. Agar in yuvaon ko achchhi shiksha, hunar aur rozgaar mile, to yahi aabaadi desh ko tezi se aage le ja sakti hai.'] },
        { h: 'Samaadhaan', p: ['Bharat 1952 mein rashtriya parivar niyojan karyakram shuru karne wale shuruaati deshon mein se tha. Sabse asardaar upaay shiksha hai — khaaskar ladkiyon ki padhai, kyunki padhi-likhi maa apne parivar ke liye behtar faisle leti hai. Sahi umar mein vivaah, maa aur bachche ki achchhi sehat, aur parivar niyojan ki jaankari har gaon tak pahunchni chahiye. Har saal 11 July ko Vishwa Jansankhya Diwas isi jaagrukta ke liye manaya jaata hai.'] },
        { h: 'Upsanhar', p: ['Jansankhya vriddhi ek aisi chunauti hai jise sirf sarkar nahi, har parivar milkar hi sambhaal sakta hai. Agar har bachche ko achchhi padhai, poshan aur hunar mile, to hamari vishaal aabaadi bojh nahi, balki desh ki sabse badi poonji ban jayegi.'] },
      ],
      faq: [
        ['Bharat duniya ka sabse zyada aabaadi wala desh kab bana?', 'Sanyukt Rashtra ke anumaan ke anusaar 2023 mein Bharat ne China ko peeche chhod diya. Bharat ki aabaadi 140 crore se zyada hai.'],
        ['Vishwa Jansankhya Diwas kab manaya jaata hai?', 'Har saal 11 July ko.'],
        ['Jansankhya vriddhi par nibandh mein kya-kya likhein?', 'Prastavana, Bharat ki aabaadi, badhne ke kaaran, dushparinaam, jansankhya bojh ya taakat, samaadhaan aur upsanhar.'],
      ],
    },
    bn: {
      title: 'জনসংখ্যা বৃদ্ধি রচনা — ১০ লাইন, ছোট ও বড় রচনা | NextGrade',
      desc: 'জনসংখ্যা বৃদ্ধি নিয়ে বাংলা রচনা: ১০টি সহজ লাইন, ছোট আর বড় রচনা — ভারতের জনসংখ্যা, কারণ, কুফল, সমাধান, ১১ জুলাই বিশ্ব জনসংখ্যা দিবস আর যুবশক্তির সঠিক ব্যবহার।',
      h1: '👥 জনসংখ্যা বৃদ্ধি রচনা',
      lead: `কোনো দেশের মানুষের সংখ্যা দ্রুত বেড়ে যাওয়াকে জনসংখ্যা বৃদ্ধি বলে। ২০২৩ সালে ভারত বিশ্বের সবচেয়ে জনবহুল দেশ হয়েছে। বাড়তে থাকা মানুষের জন্য খাবার, জল, বাসস্থান, শিক্ষা আর কাজের ব্যবস্থা করা এক বড় চ্যালেঞ্জ। ${bnFrame}`,
      lines: [
        'কোনো জায়গায় মোট মানুষের সংখ্যাকে জনসংখ্যা বলে।',
        '২০২৩ সালে ভারত বিশ্বের সবচেয়ে জনবহুল দেশ হয়েছে।',
        'ভারতের জনসংখ্যা ১৪০ কোটিরও বেশি।',
        '২০১১ সালের জনগণনায় ভারতের জনসংখ্যা ছিল প্রায় ১২১ কোটি।',
        'অশিক্ষা আর সচেতনতার অভাব জনসংখ্যা বৃদ্ধির বড় কারণ।',
        'জনসংখ্যা বাড়লে বেকারত্ব আর দারিদ্র্য বাড়ে।',
        'এতে জল, জমি আর বনের উপর চাপ পড়ে।',
        'ভারত ১৯৫২ সালে পরিবার পরিকল্পনা কর্মসূচি শুরু করে।',
        'প্রতি বছর ১১ জুলাই বিশ্ব জনসংখ্যা দিবস পালিত হয়।',
        'শিক্ষা, বিশেষ করে মেয়েদের শিক্ষাই সবচেয়ে ভালো সমাধান।',
      ],
      ...sec('bn'),
      short: [
        'আমাদের দেশের জনসংখ্যা খুব দ্রুত বেড়েছে। আজ ভারতে ১৪০ কোটিরও বেশি মানুষ থাকে। মানুষ বেশি হলে বাসে-ট্রেনে ভিড় হয়, হাসপাতালে লম্বা লাইন পড়ে আর সবাই ভালো কাজ পায় না।',
        'জনসংখ্যা নিয়ন্ত্রণে রাখতে মানুষকে ছোট পরিবারের গুরুত্ব বুঝতে হবে। প্রতিটি শিশু ভালো শিক্ষা আর স্বাস্থ্য পাক — এটাই আসল উন্নয়ন। "ছোট পরিবার, সুখী পরিবার" — কথাটা সবার মনে রাখা উচিত।',
      ],
      long: [
        { h: 'ভূমিকা', p: ['একটা দেশের মানুষই তার সবচেয়ে বড় শক্তি, কিন্তু জনসংখ্যা যখন সম্পদের তুলনায় অনেক দ্রুত বাড়ে, তখন সেই শক্তিই চ্যালেঞ্জ হয়ে দাঁড়ায়। রাষ্ট্রসংঘের হিসেব অনুযায়ী ২০২৩ সালে ভারত চিনকে ছাড়িয়ে বিশ্বের সবচেয়ে জনবহুল দেশ হয়েছে। আজ ভারতে ১৪০ কোটিরও বেশি মানুষ থাকে, অথচ পৃথিবীর জমির মাত্র আড়াই শতাংশের মতো আমাদের।'] },
        { h: 'জনসংখ্যা বৃদ্ধির কারণ', p: ['স্বাধীনতার পর চিকিৎসা, টিকা আর পরিচ্ছন্নতা বাড়ায় মৃত্যুহার দ্রুত কমেছে, কিন্তু জন্মহার তত তাড়াতাড়ি কমেনি — তাই জনসংখ্যা দ্রুত বেড়েছে। অশিক্ষা, বিশেষ করে মেয়েদের কম পড়াশোনা, অল্প বয়সে বিয়ে, ছেলের আকাঙ্ক্ষা আর পরিবার পরিকল্পনা সম্পর্কে তথ্যের অভাবও বড় কারণ।'] },
        { h: 'জনসংখ্যা বৃদ্ধির কুফল', p: ['দ্রুত বাড়তে থাকা মানুষের জন্য সবাইকে ভালো কাজ দেওয়া কঠিন, তাই বেকারত্ব আর দারিদ্র্য বাড়ে। স্কুল, হাসপাতাল, বাস আর ট্রেনে ভিড় বাড়ে। বসতির জন্য বন কাটা হয়, জলের অভাব হয়, দূষণ বাড়ে। শহরে বস্তি বাড়ে আর সরকারি প্রকল্পের সুবিধা সবার কাছে পৌঁছানো কঠিন হয়।'] },
        { h: 'জনসংখ্যা: বোঝা না শক্তি', p: ['বড় জনসংখ্যা সবসময় বোঝা নয়। ভারতে তরুণদের সংখ্যা অনেক বেশি — একে "ডেমোগ্রাফিক ডিভিডেন্ড" বা জনসংখ্যার সুফল বলে। এই তরুণরা ভালো শিক্ষা, দক্ষতা আর কাজ পেলে এই জনসংখ্যাই দেশকে দ্রুত এগিয়ে নিয়ে যেতে পারে।'] },
        { h: 'সমাধান', p: ['১৯৫২ সালে জাতীয় পরিবার পরিকল্পনা কর্মসূচি শুরু করা প্রথম দিকের দেশগুলোর মধ্যে ভারত একটি। সবচেয়ে কার্যকর উপায় শিক্ষা — বিশেষ করে মেয়েদের শিক্ষা, কারণ শিক্ষিত মা পরিবারের জন্য ভালো সিদ্ধান্ত নেন। সঠিক বয়সে বিয়ে, মা ও শিশুর ভালো স্বাস্থ্য আর পরিবার পরিকল্পনার তথ্য প্রতিটি গ্রামে পৌঁছানো দরকার। প্রতি বছর ১১ জুলাই বিশ্ব জনসংখ্যা দিবস এই সচেতনতার জন্যই পালিত হয়।'] },
        { h: 'উপসংহার', p: ['জনসংখ্যা বৃদ্ধি এমন এক চ্যালেঞ্জ যা শুধু সরকার নয়, প্রতিটি পরিবার মিলে সামলাতে পারে। প্রতিটি শিশু ভালো শিক্ষা, পুষ্টি আর দক্ষতা পেলে আমাদের বিশাল জনসংখ্যা বোঝা নয়, দেশের সবচেয়ে বড় সম্পদ হয়ে উঠবে।'] },
      ],
      faq: [
        ['ভারত কবে বিশ্বের সবচেয়ে জনবহুল দেশ হল?', 'রাষ্ট্রসংঘের হিসেবে ২০২৩ সালে ভারত চিনকে ছাড়িয়ে যায়। ভারতের জনসংখ্যা ১৪০ কোটিরও বেশি।'],
        ['বিশ্ব জনসংখ্যা দিবস কবে?', 'প্রতি বছর ১১ জুলাই।'],
        ['জনসংখ্যা বৃদ্ধি রচনায় কী কী লিখব?', 'ভূমিকা, ভারতের জনসংখ্যা, বৃদ্ধির কারণ, কুফল, জনসংখ্যা বোঝা না শক্তি, সমাধান আর উপসংহার।'],
      ],
    },
  },

  // ---------------------------------------------------------------- Rabindranath Tagore
  {
    slug: 'rabindranath-tagore', emoji: '📜',
    links: [['/nibandh/swami-vivekananda/', { hi: '🕉️ स्वामी विवेकानंद पर निबंध', en: '🕉️ Essay on Swami Vivekananda', hinglish: '🕉️ Swami Vivekananda par nibandh', bn: '🕉️ স্বামী বিবেকানন্দ রচনা' }], ['/rashtragan/jana-gana-mana/', { hi: '🇮🇳 जन गण मन — अर्थ सहित', en: '🇮🇳 Jana Gana Mana with meaning', hinglish: '🇮🇳 Jana Gana Mana — arth sahit', bn: '🇮🇳 জন গণ মন — অর্থ সহ' }]],
    hi: {
      title: 'रवींद्रनाथ टैगोर पर निबंध — 10 लाइनें, छोटा और लंबा निबंध | NextGrade',
      desc: 'रवींद्रनाथ टैगोर पर हिंदी निबंध: 10 आसान लाइनें, छोटा और लंबा निबंध — जन्म, बचपन, गीतांजलि, 1913 का नोबेल पुरस्कार, जन गण मन, शांतिनिकेतन, विश्व-भारती और देशभक्ति।',
      h1: '📜 रवींद्रनाथ टैगोर पर निबंध',
      lead: `रवींद्रनाथ टैगोर भारत के महान कवि, लेखक, संगीतकार, चित्रकार और शिक्षाविद थे। उन्होंने हमारा राष्ट्रगान "जन गण मन" लिखा और 1913 में साहित्य का नोबेल पुरस्कार पाने वाले पहले एशियाई बने। लोग उन्हें प्यार से "गुरुदेव" कहते हैं। ${hiFrame}`,
      lines: [
        'रवींद्रनाथ टैगोर का जन्म 7 मई 1861 को कोलकाता के जोड़ासाँको में हुआ।',
        'उनके पिता का नाम देवेंद्रनाथ टैगोर था।',
        'उन्होंने बहुत छोटी उम्र से कविताएँ लिखनी शुरू कर दीं।',
        'उनकी प्रसिद्ध पुस्तक "गीतांजलि" है।',
        '1913 में उन्हें साहित्य का नोबेल पुरस्कार मिला।',
        'वे यह पुरस्कार पाने वाले पहले एशियाई थे।',
        'उन्होंने भारत का राष्ट्रगान "जन गण मन" लिखा।',
        'बांग्लादेश का राष्ट्रगान "आमार सोनार बांग्ला" भी उन्हीं का लिखा है।',
        'उन्होंने शांतिनिकेतन में विश्व-भारती की स्थापना की।',
        'उनका निधन 7 अगस्त 1941 को हुआ।',
      ],
      ...sec('hi'),
      short: [
        'रवींद्रनाथ टैगोर एक महान कवि थे। उनका जन्म 7 मई 1861 को कोलकाता में हुआ था। उन्हें बचपन से ही कविता, गाना और प्रकृति से बहुत प्यार था। उन्होंने हज़ारों कविताएँ, गीत, कहानियाँ और नाटक लिखे।',
        'उनकी किताब "गीतांजलि" के लिए उन्हें 1913 में नोबेल पुरस्कार मिला। हमारा राष्ट्रगान "जन गण मन" भी उन्होंने ही लिखा। उन्होंने बच्चों के लिए शांतिनिकेतन में एक ऐसा स्कूल बनाया, जहाँ पेड़ों के नीचे खुली हवा में पढ़ाई होती थी। हम सबको उन पर गर्व है।',
      ],
      long: [
        { h: 'प्रस्तावना', p: ['भारत की धरती ने कई महान लोगों को जन्म दिया है, जिनमें रवींद्रनाथ टैगोर का नाम बहुत ऊँचा है। वे केवल कवि नहीं थे — वे कहानीकार, उपन्यासकार, नाटककार, संगीतकार, चित्रकार, दार्शनिक और शिक्षक भी थे। उन्होंने भारत की संस्कृति और विचारों को पूरी दुनिया तक पहुँचाया। महात्मा गांधी उन्हें "गुरुदेव" कहते थे।'] },
        { h: 'जन्म और बचपन', p: ['रवींद्रनाथ टैगोर का जन्म 7 मई 1861 को कोलकाता के जोड़ासाँको ठाकुरबाड़ी में हुआ। बांग्ला पंचांग के अनुसार यह दिन 25 बैशाख था, इसलिए बंगाल में रवींद्र जयंती "पोचीशे बोइशाख" को मनाई जाती है। उनके पिता देवेंद्रनाथ टैगोर एक विद्वान और समाज-सुधारक थे। रवींद्रनाथ को स्कूल की बंद कक्षाएँ पसंद नहीं थीं, इसलिए उनकी ज़्यादातर पढ़ाई घर पर ही हुई। आठ साल की उम्र में ही उन्होंने कविता लिखना शुरू कर दिया था। बाद में वे कुछ समय के लिए क़ानून पढ़ने इंग्लैंड भी गए।'] },
        { h: 'साहित्य और नोबेल पुरस्कार', p: ['टैगोर ने बांग्ला भाषा में हज़ारों कविताएँ, दो हज़ार से ज़्यादा गीत, कई कहानियाँ, उपन्यास और नाटक लिखे। उनकी कविताओं के संग्रह "गीतांजलि" का अंग्रेज़ी अनुवाद दुनिया भर में बहुत पसंद किया गया। इसी के लिए 1913 में उन्हें साहित्य का नोबेल पुरस्कार मिला — वे यह सम्मान पाने वाले पहले एशियाई और पहले ग़ैर-यूरोपीय थे। "काबुलीवाला", "पोस्टमास्टर" जैसी कहानियाँ और "गोरा", "घरे-बाइरे" जैसे उपन्यास आज भी पढ़े जाते हैं। उनके गीतों को "रवींद्र संगीत" कहा जाता है।'] },
        { h: 'राष्ट्रगान और देशभक्ति', p: ['टैगोर ने भारत का राष्ट्रगान "जन गण मन" लिखा और संगीतबद्ध किया। बांग्लादेश का राष्ट्रगान "आमार सोनार बांग्ला" भी उन्हीं की रचना है। वे सच्चे देशभक्त थे। 1919 में जलियाँवाला बाग़ हत्याकांड के विरोध में उन्होंने अंग्रेज़ सरकार की दी हुई "नाइटहुड" (सर) की उपाधि लौटा दी। उनका मानना था कि देश की असली आज़ादी लोगों के मन की आज़ादी से आती है।'] },
        { h: 'शांतिनिकेतन और शिक्षा', p: ['टैगोर चाहते थे कि बच्चे डर से नहीं, आनंद से सीखें। इसलिए 1901 में उन्होंने बंगाल के शांतिनिकेतन में एक स्कूल शुरू किया, जहाँ पेड़ों के नीचे खुले में कक्षाएँ लगती थीं और पढ़ाई के साथ संगीत, चित्रकला और प्रकृति को भी महत्व दिया जाता था। 1921 में यहीं विश्व-भारती विश्वविद्यालय की स्थापना हुई, जहाँ दुनिया भर से विद्यार्थी और विद्वान आने लगे। आज विश्व-भारती एक केंद्रीय विश्वविद्यालय है।'] },
        { h: 'अंतिम समय और विरासत', p: ['जीवन के आख़िरी वर्षों में भी टैगोर लिखते और चित्र बनाते रहे। 7 अगस्त 1941 को कोलकाता में उनका निधन हुआ। उनकी रचनाएँ आज भी स्कूलों में पढ़ाई जाती हैं, उनके गीत हर बंगाली घर में गाए जाते हैं, और उनके विचार — प्रेम, मानवता और खुली सोच — पूरी दुनिया को राह दिखाते हैं।'] },
        { h: 'उपसंहार', p: ['रवींद्रनाथ टैगोर भारत के सच्चे रत्न थे। उन्होंने साहित्य, संगीत और शिक्षा से देश का नाम पूरी दुनिया में रोशन किया। जब भी हम "जन गण मन" गाते हैं, हमें गुरुदेव की याद आती है। हमें उनके जीवन से सीखना चाहिए कि सच्ची शिक्षा मन को आज़ाद करती है।'] },
      ],
      faq: [
        ['रवींद्रनाथ टैगोर का जन्म कब और कहाँ हुआ?', '7 मई 1861 को कोलकाता के जोड़ासाँको में। बांग्ला पंचांग के अनुसार वह दिन 25 बैशाख था।'],
        ['टैगोर को नोबेल पुरस्कार कब और किसलिए मिला?', '1913 में, साहित्य के लिए — उनकी कविताओं के संग्रह "गीतांजलि" के लिए। वे नोबेल पाने वाले पहले एशियाई थे।'],
        ['टैगोर ने किन देशों के राष्ट्रगान लिखे?', 'भारत का राष्ट्रगान "जन गण मन" और बांग्लादेश का राष्ट्रगान "आमार सोनार बांग्ला"।'],
      ],
    },
    en: {
      title: 'Essay on Rabindranath Tagore — 10 Lines, Short and Long Essay | NextGrade',
      desc: 'Essay on Rabindranath Tagore in English: 10 easy lines, a short and a long essay — birth, childhood, Gitanjali, the 1913 Nobel Prize, Jana Gana Mana, Santiniketan, Visva-Bharati and his patriotism.',
      h1: '📜 Essay on Rabindranath Tagore',
      lead: `Rabindranath Tagore was a great Indian poet, writer, composer, painter and educationist. He wrote our national anthem "Jana Gana Mana" and in 1913 became the first Asian to win the Nobel Prize in Literature. People lovingly call him "Gurudev". ${enFrame}`,
      lines: [
        'Rabindranath Tagore was born on 7 May 1861 at Jorasanko in Kolkata.',
        'His father\'s name was Debendranath Tagore.',
        'He started writing poems at a very young age.',
        'His most famous book is "Gitanjali".',
        'He won the Nobel Prize in Literature in 1913.',
        'He was the first Asian to win this prize.',
        'He wrote India\'s national anthem "Jana Gana Mana".',
        'Bangladesh\'s national anthem "Amar Shonar Bangla" is also his.',
        'He founded Visva-Bharati at Santiniketan.',
        'He passed away on 7 August 1941.',
      ],
      ...sec('en'),
      short: [
        'Rabindranath Tagore was a great poet. He was born on 7 May 1861 in Kolkata. From childhood he loved poetry, music and nature. He wrote thousands of poems, songs, stories and plays.',
        'He won the Nobel Prize in 1913 for his book "Gitanjali". He also wrote our national anthem "Jana Gana Mana". At Santiniketan he started a school where children studied in the open air under the trees. We are all proud of him.',
      ],
      long: [
        { h: 'Introduction', p: ['India has given birth to many great people, and Rabindranath Tagore stands among the tallest. He was not only a poet — he was also a storyteller, novelist, playwright, composer, painter, philosopher and teacher. He carried India\'s culture and ideas to the whole world. Mahatma Gandhi called him "Gurudev".'] },
        { h: 'Birth and childhood', p: ['Rabindranath Tagore was born on 7 May 1861 at the Jorasanko Thakurbari in Kolkata. In the Bengali calendar the day was 25 Baishakh, so in Bengal Rabindra Jayanti is celebrated on "Pochishe Boishakh". His father, Debendranath Tagore, was a scholar and social reformer. Rabindranath did not like the closed classrooms of school, so most of his education took place at home. He began writing poems when he was only eight. Later he went to England for a while to study law.'] },
        { h: 'Literature and the Nobel Prize', p: ['Tagore wrote thousands of poems, more than two thousand songs, and many stories, novels and plays in Bengali. The English translation of his collection of poems, "Gitanjali", was loved around the world, and for it he received the Nobel Prize in Literature in 1913 — the first Asian and the first non-European to receive it. Stories like "Kabuliwala" and "The Postmaster" and novels like "Gora" and "Ghare Baire" are still read today. His songs are known as "Rabindra Sangeet".'] },
        { h: 'The national anthem and patriotism', p: ['Tagore wrote and composed India\'s national anthem, "Jana Gana Mana". Bangladesh\'s national anthem, "Amar Shonar Bangla", is also his creation. He was a true patriot. In 1919, in protest against the Jallianwala Bagh massacre, he gave back the knighthood that the British government had given him. He believed that a country\'s real freedom comes from the freedom of its people\'s minds.'] },
        { h: 'Santiniketan and education', p: ['Tagore wanted children to learn with joy, not fear. So in 1901 he started a school at Santiniketan in Bengal, where classes were held in the open under the trees and music, art and nature mattered as much as books. In 1921 he founded Visva-Bharati University there, which drew students and scholars from all over the world. Today Visva-Bharati is a central university.'] },
        { h: 'Last years and legacy', p: ['Tagore kept writing and painting even in his last years. He passed away in Kolkata on 7 August 1941. His works are still taught in schools, his songs are sung in every Bengali home, and his ideas — love, humanity and an open mind — continue to guide the world.'] },
        { h: 'Conclusion', p: ['Rabindranath Tagore was a true jewel of India. Through literature, music and education he made the country\'s name shine across the world. Whenever we sing "Jana Gana Mana", we remember Gurudev. His life teaches us that true education sets the mind free.'] },
      ],
      faq: [
        ['When and where was Rabindranath Tagore born?', 'On 7 May 1861 at Jorasanko in Kolkata. In the Bengali calendar the day was 25 Baishakh.'],
        ['When and why did Tagore win the Nobel Prize?', 'In 1913, in Literature — for his collection of poems "Gitanjali". He was the first Asian to win a Nobel Prize.'],
        ['Which national anthems did Tagore write?', 'India\'s national anthem "Jana Gana Mana" and Bangladesh\'s national anthem "Amar Shonar Bangla".'],
      ],
    },
    hinglish: {
      title: 'Rabindranath Tagore par Nibandh — 10 Lines, Chhota aur Lamba | NextGrade',
      desc: 'Rabindranath Tagore par nibandh: 10 aasaan lines, chhota aur lamba nibandh — janm, bachpan, Gitanjali, 1913 ka Nobel Puraskar, Jana Gana Mana, Shantiniketan, Vishva-Bharati aur deshbhakti.',
      h1: '📜 Rabindranath Tagore par Nibandh',
      lead: `Rabindranath Tagore Bharat ke mahaan kavi, lekhak, sangeetkaar, chitrakaar aur shikshavid the. Unhone hamara rashtragaan "Jana Gana Mana" likha aur 1913 mein sahitya ka Nobel Puraskar paane wale pehle Asian bane. Log unhe pyaar se "Gurudev" kehte hain. ${hgFrame}`,
      lines: [
        'Rabindranath Tagore ka janm 7 May 1861 ko Kolkata ke Jorasanko mein hua.',
        'Unke pita ka naam Debendranath Tagore tha.',
        'Unhone bahut chhoti umar se kavitayein likhni shuru kar deen.',
        'Unki prasiddh pustak "Gitanjali" hai.',
        '1913 mein unhe sahitya ka Nobel Puraskar mila.',
        'Wo ye puraskar paane wale pehle Asian the.',
        'Unhone Bharat ka rashtragaan "Jana Gana Mana" likha.',
        'Bangladesh ka rashtragaan "Amar Shonar Bangla" bhi unhi ka likha hai.',
        'Unhone Shantiniketan mein Vishva-Bharati ki sthaapna ki.',
        'Unka nidhan 7 August 1941 ko hua.',
      ],
      ...sec('hinglish'),
      short: [
        'Rabindranath Tagore ek mahaan kavi the. Unka janm 7 May 1861 ko Kolkata mein hua tha. Unhe bachpan se hi kavita, gaana aur prakriti se bahut pyaar tha. Unhone hazaaron kavitayein, geet, kahaniyan aur naatak likhe.',
        'Unki kitaab "Gitanjali" ke liye unhe 1913 mein Nobel Puraskar mila. Hamara rashtragaan "Jana Gana Mana" bhi unhone hi likha. Unhone bachchon ke liye Shantiniketan mein ek aisa school banaya, jahan pedon ke neeche khuli hawa mein padhai hoti thi. Hum sabko un par garv hai.',
      ],
      long: [
        { h: 'Prastavana', p: ['Bharat ki dharti ne kai mahaan logon ko janm diya hai, jinmein Rabindranath Tagore ka naam bahut ooncha hai. Wo sirf kavi nahi the — wo kahaanikaar, upanyaaskaar, naatakkaar, sangeetkaar, chitrakaar, daarshanik aur shikshak bhi the. Unhone Bharat ki sanskriti aur vichaaron ko poori duniya tak pahunchaaya. Mahatma Gandhi unhe "Gurudev" kehte the.'] },
        { h: 'Janm aur bachpan', p: ['Rabindranath Tagore ka janm 7 May 1861 ko Kolkata ke Jorasanko Thakurbari mein hua. Bangla panchang ke anusaar ye din 25 Baishakh tha, isliye Bengal mein Rabindra Jayanti "Pochishe Boishakh" ko manaayi jaati hai. Unke pita Debendranath Tagore ek vidvaan aur samaaj-sudhaarak the. Rabindranath ko school ki band kakshaayein pasand nahi thin, isliye unki zyadatar padhai ghar par hi hui. Aath saal ki umar mein hi unhone kavita likhna shuru kar diya tha.'] },
        { h: 'Sahitya aur Nobel Puraskar', p: ['Tagore ne Bangla bhasha mein hazaaron kavitayein, do hazaar se zyada geet, kai kahaniyan, upanyaas aur naatak likhe. Unki kavitaon ke sangrah "Gitanjali" ka English anuvaad duniya bhar mein bahut pasand kiya gaya. Isi ke liye 1913 mein unhe sahitya ka Nobel Puraskar mila — wo ye samman paane wale pehle Asian aur pehle gair-Europeyi the. "Kabuliwala", "Postmaster" jaisi kahaniyan aur "Gora", "Ghare Baire" jaise upanyaas aaj bhi padhe jaate hain. Unke geeton ko "Rabindra Sangeet" kaha jaata hai.'] },
        { h: 'Rashtragaan aur deshbhakti', p: ['Tagore ne Bharat ka rashtragaan "Jana Gana Mana" likha aur sangeetbaddh kiya. Bangladesh ka rashtragaan "Amar Shonar Bangla" bhi unhi ki rachna hai. Wo sachche deshbhakt the. 1919 mein Jallianwala Bagh hatyakaand ke virodh mein unhone angrez sarkar ki di hui "Knighthood" (Sir) ki upaadhi lauta di.'] },
        { h: 'Shantiniketan aur shiksha', p: ['Tagore chahte the ki bachche darr se nahi, aanand se seekhein. Isliye 1901 mein unhone Bengal ke Shantiniketan mein ek school shuru kiya, jahan pedon ke neeche khule mein kakshaayein lagti thin aur padhai ke saath sangeet, chitrakala aur prakriti ko bhi mahatva diya jaata tha. 1921 mein yahin Vishva-Bharati vishwavidyalaya ki sthaapna hui. Aaj Vishva-Bharati ek kendriya vishwavidyalaya hai.'] },
        { h: 'Antim samay aur viraasat', p: ['Jeevan ke aakhri varshon mein bhi Tagore likhte aur chitra banaate rahe. 7 August 1941 ko Kolkata mein unka nidhan hua. Unki rachnaayein aaj bhi schoolon mein padhaayi jaati hain, unke geet har Bengali ghar mein gaaye jaate hain, aur unke vichaar — prem, maanavta aur khuli soch — poori duniya ko raah dikhaate hain.'] },
        { h: 'Upsanhar', p: ['Rabindranath Tagore Bharat ke sachche ratna the. Unhone sahitya, sangeet aur shiksha se desh ka naam poori duniya mein roshan kiya. Jab bhi hum "Jana Gana Mana" gaate hain, humein Gurudev ki yaad aati hai. Unke jeevan se humein seekhna chahiye ki sachchi shiksha mann ko azaad karti hai.'] },
      ],
      faq: [
        ['Rabindranath Tagore ka janm kab aur kahan hua?', '7 May 1861 ko Kolkata ke Jorasanko mein. Bangla panchang ke anusaar wo din 25 Baishakh tha.'],
        ['Tagore ko Nobel Puraskar kab aur kisliye mila?', '1913 mein, sahitya ke liye — unki kavitaon ke sangrah "Gitanjali" ke liye. Wo Nobel paane wale pehle Asian the.'],
        ['Tagore ne kin deshon ke rashtragaan likhe?', 'Bharat ka rashtragaan "Jana Gana Mana" aur Bangladesh ka rashtragaan "Amar Shonar Bangla".'],
      ],
    },
    bn: {
      title: 'রবীন্দ্রনাথ ঠাকুর রচনা — ১০ লাইন, ছোট ও বড় রচনা | NextGrade',
      desc: 'রবীন্দ্রনাথ ঠাকুর রচনা: ১০টি সহজ লাইন, ছোট আর বড় রচনা — জন্ম, ছেলেবেলা, গীতাঞ্জলি, ১৯১৩ সালের নোবেল পুরস্কার, জন গণ মন, শান্তিনিকেতন, বিশ্বভারতী আর দেশপ্রেম।',
      h1: '📜 রবীন্দ্রনাথ ঠাকুর রচনা',
      lead: `রবীন্দ্রনাথ ঠাকুর ভারতের মহান কবি, লেখক, সুরকার, চিত্রশিল্পী আর শিক্ষাবিদ। তিনি আমাদের জাতীয় সংগীত "জন গণ মন" লিখেছেন আর ১৯১৩ সালে সাহিত্যে নোবেল পুরস্কার পাওয়া প্রথম এশীয়। মানুষ তাঁকে ভালোবেসে "গুরুদেব" বলে। ${bnFrame}`,
      lines: [
        'রবীন্দ্রনাথ ঠাকুরের জন্ম ১৮৬১ সালের ৭ মে (২৫ বৈশাখ), কলকাতার জোড়াসাঁকোয়।',
        'তাঁর বাবার নাম দেবেন্দ্রনাথ ঠাকুর।',
        'খুব ছোটবেলা থেকেই তিনি কবিতা লিখতে শুরু করেন।',
        'তাঁর বিখ্যাত বই "গীতাঞ্জলি"।',
        '১৯১৩ সালে তিনি সাহিত্যে নোবেল পুরস্কার পান।',
        'তিনিই প্রথম এশীয় যিনি এই পুরস্কার পান।',
        'ভারতের জাতীয় সংগীত "জন গণ মন" তাঁর লেখা।',
        'বাংলাদেশের জাতীয় সংগীত "আমার সোনার বাংলা"-ও তাঁর লেখা।',
        'তিনি শান্তিনিকেতনে বিশ্বভারতী প্রতিষ্ঠা করেন।',
        '১৯৪১ সালের ৭ আগস্ট (২২ শ্রাবণ) তাঁর মৃত্যু হয়।',
      ],
      ...sec('bn'),
      short: [
        'রবীন্দ্রনাথ ঠাকুর ছিলেন মহান কবি। ১৮৬১ সালের ২৫ বৈশাখ কলকাতায় তাঁর জন্ম। ছোটবেলা থেকেই তিনি কবিতা, গান আর প্রকৃতি ভালোবাসতেন। তিনি হাজার হাজার কবিতা, গান, গল্প আর নাটক লিখেছেন।',
        '"গীতাঞ্জলি"-র জন্য ১৯১৩ সালে তিনি নোবেল পুরস্কার পান। আমাদের জাতীয় সংগীত "জন গণ মন"-ও তাঁর লেখা। শান্তিনিকেতনে তিনি এমন এক স্কুল গড়েছিলেন যেখানে গাছের তলায় খোলা হাওয়ায় পড়াশোনা হত। আমরা সবাই তাঁকে নিয়ে গর্বিত।',
      ],
      long: [
        { h: 'ভূমিকা', p: ['ভারতের মাটিতে অনেক মহান মানুষ জন্মেছেন, তাঁদের মধ্যে রবীন্দ্রনাথ ঠাকুরের স্থান অনেক উঁচুতে। তিনি শুধু কবি নন — গল্পকার, ঔপন্যাসিক, নাট্যকার, সুরকার, চিত্রশিল্পী, দার্শনিক আর শিক্ষকও। ভারতের সংস্কৃতি আর ভাবনাকে তিনি সারা বিশ্বে পৌঁছে দিয়েছেন। মহাত্মা গান্ধী তাঁকে "গুরুদেব" বলতেন।'] },
        { h: 'জন্ম ও ছেলেবেলা', p: ['১৮৬১ সালের ৭ মে, বাংলা ১২৬৮ সনের ২৫ বৈশাখ, কলকাতার জোড়াসাঁকো ঠাকুরবাড়িতে রবীন্দ্রনাথের জন্ম। তাই বাংলায় "পঁচিশে বৈশাখ" রবীন্দ্রজয়ন্তী পালিত হয়। তাঁর বাবা মহর্ষি দেবেন্দ্রনাথ ঠাকুর ছিলেন পণ্ডিত ও সমাজ-সংস্কারক। স্কুলের বদ্ধ ঘর রবীন্দ্রনাথের ভালো লাগত না, তাই তাঁর বেশির ভাগ পড়াশোনা বাড়িতেই হয়েছিল। মাত্র আট বছর বয়সে তিনি কবিতা লিখতে শুরু করেন। পরে কিছুদিনের জন্য আইন পড়তে ইংল্যান্ডেও যান।'] },
        { h: 'সাহিত্য ও নোবেল পুরস্কার', p: ['রবীন্দ্রনাথ বাংলায় হাজার হাজার কবিতা, দু-হাজারেরও বেশি গান, বহু গল্প, উপন্যাস আর নাটক লিখেছেন। তাঁর কাব্যগ্রন্থ "গীতাঞ্জলি"-র ইংরেজি অনুবাদ সারা বিশ্বে সমাদৃত হয়, আর তার জন্যই ১৯১৩ সালে তিনি সাহিত্যে নোবেল পুরস্কার পান — প্রথম এশীয় ও প্রথম অ-ইউরোপীয় হিসেবে। "কাবুলিওয়ালা", "পোস্টমাস্টার"-এর মতো গল্প আর "গোরা", "ঘরে বাইরে"-র মতো উপন্যাস আজও পড়া হয়। তাঁর গানকে বলা হয় "রবীন্দ্রসংগীত"।'] },
        { h: 'জাতীয় সংগীত ও দেশপ্রেম', p: ['ভারতের জাতীয় সংগীত "জন গণ মন" রবীন্দ্রনাথের লেখা ও সুর করা। বাংলাদেশের জাতীয় সংগীত "আমার সোনার বাংলা"-ও তাঁর রচনা। তিনি ছিলেন খাঁটি দেশপ্রেমিক। ১৯১৯ সালে জালিয়ানওয়ালাবাগ হত্যাকাণ্ডের প্রতিবাদে তিনি ব্রিটিশ সরকারের দেওয়া "নাইট" উপাধি ফিরিয়ে দেন। তিনি বিশ্বাস করতেন, দেশের আসল মুক্তি আসে মানুষের মনের মুক্তি থেকে।'] },
        { h: 'শান্তিনিকেতন ও শিক্ষা', p: ['রবীন্দ্রনাথ চাইতেন শিশুরা ভয়ে নয়, আনন্দে শিখুক। তাই ১৯০১ সালে তিনি শান্তিনিকেতনে একটি বিদ্যালয় শুরু করেন, যেখানে গাছের তলায় খোলা আকাশের নিচে ক্লাস হত, আর বইয়ের পাশাপাশি গান, ছবি আঁকা আর প্রকৃতিকেও সমান গুরুত্ব দেওয়া হত। ১৯২১ সালে সেখানেই বিশ্বভারতী বিশ্ববিদ্যালয় প্রতিষ্ঠিত হয়, যেখানে দেশ-বিদেশ থেকে ছাত্র ও পণ্ডিতেরা আসতে লাগলেন। আজ বিশ্বভারতী একটি কেন্দ্রীয় বিশ্ববিদ্যালয়।'] },
        { h: 'শেষ জীবন ও উত্তরাধিকার', p: ['জীবনের শেষ বছরগুলোতেও রবীন্দ্রনাথ লিখেছেন আর ছবি এঁকেছেন। ১৯৪১ সালের ৭ আগস্ট, ২২ শ্রাবণ, কলকাতায় তাঁর মৃত্যু হয় — দিনটি "বাইশে শ্রাবণ" নামে স্মরণ করা হয়। তাঁর লেখা আজও স্কুলে পড়ানো হয়, তাঁর গান প্রতিটি বাঙালির ঘরে গাওয়া হয়, আর তাঁর ভাবনা — প্রেম, মানবতা আর মুক্ত মন — সারা বিশ্বকে পথ দেখায়।'] },
        { h: 'উপসংহার', p: ['রবীন্দ্রনাথ ঠাকুর ছিলেন ভারতের সত্যিকারের রত্ন। সাহিত্য, সংগীত আর শিক্ষা দিয়ে তিনি দেশের নাম বিশ্বজুড়ে উজ্জ্বল করেছেন। যখনই আমরা "জন গণ মন" গাই, গুরুদেবকে মনে পড়ে। তাঁর জীবন শেখায় — সত্যিকারের শিক্ষা মনকে মুক্ত করে।'] },
      ],
      faq: [
        ['রবীন্দ্রনাথ ঠাকুরের জন্ম কবে, কোথায়?', '১৮৬১ সালের ৭ মে (২৫ বৈশাখ), কলকাতার জোড়াসাঁকো ঠাকুরবাড়িতে।'],
        ['রবীন্দ্রনাথ কবে, কীসের জন্য নোবেল পান?', '১৯১৩ সালে, সাহিত্যে — কাব্যগ্রন্থ "গীতাঞ্জলি"-র জন্য। তিনিই প্রথম এশীয় নোবেলজয়ী।'],
        ['রবীন্দ্রনাথ কোন কোন দেশের জাতীয় সংগীত লিখেছেন?', 'ভারতের "জন গণ মন" আর বাংলাদেশের "আমার সোনার বাংলা"।'],
      ],
    },
  },
];
