/**
 * 2 Jan 2027: three more Ramadan wish pages, same shape as src/wishes-jan2.mjs (merged into its exports at the end of
 * that file, so no other wiring): /wishes/ramzan-ka-chand-mubarak/, /wishes/alvida-jumma/, /wishes/chand-raat-mubarak/.
 * Why: GSC "rajab ka chand mubarak" 236 imp @ 9, "rajab chand mubarak wishes" 119 — moon-night greetings are searched
 * on their own. Own text only. Islamic dates are moon-based estimates (Umm al-Qura: 1 Ramadan 1448 = 8 Feb 2027,
 * 1 Shawwal = 9 Mar 2027; South Asia by sighting, usually a day later), always "confirm with your local announcement".
 * Alvida Jumma = Friday 5 Mar 2027 in both cases (the next Friday, 12 Mar, is after Eid).
 */
const H = (hi, en, hinglish, bn) => ({ hi, en, hinglish, bn });

// ---- Hindi entries (same shape as WISHES_JAN2)
export const WISHES_RZ2 = [
  {
    slug: 'ramzan-ka-chand-mubarak',
    emoji: '🌙',
    nameHi: 'रमज़ान का चाँद मुबारक 2027',
    nameEn: 'Ramadan Chand Mubarak 2027',
    greetHi: 'रमज़ान का चाँद मुबारक',
    greetEn: 'Ramadan Chand Mubarak',
    colors: ['#0b3d5c', '#1864ab'],
    introHi:
      'रमज़ान का चाँद 29 शाबान की शाम देखा जाता है। 2027 में सऊदी अरब और खाड़ी देशों में यह लगभग रविवार 7 फ़रवरी की शाम और भारत, पाकिस्तान, बांग्लादेश में लगभग सोमवार 8 फ़रवरी की शाम दिख सकता है — चाँद दिखने की अगली सुबह पहला रोज़ा होता है। सही तारीख़ अपनी मस्जिद या रूयत-ए-हिलाल कमेटी के ऐलान से ही मानें। यहाँ चाँद रात के लिए 30+ नई मुबारकबाद हैं — हिंदी और English दोनों में।',
    aboutHi: [
      'इस्लामी महीना चाँद से चलता है: 29वीं तारीख़ की शाम को नया चाँद (हिलाल) देखा जाता है। चाँद नज़र आ जाए तो अगला महीना उसी रात से शुरू हो जाता है; न दिखे तो चल रहा महीना 30 दिन का पूरा किया जाता है। रमज़ान के चाँद का ऐलान होते ही मस्जिदों में तरावीह शुरू हो जाती है और घरों में पहली सेहरी की तैयारी होने लगती है।',
      'इसी वजह से अलग-अलग देशों में रमज़ान एक दिन आगे-पीछे शुरू होता है। सऊदी अरब उम्म-उल-क़ुरा कैलेंडर और वहाँ की अदालत के ऐलान से चलता है; उत्तर अमेरिका में कई संस्थाएँ हिसाब (कैलकुलेशन) से तारीख़ तय करती हैं; भारत, पाकिस्तान और बांग्लादेश में स्थानीय चाँद देखने वाली कमेटियाँ ऐलान करती हैं। 2027 में अनुमान है कि खाड़ी और अमेरिका-कनाडा में पहला रोज़ा 8 फ़रवरी और दक्षिण एशिया में 9 फ़रवरी को होगा।',
      'नया चाँद देखकर बहुत से लोग यह दुआ पढ़ते हैं: "अल्लाहुम्मा अहलिल्हु अलैना बिल-युम्नि वल-ईमान, वस-सलामति वल-इस्लाम, रब्बी व रब्बुकल्लाह" — ऐ अल्लाह, इस चाँद को हम पर बरकत, ईमान, सलामती और इस्लाम के साथ निकाल; (ऐ चाँद) मेरा और तेरा रब अल्लाह है। यह रिवायत जामे तिर्मिज़ी (3451) में है।',
      'चाँद रात के संदेश छोटे और दुआ वाले रखें: रमज़ान तक पहुँचने का शुक्र, आने वाले रोज़ों के लिए हिम्मत की दुआ और एक-दूसरे को दुआओं में याद रखने की गुज़ारिश। अगर आपके शहर में चाँद एक दिन बाद दिखे तो बहस न करें — अपने इलाक़े के ऐलान के साथ चलें और उसी रात मुबारकबाद भेजें।',
    ],
    aboutEn:
      'The Ramadan moon is looked for on the evening of 29 Sha’ban. In 2027 it is expected on the evening of Sunday 7 February in Saudi Arabia and the Gulf and of Monday 8 February in India, Pakistan and Bangladesh, with the first fast the next morning — always follow your mosque or moon-sighting committee. This page has 30+ original “Ramadan Chand Mubarak” wishes in Hindi and English for family, friends and status, the new-moon dua (Tirmidhi 3451) and why the start date differs between countries.',
    wishesHi: [
      'रमज़ान का चाँद मुबारक! अल्लाह हमें इस पूरे महीने रोज़े, नमाज़ और तिलावत की तौफ़ीक़ दे। आमीन।',
      'चाँद नज़र आ गया — कल पहला रोज़ा है! आपको और आपके घर वालों को रमज़ान का चाँद मुबारक।',
      'अल्लाह का शुक्र है कि उसने हमें फिर से रमज़ान तक पहुँचाया। चाँद मुबारक!',
      'इस नए चाँद के साथ आपके घर में रहमत, बरकत और सुकून उतरे। रमज़ान करीम!',
      'आज रात तरावीह, कल सुबह सेहरी — अल्लाह यह महीना आसान और क़ुबूल बनाए।',
      'चाँद मुबारक! इस रमज़ान हमें भी अपनी दुआओं में याद रखिएगा।',
      'रमज़ान का हिलाल हमारे दिलों में नई रोशनी और नेकी का इरादा लेकर आए।',
    ],
    wishesEn: [
      'Ramadan Chand Mubarak! May Allah help us keep the fasts, prayers and recitation of this whole month. Ameen.',
      'The moon has been sighted — the first fast is tomorrow! Chand Mubarak to you and your family.',
      'All praise to Allah for letting us reach Ramadan once more. Chand Mubarak!',
      'With this new moon, may mercy, barakah and peace come to your home. Ramadan Kareem!',
      'Taraweeh tonight, sehri at dawn — may Allah make this month easy and accepted.',
      'Chand Mubarak! Please remember us in your duas this Ramadan.',
    ],
    faq: [
      { q: 'रमज़ान 2027 का चाँद कब दिखेगा?', a: 'अनुमान है कि सऊदी अरब और खाड़ी देशों में रविवार 7 फ़रवरी 2027 की शाम और भारत, पाकिस्तान, बांग्लादेश में सोमवार 8 फ़रवरी की शाम चाँद दिख सकता है। पहला रोज़ा अगली सुबह, यानी 8 या 9 फ़रवरी को होगा। आख़िरी फ़ैसला आपकी मस्जिद या रूयत-ए-हिलाल कमेटी का ऐलान है।' },
      { q: 'अलग-अलग देशों में रमज़ान अलग दिन क्यों शुरू होता है?', a: 'क्योंकि हर इलाक़े में नया चाँद अलग समय पर दिखता है और कुछ देश आँख से चाँद देखने पर, कुछ हिसाब (कैलकुलेशन) पर चलते हैं। इसलिए एक दिन का फ़र्क़ आम बात है — अपने इलाक़े के ऐलान के साथ चलें।' },
      { q: 'नया चाँद देखकर कौन सी दुआ पढ़ते हैं?', a: '"अल्लाहुम्मा अहलिल्हु अलैना बिल-युम्नि वल-ईमान, वस-सलामति वल-इस्लाम, रब्बी व रब्बुकल्लाह" — यह दुआ जामे तिर्मिज़ी (3451) में आई है। मतलब: ऐ अल्लाह, इस चाँद को हम पर बरकत, ईमान, सलामती और इस्लाम के साथ निकाल।' },
      { q: 'चाँद दिखने के बाद क्या होता है?', a: 'उसी रात इशा के बाद तरावीह शुरू होती है, और रात के आख़िरी हिस्से में सेहरी खाकर अगली सुबह पहला रोज़ा रखा जाता है। अपने शहर का सेहरी-इफ़्तार समय हमारे रमज़ान टाइम टेबल पेज पर देखें।' },
      { q: 'क्या इन संदेशों को कॉपी कर सकते हैं?', a: 'हाँ, ये सब हमारे अपने लिखे हैं। आप इन्हें मुफ़्त कॉपी करके WhatsApp, Instagram या SMS पर भेज सकते हैं। "दोनों कॉपी करें" से हिंदी और English एक साथ कॉपी होती है।' },
    ],
  },
  {
    slug: 'alvida-jumma',
    emoji: '🕌',
    nameHi: 'अलविदा जुम्मा मुबारक 2027',
    nameEn: 'Alvida Jumma Mubarak 2027',
    greetHi: 'अलविदा जुम्मा मुबारक',
    greetEn: 'Alvida Jumma Mubarak',
    colors: ['#1b3a5e', '#0b7285'],
    introHi:
      'अलविदा जुम्मा (जुमातुल विदा) रमज़ान का आख़िरी जुम्मा है। 2027 में यह शुक्रवार 5 मार्च को पड़ने का अनुमान है — रमज़ान 8 फ़रवरी से शुरू हो या 9 से, दोनों हालात में ईद से पहले का आख़िरी जुम्मा यही है। फिर भी अपने इलाक़े के चाँद के ऐलान के साथ चलें। यहाँ अलविदा जुम्मा के लिए 30+ नई मुबारकबाद हैं — परिवार, दोस्तों, दुआ वाले संदेश और छोटे स्टेटस, हिंदी और English में।',
    aboutHi: [
      'जुम्मा हर हफ़्ते मुसलमानों के लिए ख़ास दिन है, और रमज़ान का आख़िरी जुम्मा इसलिए दिल को छूता है क्योंकि इसके साथ मुबारक महीना विदा होने लगता है। भारत, पाकिस्तान और बांग्लादेश में इस दिन मस्जिदें भरी रहती हैं, ख़ुत्बे में रमज़ान को विदा करने और बचे दिनों की क़द्र करने की याद दिलाई जाती है, और बहुत से लोग नए कपड़े पहनकर जल्दी मस्जिद पहुँचते हैं।',
      '2027 में रमज़ान 1448 हिजरी लगभग 8–9 फ़रवरी से शुरू होकर 9–10 मार्च के आसपास ईद पर पूरा होने का अनुमान है। उस हिसाब से 5 मार्च का शुक्रवार रमज़ान का आख़िरी जुम्मा बनता है — खाड़ी देशों में यह 26 रमज़ान और दक्षिण एशिया में 25 रमज़ान के आसपास होगा। यह आख़िरी दस रातों का हिस्सा है, जिनमें शब-ए-क़द्र तलाश की जाती है।',
      'एक बात साफ़ समझ लें: उलेमा के मुताबिक़ जुम्मा की नमाज़ इस दिन भी वैसी ही है जैसी हर हफ़्ते — अलविदा जुम्मा के लिए कोई अलग नमाज़ तय नहीं है। कुछ जगहों पर इस दिन "क़ज़ा-ए-उमरी" की ख़ास नमाज़ का रिवाज है, लेकिन बहुत से उलेमा कहते हैं कि छूटी नमाज़ें एक-एक करके ही अदा करनी होती हैं। किसी मसले पर शक हो तो अपने भरोसे के आलिम से पूछें।',
      'अलविदा जुम्मा के संदेश में जुदाई का एहसास भी हो और उम्मीद भी: बचे रोज़ों के क़ुबूल होने की दुआ, शब-ए-क़द्र पाने की तमन्ना, फ़ितरा और सदक़ा की याद, और अगले रमज़ान तक ज़िंदगी और सेहत की दुआ। शोर-शराबे से बेहतर है कि यह दिन इबादत और घर वालों के साथ गुज़ारा जाए।',
    ],
    aboutEn:
      'Alvida Jumma (Jumu’atul Wida) is the last Friday of Ramadan. In 2027 it is expected on Friday 5 March — whether Ramadan starts on 8 or 9 February, this is the last Friday before Eid — but follow your local moon announcement. The Friday prayer on this day is the same as any Jumma; there is no separate “Alvida” prayer. This page has 30+ original Alvida Jumma wishes in Hindi and English for family, friends, duas and status.',
    wishesHi: [
      'अलविदा जुम्मा मुबारक! अल्लाह हमारे सारे रोज़े, नमाज़ें और दुआएँ क़ुबूल करे। आमीन।',
      'रमज़ान का आख़िरी जुम्मा — दिल उदास है, पर दुआ है कि अल्लाह हमें अगला रमज़ान भी नसीब करे।',
      'इस मुबारक जुम्मे पर अल्लाह आपके घर को रहमत और बरकत से भर दे। अलविदा जुम्मा मुबारक।',
      'बचे हुए दिन बहुत क़ीमती हैं — अल्लाह हमें शब-ए-क़द्र नसीब फ़रमाए। अलविदा जुम्मा मुबारक!',
      'आज की नमाज़ के बाद हमें भी अपनी दुआओं में याद रखिएगा। अलविदा जुम्मा मुबारक।',
      'अल्लाह हमारे गुनाह माफ़ करे और रमज़ान की बरकतें साल भर साथ रखे। आमीन।',
      'विदा होते रमज़ान को सलाम — और आपको अलविदा जुम्मा की दिली मुबारकबाद।',
    ],
    wishesEn: [
      'Alvida Jumma Mubarak! May Allah accept all our fasts, prayers and duas. Ameen.',
      'The last Friday of Ramadan — the heart is heavy, but we pray Allah grants us the next Ramadan too.',
      'On this blessed Friday, may Allah fill your home with mercy and barakah. Alvida Jumma Mubarak.',
      'The days left are precious — may Allah let us find Laylat al-Qadr. Alvida Jumma Mubarak!',
      'Please remember us in your duas after today’s prayer. Alvida Jumma Mubarak.',
      'Farewell to a blessed month — and warm Alvida Jumma greetings to you and your family.',
    ],
    faq: [
      { q: 'अलविदा जुम्मा 2027 कब है?', a: 'अनुमान है कि शुक्रवार 5 मार्च 2027 को। रमज़ान 8 फ़रवरी से शुरू हो या 9 फ़रवरी से, दोनों हालात में ईद (लगभग 9–10 मार्च) से पहले का आख़िरी शुक्रवार 5 मार्च ही है। फिर भी अपने इलाक़े के चाँद के ऐलान से पक्का कर लें।' },
      { q: 'अलविदा जुम्मा का मतलब क्या है?', a: '"अलविदा" का मतलब है विदाई। रमज़ान के आख़िरी जुम्मे को अलविदा जुम्मा या जुमातुल विदा कहते हैं, क्योंकि इसके बाद यह मुबारक महीना विदा होने वाला होता है।' },
      { q: 'क्या अलविदा जुम्मा की कोई अलग नमाज़ है?', a: 'नहीं। उलेमा के मुताबिक़ इस दिन भी जुम्मा की वही नमाज़ है जो हर शुक्रवार होती है। "क़ज़ा-ए-उमरी" जैसी ख़ास नमाज़ के रिवाज पर बहुत से उलेमा ऐतराज़ करते हैं — छूटी नमाज़ें अलग-अलग अदा करनी होती हैं। शक हो तो किसी आलिम से पूछें।' },
      { q: 'अलविदा जुम्मा पर क्या करें?', a: 'वक़्त से पहले नहा-धोकर मस्जिद जाएँ, ख़ुत्बा ध्यान से सुनें, ज़्यादा दुआ और दुरूद पढ़ें, फ़ितरा और सदक़ा की तैयारी करें और आख़िरी दस रातों में शब-ए-क़द्र की तलाश जारी रखें।' },
      { q: 'क्या इन संदेशों को कॉपी कर सकते हैं?', a: 'हाँ, ये सब हमारे अपने लिखे हैं। आप इन्हें मुफ़्त कॉपी करके WhatsApp, Instagram या SMS पर भेज सकते हैं।' },
    ],
  },
  {
    slug: 'chand-raat-mubarak',
    emoji: '🌙',
    nameHi: 'चाँद रात मुबारक 2027',
    nameEn: 'Chand Raat Mubarak 2027',
    greetHi: 'चाँद रात मुबारक',
    greetEn: 'Chand Raat Mubarak',
    colors: ['#3b1f5e', '#c2255c'],
    introHi:
      'चाँद रात ईद-उल-फ़ित्र से पहले की वह रात है जब शव्वाल का चाँद दिखता है। 2027 में यह सऊदी अरब और खाड़ी देशों में लगभग सोमवार 8 मार्च की शाम और भारत, पाकिस्तान, बांग्लादेश में लगभग मंगलवार 9 मार्च की शाम हो सकती है — अगली सुबह ईद। चाँद न दिखे तो 30वाँ रोज़ा रखा जाता है और चाँद रात एक दिन आगे खिसक जाती है, इसलिए अपने इलाक़े का ऐलान ज़रूर सुनें। यहाँ 30+ नई चाँद रात मुबारक शुभकामनाएँ हैं।',
    aboutHi: [
      'रमज़ान के 29 या 30 रोज़े पूरे होने पर शव्वाल का चाँद देखा जाता है। चाँद दिखने का ऐलान होते ही घरों में ख़ुशी फैल जाती है — यही चाँद रात है। भारत, पाकिस्तान और बांग्लादेश में इस रात बाज़ार देर तक खुले रहते हैं, लड़कियाँ और औरतें मेहंदी लगाती हैं, चूड़ियाँ ख़रीदी जाती हैं और सुबह की सेवइयों और शीर-ख़ुरमे की तैयारी होती है।',
      'इस रात से ईद की नमाज़ तक तकबीर पढ़ी जाती है: "अल्लाहु अकबर, अल्लाहु अकबर, ला इलाहा इल्लल्लाह, वल्लाहु अकबर, अल्लाहु अकबर, व लिल्लाहिल हम्द।" क़ुरआन (सूरह बक़रा 2:185) में रोज़ों की गिनती पूरी करके अल्लाह की बड़ाई बयान करने की बात आई है, और बहुत से लोग इसी को चाँद रात और ईद की सुबह की तकबीर से जोड़ते हैं।',
      'चाँद रात ख़ुशी के साथ ज़िम्मेदारी की भी रात है। सदक़ा-ए-फ़ित्र (फ़ितरा) ईद की नमाज़ से पहले अदा करना होता है, ताकि ग़रीब घरों में भी ईद मनाई जा सके — बहुत से लोग इसे चाँद रात या उससे पहले ही दे देते हैं। फ़ितरे की रक़म हर इलाक़े के उलेमा ऐलान करते हैं, इसलिए अपनी मस्जिद से पूछें।',
      '2027 में ईद-उल-फ़ित्र खाड़ी देशों और उत्तर अमेरिका में लगभग 9 मार्च और दक्षिण एशिया में लगभग 10 मार्च को होने का अनुमान है। चाँद रात के संदेश में महीने भर की इबादत के क़ुबूल होने की दुआ, ईद की ख़ुशी और उन लोगों की याद रखें जो इस रात अकेले हैं या जिनके पास ईद का सामान नहीं है।',
    ],
    aboutEn:
      'Chand Raat is the night the Shawwal moon is sighted, the eve of Eid al-Fitr. In 2027 it is expected on the evening of Monday 8 March in Saudi Arabia and the Gulf and of Tuesday 9 March in India, Pakistan and Bangladesh; if the moon is not seen, a 30th fast is kept and Chand Raat moves a day later. People recite the Eid takbeer, pay fitra before the Eid prayer, and in South Asia markets stay open late for mehndi and bangles. This page has 30+ original Chand Raat Mubarak wishes in Hindi and English.',
    wishesHi: [
      'चाँद रात मुबारक! अल्लाह आपके सारे रोज़े और इबादतें क़ुबूल करे — कल ईद मुबारक!',
      'शव्वाल का चाँद नज़र आ गया — आपको और आपके घर वालों को चाँद रात की दिली मुबारकबाद।',
      'मेहंदी की ख़ुशबू, चूड़ियों की खनक और कल की सेवइयाँ — चाँद रात मुबारक!',
      'रमज़ान की मेहनत का इनाम ईद है — अल्लाह यह ख़ुशी आपके घर में हमेशा रखे। चाँद रात मुबारक।',
      'आज की रात दुआ में याद रखिएगा — और कल सुबह गले मिलना पक्का! चाँद रात मुबारक।',
      'अल्लाह इस चाँद के साथ हर घर में ख़ुशी, हर दिल में सुकून और हर हाथ में बरकत दे। आमीन।',
      'फ़ितरा अदा किया? ताकि कल हर घर में ईद हो। चाँद रात मुबारक!',
    ],
    wishesEn: [
      'Chand Raat Mubarak! May Allah accept all your fasts and worship — and Eid Mubarak in advance!',
      'The Shawwal moon has been sighted — warm Chand Raat greetings to you and your family.',
      'The scent of mehndi, the sound of bangles and sewaiyan tomorrow — Chand Raat Mubarak!',
      'Eid is the reward for a month of effort — may Allah keep this joy in your home always.',
      'Remember us in your duas tonight — and a hug at Eid tomorrow is a must! Chand Raat Mubarak.',
      'Have you paid your fitra? So that every home can celebrate tomorrow. Chand Raat Mubarak!',
    ],
    faq: [
      { q: 'चाँद रात 2027 कब है?', a: 'अनुमान है कि सऊदी अरब और खाड़ी देशों में सोमवार 8 मार्च 2027 की शाम और भारत, पाकिस्तान, बांग्लादेश में मंगलवार 9 मार्च की शाम। चाँद न दिखे तो 30वाँ रोज़ा होगा और चाँद रात एक दिन बाद। अपने इलाक़े की रूयत-ए-हिलाल कमेटी का ऐलान ही आख़िरी है।' },
      { q: 'चाँद रात क्या है?', a: 'ईद-उल-फ़ित्र से पहले की रात, जब शव्वाल का चाँद दिखता है और रमज़ान पूरा होता है। इसी रात से ईद की तकबीर शुरू होती है और घरों में ईद की तैयारी होती है।' },
      { q: 'चाँद रात पर क्या करते हैं?', a: 'तकबीर पढ़ते हैं, फ़ितरा अदा करते हैं, घर वालों और ज़रूरतमंदों के लिए ईद की तैयारी करते हैं। दक्षिण एशिया में मेहंदी लगाना, चूड़ियाँ ख़रीदना और रात के बाज़ार जाना आम रिवाज है।' },
      { q: 'ईद की तकबीर क्या है?', a: '"अल्लाहु अकबर, अल्लाहु अकबर, ला इलाहा इल्लल्लाह, वल्लाहु अकबर, अल्लाहु अकबर, व लिल्लाहिल हम्द" — यानी अल्लाह सबसे बड़ा है, अल्लाह के सिवा कोई माबूद नहीं, और सारी तारीफ़ अल्लाह के लिए है।' },
      { q: 'क्या इन संदेशों को कॉपी कर सकते हैं?', a: 'हाँ, ये सब हमारे अपने लिखे हैं। आप इन्हें मुफ़्त कॉपी करके WhatsApp, Instagram या SMS पर भेज सकते हैं। "दोनों कॉपी करें" से हिंदी और English एक साथ कॉपी होती है।' },
    ],
  },
];

