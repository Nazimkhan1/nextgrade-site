/**
 * Jeevan parichay, part B (1 Jan 2027): Jaishankar Prasad, Nirala, Sumitranandan Pant, Maithilisharan Gupt,
 * Harivansh Rai Bachchan. For Class 10/12 Hindi board students. Written by the NextGrade team in our own words.
 * Same page shape as the /sehat/ modules: { slug, emoji, updated, sources, hi|en|hinglish: { title, desc, h1, lead,
 * card, sections: [{ h, html }], faq: [[q, a]] } }.
 * Facts and their sources: MY-PLANS/traffic/FACTS-JEEVANI-B-2027-01-01.md. Where sources disagree (Nirala's birth
 * year, Bachchan's birthplace, Prasad's birth year) the page says so.
 */

const tbl = (rows) => `<table>${rows.map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`).join('')}</table>`;
const ul = (items) => `<ul>${items.map((t) => `<li>${t}</li>`).join('')}</ul>`;
const p = (...t) => t.map((x) => `<p>${x}</p>`).join('\n');
const box = (t) => `<div class="note">${t}</div>`;

const WIKI = (slug, name) => ({ url: `https://en.wikipedia.org/wiki/${slug}`, name: `Wikipedia — ${name}` });

// ---------------------------------------------------------------- Jaishankar Prasad
const PRASAD = {
  slug: 'jaishankar-prasad', emoji: '📜', updated: '2027-01-01',
  sources: [
    { url: 'https://www.poetryfoundation.org/poets/jayshankar-prasad', name: 'Poetry Foundation — Jayshankar Prasad' },
    WIKI('Jaishankar_Prasad', 'Jaishankar Prasad'),
    WIKI('Kamayani', 'Kamayani'),
  ],
  hi: {
    title: 'जयशंकर प्रसाद का जीवन परिचय — रचनाएँ, भाषा-शैली, कामायनी | NextGrade',
    desc: 'जयशंकर प्रसाद का जीवन परिचय कक्षा 10 और 12 के लिए: जन्म, शिक्षा, प्रमुख रचनाएँ, भाषा-शैली, साहित्य में स्थान और परीक्षा में लिखने का नमूना उत्तर।',
    h1: '📜 जयशंकर प्रसाद का जीवन परिचय',
    card: 'छायावाद के प्रमुख कवि, कामायनी के रचयिता — जीवन, रचनाएँ और परीक्षा वाला उत्तर',
    lead: 'जयशंकर प्रसाद हिंदी के छायावादी युग के चार बड़े स्तंभों में गिने जाते हैं — बाक़ी तीन हैं सूर्यकांत त्रिपाठी "निराला", सुमित्रानंदन पंत और महादेवी वर्मा। प्रसाद कवि भी थे, नाटककार भी, कहानीकार भी और उपन्यासकार भी। उनका महाकाव्य "कामायनी" आधुनिक हिंदी साहित्य की सबसे बड़ी रचनाओं में माना जाता है। इस पेज पर उनका जीवन परिचय बोर्ड परीक्षा के हिसाब से आसान भाषा में है, और आख़िर में परीक्षा में लिखने लायक़ एक नमूना उत्तर भी।',
    sections: [
      { h: 'एक नज़र में', html: tbl([
        ['पूरा नाम', 'जयशंकर प्रसाद'],
        ['जन्म', '30 जनवरी 1889 (कुछ स्रोत 1890 भी लिखते हैं)'],
        ['जन्म-स्थान', 'वाराणसी (काशी), उत्तर प्रदेश'],
        ['मृत्यु', '15 नवंबर 1937, वाराणसी'],
        ['युग', 'छायावाद'],
        ['प्रमुख रचनाएँ', 'कामायनी, आँसू, लहर, झरना (काव्य); स्कंदगुप्त, चंद्रगुप्त, ध्रुवस्वामिनी (नाटक); कंकाल, तितली (उपन्यास)'],
        ['भाषा', 'संस्कृतनिष्ठ, शुद्ध खड़ी बोली हिंदी'],
      ]) },
      { h: 'जीवन', html: p(
        'जयशंकर प्रसाद का जन्म काशी के एक धनी और प्रतिष्ठित वैश्य परिवार में हुआ। उनका परिवार "सुँघनी साहू" के नाम से जाना जाता था, क्योंकि घर में तंबाकू (सुँघनी) का बड़ा कारोबार था। घर में विद्वानों, कवियों और संगीतकारों का आना-जाना लगा रहता था, इसलिए बचपन से ही उन्हें साहित्य और कला का माहौल मिला।',
        'बचपन में ही पहले पिता और फिर बड़े भाई का देहांत हो गया। कम उम्र में ही घर और कारोबार की ज़िम्मेदारी उन पर आ गई और परिवार पर क़र्ज़ का बोझ भी था। इन मुश्किलों के बीच भी उन्होंने पढ़ना और लिखना नहीं छोड़ा। उनका जीवन सादा और शांत था; वे ज़्यादातर काशी में ही रहे।',
        'लगातार मेहनत और चिंताओं से उनका स्वास्थ्य कमज़ोर होता गया। उन्हें क्षय रोग (टीबी) हो गया और 15 नवंबर 1937 को केवल 48 वर्ष की उम्र में काशी में उनका निधन हो गया। इतने छोटे जीवन में उन्होंने कविता, नाटक, कहानी, उपन्यास और निबंध — हर विधा में बड़ा काम किया।'
      ) },
      { h: 'शिक्षा', html: p(
        'प्रसाद जी ने काशी के क्वींस कॉलेज में कुछ कक्षाओं तक पढ़ाई की, लेकिन घर की परिस्थितियों के कारण स्कूल की पढ़ाई आगे नहीं चल सकी। इसके बाद घर पर ही योग्य शिक्षकों से उन्होंने संस्कृत, हिंदी, उर्दू और फ़ारसी पढ़ी।',
        'उन्होंने वेद, उपनिषद, पुराण, इतिहास और बौद्ध साहित्य का गहरा अध्ययन किया। यही अध्ययन उनके नाटकों में दिखता है — चंद्रगुप्त, स्कंदगुप्त और ध्रुवस्वामिनी जैसे नाटक प्राचीन भारत के इतिहास पर आधारित हैं।'
      ) },
      { h: 'प्रमुख रचनाएँ', html: ul([
        '<b>कामायनी</b> (महाकाव्य, 1936 में प्रकाशित): मनु और श्रद्धा की कथा के सहारे मनुष्य के मन — चिंता, आशा, श्रद्धा, लज्जा, इड़ा — की यात्रा।',
        '<b>आँसू</b>: विरह और वेदना की प्रसिद्ध लंबी कविता।',
        '<b>लहर</b> और <b>झरना</b>: छायावादी गीतों और कविताओं के संग्रह।',
        '<b>स्कंदगुप्त</b>, <b>चंद्रगुप्त</b>, <b>ध्रुवस्वामिनी</b>, <b>अजातशत्रु</b>: इतिहास पर आधारित नाटक, जिनमें देशप्रेम की भावना है।',
        '<b>कंकाल</b> और <b>तितली</b>: सामाजिक उपन्यास; <b>इरावती</b> अधूरा रह गया।',
        '<b>कहानी संग्रह</b>: छाया, प्रतिध्वनि, आकाशदीप, आँधी, इंद्रजाल — "ममता", "पुरस्कार", "आकाशदीप", "गुंडा" जैसी कहानियाँ बहुत पढ़ी जाती हैं।',
      ]) },
      { h: 'भाषा-शैली', html: p(
        'प्रसाद जी की भाषा शुद्ध, संस्कृत शब्दों से भरी खड़ी बोली है। उनकी कविता में कोमल और मधुर शब्द हैं, और प्रकृति का सुंदर चित्रण है। छायावाद की ख़ास बातें — प्रकृति में मानवीय भावनाएँ देखना (मानवीकरण), प्रतीक, कल्पना और भीतर की भावनाओं को सूक्ष्म ढंग से कहना — उनकी कविता में साफ़ दिखती हैं।',
        'नाटकों में उनकी भाषा गंभीर और काव्यमय है; संवादों में गीत भी आते हैं, जैसे "अरुण यह मधुमय देश हमारा" चंद्रगुप्त नाटक का प्रसिद्ध गीत है। कहानियों में वे भावुकता और आदर्श को सामने रखते हैं। उनकी शैली को विचारात्मक, भावात्मक और चित्रात्मक — तीनों कहा जा सकता है।'
      ) },
      { h: 'साहित्य में स्थान', html: p(
        'जयशंकर प्रसाद को छायावाद का प्रवर्तक (शुरू करने वालों में प्रमुख) माना जाता है। "कामायनी" को आधुनिक हिंदी का श्रेष्ठ महाकाव्य कहा जाता है। नाटक के क्षेत्र में भी भारतेंदु के बाद सबसे बड़ा नाम प्रसाद का लिया जाता है; उनके समय को हिंदी नाटक का "प्रसाद युग" भी कहा जाता है।',
        'वे एक ही समय में बड़े कवि, नाटककार, कहानीकार और उपन्यासकार थे — यह बात हिंदी में बहुत कम लेखकों के लिए कही जा सकती है।'
      ) + box('ध्यान दें: कई स्रोतों में लिखा है कि "कामायनी" पर उन्हें हिंदी साहित्य सम्मेलन का मंगलाप्रसाद पारितोषिक मिला था। परीक्षा में यह बात लिखें तो "माना जाता है" के साथ लिखें, क्योंकि हमें इसका कोई सरकारी स्रोत नहीं मिला।') },
      { h: 'परीक्षा में कैसे लिखें (नमूना उत्तर)', html: p(
        '<b>प्रश्न: जयशंकर प्रसाद का जीवन परिचय लिखिए।</b>',
        '<b>उत्तर:</b> छायावाद के प्रमुख कवि जयशंकर प्रसाद का जन्म 30 जनवरी 1889 को काशी (वाराणसी) के प्रसिद्ध "सुँघनी साहू" परिवार में हुआ था। बचपन में ही पिता और बड़े भाई के देहांत के कारण परिवार की ज़िम्मेदारी उन पर आ गई। स्कूल की पढ़ाई क्वींस कॉलेज में कुछ कक्षाओं तक हुई, फिर घर पर ही संस्कृत, हिंदी, उर्दू और फ़ारसी का अध्ययन किया।',
        '<b>प्रमुख रचनाएँ:</b> कामायनी, आँसू, लहर, झरना (काव्य); चंद्रगुप्त, स्कंदगुप्त, ध्रुवस्वामिनी (नाटक); कंकाल, तितली (उपन्यास); आकाशदीप, आँधी (कहानी संग्रह)।',
        '<b>भाषा-शैली:</b> संस्कृतनिष्ठ खड़ी बोली; भावात्मक, चित्रात्मक और विचारात्मक शैली।',
        '<b>साहित्य में स्थान:</b> वे छायावाद के प्रवर्तक और "कामायनी" जैसे महाकाव्य के रचयिता हैं। 15 नवंबर 1937 को उनका निधन हुआ।'
      ) + box('टिप: बोर्ड परीक्षा में जीवन परिचय के 4 हिस्से ज़रूर लिखें — जन्म और जीवन, दो-तीन रचनाएँ, भाषा-शैली, साहित्य में स्थान। तारीख़ याद न हो तो केवल वर्ष लिखें।') },
    ],
    faq: [
      ['जयशंकर प्रसाद का जन्म कब और कहाँ हुआ?', 'ज़्यादातर स्रोतों के अनुसार 30 जनवरी 1889 को वाराणसी (काशी) में। कुछ किताबों में 1890 भी लिखा मिलता है।'],
      ['कामायनी किसकी रचना है?', 'कामायनी जयशंकर प्रसाद का महाकाव्य है, जो 1936 में प्रकाशित हुआ। इसमें मनु, श्रद्धा और इड़ा की कथा है।'],
      ['जयशंकर प्रसाद किस युग के कवि हैं?', 'वे छायावाद युग के कवि हैं और इस युग के चार प्रमुख स्तंभों में गिने जाते हैं — प्रसाद, निराला, पंत और महादेवी वर्मा।'],
      ['जयशंकर प्रसाद के प्रमुख नाटक कौन से हैं?', 'चंद्रगुप्त, स्कंदगुप्त, ध्रुवस्वामिनी, अजातशत्रु और राज्यश्री उनके प्रमुख नाटक हैं।'],
    ],
  },
  en: {
    title: 'Jaishankar Prasad Biography — Works, Style, Kamayani | NextGrade',
    desc: 'Jaishankar Prasad’s life for Class 10 and 12 Hindi: birth, education, major works, language and style, place in literature, and a model exam answer.',
    h1: '📜 Jaishankar Prasad — Life and Works',
    card: 'A leading Chhayavad poet and the author of Kamayani — life, works and a model exam answer',
    lead: 'Jaishankar Prasad is counted among the four pillars of the Chhayavad (romantic) period of Hindi poetry — the other three being Suryakant Tripathi “Nirala”, Sumitranandan Pant and Mahadevi Verma. He was a poet, playwright, short-story writer and novelist at once. His epic “Kamayani” is regarded as one of the greatest works of modern Hindi literature. This page gives his life in simple words for board exams, with a model answer you can write in the paper.',
    sections: [
      { h: 'At a glance', html: tbl([
        ['Full name', 'Jaishankar Prasad'],
        ['Born', '30 January 1889 (some sources say 1890)'],
        ['Birthplace', 'Varanasi (Kashi), Uttar Pradesh'],
        ['Died', '15 November 1937, Varanasi'],
        ['Period', 'Chhayavad'],
        ['Major works', 'Kamayani, Aansoo, Lahar, Jharna (poetry); Skandagupta, Chandragupta, Dhruvswamini (plays); Kankal, Titli (novels)'],
        ['Language', 'Sanskrit-rich standard Khari Boli Hindi'],
      ]) },
      { h: 'Life', html: p(
        'Prasad was born into a wealthy and respected family of Kashi, known as the “Sunghani Sahu” family because of its large snuff and tobacco business. Scholars, poets and musicians often visited the house, so he grew up surrounded by literature and art.',
        'He lost his father, and soon after his elder brother, while still young. The household and the business — along with family debts — fell on his shoulders at an early age. In spite of these troubles he never stopped reading and writing. He lived a quiet, simple life, mostly in Kashi.',
        'Years of hard work and worry weakened his health. He suffered from tuberculosis and died in Kashi on 15 November 1937, at only 48. In that short life he produced major work in poetry, drama, the short story, the novel and the essay.'
      ) },
      { h: 'Education', html: p(
        'Prasad studied for a few classes at Queen’s College, Varanasi, but family circumstances ended his schooling. After that he studied Sanskrit, Hindi, Urdu and Persian at home under able teachers.',
        'He read the Vedas, Upanishads, Puranas, history and Buddhist literature in depth. This learning shows in his plays — Chandragupta, Skandagupta and Dhruvswamini are set in ancient Indian history.'
      ) },
      { h: 'Major works', html: ul([
        '<b>Kamayani</b> (epic, published 1936): through the story of Manu and Shraddha, the journey of the human mind — worry, hope, faith, shyness and reason (Ida).',
        '<b>Aansoo</b>: a well-known long poem of longing and pain.',
        '<b>Lahar</b> and <b>Jharna</b>: collections of Chhayavadi songs and poems.',
        '<b>Skandagupta</b>, <b>Chandragupta</b>, <b>Dhruvswamini</b>, <b>Ajatashatru</b>: historical plays full of love for the country.',
        '<b>Kankal</b> and <b>Titli</b>: social novels; <b>Iravati</b> remained unfinished.',
        '<b>Story collections</b>: Chhaya, Pratidhvani, Aakashdeep, Aandhi, Indrajaal — stories such as “Mamta”, “Puraskar”, “Aakashdeep” and “Gunda” are widely read.',
      ]) },
      { h: 'Language and style', html: p(
        'Prasad writes a pure Khari Boli full of Sanskrit words. His poetry uses soft, musical words and paints nature beautifully. The marks of Chhayavad — seeing human feelings in nature (personification), symbols, imagination, and subtle expression of inner emotion — are clear in his verse.',
        'In his plays the language is serious and poetic, and songs appear in the dialogue; “Arun yah madhumay desh hamara” from Chandragupta is a famous example. His stories put feeling and ideals in the foreground. His style can be called reflective, emotional and pictorial all at once.'
      ) },
      { h: 'Place in literature', html: p(
        'Prasad is regarded as one of the founders of Chhayavad, and “Kamayani” is called the finest epic of modern Hindi. In drama too, his is the biggest name after Bharatendu; his time is sometimes called the “Prasad era” of Hindi drama.',
        'He was a major poet, playwright, story-writer and novelist at the same time — something that can be said of very few Hindi writers.'
      ) + box('Note: many sources say “Kamayani” won him the Hindi Sahitya Sammelan’s Mangla Prasad Paritoshik. If you write this in an exam, write it as “it is said”, because we could not find an official source for it.') },
      { h: 'How to write it in the exam (model answer)', html: p(
        '<b>Question: Write the life sketch of Jaishankar Prasad.</b>',
        '<b>Answer:</b> Jaishankar Prasad, a leading poet of Chhayavad, was born on 30 January 1889 in the well-known “Sunghani Sahu” family of Kashi (Varanasi). The early deaths of his father and elder brother left the family in his care. He studied for a few classes at Queen’s College and then learned Sanskrit, Hindi, Urdu and Persian at home.',
        '<b>Major works:</b> Kamayani, Aansoo, Lahar, Jharna (poetry); Chandragupta, Skandagupta, Dhruvswamini (plays); Kankal, Titli (novels); Aakashdeep, Aandhi (stories).',
        '<b>Language and style:</b> Sanskrit-rich Khari Boli; emotional, pictorial and reflective style.',
        '<b>Place in literature:</b> a founder of Chhayavad and the author of the epic “Kamayani”. He died on 15 November 1937.'
      ) + box('Tip: in a board exam, always cover four parts — birth and life, two or three works, language and style, place in literature. If you are unsure of a date, write only the year.') },
    ],
    faq: [
      ['When and where was Jaishankar Prasad born?', 'According to most sources, on 30 January 1889 in Varanasi (Kashi). Some books give 1890.'],
      ['Who wrote Kamayani?', 'Kamayani is the epic poem of Jaishankar Prasad, published in 1936. It tells the story of Manu, Shraddha and Ida.'],
      ['Which period does Jaishankar Prasad belong to?', 'Chhayavad. He is one of its four pillars, with Nirala, Pant and Mahadevi Verma.'],
      ['What are Jaishankar Prasad’s main plays?', 'Chandragupta, Skandagupta, Dhruvswamini, Ajatashatru and Rajyashri.'],
    ],
  },
  hinglish: {
    title: 'Jaishankar Prasad ka Jeevan Parichay — Kamayani, Natak | NextGrade',
    desc: 'Jaishankar Prasad ka jeevan parichay Class 10 aur 12 ke liye: janm, shiksha, pramukh rachnayein, bhasha-shaili, sahitya mein sthan aur exam ka namoona uttar.',
    h1: '📜 Jaishankar Prasad ka Jeevan Parichay',
    card: 'Chhayavad ke pramukh kavi, Kamayani ke rachyita — jeevan, rachnayein aur exam wala uttar',
    lead: 'Jaishankar Prasad Hindi ke Chhayavadi yug ke chaar bade stambhon mein gine jaate hain — baaki teen hain Suryakant Tripathi "Nirala", Sumitranandan Pant aur Mahadevi Verma. Prasad kavi bhi the, natakkar bhi, kahanikar bhi aur upanyaskar bhi. Unka mahakavya "Kamayani" aadhunik Hindi sahitya ki sabse badi rachnaon mein maana jaata hai. Is page par unka jeevan parichay board exam ke hisaab se aasaan bhasha mein hai, aur aakhir mein exam mein likhne laayak ek namoona uttar bhi.',
    sections: [
      { h: 'Ek nazar mein', html: tbl([
        ['Poora naam', 'Jaishankar Prasad'],
        ['Janm', '30 January 1889 (kuch srot 1890 bhi likhte hain)'],
        ['Janm-sthan', 'Varanasi (Kashi), Uttar Pradesh'],
        ['Mrityu', '15 November 1937, Varanasi'],
        ['Yug', 'Chhayavad'],
        ['Pramukh rachnayein', 'Kamayani, Aansoo, Lahar, Jharna (kavya); Skandagupta, Chandragupta, Dhruvswamini (natak); Kankal, Titli (upanyas)'],
        ['Bhasha', 'Sanskritnishth, shuddh Khari Boli Hindi'],
      ]) },
      { h: 'Jeevan', html: p(
        'Jaishankar Prasad ka janm Kashi ke ek dhani aur pratishthit parivaar mein hua. Unka parivaar "Sunghani Sahu" ke naam se jaana jaata tha, kyunki ghar mein tambaaku (sunghani) ka bada kaarobaar tha. Ghar mein vidwanon, kaviyon aur sangeetkaron ka aana-jaana laga rehta tha, isliye bachpan se hi unhe sahitya aur kala ka maahaul mila.',
        'Bachpan mein hi pehle pita aur phir bade bhai ka dehant ho gaya. Kam umar mein hi ghar aur kaarobaar ki zimmedari un par aa gayi aur parivaar par karz ka bojh bhi tha. In mushkilon ke beech bhi unhone padhna aur likhna nahi chhoda. Unka jeevan saada aur shaant tha; ve zyaadatar Kashi mein hi rahe.',
        'Lagaataar mehnat aur chintaon se unka swasthya kamzor hota gaya. Unhe kshay rog (TB) ho gaya aur 15 November 1937 ko keval 48 varsh ki umar mein Kashi mein unka nidhan ho gaya. Itne chhote jeevan mein unhone kavita, natak, kahani, upanyas aur nibandh — har vidha mein bada kaam kiya.'
      ) },
      { h: 'Shiksha', html: p(
        'Prasad ji ne Kashi ke Queen\'s College mein kuch kakshaon tak padhai ki, lekin ghar ki paristhitiyon ke kaaran school ki padhai aage nahi chal saki. Iske baad ghar par hi yogya shikshakon se unhone Sanskrit, Hindi, Urdu aur Farsi padhi.',
        'Unhone Ved, Upanishad, Puran, itihaas aur Bauddh sahitya ka gehra adhyayan kiya. Yahi adhyayan unke natakon mein dikhta hai — Chandragupta, Skandagupta aur Dhruvswamini jaise natak praacheen Bharat ke itihaas par aadhaarit hain.'
      ) },
      { h: 'Pramukh rachnayein', html: ul([
        '<b>Kamayani</b> (mahakavya, 1936 mein prakashit): Manu aur Shraddha ki katha ke sahare manushya ke mann — chinta, aasha, shraddha, lajja, Ida — ki yatra.',
        '<b>Aansoo</b>: virah aur vedna ki prasiddh lambi kavita.',
        '<b>Lahar</b> aur <b>Jharna</b>: Chhayavadi geeton aur kavitaon ke sangrah.',
        '<b>Skandagupta</b>, <b>Chandragupta</b>, <b>Dhruvswamini</b>, <b>Ajatshatru</b>: itihaas par aadhaarit natak, jinmein deshprem ki bhaavna hai.',
        '<b>Kankal</b> aur <b>Titli</b>: saamajik upanyas; <b>Iravati</b> adhoora reh gaya.',
        '<b>Kahani sangrah</b>: Chhaya, Pratidhvani, Aakashdeep, Aandhi, Indrajaal — "Mamta", "Puraskar", "Aakashdeep", "Gunda" jaisi kahaniyan bahut padhi jaati hain.',
      ]) },
      { h: 'Bhasha-shaili', html: p(
        'Prasad ji ki bhasha shuddh, Sanskrit shabdon se bhari Khari Boli hai. Unki kavita mein komal aur madhur shabd hain, aur prakriti ka sundar chitran hai. Chhayavad ki khaas baatein — prakriti mein maanviya bhaavnayein dekhna (maanvikaran), prateek, kalpana aur bheetar ki bhaavnaon ko sookshm dhang se kehna — unki kavita mein saaf dikhti hain.',
        'Natakon mein unki bhasha gambhir aur kaavyamay hai; samvaadon mein geet bhi aate hain, jaise "Arun yah madhumay desh hamara" Chandragupta natak ka prasiddh geet hai. Kahaniyon mein ve bhaavukta aur aadarsh ko saamne rakhte hain. Unki shaili ko vichaaratmak, bhaavaatmak aur chitraatmak — teeno kaha ja sakta hai.'
      ) },
      { h: 'Sahitya mein sthan', html: p(
        'Jaishankar Prasad ko Chhayavad ka pravartak (shuru karne walon mein pramukh) maana jaata hai. "Kamayani" ko aadhunik Hindi ka shreshth mahakavya kaha jaata hai. Natak ke kshetra mein bhi Bharatendu ke baad sabse bada naam Prasad ka liya jaata hai; unke samay ko Hindi natak ka "Prasad yug" bhi kaha jaata hai.',
        'Ve ek hi samay mein bade kavi, natakkar, kahanikar aur upanyaskar the — yeh baat Hindi mein bahut kam lekhakon ke liye kahi ja sakti hai.'
      ) + box('Dhyaan dein: kai sroton mein likha hai ki "Kamayani" par unhe Hindi Sahitya Sammelan ka Mangla Prasad Paritoshik mila tha. Exam mein yeh baat likhein to "maana jaata hai" ke saath likhein, kyunki humein iska koi sarkari srot nahi mila.') },
      { h: 'Exam mein kaise likhein (namoona uttar)', html: p(
        '<b>Prashn: Jaishankar Prasad ka jeevan parichay likhiye.</b>',
        '<b>Uttar:</b> Chhayavad ke pramukh kavi Jaishankar Prasad ka janm 30 January 1889 ko Kashi (Varanasi) ke prasiddh "Sunghani Sahu" parivaar mein hua tha. Bachpan mein hi pita aur bade bhai ke dehant ke kaaran parivaar ki zimmedari un par aa gayi. School ki padhai Queen\'s College mein kuch kakshaon tak hui, phir ghar par hi Sanskrit, Hindi, Urdu aur Farsi ka adhyayan kiya.',
        '<b>Pramukh rachnayein:</b> Kamayani, Aansoo, Lahar, Jharna (kavya); Chandragupta, Skandagupta, Dhruvswamini (natak); Kankal, Titli (upanyas); Aakashdeep, Aandhi (kahani sangrah).',
        '<b>Bhasha-shaili:</b> Sanskritnishth Khari Boli; bhaavaatmak, chitraatmak aur vichaaratmak shaili.',
        '<b>Sahitya mein sthan:</b> ve Chhayavad ke pravartak aur "Kamayani" jaise mahakavya ke rachyita hain. 15 November 1937 ko unka nidhan hua.'
      ) + box('Tip: board exam mein jeevan parichay ke 4 hisse zaroor likhein — janm aur jeevan, do-teen rachnayein, bhasha-shaili, sahitya mein sthan. Taareekh yaad na ho to keval varsh likhein.') },
    ],
    faq: [
      ['Jaishankar Prasad ka janm kab aur kahan hua?', 'Zyaadatar sroton ke anusaar 30 January 1889 ko Varanasi (Kashi) mein. Kuch kitaabon mein 1890 bhi likha milta hai.'],
      ['Kamayani kiski rachna hai?', 'Kamayani Jaishankar Prasad ka mahakavya hai, jo 1936 mein prakashit hua. Ismein Manu, Shraddha aur Ida ki katha hai.'],
      ['Jaishankar Prasad kis yug ke kavi hain?', 'Ve Chhayavad yug ke kavi hain aur is yug ke chaar pramukh stambhon mein gine jaate hain — Prasad, Nirala, Pant aur Mahadevi Verma.'],
      ['Jaishankar Prasad ke pramukh natak kaunse hain?', 'Chandragupta, Skandagupta, Dhruvswamini, Ajatshatru aur Rajyashri unke pramukh natak hain.'],
    ],
  },
};

