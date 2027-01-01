// Football rules guide (/khel/football-rules/), 1 Jan 2027, plan traffic/PLAN-PAGES-2027-01.md (sports pages, after kho-kho).
// Facts: MY-PLANS/traffic/FACTS-KHOKHO-FOOTBALL-RULES.md (checked 1 Jan 2027): IFAB Laws of the Game 2026/27 (in force 1 Jul 2026),
// IFAB law-changes page and circular 32, The FA's Law 1 pages. Own words and own SVG.

export const FOOTBALL_CHECKED = '2027-01-01';

// Pitch, top view, 5 px = 1 m: 105 m (x) by 68 m (y). Penalty area 16.5 × 40.32, goal area 5.5 × 18.32,
// penalty mark 11 m, circle and arcs 9.15 m, goal 7.32 m.
const PITCH_SVG = (t) => `<svg viewBox="0 0 600 450" role="img" aria-label="${t.alt}" style="width:100%;max-width:560px;height:auto;display:block;margin:12px auto;background:#eef3f8;border-radius:12px">
<rect x="37.5" y="50" width="525" height="340" fill="#4f9d4a"/>
<g stroke="#fff" stroke-width="2" fill="none">
<rect x="37.5" y="50" width="525" height="340"/>
<line x1="300" y1="50" x2="300" y2="390"/>
<circle cx="300" cy="220" r="45.75"/>
<rect x="37.5" y="119.2" width="82.5" height="201.6"/><rect x="480" y="119.2" width="82.5" height="201.6"/>
<rect x="37.5" y="174.2" width="27.5" height="91.6"/><rect x="535" y="174.2" width="27.5" height="91.6"/>
<path d="M120 183.4 A45.75 45.75 0 0 1 120 256.6"/><path d="M480 183.4 A45.75 45.75 0 0 0 480 256.6"/>
<rect x="27.5" y="201.7" width="10" height="36.6"/><rect x="562.5" y="201.7" width="10" height="36.6"/>
</g>
<g fill="#fff"><circle cx="300" cy="220" r="2.5"/><circle cx="92.5" cy="220" r="2.5"/><circle cx="507.5" cy="220" r="2.5"/></g>
<g font-family="Inter, 'Noto Sans Devanagari', sans-serif" font-size="14" fill="#2b2b2b">
<text x="300" y="32" text-anchor="middle">${t.size}</text>
<text x="300" y="412" text-anchor="middle">${t.half}</text>
<text x="78" y="112" text-anchor="middle">${t.pa}</text>
<text x="92.5" y="345" text-anchor="middle" fill="#fff">${t.mark}</text>
<text x="350" y="275" fill="#fff">${t.circle}</text>
<text x="560" y="166" text-anchor="end" font-size="12" fill="#fff">${t.goal}</text>
</g>
</svg>`;