// ---- en / hinglish / bn text (content[L].wishes[slug])
export const WISHES_RZ2_I18N = {
  en: {
    'ramzan-ka-chand-mubarak': {
      name: 'Ramadan Chand Mubarak 2027',
      greet: 'Ramadan Chand Mubarak',
      intro: 'The Ramadan moon is looked for on the evening of 29 Sha’ban. In 2027 it may be seen on the evening of Sunday 7 February in Saudi Arabia and the Gulf, and of Monday 8 February in India, Pakistan and Bangladesh — the first fast is the next morning. Always go by your mosque or moon-sighting committee. Here are 30+ fresh wishes for the night the moon is sighted, in Hindi and English.',
      about: [
        'Islamic months follow the moon: on the evening of the 29th, people look for the new crescent (hilal). If it is seen, the new month begins that night; if not, the current month is completed as 30 days. As soon as the Ramadan moon is announced, Taraweeh prayers begin in the mosques and homes get ready for the first sehri.',
        'That is why Ramadan can start a day apart in different countries. Saudi Arabia follows the Umm al-Qura calendar and its court’s announcement; in North America several bodies fix the date by calculation; in India, Pakistan and Bangladesh local moon-sighting committees make the announcement. For 2027 the first fast is expected on 8 February in the Gulf and North America and on 9 February in South Asia.',
        'On seeing a new moon many people recite: “Allahumma ahlilhu ‘alayna bil-yumni wal-iman, was-salamati wal-Islam, rabbi wa rabbuk-Allah” — O Allah, bring this moon over us with blessing and faith, safety and Islam; my Lord and your Lord is Allah. It is narrated in Jami‘ at-Tirmidhi (3451).',
        'Keep moon-night messages short and prayerful: thanks for reaching Ramadan, a dua for strength in the fasts ahead, and a request to be remembered in each other’s duas. If the moon is sighted a day later where you live, don’t argue — go with your local announcement and send your greetings that night.',
      ],
      moreWishes: [
        'May the Ramadan crescent bring new light to our hearts and a new resolve to do good.',
        'A new moon, a new chance — may this Ramadan change us for the better. Chand Mubarak!',
      ],
      faq: [
        { q: 'When will the Ramadan 2027 moon be sighted?', a: 'It is expected on the evening of Sunday 7 February 2027 in Saudi Arabia and the Gulf, and of Monday 8 February in India, Pakistan and Bangladesh, so the first fast is on 8 or 9 February. The final word is your mosque or moon-sighting committee.' },
        { q: 'Why does Ramadan begin on different days in different countries?', a: 'The new crescent becomes visible at different times in different places, and some countries go by sighting while others use calculation. A one-day difference is normal — follow the announcement where you live.' },
        { q: 'What dua is read on seeing the new moon?', a: '“Allahumma ahlilhu ‘alayna bil-yumni wal-iman, was-salamati wal-Islam, rabbi wa rabbuk-Allah”, narrated in Jami‘ at-Tirmidhi (3451). It means: O Allah, bring this moon over us with blessing, faith, safety and Islam.' },
        { q: 'What happens after the moon is sighted?', a: 'Taraweeh begins that night after Isha, and sehri is eaten in the last part of the night before the first fast next morning. See your city’s sehri and iftar times on our Ramadan timetable page.' },
        { q: 'Can I copy these messages?', a: 'Yes. They are written by us and free to copy for WhatsApp, Instagram or SMS. “Copy both” copies the Hindi and English lines together.' },
      ],
    },
    'alvida-jumma': {
      name: 'Alvida Jumma Mubarak 2027',
      greet: 'Alvida Jumma Mubarak',
      intro: 'Alvida Jumma (Jumu’atul Wida) is the last Friday of Ramadan. In 2027 it is expected on Friday 5 March — whether Ramadan starts on 8 or 9 February, this is the last Friday before Eid. Still, go by your local moon announcement. Here are 30+ fresh Alvida Jumma wishes for family, friends, duas and status, each in Hindi and English.',
      about: [
        'Jumma is a special day for Muslims every week, and the last Friday of Ramadan touches the heart because the blessed month is about to leave. In India, Pakistan and Bangladesh mosques are full on this day, the sermon reminds people to value the days that are left, and many go early in new clothes.',
        'Ramadan 1448 is expected to run from about 8–9 February to Eid around 9–10 March 2027. That makes Friday 5 March the last Friday of Ramadan — about 26 Ramadan in the Gulf and 25 Ramadan in South Asia. It falls in the last ten nights, when Laylat al-Qadr is sought.',
        'One thing to be clear about: according to scholars, the Friday prayer on this day is the same as on any other Friday — there is no separate “Alvida” prayer. In some places people pray a special “Qaza-e-Umri” prayer on this day, but many scholars say missed prayers must be made up one by one. If you are unsure about a ruling, ask a scholar you trust.',
        'An Alvida Jumma message can carry both the sadness of farewell and hope: a dua that the remaining fasts are accepted, the wish to find Laylat al-Qadr, a reminder of fitra and charity, and a prayer to live in good health until the next Ramadan. The day is best spent in worship and with family rather than in noise.',
      ],
      moreWishes: [
        'May Allah forgive our sins and keep the blessings of Ramadan with us all year. Ameen.',
        'Salaam to the Ramadan that is leaving — and heartfelt Alvida Jumma greetings to you.',
      ],
      faq: [
        { q: 'When is Alvida Jumma 2027?', a: 'It is expected on Friday 5 March 2027. Whether Ramadan starts on 8 or 9 February, the last Friday before Eid (about 9–10 March) is 5 March. Still, confirm with your local moon announcement.' },
        { q: 'What does Alvida Jumma mean?', a: '“Alvida” means farewell. The last Friday of Ramadan is called Alvida Jumma or Jumu’atul Wida, because the blessed month is about to leave after it.' },
        { q: 'Is there a separate prayer for Alvida Jumma?', a: 'No. According to scholars, the prayer on this day is the normal Friday prayer. Many scholars object to the custom of a special “Qaza-e-Umri” prayer — missed prayers have to be made up individually. Ask a scholar if you are unsure.' },
        { q: 'What should I do on Alvida Jumma?', a: 'Bathe and go to the mosque early, listen to the sermon, make plenty of dua and durood, prepare your fitra and charity, and keep seeking Laylat al-Qadr in the last ten nights.' },
        { q: 'Can I copy these messages?', a: 'Yes. They are written by us and free to copy for WhatsApp, Instagram or SMS.' },
      ],
    },
    'chand-raat-mubarak': {
      name: 'Chand Raat Mubarak 2027',
      greet: 'Chand Raat Mubarak',
      intro: 'Chand Raat is the night before Eid al-Fitr, when the Shawwal moon is sighted. In 2027 it may fall on the evening of Monday 8 March in Saudi Arabia and the Gulf and of Tuesday 9 March in India, Pakistan and Bangladesh, with Eid the next morning. If the moon is not seen, a 30th fast is kept and Chand Raat moves a day later, so listen for your local announcement. Here are 30+ fresh Chand Raat Mubarak wishes.',
      about: [
        'When 29 or 30 fasts of Ramadan are complete, people look for the Shawwal moon. The moment it is announced, joy fills every home — that is Chand Raat. In India, Pakistan and Bangladesh markets stay open late that night, girls and women put on mehndi, bangles are bought and sewaiyan and sheer khurma are prepared for the morning.',
        'From this night until the Eid prayer the takbeer is recited: “Allahu akbar, Allahu akbar, la ilaha illallah, wallahu akbar, Allahu akbar, wa lillahil hamd.” The Quran (Al-Baqarah 2:185) speaks of completing the number of fasts and glorifying Allah, and many connect this with the takbeer of Chand Raat and Eid morning.',
        'Chand Raat is a night of joy and of responsibility. Sadaqat al-Fitr (fitra) must be paid before the Eid prayer so that poorer homes can celebrate too — many give it on Chand Raat or earlier. The amount is announced by scholars in each area, so ask your mosque.',
        'Eid al-Fitr 2027 is expected around 9 March in the Gulf and North America and around 10 March in South Asia. In your Chand Raat message, pray that the month’s worship is accepted, share the joy of Eid, and remember those who are alone tonight or have nothing for Eid.',
      ],
      moreWishes: [
        'May Allah bring joy to every home, peace to every heart and barakah to every hand with this moon. Ameen.',
        'Eid Mubarak in advance — may tomorrow be full of sewaiyan, hugs and happy faces!',
      ],
      faq: [
        { q: 'When is Chand Raat 2027?', a: 'It is expected on the evening of Monday 8 March 2027 in Saudi Arabia and the Gulf, and of Tuesday 9 March in India, Pakistan and Bangladesh. If the moon is not seen, a 30th fast is kept and Chand Raat is a day later. Your local moon-sighting committee has the final word.' },
        { q: 'What is Chand Raat?', a: 'The night before Eid al-Fitr, when the Shawwal moon is seen and Ramadan ends. The Eid takbeer begins from this night and homes get ready for Eid.' },
        { q: 'What do people do on Chand Raat?', a: 'They recite the takbeer, pay fitra and get Eid ready for family and for people in need. In South Asia, mehndi, buying bangles and visiting the night markets are common customs.' },
        { q: 'What is the Eid takbeer?', a: '“Allahu akbar, Allahu akbar, la ilaha illallah, wallahu akbar, Allahu akbar, wa lillahil hamd” — Allah is the Greatest, there is no god but Allah, and all praise belongs to Allah.' },
        { q: 'Can I copy these messages?', a: 'Yes. They are written by us and free to copy for WhatsApp, Instagram or SMS. “Copy both” copies the Hindi and English lines together.' },
      ],
    },
  },
  hinglish: {
    'ramzan-ka-chand-mubarak': {
      name: 'Ramzan ka Chand Mubarak 2027',
      greet: 'Ramzan ka Chand Mubarak',
      intro: 'Ramzan ka chaand 29 Shaban ki shaam dekha jaata hai. 2027 mein Saudi Arab aur Gulf deshon mein yeh lagbhag Itwaar 7 February ki shaam, aur India, Pakistan, Bangladesh mein lagbhag Somwaar 8 February ki shaam dikh sakta hai — chaand dikhne ki agli subah pehla roza hota hai. Sahi tareekh apni masjid ya Ruyat-e-Hilal committee ke elaan se hi maanein. Yahan chaand raat ke liye 30+ nayi mubarakbaad hain.',
      about: [
        'Islami mahina chaand se chalta hai: 29vi tareekh ki shaam naya chaand (hilal) dekha jaata hai. Chaand nazar aa jaaye to agla mahina usi raat se shuru ho jaata hai; na dikhe to chal raha mahina 30 din ka poora kiya jaata hai. Ramzan ke chaand ka elaan hote hi masjidon mein taraweeh shuru ho jaati hai aur gharon mein pehli sehri ki taiyari hone lagti hai.',
        'Isi wajah se alag-alag deshon mein Ramzan ek din aage-peeche shuru hota hai. Saudi Arab Umm-ul-Qura calendar aur wahan ki adalat ke elaan se chalta hai; North America mein kai sansthayein hisaab (calculation) se tareekh tay karti hain; India, Pakistan aur Bangladesh mein local chaand dekhne wali committees elaan karti hain. 2027 mein andaaza hai ki Gulf aur America-Canada mein pehla roza 8 February aur South Asia mein 9 February ko hoga.',
        'Naya chaand dekhkar bahut se log yeh dua padhte hain: "Allahumma ahlilhu alaina bil-yumni wal-imaan, was-salaamati wal-Islam, Rabbi wa Rabbuk-Allah" — aye Allah, is chaand ko hum par barkat, imaan, salaamati aur Islam ke saath nikaal; mera aur tera Rab Allah hai. Yeh riwayat Jami Tirmizi (3451) mein hai.',
        'Chaand raat ke messages chhote aur dua wale rakhein: Ramzan tak pahunchne ka shukr, aane wale rozon ke liye himmat ki dua, aur ek-doosre ko duaon mein yaad rakhne ki guzarish. Agar aapke shehar mein chaand ek din baad dikhe to behes na karein — apne ilaaqe ke elaan ke saath chalein aur usi raat mubarakbaad bhejein.',
      ],
      wishes: [
        'Ramzan ka chaand mubarak! Allah humein is poore mahine roze, namaz aur tilawat ki taufeeq de. Aameen.',
        'Chaand nazar aa gaya — kal pehla roza hai! Aapko aur ghar walon ko Ramzan ka chaand mubarak.',
        'Allah ka shukr hai ki usne humein phir se Ramzan tak pahunchaya. Chaand mubarak!',
        'Is naye chaand ke saath aapke ghar mein rehmat, barkat aur sukoon utre. Ramzan Kareem!',
        'Aaj raat taraweeh, kal subah sehri — Allah yeh mahina aasaan aur qubool banaye.',
        'Chaand mubarak! Is Ramzan humein bhi apni duaon mein yaad rakhiyega.',
        'Ramzan ka hilal hamare dilon mein nayi roshni aur neki ka iraada lekar aaye.',
      ],
      faq: [
        { q: 'Ramzan 2027 ka chaand kab dikhega?', a: 'Andaaza hai ki Saudi Arab aur Gulf mein Itwaar 7 February 2027 ki shaam, aur India, Pakistan, Bangladesh mein Somwaar 8 February ki shaam chaand dikh sakta hai. Pehla roza agli subah, yaani 8 ya 9 February ko. Aakhri faisla aapki masjid ya Ruyat-e-Hilal committee ka elaan hai.' },
        { q: 'Alag-alag deshon mein Ramzan alag din kyun shuru hota hai?', a: 'Kyunki har ilaaqe mein naya chaand alag waqt par dikhta hai, aur kuch desh aankh se chaand dekhne par, kuch hisaab (calculation) par chalte hain. Ek din ka farq aam baat hai — apne ilaaqe ke elaan ke saath chalein.' },
        { q: 'Naya chaand dekhkar kaun si dua padhte hain?', a: '"Allahumma ahlilhu alaina bil-yumni wal-imaan, was-salaamati wal-Islam, Rabbi wa Rabbuk-Allah" — yeh dua Jami Tirmizi (3451) mein aayi hai. Matlab: aye Allah, is chaand ko hum par barkat, imaan, salaamati aur Islam ke saath nikaal.' },
        { q: 'Chaand dikhne ke baad kya hota hai?', a: 'Usi raat Isha ke baad taraweeh shuru hoti hai, aur raat ke aakhri hisse mein sehri khaakar agli subah pehla roza rakha jaata hai. Apne shehar ka sehri-iftar time hamare Ramzan time table page par dekhein.' },
        { q: 'Kya in messages ko copy kar sakte hain?', a: 'Haan, yeh sab hamare apne likhe hain. Aap inhe free copy karke WhatsApp, Instagram ya SMS par bhej sakte hain. "Dono copy karein" se Hindi aur English ek saath copy hoti hai.' },
      ],
    },
    'alvida-jumma': {
      name: 'Alvida Jumma Mubarak 2027',
      greet: 'Alvida Jumma Mubarak',
      intro: 'Alvida Jumma (Jumatul Wida) Ramzan ka aakhri Jumma hai. 2027 mein yeh Shukravaar 5 March ko padne ka andaaza hai — Ramzan 8 February se shuru ho ya 9 se, dono haalat mein Eid se pehle ka aakhri Jumma yahi hai. Phir bhi apne ilaaqe ke chaand ke elaan ke saath chalein. Yahan Alvida Jumma ke liye 30+ nayi mubarakbaad hain — family, doston, dua wale messages aur status.',
      about: [
        'Jumma har hafte Musalmanon ke liye khaas din hai, aur Ramzan ka aakhri Jumma isliye dil ko chhoota hai kyunki iske saath mubarak mahina vida hone lagta hai. India, Pakistan aur Bangladesh mein is din masjidein bhari rehti hain, khutbe mein Ramzan ko vida karne aur bache dinon ki qadr karne ki yaad dilayi jaati hai, aur bahut se log naye kapde pehenkar jaldi masjid pahunchte hain.',
        '2027 mein Ramzan 1448 Hijri lagbhag 8–9 February se shuru hokar 9–10 March ke aaspaas Eid par poora hone ka andaaza hai. Us hisaab se 5 March ka Shukravaar Ramzan ka aakhri Jumma banta hai — Gulf mein yeh 26 Ramzan aur South Asia mein 25 Ramzan ke aaspaas hoga. Yeh aakhri das raaton ka hissa hai, jinmein Shab-e-Qadr talaash ki jaati hai.',
        'Ek baat saaf samajh lein: ulema ke mutaabiq Jumma ki namaz is din bhi waisi hi hai jaisi har hafte — Alvida Jumma ke liye koi alag namaz tay nahi hai. Kuch jagahon par is din "Qaza-e-Umri" ki khaas namaz ka riwaaj hai, lekin bahut se ulema kehte hain ki chhooti namazein ek-ek karke hi ada karni hoti hain. Kisi masle par shak ho to apne bharose ke aalim se poochein.',
        'Alvida Jumma ke message mein judaai ka ehsaas bhi ho aur umeed bhi: bache rozon ke qubool hone ki dua, Shab-e-Qadr paane ki tamanna, fitra aur sadqa ki yaad, aur agle Ramzan tak zindagi aur sehat ki dua. Shor-sharabe se behtar hai ki yeh din ibaadat aur ghar walon ke saath guzara jaaye.',
      ],
      wishes: [
        'Alvida Jumma Mubarak! Allah hamare saare roze, namazein aur duayein qubool kare. Aameen.',
        'Ramzan ka aakhri Jumma — dil udaas hai, par dua hai ki Allah humein agla Ramzan bhi naseeb kare.',
        'Is mubarak Jumme par Allah aapke ghar ko rehmat aur barkat se bhar de. Alvida Jumma Mubarak.',
        'Bache hue din bahut qeemti hain — Allah humein Shab-e-Qadr naseeb farmaye. Alvida Jumma Mubarak!',
        'Aaj ki namaz ke baad humein bhi apni duaon mein yaad rakhiyega. Alvida Jumma Mubarak.',
        'Allah hamare gunaah maaf kare aur Ramzan ki barkatein saal bhar saath rakhe. Aameen.',
        'Vida hote Ramzan ko salaam — aur aapko Alvida Jumma ki dili mubarakbaad.',
      ],
      faq: [
        { q: 'Alvida Jumma 2027 kab hai?', a: 'Andaaza hai ki Shukravaar 5 March 2027 ko. Ramzan 8 February se shuru ho ya 9 February se, dono haalat mein Eid (lagbhag 9–10 March) se pehle ka aakhri Shukravaar 5 March hi hai. Phir bhi apne ilaaqe ke chaand ke elaan se pakka kar lein.' },
        { q: 'Alvida Jumma ka matlab kya hai?', a: '"Alvida" ka matlab hai vidaai. Ramzan ke aakhri Jumme ko Alvida Jumma ya Jumatul Wida kehte hain, kyunki iske baad yeh mubarak mahina vida hone wala hota hai.' },
        { q: 'Kya Alvida Jumma ki koi alag namaz hai?', a: 'Nahi. Ulema ke mutaabiq is din bhi Jumma ki wahi namaz hai jo har Shukravaar hoti hai. "Qaza-e-Umri" jaisi khaas namaz ke riwaaj par bahut se ulema aitraaz karte hain — chhooti namazein alag-alag ada karni hoti hain. Shak ho to kisi aalim se poochein.' },
        { q: 'Alvida Jumma par kya karein?', a: 'Waqt se pehle naha-dhokar masjid jaayein, khutba dhyaan se sunein, zyada dua aur durood padhein, fitra aur sadqa ki taiyari karein aur aakhri das raaton mein Shab-e-Qadr ki talaash jaari rakhein.' },
        { q: 'Kya in messages ko copy kar sakte hain?', a: 'Haan, yeh sab hamare apne likhe hain. Aap inhe free copy karke WhatsApp, Instagram ya SMS par bhej sakte hain.' },
      ],
    },
    'chand-raat-mubarak': {
      name: 'Chand Raat Mubarak 2027',
      greet: 'Chand Raat Mubarak',
      intro: 'Chaand raat Eid-ul-Fitr se pehle ki woh raat hai jab Shawwal ka chaand dikhta hai. 2027 mein yeh Saudi Arab aur Gulf mein lagbhag Somwaar 8 March ki shaam, aur India, Pakistan, Bangladesh mein lagbhag Mangalwaar 9 March ki shaam ho sakti hai — agli subah Eid. Chaand na dikhe to 30va roza rakha jaata hai aur chaand raat ek din aage khisak jaati hai, isliye apne ilaaqe ka elaan zaroor sunein. Yahan 30+ nayi Chand Raat Mubarak wishes hain.',
      about: [
        'Ramzan ke 29 ya 30 roze poore hone par Shawwal ka chaand dekha jaata hai. Chaand dikhne ka elaan hote hi gharon mein khushi phail jaati hai — yahi chaand raat hai. India, Pakistan aur Bangladesh mein is raat bazaar der tak khule rehte hain, ladkiyan aur auratein mehndi lagati hain, choodiyan khareedi jaati hain aur subah ki sewaiyon aur sheer khurme ki taiyari hoti hai.',
        'Is raat se Eid ki namaz tak takbeer padhi jaati hai: "Allahu Akbar, Allahu Akbar, La ilaha illallah, Wallahu Akbar, Allahu Akbar, wa lillahil hamd." Quran (Surah Baqarah 2:185) mein rozon ki ginti poori karke Allah ki badaai bayaan karne ki baat aayi hai, aur bahut se log isi ko chaand raat aur Eid ki subah ki takbeer se jodte hain.',
        'Chaand raat khushi ke saath zimmedari ki bhi raat hai. Sadqa-e-Fitr (fitra) Eid ki namaz se pehle ada karna hota hai, taaki gareeb gharon mein bhi Eid manayi ja sake — bahut se log ise chaand raat ya usse pehle hi de dete hain. Fitre ki raqam har ilaaqe ke ulema elaan karte hain, isliye apni masjid se poochein.',
        '2027 mein Eid-ul-Fitr Gulf aur North America mein lagbhag 9 March aur South Asia mein lagbhag 10 March ko hone ka andaaza hai. Chaand raat ke message mein mahine bhar ki ibaadat ke qubool hone ki dua, Eid ki khushi aur un logon ki yaad rakhein jo is raat akele hain ya jinke paas Eid ka saamaan nahi hai.',
      ],
      wishes: [
        'Chaand Raat Mubarak! Allah aapke saare roze aur ibaadatein qubool kare — kal Eid Mubarak!',
        'Shawwal ka chaand nazar aa gaya — aapko aur ghar walon ko chaand raat ki dili mubarakbaad.',
        'Mehndi ki khushboo, choodiyon ki khanak aur kal ki sewaiyan — Chaand Raat Mubarak!',
        'Ramzan ki mehnat ka inaam Eid hai — Allah yeh khushi aapke ghar mein hamesha rakhe. Chaand Raat Mubarak.',
        'Aaj ki raat dua mein yaad rakhiyega — aur kal subah gale milna pakka! Chaand Raat Mubarak.',
        'Allah is chaand ke saath har ghar mein khushi, har dil mein sukoon aur har haath mein barkat de. Aameen.',
        'Fitra ada kiya? Taaki kal har ghar mein Eid ho. Chaand Raat Mubarak!',
      ],
      faq: [
        { q: 'Chaand raat 2027 kab hai?', a: 'Andaaza hai ki Saudi Arab aur Gulf mein Somwaar 8 March 2027 ki shaam, aur India, Pakistan, Bangladesh mein Mangalwaar 9 March ki shaam. Chaand na dikhe to 30va roza hoga aur chaand raat ek din baad. Apne ilaaqe ki Ruyat-e-Hilal committee ka elaan hi aakhri hai.' },
        { q: 'Chaand raat kya hai?', a: 'Eid-ul-Fitr se pehle ki raat, jab Shawwal ka chaand dikhta hai aur Ramzan poora hota hai. Isi raat se Eid ki takbeer shuru hoti hai aur gharon mein Eid ki taiyari hoti hai.' },
        { q: 'Chaand raat par kya karte hain?', a: 'Takbeer padhte hain, fitra ada karte hain, ghar walon aur zaroorat-mandon ke liye Eid ki taiyari karte hain. South Asia mein mehndi lagana, choodiyan khareedna aur raat ke bazaar jaana aam riwaaj hai.' },
        { q: 'Eid ki takbeer kya hai?', a: '"Allahu Akbar, Allahu Akbar, La ilaha illallah, Wallahu Akbar, Allahu Akbar, wa lillahil hamd" — yaani Allah sabse bada hai, Allah ke siwa koi maabood nahi, aur saari taareef Allah ke liye hai.' },
        { q: 'Kya in messages ko copy kar sakte hain?', a: 'Haan, yeh sab hamare apne likhe hain. Aap inhe free copy karke WhatsApp, Instagram ya SMS par bhej sakte hain. "Dono copy karein" se Hindi aur English ek saath copy hoti hai.' },
      ],
    },
  },
  bn: {
    'ramzan-ka-chand-mubarak': {
      name: 'রমজানের চাঁদ মোবারক ২০২৭',
      greet: 'রমজানের চাঁদ মোবারক',
      intro: 'রমজানের চাঁদ দেখা হয় ২৯ শাবানের সন্ধ্যায়। ২০২৭ সালে সৌদি আরব আর উপসাগরীয় দেশে আনুমানিক রবিবার ৭ ফেব্রুয়ারি সন্ধ্যায়, আর বাংলাদেশ, ভারত, পাকিস্তানে আনুমানিক সোমবার ৮ ফেব্রুয়ারি সন্ধ্যায় চাঁদ দেখা যেতে পারে — চাঁদ দেখার পরদিন সকালে প্রথম রোজা। সঠিক তারিখ নিজের মসজিদ বা চাঁদ দেখা কমিটির ঘোষণা অনুযায়ী মানুন। এখানে চাঁদ রাতের জন্য ৩০+ নতুন শুভেচ্ছা।',
      about: [
        'ইসলামি মাস চলে চাঁদ দেখে: ২৯ তারিখের সন্ধ্যায় নতুন চাঁদ (হিলাল) খোঁজা হয়। চাঁদ দেখা গেলে সেই রাত থেকেই নতুন মাস শুরু; না দেখা গেলে চলতি মাস ৩০ দিন পূর্ণ করা হয়। রমজানের চাঁদের ঘোষণা হতেই মসজিদে তারাবি শুরু হয় আর ঘরে প্রথম সেহরির প্রস্তুতি চলে।',
        'এই কারণেই বিভিন্ন দেশে রমজান এক দিন আগে-পরে শুরু হয়। সৌদি আরব উম্মুল কুরা ক্যালেন্ডার আর সেখানকার আদালতের ঘোষণা মানে; উত্তর আমেরিকায় কয়েকটি সংস্থা হিসাব করে তারিখ ঠিক করে; বাংলাদেশ, ভারত আর পাকিস্তানে স্থানীয় চাঁদ দেখা কমিটি ঘোষণা দেয়। ২০২৭ সালে অনুমান, উপসাগরীয় দেশ আর আমেরিকা-কানাডায় প্রথম রোজা ৮ ফেব্রুয়ারি আর দক্ষিণ এশিয়ায় ৯ ফেব্রুয়ারি।',
        'নতুন চাঁদ দেখে অনেকে এই দোয়া পড়েন: "আল্লাহুম্মা আহলিলহু আলাইনা বিল-ইউমনি ওয়াল-ঈমান, ওয়াস-সালামাতি ওয়াল-ইসলাম, রাব্বি ওয়া রাব্বুকাল্লাহ" — হে আল্লাহ, এই চাঁদকে আমাদের জন্য বরকত, ঈমান, নিরাপত্তা আর ইসলামের সঙ্গে উদিত করুন; আমার আর তোমার রব আল্লাহ। বর্ণনাটি জামে তিরমিজিতে (৩৪৫১) আছে।',
        'চাঁদ রাতের বার্তা ছোট আর দোয়াময় রাখুন: রমজান পর্যন্ত পৌঁছানোর শুকরিয়া, সামনের রোজার জন্য শক্তির দোয়া, আর একে অপরকে দোয়ায় মনে রাখার অনুরোধ। আপনার শহরে চাঁদ এক দিন পরে দেখা গেলে তর্ক করবেন না — নিজের এলাকার ঘোষণা মেনে সেই রাতেই শুভেচ্ছা পাঠান।',
      ],
      wishes: [
        'রমজানের চাঁদ মোবারক! আল্লাহ পুরো মাস রোজা, নামাজ আর তিলাওয়াতের তৌফিক দিন। আমিন।',
        'চাঁদ দেখা গেছে — কাল প্রথম রোজা! আপনাকে ও পরিবারকে রমজানের চাঁদ মোবারক।',
        'আলহামদুলিল্লাহ, আল্লাহ আবার আমাদের রমজান পর্যন্ত পৌঁছে দিলেন। চাঁদ মোবারক!',
        'এই নতুন চাঁদের সঙ্গে আপনার ঘরে রহমত, বরকত আর শান্তি নামুক। রমজান কারিম!',
        'আজ রাতে তারাবি, কাল ভোরে সেহরি — আল্লাহ এই মাস সহজ আর কবুল করুন।',
        'চাঁদ মোবারক! এই রমজানে দোয়ায় আমাদেরও মনে রাখবেন।',
        'রমজানের হিলাল আমাদের হৃদয়ে নতুন আলো আর নেক কাজের সংকল্প নিয়ে আসুক।',
      ],
      faq: [
        { q: 'রমজান ২০২৭-এর চাঁদ কবে দেখা যাবে?', a: 'অনুমান, সৌদি আরব আর উপসাগরীয় দেশে রবিবার ৭ ফেব্রুয়ারি ২০২৭ সন্ধ্যায়, আর বাংলাদেশ, ভারত, পাকিস্তানে সোমবার ৮ ফেব্রুয়ারি সন্ধ্যায়। প্রথম রোজা পরদিন সকালে, অর্থাৎ ৮ বা ৯ ফেব্রুয়ারি। শেষ কথা আপনার মসজিদ বা চাঁদ দেখা কমিটির ঘোষণা।' },
        { q: 'বিভিন্ন দেশে রমজান আলাদা দিনে শুরু হয় কেন?', a: 'কারণ নতুন চাঁদ বিভিন্ন জায়গায় বিভিন্ন সময়ে দেখা যায়, আর কিছু দেশ চোখে চাঁদ দেখে, কিছু দেশ হিসাব করে চলে। এক দিনের পার্থক্য স্বাভাবিক — নিজের এলাকার ঘোষণা মানুন।' },
        { q: 'নতুন চাঁদ দেখে কোন দোয়া পড়া হয়?', a: '"আল্লাহুম্মা আহলিলহু আলাইনা বিল-ইউমনি ওয়াল-ঈমান, ওয়াস-সালামাতি ওয়াল-ইসলাম, রাব্বি ওয়া রাব্বুকাল্লাহ" — জামে তিরমিজি (৩৪৫১)। অর্থ: হে আল্লাহ, এই চাঁদকে আমাদের জন্য বরকত, ঈমান, নিরাপত্তা আর ইসলামের সঙ্গে উদিত করুন।' },
        { q: 'চাঁদ দেখার পর কী হয়?', a: 'সেই রাতেই এশার পর তারাবি শুরু হয়, আর রাতের শেষ ভাগে সেহরি খেয়ে পরদিন সকালে প্রথম রোজা রাখা হয়। নিজের শহরের সেহরি-ইফতারের সময় আমাদের রমজান সময়সূচি পাতায় দেখুন।' },
        { q: 'এই বার্তাগুলো কি কপি করা যাবে?', a: 'হ্যাঁ, এগুলো আমাদের নিজেদের লেখা। বিনামূল্যে কপি করে WhatsApp, Instagram বা SMS-এ পাঠাতে পারেন।' },
      ],
    },
    'alvida-jumma': {
      name: 'জুমাতুল বিদা মোবারক ২০২৭',
      greet: 'জুমাতুল বিদা মোবারক',
      intro: 'জুমাতুল বিদা (আলবিদা জুম্মা) রমজানের শেষ জুম্মা। ২০২৭ সালে এটি শুক্রবার ৫ মার্চ হওয়ার কথা — রমজান ৮ ফেব্রুয়ারি শুরু হোক বা ৯, দুই ক্ষেত্রেই ঈদের আগের শেষ জুম্মা এটাই। তবুও নিজের এলাকার চাঁদ দেখার ঘোষণা মেনে চলুন। এখানে জুমাতুল বিদার ৩০+ নতুন শুভেচ্ছা — পরিবার, বন্ধু, দোয়ার বার্তা আর স্ট্যাটাস।',
      about: [
        'জুম্মা প্রতি সপ্তাহে মুসলমানদের জন্য বিশেষ দিন, আর রমজানের শেষ জুম্মা হৃদয় ছুঁয়ে যায় কারণ এর সঙ্গে বরকতময় মাসটি বিদায় নিতে থাকে। বাংলাদেশ, ভারত আর পাকিস্তানে এই দিনে মসজিদ ভরে যায়, খুতবায় রমজানকে বিদায় জানানো আর বাকি দিনগুলোর কদর করার কথা মনে করিয়ে দেওয়া হয়, আর অনেকে নতুন কাপড় পরে আগেভাগে মসজিদে যান।',
        '২০২৭ সালে রমজান ১৪৪৮ হিজরি আনুমানিক ৮–৯ ফেব্রুয়ারি শুরু হয়ে ৯–১০ মার্চের কাছাকাছি ঈদে শেষ হওয়ার কথা। সেই হিসাবে ৫ মার্চের শুক্রবার রমজানের শেষ জুম্মা — উপসাগরীয় দেশে প্রায় ২৬ রমজান আর দক্ষিণ এশিয়ায় প্রায় ২৫ রমজান। এটি শেষ দশ রাতের অংশ, যখন শবে কদর খোঁজা হয়।',
        'একটি কথা পরিষ্কার থাকুক: আলেমদের মতে এই দিনের জুম্মার নামাজ অন্য যেকোনো শুক্রবারের মতোই — জুমাতুল বিদার জন্য আলাদা কোনো নামাজ নেই। কোথাও কোথাও এই দিনে "কাজায়ে উমরি"র বিশেষ নামাজের প্রচলন আছে, কিন্তু অনেক আলেম বলেন, ছুটে যাওয়া নামাজ একটি একটি করেই আদায় করতে হয়। কোনো মাসআলায় সন্দেহ থাকলে ভরসার আলেমকে জিজ্ঞেস করুন।',
        'জুমাতুল বিদার বার্তায় বিদায়ের বেদনা আর আশা দুটোই থাকুক: বাকি রোজা কবুলের দোয়া, শবে কদর পাওয়ার আকাঙ্ক্ষা, ফিতরা আর সদকার কথা, আর পরের রমজান পর্যন্ত জীবন ও সুস্থতার দোয়া। হইচইয়ের চেয়ে এই দিন ইবাদত আর পরিবারের সঙ্গে কাটানোই ভালো।',
      ],
      wishes: [
        'জুমাতুল বিদা মোবারক! আল্লাহ আমাদের সব রোজা, নামাজ আর দোয়া কবুল করুন। আমিন।',
        'রমজানের শেষ জুম্মা — মন ভারী, তবু দোয়া করি আল্লাহ আমাদের আগামী রমজানও নসিব করুন।',
        'এই বরকতময় জুম্মায় আল্লাহ আপনার ঘর রহমত আর বরকতে ভরে দিন। জুমাতুল বিদা মোবারক।',
        'বাকি দিনগুলো খুব মূল্যবান — আল্লাহ আমাদের শবে কদর নসিব করুন। জুমাতুল বিদা মোবারক!',
        'আজকের নামাজের পর দোয়ায় আমাদেরও মনে রাখবেন। জুমাতুল বিদা মোবারক।',
        'আল্লাহ আমাদের গুনাহ মাফ করুন আর রমজানের বরকত সারা বছর ধরে রাখুন। আমিন।',
        'বিদায়ী রমজানকে সালাম — আর আপনাকে জুমাতুল বিদার আন্তরিক শুভেচ্ছা।',
      ],
      faq: [
        { q: 'জুমাতুল বিদা ২০২৭ কবে?', a: 'অনুমান, শুক্রবার ৫ মার্চ ২০২৭। রমজান ৮ বা ৯ ফেব্রুয়ারি যেদিনই শুরু হোক, ঈদের (আনুমানিক ৯–১০ মার্চ) আগের শেষ শুক্রবার ৫ মার্চ। তবুও নিজের এলাকার চাঁদ দেখার ঘোষণা দেখে নিশ্চিত হোন।' },
        { q: 'জুমাতুল বিদা মানে কী?', a: '"বিদা" মানে বিদায়। রমজানের শেষ জুম্মাকে জুমাতুল বিদা বা আলবিদা জুম্মা বলা হয়, কারণ এর পর বরকতময় মাসটি বিদায় নেয়।' },
        { q: 'জুমাতুল বিদার কি আলাদা নামাজ আছে?', a: 'না। আলেমদের মতে এই দিনও প্রতি শুক্রবারের মতো জুম্মার নামাজ। "কাজায়ে উমরি"র মতো বিশেষ নামাজের প্রচলনে অনেক আলেম আপত্তি করেন — ছুটে যাওয়া নামাজ আলাদা আলাদা আদায় করতে হয়। সন্দেহ থাকলে আলেমকে জিজ্ঞেস করুন।' },
        { q: 'জুমাতুল বিদায় কী করবেন?', a: 'আগেভাগে গোসল করে মসজিদে যান, মন দিয়ে খুতবা শুনুন, বেশি বেশি দোয়া আর দরুদ পড়ুন, ফিতরা আর সদকার প্রস্তুতি নিন, আর শেষ দশ রাতে শবে কদর খোঁজা চালিয়ে যান।' },
        { q: 'এই বার্তাগুলো কি কপি করা যাবে?', a: 'হ্যাঁ, এগুলো আমাদের নিজেদের লেখা। বিনামূল্যে কপি করে WhatsApp, Instagram বা SMS-এ পাঠাতে পারেন।' },
      ],
    },
    'chand-raat-mubarak': {
      name: 'চাঁদ রাত মোবারক ২০২৭',
      greet: 'চাঁদ রাত মোবারক',
      intro: 'চাঁদ রাত হলো ঈদুল ফিতরের আগের রাত, যখন শাওয়ালের চাঁদ দেখা যায়। ২০২৭ সালে সৌদি আরব আর উপসাগরীয় দেশে আনুমানিক সোমবার ৮ মার্চ সন্ধ্যায়, আর বাংলাদেশ, ভারত, পাকিস্তানে আনুমানিক মঙ্গলবার ৯ মার্চ সন্ধ্যায় — পরদিন সকালে ঈদ। চাঁদ না দেখা গেলে ৩০তম রোজা রাখা হয় আর চাঁদ রাত এক দিন পিছিয়ে যায়, তাই নিজের এলাকার ঘোষণা অবশ্যই শুনুন। এখানে ৩০+ নতুন চাঁদ রাতের শুভেচ্ছা।',
      about: [
        'রমজানের ২৯ বা ৩০টি রোজা পূর্ণ হলে শাওয়ালের চাঁদ দেখা হয়। চাঁদ দেখার ঘোষণা হতেই ঘরে ঘরে আনন্দ ছড়িয়ে পড়ে — এটাই চাঁদ রাত। বাংলাদেশ, ভারত আর পাকিস্তানে এই রাতে বাজার দেরি পর্যন্ত খোলা থাকে, মেয়েরা মেহেদি লাগায়, চুড়ি কেনা হয়, আর সকালের সেমাই ও শির খুরমার প্রস্তুতি চলে।',
        'এই রাত থেকে ঈদের নামাজ পর্যন্ত তাকবির পড়া হয়: "আল্লাহু আকবার, আল্লাহু আকবার, লা ইলাহা ইল্লাল্লাহ, ওয়াল্লাহু আকবার, আল্লাহু আকবার, ওয়া লিল্লাহিল হামদ।" কুরআনে (সূরা বাকারা ২:১৮৫) রোজার সংখ্যা পূর্ণ করে আল্লাহর বড়ত্ব ঘোষণার কথা এসেছে, আর অনেকে একে চাঁদ রাত ও ঈদের সকালের তাকবিরের সঙ্গে যুক্ত করেন।',
        'চাঁদ রাত আনন্দের সঙ্গে দায়িত্বেরও রাত। সদকাতুল ফিতর (ফিতরা) ঈদের নামাজের আগে আদায় করতে হয়, যাতে গরিব ঘরেও ঈদ পালন হয় — অনেকে চাঁদ রাতে বা তার আগেই দিয়ে দেন। ফিতরার পরিমাণ প্রতিটি এলাকার আলেমরা ঘোষণা করেন, তাই নিজের মসজিদে জেনে নিন।',
        '২০২৭ সালে ঈদুল ফিতর উপসাগরীয় দেশ আর উত্তর আমেরিকায় আনুমানিক ৯ মার্চ আর দক্ষিণ এশিয়ায় আনুমানিক ১০ মার্চ হওয়ার কথা। চাঁদ রাতের বার্তায় মাসভর ইবাদত কবুলের দোয়া, ঈদের আনন্দ, আর যারা এই রাতে একা বা যাদের ঈদের কিছু নেই তাদের কথা মনে রাখুন।',
      ],
      wishes: [
        'চাঁদ রাত মোবারক! আল্লাহ আপনার সব রোজা আর ইবাদত কবুল করুন — কাল ঈদ মোবারক!',
        'শাওয়ালের চাঁদ দেখা গেছে — আপনাকে ও পরিবারকে চাঁদ রাতের আন্তরিক শুভেচ্ছা।',
        'মেহেদির সুবাস, চুড়ির রিনিঝিনি আর কালকের সেমাই — চাঁদ রাত মোবারক!',
        'রমজানের পরিশ্রমের পুরস্কার ঈদ — আল্লাহ এই আনন্দ আপনার ঘরে সবসময় রাখুন।',
        'আজ রাতে দোয়ায় মনে রাখবেন — আর কাল সকালে কোলাকুলি পাক্কা! চাঁদ রাত মোবারক।',
        'আল্লাহ এই চাঁদের সঙ্গে প্রতিটি ঘরে আনন্দ, প্রতিটি হৃদয়ে শান্তি আর প্রতিটি হাতে বরকত দিন। আমিন।',
        'ফিতরা দিয়েছেন তো? যাতে কাল প্রতিটি ঘরে ঈদ হয়। চাঁদ রাত মোবারক!',
      ],
      faq: [
        { q: 'চাঁদ রাত ২০২৭ কবে?', a: 'অনুমান, সৌদি আরব আর উপসাগরীয় দেশে সোমবার ৮ মার্চ ২০২৭ সন্ধ্যায়, আর বাংলাদেশ, ভারত, পাকিস্তানে মঙ্গলবার ৯ মার্চ সন্ধ্যায়। চাঁদ না দেখা গেলে ৩০তম রোজা হবে আর চাঁদ রাত এক দিন পরে। নিজের এলাকার চাঁদ দেখা কমিটির ঘোষণাই শেষ কথা।' },
        { q: 'চাঁদ রাত কী?', a: 'ঈদুল ফিতরের আগের রাত, যখন শাওয়ালের চাঁদ দেখা যায় আর রমজান শেষ হয়। এই রাত থেকেই ঈদের তাকবির শুরু হয় আর ঘরে ঈদের প্রস্তুতি চলে।' },
        { q: 'চাঁদ রাতে কী করা হয়?', a: 'তাকবির পড়া, ফিতরা আদায়, পরিবার আর অভাবীদের জন্য ঈদের প্রস্তুতি। দক্ষিণ এশিয়ায় মেহেদি লাগানো, চুড়ি কেনা আর রাতের বাজারে যাওয়া সাধারণ রীতি।' },
        { q: 'ঈদের তাকবির কী?', a: '"আল্লাহু আকবার, আল্লাহু আকবার, লা ইলাহা ইল্লাল্লাহ, ওয়াল্লাহু আকবার, আল্লাহু আকবার, ওয়া লিল্লাহিল হামদ" — আল্লাহ সবচেয়ে বড়, আল্লাহ ছাড়া কোনো উপাস্য নেই, আর সব প্রশংসা আল্লাহর।' },
        { q: 'এই বার্তাগুলো কি কপি করা যাবে?', a: 'হ্যাঁ, এগুলো আমাদের নিজেদের লেখা। বিনামূল্যে কপি করে WhatsApp, Instagram বা SMS-এ পাঠাতে পারেন।' },
      ],
    },
  },
};

