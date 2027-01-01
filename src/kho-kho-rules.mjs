// Kho-kho rules guide (/khel/kho-kho-rules/), 1 Jan 2027, plan traffic/PLAN-PAGES-2027-01.md (sports pages, after cricket and kabaddi).
// Facts: MY-PLANS/traffic/FACTS-KHOKHO-FOOTBALL-RULES.md (checked 1 Jan 2027). Own words and own SVG.
// Numbers that differ between rulebooks (follow-on margin, intervals, dream-run timing) are described as varying, not fixed.

export const KHOKHO_CHECKED = '2027-01-01';

// Field, top view, 20 px = 1 m: 27 m (x) by 16 m (y). Free zones 1.5 m at both ends, posts on the post lines,
// central lane post to post, 8 cross lanes drawn evenly (spacing not labelled).
const FIELD_SVG = (t) => {
  const xs = Array.from({ length: 8 }, (_, i) => 60 + (480 * (i + 1)) / 9);
  const lanes = xs.map((x) => `<rect x="${(x - 3.5).toFixed(1)}" y="60" width="7" height="320" fill="#fff" opacity=".85"/>`).join('');
  const chasers = xs.map((x, i) => `<circle cx="${x.toFixed(1)}" cy="220" r="8" fill="#c0392b"/><path d="M${x.toFixed(1)} ${i % 2 ? 232 : 208} l-5 ${i % 2 ? -6 : 6} h10z" fill="#2b2b2b"/>`).join('');
  return `<svg viewBox="0 0 600 440" role="img" aria-label="${t.alt}" style="width:100%;max-width:560px;height:auto;display:block;margin:12px auto;background:#eef3f8;border-radius:12px">
<rect x="30" y="60" width="540" height="320" fill="#d9b77c" stroke="#8a6420" stroke-width="2"/>
<rect x="30" y="60" width="30" height="320" fill="#c9a062"/><rect x="540" y="60" width="30" height="320" fill="#c9a062"/>
${lanes}
<rect x="60" y="217" width="480" height="6" fill="#fff"/>
<circle cx="60" cy="220" r="6" fill="#5a3a12"/><circle cx="540" cy="220" r="6" fill="#5a3a12"/>
${chasers}
<g font-family="Inter, 'Noto Sans Devanagari', sans-serif" font-size="14" fill="#2b2b2b">
<text x="300" y="40" text-anchor="middle">${t.size}</text>
<text x="300" y="205" text-anchor="middle" dy="-22">${t.lane}</text>
<text x="45" y="400" text-anchor="middle">${t.free}</text>
<text x="555" y="400" text-anchor="middle">${t.free}</text>
<text x="60" y="255" text-anchor="middle">${t.post}</text>
<text x="300" y="420" text-anchor="middle">${t.cross}</text>
</g>
</svg>`;
};