// ---------------------------------------------------------------- Suryakant Tripathi "Nirala"
const NIRALA = {
  slug: 'suryakant-tripathi-nirala', emoji: '🌩️', updated: '2027-01-01',
  sources: [
    { url: 'https://theprint.in/theprint-profile/suryakant-tripathi-nirala-the-poet-who-freed-hindi-poetry/368573', name: 'ThePrint — Suryakant Tripathi Nirala, the poet who freed Hindi poetry' },
    { url: 'https://snl.no/Nirala', name: 'Store norske leksikon — Nirala' },
    WIKI('Suryakant_Tripathi', 'Suryakant Tripathi'),
  ],
  hi: {
    title: 'सूर्यकांत त्रिपाठी निराला का जीवन परिचय — रचनाएँ, शैली | NextGrade',
    desc: 'निराला का जीवन परिचय कक्षा 10 और 12 के लिए: जन्म, दुखों भरा जीवन, मुक्त छंद, प्रमुख रचनाएँ, भाषा-शैली, साहित्य में स्थान और नमूना उत्तर।',
    h1: '🌩️ सूर्यकांत त्रिपाठी "निराला" का जीवन परिचय',
    card: 'मुक्त छंद के कवि, "राम की शक्ति-पूजा" और "सरोज स्मृति" के रचयिता',
    lead: 'सूर्यकांत त्रिपाठी "निराला" छायावाद के चार प्रमुख कवियों में से एक हैं, पर वे अपने नाम की तरह सचमुच निराले थे। उन्होंने हिंदी कविता को छंद और तुक के बंधन से आज़ाद किया और "मुक्त छंद" को पहचान दिलाई। उनका जीवन बहुत दुखों से भरा रहा, पर उनकी कविता में हिम्मत, विद्रोह और ग़रीबों के लिए करुणा दिखती है। नीचे उनका जीवन परिचय बोर्ड परीक्षा के हिसाब से है।',
    sections: [
      { h: 'एक नज़र में', html: tbl([
        ['पूरा नाम', 'सूर्यकांत त्रिपाठी "निराला" (बचपन का नाम: सूर्य कुमार)'],
        ['जन्म', '21 फ़रवरी 1896 (कई स्रोत 1899 लिखते हैं; वर्ष पर मतभेद है)'],
        ['जन्म-स्थान', 'महिषादल, मेदिनीपुर ज़िला, बंगाल'],
        ['मृत्यु', '15 अक्टूबर 1961, इलाहाबाद (प्रयागराज)'],
        ['युग', 'छायावाद; आगे चलकर प्रगतिवादी कविता भी'],
        ['प्रमुख रचनाएँ', 'अनामिका, परिमल, गीतिका, तुलसीदास, कुकुरमुत्ता, अणिमा; "राम की शक्ति-पूजा", "सरोज स्मृति", "वह तोड़ती पत्थर"'],
        ['भाषा', 'खड़ी बोली — कहीं संस्कृतनिष्ठ, कहीं बोलचाल की'],
      ]) + box('जन्म-वर्ष पर ध्यान दें: कुछ स्रोत 1896 और कुछ 1899 बताते हैं। परीक्षा में आपकी पाठ्यपुस्तक जो वर्ष देती है, वही लिखें। उनकी जयंती वसंत पंचमी पर भी मनाई जाती है।') },
      { h: 'जीवन', html: p(
        'निराला जी के पिता पंडित रामसहाय त्रिपाठी उत्तर प्रदेश के उन्नाव ज़िले (गढ़ाकोला गाँव) के रहने वाले थे और बंगाल की महिषादल रियासत में नौकरी करते थे। इसी कारण निराला का बचपन बंगाल में बीता और उन्होंने बांग्ला भाषा अच्छी तरह सीखी।',
        'बहुत छोटी उम्र में उनकी माँ का देहांत हो गया। किशोर अवस्था में उनका विवाह मनोहरा देवी से हुआ; कहा जाता है कि पत्नी के कहने पर ही उनका झुकाव हिंदी की ओर बढ़ा। लेकिन 1918 के आसपास फैली महामारी (इन्फ़्लुएंज़ा) में उनकी पत्नी और परिवार के कई सदस्य चल बसे। बाद में उनकी बेटी सरोज का भी कम उम्र में निधन हो गया — इसी दुख में उन्होंने "सरोज स्मृति" लिखी, जिसे हिंदी का सबसे मार्मिक शोकगीत माना जाता है।',
        'रोज़ी-रोटी के लिए उन्होंने पत्रिकाओं में काम किया — कोलकाता से निकलने वाली "मतवाला" पत्रिका से उनका नाम जुड़ा रहा। वे स्वाभिमानी थे और पैसे की तंगी में भी किसी के आगे नहीं झुके। जीवन के आख़िरी साल उन्होंने इलाहाबाद (दारागंज) में बिताए, जहाँ 15 अक्टूबर 1961 को उनका निधन हुआ।'
      ) },
      { h: 'शिक्षा', html: p(
        'निराला की स्कूली पढ़ाई महिषादल में हुई, पर औपचारिक शिक्षा ज़्यादा आगे नहीं चली। उन्होंने घर पर ही संस्कृत, बांग्ला, अंग्रेज़ी और हिंदी का अध्ययन किया।',
        'वे रामकृष्ण परमहंस और स्वामी विवेकानंद के विचारों से बहुत प्रभावित थे, और रामकृष्ण मिशन की पत्रिका "समन्वय" से भी जुड़े रहे। बांग्ला साहित्य, ख़ासकर रवींद्रनाथ टैगोर की कविता का असर भी उनकी शुरुआती रचनाओं पर दिखता है।'
      ) },
      { h: 'प्रमुख रचनाएँ', html: ul([
        '<b>अनामिका</b>, <b>परिमल</b>, <b>गीतिका</b>, <b>अणिमा</b>, <b>बेला</b>, <b>नए पत्ते</b>: कविता संग्रह।',
        '<b>तुलसीदास</b>: गोस्वामी तुलसीदास के मन के बदलाव पर लंबी कविता।',
        '<b>राम की शक्ति-पूजा</b>: राम-रावण युद्ध से पहले राम के मन के संघर्ष पर प्रसिद्ध लंबी कविता।',
        '<b>सरोज स्मृति</b>: बेटी सरोज की याद में लिखा शोकगीत।',
        '<b>कुकुरमुत्ता</b>: व्यंग्य कविता, जिसमें गुलाब (अमीर) और कुकुरमुत्ता (आम आदमी) की बातचीत है।',
        '<b>वह तोड़ती पत्थर</b>, <b>भिक्षुक</b>: मज़दूर और ग़रीब के जीवन पर करुणा भरी कविताएँ।',
        '<b>गद्य</b>: अप्सरा, अलका, निरुपमा (उपन्यास); कुल्ली भाट, बिल्लेसुर बकरिहा (व्यंग्य और रेखाचित्र जैसी रचनाएँ)।',
      ]) },
      { h: 'भाषा-शैली', html: p(
        'निराला की सबसे बड़ी पहचान <b>मुक्त छंद</b> है — ऐसी कविता जिसमें मात्रा और तुक का बंधन नहीं होता, पर लय बनी रहती है। "जूही की कली" को इसी तरह की शुरुआती कविताओं में गिना जाता है।',
        'उनकी भाषा दो तरह की है। "राम की शक्ति-पूजा" जैसी कविताओं में भारी, संस्कृतनिष्ठ शब्द और लंबे समास हैं; वहीं "कुकुरमुत्ता" और "वह तोड़ती पत्थर" में सीधी, बोलचाल की भाषा है। उनकी शैली में ओज (जोश), करुणा और व्यंग्य — तीनों मिलते हैं। संगीत की समझ के कारण उनके गीत गाए भी जा सकते हैं।'
      ) },
      { h: 'साहित्य में स्थान', html: p(
        'निराला को छायावाद का सबसे विद्रोही और प्रयोग करने वाला कवि माना जाता है। उन्होंने कविता को पुराने नियमों से आज़ाद किया और आम आदमी — मज़दूर, भिखारी, किसान — को कविता का विषय बनाया। इसीलिए वे छायावाद और आगे की प्रगतिवादी कविता के बीच का पुल भी माने जाते हैं।',
        'उनके स्वभाव, फक्कड़पन और दान देने की आदत के कारण लोग उन्हें "महाप्राण" भी कहते थे।'
      ) },
      { h: 'परीक्षा में कैसे लिखें (नमूना उत्तर)', html: p(
        '<b>प्रश्न: सूर्यकांत त्रिपाठी "निराला" का जीवन परिचय लिखिए।</b>',
        '<b>उत्तर:</b> छायावाद के प्रमुख कवि सूर्यकांत त्रिपाठी "निराला" का जन्म 1896 में बंगाल के मेदिनीपुर ज़िले के महिषादल में हुआ था (कुछ स्रोत 1899 बताते हैं)। उनके पिता उन्नाव (उत्तर प्रदेश) के थे। बचपन में माँ, फिर पत्नी और बाद में बेटी सरोज के निधन ने उनका जीवन दुखों से भर दिया। उन्होंने घर पर ही संस्कृत, बांग्ला और अंग्रेज़ी पढ़ी। वे "मतवाला" पत्रिका से जुड़े रहे और स्वामी विवेकानंद के विचारों से प्रभावित थे।',
        '<b>प्रमुख रचनाएँ:</b> अनामिका, परिमल, गीतिका, तुलसीदास, कुकुरमुत्ता; "राम की शक्ति-पूजा", "सरोज स्मृति"।',
        '<b>भाषा-शैली:</b> खड़ी बोली; मुक्त छंद; कहीं संस्कृतनिष्ठ, कहीं सरल बोलचाल की भाषा; ओज, करुणा और व्यंग्य।',
        '<b>साहित्य में स्थान:</b> मुक्त छंद के प्रवर्तक और विद्रोही कवि। 15 अक्टूबर 1961 को इलाहाबाद में उनका निधन हुआ।'
      ) },
    ],
    faq: [
      ['निराला का जन्म कब हुआ?', '21 फ़रवरी को, पर वर्ष पर मतभेद है — कुछ स्रोत 1896 और कुछ 1899 लिखते हैं। परीक्षा में पाठ्यपुस्तक वाला वर्ष लिखें।'],
      ['निराला को मुक्त छंद का कवि क्यों कहते हैं?', 'क्योंकि उन्होंने ऐसी कविताएँ लिखीं जिनमें मात्रा और तुक का नियम नहीं था, पर लय थी। हिंदी में मुक्त छंद को पहचान दिलाने का श्रेय उन्हें दिया जाता है।'],
      ['"सरोज स्मृति" किसकी याद में लिखी गई?', 'निराला ने यह शोकगीत अपनी बेटी सरोज की याद में लिखा, जिनका कम उम्र में निधन हो गया था।'],
      ['"वह तोड़ती पत्थर" किसकी कविता है?', 'यह निराला की कविता है, जिसमें इलाहाबाद की सड़क पर पत्थर तोड़ती एक मज़दूर स्त्री का चित्र है।'],
    ],
  },
  en: {
    title: 'Suryakant Tripathi Nirala Biography — Works, Free Verse | NextGrade',
    desc: 'Nirala’s life for Class 10 and 12 Hindi: birth, a life of loss, free verse, major works, language and style, place in literature and a model answer.',
    h1: '🌩️ Suryakant Tripathi “Nirala” — Life and Works',
    card: 'The poet of free verse, author of “Ram ki Shakti Puja” and “Saroj Smriti”',
    lead: 'Suryakant Tripathi “Nirala” is one of the four leading poets of Chhayavad — and, like his pen name (“nirala” means unique), he truly was different. He freed Hindi poetry from fixed metre and rhyme and made “mukt chhand” (free verse) accepted. His life was full of loss, yet his poetry carries courage, rebellion and compassion for the poor. Below is his life sketch for board exams.',
    sections: [
      { h: 'At a glance', html: tbl([
        ['Full name', 'Suryakant Tripathi “Nirala” (childhood name: Surya Kumar)'],
        ['Born', '21 February 1896 (many sources say 1899; the year is disputed)'],
        ['Birthplace', 'Mahishadal, Midnapore district, Bengal'],
        ['Died', '15 October 1961, Allahabad (Prayagraj)'],
        ['Period', 'Chhayavad; later also progressive poetry'],
        ['Major works', 'Anamika, Parimal, Geetika, Tulsidas, Kukurmutta, Anima; “Ram ki Shakti Puja”, “Saroj Smriti”, “Vah Todti Patthar”'],
        ['Language', 'Khari Boli — sometimes Sanskrit-rich, sometimes everyday speech'],
      ]) + box('About the birth year: some sources give 1896, others 1899. In the exam, write the year your textbook gives. His birth anniversary is also celebrated on Vasant Panchami.') },
      { h: 'Life', html: p(
        'Nirala’s father, Pandit Ramsahay Tripathi, came from Gadhakola village in Unnao district of Uttar Pradesh and worked in the princely state of Mahishadal in Bengal. So Nirala grew up in Bengal and learned Bangla well.',
        'His mother died when he was very young. He was married as a teenager to Manohara Devi; it is said that she turned him towards Hindi. But in the influenza epidemic of around 1918 he lost his wife and several family members. Later his daughter Saroj also died young — out of that grief he wrote “Saroj Smriti”, regarded as the most moving elegy in Hindi.',
        'To earn a living he worked with magazines; his name is linked with “Matwala”, published from Kolkata. He was proud and self-respecting and did not bow before anyone even when he had no money. He spent his last years in Allahabad (Daraganj), where he died on 15 October 1961.'
      ) },
      { h: 'Education', html: p(
        'Nirala went to school in Mahishadal, but his formal education did not go far. He studied Sanskrit, Bangla, English and Hindi at home.',
        'He was deeply influenced by Ramakrishna Paramahamsa and Swami Vivekananda, and was associated with “Samanvaya”, a magazine of the Ramakrishna Mission. Bangla literature, especially Rabindranath Tagore’s poetry, also shaped his early writing.'
      ) },
      { h: 'Major works', html: ul([
        '<b>Anamika</b>, <b>Parimal</b>, <b>Geetika</b>, <b>Anima</b>, <b>Bela</b>, <b>Naye Patte</b>: poetry collections.',
        '<b>Tulsidas</b>: a long poem on the inner change of Goswami Tulsidas.',
        '<b>Ram ki Shakti Puja</b>: a famous long poem on Ram’s inner struggle before the battle with Ravan.',
        '<b>Saroj Smriti</b>: an elegy in memory of his daughter Saroj.',
        '<b>Kukurmutta</b>: a satirical poem — a conversation between the rose (the rich) and the mushroom (the common man).',
        '<b>Vah Todti Patthar</b>, <b>Bhikshuk</b>: poems of compassion for the worker and the poor.',
        '<b>Prose</b>: Apsara, Alka, Nirupama (novels); Kulli Bhat, Billesur Bakriha (satirical, sketch-like works).',
      ]) },
      { h: 'Language and style', html: p(
        'Nirala’s greatest mark is <b>free verse</b> — poetry without fixed metre or rhyme that still keeps a rhythm. “Juhi ki Kali” is counted among his early poems of this kind.',
        'His language has two sides. Poems like “Ram ki Shakti Puja” use heavy Sanskrit words and long compounds, while “Kukurmutta” and “Vah Todti Patthar” use plain, spoken language. His style mixes vigour (oj), compassion and satire. Because he understood music, many of his songs can be sung.'
      ) },
      { h: 'Place in literature', html: p(
        'Nirala is seen as the most rebellious and experimental poet of Chhayavad. He freed poetry from old rules and made the common person — the labourer, the beggar, the farmer — its subject. That is why he is also seen as a bridge between Chhayavad and the progressive poetry that followed.',
        'For his nature, his carefree life and his habit of giving away what he had, people also called him “Mahapran” (the great soul).'
      ) },
      { h: 'How to write it in the exam (model answer)', html: p(
        '<b>Question: Write the life sketch of Suryakant Tripathi “Nirala”.</b>',
        '<b>Answer:</b> Suryakant Tripathi “Nirala”, a leading Chhayavad poet, was born in 1896 at Mahishadal in Midnapore district of Bengal (some sources say 1899). His father came from Unnao in Uttar Pradesh. The deaths of his mother, then his wife, and later his daughter Saroj filled his life with grief. He studied Sanskrit, Bangla and English at home. He worked with the magazine “Matwala” and was influenced by the thought of Swami Vivekananda.',
        '<b>Major works:</b> Anamika, Parimal, Geetika, Tulsidas, Kukurmutta; “Ram ki Shakti Puja”, “Saroj Smriti”.',
        '<b>Language and style:</b> Khari Boli; free verse; Sanskrit-rich in places, simple spoken language in others; vigour, compassion and satire.',
        '<b>Place in literature:</b> the pioneer of free verse and a rebel poet. He died in Allahabad on 15 October 1961.'
      ) },
    ],
    faq: [
      ['When was Nirala born?', 'On 21 February, but the year is disputed — some sources say 1896, others 1899. In the exam, write the year in your textbook.'],
      ['Why is Nirala called the poet of free verse?', 'He wrote poems without rules of metre and rhyme that still had rhythm, and he is credited with making free verse accepted in Hindi.'],
      ['In whose memory was “Saroj Smriti” written?', 'Nirala wrote this elegy for his daughter Saroj, who died young.'],
      ['Who wrote “Vah Todti Patthar”?', 'Nirala. It pictures a woman labourer breaking stones on a road in Allahabad.'],
    ],
  },
  hinglish: {
    title: 'Suryakant Tripathi Nirala ka Jeevan Parichay — Rachnayein | NextGrade',
    desc: 'Nirala ka jeevan parichay Class 10 aur 12 ke liye: janm, dukhon bhara jeevan, mukt chhand, pramukh rachnayein, bhasha-shaili aur namoona uttar.',
    h1: '🌩️ Suryakant Tripathi "Nirala" ka Jeevan Parichay',
    card: 'Mukt chhand ke kavi, "Ram ki Shakti Puja" aur "Saroj Smriti" ke rachyita',
    lead: 'Suryakant Tripathi "Nirala" Chhayavad ke chaar pramukh kaviyon mein se ek hain, par ve apne naam ki tarah sachmuch nirale the. Unhone Hindi kavita ko chhand aur tuk ke bandhan se azaad kiya aur "mukt chhand" ko pehchaan dilayi. Unka jeevan bahut dukhon se bhara raha, par unki kavita mein himmat, vidroh aur gareebon ke liye karuna dikhti hai. Neeche unka jeevan parichay board exam ke hisaab se hai.',
    sections: [
      { h: 'Ek nazar mein', html: tbl([
        ['Poora naam', 'Suryakant Tripathi "Nirala" (bachpan ka naam: Surya Kumar)'],
        ['Janm', '21 February 1896 (kai srot 1899 likhte hain; varsh par matbhed hai)'],
        ['Janm-sthan', 'Mahishadal, Medinipur zila, Bengal'],
        ['Mrityu', '15 October 1961, Allahabad (Prayagraj)'],
        ['Yug', 'Chhayavad; aage chalkar pragativaadi kavita bhi'],
        ['Pramukh rachnayein', 'Anamika, Parimal, Geetika, Tulsidas, Kukurmutta, Anima; "Ram ki Shakti Puja", "Saroj Smriti", "Vah Todti Patthar"'],
        ['Bhasha', 'Khari Boli — kahin Sanskritnishth, kahin bolchaal ki'],
      ]) + box('Janm-varsh par dhyaan dein: kuch srot 1896 aur kuch 1899 batate hain. Exam mein aapki textbook jo varsh deti hai, wahi likhein. Unki jayanti Vasant Panchami par bhi manayi jaati hai.') },
      { h: 'Jeevan', html: p(
        'Nirala ji ke pita Pandit Ramsahay Tripathi Uttar Pradesh ke Unnao zile (Gadhakola gaon) ke rehne wale the aur Bengal ki Mahishadal riyasat mein naukri karte the. Isi kaaran Nirala ka bachpan Bengal mein beeta aur unhone Bangla bhasha achhi tarah seekhi.',
        'Bahut chhoti umar mein unki maa ka dehant ho gaya. Kishor avastha mein unka vivah Manohara Devi se hua; kaha jaata hai ki patni ke kehne par hi unka jhukaav Hindi ki or badha. Lekin 1918 ke aaspaas faili mahamari (influenza) mein unki patni aur parivaar ke kai sadasya chal base. Baad mein unki beti Saroj ka bhi kam umar mein nidhan ho gaya — isi dukh mein unhone "Saroj Smriti" likhi, jise Hindi ka sabse maarmik shokgeet maana jaata hai.',
        'Rozi-roti ke liye unhone patrikaon mein kaam kiya — Kolkata se nikalne wali "Matwala" patrika se unka naam juda raha. Ve swabhimaani the aur paise ki tangi mein bhi kisi ke aage nahi jhuke. Jeevan ke aakhri saal unhone Allahabad (Daraganj) mein bitaye, jahan 15 October 1961 ko unka nidhan hua.'
      ) },
      { h: 'Shiksha', html: p(
        'Nirala ki school ki padhai Mahishadal mein hui, par aupchaarik shiksha zyaada aage nahi chali. Unhone ghar par hi Sanskrit, Bangla, English aur Hindi ka adhyayan kiya.',
        'Ve Ramakrishna Paramhans aur Swami Vivekananda ke vichaaron se bahut prabhavit the, aur Ramakrishna Mission ki patrika "Samanvay" se bhi jude rahe. Bangla sahitya, khaaskar Rabindranath Tagore ki kavita ka asar bhi unki shuruaati rachnaon par dikhta hai.'
      ) },
      { h: 'Pramukh rachnayein', html: ul([
        '<b>Anamika</b>, <b>Parimal</b>, <b>Geetika</b>, <b>Anima</b>, <b>Bela</b>, <b>Naye Patte</b>: kavita sangrah.',
        '<b>Tulsidas</b>: Goswami Tulsidas ke mann ke badlaav par lambi kavita.',
        '<b>Ram ki Shakti Puja</b>: Ram-Ravan yuddh se pehle Ram ke mann ke sangharsh par prasiddh lambi kavita.',
        '<b>Saroj Smriti</b>: beti Saroj ki yaad mein likha shokgeet.',
        '<b>Kukurmutta</b>: vyangya kavita, jismein gulaab (ameer) aur kukurmutta (aam aadmi) ki baatcheet hai.',
        '<b>Vah Todti Patthar</b>, <b>Bhikshuk</b>: mazdoor aur gareeb ke jeevan par karuna bhari kavitayein.',
        '<b>Gadya</b>: Apsara, Alka, Nirupama (upanyas); Kulli Bhat, Billesur Bakriha (vyangya aur rekhachitra jaisi rachnayein).',
      ]) },
      { h: 'Bhasha-shaili', html: p(
        'Nirala ki sabse badi pehchaan <b>mukt chhand</b> hai — aisi kavita jismein maatra aur tuk ka bandhan nahi hota, par lay bani rehti hai. "Juhi ki Kali" ko isi tarah ki shuruaati kavitaon mein gina jaata hai.',
        'Unki bhasha do tarah ki hai. "Ram ki Shakti Puja" jaisi kavitaon mein bhaari, Sanskritnishth shabd aur lambe samaas hain; wahin "Kukurmutta" aur "Vah Todti Patthar" mein seedhi, bolchaal ki bhasha hai. Unki shaili mein oj (josh), karuna aur vyangya — teeno milte hain. Sangeet ki samajh ke kaaran unke geet gaaye bhi ja sakte hain.'
      ) },
      { h: 'Sahitya mein sthan', html: p(
        'Nirala ko Chhayavad ka sabse vidrohi aur prayog karne wala kavi maana jaata hai. Unhone kavita ko purane niyamon se azaad kiya aur aam aadmi — mazdoor, bhikhari, kisaan — ko kavita ka vishay banaya. Isiliye ve Chhayavad aur aage ki pragativaadi kavita ke beech ka pul bhi maane jaate hain.',
        'Unke swabhaav, fakkadpan aur daan dene ki aadat ke kaaran log unhe "Mahapran" bhi kehte the.'
      ) },
      { h: 'Exam mein kaise likhein (namoona uttar)', html: p(
        '<b>Prashn: Suryakant Tripathi "Nirala" ka jeevan parichay likhiye.</b>',
        '<b>Uttar:</b> Chhayavad ke pramukh kavi Suryakant Tripathi "Nirala" ka janm 1896 mein Bengal ke Medinipur zile ke Mahishadal mein hua tha (kuch srot 1899 batate hain). Unke pita Unnao (Uttar Pradesh) ke the. Bachpan mein maa, phir patni aur baad mein beti Saroj ke nidhan ne unka jeevan dukhon se bhar diya. Unhone ghar par hi Sanskrit, Bangla aur English padhi. Ve "Matwala" patrika se jude rahe aur Swami Vivekananda ke vichaaron se prabhavit the.',
        '<b>Pramukh rachnayein:</b> Anamika, Parimal, Geetika, Tulsidas, Kukurmutta; "Ram ki Shakti Puja", "Saroj Smriti".',
        '<b>Bhasha-shaili:</b> Khari Boli; mukt chhand; kahin Sanskritnishth, kahin saral bolchaal ki bhasha; oj, karuna aur vyangya.',
        '<b>Sahitya mein sthan:</b> mukt chhand ke pravartak aur vidrohi kavi. 15 October 1961 ko Allahabad mein unka nidhan hua.'
      ) },
    ],
    faq: [
      ['Nirala ka janm kab hua?', '21 February ko, par varsh par matbhed hai — kuch srot 1896 aur kuch 1899 likhte hain. Exam mein textbook wala varsh likhein.'],
      ['Nirala ko mukt chhand ka kavi kyon kehte hain?', 'Kyunki unhone aisi kavitayein likhin jinmein maatra aur tuk ka niyam nahi tha, par lay thi. Hindi mein mukt chhand ko pehchaan dilane ka shrey unhe diya jaata hai.'],
      ['"Saroj Smriti" kiski yaad mein likhi gayi?', 'Nirala ne yeh shokgeet apni beti Saroj ki yaad mein likha, jinka kam umar mein nidhan ho gaya tha.'],
      ['"Vah Todti Patthar" kiski kavita hai?', 'Yeh Nirala ki kavita hai, jismein Allahabad ki sadak par patthar todti ek mazdoor stri ka chitra hai.'],
    ],
  },
};

