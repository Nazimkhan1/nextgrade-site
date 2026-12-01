/**
 * Search-driven extras for single festival pages: keyword title, short meta description,
 * extra sections (after the facts box) and extra FAQs (also in FAQPage data).
 * Each entry is tied to one date (`on`, same as festival-dates.mjs): once that date has passed,
 * the year-specific text drops off by itself and the page goes back to the normal template.
 *
 * guru-gobind-singh-jayanti — GSC 23–28 Nov 2026: hi page 458 impr pos 8.2, en 237 pos 11.5, 0 clicks;
 * queries "guru gobind singh ji birthday 2027" (161), "prakash purab 2027", "gurpurab 2027", "... kab hai".
 */
const FEST_SEO = {
  'guru-gobind-singh-jayanti': {
    on: '2027-01-15',
    updated: '2026-12-01', // sitemap lastmod
    hi: {
      title: 'गुरु गोबिंद सिंह जयंती 2027 कब है? प्रकाश पर्व (गुरपुरब) की तारीख़ | NextGrade',
      desc: 'गुरु गोबिंद सिंह जी का प्रकाश पर्व 2027 में 15 जनवरी, शुक्रवार को है। 5 जनवरी क्यों कहते हैं, 2026 में क्यों नहीं, नगर कीर्तन, इतिहास और शुभकामनाएँ।',
      sections: [
        {
          h: 'प्रकाश पर्व 2027: 15 जनवरी या 5 जनवरी?',
          p: [
            'गुरु गोबिंद सिंह जी का प्रकाश पर्व (जन्मदिन) 2027 में 15 जनवरी, शुक्रवार को है। यह तारीख़ चंद्र पंचांग से तय होती है — पौष महीने के शुक्ल पक्ष की सप्तमी (पोह सुदी 7)। ज़्यादातर गुरुद्वारे, तख़्त श्री पटना साहिब समेत, इसी तारीख़ को गुरपुरब मनाते हैं।',
            '2003 में बने मूल नानकशाही कैलेंडर में प्रकाश पर्व की तारीख़ हमेशा 5 जनवरी रखी गई थी। बाद में (2010 में) शिरोमणि गुरुद्वारा प्रबंधक कमेटी फिर से चंद्र तिथि पर लौट आई, लेकिन कुछ गुरुद्वारे, ख़ासकर विदेश में, अब भी 5 जनवरी को मनाते हैं। इसलिए दोनों तारीख़ें सुनने को मिलती हैं — अपने गुरुद्वारे का कार्यक्रम देख लें।',
            '2026 में यह पर्व नहीं पड़ा। पिछला प्रकाश पर्व 27 दिसंबर 2025 को था। चंद्र साल सौर साल से क़रीब 11 दिन छोटा होता है और 2026 में एक अधिक मास (मलमास) भी था, इसलिए अगली पौष शुक्ल सप्तमी सीधे 15 जनवरी 2027 को आई।',
          ],
        },
        {
          h: 'प्रकाश पर्व कैसे मनाया जाता है',
          p: [
            'पर्व से दो दिन पहले गुरुद्वारों में अखंड पाठ शुरू होता है — गुरु ग्रंथ साहिब का लगातार, बिना रुके पाठ, जिसका भोग (समापन) गुरपुरब की सुबह होता है। पर्व से पहले कई दिनों तक सुबह-सुबह प्रभात फेरियाँ निकलती हैं।',
            'एक-दो दिन पहले नगर कीर्तन निकलता है: आगे पंज प्यारे और निशान साहिब, पालकी में गुरु ग्रंथ साहिब, साथ में कीर्तन करती संगत और गतका (सिख मार्शल आर्ट) दिखाते नौजवान। गुरपुरब के दिन कीर्तन दरबार, कथा और गुरु का लंगर होता है, जिसमें हर कोई साथ बैठकर खाता है। पटना साहिब में, जहाँ गुरु जी का जन्म हुआ, दुनिया भर से संगत आती है।',
          ],
        },
        {
          h: 'गुरु गोबिंद सिंह जी की सीख',
          p: [
            '"मानस की जात सबै एकै पहिचानबो" — सारी इंसानियत को एक ही जाति समझो। गुरु जी ने ऊँच-नीच का भेद मिटाने के लिए ख़ालसा में हर जाति के लोगों को एक ही बाटे से अमृत छकाया।',
            '"देह शिवा बर मोहे इहै, शुभ करमन ते कबहूँ न टरूँ" — मुझे यह वर दो कि मैं अच्छे कामों से कभी पीछे न हटूँ। औरंगज़ेब को लिखा उनका फ़ारसी पत्र "ज़फ़रनामा" सच और हिम्मत के लिए जाना जाता है।',
          ],
        },
      ],
      faq: [
        { q: 'गुरु गोबिंद सिंह जी का जन्मदिन 2027 में कब है?', a: 'गुरु गोबिंद सिंह जी का जन्मदिन यानी प्रकाश पर्व 15 जनवरी 2027, शुक्रवार को है (पौष शुक्ल सप्तमी)। कुछ गुरुद्वारे नानकशाही कैलेंडर के हिसाब से 5 जनवरी को मनाते हैं।' },
        { q: '2026 में गुरु गोबिंद सिंह जयंती क्यों नहीं है?', a: 'पिछला प्रकाश पर्व 27 दिसंबर 2025 को था। 2026 में अधिक मास होने की वजह से अगली पौष शुक्ल सप्तमी 15 जनवरी 2027 को पड़ी, इसलिए 2026 के कैलेंडर साल में यह पर्व नहीं आया।' },
        { q: 'गुरु गोबिंद सिंह जी का जन्म कब और कहाँ हुआ?', a: '22 दिसंबर 1666 (पोह सुदी 7, संवत 1723) को पटना साहिब, बिहार में। उनके बचपन का नाम गोबिंद राय था। जहाँ उनका जन्म हुआ, वहाँ आज तख़्त श्री हरिमंदर जी पटना साहिब है।' },
        { q: 'प्रकाश पर्व और गुरपुरब में क्या फ़र्क है?', a: 'गुरपुरब किसी भी सिख गुरु से जुड़ा पर्व है — जन्म, गुरुगद्दी या शहीदी का दिन। प्रकाश पर्व ख़ास तौर पर गुरु के जन्म (प्रकाश) का दिन है। गुरु गोबिंद सिंह जयंती दोनों है: दसवें गुरु का प्रकाश पर्व और एक बड़ा गुरपुरब।' },
      ],
    },
    en: {
      title: 'Guru Gobind Singh Jayanti 2027: Prakash Purab (Birthday) Date and Wishes | NextGrade',
      desc: 'Guru Gobind Singh Ji\'s birthday (Prakash Purab) in 2027 is on Friday, 15 January. Why some say 5 January, why there was none in 2026, history and wishes.',
      sections: [
        {
          h: 'Prakash Purab 2027: 15 January or 5 January?',
          p: [
            'The Prakash Purab (birth anniversary) of Guru Gobind Singh Ji in 2027 is on Friday, 15 January. The date follows the lunar calendar — Shukla Saptami of the month of Paush (Poh Sudi 7). Most gurdwaras, including Takht Sri Patna Sahib, celebrate the Gurpurab on this date.',
            'The original Nanakshahi calendar of 2003 fixed the Prakash Purab on 5 January every year. Later (in 2010) the SGPC went back to the lunar date, but some gurdwaras, especially abroad, still celebrate on 5 January. That is why you hear both dates — check your own gurdwara\'s programme.',
            'There was no Prakash Purab in 2026. The previous one was on 27 December 2025. A lunar year is about 11 days shorter than a solar year, and 2026 also had an extra lunar month (adhik maas), so the next Paush Shukla Saptami fell straight on 15 January 2027.',
          ],
        },
        {
          h: 'How the Prakash Purab is celebrated',
          p: [
            'Two days before, gurdwaras begin an Akhand Path — a continuous, non-stop reading of the Guru Granth Sahib that ends (bhog) on the morning of the Gurpurab. For several days before, early-morning Prabhat Pheris go round the neighbourhood.',
            'A day or two before, a Nagar Kirtan procession is held: the Panj Pyare and the Nishan Sahib lead, the Guru Granth Sahib rides in a palki, the sangat sings kirtan and young people show gatka (Sikh martial art). On the day there is kirtan, katha and Guru ka langar, where everyone eats together. Sangat from around the world gathers at Patna Sahib, where the Guru was born.',
          ],
        },
        {
          h: 'Teachings of Guru Gobind Singh Ji',
          p: [
            '"Manas ki jaat sabai ekai pehchanbo" — recognise all of humanity as one. To end caste divisions, the Guru gave amrit to people of every caste from the same bowl when he founded the Khalsa.',
            '"Deh Shiva bar mohe ihai, shubh karman te kabhoon na taroon" — grant me this, that I never turn away from good deeds. His Persian letter to Aurangzeb, the Zafarnama, is remembered for its truth and courage.',
          ],
        },
      ],
      faq: [
        { q: 'When is Guru Gobind Singh Ji\'s birthday in 2027?', a: 'Guru Gobind Singh Ji\'s birthday, the Prakash Purab, is on Friday, 15 January 2027 (Paush Shukla Saptami). Some gurdwaras follow the Nanakshahi calendar and celebrate on 5 January.' },
        { q: 'Why is there no Guru Gobind Singh Jayanti in 2026?', a: 'The previous Prakash Purab was on 27 December 2025. Because 2026 had an extra lunar month (adhik maas), the next Paush Shukla Saptami fell on 15 January 2027, so the festival did not come in calendar year 2026.' },
        { q: 'When and where was Guru Gobind Singh Ji born?', a: 'On 22 December 1666 (Poh Sudi 7, Samvat 1723) at Patna Sahib, Bihar. His childhood name was Gobind Rai. Takht Sri Harimandir Ji Patna Sahib stands at his birthplace today.' },
        { q: 'What is the difference between Prakash Purab and Gurpurab?', a: 'A Gurpurab is any day linked to a Sikh Guru — birth, becoming Guru or martyrdom. Prakash Purab is specifically the day of a Guru\'s birth (prakash, "light"). Guru Gobind Singh Jayanti is both: the tenth Guru\'s Prakash Purab and a major Gurpurab.' },
      ],
    },
    hinglish: {
      title: 'Guru Gobind Singh Jayanti 2027 Kab Hai? Prakash Purab Date aur Wishes | NextGrade',
      desc: 'Guru Gobind Singh Ji ka Prakash Purab 2027 mein 15 January, Shukravaar ko hai. 5 January kyun kehte hain, 2026 mein kyun nahi, itihaas aur wishes.',
      sections: [
        {
          h: 'Prakash Purab 2027: 15 January ya 5 January?',
          p: [
            'Guru Gobind Singh Ji ka Prakash Purab (janamdin) 2027 mein 15 January, Shukravaar ko hai. Yeh tareekh chandra panchang se tay hoti hai — Paush mahine ke shukla paksh ki saptami (Poh Sudi 7). Zyadatar gurudware, Takht Sri Patna Sahib samet, isi din Gurpurab manate hain.',
            '2003 mein bane mool Nanakshahi calendar mein Prakash Purab ki tareekh hamesha 5 January rakhi gayi thi. Baad mein (2010 mein) SGPC phir se chandra tithi par laut aayi, lekin kuch gurudware, khaaskar videsh mein, ab bhi 5 January ko manate hain. Isliye dono tareekhein sunne ko milti hain — apne gurudware ka programme dekh lein.',
            '2026 mein yeh parv nahi pada. Pichhla Prakash Purab 27 December 2025 ko tha. Chandra saal saur saal se kareeb 11 din chhota hota hai aur 2026 mein ek adhik maas (malmaas) bhi tha, isliye agli Paush shukla saptami seedhe 15 January 2027 ko aayi.',
          ],
        },
        {
          h: 'Prakash Purab kaise manaya jaata hai',
          p: [
            'Parv se do din pehle gurudwaron mein Akhand Path shuru hota hai — Guru Granth Sahib ka lagaataar, bina ruke paath, jiska bhog Gurpurab ki subah hota hai. Parv se pehle kai dinon tak subah-subah Prabhat Pheriyan nikalti hain.',
            'Ek-do din pehle Nagar Kirtan nikalta hai: aage Panj Pyare aur Nishan Sahib, palki mein Guru Granth Sahib, saath mein kirtan karti sangat aur gatka (Sikh martial art) dikhate naujawan. Gurpurab ke din kirtan darbar, katha aur Guru ka langar hota hai, jismein har koi saath baith kar khaata hai. Patna Sahib mein, jahan Guru ji ka janm hua, duniya bhar se sangat aati hai.',
          ],
        },
        {
          h: 'Guru Gobind Singh Ji ki seekh',
          p: [
            '"Manas ki jaat sabai ekai pehchanbo" — saari insaaniyat ko ek hi jaati samjho. Guru ji ne oonch-neech ka bhed mitaane ke liye Khalsa mein har jaati ke logon ko ek hi baate se amrit chhakaya.',
            '"Deh Shiva bar mohe ihai, shubh karman te kabhoon na taroon" — mujhe yeh var do ki main achhe kaamon se kabhi peechhe na hatoon. Aurangzeb ko likha unka Farsi patra "Zafarnama" sach aur himmat ke liye jaana jaata hai.',
          ],
        },
      ],
      faq: [
        { q: 'Guru Gobind Singh Ji ka birthday 2027 mein kab hai?', a: 'Guru Gobind Singh Ji ka janamdin yaani Prakash Purab 15 January 2027, Shukravaar ko hai (Paush shukla saptami). Kuch gurudware Nanakshahi calendar ke hisaab se 5 January ko manate hain.' },
        { q: '2026 mein Guru Gobind Singh Jayanti kyun nahi hai?', a: 'Pichhla Prakash Purab 27 December 2025 ko tha. 2026 mein adhik maas hone ki wajah se agli Paush shukla saptami 15 January 2027 ko padi, isliye 2026 ke calendar saal mein yeh parv nahi aaya.' },
        { q: 'Guru Gobind Singh Ji ka janm kab aur kahan hua?', a: '22 December 1666 (Poh Sudi 7, Samvat 1723) ko Patna Sahib, Bihar mein. Unke bachpan ka naam Gobind Rai tha. Jahan unka janm hua, wahan aaj Takht Sri Harimandir Ji Patna Sahib hai.' },
        { q: 'Prakash Purab aur Gurpurab mein kya fark hai?', a: 'Gurpurab kisi bhi Sikh Guru se juda parv hai — janm, gurgaddi ya shaheedi ka din. Prakash Purab khaas taur par Guru ke janm (prakash) ka din hai. Guru Gobind Singh Jayanti dono hai: dasven Guru ka Prakash Purab aur ek bada Gurpurab.' },
      ],
    },
    bn: {
      title: 'গুরু গোবিন্দ সিং জয়ন্তী 2027 কবে? প্রকাশ পর্বের (গুরপুরব) তারিখ | NextGrade',
      desc: 'গুরু গোবিন্দ সিংজির প্রকাশ পর্ব 2027-এ 15 জানুয়ারি, শুক্রবার। কেন কেউ 5 জানুয়ারি বলেন, 2026-এ কেন নেই, নগর কীর্তন, ইতিহাস আর শুভেচ্ছা।',
      sections: [
        {
          h: 'প্রকাশ পর্ব 2027: 15 জানুয়ারি না 5 জানুয়ারি?',
          p: [
            'গুরু গোবিন্দ সিংজির প্রকাশ পর্ব (জন্মদিন) 2027-এ 15 জানুয়ারি, শুক্রবার। এই তারিখ চান্দ্র পঞ্জিকা মেনে ঠিক হয় — পৌষ মাসের শুক্লপক্ষের সপ্তমী (পোহ সুদি 7)। তখত শ্রী পাটনা সাহিব সহ বেশিরভাগ গুরুদ্বার এই দিনেই গুরপুরব পালন করে।',
            '2003 সালের মূল নানকশাহী ক্যালেন্ডারে প্রকাশ পর্বের তারিখ প্রতি বছর 5 জানুয়ারি রাখা হয়েছিল। পরে (2010 সালে) এসজিপিসি আবার চান্দ্র তিথিতে ফিরে যায়, কিন্তু কিছু গুরুদ্বার, বিশেষ করে বিদেশে, এখনও 5 জানুয়ারি পালন করে। তাই দুটো তারিখই শোনা যায় — নিজের গুরুদ্বারের অনুষ্ঠানসূচি দেখে নিন।',
            '2026-এ এই পর্ব পড়েনি। আগের প্রকাশ পর্ব ছিল 27 ডিসেম্বর 2025। চান্দ্র বছর সৌর বছরের চেয়ে প্রায় 11 দিন ছোট, আর 2026-এ একটি অধিক মাস (মলমাস) ছিল, তাই পরের পৌষ শুক্লা সপ্তমী সোজা 15 জানুয়ারি 2027-এ এসেছে।',
          ],
        },
        {
          h: 'প্রকাশ পর্ব কীভাবে পালন করা হয়',
          p: [
            'পর্বের দু\'দিন আগে গুরুদ্বারে অখণ্ড পাঠ শুরু হয় — গুরু গ্রন্থ সাহিবের টানা, না থেমে পাঠ, যার ভোগ (সমাপ্তি) হয় গুরপুরবের সকালে। পর্বের আগে কয়েক দিন ভোরবেলা প্রভাত ফেরি বেরোয়।',
            'এক-দু\'দিন আগে নগর কীর্তন বেরোয়: সামনে পঞ্জ পেয়ারে আর নিশান সাহিব, পালকিতে গুরু গ্রন্থ সাহিব, সঙ্গে কীর্তন গাওয়া সঙ্গত আর গতকা (শিখ মার্শাল আর্ট) দেখানো তরুণেরা। গুরপুরবের দিন কীর্তন, কথা আর গুরু কা লঙ্গর হয়, যেখানে সবাই একসঙ্গে বসে খায়। গুরুজির জন্মস্থান পাটনা সাহিবে সারা পৃথিবী থেকে সঙ্গত আসে।',
          ],
        },
        {
          h: 'গুরু গোবিন্দ সিংজির শিক্ষা',
          p: [
            '"মানস কী জাত সবৈ একৈ পহিচানবো" — সমস্ত মানুষকে এক জাতি বলে জানো। জাতিভেদ মুছে দিতে গুরুজি খালসা প্রতিষ্ঠার সময় সব জাতির মানুষকে একই পাত্র থেকে অমৃত দিয়েছিলেন।',
            '"দেহ শিবা বর মোহে ইহৈ, শুভ করমন তে কবহূঁ ন টরূঁ" — আমাকে এই বর দাও, যেন ভালো কাজ থেকে কখনও পিছিয়ে না যাই। ঔরঙ্গজেবকে লেখা তাঁর ফারসি চিঠি "জফরনামা" সত্য আর সাহসের জন্য স্মরণীয়।',
          ],
        },
      ],
      faq: [
        { q: 'গুরু গোবিন্দ সিংজির জন্মদিন 2027-এ কবে?', a: 'গুরু গোবিন্দ সিংজির জন্মদিন অর্থাৎ প্রকাশ পর্ব 15 জানুয়ারি 2027, শুক্রবার (পৌষ শুক্লা সপ্তমী)। কিছু গুরুদ্বার নানকশাহী ক্যালেন্ডার মেনে 5 জানুয়ারি পালন করে।' },
        { q: '2026-এ গুরু গোবিন্দ সিং জয়ন্তী কেন নেই?', a: 'আগের প্রকাশ পর্ব ছিল 27 ডিসেম্বর 2025। 2026-এ অধিক মাস থাকায় পরের পৌষ শুক্লা সপ্তমী পড়েছে 15 জানুয়ারি 2027-এ, তাই 2026 ক্যালেন্ডার বছরে এই পর্ব আসেনি।' },
        { q: 'গুরু গোবিন্দ সিংজি কবে আর কোথায় জন্মেছিলেন?', a: '22 ডিসেম্বর 1666 (পোহ সুদি 7, সংবৎ 1723) পাটনা সাহিব, বিহারে। ছোটবেলায় তাঁর নাম ছিল গোবিন্দ রায়। তাঁর জন্মস্থানে আজ তখত শ্রী হরিমন্দির জি পাটনা সাহিব রয়েছে।' },
        { q: 'প্রকাশ পর্ব আর গুরপুরবের মধ্যে পার্থক্য কী?', a: 'গুরপুরব হলো যেকোনো শিখ গুরুর সঙ্গে যুক্ত দিন — জন্ম, গুরুগদ্দি বা শহীদি। প্রকাশ পর্ব বিশেষভাবে গুরুর জন্মের (প্রকাশ) দিন। গুরু গোবিন্দ সিং জয়ন্তী দুটোই: দশম গুরুর প্রকাশ পর্ব আর একটি বড় গুরপুরব।' },
      ],
    },
  },
};

