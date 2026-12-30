// Cricket rules guide (/khel/cricket-rules/), 29 Dec 2026, plan traffic/PLAN-PAGES-2027-01.md step 8 (user's idea).
// Facts: MY-PLANS/traffic/FACTS-CRICKET-RULES.md (checked 29 Dec 2026): MCC Laws of Cricket 2017 Code 4th edition
// (in force 1 Oct 2026), ICC men's Test/ODI/T20I playing conditions (Oct 2026), IPL items from news reports only
// (marked "as reported"). Own words and own SVG; never copy rule text. hi + en first; hinglish later.
// Items left out because unconfirmed: concussion list size, IPL time-out windows, boundary sizes, women's ball weight.

export const CRICKET_CHECKED = '2026-12-29';

const PITCH_SVG = (t) => `<svg viewBox="0 0 640 230" role="img" aria-label="${t.alt}" style="width:100%;max-width:680px;height:auto;display:block;margin:12px auto;background:#e9f3e1;border-radius:12px">
<rect x="40" y="60" width="560" height="110" fill="#d9c48f" stroke="#a88f55"/>
<g stroke="#fff" stroke-width="3">
<line x1="80" y1="60" x2="80" y2="170"/><line x1="560" y1="60" x2="560" y2="170"/>
<line x1="118" y1="50" x2="118" y2="180"/><line x1="522" y1="50" x2="522" y2="180"/>
<line x1="80" y1="88" x2="118" y2="88"/><line x1="80" y1="142" x2="118" y2="142"/>
<line x1="522" y1="88" x2="560" y2="88"/><line x1="522" y1="142" x2="560" y2="142"/>
</g>
<g fill="#7a4a1e"><rect x="76" y="104" width="8" height="22" rx="2"/><rect x="556" y="104" width="8" height="22" rx="2"/></g>
<g font-family="Inter, 'Noto Sans Devanagari', sans-serif" font-size="15" fill="#2b2b2b">
<text x="320" y="158" text-anchor="middle">${t.len}</text>
<text x="80" y="36" text-anchor="middle">${t.bowl}</text><text x="560" y="36" text-anchor="middle">${t.bowl}</text>
<text x="132" y="204">${t.pop}</text>
<text x="80" y="224" text-anchor="middle">${t.stumps}</text>
<text x="600" y="204" text-anchor="end">${t.ret}</text>
</g>
<g stroke="#2b2b2b" stroke-width="1.2" fill="none"><path d="M150 138 H490" marker-end="url(#a)" marker-start="url(#a)"/><path d="M80 42 V58"/><path d="M560 42 V58"/><path d="M118 182 L128 192"/><path d="M80 208 V128"/><path d="M541 144 V188"/></g>
<defs><marker id="a" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10z" fill="#2b2b2b"/></marker></defs>
</svg>`;