const T = {
  en: {
    title: 'Kho Kho Rules Explained: Field, Kho, Chaser, Fouls | NextGrade',
    desc: 'Kho-kho rules in plain English: 12 players, 9 on field, field size, central lane, cross lanes, posts, how to give a kho, fouls, points and the World Cup fast format.',
    h1: '🏃 Kho-kho rules explained simply',
    lead: 'A clear guide for PE students, school teams and new fans: how the field is marked, how chasers and defenders play, what a kho is, when a player is out, and how the new fast format used at the 2025 World Cup is different. Checked on 1 January 2027.',
    crumbs: ['Home', 'Game rules'],
    hub: 'Field, kho, chaser and defender rules, fast format',
    svg: { alt: 'Top view of a kho-kho field with central lane, eight cross lanes, two posts, free zones and eight sitting chasers facing opposite sides', size: '27 m × 16 m (men, women and juniors)', lane: 'Central lane (30 cm)', free: 'Free zone', post: 'Post', cross: '8 cross lanes, 35 cm wide; chasers sit facing opposite sides' },
    quickH: 'Quick answers',
    quick: [
      ['Players', '12 per team; 9 take the field, 3 are substitutes (traditional format).'],
      ['Field (seniors)', '27 m × 16 m, with a 1.5 m free zone at each end.'],
      ['Central lane', '24 m long and 30 cm wide, from post to post.'],
      ['Posts', '120–125 cm high, 9–10 cm across.'],
      ['Turn', '9 minutes in the traditional format; 7 minutes in the 2025 World Cup fast format.'],
      ['Points', 'The chasing side gets 1 point for every defender put out.'],
    ],
    secs: [
      ['What kho-kho is and who runs it', [
        'Kho-kho is a chasing game from India. One team chases and the other runs, and the chasers work as a relay: only one chaser is active at a time, and the chase passes from player to player with a touch on the back and a loud call of "kho". It needs no ball and almost no equipment, which is why it is played in nearly every school in the country.',
        'In India the game is run by the Kho Kho Federation of India (KKFI), which holds the national championships and sets the rules used in school, university and state events. The International Kho Kho Federation organises the game between countries. In January 2025 the first Kho Kho World Cup was held at the Indira Gandhi Arena in New Delhi, with 20 men\'s and 19 women\'s teams; India won both titles, beating Nepal 54–36 in the men\'s final and 78–40 in the women\'s final. There is also a professional league, Ultimate Kho Kho, which uses its own shorter format.',
      ]],
      ['The team', [
        'In the traditional format each team names 12 players, and 9 of them take the field; the other 3 are substitutes. When a team chases, 8 of its players sit in the squares on the central lane and the ninth, the active chaser, stands ready at one post. When a team defends, its players enter the field in small groups called batches, usually three at a time.',
        'The fast format used at the 2025 World Cup is seven-a-side. Tournament rules decide how many substitutes may be used, so a school team should read the rules of its own meet before the first match.',
      ]],
      ['The field and its markings', [
        'A senior field is a rectangle 27 m long and 16 m wide. At each end there is a free zone, 1.5 m deep and 16 m wide. A wooden post stands on each post line, in the middle of the width; it is 120 to 125 cm high and 9 to 10 cm thick, smooth, with no sharp edges.',
        'The central lane joins the two posts. It is 24 m long and 30 cm wide for men, women and juniors (20 m for sub-juniors), and it splits the field into two halves. Eight cross lanes, each 16 m long, cross it at right angles; they are 35 cm wide for seniors and juniors and 30 cm for sub-juniors. Where a cross lane meets the central lane it forms a small square, and that is where a chaser sits. Sub-junior fields are smaller overall, with a 14 m width in the free zone.',
        'A simple school field can be marked with lime on any flat, soft ground. The surface matters more than the lines: kho-kho means sudden turns and dives, so a dry, even ground without stones is the first safety rule.',
      ]],
      ['How a match is played', [
        'A match has two innings. In each innings every team chases once and defends once, so a full match has four turns. In the traditional format a turn lasts 9 minutes. There is a short break between turns and a longer one between innings; the exact length depends on the rulebook of the event.',
        'The side with more points at the end of both innings wins. Most rulebooks also allow a follow-on: if one side leads by a large margin after the first innings, it may ask the other side to chase again. The margin is not the same in every rulebook, so the referee or the tournament rules decide it.',
      ]],
      ['The chasers and the kho', [
        'The eight sitting chasers sit in the squares in a line, facing opposite sides in turn: if the first faces left, the next faces right, and so on. This way the chasers together cover both halves of the field. The ninth chaser, the active chaser, is the only one who can put out a defender.',
        'To pass the chase, the active chaser touches a sitting chaser on the back with the hand and calls "kho" loudly and clearly. Both must happen. The sitting chaser may not get up before receiving the kho; getting up early is a foul. After giving the kho, the old active chaser sits down in the square that was just left empty. A good team passes the kho within a second, so the defender never gets time to rest.',
      ]],
      ['Direction and other chaser rules', [
        'Once the active chaser starts moving towards one post, the chaser must keep going that way; turning back is a foul. The active chaser may not cross the central lane from one half to the other except by going round a post. At the post the chaser may turn and come back along the other side of the lane.',
        'If an active chaser breaks a rule, the umpire calls a foul. The chaser must then go the way the umpire shows, which helps the defender escape, and a defender touched during a foul is not out. Fouls cost time, and in a turn of only a few minutes time is everything.',
      ]],
      ['The defenders and when they are out', [
        'The defenders try to stay in the field without being touched for as long as they can. They enter in batches, and when the last player of a batch is out the next batch must be ready to come in at once. A defender who enters late can be declared out.',
        'A defender is out when the active chaser touches them with the hand without breaking any rule, when they go outside the boundary of the field, or when they enter late. Defenders may run anywhere in the field, cross the central lane freely and use the gaps between sitting chasers, but the sitting chasers are not obstacles to push or hold.',
      ]],
      ['Scoring and the result', [
        'Every defender put out gives one point to the chasing side. If all the defenders are put out before the turn ends, the first batch comes back in and the chase goes on until time runs out, so a strong chasing team can score well above nine points in one turn. After both innings the points are added up and the higher total wins.',
      ]],
      ['The fast format and the 2025 World Cup', [
        'The World Cup in New Delhi used a newer, faster version of the game. It is seven-a-side and each turn lasts 7 minutes. Two ideas make it different. The Wazir is one attacker who is free from most chaser rules, such as keeping one direction: the Wazir may run either way, but still may not cross the central lane. The dream run rewards defenders: in reports from the World Cup, a batch that survived three minutes earned a point, and then one more point for every further 30 seconds.',
        'Special touches also score extra in this format, such as the pole dive, in which the attacker holds the post with one hand and stretches to touch a defender, and the sky dive, a full-length dive to touch a runner. The Ultimate Kho Kho league has its own timings and point values, which it publishes before each season, so always check which format a match is using.',
      ]],
      ['Skills that win matches', [
        'For chasers, the most important skill is a quick, clean kho: a firm touch, a loud call and an immediate start. Chasers also practise the pole turn, using the post to swing round and cut off a defender, and the dive, which needs soft ground and good technique to be safe.',
        'For defenders, the basic skill is running in a curve close to the sitting chasers instead of running far away, so that the active chaser has to keep passing the kho. Good defenders watch which way each sitting chaser faces and stay on the side where the next chaser cannot start. Fitness matters for both sides: short sprints, sudden stops and changes of direction are what the game is made of.',
      ]],
      ['Mistakes school teams often make', [
        'Sitting chasers getting up before the kho, calling "kho" too softly, and active chasers turning back in the middle of the field are the commonest fouls in school matches. Defenders often forget to come in on time after their batch is out, or step out of the boundary while escaping. Practising with a referee who calls every foul is the quickest way to learn the rules properly.',
      ]],
    ],
    quizH: 'Foul or fair? Test yourself',
    quiz: [
      ['A sitting chaser stands up just before the active chaser says "kho". Fair?', 'Foul. The sitting chaser may get up only after the touch on the back and the call of "kho".'],
      ['The active chaser runs towards one post, then turns back halfway. Fair?', 'Foul. Once a direction is taken, the chaser must go on to the post before turning.'],
      ['The active chaser jumps across the central lane in the middle of the field. Fair?', 'Foul. The central lane can be crossed only by going round a post (even the Wazir may not cross it in the fast format).'],
      ['A defender runs between two sitting chasers and crosses the central lane. Fair?', 'Fair. Defenders may move anywhere inside the field.'],
      ['A defender steps outside the side line while dodging. What happens?', 'The defender is out, and the chasing side gets a point.'],
      ['The chaser touches a defender while committing a foul. Is the defender out?', 'No. A touch made during a foul does not count.'],
    ],
    faqH: 'Frequently asked questions',
    faq: [
      ['How many players are there in a kho-kho team?', 'Twelve in the traditional format, with 9 on the field and 3 substitutes. The fast format used at the 2025 World Cup is seven-a-side.'],
      ['What is the size of a kho-kho ground?', '27 m × 16 m for men, women and juniors, including a 1.5 m free zone at each end. The central lane is 24 m long and 30 cm wide.'],
      ['What is a kho?', 'It is how the chase is passed: the active chaser touches a sitting chaser on the back and calls "kho" loudly. Only then may the sitting chaser get up and chase.'],
      ['How long is a kho-kho match?', 'Two innings of two turns each. A turn is 9 minutes in the traditional format and 7 minutes in the fast format, with short breaks between turns.'],
      ['What is a dream run in kho-kho?', 'In the fast format, defenders who stay in the field for a set time without being touched score points for their side. At the 2025 World Cup this was reported as three minutes, then a point for every 30 seconds more.'],
      ['Who won the first Kho Kho World Cup?', 'India won both the men\'s and the women\'s titles in January 2025 in New Delhi, beating Nepal in both finals.'],
    ],
    srcH: 'Sources (checked 1 January 2027)',
    src: 'Kho Kho Federation of India and school-curriculum rule summaries (field, lanes, posts, team, turns); 2025 Kho Kho World Cup rule explainers and match reports (seven-a-side, 7-minute turns, Wazir, dream run, final scores). Rules differ between the traditional format, the fast format and Ultimate Kho Kho; follow the rulebook of your own event.',
    more: 'More game rules',
  },
  hi: {
    title: 'खो-खो के नियम: मैदान, खो, चेज़र, डिफ़ेंडर और फ़ाउल | NextGrade',
    desc: 'खो-खो के नियम आसान हिंदी में: 12 खिलाड़ी, मैदान पर 9, मैदान का नाप, सेंट्रल लेन, क्रॉस लेन, पोल, खो कैसे दें, फ़ाउल, पॉइंट और वर्ल्ड कप का फ़ास्ट फ़ॉर्मैट।',
    h1: '🏃 खो-खो के नियम आसान भाषा में',
    lead: 'शारीरिक शिक्षा के छात्रों, स्कूल टीमों और नए फ़ैन के लिए साफ़ गाइड: मैदान कैसे बनता है, चेज़र और डिफ़ेंडर कैसे खेलते हैं, खो क्या है, खिलाड़ी कब आउट होता है, और 2025 वर्ल्ड कप का नया फ़ास्ट फ़ॉर्मैट कैसे अलग है। 1 जनवरी 2027 को जाँचा गया।',
    crumbs: ['होम', 'खेलों के नियम'],
    hub: 'मैदान, खो, चेज़र और डिफ़ेंडर के नियम, फ़ास्ट फ़ॉर्मैट',
    svg: { alt: 'ऊपर से देखा गया खो-खो का मैदान: सेंट्रल लेन, आठ क्रॉस लेन, दो पोल, फ़्री ज़ोन और उलटी दिशाओं में मुँह करके बैठे आठ चेज़र', size: '27 मी. × 16 मी. (पुरुष, महिला और जूनियर)', lane: 'सेंट्रल लेन (30 सेमी)', free: 'फ़्री ज़ोन', post: 'पोल', cross: '8 क्रॉस लेन, 35 सेमी चौड़ी; चेज़र बारी-बारी उलटी दिशा में बैठते हैं' },
    quickH: 'झटपट जवाब',
    quick: [
      ['खिलाड़ी', 'हर टीम में 12; मैदान पर 9, बाक़ी 3 सब्स्टीट्यूट (पारंपरिक फ़ॉर्मैट)।'],
      ['मैदान (सीनियर)', '27 मी. × 16 मी., दोनों सिरों पर 1.5 मी. का फ़्री ज़ोन।'],
      ['सेंट्रल लेन', 'पोल से पोल तक 24 मी. लंबी और 30 सेमी चौड़ी।'],
      ['पोल', '120–125 सेमी ऊँचे, 9–10 सेमी मोटे।'],
      ['टर्न', 'पारंपरिक फ़ॉर्मैट में 9 मिनट; 2025 वर्ल्ड कप के फ़ास्ट फ़ॉर्मैट में 7 मिनट।'],
      ['पॉइंट', 'हर आउट हुए डिफ़ेंडर पर चेज़ करने वाली टीम को 1 पॉइंट।'],
    ],
    secs: [
      ['खो-खो क्या है और इसे कौन चलाता है', [
        'खो-खो भारत का पकड़ने वाला खेल है। एक टीम पीछा करती है और दूसरी भागती है। पीछा करने वाले रिले की तरह खेलते हैं: एक समय पर सिर्फ़ एक चेज़र सक्रिय होता है, और पीठ पर हाथ लगाकर ज़ोर से "खो" बोलने पर पीछा अगले खिलाड़ी के पास चला जाता है। इसमें न गेंद चाहिए, न ज़्यादा सामान, इसलिए यह देश के लगभग हर स्कूल में खेला जाता है।',
        'भारत में यह खेल खो-खो फ़ेडरेशन ऑफ़ इंडिया (KKFI) चलाता है। वही राष्ट्रीय चैंपियनशिप करवाता है और स्कूल, यूनिवर्सिटी और राज्य स्तर पर चलने वाले नियम तय करता है। देशों के बीच मुक़ाबले इंटरनेशनल खो-खो फ़ेडरेशन करवाता है। जनवरी 2025 में पहला खो-खो वर्ल्ड कप नई दिल्ली के इंदिरा गांधी एरिना में हुआ, जिसमें 20 पुरुष और 19 महिला टीमें आईं। भारत ने दोनों ख़िताब जीते: पुरुष फ़ाइनल में नेपाल को 54–36 से और महिला फ़ाइनल में 78–40 से हराया। अल्टीमेट खो-खो नाम की एक प्रोफ़ेशनल लीग भी है, जो अपना छोटा फ़ॉर्मैट खेलती है।',
      ]],
      ['टीम', [
        'पारंपरिक फ़ॉर्मैट में हर टीम 12 खिलाड़ियों के नाम देती है, जिनमें से 9 मैदान पर उतरते हैं और 3 सब्स्टीट्यूट रहते हैं। जब टीम चेज़ करती है, तो उसके 8 खिलाड़ी सेंट्रल लेन के चौकोर खानों में बैठते हैं और नौवाँ, यानी सक्रिय चेज़र, एक पोल के पास तैयार खड़ा होता है। जब टीम डिफ़ेंड करती है, तो उसके खिलाड़ी छोटे-छोटे समूहों में मैदान में आते हैं, जिन्हें बैच कहते हैं; आम तौर पर एक बैच में तीन खिलाड़ी।',
        '2025 वर्ल्ड कप में इस्तेमाल हुआ फ़ास्ट फ़ॉर्मैट 7 खिलाड़ियों का है। कितने सब्स्टीट्यूट इस्तेमाल हो सकते हैं, यह टूर्नामेंट के नियम तय करते हैं, इसलिए स्कूल टीम को पहले मैच से पहले अपनी प्रतियोगिता के नियम पढ़ लेने चाहिए।',
      ]],
      ['मैदान और उसकी लाइनें', [
        'सीनियर मैदान 27 मी. लंबा और 16 मी. चौड़ा आयत होता है। दोनों सिरों पर 1.5 मी. गहरा और 16 मी. चौड़ा फ़्री ज़ोन होता है। हर पोस्ट लाइन पर, चौड़ाई के ठीक बीच में, लकड़ी का एक पोल गड़ा होता है; यह 120 से 125 सेमी ऊँचा और 9 से 10 सेमी मोटा, चिकना और बिना धार वाला होता है।',
        'सेंट्रल लेन दोनों पोलों को जोड़ती है। पुरुष, महिला और जूनियर के लिए यह 24 मी. लंबी और 30 सेमी चौड़ी होती है (सब-जूनियर के लिए 20 मी.), और मैदान को दो हिस्सों में बाँटती है। आठ क्रॉस लेन, हर एक 16 मी. लंबी, इसे समकोण पर काटती हैं; सीनियर और जूनियर के लिए ये 35 सेमी और सब-जूनियर के लिए 30 सेमी चौड़ी होती हैं। जहाँ क्रॉस लेन सेंट्रल लेन से मिलती है, वहाँ एक छोटा चौकोर खाना बनता है, और उसी में चेज़र बैठता है। सब-जूनियर का मैदान कुल मिलाकर छोटा होता है; उसके फ़्री ज़ोन की चौड़ाई 14 मी. होती है।',
        'स्कूल में किसी भी समतल, नरम ज़मीन पर चूने से मैदान बनाया जा सकता है। लाइनों से ज़्यादा ज़रूरी ज़मीन है: खो-खो में अचानक मुड़ना और डाइव लगाना होता है, इसलिए सूखी, बराबर और बिना पत्थर वाली ज़मीन सुरक्षा का पहला नियम है।',
      ]],
      ['मैच कैसे खेला जाता है', [
        'एक मैच में दो इनिंग होती हैं। हर इनिंग में हर टीम एक बार चेज़ करती है और एक बार डिफ़ेंड करती है, यानी पूरे मैच में चार टर्न होते हैं। पारंपरिक फ़ॉर्मैट में एक टर्न 9 मिनट का होता है। टर्न के बीच छोटा ब्रेक और इनिंग के बीच थोड़ा लंबा ब्रेक होता है; इनकी सही अवधि प्रतियोगिता की नियम-पुस्तिका तय करती है।',
        'दोनों इनिंग के बाद जिसके पॉइंट ज़्यादा, वह जीतता है। ज़्यादातर नियम-पुस्तिकाओं में फ़ॉलो-ऑन भी होता है: पहली इनिंग के बाद कोई टीम बड़े अंतर से आगे हो, तो वह दूसरी टीम से दोबारा चेज़ करवा सकती है। यह अंतर हर नियम-पुस्तिका में एक जैसा नहीं है, इसलिए इसे रेफ़री या टूर्नामेंट के नियम तय करते हैं।',
      ]],
      ['चेज़र और खो', [
        'आठ बैठे हुए चेज़र एक लाइन में खानों में बैठते हैं और बारी-बारी उलटी दिशा में मुँह करते हैं: पहला बाईं ओर देखे, तो अगला दाईं ओर, और इसी तरह आगे। इससे मिलकर वे मैदान के दोनों हिस्सों पर नज़र रखते हैं। नौवाँ, यानी सक्रिय चेज़र, अकेला खिलाड़ी है जो किसी डिफ़ेंडर को आउट कर सकता है।',
        'पीछा आगे देने के लिए सक्रिय चेज़र बैठे हुए चेज़र की पीठ पर हाथ लगाता है और ज़ोर से, साफ़ "खो" बोलता है। दोनों बातें ज़रूरी हैं। बैठा चेज़र खो मिलने से पहले नहीं उठ सकता; पहले उठना फ़ाउल है। खो देने के बाद पुराना सक्रिय चेज़र उसी खाने में बैठ जाता है जो अभी ख़ाली हुआ। अच्छी टीम एक सेकंड के अंदर खो दे देती है, ताकि डिफ़ेंडर को साँस लेने का समय न मिले।',
      ]],
      ['दिशा और चेज़र के बाक़ी नियम', [
        'सक्रिय चेज़र जब एक पोल की ओर चल पड़ता है, तो उसे उसी दिशा में जाते रहना होता है; बीच में पलटना फ़ाउल है। सक्रिय चेज़र सेंट्रल लेन को एक हिस्से से दूसरे हिस्से में पार नहीं कर सकता, सिर्फ़ पोल के चारों ओर घूमकर ही दूसरी तरफ़ जा सकता है। पोल पर पहुँचकर वह मुड़ सकता है और लेन की दूसरी तरफ़ से वापस आ सकता है।',
        'सक्रिय चेज़र कोई नियम तोड़े, तो अंपायर फ़ाउल बोलता है। तब चेज़र को उस दिशा में जाना पड़ता है जो अंपायर बताए, जिससे डिफ़ेंडर को बचने का मौक़ा मिलता है, और फ़ाउल के दौरान छुआ गया डिफ़ेंडर आउट नहीं होता। फ़ाउल से समय बर्बाद होता है, और कुछ मिनट के टर्न में समय ही सब कुछ है।',
      ]],
      ['डिफ़ेंडर और वे कब आउट होते हैं', [
        'डिफ़ेंडर की कोशिश होती है कि बिना छुए जितनी देर हो सके मैदान में टिके रहें। वे बैच में आते हैं, और जब एक बैच का आख़िरी खिलाड़ी आउट हो, तो अगले बैच को तुरंत अंदर आने के लिए तैयार रहना चाहिए। देर से आने वाले डिफ़ेंडर को आउट दिया जा सकता है।',
        'डिफ़ेंडर आउट होता है जब सक्रिय चेज़र बिना कोई नियम तोड़े उसे हाथ से छू ले, जब वह मैदान की सीमा से बाहर चला जाए, या जब वह देर से अंदर आए। डिफ़ेंडर मैदान में कहीं भी दौड़ सकते हैं, सेंट्रल लेन को आराम से पार कर सकते हैं और बैठे चेज़रों के बीच की जगह से निकल सकते हैं, पर बैठे चेज़रों को धक्का देना या पकड़ना मना है।',
      ]],
      ['पॉइंट और नतीजा', [
        'हर आउट हुए डिफ़ेंडर पर चेज़ करने वाली टीम को एक पॉइंट मिलता है। अगर टर्न ख़त्म होने से पहले सारे डिफ़ेंडर आउट हो जाएँ, तो पहला बैच फिर से अंदर आता है और समय ख़त्म होने तक पीछा चलता रहता है; इसलिए मज़बूत चेज़िंग टीम एक टर्न में नौ से कहीं ज़्यादा पॉइंट बना सकती है। दोनों इनिंग के बाद पॉइंट जोड़े जाते हैं और ज़्यादा पॉइंट वाली टीम जीतती है।',
      ]],
      ['फ़ास्ट फ़ॉर्मैट और 2025 वर्ल्ड कप', [
        'नई दिल्ली के वर्ल्ड कप में खेल का नया, तेज़ रूप खेला गया। इसमें हर टीम के 7 खिलाड़ी होते हैं और हर टर्न 7 मिनट का होता है। दो बातें इसे अलग बनाती हैं। वज़ीर एक ऐसा अटैकर है जिस पर दिशा जैसे ज़्यादातर चेज़र नियम लागू नहीं होते; वह किसी भी ओर दौड़ सकता है, बस सेंट्रल लेन वह भी पार नहीं कर सकता। ड्रीम रन डिफ़ेंडरों को इनाम देता है: वर्ल्ड कप की रिपोर्टों के अनुसार जो बैच तीन मिनट टिका, उसे एक पॉइंट मिला, और उसके बाद हर 30 सेकंड पर एक और पॉइंट।',
        'इस फ़ॉर्मैट में ख़ास तरह से छूने पर भी ज़्यादा पॉइंट मिलते हैं, जैसे पोल डाइव, जिसमें अटैकर एक हाथ से पोल पकड़कर दूसरे हाथ से लंबा खिंचकर डिफ़ेंडर को छूता है, और स्काई डाइव, यानी पूरी लंबाई में छलाँग लगाकर छूना। अल्टीमेट खो-खो लीग के अपने समय और पॉइंट होते हैं, जो वह हर सीज़न से पहले बताती है; इसलिए हमेशा देखें कि मैच किस फ़ॉर्मैट में है।',
      ]],
      ['मैच जिताने वाले हुनर', [
        'चेज़रों के लिए सबसे ज़रूरी हुनर है तेज़ और साफ़ खो: पक्का स्पर्श, ऊँची आवाज़ और तुरंत दौड़। चेज़र पोल टर्न भी सीखते हैं, यानी पोल के सहारे घूमकर डिफ़ेंडर का रास्ता काटना, और डाइव, जिसके लिए नरम ज़मीन और सही तकनीक ज़रूरी है ताकि चोट न लगे।',
        'डिफ़ेंडरों का मूल हुनर है बैठे चेज़रों के पास-पास घुमावदार रास्ते में दौड़ना, दूर भागना नहीं, ताकि सक्रिय चेज़र को बार-बार खो देना पड़े। अच्छे डिफ़ेंडर देखते रहते हैं कि कौन-सा बैठा चेज़र किस ओर मुँह किए है, और उस तरफ़ रहते हैं जहाँ से अगला चेज़र नहीं उठ सकता। दोनों टीमों के लिए फ़िटनेस ज़रूरी है: छोटी तेज़ दौड़, अचानक रुकना और दिशा बदलना, यही इस खेल की जान है।',
      ]],
      ['स्कूल टीमों की आम ग़लतियाँ', [
        'स्कूल मैचों में सबसे आम फ़ाउल हैं: खो से पहले बैठे चेज़र का उठ जाना, "खो" धीरे बोलना, और सक्रिय चेज़र का मैदान के बीच में पलट जाना। डिफ़ेंडर अक्सर अपना बैच आउट होने पर समय से अंदर आना भूल जाते हैं, या बचते-बचते सीमा से बाहर पैर रख देते हैं। नियम ठीक से सीखने का सबसे तेज़ तरीक़ा है ऐसे रेफ़री के साथ अभ्यास करना जो हर फ़ाउल पकड़े।',
      ]],
    ],
    quizH: 'फ़ाउल या सही? ख़ुद को परखें',
    quiz: [
      ['सक्रिय चेज़र के "खो" बोलने से ठीक पहले बैठा चेज़र खड़ा हो गया। सही?', 'फ़ाउल। बैठा चेज़र पीठ पर स्पर्श और "खो" की आवाज़ के बाद ही उठ सकता है।'],
      ['सक्रिय चेज़र एक पोल की ओर दौड़ा और आधे रास्ते में पलट गया। सही?', 'फ़ाउल। एक बार दिशा लेने के बाद चेज़र को पोल तक जाकर ही मुड़ना होता है।'],
      ['सक्रिय चेज़र मैदान के बीच में सेंट्रल लेन कूदकर पार कर गया। सही?', 'फ़ाउल। सेंट्रल लेन सिर्फ़ पोल के चारों ओर घूमकर पार की जा सकती है (फ़ास्ट फ़ॉर्मैट में वज़ीर भी इसे पार नहीं कर सकता)।'],
      ['एक डिफ़ेंडर दो बैठे चेज़रों के बीच से दौड़कर सेंट्रल लेन पार कर गया। सही?', 'सही। डिफ़ेंडर मैदान के अंदर कहीं भी जा सकते हैं।'],
      ['बचते हुए डिफ़ेंडर का पैर साइड लाइन के बाहर चला गया। क्या होगा?', 'डिफ़ेंडर आउट, और चेज़ करने वाली टीम को एक पॉइंट।'],
      ['चेज़र ने फ़ाउल करते हुए डिफ़ेंडर को छू लिया। क्या डिफ़ेंडर आउट है?', 'नहीं। फ़ाउल के दौरान किया गया स्पर्श नहीं गिना जाता।'],
    ],
    faqH: 'अक्सर पूछे जाने वाले सवाल',
    faq: [
      ['खो-खो टीम में कितने खिलाड़ी होते हैं?', 'पारंपरिक फ़ॉर्मैट में 12, जिनमें 9 मैदान पर और 3 सब्स्टीट्यूट। 2025 वर्ल्ड कप का फ़ास्ट फ़ॉर्मैट 7 खिलाड़ियों का है।'],
      ['खो-खो के मैदान का नाप कितना होता है?', 'पुरुष, महिला और जूनियर के लिए 27 मी. × 16 मी., दोनों सिरों के 1.5 मी. फ़्री ज़ोन सहित। सेंट्रल लेन 24 मी. लंबी और 30 सेमी चौड़ी होती है।'],
      ['खो क्या होता है?', 'यह पीछा आगे देने का तरीक़ा है: सक्रिय चेज़र बैठे चेज़र की पीठ छूकर ज़ोर से "खो" बोलता है। तभी बैठा चेज़र उठकर पीछा कर सकता है।'],
      ['खो-खो का मैच कितने समय का होता है?', 'दो इनिंग, हर इनिंग में दो टर्न। पारंपरिक फ़ॉर्मैट में एक टर्न 9 मिनट और फ़ास्ट फ़ॉर्मैट में 7 मिनट का होता है, बीच में छोटे ब्रेक।'],
      ['खो-खो में ड्रीम रन क्या है?', 'फ़ास्ट फ़ॉर्मैट में जो डिफ़ेंडर तय समय तक बिना छुए मैदान में टिके रहें, उनकी टीम को पॉइंट मिलते हैं। 2025 वर्ल्ड कप में यह तीन मिनट बताया गया, उसके बाद हर 30 सेकंड पर एक पॉइंट।'],
      ['पहला खो-खो वर्ल्ड कप किसने जीता?', 'जनवरी 2025 में नई दिल्ली में भारत ने पुरुष और महिला दोनों ख़िताब जीते; दोनों फ़ाइनल में नेपाल को हराया।'],
    ],
    srcH: 'स्रोत (1 जनवरी 2027 को जाँचे)',
    src: 'खो-खो फ़ेडरेशन ऑफ़ इंडिया और स्कूल पाठ्यक्रम के नियम-सार (मैदान, लेन, पोल, टीम, टर्न); 2025 खो-खो वर्ल्ड कप के नियम-विवरण और मैच रिपोर्टें (7 खिलाड़ी, 7 मिनट के टर्न, वज़ीर, ड्रीम रन, फ़ाइनल के स्कोर)। पारंपरिक फ़ॉर्मैट, फ़ास्ट फ़ॉर्मैट और अल्टीमेट खो-खो के नियम अलग हैं; अपनी प्रतियोगिता की नियम-पुस्तिका मानें।',
    more: 'और खेलों के नियम',
  },
  hinglish: {
    title: 'Kho-Kho Ke Rules: Ground, Kho, Chaser, Defender | NextGrade',
    desc: 'Kho-kho ke rules aasaan bhasha mein: 12 players, ground par 9, ground ka size, central lane, cross lane, pole, kho kaise dein, foul, points aur World Cup ka fast format.',
    h1: '🏃 Kho-kho ke rules aasaan bhasha mein',
    lead: 'PE students, school teams aur naye fans ke liye saaf guide: ground kaise banta hai, chasers aur defenders kaise khelte hain, kho kya hai, player kab out hota hai, aur 2025 World Cup ka naya fast format kaise alag hai. 1 January 2027 ko check kiya gaya.',
    crumbs: ['Home', 'Khelon ke rules'],
    hub: 'Ground, kho, chaser aur defender ke rules, fast format',
    svg: { alt: 'Upar se dekha gaya kho-kho ground: central lane, aath cross lane, do pole, free zone aur ulti dishaon mein baithe aath chaser', size: '27 m × 16 m (men, women aur junior)', lane: 'Central lane (30 cm)', free: 'Free zone', post: 'Pole', cross: '8 cross lane, 35 cm chaudi; chaser baari-baari ulti disha mein baithte hain' },
    quickH: 'Jhatpat jawaab',
    quick: [
      ['Players', 'Har team mein 12; ground par 9, baaki 3 substitute (traditional format).'],
      ['Ground (senior)', '27 m × 16 m, dono siron par 1.5 m ka free zone.'],
      ['Central lane', 'Pole se pole tak 24 m lambi aur 30 cm chaudi.'],
      ['Pole', '120–125 cm ooncha, 9–10 cm mota.'],
      ['Turn', 'Traditional format mein 9 minute; 2025 World Cup ke fast format mein 7 minute.'],
      ['Points', 'Har out hue defender par chasing team ko 1 point.'],
    ],
    secs: [
      ['Kho-kho kya hai aur ise kaun chalata hai', [
        'Kho-kho Bharat ka pakadne wala khel hai. Ek team peechha karti hai aur doosri bhaagti hai. Chasers relay ki tarah khelte hain: ek samay par sirf ek chaser active hota hai, aur peeth par haath lagakar zor se "kho" bolne par peechha agle player ke paas chala jaata hai. Ismein na ball chahiye, na zyada saamaan, isliye yeh desh ke lagbhag har school mein khela jaata hai.',
        'Bharat mein yeh khel Kho Kho Federation of India (KKFI) chalata hai. Wahi national championship karwata hai aur school, university aur state level par chalne wale rules tay karta hai. Deshon ke beech muqable International Kho Kho Federation karwata hai. January 2025 mein pehla Kho Kho World Cup New Delhi ke Indira Gandhi Arena mein hua, jismein 20 men aur 19 women teams aayin. Bharat ne dono title jeete: men final mein Nepal ko 54–36 se aur women final mein 78–40 se haraya. Ultimate Kho Kho naam ki ek professional league bhi hai, jo apna chhota format khelti hai.',
      ]],
      ['Team', [
        'Traditional format mein har team 12 players ke naam deti hai, jinmein se 9 ground par utarte hain aur 3 substitute rehte hain. Jab team chase karti hai, to uske 8 players central lane ke chaukor khaanon mein baithte hain aur nauvaan, yaani active chaser, ek pole ke paas taiyaar khada hota hai. Jab team defend karti hai, to uske players chhote groups mein ground mein aate hain, jinhe batch kehte hain; aam taur par ek batch mein teen players.',
        '2025 World Cup mein use hua fast format 7 players ka hai. Kitne substitute use ho sakte hain, yeh tournament ke rules tay karte hain, isliye school team ko pehle match se pehle apni competition ke rules padh lene chahiye.',
      ]],
      ['Ground aur uski lines', [
        'Senior ground 27 m lamba aur 16 m chauda rectangle hota hai. Dono siron par 1.5 m gehra aur 16 m chauda free zone hota hai. Har post line par, chaudai ke theek beech mein, lakdi ka ek pole gada hota hai; yeh 120 se 125 cm ooncha aur 9 se 10 cm mota, chikna aur bina dhaar wala hota hai.',
        'Central lane dono poles ko jodti hai. Men, women aur junior ke liye yeh 24 m lambi aur 30 cm chaudi hoti hai (sub-junior ke liye 20 m), aur ground ko do hisson mein baant-ti hai. Aath cross lane, har ek 16 m lambi, ise right angle par kaat-ti hain; senior aur junior ke liye yeh 35 cm aur sub-junior ke liye 30 cm chaudi hoti hain. Jahan cross lane central lane se milti hai, wahan ek chhota chaukor khaana banta hai, aur usi mein chaser baithta hai. Sub-junior ka ground kul milakar chhota hota hai; uske free zone ki chaudai 14 m hoti hai.',
        'School mein kisi bhi samtal, naram zameen par choone se ground banaya ja sakta hai. Lines se zyada zaroori zameen hai: kho-kho mein achanak mudna aur dive lagana hota hai, isliye sookhi, barabar aur bina pathar wali zameen safety ka pehla rule hai.',
      ]],
      ['Match kaise khela jaata hai', [
        'Ek match mein do innings hoti hain. Har inning mein har team ek baar chase karti hai aur ek baar defend karti hai, yaani poore match mein chaar turn hote hain. Traditional format mein ek turn 9 minute ka hota hai. Turn ke beech chhota break aur innings ke beech thoda lamba break hota hai; inki sahi duration competition ki rulebook tay karti hai.',
        'Dono innings ke baad jiske points zyada, woh jeet-ti hai. Zyadatar rulebooks mein follow-on bhi hota hai: pehli inning ke baad koi team bade margin se aage ho, to woh doosri team se dobara chase karwa sakti hai. Yeh margin har rulebook mein ek jaisa nahi hai, isliye ise referee ya tournament ke rules tay karte hain.',
      ]],
      ['Chasers aur kho', [
        'Aath baithe hue chasers ek line mein khaanon mein baithte hain aur baari-baari ulti disha mein munh karte hain: pehla baayin taraf dekhe, to agla daayin taraf, aur isi tarah aage. Isse milkar woh ground ke dono hisson par nazar rakhte hain. Nauvaan, yaani active chaser, akela player hai jo kisi defender ko out kar sakta hai.',
        'Peechha aage dene ke liye active chaser baithe chaser ki peeth par haath lagata hai aur zor se, saaf "kho" bolta hai. Dono baatein zaroori hain. Baitha chaser kho milne se pehle nahi uth sakta; pehle uthna foul hai. Kho dene ke baad purana active chaser usi khaane mein baith jaata hai jo abhi khaali hua. Achhi team ek second ke andar kho de deti hai, taaki defender ko saans lene ka time na mile.',
      ]],
      ['Disha aur chaser ke baaki rules', [
        'Active chaser jab ek pole ki taraf chal padta hai, to use usi disha mein jaate rehna hota hai; beech mein palatna foul hai. Active chaser central lane ko ek hisse se doosre hisse mein paar nahi kar sakta, sirf pole ke chaaron taraf ghoom kar hi doosri taraf ja sakta hai. Pole par pahunch kar woh mud sakta hai aur lane ki doosri taraf se wapas aa sakta hai.',
        'Active chaser koi rule tode, to umpire foul bolta hai. Tab chaser ko us disha mein jaana padta hai jo umpire bataye, jisse defender ko bachne ka mauka milta hai, aur foul ke dauraan chhua gaya defender out nahi hota. Foul se time barbaad hota hai, aur kuchh minute ke turn mein time hi sab kuchh hai.',
      ]],
      ['Defenders aur woh kab out hote hain', [
        'Defenders ki koshish hoti hai ki bina chhue jitni der ho sake ground mein tike rahein. Woh batch mein aate hain, aur jab ek batch ka aakhri player out ho, to agle batch ko turant andar aane ke liye taiyaar rehna chahiye. Der se aane wale defender ko out diya ja sakta hai.',
        'Defender out hota hai jab active chaser bina koi rule tode use haath se chhoo le, jab woh ground ki boundary se bahar chala jaaye, ya jab woh der se andar aaye. Defenders ground mein kahin bhi daud sakte hain, central lane aaraam se paar kar sakte hain aur baithe chasers ke beech ki jagah se nikal sakte hain, par baithe chasers ko dhakka dena ya pakadna mana hai.',
      ]],
      ['Points aur result', [
        'Har out hue defender par chasing team ko ek point milta hai. Agar turn khatam hone se pehle saare defenders out ho jaayein, to pehla batch phir se andar aata hai aur time khatam hone tak peechha chalta rehta hai; isliye mazboot chasing team ek turn mein nau se kahin zyada points bana sakti hai. Dono innings ke baad points jode jaate hain aur zyada points wali team jeet-ti hai.',
      ]],
      ['Fast format aur 2025 World Cup', [
        'New Delhi ke World Cup mein khel ka naya, tez roop khela gaya. Ismein har team ke 7 players hote hain aur har turn 7 minute ka hota hai. Do baatein ise alag banati hain. Wazir ek aisa attacker hai jis par disha jaise zyadatar chaser rules laagu nahi hote; woh kisi bhi taraf daud sakta hai, bas central lane woh bhi paar nahi kar sakta. Dream run defenders ko inaam deta hai: World Cup ki reports ke mutabik jo batch teen minute tika, use ek point mila, aur uske baad har 30 second par ek aur point.',
        'Is format mein khaas tarah se chhoone par bhi zyada points milte hain, jaise pole dive, jismein attacker ek haath se pole pakad kar doosre haath se lamba khinch kar defender ko chhoota hai, aur sky dive, yaani poori lambai mein chhalaang laga kar chhoona. Ultimate Kho Kho league ke apne time aur points hote hain, jo woh har season se pehle batati hai; isliye hamesha dekhein ki match kis format mein hai.',
      ]],
      ['Match jitane wale hunar', [
        'Chasers ke liye sabse zaroori hunar hai tez aur saaf kho: pakka touch, oonchi awaaz aur turant daud. Chasers pole turn bhi seekhte hain, yaani pole ke sahare ghoom kar defender ka raasta kaatna, aur dive, jiske liye naram zameen aur sahi technique zaroori hai taaki chot na lage.',
        'Defenders ka basic hunar hai baithe chasers ke paas-paas ghumaavdaar raaste mein daudna, door bhaagna nahi, taaki active chaser ko baar-baar kho dena pade. Achhe defenders dekhte rehte hain ki kaun sa baitha chaser kis taraf munh kiye hai, aur us taraf rehte hain jahan se agla chaser nahi uth sakta. Dono teams ke liye fitness zaroori hai: chhoti tez daud, achanak rukna aur disha badalna, yahi is khel ki jaan hai.',
      ]],
      ['School teams ki aam galtiyan', [
        'School matches mein sabse aam foul hain: kho se pehle baithe chaser ka uth jaana, "kho" dheere bolna, aur active chaser ka ground ke beech mein palat jaana. Defenders aksar apna batch out hone par time se andar aana bhool jaate hain, ya bachte-bachte boundary se bahar pair rakh dete hain. Rules theek se seekhne ka sabse tez tareeqa hai aise referee ke saath practice karna jo har foul pakde.',
      ]],
    ],
    quizH: 'Foul ya sahi? Khud ko parkhein',
    quiz: [
      ['Active chaser ke "kho" bolne se theek pehle baitha chaser khada ho gaya. Sahi?', 'Foul. Baitha chaser peeth par touch aur "kho" ki awaaz ke baad hi uth sakta hai.'],
      ['Active chaser ek pole ki taraf dauda aur aadhe raaste mein palat gaya. Sahi?', 'Foul. Ek baar disha lene ke baad chaser ko pole tak jaakar hi mudna hota hai.'],
      ['Active chaser ground ke beech mein central lane kood kar paar kar gaya. Sahi?', 'Foul. Central lane sirf pole ke chaaron taraf ghoom kar paar ki ja sakti hai (fast format mein Wazir bhi ise paar nahi kar sakta).'],
      ['Ek defender do baithe chasers ke beech se daud kar central lane paar kar gaya. Sahi?', 'Sahi. Defenders ground ke andar kahin bhi ja sakte hain.'],
      ['Bachte hue defender ka pair side line ke bahar chala gaya. Kya hoga?', 'Defender out, aur chasing team ko ek point.'],
      ['Chaser ne foul karte hue defender ko chhoo liya. Kya defender out hai?', 'Nahi. Foul ke dauraan kiya gaya touch nahi gina jaata.'],
    ],
    faqH: 'Aksar poochhe jaane wale sawaal',
    faq: [
      ['Kho-kho team mein kitne players hote hain?', 'Traditional format mein 12, jinmein 9 ground par aur 3 substitute. 2025 World Cup ka fast format 7 players ka hai.'],
      ['Kho-kho ground ka size kitna hota hai?', 'Men, women aur junior ke liye 27 m × 16 m, dono siron ke 1.5 m free zone samet. Central lane 24 m lambi aur 30 cm chaudi hoti hai.'],
      ['Kho kya hota hai?', 'Yeh peechha aage dene ka tareeqa hai: active chaser baithe chaser ki peeth chhoo kar zor se "kho" bolta hai. Tabhi baitha chaser uth kar peechha kar sakta hai.'],
      ['Kho-kho match kitne time ka hota hai?', 'Do innings, har inning mein do turn. Traditional format mein ek turn 9 minute aur fast format mein 7 minute ka hota hai, beech mein chhote break.'],
      ['Kho-kho mein dream run kya hai?', 'Fast format mein jo defenders tay time tak bina chhue ground mein tike rahein, unki team ko points milte hain. 2025 World Cup mein yeh teen minute bataya gaya, uske baad har 30 second par ek point.'],
      ['Pehla Kho Kho World Cup kisne jeeta?', 'January 2025 mein New Delhi mein Bharat ne men aur women dono title jeete; dono final mein Nepal ko haraya.'],
    ],
    srcH: 'Sources (1 January 2027 ko check kiye)',
    src: 'Kho Kho Federation of India aur school curriculum ke rule-summary (ground, lane, pole, team, turn); 2025 Kho Kho World Cup ke rule explainers aur match reports (7 players, 7 minute ke turn, Wazir, dream run, final ke score). Traditional format, fast format aur Ultimate Kho Kho ke rules alag hain; apni competition ki rulebook maanein.',
    more: 'Aur khelon ke rules',
  },
};

