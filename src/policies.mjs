// Privacy Policy, Terms of Use and Disclaimer in all 4 languages (user 3 Dec 2026: "privacy policy wala page
// check karo, footer hindi me content english me q … same terms me v hai"). Before this there was one
// English page with Hindi page chrome. Each language now gets its own page at P(L, path), with its own header/footer.
// English is the reference text; the others say the same thing (no extra promises).

const A = (href, text) => `<a href="${href}" rel="nofollow">${text}</a>`;
const ADS = 'https://www.google.com/settings/ads';
const CHOICES = 'https://www.aboutads.info/choices/';
const PARTNER = 'https://policies.google.com/technologies/partner-sites';
const CFWA = 'https://www.cloudflare.com/web-analytics/';
const GAOPT = 'https://tools.google.com/dlpage/gaoptout';

export const POLICY = {
  en: {
    updated: 'Last updated',
    privacy: {
      title: 'Privacy Policy',
      desc: 'NextGrade privacy policy: what information is collected, cookies, Google AdSense ads, analytics, and how our photo and PDF tools keep your files on your device.',
      html: ({ email, tools, P }) => `<p>This Privacy Policy explains how NextGrade ("we", "us") at nextgrade.in handles information when you use this website in any language (Hindi, English, Hinglish or Bengali), including the games under nextgrade.in/games/. Our apps on nextgrade.in subdomains (for example hisab.nextgrade.in) have their own privacy pages that apply in addition to this one.</p>
<h2>Information we collect</h2>
<p>We do not ask you to create an account on this website and we do not collect your name, email or phone number unless you choose to email us. We have no server or database that stores your information. The Wish Card Maker works entirely in your browser: the names and message you type are not sent to us or stored by us. A name you add to a share link (for example ?from=Rahul) stays only in that link. Games save your best score and chosen language only on your own device.</p>
<p>Like most websites, our hosting provider (GitHub Pages) and content delivery network (Cloudflare) may record standard technical information such as IP address, browser type and the pages requested, for security and to keep the service running.</p>
<h2>Cookies and advertising</h2>
<p>We use Google AdSense to show ads. Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this website or other websites. Google's use of advertising cookies enables it and its partners to serve ads to you based on your visit to this site and/or other sites on the Internet.</p>
<p>You may opt out of personalised advertising by visiting ${A(ADS, 'Google Ads Settings')}. You can also opt out of some third-party vendors' use of cookies for personalised advertising at ${A(CHOICES, 'www.aboutads.info')}. Learn more about ${A(PARTNER, 'how Google uses information from sites that use its services')}.</p>
<p>Where required by law (for example for visitors in the EEA, UK or Switzerland), Google will show a consent message before using cookies for ads.</p>
<h2>Visitor statistics</h2>
<p>To understand which pages are useful, we use Cloudflare Web Analytics. It does not use cookies or local storage, does not track you across websites and does not collect personal information — it only counts page views, the country, the type of device and browser, and page load speed, in aggregate. See ${A(CFWA, 'Cloudflare Web Analytics')}.</p>
<p>We also use <strong>Google Analytics</strong> to count how many different people visit (for example: number of users, city or country, phone or computer, and which pages they read). Google Analytics uses cookies for this. It does not receive the names or messages you type into wish links, cards or games. You can block it with your browser's privacy settings, an ad blocker or the ${A(GAOPT, 'Google Analytics opt-out add-on')}; the site works the same.</p>
${tools ? `<h2>Photo and document tools</h2>
<p>The tools under <a href="/tools/">nextgrade.in/tools/</a> (for example the image and PDF compressors, JPG to PDF, PDF merge, image resizer, signature maker, Aadhaar/PAN card print, QR code maker, typing test and passport photo maker) run entirely inside your browser. The photos, documents and text you choose or type are processed on your device and are never uploaded to us or to any server; the result is saved only to your device. Some tools download their library or model files from nextgrade.in once and may keep them for offline use.</p>
` : ''}<h2>Children</h2>
<p>This website is for a general audience. Our kids learning pages are meant to be used by parents and teachers together with children; they do not ask for any personal information. We do not knowingly collect personal information from children under 13.</p>
<h2>Links to other sites</h2>
<p>Our pages may link to other websites. We are not responsible for their content or privacy practices.</p>
<h2>Changes</h2>
<p>We may update this policy from time to time; the date at the top shows the latest version.</p>
<h2>Contact</h2>
<p>Questions about this policy: <a href="mailto:${email}">${email}</a> or our <a href="${P('/contact/')}">contact page</a>.</p>`,
    },
    terms: {
      title: 'Terms of Use',
      desc: 'Terms of use for the NextGrade website, free tools, games and apps: using our content, accuracy, acceptable use and contact.',
      html: ({ email, P }) => `<p>By using nextgrade.in in any language, including its tools and games, you agree to these terms.</p>
<h2>Use of content</h2>
<p>You may read and share our pages and the wishes on them for personal, non-commercial use. Please link back to the page instead of copying whole articles. Greeting cards and images you make with our card makers are yours to share.</p>
<h2>Accuracy</h2>
<p>We work hard to keep information correct, but traditions vary by region and family, festival dates that follow the lunar calendar change every year, and government rules and tax slabs change too. Please confirm anything important with your local panchang or the official source. See our <a href="${P('/disclaimer/')}">Disclaimer</a>.</p>
<h2>Our tools, apps and games</h2>
<p>Our tools, apps and games are free and provided "as is", without warranty. Your files are processed on your own device; keep your own copies and backups of anything important.</p>
<h2>Acceptable use</h2>
<p>Do not use our tools to create cards, messages or documents that are abusive, hateful, misleading or illegal. Documents such as rent receipts, salary slips or biodata must contain true information — never use them to deceive anyone or for fraud. You are responsible for what you create and share.</p>
<h2>Advertising and other websites</h2>
<p>NextGrade is free because some pages show ads from Google AdSense. Ads are marked as ads and are chosen by Google, not by us; we never let an ad change what a page says. Pages made for children do not show ads. Our pages link to other websites (for example government portals) only to help you; we are not responsible for their content or privacy practices.</p>
<h2>Law</h2>
<p>These terms are governed by the laws of India.</p>
<h2>Changes and contact</h2>
<p>We may change these terms at any time; the date at the top shows the latest version. Questions: <a href="mailto:${email}">${email}</a>.</p>`,
    },
    disclaimer: {
      title: 'Disclaimer',
      desc: 'Disclaimer for NextGrade: festival and religious information, calculators and government guides, health notes, and third-party ads and links.',
      html: ({ email }) => `<p>Everything on NextGrade, in every language, is for general information only.</p>
<h2>Festivals and religious traditions</h2>
<p>Traditions, rituals and beliefs differ by region, community and family. Dates and muhurat of festivals that follow the lunar calendar change every year and can differ by place — confirm exact dates and timings with your local panchang, priest, gurdwara, mosque or church. Islamic dates depend on moon sighting and are shown as expected dates.</p>
<h2>Calculators and government guides</h2>
<p>Our calculators (EMI, tax, salary, GST and others) give estimates based on the rules named on each page. They are not financial, tax or legal advice. Government rules, fees and forms change — always check the official website or a qualified professional before a big decision.</p>
<h2>Health</h2>
<p>Home remedies, pranayam, fasting and other health-related notes are general information, not medical advice. Ask a doctor before trying them, especially if you are ill, pregnant, elderly or taking medicine.</p>
<h2>Ads and other websites</h2>
<p>This site shows ads from Google AdSense. We do not choose individual ads and are not responsible for the content of third-party ads or linked websites.</p>
<p>Found a mistake? Write to <a href="mailto:${email}">${email}</a> and we will fix it.</p>`,
    },
  },

  hi: {
    updated: 'आख़िरी बार अपडेट',
    privacy: {
      title: 'प्राइवेसी पॉलिसी',
      desc: 'NextGrade की प्राइवेसी पॉलिसी — कौन-सी जानकारी ली जाती है, कुकीज़, Google AdSense विज्ञापन, एनालिटिक्स, और हमारे फ़ोटो/PDF टूल्स आपकी फ़ाइल आपके ही फ़ोन में कैसे रखते हैं।',
      html: ({ email, tools, P }) => `<p>यह प्राइवेसी पॉलिसी बताती है कि NextGrade ("हम") nextgrade.in पर — किसी भी भाषा (हिंदी, English, Hinglish या বাংলা) में और nextgrade.in/games/ के गेम्स में — आपकी जानकारी के साथ क्या करता है। nextgrade.in के सब-डोमेन वाले ऐप्स (जैसे hisab.nextgrade.in) की अपनी प्राइवेसी पेज भी हैं, जो इसके साथ लागू होती हैं।</p>
<h2>हम कौन-सी जानकारी लेते हैं</h2>
<p>इस वेबसाइट पर हम आपसे कोई अकाउंट नहीं बनवाते, और आपका नाम, ईमेल या फ़ोन नंबर नहीं लेते — जब तक आप ख़ुद हमें ईमेल न करें। हमारे पास कोई सर्वर या डेटाबेस नहीं है जो आपकी जानकारी रखे। Wish Card Maker पूरी तरह आपके ब्राउज़र में चलता है: आप जो नाम और संदेश लिखते हैं, वे न हमारे पास आते हैं, न हम उन्हें रखते हैं। शेयर लिंक में जोड़ा गया नाम (जैसे ?from=Rahul) सिर्फ़ उसी लिंक में रहता है। गेम्स आपका बेस्ट स्कोर और चुनी हुई भाषा सिर्फ़ आपके अपने डिवाइस पर सेव करते हैं।</p>
<p>ज़्यादातर वेबसाइटों की तरह, हमारी होस्टिंग (GitHub Pages) और CDN (Cloudflare) सुरक्षा और सेवा चलाए रखने के लिए सामान्य तकनीकी जानकारी — जैसे IP एड्रेस, ब्राउज़र का प्रकार और कौन-से पेज खोले गए — दर्ज कर सकते हैं।</p>
<h2>कुकीज़ और विज्ञापन</h2>
<p>हम विज्ञापन दिखाने के लिए Google AdSense का इस्तेमाल करते हैं। Google समेत थर्ड-पार्टी कंपनियाँ कुकीज़ के ज़रिए आपकी इस या दूसरी वेबसाइटों पर पिछली विज़िट के आधार पर विज्ञापन दिखाती हैं। Google की विज्ञापन कुकीज़ से Google और उसके पार्टनर आपकी इस साइट और/या इंटरनेट की दूसरी साइटों की विज़िट के आधार पर आपको विज्ञापन दिखा पाते हैं।</p>
<p>पर्सनलाइज़्ड विज्ञापन बंद करने के लिए ${A(ADS, 'Google Ads Settings')} पर जाएँ। कुछ थर्ड-पार्टी कंपनियों की कुकीज़ ${A(CHOICES, 'www.aboutads.info')} से भी बंद की जा सकती हैं। ${A(PARTNER, 'Google हमारी जैसी साइटों से मिली जानकारी कैसे इस्तेमाल करता है')} — यहाँ पढ़ें।</p>
<p>जहाँ क़ानून ज़रूरी बनाता है (जैसे EEA, UK या स्विट्ज़रलैंड के विज़िटर्स के लिए), वहाँ Google विज्ञापन कुकीज़ से पहले आपकी अनुमति माँगता है।</p>
<h2>विज़िटर्स की गिनती</h2>
<p>कौन-से पेज काम के हैं, यह समझने के लिए हम Cloudflare Web Analytics इस्तेमाल करते हैं। यह कुकीज़ या लोकल स्टोरेज इस्तेमाल नहीं करता, आपको दूसरी वेबसाइटों पर ट्रैक नहीं करता और कोई निजी जानकारी नहीं लेता — सिर्फ़ कुल पेज व्यू, देश, डिवाइस और ब्राउज़र का प्रकार और पेज की स्पीड गिनता है। देखें ${A(CFWA, 'Cloudflare Web Analytics')}।</p>
<p>हम <strong>Google Analytics</strong> भी इस्तेमाल करते हैं, ताकि पता चले कि कितने अलग-अलग लोग आते हैं (जैसे: यूज़र्स की संख्या, शहर या देश, फ़ोन या कंप्यूटर, और कौन-से पेज पढ़े गए)। इसके लिए Google Analytics कुकीज़ इस्तेमाल करता है। विश लिंक, कार्ड या गेम्स में आपके लिखे नाम या संदेश उसे नहीं मिलते। आप इसे ब्राउज़र की प्राइवेसी सेटिंग, ऐड-ब्लॉकर या ${A(GAOPT, 'Google Analytics opt-out add-on')} से रोक सकते हैं; साइट वैसे ही चलेगी।</p>
${tools ? `<h2>फ़ोटो और डॉक्यूमेंट टूल्स</h2>
<p><a href="${P('/tools/')}">nextgrade.in/tools/</a> के टूल्स (जैसे फ़ोटो और PDF कंप्रेसर, JPG से PDF, PDF मर्ज, इमेज रीसाइज़र, सिग्नेचर मेकर, आधार/PAN कार्ड प्रिंट, QR कोड मेकर, टाइपिंग टेस्ट और पासपोर्ट फ़ोटो मेकर) पूरी तरह आपके ब्राउज़र में चलते हैं। आप जो फ़ोटो, डॉक्यूमेंट या टेक्स्ट चुनते या लिखते हैं, वह आपके ही डिवाइस पर प्रोसेस होता है और कभी हमारे या किसी सर्वर पर अपलोड नहीं होता; नतीजा सिर्फ़ आपके डिवाइस पर सेव होता है। कुछ टूल्स अपनी लाइब्रेरी या मॉडल फ़ाइलें एक बार nextgrade.in से डाउनलोड करके ऑफ़लाइन इस्तेमाल के लिए रख सकते हैं।</p>
` : ''}<h2>बच्चे</h2>
<p>यह वेबसाइट सभी के लिए है। बच्चों की पढ़ाई वाले पेज माता-पिता और टीचर बच्चों के साथ इस्तेमाल करें, इसके लिए बने हैं; वे कोई निजी जानकारी नहीं माँगते। हम जान-बूझकर 13 साल से छोटे बच्चों की कोई निजी जानकारी नहीं लेते।</p>
<h2>दूसरी वेबसाइटों के लिंक</h2>
<p>हमारे पेजों पर दूसरी वेबसाइटों के लिंक हो सकते हैं। उनके कंटेंट या प्राइवेसी के लिए हम ज़िम्मेदार नहीं हैं।</p>
<h2>बदलाव</h2>
<p>हम समय-समय पर यह पॉलिसी अपडेट कर सकते हैं; ऊपर लिखी तारीख़ नया वर्ज़न बताती है।</p>
<h2>संपर्क</h2>
<p>इस पॉलिसी से जुड़े सवाल: <a href="mailto:${email}">${email}</a> या हमारा <a href="${P('/contact/')}">संपर्क पेज</a>।</p>`,
    },
    terms: {
      title: 'इस्तेमाल की शर्तें',
      desc: 'NextGrade वेबसाइट, मुफ़्त टूल्स, गेम्स और ऐप्स के इस्तेमाल की शर्तें — कंटेंट का इस्तेमाल, जानकारी की सटीकता, सही इस्तेमाल और संपर्क।',
      html: ({ email, P }) => `<p>nextgrade.in को किसी भी भाषा में — इसके टूल्स और गेम्स समेत — इस्तेमाल करके आप इन शर्तों से सहमत होते हैं।</p>
<h2>कंटेंट का इस्तेमाल</h2>
<p>आप हमारे पेज और उन पर दी गई शुभकामनाएँ निजी, बिना-कमाई वाले इस्तेमाल के लिए पढ़ और शेयर कर सकते हैं। पूरा लेख कॉपी करने की बजाय पेज का लिंक दें। हमारे कार्ड मेकर से बनाए कार्ड और इमेज आपके हैं, उन्हें शेयर करें।</p>
<h2>जानकारी की सटीकता</h2>
<p>हम जानकारी सही रखने की पूरी कोशिश करते हैं, लेकिन परंपराएँ इलाक़े और परिवार के हिसाब से बदलती हैं, चंद्र कैलेंडर वाले त्योहारों की तारीख़ हर साल बदलती है, और सरकारी नियम व टैक्स स्लैब भी बदलते हैं। ज़रूरी बात अपने स्थानीय पंचांग या आधिकारिक स्रोत से ज़रूर पक्की करें। हमारा <a href="${P('/disclaimer/')}">डिस्क्लेमर</a> देखें।</p>
<h2>हमारे टूल्स, ऐप्स और गेम्स</h2>
<p>हमारे टूल्स, ऐप्स और गेम्स मुफ़्त हैं और "जैसे हैं वैसे" दिए जाते हैं, बिना किसी वारंटी के। आपकी फ़ाइलें आपके ही डिवाइस पर प्रोसेस होती हैं; ज़रूरी चीज़ों की कॉपी और बैकअप ख़ुद रखें।</p>
<h2>सही इस्तेमाल</h2>
<p>हमारे टूल्स से अपमानजनक, नफ़रत फैलाने वाले, गुमराह करने वाले या गैरक़ानूनी कार्ड, संदेश या डॉक्यूमेंट न बनाएँ। किराया रसीद, सैलरी स्लिप या बायोडाटा जैसे डॉक्यूमेंट में सही जानकारी ही भरें — किसी को धोखा देने या फ़्रॉड के लिए कभी इस्तेमाल न करें। आप जो बनाते और शेयर करते हैं, उसकी ज़िम्मेदारी आपकी है।</p>
<h2>विज्ञापन और दूसरी वेबसाइटें</h2>
<p>NextGrade मुफ़्त है, क्योंकि कुछ पेजों पर Google AdSense के विज्ञापन दिखते हैं। विज्ञापन Google चुनता है, हम नहीं; किसी विज्ञापन की वजह से पेज की जानकारी नहीं बदलती। बच्चों के लिए बने पेजों पर विज्ञापन नहीं दिखते। हमारे पेज दूसरी वेबसाइटों (जैसे सरकारी पोर्टल) से केवल आपकी मदद के लिए जुड़ते हैं; उनकी सामग्री या निजता नियमों की ज़िम्मेदारी हमारी नहीं है।</p>
<h2>कानून</h2>
<p>ये शर्तें भारत के कानूनों के अनुसार हैं।</p>
<h2>बदलाव और संपर्क</h2>
<p>हम ये शर्तें कभी भी बदल सकते हैं; ऊपर लिखी तारीख़ नया वर्ज़न बताती है। सवाल: <a href="mailto:${email}">${email}</a>।</p>`,
    },
    disclaimer: {
      title: 'डिस्क्लेमर',
      desc: 'NextGrade का डिस्क्लेमर — त्योहार और धार्मिक जानकारी, कैलकुलेटर और सरकारी गाइड, सेहत से जुड़ी बातें, और विज्ञापन व दूसरी वेबसाइटें।',
      html: ({ email }) => `<p>NextGrade पर हर भाषा में दी गई सारी जानकारी सिर्फ़ सामान्य जानकारी के लिए है।</p>
<h2>त्योहार और धार्मिक परंपराएँ</h2>
<p>परंपराएँ, पूजा-विधि और मान्यताएँ अलग-अलग क्षेत्रों, समुदायों और परिवारों में अलग हो सकती हैं। चंद्र कैलेंडर से तय होने वाले त्योहारों की तारीख़ और शुभ मुहूर्त हर साल बदलते हैं और जगह के हिसाब से भी अलग हो सकते हैं — सटीक तारीख़ और समय के लिए अपने स्थानीय पंचांग, पुजारी, गुरुद्वारा, मस्जिद या चर्च से पुष्टि करें। इस्लामी तारीख़ें चाँद दिखने पर तय होती हैं, इसलिए हम इन्हें संभावित तारीख़ के रूप में देते हैं।</p>
<h2>कैलकुलेटर और सरकारी गाइड</h2>
<p>हमारे कैलकुलेटर (EMI, टैक्स, सैलरी, GST आदि) हर पेज पर लिखे नियमों के आधार पर अनुमान देते हैं। ये वित्तीय, टैक्स या क़ानूनी सलाह नहीं हैं। सरकारी नियम, फ़ीस और फ़ॉर्म बदलते रहते हैं — बड़ा फ़ैसला लेने से पहले आधिकारिक वेबसाइट या किसी जानकार से ज़रूर पूछें।</p>
<h2>सेहत</h2>
<p>घरेलू नुस्ख़े, प्राणायाम, व्रत और सेहत से जुड़ी दूसरी बातें सामान्य जानकारी हैं, डॉक्टरी सलाह नहीं। इन्हें आज़माने से पहले डॉक्टर से पूछें — ख़ासकर बीमारी, गर्भावस्था, बुढ़ापे में या कोई दवा चल रही हो तो।</p>
<h2>विज्ञापन और दूसरी वेबसाइटें</h2>
<p>इस साइट पर Google AdSense के विज्ञापन दिखते हैं। कौन-सा विज्ञापन दिखेगा, यह हम नहीं चुनते, और थर्ड-पार्टी विज्ञापनों या लिंक की गई वेबसाइटों के कंटेंट के लिए हम ज़िम्मेदार नहीं हैं।</p>
<p>कोई गलती दिखे? <a href="mailto:${email}">${email}</a> पर लिखें, हम ठीक करेंगे।</p>`,
    },
  },

  hinglish: {
    updated: 'Aakhri baar update',
    privacy: {
      title: 'Privacy Policy (Hinglish mein)',
      desc: 'NextGrade ki privacy policy — kaun si jaankari li jaati hai, cookies, Google AdSense ads, analytics, aur hamare photo/PDF tools aapki file aapke hi phone mein kaise rakhte hain.',
      html: ({ email, tools, P }) => `<p>Ye Privacy Policy batati hai ki NextGrade ("hum") nextgrade.in par — kisi bhi bhasha (Hindi, English, Hinglish ya Bangla) mein aur nextgrade.in/games/ ke games mein — aapki jaankari ke saath kya karta hai. nextgrade.in ke sub-domain wale apps (jaise hisab.nextgrade.in) ke apne privacy page bhi hain, jo iske saath laagu hote hain.</p>
<h2>Hum kaun si jaankari lete hain</h2>
<p>Is website par hum aapse koi account nahi banwaate, aur aapka naam, email ya phone number nahi lete — jab tak aap khud hamein email na karein. Hamare paas koi server ya database nahi hai jo aapki jaankari rakhe. Wish Card Maker poori tarah aapke browser mein chalta hai: aap jo naam aur message likhte hain, wo na hamare paas aate hain, na hum unhe rakhte hain. Share link mein joda gaya naam (jaise ?from=Rahul) sirf usi link mein rehta hai. Games aapka best score aur chuni hui bhasha sirf aapke apne device par save karte hain.</p>
<p>Zyaadatar websites ki tarah, hamari hosting (GitHub Pages) aur CDN (Cloudflare) security aur service chalaane ke liye aam technical jaankari — jaise IP address, browser ka type aur kaun se page khole gaye — record kar sakte hain.</p>
<h2>Cookies aur ads</h2>
<p>Hum ads dikhane ke liye Google AdSense use karte hain. Google samet third-party companies cookies ke zariye aapki is ya doosri websites par pichhli visits ke hisaab se ads dikhati hain. Google ki advertising cookies se Google aur uske partners aapki is site aur/ya internet ki doosri sites ki visit ke hisaab se aapko ads dikha paate hain.</p>
<p>Personalised ads band karne ke liye ${A(ADS, 'Google Ads Settings')} par jaayein. Kuch third-party companies ki cookies ${A(CHOICES, 'www.aboutads.info')} se bhi band ki ja sakti hain. ${A(PARTNER, 'Google hamari jaisi sites se mili jaankari kaise use karta hai')} — yahan padhein.</p>
<p>Jahan kanoon zaroori banata hai (jaise EEA, UK ya Switzerland ke visitors ke liye), wahan Google ad cookies se pehle aapki permission maangta hai.</p>
<h2>Visitors ki ginti</h2>
<p>Kaun se page kaam ke hain, ye samajhne ke liye hum Cloudflare Web Analytics use karte hain. Ye cookies ya local storage use nahi karta, aapko doosri websites par track nahi karta aur koi personal jaankari nahi leta — sirf kul page views, desh, device aur browser ka type aur page ki speed ginta hai. Dekhein ${A(CFWA, 'Cloudflare Web Analytics')}.</p>
<p>Hum <strong>Google Analytics</strong> bhi use karte hain, taaki pata chale ki kitne alag-alag log aate hain (jaise: users ki ginti, shehar ya desh, phone ya computer, aur kaun se page padhe gaye). Iske liye Google Analytics cookies use karta hai. Wish link, card ya games mein aapke likhe naam ya message use nahi milte. Aap ise browser ki privacy setting, ad-blocker ya ${A(GAOPT, 'Google Analytics opt-out add-on')} se rok sakte hain; site waise hi chalegi.</p>
${tools ? `<h2>Photo aur document tools</h2>
<p><a href="${P('/tools/')}">nextgrade.in/tools/</a> ke tools (jaise photo aur PDF compressor, JPG se PDF, PDF merge, image resizer, signature maker, Aadhaar/PAN card print, QR code maker, typing test aur passport photo maker) poori tarah aapke browser mein chalte hain. Aap jo photo, document ya text chunte ya likhte hain, wo aapke hi device par process hota hai aur kabhi hamare ya kisi server par upload nahi hota; result sirf aapke device par save hota hai. Kuch tools apni library ya model files ek baar nextgrade.in se download karke offline use ke liye rakh sakte hain.</p>
` : ''}<h2>Bachche</h2>
<p>Ye website sabke liye hai. Bachchon ki padhai wale page maa-baap aur teacher bachchon ke saath use karein, iske liye bane hain; wo koi personal jaankari nahi maangte. Hum jaan-boojhkar 13 saal se chhote bachchon ki koi personal jaankari nahi lete.</p>
<h2>Doosri websites ke link</h2>
<p>Hamare pages par doosri websites ke link ho sakte hain. Unke content ya privacy ke liye hum zimmedar nahi hain.</p>
<h2>Badlaav</h2>
<p>Hum samay-samay par ye policy update kar sakte hain; upar likhi tareekh naya version batati hai.</p>
<h2>Sampark</h2>
<p>Is policy se jude sawaal: <a href="mailto:${email}">${email}</a> ya hamara <a href="${P('/contact/')}">contact page</a>.</p>`,
    },
    terms: {
      title: 'Terms of Use (Hinglish mein)',
      desc: 'NextGrade website, free tools, games aur apps ke istemaal ki shartein — content ka use, jaankari ki sateekta, sahi istemaal aur sampark.',
      html: ({ email, P }) => `<p>nextgrade.in ko kisi bhi bhasha mein — iske tools aur games samet — use karke aap in sharton se sehmat hote hain.</p>
<h2>Content ka use</h2>
<p>Aap hamare page aur un par di gayi wishes personal, bina-kamaai wale use ke liye padh aur share kar sakte hain. Poora article copy karne ki bajaay page ka link dein. Hamare card maker se banaye card aur image aapke hain, unhe share karein.</p>
<h2>Jaankari ki sateekta</h2>
<p>Hum jaankari sahi rakhne ki poori koshish karte hain, lekin paramparayein ilaake aur parivaar ke hisaab se badalti hain, chandra calendar wale tyoharon ki tareekh har saal badalti hai, aur sarkari niyam aur tax slab bhi badalte hain. Zaroori baat apne local panchang ya official source se zaroor pakki karein. Hamara <a href="${P('/disclaimer/')}">Disclaimer</a> dekhein.</p>
<h2>Hamare tools, apps aur games</h2>
<p>Hamare tools, apps aur games free hain aur "jaise hain waise" diye jaate hain, bina kisi warranty ke. Aapki files aapke hi device par process hoti hain; zaroori cheezon ki copy aur backup khud rakhein.</p>
<h2>Sahi istemaal</h2>
<p>Hamare tools se apmaanjanak, nafrat failaane wale, gumraah karne wale ya gair-kanooni card, message ya document na banayein. Kiraya raseed, salary slip ya biodata jaise documents mein sahi jaankari hi bharein — kisi ko dhokha dene ya fraud ke liye kabhi use na karein. Aap jo banate aur share karte hain, uski zimmedari aapki hai.</p>
<h2>Vigyapan aur doosri websites</h2>
<p>NextGrade free hai, kyunki kuchh pages par Google AdSense ke vigyapan dikhte hain. Vigyapan Google chunta hai, hum nahi; kisi vigyapan ki wajah se page ki jaankari nahi badalti. Bachchon ke liye bane pages par vigyapan nahi dikhte. Hamare pages doosri websites (jaise sarkari portal) se sirf aapki madad ke liye jude hain; unke content ya privacy niyamon ki zimmedari hamari nahi hai.</p>
<h2>Kanoon</h2>
<p>Ye sharten Bharat ke kanoonon ke anusaar hain.</p>
<h2>Badlaav aur sampark</h2>
<p>Hum ye shartein kabhi bhi badal sakte hain; upar likhi tareekh naya version batati hai. Sawaal: <a href="mailto:${email}">${email}</a>.</p>`,
    },
    disclaimer: {
      title: 'Disclaimer (Hinglish mein)',
      desc: 'NextGrade ka disclaimer — tyohar aur dharmik jaankari, calculator aur sarkari guide, sehat se judi baatein, aur ads aur doosri websites.',
      html: ({ email }) => `<p>NextGrade par har bhasha mein di gayi saari jaankari sirf aam jaankari ke liye hai.</p>
<h2>Tyohar aur dharmik paramparayein</h2>
<p>Paramparayein, puja-vidhi aur manyataayein alag-alag ilaakon, samudaayon aur parivaaron mein alag ho sakti hain. Chandra calendar se tay hone wale tyoharon ki tareekh aur shubh muhurat har saal badalte hain aur jagah ke hisaab se bhi alag ho sakte hain — sahi tareekh aur samay ke liye apne local panchang, pujari, gurudwara, masjid ya church se confirm karein. Islamic tareekhein chaand dikhne par tay hoti hain, isliye hum inhe sambhavit tareekh ke roop mein dete hain.</p>
<h2>Calculator aur sarkari guide</h2>
<p>Hamare calculator (EMI, tax, salary, GST wagairah) har page par likhe niyamon ke hisaab se andaaza dete hain. Ye financial, tax ya kanooni salaah nahi hain. Sarkari niyam, fees aur form badalte rehte hain — bada faisla lene se pehle official website ya kisi jaankaar se zaroor poochhein.</p>
<h2>Sehat</h2>
<p>Gharelu nuskhe, pranayam, vrat aur sehat se judi doosri baatein aam jaankari hain, doctor ki salaah nahi. Inhe aazmaane se pehle doctor se poochhein — khaaskar bimaari, pregnancy, budhaape mein ya koi dawa chal rahi ho to.</p>
<h2>Ads aur doosri websites</h2>
<p>Is site par Google AdSense ke ads dikhte hain. Kaun sa ad dikhega, ye hum nahi chunte, aur third-party ads ya link ki gayi websites ke content ke liye hum zimmedar nahi hain.</p>
<p>Koi galti dikhe? <a href="mailto:${email}">${email}</a> par likhein, hum theek karenge.</p>`,
    },
  },

  bn: {
    updated: 'শেষ আপডেট',
    privacy: {
      title: 'প্রাইভেসি পলিসি',
      desc: 'NextGrade-এর প্রাইভেসি পলিসি — কী তথ্য নেওয়া হয়, কুকিজ, Google AdSense বিজ্ঞাপন, অ্যানালিটিক্স, আর আমাদের ছবি/PDF টুলস কীভাবে তোমার ফাইল তোমার ফোনেই রাখে।',
      html: ({ email, tools, P }) => `<p>এই প্রাইভেসি পলিসি জানায় NextGrade ("আমরা") nextgrade.in-এ — যে কোনো ভাষায় (হিন্দি, English, Hinglish বা বাংলা) আর nextgrade.in/games/-এর গেমগুলোতে — তোমার তথ্য নিয়ে কী করে। nextgrade.in-এর সাব-ডোমেনের অ্যাপগুলোর (যেমন hisab.nextgrade.in) নিজস্ব প্রাইভেসি পেজও আছে, যা এর সঙ্গে প্রযোজ্য।</p>
<h2>আমরা কী তথ্য নিই</h2>
<p>এই ওয়েবসাইটে আমরা তোমাকে কোনো অ্যাকাউন্ট খুলতে বলি না, আর তোমার নাম, ইমেল বা ফোন নম্বর নিই না — যদি না তুমি নিজে আমাদের ইমেল করো। আমাদের এমন কোনো সার্ভার বা ডেটাবেস নেই যা তোমার তথ্য রাখে। Wish Card Maker পুরোপুরি তোমার ব্রাউজারে চলে: তুমি যে নাম আর বার্তা লেখো, তা আমাদের কাছে আসে না, আমরা রাখিও না। শেয়ার লিংকে যোগ করা নাম (যেমন ?from=Rahul) শুধু ওই লিংকেই থাকে। গেমগুলো তোমার সেরা স্কোর আর বেছে নেওয়া ভাষা শুধু তোমার নিজের ডিভাইসে সেভ করে।</p>
<p>বেশিরভাগ ওয়েবসাইটের মতো, আমাদের হোস্টিং (GitHub Pages) আর CDN (Cloudflare) নিরাপত্তা আর পরিষেবা চালু রাখার জন্য সাধারণ টেকনিক্যাল তথ্য — যেমন IP অ্যাড্রেস, ব্রাউজারের ধরন আর কোন পেজ খোলা হয়েছে — রেকর্ড করতে পারে।</p>
<h2>কুকিজ আর বিজ্ঞাপন</h2>
<p>বিজ্ঞাপন দেখাতে আমরা Google AdSense ব্যবহার করি। Google সহ থার্ড-পার্টি কোম্পানিগুলো কুকিজের মাধ্যমে এই বা অন্য ওয়েবসাইটে তোমার আগের ভিজিটের ভিত্তিতে বিজ্ঞাপন দেখায়। Google-এর বিজ্ঞাপন কুকিজের ফলে Google আর তার পার্টনাররা এই সাইট আর/বা ইন্টারনেটের অন্য সাইটে তোমার ভিজিটের ভিত্তিতে তোমাকে বিজ্ঞাপন দেখাতে পারে।</p>
<p>পার্সোনালাইজড বিজ্ঞাপন বন্ধ করতে ${A(ADS, 'Google Ads Settings')}-এ যাও। কিছু থার্ড-পার্টি কোম্পানির কুকিজ ${A(CHOICES, 'www.aboutads.info')} থেকেও বন্ধ করা যায়। ${A(PARTNER, 'Google আমাদের মতো সাইট থেকে পাওয়া তথ্য কীভাবে ব্যবহার করে')} — এখানে পড়ো।</p>
<p>যেখানে আইন অনুযায়ী দরকার (যেমন EEA, UK বা সুইজারল্যান্ডের ভিজিটরদের জন্য), সেখানে Google বিজ্ঞাপন কুকিজের আগে তোমার অনুমতি চায়।</p>
<h2>ভিজিটরের হিসাব</h2>
<p>কোন পেজ কাজের, তা বুঝতে আমরা Cloudflare Web Analytics ব্যবহার করি। এটা কুকিজ বা লোকাল স্টোরেজ ব্যবহার করে না, তোমাকে অন্য ওয়েবসাইটে ট্র্যাক করে না আর কোনো ব্যক্তিগত তথ্য নেয় না — শুধু মোট পেজ ভিউ, দেশ, ডিভাইস আর ব্রাউজারের ধরন আর পেজের গতি গোনে। দেখো ${A(CFWA, 'Cloudflare Web Analytics')}।</p>
<p>আমরা <strong>Google Analytics</strong>-ও ব্যবহার করি, যাতে জানা যায় কতজন আলাদা মানুষ আসে (যেমন: ইউজারের সংখ্যা, শহর বা দেশ, ফোন না কম্পিউটার, আর কোন পেজ পড়া হয়েছে)। এর জন্য Google Analytics কুকিজ ব্যবহার করে। উইশ লিংক, কার্ড বা গেমে তোমার লেখা নাম বা বার্তা এটা পায় না। ব্রাউজারের প্রাইভেসি সেটিং, অ্যাড-ব্লকার বা ${A(GAOPT, 'Google Analytics opt-out add-on')} দিয়ে এটা আটকাতে পারো; সাইট একইভাবে চলবে।</p>
${tools ? `<h2>ছবি আর ডকুমেন্ট টুলস</h2>
<p><a href="${P('/tools/')}">nextgrade.in/tools/</a>-এর টুলগুলো (যেমন ছবি আর PDF কম্প্রেসর, JPG থেকে PDF, PDF মার্জ, ইমেজ রিসাইজার, সিগনেচার মেকার, আধার/PAN কার্ড প্রিন্ট, QR কোড মেকার, টাইপিং টেস্ট আর পাসপোর্ট ছবি মেকার) পুরোপুরি তোমার ব্রাউজারে চলে। তুমি যে ছবি, ডকুমেন্ট বা লেখা বেছে নাও বা লেখো, তা তোমার নিজের ডিভাইসেই প্রসেস হয় আর কখনো আমাদের বা কোনো সার্ভারে আপলোড হয় না; ফলাফল শুধু তোমার ডিভাইসে সেভ হয়। কিছু টুল তাদের লাইব্রেরি বা মডেল ফাইল একবার nextgrade.in থেকে ডাউনলোড করে অফলাইন ব্যবহারের জন্য রেখে দিতে পারে।</p>
` : ''}<h2>ছোটরা</h2>
<p>এই ওয়েবসাইট সবার জন্য। ছোটদের পড়ার পেজগুলো বাবা-মা আর শিক্ষকরা বাচ্চাদের সঙ্গে ব্যবহার করবেন, সেভাবে বানানো; সেগুলো কোনো ব্যক্তিগত তথ্য চায় না। আমরা জেনেশুনে ১৩ বছরের কম বয়সী বাচ্চাদের কোনো ব্যক্তিগত তথ্য নিই না।</p>
<h2>অন্য ওয়েবসাইটের লিংক</h2>
<p>আমাদের পেজে অন্য ওয়েবসাইটের লিংক থাকতে পারে। তাদের কনটেন্ট বা প্রাইভেসির জন্য আমরা দায়ী নই।</p>
<h2>পরিবর্তন</h2>
<p>আমরা মাঝে মাঝে এই পলিসি আপডেট করতে পারি; ওপরের তারিখ নতুন সংস্করণ দেখায়।</p>
<h2>যোগাযোগ</h2>
<p>এই পলিসি নিয়ে প্রশ্ন: <a href="mailto:${email}">${email}</a> বা আমাদের <a href="${P('/contact/')}">যোগাযোগ পেজ</a>।</p>`,
    },
    terms: {
      title: 'ব্যবহারের শর্তাবলি',
      desc: 'NextGrade ওয়েবসাইট, ফ্রি টুলস, গেম আর অ্যাপ ব্যবহারের শর্ত — কনটেন্ট ব্যবহার, তথ্যের নির্ভুলতা, সঠিক ব্যবহার আর যোগাযোগ।',
      html: ({ email, P }) => `<p>nextgrade.in যে কোনো ভাষায় — এর টুলস আর গেম সহ — ব্যবহার করে তুমি এই শর্তগুলোতে রাজি হচ্ছ।</p>
<h2>কনটেন্টের ব্যবহার</h2>
<p>তুমি আমাদের পেজ আর তাতে দেওয়া শুভেচ্ছা ব্যক্তিগত, অ-বাণিজ্যিক ব্যবহারের জন্য পড়তে আর শেয়ার করতে পারো। পুরো লেখা কপি না করে পেজের লিংক দাও। আমাদের কার্ড মেকার দিয়ে বানানো কার্ড আর ছবি তোমার, শেয়ার করো।</p>
<h2>তথ্যের নির্ভুলতা</h2>
<p>আমরা তথ্য সঠিক রাখার সব চেষ্টা করি, কিন্তু রীতিনীতি অঞ্চল আর পরিবার অনুযায়ী আলাদা হয়, চান্দ্র ক্যালেন্ডারের উৎসবের তারিখ প্রতি বছর বদলায়, আর সরকারি নিয়ম ও ট্যাক্স স্ল্যাবও বদলায়। দরকারি বিষয় তোমার স্থানীয় পঞ্জিকা বা সরকারি উৎস থেকে অবশ্যই মিলিয়ে নাও। আমাদের <a href="${P('/disclaimer/')}">ডিসক্লেমার</a> দেখো।</p>
<h2>আমাদের টুলস, অ্যাপ আর গেম</h2>
<p>আমাদের টুলস, অ্যাপ আর গেম ফ্রি আর "যেমন আছে তেমন" দেওয়া হয়, কোনো ওয়ারেন্টি ছাড়া। তোমার ফাইল তোমার নিজের ডিভাইসেই প্রসেস হয়; দরকারি জিনিসের কপি আর ব্যাকআপ নিজে রাখো।</p>
<h2>সঠিক ব্যবহার</h2>
<p>আমাদের টুল দিয়ে অপমানজনক, ঘৃণা ছড়ানো, বিভ্রান্তিকর বা বেআইনি কার্ড, বার্তা বা ডকুমেন্ট বানিও না। ভাড়ার রসিদ, স্যালারি স্লিপ বা বায়োডাটার মতো ডকুমেন্টে শুধু সত্যি তথ্য দাও — কাউকে ঠকাতে বা জালিয়াতির জন্য কখনো ব্যবহার কোরো না। তুমি যা বানাও আর শেয়ার করো, তার দায়িত্ব তোমার।</p>
<h2>বিজ্ঞাপন আর অন্য ওয়েবসাইট</h2>
<p>NextGrade ফ্রি, কারণ কিছু পেজে Google AdSense-এর বিজ্ঞাপন দেখানো হয়। বিজ্ঞাপন বেছে নেয় Google, আমরা নই; কোনো বিজ্ঞাপনের জন্য পেজের তথ্য বদলায় না। ছোটদের জন্য তৈরি পেজে বিজ্ঞাপন দেখানো হয় না। আমাদের পেজ অন্য ওয়েবসাইটে (যেমন সরকারি পোর্টাল) শুধু তোমার সুবিধার জন্য লিংক করে; সেগুলোর বিষয়বস্তু বা গোপনীয়তা নীতির দায় আমাদের নয়।</p>
<h2>আইন</h2>
<p>এই শর্তাবলি ভারতের আইন অনুযায়ী।</p>
<h2>পরিবর্তন আর যোগাযোগ</h2>
<p>আমরা যে কোনো সময় এই শর্ত বদলাতে পারি; ওপরের তারিখ নতুন সংস্করণ দেখায়। প্রশ্ন: <a href="mailto:${email}">${email}</a>।</p>`,
    },
    disclaimer: {
      title: 'ডিসক্লেমার',
      desc: 'NextGrade-এর ডিসক্লেমার — উৎসব আর ধর্মীয় তথ্য, ক্যালকুলেটর আর সরকারি গাইড, স্বাস্থ্য বিষয়ক কথা, আর বিজ্ঞাপন ও অন্য ওয়েবসাইট।',
      html: ({ email }) => `<p>NextGrade-এ প্রতিটা ভাষায় দেওয়া সব তথ্য শুধু সাধারণ তথ্যের জন্য।</p>
<h2>উৎসব আর ধর্মীয় রীতি</h2>
<p>রীতিনীতি, পুজোর নিয়ম আর বিশ্বাস আলাদা অঞ্চল, সম্প্রদায় আর পরিবারে আলাদা হতে পারে। চান্দ্র ক্যালেন্ডারে ঠিক হওয়া উৎসবের তারিখ আর শুভ মুহূর্ত প্রতি বছর বদলায়, জায়গা অনুযায়ীও আলাদা হতে পারে — সঠিক তারিখ আর সময়ের জন্য তোমার স্থানীয় পঞ্জিকা, পুরোহিত, গুরুদ্বার, মসজিদ বা চার্চ থেকে নিশ্চিত হও। ইসলামি তারিখ চাঁদ দেখার উপর নির্ভর করে, তাই আমরা সেগুলো সম্ভাব্য তারিখ হিসেবে দিই।</p>
<h2>ক্যালকুলেটর আর সরকারি গাইড</h2>
<p>আমাদের ক্যালকুলেটর (EMI, ট্যাক্স, স্যালারি, GST ইত্যাদি) প্রতিটা পেজে লেখা নিয়ম অনুযায়ী আনুমানিক হিসাব দেয়। এগুলো আর্থিক, ট্যাক্স বা আইনি পরামর্শ নয়। সরকারি নিয়ম, ফি আর ফর্ম বদলায় — বড় সিদ্ধান্তের আগে সরকারি ওয়েবসাইট বা কোনো বিশেষজ্ঞকে অবশ্যই জিজ্ঞেস করো।</p>
<h2>স্বাস্থ্য</h2>
<p>ঘরোয়া টোটকা, প্রাণায়াম, উপোস আর স্বাস্থ্য বিষয়ক অন্য কথা সাধারণ তথ্য, ডাক্তারি পরামর্শ নয়। চেষ্টা করার আগে ডাক্তারকে জিজ্ঞেস করো — বিশেষ করে অসুস্থতা, গর্ভাবস্থা, বয়স বেশি হলে বা কোনো ওষুধ চললে।</p>
<h2>বিজ্ঞাপন আর অন্য ওয়েবসাইট</h2>
<p>এই সাইটে Google AdSense-এর বিজ্ঞাপন দেখা যায়। কোন বিজ্ঞাপন দেখা যাবে তা আমরা বাছি না, আর থার্ড-পার্টি বিজ্ঞাপন বা লিংক করা ওয়েবসাইটের কনটেন্টের জন্য আমরা দায়ী নই।</p>
<p>কোনো ভুল চোখে পড়েছে? <a href="mailto:${email}">${email}</a>-এ লেখো, আমরা ঠিক করে দেব।</p>`,
    },
  },
};