// new-year — GSC 23–28 Nov 2026: en 667 impr pos 9.6 (0 clicks), hi 604 pos 7.8; queries "new year 2027" (491),
// "when is new year", "happy new year kab hai", "indian/hindi/hindu new year 2027", "naya saal 2027".
// Hindu new year date = Chaitra Navratri day 1 in src/navratri.mjs (7 April 2027); Saka 1 Chaitra = 22 March (non-leap year).
FEST_SEO['new-year'] = {
  on: '2027-01-01',
  updated: '2026-12-01',
  hi: {
    title: 'नया साल 2027 कब है? Happy New Year की तारीख़, दिन और शुभकामनाएँ | NextGrade',
    desc: 'नया साल 2027 शुक्रवार, 1 जनवरी को है; जश्न 31 दिसंबर (गुरुवार) की रात। हिंदू नव वर्ष 2027 (विक्रम संवत 2084) 7 अप्रैल को। पूरी जानकारी और शुभकामनाएँ।',
    sections: [
      {
        h: 'नया साल 2027: तारीख़ और दिन',
        p: [
          'नया साल 2027 शुक्रवार, 1 जनवरी 2027 को है। न्यू ईयर ईव यानी 31 दिसंबर 2026 गुरुवार को है — उसी रात 12 बजे घड़ी 2027 में पहुँचती है। 2027 लीप ईयर नहीं है, इसलिए इसमें 365 दिन हैं; अगला लीप ईयर 2028 है।',
          'दुनिया में सबसे पहले नया साल किरिबाती के किरितिमाती द्वीप (UTC+14) पर आता है — भारत के समय से 31 दिसंबर दोपहर 3:30 बजे। न्यूज़ीलैंड में शाम 4:30 बजे और सिडनी में शाम 6:30 बजे (भारतीय समय) नया साल आ जाता है। सबसे आख़िर में अमेरिका के बेकर और हाउलैंड द्वीप (UTC−12, कोई आबादी नहीं) पर, जब भारत में 1 जनवरी शाम 5:30 बज रहे होते हैं।',
        ],
      },
      {
        h: 'हिंदू नव वर्ष 2027 और भारत के दूसरे नए साल',
        p: [
          'हिंदू नव वर्ष (नव संवत्सर) चैत्र शुक्ल प्रतिपदा को शुरू होता है। 2027 में यह बुधवार, 7 अप्रैल को है — इसी दिन विक्रम संवत 2084 शुरू होगा, चैत्र नवरात्रि का पहला दिन होगा, और महाराष्ट्र में गुड़ी पड़वा व कर्नाटक, आंध्र प्रदेश और तेलंगाना में उगादि मनाया जाएगा।',
          'भारत के राष्ट्रीय कैलेंडर (शक संवत) का नया साल 22 मार्च 2027 को शुरू होगा — शक संवत 1949। अप्रैल के बीच, 14 अप्रैल के आसपास, बैसाखी (पंजाब), पुथांडु (तमिलनाडु), विशु (केरल), बोहाग बिहू (असम) और पोइला बोइशाख (बंगाल) के साथ कई राज्यों में सौर नया साल आता है।',
        ],
      },
    ],
    faq: [
      { q: 'हिंदू नव वर्ष 2027 कब है?', a: 'बुधवार, 7 अप्रैल 2027 को (चैत्र शुक्ल प्रतिपदा)। इसी दिन विक्रम संवत 2084 शुरू होगा और चैत्र नवरात्रि, गुड़ी पड़वा और उगादि भी इसी दिन हैं।' },
      { q: 'न्यू ईयर ईव 2026 किस दिन है?', a: '31 दिसंबर 2026, गुरुवार को। उसी रात 12 बजे नया साल 2027 शुरू होता है।' },
      { q: 'दुनिया में सबसे पहले नया साल कहाँ आता है?', a: 'किरिबाती के किरितिमाती (क्रिसमस) द्वीप पर, जो UTC+14 पर है — भारत के समय से 31 दिसंबर दोपहर 3:30 बजे।' },
      { q: 'क्या 2027 लीप ईयर है?', a: 'नहीं। 2027 में 365 दिन हैं और फ़रवरी 28 दिन की है। अगला लीप ईयर 2028 है।' },
    ],
  },
  en: {
    title: 'When Is New Year 2027? Date, Day, Countdown and Wishes | NextGrade',
    desc: 'New Year 2027 is on Friday, 1 January; New Year\'s Eve is Thursday, 31 December 2026. Hindu New Year 2027 is on 7 April. Where it starts first, and wishes.',
    sections: [
      {
        h: 'New Year 2027: date and day',
        p: [
          'New Year 2027 is on Friday, 1 January 2027. New Year\'s Eve, 31 December 2026, is a Thursday — the clock turns to 2027 at midnight that night. 2027 is not a leap year, so it has 365 days; the next leap year is 2028.',
          'The first place to reach the new year is Kiritimati (Christmas Island) in Kiribati, at UTC+14 — 3:30 pm on 31 December, Indian time. New Zealand follows at 4:30 pm and Sydney at 6:30 pm IST. The last are the uninhabited US islands of Baker and Howland (UTC−12), when it is already 5:30 pm on 1 January in India.',
        ],
      },
      {
        h: 'Hindu New Year 2027 and India\'s other new years',
        p: [
          'The Hindu New Year (Nav Samvatsar) begins on Chaitra Shukla Pratipada. In 2027 that is Wednesday, 7 April — the start of Vikram Samvat 2084 and the first day of Chaitra Navratri, celebrated as Gudi Padwa in Maharashtra and Ugadi in Karnataka, Andhra Pradesh and Telangana.',
          'India\'s national calendar (Saka era) starts its new year on 22 March 2027 — Saka 1949. In mid-April, around 14 April, several states mark the solar new year: Baisakhi (Punjab), Puthandu (Tamil Nadu), Vishu (Kerala), Bohag Bihu (Assam) and Pohela Boishakh (Bengal).',
        ],
      },
    ],
    faq: [
      { q: 'When is Hindu New Year 2027?', a: 'On Wednesday, 7 April 2027 (Chaitra Shukla Pratipada). Vikram Samvat 2084 begins that day, which is also the first day of Chaitra Navratri, Gudi Padwa and Ugadi.' },
      { q: 'What day is New Year\'s Eve 2026?', a: 'Thursday, 31 December 2026. New Year 2027 begins at midnight that night.' },
      { q: 'Where does the new year start first?', a: 'On Kiritimati (Christmas Island) in Kiribati, at UTC+14 — 3:30 pm on 31 December, Indian time.' },
      { q: 'Is 2027 a leap year?', a: 'No. 2027 has 365 days and February has 28 days. The next leap year is 2028.' },
    ],
  },
  hinglish: {
    title: 'Naya Saal 2027 Kab Hai? Happy New Year Date, Din aur Wishes | NextGrade',
    desc: 'Naya saal 2027 Shukravaar, 1 January ko hai; jashn 31 December (Guruvaar) ki raat. Hindu nav varsh 2027 (Vikram Samvat 2084) 7 April ko. Aur wishes.',
    sections: [
      {
        h: 'Naya saal 2027: tareekh aur din',
        p: [
          'Naya saal 2027 Shukravaar, 1 January 2027 ko hai. New Year\'s Eve yaani 31 December 2026 Guruvaar ko hai — usi raat 12 baje ghadi 2027 mein pahunchti hai. 2027 leap year nahi hai, isliye ismein 365 din hain; agla leap year 2028 hai.',
          'Duniya mein sabse pehle naya saal Kiribati ke Kiritimati dweep (UTC+14) par aata hai — Bharat ke samay se 31 December dopahar 3:30 baje. New Zealand mein shaam 4:30 aur Sydney mein shaam 6:30 baje (Indian time) naya saal aa jaata hai. Sabse aakhir mein America ke Baker aur Howland dweep (UTC−12, koi aabaadi nahi) par, jab Bharat mein 1 January shaam 5:30 baj rahe hote hain.',
        ],
      },
      {
        h: 'Hindu nav varsh 2027 aur Bharat ke doosre naye saal',
        p: [
          'Hindu nav varsh (Nav Samvatsar) Chaitra shukla pratipada ko shuru hota hai. 2027 mein yeh Budhvaar, 7 April ko hai — isi din Vikram Samvat 2084 shuru hoga, Chaitra Navratri ka pehla din hoga, aur Maharashtra mein Gudi Padwa aur Karnataka, Andhra Pradesh, Telangana mein Ugadi manaya jayega.',
          'Bharat ke rashtriya calendar (Shak Samvat) ka naya saal 22 March 2027 ko shuru hoga — Shak Samvat 1949. April ke beech, 14 April ke aaspaas, Baisakhi (Punjab), Puthandu (Tamil Nadu), Vishu (Kerala), Bohag Bihu (Assam) aur Poila Boishakh (Bengal) ke saath kai rajyon mein saur naya saal aata hai.',
        ],
      },
    ],
    faq: [
      { q: 'Hindu nav varsh 2027 kab hai?', a: 'Budhvaar, 7 April 2027 ko (Chaitra shukla pratipada). Isi din Vikram Samvat 2084 shuru hoga aur Chaitra Navratri, Gudi Padwa aur Ugadi bhi isi din hain.' },
      { q: 'New Year\'s Eve 2026 kis din hai?', a: '31 December 2026, Guruvaar ko. Usi raat 12 baje naya saal 2027 shuru hota hai.' },
      { q: 'Duniya mein sabse pehle naya saal kahan aata hai?', a: 'Kiribati ke Kiritimati (Christmas) dweep par, jo UTC+14 par hai — Bharat ke samay se 31 December dopahar 3:30 baje.' },
      { q: 'Kya 2027 leap year hai?', a: 'Nahi. 2027 mein 365 din hain aur February 28 din ki hai. Agla leap year 2028 hai.' },
    ],
  },
  bn: {
    title: 'নতুন বছর 2027 কবে? Happy New Year-এর তারিখ, বার আর শুভেচ্ছা | NextGrade',
    desc: 'নতুন বছর 2027 শুক্রবার, 1 জানুয়ারি; উৎসব 31 ডিসেম্বর (বৃহস্পতিবার) রাতে। হিন্দু নববর্ষ 2027 (বিক্রম সংবৎ 2084) 7 এপ্রিল। সবার আগে কোথায় আসে, আর শুভেচ্ছা।',
    sections: [
      {
        h: 'নতুন বছর 2027: তারিখ আর বার',
        p: [
          'নতুন বছর 2027 শুক্রবার, 1 জানুয়ারি 2027। নিউ ইয়ার্স ইভ অর্থাৎ 31 ডিসেম্বর 2026 বৃহস্পতিবার — সেই রাত 12টায় ঘড়ি 2027-এ পৌঁছয়। 2027 লিপ ইয়ার নয়, তাই এতে 365 দিন; পরের লিপ ইয়ার 2028।',
          'পৃথিবীতে সবার আগে নতুন বছর আসে কিরিবাতির কিরিতিমাতি দ্বীপে (UTC+14) — ভারতীয় সময়ে 31 ডিসেম্বর দুপুর 3:30-এ। নিউজিল্যান্ডে বিকেল 4:30-এ আর সিডনিতে সন্ধে 6:30-এ (ভারতীয় সময়) নতুন বছর আসে। সবার শেষে আমেরিকার জনমানবহীন বেকার আর হাওল্যান্ড দ্বীপে (UTC−12), যখন ভারতে 1 জানুয়ারি সন্ধে 5:30।',
        ],
      },
      {
        h: 'হিন্দু নববর্ষ 2027 আর ভারতের অন্য নতুন বছর',
        p: [
          'হিন্দু নববর্ষ (নব সংবৎসর) শুরু হয় চৈত্র শুক্লা প্রতিপদে। 2027-এ সেটা বুধবার, 7 এপ্রিল — এই দিনে বিক্রম সংবৎ 2084 শুরু, চৈত্র নবরাত্রির প্রথম দিন, মহারাষ্ট্রে গুড়ি পাড়ওয়া আর কর্ণাটক, অন্ধ্রপ্রদেশ ও তেলেঙ্গানায় উগাদি।',
          'ভারতের জাতীয় ক্যালেন্ডারের (শকাব্দ) নতুন বছর শুরু 22 মার্চ 2027 — শকাব্দ 1949। এপ্রিলের মাঝামাঝি, 14 এপ্রিলের কাছাকাছি, বৈশাখী (পাঞ্জাব), পুথান্ডু (তামিলনাড়ু), বিশু (কেরল), বোহাগ বিহু (অসম) আর পয়লা বৈশাখ (বাংলা) সহ অনেক রাজ্যে সৌর নববর্ষ আসে।',
        ],
      },
    ],
    faq: [
      { q: 'হিন্দু নববর্ষ 2027 কবে?', a: 'বুধবার, 7 এপ্রিল 2027 (চৈত্র শুক্লা প্রতিপদ)। এই দিনে বিক্রম সংবৎ 2084 শুরু, আর চৈত্র নবরাত্রি, গুড়ি পাড়ওয়া ও উগাদিও এই দিনে।' },
      { q: 'নিউ ইয়ার্স ইভ 2026 কোন বার?', a: '31 ডিসেম্বর 2026, বৃহস্পতিবার। সেই রাত 12টায় নতুন বছর 2027 শুরু।' },
      { q: 'পৃথিবীতে সবার আগে নতুন বছর কোথায় আসে?', a: 'কিরিবাতির কিরিতিমাতি (ক্রিসমাস) দ্বীপে, যা UTC+14-এ — ভারতীয় সময়ে 31 ডিসেম্বর দুপুর 3:30-এ।' },
      { q: '2027 কি লিপ ইয়ার?', a: 'না। 2027-এ 365 দিন আর ফেব্রুয়ারি 28 দিনের। পরের লিপ ইয়ার 2028।' },
    ],
  },
};

/** The extras for one festival page in one language, or null when there are none for this date. */
const festSeo = (slug, code, nd) => {
  const e = FEST_SEO[slug];
  return e && nd && nd.ymd === e.on && e[code] ? e[code] : null;
};

export { FEST_SEO, festSeo };