// ---- Hindi–English pairs by group (PAIRS[slug])
const FAM_I = H('👨‍👩‍👧 परिवार और अम्मी-अब्बू के लिए', '👨‍👩‍👧 For family and parents', '👨‍👩‍👧 Parivaar aur Ammi-Abbu ke liye', '👨‍👩‍👧 পরিবার আর আম্মা-আব্বার জন্য');
const FRI = H('🤝 दोस्तों के लिए', '🤝 For friends', '🤝 Doston ke liye', '🤝 বন্ধুদের জন্য');
const DUA = H('🤲 दुआ वाले संदेश', '🤲 Messages with a dua', '🤲 Dua wale messages', '🤲 দোয়ার বার্তা');
const SHORT = H('✨ छोटी शुभकामनाएँ (स्टेटस)', '✨ Short wishes (status)', '✨ Chhoti wishes (status)', '✨ ছোট শুভেচ্ছা (স্ট্যাটাস)');

export const PAIRS_RZ2 = {
  'ramzan-ka-chand-mubarak': [
    ['chand', H('🌙 चाँद दिखने की रात', '🌙 The night the moon is sighted', '🌙 Chaand dikhne ki raat', '🌙 চাঁদ দেখার রাত'), [
      ['रमज़ान का चाँद नज़र आ गया! कल से रोज़े शुरू — अल्लाह हर रोज़ा आसान करे।', 'The Ramadan moon has been sighted! Fasting begins tomorrow — may Allah make every fast easy.'],
      ['हिलाल मुबारक! यह चाँद हमारे लिए रहमत, मग़फ़िरत और बरकत का महीना लेकर आया है।', 'Hilal Mubarak! This moon brings a month of mercy, forgiveness and barakah for us.'],
      ['छत से चाँद देखा और दिल से दुआ निकली — अल्लाह यह रमज़ान सबके लिए ख़ैर वाला बनाए।', 'We saw the moon from the rooftop and a dua came from the heart — may this Ramadan be good for everyone.'],
      ['चाँद मुबारक! आज रात पहली तरावीह, और कल पहली सेहरी के लिए अलार्म लगा लीजिए। 🌙', 'Chand Mubarak! The first Taraweeh is tonight — and set an alarm for the first sehri. 🌙'],
      ['जिस चाँद का साल भर इंतज़ार था, वो आज आसमान पर है। रमज़ान का चाँद मुबारक!', 'The moon we waited for all year is in the sky tonight. Ramadan Chand Mubarak!'],
      ['नया चाँद, नया महीना, नया इरादा — इस रमज़ान पहले से बेहतर बनने का। चाँद मुबारक।', 'A new moon, a new month, a new intention — to be better this Ramadan than before. Chand Mubarak.'],
    ]],
    ['family', FAM_I, [
      ['अम्मी-अब्बू, रमज़ान का चाँद मुबारक! आपकी दुआओं के साये में यह महीना भी ख़ैर से गुज़रे।', 'Ammi and Abbu, Ramadan Chand Mubarak! May this month pass well under the shade of your duas.'],
      ['अम्मी, पहली सेहरी की तैयारी में हाथ बँटाने मैं भी उठूँगा — चाँद मुबारक!', 'Ammi, I will get up to help with the first sehri too — Chand Mubarak!'],
      ['पूरे घर को रमज़ान का चाँद मुबारक — इस बार सब मिलकर रोज़ थोड़ा क़ुरआन पढ़ेंगे।', 'Ramadan Chand Mubarak to the whole family — this time we will all read a little Quran every day.'],
      ['बच्चो, चाँद दिख गया! इस महीने रोज़ किसी एक की मदद करना हमारा घर का वादा है।', 'Children, the moon is out! This month our family promise is to help one person every day.'],
      ['जो घर वाले परदेस में हैं, उन्हें भी चाँद मुबारक — दुआ है अगला रमज़ान साथ गुज़रे।', 'Chand Mubarak to family far away too — we pray we spend next Ramadan together.'],
    ]],
    ['friends', FRI, [
      ['भाई, चाँद मुबारक! इस बार पूरे महीने तरावीह साथ पढ़ने का पक्का वादा?', 'Brother, Chand Mubarak! A firm promise to pray Taraweeh together all month this time?'],
      ['दोस्त, रमज़ान का चाँद मुबारक! दुआओं में मेरा नाम भी रखना।', 'Friend, Ramadan Chand Mubarak! Keep my name in your duas too.'],
      ['चाँद दिख गया यार — अब से ग़ुस्सा कम और सब्र ज़्यादा, एक-दूसरे को याद दिलाते रहेंगे।', 'The moon is out, buddy — from now on less anger and more patience; let us keep reminding each other.'],
      ['चाँद मुबारक! पहली इफ़्तार साथ करेंगे — खजूर मेरी तरफ़ से। 😊', 'Chand Mubarak! Let us have the first iftar together — the dates are on me. 😊'],
      ['रमज़ान करीम, दोस्त! अल्लाह तुम्हारे रोज़े आसान और दुआएँ क़ुबूल करे।', 'Ramadan Kareem, friend! May Allah make your fasts easy and accept your duas.'],
    ]],
    ['dua', DUA, [
      ['या अल्लाह, इस चाँद को हम पर बरकत, ईमान और सलामती के साथ निकाल। आमीन।', 'O Allah, bring this moon over us with blessing, faith and safety. Ameen.'],
      ['अल्लाह हमें इस रमज़ान के सारे रोज़े सेहत के साथ रखने की तौफ़ीक़ दे।', 'May Allah help us keep all the fasts of this Ramadan in good health.'],
      ['या अल्लाह, इस महीने हमारे गुनाह माफ़ कर और हमें शब-ए-क़द्र नसीब फ़रमा।', 'O Allah, forgive our sins this month and let us find Laylat al-Qadr.'],
      ['अल्लाह हर भूखे को खाना और हर परेशान दिल को सुकून दे — इस रमज़ान और हमेशा।', 'May Allah give food to every hungry person and peace to every troubled heart — this Ramadan and always.'],
    ]],
    ['short', SHORT, [
      ['रमज़ान का चाँद मुबारक! 🌙', 'Ramadan Chand Mubarak! 🌙'],
      ['हिलाल मुबारक ✨', 'Hilal Mubarak ✨'],
      ['चाँद दिख गया, कल पहला रोज़ा! 🤲', 'Moon sighted, first fast tomorrow! 🤲'],
      ['अहलन व सहलन या रमज़ान 🕌', 'Ahlan wa sahlan, ya Ramadan 🕌'],
      ['दुआओं में याद रखिएगा 🤍', 'Remember me in your duas 🤍'],
    ]],
  ],
  'alvida-jumma': [
    ['jumma', H('🕌 रमज़ान का आख़िरी जुम्मा', '🕌 The last Friday of Ramadan', '🕌 Ramzan ka aakhri Jumma', '🕌 রমজানের শেষ জুম্মা'), [
      ['अलविदा जुम्मा मुबारक! इस आख़िरी जुम्मे की हर दुआ अल्लाह क़ुबूल करे।', 'Alvida Jumma Mubarak! May Allah accept every dua of this last Friday.'],
      ['रमज़ान जाने को है, पर उसकी सीख — सब्र, शुक्र और सख़ावत — हमारे साथ रहे।', 'Ramadan is about to leave, but may its lessons — patience, gratitude and generosity — stay with us.'],
      ['आज मस्जिद में भीड़ भी होगी और आँखों में नमी भी — अलविदा, ऐ रमज़ान।', 'The mosque will be full today and eyes a little wet — farewell, O Ramadan.'],
      ['आख़िरी जुम्मा, आख़िरी अशरा — अल्लाह हमें शब-ए-क़द्र की रात नसीब करे।', 'The last Friday, the last ten days — may Allah let us find the Night of Power.'],
      ['इस जुम्मे पर हमें भी अपनी दुआओं में याद रखिएगा। अलविदा जुम्मा मुबारक।', 'Please remember us in your duas this Friday. Alvida Jumma Mubarak.'],
      ['अल्लाह हमें अगले साल फिर रमज़ान तक पहुँचाए — सेहत और ईमान के साथ।', 'May Allah let us reach Ramadan again next year — with health and faith.'],
    ]],
    ['family', FAM_I, [
      ['अम्मी-अब्बू, अलविदा जुम्मा मुबारक! आपकी दुआओं से हमारा रमज़ान आसान गुज़रा।', 'Ammi and Abbu, Alvida Jumma Mubarak! Our Ramadan was easy because of your duas.'],
      ['आज घर के सब मर्द जल्दी मस्जिद जाएँगे और घर पर सब मिलकर दुआ करेंगे। अलविदा जुम्मा मुबारक।', 'Today the men of the house go to the mosque early and everyone at home prays together. Alvida Jumma Mubarak.'],
      ['इस आख़िरी जुम्मे पर अल्लाह हमारे घर की हर परेशानी दूर करे। आमीन।', 'On this last Friday, may Allah remove every trouble from our home. Ameen.'],
      ['बच्चो, ईद से पहले फ़ितरा याद रखना — ताकि हर घर में ईद हो।', 'Children, remember the fitra before Eid — so that every home has Eid.'],
    ]],
    ['friends', FRI, [
      ['भाई, अलविदा जुम्मा मुबारक! आज नमाज़ के बाद मिलते हैं।', 'Brother, Alvida Jumma Mubarak! Let us meet after the prayer today.'],
      ['दोस्त, महीना कितनी जल्दी गुज़र गया — बचे दिनों में और मेहनत करेंगे, इंशाअल्लाह।', 'Friend, how fast the month went — we will try harder in the days that are left, insha’Allah.'],
      ['अलविदा जुम्मा मुबारक, यार! दुआ में मेरे इम्तिहान और नौकरी भी याद रखना।', 'Alvida Jumma Mubarak, buddy! Remember my exams and my job in your duas too.'],
      ['आज का ख़ुत्बा ध्यान से सुनना — और बाद में चाय पर बात करेंगे। ☕', 'Listen to today’s sermon carefully — we will talk about it over tea later. ☕'],
    ]],
    ['dua', DUA, [
      ['या अल्लाह, हमारे रमज़ान के रोज़े, नमाज़ें और सदक़े क़ुबूल फ़रमा। आमीन।', 'O Allah, accept our fasts, prayers and charity of this Ramadan. Ameen.'],
      ['अल्लाह हमें माफ़ कर दे और इस महीने की बरकतें साल भर क़ायम रखे।', 'May Allah forgive us and keep the blessings of this month with us all year.'],
      ['या अल्लाह, जो इस रमज़ान बीमार या अकेले हैं, उन्हें शिफ़ा और सुकून दे।', 'O Allah, give healing and peace to those who are sick or alone this Ramadan.'],
      ['अल्लाह पूरी दुनिया में अमन और हर घर में रोज़ी-रोटी दे। आमीन।', 'May Allah give peace to the whole world and daily bread to every home. Ameen.'],
    ]],
    ['short', SHORT, [
      ['अलविदा जुम्मा मुबारक 🕌', 'Alvida Jumma Mubarak 🕌'],
      ['अलविदा, ऐ माह-ए-रमज़ान 🌙', 'Farewell, O month of Ramadan 🌙'],
      ['आख़िरी जुम्मा, ख़ास दुआ 🤲', 'The last Friday, a special dua 🤲'],
      ['जुमातुल विदा मुबारक ✨', 'Jumu’atul Wida Mubarak ✨'],
    ]],
  ],
  'chand-raat-mubarak': [
    ['chand', H('🌙 ईद का चाँद', '🌙 The Eid moon', '🌙 Eid ka chaand', '🌙 ঈদের চাঁদ'), [
      ['ईद का चाँद नज़र आ गया! चाँद रात मुबारक — कल ईद मुबारक!', 'The Eid moon has been sighted! Chand Raat Mubarak — and Eid Mubarak tomorrow!'],
      ['तीस दिन की इबादत के बाद यह चाँद इनाम बनकर आया है। चाँद रात मुबारक।', 'After thirty days of worship, this moon has come as a reward. Chand Raat Mubarak.'],
      ['चाँद रात की रौनक़, बाज़ार की चहल-पहल और दिल में ईद की ख़ुशी — मुबारक हो!', 'The glow of Chand Raat, the bustle of the market and the joy of Eid in the heart — Mubarak!'],
      ['अल्लाहु अकबर, अल्लाहु अकबर — ईद का चाँद मुबारक हो आपको और आपके घर वालों को।', 'Allahu akbar, Allahu akbar — Eid moon Mubarak to you and your family.'],
      ['चाँद एक, दुआ एक — हर घर में ईद की ख़ुशी पहुँचे। चाँद रात मुबारक!', 'One moon, one dua — may the joy of Eid reach every home. Chand Raat Mubarak!'],
      ['कल सुबह ईदगाह, फिर सेवइयाँ — आज रात बस दुआ और तैयारी। चाँद रात मुबारक। 🌙', 'Eid prayer in the morning, then sewaiyan — tonight just duas and preparations. Chand Raat Mubarak. 🌙'],
    ]],
    ['family', FAM_I, [
      ['अम्मी, आपके हाथ की मेहंदी और शीर-ख़ुरमा के बिना चाँद रात अधूरी है। चाँद रात मुबारक!', 'Ammi, Chand Raat is incomplete without your mehndi and sheer khurma. Chand Raat Mubarak!'],
      ['अब्बू, ईदी की लिस्ट तैयार है — बस आपकी दुआ चाहिए। चाँद रात मुबारक! 😊', 'Abbu, the Eidi list is ready — I just need your dua. Chand Raat Mubarak! 😊'],
      ['पूरे घर को चाँद रात मुबारक — कल सुबह सब मिलकर ईदगाह चलेंगे।', 'Chand Raat Mubarak to the whole family — tomorrow morning we all go to the Eid prayer together.'],
      ['बहन, तुम्हारी मेहंदी इस बार भी सबसे सुंदर है! चाँद रात मुबारक।', 'Sister, your mehndi is the prettiest again this year! Chand Raat Mubarak.'],
      ['जो घर वाले दूर हैं, उन्हें चाँद रात मुबारक — कल वीडियो कॉल पर ईद साथ मनाएँगे।', 'Chand Raat Mubarak to family far away — tomorrow we celebrate Eid together on a video call.'],
    ]],
    ['friends', FRI, [
      ['भाई, चाँद रात मुबारक! कल ईद की नमाज़ के बाद सीधे मेरे घर — सेवइयाँ तैयार हैं।', 'Brother, Chand Raat Mubarak! Straight to my place after the Eid prayer tomorrow — the sewaiyan are ready.'],
      ['दोस्त, आज रात बाज़ार चलें? चूड़ियाँ, इत्र और ढेर सारी बातें। चाँद रात मुबारक!', 'Friend, shall we go to the market tonight? Bangles, attar and lots of chat. Chand Raat Mubarak!'],
      ['चाँद रात मुबारक, यार! रमज़ान में जो वादे किए थे, ईद के बाद भी निभाएँगे।', 'Chand Raat Mubarak, buddy! We will keep the promises we made in Ramadan after Eid too.'],
      ['इस चाँद रात तुम्हारी हर ख़्वाहिश पूरी हो — और कल की ईद सबसे ख़ास हो।', 'May every wish of yours come true this Chand Raat — and may tomorrow’s Eid be the best one yet.'],
    ]],
    ['dua', DUA, [
      ['या अल्लाह, हमारे रमज़ान की सारी इबादतें क़ुबूल फ़रमा और हमें ईद की ख़ुशी दे। आमीन।', 'O Allah, accept all our worship of Ramadan and give us the joy of Eid. Ameen.'],
      ['अल्लाह उन घरों में भी ईद की ख़ुशी पहुँचाए जहाँ आज कुछ नहीं है।', 'May Allah bring the joy of Eid to homes that have nothing tonight.'],
      ['या अल्लाह, हमें अगले साल फिर रमज़ान और ईद नसीब फ़रमा — सेहत और ईमान के साथ।', 'O Allah, grant us Ramadan and Eid again next year — with health and faith.'],
    ]],
    ['short', SHORT, [
      ['चाँद रात मुबारक! 🌙', 'Chand Raat Mubarak! 🌙'],
      ['ईद का चाँद मुबारक ✨', 'Eid moon Mubarak ✨'],
      ['मेहंदी, चूड़ियाँ और चाँद रात 💚', 'Mehndi, bangles and Chand Raat 💚'],
      ['कल ईद है! 🤲', 'Eid is tomorrow! 🤲'],
      ['तकबीर पढ़िए, ख़ुशियाँ बाँटिए 🕌', 'Recite the takbeer, share the joy 🕌'],
    ]],
  ],
};