export const KHOKHO_LANGS = ['hi', 'en', 'hinglish'];
export const KHOKHO_PATH = '/khel/kho-kho-rules/';

export function khokhoPage(code, { esc, P, L }) {
  const t = T[code]; if (!t) return null;
  const quick = `<h2>${esc(t.quickH)}</h2><div class="table-wrap"><table class="months"><tbody>${t.quick.map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</tbody></table></div>`;
  const secs = t.secs.map(([h, ps], i) => `<h2>${esc(h)}</h2>${i === 2 ? FIELD_SVG(t.svg) : ''}${ps.map((p) => `<p>${esc(p)}</p>`).join('')}${i === 5 ? '<div class="ad" aria-hidden="true"></div>' : ''}`).join('\n');
  const det = (a) => `<div class="faq">${a.map(([q, x]) => `<details><summary>${esc(q)}</summary><p>${esc(x)}</p></details>`).join('')}</div>`;
  const body = `<article class="wrap narrow article">
<p class="crumbs"><a href="${P(L, '/')}">${esc(t.crumbs[0])}</a> › <a href="${P(L, '/khel/')}">${esc(t.crumbs[1])}</a> › 🏃</p>
<h1>${esc(t.h1)}</h1>
<p class="lead">${esc(t.lead)}</p>
${quick}
${secs}
<h2>${esc(t.quizH)}</h2>${det(t.quiz)}
<h2>${esc(t.faqH)}</h2>${det(t.faq)}
<h2>${esc(t.srcH)}</h2><p><small>${esc(t.src)}</small></p>
<p><a class="btn btn-ghost" href="${P(L, '/khel/')}">${esc(t.more)} →</a></p>
</article>`;
  return { path: KHOKHO_PATH, title: t.title, description: t.desc, h1: t.h1.replace(/^\S+\s/, ''), hub: t.hub, body, faq: t.faq.map(([q, a]) => ({ q, a })) };
}
