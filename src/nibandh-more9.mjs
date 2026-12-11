/**
 * Essays batch 8, part 2 (11 Dec 2026): Dahej Pratha, Bal Shram. Own writing, 4 languages.
 * Facts checked (see also nibandh-more8.mjs header):
 * - Dowry Prohibition Act 1961: giving, taking or demanding dowry is an offence. Dowry death and cruelty by husband or
 *   relatives are crimes under the Bharatiya Nyaya Sanhita 2023 (in force 1 Jul 2024; earlier IPC 304B and 498A).
 *   Women helpline 181, emergency 112. NCW (National Commission for Women).
 * - Child labour: Constitution Art. 24 (no child under 14 in factories, mines, hazardous work), Art. 21A + RTE Act 2009
 *   (free and compulsory education 6–14). Child and Adolescent Labour (Prohibition and Regulation) Act — 1986 law,
 *   2016 amendment: no work under 14 (only helping family/family business after school, non-hazardous), no hazardous
 *   work 14–18. World Day Against Child Labour 12 June (ILO). Childline 1098. Kailash Satyarthi — Nobel Peace Prize 2014
 *   (with Malala Yousafzai), Bachpan Bachao Andolan.
 */
const hiFrame = 'नीचे छोटे बच्चों के लिए 10 लाइनें और छोटा निबंध है, और बड़ी कक्षाओं के लिए शीर्षकों के साथ लंबा निबंध।';
const enFrame = 'Below are 10 lines and a short essay for young children, and a long essay with headings for higher classes.';
const hgFrame = 'Neeche chhote bachchon ke liye 10 lines aur chhota nibandh hai, aur badi kakshaon ke liye headings ke saath lamba nibandh.';
const bnFrame = 'নিচে ছোটদের জন্য ১০টি লাইন আর ছোট রচনা, আর বড় ক্লাসের জন্য শিরোনাম সহ বড় রচনা।';
const H = { hi: ['छोटा निबंध (कक्षा 1 से 4)', 'लंबा निबंध (कक्षा 5 से 10)'], en: ['Short essay (Classes 1 to 4)', 'Long essay (Classes 5 to 10)'], hinglish: ['Chhota nibandh (Class 1 se 4)', 'Lamba nibandh (Class 5 se 10)'], bn: ['ছোট রচনা (শ্রেণি ১ থেকে ৪)', 'বড় রচনা (শ্রেণি ৫ থেকে ১০)'] };
const sec = (l) => ({ shortH: H[l][0], longH: H[l][1] });