// ≤70 characters with " | NextGrade"; the H1 is the part before " — "
export const TITLES_RZ2 = {
  'ramzan-ka-chand-mubarak': {
    hi: 'रमज़ान का चाँद मुबारक 2027 — 30+ शुभकामनाएँ और दुआ | NextGrade',
    en: 'Ramadan Chand Mubarak 2027 — 30+ Moon Sighting Wishes | NextGrade',
    hinglish: 'Ramzan ka Chand Mubarak 2027 — 30+ Wishes aur Dua | NextGrade',
    bn: 'রমজানের চাঁদ মোবারক ২০২৭ — ৩০+ শুভেচ্ছা আর দোয়া | NextGrade',
  },
  'alvida-jumma': {
    hi: 'अलविदा जुम्मा मुबारक 2027 — 30+ संदेश, दुआ और स्टेटस | NextGrade',
    en: 'Alvida Jumma Mubarak 2027 — 30+ Last Friday Wishes | NextGrade',
    hinglish: 'Alvida Jumma Mubarak 2027 — 30+ Messages, Dua aur Status | NextGrade',
    bn: 'জুমাতুল বিদা মোবারক ২০২৭ — ৩০+ শুভেচ্ছা আর দোয়া | NextGrade',
  },
  'chand-raat-mubarak': {
    hi: 'चाँद रात मुबारक 2027 — ईद से पहले की रात के 30+ संदेश | NextGrade',
    en: 'Chand Raat Mubarak 2027 — 30+ Wishes for the Eve of Eid | NextGrade',
    hinglish: 'Chand Raat Mubarak 2027 — 30+ Eid se Pehle ki Wishes | NextGrade',
    bn: 'চাঁদ রাত মোবারক ২০২৭ — ঈদের আগের রাতের ৩০+ শুভেচ্ছা | NextGrade',
  },
};

