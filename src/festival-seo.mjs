/**
 * Search-driven extras for single festival pages: keyword title, short meta description,
 * extra sections (after the facts box), optional related links (`links`; "=/path/" = link as-is when the page
 * is not built in that language) and extra FAQs (also in FAQPage data).
 *
 * Dates are dynamic (1 Dec 2026): text uses placeholders filled from the festival's next date in
 * festival-dates.mjs — {Y} year, {PY} year before, {NY} year after, {DATE} full date, {DM} day + month,
 * {WD} weekday — plus per-festival `vars(y, code)` (leap year, samvat, "78th" …). So when next year's date is
 * in festival-dates.mjs (fixed-date festivals are generated there), the page updates on the daily build.
 * Facts true for one year only carry `only: 'YYYY-MM-DD'` (a section, paragraph {t, only} or FAQ) and drop off
 * after that date; `need: 'VAR'` keeps an item only when that var is non-empty.
 *
 * GSC 23–28 Nov 2026: guru-gobind-singh-jayanti hi 458 impr pos 8.2, en 237 pos 11.5 (0 clicks; "guru gobind singh ji
 * birthday 2027" 161, "prakash purab 2027", "gurpurab 2027"); new-year en 667 pos 9.6, hi 604 pos 7.8 ("new year 2027"
 * 491, "when is new year", "hindu new year 2027"); January festivals written before their season.
 */
import { fmt, weekday } from './festival-dates.mjs';
import { FEST_SEO_FEB } from './festival-seo-feb.mjs'; // 31 Dec 2026: Vasant Panchami, Maha Shivratri, Holi
import { FEST_SEO_EID } from './festival-seo-eid.mjs'; // 2 Jan 2027: Eid ul-Fitr (date by country, how Eid namaz is prayed, fitrah)
import { FEST_SEO_SHAB } from './festival-seo-shab.mjs'; // 2 Jan 2027: Shab-e-Barat (date by country, practice, scholars differ)

const isLeap = (y) => y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0);
const nextLeap = (y) => { let n = y + 1; while (!isLeap(n)) n += 1; return n; };
const dm = (code, ymd) => fmt(code, ymd).replace(/ \d{4}$/, '');
const enOrd = (n) => `${n}${[11, 12, 13].includes(n % 100) ? 'th' : ({ 1: 'st', 2: 'nd', 3: 'rd' })[n % 10] || 'th'}`;
// Chaitra Shukla Pratipada (Hindu new year) — same day as Chaitra Navratri day 1 in src/navratri.mjs; add a year when known
const HINDU_NY = { 2027: '2027-04-07' };

