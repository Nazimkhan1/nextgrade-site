import { WISHES_JAN_I18N } from '../wishes-jan.mjs';
import { WISHES_VAL_I18N } from '../wishes-valentine.mjs';
import { WISHES_JAN2_I18N } from '../wishes-jan2.mjs';
import { WISHES_EXAM_I18N } from '../wishes-exam.mjs';
import { WISHES_MAR_I18N } from '../wishes-mar.mjs';
import { WISHES_WED_I18N } from '../wishes-wedding.mjs';
/**
 * Hinglish (Hindi in Roman letters) content. Keys match the slugs in
 * src/festivals.mjs and src/wishes.mjs. The second wish list on each page is
 * the English list from those files.
 */
const festivals = {
  christmas: {
    name: 'Christmas',
    when: 'Har saal 25 December',
    where: 'Poori duniya mein; Bharat mein Goa, Kerala, North-East aur bade shehron mein khaas dhoom',
    intro: 'Christmas Yeshu (Jesus Christ) ke janm ki khushi mein manaya jaane wala tyohar hai. Aaj ye sirf Isai samudaay ka nahi, balki har us insaan ka tyohar ban gaya hai jo pyaar, baantne aur naye saal ki umeed mein vishwas rakhta hai.',
    sections: [
      { h: 'Christmas kyun manate hain', p: ['Isai manyata ke anusaar Yeshu ka janm Bethlehem mein ek saadharan gaushala mein hua tha. Unka sandesh tha — ek-doosre se pyaar karo, zaroorat-mand ki madad karo aur maaf karna seekho. Christmas isi sandesh ko yaad karne ka din hai.', '25 December ki tareekh chauthi sadi se Rome mein manayi jaane lagi aur dheere-dheere poori duniya mein yahi tareekh apna li gayi.'] },
      { h: 'Kaise manate hain', p: ['24 December ki raat "Christmas Eve" hoti hai. Churchon mein aadhi raat ki prarthana (midnight mass) hoti hai aur carols gaaye jaate hain.', 'Gharon mein Christmas tree sajaya jaata hai — us par taare, ghantiyan, rang-birangi lights aur chhote tohfe latkaye jaate hain. Bachchon ke liye Santa Claus tohfe laate hain, ye kahani har bachche ki pasandeeda hai.', 'Bharat mein plum cake, cookies aur Goa-Kerala mein khaas pakwan bante hain. Log ek-doosre ke ghar mithai aur cake bhejte hain.'] },
      { h: 'Is Christmas kuch achha karo', p: ['Kisi anaathaalay ya vriddhashram mein thoda samay bitao, purane garam kapde zaroorat-mandon ko do, ya kisi akele padosi ko cake de aao. Christmas ka asli matlab yahi hai.'] },
    ],
    wishes: [
      'Christmas ka ye paavan din aapke ghar mein khushiyon ki roshni aur dil mein sukoon le kar aaye. Merry Christmas!',
      'Santa aapki har chhoti-badi khwaahish poori kare aur aane wala saal pyaar se bhara rahe. Merry Christmas!',
      'Cake ki mithaas, carols ki dhun aur apno ka saath — yahi hai Christmas. Aapko aur aapke parivaar ko dher saari shubhkamnayein.',
      'Yeshu ke prem aur karuna ka sandesh hamesha aapke saath rahe. Christmas ki haardik badhaai!',
      'Christmas tree ki roshni jaisi chamak aapki zindagi mein hamesha bani rahe. Merry Christmas!',
    ],
    faq: [
      { q: 'Christmas kis tareekh ko aata hai?', a: 'Christmas har saal 25 December ko manaya jaata hai. 24 December ki shaam "Christmas Eve" kehlaati hai.' },
      { q: 'Christmas tree kyun sajate hain?', a: 'Sadabahar ped sardiyon mein bhi hara rehta hai, isliye ise jeevan aur umeed ka prateek maana jaata hai. Saja hua ped ghar mein khushi aur raunak laata hai.' },
      { q: 'Bharat mein Christmas kahan sabse zyada manaya jaata hai?', a: 'Goa, Kerala, Mizoram, Nagaland, Meghalaya aur Mumbai, Kolkata, Bengaluru jaise shehron mein.' },
    ],
  },
  'new-year': {
    name: 'New Year',
    when: 'Har saal 1 January (31 December ki raat se jashn)',
    where: 'Poori duniya',
    intro: 'Naya saal Gregorian calendar ke pehle din, 1 January ko manaya jaata hai. Ye beete saal ko thank you kehne aur aane wale saal ke liye naye iraade banane ka din hai.',
    sections: [
      { h: 'Naye saal ka jashn', p: ['31 December ki raat log parivaar aur doston ke saath ikattha hote hain aur theek aadhi raat ko countdown ke saath naye saal ka swagat karte hain. Aatishbaazi, music aur "Happy New Year" ke messages is raat ki pehchaan hain.', 'Bharat mein kai log saal ke pehle din mandir, gurudwara, masjid ya church jaa kar naye saal ki shuruaat karte hain.'] },
      { h: 'Naye saal ke sankalp (Resolutions)', p: ['Naya saal apne liye chhote-chhote goals tay karne ka achha mauka hai — roz tehelna, har mahine kuch paise bachana, koi nayi bhasha ya hunar seekhna. Sankalp chhote aur saaf rakho, to nibhaana aasaan hota hai.', 'Kharche pe nazar rakhna bhi ek achha sankalp hai — iske liye hamara free app Hisab Kitab use kar sakte ho.'] },
      { h: 'Bharat ke doosre nav varsh', p: ['Bharat mein kai kshetriya nav varsh bhi manaye jaate hain — jaise Chaitra Shukla Pratipada (Hindu Nav Samvatsar), Gudi Padwa, Ugadi, Baisakhi, Pohela Boishakh, Puthandu aur Vishu. Ye zyadatar March-April mein aate hain.'] },
    ],
    wishes: [
      'Saal naya hai, sapne naye hain — har sapna is saal sach ho. Happy New Year 2027!',
      '2027 aapke liye sehat, sukoon aur apnon ka saath lekar aaye. Naya saal mubarak!',
      'Calendar badla hai, ummeedein nahi — aapki har koshish is saal rang laaye. Happy New Year!',
      'Jo beet gaya uska shukriya, jo aane wala hai uska swagat. 2027 ki dheron shubhkamnayein!',
      'Chhoti-chhoti khushiyan, bade-bade sapne aur dher saara pyaar — yahi hai meri dua 2027 ke liye.',
      'Naye saal mein aapki muskaan kabhi kam na ho. Happy New Year!',
      'Naya saal aapke liye nayi umeedein, nayi kaamyaabi aur dher saari khushiyan le kar aaye. Happy New Year!',
      'Beete saal ki yaadein meethi rahein aur aane wala saal usse bhi behtar ho. Naya saal mubarak!',
      'Har din ek naya mauka hai, aur ye saal aise 365 mauke le kar aaya hai. Happy New Year!',
      'Aapke ghar mein sehat, sukoon aur samriddhi bani rahe. Naye saal ki bahut-bahut badhaai!',
      'Purane gile-shikwe bhool kar naye saal mein nayi shuruaat karein. Happy New Year!',
    ],
    faq: [
      { q: 'Naya saal 1 January ko hi kyun manate hain?', a: 'Aaj duniya bhar mein Gregorian calendar chalta hai, jiska pehla din 1 January hai. Isliye international naya saal isi din manaya jaata hai.' },
      { q: 'Hindu nav varsh kab hota hai?', a: 'Hindu Nav Samvatsar Chaitra maas ke shukla paksh ki pratipada ko shuru hota hai, jo aam taur pe March ya April mein padti hai.' },
    ],
  },
  lohri: {
    name: 'Lohri',
    when: 'Aam taur pe 13 January (Makar Sankranti se ek din pehle)',
    where: 'Punjab, Haryana, Himachal Pradesh, Jammu aur Delhi',
    intro: 'Lohri sardiyon ki vidaai aur nayi fasal ki khushi ka tyohar hai. Is raat log aag (alaav) ke chaaron taraf ikattha ho kar geet gaate hain, bhangra-giddha karte hain aur til, gud, rewri, moongphali aur popcorn aag mein arpit karte hain.',
    sections: [
      { h: 'Lohri ka mahatva', p: ['Lohri ke aas-paas sabse lambi sard raatein khatm hone lagti hain aur din bade hone lagte hain. Kisaanon ke liye ye rabi ki fasal (khaas kar ganne) ki khushi ka samay hai.', 'Jis ghar mein nayi shaadi hui ho ya bachche ka janm hua ho, wahan pehli Lohri bahut dhoom-dhaam se manayi jaati hai.'] },
      { h: 'Dulla Bhatti ki kahani', p: ['Lohri ke geeton mein "Sundar mundriye ho, tera kaun vichara, Dulla Bhatti wala" zaroor gaaya jaata hai. Lok-katha ke anusaar Dulla Bhatti Mughal kaal ka ek bahadur Punjabi tha, jisne gareeb ladkiyon ko bachaya aur unki shaadi karwayi. Isliye use Lohri pe yaad kiya jaata hai.'] },
      { h: 'Lohri pe kya khaate hain', p: ['Til aur gud ki rewri, gajak, moongphali, bhune makke ke daane (popcorn), aur khaane mein sarson ka saag aur makki di roti.'] },
    ],
    wishes: [
      'Lohri ki aag mein saare dukh jal jaayein aur zindagi mein gud jaisi mithaas aaye. Lohri diyan lakh-lakh vadhaiyan!',
      'Rewri, gajak, moongphali aur apno ka saath — aapko aur aapke parivaar ko Happy Lohri!',
      'Nayi fasal ki tarah aapki khushiyan bhi lehlahaati rahein. Lohri ki haardik shubhkamnayein!',
      'Alaav ki garmaahat aapke rishton mein bhi bani rahe. Happy Lohri!',
    ],
    faq: [
      { q: 'Lohri kab manayi jaati hai?', a: 'Lohri Makar Sankranti se ek raat pehle manayi jaati hai, jo aam taur pe 13 January hoti hai.' },
      { q: 'Lohri mein aag mein kya daalte hain?', a: 'Til, gud, rewri, moongphali aur popcorn agni ko arpit kiye jaate hain aur phir prasad ke roop mein baante jaate hain.' },
    ],
  },
  'makar-sankranti': {
    name: 'Makar Sankranti',
    when: 'Aam taur pe 14 January (kuch saalon mein 15 January)',
    where: 'Poore Bharat mein — alag-alag naamon se',
    intro: 'Makar Sankranti woh din hai jab Surya Dhanu rashi se Makar rashi mein pravesh karta hai. Ye un gine-chune Hindu tyoharon mein se hai jo Surya ki chaal se tay hote hain, isliye iski tareekh lagbhag har saal ek jaisi rehti hai.',
    sections: [
      { h: 'Uttarayan aur iska mahatva', p: ['Is din se Surya ki uttar disha ki yatra (Uttarayan) shuru maani jaati hai aur din dheere-dheere bade hone lagte hain. Ise shubh samay maana jaata hai — log Ganga ya pavitra nadiyon mein snaan karte hain aur til, gud, khichdi, kambal waghera ka daan karte hain.'] },
      { h: 'Ek tyohar, kai naam', p: ['Gujarat mein ise Uttarayan kehte hain aur poora aasmaan patangon se bhar jaata hai. Tamil Nadu mein yahi samay Pongal ka hai, Assam mein Magh Bihu (Bhogali Bihu), UP aur Bihar mein Khichdi, aur Maharashtra mein log tilgul baantte hue kehte hain — "Tilgul ghya, god god bola" (til-gud lo aur meetha-meetha bolo).'] },
      { h: 'Til-gud kyun', p: ['Sardiyon mein til aur gud shareer ko garmi aur taakat dete hain. Til-gud baantna rishton mein mithaas banaye rakhne ka prateek bhi hai.', 'Patang udaate samay Chinese manjhe se bacho — ye pakshiyon aur raahgeeron ke liye jaanleva hota hai, aur kai rajyon mein is pe rok hai.'] },
    ],
    wishes: [
      'Til-gud ki mithaas aur patang ki oonchai jaisi aapki kaamyaabi ho. Makar Sankranti ki haardik shubhkamnayein!',
      'Surya Dev aapke jeevan ko roshni aur oorja se bhar dein. Happy Makar Sankranti!',
      'Tilgul ghya, god god bola! Aapko aur aapke parivaar ko Sankranti ki badhaai.',
      'Aasmaan mein udti patang ki tarah aapke sapne bhi oonche udein. Happy Uttarayan!',
    ],
    faq: [
      { q: 'Makar Sankranti ki tareekh lagbhag ek jaisi kyun rehti hai?', a: 'Kyunki ye chandrama se nahi, Surya ke Makar rashi mein pravesh se tay hoti hai. Isliye ye zyadatar 14 January ko aur kabhi-kabhi 15 January ko padti hai.' },
      { q: 'Sankranti pe kya daan karte hain?', a: 'Til, gud, khichdi (chawal-daal), kambal aur garam kapde daan karne ki parampara hai.' },
    ],
  },
  'republic-day': {
    name: 'Republic Day',
    when: 'Har saal 26 January',
    where: 'Poora Bharat — rashtriya parv',
    intro: '26 January 1950 ko Bharat ka Samvidhan lagoo hua aur Bharat ek samprabhu, loktantrik ganrajya bana. Gantantra Diwas isi aitihasik din ki yaad mein manaya jaata hai.',
    sections: [
      { h: 'Samvidhan ki kahani', p: ['Samvidhan Sabha ne lagbhag teen saal ki mehnat ke baad 26 November 1949 ko Samvidhan apnaya (is din ko ab Samvidhan Diwas kehte hain). Drafting committee ke adhyaksh Dr. Bhimrao Ambedkar the.', '26 January ki tareekh isliye chuni gayi kyunki 26 January 1930 ko Congress ne "Poorna Swaraj" ka sankalp liya tha.'] },
      { h: 'Kaise manate hain', p: ['Nayi Dilli mein Kartavya Path pe bhavya parade hoti hai, jisme sena ki tukdiyan, rajyon ki jhaankiyan aur saanskritik karyakram dikhaye jaate hain. Is din Rashtrapati tiranga fehraate hain.', 'Schools aur offices mein jhanda fehraya jaata hai, rashtragaan gaaya jaata hai aur deshbhakti ke karyakram hote hain.'] },
      { h: 'Tirange ka samman', p: ['Jhanda fehraate samay kesariya rang upar rahe, jhanda zameen ko na chhuye aur kata-phata na ho. Karyakram ke baad kaagaz ke jhande sadak pe na phenkein, unhe samman se sambhaal kar rakhein.'] },
    ],
    wishes: [
      'Aaiye, apne Samvidhan aur tirange pe garv karein. Gantantra Diwas ki haardik shubhkamnayein! Jai Hind!',
      'Azaadi hamein viraasat mein mili, Samvidhan ne use disha di. Republic Day ki badhaai!',
      'Desh ke liye jeene ka sankalp lein — imaandaari, ekta aur bhaichaare ke saath. Happy Republic Day!',
      'Teen rangon mein basi hai hamari pehchaan. Gantantra Diwas mubarak! Jai Hind, Jai Bharat.',
    ],
    faq: [
      { q: 'Republic Day aur Independence Day mein kya farq hai?', a: 'Independence Day (15 August) 1947 mein angrezi shaasan se azaadi ka din hai. Republic Day (26 January) 1950 mein Samvidhan lagoo hone ka din hai.' },
      { q: '26 January ko jhanda kaun fehraata hai?', a: 'Gantantra Diwas pe Rashtrapati tiranga fehraate hain; Swatantrata Diwas pe Pradhan Mantri Laal Qile se jhanda fehraate hain.' },
    ],
  },
  'vasant-panchami': {
    name: 'Vasant Panchami',
    when: 'Magh maas ke shukla paksh ki Panchami (aam taur pe January ke aakhir ya February mein)',
    where: 'Uttar aur Poorvi Bharat mein khaas; Bengal mein Saraswati Puja ke roop mein',
    intro: 'Vasant Panchami vasant ritu ke aagman aur gyaan ki devi Maa Saraswati ki puja ka din hai. Is din peela rang pehenne aur peele pakwan banane ki parampara hai.',
    sections: [
      { h: 'Maa Saraswati ki puja', p: ['Maa Saraswati vidya, sangeet aur kala ki devi hain. Is din vidyarthi apni kitaabein, kalam aur vaadya yantra Maa ke saamne rakh kar puja karte hain. Bengal, Bihar aur Odisha mein school-college mein Saraswati Puja bade utsaah se hoti hai.', 'Kai parivaron mein chhote bachchon ka "vidyarambh" (pehli baar akshar likhwaana) isi din karwaya jaata hai.'] },
      { h: 'Peela rang kyun', p: ['Vasant mein sarson ke khet peele phoolon se bhar jaate hain. Peela rang oorja, ujaale aur gyaan ka prateek maana jaata hai, isliye log peele kapde pehente hain aur kesariya bhaat, boondi ya peele chawal banate hain.'] },
      { h: 'Patang aur vasant utsav', p: ['Punjab aur aas-paas ke ilaakon mein Vasant Panchami pe bhi patangbaazi hoti hai. Kai jagah sangeet aur kavita ke karyakram rakhe jaate hain.'] },
    ],
    wishes: [
      'Maa Saraswati aapko gyaan, buddhi aur safalta ka aashirwaad dein. Vasant Panchami ki haardik shubhkamnayein!',
      'Peele phoolon ki tarah aapki zindagi bhi khilkhilaati rahe. Happy Vasant Panchami!',
      'Vidya ki devi aapki har pariksha aasaan karein. Saraswati Puja ki shubhkamnayein!',
      'Vasant ki taazgi aur Maa Saraswati ka aashirwaad sada aapke saath rahe.',
    ],
    faq: [
      { q: 'Vasant Panchami kis tithi ko hoti hai?', a: 'Magh maas ke shukla paksh ki Panchami tithi ko. English calendar mein ye har saal badalti hai, aam taur pe January ke aakhir ya February mein.' },
      { q: 'Is din peela rang kyun pehente hain?', a: 'Peela rang vasant, sarson ke phool aur gyaan ka prateek hai, aur Maa Saraswati ko priya maana jaata hai.' },
    ],
  },
  'maha-shivratri': {
    name: 'Maha Shivratri',
    when: 'Phalgun maas ke krishna paksh ki Chaturdashi (aam taur pe February ya March)',
    where: 'Poore Bharat aur Nepal mein',
    intro: 'Maha Shivratri Bhagwan Shiv ki aaradhana ki sabse badi raat hai. Maanyata hai ki isi raat Shiv aur Parvati ka vivah hua tha. Bhakt is din upvaas rakhte hain aur raat bhar jaag kar Shiv ka dhyaan karte hain.',
    sections: [
      { h: 'Puja kaise karte hain', p: ['Shivling pe jal, doodh, dahi, shahad aur Gangajal se abhishek kiya jaata hai. Belpatra, dhatura, aak ke phool aur bhaang arpit kiye jaate hain. "Om Namah Shivaya" mantra ka jaap kiya jaata hai.', 'Raat ko chaar prahar ki puja hoti hai aur kai mandiron mein poori raat bhajan-kirtan chalta hai.'] },
      { h: 'Upvaas', p: ['Kai log nirjala vrat rakhte hain, to kai phal, doodh aur sabudana-kuttu jaise vrat ke khaane lete hain. Buzurg, beemar ya garbhvati mahilayein apni sehat ke hisaab se hi vrat rakhein.'] },
      { h: 'Prasiddh sthaan', p: ['Kashi Vishwanath (Varanasi), Ujjain ke Mahakaleshwar, Somnath, Nepal ke Pashupatinath aur desh ke baarah jyotirlingon pe is din bhaari bheed hoti hai.'] },
    ],
    wishes: [
      'Bholenath ki kripa se aapke saare kasht door hon. Maha Shivratri ki haardik shubhkamnayein! Har Har Mahadev!',
      'Om Namah Shivaya — Shiv aapko shakti, shaanti aur sadbuddhi dein. Happy Maha Shivratri!',
      'Mahadev ka aashirwaad aapke parivaar pe sada bana rahe. Bam Bam Bhole!',
      'Shiv-Parvati ka prem aapke ghar mein bhi base. Maha Shivratri ki badhaai!',
    ],
    faq: [
      { q: 'Maha Shivratri aur masik Shivratri mein kya farq hai?', a: 'Har mahine krishna paksh ki Chaturdashi ko masik Shivratri hoti hai. Phalgun maas wali Shivratri sabse badi maani jaati hai, isliye use Maha Shivratri kehte hain.' },
      { q: 'Shivling pe kya chadhate hain?', a: 'Jal, doodh, belpatra, dhatura, aak ke phool, chandan aur bhasm. Tulsi aam taur pe Shivling pe nahi chadhayi jaati.' },
    ],
  },
  holi: {
    name: 'Holi',
    when: 'Phalgun Purnima pe Holika Dahan, agle din rangon wali Holi (aam taur pe March)',
    where: 'Poore Bharat aur Nepal mein; Braj (Mathura-Vrindavan-Barsana) ki Holi sabse mashhoor',
    intro: 'Holi rangon, masti aur bhaichaare ka tyohar hai. Ye burai pe achhai ki jeet aur vasant ke swagat ka parv hai. Is din log purane gile-shikwe bhool kar ek-doosre ko rang lagaate aur gale milte hain.',
    sections: [
      { h: 'Holika Dahan aur Prahlad ki katha', p: ['Raja Hiranyakashipu chahta tha ki sab uski puja karein, lekin uska beta Prahlad Bhagwan Vishnu ka bhakt tha. Raja ki behen Holika ko aag mein na jalne ka vardaan tha. Woh Prahlad ko god mein le kar aag mein baithi, par Bhagwan ki kripa se Prahlad bach gaye aur Holika jal gayi.', 'Isi yaad mein Holi se ek raat pehle Holika Dahan kiya jaata hai — lakdi aur uplon ka dher jala kar uski parikrama ki jaati hai.'] },
      { h: 'Rangon wali Holi', p: ['Agle din (Dhulandi) subah se rang, gulaal aur paani se Holi kheli jaati hai. Braj mein Holi kai dinon tak chalti hai — Barsana ki Lathmar Holi, Vrindavan ki phoolon wali Holi aur Mathura ki Holi duniya bhar mein mashhoor hain.'] },
      { h: 'Pakwan', p: ['Gujiya, dahi-bhalle, malpua, papdi, namakpare aur thandai Holi ki pehchaan hain.'] },
      { h: 'Surakshit Holi', p: ['Natural ya herbal rang use karo, aankhon aur munh mein rang jaane se bacho, jaanwaron pe rang mat daalo aur paani ki barbaadi kam karo. Jo rang nahi lagwana chahta, uski marzi ka samman karo.'] },
    ],
    wishes: [
      'Rangon ki tarah aapki zindagi bhi khushiyon se rangeen rahe. Holi ki haardik shubhkamnayein!',
      'Gujiya ki mithaas, gulaal ki khushboo aur apno ka pyaar — Happy Holi!',
      'Holika ki aag mein saari buraiyan jal jaayein aur rishton mein naye rang bhar jaayein. Holi mubarak!',
      'Bura na mano Holi hai! Aapko aur aapke parivaar ko rangon ke tyohar ki badhaai.',
      'Is Holi purane gile-shikwe bhool kar gale milo. Happy Holi!',
    ],
    faq: [
      { q: 'Holika Dahan kab hota hai?', a: 'Phalgun Purnima ki raat, rangon wali Holi se ek din pehle. Sahi muhurat panchang ke anusaar dekha jaata hai.' },
      { q: 'Lathmar Holi kahan hoti hai?', a: 'Uttar Pradesh ke Barsana aur Nandgaon mein, jahan mahilayein hansi-mazaak mein purushon pe laathiyan barsaati hain aur purush dhaal se bachte hain.' },
      { q: 'Skin se Holi ka rang kaise chhudaayein?', a: 'Khelne se pehle chehre aur baalon pe nariyal ya sarson ka tel laga lo. Baad mein halke saabun aur besan-dahi se dho, zor se mat ragdo.' },
    ],
  },
  'shab-e-barat': {
    name: 'Shab-e-Barat',
    when: 'Shaban mahine ki 14 aur 15 tareekh ke beech ki raat — chaand ke hisaab se (English tareekh har saal lagbhag 10-11 din pehle aati hai)',
    where: 'Duniya bhar ke Muslim samudaay mein; India, Pakistan, Bangladesh aur Nepal mein khaas taur par',
    intro: 'Shab-e-Barat Islami calendar ke aathve mahine Shaban ki 14 aur 15 tareekh ke beech ki raat hai. South Asia mein bahut se Musalmaan is raat jaag kar namaz, Quran aur dua mein waqt bitaate hain aur apne guzar chuke azeezon ke liye maghfirat ki dua karte hain.',
    sections: [
      { h: 'Naam ka matlab', p: ['"Shab" Farsi mein raat ko kehte hain aur "Barat" ka matlab chhutkaara ya bari hona maana jaata hai — yaani maafi ki raat. Arabic mein ise "Laylatun Nisf min Shaban" yaani Shaban ke beech ki raat kehte hain; Turkey mein "Berat Kandili" aur Bangladesh mein "Shobe Borat".'] },
      { h: 'Ramzan ki aahat', p: ['Shab-e-Barat Ramzan se lagbhag do hafte pehle aati hai. Bahut se gharon mein iske baad Ramzan ki taiyaari shuru hoti hai: sehri-iftar ka saamaan, masjid mein taraweeh ka intezaam aur chhoote hue rozon ki qaza.'] },
    ],
    wishes: [
      'Allah is mubarak raat mein aapki har nek dua qubool kare aur aapke gunaah maaf farmaye.',
      'Dua hai ki yeh raat aapke ghar mein sukoon, sehat aur barkat le kar aaye. Apni duaon mein humein bhi yaad rakhein.',
      'Allah hamare guzar chuke azeezon ki maghfirat kare aur hum sabko Ramzan tak salaamati se pahunchaye.',
      'Is raat ki ibaadat aapke dil ko roshan kare. Duaon mein yaad rakhiyega.',
    ],
    faq: [
      { q: 'Shab-e-Barat kis mahine mein aati hai?', a: 'Islami calendar ke aathve mahine Shaban mein, 14 aur 15 tareekh ke beech ki raat. Yeh Ramzan se lagbhag do hafte pehle aati hai.' },
      { q: 'Kya Shab-e-Barat par patakhe chalana theek hai?', a: 'Nahin. Aatishbaazi aur fuzool-kharchi ko lagbhag sabhi ulama galat batate hain; isse doosron ko takleef aur haadse ka khatra bhi hota hai.' },
    ],
  },
  'eid-ul-fitr': {
    name: 'Eid ul-Fitr',
    when: 'Shawwal mahine ki pehli tareekh — Ramzan ke baad chaand dikhne pe (English tareekh har saal lagbhag 10-11 din pehle aati hai)',
    where: 'Poori duniya ke Muslim samudaay mein; Bharat mein har jagah',
    intro: 'Eid ul-Fitr Ramzan ke ek mahine ke rozon ke baad aane wali khushi ki Eid hai. Ise "Meethi Eid" bhi kehte hain, kyunki is din har ghar mein sewaiyan aur mithaiyan banti hain.',
    sections: [
      { h: 'Ramzan aur Eid', p: ['Islami (Hijri) calendar ke nauvein mahine Ramzan mein Musalmaan subah se shaam tak roza rakhte hain, zyada ibaadat karte hain aur zaroorat-mandon ki madad karte hain. Ramzan khatm hone pe Shawwal ka chaand dikhte hi agle din Eid manayi jaati hai.', 'Hijri calendar chaand pe chalta hai, isliye Eid ki English tareekh har saal lagbhag 10-11 din pehle khisak jaati hai.'] },
      { h: 'Eid ka din', p: ['Subah log naha-dho kar naye kapde pehente hain, kuch meetha khaate hain aur Eidgah ya masjid mein Eid ki namaz padhte hain. Namaz se pehle "fitra" (Zakat-ul-Fitr) dena zaroori hai, taaki gareeb parivaar bhi Eid mana sakein.', 'Namaz ke baad log gale mil kar "Eid Mubarak" kehte hain. Bade bachchon ko "Eidi" dete hain aur doston-rishtedaaron ke ghar aana-jaana hota hai.'] },
      { h: 'Pakwan', p: ['Sheer khurma, kimami sewaiyan, doodh wali sewaiyan, biryani aur kebab Eid ki daawat ki shaan hain.'] },
    ],
    wishes: [
      'Allah aapki har dua qubool kare aur aapke ghar mein barkat bani rahe. Eid Mubarak!',
      'Sewaiyon ki mithaas aapke rishton mein bhi ghul jaaye. Aapko aur aapke parivaar ko Eid ul-Fitr Mubarak!',
      'Chaand ki roshni aapki zindagi ko khushiyon se roshan kare. Eid Mubarak!',
      'Rozon ki barkat aur Eid ki khushiyan aapke saath hamesha rahein. Eid ki dili mubarakbaad!',
    ],
    faq: [
      { q: 'Eid ul-Fitr aur Eid ul-Adha mein kya farq hai?', a: 'Eid ul-Fitr Ramzan ke baad manayi jaati hai (Meethi Eid). Eid ul-Adha (Bakrid) lagbhag do mahine baad, Zilhijja mahine mein Hajj ke samay manayi jaati hai.' },
      { q: 'Fitra kya hai?', a: 'Eid ki namaz se pehle har saksham Musalmaan ki taraf se gareebon ko diya jaane wala daan, taaki woh bhi Eid mana sakein.' },
    ],
  },
  'ram-navami': {
    name: 'Ram Navami',
    when: 'Chaitra maas ke shukla paksh ki Navami (aam taur pe March ya April)',
    where: 'Poore Bharat mein; Ayodhya mein sabse bada utsav',
    intro: 'Ram Navami Bhagwan Shri Ram ke janm ka utsav hai. Maanyata ke anusaar Shri Ram ka janm Ayodhya mein Raja Dashrath aur Mata Kaushalya ke ghar Chaitra Shukla Navami ko dopahar ke samay hua tha. Isi din Chaitra Navratri ka samaapan bhi hota hai.',
    sections: [
      { h: 'Maryada Purushottam', p: ['Shri Ram ko "Maryada Purushottam" kaha jaata hai — yaani aisa aadarsh insaan jisne har rishte aur kartavya ko poori imaandaari se nibhaya. Pita ke vachan ke liye 14 saal ka vanvaas sweekar karna unke charitra ki sabse badi misaal hai.'] },
      { h: 'Kaise manate hain', p: ['Mandiron mein dopahar ke samay Ram-janm ki aarti hoti hai, Ramcharitmanas ka paath aur bhajan-kirtan hote hain. Kai jagah shobha yatrayein nikalti hain. Bhakt upvaas rakhte hain aur panjiri, panchamrit aur phal ka prasad baantte hain.', 'Jo log Chaitra Navratri rakhte hain, woh is din kanya pujan karke vrat kholte hain.'] },
    ],
    wishes: [
      'Prabhu Shri Ram aapke jeevan mein sukh, shaanti aur maryada ka aashirwaad dein. Ram Navami ki haardik shubhkamnayein! Jai Shri Ram!',
      'Raghukul reet sada chali aayi, praan jaayi par vachan na jaayi. Ram Navami ki badhaai!',
      'Shri Ram ki kripa se aapke saare kaam safal hon. Jai Siyaram!',
      'Ram ka naam, Ram ka kaam — aapke ghar mein sada bana rahe mangal. Happy Ram Navami!',
    ],
    faq: [
      { q: 'Ram Navami kis tithi ko hoti hai?', a: 'Chaitra maas ke shukla paksh ki Navami tithi ko, jo aam taur pe March ya April mein padti hai.' },
      { q: 'Ram Navami pe puja kis samay hoti hai?', a: 'Maanyata hai ki Shri Ram ka janm madhyaahn (dopahar) mein hua tha, isliye mukhya puja aur aarti dopahar ke samay hoti hai.' },
    ],
  },
  'raksha-bandhan': {
    name: 'Raksha Bandhan',
    when: 'Shravan maas ki Purnima (aam taur pe August)',
    where: 'Poore Bharat aur Nepal mein',
    intro: 'Raksha Bandhan bhai-behen ke pyaar aur bharose ka tyohar hai. Behen bhai ki kalaai pe rakhi baandhti hai aur uski lambi umar ki dua karti hai; bhai hamesha saath nibhaane ka vaada karta hai.',
    sections: [
      { h: 'Rakhi ki parampara', p: ['Subah behen puja ki thaali sajaati hai — roli, akshat (chawal), diya, mithai aur rakhi. Bhai ke maathe pe tilak laga kar, aarti karke rakhi baandhi jaati hai aur mithai khilaayi jaati hai. Bhai behen ko tohfa deta hai.', 'Rakhi baandhte samay panchang mein "Bhadra kaal" dekha jaata hai, kyunki us samay rakhi baandhna shubh nahi maana jaata.'] },
      { h: 'Kahaniyan', p: ['Mahabharat ki katha mein Shishupal vadh ke samay Shri Krishna ki ungli kat gayi thi, tab Draupadi ne apni saadi ka tukda baandha. Shri Krishna ne cheerharan ke samay unki laaj bacha kar ye vachan nibhaya.', 'Aaj Raksha Bandhan sirf sage bhai-behen tak seemit nahi hai — log cousins, doston, sainikon aur pedon ko bhi rakhi baandhte hain.'] },
    ],
    wishes: [
      'Rakhi ka ye dhaaga hamare rishte ko aur mazboot kare. Raksha Bandhan ki haardik shubhkamnayein!',
      'Bachpan ki ladaiyan aur dher saara pyaar — mere pyaare bhai/behen ko Happy Raksha Bandhan!',
      'Door ho ya paas, tumhara saath hamesha mere saath hai. Rakhi mubarak!',
      'Bhai-behen ka ye pyaar sada bana rahe. Raksha Bandhan ki badhaai!',
    ],
    faq: [
      { q: 'Raksha Bandhan kis din hota hai?', a: 'Shravan maas ki Purnima ko, jo aam taur pe August mein padti hai.' },
      { q: 'Bhadra kaal mein rakhi kyun nahi baandhte?', a: 'Panchang mein Bhadra kaal ko shubh kaamon ke liye ashubh maana jaata hai, isliye rakhi Bhadra khatm hone ke baad baandhi jaati hai.' },
    ],
  },
  'chhath-puja': {
    name: 'Chhath Puja',
    when: 'Kartik Shukla Chaturthi se Saptami tak, Diwali ke chhah din baad',
    where: 'Bihar, Jharkhand, poorvi UP aur Nepal ke Terai mein sabse bada; Delhi, Mumbai, Kolkata aur videsh mein bhi',
    intro: 'Chhath Puja Surya Dev aur Chhathi Maiya ki upasana ka chaar din ka mahaparv hai. Isme vrati lagbhag 36 ghante ka nirjala vrat rakh ke nadi ya taalaab mein khade ho kar doobte aur phir ugte suraj ko arghya dete hain. Ye prakriti, saaf-safaai aur anushaasan ka tyohar maana jaata hai — isme na koi murti zaroori hai, na purohit.',
    sections: [
      { h: 'Chaar din ki puja', p: ['Pehla din — Nahay-Khay: vrati nadi ya taalaab mein snaan karte hain aur ghar saaf karke saattvik khaana — kaddu-bhaat aur chane ki daal — ek baar khaate hain.', 'Doosra din — Kharna: din bhar upvaas ke baad shaam ko gud ki kheer (rasiya) aur roti ka prasad banta hai. Prasad khaane ke baad se lagbhag 36 ghante ka nirjala vrat shuru hota hai.', 'Teesra din — Sandhya Arghya: shaam ko parivaar thekua, phal aur ganne se saje baans ke soop aur daura le ke ghat pe jaata hai. Vrati paani mein khade ho kar doobte suraj ko arghya dete hain.', 'Chautha din — Usha Arghya: bhor se pehle phir ghat pe pahunch ke ugte suraj ko arghya diya jaata hai. Iske baad prasad kha ke vrat khola jaata hai, jise parana kehte hain.'] },
      { h: 'Thekua, soop aur kosi', p: ['Thekua Chhath ka sabse khaas prasad hai — gehun ke aate, gud aur ghee se bana, saanche pe daba ke tala hua. Iske saath kela, nariyal, ganna, singhaada, daabh nimbu aur mausami phal soop mein rakhe jaate hain.', 'Kai gharon mein Sandhya Arghya ki raat aangan ya ghat pe kosi bhari jaati hai — ganne ke gatthar se chhatra jaisa bana ke uske neeche mitti ke diye aur prasad rakhe jaate hain. "Kelwa ke paat par ugelan Suraj Mal" aur "Kaanch hi baans ke bahangiya" jaise paaramparik Chhath geet poori raat gaaye jaate hain.'] },
      { h: 'Chhath kyun khaas hai', p: ['Chhath mein doobte suraj ki bhi puja hoti hai — ye sikhaata hai ki dhalte waqt ka bhi samman karo. Ghaaton ki safaai poora mohalla mil ke karta hai, aur ameer-gareeb sab ek hi ghat pe ek jaisa arghya dete hain.', 'Vrat bahut kathin hota hai, isliye buzurgon, beemaaron aur garbhwati mahilaon ko doctor aur ghar ke badon ki salaah se hi vrat rakhna chahiye. Ghat pe bachchon ko gehre paani se door rakhein.'] },
    ],
    wishes: [
      'Chhathi Maiya aapke ghar-aangan ko sukh, samriddhi aur khushiyon se bhar dein. Chhath Puja ki haardik shubhkamnayein!',
      'Ugte suraj ki laali aapke jeevan mein nayi roshni laaye. Chhath mahaparv ki dher saari badhaai!',
      'Thekua ki mithaas, ganne ka ras aur ghat ki raunak — Chhath Puja ki shubhkamnayein! Jai Chhathi Maiya.',
      'Surya Dev aapko achhi sehat aur lambi umar dein. Aapka vrat safal ho — Chhath Puja mubarak!',
    ],
    faq: [
      { q: 'Kharna kya hota hai?', a: 'Chhath ka doosra din, jab vrati din bhar upvaas ke baad shaam ko gud ki kheer aur roti ka prasad khaate hain. Iske baad se nirjala vrat shuru hota hai.' },
      { q: 'Thekua kaise banta hai?', a: 'Gehun ka aata, gud ka ghol, ghee aur thodi saunf/nariyal mila ke sakht aata goondhte hain, saanche pe daba ke aakaar dete hain aur dheemi aanch pe ghee ya tel mein sunehra hone tak talte hain.' },
    ],
  },
  'guru-nanak-jayanti': {
    name: 'Guru Nanak Jayanti',
    when: 'Kartik Purnima (aam taur pe November); ise Gurpurab ya Prakash Parv bhi kehte hain',
    where: 'Poore Bharat aur duniya bhar ke Sikh samudaay mein; Punjab mein sabse bada utsav',
    intro: 'Guru Nanak Jayanti Sikh dharm ke sansthaapak aur pehle Guru, Guru Nanak Dev Ji ke prakash (janm) ka parv hai. Ise Gurpurab ya Prakash Parv bhi kaha jaata hai aur ye Sikh samudaay ka sabse bada tyohar maana jaata hai.',
    sections: [
      { h: 'Guru Nanak Dev Ji', p: ['Guru Nanak Dev Ji ka janm 1469 mein Rai Bhoi di Talwandi mein hua tha, jo aaj Pakistan mein Nankana Sahib ke naam se jaana jaata hai. Sikh parampara mein unka Prakash Parv Kartik Purnima ko manaya jaata hai.', 'Unhone "Ik Onkar" — yaani Ishwar ek hai — ka sandesh diya. Unki shikshaon ke teen mool siddhant maane jaate hain: Naam Japna (Ishwar ka smaran), Kirat Karni (imaandaari se mehnat ki kamaai) aur Vand Chhakna (apni kamaai zaroorat-mandon ke saath baantna). Unhone jaati-bhed aur oonch-neech ka virodh kiya aur sabko baraabar maana.'] },
      { h: 'Gurpurab kaise manate hain', p: ['Parv se do din pehle gurudwaron mein Akhand Path shuru hota hai — Guru Granth Sahib ka lagbhag 48 ghante tak bina ruke poora paath.', 'Ek din pehle Nagar Kirtan nikalta hai, jiski aguvaai Panj Pyare karte hain. Palki mein Guru Granth Sahib ko le jaaya jaata hai, sangat shabad-kirtan gaati hai aur gatka (Sikh martial art) ka pradarshan hota hai.', 'Tyohar se pehle ke dinon mein subah-subah Prabhat Pheriyan nikalti hain. Parv ke din gurudwaron mein kirtan, katha aur ardaas hoti hai, aur langar mein har dharm aur jaati ke log ek saath baith kar bhojan karte hain.'] },
      { h: 'Langar aur seva', p: ['Langar (saamudaayik rasoi) ki parampara Guru Nanak Dev Ji ne shuru ki thi. Yahan har koi zameen pe pangat mein baith kar ek jaisa bhojan karta hai — ameer-gareeb, kisi bhi dharm ka. Gurpurab pe bahut se log gurudware mein seva karte hain — rasoi mein madad, bartan dhona ya joote sambhaalna.'] },
    ],
    wishes: [
      'Guru Nanak Dev Ji ki kripa aap aur aapke parivaar pe sada bani rahe. Gurpurab diyan lakh-lakh vadhaiyan!',
      'Ik Onkar — Guru Ji ka sandesh aapke jeevan mein sachchai, seva aur prem bhare. Prakash Parv ki shubhkamnayein!',
      'Naam japo, kirat karo, vand chhako — Guru Nanak Jayanti ki haardik badhaai!',
      'Waheguru aapko chardi kala mein rakhein. Guru Nanak Dev Ji ke Prakash Parv ki dher saari shubhkamnayein!',
    ],
    faq: [
      { q: 'Guru Nanak Jayanti kab manayi jaati hai?', a: 'Kartik maas ki Purnima ko, jo aam taur pe November mein padti hai. English tareekh har saal badalti hai.' },
      { q: 'Akhand Path kya hai?', a: 'Guru Granth Sahib ka shuru se ant tak lagbhag 48 ghante mein bina ruke kiya jaane wala paath, jo Gurpurab se do din pehle shuru hota hai.' },
      { q: 'Gurpurab pe kya keh kar badhaai dete hain?', a: '"Gurpurab diyan lakh-lakh vadhaiyan" ya "Happy Gurpurab" — dono aam taur pe kahe jaate hain.' },
    ],
  },
  diwali: {
    name: 'Diwali',
    when: 'Kartik maas ki Amavasya (aam taur pe October ya November); Dhanteras se Bhai Dooj tak paanch din',
    where: 'Poore Bharat aur duniya bhar ke Bharatiyon mein',
    intro: 'Diwali (Deepawali) roshni ka tyohar hai — andhere pe ujaale aur burai pe achhai ki jeet ka parv. Is din ghar-ghar diye jalaaye jaate hain aur Maa Lakshmi aur Bhagwan Ganesh ki puja hoti hai.',
    sections: [
      { h: 'Diwali kyun manate hain', p: ['Maanyata hai ki Ravan pe vijay aur 14 saal ke vanvaas ke baad Shri Ram, Mata Sita aur Lakshman isi din Ayodhya laute the. Ayodhyavaasiyon ne diye jala kar unka swagat kiya tha.', 'Jain dharm mein ye Bhagwan Mahavir ke nirvaan ka din hai, aur Sikh dharm mein isi samay Bandi Chhor Diwas manaya jaata hai.'] },
      { h: 'Paanch din ka utsav', p: ['Dhanteras (bartan, sona-chaandi khareedne ka din), Narak Chaturdashi ya Chhoti Diwali, mukhya Diwali (Lakshmi-Ganesh puja), Govardhan Puja aur Bhai Dooj — ye paanch din mil kar Deepotsav banate hain.'] },
      { h: 'Taiyaari aur pakwan', p: ['Diwali se pehle ghar ki safaai aur sajaavat hoti hai, rangoli banayi jaati hai. Laddoo, kaju katli, shakkarpare, chakli aur gujiya jaise pakwan bante hain aur rishtedaaron mein mithai baanti jaati hai.', 'Patakhe kam chalao aur apne shehar ke niyam maano — hawa saaf rahegi aur jaanwar bhi darenge nahi.'] },
    ],
    wishes: [
      'Diyon ki roshni aapke ghar ke har kone ko khushiyon se bhar de. Diwali ki haardik shubhkamnayein!',
      'Maa Lakshmi ki kripa aur Ganesh Ji ka aashirwaad sada aap pe bana rahe. Shubh Deepawali!',
      'Mithai ki mithaas, rangoli ke rang aur apno ka saath — Happy Diwali!',
      'Is Diwali ek diya unke liye bhi jalao jinke ghar andhera hai. Aapko Deepawali ki badhaai!',
      'Andhere pe ujaale ki jeet ka ye parv aapki zindagi mein nayi roshni laaye. Shubh Diwali!',
    ],
    faq: [
      { q: 'Diwali ke paanch din kaun-kaun se hain?', a: 'Dhanteras, Narak Chaturdashi (Chhoti Diwali), Diwali (Lakshmi Puja), Govardhan Puja aur Bhai Dooj.' },
      { q: 'Diwali pe kiski puja hoti hai?', a: 'Mukhya roop se Maa Lakshmi (dhan aur samriddhi ki devi) aur Bhagwan Ganesh (shubh shuruaat ke devta) ki.' },
    ],
  },
  "guru-gobind-singh-jayanti": {
    "name": "Guru Gobind Singh Jayanti",
    "when": "Paush mahine ke shukla paksh ki saptami — aam taur pe December ke aakhir ya January mein (sahi tareekh gurudwara ya calendar mein dekhein)",
    "where": "Poore Bharat aur duniya ke gurudwaron mein; khaas kar Patna Sahib, Anandpur Sahib aur Hazur Sahib (Nanded)",
    "intro": "Guru Gobind Singh Ji Sikhon ke dasvein Guru the. Unke janamdin ko Prakash Purab ya Gurpurab kehte hain. Is din gurudwaron mein kirtan, Akhand Path, Nagar Kirtan aur langar hota hai, aur sangat unki seekh — himmat, barabari aur seva — ko yaad karti hai.",
    "sections": [
      {
        "h": "Guru Gobind Singh Ji ka jeevan",
        "p": [
          "Unka janm 1666 mein Patna Sahib (Bihar) mein hua. Unke pita Guru Tegh Bahadur Ji nauvein Guru the. 1675 mein pita ki shahadat ke baad sirf nau saal ki umar mein unhone guru gaddi sambhaali.",
          "Woh yoddha bhi the aur kavi bhi; Punjabi, Braj, Farsi aur Sanskrit jaante the. Unke chaaron bete — chaar Sahibzade — dharam ki raksha mein shaheed hue; chhote Sahibzadon ki yaad mein 26 December ko \"Veer Baal Diwas\" manaya jaata hai."
        ]
      },
      {
        "h": "Khalsa Panth ki sthapna",
        "p": [
          "1699 ki Baisakhi par Anandpur Sahib mein Guru Ji ne Khalsa Panth ki sthapna ki. Unhone paanch Sikhon — Panj Pyaron — ko amrit chhakaya aur phir khud bhi unse amrit liya, taaki Guru aur Sikh ki barabari dikhe.",
          "Khalsa ke paanch kakaar hain: kesh, kangha, kada, kachhera aur kirpan. Har Sikh purush ke naam ke saath \"Singh\" aur mahila ke saath \"Kaur\" juda."
        ]
      },
      {
        "h": "Guru Granth Sahib — sada ke Guru",
        "p": [
          "1708 mein Hazur Sahib (Nanded, Maharashtra) mein Guru Ji ne kaha ki unke baad koi dehdhaari guru nahi hoga; Guru Granth Sahib hi hamesha ke liye Guru hain. Isiliye gurudware mein Guru Granth Sahib ko Guru ki tarah samman diya jaata hai."
        ]
      }
    ],
    "wishes": [
      "Guru Gobind Singh Ji de Prakash Purab diyan lakh-lakh vadhaiyan! Unki seekh hamein himmat, sachchai aur seva ke raaste pe chalaye.",
      "Waheguru Ji Ka Khalsa, Waheguru Ji Ki Fateh! Prakash Purab ki haardik shubhkamnayein.",
      "Dashmesh Pita ki kirpa aapke parivaar pe sada bani rahe. Gurpurab mubarak!",
      "Sawa lakh se ek ladaun — Guru Ji ki himmat har mushkil mein aapka saath de. Prakash Purab ki badhaai!"
    ],
    "faq": [
      {
        "q": "Guru Gobind Singh Jayanti kab manayi jaati hai?",
        "a": "Paush mahine ke shukla paksh ki saptami ko, jo aam taur pe December ke aakhir ya January mein padti hai. Tareekh har saal badalti hai, isliye gurudware ya calendar mein dekh lein."
      },
      {
        "q": "Panj Pyare kaun the?",
        "a": "1699 mein amrit chhakne wale pehle paanch Sikh: Bhai Daya Singh, Bhai Dharam Singh, Bhai Himmat Singh, Bhai Mohkam Singh aur Bhai Sahib Singh."
      }
    ]
  },
  "pongal": {
    "name": "Pongal",
    "when": "Aam taur pe 14 ya 15 January se chaar din — Tamil mahine \"Thai\" ki shuruaat pe",
    "where": "Tamil Nadu, Puducherry aur duniya bhar mein rehne wale Tamil parivaar",
    "intro": "Pongal Tamil Nadu ka fasal ka tyohar hai, jo Surya, dharti, baarish aur kheton mein saath dene wale pashuon ko shukriya kehne ke liye manaya jaata hai. Uttar Bharat mein isi mausam mein Makar Sankranti aur Lohri aati hai.",
    "sections": [
      {
        "h": "\"Pongal\" ka matlab",
        "p": [
          "Tamil mein \"pongal\" ka arth hai ubal kar uphanna. Naye mitti ke bartan mein naye chawal, doodh aur gud pakaaye jaate hain, aur jab doodh uphan kar bahar aata hai to sab milkar \"Pongalo Pongal!\" bolte hain — yaani ghar mein khushhaali bhar-bhar ke aaye.",
          "Meethe sakkarai pongal ke alawa namkeen ven pongal bhi banta hai. Ghar ke aangan mein chawal ke aate se sundar kolam (rangoli) banayi jaati hai aur ganna zaroor hota hai."
        ]
      },
      {
        "h": "Pongal ke chaar din",
        "p": [
          "Bhogi: purani, bekaar cheezein hata kar ghar ki safaai aur nayi shuruaat.",
          "Thai Pongal: mukhya din, Surya Dev ko pongal ka bhog lagaya jaata hai.",
          "Mattu Pongal: kheti mein saath dene wali gaay-bailon ko nehla kar sajaya jaata hai aur unki pooja hoti hai.",
          "Kaanum Pongal: rishtedaaron se milna, ghoomne jaana aur badon ka aashirvaad lena."
        ]
      }
    ],
    "wishes": [
      "Pongalo Pongal! Aapke ghar mein khushiyan usi tarah uphnein jaise Pongal ka doodh. Happy Pongal!",
      "Nayi fasal, nayi mithaas aur nayi shuruaat — aapko aur aapke parivaar ko Happy Pongal!",
      "Surya Dev ki kirpa se aapka saal dhan-dhaanya aur sehat se bhara rahe. Pongal mubarak!",
      "Kolam ke rang aur ganne ki mithaas aapki zindagi mein bani rahe. Happy Pongal!"
    ],
    "faq": [
      {
        "q": "Pongal ka kya matlab hai?",
        "a": "Tamil mein \"pongal\" ka matlab hai ubal kar uphanna. Naye bartan mein chawal-doodh-gud ka uphanna ghar mein khushhaali aane ka prateek maana jaata hai."
      },
      {
        "q": "Mattu Pongal kya hai?",
        "a": "Pongal ka teesra din, jab kheti mein madad karne wali gaayon aur bailon ko nehla kar, seeng rang kar aur maala pehna kar unki pooja ki jaati hai."
      }
    ]
  },
  "baisakhi": {
    "name": "Baisakhi (Vaisakhi)",
    "when": "Aam taur pe 13 April (kuch saalon mein 14 April)",
    "where": "Punjab, Haryana aur poore Uttar Bharat mein; isi din desh ke kai hisson mein naya saal bhi manaya jaata hai",
    "intro": "Baisakhi rabi ki fasal — khaas kar gehun — pakne ki khushi ka tyohar hai. Punjab mein dhol ki thaap pe bhangra-giddha hota hai, mele lagte hain, aur Sikh dharam mein yeh din Khalsa Panth ki sthapna ki yaad ke roop mein bahut khaas hai.",
    "sections": [
      {
        "h": "Fasal ki khushi",
        "p": [
          "Baisakhi tak gehun ki sunehri fasal katne ko taiyaar hoti hai. Kisaan mehnat ka phal milne pe Bhagwan ka shukriya karte hain, naye kapde pehente hain aur gaon-gaon mein mele lagte hain."
        ]
      },
      {
        "h": "Khalsa Panth ki sthapna (1699)",
        "p": [
          "1699 ki Baisakhi pe Guru Gobind Singh Ji ne Anandpur Sahib mein Khalsa Panth ki sthapna ki aur Panj Pyaron ko amrit chhakaya. Isliye gurudwaron mein is din kirtan, ardaas, Nagar Kirtan aur langar hota hai."
        ]
      },
      {
        "h": "Ek din, kai naam",
        "p": [
          "Isi samay Bengal mein Poila Boishakh (Bangla naya saal), Assam mein Bohag Bihu (Rongali Bihu), Tamil Nadu mein Puthandu (Tamil naya saal) aur Kerala mein Vishu manaya jaata hai.",
          "13 April 1919 ko Baisakhi ke din hi Amritsar ke Jallianwala Bagh mein angrezi hukoomat ne nihatthe logon pe goliyan chalayi thi. Is din un shaheedon ko bhi yaad kiya jaata hai."
        ]
      }
    ],
    "wishes": [
      "Sunehri fasal ki tarah aapki zindagi bhi khushiyon se lehlahaaye. Baisakhi diyan lakh-lakh vadhaiyan!",
      "Dhol ki thaap, bhangre ki dhamak aur apno ka saath — aapko Happy Baisakhi!",
      "Mehnat ka phal meetha ho aur har khet-ghar mein barkat aaye. Baisakhi ki haardik shubhkamnayein.",
      "Khalsa Sajna Diwas aur Baisakhi ki badhaai! Waheguru aapke parivaar pe sada mehar karein."
    ],
    "faq": [
      {
        "q": "Baisakhi kab manayi jaati hai?",
        "a": "Aam taur pe 13 April ko, aur kuch saalon mein 14 April ko. Yeh saur calendar se tay hoti hai, isliye tareekh lagbhag wahi rehti hai."
      },
      {
        "q": "Baisakhi ka Khalsa se kya sambandh hai?",
        "a": "1699 ki Baisakhi pe Guru Gobind Singh Ji ne Anandpur Sahib mein Khalsa Panth ki sthapna ki thi, isliye Sikhon ke liye yeh Khalsa Sajna Diwas bhi hai."
      }
    ]
  },
  "eid-ul-adha": {
    "name": "Eid ul-Adha (Bakrid)",
    "when": "Islami (Hijri) calendar ke 12vein mahine Zilhijja ki 10 tareekh — English tareekh har saal lagbhag 10-11 din pehle aati hai (chaand ke elaan pe tay)",
    "where": "Poore Bharat aur duniya bhar mein",
    "intro": "Eid ul-Adha, jise Bakrid bhi kehte hain, tyaag aur Allah pe bharose ki Eid hai. Yeh Hazrat Ibrahim (alaihissalam) ki us qurbani ki yaad dilaati hai, jab woh Allah ke hukm pe apni sabse pyaari cheez qurbaan karne ko taiyaar ho gaye the. Yahi samay Hajj ka bhi hota hai.",
    "sections": [
      {
        "h": "Qurbani ki kahani",
        "p": [
          "Islami parampara ke mutabiq Hazrat Ibrahim (AS) ne khwaab mein dekha ki woh apne bete Hazrat Ismail (AS) ko Allah ki raah mein qurbaan kar rahe hain. Baap aur beta dono Allah ke hukm ke liye taiyaar ho gaye. Tab Allah ne Ismail ki jagah ek mendha bhej diya.",
          "Yeh kahani sikhaati hai ki Allah pe poora bharosa rakho aur uski raah mein apni pyaari cheez dene se bhi peeche mat hato."
        ]
      },
      {
        "h": "Eid kaise manayi jaati hai",
        "p": [
          "Subah naha kar, naye ya saaf kapde pehen kar log Eidgah ya masjid mein Eid ul-Adha ki namaaz padhte hain aur ek-doosre ko gale laga kar \"Eid Mubarak\" kehte hain.",
          "Jin pe qurbani wajib hoti hai, woh jaanwar ki qurbani karte hain. Gosht teen hisson mein baanta jaata hai — ek apne parivaar ke liye, ek rishtedaaron-doston ke liye aur ek zaroorat-mandon ke liye.",
          "Qurbani karte waqt saaf-safaai aur local kanoonon ka dhyaan rakhna aur padosiyon ki bhavnaon ki izzat karna bhi Eid ki seekh ka hissa hai."
        ]
      },
      {
        "h": "Hajj aur Zilhijja",
        "p": [
          "Zilhijja Islami saal ka aakhri mahina hai. Iski 8 se 12 tareekh ke beech Makka mein Hajj hota hai, aur 9 tareekh ko Arafat ka din hota hai. Eid ul-Adha Hajj ke inhi dinon mein aati hai."
        ]
      }
    ],
    "wishes": [
      "Eid ul-Adha Mubarak! Allah aapki qurbani aur duaayein qubool farmaaye.",
      "Tyaag aur bharose ka yeh din aapke ghar mein barkat aur sukoon laaye. Bakrid Mubarak!",
      "Allah aapko aur aapke parivaar ko hamesha khush, sehatmand aur mehfooz rakhe. Eid Mubarak!",
      "Is Eid pe aapki har nek dua qubool ho. Eid ul-Adha ki dili mubarakbaad."
    ],
    "faq": [
      {
        "q": "Bakrid kab manayi jaati hai?",
        "a": "Islami calendar ke Zilhijja mahine ki 10 tareekh ko, jo Eid ul-Fitr ke lagbhag do mahine das din baad aati hai. Sahi tareekh chaand dikhne ke elaan se tay hoti hai."
      },
      {
        "q": "Eid ul-Fitr aur Eid ul-Adha mein kya farq hai?",
        "a": "Eid ul-Fitr Ramzan ke rozon ke baad aati hai (Meethi Eid). Eid ul-Adha Hajj ke dinon mein qurbani ki Eid hai."
      }
    ]
  },
  "janmashtami": {
    "name": "Janmashtami",
    "when": "Bhadrapad mahine ke krishna paksh ki ashtami — aam taur pe August ya September mein (kuch jagah Smarta aur Vaishnav tithi ek din alag hoti hai; apna panchang dekhein)",
    "where": "Poore Bharat mein; Mathura, Vrindavan, Dwarka aur ISKCON mandiron mein khaas dhoom",
    "intro": "Janmashtami Bhagwan Shri Krishna ke janm ka utsav hai. Kaha jaata hai ki unka janm aadhi raat ko Mathura mein Kans ke kaaragaar mein hua, isliye is din log vrat rakhte hain aur raat 12 baje Kanha ka janmotsav manaate hain.",
    "sections": [
      {
        "h": "Krishna janm ki katha",
        "p": [
          "Mathura ka raja Kans apni behen Devaki ke aathve putra se darta tha, isliye usne Devaki aur Vasudev ko jail mein band kar diya. Aathve putra Krishna ke janm ki raat pehredaar so gaye, taale khul gaye aur Vasudev tez baarish mein Yamuna paar karke shishu ko Gokul mein Nand aur Yashoda ke ghar chhod aaye.",
          "Gokul aur Vrindavan mein Krishna ka bachpan — makhan chori, gopiyon ke saath raas, Govardhan parvat uthaana — aaj bhi geeton aur jhaankiyon mein zinda hai."
        ]
      },
      {
        "h": "Kaise manaate hain",
        "p": [
          "Log din bhar vrat rakhte hain, mandiron aur gharon mein jhaanki sajaate hain, Laddu Gopal ko naye kapde pehnaate hain aur jhoola jhulaate hain. Aadhi raat ko shankh-ghantiyon ke saath janm ki aarti hoti hai aur phir panjiri, makhan-mishri aur panchamrit ka prasad bantta hai.",
          "Maharashtra mein agle din \"Dahi Handi\" hoti hai — oonchaai pe tangi matki ko insaani piramid bana kar phoda jaata hai, jo Krishna ki makhan chori ki yaad hai."
        ]
      }
    ],
    "wishes": [
      "Nand ke anand bhayo, jai Kanhaiya Lal ki! Aapko Janmashtami ki haardik shubhkamnayein.",
      "Makhan chor Nandkishore aapke ghar mein khushiyan aur mithaas bhar dein. Happy Janmashtami!",
      "Kanha ki bansuri ki tarah aapki zindagi bhi sureeli rahe. Shri Krishna Janmotsav ki badhaai.",
      "Radhe Radhe! Shri Krishna aapko Gita jaisi samajh aur Govardhan jaisi himmat dein. Janmashtami mubarak."
    ],
    "faq": [
      {
        "q": "Janmashtami kab manayi jaati hai?",
        "a": "Bhadrapad mahine ke krishna paksh ki ashtami ko, jo aam taur pe August ya September mein aati hai. Kabhi-kabhi do din manayi jaati hai, isliye apna panchang dekhein."
      },
      {
        "q": "Dahi Handi kya hai?",
        "a": "Janmashtami ke agle din oonchaai pe bandhi dahi-makhan ki matki ko insaani piramid bana kar phodne ki parampara, jo Krishna ki makhan chori ki yaad dilaati hai."
      }
    ]
  },
  "onam": {
    "name": "Onam",
    "when": "Malayalam mahine Chingam mein, Thiruvonam nakshatra ke din — aam taur pe August ya September mein; Atham se das din",
    "where": "Kerala aur duniya bhar ke Malayali parivaar",
    "intro": "Onam Kerala ka sabse bada tyohar hai — fasal ka utsav aur Raja Mahabali ke swagat ka din. Das din tak gharon ke saamne phoolon ki rangoli (pookalam) banti hai, aur Thiruvonam ke din kele ke patte pe Onasadya ki daawat hoti hai.",
    "sections": [
      {
        "h": "Raja Mahabali ki katha",
        "p": [
          "Lok-katha ke mutabiq Mahabali (Maveli) ek bahut dayalu raja the, jinke raaj mein sab barabar aur khush the. Bhagwan Vishnu ke Vaaman avatar ne unse teen pag dharti maangi aur unhe paataal bhej diya, lekin saal mein ek baar apni praja se milne ka vardaan diya. Onam pe unhi ke lautne ka swagat hota hai."
        ]
      },
      {
        "h": "Pookalam, Onasadya aur Vallam Kali",
        "p": [
          "Atham se roz ghar ke aage phoolon ki pookalam badi hoti jaati hai. Thiruvonam pe kele ke patte pe Onasadya parosi jaati hai — chawal, sambar, avial, olan, papad, kele ke chips aur kai tarah ke payasam samet bees se zyada vyanjan.",
          "Paani mein lambi saanp-naukaon ki daud (Vallam Kali), baagh ban kar naachne wala Pulikali aur mahilaon ka ghera-nritya Kaikottikali Onam ki pehchaan hain."
        ]
      }
    ],
    "wishes": [
      "Onashamsakal! Mahabali ki tarah aapke ghar mein bhi barabari, khushhaali aur pyaar bana rahe.",
      "Pookalam ke rang aur Onasadya ka swaad aapki zindagi mein hamesha rahe. Happy Onam!",
      "Nayi fasal aur nayi khushiyon ka yeh tyohar aapke parivaar ke liye shubh ho. Onam ki haardik shubhkamnayein.",
      "Maveli ka swagat karein, apno ke saath sadya khaayein — Onam ki bahut-bahut badhaai!"
    ],
    "faq": [
      {
        "q": "Onam kab manaya jaata hai?",
        "a": "Malayalam mahine Chingam mein Thiruvonam nakshatra ke din, jo aam taur pe August ya September mein aata hai. Utsav Atham se shuru ho kar das din chalta hai."
      },
      {
        "q": "Onasadya kya hai?",
        "a": "Thiruvonam ki shakahaari daawat, jo kele ke patte pe parosi jaati hai — chawal, sambar, avial, olan, papad, chips aur payasam samet bees se zyada vyanjan."
      }
    ]
  },
  "ganesh-chaturthi": {
    "name": "Ganesh Chaturthi",
    "when": "Bhadrapad mahine ke shukla paksh ki chaturthi — aam taur pe August ke aakhir ya September mein; das din baad Anant Chaturdashi pe visarjan",
    "where": "Poore Bharat mein; Maharashtra, Goa, Karnataka, Telangana aur Andhra Pradesh mein bahut dhoom-dhaam se",
    "intro": "Ganesh Chaturthi Bhagwan Ganesh — vighnaharta aur buddhi ke devta — ke janm ka utsav hai. Gharon aur pandalon mein Ganpati ki murti sthapit ki jaati hai, modak ka bhog lagta hai aur dedh, teen, paanch, saat ya das din baad \"Ganpati Bappa Morya, agle baras tu jaldi aa\" ke saath visarjan hota hai.",
    "sections": [
      {
        "h": "Sarvajanik Ganeshotsav",
        "p": [
          "Gharon mein Ganesh pooja sadiyon purani hai, lekin 1893 mein Lokmanya Bal Gangadhar Tilak ne Pune mein ise sarvajanik utsav ka roop diya, taaki azaadi ki ladaai ke liye log ek saath jut sakein. Aaj Mumbai ke Lalbaugcha Raja jaise pandalon mein laakhon log darshan karne aate hain."
        ]
      },
      {
        "h": "Modak aur pooja",
        "p": [
          "Ganpati ka sabse pyaara bhog modak hai — chawal ke aate mein nariyal aur gud bhar kar bhaap mein pakaya gaya. Pooja mein doorva ghaas, laal phool aur laddu chadhaaye jaate hain.",
          "Maana jaata hai ki Ganesh Chaturthi ki raat chaand nahi dekhna chahiye; isliye ise \"Kalank Chaturthi\" bhi kehte hain."
        ]
      },
      {
        "h": "Eco-friendly Ganpati",
        "p": [
          "Plaster of Paris aur chemical rang ki murtiyan nadiyon aur samundar ko ganda karti hain. Mitti (shadu) ki murti, natural rang aur ghar pe baalti ya artificial taalaab mein visarjan — yahi asli bhakti aur prakriti ka samman hai."
        ]
      }
    ],
    "wishes": [
      "Ganpati Bappa Morya! Vighnaharta aapki zindagi ke saare vighn door karein. Ganesh Chaturthi ki haardik shubhkamnayein.",
      "Modak ki mithaas aur Bappa ka aashirvaad aapke ghar mein hamesha bana rahe. Happy Ganesh Chaturthi!",
      "Buddhi ke devta Ganesh Ji aapko har kaam mein safalta dein. Ganeshotsav ki badhaai.",
      "Bappa aaye, khushiyan laaye! Aapko aur aapke parivaar ko Ganesh Chaturthi mubarak."
    ],
    "faq": [
      {
        "q": "Ganesh Chaturthi kab manayi jaati hai?",
        "a": "Bhadrapad mahine ke shukla paksh ki chaturthi ko, jo aam taur pe August ke aakhir ya September mein aati hai. Sahi tareekh aur muhurat panchang mein dekhein."
      },
      {
        "q": "Ganpati visarjan kab hota hai?",
        "a": "Parivaar ki parampara ke hisaab se dedh, teen, paanch ya saat din baad, aur sarvajanik pandalon mein aam taur pe dasvein din Anant Chaturdashi ko."
      }
    ]
  },
  "navratri": {
    "name": "Navratri",
    "when": "Sharadiya Navratri Ashwin mahine ke shukla paksh ki pratipada se navami tak — aam taur pe September ke aakhir ya October mein (Chaitra Navratri March-April mein aati hai)",
    "where": "Poore Bharat mein; Gujarat mein garba-dandiya, Bengal mein Durga Puja",
    "intro": "Navratri yaani \"nau raatein\" — Maa Durga ke nau roopon ki pooja ka tyohar. Log vrat rakhte hain, ghat (kalash) sthapna karte hain, aur dasvein din Vijayadashami (Dussehra) manayi jaati hai.",
    "sections": [
      {
        "h": "Maa Durga ke nau roop",
        "p": [
          "Nau dinon mein kram se in roopon ki pooja hoti hai: Shailputri, Brahmacharini, Chandraghanta, Kushmanda, Skandamata, Katyayani, Kalaratri, Mahagauri aur Siddhidatri.",
          "Ashtami ya Navami ko kanya poojan hota hai — chhoti bachchiyon ko devi ka roop maan kar halwa, poori aur chane khilaaye jaate hain."
        ]
      },
      {
        "h": "Garba, dandiya aur Durga Puja",
        "p": [
          "Gujarat mein har raat Maa ke diye (garbo) ke chaaron taraf gol ghere mein garba aur rang-birangi dandiyon se dandiya raas hota hai.",
          "Bengal, Assam aur Odisha mein Shashthi se Dashami tak Durga Puja hoti hai — bade-bade pandal, dhaak ki thaap, dhunuchi naach aur Dashami pe visarjan."
        ]
      }
    ],
    "wishes": [
      "Maa Durga ke nau roop aapki zindagi mein nau tarah ki khushiyan laayein. Shubh Navratri!",
      "Jai Mata Di! Maa Ambe aapke parivaar ko shakti, shaanti aur samriddhi dein. Navratri ki haardik shubhkamnayein.",
      "Garbe ki thaap aur Maa ka aashirvaad — aapko Happy Navratri!",
      "Maa ka diya aapke ghar ka har andhera door kare. Navratri ke paavan parv ki badhaai."
    ],
    "faq": [
      {
        "q": "Navratri saal mein kitni baar aati hai?",
        "a": "Mukhya roop se do baar: Chaitra Navratri (March-April) aur Sharadiya Navratri (September-October). Sharadiya Navratri ke baad Dussehra aata hai. Gupt Navratri bhi hoti hain, jo kam prachalit hain."
      },
      {
        "q": "Kanya poojan kab karte hain?",
        "a": "Aam taur pe Ashtami ya Navami ko, parivaar ki parampara ke hisaab se. Chhoti bachchiyon ko devi maan kar bhojan aur uphaar diye jaate hain."
      }
    ]
  },
  "dussehra": {
    "name": "Dussehra (Vijayadashami)",
    "when": "Ashwin mahine ke shukla paksh ki dashami — Sharadiya Navratri ke agle din, aam taur pe October mein; iske lagbhag 20 din baad Diwali aati hai",
    "where": "Poore Bharat mein; Delhi ki Ramlila, Mysuru Dasara, Kullu Dussehra aur Bengal ki Bijoya Dashami mashhoor",
    "intro": "Dussehra ya Vijayadashami buraai pe achhaai ki jeet ka tyohar hai. Is din Bhagwan Ram ne Ravan pe vijay paayi thi, aur Maa Durga ne Mahishasur ka vadh kiya tha. Shaam ko Ravan, Kumbhkaran aur Meghnad ke putle jalaaye jaate hain.",
    "sections": [
      {
        "h": "Ramlila aur Ravan dahan",
        "p": [
          "Navratri ke dinon mein shehar-shehar Ramlila hoti hai, jismein Ram ke janm se Lanka vijay tak ki katha ka manchan hota hai. Dussehre ki shaam maidaanon mein putla dahan hota hai aur aatishbaazi hoti hai.",
          "Putla dahan dekhne jaayein to bachchon ko aag se door rakhein aur bheed mein saavdhaan rahein."
        ]
      },
      {
        "h": "Ek tyohar, kai rang",
        "p": [
          "Mysuru (Karnataka) mein das din ka Dasara hota hai, jiska samapan shaahi juloos \"Jamboo Savari\" se hota hai. Himachal ke Kullu mein Dussehra isi din se shuru ho kar ek hafta chalta hai, jismein ghaati bhar ke devta rathon mein aate hain.",
          "Bengal mein yeh Bijoya Dashami hai — vivaahit mahilayein sindoor khela karti hain, Maa Durga ka visarjan hota hai aur log \"Shubho Bijoya\" keh kar gale milte hain. Dakshin Bharat mein Ayudha Pooja hoti hai, aur Maharashtra mein aapta ke patte \"sona\" keh kar baante jaate hain."
        ]
      }
    ],
    "wishes": [
      "Buraai pe achhaai ki jeet ka yeh parv aapki zindagi se har negativity door kare. Vijayadashami ki haardik shubhkamnayein.",
      "Ravan dahan ke saath apne andar ke ahankaar, gusse aur aalas ko bhi jalaayein. Happy Dussehra!",
      "Shri Ram ki tarah aap har mushkil pe jeet paayein. Dussehre ki bahut-bahut badhaai.",
      "Maa Durga ki shakti aur Shri Ram ki maryada aapke parivaar pe sada rahe. Shubh Vijayadashami!"
    ],
    "faq": [
      {
        "q": "Dussehra kab manaya jaata hai?",
        "a": "Ashwin mahine ke shukla paksh ki dashami ko, yaani Sharadiya Navratri ke agle din. Yeh aam taur pe October mein aata hai; sahi tareekh panchang mein dekhein."
      },
      {
        "q": "Dussehra aur Diwali mein kitne din ka antar hota hai?",
        "a": "Lagbhag 20 din ka. Maana jaata hai ki Lanka vijay ke baad Shri Ram ke Ayodhya lautne pe Diwali manayi gayi."
      }
    ]
  },
};

