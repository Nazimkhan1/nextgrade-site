/**
 * Essays batch 8, part 1 (11 Dec 2026): Varsha Ritu, Bhrashtachar, Dahej Pratha, Bal Shram. Own writing, 4 languages.
 * Picked from the 10 Dec plan (full Google autocomplete demand, exam season Dec–Feb).
 * Facts checked:
 * - Monsoon: the south-west monsoon usually reaches Kerala around 1 June and covers India by mid-July; most of India's
 *   yearly rain falls June–September (IMD). Kharif crops (rice, maize, cotton, soybean) are sown with it.
 * - Corruption: Prevention of Corruption Act 1988 (amended 2018: giving a bribe is also an offence); RTI Act 2005;
 *   Lokpal and Lokayuktas Act 2013; Central Vigilance Commission; Vigilance Awareness Week = the week with 31 Oct
 *   (Sardar Patel's birthday); International Anti-Corruption Day 9 Dec (UN).
 * - Dowry: Dowry Prohibition Act 1961 (giving, taking or asking for dowry is an offence); dowry death and cruelty are
 *   crimes under the Bharatiya Nyaya Sanhita 2023 (in force 1 Jul 2024; earlier IPC 304B / 498A). Women helpline 181,
 *   emergency 112.
 * - Child labour: Article 24 bans children under 14 in factories, mines and hazardous work; Article 21A free education
 *   6–14 (RTE Act 2009); Child and Adolescent Labour (Prohibition and Regulation) Act (1986, amended 2016): no work
 *   under 14 (except helping family after school, non-hazardous), no hazardous work 14–18. World Day Against Child
 *   Labour 12 June. Childline 1098. Kailash Satyarthi: Nobel Peace Prize 2014.
 */
const hiFrame = 'नीचे छोटे बच्चों के लिए 10 लाइनें और छोटा निबंध है, और बड़ी कक्षाओं के लिए शीर्षकों के साथ लंबा निबंध।';
const enFrame = 'Below are 10 lines and a short essay for young children, and a long essay with headings for higher classes.';
const hgFrame = 'Neeche chhote bachchon ke liye 10 lines aur chhota nibandh hai, aur badi kakshaon ke liye headings ke saath lamba nibandh.';
const bnFrame = 'নিচে ছোটদের জন্য ১০টি লাইন আর ছোট রচনা, আর বড় ক্লাসের জন্য শিরোনাম সহ বড় রচনা।';
const H = { hi: ['छोटा निबंध (कक्षा 1 से 4)', 'लंबा निबंध (कक्षा 5 से 10)'], en: ['Short essay (Classes 1 to 4)', 'Long essay (Classes 5 to 10)'], hinglish: ['Chhota nibandh (Class 1 se 4)', 'Lamba nibandh (Class 5 se 10)'], bn: ['ছোট রচনা (শ্রেণি ১ থেকে ৪)', 'বড় রচনা (শ্রেণি ৫ থেকে ১০)'] };
const sec = (l) => ({ shortH: H[l][0], longH: H[l][1] });