export const DESC_RZ2 = {
  'ramzan-ka-chand-mubarak': {
    hi: 'रमज़ान 2027 का चाँद (खाड़ी ~7 फ़रवरी, भारत ~8 फ़रवरी की शाम) — 30+ चाँद मुबारक संदेश हिंदी और English में, नए चाँद की दुआ और देश के हिसाब से तारीख़।',
    en: 'Ramadan 2027 moon (Gulf ~7 Feb, South Asia ~8 Feb evening): 30+ Chand Mubarak wishes in Hindi and English, the new-moon dua and dates by country.',
    hinglish: 'Ramzan 2027 ka chaand (Gulf ~7 Feb, India ~8 Feb ki shaam) — 30+ Chand Mubarak messages Hindi aur English mein, naye chaand ki dua aur desh-wise tareekh.',
    bn: 'রমজান ২০২৭-এর চাঁদ (উপসাগর ~৭ ফেব্রুয়ারি, দক্ষিণ এশিয়া ~৮ ফেব্রুয়ারি সন্ধ্যা) — ৩০+ চাঁদ মোবারক শুভেচ্ছা হিন্দি আর English-এ, নতুন চাঁদের দোয়া।',
  },
  'alvida-jumma': {
    hi: 'अलविदा जुम्मा 2027 (रमज़ान का आख़िरी जुम्मा, ~5 मार्च) — 30+ संदेश हिंदी और English में: परिवार, दोस्त, दुआ और स्टेटस, और इस दिन का सही मतलब।',
    en: 'Alvida Jumma 2027 (last Friday of Ramadan, ~5 March): 30+ wishes in Hindi and English for family, friends, duas and status, and what the day means.',
    hinglish: 'Alvida Jumma 2027 (Ramzan ka aakhri Jumma, ~5 March) — 30+ messages Hindi aur English mein: family, dost, dua aur status, aur is din ka sahi matlab.',
    bn: 'জুমাতুল বিদা ২০২৭ (রমজানের শেষ জুম্মা, ~৫ মার্চ) — ৩০+ শুভেচ্ছা হিন্দি আর English-এ: পরিবার, বন্ধু, দোয়া আর স্ট্যাটাস, আর দিনটির অর্থ।',
  },
  'chand-raat-mubarak': {
    hi: 'चाँद रात 2027 (ईद से पहले की रात, खाड़ी ~8 मार्च, भारत ~9 मार्च) — 30+ संदेश हिंदी और English में, ईद की तकबीर, फ़ितरा और मेहंदी वाली रात की बातें।',
    en: 'Chand Raat 2027 (eve of Eid, Gulf ~8 March, South Asia ~9 March): 30+ wishes in Hindi and English, the Eid takbeer, fitra and the night’s customs.',
    hinglish: 'Chaand Raat 2027 (Eid se pehle ki raat, Gulf ~8 March, India ~9 March) — 30+ messages Hindi aur English mein, Eid ki takbeer, fitra aur mehndi ki raat.',
    bn: 'চাঁদ রাত ২০২৭ (ঈদের আগের রাত, উপসাগর ~৮ মার্চ, দক্ষিণ এশিয়া ~৯ মার্চ) — ৩০+ শুভেচ্ছা হিন্দি আর English-এ, ঈদের তাকবির, ফিতরা আর রীতিনীতি।',
  },
};

