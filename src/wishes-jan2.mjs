/**
 * 14 Dec 2026: five more wish pages for Jan–Mar 2027 (same plan as wishes-jan.mjs: wishes pages have the best CTR).
 * /wishes/shab-e-meraj/, /wishes/happy-guru-gobind-singh-jayanti/, /wishes/happy-vasant-panchami/,
 * /wishes/happy-maha-shivratri/, /wishes/ramzan-mubarak/. Own text only.
 * The slugs are not the festival slugs ('vasant-panchami', 'maha-shivratri', 'guru-gobind-singh-jayanti')
 * so PAIRS of the festival pages stay separate.
 * Islamic dates are moon-based estimates ("~", "check with your mosque"), as on shaban-mubarak / shab-e-barat.
 */
import { WISHES_RZ2, WISHES_RZ2_I18N, PAIRS_RZ2, TITLES_RZ2, DESC_RZ2, WISH_LINKS_RZ2 } from './wishes-ramzan2.mjs';
const H = (hi, en, hinglish, bn) => ({ hi, en, hinglish, bn });

// ---- Hindi entries for src/wishes.mjs (same shape as the other wishes)
export const WISHES_JAN2 = [
  {
    slug: 'shab-e-meraj',
    emoji: '🌙',
    nameHi: 'शब-ए-मेराज मुबारक 2027',
    nameEn: 'Shab-e-Meraj Mubarak 2027',
    greetHi: 'शब-ए-मेराज की मुबारकबाद',
    greetEn: 'Shab-e-Meraj Mubarak',
    colors: ['#1b2a5e', '#7048e8'],
    introHi:
      'शब-ए-मेराज (शब-ए-मिराज) रजब महीने की 27वीं रात को मनाई जाती है। 2027 में यह रात 27 रजब 1448 हिजरी को, लगभग 4 से 6 जनवरी के बीच पड़ने का अनुमान है — सही तारीख़ चाँद पर निर्भर है, इसलिए अपनी मस्जिद से पूछ लें। यहाँ शब-ए-मेराज की 30+ नई मुबारकबाद हैं: परिवार, दोस्तों, दुआ वाले संदेश और छोटे स्टेटस, हर एक हिंदी और English में।',
    aboutHi: [
      'मेराज की रात को अरबी में "इसरा और मेराज" कहा जाता है। "इसरा" का मतलब है रात का सफ़र — मुसलमानों का अक़ीदा है कि इस रात पैग़ंबर मुहम्मद ﷺ को मक्का की मस्जिद-ए-हराम से यरूशलम की मस्जिद-ए-अक़्सा तक ले जाया गया। "मेराज" का मतलब है ऊपर चढ़ना — वहाँ से आसमानों का सफ़र। इस सफ़र का ज़िक्र क़ुरआन की सूरह बनी इस्राईल (सूरह अल-इसरा) की पहली आयत में है।',
      'इस रात से जुड़ी सबसे जानी-मानी बात यह है कि इसी मौक़े पर उम्मत को पाँच वक़्त की नमाज़ का तोहफ़ा मिला। इसलिए बहुत से लोग इस रात को नमाज़ की अहमियत याद करने का मौक़ा मानते हैं और अपनी नमाज़ों को पाबंदी से पढ़ने का इरादा करते हैं।',
      'भारत, पाकिस्तान और बांग्लादेश में बहुत से लोग 27 रजब की रात नफ़्ल नमाज़, क़ुरआन की तिलावत, दुरूद और दुआ में गुज़ारते हैं, और कुछ लोग अगले दिन रोज़ा रखते हैं। उलेमा के बीच मेराज की सही तारीख़ और इस रात की ख़ास इबादत को लेकर अलग-अलग राय है — कुछ इसे ख़ास तौर पर मनाते हैं, कुछ आम रातों जैसी इबादत की सलाह देते हैं। अपने मसलक के आलिम से पूछें और दूसरों की राय का एहतराम करें।',
      'शब-ए-मेराज का संदेश भेजते समय उसे सादा और दुआ वाला रखें — नमाज़ की याद, अल्लाह की रहमत और एक-दूसरे को दुआओं में याद रखने की गुज़ारिश। पटाख़े या शोर-शराबे से बचें; यह सुकून की रात है। मेराज के बाद शाबान और फिर रमज़ान आता है, इसलिए बहुत से लोग यहीं से रमज़ान की तैयारी भी शुरू कर देते हैं।',
    ],
    aboutEn:
      'Shab-e-Meraj (Isra and Mi’raj) is observed on the night of 27 Rajab. In 2027 (27 Rajab 1448) it is expected around 4–6 January, depending on the moon, so check with your mosque. Muslims believe that on this night the Prophet Muhammad ﷺ was taken from Masjid al-Haram in Makkah to Masjid al-Aqsa in Jerusalem (Isra) and then through the heavens (Mi’raj); the journey is mentioned at the start of Surah al-Isra, and the five daily prayers were given on this occasion. Many spend the night in prayer; scholars differ on the exact date and on special worship, so respect each other’s views. This page has 30+ original Shab-e-Meraj wishes in Hindi and English.',
    wishesHi: [
      'शब-ए-मेराज मुबारक! अल्लाह हमें पाँचों वक़्त की नमाज़ पाबंदी से पढ़ने की तौफ़ीक़ दे। आमीन।',
      'इस मुबारक रात में अल्लाह आपकी हर नेक दुआ क़ुबूल करे और आपके घर को रहमत से भर दे।',
      'मेराज की रात हमें याद दिलाती है कि नमाज़ अल्लाह का तोहफ़ा है। आपको शब-ए-मेराज मुबारक।',
      'अल्लाह आपको और आपके घर वालों को सेहत, सुकून और ईमान की दौलत अता करे। शब-ए-मेराज मुबारक!',
      'आज की रात दुआओं में हमें भी याद रखिएगा। शब-ए-मेराज की मुबारकबाद।',
      'या अल्लाह, हमारे दिलों को नूर से भर दे और हमें सीधे रास्ते पर क़ायम रख। आमीन।',
      'मेराज की यह रात आपके लिए माफ़ी, बरकत और नई शुरुआत लेकर आए।',
      'रजब के बाद शाबान, फिर रमज़ान — अल्लाह हमें सेहत के साथ रमज़ान तक पहुँचाए। शब-ए-मेराज मुबारक।',
    ],
    wishesEn: [
      'Shab-e-Meraj Mubarak! May Allah help us keep all five daily prayers. Ameen.',
      'On this blessed night, may Allah accept every good dua of yours and fill your home with mercy.',
      'The night of Mi’raj reminds us that salah is a gift from Allah. Shab-e-Meraj Mubarak to you.',
      'May Allah bless you and your family with health, peace and strong faith. Shab-e-Meraj Mubarak!',
      'Please remember us in your duas tonight. Shab-e-Meraj Mubarak.',
      'May Allah let us reach Ramadan in good health. Shab-e-Meraj Mubarak to you and your family.',
    ],
    faq: [
      { q: 'शब-ए-मेराज 2027 कब है?', a: '27 रजब 1448 हिजरी की रात को, जो 2027 में लगभग 4 से 6 जनवरी के बीच पड़ने का अनुमान है। इस्लामी तारीख़ मग़रिब से बदलती है, इसलिए रात एक शाम पहले शुरू होती है। सही तारीख़ चाँद दिखने पर तय होती है — अपनी मस्जिद या रूयत-ए-हिलाल कमेटी से पूछें।' },
      { q: 'शब-ए-मेराज का मतलब क्या है?', a: '"शब" यानी रात और "मेराज" यानी ऊपर चढ़ना। इस रात के दो हिस्से माने जाते हैं: इसरा — मक्का से यरूशलम की मस्जिद-ए-अक़्सा तक का रात का सफ़र, और मेराज — वहाँ से आसमानों का सफ़र। इसी मौक़े पर पाँच वक़्त की नमाज़ फ़र्ज़ हुई।' },
      { q: 'शब-ए-मेराज में लोग क्या करते हैं?', a: 'बहुत से लोग नफ़्ल नमाज़, क़ुरआन की तिलावत, दुरूद और दुआ करते हैं, और कुछ लोग अगले दिन रोज़ा रखते हैं। उलेमा के बीच इस रात की ख़ास इबादत को लेकर अलग राय है, इसलिए अपने मसलक के आलिम से पूछें और दूसरों के तरीक़े का एहतराम करें।' },
      { q: 'शब-ए-मेराज पर क्या मैसेज भेजें?', a: 'छोटा और दुआ वाला संदेश अच्छा रहता है, जैसे: "शब-ए-मेराज मुबारक! अल्लाह हमें पाँचों वक़्त की नमाज़ की तौफ़ीक़ दे। दुआओं में याद रखिएगा।" बुज़ुर्गों के लिए दुआ वाले संदेश और दोस्तों के लिए छोटे स्टेटस नीचे हैं।' },
      { q: 'क्या इन संदेशों को कॉपी कर सकते हैं?', a: 'हाँ, ये सब हमारे अपने लिखे हैं। आप इन्हें मुफ़्त कॉपी करके WhatsApp, Instagram या SMS पर भेज सकते हैं। "दोनों कॉपी करें" से हिंदी और English एक साथ कॉपी होती है।' },
    ],
  },
  {
    slug: 'happy-guru-gobind-singh-jayanti',
    card: 'gurpurab',
    emoji: '🙏',
    nameHi: 'गुरु गोबिंद सिंह जयंती 2027',
    nameEn: 'Happy Guru Gobind Singh Jayanti 2027',
    greetHi: 'गुरु गोबिंद सिंह जी के प्रकाश पर्व की लख-लख बधाइयाँ',
    greetEn: 'a blessed Guru Gobind Singh Ji Prakash Purab',
    colors: ['#f08c00', '#1c3d7a'],
    introHi:
      'गुरु गोबिंद सिंह जयंती (प्रकाश पर्व) 2027 में शुक्रवार, 15 जनवरी को है — यह पंचांग (पौष शुक्ल सप्तमी) की तारीख़ है; नानकशाही कैलेंडर के अनुसार यह 5 जनवरी को आती है, इसलिए अपने गुरुद्वारे की तारीख़ देख लें। यहाँ दसवें गुरु के प्रकाश पर्व की 30+ नई बधाइयाँ हैं — परिवार, दोस्तों, ऑफ़िस और छोटे स्टेटस के लिए, हर एक हिंदी और English में।',
    aboutHi: [
      'गुरु गोबिंद सिंह जी सिखों के दसवें गुरु थे। उनका जन्म 1666 में पटना साहिब (बिहार) में हुआ। उनके पिता, नौवें गुरु तेग बहादुर जी की 1675 में शहादत के बाद, सिर्फ़ नौ साल की उम्र में उन्होंने गुरु गद्दी सँभाली। वे योद्धा, कवि और कई भाषाओं के जानकार थे।',
      '1699 की बैसाखी पर आनंदपुर साहिब में गुरु जी ने ख़ालसा पंथ की स्थापना की। उन्होंने पंज प्यारों को अमृत छकाया और फिर ख़ुद उनसे अमृत लिया — यह दिखाने के लिए कि गुरु और सिख बराबर हैं। ख़ालसा के पाँच ककार — केश, कंघा, कड़ा, कच्छा और कृपाण — इसी से जुड़े हैं। 1708 में ज्योति-जोत समाने से पहले उन्होंने गुरु ग्रंथ साहिब को सदा के लिए गुरु घोषित किया।',
      'प्रकाश पर्व पर गुरुद्वारों में अखंड पाठ, कीर्तन और अरदास होती है, एक दिन पहले नगर कीर्तन निकलता है जिसमें पंज प्यारे आगे चलते हैं, और लंगर में हर कोई साथ बैठकर खाता है। पटना साहिब, आनंदपुर साहिब और हज़ूर साहिब (नांदेड़) में ख़ास रौनक़ होती है। कई लोग इस दिन सेवा करते हैं — लंगर में हाथ बँटाना, जूतों की सेवा या ज़रूरतमंदों की मदद।',
      'तारीख़ के बारे में: पंचांग के अनुसार प्रकाश पर्व पौष शुक्ल सप्तमी को आता है, इसलिए अंग्रेज़ी तारीख़ हर साल बदलती है — 2027 में यह 15 जनवरी है। नानकशाही कैलेंडर में यह हर साल 5 जनवरी को रहता है। बधाई भेजते समय "वाहेगुरु जी का ख़ालसा, वाहेगुरु जी की फ़तेह" से शुरुआत करना और गुरु जी की सीख — हिम्मत, बराबरी और सेवा — की एक बात जोड़ना अच्छा लगता है।',
    ],
    aboutEn:
      'Guru Gobind Singh Jayanti (Prakash Purab) 2027 is on Friday, 15 January — this is the panchang date (Paush Shukla Saptami); by the Nanakshahi calendar it is 5 January, so check your gurdwara’s date. The tenth Sikh Guru was born in 1666 at Patna Sahib, became Guru at nine after the martyrdom of Guru Tegh Bahadur Ji, founded the Khalsa at Anandpur Sahib on Baisakhi 1699 and named the Guru Granth Sahib as the eternal Guru. Gurdwaras hold Akhand Path, kirtan, Nagar Kirtan and langar. This page has 30+ original Prakash Purab wishes in Hindi and English.',
    wishesHi: [
      'गुरु गोबिंद सिंह जी के प्रकाश पर्व की लख-लख बधाइयाँ! गुरु साहिब आपको हिम्मत, सच्चाई और चढ़दी कला बख़्शें।',
      'वाहेगुरु जी का ख़ालसा, वाहेगुरु जी की फ़तेह! आपको और आपके परिवार को गुरपुरब की बधाई।',
      'दसवें पातशाह की सीख हमें सिखाए कि सच के लिए डटकर खड़ा होना ही असली बहादुरी है। प्रकाश पर्व मुबारक!',
      'गुरु जी ने सबको बराबर माना — आइए, आज लंगर की तरह दिल भी सबके लिए खोलें। हैप्पी गुरु गोबिंद सिंह जयंती!',
      'आपके घर में वाहेगुरु की मेहर बनी रहे और हर काम में चढ़दी कला रहे। गुरपुरब की बधाई!',
      'साहिबज़ादों की क़ुर्बानी और गुरु जी का हौसला हमें हमेशा राह दिखाए। प्रकाश पर्व की शुभकामनाएँ।',
      'कीर्तन की मिठास, लंगर की सेवा और अरदास की शांति — इस गुरपुरब आपके जीवन में तीनों भरी रहें।',
      'गुरु गोबिंद सिंह जी आपको हर मुश्किल में निडर रहने की ताक़त दें। प्रकाश पर्व की लख-लख बधाइयाँ!',
    ],
    wishesEn: [
      'Warm greetings on the Prakash Purab of Guru Gobind Singh Ji! May Guru Sahib bless you with courage, truth and chardi kala.',
      'Waheguru Ji Ka Khalsa, Waheguru Ji Ki Fateh! Happy Gurpurab to you and your family.',
      'The tenth Guru taught us that standing firm for the truth is real bravery. Happy Prakash Purab!',
      'Guru Ji treated everyone as equal — today, let us open our hearts like the langar hall. Happy Guru Gobind Singh Jayanti!',
      'May Waheguru’s grace stay on your home and chardi kala in everything you do. Happy Gurpurab!',
      'May the courage of Guru Ji and the sacrifice of the Sahibzade always guide us. Happy Prakash Purab.',
    ],
    faq: [
      { q: 'गुरु गोबिंद सिंह जयंती 2027 कब है?', a: 'पंचांग के अनुसार शुक्रवार, 15 जनवरी 2027 को (पौष शुक्ल सप्तमी)। नानकशाही कैलेंडर के अनुसार प्रकाश पर्व हर साल 5 जनवरी को आता है। कई गुरुद्वारे अलग-अलग तारीख़ मानते हैं, इसलिए अपने गुरुद्वारे से पूछ लें।' },
      { q: 'गुरु गोबिंद सिंह जी कौन थे?', a: 'वे सिखों के दसवें गुरु थे, जिनका जन्म 1666 में पटना साहिब में हुआ। उन्होंने 1699 में ख़ालसा पंथ की स्थापना की और गुरु ग्रंथ साहिब को सदा के लिए गुरु घोषित किया। हिम्मत, बराबरी और सेवा उनकी सीख का केंद्र है।' },
      { q: 'प्रकाश पर्व पर क्या करते हैं?', a: 'गुरुद्वारों में अखंड पाठ, कीर्तन और अरदास होती है; एक दिन पहले नगर कीर्तन निकलता है और पूरे दिन लंगर चलता है। लोग गुरुद्वारे जाते हैं, सेवा करते हैं और एक-दूसरे को बधाई देते हैं।' },
      { q: 'गुरपुरब पर क्या संदेश भेजें?', a: '"वाहेगुरु जी का ख़ालसा, वाहेगुरु जी की फ़तेह" से शुरू करके एक छोटी दुआ जोड़ें, जैसे: "गुरु गोबिंद सिंह जी के प्रकाश पर्व की लख-लख बधाइयाँ, गुरु साहिब सबको चढ़दी कला बख़्शें।" ऑफ़िस के लिए छोटे और गरिमा वाले संदेश नीचे हैं।' },
      { q: 'क्या इन बधाइयों को कॉपी कर सकते हैं?', a: 'हाँ, ये सब हमारी अपनी लिखी हैं। आप इन्हें मुफ़्त कॉपी करके WhatsApp, Instagram या SMS पर भेज सकते हैं। नाम वाला कार्ड बनाने के लिए "अपना विश बनाएं" बटन दबाएँ।' },
    ],
  },
  {
    slug: 'happy-vasant-panchami',
    card: 'vasant-panchami',
    emoji: '🪷',
    nameHi: 'वसंत पंचमी 2027',
    nameEn: 'Happy Vasant Panchami 2027',
    greetHi: 'वसंत पंचमी और सरस्वती पूजा की हार्दिक शुभकामनाएँ',
    greetEn: 'a very Happy Vasant Panchami',
    colors: ['#fab005', '#f08c00'],
    introHi:
      'वसंत पंचमी (बसंत पंचमी) 2027 गुरुवार, 11 फ़रवरी को है। इसी दिन सरस्वती पूजा होती है — ज्ञान, संगीत और कला की देवी माँ सरस्वती की पूजा, पीले कपड़े, पीले पकवान और खेतों में खिली सरसों। यहाँ वसंत पंचमी की 30+ नई शुभकामनाएँ हैं — परिवार, दोस्तों, ऑफ़िस, छात्रों और छोटे स्टेटस के लिए, हर एक हिंदी और English में।',
    aboutHi: [
      'वसंत पंचमी माघ महीने के शुक्ल पक्ष की पंचमी को मनाई जाती है। इसे वसंत ऋतु के आने का संकेत माना जाता है — सर्दी हल्की होने लगती है, खेतों में सरसों पीली हो जाती है और आम पर बौर आने लगते हैं। इसीलिए इस दिन पीले रंग का ख़ास महत्व है।',
      'इस दिन माँ सरस्वती की पूजा होती है, जिन्हें विद्या, वाणी, संगीत और कला की देवी माना जाता है। स्कूलों और घरों में उनकी मूर्ति या तस्वीर के सामने किताबें, कलम और वाद्य रखे जाते हैं, पीले फूल और पीले मीठे चावल या बूँदी का भोग लगता है। कई परिवार इसी दिन छोटे बच्चों को पहला अक्षर लिखवाते हैं, जिसे विद्यारंभ कहते हैं।',
      'बंगाल, बिहार, ओडिशा और असम में सरस्वती पूजा बहुत धूम से होती है — स्कूल-कॉलेजों में पंडाल सजते हैं, छात्र-छात्राएँ पीले कपड़ों में अंजलि देते हैं और बंगाल में बच्चों की "हाते खोड़ी" (पहली लिखाई) होती है। पंजाब और आसपास के इलाक़ों में बसंत पर पतंगें उड़ाने की परंपरा है।',
      'वसंत पंचमी का संदेश पढ़ाई, नई शुरुआत और मीठी वाणी से जोड़ें — छात्रों के लिए परीक्षा की शुभकामना, परिवार के लिए वसंत की ख़ुशी और ऑफ़िस के लिए सीखते रहने की बात। पूजा, आरती और भाषण के पेज नीचे के लिंक में हैं; नाम वाला कार्ड बनाने के लिए "अपना विश बनाएं" बटन दबाएँ।',
    ],
    aboutEn:
      'Vasant (Basant) Panchami 2027 is on Thursday, 11 February. It falls on the fifth day of the bright half of Magh and marks the coming of spring, when mustard fields turn yellow — so yellow clothes and yellow sweets are part of the day. It is also Saraswati Puja, the worship of the goddess of learning, speech, music and art: books, pens and instruments are placed before her, and many families start a child’s first writing (Vidyarambh) on this day. Bengal, Bihar, Odisha and Assam celebrate it in schools and pandals, and Punjab flies kites. This page has 30+ original wishes in Hindi and English.',
    wishesHi: [
      'वसंत पंचमी की हार्दिक शुभकामनाएँ! माँ सरस्वती आपको ज्ञान, अच्छी वाणी और सही राह दिखाएँ।',
      'सरसों के पीले खेत, हल्की धूप और नई उम्मीदें — आपको और आपके परिवार को बसंत पंचमी मुबारक!',
      'आपकी किताबों में समझ, कलम में ताक़त और मन में लगन हमेशा बनी रहे। सरस्वती पूजा की शुभकामनाएँ!',
      'जैसे वसंत में हर पेड़ पर नई पत्तियाँ आती हैं, वैसे ही आपके जीवन में नई ख़ुशियाँ आएँ।',
      'माँ शारदे की कृपा से इस साल की हर परीक्षा में आप अच्छा करें। हैप्पी वसंत पंचमी!',
      'पीला रंग, मीठे चावल और सरस्वती वंदना — त्योहार की यह ख़ुशी आपके घर में बनी रहे।',
      'आपका मन सरसों के फूल जैसा खिला रहे और आपकी बातों में वसंत की मिठास हो। शुभ बसंत पंचमी!',
      'सीखना कभी बंद न हो — माँ सरस्वती आपको हर दिन कुछ नया सीखने की प्रेरणा दें।',
    ],
    wishesEn: [
      'Happy Vasant Panchami! May Maa Saraswati bless you with knowledge, kind words and the right path.',
      'Yellow mustard fields, soft sunshine and new hopes — Happy Basant Panchami to you and your family!',
      'May your books bring understanding, your pen strength and your mind focus. Happy Saraswati Puja!',
      'As spring brings new leaves to every tree, may it bring new joy to your life.',
      'With Maa Saraswati’s blessings, may you do well in every exam this year. Happy Vasant Panchami!',
      'May you never stop learning. Wishing you a bright and happy Saraswati Puja!',
    ],
    faq: [
      { q: 'वसंत पंचमी 2027 कब है?', a: 'वसंत पंचमी गुरुवार, 11 फ़रवरी 2027 को है। यह माघ महीने के शुक्ल पक्ष की पंचमी है; इसी दिन सरस्वती पूजा भी होती है। पूजा का शुभ समय अपने स्थानीय पंचांग में देखें।' },
      { q: 'वसंत पंचमी क्यों मनाते हैं?', a: 'यह वसंत ऋतु के आने का स्वागत है और विद्या की देवी माँ सरस्वती की पूजा का दिन है। लोग ज्ञान, अच्छी वाणी और कला में आगे बढ़ने की प्रार्थना करते हैं।' },
      { q: 'वसंत पंचमी पर पीला रंग क्यों पहनते हैं?', a: 'इस समय खेतों में सरसों के पीले फूल खिलते हैं, और पीला रंग वसंत, उजाले और ख़ुशी का प्रतीक माना जाता है। इसलिए लोग पीले कपड़े पहनते हैं और पीले मीठे चावल, केसरिया खीर या बूँदी बनाते हैं।' },
      { q: 'छात्रों और टीचर्स को क्या संदेश भेजें?', a: 'छात्रों को पढ़ाई और परीक्षा की शुभकामना, जैसे "माँ सरस्वती की कृपा से हर परीक्षा में सफल हो", और टीचर्स को धन्यवाद के साथ "आप हमारे लिए सरस्वती का आशीर्वाद हैं" जैसा संदेश अच्छा रहता है। नीचे ऐसे और संदेश हैं।' },
      { q: 'क्या इन शुभकामनाओं को कॉपी कर सकते हैं?', a: 'हाँ, ये सब हमारी अपनी लिखी हैं। आप इन्हें मुफ़्त कॉपी करके WhatsApp, Instagram या SMS पर भेज सकते हैं। "दोनों कॉपी करें" से हिंदी और English एक साथ कॉपी होती है।' },
    ],
  },
  {
    slug: 'happy-maha-shivratri',
    card: 'maha-shivratri',
    emoji: '🔱',
    nameHi: 'महाशिवरात्रि 2027',
    nameEn: 'Happy Maha Shivratri 2027',
    greetHi: 'महाशिवरात्रि की हार्दिक शुभकामनाएँ',
    greetEn: 'a blessed Maha Shivratri',
    colors: ['#1c3d7a', '#5f3dc4'],
    introHi:
      'महाशिवरात्रि 2027 शनिवार, 6 मार्च को है। यह भगवान शिव की सबसे बड़ी रात मानी जाती है — व्रत, रात भर जागरण, शिवलिंग पर जल, दूध और बेलपत्र, और "ॐ नमः शिवाय" का जाप। यहाँ महाशिवरात्रि की 30+ नई शुभकामनाएँ हैं — परिवार, दोस्तों, ऑफ़िस और छोटे स्टेटस के लिए, हर एक हिंदी और English में, जिन्हें आप कॉपी करके भेज सकते हैं।',
    aboutHi: [
      'महाशिवरात्रि फाल्गुन महीने की कृष्ण चतुर्दशी को मनाई जाती है (दक्षिण और पश्चिम भारत के अमांत पंचांग में यही तिथि माघ महीने में गिनी जाती है, पर दिन वही रहता है)। हर महीने की कृष्ण चतुर्दशी को मासिक शिवरात्रि होती है, पर साल की यह शिवरात्रि सबसे बड़ी मानी जाती है, इसलिए इसे "महा" शिवरात्रि कहते हैं।',
      'इस रात से कई मान्यताएँ जुड़ी हैं — बहुत से लोग इसे शिव और पार्वती के विवाह की रात मानते हैं, और कई परंपराओं में इसे वह रात माना जाता है जब शिव ज्योतिर्लिंग के रूप में प्रकट हुए। अलग-अलग क्षेत्रों में कहानियाँ अलग हैं, पर भाव एक है: शिव की भक्ति, संयम और अंदर की शांति।',
      'भक्त दिन भर व्रत रखते हैं, मंदिरों में शिवलिंग पर जल, दूध, बेलपत्र, धतूरा और फूल चढ़ाते हैं और रात के चारों प्रहर में पूजा करते हैं। बहुत से लोग पूरी रात जागरण करते हैं और भजन गाते हैं। काशी विश्वनाथ, उज्जैन के महाकाल और देश के बारह ज्योतिर्लिंगों पर इस दिन भारी भीड़ होती है। व्रत अगले दिन सुबह खोला जाता है; सही मुहूर्त अपने पंचांग में देखें।',
      'महाशिवरात्रि का संदेश शांत और भक्ति वाला रखें — "हर हर महादेव" या "ॐ नमः शिवाय" के साथ एक छोटी प्रार्थना काफ़ी है। व्रत रखने वालों को हिम्मत की शुभकामना दें और बुज़ुर्गों को प्रणाम के साथ संदेश भेजें। शिव जी की आरती और त्योहार की पूरी जानकारी नीचे के लिंक में है।',
    ],
    aboutEn:
      'Maha Shivratri 2027 is on Saturday, 6 March. It falls on Krishna Chaturdashi of Phalgun (counted in Magh in the amanta calendar of south and west India — the same day). Every month has a Shivratri, but this is the great one. Many believe it is the night of Shiva and Parvati’s wedding; others remember it as the night Shiva appeared as a pillar of light. Devotees fast, offer water, milk and bel leaves on the Shivling, worship through the four quarters of the night and keep a night-long vigil, breaking the fast next morning. This page has 30+ original Maha Shivratri wishes in Hindi and English.',
    wishesHi: [
      'महाशिवरात्रि की हार्दिक शुभकामनाएँ! भोलेनाथ आपके घर में सुख, शांति और सेहत बनाए रखें। हर हर महादेव!',
      'ॐ नमः शिवाय! इस पावन रात महादेव आपकी हर सच्ची प्रार्थना सुनें।',
      'शिव का ध्यान, मन में शांति और जीवन में संतुलन — आपको महाशिवरात्रि की बधाई!',
      'जैसे शिवलिंग पर जल की धारा बहती है, वैसे ही आपके जीवन में ख़ुशियाँ बहती रहें।',
      'भोले बाबा आपकी हर परेशानी हर लें और आपको हिम्मत से भर दें। महाशिवरात्रि मुबारक!',
      'व्रत रखने वाले सभी भक्तों को शक्ति मिले और जागरण की रात भक्ति से भरी रहे। हर हर महादेव!',
      'शिव और पार्वती का आशीर्वाद आपके परिवार में प्रेम और एकता बनाए रखे। शुभ महाशिवरात्रि!',
      'अहंकार छोड़ें, सादगी अपनाएँ — यही महादेव की सबसे बड़ी सीख है। महाशिवरात्रि की शुभकामनाएँ।',
    ],
    wishesEn: [
      'Happy Maha Shivratri! May Bholenath keep your home full of joy, peace and good health. Har Har Mahadev!',
      'Om Namah Shivaya! On this holy night, may Mahadev hear every sincere prayer of yours.',
      'A calm mind, a steady heart and Shiva in your thoughts — wishing you a blessed Maha Shivratri!',
      'As water flows over the Shivling, may happiness keep flowing in your life.',
      'Strength to everyone keeping the fast tonight, and may the vigil be full of devotion. Har Har Mahadev!',
      'May Shiva and Parvati bless your family with love and unity. Happy Maha Shivratri!',
    ],
    faq: [
      { q: 'महाशिवरात्रि 2027 कब है?', a: 'महाशिवरात्रि शनिवार, 6 मार्च 2027 को है। मुख्य पूजा रात में (निशीथ काल में) होती है और व्रत अगले दिन सुबह खोला जाता है। पूजा और पारण का सही समय अपने शहर के पंचांग में देखें।' },
      { q: 'महाशिवरात्रि क्यों मनाते हैं?', a: 'बहुत से लोग इसे शिव और पार्वती के विवाह की रात मानते हैं, और कई परंपराओं में इसे वह रात माना जाता है जब शिव ज्योतिर्लिंग के रूप में प्रकट हुए। यह शिव भक्ति, संयम और ध्यान की रात है।' },
      { q: 'महाशिवरात्रि पर क्या करते हैं?', a: 'लोग व्रत रखते हैं, शिवलिंग पर जल, दूध, बेलपत्र और फूल चढ़ाते हैं, "ॐ नमः शिवाय" का जाप करते हैं, रात के चारों प्रहर में पूजा करते हैं और जागरण करते हैं। मंदिरों में भजन-कीर्तन होता है।' },
      { q: 'महाशिवरात्रि पर क्या संदेश भेजें?', a: 'छोटा और भक्ति वाला संदेश, जैसे: "महाशिवरात्रि की हार्दिक शुभकामनाएँ! भोलेनाथ आपके घर में सुख-शांति बनाए रखें। हर हर महादेव!" ऑफ़िस के लिए गरिमा वाले और दोस्तों के लिए छोटे स्टेटस नीचे हैं।' },
      { q: 'क्या इन शुभकामनाओं को कॉपी कर सकते हैं?', a: 'हाँ, ये सब हमारी अपनी लिखी हैं। आप इन्हें मुफ़्त कॉपी करके WhatsApp, Instagram या SMS पर भेज सकते हैं। नाम वाला कार्ड बनाने के लिए "अपना विश बनाएं" बटन दबाएँ।' },
    ],
  },
  {
    slug: 'ramzan-mubarak',
    emoji: '🌙',
    nameHi: 'रमज़ान मुबारक 2027',
    nameEn: 'Ramadan Mubarak 2027',
    greetHi: 'रमज़ान मुबारक',
    greetEn: 'Ramadan Mubarak',
    colors: ['#0b7285', '#1864ab'],
    introHi:
      'रमज़ान 1448 हिजरी 2027 में लगभग 8–9 फ़रवरी से शुरू होने का अनुमान है — रमज़ान का चाँद दिखने पर पहला रोज़ा अगली सुबह से होता है, इसलिए सही तारीख़ अपनी मस्जिद या रूयत-ए-हिलाल कमेटी से पूछें। यहाँ रमज़ान मुबारक की 35+ नई मुबारकबाद हैं: चाँद मुबारक, पहला रोज़ा, सेहरी-इफ़्तार, परिवार, दोस्तों, दुआ वाले संदेश और छोटे स्टेटस — हर एक हिंदी और English में।',
    aboutHi: [
      'रमज़ान इस्लामी (हिजरी) कैलेंडर का नौवाँ महीना है, जो शाबान के बाद आता है। मुसलमानों का अक़ीदा है कि इसी महीने में क़ुरआन नाज़िल होना शुरू हुआ। इस पूरे महीने रोज़े रखे जाते हैं — सुबह फ़ज्र से पहले से लेकर सूरज डूबने (मग़रिब) तक खाना-पीना छोड़कर, साथ में ज़बान, नज़र और ग़ुस्से पर भी क़ाबू रखने की कोशिश की जाती है।',
      'रोज़े का दिन सेहरी से शुरू होता है — फ़ज्र से पहले का हल्का खाना — और शाम को इफ़्तार पर खुलता है, जो बहुत से घरों में खजूर और पानी से शुरू होता है। रात को इशा के बाद तरावीह की नमाज़ होती है। बीमार, सफ़र करने वाले, बुज़ुर्ग और कुछ और हालात वालों के लिए छूट और उसके नियम हैं, जिनके बारे में आलिम से पूछना चाहिए।',
      'रमज़ान के आख़िरी दस दिनों में शब-ए-क़द्र की तलाश की जाती है, जिसे क़ुरआन में हज़ार महीनों से बेहतर रात कहा गया है। इस महीने लोग ज़कात और सदक़ा देते हैं, ईद से पहले फ़ितरा अदा करते हैं और पड़ोसियों और ज़रूरतमंदों के साथ इफ़्तार बाँटते हैं। महीना ईद-उल-फ़ित्र पर पूरा होता है, जो 2027 में लगभग 10 मार्च को होने का अनुमान है, चाँद के हिसाब से।',
      'रमज़ान का चाँद 29 शाबान की शाम देखा जाता है; न दिखे तो शाबान के 30 दिन पूरे होते हैं। इसलिए अलग-अलग शहरों और देशों में पहला रोज़ा एक दिन आगे-पीछे हो सकता है — इस पर बहस करने के बजाय अपनी मस्जिद के ऐलान को मानें। मुबारकबाद भेजते समय "रमज़ान मुबारक" या "रमज़ान करीम" के साथ दुआ जोड़ें और दूसरों से दुआओं में याद रखने की गुज़ारिश करें।',
    ],
    aboutEn:
      'Ramadan 1448 is expected to begin around 8–9 February 2027; the first fast is kept the morning after the Ramadan moon is sighted, so check with your mosque or local moon-sighting committee. Ramadan is the ninth month of the Islamic calendar, in which Muslims believe the revelation of the Quran began. Muslims fast from before dawn (sehri) until sunset (iftar), pray Taraweeh at night, seek Laylat al-Qadr in the last ten nights, give zakat, sadaqah and fitra, and end the month with Eid al-Fitr, expected around 10 March 2027. This page has 35+ original Ramadan wishes in Hindi and English, including first-roza, sehri and iftar messages.',
    wishesHi: [
      'रमज़ान मुबारक! अल्लाह आपके रोज़े, नमाज़ें और दुआएँ क़ुबूल करे। आमीन।',
      'रमज़ान का चाँद मुबारक हो! यह महीना आपके घर में रहमत, बरकत और सुकून लेकर आए।',
      'पहला रोज़ा मुबारक! अल्लाह आपको पूरे महीने सेहत और हिम्मत के साथ रोज़े रखने की तौफ़ीक़ दे।',
      'आपकी सेहरी में बरकत हो और इफ़्तार में घर वालों का साथ। रमज़ान करीम!',
      'इस मुबारक महीने में अल्लाह हमारे गुनाह माफ़ करे और हमें नेक बनाए। रमज़ान मुबारक।',
      'रमज़ान में हमें भी अपनी दुआओं में याद रखिएगा। आपको और घर वालों को रमज़ान मुबारक!',
      'क़ुरआन की तिलावत, तरावीह की रौनक़ और इफ़्तार की ख़ुशबू — यह रमज़ान आपके लिए ख़ास हो।',
      'जो भूखा है उसका ख़याल रखना ही रोज़े की असली सीख है। अल्लाह हमें सख़ावत की तौफ़ीक़ दे। रमज़ान मुबारक।',
    ],
    wishesEn: [
      'Ramadan Mubarak! May Allah accept your fasts, prayers and duas. Ameen.',
      'Chaand Mubarak! May this month bring mercy, barakah and peace to your home.',
      'Happy first roza! May Allah give you health and strength to fast the whole month.',
      'May your sehri be blessed and your iftar full of family and laughter. Ramadan Kareem!',
      'Please remember us in your duas this Ramadan. Ramadan Mubarak to you and your family!',
      'The real lesson of fasting is to care for the hungry. May Allah make us generous. Ramadan Mubarak.',
    ],
    faq: [
      { q: 'रमज़ान 2027 कब शुरू होगा?', a: 'चाँद दिखने पर। अनुमान है कि रमज़ान 1448 हिजरी लगभग 8–9 फ़रवरी 2027 को शुरू होगा, यानी पहला रोज़ा 8 या 9 फ़रवरी को हो सकता है। चाँद 29 शाबान की शाम देखा जाता है — सही तारीख़ अपनी मस्जिद या रूयत-ए-हिलाल कमेटी से पूछें। ईद-उल-फ़ित्र लगभग 10 मार्च 2027 को होने का अनुमान है।' },
      { q: 'रमज़ान का मतलब और अहमियत क्या है?', a: 'रमज़ान हिजरी कैलेंडर का नौवाँ महीना है, जिसमें क़ुरआन नाज़िल होना शुरू हुआ। इस महीने रोज़े रखना इस्लाम के पाँच अरकान में से एक है। यह सब्र, इबादत, माफ़ी और दूसरों की मदद का महीना है।' },
      { q: 'सेहरी और इफ़्तार क्या है?', a: 'सेहरी फ़ज्र से पहले का खाना है, जिसके बाद रोज़ा शुरू होता है। इफ़्तार सूरज डूबने (मग़रिब) पर रोज़ा खोलना है, जो अक्सर खजूर और पानी से होता है। अपने शहर का सेहरी-इफ़्तार समय हमारे रमज़ान टाइम टेबल पेज पर देखें।' },
      { q: 'रमज़ान पर क्या मैसेज भेजें?', a: 'चाँद दिखने पर "रमज़ान का चाँद मुबारक", पहली सुबह "पहला रोज़ा मुबारक" और महीने भर "रमज़ान करीम" या "अल्लाह आपके रोज़े क़ुबूल करे" जैसे दुआ वाले संदेश अच्छे रहते हैं। दुआओं में याद रखने की गुज़ारिश जोड़ना एक प्यारी परंपरा है।' },
      { q: 'क्या इन संदेशों को कॉपी कर सकते हैं?', a: 'हाँ, ये सब हमारे अपने लिखे हैं। आप इन्हें मुफ़्त कॉपी करके WhatsApp, Instagram या SMS पर भेज सकते हैं। "दोनों कॉपी करें" से हिंदी और English एक साथ कॉपी होती है।' },
    ],
  },
];