const T = {
  en: {
    path: '/khel/cricket-rules/',
    title: 'Cricket Rules Explained Simply — Wide, No Ball, Free Hit, LBW, DRS (2026 Laws, IPL) | NextGrade',
    desc: 'All the rules of cricket in plain English: 11 players, overs, wide, no ball, free hit, extras, the 9 ways to get out, LBW, DRS, powerplay, super over, DLS and IPL rules, with the October 2026 law changes.',
    h1: '🏏 Cricket rules explained simply',
    lead: 'Every rule a new fan or a school student needs, in plain words: what a wide and a no ball are, when a batter is out, how LBW and DRS work, and how the IPL differs. Checked against the official rulebooks on 29 December 2026.',
    crumbs: ['Home', 'Game rules'],
    svg: { alt: 'Top view of a cricket pitch with creases and stumps', len: 'Pitch: 22 yards (20.12 m)', bowl: 'Bowling crease', pop: 'Popping crease (4 ft ahead)', ret: 'Return crease', stumps: 'Stumps' },
    quickH: 'Quick answers',
    quick: [
      ['Players', '11 per side; only 11 can field at once.'],
      ['Balls in an over', '6 legal balls. Wides and no balls are bowled again.'],
      ['Wide', '1 run to the batting side and one more ball.'],
      ['No ball', '1 run, one more ball, and in ODIs and T20Is the next ball is a free hit.'],
      ['Ways to get out', '9 in the Laws, plus "retired out".'],
      ['Pitch length', '22 yards (20.12 m) between the two sets of stumps.'],
    ],
    secs: [
      ['Three rulebooks: Laws, ICC and IPL', [
        'Cricket has one basic rulebook, the Laws of Cricket, written by the MCC in London. The current version is the 2017 Code, 4th edition, in force from 1 October 2026 with 73 changes. On top of it, the ICC publishes playing conditions for Tests, ODIs and T20 internationals, and leagues such as the IPL publish their own. When they differ, the playing conditions of that match win. That is why the answer to "how long does a new batter get?" is three minutes in the Laws, two minutes in an ODI and ninety seconds in a T20I.',
      ]],
      ['The team and the field', [
        'Each side has 11 players, one of them the captain. A substitute can field for an injured or ill player but cannot bat, bowl or captain. In international cricket a player with a concussion can be replaced by a like-for-like player named before the match, and must then rest for at least 7 days.',
        'The pitch is the strip in the middle: 22 yards long and 10 feet wide. At each end stand three stumps with two bails on top; together they are the wicket, 9 inches wide and 28 inches high. The line through the stumps is the bowling crease. Four feet in front of it is the popping crease: a batter is safe only when bat or body is grounded behind it, and the bowler\'s front foot must land with some part behind it. The two return creases at the sides mark how wide the bowler may go.',
      ]],
      ['Overs and formats', [
        'An over is six legal balls from one end; the next over is bowled from the other end by a different bowler. A Test has two innings per side over up to five days with at least 90 overs a day. An ODI has 50 overs per side and each bowler may bowl at most 10. A T20 has 20 overs per side and each bowler may bowl at most 4. Since 2025–26 a 60-second stop clock runs between overs in all three formats: the fielding side gets two warnings in an innings, and every later delay costs 5 runs.',
      ]],
      ['Wide ball', [
        'A ball is a wide when the batter, standing in a normal position, could not reach it with a normal shot. From 1 October 2026 the Laws also call a ball a wide if it bounces and goes over the head of the batter standing upright; before that it was a no ball. It is not a wide if the batter\'s own movement takes the ball out of reach, or if the ball touches the bat or body.',
        'A wide gives 1 run to the batting side and does not count as one of the six balls. Any runs the batters take, or a boundary, are added as wides, so a wide that runs to the rope is 5 wides. A batter can be out on a wide only by stumping, run out, hit wicket or obstructing the field. In ODIs and T20Is umpires are told to judge wides very strictly, which is why balls going down the leg side are usually called wide in white-ball cricket.',
      ]],
      ['No ball and free hit', [
        'The most common no ball is the front-foot one: some part of the bowler\'s front foot must land behind the popping crease. Other no balls: the back foot touching the return crease, a full toss above waist height (a beamer), the ball bouncing more than twice or rolling along the ground, throwing instead of bowling, more than two fielders behind square on the leg side, the keeper moving in front of the stumps too early, or more bouncers in an over than allowed (1 in T20Is, 2 in ODIs and Tests).',
        'A no ball gives 1 run plus anything scored off it, and the ball is bowled again. On a no ball a batter can be out only by run out, hitting the ball twice or obstructing the field. In ODIs and T20Is the next ball after any kind of no ball is a free hit: the batter cannot be bowled, caught, LBW or stumped, only run out, hit the ball twice or obstruct the field. If the free-hit ball is itself a wide or no ball, the free hit carries on to the next ball. There are no free hits in Test cricket.',
      ]],
      ['Extras: byes, leg byes and penalty runs', [
        'Runs that do not come off the bat are extras. A bye is a run taken when the ball misses both bat and body. A leg bye is a run taken after the ball hits the batter\'s body, but only if the batter tried to play a shot or tried to get out of the way; otherwise the runs do not count. Wides and no balls are also extras.',
        'Penalty runs come in fives. The batting side gets 5 if the ball hits a fielder\'s helmet lying on the ground, if a fielder stops the ball with a cap or anything else that is not part of the body, for ball tampering or fake fielding, and in ICC matches if a fielder uses saliva on the ball. The fielding side gets 5 if the batters deliberately run short.',
      ]],
      ['The 9 ways to get out', [
        'Bowled: the ball hits the stumps and knocks off a bail. Caught: a fielder catches the ball off the bat before it touches the ground. LBW: the ball would have hit the stumps but hits the batter\'s body first (see below). Run out: the wicket is broken while the batter is out of the crease during a run; this now includes the bowler running out a non-striker who leaves early, the dismissal once called "Mankading". Stumped: the keeper breaks the wicket while the batter is out of the crease and not trying a run. Hit wicket: the batter knocks the stumps while playing the ball or setting off. Hit the ball twice: striking the ball again on purpose, except to protect the stumps. Obstructing the field: blocking a fielder on purpose; since 2017 this includes handling the ball, and from 2026 throwing the bat at the ball. Timed out: the next batter is not ready in time.',
        'Retired out is the tenth way a batter\'s innings can end: a batter who walks off for any reason other than injury or illness and does not come back is out. After a catch, the new batter now always takes strike, even if the two batters crossed while the ball was in the air (unless it was the last ball of the over).',
      ]],
      ['LBW in five checks', [
        'A batter is out leg before wicket only when all of these are true: (1) it is not a no ball; (2) the ball did not land outside the leg stump; (3) it hit the body or pad before the bat; (4) the point of impact was in line with the stumps, or outside the off stump if the batter made no attempt to play; (5) the ball would have gone on to hit the stumps. Height does not matter. If bat and pad are hit at the same moment, the bat counts as first.',
      ]],
      ['DRS: the review system', [
        'In international cricket a team can ask the TV umpire to check an out or not-out decision. Only the batter given out or the fielding captain may ask, with a "T" sign within 15 seconds. Unsuccessful reviews allowed per innings: 3 in Tests, 2 in ODIs and T20Is, and 1 in a super over. A review that comes back as "umpire\'s call" is not lost. Wides, no balls and runs cannot be reviewed by players under ICC rules, and neither can a timed out.',
      ]],
      ['Powerplay and fielding limits', [
        'In a T20, only 2 fielders may stand outside the 30-yard circle in the first 6 overs (the powerplay) and 5 after that. In an ODI it is 2 in overs 1–10, 4 in overs 11–40 and 5 in overs 41–50. In every format no more than 2 fielders may stand behind square on the leg side. A side that is late in starting its last over has to bring one more fielder inside the circle for the remaining overs.',
      ]],
      ['Super over and DLS', [
        'When an ODI or T20I ends in a tie, each team bats one more over with two wickets. If the super over is also tied, another is played, and so on until there is a winner; the boundary-count rule was dropped after 2019. A batter out in one super over cannot bat in the next, and the previous bowler cannot bowl it.',
        'When rain cuts a limited-overs match, the Duckworth–Lewis–Stern (DLS) method sets a fair new target. It counts a team\'s resources as overs left and wickets in hand together, so losing overs with many wickets in hand matters more than losing them with few. For a result, each side must face at least 20 overs in an ODI and 5 in a T20I.',
      ]],
      ['Rules special to the IPL (as reported)', [
        'The IPL follows the T20 rules with some changes, published by the BCCI before each season. As reported for 2026: each team may play at most 4 overseas players; under the Impact Player rule each team names 5 substitutes and may bring one in to replace a player during the match; players can review wides and height no balls with DRS, unlike in ICC matches; the next batter has 90 seconds; and after the 10th over of the second innings the bowling captain may ask once for the ball to be changed for a used ball of similar wear, to deal with dew. The BCCI had extended the Impact Player rule to 2027 but was reported in late 2026 to be reviewing it, so check the rules announced before IPL 2027.',
      ]],
      ['What changed in the Laws on 1 October 2026', [
        'A bouncer over head height is now a wide in the Laws. Throwing or dropping the bat on purpose to hit the ball or avoid being out is obstructing the field. A fielder leaping from outside the boundary may touch the ball in the air only once and must land inside the rope (the "bunny hop" catch is gone). After a deliberate short run, the fielding captain chooses which batter faces the next ball. The last over of a day in a multi-day match is finished even if a wicket falls. Balls are now called Size 1, 2 and 3 instead of men\'s, women\'s and junior.',
      ]],
    ],
    quizH: 'Out or not out? Test yourself',
    quiz: [
      ['A ball lands outside leg stump, hits the pad in line with the stumps and would have hit them. Out?', 'Not out. A ball that lands outside leg stump can never be LBW.'],
      ['On a free hit the batter misses and is bowled. Out?', 'Not out. On a free hit only run out, hitting the ball twice or obstructing the field can get a batter out.'],
      ['The batters cross while a high catch is in the air, and the catch is taken. Who faces the next ball?', 'The new batter, at the striker\'s end, unless it was the last ball of the over. Crossing no longer matters after a catch.'],
      ['The bowler runs out the non-striker, who had left the crease before the bowler\'s arm reached the top of the action. Out?', 'Out, run out. This is a normal run out under Law 38 since 2022.'],
      ['A wide goes past the batter, who has stepped out, and the keeper takes off the bails. Out?', 'Out, stumped. Stumping is allowed off a wide (but not if the wide was a free hit).'],
      ['A shot hits the fielding side\'s helmet lying on the grass behind the keeper. What happens?', '5 penalty runs to the batting side, plus any runs the batters completed.'],
    ],
    faqH: 'Frequently asked questions',
    faq: [
      ['How many players are there in a cricket team?', 'Eleven players per side, one of them the captain. Only 11 may be on the field for a side at a time.'],
      ['How many runs is a wide?', 'One penalty run plus any runs the batters take; the ball is bowled again. A wide that goes to the boundary counts as 5 wides.'],
      ['Can you be out on a no ball?', 'Only run out, hit the ball twice or obstructing the field. You cannot be bowled, caught, LBW or stumped on a no ball.'],
      ['How many ways are there to get out in cricket?', 'Nine in the Laws (bowled, caught, LBW, run out, stumped, hit wicket, hit the ball twice, obstructing the field, timed out), plus retired out. Handled the ball is now part of obstructing the field.'],
      ['How many DRS reviews does a team get?', 'Three unsuccessful reviews per innings in Tests, two in ODIs and T20Is, one in a super over. Reviews that end on umpire\'s call are kept.'],
      ['Is Mankading legal?', 'Yes. Running out a non-striker who leaves the crease before the bowler\'s arm reaches the top of the action is a normal run out under Law 38.'],
    ],
    srcH: 'Sources (checked 29 December 2026)',
    src: 'MCC Laws of Cricket, 2017 Code 4th edition (lords.org); ICC men\'s Test, ODI and T20I playing conditions, October 2026 (icc-cricket.com). IPL items are from news reports of the 2026 playing conditions; the BCCI announces each season\'s rules before it starts.',
    more: 'More game rules',
  },
  hi: {
    path: '/khel/cricket-rules/',
    title: 'क्रिकेट के नियम आसान भाषा में — वाइड, नो बॉल, फ़्री हिट, LBW, DRS (2026 नियम, IPL) | NextGrade',
    desc: 'क्रिकेट के सारे नियम आसान हिंदी में: 11 खिलाड़ी, ओवर, वाइड, नो बॉल, फ़्री हिट, एक्स्ट्रा, आउट होने के 9 तरीक़े, LBW, DRS, पावरप्ले, सुपर ओवर, DLS और IPL के नियम — अक्टूबर 2026 के बदलावों के साथ।',
    h1: '🏏 क्रिकेट के नियम आसान भाषा में',
    lead: 'नए फ़ैन और स्कूल के छात्रों के लिए हर ज़रूरी नियम, आसान शब्दों में: वाइड और नो बॉल क्या है, बल्लेबाज़ कब आउट होता है, LBW और DRS कैसे काम करते हैं, और IPL में क्या अलग है। 29 दिसंबर 2026 को आधिकारिक नियम-पुस्तकों से मिलाकर।',
    crumbs: ['होम', 'खेलों के नियम'],
    svg: { alt: 'ऊपर से देखी गई क्रिकेट पिच, क्रीज़ और स्टंप के साथ', len: 'पिच: 22 गज़ (20.12 मीटर)', bowl: 'बॉलिंग क्रीज़', pop: 'पॉपिंग क्रीज़ (4 फ़ुट आगे)', ret: 'रिटर्न क्रीज़', stumps: 'स्टंप' },
    quickH: 'झटपट जवाब',
    quick: [
      ['खिलाड़ी', 'हर टीम में 11; एक साथ 11 से ज़्यादा फ़ील्डिंग नहीं कर सकते।'],
      ['एक ओवर में गेंदें', '6 सही गेंदें। वाइड और नो बॉल दोबारा फेंकी जाती हैं।'],
      ['वाइड', 'बल्लेबाज़ी टीम को 1 रन और एक गेंद और।'],
      ['नो बॉल', '1 रन, एक गेंद और, और ODI व T20I में अगली गेंद फ़्री हिट।'],
      ['आउट होने के तरीक़े', 'नियमों में 9, और "रिटायर्ड आउट"।'],
      ['पिच की लंबाई', 'दोनों स्टंप के बीच 22 गज़ (20.12 मीटर)।'],
    ],
    secs: [
      ['तीन नियम-पुस्तकें: Laws, ICC और IPL', [
        'क्रिकेट की एक मूल नियम-पुस्तक है — Laws of Cricket, जिसे लंदन का MCC लिखता है। अभी का संस्करण 2017 कोड का चौथा संस्करण है, जो 73 बदलावों के साथ 1 अक्टूबर 2026 से लागू है। इसके ऊपर ICC टेस्ट, ODI और T20 इंटरनेशनल के लिए अपनी प्लेइंग कंडीशंस बनाता है, और IPL जैसी लीग अपनी। जहाँ ये अलग हों, वहाँ उस मैच की प्लेइंग कंडीशंस मानी जाती हैं। इसीलिए "नए बल्लेबाज़ को कितना समय मिलता है?" का जवाब Laws में तीन मिनट, ODI में दो मिनट और T20I में नब्बे सेकंड है।',
      ]],
      ['टीम और मैदान', [
        'हर टीम में 11 खिलाड़ी होते हैं, जिनमें एक कप्तान। चोटिल या बीमार खिलाड़ी की जगह सब्स्टीट्यूट फ़ील्डिंग कर सकता है, पर बल्लेबाज़ी, गेंदबाज़ी या कप्तानी नहीं। इंटरनेशनल क्रिकेट में कन्कशन (सिर की चोट) वाले खिलाड़ी की जगह मैच से पहले बताए गए वैसे ही खिलाड़ी को लाया जा सकता है, और चोटिल खिलाड़ी को कम से कम 7 दिन आराम करना होता है।',
        'बीच की पट्टी पिच है: 22 गज़ लंबी और 10 फ़ुट चौड़ी। दोनों सिरों पर तीन स्टंप और उन पर दो बेल्स — मिलकर विकेट, 9 इंच चौड़ा और 28 इंच ऊँचा। स्टंप से होकर जाने वाली लाइन बॉलिंग क्रीज़ है। उससे चार फ़ुट आगे पॉपिंग क्रीज़: बल्लेबाज़ तभी सुरक्षित है जब बल्ला या शरीर उसके पीछे ज़मीन पर हो, और गेंदबाज़ के अगले पैर का कुछ हिस्सा उसके पीछे पड़ना चाहिए। दोनों तरफ़ की रिटर्न क्रीज़ बताती हैं कि गेंदबाज़ कितना बाहर जा सकता है।',
      ]],
      ['ओवर और फ़ॉर्मैट', [
        'एक ओवर में एक सिरे से छह सही गेंदें होती हैं; अगला ओवर दूसरे सिरे से कोई दूसरा गेंदबाज़ डालता है। टेस्ट में हर टीम की दो पारियाँ, पाँच दिन तक, और रोज़ कम से कम 90 ओवर। ODI में हर टीम 50 ओवर खेलती है और एक गेंदबाज़ ज़्यादा से ज़्यादा 10 ओवर डाल सकता है। T20 में 20 ओवर और एक गेंदबाज़ के ज़्यादा से ज़्यादा 4 ओवर। अब तीनों फ़ॉर्मैट में ओवरों के बीच 60 सेकंड की स्टॉप क्लॉक चलती है: एक पारी में दो चेतावनी, उसके बाद हर देरी पर 5 रन का जुर्माना।',
      ]],
      ['वाइड गेंद', [
        'गेंद वाइड तब होती है जब सामान्य जगह खड़ा बल्लेबाज़ उसे सामान्य शॉट से न छू सके। 1 अक्टूबर 2026 से Laws में वह गेंद भी वाइड है जो टप्पा खाकर सीधे खड़े बल्लेबाज़ के सिर के ऊपर से जाए; पहले यह नो बॉल थी। अगर बल्लेबाज़ ख़ुद हिलकर गेंद से दूर हो जाए, या गेंद बल्ले या शरीर को छू जाए, तो वाइड नहीं।',
        'वाइड पर बल्लेबाज़ी टीम को 1 रन मिलता है और वह छह गेंदों में नहीं गिनी जाती। बल्लेबाज़ जो रन दौड़ें या चौका जाए, वह भी वाइड में जुड़ता है — बाउंड्री तक गई वाइड यानी 5 वाइड। वाइड पर बल्लेबाज़ सिर्फ़ स्टंपिंग, रन आउट, हिट विकेट या फ़ील्ड में बाधा से आउट हो सकता है। ODI और T20I में अंपायरों को वाइड बहुत सख़्ती से देने को कहा जाता है, इसीलिए सफ़ेद गेंद के क्रिकेट में लेग साइड से जाती गेंदें आम तौर पर वाइड दी जाती हैं।',
      ]],
      ['नो बॉल और फ़्री हिट', [
        'सबसे आम नो बॉल अगले पैर की है: गेंदबाज़ के अगले पैर का कुछ हिस्सा पॉपिंग क्रीज़ के पीछे पड़ना चाहिए। दूसरी नो बॉल: पिछला पैर रिटर्न क्रीज़ को छू जाए, कमर से ऊपर की फ़ुल टॉस (बीमर), गेंद दो से ज़्यादा बार टप्पा खाए या ज़मीन पर लुढ़के, गेंद फेंकने की जगह थ्रो करना, लेग साइड पर स्क्वेयर के पीछे दो से ज़्यादा फ़ील्डर, विकेटकीपर का जल्दी स्टंप के आगे आ जाना, या ओवर में तय से ज़्यादा बाउंसर (T20I में 1, ODI और टेस्ट में 2)।',
        'नो बॉल पर 1 रन, उस गेंद पर बने रन अलग से, और गेंद दोबारा। नो बॉल पर बल्लेबाज़ सिर्फ़ रन आउट, गेंद दो बार मारने या फ़ील्ड में बाधा से आउट हो सकता है। ODI और T20I में किसी भी तरह की नो बॉल के बाद अगली गेंद फ़्री हिट होती है: उस पर बल्लेबाज़ बोल्ड, कैच, LBW या स्टंप नहीं हो सकता — सिर्फ़ रन आउट, गेंद दो बार मारना या फ़ील्ड में बाधा। फ़्री हिट वाली गेंद ख़ुद वाइड या नो बॉल हो, तो फ़्री हिट अगली गेंद पर भी रहता है। टेस्ट क्रिकेट में फ़्री हिट नहीं होता।',
      ]],
      ['एक्स्ट्रा: बाई, लेग बाई और पेनल्टी रन', [
        'जो रन बल्ले से नहीं बनते, वे एक्स्ट्रा हैं। बाई: गेंद बल्ले और शरीर दोनों से छूटकर निकल जाए और रन दौड़ा जाए। लेग बाई: गेंद बल्लेबाज़ के शरीर से लगे और रन दौड़ा जाए — पर तभी, जब बल्लेबाज़ ने शॉट खेलने या बचने की कोशिश की हो; वरना रन नहीं गिने जाते। वाइड और नो बॉल भी एक्स्ट्रा हैं।',
        'पेनल्टी रन पाँच-पाँच के होते हैं। बल्लेबाज़ी टीम को 5 रन मिलते हैं अगर गेंद ज़मीन पर रखे फ़ील्डिंग टीम के हेलमेट से लगे, फ़ील्डर टोपी या शरीर के अलावा किसी चीज़ से गेंद रोके, गेंद से छेड़छाड़ या नक़ली फ़ील्डिंग हो, और ICC मैचों में फ़ील्डर गेंद पर थूक (सलाइवा) लगाए। फ़ील्डिंग टीम को 5 रन मिलते हैं अगर बल्लेबाज़ जान-बूझकर रन अधूरा दौड़ें।',
      ]],
      ['आउट होने के 9 तरीक़े', [
        'बोल्ड: गेंद स्टंप से लगकर बेल गिरा दे। कैच: फ़ील्डर बल्ले से निकली गेंद ज़मीन छूने से पहले पकड़ ले। LBW: गेंद स्टंप पर जाती, पर पहले बल्लेबाज़ के शरीर से लगी (नीचे देखें)। रन आउट: रन के दौरान बल्लेबाज़ क्रीज़ से बाहर हो और विकेट गिरा दिया जाए — इसमें अब वह आउट भी है जिसे पहले "मांकडिंग" कहते थे, यानी गेंदबाज़ जल्दी निकले नॉन-स्ट्राइकर को रन आउट करे। स्टंप्ड: बल्लेबाज़ रन की कोशिश किए बिना क्रीज़ से बाहर हो और कीपर विकेट गिरा दे। हिट विकेट: शॉट खेलते या दौड़ना शुरू करते समय बल्लेबाज़ ख़ुद स्टंप गिरा दे। गेंद दो बार मारना: जान-बूझकर गेंद दोबारा मारना, सिवाय स्टंप बचाने के। फ़ील्ड में बाधा: जान-बूझकर फ़ील्डर को रोकना — 2017 से इसमें हाथ से गेंद छूना भी शामिल है, और 2026 से गेंद पर बल्ला फेंकना भी। टाइम्ड आउट: अगला बल्लेबाज़ समय पर तैयार न हो।',
        'रिटायर्ड आउट दसवाँ तरीक़ा है जिससे पारी ख़त्म होती है: चोट या बीमारी के अलावा किसी वजह से मैदान छोड़कर न लौटने वाला बल्लेबाज़ आउट माना जाता है। कैच के बाद अब हमेशा नया बल्लेबाज़ स्ट्राइक लेता है, चाहे गेंद हवा में रहते दोनों बल्लेबाज़ों ने क्रॉस कर लिया हो (अगर वह ओवर की आख़िरी गेंद न हो)।',
      ]],
      ['LBW: पाँच जाँच', [
        'बल्लेबाज़ LBW तभी आउट है जब ये सब सच हों: (1) गेंद नो बॉल न हो; (2) गेंद का टप्पा लेग स्टंप के बाहर न पड़ा हो; (3) गेंद बल्ले से पहले शरीर या पैड से लगी हो; (4) लगने की जगह स्टंप की सीध में हो — या, अगर बल्लेबाज़ ने खेलने की कोशिश ही नहीं की, तो ऑफ़ स्टंप के बाहर भी चलेगा; (5) गेंद आगे जाकर स्टंप से लगती। ऊँचाई से फ़र्क़ नहीं पड़ता। बल्ला और पैड एक साथ लगें, तो बल्ला पहले माना जाता है।',
      ]],
      ['DRS: रिव्यू सिस्टम', [
        'इंटरनेशनल क्रिकेट में टीम आउट या नॉट-आउट के फ़ैसले की जाँच टीवी अंपायर से करवा सकती है। माँग सिर्फ़ आउट दिया गया बल्लेबाज़ या फ़ील्डिंग कप्तान कर सकता है, 15 सेकंड के अंदर "T" का इशारा करके। एक पारी में असफल रिव्यू: टेस्ट में 3, ODI और T20I में 2, सुपर ओवर में 1। "अंपायर्स कॉल" पर ख़त्म हुआ रिव्यू बर्बाद नहीं होता। ICC नियमों में वाइड, नो बॉल और रन का रिव्यू खिलाड़ी नहीं ले सकते, और टाइम्ड आउट का भी नहीं।',
      ]],
      ['पावरप्ले और फ़ील्डिंग की पाबंदी', [
        'T20 में पहले 6 ओवर (पावरप्ले) में 30 गज़ के घेरे के बाहर सिर्फ़ 2 फ़ील्डर रह सकते हैं, उसके बाद 5। ODI में ओवर 1–10 में 2, ओवर 11–40 में 4 और ओवर 41–50 में 5। हर फ़ॉर्मैट में लेग साइड पर स्क्वेयर के पीछे 2 से ज़्यादा फ़ील्डर नहीं। जो टीम आख़िरी ओवर समय पर शुरू न कर पाए, उसे बाक़ी ओवरों में एक और फ़ील्डर घेरे के अंदर लाना पड़ता है।',
      ]],
      ['सुपर ओवर और DLS', [
        'ODI या T20I टाई हो, तो हर टीम दो विकेट के साथ एक ओवर और खेलती है। सुपर ओवर भी टाई हो, तो फिर एक और — जब तक विजेता न मिले; बाउंड्री गिनने वाला नियम 2019 के बाद हटा दिया गया। एक सुपर ओवर में आउट बल्लेबाज़ अगले में बल्लेबाज़ी नहीं कर सकता, और पिछला गेंदबाज़ अगला सुपर ओवर नहीं डाल सकता।',
        'बारिश से सीमित ओवरों का मैच छोटा हो, तो डकवर्थ–लुइस–स्टर्न (DLS) तरीक़ा नया लक्ष्य तय करता है। यह टीम के "संसाधन" यानी बचे ओवर और हाथ में विकेट, दोनों को साथ गिनता है — इसलिए ज़्यादा विकेट हाथ में रहते ओवर कटना ज़्यादा मायने रखता है। नतीजे के लिए हर टीम को ODI में कम से कम 20 और T20I में 5 ओवर खेलने होते हैं।',
      ]],
      ['IPL के अपने नियम (ख़बरों के अनुसार)', [
        'IPL T20 नियमों पर कुछ बदलावों के साथ चलता है, जिन्हें BCCI हर सीज़न से पहले जारी करता है। 2026 के लिए ख़बरों के अनुसार: हर टीम ज़्यादा से ज़्यादा 4 विदेशी खिलाड़ी खिला सकती है; इम्पैक्ट प्लेयर नियम में टीम 5 सब्स्टीट्यूट बताती है और मैच के दौरान उनमें से एक को किसी खिलाड़ी की जगह ला सकती है; ICC मैचों से अलग, खिलाड़ी वाइड और ऊँचाई वाली नो बॉल पर DRS ले सकते हैं; नए बल्लेबाज़ के पास 90 सेकंड होते हैं; और दूसरी पारी के 10वें ओवर के बाद गेंदबाज़ी कप्तान ओस की वजह से एक बार गेंद बदलवा सकता है — नई नहीं, उतनी ही पुरानी। BCCI ने इम्पैक्ट प्लेयर नियम 2027 तक बढ़ाया था, पर 2026 के अंत में इसकी समीक्षा की ख़बरें आईं — IPL 2027 से पहले घोषित नियम ज़रूर देखें।',
      ]],
      ['1 अक्टूबर 2026 से Laws में क्या बदला', [
        'सिर के ऊपर से जाने वाला बाउंसर अब Laws में वाइड है। गेंद मारने या आउट होने से बचने के लिए जान-बूझकर बल्ला फेंकना या गिराना फ़ील्ड में बाधा है। बाउंड्री के बाहर से उछलकर कैच करने वाला फ़ील्डर हवा में गेंद को सिर्फ़ एक बार छू सकता है और उसे रस्सी के अंदर उतरना होगा ("बनी हॉप" कैच ख़त्म)। जान-बूझकर अधूरा रन दौड़ने पर फ़ील्डिंग कप्तान तय करता है कि अगली गेंद कौन खेलेगा। कई दिन के मैच में दिन का आख़िरी ओवर विकेट गिरने पर भी पूरा होगा। गेंदों के नाम अब पुरुष, महिला और जूनियर की जगह साइज़ 1, 2 और 3 हैं।',
      ]],
    ],
    quizH: 'आउट या नॉट आउट? ख़ुद को परखें',
    quiz: [
      ['गेंद का टप्पा लेग स्टंप के बाहर पड़ा, पैड पर स्टंप की सीध में लगी और स्टंप पर जाती। आउट?', 'नॉट आउट। लेग स्टंप के बाहर टप्पा खाने वाली गेंद पर कभी LBW नहीं होता।'],
      ['फ़्री हिट पर बल्लेबाज़ गेंद चूका और बोल्ड हो गया। आउट?', 'नॉट आउट। फ़्री हिट पर सिर्फ़ रन आउट, गेंद दो बार मारना या फ़ील्ड में बाधा से आउट हो सकते हैं।'],
      ['ऊँचा कैच हवा में था, बल्लेबाज़ों ने क्रॉस कर लिया, और कैच पकड़ा गया। अगली गेंद कौन खेलेगा?', 'नया बल्लेबाज़, स्ट्राइकर वाले सिरे पर — अगर वह ओवर की आख़िरी गेंद न हो। कैच के बाद क्रॉस करना अब मायने नहीं रखता।'],
      ['गेंदबाज़ का हाथ ऊपर पहुँचने से पहले ही नॉन-स्ट्राइकर क्रीज़ से निकल गया और गेंदबाज़ ने उसे रन आउट कर दिया। आउट?', 'आउट, रन आउट। 2022 से यह Law 38 के तहत सामान्य रन आउट है।'],
      ['वाइड गेंद पर बल्लेबाज़ क्रीज़ से बाहर निकला और कीपर ने बेल्स गिरा दीं। आउट?', 'आउट, स्टंप्ड। वाइड पर स्टंपिंग हो सकती है (पर वाइड फ़्री हिट पर हो, तो नहीं)।'],
      ['शॉट कीपर के पीछे घास पर रखे फ़ील्डिंग टीम के हेलमेट से लगा। क्या होगा?', 'बल्लेबाज़ी टीम को 5 पेनल्टी रन, साथ में बल्लेबाज़ों के पूरे किए रन।'],
    ],
    faqH: 'अक्सर पूछे जाने वाले सवाल',
    faq: [
      ['क्रिकेट टीम में कितने खिलाड़ी होते हैं?', 'हर टीम में 11 खिलाड़ी, जिनमें एक कप्तान। एक समय पर एक टीम के 11 से ज़्यादा खिलाड़ी मैदान पर नहीं हो सकते।'],
      ['वाइड पर कितने रन मिलते हैं?', 'एक पेनल्टी रन और बल्लेबाज़ों के दौड़े रन; गेंद दोबारा फेंकी जाती है। बाउंड्री तक गई वाइड 5 वाइड गिनी जाती है।'],
      ['क्या नो बॉल पर आउट हो सकते हैं?', 'सिर्फ़ रन आउट, गेंद दो बार मारना या फ़ील्ड में बाधा। नो बॉल पर बोल्ड, कैच, LBW या स्टंप्ड नहीं।'],
      ['क्रिकेट में आउट होने के कितने तरीक़े हैं?', 'Laws में नौ (बोल्ड, कैच, LBW, रन आउट, स्टंप्ड, हिट विकेट, गेंद दो बार मारना, फ़ील्ड में बाधा, टाइम्ड आउट), और रिटायर्ड आउट। "हैंडल्ड द बॉल" अब फ़ील्ड में बाधा का हिस्सा है।'],
      ['एक टीम को कितने DRS रिव्यू मिलते हैं?', 'एक पारी में असफल रिव्यू: टेस्ट में तीन, ODI और T20I में दो, सुपर ओवर में एक। अंपायर्स कॉल वाले रिव्यू बचे रहते हैं।'],
      ['क्या मांकडिंग नियम के अनुसार सही है?', 'हाँ। गेंदबाज़ का हाथ ऊपर पहुँचने से पहले क्रीज़ छोड़ने वाले नॉन-स्ट्राइकर को रन आउट करना Law 38 के तहत सामान्य रन आउट है।'],
    ],
    srcH: 'स्रोत (29 दिसंबर 2026 को जाँचे गए)',
    src: 'MCC Laws of Cricket, 2017 कोड चौथा संस्करण (lords.org); ICC पुरुष टेस्ट, ODI और T20I प्लेइंग कंडीशंस, अक्टूबर 2026 (icc-cricket.com)। IPL की बातें 2026 की प्लेइंग कंडीशंस पर आई ख़बरों से हैं; हर सीज़न के नियम BCCI उससे पहले घोषित करता है।',
    more: 'खेलों के और नियम',
  },
  // Hinglish written fresh on 30 Dec 2026 (same facts as hi/en, own sentences, roman Hindi).
  hinglish: {
    path: '/khel/cricket-rules/',
    title: 'Cricket Ke Rules Aasan Bhasha Mein — Wide, No Ball, Free Hit, LBW, DRS (2026, IPL) | NextGrade',
    desc: 'Cricket ke saare rules simple Hinglish mein: 11 players, over, wide, no ball, free hit, extras, out hone ke 9 tareeke, LBW, DRS, powerplay, super over, DLS aur IPL ke rules — October 2026 ke badlaav ke saath.',
    h1: '🏏 Cricket ke rules aasan bhasha mein',
    lead: 'Naye fans aur school ke bachchon ke liye har zaroori rule, seedhi baat mein: wide aur no ball kya hoti hai, batter kab out hota hai, LBW aur DRS kaise chalte hain, aur IPL mein kya alag hai. 29 December 2026 ko official rulebooks se mila kar likha gaya.',
    crumbs: ['Home', 'Khel ke rules'],
    svg: { alt: 'Upar se dikhti cricket pitch, crease aur stumps ke saath', len: 'Pitch: 22 gaz (20.12 m)', bowl: 'Bowling crease', pop: 'Popping crease (4 ft aage)', ret: 'Return crease', stumps: 'Stumps' },
    quickH: 'Jhatpat jawab',
    quick: [
      ['Players', 'Har team mein 11; ek time par 11 se zyada field nahi kar sakte.'],
      ['Over mein balls', '6 sahi balls. Wide aur no ball dobara daali jaati hai.'],
      ['Wide', 'Batting team ko 1 run aur ek ball extra.'],
      ['No ball', '1 run, ek ball extra, aur ODI/T20I mein agli ball free hit.'],
      ['Out ke tareeke', 'Laws mein 9, upar se "retired out".'],
      ['Pitch ki lambai', 'Dono stumps ke beech 22 gaz (20.12 meter).'],
    ],
    secs: [
      ['Teen rulebook: Laws, ICC aur IPL', [
        'Cricket ki asli rulebook ek hi hai — Laws of Cricket, jo London ka MCC banata hai. Abhi 2017 Code ka 4th edition chal raha hai, jo 73 badlaav ke saath 1 October 2026 se laagu hai. Iske upar ICC Test, ODI aur T20 international ke liye apni playing conditions banata hai, aur IPL jaisi league apni. Jahan dono alag hon, wahan us match ki playing conditions chalti hain. Isiliye "naye batter ko kitna time milta hai?" ka jawab Laws mein 3 minute, ODI mein 2 minute aur T20I mein 90 second hai.',
      ]],
      ['Team aur ground', [
        'Har team mein 11 khiladi hote hain, unmein se ek captain. Agar koi player chot ya bimaari se bahar ho, to substitute uski jagah fielding kar sakta hai — lekin batting, bowling ya captaincy nahi. International cricket mein concussion (sir ki chot) hone par match se pehle bataya gaya waisa hi player laaya ja sakta hai, aur chot wale player ko kam se kam 7 din aaram karna padta hai.',
        'Beech ki patti pitch kehlaati hai: 22 gaz lambi aur 10 foot chaudi. Dono end par teen stumps aur unke upar do bails — inko milakar wicket kehte hain, jo 9 inch chauda aur 28 inch ooncha hota hai. Stumps se guzarne wali line bowling crease hai. Usse 4 foot aage popping crease hoti hai: batter tabhi safe hai jab bat ya body uske peeche zameen par ho, aur bowler ke aage wale pair ka kuch hissa uske peeche girna chahiye. Side ki do return crease batati hain ki bowler kitna bahar tak ja sakta hai.',
      ]],
      ['Over aur format', [
        'Ek over mein ek end se 6 sahi balls hoti hain; agla over doosre end se koi doosra bowler daalta hai. Test mein har team ki do innings, paanch din tak, aur roz kam se kam 90 over. ODI mein har team 50 over khelti hai aur ek bowler zyada se zyada 10 over daal sakta hai. T20 mein 20 over, aur ek bowler ke maximum 4 over. Ab teeno format mein overs ke beech 60 second ki stop clock chalti hai: ek innings mein do warning, uske baad har deri par 5 run ki penalty.',
      ]],
      ['Wide ball', [
        'Ball wide tab hoti hai jab normal jagah khada batter use normal shot se chhoo hi na sake. 1 October 2026 se Laws mein woh ball bhi wide hai jo tappa khaakar seedhe khade batter ke sir ke upar se nikal jaaye; pehle isko no ball diya jaata tha. Agar batter khud hil kar ball se door ho jaaye, ya ball bat ya body ko chhoo le, to wide nahi milti.',
        'Wide par batting team ko 1 run milta hai aur woh ball 6 mein nahi gini jaati. Batters jo run bhaagein ya boundary chali jaaye, woh bhi wide mein judta hai — matlab boundary tak gayi wide = 5 wides. Wide par batter sirf stumping, run out, hit wicket ya obstructing the field se out ho sakta hai. ODI aur T20I mein umpires wide bahut strict dete hain, isliye white-ball cricket mein leg side se jaati balls aksar wide hoti hain.',
      ]],
      ['No ball aur free hit', [
        'Sabse common no ball front foot wali hai: bowler ke aage wale pair ka kuch hissa popping crease ke peeche girna zaroori hai. Baaki no ball: peeche wala pair return crease chhoo le, kamar se upar full toss (beamer), ball do baar se zyada tappa khaaye ya zameen par lurhak kar jaaye, bowling ki jagah throw karna, leg side par square ke peeche do se zyada fielder, keeper ka time se pehle stumps ke aage aa jaana, ya over mein allowed se zyada bouncer (T20I mein 1, ODI aur Test mein 2).',
        'No ball par 1 run, us ball par bane run alag, aur ball dobara. No ball par batter sirf run out, ball do baar maarne ya obstructing the field se out hota hai. ODI aur T20I mein kisi bhi no ball ke baad agli ball free hit hoti hai: us par batter bowled, catch, LBW ya stumped nahi ho sakta — sirf run out, do baar maarna ya obstruction. Agar free hit wali ball khud wide ya no ball ho jaaye, to free hit agli ball par bhi chalta rehta hai. Test cricket mein free hit hota hi nahi.',
      ]],
      ['Extras: bye, leg bye aur penalty run', [
        'Jo run bat se nahi bante, woh extras hain. Bye: ball bat aur body dono ko chhoye bina nikal jaaye aur batters run le lein. Leg bye: ball batter ki body se lage aur run liya jaaye — par sirf tab jab batter ne shot khelne ya bachne ki koshish ki ho; warna woh run nahi ginte. Wide aur no ball bhi extras mein aate hain.',
        'Penalty run hamesha 5 ke hote hain. Batting team ko 5 milte hain agar ball zameen par rakhe fielding team ke helmet se lage, fielder topi ya body ke alawa kisi cheez se ball roke, ball tampering ya fake fielding ho, aur ICC matches mein fielder ball par thook (saliva) lagaaye. Fielding team ko 5 milte hain agar batters jaan-boojh kar short run bhaagein.',
      ]],
      ['Out hone ke 9 tareeke', [
        'Bowled: ball stumps se lag kar bail gira de. Catch: bat se nikli ball zameen chhoone se pehle fielder pakad le. LBW: ball stumps par jaati, par pehle batter ki body se lagi (neeche dekho). Run out: run ke time batter crease se bahar ho aur wicket gira diya jaaye — ab ismein woh out bhi aata hai jise pehle "Mankading" kehte the, yaani bowler jaldi nikle non-striker ko run out kare. Stumped: batter bina run ki koshish ke crease se bahar ho aur keeper wicket gira de. Hit wicket: shot khelte ya bhaagna shuru karte waqt batter khud stumps gira de. Hit the ball twice: jaan-boojh kar ball dobara maarna, stumps bachane ko chhod kar. Obstructing the field: jaan-boojh kar fielder ka raasta rokna — 2017 se ismein haath se ball chhoona bhi shaamil hai, aur 2026 se ball par bat phenkna bhi. Timed out: agla batter time par ready na ho.',
        'Retired out ek aur tareeka hai jisse innings khatam hoti hai: chot ya bimaari ke alawa kisi aur wajah se bahar jaakar wapas na aane wala batter out maana jaata hai. Catch ke baad ab hamesha naya batter strike leta hai, chahe ball hawa mein rehte dono batters ne cross kar liya ho (bas woh over ki aakhri ball na ho).',
      ]],
      ['LBW: paanch check', [
        'Batter LBW tabhi out hai jab ye saari baatein sach hon: (1) ball no ball na ho; (2) ball ka tappa leg stump ke bahar na pada ho; (3) ball bat se pehle body ya pad par lagi ho; (4) lagne ki jagah stumps ki seedh mein ho — ya agar batter ne shot khela hi nahi, to off stump ke bahar bhi chalega; (5) ball aage jaakar stumps par lagti. Height se farak nahi padta. Bat aur pad ek saath lagein, to bat pehle maana jaata hai.',
      ]],
      ['DRS: review system', [
        'International cricket mein team out ya not-out decision TV umpire se check karwa sakti hai. Review sirf out diya gaya batter ya fielding captain le sakta hai, 15 second ke andar "T" ka ishaara karke. Ek innings mein galat review kitne: Test mein 3, ODI aur T20I mein 2, super over mein 1. Jo review "umpire\'s call" par khatam ho, woh waste nahi hota. ICC rules mein players wide, no ball aur runs ka review nahi le sakte, aur timed out ka bhi nahi.',
      ]],
      ['Powerplay aur fielding ki limit', [
        'T20 mein pehle 6 over (powerplay) mein 30 gaz ke circle ke bahar sirf 2 fielder reh sakte hain, uske baad 5. ODI mein over 1–10 mein 2, over 11–40 mein 4 aur over 41–50 mein 5. Har format mein leg side par square ke peeche 2 se zyada fielder allowed nahi. Jo team aakhri over time par shuru na kar paaye, use bache overs mein ek fielder aur circle ke andar laana padta hai.',
      ]],
      ['Super over aur DLS', [
        'ODI ya T20I tie ho jaaye, to har team do wicket ke saath ek over aur khelti hai. Super over bhi tie ho, to ek aur — jab tak winner na mile; boundary ginne wala rule 2019 ke baad hata diya gaya. Ek super over mein out hua batter agle mein bat nahi kar sakta, aur pichhla bowler agla super over nahi daal sakta.',
        'Baarish se limited-overs match chhota ho jaaye, to Duckworth–Lewis–Stern (DLS) method naya target set karta hai. Yeh team ke "resources" — bache over aur haath mein wicket — dono ko saath ginta hai, isliye zyada wicket haath mein rehte hue over katna zyada farak daalta hai. Result ke liye har team ko ODI mein kam se kam 20 aur T20I mein 5 over khelne hote hain.',
      ]],
      ['IPL ke apne rules (khabron ke mutabik)', [
        'IPL T20 rules par hi chalta hai, kuch badlaav ke saath, jo BCCI har season se pehle jaari karta hai. 2026 ke liye khabron ke mutabik: har team zyada se zyada 4 overseas players khila sakti hai; Impact Player rule mein team 5 substitute batati hai aur match ke beech ek ko kisi player ki jagah la sakti hai; ICC matches se alag, players wide aur height wali no ball par DRS le sakte hain; naye batter ke paas 90 second hote hain; aur doosri innings ke 10th over ke baad bowling captain os (dew) ki wajah se ek baar ball badalwa sakta hai — nayi nahi, utni hi purani ball. BCCI ne Impact Player rule 2027 tak badhaya tha, par 2026 ke end mein iske review ki khabrein aayin — IPL 2027 se pehle announce hue rules zaroor dekhein.',
      ]],
      ['1 October 2026 se Laws mein kya badla', [
        'Sir ke upar se jaane wala bouncer ab Laws mein wide hai. Ball maarne ya out hone se bachne ke liye jaan-boojh kar bat phenkna ya giraana obstructing the field hai. Boundary ke bahar se uchhal kar catch karne wala fielder hawa mein ball ko sirf ek baar chhoo sakta hai aur use rope ke andar utarna hoga ("bunny hop" catch khatam). Jaan-boojh kar short run hone par fielding captain decide karta hai ki agli ball kaun khelega. Kai din ke match mein din ka aakhri over wicket girne par bhi poora hoga. Balls ke naam ab men\'s, women\'s aur junior ki jagah Size 1, 2 aur 3 hain.',
      ]],
    ],
    quizH: 'Out ya not out? Khud ko test karo',
    quiz: [
      ['Ball ka tappa leg stump ke bahar pada, pad par stumps ki seedh mein lagi aur stumps par jaati. Out?', 'Not out. Leg stump ke bahar tappa khaane wali ball par kabhi LBW nahi hota.'],
      ['Free hit par batter ball miss kar gaya aur bowled ho gaya. Out?', 'Not out. Free hit par sirf run out, do baar maarna ya obstruction se out hote hain.'],
      ['Ooncha catch hawa mein tha, batters ne cross kar liya, aur catch pakda gaya. Agli ball kaun khelega?', 'Naya batter, striker wale end par — agar woh over ki aakhri ball na ho. Catch ke baad cross karna ab matter nahi karta.'],
      ['Bowler ka haath upar pahunchne se pehle hi non-striker crease se nikal gaya aur bowler ne use run out kar diya. Out?', 'Out, run out. 2022 se yeh Law 38 ke under normal run out hai.'],
      ['Wide ball par batter crease se bahar nikla aur keeper ne bails gira di. Out?', 'Out, stumped. Wide par stumping ho sakti hai (par agar woh wide free hit par ho, to nahi).'],
      ['Shot keeper ke peeche ghaas par rakhe fielding team ke helmet se laga. Kya hoga?', 'Batting team ko 5 penalty run, saath mein batters ke poore kiye run.'],
    ],
    faqH: 'Aksar poochhe jaane wale sawaal',
    faq: [
      ['Cricket team mein kitne players hote hain?', 'Har team mein 11 players, jinmein ek captain. Ek time par ek team ke 11 se zyada players field par nahi ho sakte.'],
      ['Wide par kitne run milte hain?', 'Ek penalty run aur batters ke bhaage run; ball dobara daali jaati hai. Boundary tak gayi wide 5 wides gini jaati hai.'],
      ['Kya no ball par out ho sakte hain?', 'Sirf run out, ball do baar maarna ya obstructing the field. No ball par bowled, catch, LBW ya stumped nahi.'],
      ['Cricket mein out hone ke kitne tareeke hain?', 'Laws mein 9 (bowled, catch, LBW, run out, stumped, hit wicket, hit the ball twice, obstructing the field, timed out), aur retired out. "Handled the ball" ab obstructing the field ka hissa hai.'],
      ['Ek team ko kitne DRS review milte hain?', 'Ek innings mein galat review: Test mein 3, ODI aur T20I mein 2, super over mein 1. Umpire\'s call wale review bache rehte hain.'],
      ['Kya Mankading legal hai?', 'Haan. Bowler ka haath upar pahunchne se pehle crease chhodne wale non-striker ko run out karna Law 38 ke under normal run out hai.'],
    ],
    srcH: 'Sources (29 December 2026 ko check kiye)',
    src: 'MCC Laws of Cricket, 2017 Code 4th edition (lords.org); ICC men\'s Test, ODI aur T20I playing conditions, October 2026 (icc-cricket.com). IPL wali baatein 2026 playing conditions par aayi khabron se hain; har season ke rules BCCI usse pehle announce karta hai.',
    more: 'Aur khelon ke rules',
  },
};

