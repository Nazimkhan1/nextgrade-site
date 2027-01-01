/**
 * Sixth batch of stories (1 Jan 2027): Panchatantra (the monkey and the wedge), Aesop (the mice's meeting / who will
 * bell the cat), Akbar-Birbal (the thief's stick), Tenali Raman (the root of the rasgulla), Jataka (the swan with golden
 * feathers) and a grandma's tale (the old woman and the pumpkin). Same shape as src/stories.mjs. All are old tales that
 * belong to everyone; every story here is a short retelling for children in our own words.
 */
const SRC = {
  panch: { hi: 'पंचतंत्र', en: 'Panchatantra', hinglish: 'Panchatantra', bn: 'পঞ্চতন্ত্র' },
  aesop: { hi: 'ईसप की कहानी', en: 'Aesop’s fable', hinglish: 'Aesop ki kahani', bn: 'ঈশপের গল্প' },
  birbal: { hi: 'अकबर-बीरबल', en: 'Akbar and Birbal', hinglish: 'Akbar-Birbal', bn: 'আকবর-বীরবল' },
  tenali: { hi: 'तेनाली रामन', en: 'Tenali Raman', hinglish: 'Tenali Raman', bn: 'তেনালি রামন' },
  jataka: { hi: 'जातक कथा', en: 'Jataka tale', hinglish: 'Jataka katha', bn: 'জাতকের গল্প' },
  dadi: { hi: 'दादी-नानी की कहानी', en: 'Grandma’s tale', hinglish: 'Dadi-Nani ki kahani', bn: 'ঠাকুমা-দিদিমার গল্প' },
};

