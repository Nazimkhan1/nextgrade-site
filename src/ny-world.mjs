// New Year around the world in Indian time (5 Dec 2026). GSC: /festivals/new-year/ 5,124 impr @ 7.7 with CTR 0.14% —
// "naya saal kab hai" is answered on Google itself, so the page needs something worth the click on 31 December:
// when the new year reaches the places where Indians have family and work, in IST, with links to our live clocks.
// Offsets are the ones in force on 31 December (southern summer time: NZ +13, Sydney +11). IST = UTC+5:30.

const L4 = (hi, en, hinglish, bn) => ({ hi, en, hinglish, bn });

// [UTC offset in minutes on 31 Dec, place names, /time/ page or '']
export const NY_PLACES = [
  [14 * 60, L4('किरिबाती (किरितिमाती) — दुनिया में सबसे पहले', 'Kiribati (Kiritimati) — first in the world', 'Kiribati (Kiritimati) — duniya mein sabse pehle', 'কিরিবাতি (কিরিতিমাতি) — বিশ্বে সবার আগে'), ''],
  [13 * 60, L4('न्यूज़ीलैंड (ऑकलैंड)', 'New Zealand (Auckland)', 'New Zealand (Auckland)', 'নিউজিল্যান্ড (অকল্যান্ড)'), ''],
  [11 * 60, L4('ऑस्ट्रेलिया (सिडनी, मेलबर्न)', 'Australia (Sydney, Melbourne)', 'Australia (Sydney, Melbourne)', 'অস্ট্রেলিয়া (সিডনি, মেলবোর্ন)'), '/time/sydney/'],
  [9 * 60, L4('जापान, दक्षिण कोरिया', 'Japan, South Korea', 'Japan, South Korea', 'জাপান, দক্ষিণ কোরিয়া'), '/time/japan/'],
  [8 * 60, L4('सिंगापुर, मलेशिया, चीन', 'Singapore, Malaysia, China', 'Singapore, Malaysia, China', 'সিঙ্গাপুর, মালয়েশিয়া, চীন'), '/time/singapore/'],
  [7 * 60, L4('थाईलैंड, इंडोनेशिया (जकार्ता), वियतनाम', 'Thailand, Indonesia (Jakarta), Vietnam', 'Thailand, Indonesia (Jakarta), Vietnam', 'থাইল্যান্ড, ইন্দোনেশিয়া (জাকার্তা), ভিয়েতনাম'), ''],
  [6 * 60, L4('बांग्लादेश, भूटान', 'Bangladesh, Bhutan', 'Bangladesh, Bhutan', 'বাংলাদেশ, ভুটান'), '/time/bangladesh/'],
  [5 * 60 + 45, L4('नेपाल', 'Nepal', 'Nepal', 'নেপাল'), '/time/nepal/'],
  [5 * 60 + 30, L4('🇮🇳 भारत, श्रीलंका', '🇮🇳 India, Sri Lanka', '🇮🇳 India, Sri Lanka', '🇮🇳 ভারত, শ্রীলঙ্কা'), '/time/india/'],
  [5 * 60, L4('पाकिस्तान, मालदीव', 'Pakistan, Maldives', 'Pakistan, Maldives', 'পাকিস্তান, মালদ্বীপ'), ''],
  [4 * 60, L4('UAE (दुबई, अबू धाबी), ओमान', 'UAE (Dubai, Abu Dhabi), Oman', 'UAE (Dubai, Abu Dhabi), Oman', 'UAE (দুবাই, আবু ধাবি), ওমান'), '/time/dubai/'],
  [3 * 60, L4('सऊदी अरब, क़तर, कुवैत, बहरीन', 'Saudi Arabia, Qatar, Kuwait, Bahrain', 'Saudi Arabia, Qatar, Kuwait, Bahrain', 'সৌদি আরব, কাতার, কুয়েত, বাহরাইন'), '/time/saudi-arabia/'],
  [60, L4('जर्मनी, फ़्रांस, इटली', 'Germany, France, Italy', 'Germany, France, Italy', 'জার্মানি, ফ্রান্স, ইতালি'), ''],
  [0, L4('UK (लंदन)', 'UK (London)', 'UK (London)', 'UK (লন্ডন)'), '/time/london/'],
  [-5 * 60, L4('अमेरिका (न्यूयॉर्क), कनाडा (टोरंटो)', 'USA (New York), Canada (Toronto)', 'USA (New York), Canada (Toronto)', 'আমেরিকা (নিউ ইয়র্ক), কানাডা (টরন্টো)'), '/time/new-york/'],
  [-8 * 60, L4('अमेरिका (कैलिफ़ोर्निया), कनाडा (वैंकूवर)', 'USA (California), Canada (Vancouver)', 'USA (California), Canada (Vancouver)', 'আমেরিকা (ক্যালিফোর্নিয়া), কানাডা (ভ্যাঙ্কুভার)'), '/time/california/'],
  [-10 * 60, L4('हवाई (अमेरिका)', 'Hawaii (USA)', 'Hawaii (USA)', 'হাওয়াই (আমেরিকা)'), ''],
  [-12 * 60, L4('बेकर और हाउलैंड द्वीप — सबसे आख़िर में (कोई आबादी नहीं)', 'Baker and Howland Islands — last (uninhabited)', 'Baker aur Howland Island — sabse aakhir mein (koi aabadi nahi)', 'বেকার ও হাওল্যান্ড দ্বীপ — সবার শেষে (জনবসতি নেই)'), ''],
];

