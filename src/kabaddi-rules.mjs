// Kabaddi rules guide (/khel/kabaddi-rules/), 30 Dec 2026, plan traffic/PLAN-PAGES-2027-01.md (sports pages, user's idea).
// Facts: MY-PLANS/traffic/FACTS-KABADDI-RULES.md (checked 30 Dec 2026): AKFI Rules V2.1.0 (court, categories),
// PKL explainers and news (2022 lobby change, 2025 tie-breaker). Own words and own SVG. Unconfirmed items left out:
// PKL match length, time-outs, junior match times.

export const KABADDI_CHECKED = '2026-12-30';

// Men's court, top view, 40 px = 1 m: 13 m (x) by 10 m (y) incl. 1 m lobbies.
const COURT_SVG = (t) => `<svg viewBox="0 0 600 500" role="img" aria-label="${t.alt}" style="width:100%;max-width:560px;height:auto;display:block;margin:12px auto;background:#eef3f8;border-radius:12px">
<rect x="40" y="50" width="520" height="400" fill="#f2c879" stroke="#8a6420" stroke-width="2"/>
<rect x="40" y="50" width="520" height="40" fill="#e3a94e"/><rect x="40" y="410" width="520" height="40" fill="#e3a94e"/>
<g stroke="#fff" stroke-width="3">
<line x1="300" y1="50" x2="300" y2="450"/>
<line x1="150" y1="90" x2="150" y2="410"/><line x1="450" y1="90" x2="450" y2="410"/>
<line x1="110" y1="90" x2="110" y2="410" stroke-dasharray="10 6"/><line x1="490" y1="90" x2="490" y2="410" stroke-dasharray="10 6"/>
<line x1="40" y1="90" x2="560" y2="90"/><line x1="40" y1="410" x2="560" y2="410"/>
</g>
<g font-family="Inter, 'Noto Sans Devanagari', sans-serif" font-size="14" fill="#2b2b2b">
<text x="300" y="38" text-anchor="middle">${t.mid}</text>
<text x="420" y="75" text-anchor="middle">${t.lobby}</text>
<text x="150" y="250" text-anchor="middle" transform="rotate(-90 150 250)" dy="-8">${t.baulk}</text>
<text x="110" y="250" text-anchor="middle" transform="rotate(-90 110 250)" dy="-8">${t.bonus}</text>
<text x="40" y="250" text-anchor="middle" transform="rotate(-90 40 250)" dy="-8">${t.end}</text>
<text x="300" y="480" text-anchor="middle">${t.size}</text>
<text x="225" y="250" text-anchor="middle">${t.d375}</text>
</g>
<g stroke="#2b2b2b" stroke-width="1.2"><path d="M156 262 H294" marker-end="url(#k)" marker-start="url(#k)"/></g>
<defs><marker id="k" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10z" fill="#2b2b2b"/></marker></defs>
</svg>`;