// Extra sections for Prasad and Nirala (one famous work in short + quick points to remember), put before the exam answer
const addBeforeExam = (page, lang, extra) => { const s = page[lang].sections; s.splice(s.length - 1, 0, ...extra); };

addBeforeExam(PRASAD, 'hi', [
  { h: 'कामायनी — संक्षेप में', html: p(
    'कामायनी की कथा प्रलय (जल-प्रलय) के बाद शुरू होती है। देवताओं की सृष्टि नष्ट हो चुकी है और अकेले बचे मनु हिमालय की एक चोटी पर बैठकर चिंता में डूबे हैं। वहाँ उनकी भेंट श्रद्धा से होती है, जो उन्हें जीवन में आशा और काम करने की प्रेरणा देती है।',
    'आगे मनु इड़ा (बुद्धि) के संपर्क में आते हैं और सारस्वत प्रदेश में नया राज्य बसाते हैं, पर अधिकार और भोग की लालसा में वे प्रजा से टकरा जाते हैं। अंत में श्रद्धा ही उन्हें कैलाश की ओर ले जाती है, जहाँ इच्छा, ज्ञान और कर्म का मेल होता है और मन को आनंद मिलता है।',
    'काव्य के 15 सर्गों के नाम भावनाओं पर रखे गए हैं — जैसे चिंता, आशा, श्रद्धा, काम, वासना, लज्जा, कर्म, ईर्ष्या, इड़ा, स्वप्न, संघर्ष, निर्वेद, दर्शन, रहस्य और आनंद। इसका संदेश है कि केवल बुद्धि या केवल भावना से नहीं, दोनों के संतुलन से जीवन पूरा होता है।'
  ) },
  { h: 'याद रखने लायक़ बातें', html: ul([
    'प्रसाद छायावाद के चार स्तंभों में से एक हैं (प्रसाद, पंत, निराला, महादेवी)।',
    'उनका परिवार "सुँघनी साहू" कहलाता था।',
    '"कामायनी" 1936 में प्रकाशित हुई; इसमें 15 सर्ग हैं।',
    '"आँसू" उनकी विरह-वेदना की प्रसिद्ध कविता है।',
    '"अरुण यह मधुमय देश हमारा" गीत "चंद्रगुप्त" नाटक से है।',
    '"ध्रुवस्वामिनी" उनका अंतिम और सबसे छोटा प्रसिद्ध नाटक माना जाता है, जिसमें स्त्री के अधिकार का प्रश्न उठाया गया है।',
    '"आकाशदीप", "ममता", "पुरस्कार" और "गुंडा" उनकी प्रसिद्ध कहानियाँ हैं।',
    'उनका निधन 48 वर्ष की उम्र में क्षय रोग से हुआ।',
  ]) },
]);
addBeforeExam(PRASAD, 'en', [
  { h: 'Kamayani in brief', html: p(
    'Kamayani begins after the great flood. The world of the gods has been destroyed, and Manu, the lone survivor, sits worried on a Himalayan peak. There he meets Shraddha, who gives him hope and the will to act.',
    'Later Manu comes in contact with Ida (reason) and builds a new kingdom in the Saraswat region, but his hunger for power and pleasure brings him into conflict with the people. In the end it is Shraddha who leads him towards Kailash, where desire, knowledge and action come together and the mind finds joy.',
    'Its 15 cantos are named after states of mind — such as Chinta (worry), Asha (hope), Shraddha (faith), Kaam, Vasna, Lajja (shyness), Karm (action), Irshya (envy), Ida, Swapna (dream), Sangharsh (struggle), Nirved, Darshan, Rahasya and Anand (joy). Its message: life is complete not through reason alone or feeling alone, but through a balance of the two.'
  ) },
  { h: 'Points to remember', html: ul([
    'Prasad is one of the four pillars of Chhayavad (Prasad, Pant, Nirala, Mahadevi).',
    'His family was known as the “Sunghani Sahu” family.',
    '“Kamayani” was published in 1936 and has 15 cantos.',
    '“Aansoo” is his famous poem of separation and pain.',
    'The song “Arun yah madhumay desh hamara” is from the play “Chandragupta”.',
    '“Dhruvswamini”, his last well-known play, raises the question of a woman’s rights.',
    '“Aakashdeep”, “Mamta”, “Puraskar” and “Gunda” are his well-known stories.',
    'He died of tuberculosis at the age of 48.',
  ]) },
]);
addBeforeExam(PRASAD, 'hinglish', [
  { h: 'Kamayani — sankshep mein', html: p(
    'Kamayani ki katha pralay (jal-pralay) ke baad shuru hoti hai. Devtaon ki srishti nasht ho chuki hai aur akele bache Manu Himalaya ki ek choti par baithkar chinta mein doobe hain. Wahan unki bhent Shraddha se hoti hai, jo unhe jeevan mein aasha aur kaam karne ki prerna deti hai.',
    'Aage Manu Ida (buddhi) ke sampark mein aate hain aur Saraswat pradesh mein naya rajya basaate hain, par adhikaar aur bhog ki laalsa mein ve praja se takra jaate hain. Ant mein Shraddha hi unhe Kailash ki or le jaati hai, jahan ichchha, gyaan aur karm ka mel hota hai aur mann ko anand milta hai.',
    'Kavya ke 15 sargon ke naam bhaavnaon par rakhe gaye hain — jaise Chinta, Aasha, Shraddha, Kaam, Vasna, Lajja, Karm, Irshya, Ida, Swapna, Sangharsh, Nirved, Darshan, Rahasya aur Anand. Iska sandesh hai ki keval buddhi ya keval bhaavna se nahi, dono ke santulan se jeevan poora hota hai.'
  ) },
  { h: 'Yaad rakhne laayak baatein', html: ul([
    'Prasad Chhayavad ke chaar stambhon mein se ek hain (Prasad, Pant, Nirala, Mahadevi).',
    'Unka parivaar "Sunghani Sahu" kehlata tha.',
    '"Kamayani" 1936 mein prakashit hui; ismein 15 sarg hain.',
    '"Aansoo" unki virah-vedna ki prasiddh kavita hai.',
    '"Arun yah madhumay desh hamara" geet "Chandragupta" natak se hai.',
    '"Dhruvswamini" unka antim prasiddh natak maana jaata hai, jismein stri ke adhikaar ka prashn uthaya gaya hai.',
    '"Aakashdeep", "Mamta", "Puraskar" aur "Gunda" unki prasiddh kahaniyan hain.',
    'Unka nidhan 48 varsh ki umar mein kshay rog se hua.',
  ]) },
]);

addBeforeExam(NIRALA, 'hi', [
  { h: '"राम की शक्ति-पूजा" — संक्षेप में', html: p(
    'यह लंबी कविता राम-रावण युद्ध के उस दिन से शुरू होती है जब रावण भारी पड़ता दिखता है। शाम को शिविर में लौटे राम निराश हैं, क्योंकि उन्हें लगता है कि देवी शक्ति रावण के साथ हैं। जाम्बवान उन्हें सलाह देते हैं कि वे भी शक्ति की आराधना करें।',
    'राम 108 नीलकमल चढ़ाकर पूजा करने बैठते हैं। पूजा के आख़िरी क्षण में एक कमल ग़ायब हो जाता है। तब राम को याद आता है कि माँ उन्हें "राजीव-नयन" (कमल जैसी आँखों वाला) कहती थीं — और वे अपनी एक आँख अर्पित करने के लिए तीर उठा लेते हैं। उसी क्षण देवी प्रकट होकर उन्हें रोकती हैं और विजय का आशीर्वाद देती हैं।',
    'कविता का संदेश है कि संकट में हार मानने की जगह दृढ़ संकल्प और आत्म-बल से ही शक्ति मिलती है। इसमें निराला के अपने जीवन-संघर्ष की झलक भी मानी जाती है।'
  ) },
  { h: 'याद रखने लायक़ बातें', html: ul([
    'निराला का बचपन बंगाल के महिषादल में बीता; पैतृक गाँव गढ़ाकोला (उन्नाव) है।',
    'वे "मतवाला" और "समन्वय" पत्रिकाओं से जुड़े रहे।',
    '"जूही की कली" को उनकी मुक्त छंद की शुरुआती कविताओं में गिना जाता है।',
    '"सरोज स्मृति" बेटी सरोज की याद में लिखा शोकगीत है।',
    '"कुकुरमुत्ता" में गुलाब अमीर का और कुकुरमुत्ता आम आदमी का प्रतीक है।',
    '"वह तोड़ती पत्थर" इलाहाबाद के पथ पर पत्थर तोड़ती मज़दूर स्त्री पर है।',
    'लोग उन्हें "महाप्राण" कहते थे।',
    'जन्म-वर्ष पर मतभेद है (1896 / 1899); निधन 15 अक्टूबर 1961।',
  ]) },
]);
addBeforeExam(NIRALA, 'en', [
  { h: '“Ram ki Shakti Puja” in brief', html: p(
    'This long poem opens on a day of the Ram–Ravan war when Ravan seems to be winning. Back at camp in the evening, Ram is in despair, because he feels the goddess Shakti is on Ravan’s side. Jambavan advises him to worship Shakti too.',
    'Ram sits down to worship with 108 blue lotuses. At the very last moment one lotus is missing. Then Ram remembers that his mother called him “Rajiv-nayan” (the lotus-eyed) — and he raises an arrow to offer one of his own eyes. At that instant the goddess appears, stops him and blesses him with victory.',
    'The poem’s message is that in a crisis, strength comes not from giving up but from firm resolve and inner power. Many also see in it a reflection of Nirala’s own struggles.'
  ) },
  { h: 'Points to remember', html: ul([
    'Nirala grew up in Mahishadal, Bengal; his ancestral village is Gadhakola (Unnao).',
    'He was linked with the magazines “Matwala” and “Samanvaya”.',
    '“Juhi ki Kali” is counted among his early free-verse poems.',
    '“Saroj Smriti” is an elegy for his daughter Saroj.',
    'In “Kukurmutta”, the rose stands for the rich and the mushroom for the common man.',
    '“Vah Todti Patthar” is about a woman labourer breaking stones on a road in Allahabad.',
    'People called him “Mahapran”.',
    'Birth year disputed (1896 / 1899); died 15 October 1961.',
  ]) },
]);
addBeforeExam(NIRALA, 'hinglish', [
  { h: '"Ram ki Shakti Puja" — sankshep mein', html: p(
    'Yeh lambi kavita Ram-Ravan yuddh ke us din se shuru hoti hai jab Ravan bhaari padta dikhta hai. Shaam ko shivir mein laute Ram niraash hain, kyunki unhe lagta hai ki devi Shakti Ravan ke saath hain. Jambavan unhe salaah dete hain ki ve bhi Shakti ki aaradhana karein.',
    'Ram 108 neelkamal chadhakar puja karne baithte hain. Puja ke aakhri kshan mein ek kamal gaayab ho jaata hai. Tab Ram ko yaad aata hai ki maa unhe "Rajiv-nayan" (kamal jaisi aankhon wala) kehti thin — aur ve apni ek aankh arpit karne ke liye teer utha lete hain. Usi kshan devi prakat hokar unhe rokti hain aur vijay ka aashirvaad deti hain.',
    'Kavita ka sandesh hai ki sankat mein haar maanne ki jagah dridh sankalp aur aatm-bal se hi shakti milti hai. Ismein Nirala ke apne jeevan-sangharsh ki jhalak bhi maani jaati hai.'
  ) },
  { h: 'Yaad rakhne laayak baatein', html: ul([
    'Nirala ka bachpan Bengal ke Mahishadal mein beeta; paitrik gaon Gadhakola (Unnao) hai.',
    'Ve "Matwala" aur "Samanvay" patrikaon se jude rahe.',
    '"Juhi ki Kali" ko unki mukt chhand ki shuruaati kavitaon mein gina jaata hai.',
    '"Saroj Smriti" beti Saroj ki yaad mein likha shokgeet hai.',
    '"Kukurmutta" mein gulaab ameer ka aur kukurmutta aam aadmi ka prateek hai.',
    '"Vah Todti Patthar" Allahabad ke path par patthar todti mazdoor stri par hai.',
    'Log unhe "Mahapran" kehte the.',
    'Janm-varsh par matbhed hai (1896 / 1899); nidhan 15 October 1961.',
  ]) },
]);