export const NY_UI = {
  h: L4('दुनिया में नया साल कब आएगा — भारतीय समय (IST) में', 'When the new year arrives around the world — in Indian time (IST)', 'Duniya mein naya saal kab aayega — Indian time (IST) mein', 'বিশ্বে নতুন বছর কখন আসবে — ভারতীয় সময়ে (IST)'),
  note: L4('जब इन जगहों पर रात के 12 बजेंगे, तब भारत में कितने बजे होंगे। विदेश में रहने वाले घरवालों को ठीक समय पर “हैप्पी न्यू ईयर” भेजने के लिए यह टेबल देखें।',
    'The time in India when it strikes midnight in each place. Use it to wish family and friends abroad "Happy New Year" at exactly the right moment.',
    'Jab in jagahon par raat ke 12 bajenge, tab India mein kitne baje honge. Videsh mein rehne wale gharwalon ko sahi time par "Happy New Year" bhejne ke liye yeh table dekhein.',
    'এসব জায়গায় যখন রাত 12টা বাজবে, তখন ভারতে কটা বাজবে। বিদেশে থাকা আত্মীয়-বন্ধুদের ঠিক সময়ে “হ্যাপি নিউ ইয়ার” জানাতে এই টেবিল দেখুন।'),
  cols: L4(['जगह', 'भारत में समय'], ['Place', 'Time in India'], ['Jagah', 'India mein time'], ['জায়গা', 'ভারতে সময়']),
  d31: L4('31 दिसंबर', '31 Dec', '31 Dec', '31 ডিসেম্বর'),
  d1: L4('1 जनवरी', '1 Jan', '1 Jan', '1 জানুয়ারি'),
  am: L4('सुबह', 'am', 'subah', 'সকাল'),
  noon: L4('दोपहर', 'pm', 'dopahar', 'দুপুর'),
  pm: L4('शाम', 'pm', 'shaam', 'বিকেল'),
  night: L4('रात', 'pm', 'raat', 'রাত'),
  midnight: L4('रात 12:00 (आधी रात)', '12:00 midnight', 'raat 12:00 (aadhi raat)', 'রাত 12:00 (মধ্যরাত)'),
  faq: {
    hi: [['दुबई में नया साल भारत के समय से कब आता है?', 'दुबई (UAE) भारत से 1:30 घंटे पीछे है, इसलिए वहाँ नया साल भारत के समय से 1 जनवरी रात 1:30 बजे आता है।'], ['भारत से पहले किन देशों में नया साल आता है?', 'किरिबाती, न्यूज़ीलैंड, ऑस्ट्रेलिया, जापान, कोरिया, चीन, सिंगापुर, थाईलैंड, बांग्लादेश और नेपाल जैसे पूर्व के देशों में। न्यूज़ीलैंड में भारत के समय से 31 दिसंबर शाम 4:30 बजे ही नया साल आ जाता है।']],
    en: [['When does the new year reach Dubai in Indian time?', 'Dubai (UAE) is 1:30 hours behind India, so the new year arrives there at 1:30 am on 1 January, Indian time.'], ['Which countries celebrate the new year before India?', 'Countries to the east: Kiribati, New Zealand, Australia, Japan, Korea, China, Singapore, Thailand, Bangladesh and Nepal. New Zealand gets there at 4:30 pm on 31 December, Indian time.']],
    hinglish: [['Dubai mein naya saal India ke time se kab aata hai?', 'Dubai (UAE) India se 1:30 ghante peeche hai, isliye wahan naya saal India ke time se 1 January raat 1:30 baje aata hai.'], ['India se pehle kin deshon mein naya saal aata hai?', 'Kiribati, New Zealand, Australia, Japan, Korea, China, Singapore, Thailand, Bangladesh aur Nepal jaise poorv ke deshon mein. New Zealand mein India ke time se 31 December shaam 4:30 baje hi naya saal aa jaata hai.']],
    bn: [['দুবাইয়ে নতুন বছর ভারতের সময়ে কখন আসে?', 'দুবাই (UAE) ভারতের চেয়ে 1:30 ঘণ্টা পিছিয়ে, তাই সেখানে নতুন বছর আসে ভারতের সময়ে 1 জানুয়ারি রাত 1:30-এ।'], ['ভারতের আগে কোন দেশগুলোতে নতুন বছর আসে?', 'পূর্বের দেশগুলোতে: কিরিবাতি, নিউজিল্যান্ড, অস্ট্রেলিয়া, জাপান, কোরিয়া, চীন, সিঙ্গাপুর, থাইল্যান্ড, বাংলাদেশ আর নেপাল। নিউজিল্যান্ডে ভারতের সময়ে 31 ডিসেম্বর বিকেল 4:30-এই নতুন বছর আসে।']],
  },
};

// IST clock time when it is midnight (start of 1 Jan) at UTC offset `off` minutes
export function nyIST(off, code) {
  const U = NY_UI;
  let m = 24 * 60 - off + 330; // minutes after 00:00 of 31 Dec IST
  const day = m >= 24 * 60 ? U.d1[code] : U.d31[code];
  m %= 24 * 60;
  if (m === 0) return `${U.d1[code]}, ${U.midnight[code]}`;
  const h = Math.floor(m / 60), mm = String(m % 60).padStart(2, '0');
  const h12 = h % 12 === 0 ? 12 : h % 12;
  if (code === 'en') return `${day}, ${h12}:${mm} ${h < 12 ? 'am' : 'pm'}`;
  const part = h < 4 ? U.night[code] : h < 12 ? U.am[code] : h < 16 ? U.noon[code] : h < 19 ? U.pm[code] : U.night[code];
  return `${day}, ${part} ${h12}:${mm}`;
}