export const moreEssays8 = [
  // ---------------------------------------------------------------- Rainy season
  {
    slug: 'varsha-ritu', emoji: '🌧️',
    links: [['/nibandh/sardi-ka-mausam/', { hi: '❄️ सर्दी के मौसम पर निबंध', en: '❄️ Essay on winter season', hinglish: '❄️ Sardi ke mausam par nibandh', bn: '❄️ শীতকাল রচনা' }], ['/nibandh/jal/', { hi: '💧 जल ही जीवन है — निबंध', en: '💧 Essay on water', hinglish: '💧 Jal hi jeevan hai — nibandh', bn: '💧 জলই জীবন — রচনা' }]],
    hi: {
      title: 'वर्षा ऋतु पर निबंध — 10 लाइनें, छोटा और लंबा निबंध | NextGrade',
      desc: 'वर्षा ऋतु पर हिंदी निबंध: 10 आसान लाइनें, छोटा और लंबा निबंध — मानसून कब आता है, बरसात का महत्व, खेती, त्योहार, बरसात की परेशानियाँ और सावधानियाँ।',
      h1: '🌧️ वर्षा ऋतु पर निबंध',
      lead: `भीषण गर्मी के बाद जब पहली बारिश की बूँदें धरती पर गिरती हैं, तो मिट्टी की सोंधी ख़ुशबू हर किसी का मन ख़ुश कर देती है। वर्षा ऋतु को "ऋतुओं की रानी" भी कहा जाता है, क्योंकि यही खेतों, नदियों और जंगलों को नया जीवन देती है। ${hiFrame}`,
      lines: [
        'भारत में साल में छह ऋतुएँ होती हैं, जिनमें वर्षा ऋतु सबसे ज़रूरी है।',
        'वर्षा ऋतु आम तौर पर जून से सितंबर तक रहती है।',
        'दक्षिण-पश्चिम मानसून सबसे पहले जून की शुरुआत में केरल पहुँचता है।',
        'आसमान में काले बादल छा जाते हैं और ठंडी हवा चलती है।',
        'बारिश से गर्मी कम होती है और पेड़-पौधे हरे-भरे हो जाते हैं।',
        'किसान इसी मौसम में धान, मक्का और कपास जैसी फ़सलें बोते हैं।',
        'नदियाँ, तालाब और कुएँ पानी से भर जाते हैं।',
        'मोर नाचते हैं, मेंढक टर्राते हैं और इंद्रधनुष दिखाई देता है।',
        'ज़्यादा बारिश से बाढ़ और बीमारियों का ख़तरा भी बढ़ जाता है।',
        'वर्षा ऋतु हमें सिखाती है कि पानी अनमोल है और उसे बचाना चाहिए।',
      ],
      ...sec('hi'),
      short: [
        'वर्षा ऋतु मेरी सबसे प्यारी ऋतु है। जून में जब तेज़ धूप से सब परेशान होते हैं, तब आसमान में काले बादल आते हैं और झमाझम बारिश शुरू हो जाती है। पेड़ों के पत्ते धुलकर चमकने लगते हैं और चारों ओर हरियाली छा जाती है।',
        'बारिश में हम काग़ज़ की नाव बनाकर पानी में तैराते हैं। माँ गरम पकौड़े बनाती हैं। किसान बहुत ख़ुश होते हैं, क्योंकि बारिश से उनकी फ़सल अच्छी होती है। हमें बारिश में भीगकर बीमार नहीं होना चाहिए और घर के आसपास पानी जमा नहीं होने देना चाहिए, ताकि मच्छर न पनपें।',
      ],
      long: [
        { h: 'प्रस्तावना', p: ['भारत ऋतुओं का देश है। यहाँ गर्मी, वर्षा, शरद, हेमंत, शिशिर और वसंत — छह ऋतुएँ बारी-बारी से आती हैं। इनमें वर्षा ऋतु का स्थान सबसे ख़ास है, क्योंकि हमारे देश की खेती, पीने का पानी और बिजली बनाने वाले कई बाँध इसी बारिश पर टिके हैं। तपती गर्मी के बाद वर्षा ऋतु धरती की प्यास बुझाती है।'] },
        { h: 'मानसून कब और कैसे आता है', p: ['गर्मियों में ज़मीन समुद्र से ज़्यादा गरम हो जाती है। तब समुद्र की ओर से नमी भरी हवाएँ ज़मीन की ओर बहती हैं, जिन्हें मानसून कहते हैं। दक्षिण-पश्चिम मानसून आम तौर पर जून की शुरुआत में केरल के तट पर पहुँचता है और जुलाई के मध्य तक लगभग पूरे देश में फैल जाता है। देश में साल भर की ज़्यादातर बारिश जून से सितंबर के बीच होती है। भारत मौसम विज्ञान विभाग (IMD) हर साल मानसून का पूर्वानुमान जारी करता है।'] },
        { h: 'वर्षा ऋतु का महत्व', p: ['बारिश के बिना खेती की कल्पना भी नहीं की जा सकती। धान, मक्का, बाजरा, कपास और सोयाबीन जैसी ख़रीफ़ की फ़सलें इसी मौसम में बोई जाती हैं। नदियों, तालाबों और कुओं में पानी भरता है और ज़मीन के नीचे का जल-स्तर बढ़ता है। बाँधों में जमा पानी से पूरे साल सिंचाई होती है और बिजली बनती है। जंगल हरे-भरे होते हैं और पशु-पक्षियों को भरपूर भोजन मिलता है।'] },
        { h: 'प्रकृति और त्योहारों की रौनक', p: ['बरसात में प्रकृति का रूप सबसे सुंदर होता है। पहाड़ों पर झरने बहने लगते हैं, मोर पंख फैलाकर नाचते हैं और कभी-कभी आसमान में सात रंगों वाला इंद्रधनुष दिखता है। इसी मौसम में तीज, रक्षाबंधन और नाग पंचमी जैसे त्योहार आते हैं। गाँवों में झूले पड़ते हैं और लोकगीत — जैसे कजरी — गाए जाते हैं। कवियों ने भी वर्षा पर अनगिनत कविताएँ लिखी हैं।'] },
        { h: 'वर्षा ऋतु की परेशानियाँ', p: ['बारिश जितनी ज़रूरी है, उतनी ही ज़्यादा होने पर परेशानी भी बन जाती है। कई इलाक़ों में बाढ़ आ जाती है, सड़कें टूट जाती हैं और शहरों में जल-भराव हो जाता है। गड्ढों और कूलरों में जमा पानी में मच्छर पनपते हैं, जिनसे मलेरिया और डेंगू फैलता है। गंदा पानी पीने से पेट की बीमारियाँ होती हैं। बिजली कड़कने के समय पेड़ के नीचे खड़ा होना भी ख़तरनाक है।'] },
        { h: 'हमें क्या करना चाहिए', p: ['घर के आसपास पानी जमा न होने दें, पानी उबालकर या साफ़ करके पिएँ और बाहर का खुला खाना कम खाएँ। बारिश का पानी बहकर बर्बाद न हो, इसके लिए छत पर वर्षा जल संचयन (रेन वॉटर हार्वेस्टिंग) किया जा सकता है। ज़्यादा से ज़्यादा पेड़ लगाने से मिट्टी का कटाव रुकता है और बारिश का पानी ज़मीन में समाता है।'] },
        { h: 'उपसंहार', p: ['वर्षा ऋतु हमारे देश की जीवन-रेखा है। यह किसानों के चेहरे पर मुस्कान लाती है और पूरी प्रकृति को नया जीवन देती है। अगर हम सावधानी रखें और बारिश के पानी को सँजोकर रखें, तो यह ऋतु सबके लिए केवल ख़ुशियाँ ही लाएगी।'] },
      ],
      faq: [
        ['वर्षा ऋतु कब से कब तक रहती है?', 'भारत में वर्षा ऋतु आम तौर पर जून से सितंबर तक रहती है। मानसून जून की शुरुआत में केरल पहुँचता है और जुलाई के मध्य तक पूरे देश में फैल जाता है।'],
        ['वर्षा ऋतु पर निबंध में क्या-क्या लिखें?', 'प्रस्तावना, मानसून कब आता है, वर्षा का महत्व (खेती, पानी), प्रकृति और त्योहार, बरसात की परेशानियाँ, सावधानियाँ और उपसंहार।'],
        ['वर्षा ऋतु को ऋतुओं की रानी क्यों कहते हैं?', 'क्योंकि यही ऋतु खेतों, नदियों और जंगलों को जीवन देती है, और इसके बिना भारत की खेती और पीने के पानी की कल्पना नहीं की जा सकती।'],
      ],
    },
    en: {
      title: 'Essay on Rainy Season — 10 Lines, Short and Long Essay | NextGrade',
      desc: 'Essay on the rainy season in English: 10 easy lines, a short and a long essay — when the monsoon arrives, why rain matters for farming, festivals, problems of the rainy season and safety tips.',
      h1: '🌧️ Essay on Rainy Season',
      lead: `After the scorching summer, the first drops of rain bring the sweet smell of wet earth and lift everyone's mood. The rainy season is often called the "queen of seasons", because it gives new life to fields, rivers and forests. ${enFrame}`,
      lines: [
        'India has six seasons, and the rainy season is the most important of them.',
        'The rainy season usually lasts from June to September.',
        'The south-west monsoon first reaches Kerala in early June.',
        'Dark clouds cover the sky and cool winds start blowing.',
        'Rain brings relief from the heat and makes plants green again.',
        'Farmers sow crops like rice, maize and cotton in this season.',
        'Rivers, ponds and wells fill up with water.',
        'Peacocks dance, frogs croak and we sometimes see a rainbow.',
        'Too much rain can also cause floods and diseases.',
        'The rainy season teaches us that water is precious and must be saved.',
      ],
      ...sec('en'),
      short: [
        'The rainy season is my favourite season. In June, when everyone is tired of the burning sun, dark clouds gather in the sky and heavy rain begins. The leaves of the trees are washed clean and everything around us turns green.',
        'In the rain we make paper boats and float them in the water. My mother makes hot pakoras. Farmers are very happy, because good rain means a good harvest. We should not get drenched and fall ill, and we must not let water collect around our homes, so that mosquitoes cannot breed.',
      ],
      long: [
        { h: 'Introduction', p: ['India is a land of seasons. Summer, monsoon, autumn, pre-winter, winter and spring come one after another. Among them the rainy season is the most special, because our farming, our drinking water and many of the dams that make electricity depend on it. After the burning summer, the rains quench the thirst of the land.'] },
        { h: 'When and how the monsoon arrives', p: ['In summer the land becomes much hotter than the sea. Moist winds then blow from the sea towards the land; these winds are called the monsoon. The south-west monsoon usually reaches the coast of Kerala in early June and covers almost the whole country by the middle of July. Most of India\'s yearly rainfall comes between June and September. The India Meteorological Department (IMD) issues a monsoon forecast every year.'] },
        { h: 'Why the rainy season matters', p: ['Farming in India is hard to imagine without rain. Kharif crops such as rice, maize, millet, cotton and soybean are sown in this season. Rivers, ponds and wells fill up and the groundwater level rises. Water stored in dams is used for irrigation and to produce electricity all year round. Forests turn green, and animals and birds find plenty of food.'] },
        { h: 'Nature and festivals', p: ['Nature looks its most beautiful in the rains. Waterfalls flow down the hills, peacocks spread their feathers and dance, and sometimes a seven-coloured rainbow appears in the sky. Festivals like Teej, Raksha Bandhan and Nag Panchami fall in this season. Swings are hung in villages and folk songs such as kajri are sung. Poets in every Indian language have written about the rains.'] },
        { h: 'Problems of the rainy season', p: ['Rain is necessary, but too much of it causes trouble. Many areas are flooded, roads are damaged and city streets fill with water. Mosquitoes breed in water lying in potholes and coolers, spreading malaria and dengue. Dirty water causes stomach infections. Standing under a tree during lightning is also dangerous.'] },
        { h: 'What we should do', p: ['We should not let water collect around our homes, we should drink boiled or filtered water, and avoid uncovered food from outside. Rainwater harvesting on rooftops stops rainwater from running off and being wasted. Planting more trees stops soil erosion and helps rainwater soak into the ground.'] },
        { h: 'Conclusion', p: ['The rainy season is the lifeline of our country. It brings smiles to farmers\' faces and gives fresh life to nature. If we stay careful and save rainwater, this season will bring only happiness to everyone.'] },
      ],
      faq: [
        ['When is the rainy season in India?', 'The rainy season in India usually lasts from June to September. The monsoon reaches Kerala in early June and covers the whole country by mid-July.'],
        ['What should I write in an essay on the rainy season?', 'Introduction, when the monsoon arrives, why rain matters (farming, water), nature and festivals, problems of the rainy season, safety tips and a conclusion.'],
        ['Why is the rainy season called the queen of seasons?', 'Because it gives life to fields, rivers and forests, and India\'s farming and drinking water depend on it.'],
      ],
    },
    hinglish: {
      title: 'Varsha Ritu par Nibandh — 10 Lines, Chhota aur Lamba | NextGrade',
      desc: 'Varsha ritu (rainy season) par nibandh: 10 aasaan lines, chhota aur lamba nibandh — monsoon kab aata hai, baarish ka mahatva, kheti, tyohar, barsaat ki pareshaniyan aur saavdhaniyan.',
      h1: '🌧️ Varsha Ritu par Nibandh',
      lead: `Tez garmi ke baad jab pehli baarish ki boondein dharti par girti hain, to mitti ki sondhi khushboo har kisi ka mann khush kar deti hai. Varsha ritu ko "rituon ki rani" bhi kaha jaata hai, kyunki yahi kheton, nadiyon aur jangalon ko naya jeevan deti hai. ${hgFrame}`,
      lines: [
        'Bharat mein saal mein chhah rituein hoti hain, jinmein varsha ritu sabse zaroori hai.',
        'Varsha ritu aam taur par June se September tak rehti hai.',
        'Dakshin-paschim monsoon sabse pehle June ki shuruaat mein Kerala pahunchta hai.',
        'Aasmaan mein kaale baadal chha jaate hain aur thandi hawa chalti hai.',
        'Baarish se garmi kam hoti hai aur ped-paudhe hare-bhare ho jaate hain.',
        'Kisan isi mausam mein dhaan, makka aur kapaas jaisi faslein bote hain.',
        'Nadiyan, taalaab aur kuein paani se bhar jaate hain.',
        'Mor naachte hain, mendhak tarraate hain aur indradhanush dikhai deta hai.',
        'Zyada baarish se baadh aur beemariyon ka khatra bhi badh jaata hai.',
        'Varsha ritu sikhaati hai ki paani anmol hai aur use bachana chahiye.',
      ],
      ...sec('hinglish'),
      short: [
        'Varsha ritu meri sabse pyaari ritu hai. June mein jab tez dhoop se sab pareshaan hote hain, tab aasmaan mein kaale baadal aate hain aur jhamajham baarish shuru ho jaati hai. Pedon ke patte dhulkar chamakne lagte hain aur chaaron or hariyali chha jaati hai.',
        'Baarish mein hum kaagaz ki naav banakar paani mein tairaate hain. Maa garam pakode banati hain. Kisan bahut khush hote hain, kyunki baarish se unki fasal achchhi hoti hai. Humein baarish mein bheegkar beemar nahi hona chahiye aur ghar ke aaspaas paani jama nahi hone dena chahiye, taaki machchhar na panpein.',
      ],
      long: [
        { h: 'Prastavana', p: ['Bharat rituon ka desh hai. Yahan garmi, varsha, sharad, hemant, shishir aur vasant — chhah rituein baari-baari se aati hain. Inmein varsha ritu ka sthaan sabse khaas hai, kyunki hamare desh ki kheti, peene ka paani aur bijli banane wale kai baandh isi baarish par tike hain. Tapti garmi ke baad varsha ritu dharti ki pyaas bujhaati hai.'] },
        { h: 'Monsoon kab aur kaise aata hai', p: ['Garmiyon mein zameen samudra se zyada garam ho jaati hai. Tab samudra ki or se nami bhari hawayein zameen ki or behti hain, jinhe monsoon kehte hain. Dakshin-paschim monsoon aam taur par June ki shuruaat mein Kerala ke tat par pahunchta hai aur July ke madhya tak lagbhag poore desh mein phail jaata hai. Desh mein saal bhar ki zyadatar baarish June se September ke beech hoti hai. Bharat Mausam Vigyan Vibhag (IMD) har saal monsoon ka anumaan jaari karta hai.'] },
        { h: 'Varsha ritu ka mahatva', p: ['Baarish ke bina kheti ki kalpana bhi nahi ki ja sakti. Dhaan, makka, bajra, kapaas aur soyabean jaisi kharif ki faslein isi mausam mein boyi jaati hain. Nadiyon, taalaabon aur kuon mein paani bharta hai aur zameen ke neeche ka jal-star badhta hai. Baandhon mein jama paani se poore saal sinchai hoti hai aur bijli banti hai. Jangal hare-bhare hote hain aur pashu-pakshiyon ko bharpoor bhojan milta hai.'] },
        { h: 'Prakriti aur tyoharon ki raunak', p: ['Barsaat mein prakriti ka roop sabse sundar hota hai. Pahadon par jharne behne lagte hain, mor pankh phailaakar naachte hain aur kabhi-kabhi aasmaan mein saat rangon wala indradhanush dikhta hai. Isi mausam mein Teej, Raksha Bandhan aur Nag Panchami jaise tyohar aate hain. Gaon mein jhoole padte hain aur kajri jaise lokgeet gaaye jaate hain.'] },
        { h: 'Varsha ritu ki pareshaniyan', p: ['Baarish jitni zaroori hai, utni hi zyada hone par pareshaani bhi ban jaati hai. Kai ilaakon mein baadh aa jaati hai, sadakein toot jaati hain aur shehron mein jal-bharaav ho jaata hai. Gaddhon aur coolers mein jama paani mein machchhar panapte hain, jinse malaria aur dengue phailta hai. Ganda paani peene se pet ki beemariyan hoti hain. Bijli kadakte samay ped ke neeche khada hona bhi khatarnaak hai.'] },
        { h: 'Humein kya karna chahiye', p: ['Ghar ke aaspaas paani jama na hone dein, paani ubaalkar ya saaf karke piyein aur bahar ka khula khana kam khayein. Baarish ka paani behkar barbaad na ho, iske liye chhat par rain water harvesting ki ja sakti hai. Zyada se zyada ped lagaane se mitti ka kataav rukta hai aur baarish ka paani zameen mein samaata hai.'] },
        { h: 'Upsanhar', p: ['Varsha ritu hamare desh ki jeevan-rekha hai. Ye kisano ke chehre par muskaan laati hai aur poori prakriti ko naya jeevan deti hai. Agar hum saavdhaani rakhein aur baarish ke paani ko sanjokar rakhein, to ye ritu sabke liye sirf khushiyan hi layegi.'] },
      ],
      faq: [
        ['Varsha ritu kab se kab tak rehti hai?', 'Bharat mein varsha ritu aam taur par June se September tak rehti hai. Monsoon June ki shuruaat mein Kerala pahunchta hai aur July ke madhya tak poore desh mein phail jaata hai.'],
        ['Varsha ritu par nibandh mein kya-kya likhein?', 'Prastavana, monsoon kab aata hai, baarish ka mahatva (kheti, paani), prakriti aur tyohar, barsaat ki pareshaniyan, saavdhaniyan aur upsanhar.'],
        ['Varsha ritu ko rituon ki rani kyun kehte hain?', 'Kyunki yahi ritu kheton, nadiyon aur jangalon ko jeevan deti hai, aur iske bina Bharat ki kheti aur peene ke paani ki kalpana nahi ki ja sakti.'],
      ],
    },
    bn: {
      title: 'বর্ষাকাল রচনা — ১০ লাইন, ছোট ও বড় রচনা | NextGrade',
      desc: 'বর্ষাকাল নিয়ে বাংলা রচনা: ১০টি সহজ লাইন, ছোট আর বড় রচনা — বর্ষা কখন আসে, চাষে বৃষ্টির গুরুত্ব, উৎসব, বর্ষার সমস্যা আর সাবধানতা।',
      h1: '🌧️ বর্ষাকাল রচনা',
      lead: `প্রচণ্ড গরমের পর যখন প্রথম বৃষ্টির ফোঁটা মাটিতে পড়ে, ভেজা মাটির সোঁদা গন্ধে সবার মন ভালো হয়ে যায়। বর্ষাকে "ঋতুর রানি" বলা হয়, কারণ এই ঋতুই মাঠ, নদী আর বনকে নতুন জীবন দেয়। ${bnFrame}`,
      lines: [
        'বাংলায় বছরে ছয়টি ঋতু, তার মধ্যে বর্ষা সবচেয়ে দরকারি।',
        'আষাঢ় আর শ্রাবণ — এই দুই মাস বর্ষাকাল, মোটামুটি জুন থেকে সেপ্টেম্বর।',
        'দক্ষিণ-পশ্চিম মৌসুমি বায়ু জুনের শুরুতে প্রথম কেরলে পৌঁছায়।',
        'আকাশ কালো মেঘে ঢেকে যায় আর ঠান্ডা হাওয়া বয়।',
        'বৃষ্টিতে গরম কমে আর গাছপালা সবুজ হয়ে ওঠে।',
        'কৃষকেরা এই সময় ধান, ভুট্টা, পাটের মতো ফসল বোনেন।',
        'নদী, পুকুর আর কুয়ো জলে ভরে যায়।',
        'ময়ূর নাচে, ব্যাঙ ডাকে আর আকাশে রামধনু দেখা যায়।',
        'বেশি বৃষ্টিতে বন্যা আর রোগের ভয়ও বাড়ে।',
        'বর্ষা শেখায়, জল অমূল্য — তাকে বাঁচাতে হবে।',
      ],
      ...sec('bn'),
      short: [
        'বর্ষাকাল আমার সবচেয়ে প্রিয় ঋতু। জুনে যখন সবাই রোদের তাপে কাহিল, তখন আকাশে কালো মেঘ জমে আর ঝমঝম করে বৃষ্টি নামে। গাছের পাতা ধুয়ে ঝকঝকে হয়ে যায়, চারদিক সবুজে ভরে ওঠে।',
        'বৃষ্টিতে আমরা কাগজের নৌকা বানিয়ে জলে ভাসাই। মা গরম খিচুড়ি আর পকোড়া বানান। কৃষকেরা খুব খুশি হন, কারণ ভালো বৃষ্টি মানে ভালো ফসল। বৃষ্টিতে ভিজে অসুখ বাধানো উচিত নয়, আর বাড়ির চারপাশে জল জমতে দেওয়া চলবে না, যাতে মশা না জন্মায়।',
      ],
      long: [
        { h: 'ভূমিকা', p: ['ভারত ঋতুর দেশ। গ্রীষ্ম, বর্ষা, শরৎ, হেমন্ত, শীত আর বসন্ত — ছয়টি ঋতু পালা করে আসে। এর মধ্যে বর্ষার স্থান সবচেয়ে বিশেষ, কারণ আমাদের চাষবাস, খাওয়ার জল আর বিদ্যুৎ তৈরির অনেক বাঁধ এই বৃষ্টির উপরেই নির্ভর করে। তপ্ত গ্রীষ্মের পর বর্ষা মাটির তৃষ্ণা মেটায়।'] },
        { h: 'মৌসুমি বায়ু কখন আর কীভাবে আসে', p: ['গ্রীষ্মে স্থলভাগ সমুদ্রের চেয়ে অনেক বেশি গরম হয়। তখন সমুদ্র থেকে আর্দ্র বাতাস স্থলের দিকে বয় — একেই মৌসুমি বায়ু বা মনসুন বলে। দক্ষিণ-পশ্চিম মৌসুমি বায়ু সাধারণত জুনের শুরুতে কেরলের উপকূলে পৌঁছায় আর জুলাইয়ের মাঝামাঝি প্রায় গোটা দেশে ছড়িয়ে পড়ে। দেশের বছরের বেশির ভাগ বৃষ্টি হয় জুন থেকে সেপ্টেম্বরের মধ্যে। ভারতীয় আবহাওয়া দফতর (IMD) প্রতি বছর বর্ষার পূর্বাভাস দেয়।'] },
        { h: 'বর্ষার গুরুত্ব', p: ['বৃষ্টি ছাড়া চাষের কথা ভাবাই যায় না। আমন ধান, ভুট্টা, পাট, তুলো আর সয়াবিনের মতো খরিফ ফসল এই সময় বোনা হয়। নদী, পুকুর আর কুয়ো জলে ভরে, মাটির নিচের জলস্তর বাড়ে। বাঁধে জমানো জলে সারা বছর সেচ হয় আর বিদ্যুৎ তৈরি হয়। বন সবুজ হয়, পশুপাখি প্রচুর খাবার পায়।'] },
        { h: 'প্রকৃতি আর উৎসবের রং', p: ['বর্ষায় প্রকৃতি সবচেয়ে সুন্দর। পাহাড় থেকে ঝরনা নামে, ময়ূর পেখম মেলে নাচে, কখনো আকাশে সাত রঙের রামধনু ওঠে। এই সময়েই রাখিবন্ধন আর মনসা পুজোর মতো উৎসব আসে। রবীন্দ্রনাথ ঠাকুর বর্ষা নিয়ে অসংখ্য গান লিখেছেন — "আষাঢ়" আর "শ্রাবণ" বাংলা গান ও কবিতার প্রিয় বিষয়।'] },
        { h: 'বর্ষার সমস্যা', p: ['বৃষ্টি যতটা দরকারি, বেশি হলে ততটাই বিপদ। অনেক জায়গায় বন্যা হয়, রাস্তা ভেঙে যায়, শহরে জল জমে। খানাখন্দ আর কুলারে জমা জলে মশা জন্মায়, ম্যালেরিয়া আর ডেঙ্গি ছড়ায়। নোংরা জল খেলে পেটের অসুখ হয়। বাজ পড়ার সময় গাছের নিচে দাঁড়ানোও বিপজ্জনক।'] },
        { h: 'আমাদের কী করা উচিত', p: ['বাড়ির চারপাশে জল জমতে দেব না, জল ফুটিয়ে বা পরিশুদ্ধ করে খাব আর বাইরের খোলা খাবার কম খাব। ছাদে বৃষ্টির জল ধরে রাখলে (রেন ওয়াটার হারভেস্টিং) সেই জল নষ্ট হয় না। বেশি গাছ লাগালে মাটির ক্ষয় কমে আর বৃষ্টির জল মাটিতে ঢোকে।'] },
        { h: 'উপসংহার', p: ['বর্ষা আমাদের দেশের জীবনরেখা। এটি কৃষকের মুখে হাসি আনে আর গোটা প্রকৃতিকে নতুন প্রাণ দেয়। আমরা সাবধান থাকলে আর বৃষ্টির জল বাঁচালে এই ঋতু সবার জন্য শুধু আনন্দই আনবে।'] },
      ],
      faq: [
        ['বর্ষাকাল কোন মাসে?', 'বাংলা মতে আষাঢ় আর শ্রাবণ মাস বর্ষাকাল — মোটামুটি জুন থেকে সেপ্টেম্বর। মৌসুমি বায়ু জুনের শুরুতে কেরলে পৌঁছায়।'],
        ['বর্ষাকাল রচনায় কী কী লিখব?', 'ভূমিকা, মৌসুমি বায়ু কখন আসে, বর্ষার গুরুত্ব (চাষ, জল), প্রকৃতি আর উৎসব, বর্ষার সমস্যা, সাবধানতা আর উপসংহার।'],
        ['বর্ষাকে ঋতুর রানি বলা হয় কেন?', 'কারণ এই ঋতুই মাঠ, নদী আর বনকে প্রাণ দেয়, আর ভারতের চাষ আর খাওয়ার জল এর উপরেই নির্ভর করে।'],
      ],
    },
  },

  // ---------------------------------------------------------------- Corruption
  {
    slug: 'bhrashtachar', emoji: '⚖️',
    links: [['/nibandh/digital-india/', { hi: '📱 डिजिटल इंडिया पर निबंध', en: '📱 Essay on Digital India', hinglish: '📱 Digital India par nibandh', bn: '📱 ডিজিটাল ইন্ডিয়া রচনা' }], ['/nibandh/matdan/', { hi: '🗳️ मतदान पर निबंध', en: '🗳️ Essay on voting', hinglish: '🗳️ Matdan par nibandh', bn: '🗳️ ভোটদান রচনা' }]],
    hi: {
      title: 'भ्रष्टाचार पर निबंध — 10 लाइनें, छोटा और लंबा निबंध | NextGrade',
      desc: 'भ्रष्टाचार पर हिंदी निबंध: 10 आसान लाइनें, छोटा और लंबा निबंध — भ्रष्टाचार क्या है, कारण, नुक़सान, कानून (RTI, लोकपाल), डिजिटल सेवाएँ और भ्रष्टाचार रोकने में हमारी भूमिका।',
      h1: '⚖️ भ्रष्टाचार पर निबंध',
      lead: `जब कोई व्यक्ति अपने पद या ताक़त का इस्तेमाल अपने निजी फ़ायदे के लिए करता है, तो उसे भ्रष्टाचार कहते हैं। यह दीमक की तरह देश को अंदर से खोखला करता है। ${hiFrame}`,
      lines: [
        'भ्रष्टाचार का अर्थ है "भ्रष्ट आचरण", यानी ग़लत और बेईमान व्यवहार।',
        'रिश्वत लेना और देना भ्रष्टाचार का सबसे आम रूप है।',
        'काम के बदले पैसे माँगना, टैक्स चोरी और मिलावट भी भ्रष्टाचार हैं।',
        'भ्रष्टाचार से गरीबों का हक़ छिन जाता है।',
        'इससे सड़कें, पुल और स्कूल ख़राब गुणवत्ता के बनते हैं।',
        'भारत में भ्रष्टाचार निवारण अधिनियम 1988 के तहत रिश्वत अपराध है।',
        'सूचना का अधिकार (RTI) कानून 2005 से आम आदमी सरकार से जानकारी माँग सकता है।',
        'ऑनलाइन सेवाओं और सीधे बैंक खाते में पैसा भेजने से बिचौलिए कम हुए हैं।',
        'हर साल 9 दिसंबर को अंतरराष्ट्रीय भ्रष्टाचार विरोधी दिवस मनाया जाता है।',
        'ईमानदारी की शुरुआत हमें ख़ुद से और अपने घर से करनी चाहिए।',
      ],
      ...sec('hi'),
      short: [
        'भ्रष्टाचार एक बड़ी बुराई है। जब कोई अधिकारी किसी का काम करने के लिए रिश्वत माँगता है, या कोई दुकानदार सामान में मिलावट करता है, तो वह भ्रष्टाचार करता है। इससे ईमानदार लोगों को नुक़सान होता है और गरीबों तक उनकी मदद नहीं पहुँचती।',
        'भ्रष्टाचार ख़त्म करने के लिए सबको ईमानदार बनना होगा। हमें न रिश्वत लेनी चाहिए, न देनी चाहिए। अगर हम छोटी उम्र से ही सच बोलना और नियम मानना सीखें, तो बड़े होकर एक ईमानदार भारत बना सकते हैं।',
      ],
      long: [
        { h: 'प्रस्तावना', p: ['भ्रष्टाचार दो शब्दों से बना है — "भ्रष्ट" यानी बिगड़ा हुआ और "आचार" यानी व्यवहार। जब कोई व्यक्ति अपनी ज़िम्मेदारी को ईमानदारी से निभाने के बजाय उसे अपने फ़ायदे के लिए इस्तेमाल करता है, तो वह भ्रष्टाचार करता है। यह केवल सरकारी दफ़्तरों तक सीमित नहीं है — व्यापार, खेल, शिक्षा और रोज़मर्रा के जीवन में भी इसके कई रूप दिखते हैं।'] },
        { h: 'भ्रष्टाचार के रूप', p: ['रिश्वत, घूस और "सुविधा शुल्क" इसके सबसे जाने-पहचाने रूप हैं। इसके अलावा सरकारी पैसे का ग़बन, टेंडर में धाँधली, टैक्स की चोरी, खाने-पीने की चीज़ों में मिलावट, परीक्षा में नकल और पेपर लीक, नौकरी में भाई-भतीजावाद और काला धन — ये सब भ्रष्टाचार ही हैं। छोटी-सी लाइन तोड़कर आगे निकलने के लिए किसी को पैसे देना भी इसी की शुरुआत है।'] },
        { h: 'भ्रष्टाचार के कारण', p: ['लालच और जल्दी अमीर बनने की चाह इसका सबसे बड़ा कारण है। कई जगह नियम जटिल होते हैं और काम में देरी होती है, इसलिए लोग "जल्दी काम करवाने" के लिए पैसे देने लगते हैं। कमज़ोर निगरानी, सज़ा में देरी और लोगों में जागरूकता की कमी भी भ्रष्टाचार को बढ़ाती है। जब समाज बेईमानी से कमाए पैसे को भी इज़्ज़त देता है, तो यह बुराई और फैलती है।'] },
        { h: 'भ्रष्टाचार के नुक़सान', p: ['भ्रष्टाचार से सबसे ज़्यादा नुक़सान गरीब और आम आदमी का होता है। राशन, पेंशन और छात्रवृत्ति जैसी योजनाओं का पैसा सही व्यक्ति तक नहीं पहुँचता। घटिया सड़कें और पुल हादसों का कारण बनते हैं। योग्य लोगों को उनका हक़ नहीं मिलता, जिससे युवाओं का भरोसा टूटता है। देश में निवेश कम होता है और विकास की रफ़्तार धीमी पड़ जाती है।'] },
        { h: 'भ्रष्टाचार रोकने के उपाय', p: ['भारत में भ्रष्टाचार निवारण अधिनियम 1988 के तहत रिश्वत लेना अपराध है, और 2018 के संशोधन के बाद रिश्वत देना भी अपराध है। सूचना का अधिकार अधिनियम 2005 से कोई भी नागरिक सरकारी कामकाज की जानकारी माँग सकता है। लोकपाल और लोकायुक्त अधिनियम 2013 से बड़े पदों पर बैठे लोगों की शिकायत की जा सकती है, और केंद्रीय सतर्कता आयोग (CVC) सरकारी विभागों पर नज़र रखता है। ऑनलाइन आवेदन, डिजिटल भुगतान और सरकारी मदद सीधे बैंक खाते में भेजने (DBT) से बिचौलियों की भूमिका काफ़ी घटी है।'] },
        { h: 'हमारी भूमिका', p: ['कानून तभी असरदार होते हैं जब नागरिक जागरूक हों। हमें किसी भी काम के लिए रिश्वत नहीं देनी चाहिए और पक्की रसीद माँगनी चाहिए। काम ऑनलाइन पोर्टल से करें, और गड़बड़ी दिखे तो संबंधित विभाग की शिकायत वेबसाइट पर शिकायत करें। विद्यार्थी नकल न करके और सच बोलकर ईमानदारी की शुरुआत कर सकते हैं। हर साल 31 अक्टूबर वाले हफ़्ते में सतर्कता जागरूकता सप्ताह और 9 दिसंबर को अंतरराष्ट्रीय भ्रष्टाचार विरोधी दिवस मनाया जाता है।'] },
        { h: 'उपसंहार', p: ['भ्रष्टाचार एक दिन में पैदा नहीं हुआ, और एक दिन में ख़त्म भी नहीं होगा। लेकिन अगर हर व्यक्ति ठान ले कि वह न रिश्वत लेगा और न देगा, तो यह बुराई धीरे-धीरे मिट सकती है। ईमानदार नागरिक ही एक मज़बूत और विकसित भारत की नींव हैं।'] },
      ],
      faq: [
        ['भ्रष्टाचार क्या है?', 'अपने पद, अधिकार या ताक़त का इस्तेमाल निजी फ़ायदे के लिए करना भ्रष्टाचार है — जैसे रिश्वत, ग़बन, मिलावट और टैक्स चोरी।'],
        ['भ्रष्टाचार के ख़िलाफ़ भारत में कौन-से कानून हैं?', 'भ्रष्टाचार निवारण अधिनियम 1988, सूचना का अधिकार अधिनियम 2005 और लोकपाल और लोकायुक्त अधिनियम 2013 मुख्य कानून हैं।'],
        ['अंतरराष्ट्रीय भ्रष्टाचार विरोधी दिवस कब है?', 'हर साल 9 दिसंबर को। भारत में 31 अक्टूबर (सरदार पटेल जयंती) वाले हफ़्ते में सतर्कता जागरूकता सप्ताह भी मनाया जाता है।'],
      ],
    },
    en: {
      title: 'Essay on Corruption — 10 Lines, Short and Long Essay | NextGrade',
      desc: 'Essay on corruption in English: 10 easy lines, a short and a long essay — what corruption is, its forms, causes, effects, Indian laws (RTI, Lokpal), digital services and our role in fighting it.',
      h1: '⚖️ Essay on Corruption',
      lead: `When a person uses their position or power for private gain, it is called corruption. Like termites, it hollows a country out from inside. ${enFrame}`,
      lines: [
        'Corruption means dishonest or illegal behaviour by people in power.',
        'Giving and taking bribes is the most common form of corruption.',
        'Asking for money to do a job, tax evasion and adulteration are also corruption.',
        'Corruption takes away the rights of the poor.',
        'It leads to poor-quality roads, bridges and schools.',
        'In India, bribery is a crime under the Prevention of Corruption Act, 1988.',
        'The Right to Information (RTI) Act, 2005 lets citizens ask the government for information.',
        'Online services and direct bank transfers have reduced the role of middlemen.',
        'International Anti-Corruption Day is observed on 9 December every year.',
        'Honesty must begin with ourselves and our own homes.',
      ],
      ...sec('en'),
      short: [
        'Corruption is a great evil. When an officer asks for a bribe to do someone\'s work, or a shopkeeper adds cheap things to food, that is corruption. Honest people suffer because of it, and help meant for the poor never reaches them.',
        'To end corruption, all of us must be honest. We should neither take nor give a bribe. If we learn to speak the truth and follow rules from a young age, we can build an honest India when we grow up.',
      ],
      long: [
        { h: 'Introduction', p: ['Corruption is the misuse of a position of trust for personal benefit. Instead of doing their duty honestly, a corrupt person uses it to make money or gain favours. It is not limited to government offices — it can be found in business, sports, education and everyday life.'] },
        { h: 'Forms of corruption', p: ['Bribery is the best-known form. Others include embezzlement of public money, rigging of tenders, tax evasion, adulteration of food, cheating and paper leaks in exams, nepotism in jobs and black money. Even paying someone to jump a queue is where corruption begins.'] },
        { h: 'Causes of corruption', p: ['Greed and the desire to get rich quickly are the main causes. Where rules are complicated and work is delayed, people start paying to "get things done fast". Weak monitoring, slow punishment and a lack of awareness also feed corruption. When society respects money no matter how it was earned, the evil spreads further.'] },
        { h: 'Effects of corruption', p: ['The poor and ordinary citizens suffer the most. Money for ration, pensions and scholarships does not reach the right people. Poorly built roads and bridges cause accidents. Deserving people lose what is rightfully theirs, and young people lose faith in the system. Investment falls and the country\'s development slows down.'] },
        { h: 'Steps against corruption', p: ['In India, taking a bribe is a crime under the Prevention of Corruption Act, 1988, and since the 2018 amendment giving a bribe is also a crime. The Right to Information Act, 2005 lets any citizen ask for information about government work. Under the Lokpal and Lokayuktas Act, 2013 complaints can be made against people in high office, and the Central Vigilance Commission (CVC) keeps watch over government departments. Online applications, digital payments and Direct Benefit Transfer (DBT) into bank accounts have greatly reduced the role of middlemen.'] },
        { h: 'Our role', p: ['Laws work only when citizens are alert. We should never pay a bribe and should always ask for a proper receipt. We can use online portals for services and report wrongdoing on the department\'s grievance website. Students can begin by not cheating in exams and by telling the truth. Vigilance Awareness Week is held every year in the week of 31 October, and International Anti-Corruption Day on 9 December.'] },
        { h: 'Conclusion', p: ['Corruption did not grow in a day and will not disappear in a day. But if every person decides never to give or take a bribe, this evil can slowly be removed. Honest citizens are the foundation of a strong and developed India.'] },
      ],
      faq: [
        ['What is corruption?', 'Using one\'s position, authority or power for private gain — for example bribery, embezzlement, adulteration and tax evasion.'],
        ['Which laws fight corruption in India?', 'The main laws are the Prevention of Corruption Act, 1988, the Right to Information Act, 2005 and the Lokpal and Lokayuktas Act, 2013.'],
        ['When is International Anti-Corruption Day?', 'On 9 December every year. India also observes Vigilance Awareness Week in the week of 31 October (Sardar Patel\'s birthday).'],
      ],
    },
    hinglish: {
      title: 'Bhrashtachar par Nibandh — 10 Lines, Chhota aur Lamba | NextGrade',
      desc: 'Bhrashtachar (corruption) par nibandh: 10 aasaan lines, chhota aur lamba nibandh — bhrashtachar kya hai, kaaran, nuksaan, kanoon (RTI, Lokpal), digital sevayein aur hamari bhoomika.',
      h1: '⚖️ Bhrashtachar par Nibandh',
      lead: `Jab koi vyakti apne pad ya taakat ka istemaal apne niji fayde ke liye karta hai, to use bhrashtachar kehte hain. Ye deemak ki tarah desh ko andar se khokhla karta hai. ${hgFrame}`,
      lines: [
        'Bhrashtachar ka arth hai "bhrasht aacharan", yaani galat aur beimaan vyavhaar.',
        'Rishwat lena aur dena bhrashtachar ka sabse aam roop hai.',
        'Kaam ke badle paise maangna, tax chori aur milaavat bhi bhrashtachar hain.',
        'Bhrashtachar se gareebon ka haq chhin jaata hai.',
        'Isse sadakein, pul aur school kharaab quality ke bante hain.',
        'Bharat mein Bhrashtachar Nivaran Adhiniyam 1988 ke tahat rishwat apradh hai.',
        'RTI kanoon 2005 se aam aadmi sarkar se jaankari maang sakta hai.',
        'Online sevaon aur seedhe bank khaate mein paisa bhejne se bichauliye kam hue hain.',
        'Har saal 9 December ko Antarrashtriya Bhrashtachar Virodhi Diwas manaya jaata hai.',
        'Imaandari ki shuruaat humein khud se aur apne ghar se karni chahiye.',
      ],
      ...sec('hinglish'),
      short: [
        'Bhrashtachar ek badi buraai hai. Jab koi adhikari kisi ka kaam karne ke liye rishwat maangta hai, ya koi dukaandaar saamaan mein milaavat karta hai, to wo bhrashtachar karta hai. Isse imaandaar logon ko nuksaan hota hai aur gareebon tak unki madad nahi pahunchti.',
        'Bhrashtachar khatam karne ke liye sabko imaandaar banna hoga. Humein na rishwat leni chahiye, na deni chahiye. Agar hum chhoti umar se hi sach bolna aur niyam maanna seekhein, to bade hokar ek imaandaar Bharat bana sakte hain.',
      ],
      long: [
        { h: 'Prastavana', p: ['Bhrashtachar do shabdon se bana hai — "bhrasht" yaani bigda hua aur "aachar" yaani vyavhaar. Jab koi vyakti apni zimmedari imaandaari se nibhaane ke bajaay use apne fayde ke liye istemaal karta hai, to wo bhrashtachar karta hai. Ye sirf sarkari daftaron tak seemit nahi hai — vyapaar, khel, shiksha aur roz ke jeevan mein bhi iske kai roop dikhte hain.'] },
        { h: 'Bhrashtachar ke roop', p: ['Rishwat, ghoos aur "suvidha shulk" iske sabse jaane-pehchaane roop hain. Iske alawa sarkari paise ka gaban, tender mein dhaandhli, tax ki chori, khaane-peene ki cheezon mein milaavat, pariksha mein nakal aur paper leak, naukri mein bhai-bhatijawaad aur kaala dhan — ye sab bhrashtachar hi hain. Line todkar aage nikalne ke liye kisi ko paise dena bhi isi ki shuruaat hai.'] },
        { h: 'Bhrashtachar ke kaaran', p: ['Laalach aur jaldi ameer banne ki chaah iska sabse bada kaaran hai. Kai jagah niyam jatil hote hain aur kaam mein deri hoti hai, isliye log "jaldi kaam karwaane" ke liye paise dene lagte hain. Kamzor nigraani, saza mein deri aur logon mein jaagrukta ki kami bhi bhrashtachar ko badhaati hai.'] },
        { h: 'Bhrashtachar ke nuksaan', p: ['Bhrashtachar se sabse zyada nuksaan gareeb aur aam aadmi ka hota hai. Ration, pension aur scholarship jaisi yojanaon ka paisa sahi vyakti tak nahi pahunchta. Ghatiya sadakein aur pul haadson ka kaaran bante hain. Yogya logon ko unka haq nahi milta, jisse yuvaon ka bharosa tootta hai. Desh mein nivesh kam hota hai aur vikas ki raftaar dheemi pad jaati hai.'] },
        { h: 'Bhrashtachar rokne ke upaay', p: ['Bharat mein Bhrashtachar Nivaran Adhiniyam 1988 ke tahat rishwat lena apradh hai, aur 2018 ke sanshodhan ke baad rishwat dena bhi apradh hai. Soochna ka Adhikar (RTI) Adhiniyam 2005 se koi bhi naagrik sarkari kaamkaaj ki jaankari maang sakta hai. Lokpal aur Lokayukta Adhiniyam 2013 se bade padon par baithe logon ki shikayat ki ja sakti hai, aur Kendriya Satarkta Aayog (CVC) sarkari vibhaagon par nazar rakhta hai. Online aavedan, digital bhugtaan aur DBT (seedhe bank khaate mein madad) se bichauliyon ki bhoomika kaafi ghati hai.'] },
        { h: 'Hamari bhoomika', p: ['Kanoon tabhi asardaar hote hain jab naagrik jaagruk hon. Humein kisi bhi kaam ke liye rishwat nahi deni chahiye aur pakki raseed maangni chahiye. Kaam online portal se karein, aur gadbadi dikhe to vibhaag ki shikayat website par shikayat karein. Vidyarthi nakal na karke aur sach bolkar imaandaari ki shuruaat kar sakte hain.'] },
        { h: 'Upsanhar', p: ['Bhrashtachar ek din mein paida nahi hua, aur ek din mein khatam bhi nahi hoga. Lekin agar har vyakti thaan le ki wo na rishwat lega aur na dega, to ye buraai dheere-dheere mit sakti hai. Imaandaar naagrik hi ek mazboot aur viksit Bharat ki neenv hain.'] },
      ],
      faq: [
        ['Bhrashtachar kya hai?', 'Apne pad, adhikaar ya taakat ka istemaal niji fayde ke liye karna bhrashtachar hai — jaise rishwat, gaban, milaavat aur tax chori.'],
        ['Bhrashtachar ke khilaaf Bharat mein kaun-se kanoon hain?', 'Bhrashtachar Nivaran Adhiniyam 1988, RTI Adhiniyam 2005 aur Lokpal aur Lokayukta Adhiniyam 2013 mukhya kanoon hain.'],
        ['Antarrashtriya Bhrashtachar Virodhi Diwas kab hai?', 'Har saal 9 December ko. Bharat mein 31 October (Sardar Patel jayanti) wale hafte mein Satarkta Jaagrukta Saptah bhi manaya jaata hai.'],
      ],
    },
    bn: {
      title: 'দুর্নীতি রচনা — ১০ লাইন, ছোট ও বড় রচনা | NextGrade',
      desc: 'দুর্নীতি নিয়ে বাংলা রচনা: ১০টি সহজ লাইন, ছোট আর বড় রচনা — দুর্নীতি কী, কারণ, ক্ষতি, আইন (RTI, লোকপাল), ডিজিটাল পরিষেবা আর দুর্নীতি রোধে আমাদের ভূমিকা।',
      h1: '⚖️ দুর্নীতি রচনা',
      lead: `কেউ যখন নিজের পদ বা ক্ষমতা ব্যক্তিগত লাভের জন্য ব্যবহার করে, তাকে দুর্নীতি বলে। উইপোকার মতো এটি দেশকে ভেতর থেকে ফাঁপা করে দেয়। ${bnFrame}`,
      lines: [
        'দুর্নীতি মানে অসৎ ও অন্যায় আচরণ।',
        'ঘুষ নেওয়া আর দেওয়া দুর্নীতির সবচেয়ে চেনা রূপ।',
        'কাজের বদলে টাকা চাওয়া, কর ফাঁকি আর ভেজাল মেশানোও দুর্নীতি।',
        'দুর্নীতিতে গরিব মানুষের অধিকার কেড়ে নেওয়া হয়।',
        'এর ফলে রাস্তা, সেতু আর স্কুল খারাপ মানের তৈরি হয়।',
        'ভারতে দুর্নীতি প্রতিরোধ আইন ১৯৮৮ অনুযায়ী ঘুষ অপরাধ।',
        'তথ্যের অধিকার (RTI) আইন ২০০৫ দিয়ে সাধারণ মানুষ সরকারের কাছে তথ্য চাইতে পারেন।',
        'অনলাইন পরিষেবা আর সরাসরি ব্যাংকে টাকা পাঠানোয় দালাল কমেছে।',
        'প্রতি বছর ৯ ডিসেম্বর আন্তর্জাতিক দুর্নীতি বিরোধী দিবস পালিত হয়।',
        'সততার শুরু হোক নিজের থেকে আর নিজের বাড়ি থেকে।',
      ],
      ...sec('bn'),
      short: [
        'দুর্নীতি একটা বড় অসুখ। কোনো আধিকারিক যখন কাজ করে দেওয়ার জন্য ঘুষ চান, বা কোনো দোকানদার জিনিসে ভেজাল মেশান, সেটাই দুর্নীতি। এতে সৎ মানুষের ক্ষতি হয়, আর গরিবদের জন্য বরাদ্দ সাহায্য তাদের কাছে পৌঁছায় না।',
        'দুর্নীতি দূর করতে সবাইকে সৎ হতে হবে। আমরা ঘুষ নেব না, দেবও না। ছোটবেলা থেকেই সত্যি বলা আর নিয়ম মানা শিখলে বড় হয়ে আমরা একটা সৎ ভারত গড়তে পারব।',
      ],
      long: [
        { h: 'ভূমিকা', p: ['দুর্নীতি মানে বিশ্বাসের পদকে নিজের সুবিধার জন্য অপব্যবহার করা। দায়িত্ব সৎভাবে পালনের বদলে দুর্নীতিগ্রস্ত মানুষ তা দিয়ে টাকা বা সুবিধা আদায় করেন। এটি শুধু সরকারি অফিসে সীমাবদ্ধ নয় — ব্যবসা, খেলা, শিক্ষা আর রোজকার জীবনেও এর নানা রূপ দেখা যায়।'] },
        { h: 'দুর্নীতির রূপ', p: ['ঘুষ সবচেয়ে চেনা রূপ। এ ছাড়া সরকারি টাকা আত্মসাৎ, টেন্ডারে কারচুপি, কর ফাঁকি, খাবারে ভেজাল, পরীক্ষায় টোকাটুকি ও প্রশ্নফাঁস, চাকরিতে স্বজনপোষণ আর কালো টাকা — সবই দুর্নীতি। লাইন ভেঙে আগে যাওয়ার জন্য কাউকে টাকা দেওয়াও এর শুরু।'] },
        { h: 'দুর্নীতির কারণ', p: ['লোভ আর তাড়াতাড়ি বড়লোক হওয়ার ইচ্ছেই প্রধান কারণ। যেখানে নিয়ম জটিল আর কাজে দেরি হয়, সেখানে মানুষ "তাড়াতাড়ি কাজ করাতে" টাকা দিতে শুরু করে। দুর্বল নজরদারি, শাস্তিতে দেরি আর সচেতনতার অভাবও দুর্নীতি বাড়ায়।'] },
        { h: 'দুর্নীতির ক্ষতি', p: ['সবচেয়ে বেশি ক্ষতি হয় গরিব আর সাধারণ মানুষের। রেশন, পেনশন আর বৃত্তির টাকা ঠিক মানুষের কাছে পৌঁছায় না। নিম্নমানের রাস্তা আর সেতু দুর্ঘটনা ঘটায়। যোগ্য মানুষ তাঁর প্রাপ্য পান না, তরুণদের বিশ্বাস ভেঙে যায়। দেশে বিনিয়োগ কমে আর উন্নয়নের গতি ধীর হয়।'] },
        { h: 'দুর্নীতি রোধের উপায়', p: ['ভারতে দুর্নীতি প্রতিরোধ আইন ১৯৮৮ অনুযায়ী ঘুষ নেওয়া অপরাধ, আর ২০১৮ সালের সংশোধনের পর ঘুষ দেওয়াও অপরাধ। তথ্যের অধিকার আইন ২০০৫ দিয়ে যে কোনো নাগরিক সরকারি কাজের তথ্য চাইতে পারেন। লোকপাল ও লোকায়ুক্ত আইন ২০১৩ অনুযায়ী উচ্চপদস্থদের বিরুদ্ধে অভিযোগ করা যায়, আর কেন্দ্রীয় সতর্কতা কমিশন (CVC) সরকারি দফতরের উপর নজর রাখে। অনলাইন আবেদন, ডিজিটাল পেমেন্ট আর সরাসরি ব্যাংক অ্যাকাউন্টে সুবিধা পাঠানো (DBT) দালালের ভূমিকা অনেক কমিয়েছে।'] },
        { h: 'আমাদের ভূমিকা', p: ['আইন তখনই কাজ করে যখন নাগরিক সচেতন। কোনো কাজের জন্য ঘুষ দেব না, পাকা রসিদ চাইব। অনলাইন পোর্টালে কাজ করব, আর অন্যায় দেখলে সংশ্লিষ্ট দফতরের অভিযোগ ওয়েবসাইটে জানাব। ছাত্রছাত্রীরা টোকাটুকি না করে আর সত্যি বলে সততার শুরু করতে পারে।'] },
        { h: 'উপসংহার', p: ['দুর্নীতি এক দিনে জন্মায়নি, এক দিনে শেষও হবে না। কিন্তু প্রত্যেকে যদি ঠিক করি ঘুষ নেব না, দেবও না, তাহলে এই অসুখ ধীরে ধীরে সারবে। সৎ নাগরিকই শক্তিশালী ও উন্নত ভারতের ভিত।'] },
      ],
      faq: [
        ['দুর্নীতি কী?', 'নিজের পদ, অধিকার বা ক্ষমতা ব্যক্তিগত লাভের জন্য ব্যবহার করা — যেমন ঘুষ, আত্মসাৎ, ভেজাল আর কর ফাঁকি।'],
        ['ভারতে দুর্নীতির বিরুদ্ধে কোন আইন আছে?', 'দুর্নীতি প্রতিরোধ আইন ১৯৮৮, তথ্যের অধিকার আইন ২০০৫ আর লোকপাল ও লোকায়ুক্ত আইন ২০১৩ প্রধান আইন।'],
        ['আন্তর্জাতিক দুর্নীতি বিরোধী দিবস কবে?', 'প্রতি বছর ৯ ডিসেম্বর। ভারতে ৩১ অক্টোবরের (সর্দার প্যাটেলের জন্মদিন) সপ্তাহে সতর্কতা সচেতনতা সপ্তাহও পালিত হয়।'],
      ],
    },
  },
];