// ---------------------------------------------------------------- Sumitranandan Pant
const PANT = {
  slug: 'sumitranandan-pant', emoji: '🏔️', updated: '2027-01-01',
  sources: [
    { url: 'https://theprint.in/feature/sumitranandan-pant-the-beloved-hindi-poet-inspired-by-lakshman-and-napoleon/425063', name: 'ThePrint — Sumitranandan Pant, the beloved Hindi poet' },
    { url: 'https://www.mapsofindia.com/on-this-day/?p=345', name: 'Maps of India — 20 May 1900: Sumitranandan Pant was born' },
    WIKI('Sumitranandan_Pant', 'Sumitranandan Pant'),
    WIKI('Jnanpith_Award', 'Jnanpith Award (list of winners)'),
  ],
  hi: {
    title: 'सुमित्रानंदन पंत का जीवन परिचय — रचनाएँ, प्रकृति के कवि | NextGrade',
    desc: 'सुमित्रानंदन पंत का जीवन परिचय कक्षा 10 और 12 के लिए: जन्म कौसानी, रचनाएँ, भाषा-शैली, ज्ञानपीठ और पद्म भूषण, साहित्य में स्थान, नमूना उत्तर।',
    h1: '🏔️ सुमित्रानंदन पंत का जीवन परिचय',
    card: 'प्रकृति के सुकुमार कवि, ज्ञानपीठ पाने वाले पहले हिंदी कवि',
    lead: 'सुमित्रानंदन पंत को "प्रकृति का सुकुमार कवि" कहा जाता है। उनका जन्म हिमालय की गोद में, उत्तराखंड के कौसानी में हुआ और वहाँ की बर्फ़ीली चोटियाँ, झरने, फूल और बादल उनकी कविता में बार-बार आते हैं। वे छायावाद के चार प्रमुख कवियों में से एक हैं और ज्ञानपीठ पुरस्कार पाने वाले पहले हिंदी कवि हैं। नीचे उनका जीवन परिचय बोर्ड परीक्षा के हिसाब से है।',
    sections: [
      { h: 'एक नज़र में', html: tbl([
        ['पूरा नाम', 'सुमित्रानंदन पंत (बचपन का नाम: गोसाईं दत्त)'],
        ['जन्म', '20 मई 1900'],
        ['जन्म-स्थान', 'कौसानी (तब अल्मोड़ा ज़िला, अब बागेश्वर ज़िला), उत्तराखंड'],
        ['मृत्यु', '28 दिसंबर 1977, इलाहाबाद (प्रयागराज)'],
        ['युग', 'छायावाद; बाद में प्रगतिवाद और अध्यात्म की कविता'],
        ['प्रमुख रचनाएँ', 'वीणा, ग्रंथि, पल्लव, गुंजन, युगांत, ग्राम्या, स्वर्णकिरण, चिदंबरा, लोकायतन, कला और बूढ़ा चाँद'],
        ['सम्मान', 'साहित्य अकादमी पुरस्कार ("कला और बूढ़ा चाँद"), पद्म भूषण (1961), ज्ञानपीठ पुरस्कार (1968, "चिदंबरा")'],
        ['भाषा', 'कोमल, मधुर, संस्कृतनिष्ठ खड़ी बोली'],
      ]) },
      { h: 'जीवन', html: p(
        'पंत जी का जन्म 20 मई 1900 को कौसानी के एक संपन्न परिवार में हुआ। जन्म के कुछ ही घंटों बाद उनकी माँ का देहांत हो गया, इसलिए उनका पालन-पोषण दादी और परिवार के दूसरे लोगों ने किया। बचपन में उनका नाम गोसाईं दत्त था; बड़े होकर उन्होंने ख़ुद अपना नाम सुमित्रानंदन रखा।',
        'कौसानी की प्राकृतिक सुंदरता ने उनके मन पर गहरी छाप छोड़ी। वे कहते थे कि कविता लिखने की प्रेरणा उन्हें प्रकृति से ही मिली। 1921 में महात्मा गांधी के असहयोग आंदोलन के समय उन्होंने कॉलेज छोड़ दिया और साहित्य को ही जीवन बना लिया।',
        'बाद में वे आकाशवाणी (ऑल इंडिया रेडियो) से सलाहकार के रूप में जुड़े और "रूपाभ" नाम की पत्रिका भी निकाली। श्री अरविंद के दर्शन का उन पर गहरा असर पड़ा, जो उनकी बाद की कविताओं में दिखता है। हरिवंश राय बच्चन से उनकी गहरी मित्रता थी; कहा जाता है कि बच्चन जी के बड़े बेटे का नाम "अमिताभ" पंत जी ने ही सुझाया था। 28 दिसंबर 1977 को इलाहाबाद में उनका निधन हुआ।'
      ) },
      { h: 'शिक्षा', html: p(
        'प्रारंभिक शिक्षा कौसानी और अल्मोड़ा में हुई। आगे की पढ़ाई के लिए वे काशी (वाराणसी) के क्वींस कॉलेज गए और फिर इलाहाबाद के म्योर सेंट्रल कॉलेज में दाख़िला लिया।',
        'असहयोग आंदोलन के समय पढ़ाई बीच में छोड़ दी, पर घर पर ही संस्कृत, अंग्रेज़ी, बांग्ला और हिंदी साहित्य का अध्ययन जारी रखा। अंग्रेज़ी के रोमांटिक कवियों (जैसे वर्ड्सवर्थ, शेली) और रवींद्रनाथ टैगोर का असर भी उनकी कविता पर माना जाता है।'
      ) },
      { h: 'प्रमुख रचनाएँ', html: ul([
        '<b>वीणा</b> और <b>ग्रंथि</b>: शुरुआती कविताएँ और प्रेम-कथा पर लंबी कविता।',
        '<b>पल्लव</b>: छायावाद की पहचान बनी पुस्तक; इसकी भूमिका को छायावाद का घोषणा-पत्र जैसा माना जाता है।',
        '<b>गुंजन</b>: प्रकृति और मन की कोमल भावनाओं की कविताएँ।',
        '<b>युगांत</b>, <b>युगवाणी</b>, <b>ग्राम्या</b>: गाँव, किसान और समाज की ओर मुड़ी प्रगतिवादी कविताएँ।',
        '<b>स्वर्णकिरण</b>, <b>स्वर्णधूलि</b>: श्री अरविंद के दर्शन से प्रभावित अध्यात्म की कविताएँ।',
        '<b>चिदंबरा</b>: चुनी हुई कविताओं का संग्रह, जिस पर 1968 में ज्ञानपीठ पुरस्कार मिला।',
        '<b>कला और बूढ़ा चाँद</b>: इस पर साहित्य अकादमी पुरस्कार मिला।',
        '<b>लोकायतन</b>: बड़ा महाकाव्य जैसा ग्रंथ, जिस पर सोवियत लैंड नेहरू पुरस्कार मिला।',
      ]) },
      { h: 'भाषा-शैली', html: p(
        'पंत की भाषा बहुत कोमल, मधुर और संगीत से भरी है। वे शब्दों को उनकी ध्वनि के हिसाब से चुनते थे, ताकि पढ़ते समय कविता में मिठास आए। उनकी भाषा संस्कृतनिष्ठ खड़ी बोली है, पर कठिन नहीं लगती।',
        'प्रकृति का मानवीकरण (प्रकृति को इंसान की तरह भाव-भरा दिखाना), सुंदर उपमाएँ, रूपक और चित्र जैसी कल्पना उनकी शैली की ख़ास बातें हैं। शुरुआती कविताएँ कल्पना और सौंदर्य की हैं, बीच की कविताएँ समाज और गाँव की, और बाद की कविताएँ अध्यात्म की। इस तरह उनकी शैली समय के साथ बदलती रही।'
      ) },
      { h: 'साहित्य में स्थान', html: p(
        'पंत छायावाद के चार स्तंभों (प्रसाद, निराला, पंत, महादेवी) में से एक हैं। प्रकृति-चित्रण में उनका कोई सानी नहीं माना जाता, इसलिए उन्हें "प्रकृति का सुकुमार कवि" कहा जाता है।',
        'वे ज्ञानपीठ पुरस्कार पाने वाले पहले हिंदी कवि हैं। छायावाद से प्रगतिवाद और फिर अध्यात्म तक की उनकी यात्रा हिंदी कविता के बदलते दौर की कहानी भी है। कौसानी में उनका जन्म-घर अब संग्रहालय है।'
      ) },
      { h: 'याद रखने लायक़ बातें', html: ul([
        'बचपन का नाम गोसाईं दत्त था।',
        'जन्म के कुछ घंटों बाद माँ का निधन हो गया।',
        '"पल्लव" की भूमिका छायावाद की पहचान मानी जाती है।',
        '"चिदंबरा" पर 1968 में ज्ञानपीठ — यह पाने वाले पहले हिंदी कवि।',
        'पद्म भूषण 1961 में मिला।',
        '"लोकायतन" पर सोवियत लैंड नेहरू पुरस्कार।',
        '"रूपाभ" पत्रिका निकाली।',
        'उन्हें "प्रकृति का सुकुमार कवि" कहा जाता है।',
      ]) },
      { h: 'परीक्षा में कैसे लिखें (नमूना उत्तर)', html: p(
        '<b>प्रश्न: सुमित्रानंदन पंत का जीवन परिचय लिखिए।</b>',
        '<b>उत्तर:</b> प्रकृति के सुकुमार कवि सुमित्रानंदन पंत का जन्म 20 मई 1900 को उत्तराखंड के कौसानी में हुआ था। जन्म के कुछ घंटों बाद ही माँ का देहांत हो गया। उनका बचपन का नाम गोसाईं दत्त था। शिक्षा अल्मोड़ा, काशी और इलाहाबाद में हुई; 1921 में असहयोग आंदोलन के समय उन्होंने कॉलेज छोड़ दिया। बाद में वे आकाशवाणी से जुड़े और श्री अरविंद के दर्शन का उन पर गहरा प्रभाव पड़ा। 1961 में उन्हें पद्म भूषण मिला।',
        '<b>प्रमुख रचनाएँ:</b> वीणा, ग्रंथि, पल्लव, गुंजन, युगांत, ग्राम्या, चिदंबरा, लोकायतन।',
        '<b>भाषा-शैली:</b> कोमल, मधुर, संस्कृतनिष्ठ खड़ी बोली; मानवीकरण और चित्रात्मक शैली।',
        '<b>साहित्य में स्थान:</b> छायावाद के प्रमुख स्तंभ; "चिदंबरा" पर 1968 में ज्ञानपीठ पाने वाले पहले हिंदी कवि। 28 दिसंबर 1977 को उनका निधन हुआ।'
      ) },
    ],
    faq: [
      ['सुमित्रानंदन पंत का जन्म कब और कहाँ हुआ?', '20 मई 1900 को उत्तराखंड के कौसानी में। उस समय कौसानी अल्मोड़ा ज़िले में था, अब बागेश्वर ज़िले में है।'],
      ['पंत जी को ज्ञानपीठ पुरस्कार किस रचना पर मिला?', '1968 में "चिदंबरा" पर। वे यह पुरस्कार पाने वाले पहले हिंदी कवि हैं।'],
      ['पंत को "प्रकृति का सुकुमार कवि" क्यों कहते हैं?', 'क्योंकि उनकी कविताओं में प्रकृति का बहुत कोमल और सुंदर चित्रण है, और उनकी भाषा भी बहुत मधुर है।'],
      ['पंत जी का बचपन का नाम क्या था?', 'गोसाईं दत्त। बाद में उन्होंने अपना नाम सुमित्रानंदन रख लिया।'],
    ],
  },
  en: {
    title: 'Sumitranandan Pant Biography — Works, Poet of Nature | NextGrade',
    desc: 'Sumitranandan Pant’s life for Class 10 and 12 Hindi: born in Kausani, works, style, Jnanpith and Padma Bhushan, place in literature and a model answer.',
    h1: '🏔️ Sumitranandan Pant — Life and Works',
    card: 'The gentle poet of nature, the first Hindi poet to win the Jnanpith',
    lead: 'Sumitranandan Pant is called the “gentle poet of nature”. He was born in the lap of the Himalayas, at Kausani in Uttarakhand, and its snowy peaks, streams, flowers and clouds return again and again in his poetry. He is one of the four leading poets of Chhayavad and the first Hindi poet to receive the Jnanpith Award. Below is his life sketch for board exams.',
    sections: [
      { h: 'At a glance', html: tbl([
        ['Full name', 'Sumitranandan Pant (childhood name: Gosain Dutt)'],
        ['Born', '20 May 1900'],
        ['Birthplace', 'Kausani (then Almora district, now Bageshwar district), Uttarakhand'],
        ['Died', '28 December 1977, Allahabad (Prayagraj)'],
        ['Period', 'Chhayavad; later progressive and spiritual poetry'],
        ['Major works', 'Veena, Granthi, Pallav, Gunjan, Yugant, Gramya, Swarnkiran, Chidambara, Lokayatan, Kala aur Boodha Chand'],
        ['Honours', 'Sahitya Akademi Award (“Kala aur Boodha Chand”), Padma Bhushan (1961), Jnanpith Award (1968, “Chidambara”)'],
        ['Language', 'Soft, musical, Sanskrit-rich Khari Boli'],
      ]) },
      { h: 'Life', html: p(
        'Pant was born on 20 May 1900 into a well-off family of Kausani. His mother died within hours of his birth, so he was raised by his grandmother and other relatives. His childhood name was Gosain Dutt; as a young man he chose the name Sumitranandan for himself.',
        'The natural beauty of Kausani left a deep mark on him; he said that nature itself made him a poet. In 1921, during Mahatma Gandhi’s Non-Cooperation Movement, he left college and made literature his life.',
        'Later he worked with All India Radio as an adviser and brought out a magazine called “Roopabh”. The philosophy of Sri Aurobindo deeply influenced him, which shows in his later poems. He was a close friend of Harivansh Rai Bachchan; it is said that Pant suggested the name “Amitabh” for Bachchan’s elder son. He died in Allahabad on 28 December 1977.'
      ) },
      { h: 'Education', html: p(
        'His early schooling was in Kausani and Almora. He then went to Queen’s College in Kashi (Varanasi) and later joined Muir Central College in Allahabad.',
        'He left his studies during the Non-Cooperation Movement, but continued to read Sanskrit, English, Bangla and Hindi literature at home. The English Romantic poets (such as Wordsworth and Shelley) and Rabindranath Tagore are also seen as influences on his poetry.'
      ) },
      { h: 'Major works', html: ul([
        '<b>Veena</b> and <b>Granthi</b>: early poems and a long poem on a love story.',
        '<b>Pallav</b>: the book that became a signature of Chhayavad; its preface is seen almost as the movement’s manifesto.',
        '<b>Gunjan</b>: poems of nature and tender feeling.',
        '<b>Yugant</b>, <b>Yugvani</b>, <b>Gramya</b>: progressive poems that turn to the village, the farmer and society.',
        '<b>Swarnkiran</b>, <b>Swarndhooli</b>: spiritual poems shaped by Sri Aurobindo’s thought.',
        '<b>Chidambara</b>: a selection of his poems, which won the Jnanpith Award in 1968.',
        '<b>Kala aur Boodha Chand</b>: won him the Sahitya Akademi Award.',
        '<b>Lokayatan</b>: a large epic-like work that won the Soviet Land Nehru Award.',
      ]) },
      { h: 'Language and style', html: p(
        'Pant’s language is very soft, sweet and musical. He chose words for their sound so that the poem would feel melodious. It is Sanskrit-rich Khari Boli, yet it does not feel heavy.',
        'Personification of nature, lovely similes and metaphors, and picture-like imagination mark his style. His early poems are about imagination and beauty, the middle ones about society and the village, and the later ones about the spirit — so his style kept changing with time.'
      ) },
      { h: 'Place in literature', html: p(
        'Pant is one of the four pillars of Chhayavad (Prasad, Nirala, Pant, Mahadevi). He is seen as unmatched in describing nature, hence the title “gentle poet of nature”.',
        'He was the first Hindi poet to receive the Jnanpith. His journey from Chhayavad to progressive poetry and then to spiritual verse also tells the story of changing Hindi poetry. His birth house in Kausani is now a museum.'
      ) },
      { h: 'Points to remember', html: ul([
        'Childhood name: Gosain Dutt.',
        'His mother died within hours of his birth.',
        'The preface of “Pallav” is seen as a statement of Chhayavad.',
        'Jnanpith in 1968 for “Chidambara” — the first Hindi poet to get it.',
        'Padma Bhushan in 1961.',
        'Soviet Land Nehru Award for “Lokayatan”.',
        'He brought out the magazine “Roopabh”.',
        'Called the “gentle poet of nature”.',
      ]) },
      { h: 'How to write it in the exam (model answer)', html: p(
        '<b>Question: Write the life sketch of Sumitranandan Pant.</b>',
        '<b>Answer:</b> Sumitranandan Pant, the gentle poet of nature, was born on 20 May 1900 at Kausani in Uttarakhand. His mother died within hours of his birth. His childhood name was Gosain Dutt. He studied in Almora, Kashi and Allahabad, and left college in 1921 during the Non-Cooperation Movement. Later he worked with All India Radio, and Sri Aurobindo’s thought deeply shaped him. He received the Padma Bhushan in 1961.',
        '<b>Major works:</b> Veena, Granthi, Pallav, Gunjan, Yugant, Gramya, Chidambara, Lokayatan.',
        '<b>Language and style:</b> soft, sweet, Sanskrit-rich Khari Boli; personification and a pictorial style.',
        '<b>Place in literature:</b> a pillar of Chhayavad and the first Hindi poet to win the Jnanpith (1968, for “Chidambara”). He died on 28 December 1977.'
      ) },
    ],
    faq: [
      ['When and where was Sumitranandan Pant born?', 'On 20 May 1900 at Kausani in Uttarakhand. Kausani was then in Almora district and is now in Bageshwar district.'],
      ['For which work did Pant receive the Jnanpith Award?', 'For “Chidambara”, in 1968. He was the first Hindi poet to receive it.'],
      ['Why is Pant called the “gentle poet of nature”?', 'Because his poems describe nature in a very tender and beautiful way, in very sweet language.'],
      ['What was Pant’s childhood name?', 'Gosain Dutt. He later took the name Sumitranandan.'],
    ],
  },
  hinglish: {
    title: 'Sumitranandan Pant ka Jeevan Parichay — Rachnayein | NextGrade',
    desc: 'Sumitranandan Pant ka jeevan parichay Class 10 aur 12 ke liye: janm Kausani, rachnayein, bhasha-shaili, Jnanpith aur Padma Bhushan, namoona uttar.',
    h1: '🏔️ Sumitranandan Pant ka Jeevan Parichay',
    card: 'Prakriti ke sukumaar kavi, Jnanpith paane wale pehle Hindi kavi',
    lead: 'Sumitranandan Pant ko "prakriti ka sukumaar kavi" kaha jaata hai. Unka janm Himalaya ki god mein, Uttarakhand ke Kausani mein hua aur wahan ki barfeeli chotiyan, jharne, phool aur baadal unki kavita mein baar-baar aate hain. Ve Chhayavad ke chaar pramukh kaviyon mein se ek hain aur Jnanpith puraskar paane wale pehle Hindi kavi hain. Neeche unka jeevan parichay board exam ke hisaab se hai.',
    sections: [
      { h: 'Ek nazar mein', html: tbl([
        ['Poora naam', 'Sumitranandan Pant (bachpan ka naam: Gosain Dutt)'],
        ['Janm', '20 May 1900'],
        ['Janm-sthan', 'Kausani (tab Almora zila, ab Bageshwar zila), Uttarakhand'],
        ['Mrityu', '28 December 1977, Allahabad (Prayagraj)'],
        ['Yug', 'Chhayavad; baad mein pragativaad aur adhyatm ki kavita'],
        ['Pramukh rachnayein', 'Veena, Granthi, Pallav, Gunjan, Yugant, Gramya, Swarnkiran, Chidambara, Lokayatan, Kala aur Boodha Chand'],
        ['Samman', 'Sahitya Akademi puraskar ("Kala aur Boodha Chand"), Padma Bhushan (1961), Jnanpith puraskar (1968, "Chidambara")'],
        ['Bhasha', 'Komal, madhur, Sanskritnishth Khari Boli'],
      ]) },
      { h: 'Jeevan', html: p(
        'Pant ji ka janm 20 May 1900 ko Kausani ke ek sampann parivaar mein hua. Janm ke kuch hi ghanton baad unki maa ka dehant ho gaya, isliye unka paalan-poshan daadi aur parivaar ke doosre logon ne kiya. Bachpan mein unka naam Gosain Dutt tha; bade hokar unhone khud apna naam Sumitranandan rakha.',
        'Kausani ki praakritik sundarta ne unke mann par gehri chhaap chhodi. Ve kehte the ki kavita likhne ki prerna unhe prakriti se hi mili. 1921 mein Mahatma Gandhi ke Asahyog Andolan ke samay unhone college chhod diya aur sahitya ko hi jeevan bana liya.',
        'Baad mein ve Aakashvani (All India Radio) se salaahkaar ke roop mein jude aur "Roopabh" naam ki patrika bhi nikaali. Shri Aurobindo ke darshan ka un par gehra asar pada, jo unki baad ki kavitaon mein dikhta hai. Harivansh Rai Bachchan se unki gehri mitrata thi; kaha jaata hai ki Bachchan ji ke bade bete ka naam "Amitabh" Pant ji ne hi sujhaya tha. 28 December 1977 ko Allahabad mein unka nidhan hua.'
      ) },
      { h: 'Shiksha', html: p(
        'Praarambhik shiksha Kausani aur Almora mein hui. Aage ki padhai ke liye ve Kashi (Varanasi) ke Queen\'s College gaye aur phir Allahabad ke Muir Central College mein daakhila liya.',
        'Asahyog Andolan ke samay padhai beech mein chhod di, par ghar par hi Sanskrit, English, Bangla aur Hindi sahitya ka adhyayan jaari rakha. English ke romantic kaviyon (jaise Wordsworth, Shelley) aur Rabindranath Tagore ka asar bhi unki kavita par maana jaata hai.'
      ) },
      { h: 'Pramukh rachnayein', html: ul([
        '<b>Veena</b> aur <b>Granthi</b>: shuruaati kavitayein aur prem-katha par lambi kavita.',
        '<b>Pallav</b>: Chhayavad ki pehchaan bani pustak; iski bhoomika ko Chhayavad ka ghoshna-patra jaisa maana jaata hai.',
        '<b>Gunjan</b>: prakriti aur mann ki komal bhaavnaon ki kavitayein.',
        '<b>Yugant</b>, <b>Yugvani</b>, <b>Gramya</b>: gaon, kisaan aur samaaj ki or mudi pragativaadi kavitayein.',
        '<b>Swarnkiran</b>, <b>Swarndhooli</b>: Shri Aurobindo ke darshan se prabhavit adhyatm ki kavitayein.',
        '<b>Chidambara</b>: chuni hui kavitaon ka sangrah, jis par 1968 mein Jnanpith puraskar mila.',
        '<b>Kala aur Boodha Chand</b>: is par Sahitya Akademi puraskar mila.',
        '<b>Lokayatan</b>: bada mahakavya jaisa granth, jis par Soviet Land Nehru puraskar mila.',
      ]) },
      { h: 'Bhasha-shaili', html: p(
        'Pant ki bhasha bahut komal, madhur aur sangeet se bhari hai. Ve shabdon ko unki dhvani ke hisaab se chunte the, taaki padhte samay kavita mein mithaas aaye. Unki bhasha Sanskritnishth Khari Boli hai, par kathin nahi lagti.',
        'Prakriti ka maanvikaran (prakriti ko insaan ki tarah bhaav-bhara dikhana), sundar upmaayein, roopak aur chitra jaisi kalpana unki shaili ki khaas baatein hain. Shuruaati kavitayein kalpana aur saundarya ki hain, beech ki kavitayein samaaj aur gaon ki, aur baad ki kavitayein adhyatm ki. Is tarah unki shaili samay ke saath badalti rahi.'
      ) },
      { h: 'Sahitya mein sthan', html: p(
        'Pant Chhayavad ke chaar stambhon (Prasad, Nirala, Pant, Mahadevi) mein se ek hain. Prakriti-chitran mein unka koi saani nahi maana jaata, isliye unhe "prakriti ka sukumaar kavi" kaha jaata hai.',
        'Ve Jnanpith puraskar paane wale pehle Hindi kavi hain. Chhayavad se pragativaad aur phir adhyatm tak ki unki yatra Hindi kavita ke badalte daur ki kahani bhi hai. Kausani mein unka janm-ghar ab sangrahalaya hai.'
      ) },
      { h: 'Yaad rakhne laayak baatein', html: ul([
        'Bachpan ka naam Gosain Dutt tha.',
        'Janm ke kuch ghanton baad maa ka nidhan ho gaya.',
        '"Pallav" ki bhoomika Chhayavad ki pehchaan maani jaati hai.',
        '"Chidambara" par 1968 mein Jnanpith — yeh paane wale pehle Hindi kavi.',
        'Padma Bhushan 1961 mein mila.',
        '"Lokayatan" par Soviet Land Nehru puraskar.',
        '"Roopabh" patrika nikaali.',
        'Unhe "prakriti ka sukumaar kavi" kaha jaata hai.',
      ]) },
      { h: 'Exam mein kaise likhein (namoona uttar)', html: p(
        '<b>Prashn: Sumitranandan Pant ka jeevan parichay likhiye.</b>',
        '<b>Uttar:</b> Prakriti ke sukumaar kavi Sumitranandan Pant ka janm 20 May 1900 ko Uttarakhand ke Kausani mein hua tha. Janm ke kuch ghanton baad hi maa ka dehant ho gaya. Unka bachpan ka naam Gosain Dutt tha. Shiksha Almora, Kashi aur Allahabad mein hui; 1921 mein Asahyog Andolan ke samay unhone college chhod diya. Baad mein ve Aakashvani se jude aur Shri Aurobindo ke darshan ka un par gehra prabhav pada. 1961 mein unhe Padma Bhushan mila.',
        '<b>Pramukh rachnayein:</b> Veena, Granthi, Pallav, Gunjan, Yugant, Gramya, Chidambara, Lokayatan.',
        '<b>Bhasha-shaili:</b> komal, madhur, Sanskritnishth Khari Boli; maanvikaran aur chitraatmak shaili.',
        '<b>Sahitya mein sthan:</b> Chhayavad ke pramukh stambh; "Chidambara" par 1968 mein Jnanpith paane wale pehle Hindi kavi. 28 December 1977 ko unka nidhan hua.'
      ) },
    ],
    faq: [
      ['Sumitranandan Pant ka janm kab aur kahan hua?', '20 May 1900 ko Uttarakhand ke Kausani mein. Us samay Kausani Almora zile mein tha, ab Bageshwar zile mein hai.'],
      ['Pant ji ko Jnanpith puraskar kis rachna par mila?', '1968 mein "Chidambara" par. Ve yeh puraskar paane wale pehle Hindi kavi hain.'],
      ['Pant ko "prakriti ka sukumaar kavi" kyon kehte hain?', 'Kyunki unki kavitaon mein prakriti ka bahut komal aur sundar chitran hai, aur unki bhasha bhi bahut madhur hai.'],
      ['Pant ji ka bachpan ka naam kya tha?', 'Gosain Dutt. Baad mein unhone apna naam Sumitranandan rakh liya.'],
    ],
  },
};