// ---- en / hinglish / bn text (content[L].wishes[slug])
export const WISHES_JAN2_I18N = {
  en: {
    'shab-e-meraj': {
      name: 'Shab-e-Meraj Mubarak 2027',
      greet: 'Shab-e-Meraj Mubarak',
      intro: 'Shab-e-Meraj (Shab-e-Miraj) is observed on the night of 27 Rajab. In 2027 (27 Rajab 1448) it is expected around 4–6 January — the exact date depends on the moon, so check with your mosque. Here are 30+ fresh Shab-e-Meraj wishes for family and friends, messages with a dua and short status lines, every one in Hindi and English.',
      about: [
        'The night is called Isra and Mi’raj in Arabic. Isra means the night journey — Muslims believe that on this night the Prophet Muhammad ﷺ was taken from Masjid al-Haram in Makkah to Masjid al-Aqsa in Jerusalem. Mi’raj means the ascent — the journey from there through the heavens. The journey is mentioned in the first verse of Surah Bani Isra’il (Surah al-Isra) in the Quran.',
        'The best-known teaching linked to this night is that the five daily prayers were given to the Muslim community on this occasion. So many people treat the night as a reminder of the value of salah and make an intention to pray regularly.',
        'In India, Pakistan and Bangladesh many people spend the night of 27 Rajab in voluntary prayer, Quran recitation, durood and dua, and some fast the next day. Scholars hold different views on the exact date of the Mi’raj and on special worship for this night — some mark it specially, others advise worship as on any other night. Ask a scholar you trust and respect other views.',
        'Keep a Shab-e-Meraj message simple and prayerful — a reminder of salah, Allah’s mercy and a request to be remembered in duas. Avoid crackers and noise; it is a night of calm. After Rajab come Sha’ban and then Ramadan, so many people begin preparing for Ramadan from here.',
      ],
      moreWishes: [
        'May the night of Mi’raj bring forgiveness, barakah and a fresh start for you. Shab-e-Meraj Mubarak.',
        'O Allah, fill our hearts with light and keep us on the straight path. Ameen.',
      ],
      faq: [
        { q: 'When is Shab-e-Meraj 2027?', a: 'On the night of 27 Rajab 1448, expected around 4–6 January 2027. The Islamic date changes at Maghrib, so the night begins on the evening before. The exact date depends on the moon — check with your mosque or local moon-sighting committee.' },
        { q: 'What does Shab-e-Meraj mean?', a: '“Shab” means night and “Meraj” means ascent. The night has two parts: Isra, the night journey from Makkah to Masjid al-Aqsa in Jerusalem, and Mi’raj, the journey from there through the heavens. The five daily prayers were made obligatory on this occasion.' },
        { q: 'What do people do on Shab-e-Meraj?', a: 'Many offer voluntary prayers, recite the Quran, send durood and make dua, and some fast the next day. Scholars differ on special worship for this night, so ask a scholar of your school of thought and respect the practice of others.' },
        { q: 'What message should I send on Shab-e-Meraj?', a: 'A short message with a dua works best, such as: “Shab-e-Meraj Mubarak! May Allah help us keep all five prayers. Please remember us in your duas.” There are dua messages for elders and short status lines below.' },
        { q: 'Can I copy these messages?', a: 'Yes. They are written by us and free to copy for WhatsApp, Instagram or SMS. “Copy both” copies the Hindi and English lines together.' },
      ],
    },
    'happy-guru-gobind-singh-jayanti': {
      name: 'Happy Guru Gobind Singh Jayanti 2027',
      greet: 'a blessed Guru Gobind Singh Ji Prakash Purab',
      intro: 'Guru Gobind Singh Jayanti (Prakash Purab) 2027 is on Friday, 15 January — this is the panchang date (Paush Shukla Saptami); by the Nanakshahi calendar it is 5 January, so check your gurdwara’s date. Here are 30+ fresh wishes for the tenth Guru’s Prakash Purab — for family, friends, office and short status lines, every one in Hindi and English.',
      about: [
        'Guru Gobind Singh Ji was the tenth Guru of the Sikhs. He was born in 1666 at Patna Sahib in Bihar. After the martyrdom of his father, the ninth Guru Tegh Bahadur Ji, in 1675, he became Guru at just nine years of age. He was a warrior, a poet and a scholar of many languages.',
        'On Baisakhi 1699 at Anandpur Sahib, Guru Ji founded the Khalsa. He gave amrit to the Panj Pyare and then took amrit from them himself — to show that the Guru and the Sikh are equal. The five Ks of the Khalsa — kesh, kangha, kara, kachera and kirpan — come from this. Before he passed away in 1708 he declared the Guru Granth Sahib the eternal Guru.',
        'On Prakash Purab, gurdwaras hold Akhand Path, kirtan and ardas; a Nagar Kirtan led by the Panj Pyare goes out the day before, and everyone sits together in the langar. Patna Sahib, Anandpur Sahib and Hazur Sahib (Nanded) are especially lively. Many people do seva on this day — helping in the langar, looking after shoes or helping those in need.',
        'About the date: by the panchang, Prakash Purab falls on Paush Shukla Saptami, so the English date changes every year — in 2027 it is 15 January. In the Nanakshahi calendar it stays on 5 January every year. A message that begins with “Waheguru Ji Ka Khalsa, Waheguru Ji Ki Fateh” and adds one line about Guru Ji’s teaching — courage, equality and seva — feels right.',
      ],
      moreWishes: [
        'May the kirtan’s sweetness, the langar’s seva and the ardas’s peace fill your life this Gurpurab.',
        'May Guru Gobind Singh Ji give you the strength to stay fearless in every difficulty. Happy Prakash Purab!',
      ],
      faq: [
        { q: 'When is Guru Gobind Singh Jayanti 2027?', a: 'By the panchang it is on Friday, 15 January 2027 (Paush Shukla Saptami). By the Nanakshahi calendar, Prakash Purab falls on 5 January every year. Gurdwaras follow different dates, so check with yours.' },
        { q: 'Who was Guru Gobind Singh Ji?', a: 'He was the tenth Sikh Guru, born in 1666 at Patna Sahib. He founded the Khalsa in 1699 and declared the Guru Granth Sahib the eternal Guru. Courage, equality and seva are at the heart of his teaching.' },
        { q: 'What do people do on Prakash Purab?', a: 'Gurdwaras hold Akhand Path, kirtan and ardas; a Nagar Kirtan goes out the day before and langar is served all day. People visit the gurdwara, do seva and greet one another.' },
        { q: 'What message should I send on Gurpurab?', a: 'Begin with “Waheguru Ji Ka Khalsa, Waheguru Ji Ki Fateh” and add a short blessing, such as: “Warm greetings on Guru Gobind Singh Ji’s Prakash Purab — may Guru Sahib bless everyone with chardi kala.” Short, dignified office messages are below.' },
        { q: 'Can I copy these wishes?', a: 'Yes. They are written by us and free to copy for WhatsApp, Instagram or SMS. To make a card with your name, use the “Make your wish” button.' },
      ],
    },
    'happy-vasant-panchami': {
      name: 'Happy Vasant Panchami 2027',
      greet: 'a very Happy Vasant Panchami',
      intro: 'Vasant (Basant) Panchami 2027 is on Thursday, 11 February. It is also Saraswati Puja — the worship of Maa Saraswati, goddess of learning, music and art — with yellow clothes, yellow sweets and mustard in bloom. Here are 30+ fresh Vasant Panchami wishes for family, friends, office, students and short status lines, every one in Hindi and English.',
      about: [
        'Vasant Panchami falls on the fifth day of the bright half of the month of Magh. It is seen as the sign that spring has arrived — the cold softens, mustard fields turn yellow and mango trees begin to flower. That is why yellow is the colour of the day.',
        'On this day Maa Saraswati is worshipped as the goddess of learning, speech, music and art. In schools and homes, books, pens and musical instruments are placed before her image, and yellow flowers and yellow sweet rice or boondi are offered. Many families have a young child write their first letters on this day, a custom called Vidyarambh.',
        'Bengal, Bihar, Odisha and Assam celebrate Saraswati Puja in a big way — schools and colleges set up pandals, students in yellow offer anjali, and in Bengal children have their “hate khori” (first writing). In Punjab and nearby areas, flying kites on Basant is a tradition.',
        'Link a Vasant Panchami message to learning, new beginnings and kind speech — exam wishes for students, the joy of spring for family and the spirit of learning for the office. Puja, aarti and speech pages are in the links below; to make a card with your name, use the “Make your wish” button.',
      ],
      moreWishes: [
        'May your mind bloom like mustard flowers and your words carry the sweetness of spring. Happy Basant Panchami!',
        'Yellow clothes, sweet rice and Saraswati Vandana — may this festive joy stay in your home.',
      ],
      faq: [
        { q: 'When is Vasant Panchami 2027?', a: 'Vasant Panchami is on Thursday, 11 February 2027. It is the fifth day of the bright half of Magh, and Saraswati Puja is held on the same day. Check your local panchang for the puja muhurat.' },
        { q: 'Why is Vasant Panchami celebrated?', a: 'It welcomes the spring season and is the day of worship of Maa Saraswati, the goddess of learning. People pray for knowledge, good speech and progress in the arts.' },
        { q: 'Why do people wear yellow on Vasant Panchami?', a: 'Mustard flowers bloom in the fields at this time, and yellow stands for spring, light and joy. So people wear yellow and make yellow sweet rice, saffron kheer or boondi.' },
        { q: 'What should I send to students and teachers?', a: 'For students, exam and study wishes such as “May Maa Saraswati help you succeed in every exam”; for teachers, a thank-you such as “You are Saraswati’s blessing for us.” More messages like these are below.' },
        { q: 'Can I copy these wishes?', a: 'Yes. They are written by us and free to copy for WhatsApp, Instagram or SMS. “Copy both” copies the Hindi and English lines together.' },
      ],
    },
    'happy-maha-shivratri': {
      name: 'Happy Maha Shivratri 2027',
      greet: 'a blessed Maha Shivratri',
      intro: 'Maha Shivratri 2027 is on Saturday, 6 March. It is the greatest night of Lord Shiva — fasting, a night-long vigil, water, milk and bel leaves on the Shivling, and the chant “Om Namah Shivaya”. Here are 30+ fresh Maha Shivratri wishes for family, friends, office and short status lines, every one in Hindi and English, ready to copy and send.',
      about: [
        'Maha Shivratri falls on Krishna Chaturdashi of the month of Phalgun (in the amanta calendar of south and west India the same tithi is counted in Magh, but the day is the same). Every month has a Shivratri on Krishna Chaturdashi, but this one is the greatest of the year — hence “Maha” Shivratri.',
        'Many beliefs are linked to this night — many people see it as the night of Shiva and Parvati’s wedding, and in several traditions it is the night Shiva appeared as a jyotirlinga, a pillar of light. The stories differ from region to region, but the feeling is the same: devotion to Shiva, self-restraint and inner peace.',
        'Devotees fast through the day, offer water, milk, bel leaves, dhatura and flowers on the Shivling and worship in each of the four quarters of the night. Many keep a vigil all night and sing bhajans. Kashi Vishwanath, Mahakal in Ujjain and the twelve jyotirlingas draw huge crowds. The fast is broken the next morning; check your panchang for the exact time.',
        'Keep a Maha Shivratri message calm and devotional — “Har Har Mahadev” or “Om Namah Shivaya” with a short prayer is enough. Wish strength to those who are fasting and send elders a message with your pranam. Shiv Ji’s aarti and full festival details are in the links below.',
      ],
      moreWishes: [
        'Let go of ego and choose simplicity — that is Mahadev’s greatest lesson. Happy Maha Shivratri.',
        'May Bhole Baba take away your worries and fill you with courage. Har Har Mahadev!',
      ],
      faq: [
        { q: 'When is Maha Shivratri 2027?', a: 'Maha Shivratri is on Saturday, 6 March 2027. The main puja is at night (Nishita kaal) and the fast is broken the next morning. Check your city’s panchang for the puja and parana times.' },
        { q: 'Why is Maha Shivratri celebrated?', a: 'Many believe it is the night of Shiva and Parvati’s wedding, and in several traditions it is the night Shiva appeared as a jyotirlinga. It is a night of devotion, self-restraint and meditation.' },
        { q: 'What do people do on Maha Shivratri?', a: 'People fast, offer water, milk, bel leaves and flowers on the Shivling, chant “Om Namah Shivaya”, worship in the four quarters of the night and keep a vigil. Temples hold bhajans and kirtan.' },
        { q: 'What message should I send on Maha Shivratri?', a: 'A short, devotional one, such as: “Happy Maha Shivratri! May Bholenath keep your home full of peace and joy. Har Har Mahadev!” Dignified office messages and short status lines are below.' },
        { q: 'Can I copy these wishes?', a: 'Yes. They are written by us and free to copy for WhatsApp, Instagram or SMS. To make a card with your name, use the “Make your wish” button.' },
      ],
    },
    'ramzan-mubarak': {
      name: 'Ramadan Mubarak 2027',
      greet: 'Ramadan Mubarak',
      intro: 'Ramadan 1448 is expected to begin around 8–9 February 2027 — the first fast is kept the morning after the Ramadan moon is sighted, so check the date with your mosque or moon-sighting committee. Here are 35+ fresh Ramadan Mubarak wishes: Chaand Mubarak, first roza, sehri and iftar, family, friends, dua messages and short status lines — every one in Hindi and English.',
      about: [
        'Ramadan is the ninth month of the Islamic (Hijri) calendar and comes after Sha’ban. Muslims believe the revelation of the Quran began in this month. Fasts are kept for the whole month — no food or drink from before Fajr until sunset (Maghrib), along with trying to guard the tongue, the eyes and one’s temper.',
        'The fasting day begins with sehri, a light meal before Fajr, and ends with iftar in the evening, which in many homes starts with dates and water. At night, after Isha, Taraweeh prayers are held. There are exemptions and rules for the sick, travellers, the elderly and some other situations — ask a scholar about these.',
        'In the last ten days of Ramadan people seek Laylat al-Qadr (Shab-e-Qadr), which the Quran calls better than a thousand months. In this month people give zakat and sadaqah, pay fitra before Eid and share iftar with neighbours and those in need. The month ends with Eid al-Fitr, expected around 10 March 2027, depending on the moon.',
        'The Ramadan moon is looked for on the evening of 29 Sha’ban; if it is not seen, Sha’ban completes 30 days. So the first fast can differ by a day between cities and countries — rather than arguing, follow your mosque’s announcement. When you send a greeting, add a dua to “Ramadan Mubarak” or “Ramadan Kareem” and ask to be remembered in duas.',
      ],
      moreWishes: [
        'Quran recitation, the glow of Taraweeh and the smell of iftar — may this Ramadan be special for you.',
        'May Allah forgive our sins in this blessed month and make us better people. Ramadan Mubarak.',
      ],
      faq: [
        { q: 'When will Ramadan 2027 begin?', a: 'When the moon is sighted. Ramadan 1448 is expected to begin around 8–9 February 2027, so the first fast may be on 8 or 9 February. The moon is looked for on the evening of 29 Sha’ban — check with your mosque or moon-sighting committee. Eid al-Fitr is expected around 10 March 2027.' },
        { q: 'What is the meaning and importance of Ramadan?', a: 'Ramadan is the ninth month of the Hijri calendar, in which the revelation of the Quran began. Fasting in this month is one of the five pillars of Islam. It is a month of patience, worship, forgiveness and helping others.' },
        { q: 'What are sehri and iftar?', a: 'Sehri is the meal before Fajr, after which the fast begins. Iftar is breaking the fast at sunset (Maghrib), often with dates and water. See the sehri and iftar times for your city on our Ramadan timetable page.' },
        { q: 'What message should I send for Ramadan?', a: '“Ramadan Chaand Mubarak” when the moon is seen, “Happy first roza” on the first morning, and “Ramadan Kareem” or “May Allah accept your fasts” through the month. Asking to be remembered in duas is a lovely tradition.' },
        { q: 'Can I copy these messages?', a: 'Yes. They are written by us and free to copy for WhatsApp, Instagram or SMS. “Copy both” copies the Hindi and English lines together.' },
      ],
    },
  },
  hinglish: {
    'shab-e-meraj': {
      name: 'Shab-e-Meraj Mubarak 2027',
      greet: 'Shab-e-Meraj ki mubarakbaad',
      intro: 'Shab-e-Meraj (Shab-e-Miraj) Rajab mahine ki 27vi raat ko manayi jaati hai. 2027 mein yeh raat 27 Rajab 1448 Hijri ko, lagbhag 4 se 6 January ke beech padne ka anumaan hai — sahi tareekh chaand par nirbhar hai, isliye apni masjid se pooch lein. Yahan Shab-e-Meraj ki 30+ nayi mubarakbaad hain: family, doston, dua wale messages aur chhote status, har ek Hindi aur English mein.',
      about: [
        'Meraj ki raat ko Arabi mein "Isra aur Meraj" kehte hain. "Isra" ka matlab hai raat ka safar — Musalmanon ka aqeeda hai ki is raat Paighambar Muhammad ﷺ ko Makkah ki Masjid-e-Haram se Yerushalem ki Masjid-e-Aqsa tak le jaaya gaya. "Meraj" ka matlab hai upar chadhna — wahan se aasmanon ka safar. Is safar ka zikr Quran ki Surah Bani Israil (Surah al-Isra) ki pehli aayat mein hai.',
        'Is raat se judi sabse jaani-maani baat yeh hai ki isi mauqe par ummat ko paanch waqt ki namaz ka tohfa mila. Isliye bahut se log is raat ko namaz ki ahmiyat yaad karne ka mauqa maante hain aur namazon ko paabandi se padhne ka iraada karte hain.',
        'Bharat, Pakistan aur Bangladesh mein bahut se log 27 Rajab ki raat nafl namaz, Quran ki tilawat, durood aur dua mein guzaarte hain, aur kuch log agle din roza rakhte hain. Ulema ke beech Meraj ki sahi tareekh aur is raat ki khaas ibaadat ko lekar alag-alag raay hai. Apne maslak ke aalim se poochein aur doosron ki raay ka ehtaraam karein.',
        'Shab-e-Meraj ka message saada aur dua wala rakhein — namaz ki yaad, Allah ki rehmat aur duaon mein yaad rakhne ki guzarish. Patakhon aur shor-sharabe se bachein; yeh sukoon ki raat hai. Rajab ke baad Shaban aur phir Ramzan aata hai, isliye bahut se log yahin se Ramzan ki taiyari shuru kar dete hain.',
      ],
      wishes: [
        'Shab-e-Meraj Mubarak! Allah humein paanchon waqt ki namaz paabandi se padhne ki taufeeq de. Aameen.',
        'Is mubarak raat mein Allah aapki har nek dua qubool kare aur aapke ghar ko rehmat se bhar de.',
        'Meraj ki raat yaad dilati hai ki namaz Allah ka tohfa hai. Aapko Shab-e-Meraj Mubarak.',
        'Allah aapko aur aapke ghar walon ko sehat, sukoon aur imaan ki daulat ata kare.',
        'Aaj ki raat duaon mein humein bhi yaad rakhiyega. Shab-e-Meraj ki mubarakbaad.',
        'Ya Allah, hamare dilon ko noor se bhar de aur humein seedhe raaste par qaayam rakh. Aameen.',
        'Meraj ki yeh raat aapke liye maafi, barkat aur nayi shuruaat lekar aaye.',
        'Rajab ke baad Shaban, phir Ramzan — Allah humein sehat ke saath Ramzan tak pahunchaye.',
      ],
      faq: [
        { q: 'Shab-e-Meraj 2027 kab hai?', a: '27 Rajab 1448 Hijri ki raat ko, jo 2027 mein lagbhag 4 se 6 January ke beech padne ka anumaan hai. Islami tareekh Maghrib se badalti hai, isliye raat ek shaam pehle shuru hoti hai. Sahi tareekh apni masjid ya Ruyat-e-Hilal committee se poochein.' },
        { q: 'Shab-e-Meraj ka matlab kya hai?', a: '"Shab" yaani raat aur "Meraj" yaani upar chadhna. Isra — Makkah se Masjid-e-Aqsa tak raat ka safar, aur Meraj — wahan se aasmanon ka safar. Isi mauqe par paanch waqt ki namaz farz hui.' },
        { q: 'Shab-e-Meraj mein log kya karte hain?', a: 'Bahut se log nafl namaz, Quran ki tilawat, durood aur dua karte hain, aur kuch log agle din roza rakhte hain. Ulema ke beech khaas ibaadat ko lekar alag raay hai, isliye apne maslak ke aalim se poochein.' },
        { q: 'Shab-e-Meraj par kya message bhejein?', a: 'Chhota aur dua wala message, jaise: "Shab-e-Meraj Mubarak! Allah humein paanchon waqt ki namaz ki taufeeq de. Duaon mein yaad rakhiyega."' },
        { q: 'Kya in messages ko copy kar sakte hain?', a: 'Haan, yeh sab hamare apne likhe hain. Aap inhe free copy karke WhatsApp, Instagram ya SMS par bhej sakte hain.' },
      ],
    },
    'happy-guru-gobind-singh-jayanti': {
      name: 'Happy Guru Gobind Singh Jayanti 2027',
      greet: 'Guru Gobind Singh Ji de Prakash Purab diyan lakh-lakh vadhaiyan',
      intro: 'Guru Gobind Singh Jayanti (Prakash Purab) 2027 mein Shukravaar, 15 January ko hai — yeh panchang (Paush Shukla Saptami) ki tareekh hai; Nanakshahi calendar ke hisaab se yeh 5 January ko aati hai, isliye apne gurudware ki tareekh dekh lein. Yahan Dasve Guru ke Prakash Purab ki 30+ nayi wishes hain — family, doston, office aur chhote status ke liye, har ek Hindi aur English mein.',
      about: [
        'Guru Gobind Singh Ji Sikhon ke dasve Guru the. Unka janm 1666 mein Patna Sahib (Bihar) mein hua. Unke pita, nauve Guru Tegh Bahadur Ji ki 1675 mein shahadat ke baad, sirf nau saal ki umar mein unhone guru gaddi sambhali. Woh yoddha, kavi aur kai bhashaon ke jaankar the.',
        '1699 ki Baisakhi par Anandpur Sahib mein Guru Ji ne Khalsa Panth ki sthapna ki. Unhone Panj Pyaron ko amrit chhakaya aur phir khud unse amrit liya — yeh dikhane ke liye ki Guru aur Sikh barabar hain. Panj Kakar — kesh, kangha, kada, kachera aur kirpan — isi se jude hain. 1708 mein jyoti-jot samane se pehle unhone Guru Granth Sahib ko hamesha ke liye Guru ghoshit kiya.',
        'Prakash Purab par gurudwaron mein Akhand Path, kirtan aur ardaas hoti hai, ek din pehle Nagar Kirtan nikalta hai jismein Panj Pyare aage chalte hain, aur langar mein har koi saath baithkar khaata hai. Patna Sahib, Anandpur Sahib aur Hazur Sahib (Nanded) mein khaas raunak hoti hai. Kai log is din seva karte hain.',
        'Tareekh ke baare mein: panchang ke hisaab se Prakash Purab Paush Shukla Saptami ko aata hai, isliye English tareekh har saal badalti hai — 2027 mein yeh 15 January hai. Nanakshahi calendar mein yeh har saal 5 January ko rehta hai. Message "Waheguru Ji Ka Khalsa, Waheguru Ji Ki Fateh" se shuru karna aur Guru Ji ki seekh — himmat, barabari aur seva — ki ek baat jodna achha lagta hai.',
      ],
      wishes: [
        'Guru Gobind Singh Ji de Prakash Purab diyan lakh-lakh vadhaiyan! Guru Sahib aapko himmat, sachchai aur chardi kala bakhshein.',
        'Waheguru Ji Ka Khalsa, Waheguru Ji Ki Fateh! Aapko aur aapke parivaar ko Gurpurab ki badhai.',
        'Dasve Patshah ki seekh humein sikhaye ki sach ke liye datkar khade rehna hi asli bahaduri hai.',
        'Guru Ji ne sabko barabar maana — aaiye, aaj langar ki tarah dil bhi sabke liye kholein.',
        'Aapke ghar mein Waheguru ki mehar bani rahe aur har kaam mein chardi kala rahe. Gurpurab ki badhai!',
        'Sahibzadon ki qurbani aur Guru Ji ka hausla humein hamesha raah dikhaye. Prakash Purab mubarak.',
        'Kirtan ki mithaas, langar ki seva aur ardaas ki shanti — is Gurpurab aapke jeevan mein teenon bhari rahein.',
        'Guru Gobind Singh Ji aapko har mushkil mein nidar rehne ki taaqat dein. Lakh-lakh vadhaiyan!',
      ],
      faq: [
        { q: 'Guru Gobind Singh Jayanti 2027 kab hai?', a: 'Panchang ke hisaab se Shukravaar, 15 January 2027 ko (Paush Shukla Saptami). Nanakshahi calendar ke hisaab se Prakash Purab har saal 5 January ko aata hai. Apne gurudware se tareekh pooch lein.' },
        { q: 'Guru Gobind Singh Ji kaun the?', a: 'Woh Sikhon ke dasve Guru the, jinka janm 1666 mein Patna Sahib mein hua. Unhone 1699 mein Khalsa Panth ki sthapna ki aur Guru Granth Sahib ko hamesha ke liye Guru ghoshit kiya.' },
        { q: 'Prakash Purab par kya karte hain?', a: 'Gurudwaron mein Akhand Path, kirtan aur ardaas hoti hai; ek din pehle Nagar Kirtan nikalta hai aur poore din langar chalta hai. Log gurudware jaate hain aur seva karte hain.' },
        { q: 'Gurpurab par kya message bhejein?', a: '"Waheguru Ji Ka Khalsa, Waheguru Ji Ki Fateh" se shuru karke ek chhoti dua jodein, jaise: "Prakash Purab diyan lakh-lakh vadhaiyan, Guru Sahib sabko chardi kala bakhshein."' },
        { q: 'Kya in wishes ko copy kar sakte hain?', a: 'Haan, yeh sab hamari apni likhi hain. Aap inhe free copy karke WhatsApp, Instagram ya SMS par bhej sakte hain.' },
      ],
    },
    'happy-vasant-panchami': {
      name: 'Happy Vasant Panchami 2027',
      greet: 'Vasant Panchami aur Saraswati Puja ki haardik shubhkamnayein',
      intro: 'Vasant Panchami (Basant Panchami) 2027 Guruvaar, 11 February ko hai. Isi din Saraswati Puja hoti hai — gyaan, sangeet aur kala ki devi Maa Saraswati ki puja, peele kapde, peele pakwan aur kheton mein khili sarson. Yahan Vasant Panchami ki 30+ nayi wishes hain — family, doston, office, students aur chhote status ke liye, har ek Hindi aur English mein.',
      about: [
        'Vasant Panchami Magh mahine ke Shukla Paksh ki Panchami ko manayi jaati hai. Ise vasant ritu ke aane ka sanket maana jaata hai — sardi halki hone lagti hai, kheton mein sarson peeli ho jaati hai aur aam par baur aane lagte hain. Isiliye is din peele rang ka khaas mahatva hai.',
        'Is din Maa Saraswati ki puja hoti hai, jinhe vidya, vaani, sangeet aur kala ki devi maana jaata hai. Schools aur gharon mein unki moorti ya tasveer ke saamne kitaabein, kalam aur vaadya rakhe jaate hain, peele phool aur peele meethe chawal ya boondi ka bhog lagta hai. Kai parivaar isi din chhote bachchon ko pehla akshar likhwate hain, jise Vidyarambh kehte hain.',
        'Bengal, Bihar, Odisha aur Assam mein Saraswati Puja badi dhoom se hoti hai — school-collegon mein pandal sajte hain, students peele kapdon mein anjali dete hain aur Bengal mein bachchon ki "hate khori" (pehli likhai) hoti hai. Punjab mein Basant par patang udane ki parampara hai.',
        'Vasant Panchami ka message padhai, nayi shuruaat aur meethi vaani se jodein — students ke liye exam ki shubhkamna, family ke liye vasant ki khushi aur office ke liye seekhte rehne ki baat. Puja, aarti aur speech ke pages neeche ke links mein hain.',
      ],
      wishes: [
        'Vasant Panchami ki haardik shubhkamnayein! Maa Saraswati aapko gyaan, achhi vaani aur sahi raah dikhayein.',
        'Sarson ke peele khet, halki dhoop aur nayi ummeedein — aapko Basant Panchami mubarak!',
        'Aapki kitaabon mein samajh, kalam mein taaqat aur man mein lagan hamesha bani rahe.',
        'Jaise vasant mein har ped par nayi pattiyan aati hain, waise hi aapke jeevan mein nayi khushiyan aayein.',
        'Maa Sharde ki kripa se is saal ki har pariksha mein aap achha karein. Happy Vasant Panchami!',
        'Peela rang, meethe chawal aur Saraswati Vandana — tyohaar ki yeh khushi aapke ghar mein bani rahe.',
        'Aapka man sarson ke phool jaisa khila rahe aur baaton mein vasant ki mithaas ho.',
        'Seekhna kabhi band na ho — Maa Saraswati aapko har din kuch naya seekhne ki prerna dein.',
      ],
      faq: [
        { q: 'Vasant Panchami 2027 kab hai?', a: 'Vasant Panchami Guruvaar, 11 February 2027 ko hai. Yeh Magh Shukla Panchami hai; isi din Saraswati Puja bhi hoti hai. Puja ka muhurat apne local panchang mein dekhein.' },
        { q: 'Vasant Panchami kyun manate hain?', a: 'Yeh vasant ritu ke aane ka swagat hai aur vidya ki devi Maa Saraswati ki puja ka din hai. Log gyaan, achhi vaani aur kala mein aage badhne ki prarthana karte hain.' },
        { q: 'Vasant Panchami par peela rang kyun pehente hain?', a: 'Is samay kheton mein sarson ke peele phool khilte hain, aur peela rang vasant, ujaale aur khushi ka prateek hai. Isliye log peele kapde pehente hain aur peele meethe chawal ya boondi banate hain.' },
        { q: 'Students aur teachers ko kya message bhejein?', a: 'Students ko exam ki shubhkamna, jaise "Maa Saraswati ki kripa se har pariksha mein safal ho", aur teachers ko dhanyavaad ke saath "Aap hamare liye Saraswati ka aashirvaad hain".' },
        { q: 'Kya in wishes ko copy kar sakte hain?', a: 'Haan, yeh sab hamari apni likhi hain. Aap inhe free copy karke WhatsApp, Instagram ya SMS par bhej sakte hain.' },
      ],
    },
    'happy-maha-shivratri': {
      name: 'Happy Maha Shivratri 2027',
      greet: 'Mahashivratri ki haardik shubhkamnayein',
      intro: 'Mahashivratri 2027 Shanivaar, 6 March ko hai. Yeh Bhagwan Shiv ki sabse badi raat maani jaati hai — vrat, raat bhar jaagran, Shivling par jal, doodh aur belpatra, aur "Om Namah Shivaya" ka jaap. Yahan Mahashivratri ki 30+ nayi wishes hain — family, doston, office aur chhote status ke liye, har ek Hindi aur English mein.',
      about: [
        'Mahashivratri Phalgun mahine ki Krishna Chaturdashi ko manayi jaati hai (dakshin aur paschim Bharat ke amanta panchang mein yahi tithi Magh mein gini jaati hai, par din wahi rehta hai). Har mahine masik Shivratri hoti hai, par saal ki yeh Shivratri sabse badi maani jaati hai, isliye ise "Maha" Shivratri kehte hain.',
        'Is raat se kai maanyataayein judi hain — bahut se log ise Shiv aur Parvati ke vivah ki raat maante hain, aur kai paramparaon mein ise woh raat maana jaata hai jab Shiv jyotirling ke roop mein prakat hue. Kahaniyan alag hain, par bhaav ek hai: Shiv bhakti, sanyam aur andar ki shanti.',
        'Bhakt din bhar vrat rakhte hain, mandiron mein Shivling par jal, doodh, belpatra, dhatura aur phool chadhate hain aur raat ke chaaron prahar mein puja karte hain. Bahut se log poori raat jaagran karte hain. Kashi Vishwanath, Ujjain ke Mahakal aur baarah jyotirlingon par bhaari bheed hoti hai. Vrat agle din subah khola jaata hai.',
        'Mahashivratri ka message shaant aur bhakti wala rakhein — "Har Har Mahadev" ya "Om Namah Shivaya" ke saath ek chhoti prarthana kaafi hai. Vrat rakhne walon ko himmat ki shubhkamna dein aur buzurgon ko pranaam ke saath message bhejein.',
      ],
      wishes: [
        'Mahashivratri ki haardik shubhkamnayein! Bholenath aapke ghar mein sukh, shanti aur sehat banaye rakhein. Har Har Mahadev!',
        'Om Namah Shivaya! Is paavan raat Mahadev aapki har sachchi prarthana sunein.',
        'Shiv ka dhyaan, man mein shanti aur jeevan mein santulan — aapko Mahashivratri ki badhai!',
        'Jaise Shivling par jal ki dhaara behti hai, waise hi aapke jeevan mein khushiyan behti rahein.',
        'Bhole Baba aapki har pareshani har lein aur aapko himmat se bhar dein.',
        'Vrat rakhne wale sabhi bhakton ko shakti mile aur jaagran ki raat bhakti se bhari rahe.',
        'Shiv aur Parvati ka aashirvaad aapke parivaar mein prem aur ekta banaye rakhe.',
        'Ahankaar chhodein, saadgi apnayein — yahi Mahadev ki sabse badi seekh hai.',
      ],
      faq: [
        { q: 'Mahashivratri 2027 kab hai?', a: 'Mahashivratri Shanivaar, 6 March 2027 ko hai. Mukhya puja raat mein (Nishita kaal) hoti hai aur vrat agle din subah khola jaata hai. Sahi samay apne shehar ke panchang mein dekhein.' },
        { q: 'Mahashivratri kyun manate hain?', a: 'Bahut se log ise Shiv aur Parvati ke vivah ki raat maante hain, aur kai paramparaon mein ise woh raat maana jaata hai jab Shiv jyotirling ke roop mein prakat hue.' },
        { q: 'Mahashivratri par kya karte hain?', a: 'Log vrat rakhte hain, Shivling par jal, doodh, belpatra aur phool chadhate hain, "Om Namah Shivaya" ka jaap karte hain, chaaron prahar mein puja aur jaagran karte hain.' },
        { q: 'Mahashivratri par kya message bhejein?', a: 'Chhota aur bhakti wala, jaise: "Mahashivratri ki haardik shubhkamnayein! Bholenath aapke ghar mein sukh-shanti banaye rakhein. Har Har Mahadev!"' },
        { q: 'Kya in wishes ko copy kar sakte hain?', a: 'Haan, yeh sab hamari apni likhi hain. Aap inhe free copy karke WhatsApp, Instagram ya SMS par bhej sakte hain.' },
      ],
    },
    'ramzan-mubarak': {
      name: 'Ramzan Mubarak 2027',
      greet: 'Ramzan Mubarak',
      intro: 'Ramzan 1448 Hijri 2027 mein lagbhag 8–9 February se shuru hone ka anumaan hai — Ramzan ka chaand dikhne par pehla roza agli subah se hota hai, isliye sahi tareekh apni masjid ya Ruyat-e-Hilal committee se poochein. Yahan Ramzan Mubarak ki 35+ nayi mubarakbaad hain: Chaand Mubarak, pehla roza, sehri-iftar, family, doston, dua wale messages aur chhote status — har ek Hindi aur English mein.',
      about: [
        'Ramzan Islami (Hijri) calendar ka nauva mahina hai, jo Shaban ke baad aata hai. Musalmanon ka aqeeda hai ki isi mahine mein Quran naazil hona shuru hua. Is poore mahine roze rakhe jaate hain — Fajr se pehle se lekar suraj doobne (Maghrib) tak khana-peena chhodkar, saath mein zabaan, nazar aur gusse par bhi qaabu rakhne ki koshish ki jaati hai.',
        'Roze ka din sehri se shuru hota hai — Fajr se pehle ka halka khana — aur shaam ko iftar par khulta hai, jo bahut se gharon mein khajoor aur paani se shuru hota hai. Raat ko Isha ke baad Taraweeh ki namaz hoti hai. Beemar, safar karne wale, buzurg aur kuch aur haalat walon ke liye chhoot aur uske niyam hain, jinke baare mein aalim se poochna chahiye.',
        'Ramzan ke aakhri das dinon mein Shab-e-Qadr ki talaash ki jaati hai, jise Quran mein hazaar mahinon se behtar raat kaha gaya hai. Is mahine log zakat aur sadqa dete hain, Eid se pehle fitra ada karte hain aur padosiyon aur zarooratmandon ke saath iftar baantte hain. Mahina Eid-ul-Fitr par poora hota hai, jo 2027 mein lagbhag 10 March ko hone ka anumaan hai.',
        'Ramzan ka chaand 29 Shaban ki shaam dekha jaata hai; na dikhe to Shaban ke 30 din poore hote hain. Isliye alag-alag shehron aur deshon mein pehla roza ek din aage-peeche ho sakta hai — bahas ke bajaye apni masjid ke elaan ko maanein. Mubarakbaad bhejte waqt "Ramzan Mubarak" ya "Ramzan Kareem" ke saath dua jodein.',
      ],
      wishes: [
        'Ramzan Mubarak! Allah aapke roze, namazein aur duayein qubool kare. Aameen.',
        'Ramzan ka chaand mubarak ho! Yeh mahina aapke ghar mein rehmat, barkat aur sukoon laaye.',
        'Pehla roza mubarak! Allah aapko poore mahine sehat aur himmat ke saath roze rakhne ki taufeeq de.',
        'Aapki sehri mein barkat ho aur iftar mein ghar walon ka saath. Ramzan Kareem!',
        'Is mubarak mahine mein Allah hamare gunaah maaf kare aur humein nek banaye.',
        'Ramzan mein humein bhi apni duaon mein yaad rakhiyega. Aapko aur ghar walon ko Ramzan Mubarak!',
        'Quran ki tilawat, Taraweeh ki raunak aur iftar ki khushboo — yeh Ramzan aapke liye khaas ho.',
        'Jo bhooka hai uska khayal rakhna hi roze ki asli seekh hai. Ramzan Mubarak.',
      ],
      faq: [
        { q: 'Ramzan 2027 kab shuru hoga?', a: 'Chaand dikhne par. Anumaan hai ki Ramzan 1448 lagbhag 8–9 February 2027 ko shuru hoga, yaani pehla roza 8 ya 9 February ko ho sakta hai. Sahi tareekh apni masjid se poochein. Eid-ul-Fitr lagbhag 10 March 2027 ko hone ka anumaan hai.' },
        { q: 'Ramzan ka matlab aur ahmiyat kya hai?', a: 'Ramzan Hijri calendar ka nauva mahina hai, jismein Quran naazil hona shuru hua. Is mahine roze rakhna Islam ke paanch arkaan mein se ek hai. Yeh sabr, ibaadat, maafi aur doosron ki madad ka mahina hai.' },
        { q: 'Sehri aur iftar kya hai?', a: 'Sehri Fajr se pehle ka khana hai, jiske baad roza shuru hota hai. Iftar suraj doobne (Maghrib) par roza kholna hai, aksar khajoor aur paani se. Apne shehar ka samay hamare Ramzan time table page par dekhein.' },
        { q: 'Ramzan par kya message bhejein?', a: 'Chaand dikhne par "Ramzan ka chaand mubarak", pehli subah "Pehla roza mubarak" aur mahine bhar "Ramzan Kareem" ya "Allah aapke roze qubool kare" jaise dua wale messages.' },
        { q: 'Kya in messages ko copy kar sakte hain?', a: 'Haan, yeh sab hamare apne likhe hain. Aap inhe free copy karke WhatsApp, Instagram ya SMS par bhej sakte hain.' },
      ],
    },
  },
  bn: {
    'shab-e-meraj': {
      name: 'শবে মেরাজ মোবারক ২০২৭',
      greet: 'শবে মেরাজের মোবারকবাদ',
      intro: 'শবে মেরাজ রজব মাসের ২৭তম রাতে পালিত হয়। ২০২৭ সালে এই রাত ২৭ রজব ১৪৪৮ হিজরি, আনুমানিক ৪ থেকে ৬ জানুয়ারির মধ্যে পড়বে — সঠিক তারিখ চাঁদের ওপর নির্ভর করে, তাই নিজের মসজিদে জেনে নিন। এখানে শবে মেরাজের ৩০+ নতুন শুভেচ্ছা আছে: পরিবার, বন্ধু, দোয়ার বার্তা আর ছোট স্ট্যাটাস, প্রতিটি হিন্দি আর English-এ।',
      about: [
        'আরবিতে এই রাতকে "ইসরা ও মিরাজ" বলা হয়। "ইসরা" মানে রাতের সফর — মুসলমানদের বিশ্বাস, এই রাতে নবী মুহাম্মদ ﷺ-কে মক্কার মসজিদুল হারাম থেকে জেরুজালেমের মসজিদুল আকসায় নিয়ে যাওয়া হয়েছিল। "মিরাজ" মানে ঊর্ধ্বগমন — সেখান থেকে আসমানের সফর। কুরআনের সূরা বনী ইসরাইলের (সূরা আল-ইসরা) প্রথম আয়াতে এই সফরের উল্লেখ আছে।',
        'এই রাতের সবচেয়ে পরিচিত কথা হলো, এই উপলক্ষেই উম্মত পাঁচ ওয়াক্ত নামাজের উপহার পেয়েছিল। তাই অনেকে এই রাতকে নামাজের গুরুত্ব মনে করার সুযোগ হিসেবে দেখেন এবং নিয়মিত নামাজ পড়ার নিয়ত করেন।',
        'ভারত, পাকিস্তান আর বাংলাদেশে অনেকে ২৭ রজবের রাত নফল নামাজ, কুরআন তিলাওয়াত, দরুদ আর দোয়ায় কাটান, কেউ কেউ পরদিন রোজা রাখেন। মিরাজের সঠিক তারিখ আর এই রাতের বিশেষ ইবাদত নিয়ে আলেমদের মধ্যে ভিন্নমত আছে। নিজের মাযহাবের আলেমকে জিজ্ঞেস করুন এবং অন্যদের মতকে সম্মান করুন।',
        'শবে মেরাজের বার্তা সহজ আর দোয়াময় রাখুন — নামাজের কথা, আল্লাহর রহমত আর দোয়ায় মনে রাখার অনুরোধ। পটকা বা হইচই এড়িয়ে চলুন; এটা শান্তির রাত। রজবের পর শাবান, তারপর রমজান — তাই অনেকে এখান থেকেই রমজানের প্রস্তুতি শুরু করেন।',
      ],
      wishes: [
        'শবে মেরাজ মোবারক! আল্লাহ আমাদের পাঁচ ওয়াক্ত নামাজ নিয়মিত পড়ার তৌফিক দিন। আমিন।',
        'এই বরকতময় রাতে আল্লাহ আপনার প্রতিটি নেক দোয়া কবুল করুন।',
        'মেরাজের রাত মনে করিয়ে দেয়, নামাজ আল্লাহর উপহার। আপনাকে শবে মেরাজ মোবারক।',
        'আল্লাহ আপনাকে ও আপনার পরিবারকে সুস্থতা, শান্তি আর ঈমানের দৌলত দান করুন।',
        'আজ রাতে দোয়ায় আমাদেরও মনে রাখবেন। শবে মেরাজ মোবারক।',
        'হে আল্লাহ, আমাদের হৃদয় নূরে ভরে দিন আর সরল পথে অটল রাখুন। আমিন।',
        'মেরাজের এই রাত আপনার জন্য ক্ষমা, বরকত আর নতুন শুরু নিয়ে আসুক।',
        'রজবের পর শাবান, তারপর রমজান — আল্লাহ আমাদের সুস্থভাবে রমজান পর্যন্ত পৌঁছে দিন।',
      ],
      faq: [
        { q: 'শবে মেরাজ ২০২৭ কবে?', a: '২৭ রজব ১৪৪৮ হিজরির রাতে, যা ২০২৭ সালে আনুমানিক ৪ থেকে ৬ জানুয়ারির মধ্যে। ইসলামি তারিখ মাগরিব থেকে বদলায়, তাই রাত আগের সন্ধ্যায় শুরু হয়। সঠিক তারিখ নিজের মসজিদে জেনে নিন।' },
        { q: 'শবে মেরাজ মানে কী?', a: '"শব" মানে রাত আর "মেরাজ" মানে ঊর্ধ্বগমন। ইসরা — মক্কা থেকে মসজিদুল আকসা পর্যন্ত রাতের সফর, আর মিরাজ — সেখান থেকে আসমানের সফর। এই উপলক্ষেই পাঁচ ওয়াক্ত নামাজ ফরজ হয়।' },
        { q: 'শবে মেরাজে মানুষ কী করেন?', a: 'অনেকে নফল নামাজ, কুরআন তিলাওয়াত, দরুদ আর দোয়া করেন, কেউ কেউ পরদিন রোজা রাখেন। বিশেষ ইবাদত নিয়ে আলেমদের ভিন্নমত আছে, তাই নিজের মাযহাবের আলেমকে জিজ্ঞেস করুন।' },
        { q: 'শবে মেরাজে কী বার্তা পাঠাব?', a: 'ছোট আর দোয়াময় বার্তা, যেমন: "শবে মেরাজ মোবারক! আল্লাহ আমাদের পাঁচ ওয়াক্ত নামাজের তৌফিক দিন। দোয়ায় মনে রাখবেন।"' },
        { q: 'এই বার্তাগুলো কি কপি করা যাবে?', a: 'হ্যাঁ, এগুলো আমাদের নিজেদের লেখা। বিনামূল্যে কপি করে WhatsApp, Instagram বা SMS-এ পাঠাতে পারেন।' },
      ],
    },
    'happy-guru-gobind-singh-jayanti': {
      name: 'গুরু গোবিন্দ সিং জয়ন্তী ২০২৭',
      greet: 'গুরু গোবিন্দ সিং জির প্রকাশ পর্বের আন্তরিক শুভেচ্ছা',
      intro: 'গুরু গোবিন্দ সিং জয়ন্তী (প্রকাশ পর্ব) ২০২৭ শুক্রবার, ১৫ জানুয়ারি — এটা পঞ্জিকার (পৌষ শুক্লা সপ্তমী) তারিখ; নানকশাহী ক্যালেন্ডারে এটি ৫ জানুয়ারি, তাই নিজের গুরুদ্বারের তারিখ দেখে নিন। এখানে দশম গুরুর প্রকাশ পর্বের ৩০+ নতুন শুভেচ্ছা আছে — পরিবার, বন্ধু, অফিস আর ছোট স্ট্যাটাসের জন্য, প্রতিটি হিন্দি আর English-এ।',
      about: [
        'গুরু গোবিন্দ সিং জি শিখদের দশম গুরু। তাঁর জন্ম ১৬৬৬ সালে পাটনা সাহিবে (বিহার)। তাঁর পিতা, নবম গুরু তেগ বাহাদুর জির ১৬৭৫ সালে শহিদ হওয়ার পর, মাত্র নয় বছর বয়সে তিনি গুরুর আসন গ্রহণ করেন। তিনি ছিলেন যোদ্ধা, কবি আর বহু ভাষার জ্ঞানী।',
        '১৬৯৯ সালের বৈশাখীতে আনন্দপুর সাহিবে গুরু জি খালসা পন্থ প্রতিষ্ঠা করেন। তিনি পঞ্জ পেয়ারেকে অমৃত দেন এবং তারপর নিজেও তাঁদের কাছ থেকে অমৃত নেন — গুরু আর শিষ্য যে সমান, তা দেখাতে। খালসার পাঁচ "ক" — কেশ, কাঙ্ঘা, কড়া, কাছেরা আর কৃপাণ — এর সঙ্গে যুক্ত। ১৭০৮ সালে প্রয়াণের আগে তিনি গুরু গ্রন্থ সাহিবকে চিরকালের গুরু ঘোষণা করেন।',
        'প্রকাশ পর্বে গুরুদ্বারে অখণ্ড পাঠ, কীর্তন আর অরদাস হয়, আগের দিন পঞ্জ পেয়ারের নেতৃত্বে নগর কীর্তন বের হয়, আর লঙ্গরে সবাই একসঙ্গে বসে খান। পাটনা সাহিব, আনন্দপুর সাহিব আর হজুর সাহিবে (নান্দেড়) বিশেষ উৎসব হয়। অনেকে এই দিনে সেবা করেন।',
        'তারিখ নিয়ে: পঞ্জিকা অনুযায়ী প্রকাশ পর্ব পৌষ শুক্লা সপ্তমীতে, তাই ইংরেজি তারিখ প্রতি বছর বদলায় — ২০২৭ সালে ১৫ জানুয়ারি। নানকশাহী ক্যালেন্ডারে এটি প্রতি বছর ৫ জানুয়ারি। "ওয়াহেগুরু জি কা খালসা, ওয়াহেগুরু জি কি ফতেহ" দিয়ে শুরু করে গুরু জির শিক্ষা — সাহস, সমতা আর সেবার একটি কথা যোগ করলে বার্তাটি সুন্দর হয়।',
      ],
      wishes: [
        'গুরু গোবিন্দ সিং জির প্রকাশ পর্বের আন্তরিক শুভেচ্ছা! গুরু সাহিব আপনাকে সাহস, সত্য আর চড়দি কলা দিন।',
        'ওয়াহেগুরু জি কা খালসা, ওয়াহেগুরু জি কি ফতেহ! আপনাকে ও আপনার পরিবারকে গুরপুরবের শুভেচ্ছা।',
        'দশম গুরুর শিক্ষা আমাদের শেখায়, সত্যের জন্য দৃঢ় থাকাই আসল বীরত্ব।',
        'গুরু জি সবাইকে সমান দেখতেন — আজ লঙ্গরের মতো মনটাও সবার জন্য খুলে দিই।',
        'আপনার ঘরে ওয়াহেগুরুর কৃপা থাকুক, প্রতিটি কাজে চড়দি কলা থাকুক।',
        'সাহিবজাদাদের আত্মত্যাগ আর গুরু জির সাহস আমাদের পথ দেখাক।',
        'কীর্তনের মাধুর্য, লঙ্গরের সেবা আর অরদাসের শান্তি — এই গুরপুরবে তিনটিই আপনার জীবনে থাকুক।',
        'গুরু গোবিন্দ সিং জি আপনাকে প্রতিটি বিপদে নির্ভয় থাকার শক্তি দিন।',
      ],
      faq: [
        { q: 'গুরু গোবিন্দ সিং জয়ন্তী ২০২৭ কবে?', a: 'পঞ্জিকা অনুযায়ী শুক্রবার, ১৫ জানুয়ারি ২০২৭ (পৌষ শুক্লা সপ্তমী)। নানকশাহী ক্যালেন্ডারে প্রকাশ পর্ব প্রতি বছর ৫ জানুয়ারি। নিজের গুরুদ্বারে তারিখ জেনে নিন।' },
        { q: 'গুরু গোবিন্দ সিং জি কে ছিলেন?', a: 'তিনি শিখদের দশম গুরু, ১৬৬৬ সালে পাটনা সাহিবে জন্ম। ১৬৯৯ সালে খালসা পন্থ প্রতিষ্ঠা করেন এবং গুরু গ্রন্থ সাহিবকে চিরকালের গুরু ঘোষণা করেন।' },
        { q: 'প্রকাশ পর্বে কী হয়?', a: 'গুরুদ্বারে অখণ্ড পাঠ, কীর্তন আর অরদাস হয়; আগের দিন নগর কীর্তন বের হয় আর সারাদিন লঙ্গর চলে। মানুষ গুরুদ্বারে যান আর সেবা করেন।' },
        { q: 'গুরপুরবে কী বার্তা পাঠাব?', a: '"ওয়াহেগুরু জি কা খালসা, ওয়াহেগুরু জি কি ফতেহ" দিয়ে শুরু করে একটি ছোট দোয়া যোগ করুন, যেমন: "প্রকাশ পর্বের আন্তরিক শুভেচ্ছা, গুরু সাহিব সবাইকে চড়দি কলা দিন।"' },
        { q: 'এই শুভেচ্ছাগুলো কি কপি করা যাবে?', a: 'হ্যাঁ, এগুলো আমাদের নিজেদের লেখা। বিনামূল্যে কপি করে WhatsApp, Instagram বা SMS-এ পাঠাতে পারেন।' },
      ],
    },
    'happy-vasant-panchami': {
      name: 'বসন্ত পঞ্চমী ২০২৭',
      greet: 'বসন্ত পঞ্চমী আর সরস্বতী পুজোর আন্তরিক শুভেচ্ছা',
      intro: 'বসন্ত পঞ্চমী ২০২৭ বৃহস্পতিবার, ১১ ফেব্রুয়ারি। এই দিনেই সরস্বতী পুজো — বিদ্যা, সংগীত আর শিল্পের দেবী মা সরস্বতীর পুজো, হলুদ পোশাক, হলুদ মিষ্টি আর মাঠে সর্ষে ফুল। এখানে বসন্ত পঞ্চমীর ৩০+ নতুন শুভেচ্ছা আছে — পরিবার, বন্ধু, অফিস, ছাত্রছাত্রী আর ছোট স্ট্যাটাসের জন্য, প্রতিটি হিন্দি আর English-এ।',
      about: [
        'বসন্ত পঞ্চমী মাঘ মাসের শুক্লপক্ষের পঞ্চমীতে পালিত হয়। একে বসন্তের আগমনের চিহ্ন মনে করা হয় — শীত কমতে থাকে, মাঠে সর্ষে হলুদ হয়ে ওঠে আর আমগাছে মুকুল আসে। তাই এই দিনে হলুদ রঙের বিশেষ গুরুত্ব।',
        'এই দিনে মা সরস্বতীর পুজো হয়, যিনি বিদ্যা, বাণী, সংগীত আর শিল্পের দেবী। স্কুল আর বাড়িতে তাঁর প্রতিমা বা ছবির সামনে বই, কলম আর বাদ্যযন্ত্র রাখা হয়, হলুদ ফুল আর মিষ্টি ভোগ দেওয়া হয়। অনেক পরিবারে এই দিনে ছোট শিশুর প্রথম অক্ষর লেখানো হয়।',
        'বাংলা, বিহার, ওড়িশা আর আসামে সরস্বতী পুজো খুব ধুমধাম করে হয় — স্কুল-কলেজে প্যান্ডেল সাজে, হলুদ পোশাকে ছাত্রছাত্রীরা অঞ্জলি দেয়, আর বাংলায় শিশুদের হাতেখড়ি হয়। পাঞ্জাবে বসন্তে ঘুড়ি ওড়ানোর রীতি আছে।',
        'বসন্ত পঞ্চমীর বার্তায় পড়াশোনা, নতুন শুরু আর মিষ্টি কথার ছোঁয়া রাখুন — ছাত্রছাত্রীদের জন্য পরীক্ষার শুভকামনা, পরিবারের জন্য বসন্তের আনন্দ আর অফিসের জন্য শেখার কথা। পুজো, আরতি আর বক্তৃতার পাতা নিচের লিংকে আছে।',
      ],
      wishes: [
        'বসন্ত পঞ্চমীর আন্তরিক শুভেচ্ছা! মা সরস্বতী আপনাকে জ্ঞান, মধুর বাণী আর সঠিক পথ দিন।',
        'হলুদ সর্ষের মাঠ, নরম রোদ আর নতুন আশা — আপনাকে ও আপনার পরিবারকে শুভ বসন্ত পঞ্চমী!',
        'আপনার বইয়ে বোঝার আলো, কলমে শক্তি আর মনে মনোযোগ থাকুক। শুভ সরস্বতী পুজো!',
        'বসন্তে যেমন প্রতিটি গাছে নতুন পাতা আসে, তেমনি আপনার জীবনে নতুন আনন্দ আসুক।',
        'মা সরস্বতীর আশীর্বাদে এ বছরের প্রতিটি পরীক্ষায় ভালো করুন।',
        'হলুদ শাড়ি, অঞ্জলি আর খিচুড়ি ভোগ — পুজোর এই আনন্দ আপনার ঘরে থাকুক।',
        'আপনার মন সর্ষে ফুলের মতো খুশি থাকুক, কথায় বসন্তের মিষ্টতা থাকুক।',
        'শেখা যেন কখনো না থামে — মা সরস্বতী প্রতিদিন নতুন কিছু শেখার প্রেরণা দিন।',
      ],
      faq: [
        { q: 'বসন্ত পঞ্চমী ২০২৭ কবে?', a: 'বসন্ত পঞ্চমী বৃহস্পতিবার, ১১ ফেব্রুয়ারি ২০২৭। এটি মাঘ শুক্লা পঞ্চমী; এই দিনেই সরস্বতী পুজো। পুজোর সময় স্থানীয় পঞ্জিকায় দেখে নিন।' },
        { q: 'বসন্ত পঞ্চমী কেন পালন করা হয়?', a: 'এটি বসন্তকে স্বাগত জানানোর দিন এবং বিদ্যার দেবী মা সরস্বতীর পুজোর দিন। মানুষ জ্ঞান, মধুর বাণী আর শিল্পে উন্নতির প্রার্থনা করেন।' },
        { q: 'বসন্ত পঞ্চমীতে হলুদ কেন পরা হয়?', a: 'এই সময় মাঠে সর্ষের হলুদ ফুল ফোটে, আর হলুদ বসন্ত, আলো আর আনন্দের প্রতীক। তাই মানুষ হলুদ পোশাক পরেন।' },
        { q: 'ছাত্রছাত্রী আর শিক্ষকদের কী বার্তা পাঠাব?', a: 'ছাত্রছাত্রীদের পরীক্ষার শুভকামনা, যেমন "মা সরস্বতীর আশীর্বাদে প্রতিটি পরীক্ষায় সফল হও", আর শিক্ষকদের ধন্যবাদ জানিয়ে "আপনি আমাদের কাছে সরস্বতীর আশীর্বাদ"।' },
        { q: 'এই শুভেচ্ছাগুলো কি কপি করা যাবে?', a: 'হ্যাঁ, এগুলো আমাদের নিজেদের লেখা। বিনামূল্যে কপি করে WhatsApp, Instagram বা SMS-এ পাঠাতে পারেন।' },
      ],
    },
    'happy-maha-shivratri': {
      name: 'মহাশিবরাত্রি ২০২৭',
      greet: 'মহাশিবরাত্রির আন্তরিক শুভেচ্ছা',
      intro: 'মহাশিবরাত্রি ২০২৭ শনিবার, ৬ মার্চ। এটি ভগবান শিবের সবচেয়ে বড় রাত — উপবাস, সারারাত জাগরণ, শিবলিঙ্গে জল, দুধ আর বেলপাতা, আর "ওঁ নমঃ শিবায়" জপ। এখানে মহাশিবরাত্রির ৩০+ নতুন শুভেচ্ছা আছে — পরিবার, বন্ধু, অফিস আর ছোট স্ট্যাটাসের জন্য, প্রতিটি হিন্দি আর English-এ।',
      about: [
        'মহাশিবরাত্রি ফাল্গুন মাসের কৃষ্ণা চতুর্দশীতে পালিত হয় (দক্ষিণ ও পশ্চিম ভারতের অমান্ত পঞ্জিকায় এই তিথি মাঘ মাসে ধরা হয়, তবে দিন একই)। প্রতি মাসে শিবরাত্রি আসে, কিন্তু বছরের এই শিবরাত্রিটি সবচেয়ে বড়, তাই একে "মহা" শিবরাত্রি বলে।',
        'এই রাতের সঙ্গে অনেক বিশ্বাস জড়িয়ে আছে — অনেকে একে শিব-পার্বতীর বিয়ের রাত মনে করেন, আর কয়েকটি ঐতিহ্যে এই রাতে শিব জ্যোতির্লিঙ্গ রূপে প্রকাশিত হন। কাহিনি আলাদা, কিন্তু ভাব এক: শিবভক্তি, সংযম আর অন্তরের শান্তি।',
        'ভক্তরা সারাদিন উপবাস রাখেন, শিবলিঙ্গে জল, দুধ, বেলপাতা, ধুতুরা আর ফুল দেন, আর রাতের চার প্রহরে পুজো করেন। বাংলায় অনেক মেয়ে আর মহিলা এই ব্রত পালন করেন। কাশী বিশ্বনাথ, উজ্জয়িনীর মহাকাল আর বারো জ্যোতির্লিঙ্গে বিপুল ভিড় হয়। পরদিন সকালে উপবাস ভাঙা হয়।',
        'মহাশিবরাত্রির বার্তা শান্ত আর ভক্তিময় রাখুন — "হর হর মহাদেব" বা "ওঁ নমঃ শিবায়"-এর সঙ্গে একটি ছোট প্রার্থনাই যথেষ্ট। যাঁরা উপবাস রাখছেন তাঁদের শক্তির শুভকামনা জানান।',
      ],
      wishes: [
        'মহাশিবরাত্রির আন্তরিক শুভেচ্ছা! ভোলানাথ আপনার ঘরে সুখ, শান্তি আর সুস্থতা রাখুন। হর হর মহাদেব!',
        'ওঁ নমঃ শিবায়! এই পবিত্র রাতে মহাদেব আপনার প্রতিটি সত্যিকারের প্রার্থনা শুনুন।',
        'শিবের ধ্যান, মনে শান্তি আর জীবনে ভারসাম্য — আপনাকে মহাশিবরাত্রির শুভেচ্ছা!',
        'শিবলিঙ্গে যেমন জলের ধারা বয়ে যায়, তেমনি আপনার জীবনে আনন্দ বয়ে চলুক।',
        'ভোলে বাবা আপনার সব দুশ্চিন্তা দূর করুন আর সাহসে ভরে দিন।',
        'যাঁরা উপবাস রাখছেন তাঁরা শক্তি পান, জাগরণের রাত ভক্তিতে ভরে উঠুক।',
        'শিব-পার্বতীর আশীর্বাদে আপনার পরিবারে ভালোবাসা আর ঐক্য থাকুক।',
        'অহংকার ছাড়ুন, সরলতা গ্রহণ করুন — এটাই মহাদেবের সবচেয়ে বড় শিক্ষা।',
      ],
      faq: [
        { q: 'মহাশিবরাত্রি ২০২৭ কবে?', a: 'মহাশিবরাত্রি শনিবার, ৬ মার্চ ২০২৭। মূল পুজো রাতে (নিশীথ কালে) হয় আর পরদিন সকালে উপবাস ভাঙা হয়। সঠিক সময় নিজের শহরের পঞ্জিকায় দেখুন।' },
        { q: 'মহাশিবরাত্রি কেন পালন করা হয়?', a: 'অনেকে একে শিব-পার্বতীর বিয়ের রাত মনে করেন, আর কয়েকটি ঐতিহ্যে এই রাতে শিব জ্যোতির্লিঙ্গ রূপে প্রকাশিত হন। এটি ভক্তি, সংযম আর ধ্যানের রাত।' },
        { q: 'মহাশিবরাত্রিতে কী করা হয়?', a: 'মানুষ উপবাস রাখেন, শিবলিঙ্গে জল, দুধ, বেলপাতা আর ফুল দেন, "ওঁ নমঃ শিবায়" জপ করেন, চার প্রহরে পুজো আর জাগরণ করেন।' },
        { q: 'মহাশিবরাত্রিতে কী বার্তা পাঠাব?', a: 'ছোট আর ভক্তিময়, যেমন: "মহাশিবরাত্রির আন্তরিক শুভেচ্ছা! ভোলানাথ আপনার ঘরে সুখ-শান্তি রাখুন। হর হর মহাদেব!"' },
        { q: 'এই শুভেচ্ছাগুলো কি কপি করা যাবে?', a: 'হ্যাঁ, এগুলো আমাদের নিজেদের লেখা। বিনামূল্যে কপি করে WhatsApp, Instagram বা SMS-এ পাঠাতে পারেন।' },
      ],
    },
    'ramzan-mubarak': {
      name: 'রমজান মোবারক ২০২৭',
      greet: 'রমজান মোবারক',
      intro: 'রমজান ১৪৪৮ হিজরি ২০২৭ সালে আনুমানিক ৮–৯ ফেব্রুয়ারি থেকে শুরু হবে — রমজানের চাঁদ দেখা গেলে পরদিন ভোর থেকে প্রথম রোজা, তাই সঠিক তারিখ নিজের মসজিদ বা চাঁদ দেখা কমিটির কাছে জেনে নিন। এখানে রমজান মোবারকের ৩৫+ নতুন শুভেচ্ছা আছে: চাঁদ মোবারক, প্রথম রোজা, সেহরি-ইফতার, পরিবার, বন্ধু, দোয়ার বার্তা আর ছোট স্ট্যাটাস — প্রতিটি হিন্দি আর English-এ।',
      about: [
        'রমজান ইসলামি (হিজরি) ক্যালেন্ডারের নবম মাস, যা শাবানের পরে আসে। মুসলমানদের বিশ্বাস, এই মাসেই কুরআন নাজিল হওয়া শুরু হয়। পুরো মাস রোজা রাখা হয় — ফজরের আগে থেকে সূর্যাস্ত (মাগরিব) পর্যন্ত খাওয়া-দাওয়া ছেড়ে, সঙ্গে জিভ, চোখ আর রাগ সংযত রাখার চেষ্টা।',
        'রোজার দিন শুরু হয় সেহরি দিয়ে — ফজরের আগের হালকা খাবার — আর সন্ধ্যায় ইফতারে রোজা খোলা হয়, অনেক ঘরে খেজুর আর পানি দিয়ে। রাতে এশার পর তারাবির নামাজ হয়। অসুস্থ, মুসাফির, বয়স্ক আর কিছু অবস্থার মানুষের জন্য ছাড় আর নিয়ম আছে — সে বিষয়ে আলেমকে জিজ্ঞেস করুন।',
        'রমজানের শেষ দশ দিনে শবে কদর খোঁজা হয়, যাকে কুরআনে হাজার মাসের চেয়ে উত্তম রাত বলা হয়েছে। এই মাসে মানুষ জাকাত আর সদকা দেন, ঈদের আগে ফিতরা আদায় করেন আর প্রতিবেশী ও অভাবীদের সঙ্গে ইফতার ভাগ করেন। মাস শেষ হয় ঈদুল ফিতরে, যা ২০২৭ সালে আনুমানিক ১০ মার্চ, চাঁদ অনুযায়ী।',
        'রমজানের চাঁদ ২৯ শাবানের সন্ধ্যায় দেখা হয়; না দেখা গেলে শাবান ৩০ দিন পূর্ণ হয়। তাই বিভিন্ন শহর আর দেশে প্রথম রোজা এক দিন আগে-পরে হতে পারে — তর্ক না করে নিজের মসজিদের ঘোষণা মানুন। শুভেচ্ছা পাঠানোর সময় "রমজান মোবারক" বা "রমজান কারিম"-এর সঙ্গে একটি দোয়া যোগ করুন।',
      ],
      wishes: [
        'রমজান মোবারক! আল্লাহ আপনার রোজা, নামাজ আর দোয়া কবুল করুন। আমিন।',
        'রমজানের চাঁদ মোবারক! এই মাস আপনার ঘরে রহমত, বরকত আর শান্তি নিয়ে আসুক।',
        'প্রথম রোজা মোবারক! আল্লাহ আপনাকে পুরো মাস সুস্থভাবে রোজা রাখার তৌফিক দিন।',
        'আপনার সেহরিতে বরকত হোক, ইফতারে পরিবারের সঙ্গ থাকুক। রমজান কারিম!',
        'এই বরকতময় মাসে আল্লাহ আমাদের গুনাহ মাফ করুন আর নেক বানান।',
        'রমজানে দোয়ায় আমাদেরও মনে রাখবেন। আপনাকে ও পরিবারকে রমজান মোবারক!',
        'কুরআন তিলাওয়াত, তারাবির আলো আর ইফতারের সুবাস — এই রমজান আপনার জন্য বিশেষ হোক।',
        'ক্ষুধার্তের খেয়াল রাখাই রোজার আসল শিক্ষা। রমজান মোবারক।',
      ],
      faq: [
        { q: 'রমজান ২০২৭ কবে শুরু?', a: 'চাঁদ দেখার ওপর। আনুমানিক ৮–৯ ফেব্রুয়ারি ২০২৭ রমজান ১৪৪৮ শুরু হবে, অর্থাৎ প্রথম রোজা ৮ বা ৯ ফেব্রুয়ারি হতে পারে। সঠিক তারিখ নিজের মসজিদে জেনে নিন। ঈদুল ফিতর আনুমানিক ১০ মার্চ ২০২৭।' },
        { q: 'রমজানের অর্থ আর গুরুত্ব কী?', a: 'রমজান হিজরি ক্যালেন্ডারের নবম মাস, যাতে কুরআন নাজিল হওয়া শুরু হয়। এই মাসে রোজা রাখা ইসলামের পাঁচ স্তম্ভের একটি। এটি ধৈর্য, ইবাদত, ক্ষমা আর অন্যকে সাহায্যের মাস।' },
        { q: 'সেহরি আর ইফতার কী?', a: 'সেহরি ফজরের আগের খাবার, যার পর রোজা শুরু হয়। ইফতার সূর্যাস্তে (মাগরিব) রোজা খোলা, প্রায়ই খেজুর আর পানি দিয়ে। নিজের শহরের সময় আমাদের রমজান সময়সূচি পাতায় দেখুন।' },
        { q: 'রমজানে কী বার্তা পাঠাব?', a: 'চাঁদ দেখা গেলে "রমজানের চাঁদ মোবারক", প্রথম সকালে "প্রথম রোজা মোবারক", আর পুরো মাস "রমজান কারিম" বা "আল্লাহ আপনার রোজা কবুল করুন"-এর মতো দোয়াময় বার্তা।' },
        { q: 'এই বার্তাগুলো কি কপি করা যাবে?', a: 'হ্যাঁ, এগুলো আমাদের নিজেদের লেখা। বিনামূল্যে কপি করে WhatsApp, Instagram বা SMS-এ পাঠাতে পারেন।' },
      ],
    },
  },
};

