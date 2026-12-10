/**
 * K2 (HIGH-TRAFFIC-PLAN): "2026 mein Bharat ne Google par kya search kiya" — /year-in-search/2026/
 *
 * Skeleton built 24 Nov 2026. Google publishes "Year in Search" for India in early December.
 * RELEASE DAY CHECKLIST (same day Google publishes):
 *   1. Open the official India list (OFFICIAL_URL below; check the link still works, fix it if Google moved it).
 *   2. Fill `items` in each category: the query exactly as Google lists it (q) + OUR OWN one-line note
 *      in 4 languages (why it was searched). Take the topic, never Google's text. Leave a category's
 *      items empty if Google has no such list this year — it is then left out of the page.
 *   3. Set CHECKED to that date, set 'page:year-in-search-2026' in src/releases.mjs to that date, build, check, push.
 *   4. Web Story (J1) + FB post + IndexNow (the daily Action pings new pages by itself).
 * Rules: no copied text; names of people only as Google lists them, nothing personal or negative about them.
 */
export const YIS_YEAR = 2026;
export const OFFICIAL_URL = 'https://trends.withgoogle.com/year-in-search/2026/in/'; // checked 10 Dec 2026 (old trends.google.com link redirects here)
export const CHECKED = '2026-12-10';

// Each item: { q: 'query as Google lists it', note: { hi, en, hinglish, bn } }
// Filled 10 Dec 2026 from Google's official list (trends.withgoogle.com/year-in-search/2026/in/), names exactly as listed, top 10 each.
// Notes only where we are sure of the fact (overall list); other lists get our own one-line intro (catIntro).
export const YIS_CATS = [
  { key: 'overall', emoji: '🔥', items: [{"q": "Gold rate today", "note": {"hi": "सोने का भाव रोज़ बदलता है, और पूरे साल लोग इसे देखते रहे।", "en": "Gold prices change every day, and people kept checking them all year.", "hinglish": "Sone ka bhaav roz badalta hai, aur poore saal log ise dekhte rahe.", "bn": "সোনার দাম রোজ বদলায়, সারা বছর মানুষ তা দেখেছেন।"}}, {"q": "Indian Premier League", "note": {"hi": "हर साल की तरह IPL के मैच, स्कोर और टीमें।", "en": "As every year: IPL matches, scores and teams.", "hinglish": "Har saal ki tarah IPL ke match, score aur teams.", "bn": "প্রতি বছরের মতো IPL-এর ম্যাচ, স্কোর আর দল।"}}, {"q": "Women's Premier League", "note": {"hi": "महिला प्रीमियर लीग: महिला क्रिकेट की T20 लीग।", "en": "Women's Premier League: the T20 league for women's cricket.", "hinglish": "Mahila Premier League: mahila cricket ki T20 league.", "bn": "উইমেন্স প্রিমিয়ার লিগ: মহিলা ক্রিকেটের T20 লিগ।"}}, {"q": "FIFA World Cup", "note": {"hi": "2026 का फ़ुटबॉल विश्व कप, जो अमेरिका, कनाडा और मेक्सिको में हुआ।", "en": "The 2026 football World Cup, held in the USA, Canada and Mexico.", "hinglish": "2026 ka football World Cup, jo America, Canada aur Mexico mein hua.", "bn": "২০২৬ সালের ফুটবল বিশ্বকাপ, আমেরিকা, কানাডা ও মেক্সিকোতে।"}}, {"q": "NPCI", "note": {"hi": "UPI चलाने वाली संस्था; UPI से जुड़ी ख़बरें और नियम।", "en": "The body that runs UPI; news and rules about UPI.", "hinglish": "UPI chalane wali sanstha; UPI se judi khabrein aur niyam.", "bn": "যে সংস্থা UPI চালায়; UPI-র খবর ও নিয়ম।"}}, {"q": "Silver rate today", "note": {"hi": "सोने के साथ चाँदी के भाव भी रोज़ खोजे गए।", "en": "Silver prices were searched daily, along with gold.", "hinglish": "Sone ke saath chaandi ke bhaav bhi roz search hue.", "bn": "সোনার সঙ্গে রুপোর দামও রোজ খোঁজা হয়েছে।"}}, {"q": "T20 World Cup", "note": {"hi": "2026 का पुरुष T20 विश्व कप, भारत और श्रीलंका में।", "en": "The 2026 men's T20 World Cup, in India and Sri Lanka.", "hinglish": "2026 ka purush T20 World Cup, India aur Sri Lanka mein.", "bn": "২০২৬ সালের পুরুষদের T20 বিশ্বকাপ, ভারত ও শ্রীলঙ্কায়।"}}, {"q": "67", "note": {"hi": "\"6-7\" (सिक्स-सेवन): सोशल मीडिया पर चला एक मज़ाकिया ट्रेंड।", "en": "\"6-7\" (six-seven): a joke trend on social media.", "hinglish": "\"6-7\" (six-seven): social media par chala ek mazaakiya trend.", "bn": "\"৬-৭\" (সিক্স-সেভেন): সোশ্যাল মিডিয়ার একটি মজার ট্রেন্ড।"}}, {"q": "Google Gemini", "note": {"hi": "Google का AI असिस्टेंट।", "en": "Google's AI assistant.", "hinglish": "Google ka AI assistant.", "bn": "Google-এর AI সহকারী।"}}, {"q": "Claude", "note": {"hi": "Anthropic कंपनी का AI असिस्टेंट।", "en": "The AI assistant made by Anthropic.", "hinglish": "Anthropic company ka AI assistant.", "bn": "Anthropic কোম্পানির AI সহকারী।"}}] },
  { key: 'people', emoji: '👤', items: [{"q": "Vaibhav Sooryavanshi"}, {"q": "Manav Suthar"}, {"q": "Raghu Sharma"}, {"q": "Kartik Sharma"}, {"q": "Praful Hinge"}, {"q": "Cooper Connolly"}, {"q": "Sarfaraz Khan"}, {"q": "Sameer Rizvi"}, {"q": "Saransh Jain"}, {"q": "Mukul Choudhary"}] },
  { key: 'movies', emoji: '🎬', items: [{"q": "Dhurandhar: The Revenge"}, {"q": "Ramayana: Part 1"}, {"q": "Jailer 2"}, {"q": "Toxic"}, {"q": "Hanuman Ansh"}, {"q": "Obsession"}, {"q": "Border 2"}, {"q": "Drishyam: The Conclusion"}, {"q": "Mirzapur: The Movie"}, {"q": "The Odyssey"}] },
  { key: 'matches', emoji: '🏏', items: [{"q": "India vs New Zealand"}, {"q": "India vs Afghanistan"}, {"q": "India vs Sri Lanka"}, {"q": "India vs West Indies"}, {"q": "Royal Challengers Bengaluru vs Gujarat Titans"}, {"q": "South Africa vs New Zealand"}, {"q": "Royal Challengers Bengaluru vs Chennai Super Kings"}, {"q": "England vs Australia"}, {"q": "Bangladesh vs Pakistan"}, {"q": "Rajasthan Royals vs Delhi Capitals"}] },
  { key: 'travel', emoji: '🧳', items: [{"q": "Coorg"}, {"q": "Darjeeling"}, {"q": "Sri Lanka"}, {"q": "Indore"}, {"q": "Kashmir"}, {"q": "Varanasi"}, {"q": "London"}, {"q": "Japan"}, {"q": "Spiti Valley"}, {"q": "Goa"}] },
  { key: 'indianrecipes', emoji: '🍲', items: [{"q": "Panchamrit"}, {"q": "Ambali"}, {"q": "Akuri"}, {"q": "Dhaniya Panjiri"}, {"q": "Jhalmuri"}, {"q": "Chakali Bhajani"}, {"q": "Peri Peri Aloo Paratha"}, {"q": "Makhan Mishri"}, {"q": "Imli Ki Chutney"}, {"q": "Churma Ladoo"}] },
  { key: 'recipes', emoji: '🍰', items: [{"q": "Sushi"}, {"q": "Caramel Sauce"}, {"q": "Granola"}, {"q": "Guacamole"}, {"q": "Kimchi"}, {"q": "Overnight Oats"}, {"q": "Cheesecake"}, {"q": "Lasagna"}, {"q": "Sourdough Bread"}, {"q": "Gluten-Free Pizza Crust"}] },
  { key: 'newinterests', emoji: '🌱', items: [{"q": "Python programming tutorial"}, {"q": "Deep learning tutorials"}, {"q": "Best workout routines for beginners"}, {"q": "Crochet patterns for beginners"}, {"q": "Best aquarium fish for beginners"}, {"q": "Best coding challenges for beginners"}, {"q": "Best ukulele for beginners"}, {"q": "Guitar chords for beginners"}, {"q": "Chess strategies for beginners"}, {"q": "Yoga for beginners"}] },
  { key: 'meaning', emoji: '📖', items: [{"q": "67 meaning"}, {"q": "Delimitation meaning"}, {"q": "Ragebait meaning"}, {"q": "Epstein Files meaning"}, {"q": "Oligarch meaning"}, {"q": "Zionist meaning"}, {"q": "Dhurandhar meaning"}, {"q": "Snabbit meaning"}, {"q": "Vaste Gana Huiya meaning"}, {"q": "Clock it meaning"}] },
  { key: 'tips', emoji: '💡', items: [{"q": "Cybersecurity tips"}, {"q": "Remote work tips"}, {"q": "Public speaking tips"}, {"q": "Health tips"}, {"q": "Budget travel tips"}, {"q": "Hiking safety tips"}, {"q": "Energy saving tips"}, {"q": "Time management tips"}, {"q": "Greenhouse gardening tips"}, {"q": "Window cleaning tips"}] },
  { key: 'memes', emoji: '😂', items: [{"q": "67 meme"}, {"q": "Ravi Kishan meme"}, {"q": "Varun Dhawan meme"}, {"q": "Nihilist Penguin meme"}, {"q": "Santy Sharma iPhone meme"}, {"q": "Erling Haaland meme"}, {"q": "Lionel Messi meme"}, {"q": "Krrish Ka Gana Sunega meme"}, {"q": "Low Cortisol meme"}, {"q": "Bachcha Hai Tu Mera meme"}] },
];