const T = {
  en: {
    title: 'Football Rules Explained: Offside, Cards, 2026/27 Laws | NextGrade',
    desc: 'Football rules in plain English: 11 players, pitch size, match time, offside, fouls, handball, yellow and red cards, penalties, VAR and the 2026/27 law changes.',
    h1: '⚽ Football rules explained simply',
    lead: 'Everything a new fan, a PE student or a school team needs: how big the pitch is, how long a match lasts, what offside really means, which fouls get a card, and what is new in the Laws of the Game for 2026/27. Checked on 1 January 2027.',
    crumbs: ['Home', 'Game rules'],
    hub: 'Offside, fouls, cards, penalties and the 2026/27 changes',
    svg: { alt: 'Top view of a football pitch with halfway line, centre circle, penalty areas, goal areas, penalty marks and goals', size: 'Example: 105 m × 68 m (length 90–120 m, width 45–90 m)', half: 'Halfway line', pa: 'Penalty area', mark: 'Penalty mark (11 m)', circle: 'Circle 9.15 m', goal: 'Goal 7.32 m' },
    quickH: 'Quick answers',
    quick: [
      ['Players', '11 per team, one of them the goalkeeper; a match cannot go on with fewer than 7.'],
      ['Match time', 'Two halves of 45 minutes, with a half-time break of up to 15 minutes.'],
      ['Goal', '7.32 m wide and 2.44 m high.'],
      ['Ball', 'Size 5: 68–70 cm round and 410–450 g for adults.'],
      ['Goalkeeper holding the ball', 'More than 8 seconds gives the other side a corner kick.'],
      ['Rules in force', 'IFAB Laws of the Game 2026/27, from 1 July 2026.'],
    ],
    secs: [
      ['Who makes the rules', [
        'The rules of football are called the Laws of the Game. They are written by the International Football Association Board (IFAB), set up in 1886, whose members are the four British football associations and FIFA. There are 17 Laws, from the field of play to the corner kick, and the same Laws are used from a school ground to the World Cup, with a few options left to each competition. In India the game is run by the All India Football Federation (AIFF).',
        'The IFAB meets every year and may change the Laws. The current edition is 2026/27, which came into force on 1 July 2026. Some competitions may start using a change earlier, and a few changes are options that a league may or may not take up, so always check the rules of the competition you are playing in.',
      ]],
      ['The team and substitutes', [
        'Each team has up to 11 players on the field, one of whom is the goalkeeper. A match may not start or go on if either team has fewer than 7 players. In top competitions a team may use up to five substitutes, in no more than three breaks in play plus half time; friendly and school matches may allow more if both teams and the referee agree. A player who has been substituted may not come back, except in competitions that allow return substitutes, as many youth and grassroots leagues do.',
        'Every player must wear a shirt, shorts, socks, shin guards and footwear. Shin guards are compulsory, and nothing dangerous such as a watch or jewellery may be worn. The two teams, and the referee, must wear colours that are easy to tell apart, and the goalkeeper wears a different colour from everyone else.',
      ]],
      ['The pitch and its markings', [
        'The pitch is a rectangle. For adult matches the touchlines (the long sides) are 90 to 120 m and the goal lines (the short sides) 45 to 90 m; international matches use 100 to 110 m by 64 to 75 m, and 105 m × 68 m is the most common size. The halfway line divides it in two, with a centre circle of 9.15 m radius around the centre mark.',
        'At each end there is a penalty area, 16.5 m deep and 40.32 m wide, and inside it a goal area, 5.5 m deep and 18.32 m wide. The penalty mark is 11 m from the goal line, and the arc on the edge of the penalty area shows where players must stay at a penalty kick: 9.15 m from the mark. The goal is 7.32 m wide and 2.44 m high. Lines are part of the area they mark, so a ball on the line is still in.',
      ]],
      ['The ball and the length of a match', [
        'An adult match ball is size 5: 68 to 70 cm round and 410 to 450 g at the start of the match. Children use smaller and lighter balls.',
        'A match has two halves of 45 minutes. Half time may not be longer than 15 minutes. The referee adds time at the end of each half for substitutions, injuries, time-wasting, VAR checks and other stoppages; this is added time, often called stoppage or injury time. If a knock-out match must have a winner, the competition may use extra time (two halves of 15 minutes) and then kicks from the penalty mark, the penalty shoot-out, in which each team takes five kicks and then one each until one team scores and the other does not.',
      ]],
      ['Starting, restarting and in or out', [
        'Play starts with a kick-off from the centre mark, and a goal may be scored straight from it against the opponents. The ball is out of play only when the whole ball has crossed the touchline or goal line, on the ground or in the air, or when the referee stops play. A goal is scored only when the whole ball crosses the goal line between the posts and under the bar.',
        'If the ball goes over the touchline, the other team takes a throw-in, with both hands, from behind and over the head, and with some part of both feet on the ground on or behind the line. If the attacking team last touched it over the goal line, it is a goal kick; if the defending team did, it is a corner kick. When the referee stops play for no foul, such as an injury, play restarts with a dropped ball for the team that last touched it, or for the goalkeeper if play stopped in the penalty area.',
      ]],
      ['Offside, made simple', [
        'A player is in an offside position when, in the opponents\' half, any part of the head, body or feet is nearer the opponents\' goal line than both the ball and the second-last opponent (usually the last outfield defender, with the goalkeeper as the last). Arms and hands do not count. Being level with the second-last opponent or with the ball is not offside.',
        'Being in an offside position is not an offence by itself. It becomes one only if, when a team-mate plays or touches the ball, the player then gets involved: playing or touching the ball, blocking the goalkeeper\'s view or challenging an opponent, or gaining an advantage from a rebound. There is no offside from a goal kick, a throw-in or a corner kick. The punishment is an indirect free kick to the other team from where the offence happened.',
      ]],
      ['Fouls, handball and free kicks', [
        'A direct free kick is given when a player kicks, trips, pushes, charges, strikes, jumps at or tackles an opponent carelessly, recklessly or with too much force, holds an opponent, spits at someone or handles the ball. If a defender commits one of these offences inside their own penalty area, it is a penalty kick.',
        'Handball is an offence when a player deliberately touches the ball with the hand or arm, or has made the body unnaturally bigger with the arm and the ball hits it. The shoulder up to the bottom of the armpit is not part of the arm. Other offences, such as playing in a dangerous manner without contact, blocking an opponent without contact or a goalkeeper touching a pass back by the feet of a team-mate with the hands, give an indirect free kick, from which a goal counts only if another player touches the ball. At every free kick opponents must stay 9.15 m away, and when three or more defenders form a wall, attackers must stay at least 1 m from it.',
      ]],
      ['Yellow and red cards', [
        'A yellow card is a caution. It is shown for unsporting behaviour (such as a reckless tackle, diving to cheat the referee or stopping a promising attack with a foul), dissent, repeated offences, delaying the restart, not keeping the distance at a free kick, and entering or leaving the field without the referee\'s permission. Two yellow cards in the same match mean a red card.',
        'A red card sends a player off, and the team plays on with one player fewer. It is shown for serious foul play, violent conduct, biting or spitting, denying an obvious goal-scoring opportunity by handball, offensive or abusive language or gestures, and a second yellow card. When a defender denies an obvious goal-scoring chance with a foul inside the penalty area while trying to play the ball, the penalty is given but the card is yellow, not red.',
      ]],
      ['Penalty kicks', [
        'The ball is placed on the penalty mark. The goalkeeper must stay on the goal line, between the posts and facing the kicker, until the ball is kicked, with at least part of one foot touching or in line with the line. Every other player must be outside the penalty area, behind the penalty mark and at least 9.15 m from it. The kicker must kick the ball forward and may not play it again until another player has touched it.',
      ]],
      ['Rules for the goalkeeper', [
        'The goalkeeper may handle the ball only inside their own penalty area. Outside it, the goalkeeper is like any other player. The goalkeeper may not pick up the ball when a team-mate has deliberately kicked it back, or straight from a team-mate\'s throw-in.',
        'Since 2025/26 a goalkeeper who holds the ball in the hands for more than 8 seconds gives away a corner kick to the other team, taken on the side nearest to where the goalkeeper was. The referee counts the last five seconds with a raised hand, so the goalkeeper can see the count. Before this change the punishment was an indirect free kick and referees rarely gave it.',
      ]],
      ['What is new in 2026/27', [
        'The 2026/27 Laws bring several changes meant to stop time-wasting and make the game flow. When a throw-in or goal kick is being deliberately delayed, the referee can start a visible five-second countdown. If the ball is still not in play at the end, a delayed throw-in goes to the other team, and a delayed goal kick becomes a corner kick for the other team.',
        'A substituted player must leave the field quickly, within 10 seconds of the board being shown; if not, the substitute may come on only at the first stoppage after one minute of play, so the team plays short for a while. Players who are treated on the field for an injury, or who cause play to be stopped for an injury, must leave and stay off for one minute after play restarts, with some exceptions such as goalkeepers. VAR can now also check a red card that came from a clearly wrong second yellow card, cases where the wrong player was shown a card, and, where the competition allows it, a corner kick that was clearly wrongly given, if it can be corrected at once. The rule that only the captain may speak to the referee becomes compulsory in all competitions from 1 July 2027.',
      ]],
      ['VAR in short', [
        'The video assistant referee (VAR) watches replays and may advise the referee only about clear and obvious errors or serious missed incidents in four kinds of decision: goals, penalties, direct red cards and mistaken identity, plus the new checks above. The final decision is always the referee\'s, sometimes after watching the replay on a screen at the side of the pitch. School and most local matches have no VAR.',
      ]],
    ],
    quizH: 'Offside, foul or fair? Test yourself',
    quiz: [
      ['A striker is level with the second-last defender when the pass is played. Offside?', 'No. Being level with the second-last opponent is not offside.'],
      ['A player is behind all the defenders in the other half, straight from a throw-in. Offside?', 'No. There is no offside from a throw-in, a goal kick or a corner kick.'],
      ['The goalkeeper holds the ball for 10 seconds. What is the restart?', 'A corner kick to the other team, under the rule in force since 2025/26.'],
      ['A defender fouls an attacker inside the penalty area while trying to win the ball, stopping a sure goal. Card?', 'Penalty kick and a yellow card. It would be red if there was no attempt to play the ball.'],
      ['A goal kick is deliberately delayed after the referee\'s five-second countdown ends. What happens?', 'Under the 2026/27 Laws the other team gets a corner kick.'],
      ['A player receives a second yellow card in the same match. What happens?', 'It becomes a red card and the player is sent off.'],
    ],
    faqH: 'Frequently asked questions',
    faq: [
      ['How many players are there in a football team?', 'Eleven on the field, including the goalkeeper. Top competitions allow up to five substitutes. A match cannot continue with fewer than 7 players in a team.'],
      ['What is the size of a football ground?', 'Length 90–120 m and width 45–90 m for adults; 105 m × 68 m is the most common. The penalty area is 16.5 m deep and the goal 7.32 m × 2.44 m.'],
      ['How long is a football match?', 'Two halves of 45 minutes with a break of up to 15 minutes, plus added time. Knock-out matches may go to 30 minutes of extra time and then penalties.'],
      ['What is offside in simple words?', 'A player is offside if, when a team-mate passes, they are in the opponents\' half and nearer the goal line than both the ball and the second-last defender, and then take part in play.'],
      ['What is the 8-second rule for goalkeepers?', 'A goalkeeper may not hold the ball in the hands for more than 8 seconds. If they do, the other team gets a corner kick.'],
      ['What changed in football rules in 2026/27?', 'A five-second countdown for delayed throw-ins and goal kicks, a 10-second limit for substituted players to leave, injured players off for one minute, and more VAR checks (second yellow cards, wrong player, wrongly given corners).'],
    ],
    srcH: 'Sources (checked 1 January 2027)',
    src: 'IFAB Laws of the Game 2026/27 and the IFAB "Law changes 26/27" page; IFAB circular 32 (restart countdown); FIFA media release on the 140th IFAB AGM (28 February 2026); The FA\'s Law 1 pages (pitch, goal, ball). Competition rules may add options, such as the number of substitutes.',
    more: 'More game rules',
  },
  hi: {
    title: 'फ़ुटबॉल के नियम: ऑफ़साइड, फ़ाउल, कार्ड, 2026/27 बदलाव | NextGrade',
    desc: 'फ़ुटबॉल के नियम आसान हिंदी में: 11 खिलाड़ी, मैदान का नाप, मैच का समय, ऑफ़साइड, फ़ाउल, हैंडबॉल, पीला और लाल कार्ड, पेनल्टी, VAR और 2026/27 के नए नियम।',
    h1: '⚽ फ़ुटबॉल के नियम आसान भाषा में',
    lead: 'नए फ़ैन, शारीरिक शिक्षा के छात्र और स्कूल टीम के लिए सब कुछ: मैदान कितना बड़ा है, मैच कितनी देर चलता है, ऑफ़साइड का असली मतलब, किस फ़ाउल पर कार्ड मिलता है, और 2026/27 के नियमों में क्या नया है। 1 जनवरी 2027 को जाँचा गया।',
    crumbs: ['होम', 'खेलों के नियम'],
    hub: 'ऑफ़साइड, फ़ाउल, कार्ड, पेनल्टी और 2026/27 के बदलाव',
    svg: { alt: 'ऊपर से देखा गया फ़ुटबॉल का मैदान: हाफ़वे लाइन, सेंटर सर्कल, पेनल्टी एरिया, गोल एरिया, पेनल्टी मार्क और गोल', size: 'उदाहरण: 105 मी. × 68 मी. (लंबाई 90–120 मी., चौड़ाई 45–90 मी.)', half: 'हाफ़वे लाइन', pa: 'पेनल्टी एरिया', mark: 'पेनल्टी मार्क (11 मी.)', circle: 'सर्कल 9.15 मी.', goal: 'गोल 7.32 मी.' },
    quickH: 'झटपट जवाब',
    quick: [
      ['खिलाड़ी', 'हर टीम में 11, जिनमें एक गोलकीपर; 7 से कम खिलाड़ी होने पर मैच नहीं चल सकता।'],
      ['मैच का समय', '45-45 मिनट के दो हाफ़, बीच में ज़्यादा से ज़्यादा 15 मिनट का ब्रेक।'],
      ['गोल', '7.32 मी. चौड़ा और 2.44 मी. ऊँचा।'],
      ['गेंद', 'साइज़ 5: बड़ों के लिए 68–70 सेमी घेरा और 410–450 ग्राम।'],
      ['गोलकीपर का गेंद पकड़े रहना', '8 सेकंड से ज़्यादा होने पर दूसरी टीम को कॉर्नर किक।'],
      ['लागू नियम', 'IFAB के Laws of the Game 2026/27, 1 जुलाई 2026 से।'],
    ],
    secs: [
      ['नियम कौन बनाता है', [
        'फ़ुटबॉल के नियमों को Laws of the Game कहते हैं। इन्हें इंटरनेशनल फ़ुटबॉल एसोसिएशन बोर्ड (IFAB) लिखता है, जो 1886 में बना था और जिसके सदस्य ब्रिटेन के चार फ़ुटबॉल संघ और FIFA हैं। कुल 17 नियम (Laws) हैं, मैदान से लेकर कॉर्नर किक तक, और स्कूल के मैदान से वर्ल्ड कप तक यही नियम चलते हैं; कुछ बातें हर प्रतियोगिता पर छोड़ी गई हैं। भारत में यह खेल ऑल इंडिया फ़ुटबॉल फ़ेडरेशन (AIFF) चलाता है।',
        'IFAB हर साल बैठक करता है और नियम बदल सकता है। अभी का संस्करण 2026/27 है, जो 1 जुलाई 2026 से लागू हुआ। कुछ प्रतियोगिताएँ बदलाव पहले से लागू कर सकती हैं, और कुछ बदलाव विकल्प हैं जिन्हें कोई लीग अपनाए या न अपनाए; इसलिए जिस प्रतियोगिता में खेल रहे हैं, उसके नियम ज़रूर देखें।',
      ]],
      ['टीम और सब्स्टीट्यूट', [
        'हर टीम के मैदान पर ज़्यादा से ज़्यादा 11 खिलाड़ी होते हैं, जिनमें एक गोलकीपर होता है। किसी टीम के 7 से कम खिलाड़ी हों, तो मैच न शुरू हो सकता है, न चल सकता है। बड़ी प्रतियोगिताओं में टीम ज़्यादा से ज़्यादा पाँच सब्स्टीट्यूट इस्तेमाल कर सकती है, खेल के सिर्फ़ तीन ठहरावों और हाफ़-टाइम में; दोस्ताना और स्कूल मैचों में दोनों टीमें और रेफ़री मानें तो ज़्यादा भी हो सकते हैं। बाहर गया खिलाड़ी वापस नहीं आ सकता, सिवाय उन प्रतियोगिताओं के जो वापसी की अनुमति देती हैं, जैसे बच्चों और ज़मीनी स्तर की कई लीग।',
        'हर खिलाड़ी को शर्ट, शॉर्ट्स, मोज़े, शिन गार्ड और जूते पहनने होते हैं। शिन गार्ड ज़रूरी हैं, और घड़ी या गहने जैसी कोई ख़तरनाक चीज़ नहीं पहनी जा सकती। दोनों टीमों और रेफ़री के रंग आसानी से अलग दिखने चाहिए, और गोलकीपर बाक़ी सबसे अलग रंग पहनता है।',
      ]],
      ['मैदान और उसकी लाइनें', [
        'मैदान आयताकार होता है। बड़ों के मैच में टचलाइन (लंबी साइड) 90 से 120 मी. और गोल लाइन (छोटी साइड) 45 से 90 मी. होती है; अंतरराष्ट्रीय मैचों में 100 से 110 मी. × 64 से 75 मी., और सबसे आम नाप 105 मी. × 68 मी. है। हाफ़वे लाइन मैदान को दो हिस्सों में बाँटती है, और सेंटर मार्क के चारों ओर 9.15 मी. त्रिज्या का सेंटर सर्कल होता है।',
        'दोनों सिरों पर पेनल्टी एरिया होता है, 16.5 मी. गहरा और 40.32 मी. चौड़ा, और उसके अंदर गोल एरिया, 5.5 मी. गहरा और 18.32 मी. चौड़ा। पेनल्टी मार्क गोल लाइन से 11 मी. दूर होता है, और पेनल्टी एरिया के किनारे का अर्धवृत्त बताता है कि पेनल्टी के समय खिलाड़ियों को कहाँ रहना है: मार्क से 9.15 मी. दूर। गोल 7.32 मी. चौड़ा और 2.44 मी. ऊँचा होता है। लाइनें उसी हिस्से में गिनी जाती हैं जिसे वे घेरती हैं, इसलिए लाइन पर रखी गेंद अंदर मानी जाती है।',
      ]],
      ['गेंद और मैच का समय', [
        'बड़ों के मैच की गेंद साइज़ 5 होती है: घेरा 68 से 70 सेमी और मैच की शुरुआत में वज़न 410 से 450 ग्राम। बच्चे छोटी और हल्की गेंद से खेलते हैं।',
        'मैच में 45-45 मिनट के दो हाफ़ होते हैं। हाफ़-टाइम 15 मिनट से ज़्यादा नहीं हो सकता। हर हाफ़ के अंत में रेफ़री सब्स्टीट्यूशन, चोट, समय की बर्बादी, VAR जाँच और दूसरे ठहरावों के लिए समय जोड़ता है; इसे ऐडेड टाइम या इंजरी टाइम कहते हैं। नॉकआउट मैच में विजेता ज़रूरी हो, तो प्रतियोगिता एक्स्ट्रा टाइम (15-15 मिनट के दो हाफ़) और फिर पेनल्टी शूटआउट रख सकती है, जिसमें हर टीम पाँच किक लेती है और फिर एक-एक, जब तक एक टीम गोल करे और दूसरी न कर पाए।',
      ]],
      ['शुरुआत, दोबारा शुरुआत और गेंद अंदर या बाहर', [
        'खेल सेंटर मार्क से किक-ऑफ़ से शुरू होता है, और उससे सीधा विरोधी के गोल में गोल हो सकता है। गेंद तभी बाहर मानी जाती है जब पूरी गेंद टचलाइन या गोल लाइन पार कर ले, ज़मीन पर या हवा में, या जब रेफ़री खेल रोके। गोल तभी होता है जब पूरी गेंद दोनों पोल के बीच और क्रॉसबार के नीचे से गोल लाइन पार कर ले।',
        'गेंद टचलाइन के बाहर जाए, तो दूसरी टीम थ्रो-इन लेती है: दोनों हाथों से, सिर के पीछे से और ऊपर से, और दोनों पैरों का कुछ हिस्सा लाइन पर या उसके पीछे ज़मीन पर। गोल लाइन के बाहर गेंद आख़िरी बार हमलावर टीम से लगी हो, तो गोल किक, और बचाव करने वाली टीम से लगी हो, तो कॉर्नर किक। जब रेफ़री बिना फ़ाउल के खेल रोके, जैसे चोट पर, तो खेल ड्रॉप्ड बॉल से शुरू होता है, उस टीम के लिए जिसने आख़िरी बार गेंद छुई, या पेनल्टी एरिया में रुका हो तो गोलकीपर के लिए।',
      ]],
      ['ऑफ़साइड, आसान भाषा में', [
        'खिलाड़ी ऑफ़साइड पोज़ीशन में तब होता है जब वह विरोधी के हाफ़ में हो और उसके सिर, शरीर या पैर का कोई हिस्सा गेंद और आख़िरी से दूसरे विरोधी खिलाड़ी (आम तौर पर आख़िरी डिफ़ेंडर, क्योंकि गोलकीपर सबसे पीछे होता है), दोनों से ज़्यादा गोल लाइन के पास हो। हाथ और बाँह नहीं गिने जाते। आख़िरी से दूसरे विरोधी या गेंद के बराबर होना ऑफ़साइड नहीं है।',
        'सिर्फ़ ऑफ़साइड पोज़ीशन में होना ग़लती नहीं है। ग़लती तब बनती है जब साथी के गेंद खेलने या छूने के समय वह खिलाड़ी खेल में शामिल हो: गेंद खेले या छुए, गोलकीपर का रास्ता या नज़र रोके, विरोधी से भिड़े, या रिबाउंड से फ़ायदा उठाए। गोल किक, थ्रो-इन और कॉर्नर किक से ऑफ़साइड नहीं होता। सज़ा: जहाँ ग़लती हुई, वहाँ से दूसरी टीम को इनडायरेक्ट फ़्री किक।',
      ]],
      ['फ़ाउल, हैंडबॉल और फ़्री किक', [
        'डायरेक्ट फ़्री किक तब मिलती है जब कोई खिलाड़ी विरोधी को लापरवाही से, बेपरवाही से या ज़रूरत से ज़्यादा ताक़त से लात मारे, टाँग अड़ाए, धक्का दे, टकराए, मारे, उस पर कूदे या टैकल करे, विरोधी को पकड़े, किसी पर थूके या गेंद को हाथ लगाए। अगर डिफ़ेंडर अपने ही पेनल्टी एरिया में इनमें से कोई ग़लती करे, तो पेनल्टी किक मिलती है।',
        'हैंडबॉल तब ग़लती है जब खिलाड़ी जान-बूझकर हाथ या बाँह से गेंद छुए, या बाँह से अपने शरीर को अस्वाभाविक रूप से बड़ा करे और गेंद उससे लगे। कंधे से बगल के निचले हिस्से तक बाँह नहीं मानी जाती। कुछ ग़लतियों पर इनडायरेक्ट फ़्री किक मिलती है, जैसे बिना टक्कर के ख़तरनाक ढंग से खेलना, बिना टक्कर के रास्ता रोकना, या साथी के पैर से पीछे भेजी गेंद गोलकीपर का हाथ से पकड़ना; इनडायरेक्ट फ़्री किक से गोल तभी गिना जाता है जब कोई और खिलाड़ी गेंद छुए। हर फ़्री किक पर विरोधी 9.15 मी. दूर रहते हैं, और जब तीन या ज़्यादा डिफ़ेंडर दीवार बनाएँ, तो हमलावर खिलाड़ी उससे कम से कम 1 मी. दूर रहते हैं।',
      ]],
      ['पीला और लाल कार्ड', [
        'पीला कार्ड चेतावनी है। यह दिखाया जाता है ग़लत खेल भावना पर (जैसे लापरवाह टैकल, रेफ़री को धोखा देने के लिए गिरना, या फ़ाउल से अच्छा हमला रोकना), रेफ़री के फ़ैसले पर बहस, बार-बार ग़लती, दोबारा शुरुआत में देरी, फ़्री किक पर दूरी न रखना, और रेफ़री की अनुमति के बिना मैदान में आने या जाने पर। एक मैच में दो पीले कार्ड मतलब लाल कार्ड।',
        'लाल कार्ड पर खिलाड़ी बाहर भेजा जाता है और टीम एक खिलाड़ी कम के साथ खेलती है। यह दिखाया जाता है गंभीर फ़ाउल, हिंसक बर्ताव, काटने या थूकने, हाथ से पक्का गोल रोकने, गाली-गलौज या अपमानजनक इशारे, और दूसरे पीले कार्ड पर। जब डिफ़ेंडर अपने पेनल्टी एरिया में गेंद खेलने की कोशिश करते हुए फ़ाउल से पक्का गोल का मौक़ा रोके, तो पेनल्टी मिलती है पर कार्ड पीला होता है, लाल नहीं।',
      ]],
      ['पेनल्टी किक', [
        'गेंद पेनल्टी मार्क पर रखी जाती है। गोलकीपर किक लगने तक गोल लाइन पर, दोनों पोल के बीच, किक लेने वाले की ओर मुँह करके रहता है, और उसके कम से कम एक पैर का कुछ हिस्सा लाइन को छूता या उसकी सीध में होता है। बाक़ी सब खिलाड़ी पेनल्टी एरिया के बाहर, पेनल्टी मार्क के पीछे और उससे कम से कम 9.15 मी. दूर रहते हैं। किक लेने वाला गेंद आगे की ओर मारता है और जब तक कोई दूसरा खिलाड़ी गेंद न छुए, उसे दोबारा नहीं खेल सकता।',
      ]],
      ['गोलकीपर के नियम', [
        'गोलकीपर सिर्फ़ अपने पेनल्टी एरिया के अंदर गेंद हाथ से पकड़ सकता है। उसके बाहर वह बाक़ी खिलाड़ियों जैसा है। जब साथी जान-बूझकर पैर से गेंद पीछे भेजे, या साथी के थ्रो-इन से सीधी गेंद आए, तो गोलकीपर उसे हाथ से नहीं उठा सकता।',
        '2025/26 से अगर गोलकीपर 8 सेकंड से ज़्यादा गेंद हाथ में रखे, तो दूसरी टीम को कॉर्नर किक मिलती है, उस तरफ़ से जहाँ गोलकीपर था। रेफ़री आख़िरी पाँच सेकंड हाथ उठाकर गिनता है, ताकि गोलकीपर गिनती देख सके। इस बदलाव से पहले सज़ा इनडायरेक्ट फ़्री किक थी और रेफ़री इसे शायद ही कभी देते थे।',
      ]],
      ['2026/27 में क्या नया है', [
        '2026/27 के नियमों में समय की बर्बादी रोकने और खेल को चलता रखने के लिए कई बदलाव हैं। जब थ्रो-इन या गोल किक में जान-बूझकर देरी हो, तो रेफ़री पाँच सेकंड की दिखने वाली उलटी गिनती शुरू कर सकता है। गिनती ख़त्म होने पर भी गेंद खेल में न हो, तो देर वाला थ्रो-इन दूसरी टीम को मिलता है, और देर वाली गोल किक दूसरी टीम के लिए कॉर्नर किक बन जाती है।',
        'बदला गया खिलाड़ी बोर्ड दिखने के 10 सेकंड के अंदर मैदान छोड़े; ऐसा न हो, तो नया खिलाड़ी खेल के एक मिनट बाद वाले पहले ठहराव पर ही आ सकता है, यानी टीम कुछ देर कम खिलाड़ियों से खेलती है। जिन खिलाड़ियों का मैदान पर चोट का इलाज हो, या जिनकी चोट के लिए खेल रोका जाए, उन्हें बाहर जाकर खेल दोबारा शुरू होने के एक मिनट बाद तक बाहर रहना होता है; गोलकीपर जैसी कुछ छूट हैं। VAR अब यह भी जाँच सकता है: साफ़ ग़लत दूसरे पीले कार्ड से मिला लाल कार्ड, ग़लत खिलाड़ी को कार्ड, और जहाँ प्रतियोगिता अनुमति दे, साफ़ ग़लत दिया गया कॉर्नर, अगर तुरंत सुधारा जा सके। "सिर्फ़ कप्तान ही रेफ़री से बात करे" वाला नियम 1 जुलाई 2027 से सभी प्रतियोगिताओं में ज़रूरी होगा।',
      ]],
      ['VAR संक्षेप में', [
        'वीडियो असिस्टेंट रेफ़री (VAR) रीप्ले देखता है और रेफ़री को सिर्फ़ साफ़ और बड़ी ग़लतियों या छूट गई गंभीर घटनाओं पर सलाह दे सकता है, चार तरह के फ़ैसलों में: गोल, पेनल्टी, सीधा लाल कार्ड और ग़लत पहचान, और ऊपर बताई नई जाँचें। आख़िरी फ़ैसला हमेशा रेफ़री का होता है, कभी-कभी मैदान के किनारे स्क्रीन पर रीप्ले देखकर। स्कूल और ज़्यादातर स्थानीय मैचों में VAR नहीं होता।',
      ]],
    ],
    quizH: 'ऑफ़साइड, फ़ाउल या सही? ख़ुद को परखें',
    quiz: [
      ['पास के समय स्ट्राइकर आख़िरी से दूसरे डिफ़ेंडर के बराबर है। ऑफ़साइड?', 'नहीं। आख़िरी से दूसरे विरोधी के बराबर होना ऑफ़साइड नहीं है।'],
      ['थ्रो-इन से सीधी गेंद ऐसे खिलाड़ी को मिली जो सब डिफ़ेंडरों के पीछे है। ऑफ़साइड?', 'नहीं। थ्रो-इन, गोल किक और कॉर्नर किक से ऑफ़साइड नहीं होता।'],
      ['गोलकीपर ने 10 सेकंड तक गेंद हाथ में रखी। खेल कैसे शुरू होगा?', 'दूसरी टीम को कॉर्नर किक, 2025/26 से लागू नियम के अनुसार।'],
      ['डिफ़ेंडर ने पेनल्टी एरिया में गेंद छीनने की कोशिश में फ़ाउल करके पक्का गोल रोका। कौन-सा कार्ड?', 'पेनल्टी किक और पीला कार्ड। गेंद खेलने की कोशिश न होती, तो लाल कार्ड।'],
      ['रेफ़री की पाँच सेकंड की गिनती ख़त्म होने तक गोल किक नहीं ली गई। क्या होगा?', '2026/27 के नियमों में दूसरी टीम को कॉर्नर किक।'],
      ['एक ही मैच में खिलाड़ी को दूसरा पीला कार्ड मिला। क्या होगा?', 'वह लाल कार्ड बन जाता है और खिलाड़ी बाहर भेजा जाता है।'],
    ],
    faqH: 'अक्सर पूछे जाने वाले सवाल',
    faq: [
      ['फ़ुटबॉल टीम में कितने खिलाड़ी होते हैं?', 'मैदान पर 11, गोलकीपर सहित। बड़ी प्रतियोगिताओं में पाँच सब्स्टीट्यूट तक। किसी टीम के 7 से कम खिलाड़ी हों, तो मैच नहीं चल सकता।'],
      ['फ़ुटबॉल के मैदान का नाप कितना होता है?', 'बड़ों के लिए लंबाई 90–120 मी. और चौड़ाई 45–90 मी.; सबसे आम 105 मी. × 68 मी.। पेनल्टी एरिया 16.5 मी. गहरा और गोल 7.32 मी. × 2.44 मी.।'],
      ['फ़ुटबॉल मैच कितने समय का होता है?', '45-45 मिनट के दो हाफ़, बीच में 15 मिनट तक का ब्रेक, साथ में ऐडेड टाइम। नॉकआउट मैच में 30 मिनट का एक्स्ट्रा टाइम और फिर पेनल्टी हो सकती है।'],
      ['ऑफ़साइड आसान शब्दों में क्या है?', 'साथी के पास देते समय खिलाड़ी विरोधी के हाफ़ में हो और गेंद तथा आख़िरी से दूसरे डिफ़ेंडर, दोनों से ज़्यादा गोल लाइन के पास हो, और फिर खेल में हिस्सा ले, तो ऑफ़साइड।'],
      ['गोलकीपर का 8 सेकंड वाला नियम क्या है?', 'गोलकीपर 8 सेकंड से ज़्यादा गेंद हाथ में नहीं रख सकता। रखे, तो दूसरी टीम को कॉर्नर किक मिलती है।'],
      ['2026/27 में फ़ुटबॉल के नियमों में क्या बदला?', 'देर वाले थ्रो-इन और गोल किक पर पाँच सेकंड की गिनती, बदले गए खिलाड़ी के लिए 10 सेकंड की सीमा, चोटिल खिलाड़ी एक मिनट बाहर, और VAR की नई जाँचें (दूसरा पीला कार्ड, ग़लत खिलाड़ी, ग़लत कॉर्नर)।'],
    ],
    srcH: 'स्रोत (1 जनवरी 2027 को जाँचे)',
    src: 'IFAB Laws of the Game 2026/27 और IFAB का "Law changes 26/27" पेज; IFAB सर्कुलर 32 (उलटी गिनती); IFAB की 140वीं AGM (28 फ़रवरी 2026) पर FIFA की प्रेस रिलीज़; The FA के Law 1 पेज (मैदान, गोल, गेंद)। प्रतियोगिता अपने विकल्प जोड़ सकती है, जैसे सब्स्टीट्यूट की संख्या।',
    more: 'और खेलों के नियम',
  },
  hinglish: {
    title: 'Football Ke Rules: Offside, Foul, Cards, 2026/27 | NextGrade',
    desc: 'Football ke rules aasaan bhasha mein: 11 players, ground ka size, match time, offside, foul, handball, yellow aur red card, penalty, VAR aur 2026/27 ke naye rules.',
    h1: '⚽ Football ke rules aasaan bhasha mein',
    lead: 'Naye fan, PE student aur school team ke liye sab kuchh: ground kitna bada hai, match kitni der chalta hai, offside ka asli matlab, kis foul par card milta hai, aur 2026/27 ke rules mein kya naya hai. 1 January 2027 ko check kiya gaya.',
    crumbs: ['Home', 'Khelon ke rules'],
    hub: 'Offside, foul, card, penalty aur 2026/27 ke badlaav',
    svg: { alt: 'Upar se dekha gaya football ground: halfway line, centre circle, penalty area, goal area, penalty mark aur goal', size: 'Udaharan: 105 m × 68 m (lambai 90–120 m, chaudai 45–90 m)', half: 'Halfway line', pa: 'Penalty area', mark: 'Penalty mark (11 m)', circle: 'Circle 9.15 m', goal: 'Goal 7.32 m' },
    quickH: 'Jhatpat jawaab',
    quick: [
      ['Players', 'Har team mein 11, jinmein ek goalkeeper; 7 se kam players hone par match nahi chal sakta.'],
      ['Match time', '45-45 minute ke do half, beech mein zyada se zyada 15 minute ka break.'],
      ['Goal', '7.32 m chauda aur 2.44 m ooncha.'],
      ['Ball', 'Size 5: bado ke liye 68–70 cm ghera aur 410–450 gram.'],
      ['Goalkeeper ka ball pakde rehna', '8 second se zyada hone par doosri team ko corner kick.'],
      ['Laagu rules', 'IFAB ke Laws of the Game 2026/27, 1 July 2026 se.'],
    ],
    secs: [
      ['Rules kaun banata hai', [
        'Football ke rules ko Laws of the Game kehte hain. Inhe International Football Association Board (IFAB) likhta hai, jo 1886 mein bana tha aur jiske members Britain ke chaar football sangh aur FIFA hain. Kul 17 Laws hain, ground se lekar corner kick tak, aur school ke ground se World Cup tak yahi rules chalte hain; kuchh baatein har competition par chhodi gayi hain. Bharat mein yeh khel All India Football Federation (AIFF) chalata hai.',
        'IFAB har saal meeting karta hai aur rules badal sakta hai. Abhi ka edition 2026/27 hai, jo 1 July 2026 se laagu hua. Kuchh competitions badlaav pehle se laagu kar sakti hain, aur kuchh badlaav option hain jinhe koi league apnaye ya na apnaye; isliye jis competition mein khel rahe hain, uske rules zaroor dekhein.',
      ]],
      ['Team aur substitutes', [
        'Har team ke ground par zyada se zyada 11 players hote hain, jinmein ek goalkeeper hota hai. Kisi team ke 7 se kam players hon, to match na shuru ho sakta hai, na chal sakta hai. Badi competitions mein team zyada se zyada paanch substitute use kar sakti hai, khel ke sirf teen thehraav aur half-time mein; friendly aur school matches mein dono teams aur referee maanein to zyada bhi ho sakte hain. Bahar gaya player wapas nahi aa sakta, siwaay un competitions ke jo wapsi allow karti hain, jaise bachchon aur grassroots ki kai leagues.',
        'Har player ko shirt, shorts, moze, shin guard aur joote pehanne hote hain. Shin guard zaroori hain, aur ghadi ya gehne jaisi koi khatarnaak cheez nahi pehni ja sakti. Dono teams aur referee ke rang aasaani se alag dikhne chahiye, aur goalkeeper baaki sabse alag rang pehenta hai.',
      ]],
      ['Ground aur uski lines', [
        'Ground rectangle hota hai. Bado ke match mein touchline (lambi side) 90 se 120 m aur goal line (chhoti side) 45 se 90 m hoti hai; international matches mein 100 se 110 m × 64 se 75 m, aur sabse aam size 105 m × 68 m hai. Halfway line ground ko do hisson mein baant-ti hai, aur centre mark ke chaaron taraf 9.15 m radius ka centre circle hota hai.',
        'Dono siron par penalty area hota hai, 16.5 m gehra aur 40.32 m chauda, aur uske andar goal area, 5.5 m gehra aur 18.32 m chauda. Penalty mark goal line se 11 m door hota hai, aur penalty area ke kinare ka arc batata hai ki penalty ke time players ko kahan rehna hai: mark se 9.15 m door. Goal 7.32 m chauda aur 2.44 m ooncha hota hai. Lines usi hisse mein gini jaati hain jise woh gherti hain, isliye line par rakhi ball andar maani jaati hai.',
      ]],
      ['Ball aur match ka time', [
        'Bado ke match ki ball size 5 hoti hai: ghera 68 se 70 cm aur match ki shuruaat mein wazan 410 se 450 gram. Bachche chhoti aur halki ball se khelte hain.',
        'Match mein 45-45 minute ke do half hote hain. Half-time 15 minute se zyada nahi ho sakta. Har half ke end mein referee substitution, chot, time barbaadi, VAR check aur doosre thehraav ke liye time jodta hai; ise added time ya injury time kehte hain. Knockout match mein winner zaroori ho, to competition extra time (15-15 minute ke do half) aur phir penalty shootout rakh sakti hai, jismein har team paanch kick leti hai aur phir ek-ek, jab tak ek team goal kare aur doosri na kar paaye.',
      ]],
      ['Shuruaat, dobara shuruaat aur ball andar ya bahar', [
        'Khel centre mark se kick-off se shuru hota hai, aur usse seedha virodhi ke goal mein goal ho sakta hai. Ball tabhi bahar maani jaati hai jab poori ball touchline ya goal line paar kar le, zameen par ya hawa mein, ya jab referee khel roke. Goal tabhi hota hai jab poori ball dono poles ke beech aur crossbar ke neeche se goal line paar kar le.',
        'Ball touchline ke bahar jaaye, to doosri team throw-in leti hai: dono haathon se, sir ke peechhe se aur upar se, aur dono pairon ka kuchh hissa line par ya uske peechhe zameen par. Goal line ke bahar ball aakhri baar attacking team se lagi ho, to goal kick, aur defending team se lagi ho, to corner kick. Jab referee bina foul ke khel roke, jaise chot par, to khel dropped ball se shuru hota hai, us team ke liye jisne aakhri baar ball chhui, ya penalty area mein ruka ho to goalkeeper ke liye.',
      ]],
      ['Offside, aasaan bhasha mein', [
        'Player offside position mein tab hota hai jab woh virodhi ke half mein ho aur uske sir, shareer ya pair ka koi hissa ball aur aakhri se doosre virodhi player (aam taur par aakhri defender, kyunki goalkeeper sabse peechhe hota hai), dono se zyada goal line ke paas ho. Haath aur baanh nahi gine jaate. Aakhri se doosre virodhi ya ball ke barabar hona offside nahi hai.',
        'Sirf offside position mein hona galti nahi hai. Galti tab banti hai jab saathi ke ball khelne ya chhoone ke time woh player khel mein shaamil ho: ball khele ya chhuye, goalkeeper ka raasta ya nazar roke, virodhi se bhide, ya rebound se fayda uthaye. Goal kick, throw-in aur corner kick se offside nahi hota. Saza: jahan galti hui, wahan se doosri team ko indirect free kick.',
      ]],
      ['Foul, handball aur free kick', [
        'Direct free kick tab milti hai jab koi player virodhi ko laaparwaahi se, beparwaahi se ya zaroorat se zyada taaqat se laat maare, taang adaaye, dhakka de, takraaye, maare, us par koode ya tackle kare, virodhi ko pakde, kisi par thooke ya ball ko haath lagaye. Agar defender apne hi penalty area mein inmein se koi galti kare, to penalty kick milti hai.',
        'Handball tab galti hai jab player jaan-boojh kar haath ya baanh se ball chhuye, ya baanh se apne shareer ko asvaabhaavik roop se bada kare aur ball usse lage. Kandhe se bagal ke nichle hisse tak baanh nahi maani jaati. Kuchh galtiyon par indirect free kick milti hai, jaise bina takkar ke khatarnaak dhang se khelna, bina takkar ke raasta rokna, ya saathi ke pair se peechhe bheji ball goalkeeper ka haath se pakadna; indirect free kick se goal tabhi gina jaata hai jab koi aur player ball chhuye. Har free kick par virodhi 9.15 m door rehte hain, aur jab teen ya zyada defenders deewar banayein, to attacking players usse kam se kam 1 m door rehte hain.',
      ]],
      ['Yellow aur red card', [
        'Yellow card chetaavni hai. Yeh dikhaya jaata hai galat khel bhaavna par (jaise laaparwaah tackle, referee ko dhokha dene ke liye girna, ya foul se achha attack rokna), referee ke faisle par behas, baar-baar galti, dobara shuruaat mein deri, free kick par doori na rakhna, aur referee ki permission ke bina ground mein aane ya jaane par. Ek match mein do yellow card matlab red card.',
        'Red card par player bahar bheja jaata hai aur team ek player kam ke saath khelti hai. Yeh dikhaya jaata hai gambhir foul, hinsak bartaav, kaatne ya thookne, haath se pakka goal rokne, gaali-galauch ya apmaanjanak ishaare, aur doosre yellow card par. Jab defender apne penalty area mein ball khelne ki koshish karte hue foul se pakka goal ka mauka roke, to penalty milti hai par card yellow hota hai, red nahi.',
      ]],
      ['Penalty kick', [
        'Ball penalty mark par rakhi jaati hai. Goalkeeper kick lagne tak goal line par, dono poles ke beech, kick lene wale ki taraf munh karke rehta hai, aur uske kam se kam ek pair ka kuchh hissa line ko chhoota ya uski seedh mein hota hai. Baaki sab players penalty area ke bahar, penalty mark ke peechhe aur usse kam se kam 9.15 m door rehte hain. Kick lene wala ball aage ki taraf maarta hai aur jab tak koi doosra player ball na chhuye, use dobara nahi khel sakta.',
      ]],
      ['Goalkeeper ke rules', [
        'Goalkeeper sirf apne penalty area ke andar ball haath se pakad sakta hai. Uske bahar woh baaki players jaisa hai. Jab saathi jaan-boojh kar pair se ball peechhe bheje, ya saathi ke throw-in se seedhi ball aaye, to goalkeeper use haath se nahi utha sakta.',
        '2025/26 se agar goalkeeper 8 second se zyada ball haath mein rakhe, to doosri team ko corner kick milti hai, us taraf se jahan goalkeeper tha. Referee aakhri paanch second haath utha kar ginta hai, taaki goalkeeper ginti dekh sake. Is badlaav se pehle saza indirect free kick thi aur referee ise shayad hi kabhi dete the.',
      ]],
      ['2026/27 mein kya naya hai', [
        '2026/27 ke rules mein time barbaadi rokne aur khel ko chalta rakhne ke liye kai badlaav hain. Jab throw-in ya goal kick mein jaan-boojh kar deri ho, to referee paanch second ki dikhne wali ulti ginti shuru kar sakta hai. Ginti khatam hone par bhi ball khel mein na ho, to deri wala throw-in doosri team ko milta hai, aur deri wali goal kick doosri team ke liye corner kick ban jaati hai.',
        'Badla gaya player board dikhne ke 10 second ke andar ground chhode; aisa na ho, to naya player khel ke ek minute baad wale pehle thehraav par hi aa sakta hai, yaani team kuchh der kam players se khelti hai. Jin players ka ground par chot ka ilaaj ho, ya jinki chot ke liye khel roka jaaye, unhe bahar jaakar khel dobara shuru hone ke ek minute baad tak bahar rehna hota hai; goalkeeper jaisi kuchh chhoot hain. VAR ab yeh bhi check kar sakta hai: saaf galat doosre yellow card se mila red card, galat player ko card, aur jahan competition allow kare, saaf galat diya gaya corner, agar turant sudhaara ja sake. "Sirf captain hi referee se baat kare" wala rule 1 July 2027 se sabhi competitions mein zaroori hoga.',
      ]],
      ['VAR sankshep mein', [
        'Video assistant referee (VAR) replay dekhta hai aur referee ko sirf saaf aur badi galtiyon ya chhoot gayi gambhir ghatnaon par salaah de sakta hai, chaar tarah ke faislon mein: goal, penalty, seedha red card aur galat pehchaan, aur upar batayi nayi jaanch. Aakhri faisla hamesha referee ka hota hai, kabhi-kabhi ground ke kinare screen par replay dekh kar. School aur zyadatar local matches mein VAR nahi hota.',
      ]],
    ],
    quizH: 'Offside, foul ya sahi? Khud ko parkhein',
    quiz: [
      ['Pass ke time striker aakhri se doosre defender ke barabar hai. Offside?', 'Nahi. Aakhri se doosre virodhi ke barabar hona offside nahi hai.'],
      ['Throw-in se seedhi ball aise player ko mili jo sab defenders ke peechhe hai. Offside?', 'Nahi. Throw-in, goal kick aur corner kick se offside nahi hota.'],
      ['Goalkeeper ne 10 second tak ball haath mein rakhi. Khel kaise shuru hoga?', 'Doosri team ko corner kick, 2025/26 se laagu rule ke mutabik.'],
      ['Defender ne penalty area mein ball chheenne ki koshish mein foul karke pakka goal roka. Kaun sa card?', 'Penalty kick aur yellow card. Ball khelne ki koshish na hoti, to red card.'],
      ['Referee ki paanch second ki ginti khatam hone tak goal kick nahi li gayi. Kya hoga?', '2026/27 ke rules mein doosri team ko corner kick.'],
      ['Ek hi match mein player ko doosra yellow card mila. Kya hoga?', 'Woh red card ban jaata hai aur player bahar bheja jaata hai.'],
    ],
    faqH: 'Aksar poochhe jaane wale sawaal',
    faq: [
      ['Football team mein kitne players hote hain?', 'Ground par 11, goalkeeper samet. Badi competitions mein paanch substitute tak. Kisi team ke 7 se kam players hon, to match nahi chal sakta.'],
      ['Football ground ka size kitna hota hai?', 'Bado ke liye lambai 90–120 m aur chaudai 45–90 m; sabse aam 105 m × 68 m. Penalty area 16.5 m gehra aur goal 7.32 m × 2.44 m.'],
      ['Football match kitne time ka hota hai?', '45-45 minute ke do half, beech mein 15 minute tak ka break, saath mein added time. Knockout match mein 30 minute ka extra time aur phir penalty ho sakti hai.'],
      ['Offside aasaan shabdon mein kya hai?', 'Saathi ke pass dete time player virodhi ke half mein ho aur ball aur aakhri se doosre defender, dono se zyada goal line ke paas ho, aur phir khel mein hissa le, to offside.'],
      ['Goalkeeper ka 8 second wala rule kya hai?', 'Goalkeeper 8 second se zyada ball haath mein nahi rakh sakta. Rakhe, to doosri team ko corner kick milti hai.'],
      ['2026/27 mein football ke rules mein kya badla?', 'Deri wale throw-in aur goal kick par paanch second ki ginti, badle gaye player ke liye 10 second ki seema, chotil player ek minute bahar, aur VAR ki nayi jaanch (doosra yellow card, galat player, galat corner).'],
    ],
    srcH: 'Sources (1 January 2027 ko check kiye)',
    src: 'IFAB Laws of the Game 2026/27 aur IFAB ka "Law changes 26/27" page; IFAB circular 32 (ulti ginti); IFAB ki 140vi AGM (28 February 2026) par FIFA ki press release; The FA ke Law 1 pages (ground, goal, ball). Competition apne options jod sakti hai, jaise substitutes ki sankhya.',
    more: 'Aur khelon ke rules',
  },
};