// ---------------------------------------------------------------- Maithilisharan Gupt
const GUPT = {
  slug: 'maithili-sharan-gupt', emoji: '🇮🇳', updated: '2027-01-01',
  sources: [
    { url: 'https://newindiasamachar.pib.gov.in/WriteReadData/story/2022/Aug/S202208018017.pdf', name: 'New India Samachar (PIB), Aug 2022 — Maithilisharan Gupt' },
    { url: 'https://www.mapsofindia.com/who-is-who/literature/maithili-sharan-gupt.html', name: 'Maps of India — Who is who: Maithili Sharan Gupt' },
    WIKI('Maithilisharan_Gupt', 'Maithilisharan Gupt'),
  ],
  hi: {
    title: 'मैथिलीशरण गुप्त का जीवन परिचय — राष्ट्रकवि, साकेत | NextGrade',
    desc: 'मैथिलीशरण गुप्त का जीवन परिचय कक्षा 10 और 12 के लिए: जन्म चिरगाँव, भारत-भारती, साकेत, यशोधरा, भाषा-शैली, राष्ट्रकवि, पद्म भूषण और नमूना उत्तर।',
    h1: '🇮🇳 मैथिलीशरण गुप्त का जीवन परिचय',
    card: 'राष्ट्रकवि — भारत-भारती, साकेत और यशोधरा के रचयिता',
    lead: 'मैथिलीशरण गुप्त को "राष्ट्रकवि" कहा जाता है। उनकी कविता "भारत-भारती" ने आज़ादी की लड़ाई के दिनों में लोगों के मन में देश के गौरव और जागरण की भावना भरी। वे द्विवेदी युग के सबसे बड़े कवि माने जाते हैं और उन्होंने खड़ी बोली हिंदी को कविता की भाषा के रूप में जमाने में बड़ा काम किया। नीचे उनका जीवन परिचय बोर्ड परीक्षा के हिसाब से है।',
    sections: [
      { h: 'एक नज़र में', html: tbl([
        ['पूरा नाम', 'मैथिलीशरण गुप्त'],
        ['जन्म', '3 अगस्त 1886'],
        ['जन्म-स्थान', 'चिरगाँव, झाँसी ज़िला, उत्तर प्रदेश'],
        ['मृत्यु', '12 दिसंबर 1964'],
        ['युग', 'द्विवेदी युग'],
        ['प्रमुख रचनाएँ', 'भारत-भारती, साकेत, यशोधरा, जयद्रथ वध, पंचवटी, द्वापर, रंग में भंग'],
        ['सम्मान', '"राष्ट्रकवि" की उपाधि, पद्म भूषण (1954), राज्यसभा के मनोनीत सदस्य (1952–1964)'],
        ['भाषा', 'सरल, शुद्ध खड़ी बोली हिंदी'],
      ]) },
      { h: 'जीवन', html: p(
        'गुप्त जी का जन्म 3 अगस्त 1886 को झाँसी के पास चिरगाँव में एक वैश्य परिवार में हुआ। उनके पिता सेठ रामचरण गुप्त ख़ुद भी कविता लिखते थे और राम के भक्त थे। घर में रामायण और भक्ति का माहौल था, इसलिए राम-कथा गुप्त जी की कई रचनाओं का आधार बनी।',
        'युवावस्था में उनकी भेंट आचार्य महावीर प्रसाद द्विवेदी से हुई, जो उस समय "सरस्वती" पत्रिका के संपादक थे। द्विवेदी जी ने उन्हें खड़ी बोली में लिखने के लिए प्रेरित किया और उनकी कविताएँ "सरस्वती" में छपने लगीं। गुप्त जी उन्हें अपना गुरु मानते थे।',
        'वे महात्मा गांधी के विचारों और स्वतंत्रता आंदोलन से जुड़े रहे। आज़ादी के बाद 1952 में उन्हें राज्यसभा का सदस्य मनोनीत किया गया और वे 1964 तक सदस्य रहे। 1954 में भारत सरकार ने उन्हें पद्म भूषण से सम्मानित किया। 12 दिसंबर 1964 को उनका निधन हुआ। उनकी जयंती, 3 अगस्त, को कई जगह "कवि दिवस" के रूप में भी मनाया जाता है।'
      ) },
      { h: 'शिक्षा', html: p(
        'गुप्त जी की स्कूली पढ़ाई झाँसी में कुछ समय तक हुई, पर उसमें उनका मन नहीं लगा। इसके बाद घर पर ही उन्होंने हिंदी, संस्कृत, बांग्ला और अंग्रेज़ी का अध्ययन किया।',
        'बांग्ला के अच्छे ज्ञान के कारण उन्होंने माइकल मधुसूदन दत्त की "मेघनाद वध" जैसी बांग्ला रचनाओं का हिंदी में अनुवाद भी किया। संस्कृत के अध्ययन ने उन्हें रामायण, महाभारत और पुराणों की कथाओं से गहराई से जोड़ा।'
      ) },
      { h: 'प्रमुख रचनाएँ', html: ul([
        '<b>भारत-भारती</b> (1912): भारत के गौरवशाली अतीत, बिगड़े वर्तमान और उज्ज्वल भविष्य पर कविता; स्वतंत्रता आंदोलन में बहुत लोकप्रिय हुई।',
        '<b>साकेत</b>: राम-कथा पर महाकाव्य, जिसमें लक्ष्मण की पत्नी उर्मिला के त्याग और विरह को केंद्र में रखा गया है।',
        '<b>यशोधरा</b>: गौतम बुद्ध की पत्नी यशोधरा की पीड़ा पर काव्य — "अबला जीवन हाय तुम्हारी यही कहानी" पंक्ति इसी भाव से जुड़ी है।',
        '<b>जयद्रथ वध</b>: महाभारत के अभिमन्यु-प्रसंग पर आधारित खंडकाव्य।',
        '<b>पंचवटी</b>: वनवास के समय पंचवटी में राम, सीता और लक्ष्मण के जीवन पर।',
        '<b>द्वापर</b>, <b>सिद्धराज</b>, <b>नहुष</b>, <b>रंग में भंग</b>: अन्य प्रसिद्ध काव्य।',
        '<b>अनुवाद</b>: मेघनाद वध (बांग्ला से) आदि।',
      ]) },
      { h: 'भाषा-शैली', html: p(
        'गुप्त जी की भाषा सरल, शुद्ध और साफ़ खड़ी बोली है। उस समय तक कविता ज़्यादातर ब्रजभाषा में लिखी जाती थी; गुप्त जी ने दिखाया कि खड़ी बोली में भी सुंदर और असरदार कविता लिखी जा सकती है।',
        'उनकी शैली वर्णनात्मक (कथा कहने वाली), उपदेशात्मक और भावात्मक है। वे पुरानी कथाओं को नए नज़रिये से कहते हैं — जैसे उपेक्षित नारी पात्रों (उर्मिला, यशोधरा) के मन की बात। उनकी कविता में देशप्रेम, नैतिकता, नारी के प्रति सम्मान और भारतीय संस्कृति का गौरव बार-बार आता है। छंदों में वे हरिगीतिका जैसे पारंपरिक छंदों का सुंदर प्रयोग करते हैं।'
      ) },
      { h: 'साहित्य में स्थान', html: p(
        'मैथिलीशरण गुप्त खड़ी बोली हिंदी कविता के पहले बड़े कवियों में से हैं और द्विवेदी युग के प्रतिनिधि कवि माने जाते हैं। "भारत-भारती" ने उन्हें पूरे देश में लोकप्रिय बनाया।',
        'माना जाता है कि महात्मा गांधी ने उन्हें "राष्ट्रकवि" कहा था, और यह उपाधि आज भी उनके नाम के साथ जुड़ी है। सरकारी प्रकाशन "न्यू इंडिया समाचार" (PIB) के अनुसार "साकेत" के लिए उन्हें हिंदी साहित्य सम्मेलन का सबसे प्रतिष्ठित सम्मान मिला था।'
      ) },
      { h: '"साकेत" — संक्षेप में', html: p(
        '"साकेत" अयोध्या का ही दूसरा नाम है। इस महाकाव्य में राम-कथा है, पर कवि का ध्यान उर्मिला पर है — लक्ष्मण की पत्नी, जो 14 साल तक पति से दूर अयोध्या में रहती है। रामायण की कथा में उर्मिला का ज़िक्र बहुत कम आता है; गुप्त जी ने उसके त्याग, धैर्य और विरह को पूरा स्थान दिया।',
        'इस तरह "साकेत" पुरानी कथा को नई संवेदना से देखने का उदाहरण है। इसका नवम सर्ग, जिसमें उर्मिला का विरह है, बहुत प्रसिद्ध है।'
      ) },
      { h: 'याद रखने लायक़ बातें', html: ul([
        'गुप्त जी द्विवेदी युग के कवि हैं; गुरु — आचार्य महावीर प्रसाद द्विवेदी।',
        'उनकी कविताएँ "सरस्वती" पत्रिका में छपती थीं।',
        '"भारत-भारती" 1912 में आई और उन्हें देशभर में प्रसिद्ध कर दिया।',
        '"साकेत" में उर्मिला और "यशोधरा" में बुद्ध की पत्नी यशोधरा केंद्र में हैं।',
        'पद्म भूषण 1954; राज्यसभा के मनोनीत सदस्य 1952–1964।',
        'उन्हें "राष्ट्रकवि" और "दद्दा" भी कहा जाता था।',
        'जन्मदिन 3 अगस्त को कई जगह "कवि दिवस" मनाया जाता है।',
      ]) },
      { h: 'परीक्षा में कैसे लिखें (नमूना उत्तर)', html: p(
        '<b>प्रश्न: मैथिलीशरण गुप्त का जीवन परिचय लिखिए।</b>',
        '<b>उत्तर:</b> राष्ट्रकवि मैथिलीशरण गुप्त का जन्म 3 अगस्त 1886 को झाँसी ज़िले के चिरगाँव में हुआ था। उनके पिता सेठ रामचरण गुप्त राम-भक्त और कवि थे। स्कूली शिक्षा थोड़े समय चली, फिर घर पर ही हिंदी, संस्कृत, बांग्ला और अंग्रेज़ी पढ़ी। आचार्य महावीर प्रसाद द्विवेदी की प्रेरणा से वे खड़ी बोली में कविता लिखने लगे। वे स्वतंत्रता आंदोलन से जुड़े रहे और 1952 से 1964 तक राज्यसभा के मनोनीत सदस्य रहे।',
        '<b>प्रमुख रचनाएँ:</b> भारत-भारती, साकेत, यशोधरा, जयद्रथ वध, पंचवटी, द्वापर।',
        '<b>भाषा-शैली:</b> सरल, शुद्ध और प्रवाहपूर्ण खड़ी बोली; वर्णनात्मक, उपदेशात्मक और भावात्मक शैली।',
        '<b>साहित्य में स्थान:</b> द्विवेदी युग के प्रतिनिधि कवि और "राष्ट्रकवि"; 1954 में पद्म भूषण मिला। 12 दिसंबर 1964 को उनका निधन हुआ।'
      ) },
    ],
    faq: [
      ['मैथिलीशरण गुप्त का जन्म कब और कहाँ हुआ?', '3 अगस्त 1886 को उत्तर प्रदेश के झाँसी ज़िले के चिरगाँव में।'],
      ['मैथिलीशरण गुप्त को राष्ट्रकवि क्यों कहते हैं?', 'उनकी कविताओं, ख़ासकर "भारत-भारती", ने देशप्रेम और जागरण की भावना फैलाई। माना जाता है कि महात्मा गांधी ने उन्हें "राष्ट्रकवि" कहा था।'],
      ['"साकेत" किसकी रचना है और इसमें किसे केंद्र में रखा गया है?', '"साकेत" मैथिलीशरण गुप्त का महाकाव्य है; इसमें लक्ष्मण की पत्नी उर्मिला के त्याग और विरह को केंद्र में रखा गया है।'],
      ['मैथिलीशरण गुप्त को पद्म भूषण कब मिला?', '1954 में।'],
    ],
  },
  en: {
    title: 'Maithilisharan Gupt Biography — Rashtrakavi, Saket | NextGrade',
    desc: 'Maithilisharan Gupt’s life for Class 10 and 12 Hindi: born in Chirgaon, Bharat Bharati, Saket, Yashodhara, style, Rashtrakavi, Padma Bhushan, model answer.',
    h1: '🇮🇳 Maithilisharan Gupt — Life and Works',
    card: 'The national poet — author of Bharat Bharati, Saket and Yashodhara',
    lead: 'Maithilisharan Gupt is called “Rashtrakavi”, the national poet. His poem “Bharat Bharati” filled people with pride in the country and a spirit of awakening during the freedom struggle. He is regarded as the greatest poet of the Dwivedi period, and he did much to establish Khari Boli Hindi as a language of poetry. Below is his life sketch for board exams.',
    sections: [
      { h: 'At a glance', html: tbl([
        ['Full name', 'Maithilisharan Gupt'],
        ['Born', '3 August 1886'],
        ['Birthplace', 'Chirgaon, Jhansi district, Uttar Pradesh'],
        ['Died', '12 December 1964'],
        ['Period', 'Dwivedi period'],
        ['Major works', 'Bharat Bharati, Saket, Yashodhara, Jayadrath Vadh, Panchvati, Dwapar, Rang mein Bhang'],
        ['Honours', 'Title “Rashtrakavi”, Padma Bhushan (1954), nominated member of the Rajya Sabha (1952–1964)'],
        ['Language', 'Simple, pure Khari Boli Hindi'],
      ]) },
      { h: 'Life', html: p(
        'Gupt was born on 3 August 1886 at Chirgaon near Jhansi, into a Vaishya family. His father, Seth Ramcharan Gupt, also wrote poetry and was a devotee of Ram. The home was full of the Ramayana and devotion, so the story of Ram became the base of many of Gupt’s works.',
        'As a young man he met Acharya Mahavir Prasad Dwivedi, then editor of the magazine “Saraswati”. Dwivedi encouraged him to write in Khari Boli, and his poems began to appear in “Saraswati”. Gupt regarded him as his guru.',
        'He was linked with Mahatma Gandhi’s ideas and the freedom movement. After independence, in 1952, he was nominated to the Rajya Sabha and remained a member till 1964. In 1954 the Government of India honoured him with the Padma Bhushan. He died on 12 December 1964. His birthday, 3 August, is also observed in many places as “Kavi Diwas” (Poets’ Day).'
      ) },
      { h: 'Education', html: p(
        'Gupt went to school in Jhansi for a while, but did not take to it. After that he studied Hindi, Sanskrit, Bangla and English at home.',
        'His good Bangla let him translate works such as Michael Madhusudan Dutt’s “Meghnad Vadh” into Hindi. His study of Sanskrit connected him deeply with the stories of the Ramayana, the Mahabharata and the Puranas.'
      ) },
      { h: 'Major works', html: ul([
        '<b>Bharat Bharati</b> (1912): a poem on India’s glorious past, its troubled present and a bright future; it became hugely popular in the freedom movement.',
        '<b>Saket</b>: an epic on the Ram story that puts at its centre the sacrifice and longing of Urmila, Lakshman’s wife.',
        '<b>Yashodhara</b>: a work on the pain of Yashodhara, wife of Gautam Buddha — the line “Abla jeevan haay tumhari yahi kahani” is tied to this feeling.',
        '<b>Jayadrath Vadh</b>: a short epic on the Abhimanyu episode of the Mahabharata.',
        '<b>Panchvati</b>: on the life of Ram, Sita and Lakshman at Panchvati during exile.',
        '<b>Dwapar</b>, <b>Siddhraj</b>, <b>Nahush</b>, <b>Rang mein Bhang</b>: other well-known works.',
        '<b>Translations</b>: Meghnad Vadh (from Bangla) and others.',
      ]) },
      { h: 'Language and style', html: p(
        'Gupt’s language is simple, pure and clear Khari Boli. Until then poetry was mostly written in Braj Bhasha; Gupt showed that beautiful, powerful poetry could be written in Khari Boli too.',
        'His style is narrative, instructive and emotional. He retells old stories from a new angle — for example, giving voice to neglected women such as Urmila and Yashodhara. Love for the country, moral values, respect for women and pride in Indian culture appear again and again. He uses traditional metres such as Harigeetika beautifully.'
      ) },
      { h: 'Place in literature', html: p(
        'Maithilisharan Gupt is among the first great poets of Khari Boli Hindi and is seen as the representative poet of the Dwivedi period. “Bharat Bharati” made him popular across the country.',
        'It is said that Mahatma Gandhi called him “Rashtrakavi”, and the title remains with his name. According to the government publication “New India Samachar” (PIB), he received the Hindi Sahitya Sammelan’s most recognised award for “Saket”.'
      ) },
      { h: '“Saket” in brief', html: p(
        '“Saket” is another name for Ayodhya. The epic tells the Ram story, but the poet’s focus is Urmila — Lakshman’s wife, who stays in Ayodhya, away from her husband, for 14 years. The Ramayana barely mentions Urmila; Gupt gave her sacrifice, patience and longing their full place.',
        'So “Saket” is an example of seeing an old story with new feeling. Its ninth canto, on Urmila’s separation, is especially famous.'
      ) },
      { h: 'Points to remember', html: ul([
        'A poet of the Dwivedi period; his guru was Acharya Mahavir Prasad Dwivedi.',
        'His poems appeared in the magazine “Saraswati”.',
        '“Bharat Bharati” came out in 1912 and made him famous nationwide.',
        '“Saket” centres on Urmila; “Yashodhara” on Buddha’s wife Yashodhara.',
        'Padma Bhushan 1954; nominated Rajya Sabha member 1952–1964.',
        'He was also called “Rashtrakavi” and “Dadda”.',
        'His birthday, 3 August, is observed in many places as “Kavi Diwas”.',
      ]) },
      { h: 'How to write it in the exam (model answer)', html: p(
        '<b>Question: Write the life sketch of Maithilisharan Gupt.</b>',
        '<b>Answer:</b> Rashtrakavi Maithilisharan Gupt was born on 3 August 1886 at Chirgaon in Jhansi district. His father, Seth Ramcharan Gupt, was a devotee of Ram and a poet. His schooling was brief; he then studied Hindi, Sanskrit, Bangla and English at home. Inspired by Acharya Mahavir Prasad Dwivedi, he began writing in Khari Boli. He was part of the freedom movement and a nominated member of the Rajya Sabha from 1952 to 1964.',
        '<b>Major works:</b> Bharat Bharati, Saket, Yashodhara, Jayadrath Vadh, Panchvati, Dwapar.',
        '<b>Language and style:</b> simple, pure Khari Boli; narrative, instructive and emotional style.',
        '<b>Place in literature:</b> the representative poet of the Dwivedi period and “Rashtrakavi”; Padma Bhushan in 1954. He died on 12 December 1964.'
      ) },
    ],
    faq: [
      ['When and where was Maithilisharan Gupt born?', 'On 3 August 1886 at Chirgaon in Jhansi district, Uttar Pradesh.'],
      ['Why is Maithilisharan Gupt called Rashtrakavi?', 'His poems, especially “Bharat Bharati”, spread love for the country and a spirit of awakening. It is said that Mahatma Gandhi called him “Rashtrakavi”.'],
      ['Who wrote “Saket” and whom does it centre on?', '“Saket” is Maithilisharan Gupt’s epic; it centres on the sacrifice and longing of Urmila, Lakshman’s wife.'],
      ['When did Maithilisharan Gupt receive the Padma Bhushan?', 'In 1954.'],
    ],
  },
  hinglish: {
    title: 'Maithilisharan Gupt ka Jeevan Parichay — Rashtrakavi | NextGrade',
    desc: 'Maithilisharan Gupt ka jeevan parichay Class 10 aur 12 ke liye: janm Chirgaon, Bharat-Bharati, Saket, Yashodhara, bhasha-shaili, Padma Bhushan, namoona uttar.',
    h1: '🇮🇳 Maithilisharan Gupt ka Jeevan Parichay',
    card: 'Rashtrakavi — Bharat-Bharati, Saket aur Yashodhara ke rachyita',
    lead: 'Maithilisharan Gupt ko "Rashtrakavi" kaha jaata hai. Unki kavita "Bharat-Bharati" ne azaadi ki ladai ke dinon mein logon ke mann mein desh ke gaurav aur jaagran ki bhaavna bhari. Ve Dwivedi yug ke sabse bade kavi maane jaate hain aur unhone Khari Boli Hindi ko kavita ki bhasha ke roop mein jamaane mein bada kaam kiya. Neeche unka jeevan parichay board exam ke hisaab se hai.',
    sections: [
      { h: 'Ek nazar mein', html: tbl([
        ['Poora naam', 'Maithilisharan Gupt'],
        ['Janm', '3 August 1886'],
        ['Janm-sthan', 'Chirgaon, Jhansi zila, Uttar Pradesh'],
        ['Mrityu', '12 December 1964'],
        ['Yug', 'Dwivedi yug'],
        ['Pramukh rachnayein', 'Bharat-Bharati, Saket, Yashodhara, Jayadrath Vadh, Panchvati, Dwapar, Rang mein Bhang'],
        ['Samman', '"Rashtrakavi" ki upaadhi, Padma Bhushan (1954), Rajya Sabha ke manonit sadasya (1952–1964)'],
        ['Bhasha', 'Saral, shuddh Khari Boli Hindi'],
      ]) },
      { h: 'Jeevan', html: p(
        'Gupt ji ka janm 3 August 1886 ko Jhansi ke paas Chirgaon mein ek Vaishya parivaar mein hua. Unke pita Seth Ramcharan Gupt khud bhi kavita likhte the aur Ram ke bhakt the. Ghar mein Ramayan aur bhakti ka maahaul tha, isliye Ram-katha Gupt ji ki kai rachnaon ka aadhaar bani.',
        'Yuvaavastha mein unki bhent Acharya Mahavir Prasad Dwivedi se hui, jo us samay "Saraswati" patrika ke sampadak the. Dwivedi ji ne unhe Khari Boli mein likhne ke liye prerit kiya aur unki kavitayein "Saraswati" mein chhapne lagin. Gupt ji unhe apna guru maante the.',
        'Ve Mahatma Gandhi ke vichaaron aur swatantrata andolan se jude rahe. Azaadi ke baad 1952 mein unhe Rajya Sabha ka sadasya manonit kiya gaya aur ve 1964 tak sadasya rahe. 1954 mein Bharat sarkar ne unhe Padma Bhushan se sammanit kiya. 12 December 1964 ko unka nidhan hua. Unki jayanti, 3 August, ko kai jagah "Kavi Diwas" ke roop mein bhi manaya jaata hai.'
      ) },
      { h: 'Shiksha', html: p(
        'Gupt ji ki school ki padhai Jhansi mein kuch samay tak hui, par usmein unka mann nahi laga. Iske baad ghar par hi unhone Hindi, Sanskrit, Bangla aur English ka adhyayan kiya.',
        'Bangla ke achhe gyaan ke kaaran unhone Michael Madhusudan Dutt ki "Meghnad Vadh" jaisi Bangla rachnaon ka Hindi mein anuvaad bhi kiya. Sanskrit ke adhyayan ne unhe Ramayan, Mahabharat aur Puranon ki kathaon se gehraai se joda.'
      ) },
      { h: 'Pramukh rachnayein', html: ul([
        '<b>Bharat-Bharati</b> (1912): Bharat ke gauravshaali ateet, bigde vartmaan aur ujjwal bhavishya par kavita; swatantrata andolan mein bahut lokpriya hui.',
        '<b>Saket</b>: Ram-katha par mahakavya, jismein Lakshman ki patni Urmila ke tyaag aur virah ko kendra mein rakha gaya hai.',
        '<b>Yashodhara</b>: Gautam Buddh ki patni Yashodhara ki peeda par kavya — "Abla jeevan haay tumhari yahi kahani" pankti isi bhaav se judi hai.',
        '<b>Jayadrath Vadh</b>: Mahabharat ke Abhimanyu-prasang par aadhaarit khandkavya.',
        '<b>Panchvati</b>: vanvaas ke samay Panchvati mein Ram, Sita aur Lakshman ke jeevan par.',
        '<b>Dwapar</b>, <b>Siddhraj</b>, <b>Nahush</b>, <b>Rang mein Bhang</b>: anya prasiddh kavya.',
        '<b>Anuvaad</b>: Meghnad Vadh (Bangla se) aadi.',
      ]) },
      { h: 'Bhasha-shaili', html: p(
        'Gupt ji ki bhasha saral, shuddh aur saaf Khari Boli hai. Us samay tak kavita zyaadatar Brajbhasha mein likhi jaati thi; Gupt ji ne dikhaya ki Khari Boli mein bhi sundar aur asardaar kavita likhi ja sakti hai.',
        'Unki shaili varnanaatmak (katha kehne wali), updeshaatmak aur bhaavaatmak hai. Ve purani kathaon ko naye nazariye se kehte hain — jaise upekshit naari paatron (Urmila, Yashodhara) ke mann ki baat. Unki kavita mein deshprem, naitikta, naari ke prati samman aur Bharatiya sanskriti ka gaurav baar-baar aata hai. Chhandon mein ve Harigeetika jaise paramparik chhandon ka sundar prayog karte hain.'
      ) },
      { h: 'Sahitya mein sthan', html: p(
        'Maithilisharan Gupt Khari Boli Hindi kavita ke pehle bade kaviyon mein se hain aur Dwivedi yug ke pratinidhi kavi maane jaate hain. "Bharat-Bharati" ne unhe poore desh mein lokpriya banaya.',
        'Maana jaata hai ki Mahatma Gandhi ne unhe "Rashtrakavi" kaha tha, aur yeh upaadhi aaj bhi unke naam ke saath judi hai. Sarkari prakashan "New India Samachar" (PIB) ke anusaar "Saket" ke liye unhe Hindi Sahitya Sammelan ka sabse pratishthit samman mila tha.'
      ) },
      { h: '"Saket" — sankshep mein', html: p(
        '"Saket" Ayodhya ka hi doosra naam hai. Is mahakavya mein Ram-katha hai, par kavi ka dhyaan Urmila par hai — Lakshman ki patni, jo 14 saal tak pati se door Ayodhya mein rehti hai. Ramayan ki katha mein Urmila ka zikr bahut kam aata hai; Gupt ji ne uske tyaag, dhairya aur virah ko poora sthaan diya.',
        'Is tarah "Saket" purani katha ko nayi samvedna se dekhne ka udaharan hai. Iska navam sarg, jismein Urmila ka virah hai, bahut prasiddh hai.'
      ) },
      { h: 'Yaad rakhne laayak baatein', html: ul([
        'Gupt ji Dwivedi yug ke kavi hain; guru — Acharya Mahavir Prasad Dwivedi.',
        'Unki kavitayein "Saraswati" patrika mein chhapti thin.',
        '"Bharat-Bharati" 1912 mein aayi aur unhe deshbhar mein prasiddh kar diya.',
        '"Saket" mein Urmila aur "Yashodhara" mein Buddh ki patni Yashodhara kendra mein hain.',
        'Padma Bhushan 1954; Rajya Sabha ke manonit sadasya 1952–1964.',
        'Unhe "Rashtrakavi" aur "Dadda" bhi kaha jaata tha.',
        'Janmdin 3 August ko kai jagah "Kavi Diwas" manaya jaata hai.',
      ]) },
      { h: 'Exam mein kaise likhein (namoona uttar)', html: p(
        '<b>Prashn: Maithilisharan Gupt ka jeevan parichay likhiye.</b>',
        '<b>Uttar:</b> Rashtrakavi Maithilisharan Gupt ka janm 3 August 1886 ko Jhansi zile ke Chirgaon mein hua tha. Unke pita Seth Ramcharan Gupt Ram-bhakt aur kavi the. School ki shiksha thode samay chali, phir ghar par hi Hindi, Sanskrit, Bangla aur English padhi. Acharya Mahavir Prasad Dwivedi ki prerna se ve Khari Boli mein likhne lage. Ve swatantrata andolan se jude rahe aur 1952 se 1964 tak Rajya Sabha ke manonit sadasya rahe.',
        '<b>Pramukh rachnayein:</b> Bharat-Bharati, Saket, Yashodhara, Jayadrath Vadh, Panchvati, Dwapar.',
        '<b>Bhasha-shaili:</b> saral, shuddh Khari Boli; varnanaatmak, updeshaatmak aur bhaavaatmak shaili.',
        '<b>Sahitya mein sthan:</b> Dwivedi yug ke pratinidhi kavi aur "Rashtrakavi"; 1954 mein Padma Bhushan mila. 12 December 1964 ko unka nidhan hua.'
      ) },
    ],
    faq: [
      ['Maithilisharan Gupt ka janm kab aur kahan hua?', '3 August 1886 ko Uttar Pradesh ke Jhansi zile ke Chirgaon mein.'],
      ['Maithilisharan Gupt ko Rashtrakavi kyon kehte hain?', 'Unki kavitaon, khaaskar "Bharat-Bharati", ne deshprem aur jaagran ki bhaavna failayi. Maana jaata hai ki Mahatma Gandhi ne unhe "Rashtrakavi" kaha tha.'],
      ['"Saket" kiski rachna hai aur ismein kise kendra mein rakha gaya hai?', '"Saket" Maithilisharan Gupt ka mahakavya hai; ismein Lakshman ki patni Urmila ke tyaag aur virah ko kendra mein rakha gaya hai.'],
      ['Maithilisharan Gupt ko Padma Bhushan kab mila?', '1954 mein.'],
    ],
  },
};