const FEST_SEO = {
  'guru-gobind-singh-jayanti': {
    updated: '2026-12-17', // sitemap lastmod
    hi: {
      title: 'गुरु गोबिंद सिंह जयंती {Y}: {DM}, {WD} — प्रकाश पर्व की तारीख़ | NextGrade',
      desc: 'गुरु गोबिंद सिंह जी का प्रकाश पर्व {Y} में {DATE}, {WD} को है। 5 जनवरी क्यों कहते हैं, नगर कीर्तन, इतिहास, सीख और प्रकाश पर्व की शुभकामनाएँ।',
      top: ["/wishes/happy-guru-gobind-singh-jayanti/", "💬 गुरु गोबिंद सिंह जयंती की बधाई — कॉपी करें या WhatsApp पर भेजें"],
      links: { h: 'गुरपुरब से जुड़े पेज', items: [['=/wishes/punjabi/gurpurab/', '🙏 Gurpurab Diyan Lakh Lakh Vadhaiyan — पंजाबी शुभकामनाएँ'], ['=/celebrate/gurpurab/', '✨ नाम वाली एनिमेटेड गुरपुरब बधाई']] },
      sections: [
        {
          h: 'प्रकाश पर्व {Y}: {DM} या 5 जनवरी?',
          p: [
            'गुरु गोबिंद सिंह जी का प्रकाश पर्व (जन्मदिन) {Y} में {DATE}, {WD} को है। यह तारीख़ चंद्र पंचांग से तय होती है — पौष महीने के शुक्ल पक्ष की सप्तमी (पोह सुदी 7)। ज़्यादातर गुरुद्वारे, तख़्त श्री पटना साहिब समेत, इसी तारीख़ को गुरपुरब मनाते हैं।',
            '2003 में बने मूल नानकशाही कैलेंडर में प्रकाश पर्व की तारीख़ हमेशा 5 जनवरी रखी गई थी। बाद में (2010 में) शिरोमणि गुरुद्वारा प्रबंधक कमेटी फिर से चंद्र तिथि पर लौट आई, लेकिन कुछ गुरुद्वारे, ख़ासकर विदेश में, अब भी 5 जनवरी को मनाते हैं। इसलिए दोनों तारीख़ें सुनने को मिलती हैं — अपने गुरुद्वारे का कार्यक्रम देख लें।',
            { only: '2027-01-15', t: '2026 में यह पर्व नहीं पड़ा। पिछला प्रकाश पर्व 27 दिसंबर 2025 को था। चंद्र साल सौर साल से क़रीब 11 दिन छोटा होता है और 2026 में एक अधिक मास (मलमास) भी था, इसलिए अगली पौष शुक्ल सप्तमी सीधे 15 जनवरी 2027 को आई।' },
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
        {
          h: "गुरु गोबिंद सिंह जी का जीवन — साल दर साल",
          p: [],
          list: ["1666: 22 दिसंबर को पटना साहिब (बिहार) में जन्म; बचपन का नाम गोबिंद राय।", "1672: परिवार के साथ पंजाब के आनंदपुर साहिब आए।", "1675: पिता गुरु तेग़ बहादुर जी की दिल्ली में शहादत के बाद सिर्फ़ 9 साल की उम्र में दसवें गुरु बने।", "1685–1688: पाओंटा साहिब (आज का हिमाचल प्रदेश) में यमुना किनारे रहे और बहुत-सी रचनाएँ लिखीं; 1688 में भंगाणी की लड़ाई।", "1699: बैसाखी के दिन आनंदपुर साहिब में ख़ालसा पंथ की स्थापना; पंज प्यारे; नाम गोबिंद सिंह हुआ।", "1704: आनंदपुर छोड़ना पड़ा; चमकौर में बड़े साहिबज़ादे अजीत सिंह और जुझार सिंह, और सरहिंद में छोटे साहिबज़ादे ज़ोरावर सिंह और फ़तेह सिंह शहीद हुए (कुछ इतिहासकार यह साल 1705 लिखते हैं)।", "1705–1706: औरंगज़ेब को फ़ारसी में \"ज़फ़रनामा\" लिखा; तलवंडी साबो (दमदमा साहिब) में गुरु ग्रंथ साहिब में गुरु तेग़ बहादुर जी की बाणी जोड़कर उसे पूरा किया।", "1708: नांदेड़ (हज़ूर साहिब, महाराष्ट्र) में गुरु ग्रंथ साहिब को सदा के लिए गुरु घोषित किया; 7 अक्टूबर 1708 को ज्योति-जोत समाए।"],
        },
        {
          h: "गुरु गोबिंद सिंह जी की 10 सीख",
          p: ["ये बातें उनकी बाणी, ख़ालसा की रहत और सिख परंपरा में उनके नाम से याद की जाती हैं।"],
          list: ["सारी इंसानियत एक है — \"मानस की जात सबै एकै पहचानबो\"।", "अन्याय के आगे मत झुको, कमज़ोर की रक्षा करो।", "अच्छे काम से कभी पीछे मत हटो — \"देह शिवा बर मोहे इहै, शुभ करमन ते कबहूँ न टरों\"।", "सब बराबर हैं — ख़ालसा में सबने एक ही बाटे से अमृत छका, और लंगर में सब एक पंगत में बैठते हैं।", "सेवा करो, बदले में कुछ मत चाहो।", "दसवंध — अपनी कमाई का दसवाँ हिस्सा भले काम में लगाओ।", "अनुशासन से जियो — ख़ालसा के पाँच ककार: केश, कंघा, कड़ा, कछहरा और कृपाण।", "गुरु ग्रंथ साहिब को गुरु मानो — किसी इंसान को नहीं, शबद को राह दिखाने दो।", "चढ़दी कला — मुश्किल समय में भी मन ऊँचा रखो।", "सीखते रहो — वे ख़ुद पंजाबी, ब्रज, फ़ारसी और संस्कृत जानते थे और आनंदपुर में कवियों और विद्वानों को साथ रखते थे।"],
        },
      ],
      faq: [
        { q: 'गुरु गोबिंद सिंह जी का जन्मदिन {Y} में कब है?', a: 'गुरु गोबिंद सिंह जी का जन्मदिन यानी प्रकाश पर्व {DATE}, {WD} को है (पौष शुक्ल सप्तमी)। कुछ गुरुद्वारे नानकशाही कैलेंडर के हिसाब से 5 जनवरी को मनाते हैं।' },
        { only: '2027-01-15', q: '2026 में गुरु गोबिंद सिंह जयंती क्यों नहीं है?', a: 'पिछला प्रकाश पर्व 27 दिसंबर 2025 को था। 2026 में अधिक मास होने की वजह से अगली पौष शुक्ल सप्तमी 15 जनवरी 2027 को पड़ी, इसलिए 2026 के कैलेंडर साल में यह पर्व नहीं आया।' },
        { q: 'गुरु गोबिंद सिंह जी का जन्म कब और कहाँ हुआ?', a: '22 दिसंबर 1666 (पोह सुदी 7, संवत 1723) को पटना साहिब, बिहार में। उनके बचपन का नाम गोबिंद राय था। जहाँ उनका जन्म हुआ, वहाँ आज तख़्त श्री हरिमंदर जी पटना साहिब है।' },
        { q: 'प्रकाश पर्व और गुरपुरब में क्या फ़र्क है?', a: 'गुरपुरब किसी भी सिख गुरु से जुड़ा पर्व है — जन्म, गुरुगद्दी या शहीदी का दिन। प्रकाश पर्व ख़ास तौर पर गुरु के जन्म (प्रकाश) का दिन है। गुरु गोबिंद सिंह जयंती दोनों है: दसवें गुरु का प्रकाश पर्व और एक बड़ा गुरपुरब।' },
      ],
    },
    en: {
      title: 'Guru Gobind Singh Ji Birthday {Y}: {DM}, {WD} — Prakash Purab | NextGrade',
      desc: 'Guru Gobind Singh Ji\'s birthday (Prakash Purab) in {Y} is on {WD}, {DATE}. Why some say 5 January, the Nagar Kirtan, history, teachings and wishes.',
      top: ["/wishes/happy-guru-gobind-singh-jayanti/", "💬 Guru Gobind Singh Jayanti wishes — copy or send on WhatsApp"],
      links: { h: 'More for Gurpurab', items: [['=/wishes/punjabi/gurpurab/', '🙏 Gurpurab Diyan Lakh Lakh Vadhaiyan — Punjabi wishes'], ['=/celebrate/gurpurab/', '✨ Animated Gurpurab wish with your name']] },
      sections: [
        {
          h: 'Prakash Purab {Y}: {DM} or 5 January?',
          p: [
            'The Prakash Purab (birth anniversary) of Guru Gobind Singh Ji in {Y} is on {WD}, {DATE}. The date follows the lunar calendar — Shukla Saptami of the month of Paush (Poh Sudi 7). Most gurdwaras, including Takht Sri Patna Sahib, celebrate the Gurpurab on this date.',
            'The original Nanakshahi calendar of 2003 fixed the Prakash Purab on 5 January every year. Later (in 2010) the SGPC went back to the lunar date, but some gurdwaras, especially abroad, still celebrate on 5 January. That is why you hear both dates — check your own gurdwara\'s programme.',
            { only: '2027-01-15', t: 'There was no Prakash Purab in 2026. The previous one was on 27 December 2025. A lunar year is about 11 days shorter than a solar year, and 2026 also had an extra lunar month (adhik maas), so the next Paush Shukla Saptami fell straight on 15 January 2027.' },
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
        {
          h: "The life of Guru Gobind Singh Ji — year by year",
          p: [],
          list: ["1666: born on 22 December at Patna Sahib, Bihar; his childhood name was Gobind Rai.", "1672: moved with his family to Anandpur Sahib in Punjab.", "1675: after his father Guru Tegh Bahadur Ji was martyred in Delhi, he became the tenth Guru at just nine years old.", "1685–1688: lived at Paonta Sahib (now in Himachal Pradesh) on the Yamuna and wrote much of his poetry; the Battle of Bhangani in 1688.", "1699: founded the Khalsa at Anandpur Sahib on Baisakhi; the Panj Pyare; his name became Gobind Singh.", "1704: had to leave Anandpur; the elder Sahibzade, Ajit Singh and Jujhar Singh, fell at Chamkaur, and the younger Sahibzade, Zorawar Singh and Fateh Singh, were martyred at Sirhind (some historians give the year as 1705).", "1705–1706: wrote the Zafarnama, his Persian letter to Aurangzeb; at Talwandi Sabo (Damdama Sahib) the Guru Granth Sahib was completed with the bani of Guru Tegh Bahadur Ji.", "1708: at Nanded (Hazur Sahib, Maharashtra) he declared the Guru Granth Sahib the eternal Guru; he passed away on 7 October 1708."],
        },
        {
          h: "10 teachings of Guru Gobind Singh Ji",
          p: ["These are remembered in his name through his bani, the Khalsa way of life and Sikh tradition."],
          list: ["All of humanity is one — \"Manas ki jaat sabai ekai pehchanbo\".", "Do not bow to injustice; protect the weak.", "Never turn away from good deeds — \"Deh Shiva bar mohe ihai, shubh karman te kabhoon na taroon\".", "Everyone is equal — in the Khalsa all drank amrit from one bowl, and in the langar all sit in one row.", "Do seva, and want nothing back.", "Dasvandh — give a tenth of what you earn to good causes.", "Live with discipline — the five Ks of the Khalsa: kesh, kangha, kara, kachera and kirpan.", "Take the Guru Granth Sahib as the Guru — let the Word, not a person, show the way.", "Chardi Kala — keep your spirit high even in hard times.", "Keep learning — he knew Punjabi, Braj, Persian and Sanskrit and kept poets and scholars with him at Anandpur."],
        },
      ],
      faq: [
        { q: 'When is Guru Gobind Singh Ji\'s birthday in {Y}?', a: 'Guru Gobind Singh Ji\'s birthday, the Prakash Purab, is on {WD}, {DATE} (Paush Shukla Saptami). Some gurdwaras follow the Nanakshahi calendar and celebrate on 5 January.' },
        { only: '2027-01-15', q: 'Why is there no Guru Gobind Singh Jayanti in 2026?', a: 'The previous Prakash Purab was on 27 December 2025. Because 2026 had an extra lunar month (adhik maas), the next Paush Shukla Saptami fell on 15 January 2027, so the festival did not come in calendar year 2026.' },
        { q: 'When and where was Guru Gobind Singh Ji born?', a: 'On 22 December 1666 (Poh Sudi 7, Samvat 1723) at Patna Sahib, Bihar. His childhood name was Gobind Rai. Takht Sri Harimandir Ji Patna Sahib stands at his birthplace today.' },
        { q: 'What is the difference between Prakash Purab and Gurpurab?', a: 'A Gurpurab is any day linked to a Sikh Guru — birth, becoming Guru or martyrdom. Prakash Purab is specifically the day of a Guru\'s birth (prakash, "light"). Guru Gobind Singh Jayanti is both: the tenth Guru\'s Prakash Purab and a major Gurpurab.' },
      ],
    },
    hinglish: {
      title: 'Guru Gobind Singh Jayanti {Y} Kab Hai? {DM}, {WD} — Prakash Purab | NextGrade',
      desc: 'Guru Gobind Singh Ji ka Prakash Purab {Y} mein {DATE}, {WD} ko hai. 5 January kyun kehte hain, Nagar Kirtan, itihaas, seekh aur wishes.',
      top: ["/wishes/happy-guru-gobind-singh-jayanti/", "💬 Guru Gobind Singh Jayanti ki badhai — copy karein ya WhatsApp par bhejein"],
      links: { h: 'Gurpurab se jude pages', items: [['=/wishes/punjabi/gurpurab/', '🙏 Gurpurab Diyan Lakh Lakh Vadhaiyan — Punjabi wishes'], ['=/celebrate/gurpurab/', '✨ Naam wali animated Gurpurab badhai']] },
      sections: [
        {
          h: 'Prakash Purab {Y}: {DM} ya 5 January?',
          p: [
            'Guru Gobind Singh Ji ka Prakash Purab (janamdin) {Y} mein {DATE}, {WD} ko hai. Yeh tareekh chandra panchang se tay hoti hai — Paush mahine ke shukla paksh ki saptami (Poh Sudi 7). Zyadatar gurudware, Takht Sri Patna Sahib samet, isi din Gurpurab manate hain.',
            '2003 mein bane mool Nanakshahi calendar mein Prakash Purab ki tareekh hamesha 5 January rakhi gayi thi. Baad mein (2010 mein) SGPC phir se chandra tithi par laut aayi, lekin kuch gurudware, khaaskar videsh mein, ab bhi 5 January ko manate hain. Isliye dono tareekhein sunne ko milti hain — apne gurudware ka programme dekh lein.',
            { only: '2027-01-15', t: '2026 mein yeh parv nahi pada. Pichhla Prakash Purab 27 December 2025 ko tha. Chandra saal saur saal se kareeb 11 din chhota hota hai aur 2026 mein ek adhik maas (malmaas) bhi tha, isliye agli Paush shukla saptami seedhe 15 January 2027 ko aayi.' },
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
        {
          h: "Guru Gobind Singh Ji ka jeevan — saal dar saal",
          p: [],
          list: ["1666: 22 December ko Patna Sahib (Bihar) mein janm; bachpan ka naam Gobind Rai.", "1672: parivaar ke saath Punjab ke Anandpur Sahib aaye.", "1675: pita Guru Tegh Bahadur Ji ki Delhi mein shahadat ke baad sirf 9 saal ki umar mein dasven Guru bane.", "1685–1688: Paonta Sahib (aaj ka Himachal Pradesh) mein Yamuna kinare rahe aur bahut-si rachnayein likhin; 1688 mein Bhangani ki ladai.", "1699: Baisakhi ke din Anandpur Sahib mein Khalsa Panth ki sthapna; Panj Pyare; naam Gobind Singh hua.", "1704: Anandpur chhodna pada; Chamkaur mein bade Sahibzade Ajit Singh aur Jujhar Singh, aur Sirhind mein chhote Sahibzade Zorawar Singh aur Fateh Singh shaheed hue (kuch itihaaskaar yeh saal 1705 likhte hain).", "1705–1706: Aurangzeb ko Farsi mein \"Zafarnama\" likha; Talwandi Sabo (Damdama Sahib) mein Guru Granth Sahib mein Guru Tegh Bahadur Ji ki bani jodkar use poora kiya.", "1708: Nanded (Hazur Sahib, Maharashtra) mein Guru Granth Sahib ko sada ke liye Guru ghoshit kiya; 7 October 1708 ko jyoti-jot samaaye."],
        },
        {
          h: "Guru Gobind Singh Ji ki 10 seekh",
          p: ["Ye baatein unki bani, Khalsa ki rehat aur Sikh parampara mein unke naam se yaad ki jaati hain."],
          list: ["Saari insaaniyat ek hai — \"Manas ki jaat sabai ekai pehchanbo\".", "Anyaay ke aage mat jhuko, kamzor ki raksha karo.", "Achhe kaam se kabhi peechhe mat hato — \"Deh Shiva bar mohe ihai, shubh karman te kabhoon na taroon\".", "Sab baraabar hain — Khalsa mein sabne ek hi baate se amrit chhaka, aur langar mein sab ek pangat mein baithte hain.", "Seva karo, badle mein kuch mat chaaho.", "Dasvandh — apni kamaai ka dasvaan hissa bhale kaam mein lagao.", "Anushaasan se jiyo — Khalsa ke paanch kakaar: kesh, kangha, kada, kachhera aur kirpan.", "Guru Granth Sahib ko Guru maano — kisi insaan ko nahi, shabad ko raah dikhaane do.", "Chardi Kala — mushkil samay mein bhi mann ooncha rakho.", "Seekhte raho — woh khud Punjabi, Braj, Farsi aur Sanskrit jaante the aur Anandpur mein kaviyon aur vidwaanon ko saath rakhte the."],
        },
      ],
      faq: [
        { q: 'Guru Gobind Singh Ji ka birthday {Y} mein kab hai?', a: 'Guru Gobind Singh Ji ka janamdin yaani Prakash Purab {DATE}, {WD} ko hai (Paush shukla saptami). Kuch gurudware Nanakshahi calendar ke hisaab se 5 January ko manate hain.' },
        { only: '2027-01-15', q: '2026 mein Guru Gobind Singh Jayanti kyun nahi hai?', a: 'Pichhla Prakash Purab 27 December 2025 ko tha. 2026 mein adhik maas hone ki wajah se agli Paush shukla saptami 15 January 2027 ko padi, isliye 2026 ke calendar saal mein yeh parv nahi aaya.' },
        { q: 'Guru Gobind Singh Ji ka janm kab aur kahan hua?', a: '22 December 1666 (Poh Sudi 7, Samvat 1723) ko Patna Sahib, Bihar mein. Unke bachpan ka naam Gobind Rai tha. Jahan unka janm hua, wahan aaj Takht Sri Harimandir Ji Patna Sahib hai.' },
        { q: 'Prakash Purab aur Gurpurab mein kya fark hai?', a: 'Gurpurab kisi bhi Sikh Guru se juda parv hai — janm, gurgaddi ya shaheedi ka din. Prakash Purab khaas taur par Guru ke janm (prakash) ka din hai. Guru Gobind Singh Jayanti dono hai: dasven Guru ka Prakash Purab aur ek bada Gurpurab.' },
      ],
    },
    bn: {
      title: 'গুরু গোবিন্দ সিং জয়ন্তী {Y}: {DM}, {WD} — প্রকাশ পর্ব | NextGrade',
      desc: 'গুরু গোবিন্দ সিংজির প্রকাশ পর্ব {Y}-এ {DATE}, {WD}। কেন কেউ 5 জানুয়ারি বলেন, নগর কীর্তন, ইতিহাস, শিক্ষা আর শুভেচ্ছা।',
      top: ["/wishes/happy-guru-gobind-singh-jayanti/", "💬 গুরু গোবিন্দ সিং জয়ন্তীর শুভেচ্ছা — কপি করুন বা WhatsApp-এ পাঠান"],
      links: { h: 'গুরপুরব নিয়ে আরও', items: [['=/wishes/punjabi/gurpurab/', '🙏 Gurpurab Diyan Lakh Lakh Vadhaiyan — পাঞ্জাবি শুভেচ্ছা'], ['=/celebrate/gurpurab/', '✨ নাম সহ অ্যানিমেটেড গুরপুরব শুভেচ্ছা']] },
      sections: [
        {
          h: 'প্রকাশ পর্ব {Y}: {DM} না 5 জানুয়ারি?',
          p: [
            'গুরু গোবিন্দ সিংজির প্রকাশ পর্ব (জন্মদিন) {Y}-এ {DATE}, {WD}। এই তারিখ চান্দ্র পঞ্জিকা মেনে ঠিক হয় — পৌষ মাসের শুক্লপক্ষের সপ্তমী (পোহ সুদি 7)। তখত শ্রী পাটনা সাহিব সহ বেশিরভাগ গুরুদ্বার এই দিনেই গুরপুরব পালন করে।',
            '2003 সালের মূল নানকশাহী ক্যালেন্ডারে প্রকাশ পর্বের তারিখ প্রতি বছর 5 জানুয়ারি রাখা হয়েছিল। পরে (2010 সালে) এসজিপিসি আবার চান্দ্র তিথিতে ফিরে যায়, কিন্তু কিছু গুরুদ্বার, বিশেষ করে বিদেশে, এখনও 5 জানুয়ারি পালন করে। তাই দুটো তারিখই শোনা যায় — নিজের গুরুদ্বারের অনুষ্ঠানসূচি দেখে নিন।',
            { only: '2027-01-15', t: '2026-এ এই পর্ব পড়েনি। আগের প্রকাশ পর্ব ছিল 27 ডিসেম্বর 2025। চান্দ্র বছর সৌর বছরের চেয়ে প্রায় 11 দিন ছোট, আর 2026-এ একটি অধিক মাস (মলমাস) ছিল, তাই পরের পৌষ শুক্লা সপ্তমী সোজা 15 জানুয়ারি 2027-এ এসেছে।' },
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
        {
          h: "গুরু গোবিন্দ সিংজির জীবন — বছর ধরে ধরে",
          p: [],
          list: ["1666: 22 ডিসেম্বর পাটনা সাহিবে (বিহার) জন্ম; ছোটবেলার নাম গোবিন্দ রাই।", "1672: পরিবারের সঙ্গে পাঞ্জাবের আনন্দপুর সাহিবে আসেন।", "1675: বাবা গুরু তেগ বাহাদুরজি দিল্লিতে শহিদ হওয়ার পর মাত্র ৯ বছর বয়সে দশম গুরু হন।", "1685–1688: যমুনার তীরে পাওন্টা সাহিবে (আজকের হিমাচল প্রদেশ) থাকেন আর অনেক রচনা লেখেন; 1688 সালে ভাঙ্গানির যুদ্ধ।", "1699: বৈশাখীর দিন আনন্দপুর সাহিবে খালসা পন্থের প্রতিষ্ঠা; পঞ্জ পেয়ারে; নাম হয় গোবিন্দ সিং।", "1704: আনন্দপুর ছাড়তে হয়; চমকৌরে বড় সাহিবজাদে অজিত সিং আর জুঝার সিং, আর সরহিন্দে ছোট সাহিবজাদে জোরাওয়ার সিং আর ফতেহ সিং শহিদ হন (কিছু ইতিহাসবিদ সালটা 1705 লেখেন)।", "1705–1706: ঔরঙ্গজেবকে ফারসিতে \"জফরনামা\" লেখেন; তলওয়ান্ডি সাবোয় (দমদমা সাহিব) গুরু তেগ বাহাদুরজির বাণী যোগ করে গুরু গ্রন্থ সাহিব সম্পূর্ণ হয়।", "1708: নান্দেড়ে (হজুর সাহিব, মহারাষ্ট্র) গুরু গ্রন্থ সাহিবকে চিরকালের গুরু ঘোষণা করেন; 7 অক্টোবর 1708 প্রয়াত হন।"],
        },
        {
          h: "গুরু গোবিন্দ সিংজির ১০টি শিক্ষা",
          p: ["এই কথাগুলো তাঁর বাণী, খালসার জীবনধারা আর শিখ ঐতিহ্যে তাঁর নামে মনে রাখা হয়।"],
          list: ["সমস্ত মানুষ এক — \"মানস কী জাত সবৈ একৈ পহচানবো\"।", "অন্যায়ের কাছে মাথা নত কোরো না, দুর্বলকে রক্ষা করো।", "ভালো কাজ থেকে কখনো পিছিয়ে এসো না।", "সবাই সমান — খালসায় সবাই একই পাত্র থেকে অমৃত নিয়েছিলেন, আর লঙ্গরে সবাই এক সারিতে বসেন।", "সেবা করো, বিনিময়ে কিছু চেয়ো না।", "দসবন্ধ — নিজের আয়ের দশ ভাগের এক ভাগ ভালো কাজে দাও।", "শৃঙ্খলায় বাঁচো — খালসার পাঁচ ক: কেশ, কাঙ্ঘা, কড়া, কাছেরা আর কৃপাণ।", "গুরু গ্রন্থ সাহিবকে গুরু মানো — কোনো মানুষ নয়, শবদই পথ দেখাক।", "চড়দি কলা — কঠিন সময়েও মন উঁচু রাখো।", "শিখতে থাকো — তিনি নিজে পাঞ্জাবি, ব্রজ, ফারসি আর সংস্কৃত জানতেন আর আনন্দপুরে কবি ও পণ্ডিতদের সঙ্গে রাখতেন।"],
        },
      ],
      faq: [
        { q: 'গুরু গোবিন্দ সিংজির জন্মদিন {Y}-এ কবে?', a: 'গুরু গোবিন্দ সিংজির জন্মদিন অর্থাৎ প্রকাশ পর্ব {DATE}, {WD} (পৌষ শুক্লা সপ্তমী)। কিছু গুরুদ্বার নানকশাহী ক্যালেন্ডার মেনে 5 জানুয়ারি পালন করে।' },
        { only: '2027-01-15', q: '2026-এ গুরু গোবিন্দ সিং জয়ন্তী কেন নেই?', a: 'আগের প্রকাশ পর্ব ছিল 27 ডিসেম্বর 2025। 2026-এ অধিক মাস থাকায় পরের পৌষ শুক্লা সপ্তমী পড়েছে 15 জানুয়ারি 2027-এ, তাই 2026 ক্যালেন্ডার বছরে এই পর্ব আসেনি।' },
        { q: 'গুরু গোবিন্দ সিংজি কবে আর কোথায় জন্মেছিলেন?', a: '22 ডিসেম্বর 1666 (পোহ সুদি 7, সংবৎ 1723) পাটনা সাহিব, বিহারে। ছোটবেলায় তাঁর নাম ছিল গোবিন্দ রায়। তাঁর জন্মস্থানে আজ তখত শ্রী হরিমন্দির জি পাটনা সাহিব রয়েছে।' },
        { q: 'প্রকাশ পর্ব আর গুরপুরবের মধ্যে পার্থক্য কী?', a: 'গুরপুরব হলো যেকোনো শিখ গুরুর সঙ্গে যুক্ত দিন — জন্ম, গুরুগদ্দি বা শহীদি। প্রকাশ পর্ব বিশেষভাবে গুরুর জন্মের (প্রকাশ) দিন। গুরু গোবিন্দ সিং জয়ন্তী দুটোই: দশম গুরুর প্রকাশ পর্ব আর একটি বড় গুরপুরব।' },
      ],
    },
  },
};

// ---- New Year: 1 January every year, so everything is worked out from the year
FEST_SEO['new-year'] = {
  updated: '2026-12-17', // 5 Dec: world new-year times in IST (src/ny-world.mjs)
  vars: (y, code) => {
    const lp = isLeap(y), nly = nextLeap(y), eve = `${y - 1}-12-31`, hny = HINDU_NY[y];
    const LEAP = {
      hi: lp ? `${y} लीप ईयर है, इसलिए इसमें 366 दिन हैं।` : `${y} लीप ईयर नहीं है, इसलिए इसमें 365 दिन हैं; अगला लीप ईयर ${nly} है।`,
      en: lp ? `${y} is a leap year, so it has 366 days.` : `${y} is not a leap year, so it has 365 days; the next leap year is ${nly}.`,
      hinglish: lp ? `${y} leap year hai, isliye ismein 366 din hain.` : `${y} leap year nahi hai, isliye ismein 365 din hain; agla leap year ${nly} hai.`,
      bn: lp ? `${y} লিপ ইয়ার, তাই এতে 366 দিন।` : `${y} লিপ ইয়ার নয়, তাই এতে 365 দিন; পরের লিপ ইয়ার ${nly}।`,
    }[code];
    const LEAPA = {
      hi: lp ? `हाँ। ${y} में 366 दिन हैं और फ़रवरी 29 दिन की है।` : `नहीं। ${y} में 365 दिन हैं और फ़रवरी 28 दिन की है। अगला लीप ईयर ${nly} है।`,
      en: lp ? `Yes. ${y} has 366 days and February has 29 days.` : `No. ${y} has 365 days and February has 28 days. The next leap year is ${nly}.`,
      hinglish: lp ? `Haan. ${y} mein 366 din hain aur February 29 din ki hai.` : `Nahi. ${y} mein 365 din hain aur February 28 din ki hai. Agla leap year ${nly} hai.`,
      bn: lp ? `হ্যাঁ। ${y}-এ 366 দিন আর ফেব্রুয়ারি 29 দিনের।` : `না। ${y}-এ 365 দিন আর ফেব্রুয়ারি 28 দিনের। পরের লিপ ইয়ার ${nly}।`,
    }[code];
    return {
      EVE: dm(code, eve), EWD: weekday(code, eve), VS: y + 57, SAKA: y - 78, SAKADM: dm(code, `${y}-03-${lp ? '21' : '22'}`),
      LEAP, LEAPA, HNY: hny ? dm(code, hny) : '', HNYWD: hny ? weekday(code, hny) : '',
    };
  },
  hi: {
    title: 'नया साल {Y} कब है? {WD}, 1 जनवरी — लाइव काउंटडाउन, सबसे पहले कहाँ आता है | NextGrade',
    desc: 'नया साल {Y} {WD}, 1 जनवरी को है; जश्न 31 दिसंबर ({EWD}) की रात। लाइव काउंटडाउन, हिंदी-English शुभकामनाएँ, विक्रम संवत {VS}, निबंध और भाषण।',
    top: ["/wishes/happy-new-year/", "💬 नए साल की 120+ शुभकामनाएँ — कॉपी करें या WhatsApp पर भेजें"],
    sections: [
      {
        h: 'नया साल {Y}: तारीख़ और दिन',
        p: [
          'नया साल {Y} {WD}, 1 जनवरी {Y} को है। न्यू ईयर ईव यानी {EVE} {PY} {EWD} को है — उसी रात 12 बजे घड़ी {Y} में पहुँचती है। {LEAP}',
          'दुनिया में सबसे पहले नया साल किरिबाती के किरितिमाती द्वीप (UTC+14) पर आता है — भारत के समय से 31 दिसंबर दोपहर 3:30 बजे। न्यूज़ीलैंड में शाम 4:30 बजे और सिडनी में शाम 6:30 बजे (भारतीय समय) नया साल आ जाता है। सबसे आख़िर में अमेरिका के बेकर और हाउलैंड द्वीप (UTC−12, कोई आबादी नहीं) पर, जब भारत में 1 जनवरी शाम 5:30 बज रहे होते हैं।',
        ],
      },
      {
        h: 'हिंदू नव वर्ष {Y} और भारत के दूसरे नए साल',
        p: [
          'हिंदू नव वर्ष (नव संवत्सर) चैत्र शुक्ल प्रतिपदा को शुरू होता है, जो मार्च या अप्रैल में पड़ती है। {Y} में इसी दिन विक्रम संवत {VS} शुरू होगा। यही चैत्र नवरात्रि का पहला दिन है, और महाराष्ट्र में गुड़ी पड़वा व कर्नाटक, आंध्र प्रदेश और तेलंगाना में उगादि के रूप में मनाया जाता है।',
          { need: 'HNY', t: '{Y} में चैत्र शुक्ल प्रतिपदा {HNYWD}, {HNY} को है।' },
          'भारत के राष्ट्रीय कैलेंडर (शक संवत) का नया साल {SAKADM} {Y} को शुरू होगा — शक संवत {SAKA}। अप्रैल के बीच, 14 अप्रैल के आसपास, बैसाखी (पंजाब), पुथांडु (तमिलनाडु), विशु (केरल), बोहाग बिहू (असम) और पोइला बोइशाख (बंगाल) के साथ कई राज्यों में सौर नया साल आता है।',
        ],
      },
    ],
    links: { h: 'नए साल से जुड़े पेज', items: [['/wishes/happy-new-year/', '🎆 हैप्पी न्यू ईयर 2027 — 100+ शुभकामनाएँ और शायरी'], ['/nibandh/new-year/', 'नए साल पर निबंध'], ['/speech/new-year/', 'नए साल पर भाषण']] },
    faq: [
      { need: 'HNY', q: 'हिंदू नव वर्ष {Y} कब है?', a: '{HNYWD}, {HNY} {Y} को (चैत्र शुक्ल प्रतिपदा)। इसी दिन विक्रम संवत {VS} शुरू होगा और चैत्र नवरात्रि, गुड़ी पड़वा और उगादि भी इसी दिन हैं।' },
      { q: 'न्यू ईयर ईव {PY} किस दिन है?', a: '{EVE} {PY}, {EWD} को। उसी रात 12 बजे नया साल {Y} शुरू होता है।' },
      { q: 'दुनिया में सबसे पहले नया साल कहाँ आता है?', a: 'किरिबाती के किरितिमाती (क्रिसमस) द्वीप पर, जो UTC+14 पर है — भारत के समय से 31 दिसंबर दोपहर 3:30 बजे।' },
      { q: 'क्या {Y} लीप ईयर है?', a: '{LEAPA}' },
    ],
  },
  en: {
    title: 'New Year {Y}: {WD}, 1 January — Live Countdown, Where It Comes First | NextGrade',
    desc: 'New Year {Y} is on {WD}, 1 January; New Year\'s Eve is {EWD}, 31 December {PY}. Live countdown, wishes in Hindi and English, Vikram Samvat {VS}, essay and speech.',
    top: ["/wishes/happy-new-year/", "💬 120+ New Year wishes — copy or send on WhatsApp"],
    sections: [
      {
        h: 'New Year {Y}: date and day',
        p: [
          'New Year {Y} is on {WD}, 1 January {Y}. New Year\'s Eve, {EVE} {PY}, is a {EWD} — the clock turns to {Y} at midnight that night. {LEAP}',
          'The first place to reach the new year is Kiritimati (Christmas Island) in Kiribati, at UTC+14 — 3:30 pm on 31 December, Indian time. New Zealand follows at 4:30 pm and Sydney at 6:30 pm IST. The last are the uninhabited US islands of Baker and Howland (UTC−12), when it is already 5:30 pm on 1 January in India.',
        ],
      },
      {
        h: 'Hindu New Year {Y} and India\'s other new years',
        p: [
          'The Hindu New Year (Nav Samvatsar) begins on Chaitra Shukla Pratipada, in March or April. In {Y} it starts Vikram Samvat {VS}. It is also the first day of Chaitra Navratri, celebrated as Gudi Padwa in Maharashtra and Ugadi in Karnataka, Andhra Pradesh and Telangana.',
          { need: 'HNY', t: 'In {Y}, Chaitra Shukla Pratipada is on {HNYWD}, {HNY}.' },
          'India\'s national calendar (Saka era) starts its new year on {SAKADM} {Y} — Saka {SAKA}. In mid-April, around 14 April, several states mark the solar new year: Baisakhi (Punjab), Puthandu (Tamil Nadu), Vishu (Kerala), Bohag Bihu (Assam) and Pohela Boishakh (Bengal).',
        ],
      },
    ],
    links: { h: 'More for New Year', items: [['/wishes/happy-new-year/', '🎆 Happy New Year 2027 — 100+ wishes and shayari'], ['/nibandh/new-year/', 'Essay on New Year'], ['/speech/new-year/', 'New Year speech']] },
    faq: [
      { need: 'HNY', q: 'When is Hindu New Year {Y}?', a: 'On {HNYWD}, {HNY} {Y} (Chaitra Shukla Pratipada). Vikram Samvat {VS} begins that day, which is also the first day of Chaitra Navratri, Gudi Padwa and Ugadi.' },
      { q: 'What day is New Year\'s Eve {PY}?', a: '{EWD}, {EVE} {PY}. New Year {Y} begins at midnight that night.' },
      { q: 'Where does the new year start first?', a: 'On Kiritimati (Christmas Island) in Kiribati, at UTC+14 — 3:30 pm on 31 December, Indian time.' },
      { q: 'Is {Y} a leap year?', a: '{LEAPA}' },
    ],
  },
  hinglish: {
    title: 'Naya Saal {Y} Kab Hai? {WD}, 1 January — Live Countdown, Sabse Pehle Kahan | NextGrade',
    desc: 'Naya saal {Y} {WD}, 1 January ko hai; jashn 31 December ({EWD}) ki raat. Hindu nav varsh (Vikram Samvat {VS}), sabse pehle kahan aata hai, aur wishes.',
    top: ["/wishes/happy-new-year/", "💬 Naye saal ki 120+ wishes — copy karein ya WhatsApp par bhejein"],
    sections: [
      {
        h: 'Naya saal {Y}: tareekh aur din',
        p: [
          'Naya saal {Y} {WD}, 1 January {Y} ko hai. New Year\'s Eve yaani {EVE} {PY} {EWD} ko hai — usi raat 12 baje ghadi {Y} mein pahunchti hai. {LEAP}',
          'Duniya mein sabse pehle naya saal Kiribati ke Kiritimati dweep (UTC+14) par aata hai — Bharat ke samay se 31 December dopahar 3:30 baje. New Zealand mein shaam 4:30 aur Sydney mein shaam 6:30 baje (Indian time) naya saal aa jaata hai. Sabse aakhir mein America ke Baker aur Howland dweep (UTC−12, koi aabaadi nahi) par, jab Bharat mein 1 January shaam 5:30 baj rahe hote hain.',
        ],
      },
      {
        h: 'Hindu nav varsh {Y} aur Bharat ke doosre naye saal',
        p: [
          'Hindu nav varsh (Nav Samvatsar) Chaitra shukla pratipada ko shuru hota hai, jo March ya April mein padti hai. {Y} mein isi din Vikram Samvat {VS} shuru hoga. Yahi Chaitra Navratri ka pehla din hai, aur Maharashtra mein Gudi Padwa aur Karnataka, Andhra Pradesh, Telangana mein Ugadi ke roop mein manaya jaata hai.',
          { need: 'HNY', t: '{Y} mein Chaitra shukla pratipada {HNYWD}, {HNY} ko hai.' },
          'Bharat ke rashtriya calendar (Shak Samvat) ka naya saal {SAKADM} {Y} ko shuru hoga — Shak Samvat {SAKA}. April ke beech, 14 April ke aaspaas, Baisakhi (Punjab), Puthandu (Tamil Nadu), Vishu (Kerala), Bohag Bihu (Assam) aur Poila Boishakh (Bengal) ke saath kai rajyon mein saur naya saal aata hai.',
        ],
      },
    ],
    links: { h: 'Naye saal se jude pages', items: [['/wishes/happy-new-year/', '🎆 Happy New Year 2027 — 100+ wishes aur shayari'], ['/nibandh/new-year/', 'Naye saal par nibandh'], ['/speech/new-year/', 'Naye saal par bhashan']] },
    faq: [
      { need: 'HNY', q: 'Hindu nav varsh {Y} kab hai?', a: '{HNYWD}, {HNY} {Y} ko (Chaitra shukla pratipada). Isi din Vikram Samvat {VS} shuru hoga aur Chaitra Navratri, Gudi Padwa aur Ugadi bhi isi din hain.' },
      { q: 'New Year\'s Eve {PY} kis din hai?', a: '{EVE} {PY}, {EWD} ko. Usi raat 12 baje naya saal {Y} shuru hota hai.' },
      { q: 'Duniya mein sabse pehle naya saal kahan aata hai?', a: 'Kiribati ke Kiritimati (Christmas) dweep par, jo UTC+14 par hai — Bharat ke samay se 31 December dopahar 3:30 baje.' },
      { q: 'Kya {Y} leap year hai?', a: '{LEAPA}' },
    ],
  },
  bn: {
    title: 'নতুন বছর {Y} কবে? {WD}, ১ জানুয়ারি — কাউন্টডাউন আর শুভেচ্ছা | NextGrade',
    desc: 'নতুন বছর {Y} {WD}, 1 জানুয়ারি; উৎসব 31 ডিসেম্বর ({EWD}) রাতে। হিন্দু নববর্ষ (বিক্রম সংবৎ {VS}), সবার আগে কোথায় আসে, আর শুভেচ্ছা।',
    top: ["/wishes/happy-new-year/", "💬 নতুন বছরের ১২০+ শুভেচ্ছা — কপি করুন বা WhatsApp-এ পাঠান"],
    sections: [
      {
        h: 'নতুন বছর {Y}: তারিখ আর বার',
        p: [
          'নতুন বছর {Y} {WD}, 1 জানুয়ারি {Y}। নিউ ইয়ার্স ইভ অর্থাৎ {EVE} {PY} {EWD} — সেই রাত 12টায় ঘড়ি {Y}-এ পৌঁছয়। {LEAP}',
          'পৃথিবীতে সবার আগে নতুন বছর আসে কিরিবাতির কিরিতিমাতি দ্বীপে (UTC+14) — ভারতীয় সময়ে 31 ডিসেম্বর দুপুর 3:30-এ। নিউজিল্যান্ডে বিকেল 4:30-এ আর সিডনিতে সন্ধে 6:30-এ (ভারতীয় সময়) নতুন বছর আসে। সবার শেষে আমেরিকার জনমানবহীন বেকার আর হাওল্যান্ড দ্বীপে (UTC−12), যখন ভারতে 1 জানুয়ারি সন্ধে 5:30।',
        ],
      },
      {
        h: 'হিন্দু নববর্ষ {Y} আর ভারতের অন্য নতুন বছর',
        p: [
          'হিন্দু নববর্ষ (নব সংবৎসর) শুরু হয় চৈত্র শুক্লা প্রতিপদে, মার্চ বা এপ্রিলে। {Y}-এ এই দিনে বিক্রম সংবৎ {VS} শুরু। এটাই চৈত্র নবরাত্রির প্রথম দিন, মহারাষ্ট্রে গুড়ি পাড়ওয়া আর কর্ণাটক, অন্ধ্রপ্রদেশ ও তেলেঙ্গানায় উগাদি।',
          { need: 'HNY', t: '{Y}-এ চৈত্র শুক্লা প্রতিপদ {HNYWD}, {HNY}।' },
          'ভারতের জাতীয় ক্যালেন্ডারের (শকাব্দ) নতুন বছর শুরু {SAKADM} {Y} — শকাব্দ {SAKA}। এপ্রিলের মাঝামাঝি, 14 এপ্রিলের কাছাকাছি, বৈশাখী (পাঞ্জাব), পুথান্ডু (তামিলনাড়ু), বিশু (কেরল), বোহাগ বিহু (অসম) আর পয়লা বৈশাখ (বাংলা) সহ অনেক রাজ্যে সৌর নববর্ষ আসে।',
        ],
      },
    ],
    links: { h: 'নববর্ষের আরও পাতা', items: [['/wishes/happy-new-year/', '🎆 হ্যাপি নিউ ইয়ার ২০২৭ — ১০০+ শুভেচ্ছা ও শায়েরি'], ['/nibandh/new-year/', 'নববর্ষ রচনা'], ['/speech/new-year/', 'নববর্ষের বক্তৃতা']] },
    faq: [
      { need: 'HNY', q: 'হিন্দু নববর্ষ {Y} কবে?', a: '{HNYWD}, {HNY} {Y} (চৈত্র শুক্লা প্রতিপদ)। এই দিনে বিক্রম সংবৎ {VS} শুরু, আর চৈত্র নবরাত্রি, গুড়ি পাড়ওয়া ও উগাদিও এই দিনে।' },
      { q: 'নিউ ইয়ার্স ইভ {PY} কোন বার?', a: '{EVE} {PY}, {EWD}। সেই রাত 12টায় নতুন বছর {Y} শুরু।' },
      { q: 'পৃথিবীতে সবার আগে নতুন বছর কোথায় আসে?', a: 'কিরিবাতির কিরিতিমাতি (ক্রিসমাস) দ্বীপে, যা UTC+14-এ — ভারতীয় সময়ে 31 ডিসেম্বর দুপুর 3:30-এ।' },
      { q: '{Y} কি লিপ ইয়ার?', a: '{LEAPA}' },
    ],
  },
};

// ---- Makar Sankranti: date from festival-dates.mjs (most panchangs); the 2027 transit detail is for 2027 only
FEST_SEO['makar-sankranti'] = {
  updated: '2026-12-31', updatedLang: { bn: '2026-12-01' }, // 31 Dec additions are hi/en/hinglish only
  hi: {
    title: 'मकर संक्रांति {Y} कब है — 14 या 15 जनवरी? सही तारीख़ और शुभकामनाएँ | NextGrade',
    desc: 'मकर संक्रांति {Y} ज़्यादातर पंचांगों में {WD}, {DM} को है। 14 या 15 जनवरी क्यों, तिल-गुड़, पतंग की सावधानी और मकर संक्रांति की शुभकामनाएँ।',
    sections: [
      {
        h: 'मकर संक्रांति {Y}: 14 जनवरी या 15 जनवरी?',
        p: [
          'सूर्य के मकर राशि में आने को मकर संक्रांति कहते हैं। यह सूर्यास्त के बाद हो तो स्नान, दान और पुण्य काल अगले दिन सुबह माना जाता है। {Y} में ज़्यादातर पंचांग मकर संक्रांति {DATE}, {WD} को बताते हैं; कुछ कैलेंडर और राज्यों की छुट्टी सूची में अलग तारीख़ हो सकती है — पूजा का समय अपने शहर के पंचांग से देख लें।',
          { only: '2027-01-15', t: '2027 में सूर्य 14 जनवरी की रात मकर राशि में प्रवेश करेगा, इसलिए ज़्यादातर पंचांग 15 जनवरी बताते हैं, जबकि कई राज्यों की छुट्टी सूची में 14 जनवरी है।' },
          'तारीख़ धीरे-धीरे आगे खिसक रही है: सूर्य का मकर में आना हर साल कुछ घंटे देर से होता है और लीप ईयर में फिर पीछे आ जाता है, पर कुल मिलाकर लगभग 70 साल में एक दिन आगे बढ़ जाता है। स्वामी विवेकानंद का जन्म 12 जनवरी 1863 को मकर संक्रांति के दिन हुआ था; बीसवीं सदी में यह ज़्यादातर 14 जनवरी को पड़ी, और अब कई सालों में 15 जनवरी को पड़ती है।',
        ],
      },
      {
        h: 'पतंग उड़ाएँ, पर सावधानी से',
        p: [
          'संक्रांति पर गुजरात, राजस्थान, उत्तर प्रदेश समेत कई जगह पतंगबाज़ी होती है। नायलॉन या "चाइनीज़" मांझा न लें — यह इंसानों और पक्षियों के लिए जानलेवा है, और राष्ट्रीय हरित अधिकरण (NGT) ने 2017 में इस पर रोक लगाई थी। सूती धागे का मांझा इस्तेमाल करें।',
          'बच्चों को छत की मुंडेर और बिजली के तारों से दूर रखें। सुबह-शाम, जब पक्षी ज़्यादा उड़ते हैं, पतंग कम उड़ाएँ, और कोई घायल पक्षी दिखे तो पास के पक्षी बचाव केंद्र को बताएँ।',
        ],
      },
      {
        only: "2027-01-15", h: "मकर संक्रांति 2027 का पुण्य काल (नई दिल्ली)",
        p: [
          "द्रिक पंचांग के अनुसार 2027 में सूर्य 14 जनवरी की रात 9:14 बजे मकर राशि में प्रवेश करेगा। यह सूर्यास्त के बाद है, इसलिए स्नान-दान का पुण्य काल अगले दिन, 15 जनवरी (शुक्रवार) की सुबह से माना गया है।",
          "नई दिल्ली के लिए पुण्य काल सुबह 7:15 से शाम 5:46 तक और महा पुण्य काल सुबह 7:15 से 9:00 तक है। दूसरे शहरों में सूर्योदय का समय अलग होता है, इसलिए कुछ मिनटों का फ़र्क़ आ सकता है — अपने शहर का समय स्थानीय पंचांग से देखें।",
          "कुछ पंचांग पुण्य काल छोटा (दोपहर तक) गिनते हैं, क्योंकि वे संक्रांति के क्षण से 16 घड़ी का नियम लगाते हैं। इसलिए स्नान और दान सुबह जल्दी कर लेना सबसे अच्छा है।",
        ],
      },
      {
        h: "स्नान, दान और खिचड़ी",
        p: [
          "संक्रांति की सुबह नदी में या घर पर स्नान करके सूर्य को जल चढ़ाने की परंपरा है। प्रयागराज के संगम, हरिद्वार और बंगाल के गंगासागर में इस दिन लाखों लोग स्नान करते हैं।",
          "दान में आम तौर पर तिल, गुड़, चावल-दाल (खिचड़ी), कंबल और गरम कपड़े दिए जाते हैं — यानी वो चीज़ें जो सर्दी में ज़रूरतमंदों के काम आएँ।",
          "उत्तर प्रदेश में इस दिन को \"खिचड़ी\" भी कहते हैं: घरों में उड़द दाल की खिचड़ी बनती है, और गोरखपुर के गोरखनाथ मंदिर में खिचड़ी चढ़ाने का बड़ा मेला लगता है। बिहार में दही-चूड़ा और तिलकुट खाने का रिवाज़ है।",
        ],
      },
    ],
    links: { h: 'संक्रांति से जुड़े पेज', items: [['/wishes/makar-sankranti/', 'मकर संक्रांति की शुभकामनाएँ'], ['/games/patang/', '🪁 पतंग उड़ाओ — गेम'], ['/festivals/lohri/', 'लोहड़ी'], ['/festivals/pongal/', 'पोंगल'], ['/wishes/happy-pongal/', '🍚 पोंगल की 50+ शुभकामनाएँ']] },
    faq: [
      { q: 'मकर संक्रांति {Y} में 14 को है या 15 को?', a: 'ज़्यादातर पंचांगों के अनुसार {DATE}, {WD} को। सूर्य मकर राशि में सूर्यास्त के बाद आए तो स्नान-दान और पुण्य काल अगले दिन की सुबह होता है; कुछ राज्यों की छुट्टी सूची में अलग तारीख़ हो सकती है।' },
      { q: 'पहले मकर संक्रांति 14 जनवरी को होती थी, अब 15 को क्यों?', a: 'सूर्य के मकर राशि में आने का समय हर साल थोड़ा आगे खिसकता है — लगभग 70 साल में एक दिन। इसलिए जो त्योहार 19वीं सदी में 12–13 जनवरी को और बीसवीं सदी में ज़्यादातर 14 जनवरी को पड़ता था, वह अब कई सालों में 15 जनवरी को पड़ता है।' },
      { q: 'क्या चाइनीज़ मांझा बैन है?', a: 'हाँ। राष्ट्रीय हरित अधिकरण (NGT) ने 2017 में नायलॉन/सिंथेटिक मांझे पर रोक लगाई थी, क्योंकि इससे लोग और पक्षी घायल होते हैं। सूती धागे का मांझा इस्तेमाल करें।' },
      { only: "2027-01-15", q: "मकर संक्रांति 2027 का पुण्य काल कब है?", a: "द्रिक पंचांग के अनुसार नई दिल्ली में 15 जनवरी 2027 को पुण्य काल सुबह 7:15 से शाम 5:46 तक और महा पुण्य काल सुबह 7:15 से 9:00 तक है। दूसरे शहरों में समय कुछ मिनट अलग होगा।" },
    ],
  },
  en: {
    title: 'Makar Sankranti {Y}: 14 or 15 January? Date, Meaning and Wishes | NextGrade',
    desc: 'Makar Sankranti {Y} is on {WD}, {DM} in most panchangs. Why 14 or 15 January, til-gud, kite safety and Makar Sankranti wishes.',
    sections: [
      {
        h: 'Makar Sankranti {Y}: 14 or 15 January?',
        p: [
          'Makar Sankranti is the Sun\'s entry into Makar (Capricorn). When it happens after sunset, the holy bath, charity and punya kaal are kept the next morning. In {Y} most panchangs give Makar Sankranti as {WD}, {DATE}; some calendars and state holiday lists may show another date — check your local panchang for the puja time.',
          { only: '2027-01-15', t: 'In 2027 the Sun enters Makar on the night of 14 January, so most panchangs give 15 January, while several state holiday lists say 14 January.' },
          'The date is slowly moving later: the Sun\'s entry into Makar comes a few hours later each year and jumps back in a leap year, but overall it shifts by about one day every 70 years. Swami Vivekananda was born on Makar Sankranti, 12 January 1863; in the 20th century it mostly fell on 14 January, and now it falls on 15 January in many years.',
        ],
      },
      {
        h: 'Fly kites, but safely',
        p: [
          'Kite flying is a big part of Sankranti in Gujarat, Rajasthan, Uttar Pradesh and elsewhere. Do not buy nylon or "Chinese" manjha — it can kill people and birds, and the National Green Tribunal (NGT) banned it in 2017. Use cotton thread.',
          'Keep children away from roof edges and power lines. Fly less in the early morning and evening, when birds are most active, and report an injured bird to a local bird rescue centre.',
        ],
      },
      {
        only: "2027-01-15", h: "Makar Sankranti 2027 punya kaal (New Delhi)",
        p: [
          "According to Drik Panchang, in 2027 the Sun enters Makar at 9:14 PM on 14 January. That is after sunset, so the punya kaal for the holy bath and charity is kept from the next morning, Friday 15 January.",
          "For New Delhi, the punya kaal runs from 7:15 AM to 5:46 PM and the maha punya kaal from 7:15 AM to 9:00 AM. Sunrise differs from city to city, so the times can move by a few minutes — check your local panchang.",
          "Some panchangs count a shorter punya kaal (till about noon), because they apply the 16-ghati rule from the moment of Sankranti. So it is best to finish the bath and charity early in the morning.",
        ],
      },
      {
        h: "Holy bath, charity and khichdi",
        p: [
          "On the morning of Sankranti people bathe in a river or at home and offer water to the Sun. Lakhs bathe at the Sangam in Prayagraj, at Haridwar and at Gangasagar in Bengal on this day.",
          "The usual gifts are sesame, jaggery, rice and dal (khichdi), blankets and warm clothes — things that help people in need through the winter.",
          "In Uttar Pradesh the day is also called \"Khichdi\": homes cook urad dal khichdi, and a big fair takes place at the Gorakhnath temple in Gorakhpur, where people offer khichdi. In Bihar people eat dahi-chura and tilkut.",
        ],
      },
    ],
    links: { h: 'More for Sankranti', items: [['/wishes/makar-sankranti/', 'Makar Sankranti wishes'], ['/games/patang/', '🪁 Kite flying game'], ['/festivals/lohri/', 'Lohri'], ['/festivals/pongal/', 'Pongal'], ['/wishes/happy-pongal/', '🍚 50+ Pongal wishes']] },
    faq: [
      { q: 'Is Makar Sankranti {Y} on 14 or 15 January?', a: 'On {WD}, {DATE} according to most panchangs. When the Sun enters Makar after sunset, the holy bath, charity and punya kaal are on the next morning; some state holiday lists may give another date.' },
      { q: 'Makar Sankranti used to be on 14 January — why is it on 15 January now?', a: 'The moment the Sun enters Makar moves slowly later — about one day every 70 years. So a festival that fell on 12–13 January in the 19th century and mostly on 14 January in the 20th now falls on 15 January in many years.' },
      { q: 'Is Chinese manjha banned?', a: 'Yes. The National Green Tribunal (NGT) banned nylon/synthetic manjha in 2017 because it injures people and birds. Use cotton thread instead.' },
      { only: "2027-01-15", q: "What is the Makar Sankranti 2027 punya kaal?", a: "According to Drik Panchang, for New Delhi on 15 January 2027 the punya kaal is 7:15 AM to 5:46 PM and the maha punya kaal is 7:15 AM to 9:00 AM. Other cities differ by a few minutes." },
    ],
  },
  hinglish: {
    title: 'Makar Sankranti {Y} Kab Hai — 14 ya 15 January? Sahi Date aur Wishes | NextGrade',
    desc: 'Makar Sankranti {Y} zyadatar panchang mein {WD}, {DM} ko hai. 14 ya 15 January kyun, til-gud, patang ki saavdhaani aur Makar Sankranti wishes.',
    sections: [
      {
        h: 'Makar Sankranti {Y}: 14 January ya 15 January?',
        p: [
          'Suraj ke Makar rashi mein aane ko Makar Sankranti kehte hain. Yeh suryast ke baad ho to snaan, daan aur punya kaal agle din subah maana jaata hai. {Y} mein zyadatar panchang Makar Sankranti {DATE}, {WD} ko batate hain; kuch calendar aur rajyon ki chhutti list mein alag tareekh ho sakti hai — pooja ka samay apne sheher ke panchang se dekh lein.',
          { only: '2027-01-15', t: '2027 mein suraj 14 January ki raat Makar rashi mein pravesh karega, isliye zyadatar panchang 15 January batate hain, jabki kai rajyon ki chhutti list mein 14 January hai.' },
          'Tareekh dheere-dheere aage khisak rahi hai: suraj ka Makar mein aana har saal kuch ghante der se hota hai aur leap year mein phir peeche aa jaata hai, par kul milakar lagbhag 70 saal mein ek din aage badh jaata hai. Swami Vivekananda ka janm 12 January 1863 ko Makar Sankranti ke din hua tha; beesvin sadi mein yeh zyadatar 14 January ko padi, aur ab kai saalon mein 15 January ko padti hai.',
        ],
      },
      {
        h: 'Patang udao, par dhyaan se',
        p: [
          'Sankranti par Gujarat, Rajasthan, Uttar Pradesh samet kai jagah patangbaazi hoti hai. Nylon ya "Chinese" manjha na lein — yeh insaanon aur pakshiyon ke liye jaanleva hai, aur National Green Tribunal (NGT) ne 2017 mein is par rok lagayi thi. Sooti dhaage ka manjha use karein.',
          'Bachchon ko chhat ki mundher aur bijli ke taaron se door rakhein. Subah-shaam, jab pakshi zyada udte hain, patang kam udaayein, aur koi ghayal pakshi dikhe to paas ke bird rescue centre ko batayein.',
        ],
      },
      {
        only: "2027-01-15", h: "Makar Sankranti 2027 ka punya kaal (New Delhi)",
        p: [
          "Drik Panchang ke hisaab se 2027 mein suraj 14 January ki raat 9:14 baje Makar rashi mein aayega. Yeh suryast ke baad hai, isliye snaan-daan ka punya kaal agle din, 15 January (Shukravaar) ki subah se maana gaya hai.",
          "New Delhi ke liye punya kaal subah 7:15 se shaam 5:46 tak aur maha punya kaal subah 7:15 se 9:00 tak hai. Doosre shehron mein suryoday alag hota hai, isliye kuch minute ka farak aa sakta hai — apne sheher ka samay local panchang se dekhein.",
          "Kuch panchang punya kaal chhota (dopahar tak) ginte hain, kyunki woh Sankranti ke pal se 16 ghadi ka niyam lagaate hain. Isliye snaan aur daan subah jaldi kar lena sabse achha hai.",
        ],
      },
      {
        h: "Snaan, daan aur khichdi",
        p: [
          "Sankranti ki subah nadi mein ya ghar par snaan karke Suraj ko jal chadhane ki parampara hai. Prayagraj ke Sangam, Haridwar aur Bengal ke Gangasagar mein is din laakhon log snaan karte hain.",
          "Daan mein aam taur par til, gud, chawal-daal (khichdi), kambal aur garam kapde diye jaate hain — yaani woh cheezein jo sardi mein zarooratmandon ke kaam aayein.",
          "Uttar Pradesh mein is din ko \"Khichdi\" bhi kehte hain: gharon mein urad daal ki khichdi banti hai, aur Gorakhpur ke Gorakhnath mandir mein khichdi chadhane ka bada mela lagta hai. Bihar mein dahi-chura aur tilkut khaane ka rivaaz hai.",
        ],
      },
    ],
    links: { h: 'Sankranti se jude pages', items: [['/wishes/makar-sankranti/', 'Makar Sankranti wishes'], ['/games/patang/', '🪁 Patang udao — game'], ['/festivals/lohri/', 'Lohri'], ['/festivals/pongal/', 'Pongal'], ['/wishes/happy-pongal/', '🍚 50+ Pongal wishes']] },
    faq: [
      { q: 'Makar Sankranti {Y} mein 14 ko hai ya 15 ko?', a: 'Zyadatar panchang ke hisaab se {DATE}, {WD} ko. Suraj Makar rashi mein suryast ke baad aaye to snaan-daan aur punya kaal agle din ki subah hota hai; kuch rajyon ki chhutti list mein alag tareekh ho sakti hai.' },
      { q: 'Pehle Makar Sankranti 14 January ko hoti thi, ab 15 ko kyun?', a: 'Suraj ke Makar rashi mein aane ka samay har saal thoda aage khisakta hai — lagbhag 70 saal mein ek din. Isliye jo tyohar 19vin sadi mein 12–13 January ko aur beesvin sadi mein zyadatar 14 January ko padta tha, woh ab kai saalon mein 15 January ko padta hai.' },
      { q: 'Kya Chinese manjha ban hai?', a: 'Haan. National Green Tribunal (NGT) ne 2017 mein nylon/synthetic manjhe par rok lagayi thi, kyunki isse log aur pakshi ghayal hote hain. Sooti dhaage ka manjha use karein.' },
      { only: "2027-01-15", q: "Makar Sankranti 2027 ka punya kaal kab hai?", a: "Drik Panchang ke hisaab se New Delhi mein 15 January 2027 ko punya kaal subah 7:15 se shaam 5:46 tak aur maha punya kaal subah 7:15 se 9:00 tak hai. Doosre shehron mein samay kuch minute alag hoga." },
    ],
  },
  bn: {
    title: 'মকর সংক্রান্তি {Y} কবে — 14 না 15 জানুয়ারি? সঠিক তারিখ ও শুভেচ্ছা | NextGrade',
    desc: 'মকর সংক্রান্তি {Y} বেশিরভাগ পঞ্জিকায় {WD}, {DM}। কেন 14 না 15 জানুয়ারি, তিল-গুড়, ঘুড়ির সাবধানতা আর শুভেচ্ছা।',
    sections: [
      {
        h: 'মকর সংক্রান্তি {Y}: 14 না 15 জানুয়ারি?',
        p: [
          'সূর্যের মকর রাশিতে প্রবেশকে মকর সংক্রান্তি বলে। সূর্যাস্তের পরে হলে স্নান, দান আর পুণ্যকাল পরের দিন সকালে ধরা হয়। {Y}-এ বেশিরভাগ পঞ্জিকা মকর সংক্রান্তি {DATE}, {WD} বলে; কিছু ক্যালেন্ডার আর রাজ্যের ছুটির তালিকায় অন্য তারিখ থাকতে পারে — পুজোর সময় নিজের শহরের পঞ্জিকায় দেখে নিন।',
          { only: '2027-01-15', t: '2027-এ সূর্য 14 জানুয়ারি রাতে মকর রাশিতে ঢুকবে, তাই বেশিরভাগ পঞ্জিকা 15 জানুয়ারি বলে, আর কয়েকটি রাজ্যের ছুটির তালিকায় 14 জানুয়ারি।' },
          'তারিখটা ধীরে ধীরে পিছিয়ে যাচ্ছে: সূর্যের মকরে ঢোকা প্রতি বছর কয়েক ঘণ্টা দেরিতে হয় আর লিপ ইয়ারে আবার এগিয়ে আসে, কিন্তু মোটের ওপর প্রায় 70 বছরে এক দিন পিছোয়। স্বামী বিবেকানন্দ জন্মেছিলেন মকর সংক্রান্তির দিন, 12 জানুয়ারি 1863; বিংশ শতাব্দীতে এটা বেশিরভাগ 14 জানুয়ারি পড়ত, আর এখন অনেক বছরে 15 জানুয়ারি পড়ে।',
        ],
      },
      {
        h: 'ঘুড়ি ওড়ান, তবে সাবধানে',
        p: [
          'সংক্রান্তিতে গুজরাট, রাজস্থান, উত্তরপ্রদেশ সহ অনেক জায়গায় ঘুড়ি ওড়ানো হয়। নাইলন বা "চাইনিজ" মাঞ্জা কিনবেন না — এটা মানুষ আর পাখির প্রাণঘাতী, আর জাতীয় পরিবেশ আদালত (NGT) 2017-এ এটা নিষিদ্ধ করেছে। সুতির সুতো ব্যবহার করুন।',
          'বাচ্চাদের ছাদের কিনারা আর বিদ্যুতের তার থেকে দূরে রাখুন। ভোরে আর সন্ধেয়, যখন পাখি বেশি ওড়ে, ঘুড়ি কম ওড়ান, আর আহত পাখি দেখলে কাছের পাখি উদ্ধার কেন্দ্রে জানান।',
        ],
      },
    ],
    links: { h: 'সংক্রান্তির আরও পাতা', items: [['/wishes/makar-sankranti/', 'মকর সংক্রান্তির শুভেচ্ছা'], ['/games/patang/', '🪁 ঘুড়ি ওড়াও — গেম'], ['/festivals/lohri/', 'লোহরি'], ['/festivals/pongal/', 'পোঙ্গল'], ['/wishes/happy-pongal/', '🍚 পোঙ্গলের ৫০+ শুভেচ্ছা']] },
    faq: [
      { q: 'মকর সংক্রান্তি {Y} কি 14 না 15 জানুয়ারি?', a: 'বেশিরভাগ পঞ্জিকা অনুযায়ী {DATE}, {WD}। সূর্য সূর্যাস্তের পরে মকর রাশিতে ঢুকলে স্নান-দান আর পুণ্যকাল পরের দিন সকালে; কয়েকটি রাজ্যের ছুটির তালিকায় অন্য তারিখ থাকতে পারে।' },
      { q: 'আগে মকর সংক্রান্তি 14 জানুয়ারি হত, এখন 15 কেন?', a: 'সূর্যের মকর রাশিতে ঢোকার সময় প্রতি বছর একটু পিছোয় — প্রায় 70 বছরে এক দিন। তাই যে উৎসব উনিশ শতকে 12–13 জানুয়ারি আর বিংশ শতাব্দীতে বেশিরভাগ 14 জানুয়ারি পড়ত, তা এখন অনেক বছরে 15 জানুয়ারি পড়ে।' },
      { q: 'চাইনিজ মাঞ্জা কি নিষিদ্ধ?', a: 'হ্যাঁ। জাতীয় পরিবেশ আদালত (NGT) 2017-এ নাইলন/সিন্থেটিক মাঞ্জা নিষিদ্ধ করেছে, কারণ এতে মানুষ আর পাখি আহত হয়। সুতির সুতো ব্যবহার করুন।' },
    ],
  },
};

// ---- Lohri: the evening before Maghi; date from festival-dates.mjs
FEST_SEO.lohri = {
  updated: '2026-12-31', updatedLang: { bn: '2026-12-01' }, // 31 Dec additions are hi/en/hinglish only
  hi: {
    title: 'लोहड़ी {Y} कब है? {DM} — पहली लोहड़ी, सुंदर मुंदरिये गीत और शुभकामनाएँ | NextGrade',
    desc: 'लोहड़ी {Y} {WD}, {DM} की शाम को है। पहली लोहड़ी कैसे मनाते हैं, "सुंदर मुंदरिये" गीत, आग में क्या डालते हैं, और लोहड़ी की शुभकामनाएँ।',
    sections: [
      {
        h: 'लोहड़ी {Y}: {DM}, {WD}',
        p: [
          'लोहड़ी हमेशा माघी (मकर संक्रांति) से पहले की शाम को मनाई जाती है, जिस दिन सूर्य मकर राशि में आने वाला होता है। {Y} में लोहड़ी {DATE}, {WD} की शाम को है।',
          'शाम ढलते ही आँगन या मोहल्ले में अलाव जलाया जाता है। लोग आग की परिक्रमा करते हैं और उसमें तिल, गुड़, रेवड़ी, मूँगफली और पॉपकॉर्न डालते हैं। फिर ढोल पर भांगड़ा-गिद्दा होता है, और रात के खाने में मक्की की रोटी और सरसों का साग बनता है।',
        ],
      },
      {
        h: 'पहली लोहड़ी',
        p: [
          'घर में नए बच्चे या नई बहू की पहली लोहड़ी बहुत धूम से मनाई जाती है। रिश्तेदार और पड़ोसी इकट्ठा होते हैं, बच्चे या नवविवाहित जोड़े को आशीर्वाद और तोहफ़े देते हैं, और सबको रेवड़ी-मूँगफली-गजक बाँटी जाती है।',
          'पहले यह ज़्यादातर बेटे के जन्म पर होता था; अब बहुत से परिवार बेटी की पहली लोहड़ी भी उतनी ही ख़ुशी से मनाते हैं — "धीयाँ दी लोहड़ी"।',
        ],
      },
      {
        h: 'सुंदर मुंदरिये — लोहड़ी का गीत',
        p: [
          'लोहड़ी से पहले के दिनों में बच्चे टोलियाँ बनाकर घर-घर जाते हैं, लोकगीत गाते हैं और "लोहड़ी" में गुड़, रेवड़ी, मूँगफली या पैसे माँगते हैं। सबसे मशहूर गीत दुल्ला भट्टी की याद में है:',
          '"सुंदर मुंदरिये — हो! तेरा कौन विचारा — हो! दुल्ला भट्टी वाला — हो! दुल्ले दी धी व्याही — हो! सेर शक्कर पाई — हो!"',
        ],
      },
      {
        h: "अलाव जलाते समय सावधानी",
        p: [
          "अलाव खुली जगह पर, बिजली के तारों, गाड़ियों और सूखी घास से दूर जलाएँ, और पास में पानी की बाल्टी या रेत रखें।",
          "बच्चों को आग से दो-तीन क़दम दूर रखें। ढीले दुपट्टे, शॉल और सिंथेटिक कपड़े आग जल्दी पकड़ते हैं — परिक्रमा करते समय इन्हें संभालकर रखें।",
          "आग में पटाख़े, प्लास्टिक या टायर न डालें; इनसे ज़हरीला धुआँ निकलता है। रात को सोने से पहले अलाव पानी डालकर पूरी तरह बुझा दें।",
        ],
      },
    ],
    links: { h: 'लोहड़ी से जुड़े पेज', items: [['/wishes/lohri/', 'लोहड़ी की शुभकामनाएँ'], ['/festivals/makar-sankranti/', 'मकर संक्रांति'], ['/festivals/pongal/', 'पोंगल']] },
    faq: [
      { q: 'पहली लोहड़ी कैसे मनाते हैं?', a: 'नए बच्चे या नई बहू की पहली लोहड़ी पर परिवार और पड़ोसी अलाव के पास इकट्ठा होते हैं, आशीर्वाद और तोहफ़े देते हैं, भांगड़ा-गिद्दा करते हैं और सबको रेवड़ी, मूँगफली और गजक बाँटते हैं।' },
      { q: 'लोहड़ी पर कौन सा गीत गाया जाता है?', a: 'सबसे मशहूर गीत "सुंदर मुंदरिये — हो! तेरा कौन विचारा — हो! दुल्ला भट्टी वाला — हो!" है, जो दुल्ला भट्टी की याद में गाया जाता है।' },
      { q: 'लोहड़ी और मकर संक्रांति में क्या फ़र्क है?', a: 'लोहड़ी माघी/मकर संक्रांति से पहले की शाम का अलाव वाला त्योहार है, ख़ासकर पंजाब, हरियाणा, हिमाचल और दिल्ली में। मकर संक्रांति उसके बाद स्नान, दान और तिल-गुड़ का त्योहार है।' },
      { q: "लोहड़ी का अलाव कब जलाते हैं?", a: "सूरज ढलने के बाद, शाम को। लोहड़ी का कोई तय मुहूर्त नहीं होता; परिवार और मोहल्ले के लोग इकट्ठा होकर शाम को अलाव जलाते हैं।" },
    ],
  },
  en: {
    title: 'Lohri {Y} Date: {DM} — First Lohri, Sundar Mundriye Song and Wishes | NextGrade',
    desc: 'Lohri {Y} is on the evening of {WD}, {DM}. The first Lohri, the "Sundar Mundriye" song, what goes into the fire, and Lohri wishes.',
    sections: [
      {
        h: 'Lohri {Y}: {WD}, {DM}',
        p: [
          'Lohri is always celebrated on the evening before Maghi (Makar Sankranti), as the Sun is about to enter Makar. In {Y} Lohri is on the evening of {WD}, {DATE}.',
          'As the sun sets, a bonfire is lit in the courtyard or the neighbourhood. People walk around it and offer til, gur, rewari, peanuts and popcorn to the fire. Then come bhangra and giddha to the dhol, and dinner is makki ki roti with sarson ka saag.',
        ],
      },
      {
        h: 'The first Lohri',
        p: [
          'A baby\'s or a new bride\'s first Lohri is celebrated in a big way. Relatives and neighbours gather, bless the baby or the newly married couple, give gifts, and rewari, peanuts and gajak are shared with everyone.',
          'It used to be mostly for the birth of a son; today many families celebrate a daughter\'s first Lohri with the same joy — "Dheeyan di Lohri".',
        ],
      },
      {
        h: 'Sundar Mundriye — the Lohri song',
        p: [
          'In the days before Lohri, groups of children go from house to house singing folk songs and asking for "Lohri" — gur, rewari, peanuts or money. The best-known song remembers Dulla Bhatti:',
          '"Sundar mundriye — ho! Tera kaun vichara — ho! Dulla Bhatti wala — ho! Dulle di dhee vyahi — ho! Ser shakkar payi — ho!"',
        ],
      },
      {
        h: "Bonfire safety",
        p: [
          "Light the bonfire in an open place, away from power lines, parked vehicles and dry grass, and keep a bucket of water or sand close by.",
          "Keep children two or three steps away from the fire. Loose dupattas, shawls and synthetic clothes catch fire quickly — hold them close while going round the fire.",
          "Do not throw crackers, plastic or tyres into the fire; they give off poisonous smoke. Before going to bed, put the fire out fully with water.",
        ],
      },
    ],
    links: { h: 'More for Lohri', items: [['/wishes/lohri/', 'Lohri wishes'], ['/festivals/makar-sankranti/', 'Makar Sankranti'], ['/festivals/pongal/', 'Pongal']] },
    faq: [
      { q: 'How is the first Lohri celebrated?', a: 'For a baby\'s or a new bride\'s first Lohri, family and neighbours gather round the bonfire, give blessings and gifts, dance bhangra and giddha, and share rewari, peanuts and gajak with everyone.' },
      { q: 'Which song is sung on Lohri?', a: 'The best-known is "Sundar mundriye — ho! Tera kaun vichara — ho! Dulla Bhatti wala — ho!", sung in memory of Dulla Bhatti.' },
      { q: 'What is the difference between Lohri and Makar Sankranti?', a: 'Lohri is the bonfire festival on the evening before Maghi/Makar Sankranti, mainly in Punjab, Haryana, Himachal and Delhi. Makar Sankranti follows it — a festival of holy baths, charity and til-gur.' },
      { q: "When is the Lohri bonfire lit?", a: "In the evening, after sunset. Lohri has no fixed muhurat; family and neighbours gather and light the bonfire in the evening." },
    ],
  },
  hinglish: {
    title: 'Lohri {Y} Kab Hai? {DM} — Pehli Lohri, Sundar Mundriye Geet aur Wishes | NextGrade',
    desc: 'Lohri {Y} {WD}, {DM} ki shaam ko hai. Pehli Lohri kaise manate hain, "Sundar Mundriye" geet, aag mein kya daalte hain, aur Lohri ki wishes.',
    sections: [
      {
        h: 'Lohri {Y}: {DM}, {WD}',
        p: [
          'Lohri hamesha Maghi (Makar Sankranti) se pehle ki shaam ko manaayi jaati hai, jab suraj Makar rashi mein aane wala hota hai. {Y} mein Lohri {DATE}, {WD} ki shaam ko hai.',
          'Shaam dhalte hi aangan ya mohalle mein alaav jalaya jaata hai. Log aag ki parikrama karte hain aur usmein til, gud, rewari, moongphali aur popcorn daalte hain. Phir dhol par bhangra-giddha hota hai, aur raat ke khaane mein makki ki roti aur sarson ka saag banta hai.',
        ],
      },
      {
        h: 'Pehli Lohri',
        p: [
          'Ghar mein naye bachche ya nayi bahu ki pehli Lohri bahut dhoom se manaayi jaati hai. Rishtedaar aur padosi ikattha hote hain, bachche ya naye jode ko aashirwaad aur tohfe dete hain, aur sabko rewari-moongphali-gajak baanti jaati hai.',
          'Pehle yeh zyadatar bete ke janm par hota tha; ab bahut se parivaar beti ki pehli Lohri bhi utni hi khushi se manate hain — "Dheeyan di Lohri".',
        ],
      },
      {
        h: 'Sundar Mundriye — Lohri ka geet',
        p: [
          'Lohri se pehle ke dinon mein bachche toliyan bana kar ghar-ghar jaate hain, lokgeet gaate hain aur "Lohri" mein gud, rewari, moongphali ya paise maangte hain. Sabse mashhoor geet Dulla Bhatti ki yaad mein hai:',
          '"Sundar mundriye — ho! Tera kaun vichara — ho! Dulla Bhatti wala — ho! Dulle di dhee vyahi — ho! Ser shakkar payi — ho!"',
        ],
      },
      {
        h: "Alaav jalaate samay saavdhani",
        p: [
          "Alaav khuli jagah par, bijli ke taaron, gaadiyon aur sookhi ghaas se door jalaayein, aur paas mein paani ki baalti ya ret rakhein.",
          "Bachchon ko aag se do-teen kadam door rakhein. Dheele dupatte, shawl aur synthetic kapde aag jaldi pakadte hain — parikrama karte samay inhein sambhaal kar rakhein.",
          "Aag mein patakhe, plastic ya tyre na daalein; inse zehreela dhuan nikalta hai. Raat ko sone se pehle alaav paani daal kar poori tarah bujha dein.",
        ],
      },
    ],
    links: { h: 'Lohri se jude pages', items: [['/wishes/lohri/', 'Lohri wishes'], ['/festivals/makar-sankranti/', 'Makar Sankranti'], ['/festivals/pongal/', 'Pongal']] },
    faq: [
      { q: 'Pehli Lohri kaise manate hain?', a: 'Naye bachche ya nayi bahu ki pehli Lohri par parivaar aur padosi alaav ke paas ikattha hote hain, aashirwaad aur tohfe dete hain, bhangra-giddha karte hain aur sabko rewari, moongphali aur gajak baant-te hain.' },
      { q: 'Lohri par kaun sa geet gaaya jaata hai?', a: 'Sabse mashhoor geet "Sundar mundriye — ho! Tera kaun vichara — ho! Dulla Bhatti wala — ho!" hai, jo Dulla Bhatti ki yaad mein gaaya jaata hai.' },
      { q: 'Lohri aur Makar Sankranti mein kya fark hai?', a: 'Lohri Maghi/Makar Sankranti se pehle ki shaam ka alaav wala tyohar hai, khaaskar Punjab, Haryana, Himachal aur Delhi mein. Makar Sankranti uske baad snaan, daan aur til-gud ka tyohar hai.' },
      { q: "Lohri ka alaav kab jalaate hain?", a: "Suraj dhalne ke baad, shaam ko. Lohri ka koi tay muhurat nahi hota; parivaar aur mohalle ke log ikattha hokar shaam ko alaav jalaate hain." },
    ],
  },
  bn: {
    title: 'লোহরি {Y} কবে? {DM} — প্রথম লোহরি, সুন্দর মুন্দরিয়ে গান ও শুভেচ্ছা | NextGrade',
    desc: 'লোহরি {Y} {WD}, {DM} সন্ধ্যায়। প্রথম লোহরি কীভাবে পালন হয়, "সুন্দর মুন্দরিয়ে" গান, আগুনে কী দেওয়া হয়, আর লোহরির শুভেচ্ছা।',
    sections: [
      {
        h: 'লোহরি {Y}: {DM}, {WD}',
        p: [
          'লোহরি সবসময় মাঘি (মকর সংক্রান্তি)-র আগের সন্ধ্যায় পালন হয়, যখন সূর্য মকর রাশিতে ঢোকার মুখে। {Y}-এ লোহরি {DATE}, {WD} সন্ধ্যায়।',
          'সন্ধ্যা নামতেই উঠোনে বা পাড়ায় আগুন জ্বালানো হয়। সবাই আগুনের চারপাশে ঘোরে আর তাতে তিল, গুড়, রেওড়ি, চিনেবাদাম আর পপকর্ন দেয়। তারপর ঢোলের তালে ভাংড়া-গিদ্দা, আর রাতের খাবারে মক্কি কি রোটি আর সরষো দা শাক।',
        ],
      },
      {
        h: 'প্রথম লোহরি',
        p: [
          'বাড়িতে নতুন শিশু বা নতুন বউয়ের প্রথম লোহরি খুব ধুমধাম করে পালন হয়। আত্মীয় আর প্রতিবেশীরা জড়ো হন, শিশু বা নবদম্পতিকে আশীর্বাদ আর উপহার দেন, আর সবাইকে রেওড়ি-চিনেবাদাম-গজক বিলোনো হয়।',
          'আগে এটা বেশিরভাগ ছেলের জন্মে হত; এখন অনেক পরিবার মেয়ের প্রথম লোহরিও একই আনন্দে পালন করে — "ধীয়াঁ দি লোহরি"।',
        ],
      },
      {
        h: 'সুন্দর মুন্দরিয়ে — লোহরির গান',
        p: [
          'লোহরির আগের দিনগুলোয় ছোটরা দল বেঁধে বাড়ি বাড়ি গিয়ে লোকগান গায় আর "লোহরি" হিসেবে গুড়, রেওড়ি, চিনেবাদাম বা টাকা চায়। সবচেয়ে বিখ্যাত গান দুল্লা ভাট্টির স্মরণে:',
          '"সুন্দর মুন্দরিয়ে — হো! তেরা কৌন বিচারা — হো! দুল্লা ভাট্টি ওয়ালা — হো! দুল্লে দি ধী ব্যাহী — হো! সের শক্কর পাই — হো!"',
        ],
      },
    ],
    links: { h: 'লোহরির আরও পাতা', items: [['/wishes/lohri/', 'লোহরির শুভেচ্ছা'], ['/festivals/makar-sankranti/', 'মকর সংক্রান্তি'], ['/festivals/pongal/', 'পোঙ্গল']] },
    faq: [
      { q: 'প্রথম লোহরি কীভাবে পালন করা হয়?', a: 'নতুন শিশু বা নতুন বউয়ের প্রথম লোহরিতে পরিবার আর প্রতিবেশীরা আগুনের পাশে জড়ো হন, আশীর্বাদ আর উপহার দেন, ভাংড়া-গিদ্দা নাচেন আর সবাইকে রেওড়ি, চিনেবাদাম আর গজক বিলোন।' },
      { q: 'লোহরিতে কোন গান গাওয়া হয়?', a: 'সবচেয়ে বিখ্যাত গান "সুন্দর মুন্দরিয়ে — হো! তেরা কৌন বিচারা — হো! দুল্লা ভাট্টি ওয়ালা — হো!", দুল্লা ভাট্টির স্মরণে।' },
      { q: 'লোহরি আর মকর সংক্রান্তির পার্থক্য কী?', a: 'লোহরি মাঘি/মকর সংক্রান্তির আগের সন্ধ্যার আগুন জ্বালানোর উৎসব, বিশেষ করে পাঞ্জাব, হরিয়ানা, হিমাচল আর দিল্লিতে। মকর সংক্রান্তি তার পরে স্নান, দান আর তিল-গুড়ের উৎসব।' },
    ],
  },
};

// ---- Republic Day: 26 January every year; the count and Beating Retreat day are worked out from the year
FEST_SEO['republic-day'] = {
  updated: '2026-12-31', updatedLang: { bn: '2026-12-01' }, // 31 Dec additions are hi/en/hinglish only
  vars: (y, code) => {
    const n = y - 1949; // first Republic Day: 26 January 1950
    return { ORD: { hi: `${n}वाँ`, en: enOrd(n), hinglish: `${n}va`, bn: `${n}তম` }[code], BRWD: weekday(code, `${y}-01-29`) };
  },
  hi: {
    title: 'गणतंत्र दिवस {Y}: {ORD} गणतंत्र दिवस कब है? परेड, भाषण और शुभकामनाएँ | NextGrade',
    desc: '26 जनवरी {Y}, {WD} को भारत का {ORD} गणतंत्र दिवस है। कर्तव्य पथ की परेड, 29 जनवरी को बीटिंग रिट्रीट, 26 जनवरी ही क्यों, और भाषण, निबंध, क्विज़।',
    sections: [
      {
        h: '{ORD} गणतंत्र दिवस — 26 जनवरी {Y}, {WD}',
        p: [
          'भारत का पहला गणतंत्र दिवस 26 जनवरी 1950 को मना था, जब संविधान लागू हुआ। इस हिसाब से 26 जनवरी {Y} को देश अपना {ORD} गणतंत्र दिवस मनाएगा।',
          'मुख्य समारोह नई दिल्ली के कर्तव्य पथ पर होता है: राष्ट्रपति तिरंगा फहराते हैं, 21 तोपों की सलामी होती है, और फिर सेना, नौसेना, वायुसेना की टुकड़ियाँ, राज्यों की झाँकियाँ और फ़्लाईपास्ट निकलते हैं। हर साल किसी दूसरे देश के राष्ट्राध्यक्ष या शासनाध्यक्ष मुख्य अतिथि होते हैं; {Y} के मुख्य अतिथि का नाम सरकार समारोह से पहले घोषित करती है।',
          'एक दिन पहले, 25 जनवरी की शाम राष्ट्रपति देश के नाम संदेश देते हैं और पद्म पुरस्कारों की घोषणा होती है। समारोह 29 जनवरी ({BRWD}) की शाम विजय चौक पर "बीटिंग रिट्रीट" से ख़त्म होते हैं, जहाँ तीनों सेनाओं के बैंड धुनें बजाते हैं।',
        ],
      },
      {
        h: '26 जनवरी ही क्यों?',
        p: [
          'संविधान सभा ने संविधान 26 नवंबर 1949 को अपनाया था (इसीलिए 26 नवंबर संविधान दिवस है), पर उसे लागू करने के लिए 26 जनवरी 1950 चुना गया। वजह: 26 जनवरी 1930 को कांग्रेस ने देश भर में "पूर्ण स्वराज" दिवस मनाया था, और उस दिन की याद बनाए रखने के लिए यही तारीख़ रखी गई।',
        ],
      },
      {
        only: "2027-01-26", h: "परेड और बीटिंग रिट्रीट के टिकट कैसे मिलेंगे?",
        p: [
          "पिछले सालों में गणतंत्र दिवस परेड और बीटिंग रिट्रीट के टिकट रक्षा मंत्रालय के \"आमंत्रण\" पोर्टल (aamantran.mod.gov.in) और ऐप से, और दिल्ली के कुछ काउंटरों से बिके हैं।",
          "2026 में टिकट 5 से 14 जनवरी तक ₹20 और ₹100 की दो श्रेणियों में बिके थे, और हर दिन का कोटा ख़त्म होते ही बिक्री बंद हो जाती थी। 2027 की तारीख़ें और दाम 31 दिसंबर 2026 तक घोषित नहीं हुए हैं — घोषणा होने पर आमंत्रण पोर्टल पर ही देखें, और किसी दूसरी वेबसाइट या एजेंट से टिकट न ख़रीदें।",
        ],
      },
    ],
    links: { h: 'स्कूल और घर के लिए', items: [['/wishes/happy-republic-day/', '🇮🇳 गणतंत्र दिवस की 60+ शुभकामनाएँ हिंदी और English में'], ['/speech/republic-day/', '🎤 गणतंत्र दिवस पर भाषण'], ['/nibandh/gantantra-diwas/', '📝 गणतंत्र दिवस पर निबंध'], ['/26-january-quiz/', '❓ 26 जनवरी क्विज़'], ['/26-january-slogan/', '📣 26 जनवरी के नारे'], ['/tiranga-niyam/', '🇮🇳 तिरंगा फहराने के नियम'], ['/games/parade-ki-taal/', '🥁 परेड की ताल — गेम']] },
    faq: [
      { q: '{Y} में कौन सा गणतंत्र दिवस है?', a: '{ORD}। पहला गणतंत्र दिवस 26 जनवरी 1950 को मना था, इसलिए 26 जनवरी {Y} ({WD}) को {ORD} गणतंत्र दिवस है।' },
      { q: 'बीटिंग रिट्रीट {Y} कब है?', a: '29 जनवरी {Y}, {BRWD} की शाम, नई दिल्ली के विजय चौक पर। इसी के साथ गणतंत्र दिवस के समारोह ख़त्म होते हैं।' },
      { q: 'गणतंत्र दिवस परेड कहाँ होती है?', a: 'नई दिल्ली में कर्तव्य पथ (पहले राजपथ) पर, जो राष्ट्रपति भवन के पास विजय चौक से इंडिया गेट की ओर जाता है।' },
      { q: 'संविधान 26 नवंबर को बना, तो गणतंत्र दिवस 26 जनवरी को क्यों?', a: 'संविधान 26 नवंबर 1949 को अपनाया गया, पर 26 जनवरी 1950 को लागू किया गया, ताकि 26 जनवरी 1930 के "पूर्ण स्वराज" दिवस की याद बनी रहे।' },
      { only: "2027-01-26", q: "गणतंत्र दिवस परेड 2027 के टिकट कहाँ मिलेंगे?", a: "रक्षा मंत्रालय के आमंत्रण पोर्टल (aamantran.mod.gov.in) और ऐप पर। 2027 की बिक्री की तारीख़ें अभी घोषित नहीं हुई हैं; 2026 में टिकट 5–14 जनवरी तक ₹20 और ₹100 में बिके थे।" },
    ],
  },
  en: {
    title: 'Republic Day {Y}: {ORD} Republic Day Date, Parade and Wishes | NextGrade',
    desc: 'India\'s {ORD} Republic Day is on {WD}, 26 January {Y}. Kartavya Path parade, Beating Retreat on 29 January, why 26 January, plus speech, essay and quiz.',
    sections: [
      {
        h: '{ORD} Republic Day — {WD}, 26 January {Y}',
        p: [
          'India\'s first Republic Day was 26 January 1950, the day the Constitution came into force. So on 26 January {Y} the country celebrates its {ORD} Republic Day.',
          'The main ceremony is on Kartavya Path in New Delhi: the President unfurls the tricolour, a 21-gun salute is fired, and then come contingents of the Army, Navy and Air Force, state tableaux and the flypast. Each year a foreign head of state or government is the chief guest; the government announces the {Y} chief guest before the ceremony.',
          'On the evening before, 25 January, the President addresses the nation and the Padma awards are announced. The celebrations close on the evening of {BRWD}, 29 January with the "Beating Retreat" at Vijay Chowk, where the bands of the three services play.',
        ],
      },
      {
        h: 'Why 26 January?',
        p: [
          'The Constituent Assembly adopted the Constitution on 26 November 1949 (which is why 26 November is Constitution Day), but 26 January 1950 was chosen for it to come into force. The reason: on 26 January 1930 the Congress had marked "Purna Swaraj" (complete independence) day across the country, and the date was kept to honour it.',
        ],
      },
      {
        only: "2027-01-26", h: "How to get parade and Beating Retreat tickets",
        p: [
          "In past years, tickets for the Republic Day parade and Beating Retreat were sold on the Ministry of Defence \"Aamantran\" portal (aamantran.mod.gov.in) and app, and at a few counters in Delhi.",
          "In 2026 tickets were sold from 5 to 14 January in two classes, ₹20 and ₹100, and each day's sale stopped when the quota ran out. The 2027 dates and prices had not been announced as of 31 December 2026 — check the Aamantran portal once they are, and do not buy from other websites or agents.",
        ],
      },
    ],
    links: { h: 'For school and home', items: [['/wishes/happy-republic-day/', '🇮🇳 60+ Republic Day wishes in Hindi and English'], ['/speech/republic-day/', '🎤 Republic Day speech'], ['/nibandh/gantantra-diwas/', '📝 Republic Day essay'], ['/26-january-quiz/', '❓ 26 January quiz'], ['/26-january-slogan/', '📣 26 January slogans'], ['/tiranga-niyam/', '🇮🇳 Flag code rules'], ['/games/parade-ki-taal/', '🥁 Parade ki Taal — game']] },
    faq: [
      { q: 'Which Republic Day is it in {Y}?', a: 'The {ORD}. The first Republic Day was 26 January 1950, so 26 January {Y} ({WD}) is the {ORD} Republic Day.' },
      { q: 'When is Beating Retreat {Y}?', a: 'On the evening of {BRWD}, 29 January {Y}, at Vijay Chowk in New Delhi. It closes the Republic Day celebrations.' },
      { q: 'Where is the Republic Day parade held?', a: 'On Kartavya Path (formerly Rajpath) in New Delhi, which runs from Vijay Chowk near Rashtrapati Bhavan towards India Gate.' },
      { q: 'The Constitution was adopted on 26 November — so why is Republic Day on 26 January?', a: 'The Constitution was adopted on 26 November 1949 but brought into force on 26 January 1950, to honour the "Purna Swaraj" day of 26 January 1930.' },
      { only: "2027-01-26", q: "Where can I get Republic Day parade 2027 tickets?", a: "On the Ministry of Defence Aamantran portal (aamantran.mod.gov.in) and app. The 2027 sale dates are not announced yet; in 2026 tickets were sold from 5 to 14 January at ₹20 and ₹100." },
    ],
  },
  hinglish: {
    title: 'Republic Day {Y}: {ORD} Gantantra Diwas Kab Hai? Parade, Speech aur Wishes | NextGrade',
    desc: '26 January {Y}, {WD} ko {ORD} Gantantra Diwas hai. Kartavya Path parade, 29 January ko Beating Retreat, 26 January hi kyun, aur speech, nibandh, quiz.',
    sections: [
      {
        h: '{ORD} Gantantra Diwas — 26 January {Y}, {WD}',
        p: [
          'Bharat ka pehla Gantantra Diwas 26 January 1950 ko mana tha, jab Samvidhan laagu hua. Is hisaab se 26 January {Y} ko desh apna {ORD} Gantantra Diwas manayega.',
          'Mukhya samaroh New Delhi ke Kartavya Path par hota hai: Rashtrapati tiranga fehraate hain, 21 topon ki salaami hoti hai, aur phir Army, Navy, Air Force ki tukdiyan, rajyon ki jhaankiyan aur flypast nikalte hain. Har saal kisi doosre desh ke rashtradhyaksh ya shasanadhyaksh mukhya atithi hote hain; {Y} ke mukhya atithi ka naam sarkaar samaroh se pehle ghoshit karti hai.',
          'Ek din pehle, 25 January ki shaam Rashtrapati desh ke naam sandesh dete hain aur Padma puraskaron ki ghoshna hoti hai. Samaroh 29 January ({BRWD}) ki shaam Vijay Chowk par "Beating Retreat" se khatam hote hain, jahan teenon senaon ke band dhunein bajaate hain.',
        ],
      },
      {
        h: '26 January hi kyun?',
        p: [
          'Samvidhan Sabha ne Samvidhan 26 November 1949 ko apnaya tha (isiliye 26 November Samvidhan Diwas hai), par use laagu karne ke liye 26 January 1950 chuna gaya. Wajah: 26 January 1930 ko Congress ne desh bhar mein "Poorna Swaraj" diwas manaya tha, aur us din ki yaad banaye rakhne ke liye yahi tareekh rakhi gayi.',
        ],
      },
      {
        only: "2027-01-26", h: "Parade aur Beating Retreat ke ticket kaise milenge?",
        p: [
          "Pichhle saalon mein Republic Day parade aur Beating Retreat ke ticket Raksha Mantralaya ke \"Aamantran\" portal (aamantran.mod.gov.in) aur app se, aur Delhi ke kuch counters se bike hain.",
          "2026 mein ticket 5 se 14 January tak ₹20 aur ₹100 ki do category mein bike the, aur har din ka quota khatam hote hi bikri band ho jaati thi. 2027 ki tareekhein aur daam 31 December 2026 tak ghoshit nahi hue hain — ghoshna hone par Aamantran portal par hi dekhein, aur kisi doosri website ya agent se ticket na khareedein.",
        ],
      },
    ],
    links: { h: 'School aur ghar ke liye', items: [['/wishes/happy-republic-day/', '🇮🇳 60+ Republic Day wishes Hindi aur English mein'], ['/speech/republic-day/', '🎤 Republic Day speech'], ['/nibandh/gantantra-diwas/', '📝 Gantantra Diwas nibandh'], ['=/26-january-quiz/', '❓ 26 January quiz (Hindi)'], ['=/26-january-slogan/', '📣 26 January slogans (Hindi)'], ['=/tiranga-niyam/', '🇮🇳 Tiranga fehraane ke niyam (Hindi)'], ['/games/parade-ki-taal/', '🥁 Parade ki Taal — game']] },
    faq: [
      { q: '{Y} mein kaun sa Gantantra Diwas hai?', a: '{ORD}. Pehla Gantantra Diwas 26 January 1950 ko mana tha, isliye 26 January {Y} ({WD}) ko {ORD} Gantantra Diwas hai.' },
      { q: 'Beating Retreat {Y} kab hai?', a: '29 January {Y}, {BRWD} ki shaam, New Delhi ke Vijay Chowk par. Isi ke saath Gantantra Diwas ke samaroh khatam hote hain.' },
      { q: 'Republic Day parade kahan hoti hai?', a: 'New Delhi mein Kartavya Path (pehle Rajpath) par, jo Rashtrapati Bhavan ke paas Vijay Chowk se India Gate ki taraf jaata hai.' },
      { q: 'Samvidhan 26 November ko bana, to Gantantra Diwas 26 January ko kyun?', a: 'Samvidhan 26 November 1949 ko apnaya gaya, par 26 January 1950 ko laagu kiya gaya, taaki 26 January 1930 ke "Poorna Swaraj" diwas ki yaad bani rahe.' },
      { only: "2027-01-26", q: "Republic Day parade 2027 ke ticket kahan milenge?", a: "Raksha Mantralaya ke Aamantran portal (aamantran.mod.gov.in) aur app par. 2027 ki bikri ki tareekhein abhi ghoshit nahi hui hain; 2026 mein ticket 5–14 January tak ₹20 aur ₹100 mein bike the." },
    ],
  },
  bn: {
    title: 'প্রজাতন্ত্র দিবস {Y}: {ORD} প্রজাতন্ত্র দিবস কবে? প্যারেড, বক্তৃতা ও শুভেচ্ছা | NextGrade',
    desc: '26 জানুয়ারি {Y}, {WD} ভারতের {ORD} প্রজাতন্ত্র দিবস। কর্তব্য পথের প্যারেড, 29 জানুয়ারি বিটিং রিট্রিট, কেন 26 জানুয়ারি, আর বক্তৃতা, রচনা, কুইজ।',
    sections: [
      {
        h: '{ORD} প্রজাতন্ত্র দিবস — 26 জানুয়ারি {Y}, {WD}',
        p: [
          'ভারতের প্রথম প্রজাতন্ত্র দিবস ছিল 26 জানুয়ারি 1950, যেদিন সংবিধান চালু হয়। সেই হিসেবে 26 জানুয়ারি {Y} দেশ তার {ORD} প্রজাতন্ত্র দিবস পালন করবে।',
          'মূল অনুষ্ঠান হয় নয়াদিল্লির কর্তব্য পথে: রাষ্ট্রপতি তেরঙ্গা ওড়ান, 21 তোপধ্বনি হয়, তারপর স্থলসেনা, নৌসেনা, বায়ুসেনার দল, রাজ্যের ট্যাবলো আর ফ্লাইপাস্ট। প্রতি বছর অন্য কোনো দেশের রাষ্ট্রপ্রধান বা সরকারপ্রধান মুখ্য অতিথি হন; {Y}-এর মুখ্য অতিথির নাম সরকার অনুষ্ঠানের আগে ঘোষণা করে।',
          'আগের দিন, 25 জানুয়ারি সন্ধ্যায় রাষ্ট্রপতি জাতির উদ্দেশে ভাষণ দেন আর পদ্ম পুরস্কার ঘোষণা হয়। উৎসব শেষ হয় 29 জানুয়ারি ({BRWD}) সন্ধ্যায় বিজয় চকে "বিটিং রিট্রিট" দিয়ে, যেখানে তিন বাহিনীর ব্যান্ড বাজে।',
        ],
      },
      {
        h: 'কেন 26 জানুয়ারি?',
        p: [
          'গণপরিষদ সংবিধান গ্রহণ করে 26 নভেম্বর 1949 (তাই 26 নভেম্বর সংবিধান দিবস), কিন্তু তা চালু করার জন্য 26 জানুয়ারি 1950 বেছে নেওয়া হয়। কারণ: 26 জানুয়ারি 1930 কংগ্রেস সারা দেশে "পূর্ণ স্বরাজ" দিবস পালন করেছিল, সেই দিনের স্মৃতি রাখতে এই তারিখ রাখা হয়।',
        ],
      },
    ],
    links: { h: 'স্কুল আর বাড়ির জন্য', items: [['/wishes/happy-republic-day/', '🇮🇳 প্রজাতন্ত্র দিবসের ৬০+ শুভেচ্ছা'], ['/speech/republic-day/', '🎤 প্রজাতন্ত্র দিবসের বক্তৃতা'], ['/nibandh/gantantra-diwas/', '📝 প্রজাতন্ত্র দিবসের রচনা'], ['/26-january-quiz/', '❓ 26 জানুয়ারি কুইজ'], ['/26-january-slogan/', '📣 26 জানুয়ারির স্লোগান'], ['/tiranga-niyam/', '🇮🇳 পতাকা ওড়ানোর নিয়ম'], ['/games/parade-ki-taal/', '🥁 প্যারেড কি তাল — গেম']] },
    faq: [
      { q: '{Y}-এ কততম প্রজাতন্ত্র দিবস?', a: '{ORD}। প্রথম প্রজাতন্ত্র দিবস ছিল 26 জানুয়ারি 1950, তাই 26 জানুয়ারি {Y} ({WD}) {ORD} প্রজাতন্ত্র দিবস।' },
      { q: 'বিটিং রিট্রিট {Y} কবে?', a: '29 জানুয়ারি {Y}, {BRWD} সন্ধ্যায়, নয়াদিল্লির বিজয় চকে। এর সঙ্গেই প্রজাতন্ত্র দিবসের উৎসব শেষ হয়।' },
      { q: 'প্রজাতন্ত্র দিবসের প্যারেড কোথায় হয়?', a: 'নয়াদিল্লির কর্তব্য পথে (আগে রাজপথ), যা রাষ্ট্রপতি ভবনের কাছে বিজয় চক থেকে ইন্ডিয়া গেটের দিকে যায়।' },
      { q: 'সংবিধান 26 নভেম্বর গৃহীত হলে প্রজাতন্ত্র দিবস 26 জানুয়ারি কেন?', a: 'সংবিধান 26 নভেম্বর 1949 গৃহীত হয়, কিন্তু 26 জানুয়ারি 1950 চালু করা হয়, যাতে 26 জানুয়ারি 1930-এর "পূর্ণ স্বরাজ" দিবসের স্মৃতি থাকে।' },
    ],
  },
};

// ---- Christmas: 25 December every year (GSC 2 Dec 2026: hi 906 impr pos 8.3 0 clicks, bn 494 pos 8.0, en 294 pos 23;
// "christmas kab hai 2026", "christmas tree kab hai?"). Advent starts on the 4th Sunday before Christmas.
FEST_SEO.christmas = {
  updated: '2026-12-17',
  vars: (y, code) => {
    const eve = `${y}-12-24`;
    const d = new Date(Date.UTC(y, 11, 24)); d.setUTCDate(d.getUTCDate() - d.getUTCDay() - 21);
    const adv = d.toISOString().slice(0, 10);
    return { EVE: dm(code, eve), EWD: weekday(code, eve), ADV: dm(code, adv) };
  },
  hi: {
    title: 'क्रिसमस {Y} कब है? {WD}, 25 दिसंबर — इतिहास, क्रिसमस ट्री और शुभकामनाएँ | NextGrade',
    desc: 'क्रिसमस {Y} {WD}, 25 दिसंबर को है; क्रिसमस ईव {EWD}, 24 दिसंबर की रात। 25 दिसंबर ही क्यों, क्रिसमस ट्री कब सजाएँ, सांता क्लॉज़ की कहानी, भारत में क्रिसमस और 120+ शुभकामनाएँ।',
    top: ["/wishes/merry-christmas/", "💬 क्रिसमस की 110+ शुभकामनाएँ — कॉपी करें या WhatsApp पर भेजें"],
    sections: [
      {
        h: 'क्रिसमस {Y}: तारीख़, दिन और छुट्टी',
        p: [
          'क्रिसमस {Y} {WD}, 25 दिसंबर को है। क्रिसमस ईव {EVE} {EWD} को है — उस रात चर्चों में कैरोल गाए जाते हैं और आधी रात को मिडनाइट मास (विशेष प्रार्थना) होती है।',
          '25 दिसंबर भारत में राजपत्रित (गज़टेड) छुट्टी है: सरकारी दफ़्तर, बैंक और ज़्यादातर स्कूल बंद रहते हैं। बहुत से स्कूलों की सर्दियों की छुट्टियाँ भी इसी के आसपास शुरू होती हैं। रूस, सर्बिया, इथियोपिया और मिस्र के कॉप्टिक जैसे कुछ ऑर्थोडॉक्स चर्च पुराने जूलियन कैलेंडर के हिसाब से 7 जनवरी को क्रिसमस मनाते हैं।',
        ],
      },
      {
        h: 'क्रिसमस ट्री कब सजाते हैं?',
        p: [
          'कोई एक तय दिन नहीं है। बहुत से परिवार एडवेंट के पहले रविवार से ट्री सजाते हैं — यह क्रिसमस से चार रविवार पहले होता है ({Y} में {ADV})। भारत में ज़्यादातर घर और चर्च दिसंबर के पहले-दूसरे हफ़्ते में ट्री और तारा लगा लेते हैं। परंपरा के हिसाब से सजावट 6 जनवरी (एपिफ़नी) तक रहती है, यानी "क्रिसमस के बारह दिन" पूरे होने तक।',
          'सदाबहार पेड़ सर्दियों में भी हरा रहता है, इसलिए उसे जीवन और उम्मीद का निशान माना गया। ट्री के ऊपर लगा तारा बेथलहम के उस तारे की याद है, जिसने ज्ञानी लोगों को नन्हे यीशु तक का रास्ता दिखाया था। सजे हुए ट्री की परंपरा 16वीं सदी के जर्मनी से शुरू हुई और 1840 के दशक में इंग्लैंड की रानी विक्टोरिया और प्रिंस अल्बर्ट के समय पूरी दुनिया में फैल गई।',
        ],
      },
      {
        h: 'सांता क्लॉज़ कौन हैं?',
        p: [
          'सांता क्लॉज़ की कहानी संत निकोलस से आई है, जो चौथी सदी में मायरा (आज के तुर्की में) के बिशप थे और ग़रीबों और बच्चों को चुपके से तोहफ़े देने के लिए जाने जाते थे। डच लोग उन्हें "सिंटरक्लास" कहते थे, और यही नाम अमेरिका पहुँचकर "सांता क्लॉज़" बन गया। लाल कपड़े, सफ़ेद दाढ़ी और रेनडियर वाली गाड़ी 19वीं सदी की कविताओं और तस्वीरों से मशहूर हुई।',
        ],
      },
      {
        h: 'भारत में क्रिसमस',
        p: [
          'भारत में करीब 2.3% लोग ईसाई हैं (जनगणना 2011), पर क्रिसमस सब मिलकर मनाते हैं। गोवा के चर्चों में मिडनाइट मास और रोशनी, केरल में घरों के बाहर कागज़ के तारे और प्लम केक, कोलकाता की पार्क स्ट्रीट की जगमगाहट, मुंबई के बांद्रा की सजावट और नागालैंड, मिज़ोरम और मेघालय में पूरे शहर का उत्सव — हर जगह इसका अपना रंग है।',
        ],
      },
      {
        h: "भारत में क्रिसमस कहाँ देखें — शहर-शहर",
        p: ["भारत में हर जगह क्रिसमस का अपना रंग है। कहीं आधी रात की प्रार्थना, कहीं काग़ज़ के तारे, कहीं पूरी सड़क रोशनी से सजी।"],
        list: ["गोवा: पुराने गोवा के बेसिलिका ऑफ़ बॉम जीसस और से कैथेड्रल जैसे पुराने चर्चों में आधी रात की प्रार्थना (मिडनाइट मास); गाँवों में तारे वाली लालटेन और यीशु के जन्म की झाँकी (क्रिब) की प्रतियोगिताएँ।", "केरल: घर के बाहर काग़ज़ या बाँस का बड़ा तारा, रात में घर-घर जाकर कैरल गाने वाली टोलियाँ, और प्लम केक। कोच्चि का फ़ोर्ट कोच्चि इलाक़ा दिसंबर भर सजा रहता है।", "कोलकाता: पार्क स्ट्रीट की रोशनी और मेला, सेंट पॉल्स कैथेड्रल में आधी रात की प्रार्थना, और बो बैरक्स में एंग्लो-इंडियन परिवारों का जश्न।", "मेघालय, नागालैंड और मिज़ोरम: यहाँ ज़्यादातर लोग ईसाई हैं, इसलिए पूरे शहर रोशनी से जगमगाते हैं; शिलांग की गलियाँ, चर्च के गायक दल और सबका साथ बैठकर खाना इस त्योहार की पहचान है।", "मुंबई: बांद्रा का माउंट मेरी इलाक़ा और हिल रोड की सजावट।", "दिल्ली और चेन्नई: दिल्ली के सेक्रेड हार्ट कैथेड्रल और चेन्नई के सांथोम बेसिलिका में आधी रात की प्रार्थना में भारी भीड़ होती है।"],
      },
      {
        h: "प्लम केक — भारत के क्रिसमस की ख़ुशबू",
        p: ["भारत में क्रिसमस का मतलब ही प्लम केक है। इसमें किशमिश, खजूर, संतरे के छिलके और मेवे कई हफ़्ते पहले भिगो दिए जाते हैं (कई घरों में फलों के रस में), फिर मसालों के साथ गाढ़ा, गहरे रंग का केक बनता है। कई होटल नवंबर में \"केक मिक्सिंग\" का जश्न भी करते हैं, जिसमें सब मिलकर मेवे मिलाते हैं।", "नाम में \"प्लम\" होने पर भी इसमें आलूबुख़ारा ज़रूरी नहीं। पुरानी अंग्रेज़ी में सूखे फल और किशमिश को ही \"प्लम\" कहा जाता था। यह केक इंग्लैंड के \"प्लम पुडिंग\" से आया और केरल, गोवा और कोलकाता की बेकरियों ने इसे भारत का अपना बना दिया।"],
        list: [],
      },
      {
        h: "बच्चों के लिए सांता की कहानी: मोज़े क्यों टाँगते हैं?",
        p: ["बहुत पुरानी बात है। मायरा नाम के शहर में निकोलस नाम के एक दयालु पादरी रहते थे। उन्हें पता चला कि एक ग़रीब आदमी की तीन बेटियाँ हैं और घर में खाने तक के पैसे नहीं। निकोलस मदद करना चाहते थे, पर चाहते थे कि किसी को पता न चले।", "कहानी कहती है कि एक रात वे चुपके से उस घर के पास गए और सोने के सिक्कों की थैली अंदर डाल दी। थैली आग के पास सूखने के लिए टँगे मोज़े में जा गिरी। सुबह बेटियों ने मोज़े में सिक्के देखे तो ख़ुशी से उछल पड़ीं। तभी से बच्चे क्रिसमस की रात मोज़ा टाँगते हैं, इस उम्मीद में कि सुबह उसमें कोई तोहफ़ा होगा।", "इस कहानी की असली सीख यही है: सबसे अच्छा तोहफ़ा वह है जो बिना नाम चाहे, किसी की ज़रूरत देखकर दिया जाए।"],
        list: [],
      },
      {
        h: "क्रिसमस पर गाए जाने वाले मशहूर कैरल",
        p: ["कैरल ख़ुशी के गीत हैं जो क्रिसमस की रात और उससे पहले के दिनों में गाए जाते हैं। भारत में चर्च इन्हें हिंदी, मलयालम, कोंकणी, खासी, मिज़ो और कई भाषाओं में भी गाते हैं।"],
        list: ["साइलेंट नाइट: जर्मन भाषा में लिखा गया, पहली बार 1818 में ऑस्ट्रिया के ओबर्नडॉर्फ़ गाँव के चर्च में गिटार के साथ गाया गया।", "जिंगल बेल्स: अमेरिका में जेम्स लॉर्ड पियरपॉन्ट ने लिखा (1857 में छपा)। यह बर्फ़ में घोड़ा-गाड़ी की सवारी का गीत है और इसमें क्रिसमस शब्द आता ही नहीं।", "जॉय टू द वर्ल्ड: इसके शब्द आइज़क वॉट्स ने 1719 में लिखे थे।", "वी विश यू अ मेरी क्रिसमस: इंग्लैंड का पुराना लोकगीत, जिसमें गाने वाले \"फ़िगी पुडिंग\" माँगते हैं।", "ओ कम, ऑल ये फ़ेथफ़ुल: लैटिन भजन \"आदेस्ते फ़िदेलेस\", 18वीं सदी का।"],
      },
    ],
    links: { h: 'क्रिसमस से जुड़े पेज', items: [['/wishes/merry-christmas/', '🎄 मेरी क्रिसमस — 120+ शुभकामनाएँ हिंदी और English में'], ['/celebrate/christmas/', '✨ नाम वाली एनिमेटेड क्रिसमस विश'], ['/naam-wali-image/christmas/', '🖼️ नाम वाली क्रिसमस इमेज'], ['/nibandh/christmas/', '📝 क्रिसमस पर निबंध'], ['/speech/christmas/', '🎤 क्रिसमस पर भाषण'], ['/games/christmas/', '🎮 क्रिसमस गेम']] },
    faq: [
      { q: 'क्रिसमस {Y} किस दिन है?', a: '{WD}, 25 दिसंबर {Y} को। क्रिसमस ईव {EWD}, 24 दिसंबर की रात है।' },
      { q: 'क्रिसमस 25 दिसंबर को ही क्यों मनाया जाता है?', a: 'बाइबल में यीशु के जन्म की तारीख़ नहीं लिखी है। चौथी सदी में रोम के चर्च ने 25 दिसंबर को उनका जन्मदिन मनाना शुरू किया — रोम में 336 ईस्वी का रिकॉर्ड सबसे पुराना माना जाता है। तब से ज़्यादातर दुनिया इसी दिन क्रिसमस मनाती है।' },
      { q: 'क्रिसमस को "बड़ा दिन" क्यों कहते हैं?', a: 'हिंदी और बांग्ला में क्रिसमस को "बड़ा दिन" कहा जाता है, यानी बड़ा (महान) दिन। कई लोग यह भी बताते हैं कि 21-22 दिसंबर के बाद दिन बड़े होने लगते हैं, इसलिए यह नाम जुड़ा।' },
      { q: 'क्या 25 दिसंबर को बैंक बंद रहते हैं?', a: 'हाँ। क्रिसमस पूरे भारत में राजपत्रित छुट्टी है, इसलिए बैंक, सरकारी दफ़्तर और ज़्यादातर स्कूल बंद रहते हैं।' },
      { q: '"मेरी क्रिसमस" का मतलब क्या है?', a: '"मेरी" (Merry) का मतलब है ख़ुश या आनंद भरा, और "क्रिसमस" (Christ + Mass) का मतलब है ईसा मसीह की प्रार्थना-सभा। यानी "आपका क्रिसमस ख़ुशियों भरा हो"।' },
    ],
  },
  en: {
    title: 'Christmas {Y}: {WD}, 25 December — Why 25 Dec, Christmas Tree, Santa | NextGrade',
    desc: 'Christmas {Y} is on {WD}, 25 December, and Christmas Eve on {EWD}, 24 December. Why 25 December, when to put up the tree, who Santa Claus was, Christmas in India and 120+ wishes.',
    top: ["/wishes/merry-christmas/", "💬 110+ Christmas wishes — copy or send on WhatsApp"],
    sections: [
      {
        h: 'Christmas {Y}: date, day and holiday',
        p: [
          'Christmas {Y} is on {WD}, 25 December. Christmas Eve is {EWD}, {EVE} — carols are sung that night and churches hold midnight mass.',
          '25 December is a gazetted holiday in India: government offices, banks and most schools are closed, and many schools start their winter break around it. Some Orthodox churches — in Russia, Serbia, Ethiopia and the Coptic church in Egypt — follow the old Julian calendar and celebrate on 7 January.',
        ],
      },
      {
        h: 'When do you put up the Christmas tree?',
        p: [
          'There is no single rule. Many families put it up on the first Sunday of Advent, four Sundays before Christmas ({ADV} in {Y}); in India most homes and churches set up the tree and the star in the first two weeks of December. Traditionally the decorations stay until 6 January (Epiphany), the end of the Twelve Days of Christmas.',
          'An evergreen stays green through winter, so it became a sign of life and hope; the star on top recalls the Star of Bethlehem that led the wise men to the baby Jesus. Decorated trees began in 16th-century Germany and spread around the world after Queen Victoria and Prince Albert made them popular in England in the 1840s.',
        ],
      },
      {
        h: 'Who is Santa Claus?',
        p: [
          'Santa Claus comes from Saint Nicholas, a 4th-century bishop of Myra (in today’s Turkey) known for giving secret gifts to the poor and to children. The Dutch called him “Sinterklaas”, and in America the name became “Santa Claus”. The red suit, white beard and reindeer sleigh came from 19th-century poems and pictures.',
        ],
      },
      {
        h: 'Christmas in India',
        p: [
          'About 2.3% of Indians are Christian (Census 2011), but everyone joins in. Goa’s churches fill for midnight mass, Kerala homes hang paper stars and bake plum cake, Kolkata’s Park Street and Mumbai’s Bandra glow with lights, and in Nagaland, Mizoram and Meghalaya whole towns celebrate.',
        ],
      },
      {
        h: "Where to see Christmas in India — city by city",
        p: ["Christmas looks different in every part of India: midnight prayers in one place, paper stars in another, whole streets of lights in a third."],
        list: ["Goa: midnight mass in old churches such as the Basilica of Bom Jesus and the Se Cathedral in Old Goa; star lanterns and village contests for the best crib (nativity scene).", "Kerala: a big paper or bamboo star outside every Christian home, carol groups going house to house at night, and plum cake. Fort Kochi stays lit up all December.", "Kolkata: the lights and fair on Park Street, midnight mass at St Paul’s Cathedral, and the Anglo-Indian families of Bow Barracks celebrating together.", "Meghalaya, Nagaland and Mizoram: most people here are Christian, so whole towns glow; Shillong’s streets, church choirs and shared community meals are the heart of the festival.", "Mumbai: the Mount Mary area of Bandra and the decorations on Hill Road.", "Delhi and Chennai: huge crowds for midnight mass at Delhi’s Sacred Heart Cathedral and Chennai’s Santhome Basilica."],
      },
      {
        h: "Plum cake — the smell of an Indian Christmas",
        p: ["In India, Christmas means plum cake. Raisins, dates, orange peel and nuts are soaked weeks ahead (in many homes in fruit juice), then baked with spices into a rich, dark cake. Many hotels hold a “cake mixing” in November where everyone mixes the fruit together.", "Despite the name, it needs no plums. In old English, “plums” meant raisins and dried fruit. The cake came from England’s plum pudding, and the bakeries of Kerala, Goa and Kolkata made it India’s own."],
        list: [],
      },
      {
        h: "A Santa story for children: why do we hang stockings?",
        p: ["Long ago, in a town called Myra, there lived a kind bishop named Nicholas. He heard that a poor man had three daughters and no money even for food. Nicholas wanted to help, but he did not want anyone to know.", "The story says that one night he crept up to the house and dropped a bag of gold coins inside. It fell into a stocking hung by the fire to dry. In the morning the girls found the coins and jumped with joy. That is why children hang a stocking on Christmas night, hoping to find a gift in it by morning.", "The real lesson of the story: the best gift is the one given quietly, because someone needed it, without wanting your name on it."],
        list: [],
      },
      {
        h: "Famous carols you will hear at Christmas",
        p: ["Carols are songs of joy sung on Christmas night and in the days before. Indian churches also sing them in Hindi, Malayalam, Konkani, Khasi, Mizo and many other languages."],
        list: ["Silent Night: written in German and first sung in 1818 in the church of Oberndorf, a village in Austria, with a guitar.", "Jingle Bells: written in the USA by James Lord Pierpont (published 1857). It is about a sleigh ride in the snow and never says the word Christmas.", "Joy to the World: words written by Isaac Watts in 1719.", "We Wish You a Merry Christmas: an old English folk carol in which the singers ask for “figgy pudding”.", "O Come, All Ye Faithful: the Latin hymn “Adeste Fideles”, from the 18th century."],
      },
    ],
    links: { h: 'More for Christmas', items: [['/wishes/merry-christmas/', '🎄 Merry Christmas — 120+ wishes in Hindi and English'], ['/celebrate/christmas/', '✨ Animated Christmas wish with your name'], ['/naam-wali-image/christmas/', '🖼️ Christmas image with your name'], ['/nibandh/christmas/', '📝 Essay on Christmas'], ['/speech/christmas/', '🎤 Christmas speech'], ['/games/christmas/', '🎮 Christmas game']] },
    faq: [
      { q: 'What day is Christmas {Y}?', a: '{WD}, 25 December {Y}. Christmas Eve is {EWD}, 24 December.' },
      { q: 'Why is Christmas on 25 December?', a: 'The Bible does not give the date of Jesus’s birth. In the 4th century the church in Rome began to celebrate it on 25 December — a Roman record from AD 336 is the oldest known — and most of the world has kept that date since.' },
      { q: 'Why is Christmas called “Bada Din” in India?', a: 'In Hindi and Bengali Christmas is called “Bada Din”, the great day. Many also link the name to the days growing longer after the winter solstice on 21–22 December.' },
      { q: 'Are banks closed on 25 December?', a: 'Yes. Christmas is a gazetted holiday across India, so banks, government offices and most schools are closed.' },
      { q: 'What does “Merry Christmas” mean?', a: '“Merry” means happy or joyful, and “Christmas” comes from “Christ’s Mass”, the church service for Christ. So it means “have a joyful Christmas”.' },
    ],
  },
  hinglish: {
    title: 'Christmas {Y} kab hai? {WD}, 25 December — Itihaas, Christmas Tree aur Wishes | NextGrade',
    desc: 'Christmas {Y} {WD}, 25 December ko hai; Christmas Eve {EWD}, 24 December ki raat. 25 December hi kyun, Christmas tree kab sajayein, Santa Claus ki kahani aur 120+ wishes.',
    top: ["/wishes/merry-christmas/", "💬 Christmas ki 110+ wishes — copy karein ya WhatsApp par bhejein"],
    sections: [
      {
        h: 'Christmas {Y}: tareekh, din aur chhutti',
        p: [
          'Christmas {Y} {WD}, 25 December ko hai. Christmas Eve {EVE} {EWD} ko hai — us raat churches mein carols gaaye jaate hain aur aadhi raat ko midnight mass hota hai.',
          '25 December India mein gazetted chhutti hai: sarkari daftar, bank aur zyaadatar school band rehte hain. Russia, Serbia, Ethiopia aur Misr ke Coptic jaise kuch Orthodox church purane Julian calendar se 7 January ko Christmas manate hain.',
        ],
      },
      {
        h: 'Christmas tree kab sajate hain?',
        p: [
          'Koi ek tay din nahi hai. Bahut se parivaar Advent ke pehle Sunday se tree sajate hain — yeh Christmas se chaar Sunday pehle hota hai ({Y} mein {ADV}). India mein zyaadatar ghar aur church December ke pehle-doosre hafte mein tree aur sitara laga lete hain. Sajawat 6 January (Epiphany) tak rehti hai.',
          'Sadabahar ped sardiyon mein bhi hara rehta hai, isliye use jeevan aur ummeed ka nishaan maana gaya. Upar laga sitara Bethlehem ke us taare ki yaad hai jisne gyaani logon ko nanhe Yeshu tak raasta dikhaya. Saje hue tree ki parampara 16vi sadi ke Germany se shuru hui.',
        ],
      },
      {
        h: 'Santa Claus kaun hain?',
        p: [
          'Santa Claus ki kahani Sant Nicholas se aayi hai, jo chauthi sadi mein Myra (aaj ke Turkey mein) ke bishop the aur gareebon aur bachchon ko chupke se tohfe dete the. Dutch log unhe "Sinterklaas" kehte the, aur America pahunchkar yahi naam "Santa Claus" ban gaya.',
        ],
      },
      {
        h: "Bharat mein Christmas kahan dekhein — shehar-shehar",
        p: ["Bharat mein har jagah Christmas ka apna rang hai. Kahin aadhi raat ki prarthana, kahin kaagaz ke taare, kahin poori sadak roshni se saji."],
        list: ["Goa: Old Goa ke Basilica of Bom Jesus aur Se Cathedral jaise purane churchon mein aadhi raat ki prarthana (midnight mass); gaanvon mein taare wali laaltein aur Yeshu ke janm ki jhaanki (crib) ki pratiyogita.", "Kerala: ghar ke bahar kaagaz ya baans ka bada taara, raat mein ghar-ghar jaakar carol gaane wali toliyan, aur plum cake. Fort Kochi poore December saja rehta hai.", "Kolkata: Park Street ki roshni aur mela, St Paul’s Cathedral mein aadhi raat ki prarthana, aur Bow Barracks mein Anglo-Indian parivaron ka jashn.", "Meghalaya, Nagaland aur Mizoram: yahan zyadatar log Isaai hain, isliye poore shehar roshni se jagmagaate hain; Shillong ki galiyan, church ke gaayak dal aur sabka saath baithkar khaana is tyohaar ki pehchaan hai.", "Mumbai: Bandra ka Mount Mary ilaaka aur Hill Road ki sajaawat.", "Delhi aur Chennai: Delhi ke Sacred Heart Cathedral aur Chennai ke Santhome Basilica mein aadhi raat ki prarthana mein bhaari bheed hoti hai."],
      },
      {
        h: "Plum cake — Bharat ke Christmas ki khushboo",
        p: ["Bharat mein Christmas ka matlab hi plum cake hai. Ismein kishmish, khajoor, santre ke chhilke aur meve kai hafte pehle bhigo diye jaate hain (kai gharon mein phalon ke ras mein), phir masalon ke saath gaadha, gehre rang ka cake banta hai. Kai hotel November mein \"cake mixing\" ka jashn bhi karte hain.", "Naam mein \"plum\" hone par bhi ismein aaloobukhara zaroori nahi. Purani angrezi mein sookhe phal aur kishmish ko hi \"plum\" kaha jaata tha. Yeh cake England ke \"plum pudding\" se aaya aur Kerala, Goa aur Kolkata ki bakeryon ne ise Bharat ka apna bana diya."],
        list: [],
      },
      {
        h: "Bachchon ke liye Santa ki kahani: mooze kyun taangte hain?",
        p: ["Bahut purani baat hai. Myra naam ke shehar mein Nicholas naam ke ek dayaalu paadri rehte the. Unhein pata chala ki ek gareeb aadmi ki teen betiyan hain aur ghar mein khaane tak ke paise nahi. Nicholas madad karna chahte the, par chahte the ki kisi ko pata na chale.", "Kahani kehti hai ki ek raat woh chupke se us ghar ke paas gaye aur sone ke sikkon ki thaili andar daal di. Thaili aag ke paas sookhne ke liye tange mooze mein ja giri. Subah betiyon ne mooze mein sikke dekhe to khushi se uchhal padin. Tabhi se bachche Christmas ki raat moza taangte hain, is ummeed mein ki subah usmein koi tohfa hoga.", "Is kahani ki asli seekh yahi hai: sabse achha tohfa woh hai jo bina naam chahe, kisi ki zaroorat dekhkar diya jaaye."],
        list: [],
      },
      {
        h: "Christmas par gaaye jaane wale mashhoor carol",
        p: ["Carol khushi ke geet hain jo Christmas ki raat aur usse pehle ke dinon mein gaaye jaate hain. Bharat mein church inhein Hindi, Malayalam, Konkani, Khasi, Mizo aur kai bhashaon mein bhi gaate hain."],
        list: ["Silent Night: German bhasha mein likha gaya, pehli baar 1818 mein Austria ke Oberndorf gaanv ke church mein guitar ke saath gaaya gaya.", "Jingle Bells: America mein James Lord Pierpont ne likha (1857 mein chhapa). Yeh barf mein ghoda-gaadi ki sawaari ka geet hai aur ismein Christmas shabd aata hi nahi.", "Joy to the World: iske shabd Isaac Watts ne 1719 mein likhe the.", "We Wish You a Merry Christmas: England ka purana lokgeet, jismein gaane wale \"figgy pudding\" maangte hain.", "O Come, All Ye Faithful: Latin bhajan \"Adeste Fideles\", 18vi sadi ka."],
      },
    ],
    links: { h: 'Christmas se jude pages', items: [['/wishes/merry-christmas/', '🎄 Merry Christmas — 120+ wishes Hindi aur English mein'], ['/celebrate/christmas/', '✨ Naam wali animated Christmas wish'], ['/naam-wali-image/christmas/', '🖼️ Naam wali Christmas image'], ['/nibandh/christmas/', '📝 Christmas par nibandh'], ['/speech/christmas/', '🎤 Christmas speech'], ['/games/christmas/', '🎮 Christmas game']] },
    faq: [
      { q: 'Christmas {Y} kis din hai?', a: '{WD}, 25 December {Y} ko. Christmas Eve {EWD}, 24 December ki raat hai.' },
      { q: 'Christmas 25 December ko hi kyun manate hain?', a: 'Bible mein Yeshu ke janm ki tareekh nahi likhi hai. Chauthi sadi mein Rome ke church ne 25 December ko unka janmdin manana shuru kiya — Rome ka 336 AD ka record sabse purana maana jaata hai.' },
      { q: 'Christmas ko "Bada Din" kyun kehte hain?', a: 'Hindi aur Bangla mein Christmas ko "Bada Din" yaani mahaan din kehte hain. Kai log yeh bhi batate hain ki 21-22 December ke baad din bade hone lagte hain.' },
      { q: 'Kya 25 December ko bank band rehte hain?', a: 'Haan. Christmas poore India mein gazetted chhutti hai, isliye bank, sarkari daftar aur zyaadatar school band rehte hain.' },
    ],
  },
  bn: {
    title: 'বড়দিন {Y} কবে? {WD}, 25 ডিসেম্বর — ইতিহাস, ক্রিসমাস ট্রি আর শুভেচ্ছা | NextGrade',
    desc: 'বড়দিন {Y} {WD}, 25 ডিসেম্বর; ক্রিসমাস ইভ {EWD}, 24 ডিসেম্বর রাতে। কেন 25 ডিসেম্বর, ক্রিসমাস ট্রি কবে সাজাবে, সান্তা ক্লজের গল্প, পার্ক স্ট্রিট আর 120+ শুভেচ্ছা।',
    top: ["/wishes/merry-christmas/", "💬 বড়দিনের ১১০+ শুভেচ্ছা — কপি করুন বা WhatsApp-এ পাঠান"],
    sections: [
      {
        h: 'বড়দিন {Y}: তারিখ, বার আর ছুটি',
        p: [
          'বড়দিন {Y} {WD}, 25 ডিসেম্বর। ক্রিসমাস ইভ {EVE} {EWD} — সেই রাতে গির্জায় ক্যারল গাওয়া হয় আর মাঝরাতে মিডনাইট মাস হয়।',
          '25 ডিসেম্বর ভারতে গেজেটেড ছুটি: সরকারি অফিস, ব্যাংক আর বেশিরভাগ স্কুল বন্ধ থাকে। রাশিয়া, সার্বিয়া, ইথিওপিয়া আর মিশরের কপটিক চার্চের মতো কিছু অর্থোডক্স চার্চ পুরোনো জুলিয়ান ক্যালেন্ডার মেনে 7 জানুয়ারি বড়দিন পালন করে।',
        ],
      },
      {
        h: 'ক্রিসমাস ট্রি কবে সাজানো হয়?',
        p: [
          'নির্দিষ্ট কোনো দিন নেই। অনেক পরিবার অ্যাডভেন্টের প্রথম রবিবার ট্রি সাজায় — বড়দিনের চার রবিবার আগে ({Y}-এ {ADV})। ভারতে বেশিরভাগ বাড়ি আর গির্জা ডিসেম্বরের প্রথম দুই সপ্তাহে ট্রি আর তারা লাগায়, আর সাজ থাকে 6 জানুয়ারি (এপিফ্যানি) পর্যন্ত।',
          'চিরসবুজ গাছ শীতেও সবুজ থাকে, তাই এটি জীবন আর আশার প্রতীক। মাথার তারাটি বেথলেহেমের সেই তারার কথা মনে করায়, যা জ্ঞানীদের শিশু যিশুর কাছে পথ দেখিয়েছিল।',
        ],
      },
      {
        h: 'কলকাতার বড়দিন',
        p: [
          'বড়দিনে কলকাতার পার্ক স্ট্রিট আলোয় ঝলমল করে, সেন্ট পলস ক্যাথিড্রাল আর বো ব্যারাকে ভিড় জমে, আর নিউ মার্কেটের পুরোনো বেকারির কেক কিনতে লাইন পড়ে। বাংলায় বড়দিন মানেই সবার উৎসব।',
        ],
      },
      {
        h: "ভারতে বড়দিন কোথায় দেখবেন — শহর ধরে ধরে",
        p: ["ভারতের প্রতিটি জায়গায় বড়দিনের নিজস্ব রং। কোথাও মাঝরাতের প্রার্থনা, কোথাও কাগজের তারা, কোথাও পুরো রাস্তা আলোয় সাজানো।"],
        list: ["কলকাতা: পার্ক স্ট্রিটের আলো আর মেলা, সেন্ট পল’স ক্যাথিড্রালে মাঝরাতের প্রার্থনা, আর বো ব্যারাকসে অ্যাংলো-ইন্ডিয়ান পরিবারগুলোর উৎসব।", "গোয়া: ওল্ড গোয়ার ব্যাসিলিকা অফ বম জেসাস আর সে ক্যাথিড্রালের মতো পুরোনো গির্জায় মাঝরাতের প্রার্থনা (মিডনাইট মাস); গ্রামে তারা-লণ্ঠন আর যিশুর জন্মের দৃশ্য (ক্রিব) সাজানোর প্রতিযোগিতা।", "কেরল: বাড়ির বাইরে কাগজ বা বাঁশের বড় তারা, রাতে বাড়ি বাড়ি ক্যারল গাওয়ার দল, আর প্লাম কেক। ফোর্ট কোচি গোটা ডিসেম্বর সেজে থাকে।", "মেঘালয়, নাগাল্যান্ড আর মিজোরাম: এখানে বেশির ভাগ মানুষ খ্রিস্টান, তাই গোটা শহর আলোয় ঝলমল করে; শিলংয়ের রাস্তা, গির্জার গায়কদল আর সবাই মিলে খাওয়া এই উৎসবের প্রাণ।", "মুম্বই: বান্দ্রার মাউন্ট মেরি এলাকা আর হিল রোডের সাজ।", "দিল্লি আর চেন্নাই: দিল্লির সেক্রেড হার্ট ক্যাথিড্রাল আর চেন্নাইয়ের সান্থোম ব্যাসিলিকায় মাঝরাতের প্রার্থনায় বিরাট ভিড় হয়।"],
      },
      {
        h: "প্লাম কেক — ভারতের বড়দিনের গন্ধ",
        p: ["ভারতে বড়দিন মানেই প্লাম কেক। কিশমিশ, খেজুর, কমলালেবুর খোসা আর বাদাম কয়েক সপ্তাহ আগে ভিজিয়ে রাখা হয় (অনেক বাড়িতে ফলের রসে), তারপর মশলা দিয়ে ঘন, গাঢ় রঙের কেক তৈরি হয়। অনেক হোটেল নভেম্বরে \"কেক মিক্সিং\" উৎসবও করে।", "নামে \"প্লাম\" থাকলেও এতে আলুবোখারা লাগে না। পুরোনো ইংরেজিতে শুকনো ফল আর কিশমিশকেই \"প্লাম\" বলা হত। এই কেক এসেছে ইংল্যান্ডের \"প্লাম পুডিং\" থেকে, আর কলকাতা, কেরল ও গোয়ার বেকারিগুলো একে ভারতের নিজের করে নিয়েছে।"],
        list: [],
      },
      {
        h: "ছোটদের জন্য সান্তার গল্প: মোজা কেন ঝোলানো হয়?",
        p: ["অনেক দিন আগে মিরা নামের এক শহরে নিকোলাস নামে এক দয়ালু পাদ্রি থাকতেন। তিনি শুনলেন, এক গরিব লোকের তিন মেয়ে, ঘরে খাবারের পয়সাও নেই। নিকোলাস সাহায্য করতে চাইলেন, কিন্তু চাইলেন কেউ যেন জানতে না পারে।", "গল্প বলে, এক রাতে তিনি চুপিচুপি সেই বাড়ির কাছে গিয়ে সোনার মোহরের থলি ভেতরে ফেলে দিলেন। থলিটা আগুনের পাশে শুকোতে দেওয়া মোজার মধ্যে গিয়ে পড়ল। সকালে মেয়েরা মোজায় মোহর দেখে আনন্দে লাফিয়ে উঠল। সেই থেকে বড়দিনের রাতে বাচ্চারা মোজা ঝোলায়, এই আশায় যে সকালে তাতে কোনো উপহার থাকবে।", "এই গল্পের আসল শিক্ষা: সবচেয়ে ভালো উপহার সেটাই, যা নাম না চেয়ে, কারও দরকার দেখে দেওয়া হয়।"],
        list: [],
      },
      {
        h: "বড়দিনের বিখ্যাত ক্যারল",
        p: ["ক্যারল হলো আনন্দের গান, যা বড়দিনের রাতে আর তার আগের দিনগুলোতে গাওয়া হয়। ভারতের গির্জায় এগুলো বাংলা, হিন্দি, মালয়ালম, খাসি, মিজো-সহ নানা ভাষায় গাওয়া হয়।"],
        list: ["সাইলেন্ট নাইট: জার্মান ভাষায় লেখা, প্রথম গাওয়া হয় 1818 সালে অস্ট্রিয়ার ওবার্নডর্ফ গ্রামের গির্জায়, গিটারের সঙ্গে।", "জিঙ্গল বেলস: আমেরিকায় জেমস লর্ড পিয়ারপন্ট লেখেন (1857 সালে ছাপা)। এটি বরফে স্লেজ গাড়িতে চড়ার গান, এতে ক্রিসমাস শব্দটাই নেই।", "জয় টু দ্য ওয়ার্ল্ড: এর কথা আইজ্যাক ওয়াটস লেখেন 1719 সালে।", "উই উইশ ইউ আ মেরি ক্রিসমাস: ইংল্যান্ডের পুরোনো লোকগীতি, যাতে গায়কেরা \"ফিগি পুডিং\" চায়।", "ও কাম, অল ইয়ে ফেইথফুল: লাতিন স্তোত্র \"আদেস্তে ফিদেলেস\", 18 শতকের।"],
      },
    ],
    links: { h: 'বড়দিনের আরও পাতা', items: [['/wishes/merry-christmas/', '🎄 মেরি ক্রিসমাস — 120+ শুভেচ্ছা হিন্দি আর English-এ'], ['/celebrate/christmas/', '✨ নাম দিয়ে অ্যানিমেটেড ক্রিসমাস উইশ'], ['/naam-wali-image/christmas/', '🖼️ নাম দিয়ে ক্রিসমাস ছবি'], ['/nibandh/christmas/', '📝 বড়দিনের রচনা'], ['/speech/christmas/', '🎤 বড়দিনের বক্তৃতা'], ['/games/christmas/', '🎮 ক্রিসমাস গেম']] },
    faq: [
      { q: 'বড়দিন {Y} কোন দিন?', a: '{WD}, 25 ডিসেম্বর {Y}। ক্রিসমাস ইভ {EWD}, 24 ডিসেম্বর রাতে।' },
      { q: 'বড়দিন কেন 25 ডিসেম্বর?', a: 'বাইবেলে যিশুর জন্মের তারিখ লেখা নেই। চতুর্থ শতকে রোমের চার্চ 25 ডিসেম্বর তাঁর জন্মদিন পালন শুরু করে — রোমের 336 খ্রিস্টাব্দের নথিটিই সবচেয়ে পুরোনো বলে ধরা হয়।' },
      { q: 'একে "বড়দিন" বলা হয় কেন?', a: '"বড়দিন" মানে মহান দিন। অনেকে বলেন, 21-22 ডিসেম্বরের পর থেকে দিন বড় হতে শুরু করে, তাই এই নাম।' },
      { q: '25 ডিসেম্বর কি ব্যাংক বন্ধ থাকে?', a: 'হ্যাঁ। বড়দিন সারা ভারতে গেজেটেড ছুটি, তাই ব্যাংক, সরকারি অফিস আর বেশিরভাগ স্কুল বন্ধ থাকে।' },
    ],
  },
};

/**
 * The extras for one festival page in one language, filled for the festival's next date (nd from nextFestivalDate),
 * or null when there are none. Throws on an unknown {placeholder} so a typo fails the build instead of going live.
 */
const festSeo = (slug, code, nd) => {
  const e = FEST_SEO[slug];
  if (!e || !nd || !e[code]) return null;
  const y = +nd.year;
  const v = { Y: y, PY: y - 1, NY: y + 1, DATE: nd.date, DM: dm(code, nd.ymd), WD: nd.weekday, ...(e.vars ? e.vars(y, code, nd) : {}) };
  // once a text has said the year, a later {DATE} drops its year ("2027 में 15 जनवरी", not "2027 में 15 जनवरी 2027")
  const dedupe = (t) => { const i = t.indexOf('{Y}'); return i < 0 ? t : t.slice(0, i) + t.slice(i).replaceAll('{DATE}', '{DM}'); };
  const fill = (t) => dedupe(t).replace(/\{([A-Z]+)\}/g, (m, k) => { if (!(k in v)) throw new Error(`festival-seo ${slug}/${code}: unknown {${k}}`); return String(v[k]); });
  const keep = (x) => !(x && typeof x === 'object' && ((x.only && x.only !== nd.ymd) || (x.need && !v[x.need])));
  const T = e[code];
  return {
    title: fill(T.title),
    desc: fill(T.desc),
    sections: T.sections.filter(keep).map((s) => ({ h: fill(s.h), p: s.p.filter(keep).map((p) => fill(typeof p === 'string' ? p : p.t)), list: s.list ? s.list.filter(keep).map((li) => fill(typeof li === 'string' ? li : li.t)) : null })),
    top: T.top ? [T.top[0], fill(T.top[1])] : null, // wishes link right under the answer box (S1–S3, 17 Dec 2026)
    faq: T.faq.filter(keep).map((f) => ({ q: fill(f.q), a: fill(f.a) })),
    links: T.links ? { h: T.links.h, items: T.links.items.map(([href, label]) => [href, fill(label)]) } : null,
  };
};

// ---- Pongal (1 Jan 2027): the four days with their own dates (Thai Pongal = the festival date in festival-dates.mjs;
// Bhogi the day before, Mattu and Kaanum the two days after), what is done each day, Jallikattu (neutral, with the
// 2017 Tamil Nadu law upheld by the Supreme Court in 2023), how it sits with Makar Sankranti, Lohri and Bihu.
const addD = (ymd, n) => { const d = new Date(`${ymd}T00:00:00Z`); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
FEST_SEO.pongal = {
  updated: '2027-01-01',
  vars: (y, code, nd) => {
    const b = addD(nd.ymd, -1), m = addD(nd.ymd, 1), k = addD(nd.ymd, 2);
    return { BD: dm(code, b), BW: weekday(code, b), MD: dm(code, m), MW: weekday(code, m), KD: dm(code, k), KW: weekday(code, k) };
  },
  hi: {
    title: 'पोंगल {Y} कब है? {DM} — भोगी से काणुम पोंगल तक | NextGrade',
    desc: 'पोंगल {Y}: भोगी {BD}, थाई पोंगल {DM} ({WD}), मट्टू पोंगल {MD}, काणुम पोंगल {KD}। हर दिन क्या होता है और मीठा पोंगल कैसे बनाएँ।',
    top: ['/wishes/happy-pongal/', 'पोंगल की शुभकामनाएँ — हिंदी, English और तमिल में'],
    sections: [
      {
        h: 'पोंगल {Y} के चारों दिन और तारीख़ें',
        p: ['पोंगल चार दिन का त्योहार है। {Y} में मुख्य दिन थाई पोंगल {DATE}, {WD} को है। पूरा कैलेंडर:'],
        list: ['भोगी — {BD}, {BW}', 'थाई पोंगल (सूर्य पोंगल) — {DM}, {WD}', 'मट्टू पोंगल — {MD}, {MW}', 'काणुम पोंगल — {KD}, {KW}'],
      },
      {
        h: 'भोगी: पुराना छोड़ो, नया अपनाओ',
        p: [
          'पहले दिन घर की पूरी सफ़ाई होती है। टूटी-फूटी और बेकार चीज़ें निकाली जाती हैं, दीवारें पोती जाती हैं और दरवाज़े पर आम के पत्तों का तोरण लगता है। कई जगह सुबह-सुबह पुरानी लकड़ी और सूखे पत्तों से छोटा अलाव जलाया जाता है — इसका भाव है कि पुरानी बातें पीछे छूटें और नया साल साफ़ मन से शुरू हो।',
          'आजकल शहरों में लोगों से कहा जाता है कि अलाव में प्लास्टिक, टायर या रबर न जलाएँ, क्योंकि इनका धुआँ हवा को बहुत गंदा करता है। सिर्फ़ सूखी लकड़ी और पत्ते ही ठीक हैं।',
        ],
      },
      {
        h: 'थाई पोंगल: उफनता दूध और सूर्य को धन्यवाद',
        p: [
          'मुख्य दिन सुबह नहाकर आँगन में चावल के आटे से बड़ा कोलम बनाया जाता है। खुले में, धूप में, नए मिट्टी या पीतल के बर्तन में पोंगल पकता है — बर्तन के गले में हल्दी की गाँठ वाला पौधा और अदरक का पत्ता बाँधा जाता है। जैसे ही दूध उफनकर बाहर गिरता है, घर के लोग शंख बजाते हैं और "पोंगलो पोंगल!" बोलते हैं।',
          'पहला भोग सूर्य देव को लगता है — केले के पत्ते पर पोंगल, गन्ना, केला, नारियल और हल्दी। फिर पूरा परिवार साथ बैठकर खाता है। तमिल में एक कहावत है "थाई पिरंदाल वड़ी पिरक्कुम" — यानी थाई का महीना आया तो नया रास्ता भी खुलेगा।',
        ],
      },
      {
        h: 'सक्करई पोंगल (मीठा पोंगल) घर पर कैसे बनाएँ',
        p: ['यह 4 लोगों के लिए आसान घरेलू तरीक़ा है; स्वाद के हिसाब से गुड़ कम-ज़्यादा करें।'],
        list: [
          'एक कटोरी नए चावल और चौथाई कटोरी मूँग दाल को हल्का भूनकर धो लें।',
          'दो कटोरी दूध और दो कटोरी पानी में इन्हें नरम होने तक पकाएँ, बीच-बीच में चलाते रहें।',
          'एक कटोरी गुड़ थोड़े पानी में घोलकर छान लें और पके चावल में मिलाएँ।',
          'घी में काजू और किशमिश तलकर डालें, ऊपर से इलायची पाउडर — और पोंगल तैयार।',
        ],
      },
      {
        h: 'मट्टू पोंगल और जल्लीकट्टू',
        p: [
          'तीसरा दिन गाय-बैलों का है, जो खेती में किसान के सबसे बड़े साथी हैं। उन्हें नहलाकर सींग रंगे जाते हैं, गले में घंटियाँ और फूलों की माला पहनाई जाती है, और उन्हें भी पोंगल खिलाया जाता है।',
          'तमिलनाडु के कुछ हिस्सों में, ख़ासकर मदुरै के पास अलंगनल्लूर और पालमेडु में, इन दिनों जल्लीकट्टू होता है — इसमें युवक दौड़ते बैल के कूबड़ को कुछ दूर तक पकड़े रहने की कोशिश करते हैं। यह खेल तमिलनाडु के 2017 के क़ानून और उसके नियमों के तहत होता है, और 2023 में सुप्रीम कोर्ट ने इस क़ानून को सही माना। इसमें पशु-कल्याण और सुरक्षा को लेकर बहस भी होती रही है।',
        ],
      },
      {
        h: 'काणुम पोंगल: घूमना और मिलना-जुलना',
        p: ['"काणुम" का मतलब है देखना या मिलना। आख़िरी दिन परिवार रिश्तेदारों के घर जाते हैं, बड़ों का आशीर्वाद लेते हैं और नदी किनारे, समुद्र तट या पार्क में पिकनिक मनाते हैं। कई घरों में बहनें भाइयों की सलामती के लिए पूजा करती हैं और हल्दी के पत्ते पर पके चावल के रंग-बिरंगे गोले रखकर पक्षियों को खिलाती हैं।'],
      },
      {
        h: 'पोंगल, मकर संक्रांति, लोहड़ी और बिहू',
        p: [
          'ये सब एक ही मौसम के फ़सल के त्योहार हैं — जब सूर्य मकर राशि में जाता है और सर्दी की फ़सल घर आती है। उत्तर भारत में मकर संक्रांति (तिल-गुड़, पतंग), पंजाब में उससे पहले की शाम लोहड़ी (अलाव), असम में माघ बिहू (भोगाली बिहू), गुजरात में उत्तरायण, और आंध्र प्रदेश-तेलंगाना में भोगी, संक्रांति और कनुमा के तीन दिन।',
          'तमिल कैलेंडर में यही दिन "थाई" महीने का पहला दिन है, इसलिए तमिलनाडु में पोंगल को नए साल की शुरुआत जैसा भी माना जाता है।',
        ],
      },
    ],
    links: { h: 'पोंगल से जुड़े पेज', items: [['/wishes/happy-pongal/', 'पोंगल की शुभकामनाएँ'], ['/festivals/makar-sankranti/', 'मकर संक्रांति'], ['/festivals/lohri/', 'लोहड़ी']] },
    faq: [
      { q: 'पोंगल {Y} कब है?', a: 'मुख्य दिन थाई पोंगल {DATE}, {WD} को है। भोगी {BD} को, मट्टू पोंगल {MD} को और काणुम पोंगल {KD} को है।' },
      { q: 'थाई महीना क्या है?', a: 'तमिल कैलेंडर का दसवाँ महीना, जो सूर्य के मकर राशि में आने पर शुरू होता है। थाई का पहला दिन ही थाई पोंगल होता है।' },
      { q: 'सक्करई पोंगल और वेन पोंगल में क्या फ़र्क है?', a: 'सक्करई पोंगल मीठा होता है — चावल, मूँग दाल, दूध, गुड़, घी और काजू से। वेन पोंगल नमकीन होता है — चावल-मूँग दाल में काली मिर्च, जीरा, अदरक और घी।' },
      { q: 'क्या पोंगल पर छुट्टी होती है?', a: 'तमिलनाडु और पुदुचेरी में पोंगल के दिनों में सरकारी छुट्टी रहती है। केंद्र सरकार की सूची में पोंगल एक वैकल्पिक (restricted) छुट्टी है, और कुछ शहरों में बैंक भी बंद रहते हैं।' },
    ],
  },
  en: {
    title: 'Pongal {Y} Date: {DM} — All 4 Days, Bhogi to Kaanum | NextGrade',
    desc: 'Pongal {Y}: Bhogi {BD}, Thai Pongal {DM} ({WD}), Mattu Pongal {MD}, Kaanum Pongal {KD}. What happens each day, and a recipe.',
    top: ['/wishes/happy-pongal/', 'Pongal wishes in Hindi, English and Tamil'],
    sections: [
      {
        h: 'The four days of Pongal {Y}',
        p: ['Pongal is a four-day festival. In {Y} the main day, Thai Pongal, falls on {WD}, {DATE}. The full calendar:'],
        list: ['Bhogi — {BD}, {BW}', 'Thai Pongal (Surya Pongal) — {DM}, {WD}', 'Mattu Pongal — {MD}, {MW}', 'Kaanum Pongal — {KD}, {KW}'],
      },
      {
        h: 'Bhogi: let go of the old',
        p: [
          'The first day is for cleaning the whole house. Broken and unused things go out, walls are whitewashed and a string of mango leaves is tied over the door. In many places a small early-morning bonfire of old wood and dry leaves is lit — a way of saying that old troubles stay behind and the new year starts with a clean mind.',
          'In cities today people are asked not to burn plastic, tyres or rubber in the Bhogi fire, because the smoke badly pollutes the air. Dry wood and leaves only.',
        ],
      },
      {
        h: 'Thai Pongal: the pot that boils over',
        p: [
          'On the main day the family bathes early and draws a large kolam with rice flour in front of the house. Pongal is cooked outdoors in the sun, in a new clay or brass pot with a fresh turmeric plant and ginger leaves tied round its neck. The moment the milk boils over, the family blows a conch and calls out "Pongalo Pongal!"',
          'The first offering goes to the Sun on a banana leaf — pongal, sugarcane, bananas, coconut and turmeric — and then everyone eats together. A Tamil saying goes "Thai pirandhal vazhi pirakkum": when Thai arrives, a new way opens.',
        ],
      },
      {
        h: 'How to make sakkarai pongal at home',
        p: ['A simple home method for four; add more or less jaggery to taste.'],
        list: [
          'Lightly roast one cup of new rice and a quarter cup of moong dal, then wash them.',
          'Cook them in two cups of milk and two cups of water until soft, stirring now and then.',
          'Melt one cup of jaggery in a little water, strain it and stir it into the cooked rice.',
          'Fry cashews and raisins in ghee, pour them over, add cardamom powder — and it is ready.',
        ],
      },
      {
        h: 'Mattu Pongal and Jallikattu',
        p: [
          'The third day belongs to cows and bullocks, the farmer\'s closest partners. They are bathed, their horns are painted, bells and flower garlands go round their necks, and they are fed pongal too.',
          'In parts of Tamil Nadu — best known at Alanganallur and Palamedu near Madurai — Jallikattu is held in these days: young men try to hold on to the hump of a running bull for a set distance. It is held under a 2017 Tamil Nadu law and its rules, which the Supreme Court upheld in 2023; animal welfare and safety have long been debated around it.',
        ],
      },
      {
        h: 'Kaanum Pongal: going out and meeting family',
        p: ['"Kaanum" means to see or to visit. On the last day families visit relatives, take the blessings of elders and go for picnics by rivers, beaches and parks. In many homes sisters pray for their brothers\' well-being and set out coloured balls of cooked rice on turmeric leaves for the birds.'],
      },
      {
        h: 'Pongal, Makar Sankranti, Lohri and Bihu',
        p: [
          'All of these are harvest festivals of the same season — when the Sun moves into Makar and the winter crop comes home. North India has Makar Sankranti (til-gud and kites), Punjab has Lohri on the evening before (the bonfire), Assam has Magh Bihu (Bhogali Bihu), Gujarat has Uttarayan, and Andhra Pradesh and Telangana have three days of Bhogi, Sankranti and Kanuma.',
          'In the Tamil calendar the same day is the first of the month of Thai, which is why Pongal in Tamil Nadu also feels like the start of a new year.',
        ],
      },
    ],
    links: { h: 'More for Pongal', items: [['/wishes/happy-pongal/', 'Pongal wishes'], ['/festivals/makar-sankranti/', 'Makar Sankranti'], ['/festivals/lohri/', 'Lohri']] },
    faq: [
      { q: 'When is Pongal {Y}?', a: 'The main day, Thai Pongal, is on {WD}, {DATE}. Bhogi is on {BD}, Mattu Pongal on {MD} and Kaanum Pongal on {KD}.' },
      { q: 'What is the month of Thai?', a: 'The tenth month of the Tamil calendar, which begins when the Sun enters Makar. The first day of Thai is Thai Pongal.' },
      { q: 'What is the difference between sakkarai pongal and ven pongal?', a: 'Sakkarai pongal is sweet — rice, moong dal, milk, jaggery, ghee and cashews. Ven pongal is savoury — rice and moong dal with black pepper, cumin, ginger and ghee.' },
      { q: 'Is Pongal a holiday?', a: 'Tamil Nadu and Puducherry give government holidays for the Pongal days. In the central government list Pongal is a restricted (optional) holiday, and banks close in some cities.' },
    ],
  },
  hinglish: {
    title: 'Pongal {Y} Kab Hai? {DM} — Bhogi se Kaanum, 4 Din | NextGrade',
    desc: 'Pongal {Y}: Bhogi {BD}, Thai Pongal {DM} ({WD}), Mattu {MD}, Kaanum {KD}. Har din kya hota hai aur meetha pongal kaise banayein.',
    top: ['/wishes/happy-pongal/', 'Pongal wishes — Hindi, English aur Tamil mein'],
    sections: [
      {
        h: 'Pongal {Y} ke chaaron din aur tareekhen',
        p: ['Pongal chaar din ka tyohar hai. {Y} mein main din Thai Pongal {DATE}, {WD} ko hai. Poora calendar:'],
        list: ['Bhogi — {BD}, {BW}', 'Thai Pongal (Surya Pongal) — {DM}, {WD}', 'Mattu Pongal — {MD}, {MW}', 'Kaanum Pongal — {KD}, {KW}'],
      },
      {
        h: 'Bhogi: purana chhodo, naya apnao',
        p: [
          'Pehle din ghar ki poori safai hoti hai. Tooti-phooti aur bekaar cheezein nikaali jaati hain, deewarein poti jaati hain aur darwaaze par aam ke patton ka toran lagta hai. Kai jagah subah-subah purani lakdi aur sookhe patton se chhota alaav jalaaya jaata hai — matlab purani baatein peeche chhootein aur naya saal saaf mann se shuru ho.',
          'Aajkal shehron mein logon se kaha jaata hai ki alaav mein plastic, tyre ya rubber na jalaayein, kyunki inka dhuaan hawa ko bahut ganda karta hai. Sirf sookhi lakdi aur patte hi theek hain.',
        ],
      },
      {
        h: 'Thai Pongal: ufanta doodh aur Surya ko dhanyavaad',
        p: [
          'Main din subah nahaakar aangan mein chawal ke aate se bada kolam banaaya jaata hai. Khule mein, dhoop mein, naye mitti ya peetal ke bartan mein pongal pakta hai — bartan ke gale mein haldi ka paudha aur adrak ke patte baandhe jaate hain. Jaise hi doodh ufankar bahar girta hai, ghar ke log shankh bajaate hain aur "Pongalo Pongal!" bolte hain.',
          'Pehla bhog Surya Dev ko lagta hai — kele ke patte par pongal, ganna, kela, nariyal aur haldi. Phir poora parivaar saath baithkar khaata hai. Tamil mein ek kahawat hai "Thai pirandhal vazhi pirakkum" — yaani Thai ka mahina aaya to naya raasta bhi khulega.',
        ],
      },
      {
        h: 'Sakkarai pongal (meetha pongal) ghar par kaise banayein',
        p: ['Yeh 4 logon ke liye aasaan gharelu tareeka hai; swaad ke hisaab se gud kam-zyada karein.'],
        list: [
          'Ek katori naye chawal aur chauthai katori moong dal ko halka bhoonkar dho lein.',
          'Do katori doodh aur do katori paani mein inhe naram hone tak pakaayein, beech-beech mein chalaate rahein.',
          'Ek katori gud thode paani mein gholkar chhaan lein aur pake chawal mein milaayein.',
          'Ghee mein kaaju aur kishmish talkar daalein, upar se elaichi powder — aur pongal taiyaar.',
        ],
      },
      {
        h: 'Mattu Pongal aur Jallikattu',
        p: [
          'Teesra din gaay-bailon ka hai, jo kheti mein kisaan ke sabse bade saathi hain. Unhe nahlaakar seeng range jaate hain, gale mein ghantiyan aur phoolon ki maala pehnaayi jaati hai, aur unhe bhi pongal khilaaya jaata hai.',
          'Tamil Nadu ke kuch hisson mein, khaaskar Madurai ke paas Alanganallur aur Palamedu mein, in dinon Jallikattu hota hai — isme yuvak daudte bail ke koobad ko kuch door tak pakde rehne ki koshish karte hain. Yeh khel Tamil Nadu ke 2017 ke kanoon aur uske niyamon ke tahat hota hai, aur 2023 mein Supreme Court ne is kanoon ko sahi maana. Isme pashu-kalyan aur suraksha ko lekar bahas bhi hoti rahi hai.',
        ],
      },
      {
        h: 'Kaanum Pongal: ghoomna aur milna-julna',
        p: ['"Kaanum" ka matlab hai dekhna ya milna. Aakhri din parivaar rishtedaaron ke ghar jaate hain, badon ka aashirvaad lete hain aur nadi kinaare, samudra tat ya park mein picnic manaate hain. Kai gharon mein behnein bhaiyon ki salaamati ke liye pooja karti hain aur haldi ke patte par pake chawal ke rang-birange gole rakhkar panchhiyon ko khilaati hain.'],
      },
      {
        h: 'Pongal, Makar Sankranti, Lohri aur Bihu',
        p: [
          'Yeh sab ek hi mausam ke fasal ke tyohar hain — jab Surya Makar rashi mein jaata hai aur sardi ki fasal ghar aati hai. Uttar Bharat mein Makar Sankranti (til-gud, patang), Punjab mein usse pehle ki shaam Lohri (alaav), Assam mein Magh Bihu (Bhogali Bihu), Gujarat mein Uttarayan, aur Andhra Pradesh-Telangana mein Bhogi, Sankranti aur Kanuma ke teen din.',
          'Tamil calendar mein yahi din "Thai" mahine ka pehla din hai, isliye Tamil Nadu mein Pongal ko naye saal ki shuruaat jaisa bhi maana jaata hai.',
        ],
      },
    ],
    links: { h: 'Pongal se jude pages', items: [['/wishes/happy-pongal/', 'Pongal wishes'], ['/festivals/makar-sankranti/', 'Makar Sankranti'], ['/festivals/lohri/', 'Lohri']] },
    faq: [
      { q: 'Pongal {Y} kab hai?', a: 'Main din Thai Pongal {DATE}, {WD} ko hai. Bhogi {BD} ko, Mattu Pongal {MD} ko aur Kaanum Pongal {KD} ko hai.' },
      { q: 'Thai mahina kya hai?', a: 'Tamil calendar ka dasvaan mahina, jo Surya ke Makar rashi mein aane par shuru hota hai. Thai ka pehla din hi Thai Pongal hota hai.' },
      { q: 'Sakkarai pongal aur ven pongal mein kya farq hai?', a: 'Sakkarai pongal meetha hota hai — chawal, moong dal, doodh, gud, ghee aur kaaju se. Ven pongal namkeen hota hai — chawal-moong dal mein kaali mirch, jeera, adrak aur ghee.' },
      { q: 'Kya Pongal par chhutti hoti hai?', a: 'Tamil Nadu aur Puducherry mein Pongal ke dinon mein sarkari chhutti rehti hai. Kendra sarkar ki list mein Pongal ek restricted (vaikalpik) chhutti hai, aur kuch shehron mein bank bhi band rehte hain.' },
    ],
  },
  bn: {
    title: 'পোঙ্গল {Y} কবে? {DM} — ভোগী থেকে কানুম, চার দিন | NextGrade',
    desc: 'পোঙ্গল {Y}: ভোগী {BD}, থাই পোঙ্গল {DM} ({WD}), মাট্টু {MD}, কানুম {KD}। প্রতিদিন কী হয় আর মিষ্টি পোঙ্গলের রেসিপি।',
    top: ['/wishes/happy-pongal/', 'পোঙ্গলের শুভেচ্ছা — হিন্দি, English আর তামিলে'],
    sections: [
      {
        h: 'পোঙ্গল {Y}-এর চার দিন আর তারিখ',
        p: ['পোঙ্গল চার দিনের উৎসব। {Y}-এ মূল দিন থাই পোঙ্গল {DATE}, {WD}। পুরো তালিকা:'],
        list: ['ভোগী — {BD}, {BW}', 'থাই পোঙ্গল (সূর্য পোঙ্গল) — {DM}, {WD}', 'মাট্টু পোঙ্গল — {MD}, {MW}', 'কানুম পোঙ্গল — {KD}, {KW}'],
      },
      {
        h: 'ভোগী: পুরোনো ছাড়ো, নতুনকে নাও',
        p: [
          'প্রথম দিনে গোটা বাড়ি পরিষ্কার হয়। ভাঙা আর অকেজো জিনিস বাইরে যায়, দেওয়াল চুনকাম হয়, দরজায় আমপাতার মালা ঝোলে। অনেক জায়গায় ভোরে পুরোনো কাঠ আর শুকনো পাতা দিয়ে ছোট আগুন জ্বালানো হয় — মানে পুরোনো দুঃখ পেছনে থাকুক, নতুন বছর শুরু হোক পরিষ্কার মনে।',
          'এখন শহরে সবাইকে বলা হয়, এই আগুনে প্লাস্টিক, টায়ার বা রবার পোড়াবেন না, কারণ তার ধোঁয়া বাতাস খুব দূষিত করে। শুধু শুকনো কাঠ আর পাতা।',
        ],
      },
      {
        h: 'থাই পোঙ্গল: উথলে ওঠা দুধ আর সূর্যকে ধন্যবাদ',
        p: [
          'মূল দিনে ভোরে স্নান করে উঠোনে চালের গুঁড়ো দিয়ে বড় কোলম আঁকা হয়। খোলা রোদে নতুন মাটির বা পেতলের হাঁড়িতে পোঙ্গল রান্না হয় — হাঁড়ির গলায় কাঁচা হলুদ গাছ আর আদাপাতা বাঁধা থাকে। দুধ উথলে পড়তেই বাড়ির সবাই শাঁখ বাজিয়ে বলে ওঠে "পোঙ্গলো পোঙ্গল!"',
          'প্রথম ভোগ সূর্যদেবকে — কলাপাতায় পোঙ্গল, আখ, কলা, নারকেল আর হলুদ। তারপর গোটা পরিবার একসঙ্গে খায়। তামিলে একটা কথা আছে, "থাই পিরন্দাল ভড়ি পিরক্কুম" — থাই মাস এলে নতুন পথও খুলবে।',
        ],
      },
      {
        h: 'বাড়িতে মিষ্টি পোঙ্গল (শক্করই পোঙ্গল)',
        p: ['চারজনের জন্য সহজ ঘরোয়া পদ্ধতি; স্বাদমতো গুড় কম-বেশি করুন।'],
        list: [
          'এক বাটি নতুন চাল আর সিকি বাটি মুগ ডাল হালকা ভেজে ধুয়ে নিন।',
          'দু বাটি দুধ আর দু বাটি জলে নরম হওয়া পর্যন্ত রাঁধুন, মাঝে মাঝে নাড়ুন।',
          'এক বাটি গুড় অল্প জলে গলিয়ে ছেঁকে রান্না করা চালে মেশান।',
          'ঘিয়ে কাজু আর কিশমিশ ভেজে ওপরে দিন, এলাচ গুঁড়ো ছড়িয়ে দিন — পোঙ্গল তৈরি।',
        ],
      },
      {
        h: 'মাট্টু পোঙ্গল আর জাল্লিকাট্টু',
        p: [
          'তৃতীয় দিন গরু-বলদের, যারা চাষে কৃষকের সবচেয়ে বড় সঙ্গী। তাদের স্নান করিয়ে শিং রাঙানো হয়, গলায় ঘণ্টা আর ফুলের মালা পরানো হয়, তাদেরও পোঙ্গল খাওয়ানো হয়।',
          'তামিলনাড়ুর কিছু জায়গায়, বিশেষ করে মাদুরাইয়ের কাছে আলঙ্গানাল্লুর আর পালামেডুতে, এই সময় জাল্লিকাট্টু হয় — যুবকেরা দৌড়ন্ত ষাঁড়ের কুঁজ কিছুটা দূর ধরে থাকার চেষ্টা করে। এটি তামিলনাড়ুর 2017 সালের আইন আর তার নিয়ম মেনে হয়, আর 2023-এ সুপ্রিম কোর্ট সেই আইন বহাল রেখেছে। পশুকল্যাণ আর নিরাপত্তা নিয়ে এর চারপাশে বিতর্কও চলেছে।',
        ],
      },
      {
        h: 'কানুম পোঙ্গল: বেড়ানো আর দেখা-সাক্ষাৎ',
        p: ['"কানুম" মানে দেখা বা দেখা করা। শেষ দিনে পরিবার আত্মীয়দের বাড়ি যায়, বড়দের আশীর্বাদ নেয়, নদীর ধারে, সমুদ্রসৈকতে বা পার্কে পিকনিক করে। অনেক বাড়িতে বোনেরা ভাইদের মঙ্গল কামনায় পুজো করে আর হলুদপাতায় রঙিন ভাতের ছোট ছোট গোলা রেখে পাখিদের খাওয়ায়।'],
      },
      {
        h: 'পোঙ্গল, মকর সংক্রান্তি, লোহরি আর বিহু',
        p: [
          'এগুলো সব একই ঋতুর ফসলের উৎসব — যখন সূর্য মকর রাশিতে যায় আর শীতের ফসল ঘরে ওঠে। বাংলায় এই দিনেই পৌষ সংক্রান্তি আর পিঠেপুলি, উত্তর ভারতে মকর সংক্রান্তি (তিল-গুড়, ঘুড়ি), পাঞ্জাবে তার আগের সন্ধ্যায় লোহরি, আসামে মাঘ বিহু (ভোগালি বিহু), গুজরাটে উত্তরায়ণ, আর অন্ধ্র-তেলেঙ্গানায় ভোগী, সংক্রান্তি আর কানুমা।',
          'তামিল ক্যালেন্ডারে এই দিনটাই "থাই" মাসের প্রথম দিন, তাই তামিলনাড়ুতে পোঙ্গলকে নতুন বছরের শুরুর মতোই দেখা হয়।',
        ],
      },
    ],
    links: { h: 'পোঙ্গলের আরও পাতা', items: [['/wishes/happy-pongal/', 'পোঙ্গলের শুভেচ্ছা'], ['/festivals/makar-sankranti/', 'মকর সংক্রান্তি'], ['/festivals/lohri/', 'লোহরি']] },
    faq: [
      { q: 'পোঙ্গল {Y} কবে?', a: 'মূল দিন থাই পোঙ্গল {DATE}, {WD}। ভোগী {BD}, মাট্টু পোঙ্গল {MD} আর কানুম পোঙ্গল {KD}।' },
      { q: 'থাই মাস কী?', a: 'তামিল ক্যালেন্ডারের দশম মাস, যা সূর্য মকর রাশিতে ঢুকলে শুরু হয়। থাইয়ের প্রথম দিনটাই থাই পোঙ্গল।' },
      { q: 'মিষ্টি পোঙ্গল আর ভেন পোঙ্গলে তফাত কী?', a: 'শক্করই পোঙ্গল মিষ্টি — চাল, মুগ ডাল, দুধ, গুড়, ঘি আর কাজু দিয়ে। ভেন পোঙ্গল নোনতা — চাল-মুগ ডালে গোলমরিচ, জিরে, আদা আর ঘি।' },
      { q: 'পোঙ্গলে কি ছুটি থাকে?', a: 'তামিলনাড়ু আর পুদুচেরিতে পোঙ্গলের দিনগুলোয় সরকারি ছুটি থাকে। কেন্দ্রীয় সরকারের তালিকায় পোঙ্গল ঐচ্ছিক (restricted) ছুটি, আর কিছু শহরে ব্যাংকও বন্ধ থাকে।' },
    ],
  },
};

Object.assign(FEST_SEO, FEST_SEO_FEB);
Object.assign(FEST_SEO, FEST_SEO_SHAB);
Object.assign(FEST_SEO, FEST_SEO_EID);
export { FEST_SEO, festSeo };
