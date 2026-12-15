/**
 * Hindi + English wish pairs by group, for wish and festival pages (26 Nov 2026: Bing AI cited /en/wishes/birthday/
 * 8 times and Google showed it at position ~9 — so the same format for other wish pages). Our own text.
 * PAIRS[slug] = [[key, {hi,en,hinglish,bn} heading, [[hindi, english], ...]], ...]
 */
import { GROUPS as BIRTHDAY } from './birthday-pairs.mjs';
import { PAIRS2 } from './wish-pairs2.mjs';
import { PAIRS_JAN, TITLES_JAN } from './wishes-jan.mjs';
import { PAIRS_VAL, TITLES_VAL } from './wishes-valentine.mjs';
import { PAIRS_JAN2, TITLES_JAN2 } from './wishes-jan2.mjs';
import { PAIRS_ISLAMIC, TITLES_ISLAMIC } from './wish-pairs-islamic.mjs';

const H = (hi, en, hinglish, bn) => ({ hi, en, hinglish, bn });
export const PAIRS = {
  birthday: BIRTHDAY,
  christmas: [
    ['family', H('👨‍👩‍👧 परिवार के लिए', '👨‍👩‍👧 For family', '👨‍👩‍👧 Parivaar ke liye', '👨‍👩‍👧 পরিবারের জন্য'), [
      ['मेरी क्रिसमस! हमारा घर हमेशा प्यार, हँसी और रोशनी से भरा रहे।', 'Merry Christmas! May our home always be full of love, laughter and light.'],
      ['इस क्रिसमस पर सबसे बड़ा तोहफ़ा आप सबका साथ है।', 'This Christmas, the greatest gift is having all of you together.'],
      ['सांता आपके लिए ढेर सारी ख़ुशियाँ और अच्छी सेहत लेकर आए।', 'May Santa bring you lots of happiness and good health.'],
      ['केक, कैरल और अपनों का साथ — क्रिसमस की ढेरों शुभकामनाएँ!', 'Cake, carols and loved ones — warm Christmas wishes!'],
      ['ईश्वर हमारे परिवार पर अपना आशीर्वाद बनाए रखे। मेरी क्रिसमस!', 'May God keep blessing our family. Merry Christmas!'],
    ]],
    ['friends', H('🤝 दोस्तों के लिए', '🤝 For friends', '🤝 Doston ke liye', '🤝 বন্ধুদের জন্য'), [
      ['मेरी क्रिसमस दोस्त! तेरी ज़िंदगी में क्रिसमस ट्री जितनी रोशनी हो।', 'Merry Christmas, buddy! May your life shine as bright as a Christmas tree.'],
      ['तू मेरी लिस्ट का सबसे अच्छा तोहफ़ा है — हैप्पी क्रिसमस!', 'You are the best gift on my list — happy Christmas!'],
      ['इस साल की सारी परेशानियाँ बर्फ़ की तरह पिघल जाएँ। मेरी क्रिसमस!', 'May all of this year’s worries melt like snow. Merry Christmas!'],
      ['पार्टी, केक और मस्ती — मेरी क्रिसमस, यार!', 'Party, cake and fun — Merry Christmas, friend!'],
      ['दूर हैं पर दिल से पास — क्रिसमस की शुभकामनाएँ!', 'Far away but close at heart — Christmas wishes!'],
    ]],
    ['office', H('💼 ऑफ़िस/सहकर्मियों के लिए', '💼 For colleagues and clients', '💼 Office/colleagues ke liye', '💼 অফিস/সহকর্মীদের জন্য'), [
      ['आपको और आपके परिवार को क्रिसमस और नए साल की हार्दिक शुभकामनाएँ।', 'Warm Christmas and New Year wishes to you and your family.'],
      ['इस साल साथ काम करके अच्छा लगा — मेरी क्रिसमस!', 'It was a pleasure working with you this year — Merry Christmas!'],
      ['आपका त्योहार शांति और सफलता से भरा हो।', 'May your holidays be filled with peace and success.'],
      ['टीम की ओर से आपको मेरी क्रिसमस और हैप्पी हॉलिडेज़!', 'Merry Christmas and happy holidays from the whole team!'],
    ]],
    ['love', H('❤️ पति/पत्नी, प्यार के लिए', '❤️ For your partner', '❤️ Pati/patni, pyaar ke liye', '❤️ ভালোবাসার মানুষের জন্য'), [
      ['तुम्हारे साथ हर दिन क्रिसमस है। मेरी क्रिसमस, मेरी जान!', 'Every day with you is Christmas. Merry Christmas, my love!'],
      ['मेरी विश लिस्ट में बस तुम हो — और तुम मिल गए।', 'You are the only thing on my wish list — and I have you.'],
      ['सर्दी की यह रात तुम्हारे साथ और भी गर्म है। हैप्पी क्रिसमस!', 'This winter night is warmer with you. Happy Christmas!'],
    ]],
    ['blessing', H('🙏 आशीर्वाद और प्रार्थना', '🙏 Blessings and prayers', '🙏 Aashirvaad aur prarthana', '🙏 আশীর্বাদ আর প্রার্থনা'), [
      ['प्रभु यीशु का प्रेम और शांति आपके दिल में बसे। मेरी क्रिसमस!', 'May the love and peace of Jesus fill your heart. Merry Christmas!'],
      ['यह क्रिसमस आपकी ज़िंदगी में नई उम्मीद और रोशनी लाए।', 'May this Christmas bring new hope and light into your life.'],
      ['जैसे तारे ने रास्ता दिखाया, वैसे ही आपको भी सही राह मिले।', 'As the star showed the way, may you too find the right path.'],
      ['दया, क्षमा और प्यार — क्रिसमस का यही संदेश है। शुभ क्रिसमस!', 'Kindness, forgiveness and love — that is the Christmas message. Merry Christmas!'],
    ]],
    ['short', H('✨ छोटी शुभकामनाएँ (स्टेटस)', '✨ Short wishes (status)', '✨ Chhoti wishes (status)', '✨ ছোট শুভেচ্ছা (স্ট্যাটাস)'), [
      ['मेरी क्रिसमस! 🎄', 'Merry Christmas! 🎄'], ['हो हो हो! 🎅', 'Ho ho ho! 🎅'], ['ख़ुशियों भरा क्रिसमस! ⭐', 'Have a joyful Christmas! ⭐'], ['शांति, प्यार और केक! 🍰', 'Peace, love and cake! 🍰'], ['मेरी क्रिसमस और हैप्पी न्यू ईयर! 🎁', 'Merry Christmas and a Happy New Year! 🎁'],
    ]],
  ],
  'new-year': [
    ['family', H('👨‍👩‍👧 परिवार के लिए', '👨‍👩‍👧 For family', '👨‍👩‍👧 Parivaar ke liye', '👨‍👩‍👧 পরিবারের জন্য'), [
      ['नया साल 2027 आपके लिए सेहत, सुकून और ख़ुशियाँ लेकर आए।', 'May 2027 bring you health, peace and happiness.'],
      ['पिछले साल के लिए शुक्रिया, नए साल के लिए ढेर सारा प्यार। हैप्पी न्यू ईयर!', 'Thank you for last year, lots of love for the new one. Happy New Year!'],
      ['हमारा परिवार यूँ ही साथ रहे — नए साल की हार्दिक शुभकामनाएँ।', 'May our family always stay together — heartfelt New Year wishes.'],
      ['माँ-पापा, आपका आशीर्वाद ही हमारा सबसे बड़ा सहारा है। नया साल मुबारक!', 'Maa-Papa, your blessings are our greatest strength. Happy New Year!'],
      ['नए साल में हर दिन त्योहार जैसा हो।', 'May every day of the new year feel like a festival.'],
    ]],
    ['friends', H('🤝 दोस्तों के लिए', '🤝 For friends', '🤝 Doston ke liye', '🤝 বন্ধুদের জন্য'), [
      ['नया साल, पुराने दोस्त — यही असली ख़ज़ाना है। हैप्पी न्यू ईयर!', 'New year, old friends — that is the real treasure. Happy New Year!'],
      ['2027 में तेरे सारे सपने पूरे हों, दोस्त!', 'May all your dreams come true in 2027, buddy!'],
      ['पिछले साल की मस्ती से डबल मस्ती इस साल — हैप्पी न्यू ईयर!', 'Double the fun of last year this year — Happy New Year!'],
      ['नए साल का पहला मैसेज तुझे — क्योंकि तू ख़ास है।', 'My first message of the new year is for you — because you are special.'],
      ['दोस्ती का यह साल भी शानदार हो। नया साल मुबारक!', 'May this year of our friendship be amazing too. Happy New Year!'],
    ]],
    ['motivation', H('🚀 प्रेरणा वाली', '🚀 Motivational', '🚀 Prerna wali', '🚀 অনুপ্রেরণার'), [
      ['नया साल, नई शुरुआत — पिछली ग़लतियों से सीखें, आगे बढ़ें।', 'New year, new start — learn from past mistakes and move ahead.'],
      ['365 नए पन्ने — अपनी कहानी अच्छे से लिखिए। हैप्पी न्यू ईयर!', '365 new pages — write your story well. Happy New Year!'],
      ['छोटे-छोटे अच्छे बदलाव, बड़े नतीजे — 2027 आपका साल हो।', 'Small good changes, big results — make 2027 your year.'],
      ['जो बीत गया उसे छोड़िए, जो आने वाला है उसे जीतिए।', 'Let go of what has passed, win what is coming.'],
    ]],
    ['office', H('💼 ऑफ़िस/क्लाइंट के लिए', '💼 For colleagues and clients', '💼 Office/client ke liye', '💼 অফিস/ক্লায়েন্টের জন্য'), [
      ['आपको और आपके परिवार को नए साल 2027 की हार्दिक शुभकामनाएँ।', 'Warm wishes for 2027 to you and your family.'],
      ['पिछले साल के साथ के लिए धन्यवाद — नया साल आपके लिए सफलता लाए।', 'Thank you for your support last year — may the new year bring you success.'],
      ['नए साल में हमारी साझेदारी और मज़बूत हो।', 'May our partnership grow stronger in the new year.'],
    ]],
    ['love', H('❤️ प्यार के लिए', '❤️ For your partner', '❤️ Pyaar ke liye', '❤️ ভালোবাসার মানুষের জন্য'), [
      ['नया साल नया है, पर मेरा प्यार वही — हैप्पी न्यू ईयर, मेरी जान!', 'The year is new, my love is the same — Happy New Year, my love!'],
      ['2027 के हर दिन तुम्हारे साथ जीना चाहता/चाहती हूँ।', 'I want to live every day of 2027 with you.'],
      ['आधी रात का पहला ख़याल — तुम। नया साल मुबारक!', 'My first thought at midnight — you. Happy New Year!'],
    ]],
    ['short', H('✨ छोटी शुभकामनाएँ (स्टेटस)', '✨ Short wishes (status)', '✨ Chhoti wishes (status)', '✨ ছোট শুভেচ্ছা (স্ট্যাটাস)'), [
      ['हैप्पी न्यू ईयर 2027! 🎆', 'Happy New Year 2027! 🎆'], ['नया साल मुबारक! 🥳', 'Happy New Year! 🥳'], ['नई उम्मीदें, नया साल! ✨', 'New hopes, new year! ✨'], ['2027 — आओ, स्वागत है! 🎉', '2027 — welcome! 🎉'], ['ख़ुश रहें, स्वस्थ रहें! 🙏', 'Stay happy, stay healthy! 🙏'],
    ]],
  ],
  anniversary: [
    ['couple', H('💑 पति/पत्नी के लिए', '💑 For your husband/wife', '💑 Pati/patni ke liye', '💑 স্বামী/স্ত্রীর জন্য'), [
      ['हमारी शादी की सालगिरह मुबारक! तुम्हारे साथ हर साल पहले से अच्छा है।', 'Happy anniversary! Every year with you is better than the last.'],
      ['सात फेरों का साथ, सातों जन्म का वादा — हैप्पी एनिवर्सरी।', 'Seven rounds together, a promise for seven lifetimes — happy anniversary.'],
      ['तुम मेरी सबसे अच्छी दोस्त और सबसे प्यारी हमसफ़र हो।', 'You are my best friend and my dearest life partner.'],
      ['हर झगड़े के बाद भी हम साथ हैं — यही हमारा प्यार है।', 'Even after every fight, we are together — that is our love.'],
      ['ज़िंदगी का हर पड़ाव तुम्हारे साथ ख़ूबसूरत है। सालगिरह मुबारक!', 'Every stage of life is beautiful with you. Happy anniversary!'],
    ]],
    // 4 Dec 2026, user: "anniversary wishes me thora romantic wala wishes v likhna"
    ['romantic-wife', H('❤️ पत्नी के लिए रोमांटिक', '❤️ Romantic wishes for your wife', '❤️ Wife ke liye romantic', '❤️ স্ত্রীর জন্য রোমান্টিক'), [
      ['तुम्हारी एक मुस्कान पर आज भी दिल वैसे ही धड़कता है जैसे पहली बार धड़का था। हैप्पी एनिवर्सरी, मेरी जान!', 'My heart still skips a beat at your smile, just like the first time. Happy anniversary, my love!'],
      ['सुबह की चाय से रात की बातों तक — मेरे हर पल में तुम हो। सालगिरह मुबारक, जानेमन!', 'From morning tea to late-night talks — you are in every moment of mine. Happy anniversary, sweetheart!'],
      ['दुनिया के लिए तुम मेरी पत्नी हो, मेरे लिए मेरी पूरी दुनिया। हैप्पी एनिवर्सरी!', 'To the world you are my wife; to me you are my whole world. Happy anniversary!'],
      ['तुमने मेरे मकान को घर बना दिया और मेरे दिल को अपना ठिकाना। सालगिरह मुबारक!', 'You turned my house into a home and made my heart your own. Happy anniversary!'],
      ['अगर फिर से चुनना पड़े, तो हर बार, हर जन्म में तुम्हें ही चुनूँगा। हैप्पी एनिवर्सरी, मेरी हमसफ़र!', 'If I had to choose again, I would choose you every time, in every lifetime. Happy anniversary, my partner!'],
      ['तुम्हारे बिना मेरी कहानी अधूरी थी — तुम आईं तो हर पन्ना रंगीन हो गया।', 'My story was incomplete without you — you came and every page turned colourful.'],
      ['आज भी तुम्हें देखता हूँ तो लगता है जैसे पहली मुलाक़ात हो। सालगिरह मुबारक, मेरी जान!', 'Even today, looking at you feels like our first meeting. Happy anniversary, my love!'],
      ['मेरी हर दुआ में तुम्हारा नाम है, और हर ख़ुशी में तुम्हारा साथ। आई लव यू, हैप्पी एनिवर्सरी!', 'Your name is in every prayer of mine, and you are part of every joy. I love you — happy anniversary!'],
    ]],
    ['romantic-husband', H('💖 पति के लिए रोमांटिक', '💖 Romantic wishes for your husband', '💖 Husband ke liye romantic', '💖 স্বামীর জন্য রোমান্টিক'), [
      ['तुम्हारा हाथ थामा तो लगा जैसे पूरी दुनिया थाम ली। हैप्पी एनिवर्सरी, मेरे हमसफ़र!', 'When I held your hand, it felt like I held the whole world. Happy anniversary, my partner!'],
      ['तुम्हारे कंधे पर सिर रखकर हर फ़िक्र भूल जाती हूँ। सालगिरह मुबारक, मेरी जान!', 'With my head on your shoulder, I forget every worry. Happy anniversary, my love!'],
      ['तुम मेरे सबसे अच्छे दोस्त, मेरा सहारा और मेरा सबसे प्यारा सपना हो। हैप्पी एनिवर्सरी!', 'You are my best friend, my support and my sweetest dream. Happy anniversary!'],
      ['सात फेरों में जो वादा किया था, तुमने हर दिन उसे निभाया है। आई लव यू!', 'The promise you made in our seven pheras, you have kept every single day. I love you!'],
      ['तुम्हारी हँसी मेरी सबसे पसंदीदा आवाज़ है। सालगिरह मुबारक, मेरे पतिदेव!', 'Your laugh is my favourite sound in the world. Happy anniversary, my dear husband!'],
      ['तुम्हारे साथ हर मुश्किल आसान और हर दिन ख़ास लगता है। हैप्पी एनिवर्सरी!', 'With you every hardship feels easy and every day feels special. Happy anniversary!'],
      ['मेरी माँग का सिंदूर और मेरे दिल की धड़कन — दोनों तुम हो। सालगिरह मुबारक!', 'The sindoor in my hair and the beat of my heart — both are you. Happy anniversary!'],
      ['उम्र भर का साथ कम लगता है, तुम्हारे साथ तो हर जन्म चाहिए। हैप्पी एनिवर्सरी!', 'A lifetime together feels too short; with you I want every lifetime. Happy anniversary!'],
    ]],
    ['romantic-shayari', H('🌹 रोमांटिक शायरी (एनिवर्सरी)', '🌹 Romantic anniversary shayari', '🌹 Romantic anniversary shayari', '🌹 রোমান্টিক বিবাহবার্ষিকী শায়েরি'), [
      ['तुम साथ हो तो हर मौसम सुहाना है, तुमसे ही मेरी ज़िंदगी का हर फ़साना है।', 'With you every season is lovely; every story of my life begins with you.'],
      ['एक साल और बीता तेरे प्यार की छाँव में, अब तो बस यही दुआ — रहूँ उम्र भर तेरी बाँहों में।', 'One more year passed in the shade of your love; my only prayer — to stay in your arms for life.'],
      ['ना चाँद चाहिए, ना तारों की बारात, बस हर जनम में मिले तेरा साथ।', 'I don\'t want the moon or a parade of stars — only you, in every lifetime.'],
      ['तेरी आँखों में देखा तो ये जाना, प्यार का मतलब है बस तुझे पाना।', 'Looking into your eyes, I understood — love simply means having you.'],
      ['कितने साल गुज़र गए, पता ही न चला; तेरे साथ हर लम्हा नया-सा लगा।', 'So many years have passed without my noticing; every moment with you felt new.'],
      ['दिल की किताब का हर पन्ना तेरे नाम, सालगिरह मुबारक हो मेरी जान।', 'Every page of my heart\'s book is in your name — happy anniversary, my love.'],
    ]],
    ['romantic-short', H('💌 छोटे रोमांटिक स्टेटस', '💌 Short romantic status lines', '💌 Chhote romantic status', '💌 ছোট রোমান্টিক স্ট্যাটাস'), [
      ['तुम्हारे साथ हर साल, मेरा सबसे प्यारा साल। ❤️', 'Every year with you is my favourite year. ❤️'], ['मेरी हर सुबह, हर शाम — तुम्हारे नाम। 💕', 'Every morning, every evening — yours. 💕'], ['हमेशा तुम्हारा, हर जन्म तुम्हारा। 💍', 'Always yours, yours in every lifetime. 💍'], ['प्यार का एक और ख़ूबसूरत साल! 🌹', 'One more beautiful year of love! 🌹'], ['तुम + मैं = हमेशा। ♾️', 'You + me = forever. ♾️'], ['आज भी पहली नज़र वाला प्यार। 😍', 'Still in love-at-first-sight mode. 😍'],
    ]],
    ['parents', H('👨‍👩‍👧 माँ-पापा के लिए', '👨‍👩‍👧 For parents', '👨‍👩‍👧 Maa-papa ke liye', '👨‍👩‍👧 বাবা-মায়ের জন্য'), [
      ['माँ-पापा, आपकी जोड़ी हमेशा सलामत रहे। शादी की सालगिरह मुबारक!', 'Maa-Papa, may your pair stay blessed forever. Happy anniversary!'],
      ['आपसे ही हमने सीखा कि प्यार और साथ क्या होता है।', 'From you we learned what love and togetherness mean.'],
      ['भगवान आपको लंबी उम्र और ढेर सारी ख़ुशियाँ दे। हैप्पी एनिवर्सरी!', 'May God give you a long life and lots of happiness. Happy anniversary!'],
      ['आपकी जोड़ी हमारे घर की नींव है।', 'Your partnership is the foundation of our home.'],
    ]],
    // GSC 23–28 Nov 2026: "anniversary wishes for beti damad in hindi english", "bua and fufa ji wishes in english hindi"
    ['beti-damad', H('👰 बेटी-दामाद के लिए', '👰 For daughter and son-in-law', '👰 Beti-damad ke liye', '👰 মেয়ে-জামাইয়ের জন্য'), [
      ['बेटी-दामाद जी, आपकी जोड़ी सदा सलामत रहे। शादी की सालगिरह मुबारक!', 'Dear daughter and son-in-law, may your pair stay blessed forever. Happy anniversary!'],
      ['हमारी बिटिया को इतना प्यार देने के लिए धन्यवाद, दामाद जी। हैप्पी एनिवर्सरी!', 'Thank you for giving our daughter so much love, dear son-in-law. Happy anniversary!'],
      ['तुम दोनों को देखकर हमारा दिल ख़ुश हो जाता है। ढेर सारा आशीर्वाद!', 'Seeing you two together fills our hearts with joy. Lots of blessings!'],
      ['भगवान तुम्हारे घर को हमेशा ख़ुशियों और बरकत से भरा रखे।', 'May God always fill your home with happiness and blessings.'],
      ['एक-दूसरे का हाथ ऐसे ही थामे रहना। सालगिरह की बहुत-बहुत बधाई!', 'Keep holding each other\'s hand just like this. Many congratulations on your anniversary!'],
    ]],
    ['bhai-bhabhi', H('👫 भैया-भाभी के लिए', '👫 For brother and sister-in-law', '👫 Bhaiya-bhabhi ke liye', '👫 দাদা-বৌদির জন্য'), [
      ['भैया-भाभी, आपकी जोड़ी सबसे प्यारी है। शादी की सालगिरह मुबारक!', 'Bhaiya and Bhabhi, you are the sweetest couple. Happy anniversary!'],
      ['भाभी, हमारे घर को और ख़ूबसूरत बनाने के लिए शुक्रिया। हैप्पी एनिवर्सरी!', 'Bhabhi, thank you for making our home even more beautiful. Happy anniversary!'],
      ['आप दोनों का प्यार और भरोसा हर साल बढ़ता रहे।', 'May your love and trust keep growing every year.'],
      ['भैया-भाभी, ऐसे ही हँसते-मुस्कुराते रहो। सालगिरह की ढेर सारी बधाई!', 'Bhaiya and Bhabhi, keep laughing and smiling like this. Warm anniversary wishes!'],
    ]],
    ['didi-jiju', H('💞 दीदी-जीजू के लिए', '💞 For sister and brother-in-law', '💞 Didi-jiju ke liye', '💞 দিদি-জামাইবাবুর জন্য'), [
      ['दीदी-जीजू, आपकी जोड़ी हमेशा ऐसे ही बनी रहे। हैप्पी एनिवर्सरी!', 'Didi and Jiju, may your pair always stay like this. Happy anniversary!'],
      ['जीजू, मेरी दीदी को इतना ख़ुश रखने के लिए थैंक यू। सालगिरह मुबारक!', 'Jiju, thank you for keeping my sister so happy. Happy anniversary!'],
      ['आप दोनों की नोक-झोंक और प्यार दोनों सलामत रहें।', 'May both your sweet squabbles and your love last forever.'],
      ['दीदी-जीजू, आपको शादी की सालगिरह की बहुत-बहुत शुभकामनाएँ!', 'Didi and Jiju, many, many happy returns of your wedding anniversary!'],
    ]],
    ['elders', H('🙏 बुआ-फूफा, मामा-मामी, चाचा-चाची के लिए', '🙏 For aunts and uncles (Bua-Fufa, Mama-Mami, Chacha-Chachi)', '🙏 Bua-fufa, mama-mami, chacha-chachi ke liye', '🙏 পিসি-পিসেমশাই, মামা-মামি, কাকা-কাকিমার জন্য'), [
      ['बुआ जी और फूफा जी, आपकी जोड़ी सदा सलामत रहे। शादी की सालगिरह की हार्दिक शुभकामनाएँ!', 'Bua ji and Fufa ji, may your pair stay blessed forever. Heartfelt anniversary wishes!'],
      ['मामा जी और मामी जी, आपके प्यार भरे साथ को सालगिरह की बधाई!', 'Mama ji and Mami ji, congratulations on your loving partnership. Happy anniversary!'],
      ['चाचा जी और चाची जी, आप दोनों हमेशा ऐसे ही साथ रहें। हैप्पी एनिवर्सरी!', 'Chacha ji and Chachi ji, may you two always stay together like this. Happy anniversary!'],
      ['आप दोनों ने हमें सिखाया कि रिश्ते प्यार और धीरज से चलते हैं। सालगिरह मुबारक!', 'You two taught us that relationships run on love and patience. Happy anniversary!'],
      ['भगवान आपको अच्छी सेहत और साथ में ढेर सारे साल दे।', 'May God give you good health and many more years together.'],
    ]],
    ['milestones', H('🎉 पहली, 25वीं और 50वीं सालगिरह', '🎉 1st, 25th and 50th anniversary', '🎉 Pehli, 25vi aur 50vi saalgirah', '🎉 প্রথম, ২৫তম আর ৫০তম বিবাহবার্ষিকী'), [
      ['शादी की पहली सालगिरह मुबारक! यह तो बस शुरुआत है — आगे और भी ख़ूबसूरत साल आएँ।', 'Happy first anniversary! This is just the beginning — may even more beautiful years follow.'],
      ['पहला साल, पहली यादें — आप दोनों को पहली सालगिरह की ढेर सारी बधाई!', 'First year, first memories — warm wishes on your first anniversary!'],
      ['शादी की 25वीं सालगिरह (सिल्वर जुबली) मुबारक! 25 साल का प्यार, भरोसा और साथ।', 'Happy 25th (silver jubilee) anniversary! 25 years of love, trust and togetherness.'],
      ['शादी की 50वीं सालगिरह (गोल्डन जुबली) मुबारक! आपकी जोड़ी पूरे परिवार की प्रेरणा है।', 'Happy 50th (golden jubilee) anniversary! Your partnership inspires the whole family.'],
    ]],
    ['friends', H('🤝 दोस्त/रिश्तेदारों के लिए', '🤝 For friends and relatives', '🤝 Dost/rishtedaaron ke liye', '🤝 বন্ধু/আত্মীয়দের জন্য'), [
      ['आप दोनों की जोड़ी सदा बनी रहे। शादी की सालगिरह की बधाई!', 'May you two always stay together. Congratulations on your anniversary!'],
      ['प्यार और भरोसे का एक और साल मुबारक हो।', 'Congratulations on another year of love and trust.'],
      ['आप दोनों हमेशा ऐसे ही मुस्कुराते रहें।', 'May you both keep smiling like this always.'],
      ['भगवान आपके रिश्ते को और मज़बूत करे। हैप्पी एनिवर्सरी!', 'May God make your bond even stronger. Happy anniversary!'],
    ]],
    // 15 Dec 2026 (W1, GSC: "आप दोनों को सालगिरह मुबारक" 411 imp, "शादी की सालगिरह की हार्दिक शुभकामनाएं" 300+ imp)
    ['aap-dono', H('🎊 आप दोनों को सालगिरह मुबारक (किसी जोड़े के लिए)', '🎊 Happy anniversary to you both (for a couple)', '🎊 Aap dono ko salgirah mubarak (kisi jode ke liye)', '🎊 আপনাদের দুজনকে বিবাহবার্ষিকীর শুভেচ্ছা'), [
      ['आप दोनों को शादी की सालगिरह मुबारक! आपकी जोड़ी हमेशा यूँ ही सलामत रहे।', 'Happy wedding anniversary to you both! May your pair always stay this blessed.'],
      ['आप दोनों का साथ हम सबके लिए एक मिसाल है। सालगिरह की बहुत-बहुत बधाई!', 'Your togetherness is an example for all of us. Many congratulations on your anniversary!'],
      ['आप दोनों के बीच का प्यार हर साल और गहरा होता जाए। सालगिरह मुबारक!', 'May the love between you two grow deeper every year. Happy anniversary!'],
      ['भगवान आप दोनों को ढेर सारी ख़ुशियाँ, अच्छी सेहत और लंबा साथ दे।', 'May God give you both lots of happiness, good health and a long life together.'],
      ['आप दोनों की मुस्कान ऐसे ही बनी रहे और घर में हमेशा रौनक़ रहे।', 'May you both keep smiling like this, and may your home always be full of life.'],
      ['एक-दूसरे का हाथ थामे रहिए, हर मुश्किल आसान हो जाएगी। आप दोनों को सालगिरह मुबारक!', 'Keep holding each other\'s hand and every difficulty will become easy. Happy anniversary to you both!'],
      ['आप दोनों की जोड़ी ऊपर वाले ने बड़े प्यार से बनाई है। हैप्पी एनिवर्सरी!', 'God made your pair with great love. Happy anniversary!'],
      ['आप दोनों के घर में हर दिन त्योहार जैसा हो। शादी की सालगिरह की शुभकामनाएँ!', 'May every day in your home feel like a festival. Happy wedding anniversary!'],
    ]],
    ['hardik', H('🙏 हार्दिक शुभकामनाएँ (आदर के साथ)', '🙏 Respectful wishes (for elders, seniors, colleagues)', '🙏 Hardik shubhkamnayein (aadar ke saath)', '🙏 শ্রদ্ধার সঙ্গে শুভেচ্ছা'), [
      ['शादी की सालगिरह की हार्दिक शुभकामनाएँ। आपका दांपत्य जीवन सदा सुखी रहे।', 'Heartiest wishes on your wedding anniversary. May your married life always be happy.'],
      ['आपको और भाभी जी को सालगिरह की हार्दिक बधाई। ईश्वर आप दोनों पर सदा कृपा बनाए रखें।', 'Heartiest congratulations to you and your wife on your anniversary. May God always bless you both.'],
      ['आदरणीय सर/मैडम, विवाह वर्षगाँठ की हार्दिक शुभकामनाएँ। आपका परिवार सदा ख़ुश रहे।', 'Respected Sir/Madam, warm wishes on your wedding anniversary. May your family always be happy.'],
      ['विवाह की वर्षगाँठ पर आपको और आपके परिवार को ढेर सारी शुभकामनाएँ।', 'Many good wishes to you and your family on your wedding anniversary.'],
      ['आपका साथ यूँ ही बना रहे और जीवन में सुख-समृद्धि बढ़ती रहे। हार्दिक बधाई!', 'May your togetherness last and may joy and prosperity keep growing. Heartiest congratulations!'],
      ['सालगिरह के इस शुभ अवसर पर आप दोनों को मेरी ओर से हार्दिक शुभकामनाएँ।', 'On this happy occasion of your anniversary, my heartiest wishes to you both.'],
    ]],
    ['funny', H('😄 मज़ेदार (फ़नी) शुभकामनाएँ', '😄 Funny anniversary wishes', '😄 Funny anniversary wishes', '😄 মজার বার্ষিকীর শুভেচ্ছা'), [
      ['इतने साल एक-दूसरे को झेलना आसान नहीं — आप दोनों को सलाम! हैप्पी एनिवर्सरी 😄', 'Putting up with each other for so many years is not easy — salute to you both! Happy anniversary 😄'],
      ['रिमोट पर झगड़ा, खाने पर झगड़ा, फिर भी साथ — यही तो सच्चा प्यार है! 😂', 'Fights over the remote, fights over food, and still together — that is true love! 😂'],
      ['शादी के इतने साल बाद भी तुम मेरी बात मान लेते हो... कभी-कभी! हैप्पी एनिवर्सरी 😜', 'After so many years of marriage you still listen to me... sometimes! Happy anniversary 😜'],
      ['आज के दिन बहस की छुट्टी — कल से फिर शुरू! 🎉', 'No arguments today — they start again tomorrow! 🎉'],
      ['आप दोनों की जोड़ी ऐसी है जैसे चाय और बिस्कुट — एक के बिना दूसरा अधूरा! ☕', 'You two are like tea and biscuits — one is incomplete without the other! ☕'],
      ['पार्टी कब है? सालगिरह की बधाई मुफ़्त है, मिठाई नहीं! 🍬', 'When is the party? Anniversary wishes are free, sweets are not! 🍬'],
    ]],
    ['belated', H('⏰ देर से (बिलेटेड) शुभकामनाएँ', '⏰ Belated anniversary wishes', '⏰ Belated (der se) anniversary wishes', '⏰ দেরিতে বার্ষিকীর শুভেচ্ছা'), [
      ['देर से ही सही, पर दिल से — शादी की सालगिरह मुबारक!', 'Late, but from the heart — happy belated wedding anniversary!'],
      ['माफ़ कीजिए, बधाई देने में देर हो गई। आप दोनों का प्यार यूँ ही बना रहे।', 'Sorry for the late wishes. May the love between you two always stay.'],
      ['तारीख़ निकल गई, पर दुआएँ अब भी वैसी ही हैं। बिलेटेड हैप्पी एनिवर्सरी!', 'The date has passed, but the prayers are the same. Happy belated anniversary!'],
      ['सच्चे प्यार का जश्न एक दिन का नहीं होता — इसलिए मेरी बधाई अब भी वक़्त पर है!', 'True love is not celebrated on one day only — so my wishes are still on time!'],
    ]],
    ['short', H('✨ छोटी शुभकामनाएँ (स्टेटस)', '✨ Short wishes (status)', '✨ Chhoti wishes (status)', '✨ ছোট শুভেচ্ছা (স্ট্যাটাস)'), [
      ['सालगिरह मुबारक! 💐', 'Happy anniversary! 💐'], ['जोड़ी सलामत रहे! ❤️', 'Stay together forever! ❤️'], ['प्यार का एक और साल! 🥂', 'Cheers to another year of love! 🥂'], ['हमेशा साथ! 💑', 'Together forever! 💑'],
    ]],
  ],
  // 5 Dec 2026: own page /wishes/merry-christmas/ (GSC 2 Dec: /festivals/christmas/ 906 impr pos 8.3, 0 clicks; no Christmas wishes page yet).
  'merry-christmas': [
    ['friends', H('🤝 दोस्तों के लिए', '🤝 For friends', '🤝 Doston ke liye', '🤝 বন্ধুদের জন্য'), [
      ['मेरी क्रिसमस, दोस्त! सांता से जो माँगा, वो सब मिले — और जो नहीं माँगा, वो भी।', 'Merry Christmas, my friend! May you get everything you asked Santa for — and a few things you didn’t.'],
      ['केक तुम लाओ, गाने मैं गाऊँगा — इस क्रिसमस भी हमारी दोस्ती ऐसे ही मीठी रहे।', 'You bring the cake, I’ll do the singing — may our friendship stay this sweet this Christmas too.'],
      ['तुम्हारी दोस्ती मेरे लिए क्रिसमस ट्री के सबसे चमकीले तारे जैसी है। मेरी क्रिसमस!', 'Your friendship is the brightest star on my Christmas tree. Merry Christmas!'],
      ['इस क्रिसमस तुम्हारे घर हँसी, प्यार और ढेर सारा प्लम केक पहुँचे। 🎄', 'May laughter, love and lots of plum cake reach your home this Christmas. 🎄'],
      ['साल भर साथ देने के लिए शुक्रिया, दोस्त। तुम्हें और तुम्हारे परिवार को मेरी क्रिसमस!', 'Thank you for standing by me all year, my friend. A Merry Christmas to you and your family!'],
      ['दूर हो तो क्या, दुआएँ तो पहुँच जाती हैं। मेरी क्रिसमस, यार!', 'So what if you are far away — wishes always find their way. Merry Christmas, buddy!'],
      ['जिंगल बेल की तरह तुम्हारी ज़िंदगी भी हमेशा ख़ुशियों से बजती रहे। मेरी क्रिसमस!', 'Like jingle bells, may your life always ring with happiness. Merry Christmas!'],
    ]],
    ['family', H('👨‍👩‍👧 परिवार और माँ-पापा के लिए', '👨‍👩‍👧 For family and parents', '👨‍👩‍👧 Family aur Mummy-Papa ke liye', '👨‍👩‍👧 পরিবার আর মা-বাবার জন্য'), [
      ['माँ-पापा, आप दोनों मेरी ज़िंदगी का सबसे प्यारा तोहफ़ा हैं। मेरी क्रिसमस!', 'Mom and Dad, you are the best gift of my life. Merry Christmas!'],
      ['पूरा परिवार एक साथ, एक मेज़ पर — इससे अच्छा क्रिसमस और क्या होगा? सबको मेरी क्रिसमस!', 'The whole family together around one table — what better Christmas could there be? Merry Christmas, everyone!'],
      ['भैया-दीदी, बचपन के क्रिसमस की वो रातें आज भी याद हैं। इस बार भी ख़ूब मज़ा करेंगे!', 'Brother, sister, I still remember those childhood Christmas nights. Let’s have just as much fun this year!'],
      ['नाना-नानी, दादा-दादी को क्रिसमस का प्यार भरा नमस्ते — आपका आशीर्वाद हमेशा साथ रहे।', 'Loving Christmas wishes to Nana-Nani and Dada-Dadi — may your blessings always stay with us.'],
      ['घर में रोशनी, दिल में सुकून और सबके चेहरों पर मुस्कान — परिवार को क्रिसमस की ढेरों शुभकामनाएँ।', 'Lights in the home, peace in the heart and smiles on every face — warm Christmas wishes to the family.'],
      ['जो इस क्रिसमस घर नहीं आ पाए, उन्हें ढेर सारा प्यार। जल्दी मिलेंगे! 🎁', 'Lots of love to those who could not come home this Christmas. See you soon! 🎁'],
    ]],
    ['love', H('❤️ पति-पत्नी और प्यार के लिए', '❤️ For your partner', '❤️ Pati-patni aur pyaar ke liye', '❤️ জীবনসঙ্গী আর ভালোবাসার জন্য'), [
      ['मुझे सांता से कुछ नहीं चाहिए — मेरा सबसे अच्छा तोहफ़ा तुम हो। मेरी क्रिसमस, जान!', 'I don’t need anything from Santa — my best gift is you. Merry Christmas, my love!'],
      ['ठंडी रात, गर्म कॉफ़ी, जगमगाता ट्री और तुम्हारा साथ — यही मेरा परफ़ेक्ट क्रिसमस है।', 'A cold night, warm coffee, a glowing tree and you — that’s my perfect Christmas.'],
      ['हर क्रिसमस तुम्हारे साथ पिछले से ज़्यादा ख़ूबसूरत लगता है। मेरी क्रिसमस, मेरे हमसफ़र!', 'Every Christmas with you is more beautiful than the last. Merry Christmas, my partner!'],
      ['तुम्हारी मुस्कान से ज़्यादा चमकीली कोई क्रिसमस लाइट नहीं। ❤️', 'No Christmas light shines brighter than your smile. ❤️'],
      ['इस क्रिसमस मेरी एक ही विश है: हर साल तुम्हारे साथ ट्री सजाना।', 'My only wish this Christmas: to decorate the tree with you every year.'],
      ['तुम मेरी ज़िंदगी का वो तोहफ़ा हो जिसे मैं रोज़ खोलकर ख़ुश होता/होती हूँ। मेरी क्रिसमस!', 'You are the gift I get to unwrap with joy every single day. Merry Christmas!'],
    ]],
    ['blessing', H('✝️ आशीर्वाद वाली शुभकामनाएँ', '✝️ With blessings', '✝️ Aashirwaad wali wishes', '✝️ আশীর্বাদের শুভেচ্ছা'), [
      ['प्रभु यीशु के जन्म का यह पावन दिन आपके घर शांति, प्रेम और आशा लेकर आए। मेरी क्रिसमस!', 'May this holy day of the birth of Jesus bring peace, love and hope to your home. Merry Christmas!'],
      ['जिस तरह बेथलहम के तारे ने राह दिखाई, उसी तरह ईश्वर का प्रकाश आपकी हर राह रोशन करे।', 'As the star of Bethlehem showed the way, may God’s light brighten every path you take.'],
      ['प्रभु का प्रेम आपके दिल में और उनका आशीर्वाद आपके घर में हमेशा बना रहे। क्रिसमस मुबारक!', 'May the Lord’s love fill your heart and His blessings stay in your home. Blessed Christmas!'],
      ['क्रिसमस हमें सिखाता है: प्रेम दो, माफ़ करो और ज़रूरतमंदों का साथ दो। आपको पावन क्रिसमस!', 'Christmas teaches us to love, to forgive and to stand by those in need. A blessed Christmas to you!'],
      ['इस क्रिसमस आपके परिवार पर ईश्वर की कृपा, सेहत और सुकून बरसे।', 'This Christmas, may God’s grace, good health and peace pour down on your family.'],
      ['शांति के राजकुमार का जन्मदिन आपके जीवन में भी सच्ची शांति लाए। मेरी क्रिसमस!', 'May the birthday of the Prince of Peace bring true peace into your life too. Merry Christmas!'],
    ]],
    ['kids', H('🎅 बच्चों के लिए', '🎅 For children', '🎅 Bachchon ke liye', '🎅 ছোটদের জন্য'), [
      ['सांता क्लॉज़ आज रात तुम्हारे मोज़े में सबसे बड़ा तोहफ़ा रखें! मेरी क्रिसमस, नन्हे सितारे! ⭐', 'May Santa Claus put the biggest gift in your stocking tonight! Merry Christmas, little star! ⭐'],
      ['तुमने पूरे साल अच्छे काम किए, इसलिए सांता की लिस्ट में तुम्हारा नाम सबसे ऊपर है! 🎅', 'You were good all year, so your name is right at the top of Santa’s list! 🎅'],
      ['केक, गुब्बारे, जिंगल बेल और ढेर सारी मस्ती — हैप्पी क्रिसमस, बेटा/बिटिया!', 'Cake, balloons, jingle bells and lots of fun — Happy Christmas, sweetheart!'],
      ['आज रात रेनडियर की घंटियाँ सुनना… सांता रास्ते में हैं! 🦌', 'Listen for the reindeer bells tonight… Santa is on his way! 🦌'],
      ['सबसे प्यारे क्रिसमस ट्री से भी प्यारी है तुम्हारी मुस्कान। मेरी क्रिसमस!', 'Your smile is lovelier than the prettiest Christmas tree. Merry Christmas!'],
    ]],
    ['office', H('💼 बॉस और ऑफ़िस के लिए', '💼 For boss and colleagues', '💼 Boss aur office ke liye', '💼 বস আর অফিসের জন্য'), [
      ['आपको और आपके परिवार को क्रिसमस की हार्दिक शुभकामनाएँ। साल भर के मार्गदर्शन के लिए धन्यवाद।', 'Warm Christmas wishes to you and your family. Thank you for your guidance all through the year.'],
      ['पूरी टीम को मेरी क्रिसमस! आपके साथ काम करना इस साल की सबसे अच्छी बात रही।', 'Merry Christmas to the whole team! Working with you was the best part of this year.'],
      ['यह त्योहार आपके लिए सुकून के पल और नए साल के लिए नई ऊर्जा लेकर आए। मेरी क्रिसमस!', 'May the festive season bring you restful moments and fresh energy for the new year. Merry Christmas!'],
      ['सीक्रेट सांता कौन है, यह तो नहीं पता, पर इतनी अच्छी टीम मिली — यही सबसे बड़ा तोहफ़ा है। 🎁', 'I don’t know who my Secret Santa is, but having such a great team is the best gift. 🎁'],
      ['मेरी क्रिसमस और नया साल मुबारक! आने वाले साल में हमारी टीम और ऊँचाइयाँ छुए।', 'Merry Christmas and a Happy New Year! May our team reach new heights in the year ahead.'],
    ]],
    ['customers', H('🛍️ ग्राहकों के लिए (दुकान/बिज़नेस)', '🛍️ For customers (shop/business)', '🛍️ Customers ke liye (dukaan/business)', '🛍️ গ্রাহকদের জন্য (দোকান/ব্যবসা)'), [
      ['हम पर भरोसा करने के लिए धन्यवाद! आपको और आपके परिवार को मेरी क्रिसमस। — [दुकान का नाम]', 'Thank you for trusting us! A Merry Christmas to you and your family. — [Shop name]'],
      ['आपके साथ से हमारा साल ख़ास बना। क्रिसमस और नए साल की शुभकामनाएँ!', 'You made our year special. Season’s greetings and best wishes for the new year!'],
      ['इस क्रिसमस आपके घर ख़ुशियाँ और हमारी दुकान में आपका स्वागत — हमेशा की तरह। मेरी क्रिसमस!', 'Joy in your home this Christmas, and a warm welcome at our shop as always. Merry Christmas!'],
      ['हमारे सभी ग्राहकों को मेरी क्रिसमस! आपका साथ ही हमारा सबसे बड़ा तोहफ़ा है।', 'Merry Christmas to all our customers! Your support is our biggest gift.'],
    ]],
    ['teacher', H('🍎 टीचर के लिए', '🍎 For teachers', '🍎 Teacher ke liye', '🍎 শিক্ষকের জন্য'), [
      ['मैम/सर, आपको मेरी क्रिसमस! आपने हमें जो सिखाया, वो किसी तोहफ़े से कम नहीं।', 'Merry Christmas, Ma’am/Sir! What you taught us is no less than a gift.'],
      ['सबसे धैर्यवान और प्यारे टीचर को क्रिसमस की ढेरों शुभकामनाएँ। 🎄', 'Lots of Christmas wishes to the most patient and caring teacher. 🎄'],
      ['आप हमारी क्लास के सांता हैं — रोज़ ज्ञान का तोहफ़ा देते हैं। मेरी क्रिसमस!', 'You are our class’s Santa — you give us the gift of learning every day. Merry Christmas!'],
      ['छुट्टियों में आराम कीजिए, मैम/सर — होमवर्क हम ज़रूर करेंगे! 😄 मेरी क्रिसमस!', 'Enjoy a good rest over the holidays, Ma’am/Sir — we promise to do our homework! 😄 Merry Christmas!'],
    ]],
    ['funny', H('😄 मज़ेदार क्रिसमस मैसेज', '😄 Funny Christmas messages', '😄 Funny Christmas messages', '😄 মজার ক্রিসমাস মেসেজ'), [
      ['सांता ने पूछा, "अच्छे बच्चे रहे?" मैंने कहा, "पहले बताओ तोहफ़ा कितना बड़ा है।" 😄 मेरी क्रिसमस!', 'Santa asked, “Have you been good?” I said, “Depends — how big is the gift?” 😄 Merry Christmas!'],
      ['इस क्रिसमस डाइट को भी छुट्टी दे दी है। केक की सारी ज़िम्मेदारी मेरी! 🍰', 'This Christmas my diet is on holiday too. I’ll take full responsibility for the cake! 🍰'],
      ['सांता की चिमनी नहीं मिली तो तोहफ़ा मेरे घर छोड़ देना — दरवाज़ा खुला है। 🎅', 'If Santa can’t find your chimney, tell him to leave the gift at mine — the door is open. 🎅'],
      ['मेरी क्रिसमस! बाकी तोहफ़ा ऑनलाइन ऑर्डर किया है… डिलीवरी "जल्द ही"। 😅', 'Merry Christmas! The rest of your gift is ordered online… delivery “coming soon”. 😅'],
      ['सांता के रेनडियर भी इतना नहीं दौड़ते, जितना मैं दिसंबर में पार्टियों के लिए दौड़ता हूँ। 🦌', 'Even Santa’s reindeer don’t run as much as I do between December parties. 🦌'],
    ]],
    ['shayari', H('📝 क्रिसमस शायरी', '📝 Christmas shayari (with meaning)', '📝 Christmas shayari', '📝 ক্রিসমাস শায়েরি'), [
      ['ठंडी हवा, जगमग तारा, घर में केक की ख़ुशबू है, / आपको मुबारक हो क्रिसमस, यही दिल की आरज़ू है।', 'A cool breeze, a shining star, the smell of cake at home — / Merry Christmas to you, that is my heart’s wish.'],
      ['सितारों से सजी रात आई, सांता ख़ुशियों की बरसात लाई, / आपके घर हर दिन क्रिसमस हो, यही दुआ आज ज़बान पर आई।', 'A night dressed in stars has come, Santa brings a shower of joy — / may every day be Christmas in your home, is the prayer on my lips today.'],
      ['ट्री पर चमके रंग-बिरंगी लाइट, ख़ुशियों से भरी हो हर रात, / प्रभु का प्रेम मिले आपको, क्रिसमस की यही सौग़ात।', 'Colourful lights shine on the tree, may every night be full of joy — / may you receive the Lord’s love, that is the gift of Christmas.'],
      ['घंटियों की आवाज़ कहे, आया है त्योहार प्यारा, / हँसते रहो, मुस्कुराते रहो, मुबारक हो क्रिसमस तुम्हारा।', 'The ringing bells say a lovely festival is here — / keep laughing, keep smiling, a Merry Christmas to you.'],
      ['बर्फ़ सी सफ़ेद ख़ुशियाँ हों, तारे सी चमकती राहें, / इस क्रिसमस पूरी हों आपकी सारी चाहें।', 'May your joys be as white as snow and your paths shine like stars — / may all your wishes come true this Christmas.'],
    ]],
    ['newyear', H('🎆 क्रिसमस + नया साल एक साथ', '🎆 Christmas and New Year together', '🎆 Christmas + New Year ek saath', '🎆 বড়দিন আর নববর্ষ একসঙ্গে'), [
      ['मेरी क्रिसमस और हैप्पी न्यू ईयर 2027! यह हफ़्ता आपके लिए ढेर सारी ख़ुशियाँ लेकर आए।', 'Merry Christmas and Happy New Year 2027! May this week bring you plenty of happiness.'],
      ['क्रिसमस की रोशनी नए साल तक आपके साथ रहे। सीज़न्स ग्रीटिंग्स!', 'May the light of Christmas stay with you into the new year. Season’s greetings!'],
      ['25 दिसंबर से 1 जनवरी तक — हर दिन जश्न, हर दिन मुस्कान। मेरी क्रिसमस और नया साल मुबारक!', 'From 25 December to 1 January — a celebration every day, a smile every day. Merry Christmas and Happy New Year!'],
      ['इस क्रिसमस प्यार बाँटें और नए साल में सपने पूरे करें। दोनों त्योहारों की शुभकामनाएँ!', 'Share love this Christmas and chase your dreams in the new year. Best wishes for both!'],
    ]],
    ['status', H('✨ छोटे स्टेटस', '✨ Short status lines', '✨ Chhote status', '✨ ছোট স্ট্যাটাস'), [
      ['मेरी क्रिसमस! 🎄✨', 'Merry Christmas! 🎄✨'],
      ['प्यार, शांति और प्लम केक। 🎂', 'Love, peace and plum cake. 🎂'],
      ['जिंगल बेल, जिंगल बेल — ख़ुशियाँ हर जगह! 🔔', 'Jingle bells, jingle bells — joy all the way! 🔔'],
      ['सबसे अच्छा तोहफ़ा: अपनों का साथ। 🎁', 'The best gift: being with the people you love. 🎁'],
      ['ट्री सज गया, दिल भी। मेरी क्रिसमस! 🌟', 'The tree is decorated, and so is my heart. Merry Christmas! 🌟'],
      ['बाँटने से बढ़ती है ख़ुशी — मेरी क्रिसमस! ❤️', 'Joy grows when you share it — Merry Christmas! ❤️'],
    ]],
  ],
    // 4 Dec 2026, user: "new year wishes aur high trafic wala bana ke live karo" — own page /wishes/happy-new-year/
  // (GSC 30 Nov: "new year 2027" 491 impr pos 9.5, 0 clicks). Different lines from the /festivals/new-year/ set.
  'happy-new-year': [
    ['couple', H('💑 पति/पत्नी के लिए', '💑 For your husband or wife', '💑 Pati/patni ke liye', '💑 স্বামী/স্ত্রীর জন্য'), [
      ['साल बदलेगा, कैलेंडर बदलेगा, पर मेरा हमसफ़र वही रहेगा — हैप्पी न्यू ईयर, मेरी जान!', 'The year will change, the calendar will change, but my partner stays the same — Happy New Year, my love!'],
      ['2026 की हर अच्छी याद में तुम थे, 2027 के हर सपने में भी तुम हो। नया साल मुबारक!', 'You were in every good memory of 2026, and you are in every dream for 2027. Happy New Year!'],
      ['आधी रात 12 बजे सबसे पहले तुम्हें गले लगाना — यही मेरा नए साल का जश्न है।', 'Hugging you first at midnight — that is my whole New Year celebration.'],
      ['नए साल का मेरा एक ही संकल्प: तुम्हें हर दिन थोड़ा और हँसाना। हैप्पी न्यू ईयर!', 'My only resolution this year: to make you laugh a little more every day. Happy New Year!'],
      ['तुम्हारे साथ बीता हर साल पिछले से ख़ूबसूरत रहा, यह भी रहेगा। नया साल मुबारक, मेरे हमसफ़र!', 'Every year with you was more beautiful than the last, and this one will be too. Happy New Year, my partner!'],
      ['घर की हर ख़ुशी तुम्हारी वजह से है। 2027 में भी यूँ ही साथ चलें। हैप्पी न्यू ईयर!', 'Every joy in our home is because of you. Let us walk together like this in 2027 too. Happy New Year!'],
      ['365 नए दिन, और हर दिन तुम्हारे नाम। नए साल की ढेर सारी शुभकामनाएँ, जानेमन!', '365 new days, and every one of them is yours. Lots of New Year wishes, sweetheart!'],
    ]],
    ['love', H('❤️ गर्लफ्रेंड/बॉयफ्रेंड के लिए', '❤️ For your girlfriend or boyfriend', '❤️ Girlfriend/boyfriend ke liye', '❤️ গার্লফ্রেন্ড/বয়ফ্রেন্ডের জন্য'), [
      ['पिछले साल तुम मिले, यही 2026 का सबसे बड़ा तोहफ़ा था। हैप्पी न्यू ईयर!', 'Meeting you was the best gift of 2026. Happy New Year!'],
      ['नए साल में भी मेरी हर सुबह का पहला मैसेज तुम्हारा हो। हैप्पी न्यू ईयर, जान!', 'May the first message of every morning in the new year be yours. Happy New Year, love!'],
      ['मुझे नया साल नहीं, बस हर साल तुम्हारा साथ चाहिए। ❤️', 'I don’t need a new year — I just need you, every year. ❤️'],
      ['12 बजे सब पटाख़े देखेंगे, मैं सिर्फ़ तुम्हारा मैसेज। हैप्पी न्यू ईयर!', 'At midnight everyone will watch the fireworks; I will be watching for your message. Happy New Year!'],
      ['2027 में हमारी कहानी के और भी प्यारे पन्ने लिखें। नया साल मुबारक!', 'Let us write even sweeter pages of our story in 2027. Happy New Year!'],
      ['तुम मुस्कुराओ, बस यही मेरा न्यू ईयर रेज़ोल्यूशन है। 😊', 'Keeping you smiling — that is my New Year resolution. 😊'],
    ]],
    ['parents', H('🙏 माँ-पापा के लिए', '🙏 For Mummy and Papa', '🙏 Maa-papa ke liye', '🙏 মা-বাবার জন্য'), [
      ['मम्मी-पापा, आपके आशीर्वाद से हर साल अच्छा बीता। 2027 में आपको अच्छी सेहत और ढेर सारा सुकून मिले।', 'Mummy-Papa, every year went well with your blessings. May 2027 bring you good health and lots of peace.'],
      ['मेरी हर कामयाबी के पीछे आप हैं। नया साल मुबारक हो, मम्मी-पापा!', 'You are behind every success of mine. Happy New Year, Mummy-Papa!'],
      ['इस साल ज़्यादा समय आपके साथ बिताऊँगा/बिताऊँगी — यह मेरा वादा है। हैप्पी न्यू ईयर!', 'This year I will spend more time with you — that is my promise. Happy New Year!'],
      ['भगवान आपको लंबी उम्र दे और आपकी हर मुस्कान सलामत रहे। नए साल की शुभकामनाएँ!', 'May God give you a long life and keep every smile of yours safe. Happy New Year!'],
      ['दूर हूँ पर दिल आपके पास है। नए साल में जल्दी घर आऊँगा/आऊँगी। लव यू, मम्मी-पापा!', 'I am far away but my heart is with you. I will come home soon in the new year. Love you, Mummy-Papa!'],
      ['आपने हमें सिखाया कि हर नई शुरुआत उम्मीद से होती है। नया साल मुबारक!', 'You taught us that every new beginning starts with hope. Happy New Year!'],
    ]],
    ['siblings', H('👫 भाई-बहन के लिए', '👫 For brother and sister', '👫 Bhai-behan ke liye', '👫 ভাই-বোনের জন্য'), [
      ['भाई, 2027 में तेरी नौकरी, तेरी सेहत और तेरी ख़ुशियाँ — तीनों डबल हों! हैप्पी न्यू ईयर!', 'Brother, may your job, your health and your happiness all double in 2027! Happy New Year!'],
      ['दीदी, नया साल आपके लिए उतना ही प्यारा हो जितनी आप हैं। नया साल मुबारक!', 'Didi, may the new year be as lovely as you are. Happy New Year!'],
      ['लड़ाई भी तुझसे, प्यार भी तुझसे — 2027 में भी यही चलेगा। हैप्पी न्यू ईयर, छोटे!', 'I fight with you and I love you — 2027 will be the same. Happy New Year, little one!'],
      ['मेरी सबसे बड़ी ताक़त, मेरा भाई/मेरी बहन — नए साल की ढेरों शुभकामनाएँ!', 'My biggest strength, my brother/sister — lots of New Year wishes!'],
      ['इस साल तेरी हर परीक्षा पास और हर सपना पूरा हो। हैप्पी न्यू ईयर!', 'May you pass every exam and fulfil every dream this year. Happy New Year!'],
      ['साल नया है, पर तेरे-मेरे बचपन वाले मज़ाक वही रहेंगे। 😄 नया साल मुबारक!', 'The year is new, but our childhood jokes stay the same. 😄 Happy New Year!'],
    ]],
    ['funny', H('😄 दोस्तों के लिए (मज़ेदार)', '😄 Funny wishes for friends', '😄 Doston ke liye (funny)', '😄 বন্ধুদের জন্য (মজার)'), [
      ['नया साल, नया मैं… बस आदतें पुरानी। 😄 हैप्पी न्यू ईयर, दोस्त!', 'New year, new me… same old habits. 😄 Happy New Year, buddy!'],
      ['जिम का रेज़ोल्यूशन फिर से ले लिया है, 7 जनवरी तक चलेगा। 💪 हैप्पी न्यू ईयर!', 'Took the gym resolution again — it will last till 7 January. 💪 Happy New Year!'],
      ['2027 में तू इतना कमाए कि पार्टी हर बार तू ही दे। 😜 नया साल मुबारक!', 'May you earn so much in 2027 that you pay for every party. 😜 Happy New Year!'],
      ['पिछले साल तूने जो उधार लिया था, नए साल में याद है न? 😂 हैप्पी न्यू ईयर!', 'Remember what you borrowed from me last year? 😂 Happy New Year!'],
      ['मैसेज पहले भेज रहा हूँ, क्योंकि 12 बजे नेटवर्क तेरी तरह जवाब नहीं देगा। 😄', 'Sending this early, because at midnight the network won’t reply — just like you. 😄'],
      ['डाइट कल से, बचत अगले महीने से, पढ़ाई नए साल से — हैप्पी न्यू ईयर! 😅', 'Diet from tomorrow, savings from next month, studies from the new year — Happy New Year! 😅'],
      ['दोस्ती का प्लान 2027 में भी वही: तू बुलाएगा, मैं लेट आऊँगा। 😁', 'Our friendship plan for 2027 stays the same: you invite, I come late. 😁'],
      ['नया साल आ गया, पर तेरी सेल्फ़ी का एंगल अब भी नहीं बदला। 📸 हैप्पी न्यू ईयर!', 'The new year is here, but your selfie angle still hasn’t changed. 📸 Happy New Year!'],
    ]],
    ['boss', H('💼 बॉस और सहकर्मियों के लिए', '💼 For your boss and colleagues', '💼 Boss aur colleagues ke liye', '💼 বস আর সহকর্মীদের জন্য'), [
      ['सर/मैडम, पिछले साल आपके मार्गदर्शन के लिए धन्यवाद। नया साल आपके लिए सफलता और ख़ुशियाँ लाए।', 'Sir/Ma’am, thank you for your guidance last year. May the new year bring you success and happiness.'],
      ['आपकी टीम में काम करके बहुत कुछ सीखा। 2027 के लिए हार्दिक शुभकामनाएँ!', 'I learned a lot working in your team. Warm wishes for 2027!'],
      ['पूरी टीम को नए साल की शुभकामनाएँ — इस साल और बड़े लक्ष्य, और बड़ी जीत!', 'New Year wishes to the whole team — bigger goals and bigger wins this year!'],
      ['आपके और आपके परिवार के लिए नया साल 2027 मंगलमय हो।', 'Wishing you and your family a happy and prosperous 2027.'],
      ['साथ काम करके हर डेडलाइन आसान लगी। हैप्पी न्यू ईयर, टीम!', 'Working together made every deadline easier. Happy New Year, team!'],
      ['नए साल में नए प्रोजेक्ट, नई सीख और अच्छी सेहत — सबको शुभकामनाएँ।', 'New projects, new learning and good health in the new year — best wishes to all.'],
    ]],
    ['business', H('🛍️ ग्राहकों के लिए (दुकान/बिज़नेस)', '🛍️ For customers (shop or business)', '🛍️ Customers ke liye (dukaan/business)', '🛍️ গ্রাহকদের জন্য (দোকান/ব্যবসা)'), [
      ['हमारे सभी ग्राहकों को नए साल 2027 की हार्दिक शुभकामनाएँ। आपके भरोसे के लिए धन्यवाद!', 'Warm New Year 2027 wishes to all our customers. Thank you for your trust!'],
      ['पिछले साल आपके साथ के लिए शुक्रिया — 2027 में भी सेवा का मौक़ा देते रहें।', 'Thank you for being with us last year — please keep giving us the chance to serve you in 2027.'],
      ['आपका साल ख़ुशियों और तरक़्क़ी से भरा हो। — [दुकान का नाम] परिवार', 'May your year be full of joy and growth. — the [shop name] family'],
      ['नया साल, नई उम्मीदें, वही भरोसा। हैप्पी न्यू ईयर!', 'New year, new hopes, the same trust. Happy New Year!'],
      ['आपके घर में सुख-समृद्धि बनी रहे। नए साल की शुभकामनाएँ — आपकी अपनी दुकान।', 'May your home stay happy and prosperous. New Year wishes — from your neighbourhood shop.'],
    ]],
    ['school', H('🎓 टीचर और स्टूडेंट्स के लिए', '🎓 For teachers and students', '🎓 Teacher aur students ke liye', '🎓 শিক্ষক আর ছাত্রছাত্রীদের জন্য'), [
      ['आदरणीय गुरुजी, आपके पढ़ाए हर पाठ के लिए धन्यवाद। नया साल आपके लिए मंगलमय हो।', 'Respected teacher, thank you for every lesson you taught. Wishing you a happy New Year.'],
      ['प्यारे बच्चों, इस साल ख़ूब पढ़ो, ख़ूब खेलो और ख़ूब सवाल पूछो। हैप्पी न्यू ईयर!', 'Dear children, study well, play well and ask lots of questions this year. Happy New Year!'],
      ['बोर्ड परीक्षा वाले साल की शुभकामनाएँ — मेहनत करो, नतीजा अच्छा ही आएगा!', 'Best wishes for your board exam year — work hard, and the result will be good!'],
      ['नई कॉपी, नया पेन, नया साल — और नया जोश! हैप्पी न्यू ईयर, दोस्तों!', 'New notebook, new pen, new year — and new energy! Happy New Year, friends!'],
      ['मैम/सर, आपकी वजह से पढ़ाई अच्छी लगने लगी। नया साल मुबारक!', 'Ma’am/Sir, because of you I started enjoying studies. Happy New Year!'],
      ['2027 में हर टेस्ट में पूरे नंबर और हर दिन पूरी नींद मिले! 😄', 'May you get full marks in every test and full sleep every night in 2027! 😄'],
    ]],
    ['advance', H('📅 एडवांस न्यू ईयर विश (1 जनवरी से पहले)', '📅 Advance New Year wishes (before 1 January)', '📅 Advance New Year wishes (1 January se pehle)', '📅 আগাম নববর্ষের শুভেচ্ছা (১ জানুয়ারির আগে)'), [
      ['भीड़ से पहले मेरी शुभकामना — एडवांस में हैप्पी न्यू ईयर 2027!', 'My wish before the rush — Happy New Year 2027 in advance!'],
      ['12 बजे फ़ोन बहुत बिज़ी रहेंगे, इसलिए अभी से — नया साल मुबारक!', 'Phones will be busy at midnight, so here it is now — Happy New Year!'],
      ['नया साल आने में कुछ ही दिन बाक़ी हैं — आपकी सारी तैयारियाँ और सपने पूरे हों।', 'Only a few days left for the new year — may all your plans and dreams come true.'],
      ['सबसे पहले विश करने का हक़ मेरा! एडवांस हैप्पी न्यू ईयर!', 'I claim the right to wish you first! Advance Happy New Year!'],
      ['आने वाला साल 2027 आपके लिए सबसे अच्छा साल हो — एडवांस में शुभकामनाएँ।', 'May the coming year 2027 be your best year yet — wishes in advance.'],
    ]],
    ['goodbye', H('🌙 31 दिसंबर: अलविदा 2026', '🌙 31 December: goodbye 2026', '🌙 31 December: alvida 2026', '🌙 ৩১ ডিসেম্বর: বিদায় ২০২৬'), [
      ['अलविदा 2026! जो सिखाया उसके लिए शुक्रिया, जो दिया उसके लिए धन्यवाद। स्वागत है 2027!', 'Goodbye 2026! Thank you for what you taught and what you gave. Welcome, 2027!'],
      ['साल की आख़िरी शाम, अपनों के नाम। हैप्पी न्यू ईयर ईव!', 'The last evening of the year, for the people I love. Happy New Year’s Eve!'],
      ['2026 में अगर कभी मेरी बात से दुख पहुँचा हो तो माफ़ कीजिए। नए साल में नई शुरुआत करें।', 'If my words ever hurt you in 2026, please forgive me. Let us start fresh in the new year.'],
      ['इस साल के आख़िरी दिन आपको याद किया — क्योंकि आप इस साल का अहम हिस्सा थे।', 'I thought of you on the last day of the year — because you were an important part of it.'],
      ['पुराने साल की शिकायतें यहीं छोड़ते हैं, नए साल में सिर्फ़ मुस्कान ले जाते हैं।', 'Let us leave the old year’s complaints here and take only smiles into the new one.'],
      ['कुछ ही घंटे बाक़ी — 2026 की हर अच्छी याद के लिए शुक्रिया, दोस्त।', 'Only a few hours left — thank you for every good memory of 2026, my friend.'],
    ]],
    ['blessings', H('🌟 दुआ और आशीर्वाद वाली', '🌟 Blessings and prayers', '🌟 Dua aur aashirwaad wali', '🌟 দোয়া আর আশীর্বাদের'), [
      ['ईश्वर आपको नए साल में अच्छी सेहत, सुकून और तरक़्क़ी दे। नव वर्ष मंगलमय हो!', 'May God give you good health, peace and progress in the new year. Happy New Year!'],
      ['अल्लाह आपका नया साल बरकतों से भर दे और हर मुश्किल आसान करे। नया साल मुबारक!', 'May Allah fill your new year with blessings and make every difficulty easy. Happy New Year!'],
      ['वाहेगुरु जी की मेहर आप पर बनी रहे। नए साल दी लख-लख वधाइयाँ!', 'May Waheguru ji’s grace stay with you. Many, many New Year wishes!'],
      ['प्रभु यीशु आपके घर को शांति और प्रेम से भर दें। हैप्पी न्यू ईयर!', 'May Lord Jesus fill your home with peace and love. Happy New Year!'],
      ['भगवान करे इस साल आपके घर में कोई बीमार न पड़े और कोई दुखी न हो।', 'May no one in your home fall ill or be sad this year.'],
      ['नए साल में आपकी हर नेक ख़्वाहिश पूरी हो।', 'May every good wish of yours come true in the new year.'],
    ]],
    ['shayari', H('📝 नए साल की शायरी', '📝 New Year shayari', '📝 Naye saal ki shayari', '📝 নববর্ষের শায়েরি'), [
      ['बीते साल की हर बात भुला दो, नए साल में हर ग़म को सुला दो; उम्मीदों के दिये जलाओ, और हर दिल में मुस्कान जगा दो।', 'Forget every grudge of the past year, put every sorrow to sleep in the new one; light lamps of hope, and wake a smile in every heart.'],
      ['नई सुबह, नया सवेरा, नया हो हर इरादा; 2027 में ख़ुशियाँ मिलें, पिछले साल से ज़्यादा।', 'A new morning, a new dawn, a new resolve; may 2027 bring you more joy than the last year did.'],
      ['सपनों को पंख मिलें, हौसलों को उड़ान; नया साल लाए आपके लिए ख़ुशियों का आसमान।', 'May your dreams get wings and your courage take flight; may the new year bring you a whole sky of happiness.'],
      ['गुज़रा साल जैसा भी था, उसकी यादें साथ हैं; आने वाला साल अच्छा होगा, यह उम्मीद भी साथ है।', 'Whatever the past year was, its memories stay with us; and so does the hope that the coming year will be good.'],
      ['कैलेंडर का पन्ना पलटा है, क़िस्मत भी पलटेगी; मेहनत करते रहिए, मंज़िल ज़रूर मिलेगी।', 'The calendar page has turned, and so will luck; keep working hard, and you will surely reach your goal.'],
      ['चाँद-सितारों से भी ऊँचा हो आपका नाम, नए साल में पूरे हों आपके सारे काम।', 'May your name rise higher than the moon and stars, and may all your work be done in the new year.'],
      ['दिल से दिल की बात कहें, नए साल में साथ रहें; रूठे हैं जो अपने, आज उन्हें भी पास कहें।', 'Let us speak heart to heart and stay together this year; call close even the loved ones who are upset with us.'],
      ['हर पल ख़ुशियों का मेला हो, कोई न कभी अकेला हो; नए साल में आपके घर, बस प्यार का ही रेला हो।', 'May every moment be a fair of joy, may no one ever be alone; may your home in the new year overflow only with love.'],
    ]],
    ['status', H('✨ छोटे स्टेटस और कैप्शन', '✨ Short status lines and captions', '✨ Chhote status aur caption', '✨ ছোট স্ট্যাটাস আর ক্যাপশন'), [
      ['2027, चलो शुरू करें! 🚀', '2027, let’s begin! 🚀'], ['नया साल, नया चैप्टर। 📖', 'New year, new chapter. 📖'], ['अलविदा 2026, स्वागत 2027! 🎆', 'Goodbye 2026, welcome 2027! 🎆'], ['कम शिकायत, ज़्यादा शुक्रिया — 2027। 🙏', 'Fewer complaints, more thanks — 2027. 🙏'],
      ['ख़ुश रहो, ख़ुश रखो — हैप्पी न्यू ईयर! 😊', 'Be happy, keep others happy — Happy New Year! 😊'], ['नए साल का पहला सूरज, नई उम्मीद। 🌅', 'The first sunrise of the year, a new hope. 🌅'], ['365 मौक़े — एक भी मत गँवाना। ✨', '365 chances — don’t waste a single one. ✨'], ['अपनों के साथ नए साल की शुरुआत। 🏡', 'Starting the new year with my people. 🏡'],
    ]],
  ],
  'good-morning': [
    ['positive', H('☀️ पॉज़िटिव सुबह', '☀️ Positive mornings', '☀️ Positive subah', '☀️ ইতিবাচক সকাল'), [
      ['सुप्रभात! आज का दिन नई उम्मीद और नई ऊर्जा लेकर आए।', 'Good morning! May today bring new hope and new energy.'],
      ['उठिए, मुस्कुराइए — आज कुछ अच्छा ज़रूर होगा।', 'Wake up and smile — something good will happen today.'],
      ['हर सुबह भगवान का दिया एक नया मौक़ा है। गुड मॉर्निंग!', 'Every morning is a new chance from God. Good morning!'],
      ['चाय की पहली चुस्की और आपकी याद — सुप्रभात!', 'The first sip of tea and a thought of you — good morning!'],
      ['सूरज की तरह चमकिए, फूलों की तरह मुस्कुराइए। गुड मॉर्निंग!', 'Shine like the sun, smile like the flowers. Good morning!'],
      ['आज का दिन आपकी मेहनत का फल लेकर आए।', 'May today bring the reward of your hard work.'],
    ]],
    ['family', H('👨‍👩‍👧 परिवार/दोस्तों के लिए', '👨‍👩‍👧 For family and friends', '👨‍👩‍👧 Parivaar/doston ke liye', '👨‍👩‍👧 পরিবার/বন্ধুদের জন্য'), [
      ['माँ-पापा को प्रणाम — आपकी दुआ से हर सुबह अच्छी है। सुप्रभात!', 'Pranam Maa-Papa — every morning is good with your blessings. Good morning!'],
      ['दोस्त, आज का दिन तेरे लिए शानदार हो। गुड मॉर्निंग!', 'Have a great day, friend. Good morning!'],
      ['सुबह-सुबह आपको याद किया — ख़ुश रहिए, स्वस्थ रहिए।', 'Thought of you first thing in the morning — stay happy and healthy.'],
      ['आपकी मुस्कान से ही हमारी सुबह होती है। गुड मॉर्निंग!', 'Our morning begins with your smile. Good morning!'],
    ]],
    ['spiritual', H('🙏 भक्ति वाली सुबह', '🙏 Devotional mornings', '🙏 Bhakti wali subah', '🙏 ভক্তির সকাল'), [
      ['ईश्वर आपका दिन मंगलमय करे। सुप्रभात! 🙏', 'May God make your day auspicious. Good morning! 🙏'],
      ['सुबह की प्रार्थना में आपके लिए भी दुआ माँगी है।', 'In my morning prayer I prayed for you too.'],
      ['जय श्री राम, शुभ प्रभात! आपका दिन शुभ हो।', 'Jai Shri Ram, good morning! Have a blessed day.'],
      ['प्रभु की कृपा से आज का हर काम सफल हो।', 'By God’s grace may all of today’s work succeed.'],
    ]],
    ['short', H('✨ छोटी (स्टेटस)', '✨ Short (status)', '✨ Chhoti (status)', '✨ ছোট (স্ট্যাটাস)'), [
      ['सुप्रभात! ☀️', 'Good morning! ☀️'], ['आपका दिन शुभ हो! 🌼', 'Have a blessed day! 🌼'], ['चाय पी ली? ☕ गुड मॉर्निंग!', 'Had your tea? ☕ Good morning!'], ['मुस्कुराइए, नई सुबह है! 😊', 'Smile, it’s a new morning! 😊'],
    ]],
  ],
  'good-night': [
    ['peace', H('🌙 सुकून भरी रात', '🌙 Peaceful nights', '🌙 Sukoon bhari raat', '🌙 শান্তির রাত'), [
      ['शुभ रात्रि! आज की थकान भूलिए और मीठे सपनों में खो जाइए।', 'Good night! Forget today’s tiredness and drift into sweet dreams.'],
      ['चाँद-तारे आपको अच्छी नींद दें। गुड नाइट!', 'May the moon and stars give you sound sleep. Good night!'],
      ['कल फिर नई सुबह होगी — अभी आराम कीजिए। शुभ रात्रि।', 'Tomorrow will bring a new morning — rest now. Good night.'],
      ['आज जो अच्छा हुआ उसके लिए शुक्रिया कहिए और सो जाइए।', 'Be thankful for the good things today and go to sleep.'],
      ['सपने सुनहरे हों, नींद गहरी हो। गुड नाइट!', 'May your dreams be golden and your sleep deep. Good night!'],
    ]],
    ['family', H('👨‍👩‍👧 अपनों के लिए', '👨‍👩‍👧 For loved ones', '👨‍👩‍👧 Apno ke liye', '👨‍👩‍👧 প্রিয়জনদের জন্য'), [
      ['माँ, आराम से सोइए — कल बात करेंगे। शुभ रात्रि।', 'Maa, sleep well — we will talk tomorrow. Good night.'],
      ['दोस्त, ज़्यादा मत सोच, आराम से सो जा। गुड नाइट!', 'Buddy, don’t overthink, sleep well. Good night!'],
      ['दिन भर की मेहनत के बाद अब आराम का समय — शुभ रात्रि।', 'After a whole day’s work, it is time to rest — good night.'],
      ['तुम्हें मीठे सपने आएँ, मेरी जान। गुड नाइट!', 'Sweet dreams, my love. Good night!'],
    ]],
    ['short', H('✨ छोटी (स्टेटस)', '✨ Short (status)', '✨ Chhoti (status)', '✨ ছোট (স্ট্যাটাস)'), [
      ['शुभ रात्रि! 🌙', 'Good night! 🌙'], ['मीठे सपने! ✨', 'Sweet dreams! ✨'], ['सो जाओ, कल फिर मिलेंगे! 😴', 'Sleep now, see you tomorrow! 😴'], ['अच्छी नींद आए! 🌌', 'Sleep well! 🌌'],
    ]],
  ],
};
Object.assign(PAIRS, PAIRS2, PAIRS_JAN, PAIRS_JAN2, PAIRS_VAL, PAIRS_ISLAMIC);
const COUNT = (slug) => PAIRS[slug].reduce((n, g) => n + g[2].length, 0);
export const PAIR_UI = {
  hi: (name, n) => [`${name} — हिंदी और English में (${n}+)`, 'हर शुभकामना हिंदी और English दोनों में — जो भाषा पसंद हो वही कॉपी करें:', 'दोनों कॉपी करें'],
  en: (name, n) => [`${name} in Hindi and English (${n}+)`, 'Every wish in both Hindi and English — copy the language you like:', 'Copy both'],
  hinglish: (name, n) => [`${name} Hindi aur English mein (${n}+)`, 'Har wish Hindi aur English dono mein — jo bhasha pasand ho wahi copy karein:', 'Dono copy karein'],
  bn: (name, n) => [`${name} — হিন্দি আর English-এ (${n}+)`, 'প্রতিটি শুভেচ্ছা হিন্দি আর English-এ — যে ভাষা পছন্দ, সেটাই কপি করুন:', 'দুটোই কপি করুন'],
};
export const pairCount = COUNT;
// new titles for wish pages (birthday title stays in build.mjs)
export const WISH_TITLES = {
  ...TITLES_JAN,
  ...TITLES_VAL,
  ...TITLES_JAN2,
  ...TITLES_ISLAMIC,
  'merry-christmas': { hi: 'मेरी क्रिसमस की शुभकामनाएँ 2026 — 60+ हिंदी और English में, शायरी और स्टेटस | NextGrade', en: 'Merry Christmas Wishes 2026 in Hindi and English — 60+ for Friends, Family, Boss | NextGrade', hinglish: 'Merry Christmas Wishes 2026 in Hindi English — 60+ Shayari, Status, Dost, Family ke liye | NextGrade', bn: 'মেরি ক্রিসমাস শুভেচ্ছা ২০২৬ — ৬০+ হিন্দি আর English-এ, শায়েরি আর স্ট্যাটাস | NextGrade' },
  'happy-new-year': { hi: 'हैप्पी न्यू ईयर 2027 की शुभकामनाएँ — 100+ हिंदी और English में, शायरी और स्टेटस | NextGrade', en: 'Happy New Year 2027 Wishes in Hindi and English — 100+ for Wife, Family, Friends, Boss | NextGrade', hinglish: 'Happy New Year 2027 Wishes in Hindi English — 100+ Shayari, Status, Wife, Dost, Boss ke liye | NextGrade', bn: 'হ্যাপি নিউ ইয়ার ২০২৭ শুভেচ্ছা — ১০০+ হিন্দি আর English-এ, শায়েরি ও স্ট্যাটাস | NextGrade' },
  anniversary: { hi: 'शादी की सालगिरह की शुभकामनाएँ — 90+ रोमांटिक, पति-पत्नी, माँ-पापा के लिए (हिंदी + English) | NextGrade', en: 'Marriage Anniversary Wishes in Hindi and English — 90+ Romantic, for Wife, Husband, Parents | NextGrade', hinglish: 'Marriage Anniversary Wishes in Hindi English — 90+ Romantic, Wife, Husband, Maa-Papa, Beti-Damad ke liye | NextGrade', bn: 'বিবাহবার্ষিকীর শুভেচ্ছা — ৯০+ রোমান্টিক, স্বামী-স্ত্রী, মা-বাবার জন্য | NextGrade' },
  'good-morning': { hi: 'गुड मॉर्निंग / सुप्रभात शुभकामनाएँ हिंदी और English में — 25+ पॉज़िटिव और भक्ति संदेश | NextGrade', en: 'Good Morning Wishes in Hindi and English — 25+ Positive and Devotional Messages | NextGrade', hinglish: 'Good Morning Wishes in Hindi English — 25+ Positive aur Bhakti Messages | NextGrade', bn: 'শুভ সকালের শুভেচ্ছা — হিন্দি, English আর বাংলায় ২৫+ | NextGrade' },
  'good-night': { hi: 'गुड नाइट / शुभ रात्रि शुभकामनाएँ हिंदी और English में — 20+ प्यारे संदेश | NextGrade', en: 'Good Night Wishes in Hindi and English — 20+ Sweet Messages | NextGrade', hinglish: 'Good Night Wishes in Hindi English — 20+ Pyaare Messages | NextGrade', bn: 'শুভ রাত্রির শুভেচ্ছা — হিন্দি, English আর বাংলায় ২০+ | NextGrade' },
};