const T = {
  en: {
    title: 'Kabaddi Rules Explained Simply — Court Size, Raid, Bonus, All Out, Super Tackle, PKL | NextGrade',
    desc: 'All the rules of kabaddi in plain English: 7 players, court size and lines, cant, raid, touch and bonus points, all out (lona), revival, do-or-die raid, super tackle, cards and Pro Kabaddi League rules.',
    h1: '🤼 Kabaddi rules explained simply',
    lead: 'Everything a new fan, a PE student or a school team needs: how big the court is, what the baulk and bonus lines mean, how a raider scores, when a player is out, and what is different in the Pro Kabaddi League. Checked on 30 December 2026.',
    crumbs: ['Home', 'Game rules'],
    hub: 'Court, raid, bonus point, all out and PKL rules',
    svg: { alt: 'Top view of a men\'s kabaddi court with mid line, baulk lines, bonus lines and lobbies', mid: 'Mid line', lobby: 'Lobby (1 m)', baulk: 'Baulk line', bonus: 'Bonus line', end: 'End line', size: 'Men: 13 m × 10 m including lobbies', d375: '3.75 m' },
    quickH: 'Quick answers',
    quick: [
      ['Players on court', '7 per team, with 3 to 5 substitutes.'],
      ['Court (men)', '13 m × 10 m including the two 1 m lobbies.'],
      ['Match time (men)', 'Two halves of 20 minutes with a 5-minute break.'],
      ['Raid', 'One raider at a time, saying "kabaddi" in one breath; 30 seconds in PKL.'],
      ['All out (lona)', '2 extra points to the side that puts out all 7 opponents.'],
      ['Bonus point', 'Only when 6 or 7 defenders are on court.'],
    ],
    secs: [
      ['Who makes the rules', [
        'In India, kabaddi is run by the Amateur Kabaddi Federation of India (AKFI), formed in 1972. Its rulebook, "Rules & Regulations of Kabaddi" (version 2.1.0), is used in school, university and national championships. The Pro Kabaddi League (PKL) uses the same game with a few rules of its own, such as the 30-second raid and the do-or-die raid. Kabaddi was shown at the 1936 Berlin Olympics as a demonstration sport, became a medal sport at the Asian Games in 1990 (women from 2010), and the first Kabaddi World Cup was held in Mumbai in 2004.',
      ]],
      ['Team and substitutes', [
        'Each team has 7 players on the court and 3 to 5 substitutes. Under the general rules up to five substitutions may be made in a match. In the PKL, since 2022 a team may name 14 players for a match and make seven changes during play plus one at half time.',
      ]],
      ['The court and its lines', [
        'The court is a rectangle split in two by the mid line. For men and junior boys it is 13 m long and 10 m wide; for women and junior girls 12 m × 8 m; for sub-juniors 11 m × 8 m. These sizes include the lobbies: a 1 m strip along each side line. All lines are 3 to 5 cm wide and count as part of the court, so a foot on the line is inside.',
        'In each half, the baulk line runs parallel to the mid line, 3.75 m away for men and junior boys and 3 m for women, junior girls and sub-juniors. A raider must cross it for the raid to count. The bonus line lies 1 m further back, towards the end line. Behind each end line, at least 2 m away, is a sitting block (8 m × 1 m for men) where players who are out wait to come back. There must be 4 m of clear space beyond each side line.',
      ]],
      ['Age and weight categories', [
        'AKFI events have weight limits. Men: up to 85 kg. Women: up to 75 kg. Junior boys: 20 years or younger on the last day of the event and up to 70 kg; they play on the men\'s court. Junior girls: 20 or younger and up to 65 kg, on the women\'s court. Sub-junior boys and girls: 16 or younger and up to 55 kg, on the 11 m × 8 m court.',
      ]],
      ['Match time', [
        'A men\'s match has two halves of 20 minutes, and a women\'s match two halves of 15 minutes, with a 5-minute interval. The teams change sides after half time.',
      ]],
      ['The raid and the cant', [
        'The game is a series of raids. One player, the raider, goes into the other half while saying "kabaddi, kabaddi…" without taking a new breath; this chant is the cant. The raider tries to touch one or more defenders with any part of the body and get back across the mid line. Only one raider may enter at a time; if two go in, or the raider stops the cant, the other team gets a technical point. In the PKL a raid lasts at most 30 seconds.',
        'The defenders, called antis, try to stop the raider from getting back, by holding or blocking. A raider who touches nobody must at least cross the baulk line; if not, the raider is out. A raid that ends with no points either way is an empty raid.',
      ]],
      ['How points are scored', [
        'Touch point: the raider gets one point for every defender touched before getting back safely; every touched defender is out. Tackle point: if the defenders stop the raider from getting back, the defending side gets one point and the raider is out. Bonus point: if 6 or 7 defenders are on court, a raider who puts one foot past the bonus line while the other foot is in the air, and then returns safely, earns one extra point. A player who steps out of the boundary is out, and the other side gets a point.',
        'All out, also called lona: when every player of a team is out, the other side gets 2 extra points and the whole team that was all out comes back on court together.',
      ]],
      ['Out rules and the lobby', [
        'A raider is out when tackled and held in the defenders\' half, when stepping out of bounds, when the cant breaks, or when failing to cross the baulk line without touching anyone. A defender is out when touched by a raider who gets back safely or when stepping out of the court.',
        'The lobbies are not in play at the start of a raid. They become part of the court only after the raider touches a defender, which starts the "struggle". A player who steps into a lobby before the struggle is out. If a defender is already out, or a defender pulls the raider\'s hair or clothes, the tackle does not count and the raider is safe.',
      ]],
      ['Revival: getting players back', [
        'Players who are out sit in the sitting block. For each point a team scores, one of its out players comes back, in the order they went out. A raider who scores three touch points brings back three team-mates; a tackle brings back one. Bonus points and penalty points do not bring anyone back.',
      ]],
      ['Do-or-die, super tackle and super raid (PKL)', [
        'These three terms come from the Pro Kabaddi League. If a team has two empty raids in a row, its third raid is a do-or-die raid: the raider must score, or is out and the defending side gets a point. A super tackle is a tackle made when the defending side has 3 or fewer players on court; it is worth 2 points, but the extra point does not bring back a player. A super raid is a raid that earns 3 or more points.',
      ]],
      ['Fouls and cards', [
        'Umpires show cards for bad conduct. A green card is a warning. A yellow card sends the player off for 2 minutes of playing time. A red card sends the player out of the match, and for serious or repeated faults out of the tournament. Two green cards make a yellow, and two yellow cards make a red. Cards can be shown to bench players and officials too, and the umpire can also give penalty points to the other side.',
      ]],
      ['Rules special to the Pro Kabaddi League', [
        'Since 2022 the PKL has dropped the lobby out: if the raider goes out of bounds before a tackle the raid simply ends, and a defender who steps into the lobby is not out. From season 12 (2025), a league match that ends level goes to a tie-breaker: each team names 5 raiders who raid in turn, outs and revivals do not apply, and the baulk line also counts as the bonus line. If it is still level, a golden raid follows, and if that does not settle it, a coin toss.',
      ]],
    ],
    quizH: 'Out or not out? Test yourself',
    quiz: [
      ['A raider touches no one and comes back without crossing the baulk line. Out?', 'Out. A raider must cross the baulk line, or touch a defender, for the raid to be valid.'],
      ['Only 5 defenders are on court and the raider crosses the bonus line. Bonus point?', 'No. The bonus line counts only when 6 or 7 defenders are on court.'],
      ['Before anyone has been touched, a defender steps into the lobby. Out?', 'Out under AKFI rules, because the lobby is in play only after contact. In the PKL since 2022 the defender is not out.'],
      ['The raider touches 2 defenders and gets back. How many players does the raiding team get back?', 'Two. Each point a team scores brings back one player who is out.'],
      ['Three defenders on court tackle the raider. What do they get?', 'In the PKL this is a super tackle: 2 points, but only one player comes back.'],
      ['Two players of the same team go in to raid at the same time. What happens?', 'The other team gets a technical point. Only one raider may enter at a time.'],
    ],
    faqH: 'Frequently asked questions',
    faq: [
      ['How many players are there in a kabaddi team?', 'Seven players on court for each team, plus 3 to 5 substitutes. PKL teams can name 14 players for a match.'],
      ['What is the size of a kabaddi court?', 'Men: 13 m × 10 m; women: 12 m × 8 m; sub-juniors: 11 m × 8 m. These include the 1 m lobbies on both sides.'],
      ['How long is a kabaddi match?', 'Men play two halves of 20 minutes and women two halves of 15 minutes, with a 5-minute break.'],
      ['What is a lona in kabaddi?', 'Lona is an all out: when every player of a team is out, the other team gets 2 extra points and the whole team comes back.'],
      ['When is a bonus point given?', 'When 6 or 7 defenders are on court and the raider puts a foot past the bonus line with the other foot in the air, then returns safely.'],
      ['What is a do-or-die raid?', 'In the PKL, the third raid after two empty raids in a row. The raider must score, or is out and the opponents get a point.'],
    ],
    srcH: 'Sources (checked 30 December 2026)',
    src: 'AKFI "Rules & Regulations of Kabaddi", version 2.1.0 (court, lines, categories); Pro Kabaddi League explainers (raid time, do-or-die, super tackle); news reports of PKL rule changes in 2022 (lobby, squad) and 2025 (tie-breaker). PKL rules can change before each season.',
    more: 'More game rules',
  },
  hi: {
    title: 'कबड्डी के नियम आसान भाषा में — कोर्ट का साइज़, रेड, बोनस, ऑल आउट, सुपर टैकल, PKL | NextGrade',
    desc: 'कबड्डी के सारे नियम आसान हिंदी में: 7 खिलाड़ी, कोर्ट का नाप और लाइनें, कैंट, रेड, टच और बोनस पॉइंट, ऑल आउट (लोना), रिवाइवल, डू-ऑर-डाई रेड, सुपर टैकल, कार्ड और प्रो कबड्डी लीग के नियम।',
    h1: '🤼 कबड्डी के नियम आसान भाषा में',
    lead: 'नए फ़ैन, शारीरिक शिक्षा के छात्र और स्कूल टीम के लिए सब कुछ: कोर्ट कितना बड़ा है, बॉक लाइन और बोनस लाइन का मतलब, रेडर पॉइंट कैसे लेता है, खिलाड़ी कब आउट होता है, और प्रो कबड्डी लीग में क्या अलग है। 30 दिसंबर 2026 को जाँचा गया।',
    crumbs: ['होम', 'खेलों के नियम'],
    hub: 'कोर्ट, रेड, बोनस पॉइंट, ऑल आउट और PKL के नियम',
    svg: { alt: 'ऊपर से देखा गया पुरुषों का कबड्डी कोर्ट — मिड लाइन, बॉक लाइन, बोनस लाइन और लॉबी', mid: 'मिड लाइन', lobby: 'लॉबी (1 मी.)', baulk: 'बॉक लाइन', bonus: 'बोनस लाइन', end: 'एंड लाइन', size: 'पुरुष: 13 मी. × 10 मी., लॉबी सहित', d375: '3.75 मी.' },
    quickH: 'झटपट जवाब',
    quick: [
      ['कोर्ट पर खिलाड़ी', 'हर टीम के 7, साथ में 3 से 5 सब्स्टीट्यूट।'],
      ['कोर्ट (पुरुष)', '13 मी. × 10 मी., दोनों तरफ़ की 1 मी. लॉबी मिलाकर।'],
      ['मैच का समय (पुरुष)', '20-20 मिनट के दो हाफ़, बीच में 5 मिनट।'],
      ['रेड', 'एक बार में एक रेडर, एक साँस में "कबड्डी" बोलते हुए; PKL में 30 सेकंड।'],
      ['ऑल आउट (लोना)', 'सामने के सातों खिलाड़ी आउट करने पर 2 अतिरिक्त पॉइंट।'],
      ['बोनस पॉइंट', 'तभी, जब कोर्ट पर 6 या 7 डिफ़ेंडर हों।'],
    ],
    secs: [
      ['नियम कौन बनाता है', [
        'भारत में कबड्डी अमेच्योर कबड्डी फ़ेडरेशन ऑफ़ इंडिया (AKFI) चलाता है, जो 1972 में बना। उसकी नियम-पुस्तक "Rules & Regulations of Kabaddi" (संस्करण 2.1.0) स्कूल, यूनिवर्सिटी और नेशनल चैंपियनशिप में चलती है। प्रो कबड्डी लीग (PKL) यही खेल कुछ अपने नियमों के साथ खेलती है, जैसे 30 सेकंड की रेड और डू-ऑर-डाई रेड। कबड्डी 1936 के बर्लिन ओलंपिक में प्रदर्शन खेल के रूप में दिखाई गई, 1990 से एशियन गेम्स में मेडल वाला खेल है (महिलाएँ 2010 से), और पहला कबड्डी वर्ल्ड कप 2004 में मुंबई में हुआ।',
      ]],
      ['टीम और सब्स्टीट्यूट', [
        'हर टीम के 7 खिलाड़ी कोर्ट पर होते हैं और 3 से 5 सब्स्टीट्यूट। सामान्य नियमों में एक मैच में ज़्यादा से ज़्यादा पाँच बदलाव हो सकते हैं। PKL में 2022 से टीम मैच के लिए 14 खिलाड़ी चुन सकती है और खेल के दौरान सात बदलाव, साथ में हाफ़ टाइम पर एक।',
      ]],
      ['कोर्ट और उसकी लाइनें', [
        'कोर्ट एक आयत है जिसे मिड लाइन दो हिस्सों में बाँटती है। पुरुषों और जूनियर लड़कों के लिए 13 मी. लंबा और 10 मी. चौड़ा; महिलाओं और जूनियर लड़कियों के लिए 12 मी. × 8 मी.; सब-जूनियर के लिए 11 मी. × 8 मी.। इन नापों में लॉबी शामिल है — दोनों साइड लाइन के साथ 1 मी. की पट्टी। सारी लाइनें 3 से 5 सेमी चौड़ी होती हैं और कोर्ट का हिस्सा मानी जाती हैं, यानी लाइन पर पैर = अंदर।',
        'हर हाफ़ में मिड लाइन के समानांतर बॉक लाइन होती है — पुरुषों और जूनियर लड़कों के लिए 3.75 मी. दूर, महिलाओं, जूनियर लड़कियों और सब-जूनियर के लिए 3 मी.। रेड गिनी जाए, इसके लिए रेडर को इसे पार करना होता है। बोनस लाइन उससे 1 मी. और पीछे, एंड लाइन की तरफ़ होती है। हर एंड लाइन के पीछे, कम से कम 2 मी. दूर, सिटिंग ब्लॉक होता है (पुरुषों के लिए 8 मी. × 1 मी.), जहाँ आउट हुए खिलाड़ी वापसी का इंतज़ार करते हैं। हर साइड लाइन के बाहर 4 मी. ख़ाली जगह होनी चाहिए।',
      ]],
      ['उम्र और वज़न की श्रेणियाँ', [
        'AKFI के मुक़ाबलों में वज़न की सीमा होती है। पुरुष: 85 किलो तक। महिला: 75 किलो तक। जूनियर लड़के: प्रतियोगिता के आख़िरी दिन 20 साल या कम और 70 किलो तक; ये पुरुषों के कोर्ट पर खेलते हैं। जूनियर लड़कियाँ: 20 साल या कम और 65 किलो तक, महिलाओं के कोर्ट पर। सब-जूनियर लड़के और लड़कियाँ: 16 साल या कम और 55 किलो तक, 11 मी. × 8 मी. के कोर्ट पर।',
      ]],
      ['मैच का समय', [
        'पुरुषों का मैच 20-20 मिनट के दो हाफ़ का और महिलाओं का 15-15 मिनट के दो हाफ़ का होता है, बीच में 5 मिनट का ब्रेक। हाफ़ टाइम के बाद टीमें पाले बदलती हैं।',
      ]],
      ['रेड और कैंट', [
        'पूरा खेल रेडों से चलता है। एक खिलाड़ी — रेडर — बिना नई साँस लिए "कबड्डी, कबड्डी…" बोलते हुए सामने वाले पाले में जाता है; इसी बोलने को कैंट कहते हैं। रेडर शरीर के किसी भी हिस्से से एक या ज़्यादा डिफ़ेंडर को छूकर मिड लाइन पार करके वापस आने की कोशिश करता है। एक बार में एक ही रेडर जा सकता है; दो चले जाएँ या रेडर कैंट तोड़ दे, तो सामने वाली टीम को टेक्निकल पॉइंट मिलता है। PKL में एक रेड ज़्यादा से ज़्यादा 30 सेकंड की होती है।',
        'डिफ़ेंडर — जिन्हें एंटी भी कहते हैं — पकड़कर या रास्ता रोककर रेडर को वापस जाने से रोकते हैं। जो रेडर किसी को न छुए, उसे कम से कम बॉक लाइन पार करनी होती है; वरना वह आउट। जिस रेड में किसी को पॉइंट न मिले, वह एम्प्टी रेड है।',
      ]],
      ['पॉइंट कैसे मिलते हैं', [
        'टच पॉइंट: रेडर जितने डिफ़ेंडर छूकर सुरक्षित लौटे, उतने पॉइंट; छुए गए सारे डिफ़ेंडर आउट। टैकल पॉइंट: डिफ़ेंडर रेडर को लौटने से रोक लें, तो उन्हें एक पॉइंट और रेडर आउट। बोनस पॉइंट: कोर्ट पर 6 या 7 डिफ़ेंडर हों, और रेडर एक पैर बोनस लाइन के पार रखे जबकि दूसरा पैर हवा में हो, फिर सुरक्षित लौटे, तो एक पॉइंट और। बाउंड्री से बाहर जाने वाला खिलाड़ी आउट होता है और सामने वाली टीम को पॉइंट मिलता है।',
        'ऑल आउट, जिसे लोना भी कहते हैं: जब किसी टीम के सारे खिलाड़ी आउट हो जाएँ, तो दूसरी टीम को 2 अतिरिक्त पॉइंट मिलते हैं और ऑल आउट हुई पूरी टीम एक साथ कोर्ट पर लौट आती है।',
      ]],
      ['आउट के नियम और लॉबी', [
        'रेडर आउट होता है जब डिफ़ेंडर उसे अपने पाले में पकड़कर रोक लें, जब वह बाउंड्री से बाहर जाए, जब कैंट टूट जाए, या जब किसी को छुए बिना बॉक लाइन पार न करे। डिफ़ेंडर आउट होता है जब सुरक्षित लौटने वाला रेडर उसे छू जाए या जब वह कोर्ट से बाहर जाए।',
        'रेड की शुरुआत में लॉबी खेल में नहीं होती। रेडर के किसी डिफ़ेंडर को छूते ही "स्ट्रगल" शुरू होता है, और तभी लॉबी कोर्ट का हिस्सा बनती है। स्ट्रगल से पहले लॉबी में पैर रखने वाला खिलाड़ी आउट। अगर पकड़ने वालों में कोई पहले से आउट खिलाड़ी हो, या डिफ़ेंडर रेडर के बाल या कपड़े खींचे, तो टैकल नहीं गिना जाता और रेडर सुरक्षित रहता है।',
      ]],
      ['रिवाइवल: खिलाड़ियों की वापसी', [
        'आउट हुए खिलाड़ी सिटिंग ब्लॉक में बैठते हैं। टीम जितने पॉइंट बनाए, उतने आउट खिलाड़ी लौटते हैं — उसी क्रम में जिसमें वे आउट हुए थे। तीन टच पॉइंट लेने वाला रेडर तीन साथियों को वापस लाता है; एक टैकल एक को। बोनस पॉइंट और पेनल्टी पॉइंट से कोई वापस नहीं आता।',
      ]],
      ['डू-ऑर-डाई, सुपर टैकल और सुपर रेड (PKL)', [
        'ये तीनों शब्द प्रो कबड्डी लीग से आए हैं। किसी टीम की लगातार दो रेड एम्प्टी जाएँ, तो तीसरी रेड डू-ऑर-डाई होती है: रेडर को पॉइंट लेना ही होगा, वरना वह आउट और सामने वाली टीम को एक पॉइंट। सुपर टैकल वह टैकल है जो तब हो जब डिफ़ेंडिंग टीम के कोर्ट पर 3 या कम खिलाड़ी हों; इसके 2 पॉइंट मिलते हैं, पर अतिरिक्त पॉइंट से कोई खिलाड़ी वापस नहीं आता। सुपर रेड वह रेड है जिसमें 3 या ज़्यादा पॉइंट मिलें।',
      ]],
      ['फ़ाउल और कार्ड', [
        'ग़लत बर्ताव पर अंपायर कार्ड दिखाते हैं। हरा कार्ड चेतावनी है। पीला कार्ड खिलाड़ी को खेल के 2 मिनट के लिए बाहर भेजता है। लाल कार्ड पर खिलाड़ी मैच से बाहर, और गंभीर या बार-बार की ग़लती पर टूर्नामेंट से भी। दो हरे कार्ड = एक पीला, दो पीले = एक लाल। कार्ड बेंच के खिलाड़ियों और अधिकारियों को भी मिल सकते हैं, और अंपायर सामने वाली टीम को पेनल्टी पॉइंट भी दे सकते हैं।',
      ]],
      ['प्रो कबड्डी लीग के अपने नियम', [
        '2022 से PKL में लॉबी से आउट होना हटा दिया गया: टैकल से पहले रेडर बाहर चला जाए तो रेड बस ख़त्म हो जाती है, और लॉबी में पैर रखने वाला डिफ़ेंडर आउट नहीं होता। सीज़न 12 (2025) से लीग का बराबरी पर ख़त्म हुआ मैच टाई-ब्रेकर में जाता है: हर टीम 5 रेडर चुनती है जो बारी-बारी रेड करते हैं, आउट और रिवाइवल नहीं होते, और बॉक लाइन ही बोनस लाइन मानी जाती है। फिर भी बराबरी रहे तो गोल्डन रेड, और उससे भी फ़ैसला न हो तो टॉस।',
      ]],
    ],
    quizH: 'आउट या नॉट आउट? ख़ुद को परखें',
    quiz: [
      ['रेडर ने किसी को नहीं छुआ और बॉक लाइन पार किए बिना लौट आया। आउट?', 'आउट। रेड सही होने के लिए रेडर को बॉक लाइन पार करनी होती है या किसी डिफ़ेंडर को छूना होता है।'],
      ['कोर्ट पर सिर्फ़ 5 डिफ़ेंडर हैं और रेडर ने बोनस लाइन पार की। बोनस पॉइंट?', 'नहीं। बोनस लाइन तभी गिनी जाती है जब कोर्ट पर 6 या 7 डिफ़ेंडर हों।'],
      ['किसी को छूने से पहले ही एक डिफ़ेंडर लॉबी में चला गया। आउट?', 'AKFI नियमों में आउट, क्योंकि लॉबी छूने के बाद ही खेल में आती है। PKL में 2022 से वह आउट नहीं है।'],
      ['रेडर 2 डिफ़ेंडर छूकर लौट आया। रेड करने वाली टीम के कितने खिलाड़ी लौटेंगे?', 'दो। टीम के हर पॉइंट पर एक आउट खिलाड़ी लौटता है।'],
      ['कोर्ट पर बचे तीन डिफ़ेंडरों ने रेडर को पकड़ लिया। उन्हें क्या मिलेगा?', 'PKL में यह सुपर टैकल है: 2 पॉइंट, पर लौटेगा सिर्फ़ एक खिलाड़ी।'],
      ['एक ही टीम के दो खिलाड़ी एक साथ रेड करने चले गए। क्या होगा?', 'सामने वाली टीम को टेक्निकल पॉइंट मिलेगा। एक बार में एक ही रेडर जा सकता है।'],
    ],
    faqH: 'अक्सर पूछे जाने वाले सवाल',
    faq: [
      ['कबड्डी टीम में कितने खिलाड़ी होते हैं?', 'हर टीम के 7 खिलाड़ी कोर्ट पर, साथ में 3 से 5 सब्स्टीट्यूट। PKL टीमें एक मैच के लिए 14 खिलाड़ी चुन सकती हैं।'],
      ['कबड्डी कोर्ट का साइज़ कितना होता है?', 'पुरुष: 13 मी. × 10 मी.; महिला: 12 मी. × 8 मी.; सब-जूनियर: 11 मी. × 8 मी.। इनमें दोनों तरफ़ की 1 मी. लॉबी शामिल है।'],
      ['कबड्डी मैच कितने समय का होता है?', 'पुरुषों के 20-20 मिनट के और महिलाओं के 15-15 मिनट के दो हाफ़, बीच में 5 मिनट का ब्रेक।'],
      ['कबड्डी में लोना क्या है?', 'लोना यानी ऑल आउट: किसी टीम के सारे खिलाड़ी आउट होने पर दूसरी टीम को 2 अतिरिक्त पॉइंट और पूरी टीम की वापसी।'],
      ['बोनस पॉइंट कब मिलता है?', 'जब कोर्ट पर 6 या 7 डिफ़ेंडर हों और रेडर एक पैर बोनस लाइन के पार रखे, दूसरा पैर हवा में हो, फिर सुरक्षित लौटे।'],
      ['डू-ऑर-डाई रेड क्या है?', 'PKL में लगातार दो एम्प्टी रेड के बाद की तीसरी रेड। रेडर को पॉइंट लेना ही होगा, वरना वह आउट और सामने वाली टीम को एक पॉइंट।'],
    ],
    srcH: 'स्रोत (30 दिसंबर 2026 को जाँचे गए)',
    src: 'AKFI "Rules & Regulations of Kabaddi", संस्करण 2.1.0 (कोर्ट, लाइनें, श्रेणियाँ); प्रो कबड्डी लीग की जानकारी (रेड का समय, डू-ऑर-डाई, सुपर टैकल); 2022 (लॉबी, टीम) और 2025 (टाई-ब्रेकर) के PKL बदलावों की ख़बरें। PKL के नियम हर सीज़न से पहले बदल सकते हैं।',
    more: 'खेलों के और नियम',
  },
  hinglish: {
    title: 'Kabaddi Ke Rules Aasan Bhasha Mein — Court Size, Raid, Bonus, All Out, Super Tackle, PKL | NextGrade',
    desc: 'Kabaddi ke saare rules simple Hinglish mein: 7 players, court ka naap aur lines, cant, raid, touch aur bonus point, all out (lona), revival, do-or-die raid, super tackle, cards aur Pro Kabaddi League ke rules.',
    h1: '🤼 Kabaddi ke rules aasan bhasha mein',
    lead: 'Naye fans, PE ke students aur school team ke liye sab kuch: court kitna bada hota hai, baulk line aur bonus line ka matlab, raider point kaise leta hai, player kab out hota hai, aur Pro Kabaddi League mein kya alag hai. 30 December 2026 ko check kiya gaya.',
    crumbs: ['Home', 'Khel ke rules'],
    hub: 'Court, raid, bonus point, all out aur PKL ke rules',
    svg: { alt: 'Upar se dikhta men\'s kabaddi court — mid line, baulk line, bonus line aur lobby', mid: 'Mid line', lobby: 'Lobby (1 m)', baulk: 'Baulk line', bonus: 'Bonus line', end: 'End line', size: 'Men: 13 m × 10 m, lobby milakar', d375: '3.75 m' },
    quickH: 'Jhatpat jawab',
    quick: [
      ['Court par players', 'Har team ke 7, saath mein 3 se 5 substitute.'],
      ['Court (men)', '13 m × 10 m, dono side ki 1 m lobby milakar.'],
      ['Match time (men)', '20-20 minute ke do half, beech mein 5 minute.'],
      ['Raid', 'Ek baar mein ek raider, ek saans mein "kabaddi" bolte hue; PKL mein 30 second.'],
      ['All out (lona)', 'Saamne ke saaton players out karne par 2 extra point.'],
      ['Bonus point', 'Sirf tab, jab court par 6 ya 7 defenders hon.'],
    ],
    secs: [
      ['Rules kaun banata hai', [
        'India mein kabaddi Amateur Kabaddi Federation of India (AKFI) chalata hai, jo 1972 mein bana. Iski rulebook "Rules & Regulations of Kabaddi" (version 2.1.0) school, university aur national championship mein chalti hai. Pro Kabaddi League (PKL) yahi khel kuch apne rules ke saath khelti hai, jaise 30 second ki raid aur do-or-die raid. Kabaddi 1936 ke Berlin Olympics mein demonstration sport ke roop mein dikhayi gayi thi, 1990 se Asian Games mein medal wala khel hai (women 2010 se), aur pehla Kabaddi World Cup 2004 mein Mumbai mein hua.',
      ]],
      ['Team aur substitute', [
        'Har team ke 7 players court par hote hain aur 3 se 5 substitute. General rules mein ek match mein zyada se zyada paanch badlaav ho sakte hain. PKL mein 2022 se team match ke liye 14 players chun sakti hai aur khel ke beech saat badlaav, plus half time par ek.',
      ]],
      ['Court aur uski lines', [
        'Court ek rectangle hai jise mid line do hisson mein baantti hai. Men aur junior boys ke liye 13 m lamba aur 10 m chauda; women aur junior girls ke liye 12 m × 8 m; sub-junior ke liye 11 m × 8 m. In naapon mein lobby shaamil hai — dono side line ke saath 1 m ki patti. Saari lines 3 se 5 cm chaudi hoti hain aur court ka hissa maani jaati hain, yaani line par pair = andar.',
        'Har half mein mid line ke parallel baulk line hoti hai — men aur junior boys ke liye 3.75 m door, women, junior girls aur sub-junior ke liye 3 m. Raid count ho, iske liye raider ko ise paar karna padta hai. Bonus line usse 1 m aur peeche, end line ki taraf hoti hai. Har end line ke peeche, kam se kam 2 m door, sitting block hota hai (men ke liye 8 m × 1 m), jahan out hue players wapsi ka wait karte hain. Har side line ke bahar 4 m khaali jagah honi chahiye.',
      ]],
      ['Age aur weight category', [
        'AKFI ke muqablon mein weight limit hoti hai. Men: 85 kg tak. Women: 75 kg tak. Junior boys: event ke aakhri din 20 saal ya kam aur 70 kg tak; ye men ke court par khelte hain. Junior girls: 20 saal ya kam aur 65 kg tak, women ke court par. Sub-junior boys aur girls: 16 saal ya kam aur 55 kg tak, 11 m × 8 m ke court par.',
      ]],
      ['Match ka time', [
        'Men ka match 20-20 minute ke do half ka aur women ka 15-15 minute ke do half ka hota hai, beech mein 5 minute ka break. Half time ke baad teams paale badalti hain.',
      ]],
      ['Raid aur cant', [
        'Poora khel raids se chalta hai. Ek player — raider — bina nayi saans liye "kabaddi, kabaddi…" bolte hue saamne wale paale mein jaata hai; isi bolne ko cant kehte hain. Raider body ke kisi bhi hisse se ek ya zyada defenders ko chhoo kar mid line paar karke wapas aane ki koshish karta hai. Ek baar mein ek hi raider ja sakta hai; do chale jaayein ya raider cant tod de, to saamne wali team ko technical point milta hai. PKL mein ek raid zyada se zyada 30 second ki hoti hai.',
        'Defenders — jinhe antis bhi kehte hain — pakad kar ya raasta rok kar raider ko wapas jaane se rokte hain. Jo raider kisi ko na chhuye, use kam se kam baulk line paar karni hoti hai; warna woh out. Jis raid mein kisi ko point na mile, woh empty raid hai.',
      ]],
      ['Point kaise milte hain', [
        'Touch point: raider jitne defenders chhoo kar safe lautay, utne point; chhuye gaye saare defenders out. Tackle point: defenders raider ko lautne se rok lein, to unhe ek point aur raider out. Bonus point: court par 6 ya 7 defenders hon, aur raider ek pair bonus line ke paar rakhe jabki doosra pair hawa mein ho, phir safe lautay, to ek point aur. Boundary se bahar jaane wala player out hota hai aur saamne wali team ko point milta hai.',
        'All out, jise lona bhi kehte hain: jab kisi team ke saare players out ho jaayein, to doosri team ko 2 extra point milte hain aur all out hui poori team ek saath court par laut aati hai.',
      ]],
      ['Out ke rules aur lobby', [
        'Raider out hota hai jab defenders use apne paale mein pakad kar rok lein, jab woh boundary se bahar jaaye, jab cant toot jaaye, ya jab kisi ko chhuye bina baulk line paar na kare. Defender out hota hai jab safe lautne wala raider use chhoo jaaye ya jab woh court se bahar jaaye.',
        'Raid ki shuruaat mein lobby khel mein nahi hoti. Raider ke kisi defender ko chhoote hi "struggle" shuru hota hai, aur tabhi lobby court ka hissa banti hai. Struggle se pehle lobby mein pair rakhne wala player out. Agar pakadne walon mein koi pehle se out player ho, ya defender raider ke baal ya kapde kheenche, to tackle nahi gina jaata aur raider safe rehta hai.',
      ]],
      ['Revival: players ki wapsi', [
        'Out hue players sitting block mein baithte hain. Team jitne point banaaye, utne out players laut-te hain — usi order mein jismein woh out hue the. Teen touch point lene wala raider teen saathiyon ko wapas laata hai; ek tackle ek ko. Bonus point aur penalty point se koi wapas nahi aata.',
      ]],
      ['Do-or-die, super tackle aur super raid (PKL)', [
        'Ye teeno shabd Pro Kabaddi League se aaye hain. Kisi team ki lagataar do raid empty jaayein, to teesri raid do-or-die hoti hai: raider ko point lena hi hoga, warna woh out aur saamne wali team ko ek point. Super tackle woh tackle hai jo tab ho jab defending team ke court par 3 ya kam players hon; iske 2 point milte hain, par extra point se koi player wapas nahi aata. Super raid woh raid hai jismein 3 ya zyada point milein.',
      ]],
      ['Foul aur card', [
        'Galat bartaav par umpire card dikhate hain. Green card warning hai. Yellow card player ko khel ke 2 minute ke liye bahar bhejta hai. Red card par player match se bahar, aur serious ya baar-baar ki galti par tournament se bhi. Do green card = ek yellow, do yellow = ek red. Card bench ke players aur officials ko bhi mil sakte hain, aur umpire saamne wali team ko penalty point bhi de sakte hain.',
      ]],
      ['Pro Kabaddi League ke apne rules', [
        '2022 se PKL mein lobby se out hona hata diya gaya: tackle se pehle raider bahar chala jaaye to raid bas khatam ho jaati hai, aur lobby mein pair rakhne wala defender out nahi hota. Season 12 (2025) se league ka barabari par khatam hua match tie-breaker mein jaata hai: har team 5 raider chunti hai jo baari-baari raid karte hain, out aur revival nahi hote, aur baulk line hi bonus line maani jaati hai. Phir bhi barabari rahe to golden raid, aur usse bhi faisla na ho to toss.',
      ]],
    ],
    quizH: 'Out ya not out? Khud ko test karo',
    quiz: [
      ['Raider ne kisi ko nahi chhua aur baulk line paar kiye bina laut aaya. Out?', 'Out. Raid sahi hone ke liye raider ko baulk line paar karni hoti hai ya kisi defender ko chhoona hota hai.'],
      ['Court par sirf 5 defenders hain aur raider ne bonus line paar ki. Bonus point?', 'Nahi. Bonus line tabhi gini jaati hai jab court par 6 ya 7 defenders hon.'],
      ['Kisi ko chhoone se pehle hi ek defender lobby mein chala gaya. Out?', 'AKFI rules mein out, kyunki lobby contact ke baad hi khel mein aati hai. PKL mein 2022 se woh out nahi hai.'],
      ['Raider 2 defenders chhoo kar laut aaya. Raiding team ke kitne players lautenge?', 'Do. Team ke har point par ek out player lautta hai.'],
      ['Court par bache teen defenders ne raider ko pakad liya. Unhe kya milega?', 'PKL mein yeh super tackle hai: 2 point, par lautega sirf ek player.'],
      ['Ek hi team ke do players ek saath raid karne chale gaye. Kya hoga?', 'Saamne wali team ko technical point milega. Ek baar mein ek hi raider ja sakta hai.'],
    ],
    faqH: 'Aksar poochhe jaane wale sawaal',
    faq: [
      ['Kabaddi team mein kitne players hote hain?', 'Har team ke 7 players court par, saath mein 3 se 5 substitute. PKL teams ek match ke liye 14 players chun sakti hain.'],
      ['Kabaddi court ka size kitna hota hai?', 'Men: 13 m × 10 m; women: 12 m × 8 m; sub-junior: 11 m × 8 m. Inmein dono side ki 1 m lobby shaamil hai.'],
      ['Kabaddi match kitne time ka hota hai?', 'Men ke 20-20 minute ke aur women ke 15-15 minute ke do half, beech mein 5 minute ka break.'],
      ['Kabaddi mein lona kya hai?', 'Lona yaani all out: kisi team ke saare players out hone par doosri team ko 2 extra point aur poori team ki wapsi.'],
      ['Bonus point kab milta hai?', 'Jab court par 6 ya 7 defenders hon aur raider ek pair bonus line ke paar rakhe, doosra pair hawa mein ho, phir safe lautay.'],
      ['Do-or-die raid kya hai?', 'PKL mein lagataar do empty raid ke baad ki teesri raid. Raider ko point lena hi hoga, warna woh out aur saamne wali team ko ek point.'],
    ],
    srcH: 'Sources (30 December 2026 ko check kiye)',
    src: 'AKFI "Rules & Regulations of Kabaddi", version 2.1.0 (court, lines, categories); Pro Kabaddi League ki jaankari (raid time, do-or-die, super tackle); 2022 (lobby, squad) aur 2025 (tie-breaker) ke PKL badlaav ki khabrein. PKL ke rules har season se pehle badal sakte hain.',
    more: 'Aur khelon ke rules',
  },
};

