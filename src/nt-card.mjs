// "Nanhe Taare" card (design C, user 19 Dec 2026): one per kids/kahani page, below the main content.
// Own content, not an ad: one card, never in a popup, no wish/RTO pages. Each section has its own line, so the card is the
// next step for what the parent came for. Plan: my-plans/kids-app/GROWTH-PLAN-SUBSCRIBERS-2026-12-16.md C3.
// Text: user OK pending; Bangla needs a speaker's check.
const APP = 'https://nanhe-taare.nextgrade.in/?src=ng&utm_source=nextgrade&utm_medium=card&utm_campaign=';
const STAR = 'https://nanhe-taare.nextgrade.in/img/taara/taara-happy.svg';

// [title, line, button] per topic and language
const T = {
  hindi: {
    hi: ['अ आ को खेल बनाइए', 'नन्हे तारे ऐप में अक्षर छूते ही बोलते हैं, और छोटी किताबों में बच्चा वही अक्षर जोड़कर ख़ुद पढ़ता है। 2–7 साल, कोई ऐड नहीं।', 'ऐप में अ आ सीखें'],
    en: ['Make अ आ a game', 'In the Nanhe Taare app every letter speaks when touched, and little books use only the letters already learnt, so the child reads alone. Ages 2–7, no ads.', 'Learn अ आ in the app'],
    hinglish: ['अ आ ko khel banaiye', 'Nanhe Taare app mein akshar chhoote hi bolte hain, aur chhoti kitaabon mein bachcha wahi akshar jodkar khud padhta hai. 2–7 saal, koi ad nahi.', 'App mein अ आ seekhein'],
    bn: ['অ আ খেলায় শিখুক', 'নন্হে তারে অ্যাপে অক্ষর ছুঁলেই কথা বলে, আর ছোট বইয়ে শিশু শেখা অক্ষর জুড়ে নিজেই পড়ে। ২–৭ বছর, কোনো বিজ্ঞাপন নেই।', 'অ্যাপে অ আ শিখুন'],
  },
  ginti: {
    hi: ['गिनती को खेल बनाइए', 'नन्हे तारे ऐप में बच्चा गिनकर सही जवाब चुनता है, Taara शाबाशी देती है और हर सही जवाब पर तारा मिलता है। 2–7 साल, कोई ऐड नहीं।', 'ऐप में गिनती खेलें'],
    en: ['Make counting a game', 'In the Nanhe Taare app the child counts and picks the answer, Taara cheers, and every right answer earns a star. Ages 2–7, no ads.', 'Play counting in the app'],
    hinglish: ['Ginti ko khel banaiye', 'Nanhe Taare app mein bachcha ginkar sahi jawaab chunta hai, Taara shaabaashi deti hai aur har sahi jawaab par taara milta hai. 2–7 saal, koi ad nahi.', 'App mein ginti khelein'],
    bn: ['গোনাকে খেলা বানান', 'নন্হে তারে অ্যাপে শিশু গুনে ঠিক উত্তর বাছে, Taara বাহবা দেয় আর প্রতিটি ঠিক উত্তরে একটা তারা মেলে। ২–৭ বছর, কোনো বিজ্ঞাপন নেই।', 'অ্যাপে গোনার খেলা'],
  },
  abc: {
    hi: ['ABC को खेल बनाइए', 'नन्हे तारे ऐप में हर अक्षर अपनी आवाज़ और तस्वीर के साथ आता है, फिर "सुनो और चुनो" खेल में बच्चा ख़ुद पहचानता है। 2–7 साल, कोई ऐड नहीं।', 'ऐप में ABC खेलें'],
    en: ['Make ABC a game', 'In the Nanhe Taare app each letter comes with its sound and picture, then a "listen and pick" game lets the child find it alone. Ages 2–7, no ads.', 'Play ABC in the app'],
    hinglish: ['ABC ko khel banaiye', 'Nanhe Taare app mein har akshar apni awaaz aur tasveer ke saath aata hai, phir "suno aur chuno" khel mein bachcha khud pehchaanta hai. 2–7 saal, koi ad nahi.', 'App mein ABC khelein'],
    bn: ['ABC খেলায় শিখুক', 'নন্হে তারে অ্যাপে প্রতিটি অক্ষর তার আওয়াজ আর ছবি নিয়ে আসে, তারপর "শোনো আর বাছো" খেলায় শিশু নিজেই চেনে। ২–৭ বছর, কোনো বিজ্ঞাপন নেই।', 'অ্যাপে ABC খেলা'],
  },
  bangla: {
    hi: ['অ আ को खेल बनाइए', 'नन्हे तारे ऐप में बांग्ला अक्षर तस्वीर और आवाज़ के साथ हैं, और खेल में बच्चा उन्हें ख़ुद पहचानता है। 2–7 साल, कोई ऐड नहीं।', 'ऐप में বাংলা सीखें'],
    en: ['Make অ আ a game', 'The Nanhe Taare app has every Bangla letter with a picture and a voice, and games where the child finds them alone. Ages 2–7, no ads.', 'Learn Bangla in the app'],
    hinglish: ['অ আ ko khel banaiye', 'Nanhe Taare app mein Bangla akshar tasveer aur awaaz ke saath hain, aur khel mein bachcha unhein khud pehchaanta hai. 2–7 saal, koi ad nahi.', 'App mein Bangla seekhein'],
    bn: ['অ আ খেলায় শিখুক', 'নন্হে তারে অ্যাপে প্রতিটি বাংলা অক্ষর ছবি আর আওয়াজসহ, আর খেলায় শিশু নিজেই চিনে নেয়। ২–৭ বছর, কোনো বিজ্ঞাপন নেই।', 'অ্যাপে বাংলা শিখুন'],
  },
  words: {
    hi: ['तस्वीरों से नए शब्द', 'नन्हे तारे ऐप में हर चीज़ की अपनी बनी तस्वीर है, नाम आवाज़ में सुनाई देता है, फिर खेल में बच्चा उसे ख़ुद ढूँढता है। 2–7 साल, कोई ऐड नहीं।', 'ऐप में खेलकर सीखें'],
    en: ['New words with pictures', 'In the Nanhe Taare app every thing has its own drawing and a spoken name, then a game lets the child find it alone. Ages 2–7, no ads.', 'Play in the app'],
    hinglish: ['Tasveeron se naye shabd', 'Nanhe Taare app mein har cheez ki apni bani tasveer hai, naam awaaz mein sunai deta hai, phir khel mein bachcha use khud dhoondhta hai. 2–7 saal, koi ad nahi.', 'App mein khelkar seekhein'],
    bn: ['ছবিতে নতুন শব্দ', 'নন্হে তারে অ্যাপে প্রতিটি জিনিসের নিজের আঁকা ছবি, নাম শোনা যায়, তারপর খেলায় শিশু নিজেই খুঁজে নেয়। ২–৭ বছর, কোনো বিজ্ঞাপন নেই।', 'অ্যাপে খেলে শিখুন'],
  },
  kahani: {
    hi: ['रात की कहानी, Taara के साथ', 'नन्हे तारे ऐप में सोने से पहले की शांत कहानियाँ हैं, आवाज़ के साथ, ताकि बच्चा सुनते-सुनते सो जाए। 2–7 साल, कोई ऐड नहीं।', 'ऐप में कहानी सुनें'],
    en: ['Bedtime stories with Taara', 'The Nanhe Taare app has calm bedtime stories, read aloud, so the child can drift off while listening. Ages 2–7, no ads.', 'Hear a story in the app'],
    hinglish: ['Raat ki kahani, Taara ke saath', 'Nanhe Taare app mein sone se pehle ki shaant kahaniyan hain, awaaz ke saath, taaki bachcha sunte-sunte so jaaye. 2–7 saal, koi ad nahi.', 'App mein kahani sunein'],
    bn: ['রাতের গল্প, Taara-র সঙ্গে', 'নন্হে তারে অ্যাপে ঘুমের আগে শান্ত গল্প আছে, আওয়াজসহ, যাতে শিশু শুনতে শুনতে ঘুমিয়ে পড়ে। ২–৭ বছর, কোনো বিজ্ঞাপন নেই।', 'অ্যাপে গল্প শুনুন'],
  },
  any: {
    hi: ['खेल-खेल में सीखना', 'नन्हे तारे ऐप में अ आ, ABC, गिनती, गाने और कहानियाँ हैं, सब आवाज़ के साथ, ताकि छोटा बच्चा भी ख़ुद चला सके। 2–7 साल, कोई ऐड नहीं।', 'नन्हे तारे खोलें'],
    en: ['Learning through play', 'The Nanhe Taare app has Hindi letters, ABC, counting, songs and stories, all with a voice, so even a small child can use it alone. Ages 2–7, no ads.', 'Open Nanhe Taare'],
    hinglish: ['Khel-khel mein seekhna', 'Nanhe Taare app mein अ आ, ABC, ginti, gaane aur kahaniyan hain, sab awaaz ke saath, taaki chhota bachcha bhi khud chala sake. 2–7 saal, koi ad nahi.', 'Nanhe Taare kholein'],
    bn: ['খেলতে খেলতে শেখা', 'নন্হে তারে অ্যাপে অ আ, ABC, গোনা, গান আর গল্প, সবই আওয়াজসহ, যাতে ছোট শিশুও নিজে চালাতে পারে। ২–৭ বছর, কোনো বিজ্ঞাপন নেই।', 'নন্হে তারে খুলুন'],
  },
};
// kids section slug → topic
const TOPIC = {
  'hindi-varnamala': 'hindi', barakhadi: 'hindi', matra: 'hindi', ginti: 'ginti', pahade: 'ginti', abc: 'abc', 'bangla-bornomala': 'bangla',
  animals: 'words', birds: 'words', fruits: 'words', vegetables: 'words', flowers: 'words', vehicles: 'words', colours: 'words', shapes: 'words', 'body-parts': 'words',
};
const ARIA = { hi: 'नन्हे तारे: NextGrade का बच्चों का ऐप', en: 'Nanhe Taare: the NextGrade kids app', hinglish: 'Nanhe Taare: NextGrade ka bachchon ka app', bn: 'নন্হে তারে: NextGrade-এর শিশুদের অ্যাপ' };

// section: a kids set slug, or 'kahani'
export const ntCard = (section, lang, esc) => {
  const k = Object.keys(TOPIC).find((t) => section === t || section.startsWith(t + '-')); // sub-pages: 'pahade-2', 'matra-aa'
  const topic = section === 'kahani' ? 'kahani' : (k && TOPIC[k]) || 'any';
  const [h, p, b] = T[topic][lang] || T[topic].en;
  return `<aside class="ntc" aria-label="${esc(ARIA[lang] || ARIA.en)}"><b class="ntc-h">${esc(h)}</b><p>${esc(p)}</p><img src="${STAR}" alt="" width="84" height="84" loading="lazy"><a href="${esc(APP + encodeURIComponent(section))}" target="_blank" rel="noopener">${esc(b)} →</a></aside>`;
};