export const YIS_UI = {
  hi: {
    nav: 'साल 2026 में क्या सर्च हुआ',
    title: (y) => `${y} में भारत ने Google पर क्या सर्च किया — पूरी लिस्ट हिंदी में | NextGrade`,
    h1: (y) => `🔍 ${y} में भारत ने Google पर क्या सर्च किया`,
    lead: (y) => `साल ${y} में भारत के लोगों ने Google पर किन चीज़ों को सबसे तेज़ी से खोजा — सोने-चाँदी के भाव, क्रिकेट और फ़ुटबॉल, फ़िल्में, घूमने की जगहें, रेसिपी, मीम और नए शब्दों के मतलब। Google की 11 लिस्ट, हिंदी में, हमारे छोटे नोट्स के साथ।`,
    cats: {"overall": "सबसे ज़्यादा ट्रेंड हुए सर्च", "people": "लोग", "movies": "फ़िल्में", "matches": "मैच", "travel": "घूमने की जगहें", "indianrecipes": "भारतीय रेसिपी", "recipes": "रेसिपी (विदेशी व्यंजन)", "newinterests": "नए शौक (शुरुआत करने वालों के लिए)", "meaning": "मतलब क्या है? (Meaning)", "tips": "टिप्स", "memes": "मीम"},
    catIntro: {"people": "इस लिस्ट में ज़्यादातर क्रिकेटर हैं। IPL और अंतरराष्ट्रीय मैचों के बाद लोगों ने उनके बारे में जानना चाहा।", "movies": "बड़े सीक्वल (जैसे Jailer 2, Border 2) और पौराणिक कहानियों वाली फ़िल्में इस साल सबसे आगे रहीं।", "matches": "भारत के अंतरराष्ट्रीय मैच और IPL के मुक़ाबले सबसे ज़्यादा खोजे गए।", "travel": "पहाड़, धार्मिक शहर और कुछ विदेशी जगहें: लिस्ट में हर तरह की जगह है।", "indianrecipes": "पंचामृत, धनिया पंजीरी और माखन मिश्री जैसे प्रसाद वाले व्यंजन ऊपर रहे; झालमुड़ी जैसा चटपटा नाश्ता भी।", "recipes": "ये वे विदेशी व्यंजन हैं जिन्हें लोग घर पर बनाना सीखना चाहते थे।", "newinterests": "कोडिंग, कसरत, संगीत और शौक: लोगों ने \"शुरुआत कैसे करें\" सबसे ज़्यादा पूछा।", "meaning": "नए शब्द और ख़बरों में आए शब्द, जिनका मतलब लोगों ने Google से पूछा।", "tips": "साइबर सुरक्षा से लेकर समय प्रबंधन तक, रोज़ के काम आसान बनाने वाले सुझाव।", "memes": "सोशल मीडिया पर पूरे साल चले मज़ेदार मीम।"},
    aboutH: 'यह लिस्ट कहाँ से आती है?',
    about: [
      "हर साल दिसंबर में Google \"Year in Search\" नाम से हर देश की लिस्ट जारी करता है। 2026 की भारत की लिस्ट 9 दिसंबर को आई। इसमें 11 हिस्से हैं: ट्रेंडिंग सर्च, लोग, फ़िल्में, मैच, घूमने की जगहें, भारतीय और विदेशी रेसिपी, मीम, नए शौक, शब्दों के मतलब और टिप्स।",
      'एक बात ध्यान रखने वाली है: यह लिस्ट "सबसे ज़्यादा सर्च हुई" चीज़ों की नहीं, बल्कि उन चीज़ों की होती है जिनकी खोज पिछले साल के मुकाबले सबसे तेज़ी से बढ़ी। इसलिए "WhatsApp" या "YouTube" जैसे शब्द, जो रोज़ करोड़ों बार खोजे जाते हैं, इसमें नहीं आते। इसमें वे चीज़ें आती हैं जो उस साल अचानक चर्चा में आईं — कोई बड़ा मैच, कोई नई फ़िल्म, कोई नया सरकारी नियम या कोई नया शब्द।',
    ],
    readH: 'इस लिस्ट को कैसे पढ़ें',
    read: ["इस साल की लिस्ट तीन बातें साफ़ बताती है। पहली, पैसा: \"Gold rate today\" और \"Silver rate today\" दोनों टॉप 10 में हैं, यानी लोग रोज़ भाव देख रहे थे। दूसरी, खेल: IPL, WPL, T20 विश्व कप और FIFA विश्व कप सब ऊपर हैं। तीसरी, AI: Google Gemini और Claude पहली बार भारत की टॉप 10 में आए।", "\"Meaning\" वाली लिस्ट साल की ख़बरों का आईना होती है: जब ख़बरों में कोई नया या मुश्किल शब्द आता है, लोग उसका मतलब ढूँढते हैं। \"नए शौक\" वाली लिस्ट बताती है कि लोग कुछ नया सीखना चाहते थे: Python, कसरत, गिटार, शतरंज और योग।"],
    oursH: 'NextGrade पर इससे जुड़ा क्या है',
    ours: 'अगर आप भी किसी फ़ॉर्म के लिए फ़ोटो छोटा करना, PDF बनाना या हिंदी में टाइप करना चाहते हैं, तो हमारे मुफ़्त टूल्स फ़ोन में ही चलते हैं — कोई लॉगिन नहीं। त्योहारों की तारीख़ें, शुभकामनाएँ और बच्चों के लिए पढ़ाई वाले पन्ने भी यहीं हैं।',
    sourceH: 'स्रोत',
    source: (y) => `सर्च की लिस्ट Google की "Year in Search ${y}" (भारत) से ली गई है। हर चीज़ के आगे लिखा कारण हमारा अपना है।`,
    official: 'Google की आधिकारिक लिस्ट देखें',
    checked: (d) => `आख़िरी बार जाँचा: ${d}`,
    faqH: 'अक्सर पूछे जाने वाले सवाल',
    faq: (y) => [
      [`${y} में भारत में Google पर नंबर 1 ट्रेंडिंग सर्च क्या था?`, "Google की लिस्ट में नंबर 1 पर \"Gold rate today\" (आज सोने का भाव) है। उसके बाद IPL, महिला प्रीमियर लीग, FIFA विश्व कप और NPCI हैं।"],
      [`${y} में भारत में Google पर सबसे ज़्यादा क्या सर्च हुआ?`, `ऊपर "सबसे ज़्यादा ट्रेंड हुए सर्च" वाली लिस्ट देखें। ये वे चीज़ें हैं जिनकी खोज ${y} में पिछले साल से सबसे ज़्यादा बढ़ी।`],
      ['Google Year in Search कब आता है?', 'आम तौर पर दिसंबर के पहले या दूसरे हफ़्ते में। हम लिस्ट उसी दिन यहाँ हिंदी में डाल देते हैं।'],
      ['"ट्रेंडिंग" और "सबसे ज़्यादा सर्च" में क्या फ़र्क है?', 'सबसे ज़्यादा सर्च में हमेशा वही रोज़ की चीज़ें रहती हैं (जैसे WhatsApp, मौसम)। ट्रेंडिंग में वे चीज़ें आती हैं जिनकी खोज उस साल अचानक बहुत बढ़ी।'],
      ['क्या यह लिस्ट हर राज्य के लिए अलग है?', 'Google की लिस्ट पूरे भारत की होती है। राज्य के हिसाब से रुझान Google Trends पर अलग से देखे जा सकते हैं।'],
    ],
  },
  en: {
    nav: 'What India searched in 2026',
    title: (y) => `What India Searched on Google in ${y} — Year in Search list explained | NextGrade`,
    h1: (y) => `🔍 What India searched on Google in ${y}`,
    lead: (y) => `What people in India searched for fastest on Google in ${y}: gold and silver prices, cricket and football, films, places to visit, recipes, memes and new word meanings. All 11 of Google's lists, with our short notes.`,
    cats: {"overall": "Top trending searches", "people": "People", "movies": "Films", "matches": "Matches", "travel": "Travel destinations", "indianrecipes": "Indian recipes", "recipes": "Recipes (from abroad)", "newinterests": "New interests (for beginners)", "meaning": "Meanings (\"What is…\")", "tips": "Tips", "memes": "Memes"},
    catIntro: {"people": "Most names on this list are cricketers; people looked them up after IPL and international matches.", "movies": "Big sequels (such as Jailer 2 and Border 2) and films based on myth and epic led the year.", "matches": "India's international matches and IPL games were searched the most.", "travel": "Hills, holy cities and a few places abroad: the list has every kind of trip.", "indianrecipes": "Prasad dishes such as panchamrit, dhaniya panjiri and makhan mishri led, along with a spicy snack, jhalmuri.", "recipes": "Dishes from abroad that people wanted to learn to make at home.", "newinterests": "Coding, exercise, music and hobbies: people most often asked how to start.", "meaning": "New words and words from the news that people asked Google to explain.", "tips": "From cyber safety to time management: tips that make daily life easier.", "memes": "The funny memes that ran on social media all year."},
    aboutH: 'Where does this list come from?',
    about: [
      "Every December Google publishes a \"Year in Search\" list for each country. India's 2026 list came out on 9 December. It has 11 parts: trending searches, people, films, matches, travel destinations, Indian and foreign recipes, memes, new interests, meanings and tips.",
      'One thing to keep in mind: the list is not of the things searched most, but of the things whose searches grew fastest compared with the year before. So words like "WhatsApp" or "YouTube", searched crores of times every day, never appear. What appears is what suddenly came into the news that year — a big match, a new film, a new government rule or a new word.',
    ],
    readH: 'How to read the list',
    read: ["This year's list says three things clearly. First, money: both \"Gold rate today\" and \"Silver rate today\" are in the top 10, so people checked prices every day. Second, sport: IPL, WPL, the T20 World Cup and the FIFA World Cup are all near the top. Third, AI: Google Gemini and Claude entered India's top 10 for the first time.", "The \"meaning\" list is a mirror of the year's news: when a new or hard word appears in the news, people look it up. The \"new interests\" list shows people wanted to learn something new: Python, workouts, guitar, chess and yoga."],
    oursH: 'What on NextGrade is related',
    ours: 'If you also need to shrink a photo for a form, make a PDF or type in Hindi, our free tools run on your phone with no login. Festival dates, wishes and study pages for children are here too.',
    sourceH: 'Source',
    source: (y) => `The search lists are from Google's "Year in Search ${y}" (India). The note next to each entry is our own.`,
    official: "See Google's official list",
    checked: (d) => `Last checked: ${d}`,
    faqH: 'Frequently asked questions',
    faq: (y) => [
      [`What was the No. 1 trending search on Google in India in ${y}?`, "No. 1 on Google's list is \"Gold rate today\". Next come the IPL, the Women's Premier League, the FIFA World Cup and NPCI."],
      [`What did India search most on Google in ${y}?`, `See the "Top trending searches" list above: these are the searches that grew most in ${y} compared with the year before.`],
      ['When does Google Year in Search come out?', 'Usually in the first or second week of December. We add the list here on the same day.'],
      ['What is the difference between "trending" and "most searched"?', 'The most-searched list is always the same everyday things (WhatsApp, weather). Trending shows what suddenly grew a lot that year.'],
      ['Is there a separate list for every state?', "Google's list is for all of India. Trends by state can be seen separately on Google Trends."],
    ],
  },
  hinglish: {
    nav: '2026 mein kya search hua',
    title: (y) => `${y} mein India ne Google par kya search kiya — poori list | NextGrade`,
    h1: (y) => `🔍 ${y} mein India ne Google par kya search kiya`,
    lead: (y) => `Saal ${y} mein India ke logon ne Google par kya sabse tezi se search kiya: sone-chaandi ke bhaav, cricket aur football, filmein, ghoomne ki jagahein, recipes, memes aur naye shabdon ke matlab. Google ki saari 11 lists, humare chhote notes ke saath.`,
    cats: {"overall": "Sabse zyada trend hue search", "people": "Log", "movies": "Filmein", "matches": "Matches", "travel": "Ghoomne ki jagahein", "indianrecipes": "Indian recipes", "recipes": "Recipes (videshi)", "newinterests": "Naye shauk (beginners ke liye)", "meaning": "Matlab kya hai? (Meaning)", "tips": "Tips", "memes": "Memes"},
    catIntro: {"people": "Is list mein zyadatar cricketers hain. IPL aur international match ke baad logon ne unke baare mein jaanna chaha.", "movies": "Bade sequel (jaise Jailer 2, Border 2) aur pauranik kahaniyon wali filmein is saal sabse aage rahin.", "matches": "India ke international match aur IPL ke muqable sabse zyada search hue.", "travel": "Pahad, dharmik shehar aur kuch videshi jagahein: list mein har tarah ki jagah hai.", "indianrecipes": "Panchamrit, dhaniya panjiri aur makhan mishri jaise prasad wale vyanjan upar rahe; jhalmuri jaisa chatpata nashta bhi.", "recipes": "Yeh woh videshi dishes hain jo log ghar par banana seekhna chahte the.", "newinterests": "Coding, exercise, music aur shauk: logon ne \"shuruaat kaise karein\" sabse zyada poochha.", "meaning": "Naye shabd aur khabron mein aaye shabd, jinka matlab logon ne Google se poochha.", "tips": "Cyber safety se lekar time management tak, roz ke kaam aasaan banane wale tips.", "memes": "Social media par poore saal chale mazedaar memes."},
    aboutH: 'Yeh list kahan se aati hai?',
    about: [
      "Har saal December mein Google \"Year in Search\" naam se har desh ki list nikaalta hai. 2026 ki India ki list 9 December ko aayi. Ismein 11 hisse hain: trending search, log, filmein, match, ghoomne ki jagahein, Indian aur videshi recipes, memes, naye shauk, shabdon ke matlab aur tips.",
      'Ek baat dhyaan rakhne wali hai: yeh list "sabse zyada search hui" cheezon ki nahi, balki un cheezon ki hoti hai jinki khoj pichhle saal ke muqable sabse tezi se badhi. Isliye "WhatsApp" ya "YouTube" jaise shabd, jo roz karodon baar search hote hain, ismein nahi aate. Ismein woh cheezein aati hain jo us saal achanak charcha mein aayin — koi bada match, koi nayi film, koi naya sarkari niyam ya koi naya shabd.',
    ],
    readH: 'Is list ko kaise padhein',
    read: ["Is saal ki list teen baatein saaf batati hai. Pehli, paisa: \"Gold rate today\" aur \"Silver rate today\" dono top 10 mein hain, yaani log roz bhaav dekh rahe the. Doosri, khel: IPL, WPL, T20 World Cup aur FIFA World Cup sab upar hain. Teesri, AI: Google Gemini aur Claude pehli baar India ke top 10 mein aaye.", "\"Meaning\" wali list saal ki khabron ka aaina hoti hai: jab khabron mein koi naya ya mushkil shabd aata hai, log uska matlab dhoondhte hain. \"Naye shauk\" wali list batati hai ki log kuch naya seekhna chahte the: Python, workout, guitar, chess aur yoga."],
    oursH: 'NextGrade par isse juda kya hai',
    ours: 'Agar aapko bhi kisi form ke liye photo chhota karna hai, PDF banana hai ya Hindi mein type karna hai, to hamare free tools phone mein hi chalte hain — koi login nahi. Tyohaaron ki tareekhein, wishes aur bachchon ke padhai wale page bhi yahin hain.',
    sourceH: 'Source',
    source: (y) => `Search ki list Google ki "Year in Search ${y}" (India) se li gayi hai. Har entry ke aage likha kaaran hamara apna hai.`,
    official: 'Google ki official list dekhein',
    checked: (d) => `Aakhri baar check kiya: ${d}`,
    faqH: 'Aksar poochhe jaane wale sawaal',
    faq: (y) => [
      [`${y} mein India mein Google par number 1 trending search kya tha?`, "Google ki list mein number 1 par \"Gold rate today\" hai. Uske baad IPL, Women's Premier League, FIFA World Cup aur NPCI hain."],
      [`${y} mein India mein Google par sabse zyada kya search hua?`, `Upar "Sabse zyada trend hue search" wali list dekhein. Yeh woh cheezein hain jinki khoj ${y} mein pichhle saal se sabse zyada badhi.`],
      ['Google Year in Search kab aata hai?', 'Aam taur par December ke pehle ya doosre hafte mein. Hum list usi din yahan daal dete hain.'],
      ['"Trending" aur "sabse zyada search" mein kya farq hai?', 'Sabse zyada search mein hamesha wahi roz ki cheezein rehti hain (WhatsApp, mausam). Trending mein woh aata hai jiski khoj us saal achanak bahut badhi.'],
      ['Kya har state ki list alag hai?', 'Google ki list poore India ki hoti hai. State ke hisaab se trend Google Trends par alag se dekh sakte hain.'],
    ],
  },
  bn: {
    nav: '২০২৬-এ কী সার্চ হল',
    title: (y) => `${y} সালে ভারত Google-এ কী সার্চ করল — পুরো তালিকা বাংলায় | NextGrade`,
    h1: (y) => `🔍 ${y} সালে ভারত Google-এ কী সার্চ করল`,
    lead: (y) => `${y} সালে ভারতের মানুষ Google-এ সবচেয়ে দ্রুত কী খুঁজেছেন: সোনা-রুপোর দাম, ক্রিকেট ও ফুটবল, সিনেমা, বেড়ানোর জায়গা, রেসিপি, মিম আর নতুন শব্দের মানে। Google-এর ১১টি তালিকা, আমাদের ছোট নোটসহ।`,
    cats: {"overall": "সবচেয়ে বেশি ট্রেন্ড করা সার্চ", "people": "মানুষ", "movies": "সিনেমা", "matches": "ম্যাচ", "travel": "বেড়ানোর জায়গা", "indianrecipes": "ভারতীয় রেসিপি", "recipes": "রেসিপি (বিদেশি)", "newinterests": "নতুন শখ (শুরু করার জন্য)", "meaning": "মানে কী? (Meaning)", "tips": "টিপস", "memes": "মিম"},
    catIntro: {"people": "এই তালিকার বেশিরভাগই ক্রিকেটার। IPL আর আন্তর্জাতিক ম্যাচের পর মানুষ তাঁদের সম্পর্কে জানতে চেয়েছেন।", "movies": "বড় সিক্যুয়েল (যেমন Jailer 2, Border 2) আর পৌরাণিক গল্পের সিনেমা এ বছর এগিয়ে ছিল।", "matches": "ভারতের আন্তর্জাতিক ম্যাচ আর IPL-এর খেলা সবচেয়ে বেশি খোঁজা হয়েছে।", "travel": "পাহাড়, তীর্থনগরী আর কিছু বিদেশের জায়গা: তালিকায় সব রকম জায়গা আছে।", "indianrecipes": "পঞ্চামৃত, ধনিয়া পঞ্জিরি, মাখন মিশ্রির মতো প্রসাদের পদ এগিয়ে ছিল; সঙ্গে ঝালমুড়িও।", "recipes": "যে বিদেশি পদগুলো মানুষ বাড়িতে বানাতে শিখতে চেয়েছেন।", "newinterests": "কোডিং, ব্যায়াম, গান আর শখ: মানুষ সবচেয়ে বেশি জানতে চেয়েছেন কীভাবে শুরু করবেন।", "meaning": "নতুন শব্দ আর খবরে আসা শব্দ, যার মানে মানুষ Google-এ খুঁজেছেন।", "tips": "সাইবার সুরক্ষা থেকে সময় ব্যবস্থাপনা: রোজকার কাজ সহজ করার টিপস।", "memes": "সারা বছর সোশ্যাল মিডিয়ায় চলা মজার মিম।"},
    aboutH: 'এই তালিকা কোথা থেকে আসে?',
    about: [
      "প্রতি ডিসেম্বরে Google প্রতিটি দেশের জন্য \"Year in Search\" তালিকা প্রকাশ করে। ভারতের 2026 সালের তালিকা এসেছে ৯ ডিসেম্বর। এতে ১১টি ভাগ: ট্রেন্ডিং সার্চ, মানুষ, সিনেমা, ম্যাচ, বেড়ানোর জায়গা, ভারতীয় ও বিদেশি রেসিপি, মিম, নতুন শখ, শব্দের মানে আর টিপস।",
      'একটা কথা মনে রাখার মতো: এই তালিকা "সবচেয়ে বেশি সার্চ হওয়া" জিনিসের নয়, বরং যেগুলোর খোঁজ আগের বছরের তুলনায় সবচেয়ে দ্রুত বেড়েছে তাদের। তাই "WhatsApp" বা "YouTube"-এর মতো শব্দ, যা রোজ কোটি কোটি বার খোঁজা হয়, এতে আসে না। আসে সেই জিনিস যা সেই বছর হঠাৎ আলোচনায় এসেছে — বড় কোনো ম্যাচ, নতুন সিনেমা, নতুন সরকারি নিয়ম বা নতুন কোনো শব্দ।',
    ],
    readH: 'তালিকাটা কীভাবে পড়বেন',
    read: ["এ বছরের তালিকা তিনটি কথা পরিষ্কার বলে। এক, টাকা: \"Gold rate today\" আর \"Silver rate today\" দুটোই সেরা ১০-এ, মানে মানুষ রোজ দাম দেখেছেন। দুই, খেলা: IPL, WPL, T20 বিশ্বকাপ আর FIFA বিশ্বকাপ সবই ওপরে। তিন, AI: Google Gemini আর Claude প্রথমবার ভারতের সেরা ১০-এ এসেছে।", "\"Meaning\" তালিকা বছরের খবরের আয়না: খবরে নতুন বা কঠিন শব্দ এলে মানুষ তার মানে খোঁজেন। \"নতুন শখ\" তালিকা দেখায় মানুষ নতুন কিছু শিখতে চেয়েছেন: Python, ব্যায়াম, গিটার, দাবা আর যোগ।"],
    oursH: 'NextGrade-এ এর সঙ্গে কী যুক্ত',
    ours: 'আপনারও যদি কোনো ফর্মের জন্য ছবি ছোট করতে, PDF বানাতে বা হিন্দিতে টাইপ করতে হয়, আমাদের বিনামূল্যের টুলগুলো ফোনেই চলে — কোনো লগইন নেই। উৎসবের তারিখ, শুভেচ্ছা আর ছোটদের পড়াশোনার পাতাও এখানেই।',
    sourceH: 'উৎস',
    source: (y) => `সার্চের তালিকা Google-এর "Year in Search ${y}" (ভারত) থেকে নেওয়া। প্রতিটির পাশে লেখা কারণ আমাদের নিজের।`,
    official: 'Google-এর অফিসিয়াল তালিকা দেখুন',
    checked: (d) => `শেষ যাচাই: ${d}`,
    faqH: 'প্রায়ই জিজ্ঞাসিত প্রশ্ন',
    faq: (y) => [
      [`${y} সালে ভারতে Google-এ এক নম্বর ট্রেন্ডিং সার্চ কী ছিল?`, "Google-এর তালিকায় এক নম্বরে \"Gold rate today\" (আজকের সোনার দাম)। তারপর IPL, উইমেন্স প্রিমিয়ার লিগ, FIFA বিশ্বকাপ আর NPCI।"],
      [`${y} সালে ভারতে Google-এ সবচেয়ে বেশি কী সার্চ হয়েছে?`, `ওপরে "সবচেয়ে বেশি ট্রেন্ড করা সার্চ" তালিকা দেখুন। এগুলোর খোঁজ ${y}-এ আগের বছরের তুলনায় সবচেয়ে বেশি বেড়েছে।`],
      ['Google Year in Search কবে আসে?', 'সাধারণত ডিসেম্বরের প্রথম বা দ্বিতীয় সপ্তাহে। আমরা সেদিনই তালিকাটা এখানে দিয়ে দিই।'],
      ['"ট্রেন্ডিং" আর "সবচেয়ে বেশি সার্চ"-এর পার্থক্য কী?', 'সবচেয়ে বেশি সার্চে সবসময় রোজকার একই জিনিস থাকে (WhatsApp, আবহাওয়া)। ট্রেন্ডিংয়ে আসে যার খোঁজ সেই বছর হঠাৎ অনেক বেড়েছে।'],
      ['প্রতিটি রাজ্যের কি আলাদা তালিকা আছে?', 'Google-এর তালিকা গোটা ভারতের। রাজ্য অনুযায়ী ট্রেন্ড Google Trends-এ আলাদা করে দেখা যায়।'],
    ],
  },
};
