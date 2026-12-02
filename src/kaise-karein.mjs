/**
 * "Kaise Karein" — how-to guides that lead to our tools (2 Dec 2026, plan item 4; ChatGPT + our own audit: tools and
 * articles should feed each other). Search Console 30 Nov: "pdf size kam kare" pos ~74, "photo convert into 100 kb" pos ~5,
 * "upsc photo and signature size" pos 4, signature-maker 182 impressions at pos ~43, "passport size photo maker" pos ~89.
 * Each guide answers the question fully — with our tool AND without it (phone settings, other ways) — so it is useful
 * on its own, not a doorway. Exam sizes are the same as the form-helper table (src/static/tools/form-helper).
 * GUIDE = { slug, emoji, tools: [[path, emoji, {lang: name}]], x: { lang: { title, desc, h1, lead, quick[[k,v]], steps[[h,b]], other[[h,b]], mistakes[], faq[[q,a]] } } }
 */
const UI = {
  hi: { nav: 'कैसे करें', hubTitle: 'कैसे करें — PDF, फ़ोटो KB, सिग्नेचर की आसान गाइड | NextGrade', hubDesc: 'मोबाइल से रोज़ के डिजिटल काम: PDF का साइज़ कम करना, फ़ोटो को 20/50/100 KB करना, ऑनलाइन सिग्नेचर और घर पर पासपोर्ट साइज़ फ़ोटो — स्टेप बाय स्टेप, फ़्री टूल के साथ।', hubH1: '🧭 कैसे करें — मोबाइल से आसान गाइड', hubLead: 'फ़ॉर्म भरते समय सबसे ज़्यादा अटकने वाले काम — हर गाइड में स्टेप, सही साइज़, आम ग़लतियाँ और फ़्री टूल, जिसमें आपकी फ़ाइल कहीं अपलोड नहीं होती।', quickH: 'जल्दी जवाब', toolH: 'फ़्री टूल से — स्टेप बाय स्टेप', openTool: 'टूल खोलें', otherH: 'बिना टूल के दूसरे तरीक़े', mistakesH: 'आम ग़लतियाँ — इनसे बचें', toolsH: 'इस काम के फ़्री टूल', faqH: 'अक्सर पूछे जाने वाले सवाल', othersH: 'दूसरी गाइड', privacy: 'हमारे टूल फ़ाइल को आपके फ़ोन/कंप्यूटर में ही बदलते हैं — फ़ाइल किसी सर्वर पर अपलोड नहीं होती।', hubMore: ['सरकारी नौकरी, परीक्षा, कॉलेज एडमिशन या बैंक के ऑनलाइन फ़ॉर्म में अक्सर तीन चीज़ें अटकती हैं: फ़ाइल का साइज़ (KB), फ़ोटो का आकार (px या cm) और साफ़ सिग्नेचर। हर गाइड में पहले "जल्दी जवाब" है, फिर फ़्री टूल से स्टेप बाय स्टेप तरीक़ा, फिर बिना टूल के दूसरे तरीक़े — ताकि आप अपने हिसाब से चुन सकें।', 'परीक्षा के हिसाब से फ़ोटो और सिग्नेचर का सही साइज़ (SSC, UPSC, IBPS, NEET, JEE, CTET) हमारे परीक्षा फ़ॉर्म टूल में एक जगह है। फ़ॉर्म भरते समय नोटिफ़िकेशन में दिया साइज़ एक बार ज़रूर मिलाएँ।'] },
  en: { nav: 'How-to guides', hubTitle: 'How-to Guides — PDF Size, Photo KB, Signature | NextGrade', hubDesc: 'Everyday digital tasks from your phone: reduce PDF size, make a photo 20/50/100 KB, create an online signature and make a passport size photo at home — step by step, with free tools.', hubH1: '🧭 How-to guides — easy, from your phone', hubLead: 'The tasks people get stuck on most while filling forms — each guide has the steps, the right sizes, common mistakes and a free tool that never uploads your file.', quickH: 'Quick answer', toolH: 'With the free tool — step by step', openTool: 'Open the tool', otherH: 'Other ways, without our tool', mistakesH: 'Common mistakes to avoid', toolsH: 'Free tools for this', faqH: 'Frequently asked questions', othersH: 'Other guides', privacy: 'Our tools change the file on your own phone or computer — nothing is uploaded to a server.', hubMore: ['Online forms for government jobs, exams, college admissions and banks usually get stuck on three things: the file size (KB), the photo dimensions (px or cm) and a clean signature. Every guide starts with a quick answer, then the step-by-step way with a free tool, then other ways without our tool — so you can pick what suits you.', 'The right photo and signature sizes by exam (SSC, UPSC, IBPS, NEET, JEE, CTET) are together in our exam form tool. While filling a form, always check once against the size given in the notification.'] },
  hinglish: { nav: 'Kaise karein', hubTitle: 'Kaise Karein — PDF, Photo KB, Signature ki Guide | NextGrade', hubDesc: 'Mobile se roz ke digital kaam: PDF ka size kam karna, photo ko 20/50/100 KB karna, online signature aur ghar par passport size photo — step by step, free tool ke saath.', hubH1: '🧭 Kaise karein — mobile se aasaan guide', hubLead: 'Form bharte samay sabse zyada atakne wale kaam — har guide mein steps, sahi size, aam galtiyan aur free tool, jismein aapki file kahin upload nahi hoti.', quickH: 'Jaldi jawab', toolH: 'Free tool se — step by step', openTool: 'Tool kholein', otherH: 'Bina tool ke doosre tareeke', mistakesH: 'Aam galtiyan — inse bachein', toolsH: 'Is kaam ke free tools', faqH: 'Aksar poochhe jaane wale sawaal', othersH: 'Doosri guides', privacy: 'Hamare tools file ko aapke phone/computer mein hi badalte hain — file kisi server par upload nahi hoti.', hubMore: ['Sarkari naukri, exam, college admission ya bank ke online form mein aksar teen cheezein atakti hain: file ka size (KB), photo ka aakar (px ya cm) aur saaf signature. Har guide mein pehle "jaldi jawab" hai, phir free tool se step by step tarika, phir bina tool ke doosre tareeke — taaki aap apne hisaab se chun sakein.', 'Exam ke hisaab se photo aur signature ka sahi size (SSC, UPSC, IBPS, NEET, JEE, CTET) hamare exam form tool mein ek jagah hai. Form bharte samay notification mein diya size ek baar zaroor milayein.'] },
  bn: { nav: 'কীভাবে করবেন', hubTitle: 'কীভাবে করবেন — PDF, ছবির KB, সইয়ের সহজ গাইড | NextGrade', hubDesc: 'মোবাইল থেকে রোজকার ডিজিটাল কাজ: PDF-এর সাইজ কমানো, ছবি 20/50/100 KB করা, অনলাইনে সই বানানো আর বাড়িতে পাসপোর্ট সাইজ ছবি — ধাপে ধাপে, ফ্রি টুলসহ।', hubH1: '🧭 কীভাবে করবেন — মোবাইল থেকে সহজ গাইড', hubLead: 'ফর্ম ভরার সময় যে কাজগুলোয় সবচেয়ে বেশি আটকে যান — প্রতিটি গাইডে ধাপ, সঠিক মাপ, সাধারণ ভুল আর ফ্রি টুল, যাতে আপনার ফাইল কোথাও আপলোড হয় না।', quickH: 'দ্রুত উত্তর', toolH: 'ফ্রি টুল দিয়ে — ধাপে ধাপে', openTool: 'টুল খুলুন', otherH: 'টুল ছাড়া অন্য উপায়', mistakesH: 'সাধারণ ভুল — এগুলো এড়ান', toolsH: 'এই কাজের ফ্রি টুল', faqH: 'প্রায়ই জিজ্ঞাসিত প্রশ্ন', othersH: 'অন্য গাইড', privacy: 'আমাদের টুল ফাইলটা আপনার ফোন/কম্পিউটারেই বদলায় — কোনো সার্ভারে আপলোড হয় না।', hubMore: ['সরকারি চাকরি, পরীক্ষা, কলেজে ভর্তি বা ব্যাংকের অনলাইন ফর্মে সাধারণত তিনটে জিনিসে আটকে যান: ফাইলের সাইজ (KB), ছবির মাপ (px বা cm) আর পরিষ্কার সই। প্রতিটি গাইডে আগে "দ্রুত উত্তর", তারপর ফ্রি টুলে ধাপে ধাপে উপায়, তারপর টুল ছাড়া অন্য উপায় — যাতে নিজের সুবিধামতো বেছে নিতে পারেন।', 'পরীক্ষা অনুযায়ী ছবি আর সইয়ের সঠিক মাপ (SSC, UPSC, IBPS, NEET, JEE, CTET) আমাদের পরীক্ষার ফর্ম টুলে এক জায়গায় আছে। ফর্ম ভরার সময় বিজ্ঞপ্তিতে দেওয়া মাপের সঙ্গে একবার মিলিয়ে নিন।'] },
};
export const KAISE_NAV = Object.fromEntries(Object.entries(UI).map(([k, v]) => [k, v.nav]));

const N = (hi, en, hinglish, bn) => ({ hi, en, hinglish, bn });