// ---- Hindi–English pairs by group (PAIRS[slug])
const FAM = H('👨‍👩‍👧 परिवार और माँ-पापा के लिए', '👨‍👩‍👧 For family and parents', '👨‍👩‍👧 Family aur Mummy-Papa ke liye', '👨‍👩‍👧 পরিবার আর মা-বাবার জন্য');
const FAM_I = H('👨‍👩‍👧 परिवार और अम्मी-अब्बू के लिए', '👨‍👩‍👧 For family and parents', '👨‍👩‍👧 Parivaar aur Ammi-Abbu ke liye', '👨‍👩‍👧 পরিবার আর আম্মা-আব্বার জন্য');
const FRI = H('🤝 दोस्तों के लिए', '🤝 For friends', '🤝 Doston ke liye', '🤝 বন্ধুদের জন্য');
const OFF = H('💼 ऑफ़िस, बॉस और ग्राहकों के लिए', '💼 For office, boss and customers', '💼 Office, boss aur customers ke liye', '💼 অফিস, বস আর গ্রাহকদের জন্য');
const DUA = H('🤲 दुआ वाले संदेश', '🤲 Messages with a dua', '🤲 Dua wale messages', '🤲 দোয়ার বার্তা');
const PUN = H('🙏 पंजाबी में बधाई (गुरमुखी + रोमन)', '🙏 In Punjabi (Gurmukhi + Roman)', '🙏 Punjabi mein badhai (Gurmukhi + Roman)', '🙏 পাঞ্জাবিতে শুভেচ্ছা (গুরমুখী + রোমান)');
const SHORT = H('✨ छोटी शुभकामनाएँ (स्टेटस)', '✨ Short wishes (status)', '✨ Chhoti wishes (status)', '✨ ছোট শুভেচ্ছা (স্ট্যাটাস)');