export const FOOTBALL_LANGS = ['hi', 'en', 'hinglish'];
export const FOOTBALL_PATH = '/khel/football-rules/';

export function footballPage(code, { esc, P, L }) {
  const t = T[code]; if (!t) return null;
  const quick = `<h2>${esc(t.quickH)}</h2><div class="table-wrap"><table class="months"><tbody>${t.quick.map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</tbody></table></div>`;
  const secs = t.secs.map(([h, ps], i) => `<h2>${esc(h)}</h2>${i === 2 ? PITCH_SVG(t.svg) : ''}${ps.map((p) => `<p>${esc(p)}</p>`).join('')}${i === 5 ? '<div class="ad" aria-hidden="true"></div>' : ''}`).join('\n');
  const det = (a) => `<div class="faq">${a.map(([q, x]) => `<details><summary>${esc(q)}</summary><p>${esc(x)}</p></details>`).join('')}</div>`;
  const body = `<article class="wrap narrow article">
<p class="crumbs"><a href="${P(L, '/')}">${esc(t.crumbs[0])}</a> › <a href="${P(L, '/khel/')}">${esc(t.crumbs[1])}</a> › ⚽</p>
<h1>${esc(t.h1)}</h1>
<p class="lead">${esc(t.lead)}</p>
${quick}
${secs}
<h2>${esc(t.quizH)}</h2>${det(t.quiz)}
<h2>${esc(t.faqH)}</h2>${det(t.faq)}
<h2>${esc(t.srcH)}</h2><p><small>${esc(t.src)}</small></p>
<p><a class="btn btn-ghost" href="${P(L, '/khel/')}">${esc(t.more)} →</a></p>
</article>`;
  return { path: FOOTBALL_PATH, title: t.title, description: t.desc, h1: t.h1.replace(/^\S+\s/, ''), hub: t.hub, body, faq: t.faq.map(([q, a]) => ({ q, a })) };
}