// ---------------------------------------------------------------- Harivansh Rai Bachchan
const BACHCHAN = {
  slug: 'harivansh-rai-bachchan', emoji: '📖', updated: '2027-01-01',
  sources: [
    { url: 'https://theprint.in/theprint-profile/harivansh-rai-bachchan-a-critic-of-religiosity-class-system-and-clingy-lovers/326455', name: 'ThePrint — Harivansh Rai Bachchan profile' },
    { url: 'https://encyclopedia.com/arts/educational-magazines/bachchan-harivansh-rai-1907-2003', name: 'Encyclopedia.com — Bachchan, Harivansh Rai 1907–2003' },
    WIKI('Harivansh_Rai_Bachchan', 'Harivansh Rai Bachchan'),
    WIKI('Saraswati_Samman', 'Saraswati Samman (list of winners)'),
    WIKI('List_of_Sahitya_Akademi_Award_winners_for_Hindi', 'Sahitya Akademi Award winners for Hindi'),
  ],
  hi: {
    title: 'हरिवंश राय बच्चन का जीवन परिचय — मधुशाला, रचनाएँ, सम्मान | NextGrade',
    desc: 'हरिवंश राय बच्चन का जीवन परिचय कक्षा 10 और 12 के लिए: जन्म, शिक्षा, मधुशाला, हालावाद, भाषा-शैली, साहित्य अकादमी, सरस्वती सम्मान और नमूना उत्तर।',
    h1: '📖 हरिवंश राय बच्चन का जीवन परिचय',
    card: 'हालावाद के कवि, "मधुशाला" के रचयिता, पहला सरस्वती सम्मान',
    lead: 'हरिवंश राय बच्चन हिंदी के सबसे लोकप्रिय कवियों में से हैं। 1935 में छपी उनकी "मधुशाला" इतनी पसंद की गई कि कवि-सम्मेलनों में लोग उसे बार-बार सुनना चाहते थे। उनकी कविता सीधी-सादी भाषा में मन की बात कहती है, इसलिए आम पाठक तक आसानी से पहुँचती है। वे उत्तर-छायावाद के दौर के कवि हैं और "हालावाद" के प्रवर्तक माने जाते हैं। नीचे उनका जीवन परिचय बोर्ड परीक्षा के हिसाब से है।',
    sections: [
      { h: 'एक नज़र में', html: tbl([
        ['पूरा नाम', 'हरिवंश राय श्रीवास्तव "बच्चन"'],
        ['जन्म', '27 नवंबर 1907'],
        ['जन्म-स्थान', 'इलाहाबाद (प्रयागराज) — कुछ स्रोत प्रतापगढ़ ज़िले का बाबूपट्टी गाँव बताते हैं'],
        ['मृत्यु', '18 जनवरी 2003, मुंबई'],
        ['युग', 'उत्तर-छायावाद; हालावाद के प्रवर्तक'],
        ['प्रमुख रचनाएँ', 'मधुशाला, मधुबाला, मधुकलश, निशा निमंत्रण, एकांत संगीत, अग्निपथ, दो चट्टानें; आत्मकथा के चार खंड'],
        ['सम्मान', 'साहित्य अकादमी पुरस्कार (1968, "दो चट्टानें"), पद्म भूषण (1976), पहला सरस्वती सम्मान (1991, आत्मकथा)'],
        ['भाषा', 'सरल, बोलचाल की खड़ी बोली; उर्दू-फ़ारसी के शब्द भी'],
      ]) + box('जन्म-स्थान पर ध्यान दें: ज़्यादातर स्रोत इलाहाबाद लिखते हैं, पर कुछ प्रतापगढ़ के बाबूपट्टी गाँव को जन्म-स्थान बताते हैं, जो उनका पैतृक गाँव था। परीक्षा में अपनी पाठ्यपुस्तक वाला स्थान लिखें।') },
      { h: 'जीवन', html: p(
        'बच्चन जी का जन्म एक कायस्थ परिवार में हुआ। घर में उन्हें प्यार से "बच्चन" (बच्चा) कहा जाता था, और यही आगे चलकर उनका उपनाम बन गया। उनके पिता का नाम प्रताप नारायण श्रीवास्तव था।',
        'उनका पहला विवाह श्यामा से हुआ, पर 1936 में बीमारी से उनका निधन हो गया। इस दुख की छाया "निशा निमंत्रण" और "एकांत संगीत" की कविताओं में दिखती है। 1941 में उनका विवाह तेजी सूरी से हुआ। उनके बड़े बेटे अमिताभ बच्चन हिंदी फ़िल्मों के प्रसिद्ध अभिनेता हैं।',
        'उन्होंने इलाहाबाद विश्वविद्यालय में कई वर्षों तक अंग्रेज़ी पढ़ाई। बाद में वे भारत सरकार के विदेश मंत्रालय में हिंदी विशेषज्ञ (हिंदी अधिकारी) के रूप में दिल्ली आ गए, जहाँ उन्होंने सरकारी कामकाज में हिंदी को बढ़ाने का काम किया। 1966 में उन्हें राज्यसभा का सदस्य मनोनीत किया गया। 18 जनवरी 2003 को मुंबई में 95 वर्ष की उम्र में उनका निधन हुआ।'
      ) },
      { h: 'शिक्षा', html: p(
        'शुरुआती पढ़ाई इलाहाबाद में हुई, जहाँ उन्होंने उर्दू भी सीखी। इलाहाबाद विश्वविद्यालय से उन्होंने अंग्रेज़ी में एम.ए. किया और काशी हिंदू विश्वविद्यालय से भी जुड़े रहे।',
        'आगे की पढ़ाई के लिए वे इंग्लैंड के कैम्ब्रिज विश्वविद्यालय गए और वहाँ अंग्रेज़ी कवि डब्ल्यू. बी. यीट्स की कविता पर शोध करके पीएच.डी. की उपाधि पाई। उस समय कैम्ब्रिज से अंग्रेज़ी साहित्य में डॉक्टरेट पाने वाले भारतीयों में उनका नाम गिना जाता है। उन्होंने शेक्सपियर के नाटकों ("मैकबेथ", "ओथेलो" आदि) का हिंदी में अनुवाद भी किया।'
      ) },
      { h: 'प्रमुख रचनाएँ', html: ul([
        '<b>मधुशाला</b> (1935): 100 से ज़्यादा रुबाइयों का संग्रह; "मधुशाला" जीवन का प्रतीक है, "हाला" (मदिरा) जीवन का आनंद और "साक़ी" ईश्वर या प्रिय।',
        '<b>मधुबाला</b> और <b>मधुकलश</b>: इसी भाव की अगली कड़ियाँ; इन तीनों को मिलाकर "हालावाद" की पहचान बनी।',
        '<b>निशा निमंत्रण</b> और <b>एकांत संगीत</b>: पहली पत्नी के निधन के बाद के अकेलेपन और दुख के गीत।',
        '<b>अग्निपथ</b>: संघर्ष का संदेश देती प्रसिद्ध कविता — "तू न थकेगा कभी, तू न थमेगा कभी, तू न मुड़ेगा कभी"।',
        '<b>दो चट्टानें</b>: इस पर 1968 में साहित्य अकादमी पुरस्कार मिला।',
        '<b>आत्मकथा</b> (चार खंड): क्या भूलूँ क्या याद करूँ, नीड़ का निर्माण फिर, बसेरे से दूर, दशद्वार से सोपान तक — इस पर 1991 का पहला सरस्वती सम्मान मिला।',
        '<b>अनुवाद</b>: शेक्सपियर के "मैकबेथ" और "ओथेलो" आदि का हिंदी अनुवाद।',
      ]) },
      { h: 'भाषा-शैली', html: p(
        'बच्चन की भाषा बहुत सरल, साफ़ और बोलचाल की खड़ी बोली है। उसमें हिंदी के साथ उर्दू-फ़ारसी के शब्द (जैसे साक़ी, प्याला, हाला) सहज रूप से आते हैं। छायावाद की कठिन, सूक्ष्म भाषा के बाद उनकी सीधी भाषा ने कविता को आम पाठक के क़रीब ला दिया।',
        'उनकी शैली गीतात्मक और आत्म-अनुभव पर आधारित है — वे अपने सुख-दुख को सच्चाई से कहते हैं, इसलिए पाठक को वह अपनी बात लगती है। "मधुशाला" में उन्होंने रुबाई (चार पंक्तियों का छंद) का सुंदर प्रयोग किया, जो फ़ारसी कवि उमर ख़य्याम की परंपरा से प्रेरित है; बच्चन जी ने उमर ख़य्याम की रुबाइयों का हिंदी अनुवाद भी किया था। उनकी आत्मकथा का गद्य भी सहज, रोचक और ईमानदार माना जाता है।'
      ) },
      { h: 'साहित्य में स्थान', html: p(
        'बच्चन जी को हालावाद का प्रवर्तक माना जाता है। "मधुशाला" हिंदी की सबसे ज़्यादा पढ़ी और सुनाई जाने वाली कविताओं में है। उन्होंने कवि-सम्मेलनों के मंच से कविता को लोगों तक पहुँचाया।',
        'उनकी चार खंडों वाली आत्मकथा हिंदी की सबसे अच्छी आत्मकथाओं में गिनी जाती है; इसी पर उन्हें के. के. बिड़ला फ़ाउंडेशन का पहला सरस्वती सम्मान (1991) मिला। वे साहित्य अकादमी पुरस्कार (1968) और पद्म भूषण (1976) से भी सम्मानित हुए।'
      ) },
      { h: '"मधुशाला" — संक्षेप में', html: p(
        '"मधुशाला" पढ़कर कई लोग सोचते हैं कि यह शराब की तारीफ़ की कविता है, पर ऐसा नहीं है। इसमें "मधुशाला", "हाला", "प्याला" और "साक़ी" प्रतीक हैं। मधुशाला को जीवन या संसार, हाला को जीवन का रस और आनंद, प्याले को शरीर या अवसर, और साक़ी को ईश्वर या प्रिय के रूप में पढ़ा जाता है।',
        'कविता का संदेश है कि जीवन छोटा है, इसलिए हर पल को पूरे मन से जीना चाहिए। इसमें धर्म और जाति के भेद पर भी चोट है — "बैर कराते मंदिर मस्जिद, मेल कराती मधुशाला" जैसी पंक्तियाँ इसी भाव की हैं। यह कविता मंचों पर इतनी लोकप्रिय हुई कि बाद में इसके गाए हुए रूप भी आए।'
      ) },
      { h: 'याद रखने लायक़ बातें', html: ul([
        '"बच्चन" उनका घर का प्यार का नाम था, जो उपनाम बन गया।',
        '"मधुशाला" 1935 में छपी; इसकी पंक्तियाँ रुबाई छंद में हैं।',
        'हालावाद की तीन रचनाएँ: मधुशाला, मधुबाला, मधुकलश।',
        'कैम्ब्रिज से डब्ल्यू. बी. यीट्स पर पीएच.डी.।',
        'इलाहाबाद विश्वविद्यालय में अंग्रेज़ी के अध्यापक; बाद में विदेश मंत्रालय में हिंदी अधिकारी।',
        'साहित्य अकादमी 1968 ("दो चट्टानें"), पद्म भूषण 1976, पहला सरस्वती सम्मान 1991 (आत्मकथा)।',
        'राज्यसभा में मनोनीत सदस्य (1966 से)।',
      ]) },
      { h: 'परीक्षा में कैसे लिखें (नमूना उत्तर)', html: p(
        '<b>प्रश्न: हरिवंश राय बच्चन का जीवन परिचय लिखिए।</b>',
        '<b>उत्तर:</b> हालावाद के प्रवर्तक हरिवंश राय बच्चन का जन्म 27 नवंबर 1907 को इलाहाबाद में हुआ था (कुछ स्रोत प्रतापगढ़ का बाबूपट्टी गाँव बताते हैं)। इलाहाबाद विश्वविद्यालय से अंग्रेज़ी में एम.ए. करने के बाद उन्होंने कैम्ब्रिज विश्वविद्यालय से यीट्स पर पीएच.डी. की। वे इलाहाबाद विश्वविद्यालय में अंग्रेज़ी के अध्यापक और बाद में विदेश मंत्रालय में हिंदी अधिकारी रहे।',
        '<b>प्रमुख रचनाएँ:</b> मधुशाला, मधुबाला, मधुकलश, निशा निमंत्रण, अग्निपथ, दो चट्टानें; आत्मकथा "क्या भूलूँ क्या याद करूँ"।',
        '<b>भाषा-शैली:</b> सरल, बोलचाल की खड़ी बोली; गीतात्मक और आत्म-अनुभव वाली शैली।',
        '<b>साहित्य में स्थान:</b> हिंदी के अत्यंत लोकप्रिय कवि; साहित्य अकादमी (1968), पद्म भूषण (1976) और पहला सरस्वती सम्मान (1991) मिला। 18 जनवरी 2003 को उनका निधन हुआ।'
      ) },
    ],
    faq: [
      ['हरिवंश राय बच्चन का जन्म कब और कहाँ हुआ?', '27 नवंबर 1907 को। ज़्यादातर स्रोत जन्म-स्थान इलाहाबाद बताते हैं; कुछ प्रतापगढ़ ज़िले के बाबूपट्टी गाँव का नाम लेते हैं।'],
      ['"मधुशाला" कब प्रकाशित हुई?', '1935 में। यह रुबाइयों का संग्रह है और बच्चन की सबसे प्रसिद्ध रचना है।'],
      ['बच्चन जी को सरस्वती सम्मान किस रचना पर मिला?', 'अपनी चार खंडों वाली आत्मकथा पर, 1991 में। यह पहला सरस्वती सम्मान था।'],
      ['हालावाद क्या है?', 'हिंदी कविता की वह धारा जिसमें "हाला", "प्याला", "मधुशाला" जैसे प्रतीकों से जीवन के आनंद और दर्शन की बात कही गई। बच्चन जी इसके प्रवर्तक माने जाते हैं।'],
    ],
  },
  en: {
    title: 'Harivansh Rai Bachchan Biography — Madhushala, Works | NextGrade',
    desc: 'Harivansh Rai Bachchan’s life for Class 10 and 12 Hindi: birth, education, Madhushala, Halavad, style, Sahitya Akademi, Saraswati Samman, model answer.',
    h1: '📖 Harivansh Rai Bachchan — Life and Works',
    card: 'Poet of Halavad, author of “Madhushala”, first Saraswati Samman',
    lead: 'Harivansh Rai Bachchan is one of the most popular Hindi poets. His “Madhushala”, published in 1935, was so loved that audiences at poetry gatherings asked to hear it again and again. His poetry speaks from the heart in plain language, so it reaches ordinary readers easily. He belongs to the post-Chhayavad period and is regarded as the founder of “Halavad”. Below is his life sketch for board exams.',
    sections: [
      { h: 'At a glance', html: tbl([
        ['Full name', 'Harivansh Rai Srivastava “Bachchan”'],
        ['Born', '27 November 1907'],
        ['Birthplace', 'Allahabad (Prayagraj) — some sources say Babupatti village, Pratapgarh district'],
        ['Died', '18 January 2003, Mumbai'],
        ['Period', 'Post-Chhayavad; founder of Halavad'],
        ['Major works', 'Madhushala, Madhubala, Madhukalash, Nisha Nimantran, Ekant Sangeet, Agnipath, Do Chattanen; a four-volume autobiography'],
        ['Honours', 'Sahitya Akademi Award (1968, “Do Chattanen”), Padma Bhushan (1976), first Saraswati Samman (1991, autobiography)'],
        ['Language', 'Simple, spoken Khari Boli, with Urdu-Persian words'],
      ]) + box('About the birthplace: most sources say Allahabad, but some name Babupatti village in Pratapgarh, his ancestral village. In the exam, write the place your textbook gives.') },
      { h: 'Life', html: p(
        'Bachchan was born into a Kayastha family. At home he was lovingly called “Bachchan” (child), and this became his pen name. His father was Pratap Narayan Srivastava.',
        'His first wife, Shyama, died of illness in 1936. The shadow of that grief falls on the poems of “Nisha Nimantran” and “Ekant Sangeet”. In 1941 he married Teji Suri. Their elder son, Amitabh Bachchan, is a famous Hindi film actor.',
        'For many years he taught English at Allahabad University. Later he moved to Delhi as a Hindi specialist (Hindi officer) in the Ministry of External Affairs, where he worked to promote Hindi in government work. In 1966 he was nominated to the Rajya Sabha. He died in Mumbai on 18 January 2003, aged 95.'
      ) },
      { h: 'Education', html: p(
        'His early schooling was in Allahabad, where he also learned Urdu. He did an MA in English at Allahabad University and was also associated with Banaras Hindu University.',
        'He then went to the University of Cambridge in England and earned a PhD with research on the poetry of the English poet W. B. Yeats. He is counted among the Indians of his time to earn a Cambridge doctorate in English literature. He also translated Shakespeare’s plays (“Macbeth”, “Othello” and others) into Hindi.'
      ) },
      { h: 'Major works', html: ul([
        '<b>Madhushala</b> (1935): a collection of over 100 rubaiyat (quatrains); the “tavern” stands for life, “hala” (wine) for the joy of life, and the “saqi” for God or the beloved.',
        '<b>Madhubala</b> and <b>Madhukalash</b>: the next links in the same mood; together the three gave “Halavad” its identity.',
        '<b>Nisha Nimantran</b> and <b>Ekant Sangeet</b>: songs of loneliness and grief after his first wife’s death.',
        '<b>Agnipath</b>: a famous poem of struggle — “Tu na thakega kabhi, tu na thamega kabhi, tu na mudega kabhi”.',
        '<b>Do Chattanen</b>: won the Sahitya Akademi Award in 1968.',
        '<b>Autobiography</b> (four volumes): Kya Bhooloon Kya Yaad Karoon, Needa ka Nirman Phir, Basere se Door, Dashdwar se Sopan Tak — it won the first Saraswati Samman in 1991.',
        '<b>Translations</b>: Shakespeare’s “Macbeth”, “Othello” and others into Hindi.',
      ]) },
      { h: 'Language and style', html: p(
        'Bachchan’s language is very simple, clear, spoken Khari Boli. Urdu-Persian words (such as saqi, pyala, hala) sit naturally beside Hindi ones. After the difficult, subtle language of Chhayavad, his direct speech brought poetry close to the ordinary reader.',
        'His style is lyrical and based on his own experience — he tells his joys and sorrows honestly, so readers feel it is their own story. In “Madhushala” he uses the rubai (a four-line verse form) beautifully, inspired by the tradition of the Persian poet Omar Khayyam; Bachchan also translated Khayyam’s rubaiyat into Hindi. The prose of his autobiography is seen as natural, engaging and honest.'
      ) },
      { h: 'Place in literature', html: p(
        'Bachchan is regarded as the founder of Halavad. “Madhushala” is among the most read and recited poems in Hindi. He carried poetry to the people from the stage of the kavi-sammelan.',
        'His four-volume autobiography is counted among the best in Hindi; it won him the first Saraswati Samman of the K. K. Birla Foundation (1991). He also received the Sahitya Akademi Award (1968) and the Padma Bhushan (1976).'
      ) },
      { h: '“Madhushala” in brief', html: p(
        'Many people think “Madhushala” praises alcohol, but it does not. Its “tavern”, “wine”, “cup” and “saqi” are symbols. The tavern is read as life or the world, the wine as the sweetness and joy of life, the cup as the body or an opportunity, and the saqi as God or the beloved.',
        'The message is that life is short, so every moment should be lived fully. It also strikes at divisions of religion and caste — lines like “Bair karate mandir masjid, mel karati madhushala” (temple and mosque divide, the tavern unites) carry this feeling. It became so popular on stage that sung versions were later released.'
      ) },
      { h: 'Points to remember', html: ul([
        '“Bachchan” was his pet name at home, which became his pen name.',
        '“Madhushala” was published in 1935; its verses are rubaiyat.',
        'The three works of Halavad: Madhushala, Madhubala, Madhukalash.',
        'PhD from Cambridge on W. B. Yeats.',
        'Taught English at Allahabad University; later Hindi officer in the Ministry of External Affairs.',
        'Sahitya Akademi 1968 (“Do Chattanen”), Padma Bhushan 1976, first Saraswati Samman 1991 (autobiography).',
        'Nominated member of the Rajya Sabha (from 1966).',
      ]) },
      { h: 'How to write it in the exam (model answer)', html: p(
        '<b>Question: Write the life sketch of Harivansh Rai Bachchan.</b>',
        '<b>Answer:</b> Harivansh Rai Bachchan, the founder of Halavad, was born on 27 November 1907 in Allahabad (some sources say Babupatti village in Pratapgarh). After an MA in English from Allahabad University, he earned a PhD on Yeats from the University of Cambridge. He taught English at Allahabad University and later served as a Hindi officer in the Ministry of External Affairs.',
        '<b>Major works:</b> Madhushala, Madhubala, Madhukalash, Nisha Nimantran, Agnipath, Do Chattanen; the autobiography “Kya Bhooloon Kya Yaad Karoon”.',
        '<b>Language and style:</b> simple, spoken Khari Boli; a lyrical style rooted in personal experience.',
        '<b>Place in literature:</b> one of the most popular Hindi poets; he received the Sahitya Akademi Award (1968), Padma Bhushan (1976) and the first Saraswati Samman (1991). He died on 18 January 2003.'
      ) },
    ],
    faq: [
      ['When and where was Harivansh Rai Bachchan born?', 'On 27 November 1907. Most sources give Allahabad as the birthplace; some name Babupatti village in Pratapgarh district.'],
      ['When was “Madhushala” published?', 'In 1935. It is a collection of rubaiyat and Bachchan’s most famous work.'],
      ['For which work did Bachchan receive the Saraswati Samman?', 'For his four-volume autobiography, in 1991. It was the first Saraswati Samman ever given.'],
      ['What is Halavad?', 'A stream of Hindi poetry that speaks of life’s joy and philosophy through symbols like “hala”, “pyala” and “madhushala”. Bachchan is regarded as its founder.'],
    ],
  },
  hinglish: {
    title: 'Harivansh Rai Bachchan ka Jeevan Parichay — Madhushala | NextGrade',
    desc: 'Harivansh Rai Bachchan ka jeevan parichay Class 10 aur 12 ke liye: janm, shiksha, Madhushala, Halavad, bhasha-shaili, Saraswati Samman aur namoona uttar.',
    h1: '📖 Harivansh Rai Bachchan ka Jeevan Parichay',
    card: 'Halavad ke kavi, "Madhushala" ke rachyita, pehla Saraswati Samman',
    lead: 'Harivansh Rai Bachchan Hindi ke sabse lokpriya kaviyon mein se hain. 1935 mein chhapi unki "Madhushala" itni pasand ki gayi ki kavi-sammelanon mein log use baar-baar sunna chahte the. Unki kavita seedhi-saadi bhasha mein mann ki baat kehti hai, isliye aam paathak tak aasaani se pahunchti hai. Ve uttar-Chhayavad ke daur ke kavi hain aur "Halavad" ke pravartak maane jaate hain. Neeche unka jeevan parichay board exam ke hisaab se hai.',
    sections: [
      { h: 'Ek nazar mein', html: tbl([
        ['Poora naam', 'Harivansh Rai Srivastava "Bachchan"'],
        ['Janm', '27 November 1907'],
        ['Janm-sthan', 'Allahabad (Prayagraj) — kuch srot Pratapgarh zile ka Babupatti gaon batate hain'],
        ['Mrityu', '18 January 2003, Mumbai'],
        ['Yug', 'Uttar-Chhayavad; Halavad ke pravartak'],
        ['Pramukh rachnayein', 'Madhushala, Madhubala, Madhukalash, Nisha Nimantran, Ekant Sangeet, Agnipath, Do Chattanen; aatmakatha ke chaar khand'],
        ['Samman', 'Sahitya Akademi puraskar (1968, "Do Chattanen"), Padma Bhushan (1976), pehla Saraswati Samman (1991, aatmakatha)'],
        ['Bhasha', 'Saral, bolchaal ki Khari Boli; Urdu-Farsi ke shabd bhi'],
      ]) + box('Janm-sthan par dhyaan dein: zyaadatar srot Allahabad likhte hain, par kuch Pratapgarh ke Babupatti gaon ko janm-sthan batate hain, jo unka paitrik gaon tha. Exam mein apni textbook wala sthan likhein.') },
      { h: 'Jeevan', html: p(
        'Bachchan ji ka janm ek Kayastha parivaar mein hua. Ghar mein unhe pyaar se "Bachchan" (bachcha) kaha jaata tha, aur yahi aage chalkar unka upnaam ban gaya. Unke pita ka naam Pratap Narayan Srivastava tha.',
        'Unka pehla vivah Shyama se hua, par 1936 mein beemari se unka nidhan ho gaya. Is dukh ki chhaya "Nisha Nimantran" aur "Ekant Sangeet" ki kavitaon mein dikhti hai. 1941 mein unka vivah Teji Suri se hua. Unke bade bete Amitabh Bachchan Hindi filmon ke prasiddh abhineta hain.',
        'Unhone Allahabad University mein kai varshon tak English padhayi. Baad mein ve Bharat sarkar ke Videsh Mantralaya mein Hindi visheshagya (Hindi adhikari) ke roop mein Delhi aa gaye, jahan unhone sarkari kaamkaaj mein Hindi ko badhane ka kaam kiya. 1966 mein unhe Rajya Sabha ka sadasya manonit kiya gaya. 18 January 2003 ko Mumbai mein 95 varsh ki umar mein unka nidhan hua.'
      ) },
      { h: 'Shiksha', html: p(
        'Shuruaati padhai Allahabad mein hui, jahan unhone Urdu bhi seekhi. Allahabad University se unhone English mein MA kiya aur Kashi Hindu Vishwavidyalaya (BHU) se bhi jude rahe.',
        'Aage ki padhai ke liye ve England ki Cambridge University gaye aur wahan English kavi W. B. Yeats ki kavita par shodh karke PhD ki upaadhi paayi. Us samay Cambridge se English sahitya mein doctorate paane wale Bharatiyon mein unka naam gina jaata hai. Unhone Shakespeare ke natakon ("Macbeth", "Othello" aadi) ka Hindi mein anuvaad bhi kiya.'
      ) },
      { h: 'Pramukh rachnayein', html: ul([
        '<b>Madhushala</b> (1935): 100 se zyaada rubaiyon ka sangrah; "madhushala" jeevan ka prateek hai, "hala" (madira) jeevan ka anand aur "saqi" ishwar ya priya.',
        '<b>Madhubala</b> aur <b>Madhukalash</b>: isi bhaav ki agli kadiyan; in teeno ko milakar "Halavad" ki pehchaan bani.',
        '<b>Nisha Nimantran</b> aur <b>Ekant Sangeet</b>: pehli patni ke nidhan ke baad ke akelepan aur dukh ke geet.',
        '<b>Agnipath</b>: sangharsh ka sandesh deti prasiddh kavita — "Tu na thakega kabhi, tu na thamega kabhi, tu na mudega kabhi".',
        '<b>Do Chattanen</b>: is par 1968 mein Sahitya Akademi puraskar mila.',
        '<b>Aatmakatha</b> (chaar khand): Kya Bhooloon Kya Yaad Karoon, Needa ka Nirman Phir, Basere se Door, Dashdwar se Sopan Tak — is par 1991 ka pehla Saraswati Samman mila.',
        '<b>Anuvaad</b>: Shakespeare ke "Macbeth" aur "Othello" aadi ka Hindi anuvaad.',
      ]) },
      { h: 'Bhasha-shaili', html: p(
        'Bachchan ki bhasha bahut saral, saaf aur bolchaal ki Khari Boli hai. Usmein Hindi ke saath Urdu-Farsi ke shabd (jaise saqi, pyala, hala) sahaj roop se aate hain. Chhayavad ki kathin, sookshm bhasha ke baad unki seedhi bhasha ne kavita ko aam paathak ke kareeb la diya.',
        'Unki shaili geetaatmak aur aatm-anubhav par aadhaarit hai — ve apne sukh-dukh ko sachchai se kehte hain, isliye paathak ko woh apni baat lagti hai. "Madhushala" mein unhone rubai (chaar panktiyon ka chhand) ka sundar prayog kiya, jo Farsi kavi Omar Khayyam ki parampara se prerit hai; Bachchan ji ne Omar Khayyam ki rubaiyon ka Hindi anuvaad bhi kiya tha. Unki aatmakatha ka gadya bhi sahaj, rochak aur imaandaar maana jaata hai.'
      ) },
      { h: 'Sahitya mein sthan', html: p(
        'Bachchan ji ko Halavad ka pravartak maana jaata hai. "Madhushala" Hindi ki sabse zyaada padhi aur sunayi jaane wali kavitaon mein hai. Unhone kavi-sammelanon ke manch se kavita ko logon tak pahunchaya.',
        'Unki chaar khandon wali aatmakatha Hindi ki sabse achhi aatmakathaon mein gini jaati hai; isi par unhe K. K. Birla Foundation ka pehla Saraswati Samman (1991) mila. Ve Sahitya Akademi puraskar (1968) aur Padma Bhushan (1976) se bhi sammanit hue.'
      ) },
      { h: '"Madhushala" — sankshep mein', html: p(
        '"Madhushala" padhkar kai log sochte hain ki yeh sharaab ki taareef ki kavita hai, par aisa nahi hai. Ismein "madhushala", "hala", "pyala" aur "saqi" prateek hain. Madhushala ko jeevan ya sansaar, hala ko jeevan ka ras aur anand, pyale ko shareer ya avsar, aur saqi ko ishwar ya priya ke roop mein padha jaata hai.',
        'Kavita ka sandesh hai ki jeevan chhota hai, isliye har pal ko poore mann se jeena chahiye. Ismein dharm aur jaati ke bhed par bhi chot hai — "Bair karate mandir masjid, mel karati madhushala" jaisi panktiyan isi bhaav ki hain. Yeh kavita manchon par itni lokpriya hui ki baad mein iske gaaye hue roop bhi aaye.'
      ) },
      { h: 'Yaad rakhne laayak baatein', html: ul([
        '"Bachchan" unka ghar ka pyaar ka naam tha, jo upnaam ban gaya.',
        '"Madhushala" 1935 mein chhapi; iski panktiyan rubai chhand mein hain.',
        'Halavad ki teen rachnayein: Madhushala, Madhubala, Madhukalash.',
        'Cambridge se W. B. Yeats par PhD.',
        'Allahabad University mein English ke adhyapak; baad mein Videsh Mantralaya mein Hindi adhikari.',
        'Sahitya Akademi 1968 ("Do Chattanen"), Padma Bhushan 1976, pehla Saraswati Samman 1991 (aatmakatha).',
        'Rajya Sabha mein manonit sadasya (1966 se).',
      ]) },
      { h: 'Exam mein kaise likhein (namoona uttar)', html: p(
        '<b>Prashn: Harivansh Rai Bachchan ka jeevan parichay likhiye.</b>',
        '<b>Uttar:</b> Halavad ke pravartak Harivansh Rai Bachchan ka janm 27 November 1907 ko Allahabad mein hua tha (kuch srot Pratapgarh ka Babupatti gaon batate hain). Allahabad University se English mein MA karne ke baad unhone Cambridge University se Yeats par PhD ki. Ve Allahabad University mein English ke adhyapak aur baad mein Videsh Mantralaya mein Hindi adhikari rahe.',
        '<b>Pramukh rachnayein:</b> Madhushala, Madhubala, Madhukalash, Nisha Nimantran, Agnipath, Do Chattanen; aatmakatha "Kya Bhooloon Kya Yaad Karoon".',
        '<b>Bhasha-shaili:</b> saral, bolchaal ki Khari Boli; geetaatmak aur aatm-anubhav wali shaili.',
        '<b>Sahitya mein sthan:</b> Hindi ke atyant lokpriya kavi; Sahitya Akademi (1968), Padma Bhushan (1976) aur pehla Saraswati Samman (1991) mila. 18 January 2003 ko unka nidhan hua.'
      ) },
    ],
    faq: [
      ['Harivansh Rai Bachchan ka janm kab aur kahan hua?', '27 November 1907 ko. Zyaadatar srot janm-sthan Allahabad batate hain; kuch Pratapgarh zile ke Babupatti gaon ka naam lete hain.'],
      ['"Madhushala" kab prakashit hui?', '1935 mein. Yeh rubaiyon ka sangrah hai aur Bachchan ki sabse prasiddh rachna hai.'],
      ['Bachchan ji ko Saraswati Samman kis rachna par mila?', 'Apni chaar khandon wali aatmakatha par, 1991 mein. Yeh pehla Saraswati Samman tha.'],
      ['Halavad kya hai?', 'Hindi kavita ki woh dhara jismein "hala", "pyala", "madhushala" jaise prateekon se jeevan ke anand aur darshan ki baat kahi gayi. Bachchan ji iske pravartak maane jaate hain.'],
    ],
  },
};