const wishes = {
  'good-morning': {
    name: 'Good Morning',
    greet: 'Good Morning',
    intro: 'Subah ka ek chhota sa message kisi ka poora din achha bana sakta hai. Yahan Good Morning ke chhote, saade aur dil se likhe messages hain — family, doston aur office group ke liye.',
    about: [
      'Bharat mein subah-subah "Good Morning" bhejna ab roz ki aadat ban gayi hai. Maa-baap bachchon ko, dost doston ko aur rishtedaar family group mein din ki shuruaat ek meethe message se karte hain. Isse door reh kar bhi apnapan bana rehta hai.',
      'Achha Good Morning message chhota hota hai, usme koi achhi baat ya dua hoti hai, aur woh padhne wale ko muskurane ki wajah deta hai. Lambe forwards ya anjaan daavon wale messages bhejne se bacho — apna chhota sa message zyada asar karta hai.',
      'Ek chhota sujhav: roz ek hi message bhejne ke bajaye kabhi-kabhi saamne wale ka naam le kar likho, ya unke kisi kaam/exam/safar ke liye shubhkamna do. Neeche diye "Apna wish banao" button se aap apne naam ke saath link bhi bhej sakte ho.',
    ],
    wishes: [
      'Good Morning! Aaj ka din aapke liye nayi umeedein aur dher saari khushiyan le kar aaye.',
      'Good Morning! Chai ki pehli chuski jaisi taazgi aapke poore din mein bani rahe.',
      'Har subah ek naya mauka hai — aaj kuch achha karo, kuch achha socho. Suprabhat!',
      'Suraj ki pehli kiran aapke ghar mein sukh aur shaanti laaye. Good Morning!',
      'Muskura kar din ki shuruaat karo, baaki sab apne aap achha ho jaayega. Suprabhat!',
      'Kal jo hua use jaane do, aaj ka din aapka hai. Good Morning!',
      'Aapki sehat achhi rahe, kaam mein mann lage aur shaam tak mann khush rahe. Suprabhat!',
      'Ek pyaali chai, ek meethi muskaan aur aap — Good Morning!',
    ],
    faq: [
      { q: 'Good Morning kis samay bhejna chahiye?', a: 'Aam taur pe subah 6 se 10 baje ke beech. Office ya bade group mein bahut jaldi (subah 5 baje se pehle) message bhejne se bacho, taaki kisi ki neend na toote.' },
      { q: 'Suprabhat aur Shubh Prabhat mein kya farq hai?', a: 'Dono ka matlab "achhi subah" hai. Suprabhat zyada chalta hai, Shubh Prabhat thoda formal lagta hai.' },
    ],
  },
  birthday: {
    name: 'Birthday',
    greet: 'Janamdin ki dher saari shubhkamnayein',
    intro: 'Kisi ka birthday yaad rakhna aur unhe dil se wish karna — yahi sabse achha tohfa hai. Yahan Mummy-Papa, bhai-behen, dost, pati-patni aur colleagues ke liye birthday messages hain.',
    about: [
      'Birthday har insaan ke liye saal ka sabse khaas din hota hai. Is din mila ek chhota sa message bhi yaad reh jaata hai, khaas kar agar usme unka naam ho aur koi aisi baat ho jo sirf aap dono jaante ho.',
      'Message likhte samay rishte ka dhyaan rakho — maa-baap ke liye aadar aur dua, doston ke liye thodi masti, colleagues ke liye simple aur vinamra. Raat 12 baje bheja gaya pehla message hamesha khaas lagta hai!',
      'Neeche diye messages copy karo, ya "Apna wish banao" se apne naam ka link bana kar bhejo. Wish Card Maker se birthday ka card bhi bana sakte ho.',
    ],
    wishes: [
      'Janamdin mubarak ho! Aapki zindagi mein har din khushiyon se bhara rahe.',
      'Bhagwan aapko lambi umar, achhi sehat aur dher saari kaamyaabi dein. Happy Birthday!',
      'Cake meetha ho, dost pyaare hon aur aane wala saal aapka sabse achha saal ho. Birthday ki badhaai!',
      'Mummy, aap hamari duniya ho. Aapko janamdin ki bahut-bahut shubhkamnayein!',
      'Papa, aapki har seekh hamare saath hai. Happy Birthday, aap hamesha swasth raho!',
      'Bhai, ladaai bhi tujhse aur pyaar bhi tujhse — Happy Birthday!',
      'Dost, ek saal aur bade ho gaye, par dil abhi bhi bachchon jaisa rakhna. Happy Birthday!',
      'Aaj ka din sirf aapke naam — khoob muskurao! Janamdin mubarak.',
    ],
    faq: [
      { q: 'Birthday wish kab bhejein?', a: 'Kareebi logon ko raat 12 baje ya subah jaldi, baaki logon ko din mein kabhi bhi. Der ho jaaye to bhi "Belated Happy Birthday" bhejna achha lagta hai.' },
      { q: 'Hindi mein Happy Birthday kaise kehte hain?', a: '"Janamdin mubarak ho" ya "Janamdin ki haardik shubhkamnayein" — dono sahi aur chalte hain.' },
    ],
  },
  'merry-christmas': {
    name: 'Merry Christmas',
    greet: 'Christmas ki haardik shubhkamnayein',
    intro: 'Christmas 2026 Shukravaar, 25 December ko hai, aur Christmas Eve 24 December (Guruvaar) ki raat. Yahan 120+ nayi Christmas wishes hain — doston, family, pati-patni, bachchon, boss-office, customers aur teachers ke liye, saath mein aashirwaad wale messages, funny messages, shayari aur chhote status. Har message Hindi aur English dono mein hai.',
    about: [
      'India mein Christmas ab sabka tyohaar hai — schools mein Santa aate hain, bazaar sitaron aur lights se sajte hain aur ghar-ghar cake katta hai. Isliye "Merry Christmas" ka message har dost, padosi aur colleague ko bheja ja sakta hai.',
      'Christian doston aur parivaaron ke liye yeh Prabhu Yeshu ke janm ka paavan din hai. Unke liye "Aashirwaad wali wishes" chuno; bachchon ke liye Santa wale messages, aur office mein chhote, aadar wale shabd achhe rehte hain.',
      'Christmas se New Year tak ka hafta wishes ka hafta hai — chaho to ek hi message mein dono bhejo. Naam wala card ya animated wish banane ke liye "Apna wish banayein" button dabao.',
    ],
    wishes: [
      'Merry Christmas! Yeh tyohaar aapke ghar pyaar, shaanti aur dher saari khushiyan laaye.',
      'Christmas ki roshni aapke jeevan ke har kone ko jagmag kar de. Merry Christmas!',
      'Mujhe Santa se kuch nahi chahiye — mera sabse achha tohfa tum ho. Merry Christmas, jaan!',
      'Cake tum lao, gaane main gaunga — is Christmas bhi hamari dosti aise hi meethi rahe.',
      'Mummy-Papa, aap dono meri zindagi ka sabse pyaara tohfa hain. Merry Christmas!',
      'Prabhu Yeshu ka prem aur aashirwaad hamesha aapke saath rahe. Merry Christmas!',
      'Santa ne poocha, "Achhe bachche rahe?" Maine kaha, "Pehle batao tohfa kitna bada hai." 😄',
      'Merry Christmas aur Happy New Year 2027! Yeh hafta aapke liye dher saari khushiyan laaye.',
    ],
    faq: [
      { q: 'Christmas 2026 kis din hai?', a: 'Christmas Shukravaar, 25 December 2026 ko hai. Christmas Eve 24 December (Guruvaar) ki raat hai, jab churches mein midnight mass hota hai.' },
      { q: 'Hindi mein Merry Christmas kaise kahein?', a: '"Christmas ki haardik shubhkamnayein", "Bade din ki badhai" ya "Christmas mubarak ho" — teeno chalte hain. "Merry Christmas" bhi aam taur par bola jaata hai.' },
      { q: 'Kya non-Christian doston ko Merry Christmas bhej sakte hain?', a: 'Haan. India mein Christmas sab milkar manate hain. Doston ke liye Santa aur cake wale halke messages, aur Christian parivaaron ke liye aashirwaad wale messages achhe rehte hain.' },
      { q: 'Kya in wishes ko copy karke bhej sakte hain?', a: 'Haan, yeh sab hamari apni likhi hain aur aap inhe free copy karke WhatsApp, Instagram ya SMS par bhej sakte hain.' },
    ],
  },
  'happy-new-year': {
    name: 'Happy New Year 2027',
    greet: 'naye saal 2027 ki haardik shubhkamnayein',
    intro: 'Naya saal 2027 Shukravaar, 1 January ko shuru hoga, aur jashn 31 December 2026 (Guruvaar) ki raat se. Yahan 100+ nayi New Year wishes hain — wife-husband, girlfriend-boyfriend, Mummy-Papa, bhai-behan, doston, boss, customers aur teachers ke liye, saath mein shayari, funny messages aur chhote status. Har message Hindi aur English dono mein.',
    about: [
      'New Year ki raat India mein crore log theek 12 baje ek-doosre ko "Happy New Year" bhejte hain, isliye us waqt WhatsApp aur network aksar slow ho jaate hain. Zaroori logon ke messages 11:50 tak ready rakho, ya 31 December ki shaam "advance" wish bhej do.',
      'Achha New Year message chhota aur apna hota hai. Saamne wale ka naam likho, beete saal ki koi ek yaad ya shukriya jodo, phir aane wale saal ki dua do. Sau logon ko ek jaisa forward bhejne se achha hai das kareebi logon ko alag-alag do line likhna.',
      'Kise kya bhejein: bado aur boss ko aadar wale shabd; doston aur bhai-behan ko funny lines; jeevansaathi ko romantic message; aur customers ko shukriya ke saath chhota message, jisme dukaan ka naam ho.',
      'Videsh mein rehne wale apnon ke yahan aadhi raat alag time pe hoti hai — upar ki ghadi se dekho ki India mein 12 baje wahan kitne baje honge. Neeche "Apna wish banayein" se naam wala card ya link bhi bana sakte ho.',
    ],
    wishes: [
      'Naya saal 2027 aapke liye nayi ummeedein, achhi sehat aur dher saari khushiyan laaye. Happy New Year!',
      'Beete saal ke liye shukriya, aane wale saal ke liye dua — naya saal mubarak ho!',
      'Saal badlega, calendar badlega, par mera humsafar wahi rahega — Happy New Year, meri jaan!',
      'Naya saal, naya main… bas aadatein purani. 😄 Happy New Year, dost!',
      'Mummy-Papa, aapke aashirwaad se har saal achha beeta. 2027 mein aapko achhi sehat aur sukoon mile.',
      'Bheed se pehle meri wish — advance mein Happy New Year 2027!',
      'Alvida 2026! Jo sikhaya uske liye shukriya. Swagat hai 2027!',
      'Sapnon ko pankh milein, hauslon ko udaan; naya saal laaye aapke liye khushiyon ka aasmaan.',
    ],
    faq: [
      { q: 'Naya saal 2027 kis din hai?', a: 'Naya saal 2027 Shukravaar, 1 January 2027 ko hai. New Year Eve yaani 31 December 2026 Guruvaar ko hai, aur usi raat 12 baje naya saal shuru hota hai.' },
      { q: 'Hindi mein Happy New Year kaise likhein?', a: '"Naya saal mubarak ho" (नया साल मुबारक हो) ya "Nav varsh ki haardik shubhkamnayein" (नव वर्ष की हार्दिक शुभकामनाएँ) — dono sahi aur prachlit hain.' },
      { q: 'New Year wish kab bhejein?', a: 'Kareebi logon ko theek 12 baje ya 1 January ki subah. 12 baje network busy rehta hai, isliye kai log 31 December ki shaam "advance Happy New Year" bhej dete hain. 1 se 7 January tak wish karna bhi achha maana jaata hai.' },
      { q: 'Boss ko New Year message kaisa ho?', a: 'Chhota, aadar wala aur shukriya ke saath — jaise "Pichhle saal aapke margdarshan ke liye dhanyavaad. Naya saal aapke aur aapke parivaar ke liye mangalmay ho." Emoji aur mazaak kam rakho.' },
      { q: 'Kya ye wishes copy kar sakte hain?', a: 'Haan, ye sab hamari apni likhi hain aur aap inhe free mein copy karke WhatsApp, Instagram ya SMS pe bhej sakte ho.' },
    ],
  },
  anniversary: {
    name: 'Shaadi ki Saalgirah',
    greet: 'shaadi ki saalgirah ki haardik shubhkamnayein',
    intro: 'Shaadi ki saalgirah saath bitaye saalon ka jashn hai. Yahan wife aur husband ke liye romantic wishes aur shayari, aur Mummy-Papa, beti-damad, bhaiya-bhabhi, didi-jiju aur doston ke liye anniversary wishes hain — har message Hindi aur English dono mein.',
    about: [
      'Saalgirah pe sabse achha message woh hota hai jisme saath bitaye palon ki yaad ho aur aane wale saalon ke liye dua. Jeevansaathi ke liye dil ki baat likho, aur maa-baap ya rishtedaaron ke liye aadar aur aashirwaad wale shabd chuno.',
      'Maa-baap ki 25vin (Silver Jubilee) ya 50vin (Golden Jubilee) saalgirah pe parivaar aksar chhota sa karyakram rakhta hai — aise mauke pe purani photos ke saath card banana bahut pasand kiya jaata hai.',
      'Wife ya husband ke liye romantic message mein koi aisi baat jodo jo sirf tum dono jaante ho — pehli mulaqaat, shaadi ka koi mazedaar pal, ya koi purana waada. Aisi ek line kisi bhi lambe forward se zyada asar karti hai.',
      'Bhejne ka time bhi maayne rakhta hai: raat 12 baje ka message, subah chai ke saath haath se likhi parchi, ya office jaate waqt ek chhota voice note. Door ho to video call pe shaadi ki koi purani photo saath dekho.',
    ],
    wishes: [
      'Shaadi ki saalgirah mubarak ho! Aapki jodi hamesha yun hi salaamat rahe.',
      'Saath bitaya har saal aapke pyaar ko aur gehra kare. Happy Anniversary!',
      'Mummy-Papa, aapka saath hamare liye sabse badi seekh hai. Saalgirah ki dher saari badhaai!',
      'Bhagwan aapki jodi ko har khushi aur lambi umar dein. Happy Anniversary!',
      'Tumhare saath har din tyohar jaisa hai. Happy Anniversary, mere humsafar!',
      'Bhaiya-Bhabhi, aapki jodi pe kisi ki nazar na lage! Happy Anniversary.',
      'Tumse milke hi jaana ki pyaar kise kehte hain. Happy Anniversary, meri jaan!',
      'Har saal tumhe aur zyada chahne lagta hoon. Saalgirah mubarak, meri humsafar!',
      'Tumhara haath thaama to laga jaise poori duniya thaam li. Happy Anniversary, mere humsafar!',
      'Na chaand chahiye, na taaron ki baaraat, bas har janam mein mile tera saath. Happy Anniversary!',
    ],
    faq: [
      { q: '25vin aur 50vin saalgirah ko kya kehte hain?', a: '25vin saalgirah ko Silver Jubilee (Rajat Jayanti) aur 50vin ko Golden Jubilee (Swarn Jayanti) kehte hain.' },
      { q: 'Saalgirah aur varshgaanth mein kya farq hai?', a: 'Dono ka matlab ek hi hai — kisi khaas din ka har saal laut kar aana. Aam bolchaal mein shaadi ke liye "saalgirah" zyada kaha jaata hai.' },
      { q: 'Wife ko romantic anniversary wish kaise bhejein?', a: 'Upar "Wife ke liye romantic" wale hisse se koi message chuno, usme unka pyaar ka naam aur tum dono ki koi yaad jodo, aur raat 12 baje ya subah sabse pehle bhejo. Photo wala card banake bhejna aur bhi achha lagta hai.' },
      { q: 'Husband ke liye anniversary pe kya likhein?', a: 'Unke saath, sahaare aur kisi khaas pal ke liye shukriya kaho, phir aage ke saalon ke liye pyaar bhari dua jodo — jaise "Tumhare saath har mushkil aasaan lagti hai. Happy Anniversary!"' },
    ],
  },
  'rajab-mubarak': {
    name: 'Rajab Mubarak',
    greet: 'Rajab ka mubarak mahina',
    intro: 'Rajab Islami calendar ka saatvaan mahina hai aur chaar hurmat wale (pavitra) mahinon mein se ek. Rajab ka chaand dikhte hi bahut se log ek-doosre ko "Rajab Mubarak" keh kar duaayein dete hain, kyunki iske baad Shaban aur phir Ramzan aata hai.',
    about: [
      'Quran (Surah Tauba 9:36) mein bataaya gaya hai ki Allah ke yahan saal mein baarah mahine hain, jinmein se chaar hurmat wale hain — Muharram, Rajab, Zil-Qad aur Zil-Hijja. In mahinon mein khaas taur pe zulm aur jhagde se bachne aur nek kaam badhaane ki taaleem di gayi hai.',
      'Bahut se Musalmaan Rajab ki 27vin raat ko Shab-e-Miraj manate hain — woh raat jisme Paigambar ﷺ ke Isra aur Miraj ke safar ka zikr hai. Alag-alag ilaakon aur maslakon mein ise manane ke tareeke alag hain, isliye har ek ki raay ka ehtaraam karo.',
      'Rajab mein kai log ye dua padhte hain: "Allahumma barik lana fi Rajab wa Shaban wa ballighna Ramadan" — ae Allah, hamare liye Rajab aur Shaban mein barkat de aur hamein Ramzan tak pahuncha. Ulema is riwaayat ki sanad ko kamzor batate hain, phir bhi ye dua ke taur pe aam taur pe padhi jaati hai.',
    ],
    wishes: [
      'Rajab Mubarak! Allah is paak mahine mein aapko aur aapke ghar waalon ko sehat, sukoon aur barkat de.',
      'Rajab ka chaand mubarak ho! Allah hamein Ramzan tak pahunchaaye aur nek amal ki taufeeq de.',
      'Hurmat wale is mahine mein Allah aapki har dua qubool kare. Rajab Mubarak!',
      'Rajab aa gaya, Ramzan kareeb hai — Allah hamare dilon ko neki se bhar de. Aameen. Rajab Mubarak!',
      'Is mubarak mahine mein hamein bhi apni duaon mein yaad rakhiyega. Rajab Mubarak!',
    ],
    faq: [
      { q: 'Rajab kaun sa mahina hai?', a: 'Rajab Islami (Hijri) calendar ka saatvaan mahina hai, jo Jamadi-ul-Akhir ke baad aur Shaban se pehle aata hai.' },
      { q: 'Hurmat wale chaar mahine kaun se hain?', a: 'Muharram, Rajab, Zil-Qad aur Zil-Hijja.' },
      { q: 'Rajab kab shuru hoga?', a: 'Chaand dikhne pe. 2026 mein ye lagbhag 10-11 December ko shuru hone ka andaaza hai — sahi tareekh apni masjid se poochho.' },
    ],
  },
  'shaban-mubarak': {
    name: 'Shaban Mubarak',
    greet: 'Shaban ka mubarak mahina',
    intro: 'Shaban Islami calendar ka aathvaan mahina hai, jo Rajab ke baad aur Ramzan se theek pehle aata hai. Shaban ka chaand dikhte hi log ek-doosre ko "Shaban Mubarak" kehte hain aur Ramzan ki taiyaari shuru kar dete hain. 2027 mein Shaban lagbhag 9-10 January se shuru hone ka andaaza hai.',
    about: [
      'Shaban ko Ramzan ki taiyaari ka mahina maana jaata hai. Hadeeson mein aata hai ki Paigambar ﷺ Ramzan ke alawa sabse zyada nafl roze Shaban mein rakhte the (Sahih Bukhari aur Sahih Muslim mein Hazrat Aisha ki riwaayat). Isliye bahut se log is mahine kuch roze rakhkar Ramzan ke liye khud ko taiyaar karte hain.',
      'Is mahine ki 15vin raat ko bahut se Musalmaan, khaas taur pe Bharat, Pakistan aur Bangladesh mein, Shab-e-Barat ke roop mein manate hain — ibaadat, Quran ki tilaawat aur maafi ki dua ke saath. Alag-alag maslakon mein is raat ke baare mein raay alag hai, isliye har ek ke tareeke ka ehtaraam karo.',
      'Ramzan se pehle ke ye din chhoote hue roze poore karne, ghar aur dil ki safaai karne, zaroorat-mandon ki madad ki planning karne aur roz ki ibaadat ki aadat daalne ke liye achhe hain. Shaban Mubarak ka message bhejte waqt dua karo ki Allah sabko Ramzan tak sehat ke saath pahunchaye.',
    ],
    wishes: [
      'Shaban Mubarak! Allah hamein sehat aur imaan ke saath Ramzan tak pahunchaye. Aameen.',
      'Shaban ka chaand mubarak ho! Ye mahina aapke ghar mein barkat aur sukoon laaye.',
      'Ramzan kareeb hai — Allah hamein iski taiyaari ki taufeeq de. Shaban Mubarak!',
      'Is mubarak mahine mein Allah aapki har nek dua qubool kare. Shaban Mubarak.',
      'Shaban mein hamein bhi apni duaon mein yaad rakhiyega. Aapko aur ghar waalon ko Shaban Mubarak!',
    ],
    faq: [
      { q: 'Shaban kaun sa mahina hai?', a: 'Shaban Islami (Hijri) calendar ka aathvaan mahina hai, jo Rajab ke baad aur Ramzan se pehle aata hai.' },
      { q: 'Shaban 2027 kab shuru hoga?', a: 'Chaand dikhne pe. Andaaza hai ki Shaban 1448 Hijri lagbhag 9-10 January 2027 ko shuru hoga — sahi tareekh apni masjid ya ilaake ki Ruet-e-Hilal committee se poochho.' },
      { q: 'Shaban mein kya karna chahiye?', a: 'Bahut se log nafl roze rakhte hain, chhoote roze poore karte hain, Quran padhne ki aadat badhaate hain aur Ramzan ke liye ghar aur dil dono taiyaar karte hain.' },
      { q: 'Shab-e-Barat kab hai?', a: 'Shaban ki 15vin raat ko, yaani 2027 mein lagbhag 22-24 January ke beech, chaand ke hisaab se. Islami tareekh Maghrib se badalti hai, isliye raat ek shaam pehle shuru hoti hai.' },
    ],
  },
  'shab-e-barat': {
    name: 'Shab-e-Barat Mubarak',
    greet: 'Shab-e-Barat ki mubarakbaad',
    intro: 'Shab-e-Barat Shaban mahine ki 15vin raat hai, jise Bharat, Pakistan aur Bangladesh mein bahut se Musalmaan ibaadat, tauba aur maafi ki dua ki raat ke roop mein manate hain. 2027 mein ye raat lagbhag 22-24 January ke beech padne ka andaaza hai, chaand ke hisaab se.',
    about: [
      '"Shab" ka matlab raat hai aur "Barat" ko aam taur pe chhutkaara ya maafi ke matlab mein liya jaata hai. Arabi mein ise Laylatun-Nisf min Shaban (Shaban ke beech ki raat) kaha jaata hai. Is raat bahut se log nafl namaz padhte hain, Quran ki tilaawat karte hain, apne gunaahon ki maafi maangte hain aur apne guzar chuke rishtedaaron ke liye dua karte hain.',
      'Kai gharon mein is din halwa banaane aur baantne, qabristan jaakar Fatiha padhne aur agle din (15 Shaban) roza rakhne ki parampara hai. Ulema ke beech is raat ki khaas ibaadaton ko lekar alag-alag raay hai — kuch ise khaas maante hain, kuch aam raaton jaisi ibaadat ki salaah dete hain. Isliye apne maslak ke aalim se poochho aur doosron ki raay ka ehtaraam karo.',
      'Is raat shor-sharaaba, pataakhe ya aatishbaazi se bacho — ye sukoon aur dua ki raat hai. Shab-e-Barat ka message bhejte waqt maafi maangna aur dua mein yaad rakhne ki guzaarish karna ek pyaari parampara hai.',
    ],
    wishes: [
      'Shab-e-Barat Mubarak! Allah hamare gunaah maaf kare aur hamein nek raaste pe chalaaye. Aameen.',
      'Is mubarak raat mein Allah aapki har dua qubool kare. Shab-e-Barat Mubarak.',
      'Agar mujhse koi galti hui ho to maaf kar dijiye, aur duaon mein yaad rakhiyega. Shab-e-Barat Mubarak.',
      'Allah hamare marhoom rishtedaaron ki magfirat kare aur ham sabko Ramzan tak pahunchaye.',
      'Maafi, rehmat aur sukoon ki ye raat aapke ghar mein barkat laaye. Shab-e-Barat Mubarak!',
    ],
    faq: [
      { q: 'Shab-e-Barat kab hai?', a: 'Shaban ki 15vin raat ko. 2027 mein ye lagbhag 22-24 January ke beech padne ka andaaza hai — sahi tareekh chaand dikhne pe tay hoti hai, apni masjid se poochho.' },
      { q: 'Shab-e-Barat mein kya karte hain?', a: 'Bahut se log nafl namaz, Quran ki tilaawat, tauba aur marhoomon ke liye dua karte hain; kai gharon mein halwa banta hai aur agle din roza rakha jaata hai. Tareeke maslak ke hisaab se alag hain.' },
      { q: 'Shab-e-Barat ka matlab kya hai?', a: '"Shab" yaani raat aur "Barat" yaani chhutkaara ya maafi — maafi ki raat. Arabi mein ise Laylatun-Nisf min Shaban kehte hain.' },
      { q: 'Shab-e-Barat par kya message bhejein?', a: 'Chhota aur sachcha message — dua, maafi aur yaad rakhne ki guzaarish. Jaise: "Koi galti hui ho to maaf karein, duaon mein yaad rakhein. Shab-e-Barat Mubarak."' },
    ],
  },
  'jumma-mubarak': {
    name: 'Jumma Mubarak',
    greet: 'Jumma Mubarak',
    intro: 'Jumma (Friday) Islam mein hafte ka sabse mubarak din maana jaata hai. Is din dopahar mein masjidon mein Jumme ki namaz hoti hai aur log ek-doosre ko "Jumma Mubarak" keh kar duaayein dete hain.',
    about: [
      'Friday ko dopahar ki namaz (Zuhr) ki jagah jamaat ke saath Jumme ki namaz ada ki jaati hai, jisse pehle Imam khutba dete hain. Quran ki Surah Al-Jumu\'ah mein is namaz ka zikr hai.',
      'Is din ghusl karna, saaf kapde pehenna, khushboo lagana, jaldi masjid jaana, durood shareef padhna aur Surah Al-Kahf ki tilaawat karna achha maana jaata hai. Bahut se log is din khairaat bhi karte hain.',
      '"Jumma Mubarak" kehna ek pyaari parampara hai jisse bhaichaara badhta hai. Message bhejte samay adab aur saadgi ka dhyaan rakho.',
    ],
    wishes: [
      'Jumma Mubarak! Allah aapki har dua qubool kare aur ghar mein barkat de.',
      'Is mubarak din Allah aapko sehat, sukoon aur hidaayat ata kare. Jumma Mubarak!',
      'Jumme ki is paak ghadi mein hamein bhi apni duaon mein yaad rakhiyega. Jumma Mubarak!',
      'Allah aapke gunaah maaf kare aur nek raaste pe chalaaye. Aameen. Jumma Mubarak!',
      'Allah aapki pareshaniyan door kare aur aasaaniyan ata kare. Jumma Mubarak!',
      'Is Jumme aapki har nek khwaahish poori ho. Jumma Mubarak!',
    ],
    faq: [
      { q: 'Jumme ki namaz kab hoti hai?', a: 'Friday ko dopahar mein, Zuhr ke waqt. Har masjid ka sahi waqt alag ho sakta hai, isliye apni nazdeeki masjid se pata karo.' },
      { q: 'Jumme ke din Surah Al-Kahf kyun padhte hain?', a: 'Hadeeson mein Jumme ke din Surah Al-Kahf padhne ki fazeelat batayi gayi hai, isliye bahut se log is din iski tilaawat karte hain.' },
    ],
  },
  'makar-sankranti': {
    name: 'Makar Sankranti',
    greet: 'Makar Sankranti ki dher saari shubhkamnayein',
    intro: 'Makar Sankranti sooraj ke uttarayan hone aur nayi fasal ka tyohaar hai — patang, til-gud aur nayi shuruaat ka din. Yahan Makar Sankranti ki chhoti, pyari shubhkamnayein hain family, doston aur office group ke liye.',
    about: [
      'Makar Sankranti har saal 14 January ke aas-paas aati hai, jab sooraj Makar rashi mein aata hai aur din bade hone lagte hain. Poore Bharat mein alag-alag naamon se manai jaati hai — North mein Sankranti aur Khichdi, Gujarat mein Uttarayan, Tamil Nadu mein Pongal aur Assam mein Magh Bihu.',
      'Is din til aur gud ke laddu baante jaate hain aur kaha jaata hai — "til-gud ghya, god god bola" yaani meetha khao aur meetha bolo. Aasman rang-birangi patangon se bhar jaata hai aur log chhaton par patang udate hain.',
      'Achha Sankranti message chhota ho, usmein nayi fasal aur nayi shuruaat ki dua ho. Niche se ek copy karo, ya "Apna wish banayein" button se apne naam ke saath link bhejo.',
    ],
    wishes: [
      'Makar Sankranti ki hardik shubhkamnayein! Til-gud ki mithaas aapke jeevan mein pyaar aur khushiyan bhar de.',
      'Sooraj ki nayi kiranon ke saath aapke jeevan mein nayi umang aur nayi umeedein aayein. Shubh Makar Sankranti!',
      'Aapki zindagi ki patang hamesha khushiyon ke aasman mein unchi udti rahe. Makar Sankranti Mubarak!',
      'Til-gud ghya, god god bola — meetha khaiye aur meetha boliye. Makar Sankranti ki shubhkamnayein!',
      'Nayi fasal, nayi shuruaat aur dher saari khushiyan — yahi hai Makar Sankranti ki dua. Happy Sankranti!',
      'Aapke ghar mein sukh-samriddhi aur sehat hamesha bani rahe. Makar Sankranti ki dheron shubhkamnayein!',
      'Jaise patang hawa ke saath unchi udti hai, waise hi aap bhi jeevan mein unchaiyan chhuein. Shubh Sankranti!',
      'Gud jaisi mithaas, til jaisi ekta aur dhoop jaisi garmahat aapke rishton mein bani rahe. Happy Makar Sankranti!',
      'Yeh Sankranti aapke liye khushiyon ki khichdi laaye — har daane mein pyaar aur barkat. Shubhkamnayein!',
      'Purani baatein bhool jaiye, nayi fasal ki tarah nayi shuruaat kijiye. Makar Sankranti ki hardik badhai!',
    ],
    faq: [
      { q: 'Makar Sankranti 2027 mein kab hai?', a: 'Makar Sankranti 14 January ko hai (kabhi-kabhi 15 January, sooraj ki sthiti ke anusaar). Yeh un kuch tyohaaron mein hai jo English calendar ki lagbhag fixed date par aate hain.' },
      { q: 'Makar Sankranti aur Pongal mein kya farak hai?', a: 'Dono ek hi samay par fasal aur sooraj ka tyohaar hain. North aur West India mein ise Makar Sankranti aur Tamil Nadu mein Pongal kehte hain — naam aur reeti alag, bhavna ek.' },
    ],
  },
  lohri: {
    name: 'Lohri',
    greet: 'Lohri ki dher saari shubhkamnayein',
    intro: 'Lohri sardiyon ki vidai aur nayi fasal ke swagat ka tyohaar hai — alaav, dhol, til-rewri-gajak aur "Sunder mundriye" ke geet. Yahan Lohri ki pyari shubhkamnayein hain family, doston aur office ke liye.',
    about: [
      'Lohri har saal 13 January ko, Makar Sankranti se ek din pehle manai jaati hai. Yeh mukhya roop se Punjab aur North India ka tyohaar hai, jo sabse lambi sardiyon ki raat beet jaane aur nayi fasal ki khushi mein manaya jaata hai.',
      'Shaam ko log alaav jalaate hain, uske charon or ghoomkar til, rewri, gajak, moongfali aur popcorn agni ko arpit karte hain aur "Sunder mundriye ho" jaise geet gaate hain. Dhol ki thaap par bhangra aur gidda hota hai. Nayi shaadi aur naye bachche wale pariwaron ke liye pehli Lohri khaas hoti hai.',
      'Achha Lohri message chhota aur garmjoshi bhara ho — alaav ki garmahat aur nayi fasal ki khushiyan usmein jhalkein. Niche "Apna wish banayein" button se apne naam ke saath link bhejo.',
    ],
    wishes: [
      'Lohri ki hardik shubhkamnayein! Alaav ki garmahat ki tarah aapka jeevan pyaar aur khushiyon se bhara rahe.',
      'Til, rewri aur gud ki mithaas aapke rishton mein hamesha bani rahe. Happy Lohri!',
      'Nayi fasal, nayi umang aur dher saari khushiyan laayi hai Lohri. Aapko aur aapke pariwar ko Lohri Mubarak!',
      'Alaav ki har lau aapke jeevan se dukh aur andhera door kare aur ujala bhar de. Shubh Lohri!',
      'Dhol ki thaap, bhangra ki masti aur apnon ka saath — yahi hai Lohri ki asli khushi. Happy Lohri!',
      'Aapke ghar mein sukh, samriddhi aur sehat ki fasal lehlahati rahe. Lohri ki dheron shubhkamnayein!',
      'Sunder mundriye ho! Lohri ki aag ke saath aapki saari pareshaniyan jal jaayein aur khushiyan barsein.',
      'Yeh Lohri aapke jeevan mein nayi energy, nayi umeed aur dher saara pyaar laaye. Shubhkamnayein!',
      'Gajak jaisi mithaas aur alaav jaisi garmahat aapke pariwar mein hamesha bani rahe. Happy Lohri!',
      'Aapki pehli Lohri dher saari khushiyon aur aashirwad se bhari ho — naye rishte aur nanhe mehmaan ko badhai!',
    ],
    faq: [
      { q: 'Lohri 2027 mein kab hai?', a: 'Lohri 13 January ko hai, Makar Sankranti se ek din pehle. Yeh lagbhag har saal isi date par aati hai.' },
      { q: 'Pehli Lohri kyun khaas hoti hai?', a: 'Jis pariwar mein nayi shaadi hui ho ya naya bachcha aaya ho, unke liye pehli Lohri bahut khaas maani jaati hai — rishtedaar ikatthe hote hain aur naye sadasya ko aashirwad aur tohfe dete hain.' },
    ],
  },
  'good-night': {
    name: 'Good Night',
    greet: 'ek pyari si Good Night',
    intro: 'Din ke ant mein ek pyara good night message rishton mein apnapan banaye rakhta hai. Yahan shubh ratri ke chhote, saade sandesh hain family, doston aur apne khaas insaan ke liye.',
    about: [
      'Jaise subah "good morning" bhejna aadat ban gayi hai, waise hi raat ko "good night" kehna rishton ko kareeb rakhta hai. Yeh dinbhar ki thakan ke baad ek meetha sandesh hai jo batata hai ki koi aapke baare mein soch raha hai.',
      'Achha good night message chhota hota hai, usmein chain ki neend aur achhe sapnon ki dua hoti hai. Kisi ki exam, safar ya bade din se pehle "kal sab achha hoga" jaisa ek line bahut asar karta hai.',
      'Chhota sujhaav: roz ek hi message bhejne ke bajay kabhi saamne wale ka naam lekar likho. Niche "Apna wish banayein" button se apne naam ke saath link bhejo.',
    ],
    wishes: [
      'Shubh ratri! Dinbhar ki saari thakan aur chinta bhoolkar chain ki neend soiye.',
      'Taaron bhare is aasman ke niche aapko milein sabse pyare sapne. Good night!',
      'Aaj ka din jaisa bhi raha, use yahin chhod dijiye — kal ek nayi shuruaat hai. Shubh ratri!',
      'Aankhein band kijiye, gehri saans lijiye aur sukoon ki neend mein kho jaiye. Good night!',
      'Bhagwan aapki raatein shaant aur aapke sapne khoobsurat banaye rakhe. Shubh ratri!',
      'Thoda aaram kijiye, kal ki taaqat aaj ki neend se aati hai. Good night!',
      'Jitni gehri neend, utni tarotaaza subah — achhe se soiye. Shubh ratri!',
      'Din ki har achhi baat ko yaad kijiye aur muskurate hue so jaiye. Good night!',
      'Kal sab achha hoga — yeh sochkar nishchint hokar so jaiye. Shubh ratri!',
      'Chaand ko salaam kahiye aur neend ko gale lagaiye. Meethe sapne! Good night!',
    ],
    faq: [
      { q: 'Good night kis samay bhejna chahiye?', a: 'Aam taur par raat 9 se 11 baje ke beech, jab log sone ki taiyari kar rahe hon. Bahut der raat (12 baje ke baad) message bhejne se kisi ki neend tut sakti hai.' },
      { q: 'Good night ko Hindi mein kya kehte hain?', a: '"Shubh ratri" sabse prachalit hai. "Meethe sapne" ya "chain ki neend" bhi pyaar se kaha jaata hai.' },
    ],
  },
  'thank-you': {
    name: 'Thank You',
    greet: 'dil se Thank You',
    intro: 'Ek sachcha "thank you" kisi ke kiye hue ko pehchaanne ka sabse saral aur sundar tarika hai. Yahan dhanyavaad aur shukriya kehne ke chhote, vinamra sandesh hain family, doston, teachers aur colleagues ke liye.',
    about: [
      'Koi hamari madad kare, koi tohfa de, koi mushkil samay mein saath khada rahe — aise mein do shabd "thank you" rishton ko aur mazboot bana dete hain. Sahi samay par kaha gaya shukriya saamne wale ko achha mehsoos karata hai.',
      'Achha thank you message chhota aur sachcha hota hai, aur usmein bataya hota hai ki aap kis baat ke liye aabhari hain. "Aapne jo kiya, use main kabhi nahi bhoolunga" jaisi line dil ko chhoo jaati hai.',
      'Birthday wishes, madad, tohfe ya kisi bhi achhe kaam ke baad thank you zaroor kahein. Niche "Apna wish banayein" button se apne naam ke saath link bhejo.',
    ],
    wishes: [
      'Dil se dhanyavaad! Aapki madad aur saath ke liye main hamesha aabhari rahunga.',
      'Aapne jo kiya, wah shabdon mein nahi kaha ja sakta — bas itna kahunga, shukriya!',
      'Mushkil samay mein aapka saath mere liye sabse bada sahara tha. Tahe dil se dhanyavaad.',
      'Aapki chhoti si madad ne mera bada kaam aasan kar diya. Bahut-bahut shukriya!',
      'Aap jaise log hi zindagi ko khoobsurat banate hain. Aapka tahe dil se dhanyavaad.',
      'Aapke pyaar, bharose aur saath ke liye shukriya — aap sach mein khaas hain.',
      'Itne pyare tohfe aur shubhkamnaon ke liye dil se dhanyavaad!',
      'Aapne mujh par jo bharosa jataya, use main kabhi nahi bhoolunga. Shukriya!',
      'Dhanyavaad kehna kam hai, par dil se keh raha hun — aapka bahut-bahut aabhaar.',
      'Har us baat ke liye shukriya jo aapne bina kahe mere liye ki. Dhanyavaad!',
    ],
    faq: [
      { q: 'Dhanyavaad kab kehna chahiye?', a: 'Jab koi aapki madad kare, tohfa de, shubhkamnayein bheje ya mushkil mein saath de — usi samay ya jald se jald dhanyavaad kehna achha rehta hai.' },
      { q: 'Dhanyavaad aur shukriya mein kya farak hai?', a: 'Dono ka matlab ek hi hai. "Dhanyavaad" thoda formal lagta hai, "shukriya" rozmarra ki bolchaal mein zyada istemal hota hai.' },
    ],
  },
};