export const PAIRS_JAN2 = {
  'shab-e-meraj': [
    ['family', FAM_I, [
      ['अम्मी-अब्बू, शब-ए-मेराज मुबारक! अल्लाह आपको लंबी उम्र और अच्छी सेहत दे।', 'Ammi and Abbu, Shab-e-Meraj Mubarak! May Allah give you a long life and good health.'],
      ['आज की रात हमारा पूरा घर नमाज़ और दुआ में एक साथ हो — इससे बड़ी बरकत क्या होगी।', 'Tonight may our whole home be together in prayer and dua — what greater blessing could there be.'],
      ['नानी-दादी को सलाम — आपने ही हमें नमाज़ की पहली सूरतें याद करवाई थीं। शब-ए-मेराज मुबारक।', 'Salaam to Nani and Dadi — you taught us our first surahs for salah. Shab-e-Meraj Mubarak.'],
      ['अल्लाह हमारे घर के हर छोटे-बड़े को नमाज़ का पाबंद बनाए। आमीन।', 'May Allah make everyone in our home, young and old, regular in salah. Ameen.'],
      ['जो घर वाले दूर हैं, उन्हें भी आज की दुआओं में याद कर रहे हैं। शब-ए-मेराज मुबारक।', 'We are remembering our family far away in tonight’s duas too. Shab-e-Meraj Mubarak.'],
    ]],
    ['friends', FRI, [
      ['भाई, शब-ए-मेराज मुबारक! आज से फ़ज्र की नमाज़ पक्की — साथ में उठेंगे?', 'Brother, Shab-e-Meraj Mubarak! Fajr is fixed from today — shall we wake up for it together?'],
      ['दोस्त, अल्लाह तुम्हारी हर नेक मुराद पूरी करे। आज की रात मुझे भी दुआ में याद रखना।', 'Friend, may Allah fulfil every good wish of yours. Remember me in your duas tonight.'],
      ['मेराज की रात मुबारक, यार! अल्लाह हमारी दोस्ती को नेकी में साथ बनाए रखे।', 'Blessed night of Mi’raj, buddy! May Allah keep our friendship together in goodness.'],
      ['शब-ए-मेराज मुबारक! इस साल नमाज़ भी बढ़ाएँ और दूसरों की मदद भी।', 'Shab-e-Meraj Mubarak! This year, let us pray more and help others more.'],
      ['तुम्हारे लिए दुआ है कि अल्लाह तुम्हारी हर परेशानी आसान करे। मेराज मुबारक।', 'My dua for you: may Allah make every difficulty of yours easy. Meraj Mubarak.'],
    ]],
    ['dua', DUA, [
      ['या अल्लाह, जैसे तूने इस रात नमाज़ का तोहफ़ा दिया, हमें उसकी क़द्र करने वाला बना। आमीन।', 'O Allah, as You gave the gift of salah on this night, make us among those who value it. Ameen.'],
      ['अल्लाह हमारे गुनाह माफ़ करे, हमारे दिलों को साफ़ करे और हमें सीधा रास्ता दिखाए।', 'May Allah forgive our sins, purify our hearts and show us the straight path.'],
      ['या अल्लाह, हमें सेहत और ईमान के साथ शाबान और रमज़ान तक पहुँचा। आमीन।', 'O Allah, let us reach Sha’ban and Ramadan with health and faith. Ameen.'],
      ['अल्लाह हमारे मरहूमों की मग़फ़िरत करे और हमारे बीमारों को शिफ़ा दे।', 'May Allah forgive those of us who have passed away and heal those who are ill.'],
      ['अल्लाह दुनिया में अमन दे और हर घर में सुकून भर दे। शब-ए-मेराज मुबारक।', 'May Allah grant peace to the world and calm to every home. Shab-e-Meraj Mubarak.'],
    ]],
    ['short', SHORT, [
      ['शब-ए-मेराज मुबारक! 🌙', 'Shab-e-Meraj Mubarak! 🌙'],
      ['नमाज़ — मेराज का तोहफ़ा। 🤲', 'Salah — the gift of Mi’raj. 🤲'],
      ['आज की रात दुआओं में याद रखिएगा। ✨', 'Remember me in your duas tonight. ✨'],
      ['मेराज की रात, रहमत की बरसात। 🌙', 'The night of Mi’raj, a shower of mercy. 🌙'],
      ['रजब 27 — शब-ए-मेराज मुबारक। 🕌', '27 Rajab — Shab-e-Meraj Mubarak. 🕌'],
      ['सुकून, नमाज़ और दुआ की रात। 🤍', 'A night of calm, prayer and dua. 🤍'],
    ]],
  ],
  'happy-guru-gobind-singh-jayanti': [
    ['family', FAM, [
      ['बीजी-पापाजी, प्रकाश पर्व की लख-लख बधाइयाँ! गुरु साहिब आपको सदा चढ़दी कला में रखें।', 'Biji and Papaji, warm greetings on Prakash Purab! May Guru Sahib always keep you in chardi kala.'],
      ['पूरा परिवार साथ गुरुद्वारे जाए, कीर्तन सुने और लंगर में सेवा करे — यही असली गुरपुरब है।', 'The whole family going to the gurdwara together, listening to kirtan and serving in the langar — that is the real Gurpurab.'],
      ['बच्चो, आज गुरु जी की कोई एक सीख अपनाओ — सच बोलना, डरना नहीं और सबकी मदद करना।', 'Children, take up one teaching of Guru Ji today — speak the truth, do not fear and help everyone.'],
      ['हमारे घर पर वाहेगुरु की मेहर बनी रहे और हर रिश्ते में प्यार। गुरपुरब मुबारक!', 'May Waheguru’s grace stay on our home and love in every relationship. Happy Gurpurab!'],
      ['परदेस में बैठे भाई-बहनों को भी दसवें पातशाह के प्रकाश पर्व की बधाई — दिल से हम साथ हैं।', 'Greetings on the tenth Guru’s Prakash Purab to our family abroad too — at heart we are together.'],
    ]],
    ['friends', FRI, [
      ['वाहेगुरु जी का ख़ालसा, वाहेगुरु जी की फ़तेह, वीरे! गुरपुरब की लख-लख बधाइयाँ।', 'Waheguru Ji Ka Khalsa, Waheguru Ji Ki Fateh, brother! Warm Gurpurab greetings.'],
      ['दोस्त, नगर कीर्तन में साथ चलेंगे और फिर लंगर में सेवा — पक्का? प्रकाश पर्व मुबारक!', 'Friend, we walk in the Nagar Kirtan together and then do seva in the langar — deal? Happy Prakash Purab!'],
      ['गुरु जी जैसी हिम्मत और सेवा का जज़्बा तुम्हारे अंदर हमेशा बना रहे।', 'May courage and the spirit of seva like Guru Ji’s always stay in you.'],
      ['तू सिख हो या नहीं, गुरु जी की बराबरी वाली सीख हम सबकी है। हैप्पी गुरपुरब!', 'Sikh or not, Guru Ji’s lesson of equality belongs to all of us. Happy Gurpurab!'],
      ['इस गुरपुरब तेरी ज़िंदगी में चढ़दी कला रहे और हर मुश्किल छोटी पड़ जाए।', 'This Gurpurab, may your life be in chardi kala and every difficulty feel small.'],
    ]],
    ['office', OFF, [
      ['आपको और आपके परिवार को गुरु गोबिंद सिंह जी के प्रकाश पर्व की हार्दिक शुभकामनाएँ।', 'Warm wishes to you and your family on the Prakash Purab of Guru Gobind Singh Ji.'],
      ['पूरी टीम को गुरपुरब की बधाई — गुरु जी की तरह हम भी हिम्मत और ईमानदारी से काम करें।', 'Happy Gurpurab to the whole team — like Guru Ji, may we work with courage and honesty.'],
      ['सर/मैडम, प्रकाश पर्व की शुभकामनाएँ। वाहेगुरु आपको सेहत और सफलता दें।', 'Sir/Ma’am, warm Prakash Purab wishes. May Waheguru bless you with health and success.'],
      ['हमारे सभी ग्राहकों को गुरपुरब की लख-लख बधाइयाँ। आपके भरोसे के लिए धन्यवाद।', 'Warm Gurpurab greetings to all our customers. Thank you for your trust.'],
      ['सेवा और बराबरी — गुरु जी की यही सीख हमारे काम में भी दिखे। प्रकाश पर्व मुबारक।', 'Seva and equality — may Guru Ji’s teaching show in our work too. Happy Prakash Purab.'],
    ]],
    ['short', SHORT, [
      ['ਗੁਰਪੁਰਬ ਦੀਆਂ ਲੱਖ-ਲੱਖ ਵਧਾਈਆਂ! 🙏', 'Warm Gurpurab greetings! 🙏'],
      ['वाहेगुरु जी का ख़ालसा, वाहेगुरु जी की फ़तेह! 🙏', 'Waheguru Ji Ka Khalsa, Waheguru Ji Ki Fateh! 🙏'],
      ['हिम्मत, बराबरी और सेवा — हैप्पी गुरपुरब! ⚔️', 'Courage, equality and seva — Happy Gurpurab! ⚔️'],
      ['दसवें पातशाह को नमन। 🙏', 'A bow to the tenth Guru. 🙏'],
      ['चढ़दी कला! प्रकाश पर्व मुबारक। ✨', 'Chardi kala! Happy Prakash Purab. ✨'],
      ['कीर्तन, लंगर, अरदास — गुरपुरब मुबारक! 🪔', 'Kirtan, langar, ardas — Happy Gurpurab! 🪔'],
    ]],
    // G6 (18 Dec 2026): "gurpurab di lakh lakh vadhaiyan" 122 impr @ 10.6 — Punjabi lines in Gurmukhi, with Roman Punjabi + meaning
    ['punjabi', PUN, [
      ['ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ ਦੇ ਪ੍ਰਕਾਸ਼ ਪੁਰਬ ਦੀਆਂ ਲੱਖ-ਲੱਖ ਵਧਾਈਆਂ! 🙏', 'Guru Gobind Singh Ji de Prakash Purab diyan lakh-lakh vadhaiyan! (Heartfelt greetings on Guru Gobind Singh Ji’s Prakash Purab)'],
      ['ਗੁਰਪੁਰਬ ਦੀਆਂ ਲੱਖ-ਲੱਖ ਵਧਾਈਆਂ ਜੀ! ਵਾਹਿਗੁਰੂ ਮਿਹਰ ਕਰੇ।', 'Gurpurab diyan lakh-lakh vadhaiyan ji! Waheguru mehar kare. (Warm Gurpurab greetings! May Waheguru bless you.)'],
      ['ਵਾਹਿਗੁਰੂ ਜੀ ਕਾ ਖ਼ਾਲਸਾ, ਵਾਹਿਗੁਰੂ ਜੀ ਕੀ ਫ਼ਤਹਿ! ਦਸਮ ਪਾਤਸ਼ਾਹ ਦੇ ਪ੍ਰਕਾਸ਼ ਪੁਰਬ ਦੀਆਂ ਵਧਾਈਆਂ।', 'Waheguru Ji Ka Khalsa, Waheguru Ji Ki Fateh! Dasam Patshah de Prakash Purab diyan vadhaiyan. (Greetings on the tenth Guru’s Prakash Purab.)'],
      ['ਗੁਰੂ ਸਾਹਿਬ ਤੁਹਾਨੂੰ ਸਦਾ ਚੜ੍ਹਦੀ ਕਲਾ ਵਿੱਚ ਰੱਖਣ।', 'Guru Sahib tuhanu sada chardi kala vich rakhan. (May Guru Sahib always keep you in high spirits.)'],
      ['ਬੀਜੀ-ਪਾਪਾ ਜੀ, ਗੁਰਪੁਰਬ ਮੁਬਾਰਕ! ਤੁਹਾਡੀ ਸਿਹਤ ਸਦਾ ਚੰਗੀ ਰਹੇ।', 'Biji-Papa ji, Gurpurab mubarak! Tuhadi sehat sada changi rahe. (Happy Gurpurab, Mum and Dad! May you always stay healthy.)'],
      ['ਵੀਰੇ, ਨਗਰ ਕੀਰਤਨ ਵਿੱਚ ਇਕੱਠੇ ਚੱਲਾਂਗੇ, ਫਿਰ ਲੰਗਰ ਦੀ ਸੇਵਾ। ਗੁਰਪੁਰਬ ਦੀਆਂ ਵਧਾਈਆਂ!', 'Veere, Nagar Kirtan vich ikatthe chalange, phir langar di seva. Gurpurab diyan vadhaiyan! (Brother, we walk in the Nagar Kirtan together, then seva in the langar.)'],
      ['ਸੇਵਾ, ਸਿਮਰਨ ਤੇ ਹਿੰਮਤ — ਗੁਰੂ ਜੀ ਦੀ ਸਿੱਖਿਆ ਸਦਾ ਸਾਡੇ ਨਾਲ ਰਹੇ।', 'Seva, simran te himmat — Guru Ji di sikhya sada sade naal rahe. (Service, remembrance and courage — may Guru Ji’s teaching always stay with us.)'],
    ]],
  ],
  'happy-vasant-panchami': [
    ['family', FAM, [
      ['माँ-पापा, आपने ही मुझे पहला अक्षर लिखना सिखाया — आज आपको सरस्वती पूजा की ढेरों शुभकामनाएँ।', 'Mom and Dad, you taught me to write my first letter — warm Saraswati Puja wishes to you today.'],
      ['पीले कपड़े, पीले चावल और पूरा परिवार साथ — इससे अच्छी बसंत पंचमी क्या होगी!', 'Yellow clothes, yellow rice and the whole family together — what better Basant Panchami could there be!'],
      ['छोटू का आज विद्यारंभ है — माँ सरस्वती उसे ख़ूब पढ़ने और अच्छा इंसान बनने का आशीर्वाद दें।', 'Our little one starts writing today — may Maa Saraswati bless them to study well and grow into a good person.'],
      ['दादी के हाथ के मीठे पीले चावल और दादा की कहानियाँ — वसंत पंचमी इन्हीं से पूरी होती है।', 'Grandma’s sweet yellow rice and Grandpa’s stories — that is what makes Vasant Panchami complete.'],
      ['हमारे घर में भी वसंत जैसी ताज़गी और सरसों जैसी रौनक़ हमेशा रहे। शुभ वसंत पंचमी!', 'May our home always have the freshness of spring and the brightness of mustard. Happy Vasant Panchami!'],
    ]],
    ['friends', FRI, [
      ['दोस्त, इस बसंत पंचमी तेरी पतंग भी ऊँची उड़े और तेरे नंबर भी! 😄', 'Friend, this Basant Panchami may your kite fly high — and your marks too! 😄'],
      ['पंडाल में मिलते हैं — पीला कुर्ता पहनकर आना! सरस्वती पूजा मुबारक।', 'See you at the pandal — come in a yellow kurta! Happy Saraswati Puja.'],
      ['माँ सरस्वती तेरी गिटार, तेरी पेंटिंग और तेरी पढ़ाई — तीनों में रंग भरें।', 'May Maa Saraswati add colour to your guitar, your painting and your studies.'],
      ['हमारी दोस्ती भी वसंत जैसी हो — हर साल नई और हमेशा खिली हुई।', 'May our friendship be like spring — new every year and always in bloom.'],
      ['परीक्षा पास है, पर आज किताब के साथ थोड़ी मस्ती भी! हैप्पी वसंत पंचमी।', 'Exams are near, but today a little fun along with the books! Happy Vasant Panchami.'],
    ]],
    ['office', OFF, [
      ['आपको और आपके परिवार को वसंत पंचमी और सरस्वती पूजा की हार्दिक शुभकामनाएँ।', 'Warm Vasant Panchami and Saraswati Puja wishes to you and your family.'],
      ['पूरी टीम को बसंत पंचमी की बधाई — इस साल हम सब कुछ नया सीखें और आगे बढ़ें।', 'Happy Basant Panchami to the whole team — may we all learn something new this year and grow.'],
      ['सर/मैडम, आपसे हमें रोज़ कुछ नया सीखने को मिलता है। सरस्वती पूजा की शुभकामनाएँ।', 'Sir/Ma’am, we learn something new from you every day. Happy Saraswati Puja.'],
      ['हमारे सभी ग्राहकों को वसंत पंचमी की शुभकामनाएँ — आपका साल वसंत जैसा ताज़ा रहे।', 'Vasant Panchami wishes to all our customers — may your year stay as fresh as spring.'],
      ['आदरणीय शिक्षकों को सरस्वती पूजा पर प्रणाम — आप ही हमारे लिए ज्ञान का दीपक हैं।', 'Pranam to our respected teachers on Saraswati Puja — you are the lamp of knowledge for us.'],
    ]],
    ['short', SHORT, [
      ['हैप्पी वसंत पंचमी! 🌼', 'Happy Vasant Panchami! 🌼'],
      ['जय माँ सरस्वती! 📚', 'Jai Maa Saraswati! 📚'],
      ['पीला रंग, खिला मन! 💛', 'Yellow colours, a happy heart! 💛'],
      ['वसंत आया, मन मुस्काया! 🌸', 'Spring is here, the heart is smiling! 🌸'],
      ['किताब, कलम और माँ शारदे का आशीर्वाद। ✍️', 'Books, pens and Maa Sharde’s blessings. ✍️'],
      ['शुभ सरस्वती पूजा! 🪷', 'Happy Saraswati Puja! 🪷'],
    ]],
  ],
  'happy-maha-shivratri': [
    ['family', FAM, [
      ['माँ-पापा, महाशिवरात्रि की शुभकामनाएँ! भोलेनाथ आपको सेहत और लंबी उम्र दें।', 'Mom and Dad, Happy Maha Shivratri! May Bholenath bless you with health and a long life.'],
      ['माँ, आपका व्रत सफल हो और महादेव आपकी हर प्रार्थना सुनें। हर हर महादेव!', 'Mom, may your fast go well and may Mahadev hear every prayer of yours. Har Har Mahadev!'],
      ['पूरा परिवार साथ मंदिर जाए, जल चढ़ाए और जागरण करे — यही शिवरात्रि की ख़ुशी है।', 'The whole family going to the temple, offering water and keeping the vigil together — that is the joy of Shivratri.'],
      ['जैसे शिव-पार्वती साथ हैं, वैसे ही हमारा परिवार भी हमेशा प्यार से जुड़ा रहे।', 'As Shiva and Parvati are together, may our family always stay bound in love.'],
      ['दूर बैठे घर वालों को भी महाशिवरात्रि की बधाई — आज की आरती में आपका नाम भी लिया।', 'Maha Shivratri wishes to our family far away — we took your name in tonight’s aarti too.'],
    ]],
    ['friends', FRI, [
      ['भाई, आज रात जागरण में मिलते हैं! महाशिवरात्रि की बधाई। हर हर महादेव!', 'Brother, see you at the vigil tonight! Happy Maha Shivratri. Har Har Mahadev!'],
      ['दोस्त, भोले बाबा तेरी हर टेंशन हर लें और तुझे शांत मन दें।', 'Friend, may Bhole Baba take away all your tension and give you a calm mind.'],
      ['व्रत रख रहे हो? हिम्मत रखना — शाम की आरती तक बस थोड़ा और! 😊', 'Keeping the fast? Stay strong — just a little more till the evening aarti! 😊'],
      ['शिव जैसा धैर्य और शांति तेरे जीवन में भी आए। शुभ महाशिवरात्रि!', 'May Shiva’s patience and calm come into your life too. Happy Maha Shivratri!'],
      ['ॐ नमः शिवाय, यार! इस साल हर मुश्किल को हँसकर पार करें।', 'Om Namah Shivaya, buddy! This year, let us cross every hurdle with a smile.'],
    ]],
    ['office', OFF, [
      ['आपको और आपके परिवार को महाशिवरात्रि की हार्दिक शुभकामनाएँ।', 'Warm Maha Shivratri wishes to you and your family.'],
      ['पूरी टीम को महाशिवरात्रि की बधाई — शिव जैसा धैर्य और एकाग्रता हमारे काम में भी आए।', 'Happy Maha Shivratri to the whole team — may Shiva’s patience and focus show in our work too.'],
      ['सर/मैडम, महाशिवरात्रि की शुभकामनाएँ। महादेव आपको सेहत और सफलता दें।', 'Sir/Ma’am, Happy Maha Shivratri. May Mahadev bless you with health and success.'],
      ['हमारे सभी ग्राहकों को महाशिवरात्रि की शुभकामनाएँ। आपके भरोसे के लिए धन्यवाद।', 'Maha Shivratri wishes to all our customers. Thank you for your trust.'],
      ['व्रत रखने वाले सभी साथियों को शुभकामनाएँ — आज काम थोड़ा हल्का रखेंगे। 🙏', 'Best wishes to all colleagues keeping the fast — we will keep work a little light today. 🙏'],
    ]],
    ['short', SHORT, [
      ['हर हर महादेव! 🔱', 'Har Har Mahadev! 🔱'],
      ['ॐ नमः शिवाय। 🕉️', 'Om Namah Shivaya. 🕉️'],
      ['शुभ महाशिवरात्रि! 🌙', 'Happy Maha Shivratri! 🌙'],
      ['जय भोलेनाथ! 🙏', 'Jai Bholenath! 🙏'],
      ['शिव में शांति, शांति में शिव। 🕉️', 'Peace in Shiva, Shiva in peace. 🕉️'],
      ['आज की रात — जागरण और भक्ति। 🪔', 'Tonight — vigil and devotion. 🪔'],
    ]],
  ],
  'ramzan-mubarak': [
    ['roza', H('🌙 चाँद, पहला रोज़ा, सेहरी और इफ़्तार', '🌙 The moon, first roza, sehri and iftar', '🌙 Chaand, pehla roza, sehri aur iftar', '🌙 চাঁদ, প্রথম রোজা, সেহরি আর ইফতার'), [
      ['रमज़ान का चाँद मुबारक! कल से रोज़े शुरू — अल्लाह आसानी फ़रमाए।', 'Ramadan Chaand Mubarak! The fasts begin tomorrow — may Allah make it easy.'],
      ['पहला रोज़ा मुबारक! अल्लाह आपका यह रोज़ा और पूरे महीने के रोज़े क़ुबूल करे।', 'Happy first roza! May Allah accept this fast and those of the whole month.'],
      ['सेहरी का वक़्त हो गया — उठिए, खाइए और नीयत कीजिए। सेहरी मुबारक! 🌙', 'It is time for sehri — wake up, eat and make your intention. Sehri Mubarak! 🌙'],
      ['इफ़्तार मुबारक! खजूर की मिठास और घर वालों का साथ — अल्लाह आपका रोज़ा क़ुबूल करे।', 'Iftar Mubarak! The sweetness of dates and family together — may Allah accept your fast.'],
      ['पहले रोज़े की भूख हमें उन लोगों की याद दिलाए जिनके पास रोज़ खाना नहीं होता।', 'May the hunger of the first fast remind us of those who do not have food every day.'],
      ['तरावीह की पहली रात मुबारक! अल्लाह हमें पूरे महीने खड़े रहने की हिम्मत दे।', 'Blessed first night of Taraweeh! May Allah give us strength to stand in prayer all month.'],
    ]],
    ['family', FAM_I, [
      ['अम्मी-अब्बू, रमज़ान मुबारक! आपकी सेहरी में बरकत और इफ़्तार में ख़ुशियाँ रहें।', 'Ammi and Abbu, Ramadan Mubarak! May your sehri be blessed and your iftar joyful.'],
      ['अम्मी, आपके हाथ की सेहरी के बिना रमज़ान अधूरा है। अल्लाह आपको सलामत रखे।', 'Ammi, Ramadan is incomplete without the sehri you make. May Allah keep you safe.'],
      ['पूरा घर साथ बैठकर इफ़्तार करे — अल्लाह हमें हर साल यह मौक़ा दे। रमज़ान मुबारक!', 'The whole family breaking the fast together — may Allah give us this every year. Ramadan Mubarak!'],
      ['बच्चो, इस रमज़ान रोज़ थोड़ा क़ुरआन पढ़ना और किसी एक की मदद ज़रूर करना।', 'Children, this Ramadan read a little Quran every day and be sure to help someone.'],
      ['जो घर वाले दूर हैं, उनके लिए इफ़्तार पर ख़ास दुआ — जल्दी साथ बैठेंगे, इंशाअल्लाह।', 'A special dua at iftar for family far away — we will sit together soon, insha’Allah.'],
    ]],
    ['friends', FRI, [
      ['भाई, रमज़ान मुबारक! इस बार तरावीह साथ पढ़ेंगे, पूरे महीने।', 'Brother, Ramadan Mubarak! This time we pray Taraweeh together, all month.'],
      ['दोस्त, एक इफ़्तार मेरे घर पक्का — अम्मी ने ख़ास पकौड़े बनाने का वादा किया है! 😄', 'Friend, one iftar at my place is fixed — Ammi has promised special pakoras! 😄'],
      ['रमज़ान करीम, यार! अल्लाह तुम्हारे रोज़े आसान करे और दुआएँ क़ुबूल करे।', 'Ramadan Kareem, buddy! May Allah make your fasts easy and accept your duas.'],
      ['इस महीने ग़ुस्सा कम, सब्र ज़्यादा — चलो एक-दूसरे को याद दिलाते रहेंगे।', 'Less anger, more patience this month — let us keep reminding each other.'],
      ['रोज़े में ऑफ़िस-कॉलेज का दिन लंबा लगे तो याद रखना — इफ़्तार क़रीब है! रमज़ान मुबारक।', 'If the day at work or college feels long while fasting, remember — iftar is near! Ramadan Mubarak.'],
    ]],
    ['dua', DUA, [
      ['या अल्लाह, हमें इस रमज़ान के रोज़े, नमाज़ और तिलावत की पूरी तौफ़ीक़ दे। आमीन।', 'O Allah, help us fully keep the fasts, prayers and recitation of this Ramadan. Ameen.'],
      ['अल्लाह इस महीने हमारे गुनाह माफ़ करे और हमें जहन्नम से बचाए।', 'May Allah forgive our sins this month and save us from the Fire.'],
      ['या अल्लाह, हमें शब-ए-क़द्र नसीब फ़रमा और उसकी बरकतें दे। आमीन।', 'O Allah, let us find Laylat al-Qadr and give us its blessings. Ameen.'],
      ['अल्लाह हर भूखे को खाना, हर बीमार को शिफ़ा और हर परेशान को सुकून दे।', 'May Allah give food to every hungry person, healing to every sick one and peace to every troubled heart.'],
      ['अल्लाह हमें सेहत के साथ ईद तक पहुँचाए और अगला रमज़ान भी नसीब करे।', 'May Allah let us reach Eid in good health and grant us the next Ramadan too.'],
    ]],
    ['short', SHORT, [
      ['रमज़ान मुबारक! 🌙', 'Ramadan Mubarak! 🌙'],
      ['रमज़ान करीम! ✨', 'Ramadan Kareem! ✨'],
      ['चाँद मुबारक! 🌙', 'Chaand Mubarak! 🌙'],
      ['पहला रोज़ा मुबारक! 🤲', 'Happy first roza! 🤲'],
      ['सब्र, शुक्र और दुआ का महीना। 🕌', 'A month of patience, gratitude and dua. 🕌'],
      ['दुआओं में याद रखिएगा। 🤍', 'Remember me in your duas. 🤍'],
    ]],
  ],
};