const moreStories5 = [
  {
    slug: 'bandar-aur-khoonta',
    emoji: '🐒',
    minutes: 3,
    source: SRC.panch,
    hi: {
      title: 'बंदर और लकड़ी का खूँटा',
      paras: [
        'एक नगर के पास एक मंदिर बन रहा था। बढ़ई और मज़दूर सुबह से शाम तक लकड़ी काटते, छीलते और जोड़ते। दोपहर को सब खाना खाने शहर चले जाते और काम की जगह कुछ देर सूनी हो जाती।',
        'एक बढ़ई एक मोटा लट्ठा बीच से चीर रहा था। आधा चीरने के बाद वह खाने चला गया, पर जाने से पहले उसने चिरे हुए हिस्से में एक लकड़ी का खूँटा फँसा दिया, ताकि दरार बंद न हो और लौटकर आरी आसानी से चल सके।',
        'उसी समय पेड़ों से उतरकर बंदरों का एक झुंड वहाँ खेलने आ गया। बाक़ी बंदर तो इधर-उधर उछलते रहे, पर एक बंदर हर चीज़ को छूकर देखने का शौक़ीन था। वह सीधा उस लट्ठे पर जा बैठा, जिसके बीच में खूँटा फँसा था।',
        'बंदर ने सोचा, "यह खूँटा यहाँ क्यों ठुका है? ज़रा निकालकर देखूँ।" उसने दोनों हाथों से खूँटे को पकड़ा और ज़ोर-ज़ोर से हिलाने लगा। उसे ध्यान ही नहीं रहा कि उसकी पूँछ लट्ठे की दरार के अंदर लटक रही है।',
        'आख़िर एक ज़ोरदार झटके से खूँटा बाहर निकल आया, और उसी पल लट्ठे के दोनों हिस्से "खट्" से आपस में मिल गए। बंदर की पूँछ बीच में दब गई। वह चीख़ता-चिल्लाता रहा, तब जाकर बढ़ई लौटा और उसे छुड़ाया। उस दिन के बाद बंदर ने किसी और के काम में हाथ डालना छोड़ दिया।',
      ],
      seekh: 'जिस काम की हमें समझ न हो, उसमें बिना सोचे हाथ नहीं डालना चाहिए। दूसरों के काम में बेवजह दख़ल देने से नुक़सान अपना ही होता है।',
    },
    en: {
      title: 'The Monkey and the Wedge',
      paras: [
        'Near a town, a temple was being built. Carpenters and workers cut, shaped and joined wood from morning till evening. At noon they all went into town for lunch, and the building site went quiet for a while.',
        'One carpenter was sawing a thick log down the middle. When he had sawn half of it, he left for lunch. Before going he pushed a wooden wedge into the split, so that the crack would not close and his saw would move easily when he came back.',
        'Just then a troop of monkeys came down from the trees to play. Most of them jumped about here and there, but one monkey loved to poke and touch everything. He went straight to the log and sat on it, right where the wedge was stuck.',
        'The monkey thought, "Why is this peg stuck here? Let me pull it out and see." He gripped the wedge with both hands and began to shake it hard. He did not notice that his tail was hanging down inside the split in the log.',
        'At last, with one big tug, the wedge came out — and at that very moment the two halves of the log snapped shut. The monkey\'s tail was caught between them. He screamed and howled until the carpenter came back and set him free. From that day on, the monkey stopped meddling in other people\'s work.',
      ],
      seekh: 'Do not rush into something you do not understand. Poking into other people\'s work without reason only brings trouble to yourself.',
    },
    hinglish: {
      title: 'Bandar aur Lakdi ka Khoonta',
      paras: [
        'Ek nagar ke paas ek mandir ban raha tha. Badhai aur mazdoor subah se shaam tak lakdi kaatte, chheelte aur jodte. Dopahar ko sab khaana khaane shehar chale jaate aur kaam ki jagah kuch der sooni ho jaati.',
        'Ek badhai ek mota lattha beech se cheer raha tha. Aadha cheerne ke baad woh khaana khaane chala gaya, par jaane se pehle usne chire hue hisse mein ek lakdi ka khoonta phansa diya, taaki daraar band na ho aur lautkar aari aasaani se chal sake.',
        'Usi samay pedon se utarkar bandaron ka ek jhund wahan khelne aa gaya. Baaki bandar to idhar-udhar uchhalte rahe, par ek bandar har cheez ko chhookar dekhne ka shaukeen tha. Woh seedha us latthe par ja baitha, jiske beech mein khoonta phansa tha.',
        'Bandar ne socha, "Yeh khoonta yahan kyun thuka hai? Zara nikaal kar dekhoon." Usne dono haathon se khoonte ko pakda aur zor-zor se hilaane laga. Use dhyaan hi nahi raha ki uski poonchh latthe ki daraar ke andar latak rahi hai.',
        'Aakhir ek zordaar jhatke se khoonta bahar nikal aaya, aur usi pal latthe ke dono hisse "khatt" se aapas mein mil gaye. Bandar ki poonchh beech mein dab gayi. Woh cheekhta-chillaata raha, tab jaakar badhai lauta aur use chhudaaya. Us din ke baad bandar ne kisi aur ke kaam mein haath daalna chhod diya.',
      ],
      seekh: 'Jis kaam ki hamein samajh na ho, usmein bina soche haath nahi daalna chahiye. Doosron ke kaam mein bewajah dakhal dene se nuksaan apna hi hota hai.',
    },
    bn: {
      title: 'বাঁদর আর কাঠের গোঁজ',
      paras: [
        'এক শহরের কাছে একটা মন্দির তৈরি হচ্ছিল। ছুতোর আর মজুররা সকাল থেকে সন্ধ্যা পর্যন্ত কাঠ কাটত, চাঁছত আর জুড়ত। দুপুরে সবাই খেতে শহরে চলে যেত, আর কাজের জায়গাটা কিছুক্ষণ ফাঁকা পড়ে থাকত।',
        'এক ছুতোর একটা মোটা গুঁড়ি মাঝখান দিয়ে চিরছিল। অর্ধেক চেরার পর সে খেতে গেল, কিন্তু যাওয়ার আগে চেরা জায়গায় একটা কাঠের গোঁজ ঢুকিয়ে দিল, যাতে ফাটলটা বন্ধ না হয় আর ফিরে এসে করাত সহজে চলে।',
        'ঠিক তখনই গাছ থেকে নেমে একদল বাঁদর সেখানে খেলতে এল। বাকিরা এদিক-ওদিক লাফাচ্ছিল, কিন্তু একটা বাঁদর সব কিছু ছুঁয়ে দেখতে ভালোবাসত। সে সোজা গিয়ে বসল সেই গুঁড়ির ওপর, যার মাঝে গোঁজটা আটকানো।',
        'বাঁদর ভাবল, "এই গোঁজটা এখানে কেন? একটু টেনে বার করে দেখি।" দুই হাতে গোঁজটা ধরে সে জোরে জোরে নাড়াতে লাগল। খেয়ালই করল না যে তার লেজটা গুঁড়ির ফাটলের ভেতরে ঝুলছে।',
        'শেষে এক জোর টানে গোঁজটা বেরিয়ে এল, আর সেই মুহূর্তেই গুঁড়ির দুই ভাগ "খট্" করে জুড়ে গেল। বাঁদরের লেজ মাঝখানে চাপা পড়ল। সে চেঁচাতে লাগল, শেষে ছুতোর ফিরে এসে তাকে ছাড়াল। সেদিনের পর থেকে বাঁদর আর অন্যের কাজে হাত দেয়নি।',
      ],
      seekh: 'যে কাজ বুঝি না, তাতে না ভেবে হাত দেওয়া উচিত নয়। অকারণে অন্যের কাজে নাক গলালে নিজেরই ক্ষতি হয়।',
    },
  },
  {
    slug: 'chuhon-ki-sabha',
    emoji: '🔔',
    minutes: 3,
    source: SRC.aesop,
    hi: {
      title: 'बिल्ली के गले में घंटी',
      paras: [
        'एक बड़े पुराने घर में बहुत सारे चूहे रहते थे। रसोई में अनाज था, गोदाम में गुड़ और मूँगफली — चूहों के मज़े थे। पर एक दिन उस घर में एक मोटी, फुर्तीली बिल्ली आ गई, और चूहों का चैन छिन गया।',
        'बिल्ली दबे पाँव चलती थी। वह कब आती और कब झपट्टा मारती, किसी को पता ही न चलता। रोज़ कोई न कोई चूहा पकड़ा जाता। डर के मारे चूहों ने बिल से निकलना ही कम कर दिया और वे भूखे रहने लगे।',
        'आख़िर एक रात सब चूहों ने एक बड़ी सभा बुलाई। सबने अपनी-अपनी राय दी, पर कोई उपाय काम का नहीं लगा। तभी एक नौजवान चूहा खड़ा हुआ और बोला, "अगर बिल्ली के गले में एक घंटी बाँध दी जाए, तो जब भी वह चलेगी, टन-टन की आवाज़ होगी और हम समय रहते भाग जाएँगे।"',
        'यह सुनकर सारे चूहे ख़ुशी से ताली बजाने लगे। "वाह! क्या बढ़िया उपाय है!" सब नाचने लगे। तभी कोने में बैठा एक बूढ़ा, समझदार चूहा धीरे से उठा और बोला, "उपाय तो अच्छा है, पर यह बताओ — बिल्ली के गले में घंटी बाँधेगा कौन?"',
        'सभा में एकदम सन्नाटा छा गया। जो चूहे अभी तक उछल रहे थे, वे एक-दूसरे का मुँह ताकने लगे। किसी की हिम्मत नहीं हुई कि बिल्ली के पास जाए। सबको समझ आ गया कि जो उपाय किया ही न जा सके, उसे सुझाना आसान है, पर उससे कोई फ़ायदा नहीं।',
      ],
      seekh: 'उपाय वही अच्छा है जिसे सच में किया जा सके। बातें बनाना आसान है, पर काम करके दिखाना मुश्किल।',
    },
    en: {
      title: 'Who Will Bell the Cat?',
      paras: [
        'Many mice lived in a big old house. There was grain in the kitchen and jaggery and peanuts in the storeroom — the mice were having a wonderful time. But one day a fat, quick cat came to live in the house, and the mice lost all their peace.',
        'The cat walked without a sound. Nobody knew when she would come or when she would pounce. Every day some mouse was caught. Out of fear the mice hardly came out of their holes, and they began to go hungry.',
        'At last, one night, all the mice called a big meeting. Each one gave an idea, but none seemed useful. Then a young mouse stood up and said, "If we tie a bell around the cat\'s neck, it will ring ting-ting whenever she walks, and we will have time to run away."',
        'Hearing this, all the mice clapped with joy. "Wow! What a wonderful plan!" They began to dance. Then an old, wise mouse sitting in the corner slowly got up and said, "The plan is good, but tell me — who will tie the bell around the cat\'s neck?"',
        'The meeting went completely silent. The mice who had been jumping about a moment ago looked at one another. Not one of them dared to go near the cat. They all understood that suggesting a plan that cannot be carried out is easy — but it is of no use at all.',
      ],
      seekh: 'A plan is only good if it can really be carried out. Talking is easy; doing is hard.',
    },
    hinglish: {
      title: 'Billi ke Gale mein Ghanti',
      paras: [
        'Ek bade purane ghar mein bahut saare choohe rehte the. Rasoi mein anaaj tha, godaam mein gud aur moongphali — choohon ke maze the. Par ek din us ghar mein ek moti, phurteeli billi aa gayi, aur choohon ka chain chhin gaya.',
        'Billi dabe paanv chalti thi. Woh kab aati aur kab jhapatta maarti, kisi ko pata hi na chalta. Roz koi na koi chooha pakda jaata. Darr ke maare choohon ne bil se nikalna hi kam kar diya aur woh bhookhe rehne lage.',
        'Aakhir ek raat sab choohon ne ek badi sabha bulaayi. Sabne apni-apni raay di, par koi upaay kaam ka nahi laga. Tabhi ek naujawaan chooha khada hua aur bola, "Agar billi ke gale mein ek ghanti baandh di jaaye, to jab bhi woh chalegi, tan-tan ki aawaaz hogi aur hum samay rehte bhaag jaayenge."',
        'Yeh sunkar saare choohe khushi se taali bajaane lage. "Waah! Kya badhiya upaay hai!" Sab naachne lage. Tabhi kone mein baitha ek boodha, samajhdaar chooha dheere se utha aur bola, "Upaay to achha hai, par yeh batao — billi ke gale mein ghanti baandhega kaun?"',
        'Sabha mein ekdum sannaata chha gaya. Jo choohe abhi tak uchhal rahe the, woh ek-doosre ka munh taakne lage. Kisi ki himmat nahi hui ki billi ke paas jaaye. Sabko samajh aa gaya ki jo upaay kiya hi na ja sake, use sujhaana aasaan hai, par usse koi faayda nahi.',
      ],
      seekh: 'Upaay wahi achha hai jise sach mein kiya ja sake. Baatein banaana aasaan hai, par kaam karke dikhaana mushkil.',
    },
    bn: {
      title: 'বিড়ালের গলায় ঘণ্টা বাঁধবে কে?',
      paras: [
        'এক বড় পুরনো বাড়িতে অনেক ইঁদুর থাকত। রান্নাঘরে চাল-ডাল, ভাঁড়ারে গুড় আর চিনেবাদাম — ইঁদুরদের খুব মজা। কিন্তু একদিন সেই বাড়িতে এল এক মোটাসোটা, চটপটে বিড়াল, আর ইঁদুরদের শান্তি চলে গেল।',
        'বিড়ালটা পা টিপে টিপে হাঁটত। কখন আসবে আর কখন ঝাঁপাবে, কেউ টেরই পেত না। রোজ কোনো না কোনো ইঁদুর ধরা পড়ত। ভয়ে ইঁদুররা গর্ত থেকে বেরোনোই কমিয়ে দিল, আর না খেয়ে থাকতে লাগল।',
        'শেষে এক রাতে সব ইঁদুর মিলে একটা বড় সভা ডাকল। সবাই নিজের মত দিল, কিন্তু কোনো উপায়ই কাজের মনে হল না। তখন এক তরুণ ইঁদুর উঠে দাঁড়িয়ে বলল, "বিড়ালের গলায় যদি একটা ঘণ্টা বেঁধে দেওয়া যায়, তাহলে সে হাঁটলেই টুং-টাং শব্দ হবে, আর আমরা সময়মতো পালাতে পারব।"',
        'শুনে সব ইঁদুর খুশিতে হাততালি দিতে লাগল। "বাহ্! কী দারুণ বুদ্ধি!" সবাই নাচতে শুরু করল। তখন কোণে বসা এক বুড়ো, বুদ্ধিমান ইঁদুর ধীরে ধীরে উঠে বলল, "বুদ্ধিটা তো ভালো, কিন্তু বলো তো — বিড়ালের গলায় ঘণ্টাটা বাঁধবে কে?"',
        'সভা একদম চুপ হয়ে গেল। যারা এতক্ষণ লাফাচ্ছিল, তারা একে অপরের মুখের দিকে তাকাতে লাগল। কারও সাহস হল না বিড়ালের কাছে যাওয়ার। সবাই বুঝল, যে উপায় কাজে করা যায় না, তা বলা সহজ — কিন্তু তাতে কোনো লাভ নেই।',
      ],
      seekh: 'সেই উপায়ই ভালো, যা সত্যি করা যায়। কথা বলা সহজ, কাজ করে দেখানো কঠিন।',
    },
  },
  {
    slug: 'birbal-chor-ki-chhadi',
    emoji: '🪄',
    minutes: 3,
    source: SRC.birbal,
    hi: {
      title: 'बीरबल और चोर की छड़ी',
      paras: [
        'एक दिन एक अमीर व्यापारी रोता हुआ बादशाह अकबर के दरबार में आया। उसने कहा, "जहाँपनाह, मेरे घर से क़ीमती गहनों की पोटली चोरी हो गई है। मुझे पूरा यक़ीन है कि चोर मेरे घर के नौकरों में से ही कोई है, पर कौन है, यह पता नहीं चल रहा।"',
        'अकबर ने यह मामला बीरबल को सौंप दिया। बीरबल व्यापारी के घर गए और सारे नौकरों को एक कमरे में बुलाया। सबके चेहरे पर एक जैसी घबराहट थी। बीरबल ने थोड़ी देर सबको ध्यान से देखा, फिर मुस्कुराकर एक थैला खोला।',
        'थैले में एक जैसी लंबाई की लकड़ी की कई छड़ियाँ थीं। बीरबल ने हर नौकर को एक-एक छड़ी दी और गंभीर आवाज़ में कहा, "ये जादुई छड़ियाँ हैं। कल सुबह तक चोर की छड़ी अपने आप दो उँगल लंबी हो जाएगी। सब अपनी-अपनी छड़ी लेकर घर जाओ और कल यहीं लौट आना।"',
        'उस रात चोर नौकर को नींद नहीं आई। वह सोचता रहा, "अगर मेरी छड़ी सच में बढ़ गई, तो मैं पकड़ा जाऊँगा।" बहुत सोचने के बाद उसे एक तरकीब सूझी। उसने चाकू उठाया और अपनी छड़ी को दो उँगल छोटा कर दिया, ताकि बढ़ने के बाद भी वह बाक़ियों जितनी ही लगे।',
        'अगली सुबह सब नौकर अपनी छड़ियाँ लेकर आए। बीरबल ने सबको एक क़तार में खड़ा करके छड़ियाँ मिलाईं। सबकी छड़ियाँ बराबर थीं, सिर्फ़ एक छड़ी दो उँगल छोटी थी। बीरबल ने कहा, "छड़ी तो किसी की नहीं बढ़ी, पर चोर ने डर के मारे अपनी छड़ी ख़ुद काट दी।" चोर ने अपना गुनाह मान लिया और गहने लौटा दिए।',
      ],
      seekh: 'ग़लत काम करने वाले का मन ही उसे डराता रहता है, और वही डर उसे पकड़वा देता है। सच्चे इंसान को किसी जादू से डरने की ज़रूरत नहीं होती।',
    },
    en: {
      title: 'Birbal and the Thief\'s Stick',
      paras: [
        'One day a rich merchant came weeping to Emperor Akbar\'s court. He said, "Your Majesty, a bundle of precious jewellery has been stolen from my house. I am sure the thief is one of my own servants, but I cannot find out which one."',
        'Akbar handed the case to Birbal. Birbal went to the merchant\'s house and called all the servants into one room. Every face looked equally nervous. Birbal watched them carefully for a while, then smiled and opened a bag.',
        'Inside were many wooden sticks, all of the same length. Birbal gave one stick to each servant and said in a serious voice, "These are magic sticks. By tomorrow morning, the thief\'s stick will grow two fingers longer all by itself. Take your sticks home and come back here tomorrow."',
        'That night the servant who was the thief could not sleep. He kept thinking, "If my stick really grows, I will be caught." After a lot of thinking he came up with a trick. He took a knife and cut two fingers off his stick, so that even after growing it would look the same as the others.',
        'The next morning all the servants came back with their sticks. Birbal lined them up and compared the sticks. All were equal except one, which was two fingers shorter. Birbal said, "Nobody\'s stick has grown — but the thief was so scared that he cut his own." The thief confessed and returned the jewellery.',
      ],
      seekh: 'A person who does wrong is always scared inside, and that fear gives them away. An honest person has no need to fear any magic.',
    },
    hinglish: {
      title: 'Birbal aur Chor ki Chhadi',
      paras: [
        'Ek din ek ameer vyapaari rota hua baadshah Akbar ke darbaar mein aaya. Usne kaha, "Jahaanpanah, mere ghar se qeemti gehnon ki potli chori ho gayi hai. Mujhe poora yakeen hai ki chor mere ghar ke naukaron mein se hi koi hai, par kaun hai, yeh pata nahi chal raha."',
        'Akbar ne yeh maamla Birbal ko saunp diya. Birbal vyapaari ke ghar gaye aur saare naukaron ko ek kamre mein bulaaya. Sabke chehre par ek jaisi ghabraahat thi. Birbal ne thodi der sabko dhyaan se dekha, phir muskurakar ek thaila khola.',
        'Thaile mein ek jaisi lambaai ki lakdi ki kai chhadiyan thi. Birbal ne har naukar ko ek-ek chhadi di aur gambheer aawaaz mein kaha, "Yeh jaadui chhadiyan hain. Kal subah tak chor ki chhadi apne aap do ungal lambi ho jaayegi. Sab apni-apni chhadi lekar ghar jao aur kal yahin laut aana."',
        'Us raat chor naukar ko neend nahi aayi. Woh sochta raha, "Agar meri chhadi sach mein badh gayi, to main pakda jaaunga." Bahut sochne ke baad use ek tarkeeb soojhi. Usne chaaku uthaya aur apni chhadi ko do ungal chhoti kar di, taaki badhne ke baad bhi woh baaki sab jitni hi lage.',
        'Agli subah sab naukar apni chhadiyan lekar aaye. Birbal ne sabko ek qataar mein khada karke chhadiyan milaayin. Sabki chhadiyan baraabar thi, sirf ek chhadi do ungal chhoti thi. Birbal ne kaha, "Chhadi to kisi ki nahi badhi, par chor ne darr ke maare apni chhadi khud kaat di." Chor ne apna gunaah maan liya aur gehne lauta diye.',
      ],
      seekh: 'Galat kaam karne waale ka mann hi use daraata rehta hai, aur wahi darr use pakadwa deta hai. Sachche insaan ko kisi jaadu se darne ki zaroorat nahi hoti.',
    },
    bn: {
      title: 'বীরবল আর চোরের লাঠি',
      paras: [
        'একদিন এক ধনী সওদাগর কাঁদতে কাঁদতে বাদশাহ আকবরের দরবারে এল। বলল, "জাঁহাপনা, আমার বাড়ি থেকে দামি গয়নার পুঁটলি চুরি হয়েছে। আমি নিশ্চিত, চোর আমার বাড়িরই কোনো চাকর, কিন্তু কে — তা বুঝতে পারছি না।"',
        'আকবর ব্যাপারটা বীরবলকে দিলেন। বীরবল সওদাগরের বাড়ি গিয়ে সব চাকরকে এক ঘরে ডাকলেন। সবার মুখেই একই রকম ভয়। বীরবল কিছুক্ষণ সবাইকে মন দিয়ে দেখলেন, তারপর হেসে একটা থলি খুললেন।',
        'থলিতে ছিল একই মাপের অনেকগুলো কাঠের লাঠি। বীরবল প্রত্যেককে একটা করে লাঠি দিয়ে গম্ভীর গলায় বললেন, "এগুলো জাদুর লাঠি। কাল সকালের মধ্যে চোরের লাঠি নিজে থেকেই দু-আঙুল লম্বা হয়ে যাবে। সবাই লাঠি নিয়ে বাড়ি যাও, কাল এখানে ফিরে এসো।"',
        'সে রাতে চোর চাকরের ঘুম এল না। সে ভাবতে লাগল, "লাঠি যদি সত্যি বাড়ে, আমি ধরা পড়ব।" অনেক ভেবে সে একটা ফন্দি বার করল। ছুরি দিয়ে নিজের লাঠিটা দু-আঙুল ছোট করে দিল, যাতে বাড়ার পরেও অন্যদের সমান দেখায়।',
        'পরদিন সকালে সবাই লাঠি নিয়ে এল। বীরবল সবাইকে সারি দিয়ে দাঁড় করিয়ে লাঠি মেলালেন। সব লাঠি সমান, শুধু একটা দু-আঙুল ছোট। বীরবল বললেন, "কারও লাঠি বাড়েনি, কিন্তু চোর ভয়ে নিজের লাঠি নিজেই কেটে ফেলেছে।" চোর দোষ স্বীকার করে গয়না ফেরত দিল।',
      ],
      seekh: 'যে অন্যায় করে, তার মনই তাকে ভয় দেখায়, আর সেই ভয়ই তাকে ধরিয়ে দেয়। সৎ মানুষের কোনো জাদুকে ভয় পাওয়ার দরকার নেই।',
    },
  },
  {
    slug: 'tenali-rasgulle-ki-jad',
    emoji: '🍬',
    minutes: 3,
    source: SRC.tenali,
    hi: {
      title: 'तेनाली रामन और रसगुल्ले की जड़',
      paras: [
        'एक बार विजयनगर के राजा कृष्णदेव राय के दरबार में दूर देश से एक मेहमान आया। वह विद्वान था, पर उसे अपनी चतुराई पर बड़ा घमंड था। भोजन के समय उसे तरह-तरह के पकवान परोसे गए, और मिठाई में रसगुल्ले भी।',
        'रसगुल्ला खाकर मेहमान बहुत ख़ुश हुआ। फिर उसने दरबारियों की परीक्षा लेने के लिए मुस्कुराकर कहा, "यह मिठाई तो अद्भुत है। मुझे इसकी जड़ देखनी है — जिस पेड़-पौधे से यह उगती है, उसकी जड़ लाकर दिखाइए।" दरबारी एक-दूसरे का मुँह देखने लगे। रसगुल्ले की भी कहीं जड़ होती है?',
        'राजा को लगा कि मेहमान के सामने विजयनगर की हँसी न हो जाए। उन्होंने तेनाली रामन की ओर देखा। तेनाली ने आदर से सिर झुकाया और कहा, "महाराज, मैं कल सुबह रसगुल्ले की जड़ लेकर हाज़िर हो जाऊँगा।"',
        'अगली सुबह तेनाली एक ढकी हुई थाली लेकर दरबार में आए। मेहमान ने उत्सुकता से कपड़ा हटाया — थाली में गन्ने के कुछ टुकड़े रखे थे। तेनाली बोले, "श्रीमान, रसगुल्ले की मिठास चीनी से आती है, और चीनी इसी गन्ने से बनती है। यही रसगुल्ले की जड़ है।"',
        'मेहमान पहले तो हैरान हुआ, फिर ज़ोर से हँस पड़ा। उसने माना कि उसका सवाल उलझाने वाला था और तेनाली का जवाब उससे भी ज़्यादा चतुर। राजा ने तेनाली को इनाम दिया, और मेहमान ने विजयनगर की बुद्धि की तारीफ़ करते हुए विदा ली।',
      ],
      seekh: 'हर अजीब सवाल का जवाब होता है, बस उसे सीधे नहीं, समझदारी से देखना पड़ता है। घबराने के बजाय शांत मन से सोचें।',
    },
    en: {
      title: 'Tenali and the Rasgulla Root',
      paras: [
        'Once a guest from a faraway land came to the court of King Krishnadevaraya of Vijayanagara. He was a learned man, but very proud of his own cleverness. At dinner he was served many dishes, and rasgullas for dessert.',
        'The guest loved the rasgullas. Then, to test the courtiers, he smiled and said, "This sweet is wonderful. I would like to see its root — bring me the root of the plant it grows from." The courtiers stared at one another. How can a rasgulla have a root?',
        'The king did not want Vijayanagara to look foolish in front of the guest. He turned to Tenali Raman. Tenali bowed respectfully and said, "Your Majesty, tomorrow morning I will bring the root of the rasgulla."',
        'The next morning Tenali came to court carrying a covered plate. The guest eagerly lifted the cloth — on the plate lay a few pieces of sugarcane. Tenali said, "Sir, the sweetness of a rasgulla comes from sugar, and sugar is made from this sugarcane. This is the root of the rasgulla."',
        'At first the guest was surprised, and then he burst out laughing. He admitted that his question was a tricky one, and Tenali\'s answer was even cleverer. The king rewarded Tenali, and the guest left praising the wisdom of Vijayanagara.',
      ],
      seekh: 'Even a strange question has an answer; you just have to look at it wisely, not literally. Instead of panicking, think with a calm mind.',
    },
    hinglish: {
      title: 'Tenali aur Rasgulle ki Jad',
      paras: [
        'Ek baar Vijayanagar ke Raja Krishnadevaraya ke darbaar mein door desh se ek mehmaan aaya. Woh vidvaan tha, par use apni chaturaai par bada ghamand tha. Bhojan ke samay use tarah-tarah ke pakwaan parose gaye, aur mithaai mein rasgulle bhi.',
        'Rasgulla khaakar mehmaan bahut khush hua. Phir usne darbaariyon ki pareeksha lene ke liye muskurakar kaha, "Yeh mithaai to adbhut hai. Mujhe iski jad dekhni hai — jis ped-paudhe se yeh ugti hai, uski jad laakar dikhaiye." Darbaari ek-doosre ka munh dekhne lage. Rasgulle ki bhi kahin jad hoti hai?',
        'Raja ko laga ki mehmaan ke saamne Vijayanagar ki hansi na ho jaaye. Unhone Tenali Raman ki or dekha. Tenali ne aadar se sir jhukaaya aur kaha, "Maharaj, main kal subah rasgulle ki jad lekar haazir ho jaaunga."',
        'Agli subah Tenali ek dhaki hui thaali lekar darbaar mein aaye. Mehmaan ne utsukta se kapda hataaya — thaali mein ganne ke kuch tukde rakhe the. Tenali bole, "Shreemaan, rasgulle ki mithaas cheeni se aati hai, aur cheeni isi ganne se banti hai. Yahi rasgulle ki jad hai."',
        'Mehmaan pehle to hairaan hua, phir zor se hans pada. Usne maana ki uska sawaal uljhaane wala tha aur Tenali ka jawab usse bhi zyada chatur. Raja ne Tenali ko inaam diya, aur mehmaan ne Vijayanagar ki buddhi ki taareef karte hue vida li.',
      ],
      seekh: 'Har ajeeb sawaal ka jawab hota hai, bas use seedhe nahi, samajhdaari se dekhna padta hai. Ghabraane ke bajaaye shaant mann se sochein.',
    },
    bn: {
      title: 'তেনালি রামন আর রসগোল্লার শিকড়',
      paras: [
        'একবার বিজয়নগরের রাজা কৃষ্ণদেব রায়ের দরবারে দূর দেশ থেকে এক অতিথি এলেন। তিনি পণ্ডিত, কিন্তু নিজের বুদ্ধি নিয়ে খুব অহংকারী। খাওয়ার সময় তাঁকে নানা রকম পদ দেওয়া হল, মিষ্টিতে রসগোল্লাও।',
        'রসগোল্লা খেয়ে অতিথি খুব খুশি। তারপর সভাসদদের পরীক্ষা নিতে হেসে বললেন, "এই মিষ্টি তো অপূর্ব। আমি এর শিকড় দেখতে চাই — যে গাছ থেকে এটা জন্মায়, তার শিকড় এনে দেখান।" সভাসদরা একে অপরের মুখের দিকে তাকাল। রসগোল্লার আবার শিকড় হয় নাকি?',
        'রাজা চাইলেন না অতিথির সামনে বিজয়নগরের মান যায়। তিনি তেনালি রামনের দিকে তাকালেন। তেনালি সম্মানের সঙ্গে মাথা নুইয়ে বললেন, "মহারাজ, কাল সকালে আমি রসগোল্লার শিকড় নিয়ে হাজির হব।"',
        'পরদিন সকালে তেনালি একটা ঢাকা থালা নিয়ে দরবারে এলেন। অতিথি আগ্রহে কাপড় সরালেন — থালায় কয়েক টুকরো আখ। তেনালি বললেন, "মশাই, রসগোল্লার মিষ্টি আসে চিনি থেকে, আর চিনি তৈরি হয় এই আখ থেকে। এটাই রসগোল্লার শিকড়।"',
        'অতিথি প্রথমে অবাক, তারপর হো-হো করে হেসে উঠলেন। মানলেন, তাঁর প্রশ্ন ছিল ধাঁধার মতো, আর তেনালির উত্তর তার চেয়েও বুদ্ধিমান। রাজা তেনালিকে পুরস্কার দিলেন, আর অতিথি বিজয়নগরের বুদ্ধির প্রশংসা করে বিদায় নিলেন।',
      ],
      seekh: 'অদ্ভুত প্রশ্নেরও উত্তর থাকে, শুধু সোজাসুজি নয়, বুদ্ধি দিয়ে দেখতে হয়। ভয় না পেয়ে শান্ত মনে ভাবো।',
    },
  },
  {
    slug: 'sone-ke-pankh-wala-hans',
    emoji: '🦢',
    minutes: 3,
    source: SRC.jataka,
    hi: {
      title: 'सोने के पंखों वाला हंस',
      paras: [
        'बहुत पहले एक ग़रीब औरत अपनी दो बेटियों के साथ एक छोटी-सी झोंपड़ी में रहती थी। उसका पति गुज़र चुका था और घर मुश्किल से चलता था। उसी इलाक़े की झील में एक सुंदर हंस रहता था, जिसके पंख सोने के थे। वह हंस पिछले जन्म में इसी परिवार का पिता था।',
        'हंस को अपने परिवार की ग़रीबी देखकर बहुत दुख होता। एक दिन वह झोंपड़ी के पास उतरा और बोला, "डरो मत, मैं तुम्हारी मदद करने आया हूँ। मैं हर बार आकर तुम्हें अपना एक सोने का पंख दूँगा। उसे बेचकर घर चलाना।" यह कहकर उसने एक पंख दे दिया।',
        'अब हंस समय-समय पर आता और एक पंख दे जाता। पंख बेचकर परिवार को अच्छा खाना और कपड़े मिलने लगे, और घर की हालत सुधर गई। पर धीरे-धीरे माँ के मन में लालच आने लगा। वह सोचती, "यह हंस कभी भी आना बंद कर सकता है। क्यों न एक ही बार में सारे पंख ले लूँ?"',
        'बेटियों ने माँ को बहुत समझाया कि ऐसा करना ठीक नहीं, पर माँ नहीं मानी। अगली बार जब हंस आया, तो माँ ने उसे पकड़ लिया और उसके सारे पंख नोच लिए। पर हैरानी की बात — जो पंख ज़बरदस्ती नोचे गए, वे सोने के नहीं रहे, बल्कि साधारण सफ़ेद पंख बन गए।',
        'बेचारा हंस उड़ भी नहीं पा रहा था। बेटियों ने उसकी देखभाल की, और कुछ समय बाद उसके नए पंख उग आए, पर वे अब साधारण सफ़ेद थे। हंस उड़कर चला गया और फिर कभी नहीं लौटा। माँ को अपनी ग़लती पर बहुत पछतावा हुआ, पर अब देर हो चुकी थी।',
      ],
      seekh: 'जो मिल रहा है, उसमें संतोष रखना चाहिए। लालच में सब कुछ एक साथ पाने की कोशिश करने से जो मिल रहा था, वह भी छिन जाता है।',
    },
    en: {
      title: 'The Swan with Golden Feathers',
      paras: [
        'Long ago, a poor woman lived with her two daughters in a small hut. Her husband had died, and the family could barely manage. In a lake nearby lived a beautiful swan whose feathers were made of gold. In his previous life, that swan had been the father of this very family.',
        'The swan was very sad to see his family so poor. One day he landed near the hut and said, "Do not be afraid, I have come to help you. Each time I come, I will give you one of my golden feathers. Sell it and run your home." Saying this, he gave them a feather.',
        'From then on the swan came from time to time and left a feather. By selling the feathers the family got good food and clothes, and life at home became better. But slowly greed crept into the mother\'s heart. She thought, "This swan may stop coming any day. Why not take all his feathers at once?"',
        'The daughters begged their mother not to do it, but she would not listen. The next time the swan came, the mother caught him and plucked out all his feathers. But — surprise! — the feathers pulled out by force did not stay golden. They turned into ordinary white feathers.',
        'The poor swan could not even fly. The daughters looked after him, and after some time new feathers grew, but now they were plain white. The swan flew away and never came back. The mother was deeply sorry for her mistake, but it was too late.',
      ],
      seekh: 'Be content with what you are given. Greed that tries to grab everything at once can take away even what you already had.',
    },
    hinglish: {
      title: 'Sone ke Pankhon Wala Hans',
      paras: [
        'Bahut pehle ek gareeb aurat apni do betiyon ke saath ek chhoti-si jhopdi mein rehti thi. Uska pati guzar chuka tha aur ghar mushkil se chalta tha. Usi ilaake ki jheel mein ek sundar hans rehta tha, jiske pankh sone ke the. Woh hans pichhle janam mein isi parivaar ka pita tha.',
        'Hans ko apne parivaar ki gareebi dekhkar bahut dukh hota. Ek din woh jhopdi ke paas utra aur bola, "Daro mat, main tumhari madad karne aaya hoon. Main har baar aakar tumhe apna ek sone ka pankh doonga. Use bechkar ghar chalaana." Yeh kehkar usne ek pankh de diya.',
        'Ab hans samay-samay par aata aur ek pankh de jaata. Pankh bechkar parivaar ko achha khaana aur kapde milne lage, aur ghar ki haalat sudhar gayi. Par dheere-dheere maa ke mann mein laalach aane laga. Woh sochti, "Yeh hans kabhi bhi aana band kar sakta hai. Kyun na ek hi baar mein saare pankh le loon?"',
        'Betiyon ne maa ko bahut samjhaaya ki aisa karna theek nahi, par maa nahi maani. Agli baar jab hans aaya, to maa ne use pakad liya aur uske saare pankh noch liye. Par hairaani ki baat — jo pankh zabardasti noche gaye, woh sone ke nahi rahe, balki saadharan safed pankh ban gaye.',
        'Bechaara hans ud bhi nahi pa raha tha. Betiyon ne uski dekhbhaal ki, aur kuch samay baad uske naye pankh ug aaye, par woh ab saadharan safed the. Hans udkar chala gaya aur phir kabhi nahi lauta. Maa ko apni galti par bahut pachhtaava hua, par ab der ho chuki thi.',
      ],
      seekh: 'Jo mil raha hai, usmein santosh rakhna chahiye. Laalach mein sab kuch ek saath paane ki koshish karne se jo mil raha tha, woh bhi chhin jaata hai.',
    },
    bn: {
      title: 'সোনার পালকের রাজহাঁস',
      paras: [
        'অনেক কাল আগে এক গরিব মহিলা তার দুই মেয়েকে নিয়ে একটা ছোট্ট কুঁড়েঘরে থাকত। তার স্বামী মারা গিয়েছিল, সংসার কোনোমতে চলত। কাছের এক হ্রদে থাকত এক সুন্দর রাজহাঁস, যার পালক ছিল সোনার। আগের জন্মে সেই হাঁসই ছিল এই পরিবারের বাবা।',
        'পরিবারের অভাব দেখে হাঁসের খুব কষ্ট হত। একদিন সে কুঁড়েঘরের কাছে নেমে বলল, "ভয় পেয়ো না, আমি তোমাদের সাহায্য করতে এসেছি। যতবার আসব, একটা করে সোনার পালক দেব। সেটা বেচে সংসার চালিয়ো।" বলে সে একটা পালক দিল।',
        'এরপর হাঁস মাঝে মাঝে এসে একটা করে পালক দিয়ে যেত। পালক বেচে পরিবার ভালো খাবার আর জামাকাপড় পেল, সংসারের অবস্থা ফিরল। কিন্তু ধীরে ধীরে মায়ের মনে লোভ ঢুকল। সে ভাবল, "হাঁসটা যে-কোনো দিন আসা বন্ধ করতে পারে। একবারেই সব পালক নিয়ে নিই না কেন?"',
        'মেয়েরা অনেক বোঝাল যে এটা ঠিক নয়, কিন্তু মা শুনল না। পরের বার হাঁস আসতেই মা তাকে ধরে সব পালক ছিঁড়ে নিল। কিন্তু আশ্চর্য — জোর করে ছেঁড়া পালকগুলো আর সোনার রইল না, সাধারণ সাদা পালক হয়ে গেল।',
        'বেচারা হাঁস উড়তেও পারছিল না। মেয়েরা তার যত্ন নিল, কিছুদিন পরে নতুন পালক গজাল, কিন্তু সেগুলো এবার সাধারণ সাদা। হাঁস উড়ে চলে গেল, আর কখনো ফেরেনি। মা নিজের ভুলের জন্য খুব আফসোস করল, কিন্তু তখন আর কিছু করার ছিল না।',
      ],
      seekh: 'যা পাচ্ছি, তাতে সন্তুষ্ট থাকা উচিত। লোভে একবারে সব পেতে চাইলে, যা পাচ্ছিলাম তাও হারাতে হয়।',
    },
  },
  {
    slug: 'budhiya-aur-kaddu',
    emoji: '🎃',
    minutes: 4,
    source: SRC.dadi,
    hi: {
      title: 'चल कद्दू टुनुक-टुनुक',
      paras: [
        'एक गाँव में एक बुढ़िया रहती थी। उसकी बेटी जंगल के उस पार दूसरे गाँव में ब्याही थी। एक दिन बुढ़िया ने सोचा, "बहुत दिन हो गए, बेटी से मिल आऊँ।" उसने लाठी उठाई और जंगल के रास्ते चल पड़ी।',
        'रास्ते में पहले एक सियार मिला। "बुढ़िया, बुढ़िया, मैं तुझे खाऊँगा!" बुढ़िया बोली, "अरे, मुझ सूखी हड्डी को खाकर क्या मिलेगा? मुझे बेटी के घर जाने दे, वहाँ से खा-पीकर मोटी-ताज़ी होकर लौटूँगी, तब खा लेना।" सियार मान गया। आगे चीता मिला, फिर शेर — बुढ़िया ने सबसे यही कहा और सब मान गए।',
        'बेटी के घर बुढ़िया ने ख़ूब आराम किया, ख़ूब खाया। जब लौटने का समय आया, तो उसने बेटी को जंगल के जानवरों की बात बताई। बेटी ने थोड़ा सोचा, फिर बाग़ से एक बड़ा-सा कद्दू तोड़ा, उसे अंदर से खोखला किया और बोली, "माँ, इसमें बैठ जाओ। यह लुढ़कते-लुढ़कते तुम्हें घर पहुँचा देगा।"',
        'बुढ़िया कद्दू में बैठ गई और बोली, "चल कद्दू टुनुक-टुनुक!" कद्दू लुढ़कने लगा। रास्ते में शेर ने पूछा, "कद्दू, कद्दू, बुढ़िया को देखा?" अंदर से आवाज़ आई, "कौन बुढ़िया, किसकी बुढ़िया? चल कद्दू टुनुक-टुनुक!" शेर ने रास्ता दे दिया। चीते के साथ भी यही हुआ।',
        'आख़िर में सियार मिला। वह चालाक था। उसने आवाज़ पहचान ली और कद्दू पर झपटकर उसे फोड़ दिया। बुढ़िया बाहर आई, पर घबराई नहीं। बोली, "अरे सियार, आँख में धूल गई है, ज़रा देख तो!" और मुट्ठी भर धूल उसकी आँखों में झोंक दी। सियार आँखें मलता रह गया और बुढ़िया भागकर सही-सलामत अपने घर पहुँच गई।',
      ],
      seekh: 'मुश्किल में घबराने के बजाय दिमाग़ से काम लें। हिम्मत और सूझ-बूझ हो, तो कमज़ोर भी बड़ी-बड़ी मुसीबतों से बच निकलता है।',
    },
    en: {
      title: 'The Old Woman and the Pumpkin',
      paras: [
        'In a village lived an old woman. Her daughter was married into another village on the far side of the forest. One day the old woman thought, "It has been so long — I should go and see my daughter." She picked up her walking stick and set off through the forest.',
        'On the way she first met a jackal. "Old woman, old woman, I am going to eat you!" The old woman said, "Oh, what will you get from eating my dry old bones? Let me go to my daughter\'s house. I will eat well there and come back nice and plump — then you can eat me." The jackal agreed. Further on she met a leopard, then a lion. She told them all the same thing, and they all agreed.',
        'At her daughter\'s house the old woman rested and ate to her heart\'s content. When it was time to go back, she told her daughter about the animals in the forest. The daughter thought for a moment, picked a huge pumpkin from the garden, hollowed it out and said, "Mother, sit inside this. It will roll you all the way home."',
        'The old woman sat in the pumpkin and said, "Roll on, pumpkin, roll roll roll!" The pumpkin began to roll. On the way the lion asked, "Pumpkin, pumpkin, have you seen the old woman?" A voice came from inside: "Which old woman, whose old woman? Roll on, pumpkin, roll roll roll!" The lion let it pass. The same thing happened with the leopard.',
        'Last of all came the jackal. He was clever. He recognised the voice, pounced on the pumpkin and broke it open. The old woman climbed out but did not panic. She said, "Oh jackal, there is dust in your eye — let me see!" and threw a fistful of dust into his eyes. While the jackal rubbed his eyes, the old woman ran off and reached her home safe and sound.',
      ],
      seekh: 'In trouble, use your head instead of panicking. With courage and quick thinking, even someone weak can escape big dangers.',
    },
    hinglish: {
      title: 'Chal Kaddu Tunuk-Tunuk',
      paras: [
        'Ek gaanv mein ek budhiya rehti thi. Uski beti jungle ke us paar doosre gaanv mein byaahi thi. Ek din budhiya ne socha, "Bahut din ho gaye, beti se mil aaoon." Usne laathi uthaayi aur jungle ke raaste chal padi.',
        'Raaste mein pehle ek siyaar mila. "Budhiya, budhiya, main tujhe khaaunga!" Budhiya boli, "Arre, mujh sookhi haddi ko khaakar kya milega? Mujhe beti ke ghar jaane de, wahan se kha-peekar moti-taazi hokar lautoongi, tab kha lena." Siyaar maan gaya. Aage cheeta mila, phir sher — budhiya ne sabse yahi kaha aur sab maan gaye.',
        'Beti ke ghar budhiya ne khoob aaraam kiya, khoob khaaya. Jab lautne ka samay aaya, to usne beti ko jungle ke jaanwaron ki baat bataayi. Beti ne thoda socha, phir baagh se ek bada-sa kaddu toda, use andar se khokhla kiya aur boli, "Maa, ismein baith jao. Yeh ludhakte-ludhakte tumhe ghar pahuncha dega."',
        'Budhiya kaddu mein baith gayi aur boli, "Chal kaddu tunuk-tunuk!" Kaddu ludhakne laga. Raaste mein sher ne poochha, "Kaddu, kaddu, budhiya ko dekha?" Andar se aawaaz aayi, "Kaun budhiya, kiski budhiya? Chal kaddu tunuk-tunuk!" Sher ne raasta de diya. Cheete ke saath bhi yahi hua.',
        'Aakhir mein siyaar mila. Woh chaalaak tha. Usne aawaaz pehchaan li aur kaddu par jhapatkar use phod diya. Budhiya bahar aayi, par ghabraayi nahi. Boli, "Arre siyaar, aankh mein dhool gayi hai, zara dekh to!" aur mutthi bhar dhool uski aankhon mein jhonk di. Siyaar aankhein malta reh gaya aur budhiya bhaagkar sahi-salaamat apne ghar pahunch gayi.',
      ],
      seekh: 'Mushkil mein ghabraane ke bajaaye dimaag se kaam lein. Himmat aur soojh-boojh ho, to kamzor bhi badi-badi musibaton se bach nikalta hai.',
    },
    bn: {
      title: 'বুড়ি আর লাউ — চল লাউ গড়গড়িয়ে',
      paras: [
        'এক গ্রামে এক বুড়ি থাকত। তার মেয়ের বিয়ে হয়েছিল জঙ্গলের ওপারের অন্য গ্রামে। একদিন বুড়ি ভাবল, "অনেক দিন হল, মেয়েকে দেখে আসি।" লাঠি হাতে সে জঙ্গলের পথে রওনা দিল।',
        'পথে প্রথমে দেখা এক শেয়ালের সঙ্গে। "বুড়ি, বুড়ি, তোকে খাব!" বুড়ি বলল, "আরে, আমার শুকনো হাড় খেয়ে কী পাবি? মেয়ের বাড়ি যেতে দে, সেখানে খেয়েদেয়ে মোটাসোটা হয়ে ফিরব, তখন খাস।" শেয়াল রাজি হল। তারপর চিতাবাঘ, তারপর সিংহ — বুড়ি সবাইকে একই কথা বলল, সবাই রাজি হল।',
        'মেয়ের বাড়িতে বুড়ি খুব আরাম করল, পেট ভরে খেল। ফেরার সময় সে মেয়েকে জঙ্গলের পশুদের কথা বলল। মেয়ে একটু ভেবে বাগান থেকে একটা মস্ত লাউ পাড়ল, ভেতরটা ফাঁপা করে বলল, "মা, এর ভেতরে বসো। এটা গড়াতে গড়াতে তোমায় বাড়ি পৌঁছে দেবে।"',
        'বুড়ি লাউয়ের ভেতরে বসে বলল, "চল লাউ গড়গড়িয়ে!" লাউ গড়াতে লাগল। পথে সিংহ জিজ্ঞেস করল, "লাউ, লাউ, বুড়িকে দেখেছিস?" ভেতর থেকে আওয়াজ এল, "কোন বুড়ি, কার বুড়ি? চল লাউ গড়গড়িয়ে!" সিংহ পথ ছেড়ে দিল। চিতাবাঘের বেলাতেও তাই হল।',
        'শেষে এল শেয়াল। সে ছিল চালাক। গলা চিনে ফেলে লাউয়ের ওপর ঝাঁপিয়ে সেটা ফাটিয়ে দিল। বুড়ি বেরিয়ে এল, কিন্তু ঘাবড়াল না। বলল, "আরে শেয়াল, তোর চোখে ধুলো পড়েছে, দেখি তো!" বলে এক মুঠো ধুলো তার চোখে ছুঁড়ে দিল। শেয়াল চোখ কচলাতে থাকল, আর বুড়ি ছুটে নিরাপদে বাড়ি পৌঁছে গেল।',
      ],
      seekh: 'বিপদে ভয় না পেয়ে বুদ্ধি খাটাও। সাহস আর বুদ্ধি থাকলে দুর্বলও বড় বিপদ থেকে বেঁচে যায়।',
    },
  },
];

export { moreStories5 };