export const KABADDI_LANGS = ['hi', 'en', 'hinglish'];
export const KABADDI_PATH = '/khel/kabaddi-rules/';

export function kabaddiPage(code, { esc, P, L }) {
  const t = T[code]; if (!t) return null;
  const quick = `<h2>${esc(t.quickH)}</h2><div class="table-wrap"><table class="months"><tbody>${t.quick.map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</tbody></table></div>`;
  const secs = t.secs.map(([h, ps], i) => `<h2>${esc(h)}</h2>${i === 2 ? COURT_SVG(t.svg) : ''}${ps.map((p) => `<p>${esc(p)}</p>`).join('')}${i === 5 ? '<div class="ad" aria-hidden="true"></div>' : ''}`).join('\n');
  const det = (a) => `<div class="faq">${a.map(([q, x]) => `<details><summary>${esc(q)}</summary><p>${esc(x)}</p></details>`).join('')}</div>`;
  const body = `<article class="wrap narrow article">
<p class="crumbs"><a href="${P(L, '/')}">${esc(t.crumbs[0])}</a> › <a href="${P(L, '/khel/')}">${esc(t.crumbs[1])}</a> › 🤼</p>
<h1>${esc(t.h1)}</h1>
<p class="lead">${esc(t.lead)}</p>
${quick}
${secs}
<h2>${esc(t.quizH)}</h2>${det(t.quiz)}
<h2>${esc(t.faqH)}</h2>${det(t.faq)}
<h2>${esc(t.srcH)}</h2><p><small>${esc(t.src)}</small></p>
<p><a class="btn btn-ghost" href="${P(L, '/khel/')}">${esc(t.more)} →</a></p>
</article>`;
  return { path: KABADDI_PATH, title: t.title, description: t.desc, h1: t.h1.replace(/^\S+\s/, ''), hub: t.hub, body, faq: t.faq.map(([q, a]) => ({ q, a })) };
}
