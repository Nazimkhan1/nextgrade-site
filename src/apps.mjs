/**
 * Small apps under nextgrade.in. Each gets a card on /apps/ and the home page.
 * Add a new subdomain app here: { slug, name, url, emoji, tag, desc }.
 */
const apps = [
  {
    slug: 'hisab',
    name: 'Hisab Kitab',
    url: 'https://hisab.nextgrade.in/',
    emoji: '📒',
    tag: 'Free app',
    desc: 'रोज़ का खर्च, आमदनी और उधार-लेन-देन लिखें। डेटा आपके फ़ोन या आपकी अपनी Google Drive में रहता है। Install होता है, ऑफ़लाइन चलता है।',
    descEn: 'Daily expenses, income and lend/borrow records. Data stays on your phone or your own Google Drive. Installs and works offline.',
  },
  {
    slug: 'wish-card',
    name: 'Wish Card Maker',
    // user 22 Dec 2026: this tile opens the Wish Drop app (wishes.nextgrade.in); the /wish-card/ page stays and is linked from the wishes pages
    url: 'https://wishes.nextgrade.in/?from=nextgrade',
    emoji: '💌',
    tag: 'Free app',
    desc: 'जन्मदिन, प्यार, सॉरी या त्योहार: नाम और फ़ोटो डालें, बोलता-चलता सरप्राइज़ कार्ड बनाएं जो ठीक रात 12 बजे खुले, और WhatsApp पर भेजें।',
    descEn: 'Birthday, love, sorry or festival: add a name and photo, make a moving surprise card that opens right at midnight, and send it on WhatsApp.',
  },
  {
    slug: 'nanhe-taare',
    name: 'Nanhe Taare — नन्हे तारे',
    url: 'https://nanhe-taare.nextgrade.in/',
    emoji: '⭐',
    tag: 'Kids app',
    desc: '2 से 7 साल के बच्चों के लिए: हिंदी अ आ, ABC, 123, रंग, जानवर, कहानियाँ, गाने और छोटे खेल — हर बटन बोलता है। विज्ञापन नहीं, Install होता है, ऑफ़लाइन चलता है।',
    descEn: 'For children aged 2 to 7: Hindi अ आ, ABC, 123, colours, animals, stories, songs and small games — every button speaks. No ads, installs and works offline.',
  },
  {
    slug: 'desi-games',
    name: 'Desi Games — देसी गेम्स',
    url: 'https://desi-games.nextgrade.in/',
    emoji: '🎲',
    tag: 'Free app',
    desc: 'बचपन के 22 देसी खेल एक ऐप में — लूडो, कैरम, साँप-सीढ़ी, अंताक्षरी, कबड्डी, गिल्ली-डंडा, लट्टू, अष्टा-चम्मा… दोस्तों के साथ एक फ़ोन पर या कंप्यूटर से। बिना login, ऑफ़लाइन भी।',
    descEn: '22 desi childhood games in one app — Ludo, Carrom, Snakes & Ladders, Antakshari, Kabaddi, Gilli-Danda, Lattu, Ashta-Chamma… play with friends on one phone or against the computer. No login, works offline.',
  },
];

export { apps };