export const TITLES_JAN2 = {
  'shab-e-meraj': {
    hi: 'शब-ए-मेराज मुबारक 2027 — 30+ मुबारकबाद, दुआ और स्टेटस हिंदी और English में | NextGrade',
    en: 'Shab-e-Meraj Mubarak 2027 Wishes in Hindi and English — 30+ Messages, Duas, Status | NextGrade',
    hinglish: 'Shab-e-Meraj Mubarak 2027 Wishes in Hindi English — 30+ Dua aur Status | NextGrade',
    bn: 'শবে মেরাজ মোবারক ২০২৭ — ৩০+ শুভেচ্ছা, দোয়া আর স্ট্যাটাস হিন্দি আর English-এ | NextGrade',
  },
  'happy-guru-gobind-singh-jayanti': {
    hi: 'गुरु गोबिंद सिंह जयंती 2027 की बधाई — 30+ प्रकाश पर्व शुभकामनाएँ हिंदी और English में | NextGrade',
    en: 'Happy Guru Gobind Singh Jayanti 2027 Wishes in Hindi and English — 30+ Gurpurab Messages | NextGrade',
    hinglish: 'Guru Gobind Singh Jayanti 2027 Wishes in Hindi English — 30+ Gurpurab Messages | NextGrade',
    bn: 'গুরু গোবিন্দ সিং জয়ন্তী ২০২৭ শুভেচ্ছা — ৩০+ প্রকাশ পর্বের বার্তা হিন্দি আর English-এ | NextGrade',
  },
  'happy-vasant-panchami': {
    hi: 'वसंत पंचमी 2027 की शुभकामनाएँ — 30+ सरस्वती पूजा संदेश हिंदी और English में | NextGrade',
    en: 'Happy Vasant Panchami 2027 Wishes in Hindi and English — 30+ Saraswati Puja Messages | NextGrade',
    hinglish: 'Happy Basant Panchami 2027 Wishes in Hindi English — 30+ Saraswati Puja Messages | NextGrade',
    bn: 'বসন্ত পঞ্চমী ২০২৭ শুভেচ্ছা — ৩০+ সরস্বতী পুজোর বার্তা হিন্দি আর English-এ | NextGrade',
  },
  'happy-maha-shivratri': {
    hi: 'महाशिवरात्रि 2027 की शुभकामनाएँ — 30+ हिंदी और English संदेश, स्टेटस | NextGrade',
    en: 'Happy Maha Shivratri 2027 Wishes in Hindi and English — 30+ Messages and Status | NextGrade',
    hinglish: 'Happy Mahashivratri 2027 Wishes in Hindi English — 30+ Messages aur Status | NextGrade',
    bn: 'মহাশিবরাত্রি ২০২৭ শুভেচ্ছা — ৩০+ বার্তা আর স্ট্যাটাস হিন্দি আর English-এ | NextGrade',
  },
  'ramzan-mubarak': {
    hi: 'रमज़ान मुबारक 2027 — 35+ पहला रोज़ा, सेहरी-इफ़्तार, दुआ वाले संदेश हिंदी और English में | NextGrade',
    en: 'Ramadan Mubarak 2027 Wishes in Hindi and English — 35+ First Roza, Sehri, Iftar Messages | NextGrade',
    hinglish: 'Ramzan Mubarak 2027 Wishes in Hindi English — 35+ Pehla Roza, Sehri, Iftar Messages | NextGrade',
    bn: 'রমজান মোবারক ২০২৭ — ৩৫+ প্রথম রোজা, সেহরি-ইফতারের শুভেচ্ছা হিন্দি আর English-এ | NextGrade',
  },
};