const games = {
  'morning-exercise': { name: 'Subah ka 2-Minute Challenge', desc: 'Cartoon coach ke saath 8 aasaan kasratein — timer, roz ki 🔥 streak, badges aur dosto ko WhatsApp pe challenge. Sirf 2 minute (har kasrat 15 second), bina camera, bina login.' },
  'meenar': { name: 'Brahma ki Meenar', desc: 'Sone ki thaaliyon ka minaar ek khambe se doosre par le jaao — ek baar mein ek, badi kabhi chhoti ke upar nahi. 3 se 7 thaali, hint aur star.' },
  'matke': { name: 'Do Matke', desc: '3 aur 5 litre ke matkon se theek 4 litre naapo — bharo, khaali karo, udelo. Phir 4 aur 9 se 6 litre, aur 8-5-3 se 4+4 baanto.' },
  'pul': { name: 'Raat ka Pul', desc: 'Andheri raat, kamzor pul aur ek torch — 4 logon ko 17 minute mein paar karao. Pul par ek baar mein 2, dheeme ki raftaar se. Teen level.' },
  'diye': { name: 'Diye Jalao', desc: 'Ek diya chhuo — woh aur uske padosi badal jaate hain. 3×3, 4×4 aur 5×5 board par saare diye jalao. Hint aur star.' },
  'gotiyan': { name: 'Gotiyan', desc: 'Brainvita wali purani paheli: goti ke upar se koodo, aakhir mein sirf ek goti bachao — poore 32 goti wale board tak. Wapas aur hint.' },
  'jaadui-varg': { name: 'Jaadui Varg', desc: 'Khaane bharo taaki har line, column aur tirchhi line ka jod barabar ho — 3×3 se Khajuraho mandir ke 1000 saal purane 4×4 varg tak.' },
  'khiskao': { name: 'Khiskao Tasveer', desc: 'Tukde khaali jagah mein khiskaao aur dhalte suraj wale mahal ki tasveer poori karo — 3×3 aur 4×4. Hint aur star.' },
  'akshar-daud': { name: 'Akshar Daud', desc: 'Chhote bachchon ka daud wala game: apna naam likho, daudo aur saamne se aate 1 2 3, A B C, क ख ग ya অ আ ই pakdo — har akshar awaaz mein bola jaata hai (क se kabootar). Chhoota akshar phir aata hai.' },
  'nadi-paar': { name: 'Nadi Paar', desc: 'Purani dimaagi paheli ab game mein: kisan, sher, bakri aur ghaas ko bina kuch khaaye-piye paar karao — phir Papa aur do bachche, aur 3 sipahi-3 chor. Hint, kam chaal par zyada star, WhatsApp challenge.' },
  quiz: { name: 'Bharat Quiz', desc: 'Roz 10 sawaal, har ek ke liye 10 second: rajya-rajdhani, rashtriya prateek, itihas, bhugol, vigyan, khel aur sanskriti. Har jawab ke baad ek rochak tathya, vishay-wise practice aur WhatsApp par score challenge.' },
  shabd: { name: 'Aaj ka Shabd', desc: 'Roz ek naya 5 akshar ka shabd — 6 koshish mein pehchano. Hindi shabd (Roman mein, matlab ke saath) ya English words. Rang batate hain kaunsa akshar sahi hai; result WhatsApp par bhejo aur streak banao.' },
  patang: { name: 'Patang Udao', desc: 'Apni patang ghumao, doosron ki dor kaato — "Wo kaata!" — apni dor bachao, til-gud laddoo pakdo aur pakshiyon se bacho. 60 second, combo aur WhatsApp challenge.' },
  zumba: { name: 'Ghar Baithe Zumba', desc: 'Mahilaon ke liye ghar ka dance workout — music ke saath 8 mazedaar moves, cartoon coach jo har move ke saath fit hoti jaati hai, awaaz mein coach, roz ki 🔥 streak aur saheliyon ko challenge.' },
  chhath: { name: 'Chhath Ghat', desc: 'Bhor mein nadi mein dupki lagao, ugte suraj ko sahi pal pe arghya do, phir soop mein thekua-kela-ganna pakad ke vrat kholo. Teen stage, ghanti aur paani ki awaaz, WhatsApp challenge.' },
  'new-year': { name: 'Aatishbaazi Pop', desc: 'Neeche se uthte rockets tap karke aasmaan mein phodo — sabse upar phodo to Perfect, jaldi-jaldi phodo to combo. Saath mein naye saal ka live countdown.' },
  christmas: { name: 'Santa ke Gift Pakdo', desc: 'Santa ki sleigh chalao, girte gifts pakdo, koyle se bacho aur doston ko WhatsApp pe score ka challenge bhejo. Hindi, Hinglish, English aur Bangla mein.' },
  'saal-ka-safar': { name: 'Saal ka Safar 2026 → 2027', desc: 'Saal bhar ki yaadein chhoo kar daudo, 10…1 countdown ke baad 2027 ke gate se niklo — aatishbaazi aur dhol pe naach-gaane ke saath.' },
  'chidiya-udd': { name: 'Chidiya Udd', desc: 'Bachpan wala khel: tota udd, kabootar udd… bhains udd? 😂 Sirf udne wali cheez pe tap karo. 48 cheezein, 3 jaan, har baar thoda tez.' },
  'saanp-seedhi': { name: 'Saanp-Seedhi', desc: 'Bachpan wala board game: computer se ya ek hi phone pe 2–4 doston ke saath khelo. Har seedhi ek achhi aadat, har saanp ek buri.' },
  'parade-ki-taal': { name: 'Parade ki Taal', desc: 'Dhol ki taal pe tap karo, parade kadam se kadam milake chale: fauj, BSF oont, NCC band aur tiranga flypast.' },
  'chaand-dhundo': { name: 'Chaand Dhundo', desc: 'Doorbeen se shaam ke aasmaan mein patla sa naya chaand dhundo, chhupne se pehle — sitara, jahaz aur patang dhoka denge! 10 shaamein.' },
  'basant-sargam': { name: 'Basant ki Sargam', desc: 'Maa Saraswati ki veena jaisi sargam: phool ki saat pankhudiyan Sa Re Ga Ma Pa Dha Ni bajati hain — dhun suno aur dohrao, har round ek swar lambi. Vasant Panchami game.' },
  'rang-barsao': { name: 'Rang Barsao (Holi)', desc: 'Braj ki gali mein jhaankte doston pe sookha gulal udaao — pasandida rang pe double points. Jo mana kare unpe rang nahi, jaanwaron pe bilkul nahi! 60 second.' },
  'kanche': { name: 'Kanche', desc: 'Bachpan wale kanche: apna kancha peeche kheench kar chhodo, ghere se saare kanche bahar nikaalo ya goli gucchi mein daalo. 6 level, star — koi daav nahi, sirf nishana.' },
  'gilli-danda': { name: 'Gilli-Danda', desc: 'Bachpan wala gilli-danda: pehle tap se gilli uchhalo, doosre se hawa mein zor se maaro. Oonchi shot ya neechi — gaon ke bachche lapakne ko taiyaar hain. Score dandon mein.' },
  'pitthu': { name: 'Pitthu (Lagori)', desc: 'Bachpan wala Pitthu: gend se saat pattharon ki dheri giraao, phir bade se chhote tak jaldi jamao — saamne wale gend maarenge, jhuk ke bacho. Dheri poori to "Pitthu!"' },
  'aam-todo': { name: 'Aam Todo — Gulel se', desc: 'Bachpan wali gulel: patthar peeche kheencho aur ped se pake peele aam todo — kachche hare aam chhod do, hawa ka dhyan rakho aur madhumakkhi ke chhatte se bacho. 6 level, star.' },
  'carrom': { name: 'Carrom', desc: 'Ghar wala carrom board, ab phone par: striker khiskao, peeche kheencho aur chhodo — apni gotiyan pocket karo aur laal Queen cover karo. Computer (aasaan, medium, mushkil) ya ek phone par dost ke saath.' },
  'bagh-bakri': { name: 'Bagh-Bakri', desc: 'Purana desi khel: 4 baagh aur 20 bakriyan. Bakri banke baaghon ko gher lo, ya baagh banke 5 bakriyan khao. Computer (aasaan, medium, mushkil) ya ek phone par dost ke saath.' },
  'kattam-katti': { name: 'Kattam-Katti (Zero-Kaata)', desc: 'Slate par chalk wala Zero-Kaata: computer ke saath (aasaan, medium, kabhi na haarne wala mushkil) ya ek phone par dost ke saath. Teen ek line mein milao, 5 game ka match.' },
  'pallanguzhi': { name: 'Pallanguzhi (Gutte ka khel)', desc: 'Nani-dadi wala lakdi ka board: 14 gadde, imli ke beej. Beej bono aur khaali ghar ke baad wala ghar jeeto. Computer (aasaan, medium, mushkil) ya ek phone par dost ke saath.' },
  'sholo-guti': { name: 'Sholo Guti (16 Goti)', desc: 'Gaon wala 16 goti ka khel: lakeer ke saath chalo, kood kar saamne wale ki goti maaro, lagaataar kood bhi! Computer (aasaan, medium, mushkil) ya ek phone par dost ke saath.' },
  'chaupar': { name: 'Chaupar / Pachisi', desc: 'Kapde wali cross bisaat aur chhe kaudiyan: 10 aur 25 pe daan, kile wale khaane, goti maaro aur sabse pehle chaaron goti char-koni mein pahunchao. Computer se ya ek hi phone pe 2–4 log, 2 vs 2 jodi bhi. Sirf mazze ke liye.' },
  'nau-gutti': { name: 'Nau Gutti', desc: 'Mandir ke farsh par khuda purana khel: 9-9 gotiyan, teen chaukor. Teen ek line mein milao aur saamne wale ki goti uthao. Computer (aasaan, medium, mushkil) ya ek phone par dost ke saath.' },
  'raja-mantri-chor-sipahi': { name: 'Raja Mantri Chor Sipahi', desc: 'Chitthi wala purana khel, ab ek phone par: 4 dost phone ghuma kar apni chitthi dekhein, ya computer ke saath khelo. Mantri ji, chor kaun hai?' },
  'langar-seva': { name: 'Langar Seva', desc: 'Gurpurab par langar ki seva: pangat mein baithi sangat ko prashada, dal, kheer aur jal parosiye. 60 second, bina music, Guru Nanak Dev Ji ki seekhon ke saath.' },
};

const apps = {
  'desi-games': { desc: 'Bachpan ke 22 desi khel ek app mein — Ludo, Carrom, Saanp-Seedhi, Antakshari, Kabaddi, Gilli-Danda, Lattu, Ashta-Chamma… doston ke saath ek phone par ya computer se. Bina login, offline bhi.' },
  hisab: { desc: 'Roz ka kharcha, aamdani aur udhaar-len-den likho. Data aapke phone ya aapki apni Google Drive mein rehta hai. Install hota hai, offline chalta hai.' },
  'wish-card': { desc: 'Birthday, pyaar, sorry ya tyohar: naam aur photo daalo, chalta-bolta surprise card banao jo theek raat 12 baje khule, aur WhatsApp pe bhejo.', tag: 'Free app' },
};

Object.assign(wishes, WISHES_JAN_I18N.hinglish);
Object.assign(wishes, WISHES_VAL_I18N.hinglish);
Object.assign(wishes, WISHES_JAN2_I18N.hinglish);
Object.assign(wishes, WISHES_EXAM_I18N.hinglish);
Object.assign(wishes, WISHES_MAR_I18N.hinglish);
Object.assign(wishes, WISHES_WED_I18N.hinglish);
export { festivals, wishes, games, apps };