export const moreEssays9 = [
  // ---------------------------------------------------------------- Dowry system
  {
    slug: 'dahej-pratha', emoji: '🚫',
    links: [['/nibandh/mahila-sashaktikaran/', { hi: '💪 महिला सशक्तिकरण पर निबंध', en: '💪 Essay on women empowerment', hinglish: '💪 Mahila sashaktikaran par nibandh', bn: '💪 নারী ক্ষমতায়ন রচনা' }], ['/nibandh/beti-bachao-beti-padhao/', { hi: '👧 बेटी बचाओ बेटी पढ़ाओ निबंध', en: '👧 Beti Bachao Beti Padhao essay', hinglish: '👧 Beti Bachao Beti Padhao nibandh', bn: '👧 বেটি বাঁচাও বেটি পড়াও রচনা' }]],
    hi: {
      title: 'दहेज प्रथा पर निबंध — 10 लाइनें, छोटा और लंबा निबंध | NextGrade',
      desc: 'दहेज प्रथा पर हिंदी निबंध: 10 आसान लाइनें, छोटा और लंबा निबंध — दहेज क्या है, इसका इतिहास, कारण, दुष्परिणाम, दहेज निषेध अधिनियम 1961, हेल्पलाइन 181 और समाज की भूमिका।',
      h1: '🚫 दहेज प्रथा पर निबंध',
      lead: `शादी के समय लड़की के परिवार से लड़के के परिवार को पैसे, गहने या सामान देने-लेने की माँग को दहेज कहते हैं। कानून में यह अपराध है, फिर भी यह कुप्रथा आज भी कई परिवारों को दुख दे रही है। ${hiFrame}`,
      lines: [
        'शादी में वधू पक्ष से धन, गहने या सामान माँगना दहेज कहलाता है।',
        'दहेज प्रथा हमारे समाज की एक बड़ी बुराई है।',
        'इसकी वजह से कई परिवार कर्ज़ में डूब जाते हैं।',
        'दहेज के कारण कई बेटियों के साथ मारपीट और अत्याचार होता है।',
        'यह प्रथा बेटा-बेटी में भेदभाव को बढ़ाती है।',
        'भारत में दहेज निषेध अधिनियम 1961 से दहेज लेना-देना अपराध है।',
        'दहेज के लिए सताना और दहेज हत्या गंभीर अपराध हैं।',
        'मदद के लिए महिला हेल्पलाइन 181 और आपातकालीन नंबर 112 हैं।',
        'बेटियों की पढ़ाई और आत्मनिर्भरता ही इस बुराई का सबसे अच्छा इलाज है।',
        'हमें शपथ लेनी चाहिए कि हम न दहेज लेंगे, न देंगे।',
      ],
      ...sec('hi'),
      short: [
        'दहेज प्रथा एक बुरी परंपरा है। इसमें शादी के समय लड़की के माता-पिता से पैसे, गहने, गाड़ी या दूसरा सामान माँगा जाता है। कई गरीब परिवार अपनी बेटी की शादी के लिए कर्ज़ लेते हैं और सालों तक परेशान रहते हैं।',
        'बेटी कोई बोझ नहीं है। लड़का और लड़की दोनों बराबर हैं। अगर हम बेटियों को पढ़ाएँ और उन्हें अपने पैरों पर खड़ा करें, और ख़ुद यह वादा करें कि दहेज न लेंगे न देंगे, तो यह बुराई ज़रूर ख़त्म होगी।',
      ],
      long: [
        { h: 'प्रस्तावना', p: ['विवाह दो परिवारों का पवित्र मिलन है, लेकिन दहेज की माँग ने इसे कई जगह सौदे में बदल दिया है। जब शादी तय करते समय या शादी के बाद लड़की के परिवार से पैसे, गहने, गाड़ी या ज़मीन की माँग की जाती है, तो उसे दहेज कहते हैं। यह कुप्रथा पढ़े-लिखे और अनपढ़, अमीर और गरीब — सभी वर्गों में फैली हुई है।'] },
        { h: 'दहेज प्रथा कैसे शुरू हुई', p: ['पुराने समय में माता-पिता अपनी इच्छा से बेटी को विदाई के समय उपहार देते थे, ताकि नए घर में उसे सहारा मिले। यह प्यार से दिया जाने वाला उपहार था, कोई शर्त नहीं। धीरे-धीरे यह उपहार माँग में बदल गया, और लड़के की नौकरी या पढ़ाई के हिसाब से "भाव" तय होने लगे। यहीं से यह परंपरा एक सामाजिक बुराई बन गई।'] },
        { h: 'दहेज प्रथा के कारण', p: ['समाज में बेटे को बेटी से ऊँचा मानने की सोच इसका सबसे बड़ा कारण है। दिखावा और "लोग क्या कहेंगे" का डर भी लोगों को भारी ख़र्च करने पर मजबूर करता है। कई लोग दहेज को अपनी हैसियत दिखाने का तरीका मानते हैं। लड़कियों की आर्थिक निर्भरता और कानून की जानकारी की कमी भी इस प्रथा को ज़िंदा रखती है।'] },
        { h: 'दहेज प्रथा के दुष्परिणाम', p: ['दहेज की वजह से कई परिवार कर्ज़ में डूब जाते हैं। माँग पूरी न होने पर बहुओं को ताने दिए जाते हैं, उनके साथ मारपीट की जाती है, और कई मामलों में उनकी जान तक चली जाती है। इसी डर से कुछ लोग बेटी के जन्म को बोझ समझते हैं, जिससे भ्रूण हत्या और लड़कियों की पढ़ाई छुड़वाने जैसी बुराइयाँ बढ़ती हैं। इससे पूरा समाज कमज़ोर होता है।'] },
        { h: 'कानून क्या कहता है', p: ['भारत में दहेज निषेध अधिनियम 1961 के तहत दहेज लेना, देना या माँगना — तीनों अपराध हैं। दहेज के लिए पति या ससुराल वालों द्वारा क्रूरता और दहेज हत्या भारतीय न्याय संहिता 2023 में गंभीर अपराध हैं (पहले ये भारतीय दंड संहिता में थे)। पीड़ित महिला महिला हेल्पलाइन 181 या आपातकालीन नंबर 112 पर मदद माँग सकती है, और पुलिस या राष्ट्रीय महिला आयोग में शिकायत कर सकती है।'] },
        { h: 'दहेज प्रथा कैसे ख़त्म हो', p: ['केवल कानून काफ़ी नहीं है, सोच बदलनी होगी। बेटियों को अच्छी शिक्षा मिले और वे आत्मनिर्भर बनें। शादी सादगी से हो और दिखावे पर रोक लगे। युवा लड़के और लड़कियाँ ख़ुद आगे आकर कहें कि वे दहेज वाली शादी नहीं करेंगे। जो परिवार बिना दहेज शादी करते हैं, समाज उन्हें सम्मान दे। स्कूलों और गाँवों में जागरूकता कार्यक्रम भी बहुत मदद करते हैं।'] },
        { h: 'उपसंहार', p: ['दहेज प्रथा हमारे समाज के माथे पर कलंक है। बेटी बोझ नहीं, घर की रौनक है। जिस दिन हर नौजवान यह ठान लेगा कि वह दहेज न लेगा और न देगा, उस दिन यह बुराई जड़ से ख़त्म हो जाएगी।'] },
      ],
      faq: [
        ['दहेज प्रथा क्या है?', 'शादी के समय या बाद में लड़की के परिवार से पैसे, गहने, गाड़ी या सामान की माँग करना दहेज प्रथा है। भारत में यह कानूनन अपराध है।'],
        ['दहेज के ख़िलाफ़ कौन-सा कानून है?', 'दहेज निषेध अधिनियम 1961। दहेज के लिए क्रूरता और दहेज हत्या भारतीय न्याय संहिता 2023 में भी गंभीर अपराध हैं।'],
        ['दहेज के लिए सताया जाए तो कहाँ शिकायत करें?', 'महिला हेल्पलाइन 181, आपातकालीन नंबर 112, नज़दीकी पुलिस थाना या राष्ट्रीय महिला आयोग।'],
      ],
    },
    en: {
      title: 'Essay on Dowry System — 10 Lines, Short and Long Essay | NextGrade',
      desc: 'Essay on the dowry system in English: 10 easy lines, a short and a long essay — what dowry is, how it began, causes, harmful effects, the Dowry Prohibition Act 1961, helpline 181 and what society can do.',
      h1: '🚫 Essay on Dowry System',
      lead: `Dowry is the money, jewellery or goods demanded from a bride's family at the time of marriage. It is a crime under Indian law, yet this evil custom still brings pain to many families. ${enFrame}`,
      lines: [
        'Dowry means demanding money, jewellery or goods from the bride\'s family.',
        'The dowry system is a great evil in our society.',
        'Many families fall into debt because of it.',
        'Many women are harassed and even hurt because of dowry demands.',
        'Dowry increases discrimination between sons and daughters.',
        'In India, giving or taking dowry is a crime under the Dowry Prohibition Act, 1961.',
        'Cruelty for dowry and dowry death are serious crimes.',
        'Women can call the helpline 181 or the emergency number 112.',
        'Education and financial independence of girls are the best cure.',
        'We should pledge never to give or take dowry.',
      ],
      ...sec('en'),
      short: [
        'The dowry system is a bad custom. At the time of marriage, the bride\'s parents are asked for money, jewellery, a car or other things. Many poor families borrow money for their daughter\'s wedding and remain in debt for years.',
        'A daughter is not a burden. Boys and girls are equal. If we educate our daughters, help them stand on their own feet, and promise ourselves never to give or take dowry, this evil will surely end.',
      ],
      long: [
        { h: 'Introduction', p: ['Marriage is meant to be a sacred union of two families, but dowry demands have turned it into a deal in many places. When money, jewellery, a vehicle or land is demanded from the bride\'s family before or after marriage, it is called dowry. The custom is found among the educated and the uneducated, the rich and the poor alike.'] },
        { h: 'How the dowry system began', p: ['In old times parents gave their daughter gifts of their own free will when she left for her new home, so that she would have some support there. It was a gift of love, not a condition. Slowly the gift turned into a demand, and a "price" began to be fixed according to the groom\'s job or education. That is how a tradition became a social evil.'] },
        { h: 'Causes of the dowry system', p: ['The biggest cause is the belief that sons are worth more than daughters. Show-off and the fear of "what will people say" push families to spend heavily. Some people see dowry as a sign of status. Women\'s economic dependence and a lack of awareness about the law also keep the custom alive.'] },
        { h: 'Harmful effects', p: ['Many families sink into debt because of dowry. When demands are not met, brides are taunted and beaten, and in some cases they even lose their lives. Out of this fear some people see the birth of a daughter as a burden, which feeds other evils such as female foeticide and girls being taken out of school. The whole of society becomes weaker.'] },
        { h: 'What the law says', p: ['Under the Dowry Prohibition Act, 1961, giving, taking or demanding dowry are all offences. Cruelty by a husband or in-laws for dowry and dowry death are serious crimes under the Bharatiya Nyaya Sanhita, 2023 (earlier under the Indian Penal Code). A woman facing harassment can call the women\'s helpline 181 or the emergency number 112, and complain to the police or the National Commission for Women.'] },
        { h: 'How to end the dowry system', p: ['Laws alone are not enough; mindsets must change. Girls must get good education and become financially independent. Weddings should be simple, without show-off. Young men and women should themselves refuse to marry where dowry is involved. Society should honour families who marry without dowry. Awareness programmes in schools and villages also help a lot.'] },
        { h: 'Conclusion', p: ['The dowry system is a stain on our society. A daughter is not a burden but the light of the home. The day every young person decides never to give or take dowry, this evil will be wiped out from its roots.'] },
      ],
      faq: [
        ['What is the dowry system?', 'Demanding money, jewellery, a vehicle or goods from the bride\'s family before or after marriage. It is a crime in India.'],
        ['Which law bans dowry in India?', 'The Dowry Prohibition Act, 1961. Cruelty for dowry and dowry death are also serious crimes under the Bharatiya Nyaya Sanhita, 2023.'],
        ['Where can a woman complain about dowry harassment?', 'Women\'s helpline 181, emergency number 112, the nearest police station or the National Commission for Women.'],
      ],
    },
    hinglish: {
      title: 'Dahej Pratha par Nibandh — 10 Lines, Chhota aur Lamba | NextGrade',
      desc: 'Dahej pratha (dowry system) par nibandh: 10 aasaan lines, chhota aur lamba nibandh — dahej kya hai, itihaas, kaaran, dushparinaam, Dahej Nishedh Adhiniyam 1961, helpline 181 aur samaaj ki bhoomika.',
      h1: '🚫 Dahej Pratha par Nibandh',
      lead: `Shaadi ke samay ladki ke parivaar se ladke ke parivaar ko paise, gehne ya saamaan dene-lene ki maang ko dahej kehte hain. Kanoon mein ye apradh hai, phir bhi ye kupratha aaj bhi kai parivaaron ko dukh de rahi hai. ${hgFrame}`,
      lines: [
        'Shaadi mein vadhu paksh se dhan, gehne ya saamaan maangna dahej kehlaata hai.',
        'Dahej pratha hamare samaaj ki ek badi buraai hai.',
        'Iski wajah se kai parivaar karz mein doob jaate hain.',
        'Dahej ke kaaran kai betiyon ke saath maarpeet aur atyachaar hota hai.',
        'Ye pratha beta-beti mein bhedbhaav ko badhaati hai.',
        'Bharat mein Dahej Nishedh Adhiniyam 1961 se dahej lena-dena apradh hai.',
        'Dahej ke liye sataana aur dahej hatya gambhir apradh hain.',
        'Madad ke liye mahila helpline 181 aur emergency number 112 hain.',
        'Betiyon ki padhai aur aatmanirbharta hi is buraai ka sabse achchha ilaaj hai.',
        'Humein shapath leni chahiye ki hum na dahej lenge, na denge.',
      ],
      ...sec('hinglish'),
      short: [
        'Dahej pratha ek buri parampara hai. Ismein shaadi ke samay ladki ke maata-pita se paise, gehne, gaadi ya doosra saamaan maanga jaata hai. Kai gareeb parivaar apni beti ki shaadi ke liye karz lete hain aur saalon tak pareshaan rehte hain.',
        'Beti koi bojh nahi hai. Ladka aur ladki dono baraabar hain. Agar hum betiyon ko padhayein aur unhe apne pairon par khada karein, aur khud ye vaada karein ki dahej na lenge na denge, to ye buraai zaroor khatam hogi.',
      ],
      long: [
        { h: 'Prastavana', p: ['Vivaah do parivaaron ka pavitra milan hai, lekin dahej ki maang ne ise kai jagah saude mein badal diya hai. Jab shaadi tay karte samay ya shaadi ke baad ladki ke parivaar se paise, gehne, gaadi ya zameen ki maang ki jaati hai, to use dahej kehte hain. Ye kupratha padhe-likhe aur anpadh, ameer aur gareeb — sabhi vargon mein phaili hui hai.'] },
        { h: 'Dahej pratha kaise shuru hui', p: ['Puraane samay mein maata-pita apni ichchha se beti ko vidaai ke samay uphaar dete the, taaki naye ghar mein use sahaara mile. Ye pyaar se diya jaane wala uphaar tha, koi shart nahi. Dheere-dheere ye uphaar maang mein badal gaya, aur ladke ki naukri ya padhai ke hisaab se "bhaav" tay hone lage. Yahin se ye parampara ek saamaajik buraai ban gayi.'] },
        { h: 'Dahej pratha ke kaaran', p: ['Samaaj mein bete ko beti se ooncha maanne ki soch iska sabse bada kaaran hai. Dikhaava aur "log kya kahenge" ka darr bhi logon ko bhaari kharch karne par majboor karta hai. Kai log dahej ko apni haisiyat dikhane ka tareeka maante hain. Ladkiyon ki aarthik nirbharta aur kanoon ki jaankari ki kami bhi is pratha ko zinda rakhti hai.'] },
        { h: 'Dahej pratha ke dushparinaam', p: ['Dahej ki wajah se kai parivaar karz mein doob jaate hain. Maang poori na hone par bahuon ko taane diye jaate hain, unke saath maarpeet ki jaati hai, aur kai maamlon mein unki jaan tak chali jaati hai. Isi darr se kuchh log beti ke janm ko bojh samajhte hain, jisse bhroon hatya aur ladkiyon ki padhai chhudwaane jaisi buraaiyan badhti hain.'] },
        { h: 'Kanoon kya kehta hai', p: ['Bharat mein Dahej Nishedh Adhiniyam 1961 ke tahat dahej lena, dena ya maangna — teeno apradh hain. Dahej ke liye pati ya sasuraal waalon dwara krurta aur dahej hatya Bharatiya Nyaya Sanhita 2023 mein gambhir apradh hain (pehle ye IPC mein the). Peedit mahila mahila helpline 181 ya emergency number 112 par madad maang sakti hai, aur police ya Rashtriya Mahila Aayog mein shikayat kar sakti hai.'] },
        { h: 'Dahej pratha kaise khatam ho', p: ['Sirf kanoon kaafi nahi hai, soch badalni hogi. Betiyon ko achchhi shiksha mile aur wo aatmanirbhar banein. Shaadi saadgi se ho aur dikhaave par rok lage. Yuva ladke aur ladkiyan khud aage aakar kahein ki wo dahej wali shaadi nahi karenge. Jo parivaar bina dahej shaadi karte hain, samaaj unhe samman de.'] },
        { h: 'Upsanhar', p: ['Dahej pratha hamare samaaj ke maathe par kalank hai. Beti bojh nahi, ghar ki raunak hai. Jis din har naujawan ye thaan lega ki wo dahej na lega aur na dega, us din ye buraai jad se khatam ho jayegi.'] },
      ],
      faq: [
        ['Dahej pratha kya hai?', 'Shaadi ke samay ya baad mein ladki ke parivaar se paise, gehne, gaadi ya saamaan ki maang karna dahej pratha hai. Bharat mein ye kanoonan apradh hai.'],
        ['Dahej ke khilaaf kaun-sa kanoon hai?', 'Dahej Nishedh Adhiniyam 1961. Dahej ke liye krurta aur dahej hatya Bharatiya Nyaya Sanhita 2023 mein bhi gambhir apradh hain.'],
        ['Dahej ke liye sataaya jaaye to kahan shikayat karein?', 'Mahila helpline 181, emergency number 112, nazdeeki police thana ya Rashtriya Mahila Aayog.'],
      ],
    },
    bn: {
      title: 'পণপ্রথা রচনা — ১০ লাইন, ছোট ও বড় রচনা | NextGrade',
      desc: 'পণপ্রথা নিয়ে বাংলা রচনা: ১০টি সহজ লাইন, ছোট আর বড় রচনা — পণ কী, কীভাবে শুরু, কারণ, কুফল, পণপ্রথা নিষেধ আইন ১৯৬১, হেল্পলাইন ১৮১ আর সমাজের ভূমিকা।',
      h1: '🚫 পণপ্রথা রচনা',
      lead: `বিয়ের সময় কনের পরিবারের কাছ থেকে টাকা, গয়না বা জিনিসপত্র দাবি করাকে পণ বলে। আইনে এটি অপরাধ, তবু এই কুপ্রথা আজও বহু পরিবারকে কষ্ট দিচ্ছে। ${bnFrame}`,
      lines: [
        'বিয়েতে কনের বাড়ি থেকে টাকা, গয়না বা জিনিস চাওয়াকে পণ বলে।',
        'পণপ্রথা আমাদের সমাজের একটা বড় অসুখ।',
        'এর জন্য বহু পরিবার ঋণে ডুবে যায়।',
        'পণের জন্য বহু মেয়ের উপর অত্যাচার হয়।',
        'এই প্রথা ছেলে-মেয়ের মধ্যে বৈষম্য বাড়ায়।',
        'ভারতে পণপ্রথা নিষেধ আইন ১৯৬১ অনুযায়ী পণ দেওয়া-নেওয়া অপরাধ।',
        'পণের জন্য নির্যাতন আর পণের কারণে মৃত্যু গুরুতর অপরাধ।',
        'সাহায্যের জন্য মহিলা হেল্পলাইন ১৮১ আর জরুরি নম্বর ১১২।',
        'মেয়েদের শিক্ষা আর স্বনির্ভরতাই এর সবচেয়ে ভালো ওষুধ।',
        'আমরা শপথ নেব — পণ নেব না, দেবও না।',
      ],
      ...sec('bn'),
      short: [
        'পণপ্রথা একটা খারাপ প্রথা। বিয়ের সময় মেয়ের বাবা-মায়ের কাছে টাকা, গয়না, গাড়ি বা অন্য জিনিস চাওয়া হয়। বহু গরিব পরিবার মেয়ের বিয়ের জন্য ধার করে আর বছরের পর বছর কষ্ট পায়।',
        'মেয়ে বোঝা নয়। ছেলে আর মেয়ে সমান। আমরা যদি মেয়েদের পড়াই, নিজের পায়ে দাঁড়াতে সাহায্য করি আর নিজেরা প্রতিজ্ঞা করি যে পণ নেব না, দেব না — তাহলে এই অসুখ নিশ্চয়ই সারবে।',
      ],
      long: [
        { h: 'ভূমিকা', p: ['বিয়ে দুই পরিবারের পবিত্র মিলন, কিন্তু পণের দাবি অনেক জায়গায় একে লেনদেনে পরিণত করেছে। বিয়ের আগে বা পরে কনের পরিবারের কাছে টাকা, গয়না, গাড়ি বা জমি চাওয়া হলে তাকে পণ বলে। শিক্ষিত-অশিক্ষিত, ধনী-গরিব — সব শ্রেণিতেই এই কুপ্রথা ছড়িয়ে আছে।'] },
        { h: 'পণপ্রথা কীভাবে শুরু হল', p: ['আগেকার দিনে বাবা-মা নিজের ইচ্ছায় মেয়েকে বিদায়ের সময় উপহার দিতেন, যাতে নতুন সংসারে তার একটু ভরসা থাকে। সেটা ছিল ভালোবাসার উপহার, কোনো শর্ত নয়। ধীরে ধীরে উপহার দাবিতে বদলে গেল, আর পাত্রের চাকরি বা পড়াশোনা দেখে "দর" ঠিক হতে লাগল। এভাবেই একটা রীতি সামাজিক অসুখে পরিণত হল।'] },
        { h: 'পণপ্রথার কারণ', p: ['ছেলেকে মেয়ের চেয়ে বড় ভাবার মানসিকতাই প্রধান কারণ। লোক-দেখানো আর "লোকে কী বলবে" ভয়ও পরিবারকে বেশি খরচে বাধ্য করে। অনেকে পণকে নিজের মর্যাদার চিহ্ন মনে করেন। মেয়েদের আর্থিক পরনির্ভরতা আর আইন সম্পর্কে অজ্ঞতাও এই প্রথাকে বাঁচিয়ে রাখে।'] },
        { h: 'পণপ্রথার কুফল', p: ['পণের জন্য বহু পরিবার ঋণে ডোবে। দাবি না মিটলে বউদের খোঁটা দেওয়া হয়, মারধর করা হয়, কোনো কোনো ক্ষেত্রে প্রাণও যায়। এই ভয়ে কেউ কেউ মেয়ের জন্মকে বোঝা মনে করেন, ফলে কন্যাভ্রূণ হত্যা আর মেয়েদের পড়া ছাড়িয়ে দেওয়ার মতো অন্যায় বাড়ে। গোটা সমাজ দুর্বল হয়।'] },
        { h: 'আইন কী বলে', p: ['পণপ্রথা নিষেধ আইন ১৯৬১ অনুযায়ী পণ দেওয়া, নেওয়া বা চাওয়া — তিনটিই অপরাধ। পণের জন্য স্বামী বা শ্বশুরবাড়ির নির্যাতন আর পণের কারণে মৃত্যু ভারতীয় ন্যায় সংহিতা ২০২৩-এ গুরুতর অপরাধ (আগে ভারতীয় দণ্ডবিধিতে ছিল)। নির্যাতিতা মহিলা হেল্পলাইন ১৮১ বা জরুরি নম্বর ১১২-তে সাহায্য চাইতে পারেন, আর পুলিশ বা জাতীয় মহিলা কমিশনে অভিযোগ করতে পারেন।'] },
        { h: 'কীভাবে পণপ্রথা দূর হবে', p: ['শুধু আইন যথেষ্ট নয়, মানসিকতা বদলাতে হবে। মেয়েরা ভালো শিক্ষা পাক আর স্বনির্ভর হোক। বিয়ে হোক সাদাসিধে, লোক-দেখানো বন্ধ হোক। তরুণ-তরুণীরা নিজেরাই বলুক — পণ দিয়ে বিয়ে করব না। যারা পণ ছাড়া বিয়ে দেন, সমাজ তাঁদের সম্মান করুক।'] },
        { h: 'উপসংহার', p: ['পণপ্রথা আমাদের সমাজের কলঙ্ক। মেয়ে বোঝা নয়, ঘরের আলো। যেদিন প্রত্যেক তরুণ প্রতিজ্ঞা করবে — পণ নেব না, দেব না — সেদিন এই অসুখ শিকড় থেকে উপড়ে যাবে।'] },
      ],
      faq: [
        ['পণপ্রথা কী?', 'বিয়ের আগে বা পরে কনের পরিবারের কাছে টাকা, গয়না, গাড়ি বা জিনিসপত্র দাবি করা। ভারতে এটি আইনত অপরাধ।'],
        ['পণের বিরুদ্ধে কোন আইন আছে?', 'পণপ্রথা নিষেধ আইন ১৯৬১। পণের জন্য নির্যাতন আর পণের কারণে মৃত্যু ভারতীয় ন্যায় সংহিতা ২০২৩-এও গুরুতর অপরাধ।'],
        ['পণের জন্য নির্যাতন হলে কোথায় অভিযোগ করব?', 'মহিলা হেল্পলাইন ১৮১, জরুরি নম্বর ১১২, নিকটবর্তী থানা বা জাতীয় মহিলা কমিশন।'],
      ],
    },
  },

  // ---------------------------------------------------------------- Child labour
  {
    slug: 'bal-shram', emoji: '🧒',
    links: [['/nibandh/shiksha-ka-mahatva/', { hi: '📖 शिक्षा का महत्व — निबंध', en: '📖 Essay on importance of education', hinglish: '📖 Shiksha ka mahatva — nibandh', bn: '📖 শিক্ষার গুরুত্ব — রচনা' }], ['/nibandh/berojgari/', { hi: '💼 बेरोज़गारी पर निबंध', en: '💼 Essay on unemployment', hinglish: '💼 Berozgari par nibandh', bn: '💼 বেকারত্ব রচনা' }]],
    hi: {
      title: 'बाल श्रम पर निबंध — 10 लाइनें, छोटा और लंबा निबंध | NextGrade',
      desc: 'बाल श्रम पर हिंदी निबंध: 10 आसान लाइनें, छोटा और लंबा निबंध — बाल श्रम क्या है, कारण, दुष्परिणाम, संविधान और कानून (अनुच्छेद 24, RTE), 12 जून, चाइल्डलाइन 1098 और हमारी ज़िम्मेदारी।',
      h1: '🧒 बाल श्रम पर निबंध',
      lead: `जिस उम्र में बच्चों के हाथ में किताबें और खिलौने होने चाहिए, उस उम्र में उनसे पैसे के लिए काम करवाना बाल श्रम कहलाता है। यह बच्चों से उनका बचपन, उनकी पढ़ाई और उनका भविष्य छीन लेता है। ${hiFrame}`,
      lines: [
        '14 साल से कम उम्र के बच्चों से काम करवाना बाल श्रम है।',
        'होटल, ढाबे, कारख़ाने, ईंट-भट्ठे और घरों में कई बच्चे काम करते दिखते हैं।',
        'गरीबी और अशिक्षा बाल श्रम के सबसे बड़े कारण हैं।',
        'बाल श्रम से बच्चे पढ़ाई और खेल से दूर हो जाते हैं।',
        'ख़तरनाक काम से उनकी सेहत बिगड़ जाती है।',
        'संविधान का अनुच्छेद 24 बच्चों को ख़तरनाक काम में लगाने से रोकता है।',
        'शिक्षा का अधिकार कानून 6 से 14 साल के बच्चों को मुफ़्त पढ़ाई का हक़ देता है।',
        'हर साल 12 जून को विश्व बाल श्रम निषेध दिवस मनाया जाता है।',
        'बाल श्रम दिखे तो चाइल्डलाइन 1098 पर फ़ोन करना चाहिए।',
        'हर बच्चे का पहला हक़ पढ़ाई और खुशहाल बचपन है।',
      ],
      ...sec('hi'),
      short: [
        'बाल श्रम का मतलब है छोटे बच्चों से पैसे के लिए काम करवाना। हमारे देश में कई बच्चे स्कूल जाने के बजाय ढाबों पर बर्तन धोते हैं, दुकानों पर काम करते हैं या कूड़ा बीनते हैं। इससे उनका बचपन खो जाता है।',
        'हर बच्चे को पढ़ने और खेलने का हक़ है। सरकार ने बाल श्रम को अपराध बनाया है और 14 साल तक मुफ़्त पढ़ाई का कानून बनाया है। हमें कभी किसी छोटे बच्चे से काम नहीं करवाना चाहिए, और बाल श्रम दिखे तो 1098 पर बताना चाहिए।',
      ],
      long: [
        { h: 'प्रस्तावना', p: ['बच्चे किसी भी देश का भविष्य होते हैं। अगर उनका बचपन सुरक्षित और पढ़ाई से भरा हो, तो देश मज़बूत बनता है। लेकिन आज भी बहुत-से बच्चे स्कूल जाने की उम्र में चाय की दुकानों, ढाबों, कारख़ानों, खेतों और दूसरों के घरों में काम करते हैं। छोटी उम्र में पैसे के लिए करवाया गया ऐसा काम, जो बच्चे की पढ़ाई, सेहत और विकास को नुक़सान पहुँचाए, बाल श्रम कहलाता है।'] },
        { h: 'बाल श्रम के कारण', p: ['सबसे बड़ा कारण गरीबी है — कई परिवार सोचते हैं कि बच्चा कमाएगा तो घर चलेगा। माता-पिता की अशिक्षा, बड़ा परिवार, कर्ज़ और रोज़गार की कमी भी बच्चों को काम पर धकेलती है। कुछ मालिक बच्चों को इसलिए काम पर रखते हैं, क्योंकि उन्हें कम पैसे देने पड़ते हैं और बच्चे विरोध नहीं कर पाते। कई जगह लोग बाल श्रम को ग़लत मानते ही नहीं, यह जागरूकता की कमी है।'] },
        { h: 'बाल श्रम के दुष्परिणाम', p: ['काम करने वाला बच्चा स्कूल छोड़ देता है, इसलिए बड़ा होकर भी उसे अच्छी नौकरी नहीं मिलती और गरीबी का चक्र चलता रहता है। ईंट-भट्ठों, पटाखा कारख़ानों और कचरे जैसे काम बच्चों की सेहत बिगाड़ देते हैं — उन्हें साँस, आँख और त्वचा की बीमारियाँ हो जाती हैं। लंबे घंटे, डाँट-मार और शोषण से बच्चों का मन टूट जाता है। इससे देश का भविष्य कमज़ोर होता है।'] },
        { h: 'संविधान और कानून', p: ['भारत का संविधान बच्चों की रक्षा करता है। अनुच्छेद 24 के अनुसार 14 साल से कम उम्र के बच्चे को कारख़ाने, खदान या किसी ख़तरनाक काम में नहीं लगाया जा सकता। अनुच्छेद 21A और शिक्षा का अधिकार अधिनियम 2009 के तहत 6 से 14 साल के हर बच्चे को मुफ़्त और अनिवार्य शिक्षा का हक़ है। बाल और किशोर श्रम (प्रतिषेध और विनियमन) अधिनियम (1986, संशोधन 2016) के अनुसार 14 साल से कम उम्र के बच्चे से काम करवाना अपराध है (स्कूल के बाद परिवार की मदद जैसे हल्के काम को छोड़कर), और 14 से 18 साल के किशोरों को ख़तरनाक काम में नहीं लगाया जा सकता।'] },
        { h: 'बाल श्रम के ख़िलाफ़ प्रयास', p: ['सरकार स्कूलों में मुफ़्त किताबें, वर्दी और दोपहर का भोजन देकर बच्चों को स्कूल से जोड़ती है। चाइल्डलाइन 1098 पर कोई भी व्यक्ति ज़रूरतमंद बच्चे के बारे में बता सकता है। कैलाश सत्यार्थी ने "बचपन बचाओ आंदोलन" के ज़रिए हज़ारों बच्चों को बाल श्रम से छुड़ाया और 2014 में नोबेल शांति पुरस्कार पाया। हर साल 12 जून को विश्व बाल श्रम निषेध दिवस मनाया जाता है।'] },
        { h: 'हमारी ज़िम्मेदारी', p: ['हमें अपने घर, दुकान या दफ़्तर में कभी किसी बच्चे से काम नहीं करवाना चाहिए। अगर कोई बच्चा ढाबे या दुकान पर काम करता दिखे, तो 1098 पर बताएँ। गरीब बच्चों को किताबें देकर या उन्हें पढ़ाकर हम मदद कर सकते हैं। उन दुकानों और कंपनियों का सामान न ख़रीदें जो बच्चों से काम करवाती हैं।'] },
        { h: 'उपसंहार', p: ['बाल श्रम एक ऐसी बुराई है जो देश के भविष्य को अंधेरे में धकेलती है। हर बच्चे के हाथ में औज़ार नहीं, किताब होनी चाहिए। जब सरकार, समाज और हम सब मिलकर कोशिश करेंगे, तभी हर बच्चे को उसका बचपन वापस मिलेगा।'] },
      ],
      faq: [
        ['बाल श्रम क्या है?', '14 साल से कम उम्र के बच्चों से पैसे के लिए ऐसा काम करवाना जो उनकी पढ़ाई, सेहत और विकास को नुक़सान पहुँचाए। 14 से 18 साल के किशोरों से ख़तरनाक काम करवाना भी मना है।'],
        ['विश्व बाल श्रम निषेध दिवस कब मनाया जाता है?', 'हर साल 12 जून को।'],
        ['बाल श्रम की शिकायत कहाँ करें?', 'चाइल्डलाइन 1098 पर फ़ोन करें, या नज़दीकी पुलिस थाने और श्रम विभाग में बताएँ। आपातकाल में 112 पर फ़ोन करें।'],
      ],
    },
    en: {
      title: 'Essay on Child Labour — 10 Lines, Short and Long Essay | NextGrade',
      desc: 'Essay on child labour in English: 10 easy lines, a short and a long essay — what child labour is, causes, effects, the Constitution and laws (Article 24, RTE), 12 June, Childline 1098 and our duty.',
      h1: '🧒 Essay on Child Labour',
      lead: `At an age when children should hold books and toys, making them work for money is called child labour. It takes away their childhood, their education and their future. ${enFrame}`,
      lines: [
        'Making children below 14 work for money is child labour.',
        'Many children work in hotels, dhabas, factories, brick kilns and homes.',
        'Poverty and illiteracy are the main causes of child labour.',
        'Child labour keeps children away from school and play.',
        'Dangerous work harms their health.',
        'Article 24 of the Constitution forbids children in hazardous work.',
        'The Right to Education Act gives free schooling to children aged 6 to 14.',
        'World Day Against Child Labour is observed on 12 June every year.',
        'If you see child labour, call Childline 1098.',
        'Every child\'s first right is education and a happy childhood.',
      ],
      ...sec('en'),
      short: [
        'Child labour means making young children work for money. In our country many children wash dishes at dhabas, work in shops or pick rubbish instead of going to school. They lose their childhood.',
        'Every child has the right to study and play. The government has made child labour a crime and made education free up to the age of 14. We should never make a young child work, and if we see child labour we should report it on 1098.',
      ],
      long: [
        { h: 'Introduction', p: ['Children are the future of any country. If their childhood is safe and full of learning, the nation grows strong. Yet even today many children of school-going age work at tea stalls, dhabas, factories, farms and in other people\'s homes. Work done for money at a young age that harms a child\'s education, health and growth is called child labour.'] },
        { h: 'Causes of child labour', p: ['Poverty is the biggest cause — many families feel the home will run only if the child earns. Illiterate parents, large families, debt and a lack of jobs also push children into work. Some employers hire children because they can be paid less and cannot protest. In many places people do not even see child labour as wrong; that is a lack of awareness.'] },
        { h: 'Effects of child labour', p: ['A working child drops out of school, so even as an adult they cannot get a good job, and the cycle of poverty continues. Work in brick kilns, firecracker units and waste picking damages children\'s health, causing breathing, eye and skin diseases. Long hours, scolding and exploitation break their spirit. The country\'s future becomes weaker.'] },
        { h: 'The Constitution and the law', p: ['India\'s Constitution protects children. Under Article 24, no child below 14 may be employed in a factory, mine or any hazardous work. Under Article 21A and the Right to Education Act, 2009, every child aged 6 to 14 has the right to free and compulsory education. Under the Child and Adolescent Labour (Prohibition and Regulation) Act (1986, amended 2016), employing a child below 14 is a crime (except light help to the family after school), and adolescents aged 14 to 18 cannot be employed in hazardous work.'] },
        { h: 'Efforts against child labour', p: ['The government brings children to school with free books, uniforms and mid-day meals. Anyone can report a child in need on Childline 1098. Kailash Satyarthi rescued thousands of children from child labour through Bachpan Bachao Andolan and won the Nobel Peace Prize in 2014. World Day Against Child Labour is observed every year on 12 June.'] },
        { h: 'Our duty', p: ['We should never employ a child at home, in a shop or in an office. If we see a child working at a dhaba or shop, we should call 1098. We can help poor children by giving them books or teaching them. We should avoid buying from shops and companies that use child labour.'] },
        { h: 'Conclusion', p: ['Child labour is an evil that pushes a nation\'s future into darkness. Every child\'s hands should hold a book, not a tool. Only when the government, society and each of us work together will every child get their childhood back.'] },
      ],
      faq: [
        ['What is child labour?', 'Making children below 14 do work for money that harms their education, health and growth. Hazardous work is also banned for adolescents aged 14 to 18.'],
        ['When is World Day Against Child Labour?', 'On 12 June every year.'],
        ['Where can I report child labour?', 'Call Childline 1098, or tell the nearest police station or the labour department. In an emergency, call 112.'],
      ],
    },
    hinglish: {
      title: 'Bal Shram par Nibandh — 10 Lines, Chhota aur Lamba | NextGrade',
      desc: 'Bal shram (child labour) par nibandh: 10 aasaan lines, chhota aur lamba nibandh — bal shram kya hai, kaaran, dushparinaam, samvidhan aur kanoon (Anuchchhed 24, RTE), 12 June, Childline 1098.',
      h1: '🧒 Bal Shram par Nibandh',
      lead: `Jis umar mein bachchon ke haath mein kitaabein aur khilaune hone chahiye, us umar mein unse paise ke liye kaam karwana bal shram kehlaata hai. Ye bachchon se unka bachpan, unki padhai aur unka bhavishya chheen leta hai. ${hgFrame}`,
      lines: [
        '14 saal se kam umar ke bachchon se kaam karwana bal shram hai.',
        'Hotel, dhaabe, kaarkhaane, eent-bhatthe aur gharon mein kai bachche kaam karte dikhte hain.',
        'Gareebi aur ashiksha bal shram ke sabse bade kaaran hain.',
        'Bal shram se bachche padhai aur khel se door ho jaate hain.',
        'Khatarnaak kaam se unki sehat bigad jaati hai.',
        'Samvidhan ka Anuchchhed 24 bachchon ko khatarnaak kaam mein lagaane se rokta hai.',
        'Shiksha ka Adhikaar kanoon 6 se 14 saal ke bachchon ko muft padhai ka haq deta hai.',
        'Har saal 12 June ko Vishwa Bal Shram Nishedh Diwas manaya jaata hai.',
        'Bal shram dikhe to Childline 1098 par phone karna chahiye.',
        'Har bachche ka pehla haq padhai aur khushhaal bachpan hai.',
      ],
      ...sec('hinglish'),
      short: [
        'Bal shram ka matlab hai chhote bachchon se paise ke liye kaam karwana. Hamare desh mein kai bachche school jaane ke bajaay dhaabon par bartan dhote hain, dukaanon par kaam karte hain ya kooda beente hain. Isse unka bachpan kho jaata hai.',
        'Har bachche ko padhne aur khelne ka haq hai. Sarkar ne bal shram ko apradh banaya hai aur 14 saal tak muft padhai ka kanoon banaya hai. Humein kabhi kisi chhote bachche se kaam nahi karwana chahiye, aur bal shram dikhe to 1098 par batana chahiye.',
      ],
      long: [
        { h: 'Prastavana', p: ['Bachche kisi bhi desh ka bhavishya hote hain. Agar unka bachpan surakshit aur padhai se bhara ho, to desh mazboot banta hai. Lekin aaj bhi bahut-se bachche school jaane ki umar mein chai ki dukaanon, dhaabon, kaarkhaanon, kheton aur doosron ke gharon mein kaam karte hain. Chhoti umar mein paise ke liye karwaaya gaya aisa kaam, jo bachche ki padhai, sehat aur vikas ko nuksaan pahunchaaye, bal shram kehlaata hai.'] },
        { h: 'Bal shram ke kaaran', p: ['Sabse bada kaaran gareebi hai — kai parivaar sochte hain ki bachcha kamayega to ghar chalega. Maata-pita ki ashiksha, bada parivaar, karz aur rozgaar ki kami bhi bachchon ko kaam par dhakelti hai. Kuchh maalik bachchon ko isliye kaam par rakhte hain, kyunki unhe kam paise dene padte hain aur bachche virodh nahi kar paate.'] },
        { h: 'Bal shram ke dushparinaam', p: ['Kaam karne wala bachcha school chhod deta hai, isliye bada hokar bhi use achchhi naukri nahi milti aur gareebi ka chakra chalta rehta hai. Eent-bhatthon, pataakha kaarkhaanon aur kachre jaise kaam bachchon ki sehat bigaad dete hain. Lambe ghante, daant-maar aur shoshan se bachchon ka mann toot jaata hai.'] },
        { h: 'Samvidhan aur kanoon', p: ['Bharat ka samvidhan bachchon ki raksha karta hai. Anuchchhed 24 ke anusaar 14 saal se kam umar ke bachche ko kaarkhaane, khadaan ya kisi khatarnaak kaam mein nahi lagaaya ja sakta. Anuchchhed 21A aur Shiksha ka Adhikaar Adhiniyam 2009 ke tahat 6 se 14 saal ke har bachche ko muft aur anivaarya shiksha ka haq hai. Baal aur Kishor Shram (Pratishedh aur Viniyaman) Adhiniyam (1986, sanshodhan 2016) ke anusaar 14 saal se kam umar ke bachche se kaam karwana apradh hai (school ke baad parivaar ki madad jaise halke kaam ko chhodkar), aur 14 se 18 saal ke kishoron ko khatarnaak kaam mein nahi lagaaya ja sakta.'] },
        { h: 'Bal shram ke khilaaf prayaas', p: ['Sarkar schoolon mein muft kitaabein, vardi aur mid-day meal dekar bachchon ko school se jodti hai. Childline 1098 par koi bhi vyakti zaroorat-mand bachche ke baare mein bata sakta hai. Kailash Satyarthi ne "Bachpan Bachao Andolan" ke zariye hazaaron bachchon ko bal shram se chhudaaya aur 2014 mein Nobel Shanti Puraskar paaya. Har saal 12 June ko Vishwa Bal Shram Nishedh Diwas manaya jaata hai.'] },
        { h: 'Hamari zimmedari', p: ['Humein apne ghar, dukaan ya daftar mein kabhi kisi bachche se kaam nahi karwana chahiye. Agar koi bachcha dhaabe ya dukaan par kaam karta dikhe, to 1098 par batayein. Gareeb bachchon ko kitaabein dekar ya unhe padhaakar hum madad kar sakte hain.'] },
        { h: 'Upsanhar', p: ['Bal shram ek aisi buraai hai jo desh ke bhavishya ko andhere mein dhakelti hai. Har bachche ke haath mein auzaar nahi, kitaab honi chahiye. Jab sarkar, samaaj aur hum sab milkar koshish karenge, tabhi har bachche ko uska bachpan wapas milega.'] },
      ],
      faq: [
        ['Bal shram kya hai?', '14 saal se kam umar ke bachchon se paise ke liye aisa kaam karwana jo unki padhai, sehat aur vikas ko nuksaan pahunchaaye. 14 se 18 saal ke kishoron se khatarnaak kaam karwana bhi mana hai.'],
        ['Vishwa Bal Shram Nishedh Diwas kab manaya jaata hai?', 'Har saal 12 June ko.'],
        ['Bal shram ki shikayat kahan karein?', 'Childline 1098 par phone karein, ya nazdeeki police thane aur shram vibhaag mein batayein. Emergency mein 112 par phone karein.'],
      ],
    },
    bn: {
      title: 'শিশুশ্রম রচনা — ১০ লাইন, ছোট ও বড় রচনা | NextGrade',
      desc: 'শিশুশ্রম নিয়ে বাংলা রচনা: ১০টি সহজ লাইন, ছোট আর বড় রচনা — শিশুশ্রম কী, কারণ, কুফল, সংবিধান ও আইন (অনুচ্ছেদ ২৪, শিক্ষার অধিকার), ১২ জুন, চাইল্ডলাইন ১০৯৮ আর আমাদের দায়িত্ব।',
      h1: '🧒 শিশুশ্রম রচনা',
      lead: `যে বয়সে শিশুদের হাতে বই আর খেলনা থাকার কথা, সেই বয়সে টাকার জন্য তাদের কাজ করানোকে শিশুশ্রম বলে। এটি শিশুর শৈশব, পড়াশোনা আর ভবিষ্যৎ কেড়ে নেয়। ${bnFrame}`,
      lines: [
        '১৪ বছরের কম বয়সী শিশুদের দিয়ে কাজ করানো শিশুশ্রম।',
        'হোটেল, ধাবা, কারখানা, ইটভাটা আর বাড়িতে অনেক শিশু কাজ করে।',
        'দারিদ্র্য আর অশিক্ষা শিশুশ্রমের প্রধান কারণ।',
        'শিশুশ্রম শিশুদের পড়া আর খেলা থেকে দূরে সরিয়ে দেয়।',
        'বিপজ্জনক কাজে তাদের স্বাস্থ্য নষ্ট হয়।',
        'সংবিধানের ২৪ নম্বর অনুচ্ছেদ শিশুদের বিপজ্জনক কাজে লাগানো নিষেধ করে।',
        'শিক্ষার অধিকার আইন ৬ থেকে ১৪ বছরের শিশুদের বিনামূল্যে পড়ার অধিকার দেয়।',
        'প্রতি বছর ১২ জুন বিশ্ব শিশুশ্রম বিরোধী দিবস পালিত হয়।',
        'শিশুশ্রম দেখলে চাইল্ডলাইন ১০৯৮-এ ফোন করো।',
        'প্রতিটি শিশুর প্রথম অধিকার পড়াশোনা আর আনন্দের শৈশব।',
      ],
      ...sec('bn'),
      short: [
        'শিশুশ্রম মানে ছোট শিশুদের দিয়ে টাকার জন্য কাজ করানো। আমাদের দেশে অনেক শিশু স্কুলে না গিয়ে ধাবায় বাসন মাজে, দোকানে কাজ করে বা আবর্জনা কুড়োয়। তাদের শৈশব হারিয়ে যায়।',
        'প্রতিটি শিশুর পড়ার আর খেলার অধিকার আছে। সরকার শিশুশ্রমকে অপরাধ করেছে আর ১৪ বছর পর্যন্ত বিনামূল্যে পড়াশোনার আইন করেছে। আমরা কখনো কোনো ছোট শিশুকে দিয়ে কাজ করাব না, আর শিশুশ্রম দেখলে ১০৯৮-এ জানাব।',
      ],
      long: [
        { h: 'ভূমিকা', p: ['শিশুরাই দেশের ভবিষ্যৎ। তাদের শৈশব নিরাপদ আর শিক্ষায় ভরা হলে দেশ শক্তিশালী হয়। তবু আজও বহু শিশু স্কুলে যাওয়ার বয়সে চায়ের দোকান, ধাবা, কারখানা, খেত আর অন্যের বাড়িতে কাজ করে। অল্প বয়সে টাকার জন্য করানো এমন কাজ, যা শিশুর পড়াশোনা, স্বাস্থ্য আর বিকাশের ক্ষতি করে, তাকেই শিশুশ্রম বলে।'] },
        { h: 'শিশুশ্রমের কারণ', p: ['সবচেয়ে বড় কারণ দারিদ্র্য — অনেক পরিবার ভাবে শিশু রোজগার করলে সংসার চলবে। বাবা-মায়ের অশিক্ষা, বড় পরিবার, ঋণ আর কাজের অভাবও শিশুদের কাজে ঠেলে দেয়। কিছু মালিক শিশুদের কাজে রাখেন কারণ তাদের কম মজুরি দিতে হয় আর তারা প্রতিবাদ করতে পারে না।'] },
        { h: 'শিশুশ্রমের কুফল', p: ['কাজ করা শিশু স্কুল ছেড়ে দেয়, তাই বড় হয়েও ভালো কাজ পায় না, দারিদ্র্যের চক্র চলতেই থাকে। ইটভাটা, বাজির কারখানা আর আবর্জনার কাজ শিশুর স্বাস্থ্য নষ্ট করে — শ্বাসকষ্ট, চোখ আর চামড়ার অসুখ হয়। দীর্ঘ সময় কাজ, বকাঝকা আর শোষণে শিশুর মন ভেঙে যায়।'] },
        { h: 'সংবিধান আর আইন', p: ['ভারতের সংবিধান শিশুদের রক্ষা করে। অনুচ্ছেদ ২৪ অনুযায়ী ১৪ বছরের কম বয়সী শিশুকে কারখানা, খনি বা কোনো বিপজ্জনক কাজে লাগানো যায় না। অনুচ্ছেদ ২১ক আর শিক্ষার অধিকার আইন ২০০৯ অনুযায়ী ৬ থেকে ১৪ বছরের প্রতিটি শিশুর বিনামূল্যে ও বাধ্যতামূলক শিক্ষার অধিকার আছে। শিশু ও কিশোর শ্রম (নিষেধ ও নিয়ন্ত্রণ) আইন (১৯৮৬, সংশোধন ২০১৬) অনুযায়ী ১৪ বছরের কম বয়সী শিশুকে দিয়ে কাজ করানো অপরাধ (স্কুলের পরে পরিবারকে হালকা সাহায্য ছাড়া), আর ১৪ থেকে ১৮ বছরের কিশোরদের বিপজ্জনক কাজে লাগানো যায় না।'] },
        { h: 'শিশুশ্রমের বিরুদ্ধে উদ্যোগ', p: ['সরকার বিনামূল্যে বই, পোশাক আর মিড-ডে মিল দিয়ে শিশুদের স্কুলে আনে। চাইল্ডলাইন ১০৯৮-এ যে কেউ বিপদে পড়া শিশুর কথা জানাতে পারেন। কৈলাস সত্যার্থী "বচপন বাঁচাও আন্দোলন"-এর মাধ্যমে হাজার হাজার শিশুকে শিশুশ্রম থেকে মুক্ত করেছেন আর ২০১৪ সালে নোবেল শান্তি পুরস্কার পেয়েছেন। প্রতি বছর ১২ জুন বিশ্ব শিশুশ্রম বিরোধী দিবস পালিত হয়।'] },
        { h: 'আমাদের দায়িত্ব', p: ['বাড়ি, দোকান বা অফিসে কখনো কোনো শিশুকে দিয়ে কাজ করাব না। ধাবা বা দোকানে কোনো শিশুকে কাজ করতে দেখলে ১০৯৮-এ জানাব। গরিব শিশুদের বই দিয়ে বা পড়িয়ে আমরা সাহায্য করতে পারি।'] },
        { h: 'উপসংহার', p: ['শিশুশ্রম এমন এক অসুখ যা দেশের ভবিষ্যৎকে অন্ধকারে ঠেলে দেয়। প্রতিটি শিশুর হাতে যন্ত্র নয়, বই থাকা উচিত। সরকার, সমাজ আর আমরা সবাই মিলে চেষ্টা করলে তবেই প্রতিটি শিশু তার শৈশব ফিরে পাবে।'] },
      ],
      faq: [
        ['শিশুশ্রম কী?', '১৪ বছরের কম বয়সী শিশুদের দিয়ে টাকার জন্য এমন কাজ করানো যা তাদের পড়াশোনা, স্বাস্থ্য আর বিকাশের ক্ষতি করে। ১৪ থেকে ১৮ বছরের কিশোরদের দিয়ে বিপজ্জনক কাজ করানোও নিষেধ।'],
        ['বিশ্ব শিশুশ্রম বিরোধী দিবস কবে?', 'প্রতি বছর ১২ জুন।'],
        ['শিশুশ্রমের অভিযোগ কোথায় করব?', 'চাইল্ডলাইন ১০৯৮-এ ফোন করো, বা নিকটবর্তী থানা ও শ্রম দফতরে জানাও। জরুরি অবস্থায় ১১২-তে ফোন করো।'],
      ],
    },
  },
];