export const DESC_JAN2 = {
  'shab-e-meraj': {
    hi: 'शब-ए-मेराज 2027 (27 रजब, लगभग 4–6 जनवरी, चाँद के हिसाब से) की 30+ मुबारकबाद हिंदी और English में — परिवार, दोस्त, दुआ वाले संदेश और स्टेटस। मेराज का मतलब भी।',
    en: '30+ Shab-e-Meraj 2027 wishes in Hindi and English (27 Rajab, expected ~4–6 January, moon-based) for family and friends, with dua messages, status lines and the meaning.',
    hinglish: 'Shab-e-Meraj 2027 (27 Rajab, lagbhag 4–6 January, chaand ke hisaab se) ki 30+ mubarakbaad Hindi aur English mein — family, dost, dua wale messages aur status.',
    bn: 'শবে মেরাজ ২০২৭ (২৭ রজব, আনুমানিক ৪–৬ জানুয়ারি, চাঁদ অনুযায়ী)-এর ৩০+ শুভেচ্ছা হিন্দি আর English-এ — পরিবার, বন্ধু, দোয়ার বার্তা, স্ট্যাটাস আর মেরাজের অর্থ।',
  },
  'happy-guru-gobind-singh-jayanti': {
    hi: 'गुरु गोबिंद सिंह जयंती 2027 (15 जनवरी, शुक्रवार; नानकशाही में 5 जनवरी) की 30+ बधाइयाँ हिंदी और English में — परिवार, दोस्त, ऑफ़िस और गुरपुरब स्टेटस।',
    en: '30+ Guru Gobind Singh Jayanti 2027 wishes (Friday 15 January; 5 January by the Nanakshahi calendar) in Hindi and English for family, friends, office and Gurpurab status.',
    hinglish: 'Guru Gobind Singh Jayanti 2027 (15 January, Shukravaar; Nanakshahi mein 5 January) ki 30+ wishes Hindi aur English mein — family, dost, office aur Gurpurab status.',
    bn: 'গুরু গোবিন্দ সিং জয়ন্তী ২০২৭ (১৫ জানুয়ারি, শুক্রবার; নানকশাহীতে ৫ জানুয়ারি)-এর ৩০+ শুভেচ্ছা হিন্দি আর English-এ — পরিবার, বন্ধু, অফিস আর গুরপুরব স্ট্যাটাস।',
  },
  'happy-vasant-panchami': {
    hi: 'वसंत पंचमी 2027 (11 फ़रवरी, गुरुवार) की 30+ शुभकामनाएँ हिंदी और English में — सरस्वती पूजा, परिवार, दोस्त, छात्र, टीचर, ऑफ़िस और स्टेटस। कॉपी करें, WhatsApp पर भेजें।',
    en: '30+ Vasant Panchami 2027 (Thursday, 11 February) wishes in Hindi and English — Saraswati Puja messages for family, friends, students, teachers, office and status.',
    hinglish: 'Basant Panchami 2027 (11 February, Guruvaar) ki 30+ wishes Hindi aur English mein — Saraswati Puja, family, dost, students, teachers, office aur status. Copy karke bhejo.',
    bn: 'বসন্ত পঞ্চমী ২০২৭ (১১ ফেব্রুয়ারি, বৃহস্পতিবার)-এর ৩০+ শুভেচ্ছা হিন্দি আর English-এ — সরস্বতী পুজো, পরিবার, বন্ধু, ছাত্রছাত্রী, শিক্ষক, অফিস আর স্ট্যাটাস।',
  },
  'happy-maha-shivratri': {
    hi: 'महाशिवरात्रि 2027 (6 मार्च, शनिवार) की 30+ शुभकामनाएँ हिंदी और English में — परिवार, दोस्त, ऑफ़िस-बॉस, व्रत रखने वालों के लिए और हर हर महादेव स्टेटस। कॉपी करें, भेजें।',
    en: '30+ Maha Shivratri 2027 (Saturday, 6 March) wishes in Hindi and English for family, friends, office and boss and those fasting, plus Har Har Mahadev status lines.',
    hinglish: 'Mahashivratri 2027 (6 March, Shanivaar) ki 30+ wishes Hindi aur English mein — family, dost, office-boss, vrat rakhne walon ke liye aur Har Har Mahadev status.',
    bn: 'মহাশিবরাত্রি ২০২৭ (৬ মার্চ, শনিবার)-এর ৩০+ শুভেচ্ছা হিন্দি আর English-এ — পরিবার, বন্ধু, অফিস, উপবাসীদের জন্য আর হর হর মহাদেব স্ট্যাটাস। কপি করে পাঠান।',
  },
  'ramzan-mubarak': {
    hi: 'रमज़ान मुबारक 2027 (लगभग 8–9 फ़रवरी से, चाँद के हिसाब से) — 35+ संदेश हिंदी और English में: चाँद मुबारक, पहला रोज़ा, सेहरी-इफ़्तार, परिवार, दोस्त, दुआ और स्टेटस।',
    en: '35+ Ramadan Mubarak 2027 wishes in Hindi and English (from ~8–9 February, moon-based): Chaand Mubarak, first roza, sehri and iftar, family, friends, duas and status.',
    hinglish: 'Ramzan Mubarak 2027 (lagbhag 8–9 February se, chaand ke hisaab se) — 35+ messages Hindi aur English mein: Chaand Mubarak, pehla roza, sehri-iftar, dua aur status.',
    bn: 'রমজান মোবারক ২০২৭ (আনুমানিক ৮–৯ ফেব্রুয়ারি থেকে, চাঁদ অনুযায়ী) — ৩৫+ শুভেচ্ছা হিন্দি আর English-এ: চাঁদ মোবারক, প্রথম রোজা, সেহরি-ইফতার, দোয়া আর স্ট্যাটাস।',
  },
};

