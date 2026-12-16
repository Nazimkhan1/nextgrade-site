// More Hindi–English wish pairs (27 Nov 2026) for the Jan–Mar 2027 festivals — same format as wish-pairs.mjs. Own text.
const H = (hi, en, hinglish, bn) => ({ hi, en, hinglish, bn });
const FAM = H('👨‍👩‍👧 परिवार के लिए', '👨‍👩‍👧 For family', '👨‍👩‍👧 Parivaar ke liye', '👨‍👩‍👧 পরিবারের জন্য');
const FRI = H('🤝 दोस्तों के लिए', '🤝 For friends', '🤝 Doston ke liye', '🤝 বন্ধুদের জন্য');
const OFF = H('💼 ऑफ़िस/सहकर्मियों के लिए', '💼 For colleagues', '💼 Office ke liye', '💼 অফিসের জন্য');
const SHORT = H('✨ छोटी शुभकामनाएँ (स्टेटस)', '✨ Short wishes (status)', '✨ Chhoti wishes (status)', '✨ ছোট শুভেচ্ছা (স্ট্যাটাস)');
export const PAIRS2 = {
  holi: [
    ['family', FAM, [
      ['होली के रंग आपके घर में ख़ुशियाँ और प्यार भर दें। हैप्पी होली!', 'May the colours of Holi fill your home with joy and love. Happy Holi!'],
      ['गुजिया की मिठास और रंगों की बौछार — होली की हार्दिक शुभकामनाएँ।', 'The sweetness of gujiya and a shower of colours — warm Holi wishes.'],
      ['इस होली हर गिला-शिकवा भूलकर गले मिलें। रंगों का त्योहार मुबारक!', 'This Holi, let us forget every complaint and embrace. Happy festival of colours!'],
      ['होलिका की आग में सारी बुराइयाँ जल जाएँ, घर में सिर्फ़ अच्छाई रहे।', 'May every evil burn in the Holika fire and only goodness stay at home.'],
      ['माँ-पापा, आपके आशीर्वाद से हर रंग और भी चमकता है। हैप्पी होली!', 'Maa-Papa, every colour shines brighter with your blessings. Happy Holi!'],
    ]],
    ['friends', FRI, [
      ['बुरा न मानो होली है! रंग लगाने आ रहा हूँ, तैयार रहना। 😄', 'Don’t mind, it’s Holi! I’m coming with colours — be ready. 😄'],
      ['पिचकारी, गुलाल और तेरी दोस्ती — इससे अच्छी होली क्या होगी!', 'Water guns, gulal and your friendship — what better Holi could there be!'],
      ['दोस्ती का रंग कभी फीका न पड़े। हैप्पी होली, यार!', 'May the colour of our friendship never fade. Happy Holi, buddy!'],
      ['इस बार की होली पिछली बार से भी ज़्यादा रंगीन हो!', 'May this Holi be even more colourful than the last!'],
    ]],
    ['office', OFF, [
      ['आपको और आपके परिवार को होली की रंग-बिरंगी शुभकामनाएँ।', 'Colourful Holi wishes to you and your family.'],
      ['यह होली आपके जीवन में नई ऊर्जा और सफलता के रंग भरे।', 'May this Holi fill your life with new energy and the colours of success.'],
      ['सुरक्षित और ख़ुशहाल होली मनाएँ — हैप्पी होली!', 'Have a safe and happy Holi!'],
    ]],
    ['safe', H('🌿 सुरक्षित होली का संदेश', '🌿 Safe Holi messages', '🌿 Surakshit Holi ka sandesh', '🌿 নিরাপদ হোলির বার্তা'), [
      ['प्राकृतिक रंगों से खेलें, पानी बचाएँ — हैप्पी होली!', 'Play with natural colours and save water — Happy Holi!'],
      ['रंग प्यार से लगाएँ, ज़बरदस्ती नहीं। सबकी होली अच्छी हो!', 'Apply colour with love, not by force. Let everyone enjoy Holi!'],
      ['जानवरों पर रंग न डालें — उनकी भी होली ख़ुशहाल हो।', 'Don’t put colour on animals — let their Holi be happy too.'],
    ]],
    ['short', SHORT, [['हैप्पी होली! 🎨', 'Happy Holi! 🎨'], ['रंगों भरी शुभकामनाएँ! 🌈', 'Colourful wishes! 🌈'], ['बुरा न मानो होली है! 😄', 'Don’t mind, it’s Holi! 😄'], ['गुजिया खाइए, रंग लगाइए! 🥟', 'Eat gujiya, play colours! 🥟']]],
  ],
  'eid-ul-fitr': [
    ['ramzan', H('🌙 रमज़ान मुबारक', '🌙 Ramzan Mubarak', '🌙 Ramzan Mubarak', '🌙 রমজান মোবারক'), [
      ['रमज़ान मुबारक! अल्लाह आपके रोज़े और इबादत क़बूल फ़रमाए।', 'Ramzan Mubarak! May Allah accept your fasts and prayers.'],
      ['यह पाक महीना आपके घर में बरकत और सुकून लाए।', 'May this holy month bring blessings and peace to your home.'],
      ['सेहरी की रौनक़ और इफ़्तार की ख़ुशियाँ मुबारक हों।', 'Wishing you the joy of Sehri and the happiness of Iftar.'],
      ['इस रमज़ान दुआओं में हमें भी याद रखिएगा।', 'Please remember us in your prayers this Ramzan.'],
    ]],
    ['family', FAM, [
      ['ईद मुबारक! आपके घर में हमेशा ख़ुशियाँ और बरकत रहे।', 'Eid Mubarak! May your home always be full of happiness and blessings.'],
      ['सेवइयों की मिठास की तरह आपकी ज़िंदगी भी मीठी रहे। ईद मुबारक!', 'May your life be as sweet as the sewaiyan. Eid Mubarak!'],
      ['अल्लाह आपकी हर दुआ क़बूल करे — ईद-उल-फ़ित्र मुबारक।', 'May Allah answer every prayer of yours — Eid ul-Fitr Mubarak.'],
      ['अम्मी-अब्बू, आपकी दुआओं से ही हमारी ईद है। ईद मुबारक!', 'Ammi-Abbu, our Eid is because of your prayers. Eid Mubarak!'],
    ]],
    ['friends', FRI, [
      ['ईद मुबारक दोस्त! ईदी तैयार रखना, मिलने आ रहा हूँ। 😄', 'Eid Mubarak, friend! Keep my Eidi ready, I’m coming over. 😄'],
      ['गले मिलो, गिले भूलो — ईद मुबारक!', 'Embrace and forget the grudges — Eid Mubarak!'],
      ['चाँद की तरह तेरी दोस्ती हमेशा चमकती रहे। ईद मुबारक!', 'May your friendship always shine like the moon. Eid Mubarak!'],
    ]],
    ['office', OFF, [
      ['आपको और आपके परिवार को ईद-उल-फ़ित्र की हार्दिक मुबारकबाद।', 'Warm Eid ul-Fitr greetings to you and your family.'],
      ['यह ईद आपके लिए शांति, सेहत और कामयाबी लाए।', 'May this Eid bring you peace, health and success.'],
    ]],
    ['short', SHORT, [['ईद मुबारक! 🌙', 'Eid Mubarak! 🌙'], ['चाँद मुबारक! ✨', 'Chaand Mubarak! ✨'], ['सेवइयाँ तैयार हैं! 🍜', 'The sewaiyan are ready! 🍜'], ['ख़ुश रहें, आबाद रहें! 🤲', 'Stay happy and blessed! 🤲']]],
  ],
  'maha-shivratri': [
    ['bhakti', H('🙏 भक्ति भरी शुभकामनाएँ', '🙏 Devotional wishes', '🙏 Bhakti bhari wishes', '🙏 ভক্তিময় শুভেচ্ছা'), [
      ['हर हर महादेव! भोलेनाथ आप पर अपनी कृपा बनाए रखें। महाशिवरात्रि की शुभकामनाएँ।', 'Har Har Mahadev! May Bholenath keep blessing you. Happy Maha Shivratri.'],
      ['ॐ नमः शिवाय — इस शिवरात्रि आपके जीवन के सारे कष्ट दूर हों।', 'Om Namah Shivaya — may every trouble in your life end this Shivratri.'],
      ['शिव की भक्ति में ही शक्ति है। महाशिवरात्रि मंगलमय हो।', 'There is strength in devotion to Shiva. Have a blessed Maha Shivratri.'],
      ['भोले बाबा आपकी हर मनोकामना पूरी करें। जय भोलेनाथ!', 'May Bhole Baba fulfil every wish of yours. Jai Bholenath!'],
    ]],
    ['family', FAM, [
      ['शिव-पार्वती का आशीर्वाद हमारे परिवार पर सदा बना रहे।', 'May the blessings of Shiva and Parvati always stay on our family.'],
      ['बेलपत्र, दूध और सच्चे मन से पूजा — महाशिवरात्रि की शुभकामनाएँ।', 'Bel leaves, milk and a pure heart in worship — Maha Shivratri wishes.'],
      ['इस पावन रात आपके घर में शांति और सुख आए।', 'May this holy night bring peace and happiness to your home.'],
    ]],
    ['short', SHORT, [['हर हर महादेव! 🔱', 'Har Har Mahadev! 🔱'], ['ॐ नमः शिवाय 🙏', 'Om Namah Shivaya 🙏'], ['जय भोलेनाथ! 🌙', 'Jai Bholenath! 🌙'], ['महाशिवरात्रि मंगलमय हो! 🪔', 'Have a blessed Maha Shivratri! 🪔']]],
  ],
  lohri: [
    ['family', FAM, [
      ['लोहड़ी की आग में सारे दुख जल जाएँ और ख़ुशियाँ आएँ। हैप्पी लोहड़ी!', 'May every sorrow burn in the Lohri fire and joy arrive. Happy Lohri!'],
      ['रेवड़ी, मूँगफली, गज्जक और अपनों का साथ — लोहड़ी मुबारक!', 'Rewri, peanuts, gajak and your loved ones — Happy Lohri!'],
      ['नई फ़सल की तरह आपके घर में भी बरकत लहलहाए।', 'Like the new harvest, may prosperity grow in your home.'],
      ['पहली लोहड़ी की ढेरों बधाई — नन्हे मेहमान को ख़ूब प्यार!', 'Many congratulations on the first Lohri — lots of love to the little one!'],
    ]],
    ['friends', FRI, [
      ['ढोल बजेगा, भंगड़ा होगा — लोहड़ी पर आ जाना दोस्त!', 'There’ll be dhol and bhangra — come over for Lohri, friend!'],
      ['आग के चारों ओर नाचते रहो, ख़ुश रहो — हैप्पी लोहड़ी!', 'Keep dancing round the fire and stay happy — Happy Lohri!'],
      ['सर्दी की रात, लोहड़ी की आग और दोस्तों का साथ — मज़ा आ जाए!', 'A winter night, the Lohri fire and friends — what fun!'],
    ]],
    ["pehli-lohri", H('💍 शादी के बाद पहली लोहड़ी (नई बहू)', '💍 First Lohri after the wedding (new bride)', '💍 Shaadi ke baad pehli Lohri (nayi bahu)', '💍 বিয়ের পর প্রথম লোহরি'), [
      ["नई बहू की पहली लोहड़ी की ढेरों बधाई! घर में हमेशा यूँ ही रौनक़ रहे।","Many congratulations on the new bride's first Lohri! May the home always stay this full of joy."],
      ["शादी के बाद आपकी पहली लोहड़ी — प्यार की आग हमेशा ऐसे ही जलती रहे। हैप्पी लोहड़ी!","Your first Lohri after the wedding — may the fire of love always burn like this. Happy Lohri!"],
      ["नवविवाहित जोड़े को पहली लोहड़ी मुबारक! आपका साथ हर साल और गहरा हो।","Happy first Lohri to the newly married couple! May your bond grow deeper every year."],
      ["पहली लोहड़ी, नया घर, नए रिश्ते — सब पर ख़ुशियों की बरसात हो।","First Lohri, a new home, new relations — may joy shower on all of them."],
      ["बहू रानी को पहली लोहड़ी की बधाई! हमारा घर आपसे और भी रौशन हो गया।","Congratulations on your first Lohri, dear bride! Our home is brighter because of you."],
      ["आग के फेरों के साथ आपकी ज़िंदगी में भी नई गर्माहट आए। पहली लोहड़ी मुबारक!","As you go round the fire, may new warmth come into your life. Happy first Lohri!"],
    ]],
    ["baby", H('👶 बच्चे की पहली लोहड़ी', '👶 Baby\'s first Lohri', '👶 Bachche ki pehli Lohri', '👶 শিশুর প্রথম লোহরি'), [
      ["नन्हे मेहमान की पहली लोहड़ी की बहुत-बहुत बधाई! भगवान उसे लंबी उम्र और ढेर सारी ख़ुशियाँ दे।","Many congratulations on the little one's first Lohri! May God give the baby a long life and lots of happiness."],
      ["आपके घर के नन्हे सितारे को पहली लोहड़ी मुबारक! 🌟","Happy first Lohri to the little star of your home! 🌟"],
      ["बच्चे की पहली लोहड़ी पर पूरे परिवार को बधाई — ढोल बजे, मिठाई बँटे!","Congratulations to the whole family on the baby's first Lohri — let the dhol play and the sweets go round!"],
      ["नन्ही परी/नन्हे राजकुमार की पहली लोहड़ी हमेशा याद रहने वाली हो।","May the little princess or prince's first Lohri be a day to remember forever."],
      ["लोहड़ी की आग की तरह बच्चे की ज़िंदगी भी हमेशा गर्माहट और रोशनी से भरी रहे।","Like the Lohri fire, may the baby's life always be full of warmth and light."],
    ]],
    ["couple", H('💑 पति-पत्नी के लिए', '💑 For your husband or wife', '💑 Pati-patni ke liye', '💑 স্বামী-স্ত্রীর জন্য'), [
      ["तुम्हारे साथ लोहड़ी की हर रात और भी गर्म और ख़ूबसूरत लगती है। हैप्पी लोहड़ी, जान!","Every Lohri night feels warmer and lovelier with you. Happy Lohri, my love!"],
      ["आग के चारों ओर फेरे लेते हुए बस यही दुआ — हमारा साथ हमेशा ऐसा ही रहे।","Going round the fire, I pray for just one thing — that we always stay together like this."],
      ["रेवड़ी जितनी मीठी हो हमारी ज़िंदगी। लोहड़ी मुबारक, मेरे हमसफ़र!","May our life be as sweet as rewri. Happy Lohri, my partner!"],
      ["तुम हो तो हर त्योहार ख़ास है। हैप्पी लोहड़ी! ❤️","With you every festival is special. Happy Lohri! ❤️"],
      ["इस लोहड़ी हमारे घर में प्यार, सुकून और बरकत की आग जलती रहे।","This Lohri, may the fire of love, peace and plenty keep burning in our home."],
    ]],
    ["fasal", H('🌾 फ़सल और किसानों के लिए', '🌾 For the harvest and farmers', '🌾 Fasal aur kisanon ke liye', '🌾 ফসল আর কৃষকদের জন্য'), [
      ["खेतों में लहलहाती फ़सल की तरह आपका घर भी ख़ुशियों से भर जाए। लोहड़ी मुबारक!","Like the swaying crops in the fields, may your home fill with joy. Happy Lohri!"],
      ["मेहनत करने वाले हर किसान को लोहड़ी की बधाई — आपकी फ़सल ही हमारी ख़ुशहाली है।","Lohri greetings to every hard-working farmer — your harvest is our prosperity."],
      ["नई फ़सल, नई उम्मीद, नई ख़ुशियाँ — लोहड़ी की शुभकामनाएँ।","A new harvest, new hope, new joy — Happy Lohri."],
      ["रबी की फ़सल अच्छी हो और हर घर में अनाज और बरकत रहे।","May the winter crop be good and every home have grain and plenty."],
      ["लोहड़ी की आग में पुरानी परेशानियाँ जलें और नई फ़सल ख़ुशियाँ लाए।","May old troubles burn in the Lohri fire and the new harvest bring joy."],
    ]],
    ["dua", H('🙏 आशीर्वाद और दुआ', '🙏 Blessings and prayers', '🙏 Aashirvaad aur dua', '🙏 আশীর্বাদ আর প্রার্থনা'), [
      ["लोहड़ी की पावन अग्नि आपके जीवन से हर अंधेरा दूर करे।","May the sacred Lohri fire remove every darkness from your life."],
      ["भगवान करे इस साल आपके घर में सेहत, धन और प्यार की कमी न हो।","May God ensure your home lacks no health, wealth or love this year."],
      ["आपके परिवार पर हमेशा सुख-समृद्धि की कृपा बनी रहे। हैप्पी लोहड़ी।","May happiness and prosperity always bless your family. Happy Lohri."],
      ["बड़ों का आशीर्वाद और अपनों का प्यार हमेशा साथ रहे। लोहड़ी की शुभकामनाएँ।","May the blessings of elders and the love of your own always stay with you. Happy Lohri."],
      ["लोहड़ी की रात हर दिल में उम्मीद की नई लौ जलाए।","May the Lohri night light a new flame of hope in every heart."],
    ]],
    ["funny", H('😄 मज़ेदार (फ़नी)', '😄 Funny', '😄 Funny', '😄 মজার'), [
      ["लोहड़ी पर मूँगफली कम, रेवड़ी ज़्यादा — और गज्जक सारी मेरी! 😄","Fewer peanuts, more rewri at Lohri — and all the gajak is mine! 😄"],
      ["आज भंगड़ा ऐसा करेंगे कि पड़ोसी भी नाचने आ जाएँ! 🥁","Tonight we will do such bhangra that even the neighbours come to dance! 🥁"],
      ["सर्दी को बोलो बाय-बाय, लोहड़ी की आग के पास बैठो भाई! 🔥","Say bye-bye to the cold, come sit by the Lohri fire, bro! 🔥"],
      ["लोहड़ी पर डाइट की छुट्टी — रेवड़ी गिनकर नहीं खानी! 😂","No diet at Lohri — nobody counts the rewri! 😂"],
      ["आग के पास फ़ोटो खिंचवाओ, पर मोबाइल मत गिराना! 📱😄","Take photos by the fire, just do not drop your phone in it! 📱😄"],
    ]],
    ['short', SHORT, [['हैप्पी लोहड़ी! 🔥', 'Happy Lohri! 🔥'], ['लोहड़ी दियाँ लख-लख वधाइयाँ! 🥁', 'Lohri diyan lakh-lakh vadhaiyan! 🥁'], ['रेवड़ी-मूँगफली तैयार! 🥜', 'Rewri and peanuts ready! 🥜']]],
  ],
  'makar-sankranti': [
    ['family', FAM, [
      ['तिल-गुड़ की मिठास आपके रिश्तों में भी घुल जाए। मकर संक्रांति की शुभकामनाएँ।', 'May the sweetness of til-gud melt into your relationships too. Happy Makar Sankranti.'],
      ['सूरज उत्तरायण हो रहा है — आपके जीवन में भी नई रोशनी आए।', 'The sun turns north — may new light enter your life too.'],
      ['खिचड़ी, तिल के लड्डू और पतंगें — संक्रांति मुबारक!', 'Khichdi, til laddoos and kites — happy Sankranti!'],
      ['नई फ़सल, नई उम्मीदें — मकर संक्रांति मंगलमय हो।', 'A new harvest and new hopes — have a blessed Makar Sankranti.'],
    ]],
    ['friends', FRI, [
      ['पतंग ऊँची उड़ाना, पर पेच मुझसे मत लड़ाना! 😄 हैप्पी संक्रांति।', 'Fly your kite high, but don’t pick a fight with mine! 😄 Happy Sankranti.'],
      ['तेरी कामयाबी भी पतंग की तरह आसमान छुए।', 'May your success touch the sky like a kite.'],
      ['तिल-गुड़ खाओ, मीठा-मीठा बोलो!', 'Eat til-gud and speak sweetly!'],
    ]],
    ["patang", H('🪁 पतंग वाली शुभकामनाएँ', '🪁 Kite wishes', '🪁 Patang wali wishes', '🪁 ঘুড়ির শুভেচ্ছা'), [
      ["आपकी कामयाबी की पतंग हमेशा सबसे ऊँची उड़े। हैप्पी मकर संक्रांति!","May the kite of your success always fly the highest. Happy Makar Sankranti!"],
      ["पतंग की डोर की तरह हमारा रिश्ता भी हमेशा मज़बूत रहे।","Like a kite string, may our bond always stay strong."],
      ["आसमान रंग-बिरंगी पतंगों से भरा हो और आपका दिल ख़ुशियों से।","May the sky be full of colourful kites and your heart full of joy."],
      ["ऊँची उड़ान, मज़बूत डोर और ढेर सारी ख़ुशियाँ — संक्रांति मुबारक!","A high flight, a strong string and lots of joy — Happy Sankranti!"],
      ["इस संक्रांति आपके सपनों की पतंग कभी न कटे। 🪁","This Sankranti, may the kite of your dreams never be cut. 🪁"],
      ["छत पर पतंग, हाथ में तिल-गुड़ और अपनों का साथ — यही है संक्रांति!","Kites on the roof, til-gud in hand and loved ones around — that is Sankranti!"],
    ]],
    ["til-gud", H('🍬 तिल-गुड़ और मिठास', '🍬 Til-gud and sweetness', '🍬 Til-gud aur mithaas', '🍬 তিল-গুড় আর মিষ্টি'), [
      ["तिल-गुड़ खाइए और रिश्तों में मिठास बढ़ाइए। मकर संक्रांति की शुभकामनाएँ।","Eat til-gud and add sweetness to your relationships. Happy Makar Sankranti."],
      ["तिल की तरह छोटी-छोटी ख़ुशियाँ और गुड़ जैसी मीठी ज़िंदगी मिले।","May you get small joys like sesame seeds and a life as sweet as jaggery."],
      ["पुरानी कड़वाहट भूलकर इस संक्रांति मीठा-मीठा बोलें।","Forget old bitterness and speak sweetly this Sankranti."],
      ["तिल के लड्डू जितनी मीठी हो आपकी हर सुबह।","May every morning of yours be as sweet as a til laddoo."],
      ["गुड़ की मिठास, तिल की गर्माहट — संक्रांति आपके लिए शुभ हो।","The sweetness of jaggery, the warmth of sesame — may Sankranti be good for you."],
    ]],
    ["couple", H('💑 पति-पत्नी के लिए', '💑 For your husband or wife', '💑 Pati-patni ke liye', '💑 স্বামী-স্ত্রীর জন্য'), [
      ["तुम मेरी पतंग की डोर हो — तुम्हारे बिना उड़ान अधूरी है। हैप्पी संक्रांति, जान!","You are my kite string — without you the flight is incomplete. Happy Sankranti, love!"],
      ["तिल-गुड़ से भी मीठा है तुम्हारा साथ। मकर संक्रांति मुबारक!","Your company is sweeter than til-gud. Happy Makar Sankranti!"],
      ["इस संक्रांति साथ में पतंग उड़ाएँगे और ढेर सारी यादें बनाएँगे।","This Sankranti we will fly kites together and make lots of memories."],
      ["सूरज की नई रोशनी की तरह हमारा प्यार भी हर दिन नया रहे।","Like the sun's new light, may our love stay new every day."],
      ["तुम्हारे साथ हर त्योहार और भी रंगीन हो जाता है। हैप्पी मकर संक्रांति! ❤️","Every festival becomes more colourful with you. Happy Makar Sankranti! ❤️"],
    ]],
    ["office", H('💼 ऑफ़िस, बॉस और ग्राहकों के लिए', '💼 For office, boss and customers', '💼 Office, boss aur grahakon ke liye', '💼 অফিস, বস আর গ্রাহকদের জন্য'), [
      ["आपको और आपके परिवार को मकर संक्रांति की हार्दिक शुभकामनाएँ।","Warm Makar Sankranti wishes to you and your family."],
      ["नई फ़सल की तरह हमारे काम में भी नई बढ़त आए। हैप्पी संक्रांति, टीम!","Like the new harvest, may our work see new growth. Happy Sankranti, team!"],
      ["हमारे सभी ग्राहकों को मकर संक्रांति की शुभकामनाएँ — आपके भरोसे के लिए धन्यवाद।","Makar Sankranti wishes to all our customers — thank you for your trust."],
      ["सूर्य के उत्तरायण की तरह आपका करियर भी नई ऊँचाइयों की ओर बढ़े।","Like the sun turning north, may your career rise to new heights."],
      ["मकर संक्रांति का यह पर्व आपके लिए सुख और सफलता लाए।","May the festival of Makar Sankranti bring you happiness and success."],
    ]],
    ["surya", H('☀️ सूर्य, स्नान और दान', '☀️ Sun, holy dip and giving', '☀️ Surya, snaan aur daan', '☀️ সূর্য, স্নান আর দান'), [
      ["सूर्य देव उत्तरायण हो रहे हैं — आपके जीवन में भी उजाला और ऊर्जा आए।","The Sun turns north — may light and energy come into your life too."],
      ["संक्रांति का स्नान, दान और पूजा आपके घर में सुख-शांति लाए।","May the Sankranti dip, giving and prayers bring peace and happiness to your home."],
      ["सूर्य की पहली किरण आपके लिए नई शुरुआत लेकर आए। शुभ मकर संक्रांति।","May the first ray of the sun bring you a new beginning. Happy Makar Sankranti."],
      ["आज का दान किसी के चेहरे पर मुस्कान लाए — यही सच्ची संक्रांति है।","May today's giving bring a smile to someone's face — that is the true Sankranti."],
      ["खिचड़ी का स्वाद और अपनों का साथ — संक्रांति मंगलमय हो।","The taste of khichdi and the company of loved ones — have a blessed Sankranti."],
      ["सूर्य देव आपको अच्छी सेहत, लंबी उम्र और ढेर सारी ख़ुशियाँ दें।","May the Sun God give you good health, a long life and lots of happiness."],
    ]],
    ["names", H('🇮🇳 पूरे भारत के लिए (उत्तरायण, खिचड़ी, बिहू, पोंगल)', '🇮🇳 For all of India (Uttarayan, Khichdi, Bihu, Pongal)', '🇮🇳 Poore Bharat ke liye (Uttarayan, Khichdi, Bihu, Pongal)', '🇮🇳 সারা ভারতের জন্য (উত্তরায়ণ, খিচুড়ি, বিহু, পোঙ্গল)'), [
      ["हैप्पी उत्तरायण! गुजरात की छतों जितनी रंगीन हो आपकी ज़िंदगी। 🪁","Happy Uttarayan! May your life be as colourful as Gujarat's rooftops. 🪁"],
      ["खिचड़ी पर्व की शुभकामनाएँ — दही-चूड़ा और तिलकुट का मज़ा लीजिए!","Happy Khichdi festival — enjoy dahi-chura and tilkut!"],
      ["माघ बिहू की बधाई — नई फ़सल और भोज की ख़ुशियाँ मुबारक!","Happy Magh Bihu — joy of the new harvest and the feast to you!"],
      ["एक ही दिन, कई नाम — संक्रांति, उत्तरायण, बिहू, पोंगल। सबको शुभकामनाएँ!","One day, many names — Sankranti, Uttarayan, Bihu, Pongal. Greetings to all!"],
      ["पौष संक्रांति की शुभकामनाएँ — पीठे-पुली की मिठास आपके घर तक पहुँचे।","Happy Poush Sankranti — may the sweetness of pithe-puli reach your home."],
    ]],
    ["funny", H('😄 मज़ेदार (फ़नी)', '😄 Funny', '😄 Funny', '😄 মজার'), [
      ["पतंग मेरी, डोर मेरी, पर काटी तूने तो दोस्ती ख़त्म! 😄","My kite, my string — cut it and our friendship is over! 😄"],
      ["तिल-गुड़ खा लिया, अब कम से कम आज तो मीठा बोलना! 😂","You have had your til-gud, now at least speak sweetly today! 😂"],
      ["छत पर इतना शोर कि पूरा मोहल्ला जाग जाए — \"वो काटा!\" 🪁","So much noise on the roof the whole street wakes up — \"Woh kaata!\" 🪁"],
      ["आज खिचड़ी के चार यार — दही, पापड़, घी और अचार! 😋","Khichdi's four friends today — curd, papad, ghee and pickle! 😋"],
    ]],
    ['short', SHORT, [['हैप्पी मकर संक्रांति! 🪁', 'Happy Makar Sankranti! 🪁'], ['तिल-गुड़ घ्या, गोड गोड बोला! 🍬', 'Til-gud ghya, god god bola! 🍬'], ['ऊँची उड़ान, ऊँचे सपने! ☀️', 'High kites, high dreams! ☀️']]],
  ],
  'republic-day': [
    ['desh', H('🇮🇳 देशभक्ति की शुभकामनाएँ', '🇮🇳 Patriotic wishes', '🇮🇳 Deshbhakti wishes', '🇮🇳 দেশপ্রেমের শুভেচ্ছা'), [
      ['गणतंत्र दिवस की हार्दिक शुभकामनाएँ! संविधान का सम्मान करें, देश को आगे बढ़ाएँ।', 'Happy Republic Day! Respect the Constitution and take the country forward.'],
      ['तिरंगा हमारी शान है — 26 जनवरी मुबारक!', 'The Tricolour is our pride — Happy 26 January!'],
      ['आज़ादी हमें मिली, संविधान ने उसे दिशा दी। जय हिंद!', 'We won freedom, and the Constitution gave it direction. Jai Hind!'],
      ['आइए, एक अच्छे नागरिक बनने का वादा करें। गणतंत्र दिवस मुबारक।', 'Let us promise to be good citizens. Happy Republic Day.'],
      ['वीर जवानों को सलाम, जिनकी वजह से हम सुरक्षित हैं। जय हिंद!', 'A salute to our brave soldiers who keep us safe. Jai Hind!'],
    ]],
    ['school', H('🏫 स्कूल/बच्चों के लिए', '🏫 For school and children', '🏫 School/bachchon ke liye', '🏫 স্কুল/শিশুদের জন্য'), [
      ['प्यारे बच्चो, पढ़-लिखकर देश का नाम रोशन करो। गणतंत्र दिवस की बधाई!', 'Dear children, study well and make the country proud. Happy Republic Day!'],
      ['संविधान हमें बराबरी और अधिकार देता है — और कर्तव्य भी याद दिलाता है।', 'The Constitution gives us equality and rights — and reminds us of our duties.'],
      ['आज झंडा फहराएँ और राष्ट्रगान पूरे सम्मान से गाएँ।', 'Hoist the flag today and sing the national anthem with full respect.'],
    ]],
    ['short', SHORT, [['जय हिंद! 🇮🇳', 'Jai Hind! 🇮🇳'], ['हैप्पी रिपब्लिक डे! 🇮🇳', 'Happy Republic Day! 🇮🇳'], ['मेरा भारत महान! 🇮🇳', 'Mera Bharat Mahan! 🇮🇳']]],
  ],
  'vasant-panchami': [
    ['bhakti', H('🙏 माँ सरस्वती का आशीर्वाद', '🙏 Saraswati blessings', '🙏 Maa Saraswati ka aashirvaad', '🙏 মা সরস্বতীর আশীর্বাদ'), [
      ['माँ सरस्वती आपको विद्या, बुद्धि और विवेक का वरदान दें। बसंत पंचमी की शुभकामनाएँ।', 'May Maa Saraswati bless you with knowledge, wisdom and good sense. Happy Vasant Panchami.'],
      ['पीले फूल, पीले कपड़े और मन में नई उमंग — बसंत पंचमी मुबारक!', 'Yellow flowers, yellow clothes and new joy in the heart — Happy Vasant Panchami!'],
      ['परीक्षा में सफलता मिले, माँ शारदे की कृपा रहे।', 'May you succeed in your exams, with Maa Sharde’s grace.'],
      ['बसंत की बहार आपके जीवन में भी ख़ुशियों के फूल खिलाए।', 'May spring bring flowers of joy into your life too.'],
    ]],
    ['short', SHORT, [['हैप्पी बसंत पंचमी! 🌼', 'Happy Vasant Panchami! 🌼'], ['जय माँ सरस्वती! 🙏', 'Jai Maa Saraswati! 🙏'], ['सरस्वती पूजा की शुभकामनाएँ! 📚', 'Happy Saraswati Puja! 📚']]],
  ],
};