const GUIDES = [
  // ------------------------------------------------------------------ 1. PDF size
  {
    slug: 'pdf-size-kam-kaise-kare', emoji: '📉',
    tools: [
      ['/tools/pdf-compress/', '📉', N('PDF कंप्रेसर', 'PDF compressor', 'PDF compressor', 'PDF কম্প্রেসর')],
      ['/tools/pdf-compress/100kb/', '📄', N('PDF 100 KB से कम', 'PDF under 100 KB', 'PDF 100 KB se kam', 'PDF 100 KB-র কম')],
      ['/tools/pdf-compress/500kb/', '📄', N('PDF 500 KB से कम', 'PDF under 500 KB', 'PDF 500 KB se kam', 'PDF 500 KB-র কম')],
      ['/tools/jpg-to-pdf/', '🖼️', N('JPG से PDF', 'JPG to PDF', 'JPG se PDF', 'JPG থেকে PDF')],
      ['/tools/pdf-merge/', '📚', N('PDF जोड़ें', 'Merge PDF', 'PDF jodein', 'PDF জোড়া')],
      ['/tools/doc-scanner/', '📷', N('डॉक्यूमेंट स्कैनर', 'Document scanner', 'Document scanner', 'ডকুমেন্ট স্ক্যানার')],
    ],
    x: {
      hi: {
        title: 'PDF का साइज़ कैसे कम करें — 100, 200, 500 KB (मोबाइल से) | NextGrade',
        desc: 'मोबाइल या कंप्यूटर से PDF का साइज़ 100 KB, 200 KB या 500 KB से कम करने का आसान तरीक़ा: फ़्री टूल से स्टेप बाय स्टेप, स्कैन की PDF के लिए ब्लैक एंड व्हाइट, बिना टूल के दूसरे तरीक़े और आम ग़लतियाँ।',
        h1: '📉 PDF का साइज़ कैसे कम करें',
        lead: 'सरकारी फ़ॉर्म, कॉलेज एडमिशन या नौकरी की वेबसाइट अक्सर कहती है — "PDF 200 KB से ज़्यादा नहीं होनी चाहिए"। फ़ोन से स्कैन की गई PDF आसानी से 2–5 MB की बन जाती है। नीचे पहले सबसे आसान तरीक़ा है, फिर बिना टूल वाले तरीक़े।',
        quick: [['सबसे आसान तरीक़ा', 'PDF कंप्रेसर में KB चुनें → PDF डालें → डाउनलोड'], ['स्कैन की गई PDF', '"ब्लैक एंड व्हाइट" चालू करें — साइज़ सबसे ज़्यादा घटता है'], ['आम लिमिट', '100 KB, 200 KB, 300 KB, 500 KB या 1 MB'], ['ऐप चाहिए?', 'नहीं — ब्राउज़र में चलता है, फ़ाइल अपलोड नहीं होती']],
        steps: [
          ['फ़ॉर्म की लिमिट देखें', 'फ़ॉर्म में लिखा होता है "Max size 200 KB" या "100 KB to 500 KB"। लिमिट से थोड़ा कम रखें — जैसे 200 KB लिमिट हो तो 180–190 KB, ताकि अपलोड में दिक़्क़त न आए।'],
          ['PDF कंप्रेसर खोलें और KB चुनें', 'ऊपर 100, 200, 300, 500 KB या 1 MB चुनें, या अपना नंबर लिखें। सिर्फ़ "छोटा करें" चुनने पर टूल अच्छी क्वालिटी रखकर जितना हो सके उतना घटाता है।'],
          ['स्कैन की PDF हो तो ब्लैक एंड व्हाइट चालू करें', 'मार्कशीट, आधार, सर्टिफ़िकेट जैसे काग़ज़ों में रंग की ज़रूरत नहीं होती। ब्लैक एंड व्हाइट से अक्षर साफ़ रहते हैं और साइज़ कई गुना कम हो जाता है।'],
          ['PDF चुनें और इंतज़ार करें', 'टूल हर पेज को एक-एक करके छोटा करता है और प्रोग्रेस दिखाता है। 10–15 पेज की PDF भी फ़ोन पर कुछ सेकंड में बन जाती है।'],
          ['पहले/बाद देखकर डाउनलोड करें', 'पहला पेज ज़ूम करके देखें कि अक्षर पढ़े जा रहे हैं। ठीक हो तो डाउनलोड या शेयर करें। धुंधला लगे तो KB थोड़ा बढ़ाकर दोबारा बनाएँ।'],
        ],
        other: [
          ['स्कैन करते समय ही क्वालिटी कम रखें', 'ज़्यादातर स्कैनर ऐप में "Quality" या "Resolution" का विकल्प होता है। काग़ज़ के लिए 150–200 DPI या "Medium" काफ़ी है; "High/Original" से फ़ाइल बेवजह बड़ी बनती है।'],
          ['फ़ोटो से PDF ख़ुद बनाएँ', 'अगर काग़ज़ की फ़ोटो हैं, तो पहले फ़ोटो को छोटा करें और फिर JPG से PDF टूल में जोड़ें। हर पेज 80–100 KB का हो तो 3 पेज की PDF लगभग 300 KB बनेगी।'],
          ['कंप्यूटर पर Word से', 'Microsoft Word में "Save As → PDF" के समय "Minimum size (publishing online)" चुनें — टेक्स्ट वाली फ़ाइल काफ़ी छोटी बनती है।'],
          ['ग़ैर-ज़रूरी पेज हटाएँ', 'कई बार PDF में ख़ाली या दोहराए गए पेज होते हैं। सिर्फ़ ज़रूरी पेज रखें — हर पेज का साइज़ कुल साइज़ में जुड़ता है।'],
        ],
        mistakes: ['लिमिट से बिल्कुल बराबर साइज़ रखना — कुछ वेबसाइट 200 KB की फ़ाइल को भी "बड़ी" बता देती हैं, थोड़ा कम रखें।', 'इतना छोटा कर देना कि अक्षर न पढ़े जाएँ — फ़ॉर्म रिजेक्ट हो सकता है।', 'रंगीन फ़ोटो जैसे पेज (आधार का रंगीन प्रिंट) को बहुत कम KB में ठूँसना — इन्हें ब्लैक एंड व्हाइट करें।', 'अनजान वेबसाइट पर आधार, PAN या मार्कशीट अपलोड करना — ऐसा टूल इस्तेमाल करें जो फ़ाइल अपलोड न करे।'],
        faq: [
          ['मोबाइल में PDF का साइज़ कैसे कम करें?', 'ब्राउज़र में PDF कंप्रेसर खोलें, KB चुनें (जैसे 200), PDF चुनें और डाउनलोड करें। कोई ऐप इंस्टॉल नहीं करनी पड़ती और फ़ाइल फ़ोन में ही रहती है।'],
          ['PDF को 100 KB से कम कैसे करें?', '100 KB चुनें और स्कैन की PDF हो तो ब्लैक एंड व्हाइट चालू करें। एक-दो पेज की PDF आसानी से 100 KB से कम हो जाती है; ज़्यादा पेज हों तो ग़ैर-ज़रूरी पेज हटाएँ।'],
          ['क्या PDF छोटी करने से क्वालिटी ख़राब होती है?', 'थोड़ी घटती है, पर सही KB चुनने पर अक्षर साफ़ पढ़े जाते हैं। डाउनलोड से पहले "पहले/बाद" में ज़ूम करके देख लें।'],
        ],
      },
      en: {
        title: 'How to Reduce PDF Size to 100, 200, 500 KB on Mobile | NextGrade',
        desc: 'The easy way to reduce a PDF below 100 KB, 200 KB or 500 KB on your phone or computer: step by step with a free tool, black & white for scanned PDFs, other ways without a tool and common mistakes.',
        h1: '📉 How to reduce PDF size',
        lead: 'Government forms, college admissions and job portals often say "the PDF must not exceed 200 KB". A PDF scanned on a phone easily comes out at 2–5 MB. Below is the easiest way first, then ways without our tool.',
        quick: [['Easiest way', 'Choose the KB in the PDF compressor → add the PDF → download'], ['Scanned PDF', 'Turn on "black & white" — it cuts the size the most'], ['Common limits', '100 KB, 200 KB, 300 KB, 500 KB or 1 MB'], ['Need an app?', 'No — it runs in the browser and your file is not uploaded']],
        steps: [
          ['Check the form\'s limit', 'The form will say "Max size 200 KB" or "100 KB to 500 KB". Stay a little under it — for a 200 KB limit aim for 180–190 KB so the upload does not fail.'],
          ['Open the PDF compressor and pick the KB', 'Choose 100, 200, 300, 500 KB or 1 MB, or type your own number. If you just choose "make smaller", the tool reduces it as much as it can while keeping good quality.'],
          ['Turn on black & white for scanned PDFs', 'Marksheets, Aadhaar and certificates do not need colour. Black & white keeps the letters sharp and makes the file several times smaller.'],
          ['Choose the PDF and wait', 'The tool shrinks each page one by one and shows progress. Even a 10–15 page PDF is done in a few seconds on a phone.'],
          ['Check before/after and download', 'Zoom into the first page to check the text is readable. If it is fine, download or share it. If it looks blurry, raise the KB a little and make it again.'],
        ],
        other: [
          ['Lower the quality while scanning', 'Most scanner apps have a "Quality" or "Resolution" setting. For paper documents, 150–200 DPI or "Medium" is enough; "High/Original" makes the file needlessly big.'],
          ['Make the PDF yourself from photos', 'If you have photos of the papers, shrink the photos first and then join them with JPG to PDF. At 80–100 KB per page, a 3-page PDF comes to about 300 KB.'],
          ['From Word on a computer', 'In Microsoft Word, choose "Minimum size (publishing online)" when you "Save As → PDF" — text documents come out much smaller.'],
          ['Remove pages you do not need', 'PDFs often have blank or repeated pages. Keep only what is needed — every page adds to the total size.'],
        ],
        mistakes: ['Making the file exactly the limit — some websites reject even a 200 KB file as "too big", so stay a little under.', 'Shrinking so much that the text cannot be read — the form can be rejected.', 'Forcing colour photo-like pages (a colour Aadhaar print) into very few KB — turn them black & white instead.', 'Uploading Aadhaar, PAN or marksheets to unknown websites — use a tool that does not upload your file.'],
        faq: [
          ['How do I reduce PDF size on my phone?', 'Open the PDF compressor in your browser, choose the KB (say 200), pick the PDF and download it. No app to install, and the file stays on your phone.'],
          ['How do I make a PDF smaller than 100 KB?', 'Choose 100 KB and turn on black & white for a scanned PDF. A one- or two-page PDF easily goes under 100 KB; for more pages, remove the ones you do not need.'],
          ['Does reducing PDF size spoil the quality?', 'A little, but with the right KB the text stays readable. Zoom in on the before/after view before you download.'],
        ],
      },
      hinglish: {
        title: 'PDF ka Size Kaise Kam Karein — 100, 200, 500 KB | NextGrade',
        desc: 'Mobile ya computer se PDF ka size 100 KB, 200 KB ya 500 KB se kam karne ka aasaan tarika: free tool se step by step, scan ki PDF ke liye black & white, bina tool ke doosre tareeke aur aam galtiyan.',
        h1: '📉 PDF ka size kaise kam karein',
        lead: 'Sarkari form, college admission ya naukri ki website aksar kehti hai — "PDF 200 KB se zyada nahi honi chahiye". Phone se scan ki gayi PDF aasani se 2–5 MB ki ban jaati hai. Neeche pehle sabse aasaan tarika hai, phir bina tool wale tareeke.',
        quick: [['Sabse aasaan tarika', 'PDF compressor mein KB chunein → PDF daalein → download'], ['Scan ki gayi PDF', '"Black & white" on karein — size sabse zyada ghatta hai'], ['Aam limit', '100 KB, 200 KB, 300 KB, 500 KB ya 1 MB'], ['App chahiye?', 'Nahi — browser mein chalta hai, file upload nahi hoti']],
        steps: [
          ['Form ki limit dekhein', 'Form mein likha hota hai "Max size 200 KB" ya "100 KB to 500 KB". Limit se thoda kam rakhein — jaise 200 KB limit ho to 180–190 KB, taaki upload mein dikkat na aaye.'],
          ['PDF compressor kholein aur KB chunein', 'Upar 100, 200, 300, 500 KB ya 1 MB chunein, ya apna number likhein. Sirf "chhota karein" chunne par tool achhi quality rakhkar jitna ho sake utna ghatata hai.'],
          ['Scan ki PDF ho to black & white on karein', 'Marksheet, Aadhaar, certificate jaise kaagazon mein rang ki zaroorat nahi hoti. Black & white se akshar saaf rehte hain aur size kai guna kam ho jaata hai.'],
          ['PDF chunein aur intezaar karein', 'Tool har page ko ek-ek karke chhota karta hai aur progress dikhata hai. 10–15 page ki PDF bhi phone par kuch second mein ban jaati hai.'],
          ['Pehle/baad dekhkar download karein', 'Pehla page zoom karke dekhein ki akshar padhe ja rahe hain. Theek ho to download ya share karein. Dhundhla lage to KB thoda badhakar dobara banayein.'],
        ],
        other: [
          ['Scan karte samay hi quality kam rakhein', 'Zyadatar scanner app mein "Quality" ya "Resolution" ka option hota hai. Kaagaz ke liye 150–200 DPI ya "Medium" kaafi hai; "High/Original" se file bewajah badi banti hai.'],
          ['Photo se PDF khud banayein', 'Agar kaagaz ki photos hain, to pehle photos ko chhota karein aur phir JPG se PDF tool mein jodein. Har page 80–100 KB ka ho to 3 page ki PDF lagbhag 300 KB banegi.'],
          ['Computer par Word se', 'Microsoft Word mein "Save As → PDF" ke samay "Minimum size (publishing online)" chunein — text wali file kaafi chhoti banti hai.'],
          ['Gair-zaroori page hatayein', 'Kai baar PDF mein khaali ya dohraye gaye page hote hain. Sirf zaroori page rakhein — har page ka size kul size mein judta hai.'],
        ],
        mistakes: ['Limit se bilkul barabar size rakhna — kuch website 200 KB ki file ko bhi "badi" bata deti hain, thoda kam rakhein.', 'Itna chhota kar dena ki akshar na padhe jaayein — form reject ho sakta hai.', 'Rangeen photo jaise page (Aadhaar ka colour print) ko bahut kam KB mein thoonsna — inhe black & white karein.', 'Anjaan website par Aadhaar, PAN ya marksheet upload karna — aisa tool use karein jo file upload na kare.'],
        faq: [
          ['Mobile mein PDF ka size kaise kam karein?', 'Browser mein PDF compressor kholein, KB chunein (jaise 200), PDF chunein aur download karein. Koi app install nahi karni padti aur file phone mein hi rehti hai.'],
          ['PDF ko 100 KB se kam kaise karein?', '100 KB chunein aur scan ki PDF ho to black & white on karein. Ek-do page ki PDF aasani se 100 KB se kam ho jaati hai; zyada page hon to gair-zaroori page hatayein.'],
          ['Kya PDF chhoti karne se quality kharab hoti hai?', 'Thodi ghatti hai, par sahi KB chunne par akshar saaf padhe jaate hain. Download se pehle "pehle/baad" mein zoom karke dekh lein.'],
        ],
      },
      bn: {
        title: 'PDF-এর সাইজ কীভাবে কমাবেন — 100, 200, 500 KB | NextGrade',
        desc: 'মোবাইল বা কম্পিউটার থেকে PDF-এর সাইজ 100 KB, 200 KB বা 500 KB-র কম করার সহজ উপায়: ফ্রি টুলে ধাপে ধাপে, স্ক্যান করা PDF-এর জন্য সাদা-কালো, টুল ছাড়া অন্য উপায় আর সাধারণ ভুল।',
        h1: '📉 PDF-এর সাইজ কীভাবে কমাবেন',
        lead: 'সরকারি ফর্ম, কলেজে ভর্তি বা চাকরির ওয়েবসাইট প্রায়ই বলে — "PDF 200 KB-র বেশি হবে না"। ফোনে স্ক্যান করা PDF সহজেই 2–5 MB হয়ে যায়। নিচে আগে সবচেয়ে সহজ উপায়, তারপর টুল ছাড়া উপায়।',
        quick: [['সবচেয়ে সহজ উপায়', 'PDF কম্প্রেসরে KB বাছুন → PDF দিন → ডাউনলোড'], ['স্ক্যান করা PDF', '"সাদা-কালো" চালু করুন — সাইজ সবচেয়ে বেশি কমে'], ['সাধারণ সীমা', '100 KB, 200 KB, 300 KB, 500 KB বা 1 MB'], ['অ্যাপ লাগবে?', 'না — ব্রাউজারেই চলে, ফাইল আপলোড হয় না']],
        steps: [
          ['ফর্মের সীমা দেখুন', 'ফর্মে লেখা থাকে "Max size 200 KB" বা "100 KB to 500 KB"। সীমার একটু নিচে রাখুন — 200 KB সীমা হলে 180–190 KB, যাতে আপলোডে সমস্যা না হয়।'],
          ['PDF কম্প্রেসর খুলে KB বাছুন', 'ওপরে 100, 200, 300, 500 KB বা 1 MB বাছুন, বা নিজের সংখ্যা লিখুন। শুধু "ছোট করুন" বাছলে টুল ভালো কোয়ালিটি রেখে যতটা সম্ভব কমায়।'],
          ['স্ক্যান করা PDF হলে সাদা-কালো চালু করুন', 'মার্কশিট, আধার, সার্টিফিকেটে রঙের দরকার হয় না। সাদা-কালোয় অক্ষর পরিষ্কার থাকে আর সাইজ কয়েক গুণ কমে যায়।'],
          ['PDF বেছে অপেক্ষা করুন', 'টুল প্রতিটি পাতা একে একে ছোট করে আর অগ্রগতি দেখায়। ১০–১৫ পাতার PDF-ও ফোনে কয়েক সেকেন্ডে হয়ে যায়।'],
          ['আগে/পরে দেখে ডাউনলোড করুন', 'প্রথম পাতা জুম করে দেখুন অক্ষর পড়া যাচ্ছে কি না। ঠিক থাকলে ডাউনলোড বা শেয়ার করুন। ঝাপসা লাগলে KB একটু বাড়িয়ে আবার বানান।'],
        ],
        other: [
          ['স্ক্যান করার সময়ই কোয়ালিটি কম রাখুন', 'বেশিরভাগ স্ক্যানার অ্যাপে "Quality" বা "Resolution" অপশন থাকে। কাগজের জন্য 150–200 DPI বা "Medium" যথেষ্ট; "High/Original"-এ ফাইল অকারণে বড় হয়।'],
          ['ছবি থেকে নিজেই PDF বানান', 'কাগজের ছবি থাকলে আগে ছবি ছোট করুন, তারপর JPG থেকে PDF টুলে জুড়ুন। প্রতি পাতা 80–100 KB হলে ৩ পাতার PDF প্রায় 300 KB হবে।'],
          ['কম্পিউটারে Word থেকে', 'Microsoft Word-এ "Save As → PDF"-এর সময় "Minimum size (publishing online)" বাছুন — লেখার ফাইল অনেক ছোট হয়।'],
          ['অদরকারি পাতা বাদ দিন', 'অনেক সময় PDF-এ ফাঁকা বা একই পাতা দুবার থাকে। শুধু দরকারি পাতা রাখুন — প্রতিটি পাতার সাইজ মোট সাইজে যোগ হয়।'],
        ],
        mistakes: ['একদম সীমার সমান সাইজ রাখা — কিছু ওয়েবসাইট 200 KB ফাইলকেও "বড়" বলে, একটু কম রাখুন।', 'এত ছোট করা যে অক্ষর পড়া যায় না — ফর্ম বাতিল হতে পারে।', 'রঙিন ছবির মতো পাতা (আধারের রঙিন প্রিন্ট) খুব কম KB-তে ঠাসা — এগুলো সাদা-কালো করুন।', 'অচেনা ওয়েবসাইটে আধার, PAN বা মার্কশিট আপলোড করা — এমন টুল ব্যবহার করুন যা ফাইল আপলোড করে না।'],
        faq: [
          ['মোবাইলে PDF-এর সাইজ কীভাবে কমাব?', 'ব্রাউজারে PDF কম্প্রেসর খুলুন, KB বাছুন (যেমন 200), PDF বেছে ডাউনলোড করুন। কোনো অ্যাপ লাগে না আর ফাইল ফোনেই থাকে।'],
          ['PDF 100 KB-র কম কীভাবে করব?', '100 KB বাছুন আর স্ক্যান করা PDF হলে সাদা-কালো চালু করুন। এক-দুই পাতার PDF সহজেই 100 KB-র নিচে নামে; বেশি পাতা হলে অদরকারি পাতা বাদ দিন।'],
          ['PDF ছোট করলে কি কোয়ালিটি খারাপ হয়?', 'একটু কমে, কিন্তু সঠিক KB বাছলে অক্ষর পরিষ্কার পড়া যায়। ডাউনলোডের আগে "আগে/পরে" জুম করে দেখে নিন।'],
        ],
      },
    },
  },
  // ------------------------------------------------------------------ 2. Photo size in KB
  {
    slug: 'photo-size-kb-kam-kaise-kare', emoji: '🗜️',
    tools: [
      ['/tools/image-compress/', '🗜️', N('इमेज कंप्रेसर', 'Image compressor', 'Image compressor', 'ইমেজ কম্প্রেসর')],
      ['/tools/image-compress/20kb/', '📸', N('फ़ोटो 20 KB', 'Photo 20 KB', 'Photo 20 KB', 'ছবি 20 KB')],
      ['/tools/image-compress/50kb/', '📸', N('फ़ोटो 50 KB', 'Photo 50 KB', 'Photo 50 KB', 'ছবি 50 KB')],
      ['/tools/image-compress/100kb/', '📸', N('फ़ोटो 100 KB', 'Photo 100 KB', 'Photo 100 KB', 'ছবি 100 KB')],
      ['/tools/image-resize/', '📐', N('फ़ोटो का साइज़ (px/cm) बदलें', 'Resize photo (px/cm)', 'Photo ka size (px/cm) badlein', 'ছবির মাপ (px/cm) বদলান')],
      ['/tools/form-helper/', '📝', N('परीक्षा फ़ॉर्म फ़ोटो-सिग्नेचर', 'Exam form photo & signature', 'Exam form photo-signature', 'পরীক্ষার ফর্মের ছবি-সই')],
    ],
    x: {
      hi: {
        title: 'फ़ोटो का साइज़ KB में कैसे कम करें — 20, 50, 100 KB | NextGrade',
        desc: 'फ़ोटो को 20 KB, 50 KB या 100 KB में बदलने का आसान तरीक़ा: KB और पिक्सल का फ़र्क़, फ़्री टूल से स्टेप बाय स्टेप, SSC, UPSC, बैंक, NEET फ़ॉर्म के साइज़ और आम ग़लतियाँ।',
        h1: '🗜️ फ़ोटो का साइज़ KB में कैसे कम करें',
        lead: 'फ़ोन की एक फ़ोटो 2–5 MB की होती है, जबकि फ़ॉर्म में अक्सर 20–50 KB की फ़ोटो माँगी जाती है। यहाँ जानिए फ़ोटो को सही KB में कैसे लाएँ — और KB के साथ पिक्सल (px) का ध्यान क्यों रखना है।',
        quick: [['सबसे आसान तरीक़ा', 'इमेज कंप्रेसर में KB चुनें → फ़ोटो डालें → डाउनलोड'], ['KB और px में फ़र्क़', 'KB = फ़ाइल का वज़न; px = फ़ोटो की लंबाई-चौड़ाई — फ़ॉर्म दोनों माँग सकता है'], ['आम फ़ॉर्म साइज़', 'फ़ोटो 20–50 KB, सिग्नेचर 10–20 KB (बैंक: 200×230 px फ़ोटो)'], ['एक साथ कई फ़ोटो', 'हाँ — सब चुनें, ZIP में डाउनलोड करें']],
        steps: [
          ['फ़ॉर्म में दोनों चीज़ें पढ़ें — KB और px', 'जैसे IBPS में फ़ोटो 200×230 px और 20–50 KB होनी चाहिए। अगर px भी लिखा है, तो पहले साइज़ (px) सही करें, फिर KB — या सीधे "परीक्षा फ़ॉर्म फ़ोटो-सिग्नेचर" टूल में परीक्षा चुनें, वह दोनों एक साथ करता है।'],
          ['इमेज कंप्रेसर में KB चुनें', '20, 50, 100, 200, 500 KB या अपना नंबर। फ़ॉर्म में "20 से 50 KB" लिखा हो तो 40–45 KB चुनें — बहुत कम KB से फ़ोटो धुंधली होती है।'],
          ['फ़ोटो चुनें या कैमरा से लें', 'गैलरी से एक या कई फ़ोटो चुनें। साफ़ रोशनी में, सादे बैकग्राउंड पर ली गई फ़ोटो कम KB में भी अच्छी दिखती है।'],
          ['पहले/बाद में क्वालिटी देखें', 'चेहरा और आँखें साफ़ दिखनी चाहिए। धुंधली लगे तो KB थोड़ा बढ़ाएँ।'],
          ['डाउनलोड करें और फ़ाइल का साइज़ जाँचें', 'डाउनलोड हुई फ़ाइल का साइज़ फ़ोन के "Files" ऐप में "Details" से देख सकते हैं। फिर फ़ॉर्म में अपलोड करें।'],
        ],
        other: [
          ['कैमरा की रिज़ॉल्यूशन कम करें', 'कैमरा सेटिंग में फ़ोटो साइज़ (जैसे 12 MP की जगह 2–3 MP) कम करने पर फ़ोटो पहले से छोटी बनती है — पर फ़ॉर्म की सटीक KB के लिए फिर भी कंप्रेस करना पड़ता है।'],
          ['फ़ोटो को क्रॉप करें', 'फ़ॉर्म की फ़ोटो में सिर्फ़ चेहरा और कंधे चाहिए। फ़ालतू हिस्सा काटने से साइज़ अपने आप घटता है।'],
          ['WhatsApp वाली ट्रिक पर भरोसा न करें', 'WhatsApp पर भेजने से फ़ोटो छोटी हो जाती है, पर उसका KB और px तय नहीं होता — फ़ॉर्म की लिमिट में आए, यह ज़रूरी नहीं। सटीक KB के लिए कंप्रेसर बेहतर है।'],
        ],
        mistakes: ['सिर्फ़ KB देखना और px भूल जाना — कई फ़ॉर्म ग़लत px पर भी फ़ोटो रिजेक्ट कर देते हैं।', 'स्क्रीनशॉट लेकर फ़ोटो छोटी करना — इससे फ़ोटो धुंधली और ग़लत आकार की बनती है।', 'PNG फ़ॉर्मेट में अपलोड करना जब JPG/JPEG माँगा गया हो।', 'पुरानी, टोपी या काले चश्मे वाली फ़ोटो — ज़्यादातर परीक्षाएँ हाल की, सादे बैकग्राउंड वाली फ़ोटो माँगती हैं।'],
        faq: [
          ['फ़ोटो को 20 KB में कैसे बदलें?', 'इमेज कंप्रेसर में 20 KB चुनें और फ़ोटो डालें। पहले फ़ोटो को चेहरे और कंधों तक क्रॉप कर लें — इससे 20 KB में भी फ़ोटो साफ़ रहती है।'],
          ['UPSC फ़ॉर्म में फ़ोटो और सिग्नेचर का साइज़ क्या है?', 'हमारे फ़ॉर्म-हेल्पर के अनुसार UPSC में फ़ोटो 550×700 px, 20–200 KB और सिग्नेचर 450×450 px, 20–100 KB। फ़ॉर्म भरते समय नोटिफ़िकेशन में एक बार ज़रूर मिलाएँ।'],
          ['KB और MB में क्या फ़र्क़ है?', '1 MB = 1024 KB। फ़ोन की फ़ोटो आमतौर पर 2–5 MB यानी 2000–5000 KB की होती है, जिसे फ़ॉर्म के लिए 20–100 KB करना पड़ता है।'],
        ],
      },
      en: {
        title: 'How to Reduce Photo Size to 20, 50, 100 KB | NextGrade',
        desc: 'The easy way to make a photo 20 KB, 50 KB or 100 KB: the difference between KB and pixels, step by step with a free tool, photo sizes for SSC, UPSC, bank and NEET forms, and common mistakes.',
        h1: '🗜️ How to reduce photo size in KB',
        lead: 'A phone photo is 2–5 MB, but forms usually ask for a 20–50 KB photo. Here is how to bring a photo to the right KB — and why you must watch the pixels (px) too.',
        quick: [['Easiest way', 'Choose the KB in the image compressor → add the photo → download'], ['KB vs px', 'KB = file weight; px = width and height of the photo — a form can ask for both'], ['Common form sizes', 'Photo 20–50 KB, signature 10–20 KB (banks: 200×230 px photo)'], ['Many photos at once?', 'Yes — pick them all and download a ZIP']],
        steps: [
          ['Read both numbers in the form — KB and px', 'For example, IBPS wants a 200×230 px photo of 20–50 KB. If px is given too, fix the size (px) first, then the KB — or pick your exam in the "Exam form photo & signature" tool, which does both at once.'],
          ['Choose the KB in the image compressor', '20, 50, 100, 200, 500 KB or your own number. If the form says "20 to 50 KB", choose 40–45 KB — very low KB makes the photo blurry.'],
          ['Pick a photo or take one', 'Choose one or many photos from the gallery. A photo taken in good light against a plain background looks good even at low KB.'],
          ['Check the quality in before/after', 'The face and eyes should be clear. If it looks blurry, raise the KB a little.'],
          ['Download and check the file size', 'You can see the downloaded file\'s size under "Details" in your phone\'s Files app. Then upload it to the form.'],
        ],
        other: [
          ['Lower the camera resolution', 'Reducing the photo size in camera settings (say 2–3 MP instead of 12 MP) makes smaller photos to begin with — but you will still need to compress to hit the form\'s exact KB.'],
          ['Crop the photo', 'A form photo only needs the face and shoulders. Cutting away the rest reduces the size on its own.'],
          ['Do not rely on the WhatsApp trick', 'Sending a photo on WhatsApp shrinks it, but its KB and px are not fixed — it may not fit the form\'s limit. A compressor is better for an exact KB.'],
        ],
        mistakes: ['Watching only KB and forgetting px — many forms reject a photo with the wrong pixel size too.', 'Taking a screenshot to make the photo smaller — it becomes blurry and the wrong shape.', 'Uploading PNG when JPG/JPEG is asked for.', 'Old photos, or with a cap or dark glasses — most exams want a recent photo on a plain background.'],
        faq: [
          ['How do I convert a photo to 20 KB?', 'Choose 20 KB in the image compressor and add the photo. Crop it to the face and shoulders first — that keeps it clear even at 20 KB.'],
          ['What are the UPSC photo and signature sizes?', 'As per our form helper, UPSC wants the photo at 550×700 px, 20–200 KB and the signature at 450×450 px, 20–100 KB. Always check once against the notification while filling the form.'],
          ['What is the difference between KB and MB?', '1 MB = 1024 KB. A phone photo is usually 2–5 MB, that is 2000–5000 KB, which has to come down to 20–100 KB for a form.'],
        ],
      },
      hinglish: {
        title: 'Photo ka Size KB mein Kaise Kam Karein — 20, 50, 100 KB | NextGrade',
        desc: 'Photo ko 20 KB, 50 KB ya 100 KB mein badalne ka aasaan tarika: KB aur pixel ka farq, free tool se step by step, SSC, UPSC, bank, NEET form ke size aur aam galtiyan.',
        h1: '🗜️ Photo ka size KB mein kaise kam karein',
        lead: 'Phone ki ek photo 2–5 MB ki hoti hai, jabki form mein aksar 20–50 KB ki photo maangi jaati hai. Yahan jaaniye photo ko sahi KB mein kaise laayein — aur KB ke saath pixel (px) ka dhyaan kyon rakhna hai.',
        quick: [['Sabse aasaan tarika', 'Image compressor mein KB chunein → photo daalein → download'], ['KB aur px mein farq', 'KB = file ka wazan; px = photo ki lambai-chaudai — form dono maang sakta hai'], ['Aam form size', 'Photo 20–50 KB, signature 10–20 KB (bank: 200×230 px photo)'], ['Ek saath kai photos', 'Haan — sab chunein, ZIP mein download karein']],
        steps: [
          ['Form mein dono cheezein padhein — KB aur px', 'Jaise IBPS mein photo 200×230 px aur 20–50 KB honi chahiye. Agar px bhi likha hai, to pehle size (px) sahi karein, phir KB — ya seedhe "Exam form photo-signature" tool mein exam chunein, woh dono ek saath karta hai.'],
          ['Image compressor mein KB chunein', '20, 50, 100, 200, 500 KB ya apna number. Form mein "20 se 50 KB" likha ho to 40–45 KB chunein — bahut kam KB se photo dhundhli hoti hai.'],
          ['Photo chunein ya camera se lein', 'Gallery se ek ya kai photos chunein. Saaf roshni mein, saade background par li gayi photo kam KB mein bhi achhi dikhti hai.'],
          ['Pehle/baad mein quality dekhein', 'Chehra aur aankhein saaf dikhni chahiye. Dhundhli lage to KB thoda badhayein.'],
          ['Download karein aur file ka size jaanchein', 'Download hui file ka size phone ke "Files" app mein "Details" se dekh sakte hain. Phir form mein upload karein.'],
        ],
        other: [
          ['Camera ki resolution kam karein', 'Camera setting mein photo size (jaise 12 MP ki jagah 2–3 MP) kam karne par photo pehle se chhoti banti hai — par form ki sahi KB ke liye phir bhi compress karna padta hai.'],
          ['Photo ko crop karein', 'Form ki photo mein sirf chehra aur kandhe chahiye. Faltu hissa kaatne se size apne aap ghatta hai.'],
          ['WhatsApp wali trick par bharosa na karein', 'WhatsApp par bhejne se photo chhoti ho jaati hai, par uska KB aur px tay nahi hota — form ki limit mein aaye, yeh zaroori nahi. Sahi KB ke liye compressor behtar hai.'],
        ],
        mistakes: ['Sirf KB dekhna aur px bhool jaana — kai form galat px par bhi photo reject kar dete hain.', 'Screenshot lekar photo chhoti karna — isse photo dhundhli aur galat aakar ki banti hai.', 'PNG format mein upload karna jab JPG/JPEG maanga gaya ho.', 'Purani, topi ya kaale chashme wali photo — zyadatar exams haal ki, saade background wali photo maangte hain.'],
        faq: [
          ['Photo ko 20 KB mein kaise badlein?', 'Image compressor mein 20 KB chunein aur photo daalein. Pehle photo ko chehre aur kandhon tak crop kar lein — isse 20 KB mein bhi photo saaf rehti hai.'],
          ['UPSC form mein photo aur signature ka size kya hai?', 'Hamare form-helper ke anusaar UPSC mein photo 550×700 px, 20–200 KB aur signature 450×450 px, 20–100 KB. Form bharte samay notification mein ek baar zaroor milayein.'],
          ['KB aur MB mein kya farq hai?', '1 MB = 1024 KB. Phone ki photo aamtaur par 2–5 MB yaani 2000–5000 KB ki hoti hai, jise form ke liye 20–100 KB karna padta hai.'],
        ],
      },
      bn: {
        title: 'ছবির সাইজ KB-তে কীভাবে কমাবেন — 20, 50, 100 KB | NextGrade',
        desc: 'ছবিকে 20 KB, 50 KB বা 100 KB করার সহজ উপায়: KB আর পিক্সেলের পার্থক্য, ফ্রি টুলে ধাপে ধাপে, SSC, UPSC, ব্যাংক, NEET ফর্মের মাপ আর সাধারণ ভুল।',
        h1: '🗜️ ছবির সাইজ KB-তে কীভাবে কমাবেন',
        lead: 'ফোনের একটা ছবি 2–5 MB হয়, অথচ ফর্মে সাধারণত 20–50 KB-র ছবি চায়। এখানে জানুন ছবিকে সঠিক KB-তে কীভাবে আনবেন — আর KB-র সঙ্গে পিক্সেলের (px) দিকে কেন খেয়াল রাখতে হবে।',
        quick: [['সবচেয়ে সহজ উপায়', 'ইমেজ কম্প্রেসরে KB বাছুন → ছবি দিন → ডাউনলোড'], ['KB আর px-এর পার্থক্য', 'KB = ফাইলের ওজন; px = ছবির দৈর্ঘ্য-প্রস্থ — ফর্ম দুটোই চাইতে পারে'], ['সাধারণ ফর্মের মাপ', 'ছবি 20–50 KB, সই 10–20 KB (ব্যাংক: 200×230 px ছবি)'], ['একসঙ্গে অনেক ছবি', 'হ্যাঁ — সব বেছে ZIP-এ ডাউনলোড করুন']],
        steps: [
          ['ফর্মে দুটো জিনিসই পড়ুন — KB আর px', 'যেমন IBPS-এ ছবি 200×230 px আর 20–50 KB হতে হবে। px-ও লেখা থাকলে আগে মাপ (px) ঠিক করুন, তারপর KB — বা সোজা "পরীক্ষার ফর্মের ছবি-সই" টুলে পরীক্ষা বাছুন, সেটা দুটোই একসঙ্গে করে।'],
          ['ইমেজ কম্প্রেসরে KB বাছুন', '20, 50, 100, 200, 500 KB বা নিজের সংখ্যা। ফর্মে "20 থেকে 50 KB" লেখা থাকলে 40–45 KB বাছুন — খুব কম KB-তে ছবি ঝাপসা হয়।'],
          ['ছবি বাছুন বা ক্যামেরায় তুলুন', 'গ্যালারি থেকে এক বা একাধিক ছবি বাছুন। ভালো আলোয়, সাদামাটা পেছনের দিকে তোলা ছবি কম KB-তেও ভালো দেখায়।'],
          ['আগে/পরে কোয়ালিটি দেখুন', 'মুখ আর চোখ পরিষ্কার দেখা উচিত। ঝাপসা লাগলে KB একটু বাড়ান।'],
          ['ডাউনলোড করে ফাইলের সাইজ দেখুন', 'ফোনের "Files" অ্যাপে "Details"-এ ডাউনলোড করা ফাইলের সাইজ দেখা যায়। তারপর ফর্মে আপলোড করুন।'],
        ],
        other: [
          ['ক্যামেরার রেজোলিউশন কমান', 'ক্যামেরা সেটিংসে ছবির সাইজ (12 MP-র বদলে 2–3 MP) কমালে ছবি শুরু থেকেই ছোট হয় — তবে ফর্মের সঠিক KB-র জন্য তবুও কম্প্রেস করতে হয়।'],
          ['ছবি ক্রপ করুন', 'ফর্মের ছবিতে শুধু মুখ আর কাঁধ লাগে। বাকি অংশ কেটে দিলে সাইজ নিজেই কমে।'],
          ['WhatsApp-এর কৌশলে ভরসা করবেন না', 'WhatsApp-এ পাঠালে ছবি ছোট হয়, কিন্তু তার KB আর px নির্দিষ্ট থাকে না — ফর্মের সীমায় আসবে এমন নয়। সঠিক KB-র জন্য কম্প্রেসর ভালো।'],
        ],
        mistakes: ['শুধু KB দেখা আর px ভুলে যাওয়া — অনেক ফর্ম ভুল px-এও ছবি বাতিল করে।', 'স্ক্রিনশট নিয়ে ছবি ছোট করা — এতে ছবি ঝাপসা আর ভুল আকারের হয়।', 'JPG/JPEG চাইলে PNG আপলোড করা।', 'পুরোনো, টুপি বা কালো চশমা পরা ছবি — বেশিরভাগ পরীক্ষা সাম্প্রতিক, সাদামাটা পেছনের ছবি চায়।'],
        faq: [
          ['ছবিকে 20 KB কীভাবে করব?', 'ইমেজ কম্প্রেসরে 20 KB বেছে ছবি দিন। আগে ছবিকে মুখ আর কাঁধ পর্যন্ত ক্রপ করে নিন — তাতে 20 KB-তেও ছবি পরিষ্কার থাকে।'],
          ['UPSC ফর্মে ছবি আর সইয়ের মাপ কত?', 'আমাদের ফর্ম-হেল্পার অনুযায়ী UPSC-তে ছবি 550×700 px, 20–200 KB আর সই 450×450 px, 20–100 KB। ফর্ম ভরার সময় বিজ্ঞপ্তির সঙ্গে একবার মিলিয়ে নিন।'],
          ['KB আর MB-র পার্থক্য কী?', '1 MB = 1024 KB। ফোনের ছবি সাধারণত 2–5 MB, মানে 2000–5000 KB, যা ফর্মের জন্য 20–100 KB করতে হয়।'],
        ],
      },
    },
  },
  // ------------------------------------------------------------------ 3. Online signature
  {
    slug: 'online-signature-kaise-banaye', emoji: '✍️',
    tools: [
      ['/tools/signature-maker/', '✍️', N('सिग्नेचर मेकर', 'Signature maker', 'Signature maker', 'সই মেকার')],
      ['/tools/signature-maker/transparent/', '🔳', N('ट्रांसपेरेंट सिग्नेचर (PNG)', 'Transparent signature (PNG)', 'Transparent signature (PNG)', 'স্বচ্ছ সই (PNG)')],
      ['/tools/form-helper/', '📝', N('परीक्षा फ़ॉर्म फ़ोटो-सिग्नेचर', 'Exam form photo & signature', 'Exam form photo-signature', 'পরীক্ষার ফর্মের ছবি-সই')],
      ['/tools/image-compress/20kb/', '📸', N('इमेज 20 KB', 'Image 20 KB', 'Image 20 KB', 'ছবি 20 KB')],
    ],
    x: {
      hi: {
        title: 'ऑनलाइन सिग्नेचर कैसे बनाएँ — मोबाइल पर, ट्रांसपेरेंट PNG | NextGrade',
        desc: 'मोबाइल पर उँगली से साइन करके या काग़ज़ के साइन की फ़ोटो से साफ़ सिग्नेचर बनाने का तरीक़ा: ट्रांसपेरेंट PNG या सफ़ेद JPG, फ़ॉर्म के px और KB में — और डिजिटल सिग्नेचर (DSC) से फ़र्क़।',
        h1: '✍️ ऑनलाइन सिग्नेचर कैसे बनाएँ',
        lead: 'नौकरी के फ़ॉर्म, ऑफ़र लेटर, PDF दस्तावेज़ या रेज़्यूमे — हर जगह साइन की साफ़ इमेज चाहिए। यहाँ दो तरीक़े हैं: स्क्रीन पर सीधे साइन करना, या काग़ज़ पर किए साइन की फ़ोटो को साफ़ करना। आख़िर में यह भी कि यह "डिजिटल सिग्नेचर सर्टिफ़िकेट" से अलग क्यों है।',
        quick: [['सबसे आसान तरीक़ा', 'सिग्नेचर मेकर → साइन करें या फ़ोटो डालें → PNG/JPG डाउनलोड'], ['फ़ॉर्म के लिए', 'ज़्यादातर फ़ॉर्म: सफ़ेद बैकग्राउंड, काली/नीली स्याही, 10–20 KB'], ['PDF/दस्तावेज़ पर लगाने के लिए', 'ट्रांसपेरेंट PNG — पीछे का सफ़ेद हिस्सा नहीं दिखता'], ['क्या यह DSC है?', 'नहीं — यह साइन की तस्वीर है, क़ानूनी डिजिटल सिग्नेचर सर्टिफ़िकेट नहीं']],
        steps: [
          ['तरीक़ा चुनें — स्क्रीन, काग़ज़ या नाम', 'स्क्रीन पर उँगली या स्टाइलस से साइन करें; या सफ़ेद काग़ज़ पर काले/नीले पेन से साइन करके उसकी फ़ोटो डालें; या नाम लिखकर कोई स्टाइल चुनें। फ़ॉर्म में असली साइन ही दें — काग़ज़ वाला तरीक़ा सबसे भरोसेमंद है।'],
          ['रंग चुनें — काला या नीला', 'ज़्यादातर फ़ॉर्म काली या नीली स्याही माँगते हैं। काग़ज़ की फ़ोटो से टूल पीछे का धब्बेदार काग़ज़ हटाकर सिर्फ़ स्याही रखता है।'],
          ['फ़ॉर्म का साइज़ भरें', '"फ़ॉर्म के लिए सही साइज़" चालू करें और px व KB भरें — जैसे IBPS के लिए 140×60 px, अधिकतम 20 KB। परीक्षा के हिसाब से साइज़ के लिए फ़ॉर्म-हेल्पर देखें।'],
          ['PNG या JPG चुनें', 'PDF, Word या इमेज पर साइन चिपकाना हो तो ट्रांसपेरेंट PNG; ऑनलाइन फ़ॉर्म में अपलोड करना हो तो सफ़ेद बैकग्राउंड वाली JPG (ज़्यादातर फ़ॉर्म JPG ही लेते हैं)।'],
          ['डाउनलोड करें और ज़ूम करके देखें', 'साइन के किनारे साफ़ होने चाहिए, कोई धब्बा या काग़ज़ की लकीर न हो। फ़ाइल फ़ोन में ही बनती है, कहीं अपलोड नहीं होती।'],
        ],
        other: [
          ['काग़ज़ पर साइन की अच्छी फ़ोटो कैसे लें', 'सादा सफ़ेद काग़ज़ लें, मोटे पेन से थोड़ा बड़ा साइन करें, दिन की रोशनी में सीधे ऊपर से फ़ोटो लें ताकि फ़ोन की परछाईं न पड़े।'],
          ['PDF पर साइन लगाना', 'ट्रांसपेरेंट PNG बनाकर उसे किसी भी PDF एडिटर में "Image" की तरह जोड़ें। फ़ोन पर कई PDF ऐप में "Sign" या "Fill & Sign" का विकल्प भी होता है।'],
          ['असली डिजिटल सिग्नेचर (DSC) कब चाहिए', 'टेंडर, कंपनी रजिस्ट्रेशन (MCA), इनकम टैक्स के कुछ काम और GST जैसे कामों में क़ानूनी Digital Signature Certificate (DSC) चाहिए, जो सरकार से मान्य Certifying Authority देती है। आधार से eSign भी एक अलग सेवा है। इमेज वाला साइन इनकी जगह नहीं ले सकता।'],
        ],
        mistakes: ['फ़ॉर्म में नाम टाइप करके बना "स्टाइलिश" साइन देना — परीक्षा और बैंक फ़ॉर्म में अपना असली साइन ही दें।', 'लाइन वाले या रंगीन काग़ज़ पर साइन करना — बैकग्राउंड की लकीरें साइन में आ जाती हैं।', 'साइन को बहुत छोटा या बहुत मोटा करना — फ़ॉर्म के px में ठीक से फ़िट करें।', 'CAPITAL LETTERS में नाम लिखकर साइन की जगह अपलोड करना — कई परीक्षाएँ इसे रिजेक्ट करती हैं।'],
        faq: [
          ['मोबाइल पर सिग्नेचर कैसे बनाएँ?', 'सिग्नेचर मेकर खोलें, "बनाकर" चुनें और स्क्रीन पर उँगली से साइन करें। रंग चुनें और PNG या JPG डाउनलोड करें — कोई ऐप नहीं चाहिए।'],
          ['ट्रांसपेरेंट सिग्नेचर कैसे बनाएँ?', 'काग़ज़ के साइन की फ़ोटो डालें या स्क्रीन पर साइन करें और "PNG (ट्रांसपेरेंट)" डाउनलोड करें। इसे किसी भी दस्तावेज़ पर लगाने पर पीछे का सफ़ेद हिस्सा नहीं दिखेगा।'],
          ['क्या ऑनलाइन बना साइन क़ानूनी डिजिटल सिग्नेचर है?', 'नहीं। यह आपके साइन की इमेज है, जो फ़ॉर्म और आम दस्तावेज़ों के लिए ठीक है। क़ानूनी डिजिटल सिग्नेचर के लिए मान्य Certifying Authority से DSC लेना होता है।'],
        ],
      },
      en: {
        title: 'How to Create an Online Signature — Transparent PNG | NextGrade',
        desc: 'How to make a clean signature by signing with your finger on a phone or from a photo of your signature on paper: transparent PNG or white JPG, at a form\'s px and KB — and how it differs from a digital signature (DSC).',
        h1: '✍️ How to create an online signature',
        lead: 'Job forms, offer letters, PDF documents and resumes all need a clean image of your signature. There are two ways: sign directly on the screen, or clean up a photo of a signature made on paper. At the end, why this is not the same as a "digital signature certificate".',
        quick: [['Easiest way', 'Signature maker → sign or add a photo → download PNG/JPG'], ['For forms', 'Most forms: white background, black/blue ink, 10–20 KB'], ['To place on a PDF/document', 'Transparent PNG — the white behind it does not show'], ['Is this a DSC?', 'No — it is an image of your signature, not a legal digital signature certificate']],
        steps: [
          ['Choose a way — screen, paper or name', 'Sign with a finger or stylus on the screen; or sign on white paper with a black/blue pen and add its photo; or type your name and pick a style. For forms, use your real signature — the paper method is the most reliable.'],
          ['Choose the colour — black or blue', 'Most forms ask for black or blue ink. From a paper photo, the tool removes the patchy paper and keeps only the ink.'],
          ['Enter the form\'s size', 'Turn on "right size for forms" and enter px and KB — for IBPS, 140×60 px, at most 20 KB. See the form helper for sizes by exam.'],
          ['Choose PNG or JPG', 'For pasting the signature onto a PDF, Word file or image, use transparent PNG; for uploading to an online form, use JPG with a white background (most forms only take JPG).'],
          ['Download and zoom in to check', 'The edges of the signature should be clean, with no spots or paper lines. The file is made on your phone and never uploaded.'],
        ],
        other: [
          ['How to take a good photo of a paper signature', 'Use plain white paper, sign a little larger with a thick pen, and take the photo straight from above in daylight so your phone\'s shadow does not fall on it.'],
          ['Adding a signature to a PDF', 'Make a transparent PNG and add it as an "Image" in any PDF editor. Many PDF apps on phones also have a "Sign" or "Fill & Sign" option.'],
          ['When you need a real digital signature (DSC)', 'Tenders, company registration (MCA), some income tax work and GST need a legal Digital Signature Certificate (DSC) issued by a government-licensed Certifying Authority. Aadhaar eSign is another separate service. An image of your signature cannot replace these.'],
        ],
        mistakes: ['Using a "stylish" typed-name signature on forms — give your real signature for exam and bank forms.', 'Signing on lined or coloured paper — the lines get into the signature.', 'Making the signature too small or too thick — fit it properly within the form\'s px.', 'Uploading your name in CAPITAL LETTERS instead of a signature — many exams reject this.'],
        faq: [
          ['How do I create a signature on my phone?', 'Open the signature maker, choose "draw" and sign on the screen with your finger. Pick a colour and download PNG or JPG — no app needed.'],
          ['How do I make a transparent signature?', 'Add a photo of your paper signature or sign on the screen, and download "PNG (transparent)". When placed on any document, the white behind it will not show.'],
          ['Is a signature made online a legal digital signature?', 'No. It is an image of your signature, fine for forms and everyday documents. For a legal digital signature, you need a DSC from a licensed Certifying Authority.'],
        ],
      },
      hinglish: {
        title: 'Online Signature Kaise Banayein — Mobile par, Transparent PNG | NextGrade',
        desc: 'Mobile par ungli se sign karke ya kaagaz ke sign ki photo se saaf signature banane ka tarika: transparent PNG ya safed JPG, form ke px aur KB mein — aur digital signature (DSC) se farq.',
        h1: '✍️ Online signature kaise banayein',
        lead: 'Naukri ke form, offer letter, PDF document ya resume — har jagah sign ki saaf image chahiye. Yahan do tareeke hain: screen par seedhe sign karna, ya kaagaz par kiye sign ki photo ko saaf karna. Aakhir mein yeh bhi ki yeh "digital signature certificate" se alag kyon hai.',
        quick: [['Sabse aasaan tarika', 'Signature maker → sign karein ya photo daalein → PNG/JPG download'], ['Form ke liye', 'Zyadatar form: safed background, kaali/neeli syahi, 10–20 KB'], ['PDF/document par lagane ke liye', 'Transparent PNG — peeche ka safed hissa nahi dikhta'], ['Kya yeh DSC hai?', 'Nahi — yeh sign ki tasveer hai, kanooni digital signature certificate nahi']],
        steps: [
          ['Tarika chunein — screen, kaagaz ya naam', 'Screen par ungli ya stylus se sign karein; ya safed kaagaz par kaale/neele pen se sign karke uski photo daalein; ya naam likhkar koi style chunein. Form mein asli sign hi dein — kaagaz wala tarika sabse bharosemand hai.'],
          ['Rang chunein — kaala ya neela', 'Zyadatar form kaali ya neeli syahi maangte hain. Kaagaz ki photo se tool peeche ka dhabbedaar kaagaz hatakar sirf syahi rakhta hai.'],
          ['Form ka size bharein', '"Form ke liye sahi size" on karein aur px va KB bharein — jaise IBPS ke liye 140×60 px, adhiktam 20 KB. Exam ke hisaab se size ke liye form-helper dekhein.'],
          ['PNG ya JPG chunein', 'PDF, Word ya image par sign chipkana ho to transparent PNG; online form mein upload karna ho to safed background wali JPG (zyadatar form JPG hi lete hain).'],
          ['Download karein aur zoom karke dekhein', 'Sign ke kinaare saaf hone chahiye, koi dhabba ya kaagaz ki lakeer na ho. File phone mein hi banti hai, kahin upload nahi hoti.'],
        ],
        other: [
          ['Kaagaz par sign ki achhi photo kaise lein', 'Saada safed kaagaz lein, mote pen se thoda bada sign karein, din ki roshni mein seedhe upar se photo lein taaki phone ki parchhai na pade.'],
          ['PDF par sign lagana', 'Transparent PNG banakar use kisi bhi PDF editor mein "Image" ki tarah jodein. Phone par kai PDF apps mein "Sign" ya "Fill & Sign" ka option bhi hota hai.'],
          ['Asli digital signature (DSC) kab chahiye', 'Tender, company registration (MCA), income tax ke kuch kaam aur GST jaise kaamon mein kanooni Digital Signature Certificate (DSC) chahiye, jo sarkar se maanya Certifying Authority deti hai. Aadhaar se eSign bhi ek alag seva hai. Image wala sign inki jagah nahi le sakta.'],
        ],
        mistakes: ['Form mein naam type karke bana "stylish" sign dena — exam aur bank form mein apna asli sign hi dein.', 'Line wale ya rangeen kaagaz par sign karna — background ki lakeerein sign mein aa jaati hain.', 'Sign ko bahut chhota ya bahut mota karna — form ke px mein theek se fit karein.', 'CAPITAL LETTERS mein naam likhkar sign ki jagah upload karna — kai exams ise reject karte hain.'],
        faq: [
          ['Mobile par signature kaise banayein?', 'Signature maker kholein, "banakar" chunein aur screen par ungli se sign karein. Rang chunein aur PNG ya JPG download karein — koi app nahi chahiye.'],
          ['Transparent signature kaise banayein?', 'Kaagaz ke sign ki photo daalein ya screen par sign karein aur "PNG (transparent)" download karein. Ise kisi bhi document par lagane par peeche ka safed hissa nahi dikhega.'],
          ['Kya online bana sign kanooni digital signature hai?', 'Nahi. Yeh aapke sign ki image hai, jo form aur aam documents ke liye theek hai. Kanooni digital signature ke liye maanya Certifying Authority se DSC lena hota hai.'],
        ],
      },
      bn: {
        title: 'অনলাইনে সই কীভাবে বানাবেন — মোবাইলে, স্বচ্ছ PNG | NextGrade',
        desc: 'মোবাইলে আঙুল দিয়ে সই করে বা কাগজের সইয়ের ছবি থেকে পরিষ্কার সই বানানোর উপায়: স্বচ্ছ PNG বা সাদা JPG, ফর্মের px আর KB-তে — আর ডিজিটাল সিগনেচার (DSC) থেকে পার্থক্য।',
        h1: '✍️ অনলাইনে সই কীভাবে বানাবেন',
        lead: 'চাকরির ফর্ম, অফার লেটার, PDF নথি বা রেজিউমে — সব জায়গায় সইয়ের পরিষ্কার ছবি লাগে। এখানে দুটো উপায়: সোজা স্ক্রিনে সই করা, বা কাগজে করা সইয়ের ছবি পরিষ্কার করা। শেষে এটাও যে এটা কেন "ডিজিটাল সিগনেচার সার্টিফিকেট" নয়।',
        quick: [['সবচেয়ে সহজ উপায়', 'সই মেকার → সই করুন বা ছবি দিন → PNG/JPG ডাউনলোড'], ['ফর্মের জন্য', 'বেশিরভাগ ফর্ম: সাদা পেছন, কালো/নীল কালি, 10–20 KB'], ['PDF/নথিতে বসানোর জন্য', 'স্বচ্ছ PNG — পেছনের সাদা অংশ দেখা যায় না'], ['এটা কি DSC?', 'না — এটা সইয়ের ছবি, আইনি ডিজিটাল সিগনেচার সার্টিফিকেট নয়']],
        steps: [
          ['উপায় বাছুন — স্ক্রিন, কাগজ বা নাম', 'স্ক্রিনে আঙুল বা স্টাইলাস দিয়ে সই করুন; বা সাদা কাগজে কালো/নীল কলমে সই করে তার ছবি দিন; বা নাম লিখে একটা স্টাইল বাছুন। ফর্মে আসল সই-ই দিন — কাগজের উপায়টাই সবচেয়ে নির্ভরযোগ্য।'],
          ['রং বাছুন — কালো বা নীল', 'বেশিরভাগ ফর্ম কালো বা নীল কালি চায়। কাগজের ছবি থেকে টুল দাগওয়ালা কাগজ সরিয়ে শুধু কালিটুকু রাখে।'],
          ['ফর্মের মাপ দিন', '"ফর্মের সঠিক মাপ" চালু করে px আর KB দিন — যেমন IBPS-এর জন্য 140×60 px, সর্বোচ্চ 20 KB। পরীক্ষা অনুযায়ী মাপ জানতে ফর্ম-হেল্পার দেখুন।'],
          ['PNG বা JPG বাছুন', 'PDF, Word বা ছবিতে সই বসাতে চাইলে স্বচ্ছ PNG; অনলাইন ফর্মে আপলোড করতে হলে সাদা পেছনের JPG (বেশিরভাগ ফর্ম JPG-ই নেয়)।'],
          ['ডাউনলোড করে জুম করে দেখুন', 'সইয়ের কিনারা পরিষ্কার হওয়া উচিত, কোনো দাগ বা কাগজের রেখা নয়। ফাইল ফোনেই তৈরি হয়, কোথাও আপলোড হয় না।'],
        ],
        other: [
          ['কাগজের সইয়ের ভালো ছবি কীভাবে তুলবেন', 'সাদামাটা সাদা কাগজ নিন, মোটা কলমে একটু বড় করে সই করুন, দিনের আলোয় সোজা ওপর থেকে ছবি তুলুন যাতে ফোনের ছায়া না পড়ে।'],
          ['PDF-এ সই বসানো', 'স্বচ্ছ PNG বানিয়ে যেকোনো PDF এডিটরে "Image" হিসেবে যোগ করুন। ফোনের অনেক PDF অ্যাপে "Sign" বা "Fill & Sign" অপশনও থাকে।'],
          ['আসল ডিজিটাল সিগনেচার (DSC) কখন লাগে', 'টেন্ডার, কোম্পানি রেজিস্ট্রেশন (MCA), আয়করের কিছু কাজ আর GST-র মতো কাজে আইনি Digital Signature Certificate (DSC) লাগে, যা সরকার-স্বীকৃত Certifying Authority দেয়। আধার দিয়ে eSign-ও আলাদা পরিষেবা। ছবির সই এগুলোর জায়গা নিতে পারে না।'],
        ],
        mistakes: ['ফর্মে নাম টাইপ করে বানানো "স্টাইলিশ" সই দেওয়া — পরীক্ষা আর ব্যাংকের ফর্মে নিজের আসল সই দিন।', 'লাইনটানা বা রঙিন কাগজে সই করা — পেছনের রেখা সইয়ে চলে আসে।', 'সই খুব ছোট বা খুব মোটা করা — ফর্মের px-এ ঠিকমতো বসান।', 'সইয়ের বদলে CAPITAL LETTERS-এ নাম লিখে আপলোড করা — অনেক পরীক্ষা এটা বাতিল করে।'],
        faq: [
          ['মোবাইলে সই কীভাবে বানাব?', 'সই মেকার খুলে "এঁকে" বাছুন আর স্ক্রিনে আঙুল দিয়ে সই করুন। রং বেছে PNG বা JPG ডাউনলোড করুন — কোনো অ্যাপ লাগে না।'],
          ['স্বচ্ছ সই কীভাবে বানাব?', 'কাগজের সইয়ের ছবি দিন বা স্ক্রিনে সই করুন, তারপর "PNG (স্বচ্ছ)" ডাউনলোড করুন। যেকোনো নথিতে বসালে পেছনের সাদা অংশ দেখা যাবে না।'],
          ['অনলাইনে বানানো সই কি আইনি ডিজিটাল সিগনেচার?', 'না। এটা আপনার সইয়ের ছবি, ফর্ম আর সাধারণ নথির জন্য ঠিক আছে। আইনি ডিজিটাল সিগনেচারের জন্য স্বীকৃত Certifying Authority থেকে DSC নিতে হয়।'],
        ],
      },
    },
  },
  // ------------------------------------------------------------------ 4. Passport size photo
  {
    slug: 'passport-size-photo-kaise-banaye', emoji: '🪪',
    tools: [
      ['/tools/passport-photo/', '🪪', N('पासपोर्ट साइज़ फ़ोटो मेकर', 'Passport size photo maker', 'Passport size photo maker', 'পাসপোর্ট সাইজ ছবি')],
      ['/tools/image-resize/3.5x4.5-cm/', '📐', N('3.5×4.5 cm फ़ोटो', '3.5×4.5 cm photo', '3.5×4.5 cm photo', '3.5×4.5 cm ছবি')],
      ['/tools/image-crop/', '✂️', N('फ़ोटो क्रॉप', 'Crop photo', 'Photo crop', 'ছবি ক্রপ')],
      ['/tools/image-compress/50kb/', '📸', N('फ़ोटो 50 KB', 'Photo 50 KB', 'Photo 50 KB', 'ছবি 50 KB')],
    ],
    x: {
      hi: {
        title: 'पासपोर्ट साइज़ फ़ोटो घर पर कैसे बनाएँ — 3.5×4.5 cm | NextGrade',
        desc: 'मोबाइल से घर पर पासपोर्ट साइज़ फ़ोटो बनाने का तरीक़ा: फ़ोटो कैसे खींचें, सफ़ेद/नीला बैकग्राउंड, 3.5×4.5 cm या 2×2 इंच, 4×6 शीट पर कई फ़ोटो प्रिंट करवाना और फ़ॉर्म के लिए KB वाली डिजिटल फ़ोटो।',
        h1: '🪪 पासपोर्ट साइज़ फ़ोटो घर पर कैसे बनाएँ',
        lead: 'स्कूल-कॉलेज के फ़ॉर्म, नौकरी, बैंक KYC या सिम कार्ड — पासपोर्ट साइज़ फ़ोटो बार-बार चाहिए। मोबाइल से अच्छी फ़ोटो खींचकर आप घर पर ही सही साइज़ और सफ़ेद बैकग्राउंड वाली फ़ोटो बना सकते हैं, और 4×6 की एक शीट पर कई फ़ोटो किसी भी फ़ोटो दुकान से सस्ते में प्रिंट करवा सकते हैं।',
        quick: [['भारत का आम साइज़', '3.5 × 4.5 cm, सफ़ेद बैकग्राउंड'], ['अमेरिका (US) वीज़ा', '2 × 2 इंच (5.1 × 5.1 cm)'], ['प्रिंट के लिए', '4×6 इंच की शीट पर कई फ़ोटो — फ़ोटो दुकान पर एक प्रिंट जितना ख़र्च'], ['भारतीय पासपोर्ट', 'फ़ोटो पासपोर्ट सेवा केंद्र (PSK) पर ही खिंचती है — साथ ले जाने की ज़रूरत नहीं']],
        steps: [
          ['फ़ोटो सही तरीक़े से खींचें', 'हल्की दीवार के सामने, दिन की रोशनी में (खिड़की की ओर मुँह करके) खड़े हों। फ़ोन आँखों की ऊँचाई पर रखें, 1–1.5 मीटर दूर से फ़ोटो लें। सीधे कैमरे की ओर देखें, मुँह बंद, चेहरे पर परछाईं न हो। चश्मा उतार दें और टोपी न पहनें।'],
          ['पासपोर्ट फ़ोटो मेकर में फ़ोटो डालें', 'बैकग्राउंड अपने आप हटकर सफ़ेद हो जाता है और चेहरा बीच में सेट हो जाता है। ज़रूरत हो तो फ़ोटो को थोड़ा खिसकाएँ या छोटा-बड़ा करें।'],
          ['साइज़ और बैकग्राउंड का रंग चुनें', 'भारत के ज़्यादातर फ़ॉर्म के लिए 3.5×4.5 cm और सफ़ेद; US वीज़ा के लिए 2×2 इंच; कुछ फ़ॉर्म हल्का नीला भी माँगते हैं — फ़ॉर्म में लिखा देखें।'],
          ['डिजिटल फ़ोटो या प्रिंट शीट डाउनलोड करें', 'ऑनलाइन फ़ॉर्म के लिए KB लिमिट वाली डिजिटल फ़ोटो लें। प्रिंट के लिए 4×6 शीट या A4 PDF डाउनलोड करें।'],
          ['फ़ोटो दुकान पर 4×6 प्रिंट करवाएँ', 'शीट को फ़ोटो पेपर पर "4×6, बिना बदले (actual size)" प्रिंट करवाएँ और कैंची से काट लें। एक शीट पर कई फ़ोटो आ जाती हैं।'],
        ],
        other: [
          ['सिर्फ़ फ़ोटो क्रॉप करके', 'अगर बैकग्राउंड पहले से सफ़ेद है, तो फ़ोटो क्रॉप टूल से 3.5:4.5 के अनुपात में क्रॉप करें और फिर 3.5×4.5 cm रीसाइज़ टूल से सही साइज़ दें।'],
          ['फ़ोटो स्टूडियो से', 'वीज़ा या किसी सख़्त नियम वाले दस्तावेज़ के लिए, जहाँ फ़ोटो के नियम बहुत बारीक हों, स्टूडियो में खिंचवाना सुरक्षित है।'],
          ['भारतीय पासपोर्ट के लिए', 'नए पासपोर्ट या रिन्यूअल में फ़ोटो पासपोर्ट सेवा केंद्र पर कैमरे से खिंचती है, इसलिए घर से पासपोर्ट फ़ोटो ले जाने की ज़रूरत नहीं पड़ती।'],
        ],
        mistakes: ['चेहरे पर एक तरफ़ से रोशनी — आधा चेहरा अँधेरा दिखता है, खिड़की की ओर मुँह करके खड़े हों।', 'सेल्फ़ी कैमरे से बहुत पास से फ़ोटो — चेहरा बड़ा और टेढ़ा दिखता है; किसी और से 1–1.5 मीटर दूर से खिंचवाएँ।', 'ब्यूटी फ़िल्टर या बहुत ज़्यादा एडिटिंग — आधिकारिक फ़ोटो में असली चेहरा चाहिए।', 'प्रिंट करवाते समय "Fit to page" — इससे साइज़ बदल जाता है; हमेशा actual size पर प्रिंट करवाएँ।'],
        faq: [
          ['पासपोर्ट साइज़ फ़ोटो का साइज़ कितना होता है?', 'भारत में आमतौर पर 3.5 × 4.5 cm (चौड़ाई × ऊँचाई), सफ़ेद बैकग्राउंड। अमेरिका के लिए 2 × 2 इंच। फ़ॉर्म में अलग साइज़ लिखा हो तो वही मानें।'],
          ['मोबाइल से पासपोर्ट साइज़ फ़ोटो कैसे बनाएँ?', 'सादी दीवार के सामने दिन की रोशनी में फ़ोटो खींचें, पासपोर्ट फ़ोटो मेकर में डालें, साइज़ और सफ़ेद बैकग्राउंड चुनें और डिजिटल फ़ोटो या 4×6 प्रिंट शीट डाउनलोड करें।'],
          ['एक 4×6 शीट पर कितनी पासपोर्ट फ़ोटो आती हैं?', '3.5×4.5 cm की फ़ोटो एक 4×6 इंच शीट पर आमतौर पर 6–8 आ जाती हैं। टूल शीट अपने आप सजा देता है।'],
        ],
      },
      en: {
        title: 'How to Make a Passport Size Photo at Home (3.5×4.5 cm) | NextGrade',
        desc: 'How to make a passport size photo at home with your phone: how to take the photo, white/blue background, 3.5×4.5 cm or 2×2 inch, printing many photos on a 4×6 sheet and a digital photo within a form\'s KB.',
        h1: '🪪 How to make a passport size photo at home',
        lead: 'School and college forms, jobs, bank KYC or a SIM card — you need passport size photos again and again. With a good phone photo you can make one at home in the right size with a white background, and get many printed on a single 4×6 sheet cheaply at any photo shop.',
        quick: [['Common size in India', '3.5 × 4.5 cm, white background'], ['US visa', '2 × 2 inch (5.1 × 5.1 cm)'], ['For printing', 'Many photos on one 4×6 inch sheet — the cost of a single print at a photo shop'], ['Indian passport', 'The photo is taken at the Passport Seva Kendra (PSK) — you do not need to bring one']],
        steps: [
          ['Take the photo the right way', 'Stand in front of a light wall in daylight (facing a window). Hold the phone at eye level, 1–1.5 metres away. Look straight at the camera, mouth closed, no shadows on your face. Remove glasses and do not wear a cap.'],
          ['Add the photo to the passport photo maker', 'The background is removed and turned white automatically and the face is centred. Move or resize the photo a little if needed.'],
          ['Choose the size and background colour', '3.5×4.5 cm and white for most Indian forms; 2×2 inch for a US visa; some forms ask for light blue — check what the form says.'],
          ['Download a digital photo or a print sheet', 'For online forms, take the digital photo with a KB limit. For printing, download the 4×6 sheet or the A4 PDF.'],
          ['Get the 4×6 printed at a photo shop', 'Ask for the sheet to be printed on photo paper at "4×6, actual size" and cut the photos out with scissors. One sheet holds many photos.'],
        ],
        other: [
          ['By cropping the photo yourself', 'If the background is already white, crop the photo to a 3.5:4.5 ratio with the crop tool and then set the exact size with the 3.5×4.5 cm resize tool.'],
          ['At a photo studio', 'For a visa or any document with very strict photo rules, it is safer to get it taken at a studio.'],
          ['For an Indian passport', 'For a new passport or renewal, the photo is taken by camera at the Passport Seva Kendra, so you do not need to bring passport photos from home.'],
        ],
        mistakes: ['Light from one side — half the face looks dark; stand facing a window.', 'A selfie from very close — the face looks big and distorted; have someone take it from 1–1.5 metres.', 'Beauty filters or heavy editing — official photos need your real face.', 'Printing with "Fit to page" — it changes the size; always print at actual size.'],
        faq: [
          ['What is the size of a passport size photo?', 'In India usually 3.5 × 4.5 cm (width × height) with a white background. For the US, 2 × 2 inch. If the form gives a different size, follow that.'],
          ['How do I make a passport size photo on my phone?', 'Take a photo against a plain wall in daylight, add it to the passport photo maker, choose the size and white background, and download the digital photo or a 4×6 print sheet.'],
          ['How many passport photos fit on a 4×6 sheet?', 'Usually 6–8 photos of 3.5×4.5 cm fit on one 4×6 inch sheet. The tool arranges the sheet for you.'],
        ],
      },
      hinglish: {
        title: 'Passport Size Photo Ghar par Kaise Banayein — 3.5×4.5 cm | NextGrade',
        desc: 'Mobile se ghar par passport size photo banane ka tarika: photo kaise kheenchein, safed/neela background, 3.5×4.5 cm ya 2×2 inch, 4×6 sheet par kai photos print karwana aur form ke liye KB wali digital photo.',
        h1: '🪪 Passport size photo ghar par kaise banayein',
        lead: 'School-college ke form, naukri, bank KYC ya SIM card — passport size photo baar-baar chahiye. Mobile se achhi photo kheenchkar aap ghar par hi sahi size aur safed background wali photo bana sakte hain, aur 4×6 ki ek sheet par kai photos kisi bhi photo dukaan se saste mein print karwa sakte hain.',
        quick: [['Bharat ka aam size', '3.5 × 4.5 cm, safed background'], ['America (US) visa', '2 × 2 inch (5.1 × 5.1 cm)'], ['Print ke liye', '4×6 inch ki sheet par kai photos — photo dukaan par ek print jitna kharch'], ['Bharatiya passport', 'Photo Passport Seva Kendra (PSK) par hi kheenchti hai — saath le jaane ki zaroorat nahi']],
        steps: [
          ['Photo sahi tareeke se kheenchein', 'Halki deewar ke saamne, din ki roshni mein (khidki ki or munh karke) khade hon. Phone aankhon ki oonchai par rakhein, 1–1.5 meter door se photo lein. Seedhe camera ki or dekhein, munh band, chehre par parchhai na ho. Chashma utaar dein aur topi na pehnein.'],
          ['Passport photo maker mein photo daalein', 'Background apne aap hatkar safed ho jaata hai aur chehra beech mein set ho jaata hai. Zaroorat ho to photo ko thoda khiskayein ya chhota-bada karein.'],
          ['Size aur background ka rang chunein', 'Bharat ke zyadatar form ke liye 3.5×4.5 cm aur safed; US visa ke liye 2×2 inch; kuch form halka neela bhi maangte hain — form mein likha dekhein.'],
          ['Digital photo ya print sheet download karein', 'Online form ke liye KB limit wali digital photo lein. Print ke liye 4×6 sheet ya A4 PDF download karein.'],
          ['Photo dukaan par 4×6 print karwayein', 'Sheet ko photo paper par "4×6, bina badle (actual size)" print karwayein aur kainchi se kaat lein. Ek sheet par kai photos aa jaati hain.'],
        ],
        other: [
          ['Sirf photo crop karke', 'Agar background pehle se safed hai, to photo crop tool se 3.5:4.5 ke anupaat mein crop karein aur phir 3.5×4.5 cm resize tool se sahi size dein.'],
          ['Photo studio se', 'Visa ya kisi sakht niyam wale document ke liye, jahan photo ke niyam bahut baareek hon, studio mein khinchwana surakshit hai.'],
          ['Bharatiya passport ke liye', 'Naye passport ya renewal mein photo Passport Seva Kendra par camera se kheenchti hai, isliye ghar se passport photo le jaane ki zaroorat nahi padti.'],
        ],
        mistakes: ['Chehre par ek taraf se roshni — aadha chehra andhera dikhta hai, khidki ki or munh karke khade hon.', 'Selfie camera se bahut paas se photo — chehra bada aur tedha dikhta hai; kisi aur se 1–1.5 meter door se khinchwayein.', 'Beauty filter ya bahut zyada editing — official photo mein asli chehra chahiye.', 'Print karwate samay "Fit to page" — isse size badal jaata hai; hamesha actual size par print karwayein.'],
        faq: [
          ['Passport size photo ka size kitna hota hai?', 'Bharat mein aamtaur par 3.5 × 4.5 cm (chaudai × oonchai), safed background. America ke liye 2 × 2 inch. Form mein alag size likha ho to wahi maanein.'],
          ['Mobile se passport size photo kaise banayein?', 'Saadi deewar ke saamne din ki roshni mein photo kheenchein, passport photo maker mein daalein, size aur safed background chunein aur digital photo ya 4×6 print sheet download karein.'],
          ['Ek 4×6 sheet par kitni passport photo aati hain?', '3.5×4.5 cm ki photo ek 4×6 inch sheet par aamtaur par 6–8 aa jaati hain. Tool sheet apne aap saja deta hai.'],
        ],
      },
      bn: {
        title: 'বাড়িতে পাসপোর্ট সাইজ ছবি কীভাবে বানাবেন — 3.5×4.5 cm | NextGrade',
        desc: 'মোবাইল দিয়ে বাড়িতে পাসপোর্ট সাইজ ছবি বানানোর উপায়: কীভাবে ছবি তুলবেন, সাদা/নীল ব্যাকগ্রাউন্ড, 3.5×4.5 cm বা 2×2 ইঞ্চি, 4×6 শিটে অনেক ছবি প্রিন্ট আর ফর্মের KB-র ডিজিটাল ছবি।',
        h1: '🪪 বাড়িতে পাসপোর্ট সাইজ ছবি কীভাবে বানাবেন',
        lead: 'স্কুল-কলেজের ফর্ম, চাকরি, ব্যাংক KYC বা সিম কার্ড — পাসপোর্ট সাইজ ছবি বারবার লাগে। মোবাইলে ভালো ছবি তুলে বাড়িতেই সঠিক মাপ আর সাদা ব্যাকগ্রাউন্ডের ছবি বানাতে পারেন, আর একটা 4×6 শিটে অনেক ছবি যেকোনো ফটো দোকান থেকে সস্তায় প্রিন্ট করাতে পারেন।',
        quick: [['ভারতের সাধারণ মাপ', '3.5 × 4.5 cm, সাদা ব্যাকগ্রাউন্ড'], ['আমেরিকার (US) ভিসা', '2 × 2 ইঞ্চি (5.1 × 5.1 cm)'], ['প্রিন্টের জন্য', 'একটা 4×6 ইঞ্চি শিটে অনেক ছবি — ফটো দোকানে একটা প্রিন্টের খরচ'], ['ভারতীয় পাসপোর্ট', 'ছবি পাসপোর্ট সেবা কেন্দ্রেই (PSK) তোলা হয় — সঙ্গে নিতে হয় না']],
        steps: [
          ['ঠিকভাবে ছবি তুলুন', 'হালকা রঙের দেওয়ালের সামনে দিনের আলোয় (জানালার দিকে মুখ করে) দাঁড়ান। ফোন চোখের উচ্চতায় রেখে ১–১.৫ মিটার দূর থেকে ছবি তুলুন। সোজা ক্যামেরার দিকে তাকান, মুখ বন্ধ, মুখে ছায়া যেন না থাকে। চশমা খুলে ফেলুন, টুপি পরবেন না।'],
          ['পাসপোর্ট ফটো মেকারে ছবি দিন', 'ব্যাকগ্রাউন্ড নিজে থেকেই সরে সাদা হয়ে যায় আর মুখ মাঝখানে বসে। দরকার হলে ছবি একটু সরান বা ছোট-বড় করুন।'],
          ['মাপ আর ব্যাকগ্রাউন্ডের রং বাছুন', 'ভারতের বেশিরভাগ ফর্মের জন্য 3.5×4.5 cm আর সাদা; US ভিসার জন্য 2×2 ইঞ্চি; কিছু ফর্ম হালকা নীলও চায় — ফর্মে কী লেখা আছে দেখুন।'],
          ['ডিজিটাল ছবি বা প্রিন্ট শিট ডাউনলোড করুন', 'অনলাইন ফর্মের জন্য KB সীমার ডিজিটাল ছবি নিন। প্রিন্টের জন্য 4×6 শিট বা A4 PDF ডাউনলোড করুন।'],
          ['ফটো দোকানে 4×6 প্রিন্ট করান', 'শিটটা ফটো পেপারে "4×6, actual size" প্রিন্ট করিয়ে কাঁচি দিয়ে কেটে নিন। একটা শিটে অনেক ছবি হয়ে যায়।'],
        ],
        other: [
          ['শুধু ছবি ক্রপ করে', 'ব্যাকগ্রাউন্ড আগে থেকেই সাদা হলে ক্রপ টুলে 3.5:4.5 অনুপাতে ক্রপ করুন, তারপর 3.5×4.5 cm রিসাইজ টুলে সঠিক মাপ দিন।'],
          ['ফটো স্টুডিও থেকে', 'ভিসা বা খুব কড়া নিয়মের কোনো নথির জন্য, যেখানে ছবির নিয়ম খুব সূক্ষ্ম, স্টুডিওতে তোলানোই নিরাপদ।'],
          ['ভারতীয় পাসপোর্টের জন্য', 'নতুন পাসপোর্ট বা রিনিউয়ালে ছবি পাসপোর্ট সেবা কেন্দ্রে ক্যামেরায় তোলা হয়, তাই বাড়ি থেকে পাসপোর্ট ছবি নিয়ে যেতে হয় না।'],
        ],
        mistakes: ['মুখে একদিক থেকে আলো — অর্ধেক মুখ অন্ধকার দেখায়; জানালার দিকে মুখ করে দাঁড়ান।', 'সেলফি ক্যামেরায় খুব কাছ থেকে ছবি — মুখ বড় আর বাঁকা দেখায়; অন্য কাউকে দিয়ে ১–১.৫ মিটার দূর থেকে তোলান।', 'বিউটি ফিল্টার বা অতিরিক্ত এডিটিং — সরকারি ছবিতে আসল মুখ লাগে।', 'প্রিন্টের সময় "Fit to page" — এতে মাপ বদলে যায়; সবসময় actual size-এ প্রিন্ট করান।'],
        faq: [
          ['পাসপোর্ট সাইজ ছবির মাপ কত?', 'ভারতে সাধারণত 3.5 × 4.5 cm (প্রস্থ × উচ্চতা), সাদা ব্যাকগ্রাউন্ড। আমেরিকার জন্য 2 × 2 ইঞ্চি। ফর্মে অন্য মাপ লেখা থাকলে সেটাই মানুন।'],
          ['মোবাইলে পাসপোর্ট সাইজ ছবি কীভাবে বানাব?', 'সাদামাটা দেওয়ালের সামনে দিনের আলোয় ছবি তুলুন, পাসপোর্ট ফটো মেকারে দিন, মাপ আর সাদা ব্যাকগ্রাউন্ড বেছে ডিজিটাল ছবি বা 4×6 প্রিন্ট শিট ডাউনলোড করুন।'],
          ['একটা 4×6 শিটে কটা পাসপোর্ট ছবি হয়?', '3.5×4.5 cm-এর ছবি একটা 4×6 ইঞ্চি শিটে সাধারণত ৬–৮টা হয়। টুল নিজেই শিট সাজিয়ে দেয়।'],
        ],
      },
    },
  },
];