// Related pages shown on the wish page. '=' prefix = absolute path used as is (page not built in that language).
export const WISH_LINKS_JAN2 = {
  'shab-e-meraj': {
    hi: ['रजब, शाबान और रमज़ान के लिए और', [['/wishes/rajab-mubarak/', '🌙 रजब मुबारक'], ['/wishes/shaban-mubarak/', '🌙 शाबान मुबारक'], ['/wishes/shab-e-barat/', '🕯️ शब-ए-बरात मुबारक'], ['/wishes/ramzan-mubarak/', '🌙 रमज़ान मुबारक 2027'], ['/islamic-calendar/', '📅 इस्लामी कैलेंडर 2027'], ['/dua/', '🤲 रोज़ की दुआएँ']]],
    en: ['More for Rajab, Sha’ban and Ramadan', [['/wishes/rajab-mubarak/', '🌙 Rajab Mubarak'], ['/wishes/shaban-mubarak/', '🌙 Shaban Mubarak'], ['/wishes/shab-e-barat/', '🕯️ Shab-e-Barat Mubarak'], ['/wishes/ramzan-mubarak/', '🌙 Ramadan Mubarak 2027'], ['/islamic-calendar/', '📅 Islamic calendar 2027'], ['/dua/', '🤲 Daily duas']]],
    hinglish: ['Rajab, Shaban aur Ramzan ke liye aur', [['/wishes/rajab-mubarak/', '🌙 Rajab Mubarak'], ['/wishes/shaban-mubarak/', '🌙 Shaban Mubarak'], ['/wishes/shab-e-barat/', '🕯️ Shab-e-Barat Mubarak'], ['/wishes/ramzan-mubarak/', '🌙 Ramzan Mubarak 2027'], ['/islamic-calendar/', '📅 Islamic calendar 2027'], ['=/en/dua/', '🤲 Roz ki duayein']]],
    bn: ['রজব, শাবান আর রমজানের জন্য আরও', [['/wishes/rajab-mubarak/', '🌙 রজব মোবারক'], ['/wishes/shaban-mubarak/', '🌙 শাবান মোবারক'], ['/wishes/shab-e-barat/', '🕯️ শবে বরাত মোবারক'], ['/wishes/ramzan-mubarak/', '🌙 রমজান মোবারক ২০২৭'], ['/islamic-calendar/', '📅 ইসলামি ক্যালেন্ডার ২০২৭'], ['/dua/', '🤲 রোজকার দোয়া']]],
  },
  'happy-guru-gobind-singh-jayanti': {
    hi: ['गुरपुरब के लिए और', [['/festivals/guru-gobind-singh-jayanti/', '🙏 गुरु गोबिंद सिंह जयंती 2027 — जीवन और ख़ालसा'], ['/wishes/punjabi/gurpurab/', '🙏 ਪੰਜਾਬੀ गुरपुरब बधाइयाँ'], ['/festivals/guru-nanak-jayanti/', '🪔 गुरु नानक जयंती'], ['/festivals/baisakhi/', '🌾 बैसाखी'], ['/wishes/lohri/', '🔥 लोहड़ी की शुभकामनाएँ'], ['/wishes/happy-vasant-panchami/', '🪷 वसंत पंचमी की शुभकामनाएँ']]],
    en: ['More for Gurpurab', [['/festivals/guru-gobind-singh-jayanti/', '🙏 Guru Gobind Singh Jayanti 2027 — life and the Khalsa'], ['=/wishes/punjabi/gurpurab/', '🙏 Gurpurab wishes in Punjabi'], ['/festivals/guru-nanak-jayanti/', '🪔 Guru Nanak Jayanti'], ['/festivals/baisakhi/', '🌾 Baisakhi'], ['/wishes/lohri/', '🔥 Lohri wishes'], ['/wishes/happy-vasant-panchami/', '🪷 Vasant Panchami wishes']]],
    hinglish: ['Gurpurab ke liye aur', [['/festivals/guru-gobind-singh-jayanti/', '🙏 Guru Gobind Singh Jayanti 2027 — jeevan aur Khalsa'], ['=/wishes/punjabi/gurpurab/', '🙏 Punjabi mein Gurpurab wishes'], ['/festivals/guru-nanak-jayanti/', '🪔 Guru Nanak Jayanti'], ['/festivals/baisakhi/', '🌾 Baisakhi'], ['/wishes/lohri/', '🔥 Lohri wishes'], ['/wishes/happy-vasant-panchami/', '🪷 Vasant Panchami wishes']]],
    bn: ['গুরপুরবের জন্য আরও', [['/festivals/guru-gobind-singh-jayanti/', '🙏 গুরু গোবিন্দ সিং জয়ন্তী ২০২৭'], ['=/wishes/punjabi/gurpurab/', '🙏 পাঞ্জাবিতে গুরপুরব শুভেচ্ছা'], ['/festivals/guru-nanak-jayanti/', '🪔 গুরু নানক জয়ন্তী'], ['/festivals/baisakhi/', '🌾 বৈশাখী'], ['/wishes/lohri/', '🔥 লোহরির শুভেচ্ছা'], ['/wishes/happy-vasant-panchami/', '🪷 বসন্ত পঞ্চমীর শুভেচ্ছা']]],
  },
  'happy-vasant-panchami': {
    hi: ['वसंत पंचमी और सरस्वती पूजा के लिए और', [['/festivals/vasant-panchami/', '🪷 वसंत पंचमी 2027 — पूजा और महत्व'], ['/speech/saraswati-puja/', '🎤 सरस्वती पूजा पर भाषण'], ['/nibandh/vasant-panchami/', '📝 वसंत पंचमी पर निबंध'], ['/wishes/happy-maha-shivratri/', '🔱 महाशिवरात्रि की शुभकामनाएँ']]],
    en: ['More for Vasant Panchami and Saraswati Puja', [['/festivals/vasant-panchami/', '🪷 Vasant Panchami 2027 — puja and meaning'], ['/speech/saraswati-puja/', '🎤 Saraswati Puja speech'], ['/nibandh/vasant-panchami/', '📝 Essay on Vasant Panchami'], ['/wishes/happy-maha-shivratri/', '🔱 Maha Shivratri wishes']]],
    hinglish: ['Vasant Panchami aur Saraswati Puja ke liye aur', [['/festivals/vasant-panchami/', '🪷 Vasant Panchami 2027 — puja aur mahatva'], ['/speech/saraswati-puja/', '🎤 Saraswati Puja speech'], ['/nibandh/vasant-panchami/', '📝 Vasant Panchami nibandh'], ['/wishes/happy-maha-shivratri/', '🔱 Mahashivratri wishes']]],
    bn: ['বসন্ত পঞ্চমী আর সরস্বতী পুজোর জন্য আরও', [['/festivals/vasant-panchami/', '🪷 বসন্ত পঞ্চমী ২০২৭'], ['/speech/saraswati-puja/', '🎤 সরস্বতী পুজোর বক্তৃতা'], ['/nibandh/vasant-panchami/', '📝 বসন্ত পঞ্চমীর রচনা'], ['/wishes/happy-maha-shivratri/', '🔱 মহাশিবরাত্রির শুভেচ্ছা']]],
  },
  'happy-maha-shivratri': {
    hi: ['महाशिवरात्रि के लिए और', [['/festivals/maha-shivratri/', '🔱 महाशिवरात्रि 2027 — पूजा, व्रत और महत्व'], ['/festivals/holi/', '🎨 होली 2027'], ['/wishes/happy-vasant-panchami/', '🪷 वसंत पंचमी की शुभकामनाएँ']]],
    en: ['More for Maha Shivratri', [['/festivals/maha-shivratri/', '🔱 Maha Shivratri 2027 — puja, fast and meaning'], ['/festivals/holi/', '🎨 Holi 2027'], ['/wishes/happy-vasant-panchami/', '🪷 Vasant Panchami wishes']]],
    hinglish: ['Mahashivratri ke liye aur', [['/festivals/maha-shivratri/', '🔱 Mahashivratri 2027 — puja, vrat aur mahatva'], ['/festivals/holi/', '🎨 Holi 2027'], ['/wishes/happy-vasant-panchami/', '🪷 Vasant Panchami wishes']]],
    bn: ['মহাশিবরাত্রির জন্য আরও', [['/festivals/maha-shivratri/', '🔱 মহাশিবরাত্রি ২০২৭'], ['/festivals/holi/', '🎨 হোলি ২০২৭'], ['/wishes/happy-vasant-panchami/', '🪷 বসন্ত পঞ্চমীর শুভেচ্ছা']]],
  },
  'ramzan-mubarak': {
    hi: ['रमज़ान के लिए और', [['/ramzan/', '🕌 रमज़ान 2027 सेहरी-इफ़्तार टाइम टेबल'], ['/dua/roza-ki-dua/', '🤲 रोज़ा रखने और खोलने की दुआ'], ['/islamic-calendar/', '📅 इस्लामी कैलेंडर 2027'], ['/festivals/eid-ul-fitr/', '🌙 ईद-उल-फ़ित्र 2027'], ['/wishes/shaban-mubarak/', '🌙 शाबान मुबारक'], ['/wishes/shab-e-barat/', '🕯️ शब-ए-बरात मुबारक'], ['/wishes/shab-e-meraj/', '🌙 शब-ए-मेराज मुबारक']]],
    en: ['More for Ramadan', [['/ramzan/', '🕌 Ramadan 2027 sehri and iftar timetable'], ['/dua/roza-ki-dua/', '🤲 Dua for keeping and breaking the fast'], ['/islamic-calendar/', '📅 Islamic calendar 2027'], ['/festivals/eid-ul-fitr/', '🌙 Eid al-Fitr 2027'], ['/wishes/shaban-mubarak/', '🌙 Shaban Mubarak'], ['/wishes/shab-e-barat/', '🕯️ Shab-e-Barat Mubarak'], ['/wishes/shab-e-meraj/', '🌙 Shab-e-Meraj Mubarak']]],
    hinglish: ['Ramzan ke liye aur', [['/ramzan/', '🕌 Ramzan 2027 sehri-iftar time table'], ['/dua/roza-ki-dua/', '🤲 Roza rakhne aur kholne ki dua'], ['/islamic-calendar/', '📅 Islamic calendar 2027'], ['/festivals/eid-ul-fitr/', '🌙 Eid-ul-Fitr 2027'], ['/wishes/shaban-mubarak/', '🌙 Shaban Mubarak'], ['/wishes/shab-e-barat/', '🕯️ Shab-e-Barat Mubarak'], ['/wishes/shab-e-meraj/', '🌙 Shab-e-Meraj Mubarak']]],
    bn: ['রমজানের জন্য আরও', [['/ramzan/', '🕌 রমজান ২০২৭ সেহরি-ইফতারের সময়সূচি'], ['/dua/roza-ki-dua/', '🤲 রোজা রাখা আর খোলার দোয়া'], ['/islamic-calendar/', '📅 ইসলামি ক্যালেন্ডার ২০২৭'], ['/festivals/eid-ul-fitr/', '🌙 ঈদুল ফিতর ২০২৭'], ['/wishes/shaban-mubarak/', '🌙 শাবান মোবারক'], ['/wishes/shab-e-barat/', '🕯️ শবে বরাত মোবারক'], ['/wishes/shab-e-meraj/', '🌙 শবে মেরাজ মোবারক']]],
  },
};