// Related pages on each wish page ('=' prefix = absolute path used as is)
const RZ_LINKS = (extra) => ({
  hi: ['रमज़ान और ईद के लिए और', [...extra.hi, ['/wishes/ramzan-mubarak/', '🌙 रमज़ान मुबारक 2027'], ['/wishes/eid-mubarak/', '🌙 ईद मुबारक'], ['/ramzan/', '🕌 रमज़ान 2027 सेहरी-इफ़्तार टाइम टेबल'], ['/dua/', '🤲 दुआएँ अर्थ सहित'], ['/festivals/eid-ul-fitr/', '🌙 ईद-उल-फ़ित्र 2027']]],
  en: ['More for Ramadan and Eid', [...extra.en, ['/wishes/ramzan-mubarak/', '🌙 Ramadan Mubarak 2027'], ['/wishes/eid-mubarak/', '🌙 Eid Mubarak'], ['/ramzan/', '🕌 Ramadan 2027 sehri and iftar timetable'], ['/dua/', '🤲 Duas with meaning'], ['/festivals/eid-ul-fitr/', '🌙 Eid al-Fitr 2027']]],
  hinglish: ['Ramzan aur Eid ke liye aur', [...extra.hinglish, ['/wishes/ramzan-mubarak/', '🌙 Ramzan Mubarak 2027'], ['/wishes/eid-mubarak/', '🌙 Eid Mubarak'], ['/ramzan/', '🕌 Ramzan 2027 sehri-iftar time table'], ['/dua/', '🤲 Duaein matlab ke saath'], ['/festivals/eid-ul-fitr/', '🌙 Eid-ul-Fitr 2027']]],
  bn: ['রমজান আর ঈদের জন্য আরও', [...extra.bn, ['/wishes/ramzan-mubarak/', '🌙 রমজান মোবারক ২০২৭'], ['/wishes/eid-mubarak/', '🌙 ঈদ মোবারক'], ['/ramzan/', '🕌 রমজান ২০২৭ সেহরি-ইফতারের সময়সূচি'], ['/dua/', '🤲 দোয়া অর্থসহ'], ['/festivals/eid-ul-fitr/', '🌙 ঈদুল ফিতর ২০২৭']]],
});
const L_CHAND = H(['/wishes/ramzan-ka-chand-mubarak/', '🌙 रमज़ान का चाँद मुबारक'], ['/wishes/ramzan-ka-chand-mubarak/', '🌙 Ramadan Chand Mubarak'], ['/wishes/ramzan-ka-chand-mubarak/', '🌙 Ramzan ka Chand Mubarak'], ['/wishes/ramzan-ka-chand-mubarak/', '🌙 রমজানের চাঁদ মোবারক']);
const L_ALVIDA = H(['/wishes/alvida-jumma/', '🕌 अलविदा जुम्मा मुबारक'], ['/wishes/alvida-jumma/', '🕌 Alvida Jumma Mubarak'], ['/wishes/alvida-jumma/', '🕌 Alvida Jumma Mubarak'], ['/wishes/alvida-jumma/', '🕌 জুমাতুল বিদা মোবারক']);
const L_RAAT = H(['/wishes/chand-raat-mubarak/', '🌙 चाँद रात मुबारक'], ['/wishes/chand-raat-mubarak/', '🌙 Chand Raat Mubarak'], ['/wishes/chand-raat-mubarak/', '🌙 Chand Raat Mubarak'], ['/wishes/chand-raat-mubarak/', '🌙 চাঁদ রাত মোবারক']);
const L_SHAB = H(['/wishes/shab-e-barat/', '🕯️ शब-ए-बरात मुबारक'], ['/wishes/shab-e-barat/', '🕯️ Shab-e-Barat Mubarak'], ['/wishes/shab-e-barat/', '🕯️ Shab-e-Barat Mubarak'], ['/wishes/shab-e-barat/', '🕯️ শবে বরাত মোবারক']);
const L_QADR = H(['/dua/shab-e-qadr-ki-dua/', '🤲 शब-ए-क़द्र की दुआ'], ['/dua/shab-e-qadr-ki-dua/', '🤲 Laylat al-Qadr dua'], ['/dua/shab-e-qadr-ki-dua/', '🤲 Shab-e-Qadr ki dua'], ['/dua/shab-e-qadr-ki-dua/', '🤲 শবে কদরের দোয়া']);
const pick = (...ls) => ({ hi: ls.map((l) => l.hi), en: ls.map((l) => l.en), hinglish: ls.map((l) => l.hinglish), bn: ls.map((l) => l.bn) });

export const WISH_LINKS_RZ2 = {
  'ramzan-ka-chand-mubarak': RZ_LINKS(pick(L_SHAB, L_ALVIDA, L_RAAT)),
  'alvida-jumma': RZ_LINKS(pick(L_QADR, L_CHAND, L_RAAT)),
  'chand-raat-mubarak': RZ_LINKS(pick(L_ALVIDA, L_CHAND, L_QADR)),
};