// ---------------------------------------------------------------- extra sections (put before the exam answer)
const STAMBH = {
  hi: { h: 'छायावाद के चार स्तंभ — एक तालिका', html: tbl([
    ['जयशंकर प्रसाद', '1889–1937', 'कामायनी, आँसू, लहर'],
    ['सूर्यकांत त्रिपाठी "निराला"', '1896/1899–1961', 'अनामिका, परिमल, राम की शक्ति-पूजा'],
    ['सुमित्रानंदन पंत', '1900–1977', 'पल्लव, गुंजन, चिदंबरा'],
    ['महादेवी वर्मा', '1907–1987', 'नीहार, रश्मि, नीरजा, यामा'],
  ]) + p('परीक्षा में अक्सर पूछा जाता है कि छायावाद के चार स्तंभ कौन हैं। इस तालिका को याद रखें: प्रसाद को छायावाद का प्रवर्तक, निराला को मुक्त छंद का कवि, पंत को प्रकृति का सुकुमार कवि और महादेवी वर्मा को "आधुनिक मीरा" कहा जाता है।') },
  en: { h: 'The four pillars of Chhayavad — a table', html: tbl([
    ['Jaishankar Prasad', '1889–1937', 'Kamayani, Aansoo, Lahar'],
    ['Suryakant Tripathi “Nirala”', '1896/1899–1961', 'Anamika, Parimal, Ram ki Shakti Puja'],
    ['Sumitranandan Pant', '1900–1977', 'Pallav, Gunjan, Chidambara'],
    ['Mahadevi Verma', '1907–1987', 'Nihar, Rashmi, Neerja, Yama'],
  ]) + p('Exams often ask who the four pillars of Chhayavad are. Remember this table: Prasad is called the founder of Chhayavad, Nirala the poet of free verse, Pant the gentle poet of nature, and Mahadevi Verma the “modern Meera”.') },
  hinglish: { h: 'Chhayavad ke chaar stambh — ek taalika', html: tbl([
    ['Jaishankar Prasad', '1889–1937', 'Kamayani, Aansoo, Lahar'],
    ['Suryakant Tripathi "Nirala"', '1896/1899–1961', 'Anamika, Parimal, Ram ki Shakti Puja'],
    ['Sumitranandan Pant', '1900–1977', 'Pallav, Gunjan, Chidambara'],
    ['Mahadevi Verma', '1907–1987', 'Neehar, Rashmi, Neerja, Yama'],
  ]) + p('Exam mein aksar poochha jaata hai ki Chhayavad ke chaar stambh kaun hain. Is taalika ko yaad rakhein: Prasad ko Chhayavad ka pravartak, Nirala ko mukt chhand ka kavi, Pant ko prakriti ka sukumaar kavi aur Mahadevi Verma ko "aadhunik Meera" kaha jaata hai.') },
};
for (const pg of [PRASAD, NIRALA, PANT]) for (const l of ['hi', 'en', 'hinglish']) addBeforeExam(pg, l, [STAMBH[l]]);

const QA = (h, rows) => ({ h, html: ul(rows.map(([q, a]) => `<b>${q}</b> — ${a}`)) });

addBeforeExam(PRASAD, 'hi', [QA('एक अंक वाले छोटे प्रश्न', [
  ['कामायनी की नायिका कौन है?', 'श्रद्धा; कथा के दूसरे मुख्य पात्र मनु और इड़ा हैं।'],
  ['"आँसू" किस भाव की कविता है?', 'विरह और वेदना की।'],
  ['प्रसाद का अधूरा उपन्यास कौन सा है?', 'इरावती।'],
  ['"अरुण यह मधुमय देश हमारा" किस नाटक का गीत है?', 'चंद्रगुप्त।'],
  ['प्रसाद किस नगर के रहने वाले थे?', 'काशी (वाराणसी)।'],
  ['"आकाशदीप" किस विधा की रचना है?', 'कहानी (और इसी नाम का कहानी संग्रह भी)।'],
])]);
addBeforeExam(PRASAD, 'en', [QA('One-mark short questions', [
  ['Who is the heroine of Kamayani?', 'Shraddha; the other main characters of the story are Manu and Ida.'],
  ['What feeling does “Aansoo” express?', 'The pain of separation and longing.'],
  ['Which novel of Prasad remained unfinished?', 'Iravati.'],
  ['Which play has the song “Arun yah madhumay desh hamara”?', 'Chandragupta.'],
  ['Which city did Prasad belong to?', 'Kashi (Varanasi), where he lived almost all his life.'],
  ['What kind of work is “Aakashdeep”?', 'A short story — and also the name of one of his story collections.'],
  ['How many cantos does Kamayani have?', 'Fifteen, each named after a state of mind, from Chinta (worry) to Anand (joy).'],
])]);
addBeforeExam(PRASAD, 'hinglish', [QA('Ek ank wale chhote prashn', [
  ['Kamayani ki naayika kaun hai?', 'Shraddha; katha ke doosre mukhya paatra Manu aur Ida hain.'],
  ['"Aansoo" kis bhaav ki kavita hai?', 'Virah aur vedna ki.'],
  ['Prasad ka adhoora upanyas kaunsa hai?', 'Iravati.'],
  ['"Arun yah madhumay desh hamara" kis natak ka geet hai?', 'Chandragupta.'],
  ['Prasad kis nagar ke rehne wale the?', 'Kashi (Varanasi).'],
  ['"Aakashdeep" kis vidha ki rachna hai?', 'Kahani (aur isi naam ka kahani sangrah bhi).'],
])]);

addBeforeExam(NIRALA, 'hi', [QA('एक अंक वाले छोटे प्रश्न', [
  ['निराला का जन्म किस राज्य में हुआ?', 'बंगाल (महिषादल, मेदिनीपुर)।'],
  ['"कुकुरमुत्ता" किस प्रकार की कविता है?', 'व्यंग्य कविता।'],
  ['निराला के किन्हीं दो उपन्यासों के नाम लिखिए।', 'अप्सरा और अलका।'],
  ['निराला किस पत्रिका से जुड़े रहे?', '"मतवाला" (और रामकृष्ण मिशन की "समन्वय")।'],
  ['निराला का निधन कहाँ हुआ?', 'इलाहाबाद (प्रयागराज) में, 1961 में।'],
])]);
addBeforeExam(NIRALA, 'en', [QA('One-mark short questions', [
  ['In which state was Nirala born?', 'Bengal — at Mahishadal in Midnapore district.'],
  ['What kind of poem is “Kukurmutta”?', 'A satirical poem, in which a mushroom mocks a proud rose.'],
  ['Name any two of Nirala’s novels.', 'Apsara and Alka.'],
  ['Which magazine was Nirala linked with?', '“Matwala”, and also “Samanvaya” of the Ramakrishna Mission.'],
  ['Where did Nirala die?', 'In Allahabad (Prayagraj), in 1961.'],
  ['Which form of poetry is Nirala best known for?', 'Free verse (mukt chhand), which keeps rhythm without fixed metre or rhyme.'],
])]);
addBeforeExam(NIRALA, 'hinglish', [QA('Ek ank wale chhote prashn', [
  ['Nirala ka janm kis rajya mein hua?', 'Bengal (Mahishadal, Medinipur).'],
  ['"Kukurmutta" kis prakaar ki kavita hai?', 'Vyangya kavita.'],
  ['Nirala ke kinhi do upanyason ke naam likhiye.', 'Apsara aur Alka.'],
  ['Nirala kis patrika se jude rahe?', '"Matwala" (aur Ramakrishna Mission ki "Samanvay").'],
  ['Nirala ka nidhan kahan hua?', 'Allahabad (Prayagraj) mein, 1961 mein.'],
])]);

addBeforeExam(PANT, 'hi', [
  { h: '"पर्वत प्रदेश में पावस" — कविता का भाव', html: p(
    'यह कविता कक्षा 10 की NCERT पुस्तक "स्पर्श" में है। इसमें पंत जी ने बरसात के मौसम में पहाड़ों पर पल-पल बदलती प्रकृति का चित्र खींचा है। कवि कहते हैं कि वर्षा ऋतु में प्रकृति हर क्षण अपना रूप बदल रही है।',
    'करधनी (मेखला) के आकार का विशाल पहाड़ नीचे फैले तालाब के जल में, दर्पण की तरह, अपने हज़ारों फूलों जैसे नेत्रों से अपना रूप निहार रहा है। झरने पहाड़ का गौरव गाते हुए झर-झर बह रहे हैं। पहाड़ पर उगे ऊँचे पेड़ आकाश की ओर ऐसे देख रहे हैं मानो किसी गहरी चिंता में हों।',
    'अचानक बादल छा जाते हैं, तो लगता है कि पहाड़ अपने पंख फड़फड़ाकर उड़ गया है। तालाब से उठती धुंध ऐसी लगती है मानो उसमें आग लग गई हो। कवि को लगता है कि इंद्र बादलों के विमान पर घूमते हुए इंद्रजाल (जादू) का खेल दिखा रहे हैं। इस कविता में मानवीकरण और चित्रात्मक भाषा का बहुत सुंदर प्रयोग है।'
  ) },
  QA('एक अंक वाले छोटे प्रश्न', [
    ['पंत का जन्म किस राज्य में हुआ?', 'उत्तराखंड (कौसानी)।'],
    ['पंत को ज्ञानपीठ किस वर्ष मिला?', '1968 में, "चिदंबरा" पर।'],
    ['पंत की कौन सी पुस्तक छायावाद की पहचान मानी जाती है?', '"पल्लव"।'],
    ['पंत किस दार्शनिक से प्रभावित थे?', 'श्री अरविंद।'],
    ['पंत ने कौन सी पत्रिका निकाली?', '"रूपाभ"।'],
  ]),
]);
addBeforeExam(PANT, 'en', [
  { h: '“Parvat Pradesh Mein Pavas” — the idea of the poem', html: p(
    'This poem is in the Class 10 NCERT book “Sparsh”. In it Pant paints the changing face of nature in the mountains during the rainy season. The poet says that in the monsoon, nature changes its form every moment.',
    'The huge mountain, shaped like a girdle, looks at its own reflection in the pond below as if in a mirror, with its thousands of flower-like eyes. Waterfalls flow down singing the mountain’s glory. Tall trees on the slopes gaze at the sky as if lost in deep thought.',
    'Suddenly clouds cover everything, and it seems the mountain has flapped its wings and flown away. The mist rising from the lake looks as if the water has caught fire. The poet imagines Indra moving in a chariot of clouds, performing magic tricks. The poem is a fine example of personification and picture-like language.'
  ) },
  QA('One-mark short questions', [
    ['In which state was Pant born?', 'Uttarakhand — at Kausani, in the Himalayan foothills.'],
    ['In which year did Pant get the Jnanpith?', '1968, for “Chidambara”.'],
    ['Which book of Pant is seen as a signature of Chhayavad?', '“Pallav”, especially for its preface.'],
    ['Which thinker influenced Pant’s later poetry?', 'Sri Aurobindo.'],
    ['Which magazine did Pant bring out?', '“Roopabh”.'],
  ]),
]);
addBeforeExam(PANT, 'hinglish', [
  { h: '"Parvat Pradesh Mein Pavas" — kavita ka bhaav', html: p(
    'Yeh kavita Class 10 ki NCERT pustak "Sparsh" mein hai. Ismein Pant ji ne barsaat ke mausam mein pahaadon par pal-pal badalti prakriti ka chitra kheencha hai. Kavi kehte hain ki varsha ritu mein prakriti har kshan apna roop badal rahi hai.',
    'Kardhani (mekhla) ke aakaar ka vishaal pahaad neeche faile taalaab ke jal mein, darpan ki tarah, apne hazaaron phoolon jaise netron se apna roop nihaar raha hai. Jharne pahaad ka gaurav gaate hue jhar-jhar beh rahe hain. Pahaad par uge oonche ped aakash ki or aise dekh rahe hain maano kisi gehri chinta mein hon.',
    'Achaanak baadal chha jaate hain, to lagta hai ki pahaad apne pankh fadfadakar ud gaya hai. Taalaab se uthti dhundh aisi lagti hai maano usmein aag lag gayi ho. Kavi ko lagta hai ki Indra baadalon ke vimaan par ghoomte hue indrajaal (jaadu) ka khel dikha rahe hain. Is kavita mein maanvikaran aur chitraatmak bhasha ka bahut sundar prayog hai.'
  ) },
  QA('Ek ank wale chhote prashn', [
    ['Pant ka janm kis rajya mein hua?', 'Uttarakhand (Kausani).'],
    ['Pant ko Jnanpith kis varsh mila?', '1968 mein, "Chidambara" par.'],
    ['Pant ki kaunsi pustak Chhayavad ki pehchaan maani jaati hai?', '"Pallav".'],
    ['Pant kis darshanik se prabhavit the?', 'Shri Aurobindo.'],
    ['Pant ne kaunsi patrika nikaali?', '"Roopabh".'],
  ]),
]);