// 2 Jan 2027: Ramzan ka chand, Alvida Jumma, Chand Raat (src/wishes-ramzan2.mjs) ride on this file's exports, so no other wiring
WISHES_JAN2.push(...WISHES_RZ2);
for (const code of ['en', 'hinglish', 'bn']) Object.assign(WISHES_JAN2_I18N[code], WISHES_RZ2_I18N[code]);
Object.assign(PAIRS_JAN2, PAIRS_RZ2);
Object.assign(TITLES_JAN2, TITLES_RZ2);
Object.assign(DESC_JAN2, DESC_RZ2);
Object.assign(WISH_LINKS_JAN2, WISH_LINKS_RZ2);
{
  const add = { hi: [['/wishes/ramzan-ka-chand-mubarak/', '🌙 रमज़ान का चाँद मुबारक'], ['/wishes/alvida-jumma/', '🕌 अलविदा जुम्मा मुबारक'], ['/wishes/chand-raat-mubarak/', '🌙 चाँद रात मुबारक']], en: [['/wishes/ramzan-ka-chand-mubarak/', '🌙 Ramadan Chand Mubarak'], ['/wishes/alvida-jumma/', '🕌 Alvida Jumma Mubarak'], ['/wishes/chand-raat-mubarak/', '🌙 Chand Raat Mubarak']], hinglish: [['/wishes/ramzan-ka-chand-mubarak/', '🌙 Ramzan ka Chand Mubarak'], ['/wishes/alvida-jumma/', '🕌 Alvida Jumma Mubarak'], ['/wishes/chand-raat-mubarak/', '🌙 Chand Raat Mubarak']], bn: [['/wishes/ramzan-ka-chand-mubarak/', '🌙 রমজানের চাঁদ মোবারক'], ['/wishes/alvida-jumma/', '🕌 জুমাতুল বিদা মোবারক'], ['/wishes/chand-raat-mubarak/', '🌙 চাঁদ রাত মোবারক']] };
  for (const code of Object.keys(add)) WISH_LINKS_JAN2['ramzan-mubarak'][code][1].splice(1, 0, ...add[code]);
}