const LOC_GAME = (L) => L.game;

export function buildKaise(L, { page, write, P, esc, T, breadcrumbLd }) {
  const code = L.code, U = UI[code], hub = '/kaise-karein/';
  const tool = (p) => `${p}?lang=${LOC_GAME(L)}`;
  const css = '<style>.kk-step{background:var(--surface);border:1px solid var(--line);border-radius:16px;margin:14px 0;padding:16px 18px;box-shadow:var(--shadow)}.kk-step h3{margin:0 0 6px;font-size:19px}.kk-step .n{display:inline-grid;place-items:center;width:30px;height:30px;border-radius:50%;background:var(--brand,#e8590c);color:#fff;font-size:15px;margin-right:8px}table.kk-quick{width:100%;border-collapse:collapse}table.kk-quick td{border-bottom:1px solid var(--line);padding:8px 6px;vertical-align:top}table.kk-quick td:first-child{font-weight:700;width:38%}.kk-note{color:var(--muted);font-size:14px}</style>';
  const name = (g) => g.x[code].h1.replace(/^\S+\s/, '');
  write(L, hub, page(L, {
    path: hub, title: U.hubTitle, description: U.hubDesc,
    jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [U.nav, hub]])],
    body: `<div class="wrap article">
<p class="crumbs"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › ${esc(U.nav)}</p>
<h1>${esc(U.hubH1)}</h1>
<p class="lead">${esc(U.hubLead)}</p>
<div class="grid">${GUIDES.map((g) => `<a class="card" href="${P(L, `${hub}${g.slug}/`)}"><span class="emoji" aria-hidden="true">${g.emoji}</span><h3>${esc(name(g))}</h3><p>${esc(g.x[code].quick[0][1])}</p></a>`).join('')}</div>
${U.hubMore.map((t) => `<p>${esc(t)}</p>`).join('')}
<p><a class="btn btn-ghost" href="${tool('/tools/form-helper/')}">📝 ${esc(GUIDES[1].tools[5][2][code])}</a></p>
<p class="kk-note">${esc(U.privacy)}</p>
</div>`,
  }));
  for (const g of GUIDES) {
    const x = g.x[code], path = `${hub}${g.slug}/`, main = g.tools[0];
    const howTo = { '@context': 'https://schema.org', '@type': 'HowTo', name: name(g), description: x.desc, tool: g.tools.slice(0, 1).map(([, , n]) => ({ '@type': 'HowToTool', name: n[code] })), step: x.steps.map(([h, b], i) => ({ '@type': 'HowToStep', position: i + 1, name: h, text: b })) };
    const faqLd = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: x.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
    write(L, path, page(L, {
      path, title: x.title, description: x.desc,
      jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [U.nav, hub], [name(g), path]]), howTo, faqLd],
      body: `${css}<div class="wrap narrow article">
<p class="crumbs"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › <a href="${P(L, hub)}">${esc(U.nav)}</a> › ${esc(name(g))}</p>
<h1>${esc(x.h1)}</h1>
<p class="lead">${esc(x.lead)}</p>
<h2>${esc(U.quickH)}</h2>
<table class="kk-quick">${x.quick.map(([a, b]) => `<tr><td>${esc(a)}</td><td>${esc(b)}</td></tr>`).join('')}</table>
<p><a class="btn btn-primary" href="${tool(main[0])}">${main[1]} ${esc(U.openTool)}: ${esc(main[2][code])}</a></p>
<h2>${esc(U.toolH)}</h2>
${x.steps.map(([h, b], i) => `<section class="kk-step"><h3><span class="n">${i + 1}</span>${esc(h)}</h3><p>${esc(b)}</p></section>`).join('\n')}
<p class="kk-note">${esc(U.privacy)}</p>
<div class="ad" aria-hidden="true"></div>
<h2>${esc(U.otherH)}</h2>
${x.other.map(([h, b]) => `<h3>${esc(h)}</h3><p>${esc(b)}</p>`).join('\n')}
<h2>${esc(U.mistakesH)}</h2>
<ul>${x.mistakes.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
<h2>${esc(U.toolsH)}</h2>
<p class="chips">${g.tools.map(([p, e, n]) => `<a class="tag" href="${tool(p)}">${e} ${esc(n[code])}</a>`).join(' ')}</p>
<h2>${esc(U.faqH)}</h2>
${x.faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('\n')}
<h2>${esc(U.othersH)}</h2>
<p class="chips">${GUIDES.filter((o) => o.slug !== g.slug).map((o) => `<a class="tag" href="${P(L, `${hub}${o.slug}/`)}">${o.emoji} ${esc(name(o))}</a>`).join(' ')}</p>
</div>`,
    }));
  }
}

export const KAISE_LIST = GUIDES.map((g) => ({ slug: g.slug, emoji: g.emoji, en: g.x.en, tools: g.tools.map(([p]) => p) }));
// [path, emoji, name in this language] for links from other pages (tools hub, menu)
export const kaiseLinks = (code) => GUIDES.map((g) => [`/kaise-karein/${g.slug}/`, g.emoji, g.x[code].h1.replace(/^\S+\s/, '')]);