addBeforeExam(GUPT, 'hi', [
  { h: '"भारत-भारती" और "यशोधरा" — संक्षेप में', html: p(
    '"भारत-भारती" तीन खंडों में बँटी है — अतीत खंड, वर्तमान खंड और भविष्यत् खंड। पहले खंड में भारत के गौरवशाली अतीत — ज्ञान, कला, वीरता — का वर्णन है। दूसरे खंड में उस समय की कमज़ोरियों, जैसे आलस, फूट, अशिक्षा और ग़रीबी, पर दुख जताया गया है। तीसरे खंड में देशवासियों से जागने और मिलकर आगे बढ़ने की अपील है। "हम कौन थे, क्या हो गए हैं, और क्या होंगे अभी" जैसी पंक्ति इसी भाव को दिखाती है।',
    '"यशोधरा" में गौतम बुद्ध के गृह-त्याग की कथा यशोधरा की नज़र से कही गई है। सिद्धार्थ रात में बिना बताए चले गए, और यशोधरा को सबसे ज़्यादा यही बात चुभती है — "सखि, वे मुझसे कहकर जाते"। गुप्त जी ने यहाँ नारी के आत्म-सम्मान, धैर्य और माँ के रूप को बड़ी संवेदना से दिखाया है।'
  ) },
  QA('एक अंक वाले छोटे प्रश्न', [
    ['गुप्त जी के गुरु कौन थे?', 'आचार्य महावीर प्रसाद द्विवेदी।'],
    ['"साकेत" किस नगर का नाम है?', 'अयोध्या।'],
    ['"जयद्रथ वध" किस ग्रंथ की कथा पर आधारित है?', 'महाभारत।'],
    ['"भारत-भारती" कितने खंडों में है?', 'तीन — अतीत, वर्तमान, भविष्यत्।'],
    ['गुप्त जी किस युग के कवि हैं?', 'द्विवेदी युग।'],
  ]),
]);
addBeforeExam(GUPT, 'en', [
  { h: '“Bharat Bharati” and “Yashodhara” in brief', html: p(
    '“Bharat Bharati” is divided into three parts — the Past, the Present and the Future. The first describes India’s glorious past: its learning, art and courage. The second grieves over the weaknesses of the time, such as idleness, disunity, lack of education and poverty. The third calls on the people to wake up and move forward together. The line “Hum kaun the, kya ho gaye hain, aur kya honge abhi” (who we were, what we have become, and what we may yet be) captures this spirit.',
    '“Yashodhara” tells the story of Gautam Buddha leaving home from the point of view of his wife, Yashodhara. Siddharth left at night without telling her, and what hurts her most is exactly that — “Sakhi, ve mujhse kehkar jaate” (friend, if only he had told me before he went). Here Gupt shows a woman’s self-respect, patience and motherhood with deep feeling.'
  ) },
  QA('One-mark short questions', [
    ['Who was Gupt’s guru?', 'Acharya Mahavir Prasad Dwivedi, editor of “Saraswati”.'],
    ['Which city is called “Saket”?', 'Ayodhya.'],
    ['“Jayadrath Vadh” is based on which epic?', 'The Mahabharata.'],
    ['How many parts does “Bharat Bharati” have?', 'Three — Past, Present and Future.'],
    ['Which period of Hindi poetry does Gupt belong to?', 'The Dwivedi period.'],
  ]),
]);
addBeforeExam(GUPT, 'hinglish', [
  { h: '"Bharat-Bharati" aur "Yashodhara" — sankshep mein', html: p(
    '"Bharat-Bharati" teen khandon mein bati hai — Ateet khand, Vartmaan khand aur Bhavishyat khand. Pehle khand mein Bharat ke gauravshaali ateet — gyaan, kala, veerta — ka varnan hai. Doosre khand mein us samay ki kamzoriyon, jaise aalas, foot, ashiksha aur gareebi, par dukh jataya gaya hai. Teesre khand mein deshvaasiyon se jaagne aur milkar aage badhne ki appeal hai. "Hum kaun the, kya ho gaye hain, aur kya honge abhi" jaisi pankti isi bhaav ko dikhati hai.',
    '"Yashodhara" mein Gautam Buddh ke grih-tyaag ki katha Yashodhara ki nazar se kahi gayi hai. Siddharth raat mein bina bataye chale gaye, aur Yashodhara ko sabse zyaada yahi baat chubhti hai — "Sakhi, ve mujhse kehkar jaate". Gupt ji ne yahan naari ke aatm-samman, dhairya aur maa ke roop ko badi samvedna se dikhaya hai.'
  ) },
  QA('Ek ank wale chhote prashn', [
    ['Gupt ji ke guru kaun the?', 'Acharya Mahavir Prasad Dwivedi.'],
    ['"Saket" kis nagar ka naam hai?', 'Ayodhya.'],
    ['"Jayadrath Vadh" kis granth ki katha par aadhaarit hai?', 'Mahabharat.'],
    ['"Bharat-Bharati" kitne khandon mein hai?', 'Teen — Ateet, Vartmaan, Bhavishyat.'],
    ['Gupt ji kis yug ke kavi hain?', 'Dwivedi yug.'],
  ]),
]);

addBeforeExam(BACHCHAN, 'hi', [
  { h: '"अग्निपथ" — कविता का भाव', html: p(
    '"अग्निपथ" बच्चन जी की छोटी पर बहुत प्रसिद्ध कविता है। कवि जीवन को आग से भरा रास्ता मानते हैं। वे कहते हैं कि रास्ते में कितने भी घने और बड़े पेड़ क्यों न हों, उनसे एक पत्ते की छाँव भी मत माँगो — यानी संघर्ष में किसी के सहारे की आस मत रखो।',
    'कविता बार-बार दोहराती है कि तुम न थकोगे, न रुकोगे, न पीछे मुड़ोगे। आँसू, पसीने और ख़ून से लथपथ होकर भी आगे बढ़ते इंसान का दृश्य "महान दृश्य" कहा गया है। यह कविता आज भी मेहनत और हिम्मत का संदेश देने के लिए पढ़ी जाती है।'
  ) },
  QA('एक अंक वाले छोटे प्रश्न', [
    ['"मधुशाला" किस छंद में है?', 'रुबाई (चार पंक्तियों का छंद)।'],
    ['बच्चन जी ने पीएच.डी. किस कवि पर की?', 'डब्ल्यू. बी. यीट्स।'],
    ['बच्चन जी की आत्मकथा का पहला खंड कौन सा है?', '"क्या भूलूँ क्या याद करूँ"।'],
    ['बच्चन जी को पद्म भूषण कब मिला?', '1976 में।'],
  ]),
]);
addBeforeExam(BACHCHAN, 'en', [
  { h: '“Agnipath” — the idea of the poem', html: p(
    '“Agnipath” (the path of fire) is a short but very famous poem by Bachchan. The poet sees life as a road full of fire. He says that however thick and tall the trees by the road may be, do not ask them for the shade of even a single leaf — that is, in a struggle, do not hope to lean on anyone.',
    'The poem repeats that you will not tire, you will not stop, you will not turn back. The sight of a person moving ahead though soaked in tears, sweat and blood is called a “great sight”. Even today the poem is read as a message of hard work and courage.'
  ) },
  QA('One-mark short questions', [
    ['In which verse form is “Madhushala” written?', 'The rubai, a four-line verse form.'],
    ['On which poet did Bachchan do his PhD?', 'W. B. Yeats, at the University of Cambridge.'],
    ['What is the first volume of Bachchan’s autobiography?', '“Kya Bhooloon Kya Yaad Karoon”.'],
    ['When did Bachchan receive the Padma Bhushan?', 'In 1976.'],
  ]),
]);
addBeforeExam(BACHCHAN, 'hinglish', [
  { h: '"Agnipath" — kavita ka bhaav', html: p(
    '"Agnipath" Bachchan ji ki chhoti par bahut prasiddh kavita hai. Kavi jeevan ko aag se bhara raasta maante hain. Ve kehte hain ki raaste mein kitne bhi ghane aur bade ped kyon na hon, unse ek patte ki chhaanv bhi mat maango — yaani sangharsh mein kisi ke sahaare ki aas mat rakho.',
    'Kavita baar-baar dohraati hai ki tum na thakoge, na rukoge, na peeche mudoge. Aansoo, paseene aur khoon se lathpath hokar bhi aage badhte insaan ka drishya "mahaan drishya" kaha gaya hai. Yeh kavita aaj bhi mehnat aur himmat ka sandesh dene ke liye padhi jaati hai.'
  ) },
  QA('Ek ank wale chhote prashn', [
    ['"Madhushala" kis chhand mein hai?', 'Rubai (chaar panktiyon ka chhand).'],
    ['Bachchan ji ne PhD kis kavi par ki?', 'W. B. Yeats.'],
    ['Bachchan ji ki aatmakatha ka pehla khand kaunsa hai?', '"Kya Bhooloon Kya Yaad Karoon".'],
    ['Bachchan ji ko Padma Bhushan kab mila?', '1976 mein.'],
  ]),
]);


// ---------------------------------------------------------------- samman (only awards we could verify), right after "sahitya mein sthan"
const addSamman = (page, lang, sec) => { const s = page[lang].sections; const i = s.findIndex((x) => /साहित्य में स्थान|Place in literature|Sahitya mein sthan/.test(x.h)); s.splice(i + 1, 0, sec); };
const SAMMAN = {
  [PRASAD.slug]: {
    hi: { h: 'सम्मान', html: p('प्रसाद जी के समय में आज जैसे राष्ट्रीय पुरस्कार (साहित्य अकादमी, ज्ञानपीठ, पद्म सम्मान) शुरू ही नहीं हुए थे — ये सब 1950 के दशक और बाद में आए, जबकि उनका निधन 1937 में हो गया। इसलिए उनके नाम के साथ कोई सरकारी पुरस्कार नहीं जुड़ा है। "कामायनी" पर हिंदी साहित्य सम्मेलन के मंगलाप्रसाद पारितोषिक की बात कई किताबों में मिलती है, पर हम इसे पक्का नहीं कर सके, इसलिए इसे "माना जाता है" के साथ ही लिखें। उनका सबसे बड़ा सम्मान यह है कि आज भी हर बोर्ड की हिंदी पाठ्यपुस्तक में उनकी रचनाएँ पढ़ाई जाती हैं।') },
    en: { h: 'Honours', html: p('In Prasad’s lifetime, today’s national awards (Sahitya Akademi, Jnanpith, the Padma honours) did not yet exist — they began in the 1950s and later, while he died in 1937. So no government award is attached to his name. Many books mention the Hindi Sahitya Sammelan’s Mangla Prasad Paritoshik for “Kamayani”, but we could not confirm it, so write it only as “it is said”. His greatest honour is that his works are still taught in the Hindi textbooks of every board.') },
    hinglish: { h: 'Samman', html: p('Prasad ji ke samay mein aaj jaise rashtriya puraskar (Sahitya Akademi, Jnanpith, Padma samman) shuru hi nahi hue the — ye sab 1950 ke dashak aur baad mein aaye, jabki unka nidhan 1937 mein ho gaya. Isliye unke naam ke saath koi sarkari puraskar nahi juda hai. "Kamayani" par Hindi Sahitya Sammelan ke Mangla Prasad Paritoshik ki baat kai kitaabon mein milti hai, par hum ise pakka nahi kar sake, isliye ise "maana jaata hai" ke saath hi likhein. Unka sabse bada samman yeh hai ki aaj bhi har board ki Hindi textbook mein unki rachnayein padhayi jaati hain.') },
  },
  [NIRALA.slug]: {
    hi: { h: 'सम्मान', html: p('निराला जी को किसी बड़े सरकारी पुरस्कार का पक्का स्रोत हमें नहीं मिला, इसलिए यहाँ कोई पुरस्कार नहीं लिखा है। उनका सम्मान लोगों के प्यार में दिखता है — उन्हें "महाप्राण" कहा गया, उनकी जयंती वसंत पंचमी पर मनाई जाती है, और "राम की शक्ति-पूजा" तथा "सरोज स्मृति" को हिंदी की सबसे बड़ी कविताओं में गिना जाता है। परीक्षा में "सम्मान" पूछा जाए तो यही लिखें कि उनका सबसे बड़ा सम्मान उनकी कविता का स्थायी असर है।') },
    en: { h: 'Honours', html: p('We could not find a firm source for any major government award to Nirala, so none is listed here. His honour shows in people’s affection — he was called “Mahapran”, his birth anniversary is celebrated on Vasant Panchami, and “Ram ki Shakti Puja” and “Saroj Smriti” are counted among the greatest poems in Hindi. If an exam asks about his honours, write that his greatest honour is the lasting influence of his poetry.') },
    hinglish: { h: 'Samman', html: p('Nirala ji ko kisi bade sarkari puraskar ka pakka srot humein nahi mila, isliye yahan koi puraskar nahi likha hai. Unka samman logon ke pyaar mein dikhta hai — unhe "Mahapran" kaha gaya, unki jayanti Vasant Panchami par manayi jaati hai, aur "Ram ki Shakti Puja" tatha "Saroj Smriti" ko Hindi ki sabse badi kavitaon mein gina jaata hai. Exam mein "samman" poochha jaaye to yahi likhein ki unka sabse bada samman unki kavita ka sthaayi asar hai.') },
  },
  [PANT.slug]: {
    hi: { h: 'सम्मान', html: ul([
      '<b>साहित्य अकादमी पुरस्कार</b> — "कला और बूढ़ा चाँद" पर (वर्ष ज़्यादातर स्रोतों में 1960 बताया जाता है)।',
      '<b>पद्म भूषण</b> — 1961, भारत सरकार।',
      '<b>ज्ञानपीठ पुरस्कार</b> — 1968, "चिदंबरा" पर; ज्ञानपीठ पाने वाले पहले हिंदी कवि।',
      '<b>सोवियत लैंड नेहरू पुरस्कार</b> — "लोकायतन" पर।',
    ]) + p('इनके अलावा कौसानी में उनका घर अब उनकी याद में संग्रहालय है।') },
    en: { h: 'Honours', html: ul([
      '<b>Sahitya Akademi Award</b> — for “Kala aur Boodha Chand” (most sources give the year as 1960).',
      '<b>Padma Bhushan</b> — 1961, Government of India.',
      '<b>Jnanpith Award</b> — 1968, for “Chidambara”; the first Hindi poet to receive it.',
      '<b>Soviet Land Nehru Award</b> — for “Lokayatan”.',
    ]) + p('Besides these, his house in Kausani is now a museum in his memory.') },
    hinglish: { h: 'Samman', html: ul([
      '<b>Sahitya Akademi puraskar</b> — "Kala aur Boodha Chand" par (varsh zyaadatar sroton mein 1960 bataya jaata hai).',
      '<b>Padma Bhushan</b> — 1961, Bharat sarkar.',
      '<b>Jnanpith puraskar</b> — 1968, "Chidambara" par; Jnanpith paane wale pehle Hindi kavi.',
      '<b>Soviet Land Nehru puraskar</b> — "Lokayatan" par.',
    ]) + p('Inke alaawa Kausani mein unka ghar ab unki yaad mein sangrahalaya hai.') },
  },
  [GUPT.slug]: {
    hi: { h: 'सम्मान', html: ul([
      '<b>"राष्ट्रकवि"</b> — सरकारी पत्रिका "न्यू इंडिया समाचार" (PIB) के अनुसार यह उपाधि महात्मा गांधी ने उनकी 50वीं वर्षगाँठ के समारोह में दी थी।',
      '<b>हिंदी साहित्य सम्मेलन का शीर्ष सम्मान</b> — "साकेत" के लिए (PIB के अनुसार)।',
      '<b>राज्यसभा</b> — 1952 से 1964 तक मनोनीत सदस्य।',
      '<b>पद्म भूषण</b> — 1954, भारत सरकार।',
    ]) },
    en: { h: 'Honours', html: ul([
      '<b>“Rashtrakavi”</b> — according to the government magazine “New India Samachar” (PIB), Mahatma Gandhi gave him this title at the celebration of his 50th birthday.',
      '<b>Top honour of the Hindi Sahitya Sammelan</b> — for “Saket” (according to PIB).',
      '<b>Rajya Sabha</b> — nominated member from 1952 to 1964.',
      '<b>Padma Bhushan</b> — 1954, Government of India.',
    ]) },
    hinglish: { h: 'Samman', html: ul([
      '<b>"Rashtrakavi"</b> — sarkari patrika "New India Samachar" (PIB) ke anusaar yeh upaadhi Mahatma Gandhi ne unki 50vi varshgaanth ke samaaroh mein di thi.',
      '<b>Hindi Sahitya Sammelan ka sheersh samman</b> — "Saket" ke liye (PIB ke anusaar).',
      '<b>Rajya Sabha</b> — 1952 se 1964 tak manonit sadasya.',
      '<b>Padma Bhushan</b> — 1954, Bharat sarkar.',
    ]) },
  },
  [BACHCHAN.slug]: {
    hi: { h: 'सम्मान', html: ul([
      '<b>साहित्य अकादमी पुरस्कार</b> — 1968, "दो चट्टानें" पर।',
      '<b>राज्यसभा</b> — 1966 में मनोनीत सदस्य।',
      '<b>पद्म भूषण</b> — 1976, भारत सरकार।',
      '<b>सरस्वती सम्मान</b> — 1991, चार खंडों वाली आत्मकथा पर; यह के. के. बिड़ला फ़ाउंडेशन का पहला सरस्वती सम्मान था।',
    ]) },
    en: { h: 'Honours', html: ul([
      '<b>Sahitya Akademi Award</b> — 1968, for “Do Chattanen”.',
      '<b>Rajya Sabha</b> — nominated member in 1966.',
      '<b>Padma Bhushan</b> — 1976, Government of India.',
      '<b>Saraswati Samman</b> — 1991, for his four-volume autobiography; the very first Saraswati Samman of the K. K. Birla Foundation.',
    ]) },
    hinglish: { h: 'Samman', html: ul([
      '<b>Sahitya Akademi puraskar</b> — 1968, "Do Chattanen" par.',
      '<b>Rajya Sabha</b> — 1966 mein manonit sadasya.',
      '<b>Padma Bhushan</b> — 1976, Bharat sarkar.',
      '<b>Saraswati Samman</b> — 1991, chaar khandon wali aatmakatha par; yeh K. K. Birla Foundation ka pehla Saraswati Samman tha.',
    ]) },
  },
};
for (const pg of [PRASAD, NIRALA, PANT, GUPT, BACHCHAN]) for (const l of ['hi', 'en', 'hinglish']) addSamman(pg, l, SAMMAN[pg.slug][l]);


// ---------------------------------------------------------------- a little more on Pant and Gupt
const addPara = (page, lang, re, html) => { const s = page[lang].sections.find((x) => re.test(x.h)); s.html += html; };
addPara(PANT, 'hi', /^जीवन$/, p('आकाशवाणी से जुड़ाव के दौरान के एक रोचक प्रसंग के रूप में कहा जाता है कि भारत के सरकारी टेलीविज़न का नाम "दूरदर्शन" भी पंत जी ने सुझाया था। वे जीवन भर अविवाहित रहे और अपना पूरा समय लिखने-पढ़ने में लगाया। उनके छोटे-से शरीर, लंबे घुँघराले बालों और कोमल स्वभाव की चर्चा उनके समकालीन लेखकों ने अपने संस्मरणों में की है।'));
addPara(PANT, 'en', /^Life$/, p('An interesting story from his radio years: it is said that Pant also suggested the name “Doordarshan” for India’s public television. He never married and gave his whole life to reading and writing. Writers of his time, in their memoirs, speak of his slight build, long curly hair and gentle nature. For students, the easiest way to remember him is this: born among the mountains of Kausani, he spent his life turning the beauty of those mountains into Hindi verse.'));
addPara(PANT, 'hinglish', /^Jeevan$/, p('Aakashvani se judaav ke dauraan ke ek rochak prasang ke roop mein kaha jaata hai ki Bharat ke sarkari television ka naam "Doordarshan" bhi Pant ji ne sujhaya tha. Ve jeevan bhar avivahit rahe aur apna poora samay likhne-padhne mein lagaya. Unke chhote-se shareer, lambe ghunghrale baalon aur komal swabhaav ki charcha unke samkaaleen lekhakon ne apne sansmaranon mein ki hai.'));
addPara(GUPT, 'hi', /^प्रमुख रचनाएँ$/, p('मौलिक रचनाओं के अलावा गुप्त जी ने अनुवाद का भी बड़ा काम किया। उन्होंने उमर ख़य्याम की रुबाइयों और संस्कृत नाटक "स्वप्नवासवदत्ता" का हिंदी में अनुवाद किया। उनके छोटे भाई सियारामशरण गुप्त भी जाने-माने कवि थे, और चिरगाँव में दोनों भाइयों के कारण साहित्य का अच्छा माहौल बना रहा।'));
addPara(GUPT, 'en', /^Major works$/, p('Besides his original work, Gupt did a lot of translation. He translated the rubaiyat of Omar Khayyam and the Sanskrit play “Swapnavasavadatta” into Hindi. His younger brother, Siyaramsharan Gupt, was also a well-known poet, and the two brothers kept a lively literary atmosphere alive in Chirgaon. Through this translation work, Hindi readers who knew no Persian or Sanskrit could also enjoy these classics in their own language.'));
addPara(GUPT, 'hinglish', /^Pramukh rachnayein$/, p('Maulik rachnaon ke alaawa Gupt ji ne anuvaad ka bhi bada kaam kiya. Unhone Omar Khayyam ki rubaiyon aur Sanskrit natak "Swapnavasavadatta" ka Hindi mein anuvaad kiya. Unke chhote bhai Siyaramsharan Gupt bhi jaane-maane kavi the, aur Chirgaon mein dono bhaiyon ke kaaran sahitya ka achha maahaul bana raha.'));


export const JEEVANI_B = [PRASAD, NIRALA, PANT, GUPT, BACHCHAN];