export const CRICKET_LANGS = ['hi', 'en', 'hinglish'];

export function cricketPage(code, { esc, P, L }) {
  const t = T[code]; if (!t) return null;
  const quick = `<h2>${esc(t.quickH)}</h2><div class="table-wrap"><table class="months"><tbody>${t.quick.map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</tbody></table></div>`;
  const secs = t.secs.map(([h, ps], i) => `<h2>${esc(h)}</h2>${i === 1 ? PITCH_SVG(t.svg) : ''}${ps.map((p) => `<p>${esc(p)}</p>`).join('')}${i === 4 ? '<div class="ad" aria-hidden="true"></div>' : ''}`).join('\n');
  const quiz = `<h2>${esc(t.quizH)}</h2><div class="faq">${t.quiz.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>`;
  const faq = `<h2>${esc(t.faqH)}</h2><div class="faq">${t.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>`;
  const body = `<article class="wrap narrow article">
<p class="crumbs"><a href="${P(L, '/')}">${esc(t.crumbs[0])}</a> › <a href="${P(L, '/khel/')}">${esc(t.crumbs[1])}</a> › 🏏</p>
<h1>${esc(t.h1)}</h1>
<p class="lead">${esc(t.lead)}</p>
${quick}
${secs}
${quiz}
${faq}
<h2>${esc(t.srcH)}</h2><p><small>${esc(t.src)}</small></p>
<p><a class="btn btn-ghost" href="${P(L, '/khel/')}">${esc(t.more)} →</a></p>
</article>`;
  return { path: t.path, title: t.title, description: t.desc, h1: t.h1.replace(/^\S+\s/, ''), body, faq: t.faq.map(([q, a]) => ({ q, a })) };
}
