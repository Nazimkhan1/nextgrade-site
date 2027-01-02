/**
 * Builds the nextgrade.in site into docs/ (served by GitHub Pages).
 * No npm packages: `node build.mjs`.
 *
 * Languages: Hindi at the root (/), English at /en/, Hinglish at /hinglish/,
 * Bengali at /bn/. A language is built only when its content file exists
 * (src/i18n/<code>.mjs; Hindi content is src/festivals.mjs + src/wishes.mjs).
 * Interface text for all languages is in src/i18n/ui.mjs.
 * Static files in src/assets and src/static are copied as they are.
 */
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, sep } from 'node:path';
import { festivals as allFestivals } from './src/festivals.mjs';
import { apps } from './src/apps.mjs';
import { hisabVideo, APP_URL, VIDEO } from './src/hisab-video.mjs';
import { wishes } from './src/wishes.mjs';
import { SHAADI_TEMPLATES, SHAADI_COLORS, SHAADI_UI } from './src/shaadi-card.mjs';
import { games as allGames } from './src/games.mjs';
import { stories as allStories } from './src/stories.mjs';
import { tools as allTools } from './src/tools.mjs';
import { storyExtras, SOURCE_INFO, COLLECTIONS, collectionOf, srcKey } from './src/story-info.mjs';
import { storyMore, STORY_MORE_SLUGS } from './src/story-more.mjs';
import { NAAM_OCCASIONS, NAAM_UI } from './src/naam-image.mjs';
import { PAHELI, PAHELI_UI } from './src/paheliyan.mjs';
import { KIDS_SETS, KIDS_UI, KIDS_NATIVE } from './src/kids.mjs';
import { KIDS_SEO, KIDS_SEO_CHILD, KIDS_LIST_H } from './src/kids-seo.mjs';
import { speeches as allSpeeches, SPEECH_UI } from './src/speeches.mjs';
import { essays as allEssays, NIBANDH_UI } from './src/nibandh.mjs';
import { calculators as allCalculators, CALC_UI } from './src/calculators.mjs';
import { babyNames as babyNamesBase, BABY_UI } from './src/naam.mjs';
import { NAAM_EXTRA, NAAM_BN, naamLetterMore } from './src/naam-more.mjs';
const babyNames = [...babyNamesBase.map((x) => ({ ...x, mBn: x.mBn || NAAM_BN[x.r] })), ...NAAM_EXTRA];
import { FULLFORMS, FF_UI, ffSlug } from './src/fullforms.mjs';
import { FF_MORE, FF_MORE_H, ffMoreDate } from './src/fullforms-more.mjs';
import { FF_HINDI } from './src/fullforms-hindi.mjs';
import { FF_PLUS, FF_PLUS_UI } from './src/fullforms-plus.mjs';
import { NY_PLACES, NY_UI, nyIST } from './src/ny-world.mjs';
// "<ABBR> full form in Hindi": label for the definition box + one FAQ (Search Console 30 Nov: "uae full form in hindi", "यूएई का फुल फॉर्म हिंदी में")
const FF_HI_UI = {
  hi: { l: (a) => `${a} का हिंदी में फुल फॉर्म`, q: (a) => `${a} का हिंदी में फुल फॉर्म क्या है?`, a: (a, f, h) => `हिंदी में ${a} का फुल फॉर्म "${h}" है (अंग्रेज़ी में: ${f})।` },
  hinglish: { l: (a) => `Hindi mein ${a} ka full form`, q: (a) => `${a} ka full form Hindi mein kya hai?`, a: (a, f, h) => `Hindi mein ${a} ka full form "${h}" hai (English mein: ${f}).` },
  en: { l: (a) => `${a} full form in Hindi`, q: (a) => `What is the full form of ${a} in Hindi?`, a: (a, f, h) => `In Hindi, the full form of ${a} is "${h}" (in English: ${f}).` },
  bn: { l: (a) => `হিন্দিতে ${a}-এর ফুল ফর্ম`, q: (a) => `হিন্দিতে ${a}-এর ফুল ফর্ম কী?`, a: (a, f, h) => `হিন্দিতে ${a}-এর ফুল ফর্ম "${h}" (ইংরেজিতে: ${f})।` },
};
import { whyFaq } from './src/festival-why.mjs';
import { festSeo, FEST_SEO } from './src/festival-seo.mjs';
import { rules as allRules, KHEL_UI } from './src/khel.mjs';
import { cricketPage, CRICKET_LANGS } from './src/cricket-rules.mjs'; // 29 Dec 2026: cricket rules guide
import { kabaddiPage, KABADDI_LANGS } from './src/kabaddi-rules.mjs'; // 30 Dec 2026: kabaddi rules guide
import { khokhoPage, KHOKHO_LANGS } from './src/kho-kho-rules.mjs'; // 1 Jan 2027: kho-kho rules guide
import { footballPage, FOOTBALL_LANGS } from './src/football-rules.mjs'; // 1 Jan 2027: football rules guide
import { buildFestStrip } from './src/fest-strip.mjs'; // festival wish strip under the header (user 18 Dec 2026)
import { LIST_YEAR, DATES, noteText, nextFestivalDate, festivalsInYear, datesRunningOut, fmt, weekday, DATE_TEXT, DATE_FIXED } from './src/festival-dates.mjs';
import { buildWeather, WT } from './src/weather.mjs';
import { buildTaxPages, SALARIES } from './src/tax-pages.mjs';
import { buildRegimeGuide, REGIME_PATH, REGIME_LINK } from './src/tax-regime-guide.mjs';
import { buildMoneyPages } from './src/money-pages.mjs';
import { buildRamzan } from './src/ramzan.mjs';
import { buildNamaz } from './src/namaz.mjs';
import { buildWorldNamaz, worldHubHtml } from './src/world-namaz.mjs';
import { buildBoardExam } from './src/board-exam.mjs';
import { buildUpBoard } from './src/up-board.mjs';
import { buildBiharBoard } from './src/bihar-board.mjs';
import { buildStudyTimetable } from './src/study-timetable.mjs'; // AdSense A7 (15 Dec 2026)
import { buildValentine } from './src/valentine.mjs';
import { buildValentineInfo } from './src/valentine-info.mjs';
import { buildApplications, APP_NAV } from './src/application.mjs';
import { buildCountdown, CD_NAV } from './src/countdown.mjs';
import { buildDuas } from './src/dua.mjs';
import { buildRashtragan } from './src/rashtragan.mjs';
import { buildManch } from './src/manch.mjs';
import { buildTiranga } from './src/tiranga.mjs';
import { buildRdQuiz } from './src/rdquiz.mjs';
import { buildRdSlogan } from './src/rdslogan.mjs';
import { buildRashi } from './src/rashi.mjs';
import { buildNavratri, NAVRATRI_FEST_LINK } from './src/navratri.mjs';
import { buildVyakaran, VYAKARAN_NAV } from './src/vyakaran.mjs';
import { OG_BY_PATH } from './src/og-cards.mjs';
import { icon } from './src/icons.mjs';
import { buildTravel, TT } from './src/travel.mjs';
import { buildNuskhe, NUSKHE_UI } from './src/nuskhe-build.mjs';
import { buildSehat, SEHAT_UI, SEHAT_LANGS } from './src/sehat-build.mjs';
import { buildPaisa, PAISA_UI, PAISA_LANGS } from './src/paisa-build.mjs'; // 1 Jan 2027: /paisa/ money guides
import { buildJeevani, JEEVANI_UI, JEEVANI_LANGS } from './src/jeevani-build.mjs';
import { ICAL_MORE } from './src/islamic-cal-more.mjs'; // 2 Jan 2027: /islamic-calendar/ 1448 dates, why dates differ, FAQ
import { buildNamazWaqt } from './src/namaz-waqt.mjs'; // 2 Jan 2027: /namaz-time/waqt/ guide (when each namaz starts and ends, methods worldwide) // 1 Jan 2027: /jeevan-parichay/ poet and writer life sketches for board exams
import { buildRegionalWishes, RLANGS } from './src/regional-wishes-build.mjs';
import { buildSurya } from './src/surya.mjs';
import { buildCreatorGuide } from './src/creator-guide.mjs';
import { buildTithi } from './src/tithi-pages.mjs';
import { buildHolidays, HOLIDAYS_NAV, holidayYear } from './src/holidays.mjs';
import { aboutPage } from './src/about.mjs';
import { editorialPage, EDITORIAL } from './src/editorial.mjs';
import { NIBANDH_GUIDE } from './src/nibandh-guide.mjs';
import { POLICY } from './src/policies.mjs';
import { buildSarkari, SARKARI_NAV } from './src/sarkari-guide.mjs';
import { buildKaise, KAISE_NAV, KAISE_LIST, kaiseLinks } from './src/kaise-karein.mjs';
import { buildPranayam, PRANAYAM_NAV } from './src/pranayam.mjs';
import { buildAaj, AAJ_NAV } from './src/aaj.mjs';
import { GROUPS as BDAY, UI as BDAY_UI } from './src/birthday-pairs.mjs';
import { RELS as BDAY_RELS1 } from './src/birthday-relations.mjs';
import { RELS2 as BDAY_RELS2 } from './src/birthday-relations2.mjs';
import { RELS3 as BDAY_RELS3 } from './src/birthday-relations3.mjs';
import { RELS4A as BDAY_RELS4A } from './src/birthday-relations4a.mjs';
import { RELS4B as BDAY_RELS4B } from './src/birthday-relations4b.mjs';
const BDAY_RELS = [...BDAY_RELS1, ...BDAY_RELS2, ...BDAY_RELS3, ...BDAY_RELS4A, ...BDAY_RELS4B]; // part 2 (13 Dec 2026): bhabhi, jiju, dada-dadi, nana-nani, teacher; part 3 (14 Dec): boss, saas-sasur, baby; part 4 (1 Jan 2027): love, chacha-chachi, mama-mami, bua-mausi
import { ARELS as ANNIV_RELS } from './src/anniversary-relations.mjs';
import { NYRELS, NYREL_UI, NYREL_NEXT } from './src/newyear-relations.mjs';
import { LOVE_PAGES, LOVE_SECTIONS, LOVE_UI, LOVE_LINK, LOVE_NEXT, lovePath, loveCount } from './src/love-wishes.mjs'; // 25 Dec 2026: /wishes/good-night/love/ + /wishes/good-morning/love/
import { PAIRS, PAIR_UI, pairCount, WISH_TITLES } from './src/wish-pairs.mjs';
import { DESC_JAN as DESC_J1, WISH_LINKS_JAN as LINKS_J1 } from './src/wishes-jan.mjs';
const DESC_JAN = { ...DESC_J1 }, WISH_LINKS_JAN = { ...LINKS_J1 }; // + later wish modules (14 Dec)
import { DESC_JAN2, WISH_LINKS_JAN2 } from './src/wishes-jan2.mjs';
Object.assign(DESC_JAN, DESC_JAN2); Object.assign(WISH_LINKS_JAN, WISH_LINKS_JAN2);
import { DESC_EXAM, WISH_LINKS_EXAM } from './src/wishes-exam.mjs';
Object.assign(DESC_JAN, DESC_EXAM); Object.assign(WISH_LINKS_JAN, WISH_LINKS_EXAM);
import { DESC_MAR, WISH_LINKS_MAR } from './src/wishes-mar.mjs';
import { DESC_WED, WISH_LINKS_WED } from './src/wishes-wedding.mjs';
Object.assign(DESC_JAN, DESC_MAR, DESC_WED); Object.assign(WISH_LINKS_JAN, WISH_LINKS_MAR, WISH_LINKS_WED);
import { DESC_VAL, WISH_LINKS_VAL } from './src/wishes-valentine.mjs';
Object.assign(DESC_JAN, DESC_VAL); Object.assign(WISH_LINKS_JAN, WISH_LINKS_VAL);
import { buildNumberWords, browserScript as nwScript, NW_NAV } from './src/numwords.mjs';
import { buildDesiNaap, DN_NAV } from './src/desi-naap.mjs';
import { buildRto, RTO_NAV } from './src/rto.mjs';
import { RTO_OFFICE } from './src/rto-office-info.mjs';
import { buildWorld, loadRates, WORLD_NAV } from './src/world.mjs';
import { buildCurrencyCompare, loadAllRates } from './src/currency-compare.mjs';
import { midnightWidget } from './src/call-india.mjs';
import { buildSunCompare, SC_NAV } from './src/sun-compare.mjs';
import { buildConstruction, CC_NAV } from './src/construction.mjs';
import { buildSolar, SOLAR_NAV, INV_NAV } from './src/solar.mjs';
import { buildBanglaTarikh, BT_NAV } from './src/bangla-tarikh.mjs';
import { llmsSections, llmsFull } from './src/llms-extra.mjs';
const FX = await loadRates(); // daily currency rates (cached in src/fx-cache.json)
const FX_ALL = await loadAllRates(); // all currencies vs USD for /currency/compare/ (cached in src/fx-all-cache.json)
import { CAL_YEAR, MONTH_SLUGS as SLUG_M, NATIONAL, HOLIDAY_SLUGS, WDS, CT, hijriStarts } from './src/calendar.mjs';
import { MONTH_MORE, MONTH_MORE_H } from './src/calendar-more.mjs';
import { calGuide } from './src/calendar-guide.mjs';
import { FF_DEEP, FF_DEEP_H } from './src/fullforms-deep.mjs'; // 29 Dec: in-detail text for the top full forms
import { FF_FAQ } from './src/fullforms-faq.mjs'; // Search P4: own FAQ on top full-form pages // Search P5: Jan/Feb 2027 holiday guide
import { KIDS_EXTRA, KIDS_EXTRA_H } from './src/kids-extra.mjs';
import { ntCard } from './src/nt-card.mjs';
import { kidsChildExtra } from './src/kids-letters.mjs';
import { hubExtraHtml } from './src/hub-extra.mjs';
import { releases, isLive, todayIST } from './src/releases.mjs';
import { YIS_YEAR, YIS_CATS, YIS_UI, OFFICIAL_URL as YIS_URL, CHECKED as YIS_CHECKED } from './src/year-in-search.mjs';
// Scheduled pages (src/releases.mjs) stay out of the build until their day
const games = allGames.filter((g) => isLive(`game:${g.slug}`));
const stories = allStories.filter((st) => isLive(`story:${st.slug}`));
const heldGames = allGames.filter((g) => !isLive(`game:${g.slug}`)).map((g) => g.slug);
const heldStories = allStories.filter((st) => !isLive(`story:${st.slug}`)).map((st) => st.slug);
// Festival guides can be scheduled too ('festival:<slug>'); held ones get no page, card, list row or sitemap URL
const festivals = allFestivals.filter((f) => isLive(`festival:${f.slug}`));
const heldFestivals = allFestivals.filter((f) => !isLive(`festival:${f.slug}`)).map((f) => f.slug);
// Free tools (/tools/<slug>/): the section, its menu link and its Privacy Policy paragraph appear only once a tool is live
const tools = allTools.filter((tl) => isLive(`tool:${tl.slug}`));
const NAAM_LIVE = isLive('page:naam-wali-image');
const SHAADI_LIVE = isLive('page:shaadi-card');
const PAHELI_LIVE = isLive('page:paheliyan');
const TIME_INDIA_LIVE = isLive('page:time-india'); // W5: /time/india/ "India time now" (user 3 Dec 2026)
const WORLD_NAMAZ_LIVE = isLive('page:world-namaz'); // W1: namaz + Ramzan 2027 for 32 world cities (user 3 Dec 2026)
const HOLIDAYS_LIVE = isLive('page:holidays'); // /holidays/<year>/ (user 2 Dec 2026)
const HOL_Y = holidayYear(todayIST());
const SPEECHES = allSpeeches.filter((sp) => isLive(`speech:${sp.slug}`));
const ESSAYS = allEssays.filter((e) => isLive(`nibandh:${e.slug}`));
const KHEL = allRules.filter((r) => isLive(`game:${r.slug}`)); // rules page goes live with its game
const CALCS = allCalculators.filter((c) => isLive(`calc:${c.slug}`));
const BABY_LIVE = isLive('page:naam');
const FF_LIVE = isLive('page:full-form');
const YIS_LIVE = isLive(`page:year-in-search-${YIS_YEAR}`); // K2: held until Google's list is filled in
const heldTools = allTools.filter((tl) => !isLive(`tool:${tl.slug}`)).map((tl) => tl.slug);
import * as islamic from './src/islamic.mjs';
import { ui } from './src/i18n/ui.mjs';

const SITE = 'https://nextgrade.in';
const NAME = 'NextGrade';
const ADSENSE = 'ca-pub-4135041725422483';
// Cloudflare Web Analytics (cookieless, no personal data). Paste the site token from
// Cloudflare dashboard → Analytics & Logs → Web Analytics → nextgrade.in → "Manage site" JS snippet.
// Empty = off. When set, the beacon is added to every HTML page in docs/ (site pages, games, wishes).
const CF_BEACON = process.env.CF_BEACON || '3c79c0e96af3466f826210eb91f124a0';
// Google Analytics 4 (property "NextGrade site"): counts unique users. Set GA_ID='' to turn it off.
const GA_ID = process.env.GA_ID ?? 'G-NJ43J91EBJ';
const CONTACT = 'contact@nextgrade.in';
const OUT = 'docs';
const TODAY = new Date().toISOString().slice(0, 10);
// Cache-busting: every build gets a new ?v= on CSS/JS, so browsers never mix new HTML with an old stylesheet.
const V = Date.now().toString(36);

const ALL_LANGS = [
  { code: 'hi', prefix: '', html: 'hi', hreflang: 'hi', game: 'hi' },
  { code: 'en', prefix: '/en', html: 'en', hreflang: 'en', game: 'en' },
  { code: 'hinglish', prefix: '/hinglish', html: 'hi-Latn', hreflang: 'hi-Latn', game: 'hinglish' },
  { code: 'bn', prefix: '/bn', html: 'bn', hreflang: 'bn', game: 'bn' },
];

const content = { hi: {} };
await Promise.all(
  ALL_LANGS.filter((l) => l.code !== 'hi' && existsSync(`src/i18n/${l.code}.mjs`)).map((l) =>
    import(`./src/i18n/${l.code}.mjs`).then((m) => {
      content[l.code] = m;
    }),
  ),
);
const LANGS = ALL_LANGS.filter((l) => content[l.code]);
// every game needs its name/description in each language, or the English page shows Hindi (user 30 Nov: Akshar Daud)
LANGS.filter((l) => l.code !== 'hi').forEach((l) => { const miss = allGames.filter((g) => !(content[l.code].games || {})[g.slug]).map((g) => g.slug); if (miss.length) console.warn(`⚠️  games without ${l.code} text: ${miss.join(', ')}`); });

rmSync(OUT, { recursive: true, force: true });
mkdirSync(join(OUT, 'assets'), { recursive: true });

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const firstSentence = (s) => (String(s).match(/^.*?[।.!?](\s|$)/) || [s])[0].trim();


// Home: "New and trending" links (user 24 Nov: new pages should be linked from the home page for Google)
const HOME_NEW = [
  // Search 20 Dec: 5.2 k impressions, board exams from 16 Feb; page is hi + en only (hinglish → hi page, bn: hidden)
  ['/board-exam/cbse-class-12-date-sheet-2027/', '📝', { hi: 'CBSE 12वीं डेट शीट 2027 + कितने दिन बाक़ी', en: 'CBSE Class 12 date sheet 2027 + days left', hinglish: 'CBSE 12th date sheet 2027 + kitne din baaki', bn: '' }, true, { hinglish: '/board-exam/cbse-class-12-date-sheet-2027/', bn: null }],
  [`/holidays/${HOL_Y}/`, '🗓️', { hi: `छुट्टियों की लिस्ट ${HOL_Y} (सरकारी + प्राइवेट)`, en: `Holiday list ${HOL_Y} (govt + private)`, hinglish: `Holiday list ${HOL_Y} (sarkari + private)`, bn: `ছুটির তালিকা ${HOL_Y} (সরকারি + প্রাইভেট)` }, true],
  ['/bangla-tarikh/', '📅', { hi: 'आज की बांग्ला तारीख़', en: 'Bangla date today', hinglish: 'Aaj ki Bangla tarikh', bn: 'আজকের বাংলা তারিখ' }, true],
  ['/solar-calculator/', '☀️', { hi: 'सोलर कैलकुलेटर + सब्सिडी', en: 'Solar calculator + subsidy', hinglish: 'Solar calculator + subsidy', bn: 'সোলার ক্যালকুলেটর + ভর্তুকি' }, true],
  ['/ghar-banane-ka-kharcha/', '🏠', { hi: 'घर बनाने का ख़र्च कैलकुलेटर', en: 'House construction cost', hinglish: 'Ghar banane ka kharcha', bn: 'বাড়ি তৈরির খরচ' }, true],
  ['/sunrise-sunset/', '🌅', { hi: 'किस शहर में सूरज पहले उगता है', en: 'Sunrise time: compare cities', hinglish: 'Kis sheher mein suraj pehle ugta', bn: 'কোন শহরে সূর্য আগে ওঠে' }, true],
  ['/currency/aed-to-inr/', '💱', { hi: 'आज का दिरहम/रियाल रेट', en: 'Dirham/Riyal to INR today', hinglish: 'Aaj ka Dirham/Riyal rate', bn: 'আজকের দিরহাম/রিয়াল রেট' }, true],
  ['/time/dubai/', '🕐', { hi: 'दुबई/सऊदी में अभी कितना बजा', en: 'Time in Dubai/Saudi now', hinglish: 'Dubai mein abhi kitna baja', bn: 'দুবাইয়ে এখন কটা বাজে' }, true],
  ['/rto/', '🚗', { hi: 'RTO कोड — गाड़ी नंबर कहाँ का', en: 'RTO codes — where is a number from', hinglish: 'RTO code — gaadi number kahan ka', bn: 'RTO কোড — গাড়ির নম্বর কোথাকার' }, true],
  ['/desi-naap/1-tola-in-gram/', '⚖️', { hi: '1 तोला कितने ग्राम', en: '1 tola in grams', hinglish: '1 tola kitne gram', bn: '১ ভরি কত গ্রাম' }, true],
  ['/number-in-words/', '🔢', { hi: 'नंबर शब्दों में (चेक)', en: 'Number to words (cheque)', hinglish: 'Number in words', bn: 'সংখ্যা কথায়' }, true],
  ['/calculator/percentage/', '%', { hi: 'प्रतिशत कैलकुलेटर (GST, छूट, नंबर)', en: 'Percentage calculator (GST, discount, marks)', hinglish: 'Percentage calculator (GST, discount, marks)', bn: 'শতাংশ ক্যালকুলেটর (GST, ছাড়, নম্বর)' }, true],
  ['/aaj/', '☀️', { hi: 'आज का दिन + शुभ प्रभात इमेज', en: 'Today + Good Morning image', hinglish: 'Aaj ka din + Good Morning image', bn: 'আজকের দিন + শুভ সকাল ছবি' }, true],
  ['/pranayam/', '🧘', { hi: 'प्राणायाम — साथ-साथ करें', en: 'Pranayama — breathe along', hinglish: 'Pranayam — saath karo', bn: 'প্রাণায়াম — সঙ্গে করুন' }, true],
  ['/sarkari-guide/', '🏛️', { hi: 'सरकारी गाइड: आधार, PAN, आयुष्मान', en: 'Govt guides: Aadhaar, PAN, Ayushman', hinglish: 'Sarkari guide: Aadhaar, PAN, Ayushman', bn: 'সরকারি গাইড: আধার, PAN, আয়ুষ্মান' }, true],
  ['/ekadashi/', '🙏', { hi: 'एकादशी कब है', en: 'Ekadashi dates', hinglish: 'Ekadashi kab hai', bn: 'একাদশী কবে' }, true],
  ['/purnima/', '🌕', { hi: 'पूर्णिमा कब है', en: 'Purnima dates', hinglish: 'Purnima kab hai', bn: 'পূর্ণিমা কবে' }, true],
  ['/creator-guide/', '🎬', { hi: 'YouTube से कमाई कैसे करें', en: 'How to earn from YouTube', hinglish: 'YouTube se kamai kaise karein', bn: 'YouTube থেকে আয় কীভাবে' }, true],
  ['/surya-namaskar/', '☀️', { hi: 'सूर्य नमस्कार — साथ-साथ करें', en: 'Surya Namaskar — follow along', hinglish: 'Surya Namaskar — saath karo', bn: 'সূর্য নমস্কার — সঙ্গে করুন' }, true],
  ['/nuskhe/sardi/', '❄️', { hi: 'सर्दी के घरेलू नुस्खे', en: 'Winter home remedies', hinglish: 'Sardi ke gharelu nuskhe', bn: 'শীতের ঘরোয়া টোটকা' }, true],
  ['/ghoomne-ki-jagah/december/', '🧳', { hi: 'दिसंबर में घूमने की जगहें', en: 'Places to visit in December', hinglish: 'December mein ghumne ki jagah', bn: 'ডিসেম্বরে বেড়ানোর জায়গা' }, true],
  ['/tools/photo-frame/', '🖼️', { hi: 'नए साल का फ़ोटो फ़्रेम', en: 'New Year photo frame', hinglish: 'New Year photo frame', bn: 'নববর্ষের ফটো ফ্রেম' }, false],
  ['/mausam/', '🌦️', { hi: 'आज का मौसम', en: 'Weather today', hinglish: 'Aaj ka mausam', bn: 'আজকের আবহাওয়া' }, true],
  ['/calendar/2027/', '📅', { hi: 'कैलेंडर 2027', en: 'Calendar 2027', hinglish: 'Calendar 2027', bn: 'ক্যালেন্ডার ২০২৭' }, true],
  ['/tools/marriage-biodata/', '💍', { hi: 'शादी का बायोडाटा', en: 'Marriage Biodata Maker', hinglish: 'Marriage Biodata', bn: 'বিয়ের বায়োডাটা' }, false],
  ['/shaadi-card/', '💌', { hi: 'शादी का कार्ड', en: 'Wedding Card Maker', hinglish: 'Shaadi Card', bn: 'বিয়ের কার্ড' }, true],
  ['/calculator/income-tax/', '🧾', { hi: 'इनकम टैक्स कैलकुलेटर 2026-27', en: 'Income Tax Calculator 2026-27', hinglish: 'Income Tax Calculator 2026-27', bn: 'ইনকাম ট্যাক্স ক্যালকুলেটর' }, true],
  ['/calculator/salary/', '💼', { hi: 'इन-हैंड सैलरी कैलकुलेटर', en: 'In-hand Salary Calculator', hinglish: 'In-hand Salary Calculator', bn: 'ইন-হ্যান্ড স্যালারি' }, true],
  ['/calculator/8th-pay-commission/', '🏛️', { hi: '8वाँ वेतन आयोग कैलकुलेटर', en: '8th Pay Commission Calculator', hinglish: '8th Pay Commission Calculator', bn: 'অষ্টম বেতন কমিশন' }, true],
  ['/speech/republic-day/', '🇮🇳', { hi: '26 जनवरी भाषण', en: 'Republic Day Speech', hinglish: '26 January Speech', bn: 'প্রজাতন্ত্র দিবসের বক্তৃতা' }, true],
  ['/speech/christmas/', '🎄', { hi: 'क्रिसमस पर भाषण', en: 'Christmas Speech', hinglish: 'Christmas par Bhashan', bn: 'বড়দিনের বক্তৃতা' }, true],
  ['/nibandh/christmas/', '📝', { hi: 'क्रिसमस पर निबंध', en: 'Essay on Christmas', hinglish: 'Christmas par Nibandh', bn: 'বড়দিন রচনা' }, true],
  ['/speech/new-year/', '🎆', { hi: 'नए साल पर भाषण', en: 'New Year Speech', hinglish: 'Naye Saal par Bhashan', bn: 'নববর্ষের বক্তৃতা' }, true],
  ['/nibandh/new-year/', '📝', { hi: 'नए साल पर निबंध', en: 'Essay on New Year', hinglish: 'Naye Saal par Nibandh', bn: 'নববর্ষ রচনা' }, true],
  ['/tools/bijoy/', '🔡', { hi: 'Bijoy ↔ Unicode (बांग्ला)', en: 'Bijoy ↔ Unicode (Bangla)', hinglish: 'Bijoy ↔ Unicode (Bangla)', bn: 'বিজয় ↔ ইউনিকোড' }, false],
  ['/tools/krutidev/', '🔤', { hi: 'Krutidev ↔ Unicode', en: 'Krutidev ↔ Unicode', hinglish: 'Krutidev ↔ Unicode', bn: 'Krutidev ↔ Unicode' }, false],
];
// Home quick tiles (design refresh 25 Nov 2026): the most used things, app-launcher style
// Home is kept short (ChatGPT + our audit 29 Nov: home showed everything at once, ~15 phone screens): a few of each, then "see all"
const HOME_ALL = {
  hi: { fest: 'सभी त्योहार और तारीख़ें', games: (n) => `सभी ${n} गेम्स`, wishes: 'सभी शुभकामनाएँ', apps: 'सभी ऐप्स' },
  en: { fest: 'All festivals and dates', games: (n) => `All ${n} games`, wishes: 'All wishes', apps: 'All apps' },
  hinglish: { fest: 'Saare tyohaar aur tareekh', games: (n) => `Saare ${n} games`, wishes: 'Saari shubhkamnayein', apps: 'Saare apps' },
  bn: { fest: 'সব উৎসব আর তারিখ', games: (n) => `সব ${n}টি গেম`, wishes: 'সব শুভেচ্ছা', apps: 'সব অ্যাপ' },
};
const HOME_TILES = [
  ['/mausam/', 'cloud-sun', 'b', { hi: 'मौसम', en: 'Weather', hinglish: 'Mausam', bn: 'আবহাওয়া' }, true],
  ['/wishes/', 'sparkles', 'p', { hi: 'शुभकामनाएँ', en: 'Wishes', hinglish: 'Wishes', bn: 'শুভেচ্ছা' }, true], // user 15 Dec: Wishes tile after Mausam
  ['/tools/image-compress/', 'image-down', 'o', { hi: 'फ़ोटो KB कम', en: 'Photo to KB', hinglish: 'Photo KB kam', bn: 'ছবি KB কম' }, false],
  ['/tools/pdf-compress/', 'file-down', 'r', { hi: 'PDF छोटा', en: 'PDF compress', hinglish: 'PDF chhota', bn: 'PDF ছোট' }, false],
  ['/tools/passport-photo/', 'contact', 'p', { hi: 'पासपोर्ट फ़ोटो', en: 'Passport photo', hinglish: 'Passport photo', bn: 'পাসপোর্ট ছবি' }, false],
  ['/tools/marriage-biodata/', 'gem', 'r', { hi: 'बायोडाटा', en: 'Biodata', hinglish: 'Biodata', bn: 'বায়োডাটা' }, false],
  ['/calculator/', 'calculator', 'g', { hi: 'कैलकुलेटर', en: 'Calculators', hinglish: 'Calculator', bn: 'ক্যালকুলেটর' }, true],
  ['/kahani/', 'book-open', 'o', { hi: 'कहानियाँ', en: 'Stories', hinglish: 'Kahaniyan', bn: 'গল্প' }, true],
  ['/kids/', 'baby', 'b', { hi: 'बच्चों की पढ़ाई', en: 'Kids learning', hinglish: 'Bachchon ki padhai', bn: 'ছোটদের পড়া' }, true],
  ['/wish-card/', 'gift', 'r', { hi: 'बधाई कार्ड', en: 'Wish card', hinglish: 'Wish card', bn: 'শুভেচ্ছা কার্ড' }, true],
  ['/games/', 'gamepad-2', 'p', { hi: 'गेम्स', en: 'Games', hinglish: 'Games', bn: 'গেম' }, true],
  ['/nibandh/', 'pen-line', 'g', { hi: 'निबंध', en: 'Essays', hinglish: 'Nibandh', bn: 'রচনা' }, true],
  ['/festivals/', 'flame', 'o', { hi: 'त्योहार', en: 'Festivals', hinglish: 'Tyohaar', bn: 'উৎসব' }, true],
];
const HERO = {
  hi: { h: 'रोज़ के काम की हर चीज़ — एक जगह, फ़्री', q: 'क्या ढूँढ रहे हैं? जैसे: फ़ोटो 20KB, पटना मौसम, निबंध…', none: 'कुछ नहीं मिला — दूसरा शब्द लिखकर देखें।' },
  en: { h: 'Everything for every day — in one place, free', q: 'What do you need? e.g. photo 20KB, Delhi weather, essay…', none: 'Nothing found — try another word.' },
  hinglish: { h: 'Roz ke kaam ki har cheez — ek jagah, free', q: 'Kya dhoondh rahe ho? jaise: photo 20KB, Patna mausam, nibandh…', none: 'Kuch nahi mila — doosra shabd likh kar dekho.' },
  bn: { h: 'রোজকার কাজের সব কিছু — এক জায়গায়, ফ্রি', q: 'কী খুঁজছেন? যেমন: ছবি 20KB, কলকাতা আবহাওয়া, রচনা…', none: 'কিছু পাওয়া গেল না — অন্য শব্দ লিখে দেখুন।' },
};
const HOME_BADGES = { hi: ['✓ 100% फ़्री', '✓ बिना login', '✓ हिंदी · English · বাংলা', '✓ फ़ोन पर'], en: ['✓ 100% free', '✓ No login', '✓ Hindi · English · Bangla', '✓ Made for phones'], hinglish: ['✓ 100% free', '✓ Bina login', '✓ Hindi · English · Bangla', '✓ Phone par'], bn: ['✓ ১০০% ফ্রি', '✓ লগইন ছাড়া', '✓ বাংলা · हिंदी · English', '✓ ফোনে'] };
const FOOT_COLS = [
  [{ hi: 'टूल्स', en: 'Tools', hinglish: 'Tools', bn: 'টুলস' }, [['/tools/card-print/', { hi: 'कार्ड प्रिंट (आधार, PAN)', en: 'Card print (Aadhaar, PAN)', hinglish: 'Card print (Aadhaar, PAN)', bn: 'কার্ড প্রিন্ট (আধার, PAN)' }, false], ['/tools/image-compress/', { hi: 'फ़ोटो KB कम करें', en: 'Compress photo to KB', hinglish: 'Photo KB kam karo', bn: 'ছবি KB কম' }, false], ['/tools/pdf-compress/', { hi: 'PDF छोटा करें', en: 'Compress PDF', hinglish: 'PDF chhota karo', bn: 'PDF ছোট করুন' }, false], ['/tools/passport-photo/', { hi: 'पासपोर्ट फ़ोटो', en: 'Passport photo', hinglish: 'Passport photo', bn: 'পাসপোর্ট ছবি' }, false], ['/calculator/', { hi: 'कैलकुलेटर', en: 'Calculators', hinglish: 'Calculators', bn: 'ক্যালকুলেটর' }], ['/mausam/', { hi: 'आज का मौसम', en: 'Weather today', hinglish: 'Aaj ka mausam', bn: 'আজকের আবহাওয়া' }], ['/ghoomne-ki-jagah/', { hi: 'घूमने की जगहें', en: 'Places to visit', hinglish: 'Ghoomne ki jagah', bn: 'বেড়ানোর জায়গা' }], ['/creator-guide/', { hi: 'क्रिएटर गाइड', en: 'Creator guide', hinglish: 'Creator guide', bn: 'ক্রিয়েটর গাইড' }], ['/sarkari-guide/', { hi: 'सरकारी गाइड', en: 'Government guides', hinglish: 'Sarkari guide', bn: 'সরকারি গাইড' }], ['/tools/', { hi: 'सभी टूल्स →', en: 'All tools →', hinglish: 'Sabhi tools →', bn: 'সব টুলস →' }]]],
  [{ hi: 'पढ़ाई', en: 'Learning', hinglish: 'Padhai', bn: 'পড়াশোনা' }, [['/nibandh/', { hi: 'निबंध', en: 'Essays', hinglish: 'Nibandh', bn: 'রচনা' }], ['/tools/jaadui-slate/', { hi: 'जादुई स्लेट', en: 'Magic Slate', hinglish: 'Jaadui Slate', bn: 'জাদু স্লেট' }, false], ['/speech/', { hi: 'भाषण', en: 'Speeches', hinglish: 'Bhashan', bn: 'বক্তৃতা' }], ['/kahani/', { hi: 'कहानियाँ', en: 'Stories', hinglish: 'Kahaniyan', bn: 'গল্প' }], ['/kids/', { hi: 'बच्चों की पढ़ाई', en: 'Kids learning', hinglish: 'Bachchon ki padhai', bn: 'ছোটদের পড়া' }], ['/nuskhe/', { hi: 'घरेलू नुस्खे', en: 'Home remedies', hinglish: 'Gharelu nuskhe', bn: 'ঘরোয়া টোটকা' }], ['/surya-namaskar/', { hi: 'सूर्य नमस्कार', en: 'Surya Namaskar', hinglish: 'Surya Namaskar', bn: 'সূর্য নমস্কার' }], ['/pranayam/', { hi: 'प्राणायाम', en: 'Pranayama', hinglish: 'Pranayam', bn: 'প্রাণায়াম' }]]],
  [{ hi: 'त्योहार', en: 'Festivals', hinglish: 'Tyohaar', bn: 'উৎসব' }, [['/wishes/', { hi: 'शुभकामनाएँ', en: 'Wishes', hinglish: 'Wishes', bn: 'শুভেচ্ছা' }], ['/festivals/', { hi: 'सभी त्योहार', en: 'All festivals', hinglish: 'Sabhi tyohaar', bn: 'সব উৎসব' }], ['/calendar/2027/', { hi: 'कैलेंडर 2027', en: 'Calendar 2027', hinglish: 'Calendar 2027', bn: 'ক্যালেন্ডার ২০২৭' }], ['/wish-card/', { hi: 'बधाई कार्ड', en: 'Wish card', hinglish: 'Wish card', bn: 'শুভেচ্ছা কার্ড' }], ['/aaj/', { hi: 'आज का दिन', en: 'Today', hinglish: 'Aaj ka din', bn: 'আজকের দিন' }], ['/ekadashi/', { hi: 'एकादशी कब है', en: 'Ekadashi dates', hinglish: 'Ekadashi kab hai', bn: 'একাদশী কবে' }], ['/purnima/', { hi: 'पूर्णिमा / अमावस्या', en: 'Purnima / Amavasya', hinglish: 'Purnima / Amavasya', bn: 'পূর্ণিমা / অমাবস্যা' }]]],
  [{ hi: 'खेल और ऐप', en: 'Games and apps', hinglish: 'Games aur apps', bn: 'গেম আর অ্যাপ' }, [['/games/', { hi: 'ऑनलाइन गेम्स', en: 'Online games', hinglish: 'Online games', bn: 'অনলাইন গেম' }], ['https://desi-games.nextgrade.in/', { hi: 'देसी गेम्स ऐप', en: 'Desi Games app', hinglish: 'Desi Games app', bn: 'দেশি গেমস অ্যাপ' }, false], ['https://nanhe-taare.nextgrade.in/', { hi: 'नन्हे तारे (बच्चों का ऐप)', en: 'Nanhe Taare (kids app)', hinglish: 'Nanhe Taare (bachchon ka app)', bn: 'নন্হে তারে (শিশুদের অ্যাপ)' }, false], ['https://hisab.nextgrade.in/', { hi: 'हिसाब किताब ऐप', en: 'Hisab Kitab app', hinglish: 'Hisab Kitab app', bn: 'হিসাব কিতাব অ্যাপ' }, false], ['https://wishes.nextgrade.in/?from=nextgrade', { hi: 'विश ड्रॉप ऐप', en: 'Wish Drop app', hinglish: 'Wish Drop app', bn: 'উইশ ড্রপ অ্যাপ' }, false], ['/apps/', { hi: 'ऐप्स', en: 'Apps', hinglish: 'Apps', bn: 'অ্যাপ' }]]],
];
// Meta descriptions over ~160 characters get cut by Google mid-word: end at the last full sentence that fits
// (the date sentence always comes first on festival pages), else at a word with "…" (1 Dec 2026 review).
const clipDesc = (s, n = 160) => {
  if (s.length <= n) return s;
  const cut = s.slice(0, n + 1), i = Math.max(cut.lastIndexOf('। '), cut.lastIndexOf('. '), cut.lastIndexOf('? '), cut.lastIndexOf('! '));
  return i > 70 ? cut.slice(0, i + 1) : `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,;:—–-]+$/, '')}…`;
};
// Hindi–English wish pairs block for wish and festival pages (src/wish-pairs.mjs)
// Birthday-by-relation pages (2 Dec 2026)
const BREL_UI = {
  hi: { wishesH: (n) => `${n} के लिए जन्मदिन की शुभकामनाएँ (हिंदी + English)`, wishesNav: 'शुभकामनाएँ', wishesP: 'हर संदेश हिंदी और English दोनों में — "दोनों कॉपी करें" दबाएँ और WhatsApp पर भेजें। नाम जोड़ना न भूलें।', statusH: 'स्टेटस के लिए छोटी लाइनें', shayariH: 'जन्मदिन की शायरी', tipsH: 'अपना संदेश लिखने के टिप्स', cta: 'नाम और फ़ोटो के साथ जन्मदिन का कार्ड बनाएँ', otherH: 'दूसरे रिश्तों के लिए जन्मदिन की शुभकामनाएँ', allLink: 'सभी बर्थडे विश', allH: 'हर रिश्ते के लिए अलग पेज (25+ शुभकामनाएँ)', more: (n) => `${n} के लिए 25+ और शुभकामनाएँ →` },
  en: { wishesH: (n) => `Birthday wishes for ${n} (Hindi + English)`, wishesNav: 'Wishes', wishesP: 'Every message in both Hindi and English — press "Copy both" and send it on WhatsApp. Do not forget to add the name.', statusH: 'Short lines for status', shayariH: 'Birthday shayari', tipsH: 'Tips for writing your own message', cta: 'Make a birthday card with a name and photo', otherH: 'Birthday wishes for other relations', allLink: 'All birthday wishes', allH: 'A page for every relation (25+ wishes each)', more: (n) => `25+ more wishes for ${n} →` },
  hinglish: { wishesH: (n) => `${n} ke liye Birthday Wishes (Hindi + English)`, wishesNav: 'Wishes', wishesP: 'Har message Hindi aur English dono mein — "Dono copy karein" dabayein aur WhatsApp par bhejein. Naam jodna na bhoolein.', statusH: 'Status ke liye chhoti lines', shayariH: 'Birthday shayari', tipsH: 'Apna message likhne ke tips', cta: 'Naam aur photo ke saath birthday card banayein', otherH: 'Doosre rishton ke liye birthday wishes', allLink: 'Saari birthday wishes', allH: 'Har rishte ke liye alag page (25+ wishes)', more: (n) => `${n} ke liye 25+ aur wishes →` },
  bn: { wishesH: (n) => `${n}-র জন্মদিনের শুভেচ্ছা (হিন্দি + English)`, wishesNav: 'শুভেচ্ছা', wishesP: 'প্রতিটি বার্তা হিন্দি আর English দুটোতেই — "দুটোই কপি করুন" টিপে WhatsApp-এ পাঠান। নাম যোগ করতে ভুলবেন না।', statusH: 'স্ট্যাটাসের জন্য ছোট লাইন', shayariH: 'জন্মদিনের শায়েরি', tipsH: 'নিজের বার্তা লেখার টিপস', cta: 'নাম আর ছবি দিয়ে জন্মদিনের কার্ড বানান', otherH: 'অন্য সম্পর্কের জন্য জন্মদিনের শুভেচ্ছা', allLink: 'সব জন্মদিনের শুভেচ্ছা', allH: 'প্রতিটি সম্পর্কের আলাদা পাতা (২৫+ শুভেচ্ছা)', more: (n) => `${n}-র জন্য আরও ২৫+ শুভেচ্ছা →` },
};
// Next steps after copying a wish (9 Dec 2026, GA: ~1.7 views per visitor) — all targets exist in 4 languages
const BREL_NEXT = {
  hi: ['जन्मदिन के लिए और', [['/naam-wali-image/birthday/', '🖼️ नाम वाली बर्थडे इमेज'], ['/calculator/age/', '🎂 उम्र कैलकुलेटर — कितने साल, महीने, दिन'], ['/kitne-din-baaki/', '⏳ जन्मदिन में कितने दिन बाक़ी']]],
  en: ['More for the birthday', [['/naam-wali-image/birthday/', '🖼️ Birthday image with a name'], ['/calculator/age/', '🎂 Age calculator — years, months, days'], ['/kitne-din-baaki/', '⏳ Days left until the birthday']]],
  hinglish: ['Birthday ke liye aur', [['/naam-wali-image/birthday/', '🖼️ Naam wali birthday image'], ['/calculator/age/', '🎂 Age calculator — kitne saal, mahine, din'], ['/kitne-din-baaki/', '⏳ Birthday mein kitne din baaki']]],
  bn: ['জন্মদিনের জন্য আরও', [['/naam-wali-image/birthday/', '🖼️ নাম লেখা জন্মদিনের ছবি'], ['/calculator/age/', '🎂 বয়স ক্যালকুলেটর — বছর, মাস, দিন'], ['/kitne-din-baaki/', '⏳ জন্মদিনের আর কত দিন বাকি']]],
};
// Anniversary-by-relation pages (13 Dec 2026, plan my-plans/traffic/PLAN-15-PAGES-2026-12-13.md)
const AREL_UI = {
  hi: { wishesH: (n) => `${n} के लिए सालगिरह की शुभकामनाएँ (हिंदी + English)`, wishesNav: 'शुभकामनाएँ', wishesP: 'हर संदेश हिंदी और English दोनों में — "दोनों कॉपी करें" दबाएँ और WhatsApp पर भेजें। नाम और साल (जैसे 10वीं सालगिरह) जोड़ना न भूलें।', statusH: 'स्टेटस के लिए छोटी लाइनें', shayariH: 'सालगिरह की शायरी', tipsH: 'अपना संदेश लिखने के टिप्स', cta: 'नाम और फ़ोटो के साथ सालगिरह का कार्ड बनाएँ', otherH: 'दूसरे रिश्तों के लिए सालगिरह की शुभकामनाएँ', allLink: 'सभी एनिवर्सरी विश', allH: 'हर रिश्ते के लिए अलग पेज (25+ शुभकामनाएँ)', more: (n) => `${n} के लिए 25+ और शुभकामनाएँ →` },
  en: { wishesH: (n) => `Anniversary wishes for ${n.toLowerCase()} (Hindi + English)`, wishesNav: 'Wishes', wishesP: 'Every message in both Hindi and English — press "Copy both" and send it on WhatsApp. Do not forget to add the names and the year (for example, 10th anniversary).', statusH: 'Short lines for status', shayariH: 'Anniversary shayari', tipsH: 'Tips for writing your own message', cta: 'Make an anniversary card with names and a photo', otherH: 'Anniversary wishes for other relations', allLink: 'All anniversary wishes', allH: 'A page for every relation (25+ wishes each)', more: (n) => `25+ more wishes for ${n.toLowerCase()} →` },
  hinglish: { wishesH: (n) => `${n} ke liye Anniversary Wishes (Hindi + English)`, wishesNav: 'Wishes', wishesP: 'Har message Hindi aur English dono mein — "Dono copy karein" dabayein aur WhatsApp par bhejein. Naam aur saal (jaise 10vin anniversary) jodna na bhoolein.', statusH: 'Status ke liye chhoti lines', shayariH: 'Anniversary shayari', tipsH: 'Apna message likhne ke tips', cta: 'Naam aur photo ke saath anniversary card banayein', otherH: 'Doosre rishton ke liye anniversary wishes', allLink: 'Saari anniversary wishes', allH: 'Har rishte ke liye alag page (25+ wishes)', more: (n) => `${n} ke liye 25+ aur wishes →` },
  bn: { wishesH: (n) => `${n}-র বিবাহবার্ষিকীর শুভেচ্ছা (হিন্দি + English)`, wishesNav: 'শুভেচ্ছা', wishesP: 'প্রতিটি বার্তা হিন্দি আর English দুটোতেই — "দুটোই কপি করুন" টিপে WhatsApp-এ পাঠান। নাম আর বছর (যেমন ১০তম বার্ষিকী) যোগ করতে ভুলবেন না।', statusH: 'স্ট্যাটাসের জন্য ছোট লাইন', shayariH: 'বিবাহবার্ষিকীর শায়েরি', tipsH: 'নিজের বার্তা লেখার টিপস', cta: 'নাম আর ছবি দিয়ে বিবাহবার্ষিকীর কার্ড বানান', otherH: 'অন্য সম্পর্কের জন্য বিবাহবার্ষিকীর শুভেচ্ছা', allLink: 'সব বিবাহবার্ষিকীর শুভেচ্ছা', allH: 'প্রতিটি সম্পর্কের আলাদা পাতা (২৫+ শুভেচ্ছা)', more: (n) => `${n}-র জন্য আরও ২৫+ শুভেচ্ছা →` },
};
const AREL_NEXT = {
  hi: ['सालगिरह के लिए और', [['/naam-wali-image/', '🖼️ नाम वाली इमेज बनाएँ'], ['/calculator/age/', '📅 शादी को कितने साल हुए — उम्र कैलकुलेटर'], ['/kitne-din-baaki/', '⏳ सालगिरह में कितने दिन बाक़ी'], ['/shaadi-card/', '💌 शादी का कार्ड बनाएँ']]],
  en: ['More for the anniversary', [['/naam-wali-image/', '🖼️ Make an image with a name'], ['/calculator/age/', '📅 How many years married — age calculator'], ['/kitne-din-baaki/', '⏳ Days left until the anniversary'], ['/shaadi-card/', '💌 Make a wedding card']]],
  hinglish: ['Anniversary ke liye aur', [['/naam-wali-image/', '🖼️ Naam wali image banayein'], ['/calculator/age/', '📅 Shaadi ko kitne saal hue — age calculator'], ['/kitne-din-baaki/', '⏳ Anniversary mein kitne din baaki'], ['/shaadi-card/', '💌 Shaadi card banayein']]],
  bn: ['বিবাহবার্ষিকীর জন্য আরও', [['/naam-wali-image/', '🖼️ নাম লেখা ছবি বানান'], ['/calculator/age/', '📅 বিয়ের কত বছর হলো — বয়স ক্যালকুলেটর'], ['/kitne-din-baaki/', '⏳ বার্ষিকীর আর কত দিন বাকি'], ['/shaadi-card/', '💌 বিয়ের কার্ড বানান']]],
};
const pairsBlock = (L, slug, name) => {
  const G = PAIRS[slug]; if (!G) return '';
  const [h, p, both] = slug === 'birthday' ? [BDAY_UI[L.code].h, BDAY_UI[L.code].p, BDAY_UI[L.code].both] : PAIR_UI[L.code](name, pairCount(slug));
  return `<h2>${esc(h)}</h2><p>${esc(p)}</p><p class="chips">${G.map(([k, hh]) => `<a class="tag" href="#wp-${k}">${esc(hh[L.code])}</a>`).join(' ')}</p>${G.map(([k, hh, list]) => `<h3 id="wp-${k}">${esc(hh[L.code])}</h3><ul class="wish-list">${list.map(([a, b]) => `<li><span${(slug === 'birthday' || slug === 'anniversary') && a.includes('\n') ? ' style="white-space:pre-line"' : ''}>${esc(a)}<br><i style="color:var(--muted)">${esc(b)}</i></span><span class="wl-acts"><button class="copy" type="button" data-copy="${esc(`${a}\n${b}`)}" data-done="${esc(ui[L.code].copied)}">${esc(both)}</button><button class="copy wa" type="button" data-wa>WhatsApp</button></span></li>`).join('')}</ul>${slug === 'anniversary' ? ANNIV_RELS.filter((r) => r.group === k).map((r) => `<p><a class="btn btn-ghost" href="${P(L, `/wishes/anniversary/${r.slug}/`)}">${esc(AREL_UI[L.code].more(r.name[L.code]))}</a></p>`).join('') : ''}${slug === 'birthday' ? BDAY_RELS.filter((r) => r.group === k).map((r) => `<p><a class="btn btn-ghost" href="${P(L, `/wishes/birthday/${r.slug}/`)}">${esc(BREL_UI[L.code].more(r.name[L.code]))}</a></p>`).join('') : ''}`).join('')}${slug === 'anniversary' ? `<h3>${esc(AREL_UI[L.code].allH)}</h3><p class="chips">${ANNIV_RELS.map((r) => `<a class="tag" href="${P(L, `/wishes/anniversary/${r.slug}/`)}">${r.emoji} ${esc(r.name[L.code])}</a>`).join(' ')}</p>` : ''}${slug === 'birthday' ? `<h3>${esc(BREL_UI[L.code].allH)}</h3><p class="chips">${BDAY_RELS.map((r) => `<a class="tag" href="${P(L, `/wishes/birthday/${r.slug}/`)}">${r.emoji} ${esc(r.name[L.code])}</a>`).join(' ')}</p>` : ''}`;
};
const HOME_NEW_H = { hi: '🆕 नया और ट्रेंडिंग', en: '🆕 New and trending', hinglish: '🆕 Naya aur trending', bn: '🆕 নতুন আর ট্রেন্ডিং' };
// Utility platform (user 24 Nov: "multi-purpose Indian utility platform — SEO accordingly"): tool categories,
// used by the /tools/ directory, the home page and the "more tools" block on every tool page.
const TOOL_CATS = [
  { id: 'pdf', emoji: '📄', name: { hi: 'PDF और डॉक्यूमेंट', en: 'PDF and documents', hinglish: 'PDF aur documents', bn: 'PDF আর ডকুমেন্ট' }, slugs: ['card-print', 'aadhaar-print', 'pan-card-print', 'voter-id-print', 'ayushman-card-print', 'pdf-compress', 'pdf-to-jpg', 'pdf-to-text', 'pdf-merge', 'pdf-page-number', 'watermark', 'jpg-to-pdf', 'doc-scanner', 'form-helper'] },
  { id: 'photo', emoji: '🖼️', name: { hi: 'फ़ोटो टूल्स', en: 'Photo tools', hinglish: 'Photo tools', bn: 'ছবির টুলস' }, slugs: ['passport-photo', 'photo-frame', 'photo-collage', 'image-compress', 'image-convert', 'image-resize', 'image-crop', 'photo-blur', 'bg-remover', 'signature-maker', 'sticker-maker', 'hair-tryon'] },
  { id: 'hindi', emoji: '⌨️', name: { hi: 'हिंदी, बांग्ला और टाइपिंग', en: 'Hindi, Bangla and typing', hinglish: 'Hindi, Bangla aur typing', bn: 'হিন্দি, বাংলা আর টাইপিং' }, slugs: ['image-to-text', 'hindi-typing', 'voice-typing', 'text-to-speech', 'word-counter', 'text-repeater', 'krutidev', 'bijoy', 'typing-test'] },
  { id: 'more', emoji: '🧩', name: { hi: 'और काम के टूल्स', en: 'More handy tools', hinglish: 'Aur kaam ke tools', bn: 'আরও কাজের টুলস' }, slugs: ['gst-invoice', 'visiting-card', 'unit-converter', 'roman-numerals', 'moonrise', 'password-generator', 'case-converter', 'timer', 'random-picker', 'tournament-fixture', 'cricket-scoreboard', 'resume-maker', 'rent-receipt', 'salary-slip', 'marriage-biodata', 'certificate-maker', 'tracing-worksheet', 'qr-maker', 'qr-scanner', 'barcode-maker', 'land-converter'] },
];
const toolsIn = (cat) => { const known = TOOL_CATS.flatMap((c) => c.slugs); return tools.filter((t) => cat.slugs.includes(t.slug) || (cat.id === 'more' && !known.includes(t.slug))); };
const MAKERS = [
  ['/shaadi-card/', '💌', { hi: 'शादी का कार्ड', en: 'Wedding card maker', hinglish: 'Shaadi card maker', bn: 'বিয়ের কার্ড' }],
  ['/naam-wali-image/', '🖼️', { hi: 'नाम वाली इमेज', en: 'Name on image', hinglish: 'Naam wali image', bn: 'নামের ছবি' }],
  ['/wish-card/', '💐', { hi: 'शुभकामना कार्ड', en: 'Wish card maker', hinglish: 'Wish card maker', bn: 'শুভেচ্ছা কার্ড' }],
  ['/calendar/2027/', '📅', { hi: 'कैलेंडर 2027', en: 'Calendar 2027', hinglish: 'Calendar 2027', bn: 'ক্যালেন্ডার ২০২৭' }],
  ['/mausam/', '🌦️', { hi: 'आज का मौसम (600+ शहर)', en: 'Weather today (600+ cities)', hinglish: 'Aaj ka mausam (600+ sheher)', bn: 'আজকের আবহাওয়া (৬০০+ শহর)' }],
];
const STUDY = [
  ['/nibandh/', '📝', { hi: 'निबंध', en: 'Essays', hinglish: 'Nibandh', bn: 'রচনা' }],
  ['/speech/', '🎤', { hi: 'भाषण', en: 'Speeches', hinglish: 'Bhashan', bn: 'বক্তৃতা' }],
  ['/kids/', '🧒', { hi: 'बच्चों की पढ़ाई (आवाज़ के साथ)', en: 'Kids learning with audio', hinglish: 'Bachchon ki padhai', bn: 'ছোটদের পড়া' }],
  ['/kahani/', '📚', { hi: 'कहानियाँ', en: 'Stories', hinglish: 'Kahaniyan', bn: 'গল্প' }],
];
const UT = {
  hi: { calcH: '🧮 कैलकुलेटर', makerH: '💌 कार्ड, इमेज और कैलेंडर', studyH: '🎓 पढ़ाई', homeH: '🧰 मुफ़्त टूल्स — सब फ़ोन में, बिना login', all: 'सारे टूल्स देखें →', relH: '🧰 और फ़्री टूल्स', allTools: 'सारे टूल्स' },
  en: { calcH: '🧮 Calculators', makerH: '💌 Cards, images and calendar', studyH: '🎓 Study', homeH: '🧰 Free tools — all on your phone, no login', all: 'See all tools →', relH: '🧰 More free tools', allTools: 'All tools' },
  hinglish: { calcH: '🧮 Calculators', makerH: '💌 Card, image aur calendar', studyH: '🎓 Padhai', homeH: '🧰 Free tools — sab phone mein, bina login', all: 'Saare tools dekho →', relH: '🧰 Aur free tools', allTools: 'Saare tools' },
  bn: { calcH: '🧮 ক্যালকুলেটর', makerH: '💌 কার্ড, ছবি আর ক্যালেন্ডার', studyH: '🎓 পড়াশোনা', homeH: '🧰 ফ্রি টুলস — সব ফোনে, লগইন ছাড়া', all: 'সব টুলস দেখো →', relH: '🧰 আরও ফ্রি টুলস', allTools: 'সব টুলস' },
};

// ---- Localised views of the content
const lf = (f, L) => {
  if (L.code === 'hi') return { name: f.nameHi, alt: f.nameEn, intro: f.introHi, when: f.whenHi, where: f.whereHi, sections: f.sections, wishes: f.wishesHi, wishes2: f.wishesEn, faq: f.faq, summary: f.enSummary };
  const t = content[L.code].festivals[f.slug];
  return {
    name: t.name,
    alt: L.code === 'bn' ? f.nameEn : f.nameHi,
    intro: t.intro,
    when: t.when,
    where: t.where,
    sections: t.sections,
    wishes: L.code === 'en' ? [...f.wishesEn, ...(t.moreWishes || [])] : t.wishes,
    wishes2: L.code === 'en' ? f.wishesHi : f.wishesEn,
    faq: t.faq,
    summary: [],
  };
};

const lw = (w, L) => {
  if (L.code === 'hi') return { name: w.nameHi, alt: w.nameEn, greet: w.greetHi, intro: w.introHi, about: w.aboutHi, summary: [w.aboutEn], wishes: w.wishesHi, wishes2: w.wishesEn, faq: w.faq };
  const t = content[L.code].wishes[w.slug];
  return {
    name: t.name,
    alt: L.code === 'bn' ? w.nameEn : w.nameHi,
    greet: t.greet,
    intro: t.intro,
    about: t.about,
    summary: [],
    wishes: L.code === 'en' ? [...w.wishesEn, ...(t.moreWishes || [])] : t.wishes,
    wishes2: L.code === 'en' ? w.wishesHi : w.wishesEn,
    faq: t.faq,
  };
};

const lgame = (g, L) => (L.code === 'hi' ? { name: g.name, desc: g.desc } : { ...g, ...content[L.code].games[g.slug] });
const lapp = (a, L) => {
  if (L.code === 'hi') return a;
  const t = (content[L.code].apps || {})[a.slug] || {};
  return { ...a, desc: t.desc || a.descEn, tag: t.tag || a.tag };
};

// ---- Page shell
const P = (L, path) => `${L.prefix}${path}`;
// Link to a section that exists only in some languages: same language if it has one, else English (Roman-script readers), else the first.
const PL = (L, langs, path) => P(langs.includes(L.code) ? L : LANGS.find((l) => l.code === (langs.includes('en') ? 'en' : langs[0])), path);
// Hub links for sections no menu or hub linked to (audit 2 Dec 2026: ~1,000 namaz-time / ramzan / dua / loan-emi / sip pages were reachable only from the sitemap).
const HUB_LINKS = {
  islamic: { hi: [['🕌 नमाज़ का समय (200 शहर)', '/namaz-time/'], ['🌙 रमज़ान 2027 सेहरी-इफ़्तार टाइम', '/ramzan/'], ['🤲 दुआएँ अर्थ सहित', '/dua/']], en: [['🕌 Namaz time today (200 cities)', '/namaz-time/'], ['🌙 Ramzan 2027 Sehri & Iftar time', '/ramzan/'], ['🤲 Duas with meaning', '/dua/']], hinglish: [['🕌 Aaj ka namaz time (200 shehar)', '/namaz-time/'], ['🌙 Ramzan 2027 sehri-iftar time', '/ramzan/'], ['🤲 Duaein matlab ke saath', '/dua/']], bn: [['🕌 আজকের নামাজের সময় (২০০ শহর)', '/namaz-time/'], ['🌙 রমজান ২০২৭ সেহরি ও ইফতার', '/ramzan/'], ['🤲 দোয়া অর্থসহ', '/dua/']] },
  money: { hi: [['🏠 लोन EMI टेबल (होम/पर्सनल लोन)', '/loan-emi/'], ['📈 SIP टेबल (हर महीने की रकम)', '/sip/'], ['🧾 सैलरी पर इनकम टैक्स', '/income-tax/']], en: [['🏠 Loan EMI tables (home / personal loan)', '/loan-emi/'], ['📈 SIP growth tables (per monthly amount)', '/sip/'], ['🧾 Income tax on every salary', '/income-tax/']] },
};
const hubLinks = (L, key, langs) => `<p class="chips no-print">${(HUB_LINKS[key][L.code] || HUB_LINKS[key].en).map(([t, h]) => `<a class="tag" href="${PL(L, langs, h)}">${esc(t)}</a>`).join(' ')}</p>`;
// Main menu, grouped (user, 21 Nov 2026: "header ko menu hierarchy wala banao", the flat list was too long).
// Each group is a <details> dropdown (works without JavaScript); a link only shows when its section is live.
const MENU_T = {
  hi: { stories: 'कहानियाँ', study: 'पढ़ाई', fest: 'त्योहार', games: 'गेम्स', tools: 'टूल्स', allStories: 'सभी कहानियाँ', panchatantra: 'पंचतंत्र', 'akbar-birbal': 'अकबर-बीरबल', 'tenali-raman': 'तेनाली राम', jataka: 'जातक कथाएँ', aesop: 'ईसप की कहानियाँ', 'lok-katha': 'लोक कथाएँ', nibandh: 'निबंध', speech: 'भाषण', paheli: 'पहेलियाँ', ff: 'फुल फॉर्म', naam: 'बच्चों के नाम', festivals: 'सभी त्योहार', dates: (y) => `त्योहार ${y} कब है`, wishes: 'शुभकामनाएँ', card: 'बधाई कार्ड', shaadiCard: 'शादी कार्ड', naamImg: 'नाम वाली इमेज', islamic: 'इस्लामी कैलेंडर', allGames: 'सभी गेम्स', khel: 'देसी खेलों के नियम', kids: 'सीखो-खेलो', kidsAll: 'सभी विषय', allTools: 'सभी टूल्स', calc: 'कैलकुलेटर', apps: 'ऐप्स', menu: 'मेनू', theme: 'डार्क / लाइट मोड' },
  en: { stories: 'Stories', study: 'Study', fest: 'Festivals', games: 'Games', tools: 'Tools', allStories: 'All stories', panchatantra: 'Panchatantra', 'akbar-birbal': 'Akbar-Birbal', 'tenali-raman': 'Tenali Raman', jataka: 'Jataka Tales', aesop: "Aesop's Fables", 'lok-katha': 'Folk Tales', nibandh: 'Essays', speech: 'Speeches', paheli: 'Riddles', ff: 'Full Forms', naam: 'Baby Names', festivals: 'All festivals', dates: (y) => `Festival dates ${y}`, wishes: 'Wishes', card: 'Wish Card', shaadiCard: 'Shaadi Card', naamImg: 'Name on image', islamic: 'Islamic calendar', allGames: 'All games', khel: 'Rules of desi games', kids: 'Learn & Play', kidsAll: 'All topics', allTools: 'All tools', calc: 'Calculators', apps: 'Apps', menu: 'Menu', theme: 'Dark / light mode' },
  hinglish: { stories: 'Kahaniyan', study: 'Padhai', fest: 'Tyohaar', games: 'Games', tools: 'Tools', allStories: 'Sabhi kahaniyan', panchatantra: 'Panchatantra', 'akbar-birbal': 'Akbar-Birbal', 'tenali-raman': 'Tenali Raman', jataka: 'Jataka Kathayein', aesop: 'Aesop ki Kahaniyan', 'lok-katha': 'Lok Kathayein', nibandh: 'Nibandh', speech: 'Bhashan', paheli: 'Paheliyan', ff: 'Full Forms', naam: 'Baby Names', festivals: 'Sabhi tyohaar', dates: (y) => `Tyohaar ${y} kab hai`, wishes: 'Wishes', card: 'Wish Card', shaadiCard: 'Shaadi Card', naamImg: 'Naam wali image', islamic: 'Islamic calendar', allGames: 'Sabhi games', khel: 'Desi khelon ke niyam', kids: 'Seekho-Khelo', kidsAll: 'Sabhi topics', allTools: 'Sabhi tools', calc: 'Calculators', apps: 'Apps', menu: 'Menu', theme: 'Dark / light mode' },
  bn: { stories: 'গল্প', study: 'পড়াশোনা', fest: 'উৎসব', games: 'গেম', tools: 'টুলস', allStories: 'সব গল্প', panchatantra: 'পঞ্চতন্ত্র', 'akbar-birbal': 'আকবর-বীরবল', 'tenali-raman': 'তেনালি রামন', jataka: 'জাতকের গল্প', aesop: 'ঈশপের গল্প', 'lok-katha': 'লোককথা', nibandh: 'রচনা', speech: 'বক্তৃতা', paheli: 'ধাঁধা', ff: 'ফুল ফর্ম', naam: 'শিশুর নাম', festivals: 'সব উৎসব', dates: (y) => `উৎসবের তারিখ ${y}`, wishes: 'শুভেচ্ছা', card: 'উইশ কার্ড', shaadiCard: 'বিয়ের কার্ড', naamImg: 'নামের ছবি', islamic: 'ইসলামি ক্যালেন্ডার', allGames: 'সব গেম', khel: 'দেশি খেলার নিয়ম', kids: 'শেখো-খেলো', kidsAll: 'সব বিষয়', allTools: 'সব টুলস', calc: 'ক্যালকুলেটর', apps: 'অ্যাপ', menu: 'মেনু', theme: 'ডার্ক / লাইট মোড' },
};
const menuFor = (L) => {
  const M = MENU_T[L.code];
  const groups = [
    [M.stories, [['/kahani/', M.allStories], ...['panchatantra', 'akbar-birbal', 'tenali-raman', 'jataka', 'aesop', 'lok-katha'].map((s) => [`/kahani/${s}/`, M[s]])]],
    [M.study, [...(ESSAYS.length ? [['/nibandh/', M.nibandh]] : []), ...(SPEECHES.length ? [['/speech/', M.speech]] : []), ...(JEEVANI_LANGS.includes(L.code) ? [['/jeevan-parichay/', JEEVANI_UI[L.code].menu]] : []), ...(PAHELI_LIVE ? [['/paheliyan/', M.paheli]] : []), ...(FF_LIVE ? [['/full-form/', M.ff]] : []), ...(BABY_LIVE ? [['/naam/', M.naam]] : []), ...Object.entries(VYAKARAN_NAV[L.code] || {}), ...(APP_NAV[L.code] ? [['/application/', APP_NAV[L.code]]] : [])]],
    [M.fest, [['/festivals/', M.festivals], [`/festivals/${LIST_YEAR}/`, M.dates(LIST_YEAR)], ['/kitne-din-baaki/', CD_NAV[L.code]], [`/calendar/${CAL_YEAR}/`, CT[L.code].nav], ...(HOLIDAYS_LIVE ? [[`/holidays/${HOL_Y}/`, HOLIDAYS_NAV[L.code](HOL_Y)]] : []), ['/bangla-tarikh/', BT_NAV[L.code]], ['/wishes/', M.wishes], ['/wish-card/', M.card], ...(SHAADI_LIVE ? [['/shaadi-card/', M.shaadiCard]] : []), ...(NAAM_LIVE ? [['/naam-wali-image/', M.naamImg]] : []), ['/islamic-calendar/', M.islamic]]],
    [M.games, [['/games/', M.allGames], ...(KHEL.length ? [['/khel/', M.khel]] : [])]],
    [M.kids, [['/kids/', M.kidsAll], ...KIDS_SETS.slice(0, 8).map((s) => [`/kids/${s.slug}/`, s.name[L.code] || s.name.en]), ['/tools/jaadui-slate/', { hi: 'जादुई स्लेट', en: 'Magic Slate', hinglish: 'Jaadui Slate', bn: 'জাদু স্লেট' }[L.code], true]]],
    [M.tools, [...(tools.length ? [['/tools/', M.allTools], ['/tools/card-print/', { hi: 'कार्ड प्रिंट (आधार, PAN)', en: 'Card print (Aadhaar, PAN)', hinglish: 'Card print (Aadhaar, PAN)', bn: 'কার্ড প্রিন্ট (আধার, PAN)' }[L.code], true]] : []), ...(CALCS.length ? [['/calculator/', M.calc]] : []), ['/mausam/', WT[L.code].nav], ['/sarkari-guide/', SARKARI_NAV[L.code]], ['/kaise-karein/', KAISE_NAV[L.code]], ['/number-in-words/', NW_NAV[L.code]], ['/desi-naap/', DN_NAV[L.code]], ['/ghar-banane-ka-kharcha/', CC_NAV[L.code]], ['/solar-calculator/', SOLAR_NAV[L.code]], ['/inverter-calculator/', INV_NAV[L.code]], ['/rto/', RTO_NAV[L.code]], ['/time/', WORLD_NAV[L.code][0]], ['/sunrise-sunset/', SC_NAV[L.code]], ['/currency/', WORLD_NAV[L.code][1]], ['/ghoomne-ki-jagah/', TT[L.code].nav], ['/nuskhe/', NUSKHE_UI[L.code].menu], ...(SEHAT_LANGS.includes(L.code) ? [['/sehat/', SEHAT_UI[L.code].menu]] : []), ...(PAISA_LANGS.includes(L.code) ? [['/paisa/', PAISA_UI[L.code].menu]] : []), ['/surya-namaskar/', { hi: 'सूर्य नमस्कार', en: 'Surya Namaskar', hinglish: 'Surya Namaskar', bn: 'সূর্য নমস্কার' }[L.code]], ['/pranayam/', PRANAYAM_NAV[L.code]], ['/apps/', M.apps]]],
  ];
  return groups.filter(([, items]) => items.length);
};
// "Sab kuch" menu (user 1 Jan 2027: design C — one button opens search + every category with its pages,
// phone and computer). Built from menuFor's live links plus wishes, sehat, sarkari and money groups.
const MEGA_T = {
  hi: { btn: 'सब कुछ', search: 'खोजें', g: ['शुभकामनाएँ', 'त्योहार और कैलेंडर', 'पढ़ाई', 'कहानियाँ', 'टूल्स और कैलकुलेटर', 'सेहत', 'सरकारी काम और पैसा', 'गेम्स और खेल', 'बच्चों के लिए', 'और'], bday: 'जन्मदिन की शुभकामनाएँ', anniv: 'शादी की सालगिरह', allWishes: 'सभी शुभकामनाएँ', mausam: 'मौसम', home: 'होम' },
  en: { btn: 'Everything', search: 'Search', g: ['Wishes', 'Festivals and calendar', 'Study', 'Stories', 'Tools and calculators', 'Health', 'Government work and money', 'Games and sports', 'For kids', 'More'], bday: 'Birthday wishes', anniv: 'Anniversary wishes', allWishes: 'All wishes', mausam: 'Weather', home: 'Home' },
  hinglish: { btn: 'Sab kuch', search: 'Search', g: ['Wishes', 'Tyohaar aur calendar', 'Padhai', 'Kahaniyan', 'Tools aur calculators', 'Sehat', 'Sarkari kaam aur paisa', 'Games aur khel', 'Bachchon ke liye', 'Aur'], bday: 'Birthday wishes', anniv: 'Anniversary wishes', allWishes: 'Sabhi wishes', mausam: 'Mausam', home: 'Home' },
  bn: { btn: 'সব কিছু', search: 'খুঁজুন', g: ['শুভেচ্ছা', 'উৎসব আর ক্যালেন্ডার', 'পড়াশোনা', 'গল্প', 'টুলস আর ক্যালকুলেটর', 'স্বাস্থ্য', 'সরকারি কাজ আর টাকা', 'গেম আর খেলা', 'ছোটদের জন্য', 'আরও'], bday: 'জন্মদিনের শুভেচ্ছা', anniv: 'বিবাহবার্ষিকীর শুভেচ্ছা', allWishes: 'সব শুভেচ্ছা', mausam: 'আবহাওয়া', home: 'হোম' },
};
const MEGA_ICON = ['🎉', '📅', '📚', '📖', '🧰', '💪', '🏛️', '🎮', '🧒', '🌦️'];
// items: [href, label, app?, subs?] — subs: [[href, label]]
const megaFor = (L) => {
  const M = MENU_T[L.code], X = MEGA_T[L.code], hl = (k) => (HUB_LINKS[k][L.code] || []).map(([t, h]) => [h, t.replace(/^\S+\s/, '')]);
  const old = Object.fromEntries(menuFor(L).map(([label, items]) => [label, items]));
  const take = (label, hrefs) => (old[label] || []).filter(([h]) => hrefs.includes(h));
  const tools = old[M.tools] || [];
  const pick = (hrefs) => tools.filter(([h]) => hrefs.includes(h));
  const groups = [
    [[['/wishes/birthday/', X.bday, false, BDAY_RELS.slice(0, 10).map((r) => [`/wishes/birthday/${r.slug}/`, r.name[L.code]])], ['/wishes/anniversary/', X.anniv], ['/wishes/', X.allWishes], ...take(M.fest, ['/wish-card/', '/shaadi-card/', '/naam-wali-image/'])]],
    [[...take(M.fest, ['/festivals/', `/festivals/${LIST_YEAR}/`, `/calendar/${CAL_YEAR}/`, `/holidays/${HOL_Y}/`, '/kitne-din-baaki/', '/bangla-tarikh/']), ...take(M.fest, ['/islamic-calendar/']).map(([h, t]) => [h, t, false, hl('islamic')])]],
    [[...(old[M.study] || [])]],
    [[...(old[M.stories] || [])]],
    [[...pick(['/tools/', '/tools/card-print/', '/calculator/', '/number-in-words/', '/desi-naap/', '/ghar-banane-ka-kharcha/', '/solar-calculator/', '/inverter-calculator/', '/time/', '/sunrise-sunset/', '/currency/', '/apps/'])]],
    [[...pick(['/sehat/', '/nuskhe/', '/surya-namaskar/', '/pranayam/'])]],
    [[...pick(['/paisa/', '/rto/', '/sarkari-guide/', '/kaise-karein/']), ...(HUB_LINKS.money[L.code] ? hl('money') : [])]],
    [[...(old[M.games] || [])]],
    [[...(old[M.kids] || [])]],
    [[['/mausam/', X.mausam], ...pick(['/ghoomne-ki-jagah/'])]],
  ];
  return groups.map(([items], i) => [MEGA_ICON[i], X.g[i], items]).filter(([, , items]) => items.length);
};
// Voice used by the browser to read stories aloud.
const SPEECH = { hi: 'hi-IN', en: 'en-IN', hinglish: 'en-IN', bn: 'bn-IN' };

// Evergreen guides say "(2026)" in their title (sarkari guides, solar, construction, YouTube guide). From 1 Jan the
// build puts the current year there instead, so results never look out of date (site audit A1, 3 Dec 2026).
// Only the bracketed "(2026)" / "(PM Surya Ghar 2026)" form is touched; "FY 2026-27", "July 2026 se" etc. stay.
// Facts on these pages must be re-checked every January (TASK.md).
const TITLE_YEAR = Math.max(2026, new Date(Date.now() + 5.5 * 36e5).getUTCFullYear());
const freshYear = (t) => t.replace(/\(2026\)/g, `(${TITLE_YEAR})`).replace(/(Surya Ghar|सूर्य घर|সূর্য ঘর) 2026\)/g, `$1 ${TITLE_YEAR})`);
// AdSense said no on 10 Dec 2026: "insufficient content / content quality". About 5,000 of our 10,400 pages were
// one template with only the city or number changed (weather, number in words, namaz time, Ramzan; RTO in Hinglish
// and Bangla), and they brought ~1% of search clicks (GSC, 3 months to 9 Dec). Those pages stay up and linked from
// their hub, but get noindex and leave the sitemap. Pages Google already shows (src/keep-index.json, from that GSC
// export) keep indexing. RTO in Hindi/English brings ~40% of clicks, so it stays.
const THIN_SECS = ['mausam', 'number-in-words', 'namaz-time', 'ramzan'];
const THIN_LANG_SECS = { rto: ['hinglish', 'bn'] };
const KEEP_INDEX = new Set(JSON.parse(readFileSync(new URL('./src/keep-index.json', import.meta.url), 'utf8')));
// 29 Dec 2026 (Google traffic fell ~99% site-wide from 21 Dec; plan MY-PLANS/traffic/DROP-2026-12-21-PLAN.md):
// one-template pages still made up most of the index (2,672 RTO code pages, ~68% the same text; loan/SIP/currency/
// time/… pages that differ only by a number or a place). These now get noindex too, in every language. The state
// hubs (/rto/up/) keep the full code table and stay indexed. Pages people really clicked keep indexing:
// src/keep-index-clicks.json = 2+ clicks in GSC, 3 months to 27 Dec (stricter than keep-index.json).
const THIN_ALL = /^\/rto\/[a-z]{2}-\d+\/$|^\/(naam-wali-image|solar-calculator|ghar-banane-ka-kharcha|loan-emi|sip|desi-naap|currency|time|ghoomne-ki-jagah)\/[^/]+\/$|^\/wishes\/(telugu|kannada|malayalam|punjabi|tamil|odia|gujarati|marathi)\/[^/]+\/$|^\/tools\/form-helper\/[^/]+\/$|^\/kids\/(barakhadi|matra|pahade)\/[^/]+\/$|^\/naam\/(girl|boy)\/[^/]+\/$/; // + 29 Dec: regional wish sets (~230 words), form-helper variants (98% same), per-letter kids/naam pages
const FF_KEEP = new Set(JSON.parse(readFileSync(new URL('./src/keep-index-fullform.json', import.meta.url), 'utf8')));
const KEEP_CLICKS = new Set(JSON.parse(readFileSync(new URL('./src/keep-index-clicks.json', import.meta.url), 'utf8')));
const thinTemplate = (L, path) => {
  // 30 Dec 2026 full-form cut (PLAN-STRONG-SITE step 3): term + letter pages stay indexed only with search demand
  // (≥50 impressions or a click in any 3-month GSC export, src/keep-index-fullform.json) or our in-depth text (FF_DEEP).
  { const ff = /^\/full-form\/(letter\/)?([^/]+)\/$/.exec(path);
    if (ff) return !(FF_KEEP.has(P(L, path)) || KEEP_CLICKS.has(P(L, path)) || (!ff[1] && FF_DEEP[ff[2]]?.[L.code])); }
  if (L.code === 'bn' && /^\/wishes\/(good-night|good-morning)\/love\/$/.test(path)) return true; // 30 Dec 2026: Bangla love wishes wait for a speaker's check
  if (THIN_ALL.test(path) && path !== '/currency/compare/') { // compare = a tool, not a template copy
    const rc = /^\/rto\/([a-z]{2}-\d+)\/$/.exec(path);
    if (rc && RTO_OFFICE[rc[1].toUpperCase()]?.checked === 'Dec 2026' && (L.code === 'hi' || L.code === 'en')) return false; // checked office details (src/rto-office-info.mjs): own facts, keep
    // 1 Jan 2027: the Jan 2027 office blocks strengthen pages already kept for clicks; they do not bring back noindexed ones
    return !KEEP_CLICKS.has(P(L, path));
  }
  const m = /^\/([^/]+)\/[^/]+\/$/.exec(path);
  if (/^\/namaz-time\/waqt\/$/.test(path)) return false; // 2 Jan 2027: the namaz waqt guide is an article, not a city page
  if (!m || !(THIN_SECS.includes(m[1]) || (THIN_LANG_SECS[m[1]] || []).includes(L.code))) return false;
  return !KEEP_INDEX.has(P(L, path));
};
// Until AdSense approves the site: no ad code on RTO code pages either. They stay indexed (≈40% of search clicks)
// but are one template per code, and AdSense says "don't place the ad code on auto-generated pages". Remove after approval.
// Kids pages (/kids/…) never carry ads: they are made for children (AdSense child-directed rules, COPPA).
// A6 (17 Dec 2026): the "tax on ₹N lakh salary" pages are one template with only the number changed → no ads until approval.
// pages children also read (kahani): non-personalized ads only (Google: no interest-based ads for children; user 19 Dec 2026). /kids/ has no ads at all.
const CHILD_AD_RE = /^\/kahani\//;
const NO_AD_RE = /^\/rto\/[^/]+\/$|^\/kids\/|^\/income-tax\/[\d-]+-lakh-salary\/$/;
function page(L, { path, title, description, body, jsonLd = [], scripts = [], langs = LANGS, extraFonts = '', noindex = false, altLangs = langs, ogImage = OG_BY_PATH[path] }) {
  const T = ui[L.code];
  noindex = noindex || thinTemplate(L, path);
  title = freshYear(title);
  if (L.prefix) body = body.replace(/href="\/(privacy-policy|terms|disclaimer)\/"/g, `href="${L.prefix}/$1/"`); // policy pages exist in every language
  const img = ogImage ? `${SITE}${ogImage}` : 'https://nextgrade.in/og-image.jpg', imgH = ogImage ? 675 : 630; // own 16:9 image where we have one (src/og-cards.mjs)
  const url = `${SITE}${P(L, path)}`;
  const inSec = (href) => href !== '/' && path.startsWith(href);
  // Computer: the old grouped dropdown menu (user 1 Jan 2027: "pahle jaisa hi web me header chahiye desktop me").
  const nav = `<a href="${P(L, '/')}"${path === '/' ? ' aria-current="page"' : ''}>${esc(T.nav.home)}</a>` + menuFor(L).map(([label, items]) => {
    const cur = items.some(([h]) => inSec(h));
    return `<details class="nav-group"><summary${cur ? ' aria-current="page"' : ''}>${esc(label)}</summary><ul>${items.map(([h, t, app]) => `<li><a href="${app ? `${h}?lang=${L.code}` : P(L, h)}"${h === path ? ' aria-current="page"' : ''}>${esc(t)}</a></li>`).join('')}</ul></details>`;
  }).join('');
  const X = MEGA_T[L.code];
  const mLink = (h, t, app) => `<a href="${app ? `${h}?lang=${L.code}` : P(L, h)}"${h === path ? ' aria-current="page"' : ''}>${esc(t)}</a>`;
  const searchBox = (cls) => `<form class="site-search ${cls}" role="search" action="${P(L, '/')}" onsubmit="return false"><span class="ss-ico">${icon('search', 18)}</span><input type="search" placeholder="${esc(HERO[L.code].q)}" aria-label="${esc(X.search)}" autocomplete="off" data-index="/assets/search-${L.code}.json?v=${V}" data-none="${esc(HERO[L.code].none)}"><ul class="ss-r" hidden></ul></form>`;
  const mega = `<details class="mega"><summary class="mm-btn" aria-label="${esc(X.btn)}"><span aria-hidden="true">☰</span> <span class="mm-l">${esc(X.btn)}</span></summary><div class="mm"><div class="wrap">${searchBox('mm-s')}<nav class="mm-grid" aria-label="Main">${megaFor(L).map(([ic, g, items]) => `<section class="mm-col"><h4>${ic} ${esc(g)}</h4><ul>${items.map(([h, t, app, subs]) => `<li>${mLink(h, t, app)}${subs && subs.length ? `<ul class="mm-sub">${subs.map(([sh, st]) => `<li>${mLink(sh, st)}</li>`).join('')}</ul>` : ''}</li>`).join('')}</ul></section>`).join('')}</nav></div></div></details>`;
  // Language dropdown (details/summary: works without JavaScript; site.js closes it on outside click).
  const switcher = langs.length > 1
    ? `<details class="lang-menu"><summary aria-label="${T.langLabel}">🌐 <span>${ui[L.code].langName}</span></summary><ul>${langs.map((l) => `<li><a href="${P(l, path)}" hreflang="${l.hreflang}" lang="${l.html}"${l.code === L.code ? ' aria-current="true"' : ''}>${ui[l.code].langName}${l.code === L.code ? ' ✓' : ''}</a></li>`).join('')}</ul></details>`
    : '';
  // hreflang only between indexable versions (audit 13 Dec: 252 links pointed to noindex pages).
  const altOk = noindex ? [] : altLangs.filter((l) => !thinTemplate(l, path));
  const alternates = altOk.length > 1 ? [...altOk.map((l) => `<link rel="alternate" hreflang="${l.hreflang}" href="${SITE}${P(l, path)}">`), ...(altOk.some((l) => l.code === 'hi') ? [`<link rel="alternate" hreflang="x-default" href="${SITE}${path}">`] : [])].join('\n') : '';
  const ld = [...jsonLd, ...(ogImage ? [{ '@context': 'https://schema.org', '@type': 'WebPage', name: title, url, image: { '@type': 'ImageObject', url: img, width: 1200, height: 675 } }] : [])].map((o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join('\n');
  const fonts = `family=Inter:wght@400;600;700;800&family=Noto+Sans+Devanagari:wght@400;600;700${L.code === 'bn' ? '&family=Noto+Sans+Bengali:wght@400;600;700' : ''}${extraFonts}&display=swap`;
  return `<!doctype html>
<html lang="${L.html}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${noindex ? '<meta name="robots" content="noindex, follow">\n' : '<meta name="robots" content="max-image-preview:large">\n'}<link rel="canonical" href="${url}">
${alternates}
<meta property="og:type" content="website">
<meta property="og:site_name" content="${NAME}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${img}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="${imgH}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${img}">
<meta name="theme-color" content="#e8590c">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/icons/apple-touch-icon.png">
<link rel="manifest" href="/manifest.json">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?${fonts}" rel="stylesheet">
<script>try{var t=localStorage.getItem('ng-theme');if(t==='dark'||t==='light')document.documentElement.setAttribute('data-theme',t)}catch(e){}</script>
<link rel="stylesheet" href="/assets/style.css?v=${V}">
<meta name="google-adsense-account" content="${ADSENSE}">
${noindex || NO_AD_RE.test(path) || !CHILD_AD_RE.test(path) ? '' : '<script>(adsbygoogle=window.adsbygoogle||[]).requestNonPersonalizedAds=1</script>'}
${noindex || NO_AD_RE.test(path) ? '' : `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE}" crossorigin="anonymous"></script>`}
${ld}
</head>
<body>
<header class="site-head"><div class="wrap">
<a class="logo" href="${P(L, '/')}" aria-label="${NAME}"><img class="logo-mark" src="/favicon.svg" alt="" width="34" height="34"><span>Next<b>Grade</b></span></a>
<div class="head-right"><nav class="nav" id="main-nav" aria-label="Main">${nav}</nav>${switcher}<button class="srch-btn" type="button" aria-label="${esc(X.search)}">${icon('search', 20)}</button><button class="theme-btn" type="button" aria-label="${esc(MENU_T[L.code].theme)}" title="${esc(MENU_T[L.code].theme)}"><span class="t-moon" aria-hidden="true">🌙</span><span class="t-sun" aria-hidden="true">☀️</span></button>${mega}</div>
</div></header>
<main>
${body}
</main>
<footer class="site-foot"><div class="wrap">
<div class="foot-cols">
<div class="foot-brand"><a class="logo" href="${P(L, '/')}"><img class="logo-mark" src="/favicon.svg" alt="" width="30" height="30"><span>Next<b>Grade</b></span></a><p>${esc(T.footer)}</p></div>
${FOOT_COLS.map(([h, items]) => `<nav aria-label="${esc(h[L.code])}"><h4>${esc(h[L.code])}</h4>${items.map(([href, n, perLang]) => `<a href="${perLang === false ? href : P(L, href)}">${esc(n[L.code])}</a>`).join('')}</nav>`).join('')}
</div>
<div class="foot-bottom"><span>© ${new Date().getFullYear()} ${NAME} · nextgrade.in</span><nav aria-label="Footer"><a href="${P(L, '/about/')}">${esc(T.about.title)}</a><a href="${P(L, '/contact/')}">${esc(T.contact.title)}</a><a href="${P(L, '/editorial-policy/')}">${esc((EDITORIAL[L.code] || EDITORIAL.en).footer)}</a><a href="${P(L, '/privacy-policy/')}">${esc(POLICY[L.code].privacy.title)}</a><a href="${P(L, '/terms/')}">${esc(POLICY[L.code].terms.title)}</a><a href="${P(L, '/disclaimer/')}">${esc(POLICY[L.code].disclaimer.title)}</a><a href="/sitemap.xml">Sitemap</a></nav></div>
</div></footer>
<script src="/assets/site.js?v=${V}" defer></script>
<script src="/assets/site-search.js?v=${V}" defer></script>
<script src="/assets/fest-strip.js?v=${V}" defer></script>
${scripts.map((s) => `<script src="${s}?v=${V}" defer></script>`).join('\n')}
</body>
</html>
`;
}

const urls = [];
const write = (L, path, html) => {
  const full = L ? P(L, path) : path;
  const file = join(OUT, full.endsWith('/') ? `${full}index.html` : full);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
  if (full.endsWith('/') && !html.includes('<meta name="robots" content="noindex')) urls.push(full); // noindex pages stay out of the sitemap
  if (L && full.endsWith('/')) { const t = (html.match(/<title>([^<]*)<\/title>/) || [])[1]; if (t) (SEARCH[L.code] ||= []).push([t.replace(/\s*\|\s*NextGrade\s*$/, '').replace(/&amp;/g, '&').replace(/&quot;/g, '"'), full]); }
};
const SEARCH = {};

const breadcrumbLd = (L, items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${SITE}${P(L, path)}` })),
});

const articleLd = (L, headline, path) => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline,
  inLanguage: L.html,
  datePublished: TODAY,
  dateModified: TODAY,
  author: { '@type': 'Organization', name: NAME },
  publisher: { '@type': 'Organization', name: NAME, logo: { '@type': 'ImageObject', url: `${SITE}/icons/icon-512.png` } },
  mainEntityOfPage: `${SITE}${P(L, path)}`,
});

const faqLd = (faq) => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map((q) => ({ '@type': 'Question', name: q.q, acceptedAnswer: { '@type': 'Answer', text: q.a } })) });

// ---- Building blocks
// days left on the card (user 30 Nov): written at build time and refreshed in the browser by site.js from data-d, so it is right every day
const festivalCard = (L) => (f) => {
  const x = lf(f, L), nd = nextFestivalDate(f.slug, L.code, x.name, todayIST()), D = DATE_TEXT[L.code];
  const days = nd && nd.days <= 400 ? `<span class="tag days-left" data-d="${nd.ymd}" data-t0="${esc(D.today)}" data-t1="${esc(D.tomorrow)}" data-tn="${esc(D.left('{n}'))}">⏳ ${esc(nd.left)}</span>` : '';
  return `<a class="card" href="${P(L, `/festivals/${f.slug}/`)}">
<span class="emoji" aria-hidden="true">${f.emoji}</span>
${days}<h3>${esc(x.name)} · ${esc(x.alt)}</h3>
<p>${esc(x.when)}</p>
</a>`;
};

const wishCard = (L) => (w) => {
  const x = lw(w, L);
  return `<a class="card" href="${P(L, `/wishes/${w.slug}/`)}">
<span class="emoji" aria-hidden="true">${w.emoji}</span>
<h3>${esc(x.name)} · ${esc(x.alt)}</h3>
<p>${esc(firstSentence(x.intro))}</p>
</a>`;
};

// 29 Dec 2026 (drop from 21 Dec): detail pages used to list ALL their siblings with a lead line each, so every essay
// page carried ~3,000 words that were the same on 250 pages (and wish/calculator pages ~600). Now each page links to the
// next 8 only (a different set per page); the hub still lists every one in full.
const nextOf = (arr, item, n = 8) => { const i = arr.indexOf(item); return Array.from({ length: Math.min(n, arr.length - 1) }, (_, k) => arr[(i + 1 + k) % arr.length]); };

const appCard = (L) => (a) => {
  const x = lapp(a, L);
  return `<a class="card" href="${a.url.startsWith('/') ? P(L, a.url) : a.url}">
<span class="emoji" aria-hidden="true">${a.emoji}</span>
<span class="tag">${esc(x.tag)}</span>
<h3>${esc(a.name)}</h3>
<p>${esc(x.desc)}</p>
</a>`;
};

const storyCard = (L) => (st) => {
  const x = st[L.code];
  return `<a class="card" href="${P(L, `/kahani/${st.slug}/`)}">
<span class="emoji" aria-hidden="true">${st.emoji}</span>
<span class="tag">${esc(st.source[L.code])} · ${esc(ui[L.code].stories.minutes(st.minutes))}</span>
<h3>${esc(x.title)}</h3>
<p>${esc(firstSentence(x.paras[0]))}</p>
</a>`;
};

// Animated name wishes (standalone pages in src/static/celebrate/<slug>/). [title, card text, button text]
const ALL_CELEBRATE = [
  { slug: 'makar-sankranti', emoji: '🪁', festival: 'makar-sankranti',
    hi: ['मकर संक्रांति — पतंगों वाला एनिमेटेड विश', 'नीले आसमान में उड़ती पतंगें, छतें और तिल-गुड़ — अपनों के नाम की बधाई आवाज़ के साथ WhatsApp पर भेजो।', '🪁 नाम के साथ एनिमेटेड संक्रांति बधाई भेजो'],
    en: ['Makar Sankranti — animated kite wish', 'Kites in a blue sky, rooftops and til-gud — send a greeting with their name, read aloud, on WhatsApp.', '🪁 Send an animated Sankranti wish with a name'],
    hinglish: ['Makar Sankranti — patangon wala animated wish', 'Neele aasmaan mein udti patangein, chhatein aur til-gud — apnon ke naam ki badhaai awaaz ke saath WhatsApp pe bhejo.', '🪁 Naam ke saath animated Sankranti badhaai bhejo'],
    bn: ['পৌষ সংক্রান্তি — ঘুড়ির অ্যানিমেটেড উইশ', 'নীল আকাশে উড়ন্ত ঘুড়ি, ছাদ আর পিঠে-পুলি — প্রিয়জনের নামে শুভেচ্ছা, পড়ে শোনানো সহ WhatsApp-এ পাঠাও।', '🪁 নাম দিয়ে অ্যানিমেটেড সংক্রান্তির উইশ পাঠাও'] },
  { slug: 'lohri', emoji: '🔥', festival: 'lohri',
    hi: ['लोहड़ी — अलाव वाला एनिमेटेड विश', 'जलता अलाव, उड़ती चिंगारियाँ, भांगड़ा और रेवड़ी — अपनों के नाम की बधाई आवाज़ के साथ WhatsApp पर भेजो।', '🔥 नाम के साथ एनिमेटेड लोहड़ी बधाई भेजो'],
    en: ['Happy Lohri — animated bonfire wish', 'A blazing bonfire, flying sparks, bhangra and rewri — send a greeting with their name, read aloud, on WhatsApp.', '🔥 Send an animated Lohri wish with a name'],
    hinglish: ['Lohri — alaav wala animated wish', 'Jalta alaav, udti chingaariyan, bhangra aur rewri — apnon ke naam ki badhaai awaaz ke saath WhatsApp pe bhejo.', '🔥 Naam ke saath animated Lohri badhaai bhejo'],
    bn: ['লোহরি — আগুনের অ্যানিমেটেড উইশ', 'জ্বলন্ত আগুন, উড়ন্ত স্ফুলিঙ্গ, ভাংড়া আর রেউড়ি — প্রিয়জনের নামে শুভেচ্ছা, পড়ে শোনানো সহ WhatsApp-এ পাঠাও।', '🔥 নাম দিয়ে অ্যানিমেটেড লোহরির উইশ পাঠাও'] },
  { slug: 'republic-day', emoji: '🇮🇳', festival: 'republic-day',
    hi: ['गणतंत्र दिवस — लहराते तिरंगे वाला एनिमेटेड विश', 'इंडिया गेट के ऊपर लहराता तिरंगा, फूलों की बारिश और तिरंगा फ़्लाईपास्ट — अपनों के नाम की बधाई आवाज़ के साथ WhatsApp पर भेजो।', '🇮🇳 नाम के साथ एनिमेटेड गणतंत्र दिवस बधाई भेजो'],
    en: ['Happy Republic Day — animated tricolour wish', 'The tricolour unfurling over India Gate, falling petals and a tricolour flypast — send a greeting with their name, read aloud, on WhatsApp.', '🇮🇳 Send an animated Republic Day wish with a name'],
    hinglish: ['Republic Day — lehrate tirange wala animated wish', 'India Gate ke upar lehrata tiranga, phoolon ki baarish aur tiranga flypast — apnon ke naam ki badhaai awaaz ke saath WhatsApp pe bhejo.', '🇮🇳 Naam ke saath animated Republic Day badhaai bhejo'],
    bn: ['প্রজাতন্ত্র দিবস — তেরঙার অ্যানিমেটেড উইশ', 'ইন্ডিয়া গেটের ওপর উড়ন্ত তেরঙা, ফুলের বৃষ্টি আর তেরঙা ফ্লাইপাস্ট — প্রিয়জনের নামে শুভেচ্ছা, পড়ে শোনানো সহ WhatsApp-এ পাঠাও।', '🇮🇳 নাম দিয়ে অ্যানিমেটেড প্রজাতন্ত্র দিবসের উইশ পাঠাও'] },
  { slug: 'vasant-panchami', emoji: '🌼', festival: 'vasant-panchami',
    hi: ['वसंत पंचमी — सरसों के खेतों वाला एनिमेटेड विश', 'पीले सरसों के खेत, बसंती आसमान में पतंगें और गिरती पंखुड़ियाँ — अपनों के नाम की बधाई आवाज़ के साथ WhatsApp पर भेजो।', '🌼 नाम के साथ एनिमेटेड वसंत पंचमी बधाई भेजो'],
    en: ['Vasant Panchami — animated mustard-field wish', 'Yellow mustard fields, kites in a spring sky and falling petals — send a greeting with their name, read aloud, on WhatsApp.', '🌼 Send an animated Vasant Panchami wish with a name'],
    hinglish: ['Vasant Panchami — sarson ke khet wala animated wish', 'Peele sarson ke khet, basanti aasmaan mein patangein aur girti pankhudiyan — apnon ke naam ki badhaai awaaz ke saath WhatsApp pe bhejo.', '🌼 Naam ke saath animated Vasant Panchami badhaai bhejo'],
    bn: ['সরস্বতী পুজো — সরষে খেতের অ্যানিমেটেড উইশ', 'হলুদ সরষে খেত, বসন্তের আকাশে ঘুড়ি আর ঝরে পড়া পাপড়ি — প্রিয়জনের নামে শুভেচ্ছা, পড়ে শোনানো সহ WhatsApp-এ পাঠাও।', '🌼 নাম দিয়ে অ্যানিমেটেড সরস্বতী পুজোর উইশ পাঠাও'] },
  { slug: 'maha-shivratri', emoji: '🔱', festival: 'maha-shivratri',
    hi: ['महाशिवरात्रि — शिवलिंग वाला एनिमेटेड विश', 'चाँद और कैलाश के नीचे रोशन शिवलिंग, अभिषेक, बेलपत्र और दीये — अपनों के नाम की बधाई आवाज़ के साथ WhatsApp पर भेजो।', '🔱 नाम के साथ एनिमेटेड महाशिवरात्रि बधाई भेजो'],
    en: ['Maha Shivratri — animated Shivling wish', 'A glowing Shivling under the moon and Kailash, abhishek, bel leaves and diyas — send a greeting with their name, read aloud, on WhatsApp.', '🔱 Send an animated Maha Shivratri wish with a name'],
    hinglish: ['Maha Shivratri — Shivling wala animated wish', 'Chaand aur Kailash ke neeche roshan Shivling, abhishek, bel patra aur diye — apnon ke naam ki badhaai awaaz ke saath WhatsApp pe bhejo.', '🔱 Naam ke saath animated Maha Shivratri badhaai bhejo'],
    bn: ['মহাশিবরাত্রি — শিবলিঙ্গের অ্যানিমেটেড উইশ', 'চাঁদ আর কৈলাসের নিচে আলোকিত শিবলিঙ্গ, অভিষেক, বেলপাতা আর প্রদীপ — প্রিয়জনের নামে শুভেচ্ছা, পড়ে শোনানো সহ WhatsApp-এ পাঠাও।', '🔱 নাম দিয়ে অ্যানিমেটেড মহাশিবরাত্রির শুভেচ্ছা পাঠাও'] },
  { slug: 'eid-mubarak', emoji: '🌙', festival: 'eid-ul-fitr',
    hi: ['ईद मुबारक — चाँद वाला एनिमेटेड विश', 'ईद का चाँद, रोशन मस्जिद, झूलते फ़ानूस और चमकते तारे — अपनों के नाम की मुबारकबाद आवाज़ के साथ WhatsApp पर भेजो।', '🌙 नाम के साथ एनिमेटेड ईद मुबारक भेजो'],
    en: ['Eid Mubarak — animated moon wish', 'The Eid crescent, a glowing masjid, swinging lanterns and sparkling stars — send a greeting with their name, read aloud, on WhatsApp.', '🌙 Send an animated Eid Mubarak with a name'],
    hinglish: ['Eid Mubarak — chaand wala animated wish', 'Eid ka chaand, roshan masjid, jhoolte fanoos aur chamakte taare — apnon ke naam ki mubarakbaad awaaz ke saath WhatsApp pe bhejo.', '🌙 Naam ke saath animated Eid Mubarak bhejo'],
    bn: ['ঈদ মোবারক — চাঁদের অ্যানিমেটেড উইশ', 'ঈদের চাঁদ, আলোকিত মসজিদ, দোলানো লণ্ঠন আর ঝিকমিক তারা — প্রিয়জনের নামে শুভেচ্ছা, পড়ে শোনানো সহ WhatsApp-এ পাঠাও।', '🌙 নাম দিয়ে অ্যানিমেটেড ঈদ মোবারক পাঠাও'] },
  { slug: 'holi', emoji: '🎨', festival: 'holi',
    hi: ['होली — उड़ते गुलाल वाला एनिमेटेड विश', 'गुलाल के बादल, पिचकारी की धार और रंग-बिरंगे गुब्बारे — अपनों के नाम की बधाई आवाज़ के साथ WhatsApp पर भेजो।', '🎨 नाम के साथ एनिमेटेड होली बधाई भेजो'],
    en: ['Happy Holi — animated gulal wish', 'Clouds of gulal, pichkari streams and colourful balloons — send a greeting with their name, read aloud, on WhatsApp.', '🎨 Send an animated Holi wish with a name'],
    hinglish: ['Holi — udte gulal wala animated wish', 'Gulal ke baadal, pichkari ki dhaar aur rang-birange gubbare — apnon ke naam ki badhaai awaaz ke saath WhatsApp pe bhejo.', '🎨 Naam ke saath animated Holi badhaai bhejo'],
    bn: ['দোল / হোলি — আবিরের অ্যানিমেটেড উইশ', 'আবিরের মেঘ, পিচকারির ধারা আর রঙিন বেলুন — প্রিয়জনের নামে শুভেচ্ছা, পড়ে শোনানো সহ WhatsApp-এ পাঠাও।', '🎨 নাম দিয়ে অ্যানিমেটেড দোলের শুভেচ্ছা পাঠাও'] },
  { slug: 'birthday', emoji: '🎂', wish: 'birthday',
    hi: ['जन्मदिन मुबारक — मोमबत्तियों वाला एनिमेटेड विश', 'गुब्बारे, झंडियाँ और मोमबत्तियों वाला केक जो फूँक से बुझता है — अपनों के नाम की बधाई आवाज़ के साथ WhatsApp पर भेजो।', '🎂 नाम के साथ एनिमेटेड जन्मदिन विश भेजो'],
    en: ['Happy Birthday — animated wish with candles', 'Balloons, bunting and a cake whose candles blow out — send a greeting with their name, read aloud, on WhatsApp.', '🎂 Send an animated birthday wish with a name'],
    hinglish: ['Happy Birthday — mombattiyon wala animated wish', 'Gubbare, jhandiyan aur mombattiyon wala cake jo phoonk se bujhta hai — apnon ke naam ki badhaai awaaz ke saath WhatsApp pe bhejo.', '🎂 Naam ke saath animated birthday wish bhejo'],
    bn: ['শুভ জন্মদিন — মোমবাতির অ্যানিমেটেড উইশ', 'বেলুন, পতাকার মালা আর মোমবাতি দেওয়া কেক যা ফুঁয়ে নিভে যায় — প্রিয়জনের নামে শুভেচ্ছা, পড়ে শোনানো সহ WhatsApp-এ পাঠাও।', '🎂 নাম দিয়ে অ্যানিমেটেড জন্মদিনের উইশ পাঠাও'] },
  { slug: 'chhath-puja', emoji: '🌅', festival: 'chhath-puja',
    hi: ['छठ पूजा की शुभकामनाएँ — नाम वाला एनिमेटेड विश', 'घाट पर सूरज, अर्घ्य देते व्रती, तैरते दीये और कोसी — अपनों के नाम की बधाई आवाज़ के साथ WhatsApp पर भेजो।', '🌅 नाम के साथ एनिमेटेड छठ बधाई भेजो'],
    en: ['Happy Chhath Puja — animated wish with name', 'The sun over the ghat, vratis offering arghya, floating diyas and a kosi — send a greeting with their name, read aloud, on WhatsApp.', '🌅 Send an animated Chhath wish with a name'],
    hinglish: ['Chhath Puja ki Shubhkamnayein — naam wala animated wish', 'Ghat pe suraj, arghya dete vrati, tairte diye aur kosi — apnon ke naam ki badhaai awaaz ke saath WhatsApp pe bhejo.', '🌅 Naam ke saath animated Chhath badhaai bhejo'],
    bn: ['ছট পুজোর শুভেচ্ছা — নামের অ্যানিমেটেড উইশ', 'ঘাটে সূর্য, অর্ঘ্য দিচ্ছেন ব্রতীরা, ভাসমান প্রদীপ আর কোসি — প্রিয়জনের নামে শুভেচ্ছা, পড়ে শোনানো সহ WhatsApp-এ পাঠাও।', '🌅 নাম দিয়ে অ্যানিমেটেড ছটের শুভেচ্ছা পাঠাও'] },
  { slug: 'christmas', emoji: '🎄', festival: 'christmas',
    hi: ['मेरी क्रिसमस — नाम वाला एनिमेटेड विश', 'गिरती बर्फ़, जगमगाता क्रिसमस ट्री और सांता की स्लेज — अपनों के नाम की बधाई आवाज़ के साथ WhatsApp पर भेजो।', '🎄 नाम के साथ एनिमेटेड क्रिसमस विश भेजो'],
    en: ['Merry Christmas — animated wish with name', 'Falling snow, a glowing Christmas tree and Santa\'s sleigh — send a greeting with their name, read aloud, on WhatsApp.', '🎄 Send an animated Christmas wish with a name'],
    hinglish: ['Merry Christmas — naam wala animated wish', 'Girti barf, jagmagata Christmas tree aur Santa ki sleigh — apnon ke naam ki badhaai awaaz ke saath WhatsApp pe bhejo.', '🎄 Naam ke saath animated Christmas wish bhejo'],
    bn: ['মেরি ক্রিসমাস — নামের অ্যানিমেটেড উইশ', 'ঝরে পড়া বরফ, ঝলমলে ক্রিসমাস ট্রি আর সান্তার স্লেজ — প্রিয়জনের নামে শুভেচ্ছা, পড়ে শোনানো সহ WhatsApp-এ পাঠাও।', '🎄 নাম দিয়ে অ্যানিমেটেড বড়দিনের শুভেচ্ছা পাঠাও'] },
  { slug: 'new-year', emoji: '🎆', festival: 'new-year',
    hi: ['नया साल मुबारक — आतिशबाज़ी वाला विश', 'शहर के ऊपर आतिशबाज़ी, कंफ़ेटी और नए साल की बधाई — अपनों के नाम के साथ, आवाज़ में, WhatsApp पर भेजो।', '🎆 नाम के साथ एनिमेटेड नए साल की बधाई भेजो'],
    en: ['Happy New Year — fireworks wish with name', 'Fireworks over a city skyline, confetti and a New Year greeting with their name, read aloud — send it on WhatsApp.', '🎆 Send an animated New Year wish with a name'],
    hinglish: ['Happy New Year — fireworks wala wish', 'Shehar ke upar aatishbaazi, confetti aur naye saal ki badhaai — apnon ke naam ke saath, awaaz mein, WhatsApp pe bhejo.', '🎆 Naam ke saath animated New Year wish bhejo'],
    bn: ['হ্যাপি নিউ ইয়ার — আতশবাজির উইশ', 'শহরের আকাশে আতশবাজি, কনফেটি আর নতুন বছরের শুভেচ্ছা — প্রিয়জনের নামে, পড়ে শোনানো সহ WhatsApp-এ পাঠাও।', '🎆 নাম দিয়ে অ্যানিমেটেড নববর্ষের শুভেচ্ছা পাঠাও'] },
  { slug: 'good-morning', emoji: '☀️', wish: 'good-morning',
    hi: ['सुप्रभात — उगते सूरज वाला विश', 'उगता सूरज, उड़ते पंछी और खिलते फूल — अपनों के नाम का सुबह का पैग़ाम, आवाज़ के साथ। रोज़ नया संदेश।', '☀️ नाम के साथ एनिमेटेड सुप्रभात भेजो'],
    en: ['Good Morning — sunrise wish with name', 'The sun rising, birds and blooming flowers — a morning message with their name, read aloud. A fresh one every day.', '☀️ Send an animated Good Morning with a name'],
    hinglish: ['Good Morning — ugte sooraj wala wish', 'Ugta sooraj, udte panchhi aur khilte phool — apnon ke naam ka subah ka paigaam, awaaz ke saath. Roz naya message.', '☀️ Naam ke saath animated Good Morning bhejo'],
    bn: ['সুপ্রভাত — সূর্যোদয়ের উইশ', 'সূর্যোদয়, উড়ন্ত পাখি আর ফুটন্ত ফুল — প্রিয়জনের নামে সকালের বার্তা, পড়ে শোনানো সহ। রোজ নতুন বার্তা।', '☀️ নাম দিয়ে অ্যানিমেটেড সুপ্রভাত পাঠাও'] },
  { slug: 'gurpurab', emoji: '🙏', festival: 'guru-nanak-jayanti',
    hi: ['गुरपुरब की बधाई — नाम वाला एनिमेटेड विश', 'रोशन गुरुद्वारा, पूरा चाँद और दीये — अपनों के नाम की बधाई आवाज़ के साथ WhatsApp पर भेजो।', '🙏 नाम के साथ एनिमेटेड गुरपुरब बधाई भेजो'],
    en: ['Happy Gurpurab — animated wish with name', 'A lit Gurdwara, the full moon and diyas — send a greeting with their name, read aloud, on WhatsApp.', '🙏 Send an animated Gurpurab wish with a name'],
    hinglish: ['Gurpurab ki Badhaai — naam wala animated wish', 'Roshan Gurdwara, poora chaand aur diye — apnon ke naam ki badhaai awaaz ke saath WhatsApp pe bhejo.', '🙏 Naam ke saath animated Gurpurab badhaai bhejo'],
    bn: ['গুরপরবের শুভেচ্ছা — নামের অ্যানিমেটেড উইশ', 'আলোকিত গুরুদ্বার, পূর্ণিমার চাঁদ আর প্রদীপ — প্রিয়জনের নামে শুভেচ্ছা, পড়ে শোনানো সহ WhatsApp-এ পাঠাও।', '🙏 নাম দিয়ে অ্যানিমেটেড গুরপরবের শুভেচ্ছা পাঠাও'] },
  { slug: 'shaadi-mubarak', emoji: '💍',
    hi: ['शादी मुबारक — आतिशबाज़ी वाला विश', 'दोस्त का नाम डालो — आतिशबाज़ी, बैंड-बाजा और फूलों की बारिश के साथ WhatsApp पर भेजो।'],
    en: ['Shaadi Mubarak — animated wish', 'Add your friend\'s name — fireworks, a band-baaja tune and falling flowers. Send it on WhatsApp.'],
    hinglish: ['Shaadi Mubarak — fireworks wala wish', 'Dost ka naam daalo — fireworks, band-baaja aur phoolon ki baarish ke saath WhatsApp pe bhejo.'],
    bn: ['শুভ বিবাহ — আতশবাজির উইশ', 'বন্ধুর নাম দাও — আতশবাজি, বাজনা আর ফুলের বৃষ্টি সহ WhatsApp-এ পাঠাও।'] },
  { slug: 'jumma-mubarak', emoji: '🕌', wish: 'jumma-mubarak',
    hi: ['जुम्मा मुबारक — नाम वाली दुआ', 'रोशन मस्जिद, चाँद-तारे और अपनों के नाम की दुआ — हर जुमे WhatsApp पर भेजो।', '🕌 नाम के साथ एनिमेटेड जुम्मा मुबारक भेजो'],
    en: ['Jumma Mubarak — animated dua', 'A glowing masjid, the moon and stars, and a dua with their name — send it every Friday on WhatsApp.', '🕌 Send an animated Jumma Mubarak with a name'],
    hinglish: ['Jumma Mubarak — naam wali dua', 'Roshan masjid, chaand-taare aur apnon ke naam ki dua — har Jumme WhatsApp pe bhejo.', '🕌 Naam ke saath animated Jumma Mubarak bhejo'],
    bn: ['জুম্মা মুবারক — নামের দোয়া', 'আলোকিত মসজিদ, চাঁদ-তারা আর প্রিয়জনের নামে দোয়া — প্রতি জুম্মায় WhatsApp-এ পাঠাও।', '🕌 নাম দিয়ে অ্যানিমেটেড জুম্মা মুবারক পাঠাও'] },
];
// Animated wishes can be scheduled too ('celebrate:<slug>' in src/releases.mjs)
const CELEBRATE = ALL_CELEBRATE.filter((c) => isLive(`celebrate:${c.slug}`));
const heldCelebrate = ALL_CELEBRATE.filter((c) => !isLive(`celebrate:${c.slug}`)).map((c) => c.slug);
const celebrateHref = (L, c) => `/celebrate/${c.slug}/?lang=${L.code}`;
const celebrateCards = (L) => CELEBRATE.map((c) => `<a class="card" href="${celebrateHref(L, c)}">
<span class="emoji" aria-hidden="true">${c.emoji}</span>
<h3>${esc(c[L.code][0])}</h3>
<p>${esc(c[L.code][1])}</p>
</a>`).join('');
// /wishes/ hub + home: the wishes whose day is coming soon go first, with "X din baaki" on the card (user 15 Dec 2026).
// Dates: festival dates from src/festival-dates.mjs; fixed or moon-based ones below (moon dates are approximate).
const WISH_DAY_EXTRA = { 'ramzan-ka-chand-mubarak': ['2027-02-08'], 'alvida-jumma': ['2027-03-05'], 'chand-raat-mubarak': ['2027-03-09'], 'womens-day': ['2027-03-08', '2028-03-08'], 'rose-day': ['2027-02-07'], 'propose-day': ['2027-02-08'], 'chocolate-day': ['2027-02-09'], 'teddy-day': ['2027-02-10'], 'promise-day': ['2027-02-11'], 'hug-day': ['2027-02-12'], 'happy-valentines-day': ['2027-02-14'], 'shab-e-meraj': ['2027-01-05'], 'shaban-mubarak': ['2027-01-09'], 'shab-e-barat': ['2027-01-23'], 'ramzan-mubarak': ['2027-02-08'], 'rajab-mubarak': ['2027-11-29'] };
const wishDays = (key) => [...(WISH_DAY_EXTRA[key] || []), ...((DATES[key] || []).map((e) => e.d))].sort();
const DL_TXT = { hi: ['आज है', 'कल है', 'दिन बाकी'], en: ['Today', 'Tomorrow', 'days left'], hinglish: ['Aaj hai', 'Kal hai', 'din baaki'], bn: ['আজ', 'কাল', 'দিন বাকি'] };
const dlNum = (code, n) => (code === 'bn' ? String(n).replace(/\d/g, (c) => '০১২৩৪৫৬৭৮৯'[c]) : String(n));
const dlText = (code, n) => (n === 0 ? DL_TXT[code][0] : n === 1 ? DL_TXT[code][1] : code === 'en' ? `${n} ${DL_TXT.en[2]}` : `${dlNum(code, n)} ${DL_TXT[code][2]}`);
const sortedWishCards = (L) => {
  const today = todayIST(), dd = (a, b) => Math.round((Date.parse(a) - Date.parse(b)) / 864e5);
  const items = [
    ...CELEBRATE.map((c) => ({ html: celebrateCards(L).split('</a>').find((h) => h.includes(`/celebrate/${c.slug}/`)) + '</a>', days: c.festival ? wishDays(c.festival) : c.wish === 'jumma-mubarak' ? null : [] , weekly: c.wish === 'jumma-mubarak' })),
    ...wishes.map((w) => { const f = w.card ? (CELEBRATE.find((c) => c.slug === w.card) || {}).festival || w.card : w.slug.replace(/^happy-/, ''); return { html: wishCard(L)(w), days: w.slug === 'jumma-mubarak' ? null : wishDays(WISH_DAY_EXTRA[w.slug] ? w.slug : f), weekly: w.slug === 'jumma-mubarak' }; }),
    { html: islamicCard(L), days: [] },
  ].map((o, i) => {
    const days = o.days || [], next = days.find((d) => d >= today);
    const n = o.weekly ? (5 - new Date(Date.parse(today)).getUTCDay() + 7) % 7 : next ? dd(next, today) : null;
    const attr = o.weekly ? ' data-wk="5"' : days.length ? ` data-d="${days.join(',')}"` : '';
    const badge = n !== null ? `<span class="dl">${esc(dlText(L.code, n))}</span>` : '<span class="dl" hidden></span>';
    return { i, n, weekly: o.weekly, html: o.html.replace('<a class="card"', `<a class="card"${attr}`).replace('<span class="emoji"', `${badge}<span class="emoji"`) };
  });
  const rank = (o) => (o.weekly || o.n === null ? 1000 + o.i : o.n <= 60 ? o.n : 2000 + o.n); // weekly (Jumma) stays with the everyday wishes
  return items.sort((a, b) => rank(a) - rank(b)).map((o) => o.html);
};
// client: recompute "days left" every day and re-sort (the page is built once a day at most)
const DL_JS = (code) => `<script>(()=>{const T=${JSON.stringify(DL_TXT[code])},bn=${code === 'bn'},num=n=>bn?String(n).replace(/\\d/g,c=>'০১২৩৪৫৬৭৮৯'[c]):String(n),now=new Date(),t=Date.UTC(now.getFullYear(),now.getMonth(),now.getDate());document.querySelectorAll('.wgrid').forEach(g=>{const cards=[...g.children];cards.forEach((a,i)=>{let n=null;if(a.dataset.wk){n=(5-now.getDay()+7)%7}else if(a.dataset.d){const d=a.dataset.d.split(',').map(x=>Date.parse(x)).find(x=>x>=t);if(d!==undefined)n=Math.round((d-t)/864e5)}a._r=a.dataset.wk||n===null?1000+i:n<=60?n:2000+n;const s=a.querySelector('.dl');if(s){if(n===null){s.hidden=true}else{s.hidden=false;s.textContent=n===0?T[0]:n===1?T[1]:${code === 'en' ? "n+' '+T[2]" : "num(n)+' '+T[2]"}}}});if(!g.dataset.keep)cards.sort((a,b)=>a._r-b._r).forEach(a=>g.appendChild(a))})})()</script>`;
const NAME_WISH_UI = { hi: ['जिसे भेजना है, उसका नाम', 'बनाओ ▶'], en: ['Their name', 'Make it ▶'], hinglish: ['Jise bhejna hai, uska naam', 'Banao ▶'], bn: ['যাকে পাঠাবে, তার নাম', 'বানাও ▶'] };
const celebrateButton = (L, key, slug) => {
  const c = CELEBRATE.find((x) => x[key] === slug);
  if (!(c && c[L.code][2])) return '';
  // W6 step 3 (16 Dec 2026): a name box right on the wish page; the animated card opens with that name already in it.
  const T = NAME_WISH_UI[L.code] || NAME_WISH_UI.en;
  const id = `nw-${c.slug}`;
  return `<form class="name-wish" action="/celebrate/${c.slug}/" method="get">
<label for="${id}">${esc(c[L.code][2])}</label>
<div class="nw-row"><input id="${id}" name="n" maxlength="30" autocomplete="off" placeholder="${esc(T[0])}"><input type="hidden" name="lang" value="${L.code}"><button class="btn btn-primary" type="submit">${esc(T[1])}</button></div>
</form>`;
};

const islamicCard = (L) => `<a class="card" href="${P(L, '/islamic-calendar/')}">
<span class="emoji" aria-hidden="true">📅</span>
<h3>${esc(islamic.text[L.code].h1.replace('🌙 ', ''))}</h3>
<p>${esc(firstSentence(islamic.text[L.code].lead))}</p>
</a>`;

const toolCard = (L) => (tl) => {
  const [name, desc] = tl[L.code] || tl.en;
  return `<a class="card" href="/tools/${tl.slug}/?lang=${L.game}">
<span class="emoji" aria-hidden="true">${tl.emoji}</span>
<h3>${esc(name)}</h3>
<p>${esc(desc)}</p>
</a>`;
};

const gameCard = (L) => (g) => {
  const x = lgame(g, L);
  return `<a class="card" href="/games/${g.slug}/?lang=${L.game}">
<span class="emoji" aria-hidden="true">${g.emoji}</span>
<span class="tag">${esc(ui[L.code].games.tag(g.tag))}</span>
<h3>${esc(x.name)}</h3>
<p>${esc(x.desc)}</p>
</a>`;
};

const wishItems = (L, list) => list.map((w) => `<li><span>${esc(w)}</span><button class="copy" type="button" data-copy="${esc(w)}" data-done="${esc(ui[L.code].copied)}">${esc(ui[L.code].copy)}</button></li>`).join('');

/** "<name> sends you …" banner, filled by site.js from ?from= (as plain text). */
const fromBanner = (L, greet, emoji) => `<p class="from-banner" hidden data-tpl="${esc(ui[L.code].share.banner)}" data-greet="${esc(greet)}" data-emoji="${esc(emoji)}"></p>`;

/** "Make your own wish": your name → a link with ?from=<name> → WhatsApp. Nothing is stored. */
const shareBox = (L, path, title, wish) => {
  const S = ui[L.code].share;
  return `<div class="share-box" data-path="${esc(P(L, path))}" data-wish="${esc(wish)}" data-with-name="${esc(S.withName)}" data-without-name="${esc(S.withoutName)}" data-need-name="${esc(S.needName)}" data-copied="${esc(S.copied)}" data-copy-prompt="${esc(S.copyPrompt)}">
<h2>${esc(S.h)}</h2>
<p>${S.p(esc(title))}</p>
<div class="share-row"><input class="share-name" maxlength="30" placeholder="${esc(S.ph)}" aria-label="${esc(S.ph)}"><button class="btn btn-wa share-wa" type="button">${esc(S.wa)}</button><button class="btn btn-ghost share-copy" type="button">${esc(S.copy)}</button></div>
</div>`;
};

const paragraphs = (list) => list.map((p) => `<p>${esc(p)}</p>`).join('\n');
const faqBlock = (faq) => `<div class="faq">${faq.map((q) => `<details><summary>${esc(q.q)}</summary><p>${esc(q.a)}</p></details>`).join('')}</div>`;

/** Festivals from the current month on, wrapping round the year. */
// By the real next date (user 29 Nov: a festival that has passed must drop off by itself, the nearest one comes first).
// The site is rebuilt every day (daily release), so this list moves on its own. Festivals without a date table fall back to month order, after the dated ones.
const upcoming = () => {
  const t = todayIST(), m = +t.slice(5, 7);
  const key = (f) => { const e = (DATES[f.slug] || []).find((x) => x.d >= t); return e ? e.d : `9999-${String(((f.month - m + 12) % 12) + 1).padStart(2, '0')}`; };
  return [...festivals].map((f) => [key(f), f]).sort((a, b) => a[0].localeCompare(b[0])).map(([, f]) => f);
};

// ---- Every page, once per language
LANGS.forEach((L) => {
  const T = ui[L.code];

  // Home
  write(
    L,
    '/',
    page(L, {
      path: '/',
      title: T.home.title,
      description: T.home.desc,
      jsonLd: [{ '@context': 'https://schema.org', '@type': 'WebSite', name: NAME, alternateName: 'NextGrade — Free Indian Utility Platform', url: `${SITE}${P(L, '/')}`, inLanguage: L.html, description: T.home.desc }, { '@context': 'https://schema.org', '@type': 'Organization', name: NAME, url: `${SITE}/`, logo: `${SITE}/icons/icon-512.png`, email: CONTACT, areaServed: 'IN', description: T.home.desc, knowsLanguage: ['hi', 'en', 'bn'] }],
      body: `<div class="wrap">
<div class="hero-box"><section class="hero">
<ul class="hero-badges">${HOME_BADGES[L.code].map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
<h1>${esc(HERO[L.code].h)}</h1>
<p>${esc(T.home.h1)}</p>
<form class="site-search" role="search" action="${P(L, '/')}" onsubmit="return false"><span class="ss-ico">${icon('search', 20)}</span><input type="search" id="ss-q" placeholder="${esc(HERO[L.code].q)}" aria-label="${esc(HERO[L.code].q)}" autocomplete="off" data-index="/assets/search-${L.code}.json?v=${V}" data-none="${esc(HERO[L.code].none)}"><ul id="ss-r" class="ss-r" hidden></ul></form>
<nav class="tiles" aria-label="Quick links">${HOME_TILES.map(([h, ic, c, n, perLang]) => `<a class="tile" href="${perLang ? P(L, h) : `${h}?lang=${L.game}`}"><i class="c-${c}">${icon(ic, 26)}</i>${esc(n[L.code])}</a>`).join('')}</nav>
</section></div>
<section><h2>${esc(UT[L.code].homeH)}</h2><div class="pills">${TOOL_CATS.filter((c) => toolsIn(c).length).map((c) => `<a href="${P(L, `/tools/#${c.id}`)}">${c.emoji} ${esc(c.name[L.code])}</a>`).join('')}${CALCS.length ? `<a href="${P(L, '/calculator/')}">${esc(UT[L.code].calcH)}</a>` : ''}</div><p><a class="see-all" href="${P(L, '/tools/')}">${esc(UT[L.code].all)}</a></p></section>
<section><h2>${esc(HOME_NEW_H[L.code])}</h2>${((items) => `<div class="pills">${items.slice(0, 12).join('')}</div>${items.length > 12 ? `<details class="more-pills"><summary class="see-all">${esc({ hi: 'और देखें', en: 'Show more', hinglish: 'Aur dekhein', bn: 'আরও দেখুন' }[L.code])} (${items.length - 12})</summary><div class="pills" style="margin-top:10px">${items.slice(12).join('')}</div></details>` : ''}`)(HOME_NEW.filter(([h, , , , only]) => (h !== '/shaadi-card/' || SHAADI_LIVE) && (!h.startsWith('/holidays/') || HOLIDAYS_LIVE) && !(only && only[L.code] === null)).map(([h, e, n, perLang, only]) => `<a href="${only && only[L.code] ? only[L.code] : perLang ? P(L, h) : `${h}?lang=${L.game}`}">${e} ${esc(n[L.code])}</a>`))}</section>
<section><h2>${esc(T.home.secUpcoming)}</h2><div class="grid">${upcoming().slice(0, 4).map(festivalCard(L)).join('')}</div><p class="chips">${upcoming().slice(4, 12).map((f) => { const nd = nextFestivalDate(f.slug, L.code, lf(f, L).name, todayIST()); return `<a class="tag" href="${P(L, `/festivals/${f.slug}/`)}">${f.emoji} ${esc(lf(f, L).name)}${nd && nd.days <= 120 ? ` · ${esc(nd.date.replace(/[\s,]*\S+$/, ''))}` : ''}</a>`; }).join(' ')}</p><p><a class="see-all" href="${P(L, '/festivals/')}">${esc(HOME_ALL[L.code].fest)} →</a></p></section>
<section><h2>${esc(T.stories.h1)}</h2><div class="grid">${stories.slice(0, 3).map(storyCard(L)).join('')}</div><p><a class="see-all" href="${P(L, '/kahani/')}">${esc(T.stories.all)} →</a></p></section>
<section><h2>${esc(T.home.secGames)}</h2><div class="grid">${games.slice(0, 6).map(gameCard(L)).join('')}</div><p><a class="see-all" href="${P(L, '/games/')}">${esc(HOME_ALL[L.code].games(games.length))} →</a></p></section>
<section><h2>${esc(T.home.secWishes)}</h2><div class="grid wgrid" data-keep="1">${sortedWishCards(L).join('').split('</a>').filter((x) => x.trim()).slice(0, 6).map((x) => `${x}</a>`).join('')}</div><p><a class="see-all" href="${P(L, '/wishes/')}">${esc(HOME_ALL[L.code].wishes)} →</a></p></section>${DL_JS(L.code)}
<section><h2>${esc(T.home.secApps)}</h2><div class="grid">${apps.slice(0, 3).map(appCard(L)).join('')}</div><p><a class="see-all" href="${P(L, '/apps/')}">${esc(HOME_ALL[L.code].apps)} →</a></p></section>
<section class="narrow"><h2>${esc(T.home.aboutH)}</h2><p>${esc(T.home.aboutP)}</p></section>
</div>`,
    }),
  );

  // Festivals index
  write(
    L,
    '/festivals/',
    page(L, {
      path: '/festivals/',
      title: T.festivals.title,
      description: T.festivals.desc,
      jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [T.nav.festivals, '/festivals/']])],
      body: `<div class="wrap article">
<p class="crumbs"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › ${esc(T.nav.festivals)}</p>
<h1>${esc(T.festivals.h1)}</h1>
<p class="lead">${esc(T.festivals.lead)}</p>
<p><a class="btn btn-ghost" href="${P(L, `/festivals/${LIST_YEAR}/`)}">${esc(DATE_TEXT[L.code].listLink(LIST_YEAR))}</a></p>
<div class="grid">${upcoming().map(festivalCard(L)).join('')}</div>
<p class="note" style="margin-top:20px">${esc(T.festivals.note)}</p>
</div>`,
    }),
  );

  // Festival dates for one year (/festivals/2027/)
  {
    const DT = DATE_TEXT[L.code], path = `/festivals/${LIST_YEAR}/`;
    const rows = festivalsInYear(LIST_YEAR).filter((e) => festivals.some((z) => z.slug === e.slug)).map((e) => { const f = festivals.find((z) => z.slug === e.slug); const x = lf(f, L); return { e, f, x }; });
    const notes = [...new Set(rows.filter((r) => r.e.note).map((r) => `${r.x.name}: ${noteText(L.code, r.e)}`))];
    // month by month, each with its own H2 (Search Console 30 Nov: "january festival 2027", "festivals in january 2027") and a link to that month's calendar
    const MT = {
      hi: { h: (m, y) => `${m} ${y} के त्योहार`, p: (m, y, n, ns) => `${m} ${y} में ${n} बड़े त्योहार: ${ns.join(', ')}।`, cal: (m, y) => `${m} ${y} का कैलेंडर (छुट्टियों के साथ)` },
      hinglish: { h: (m, y) => `${m} ${y} ke tyohar`, p: (m, y, n, ns) => `${m} ${y} mein ${n} bade tyohar: ${ns.join(', ')}.`, cal: (m, y) => `${m} ${y} ka calendar (chhuttiyon ke saath)` },
      en: { h: (m, y) => `Festivals in ${m} ${y}`, p: (m, y, n, ns) => `${n} major festival${n > 1 ? 's' : ''} in ${m} ${y}: ${ns.join(', ')}.`, cal: (m, y) => `${m} ${y} calendar with holidays` },
      bn: { h: (m, y) => `${m} ${y}-এর উৎসব`, p: (m, y, n, ns) => `${m} ${y}-এ ${n}টি বড় উৎসব: ${ns.join(', ')}।`, cal: (m, y) => `${m} ${y}-এর ক্যালেন্ডার (ছুটিসহ)` },
    }[L.code];
    const byMonth = [];
    rows.forEach((r) => { const mi = +r.e.d.slice(5, 7) - 1; let g = byMonth.find((z) => z.mi === mi); if (!g) byMonth.push((g = { mi, slug: SLUG_M[mi], name: fmt(L.code, `${LIST_YEAR}-${r.e.d.slice(5, 7)}-01`).split(' ').slice(1, -1).join(' '), rows: [] })); g.rows.push(r); });
    byMonth.sort((a, b) => a.mi - b.mi);
    write(
      L,
      path,
      page(L, {
        path,
        title: DT.listTitle(LIST_YEAR),
        description: DT.listDesc(LIST_YEAR),
        jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [T.nav.festivals, '/festivals/'], [String(LIST_YEAR), path]]), { '@context': 'https://schema.org', '@type': 'ItemList', name: DT.listH1(LIST_YEAR).replace('📅 ', ''), itemListElement: rows.map((r, k) => ({ '@type': 'ListItem', position: k + 1, name: `${r.x.name} — ${fmt(L.code, r.e.d)}`, url: `${SITE}${P(L, `/festivals/${r.f.slug}/`)}` })) }],
        body: `<div class="wrap narrow article">
<p class="crumbs"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › <a href="${P(L, '/festivals/')}">${esc(T.nav.festivals)}</a> › ${LIST_YEAR}</p>
<h1>${esc(DT.listH1(LIST_YEAR))}</h1>
<p class="lead">${esc(DT.listLead(LIST_YEAR))}</p>
<p class="chips">${byMonth.map((g) => `<a class="tag" href="#m-${g.slug}">${esc(g.name)}</a>`).join(' ')}</p>
${byMonth.map((g) => `<h2 id="m-${g.slug}">${esc(MT.h(g.name, LIST_YEAR))}</h2>
<p>${esc(MT.p(g.name, LIST_YEAR, g.rows.length, g.rows.map((r) => r.x.name)))}${LIST_YEAR === CAL_YEAR ? ` <a href="${P(L, `/calendar/${CAL_YEAR}/${g.slug}/`)}">📅 ${esc(MT.cal(g.name, LIST_YEAR))}</a>` : ''}</p>
<div class="tblwrap"><table class="dates"><tr><th>${esc(DT.th[0])}</th><th>${esc(DT.th[1])}</th><th>${esc(DT.th[2])}</th></tr>
${g.rows.map((r) => `<tr><td>${r.f.emoji} <a href="${P(L, `/festivals/${r.f.slug}/`)}">${esc(r.x.name)}</a></td><td>${esc(fmt(L.code, r.e.d))}${r.e.approx ? ` (${esc(DT.approx)})` : ''}</td><td>${esc(weekday(L.code, r.e.d))}</td></tr>`).join('\n')}
</table></div>`).join('\n')}
${notes.length ? `<ul class="note">${notes.map((n) => `<li>${esc(n)}</li>`).join('')}</ul>` : ''}
<p class="note">${esc(DT.local)}</p>
<p class="note">✅ ${esc(DT.checked)}</p>
<div class="ad" aria-hidden="true"></div>
<h2>${esc(T.festival.moreH)}</h2>
<div class="grid">${upcoming().slice(0, 6).map(festivalCard(L)).join('')}</div>
</div>`,
      }),
    );
  }

  // Calendar pages (/calendar/2027/ and /calendar/2027/<month>/)
  {
    const C = CT[L.code], Y = CAL_YEAR, MN = (i) => fmt(L.code, `${Y}-${String(i + 1).padStart(2, '0')}-01`).replace(/^1 /, '').replace(` ${Y}`, '');
    const hijri = hijriStarts(Y), hname = (n) => (islamic.months.find((x) => x.n === n) || {})[L.code] || '';
    // every marked day of the year: { d, emoji, name, href, holiday, approx, hijri }
    const marks = [];
    Object.entries(DATES).forEach(([slug, list]) => list.filter((x) => x.d.startsWith(`${Y}-`)).forEach((x) => {
      const f = allFestivals.find((z) => z.slug === slug); if (!f) return;
      const live = festivals.some((z) => z.slug === slug);
      marks.push({ d: x.d, emoji: f.emoji, name: lf(f, L).name, href: live ? P(L, `/festivals/${slug}/`) : '', holiday: HOLIDAY_SLUGS.includes(slug), approx: !!x.approx });
    }));
    NATIONAL.forEach((n) => marks.push({ d: `${Y}${n.d}`, emoji: n.emoji, name: n[L.code], href: '', holiday: true }));
    hijri.forEach((h) => marks.push({ d: h.ymd, emoji: '🌙', name: C.hijriStart(hname(h.n)), href: P(L, '/islamic-calendar/'), hijri: true }));
    marks.sort((a, b) => a.d.localeCompare(b.d));
    const days = (m) => new Date(Date.UTC(+Y, m + 1, 0)).getUTCDate();
    const first = (m) => new Date(Date.UTC(+Y, m, 1)).getUTCDay();
    const ymd = (m, d) => `${Y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const grid = (m, big) => {
      let h = `<table class="cal${big ? ' big' : ''}"><tr>${WDS[L.code].map((w, k) => `<th${k === 0 ? ' class="sun"' : ''}>${esc(w)}</th>`).join('')}</tr><tr>`;
      for (let k = 0; k < first(m); k++) h += '<td></td>';
      for (let d = 1; d <= days(m); d++) {
        const col = (first(m) + d - 1) % 7, ms = marks.filter((x) => x.d === ymd(m, d)), hol = ms.some((x) => x.holiday);
        if (col === 0 && d > 1) h += '</tr><tr>';
        h += `<td class="${[col === 0 ? 'sun' : '', hol ? 'hol' : '', ms.length ? 'mk' : ''].filter(Boolean).join(' ')}"><b>${d}</b>${big ? ms.map((x) => `<span>${x.emoji} ${esc(x.name.replace(/ \((approx\.|लगभग|lagbhag|আনুমানিক)\)$/, ''))}</span>`).join('') : ''}</td>`;
      }
      return h + '</tr></table>';
    };
    const css = `<style>.cal{width:100%;border-collapse:collapse;table-layout:fixed;margin:8px 0}.cal th{font-size:.75rem;padding:4px 0;opacity:.75}.cal td{text-align:center;padding:4px 0;font-size:.85rem;border-radius:8px}.cal .sun{color:#d6336c}.cal td.hol{background:rgba(214,51,108,.12);color:#d6336c;font-weight:700}.cal td.mk:not(.hol){background:rgba(245,159,0,.16)}.cal.big td{vertical-align:top;height:64px;border:1px solid rgba(128,128,128,.2);text-align:start;padding:4px}.cal.big b{display:block;font-size:1rem}.cal.big span{display:block;font-size:.62rem;line-height:1.2;margin-top:2px;font-weight:600;overflow-wrap:anywhere}.calgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:14px}.calgrid a.mon{display:block;padding:10px;border:1px solid rgba(128,128,128,.25);border-radius:14px;text-decoration:none;color:inherit}.calgrid h3{margin:0 0 4px;font-size:1.05rem}.calnav{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;margin:12px 0}@media print{header,footer,nav,.ad,.calnav,.btns,.share,.no-print{display:none!important}.cal.big td{height:80px}}</style>`;
    const fest = (m) => marks.filter((x) => x.d.slice(5, 7) === String(m + 1).padStart(2, '0'));
    const li = (x) => `<li>${x.emoji} <b>${esc(fmt(L.code, x.d))}</b> (${esc(weekday(L.code, x.d))}) — ${x.href ? `<a href="${x.href}">${esc(x.name)}</a>` : esc(x.name)}${x.approx ? ` (${esc(C.approx)})` : ''}${x.holiday ? ` · <span class="hol">${esc(C.holiday)}</span>` : ''}</li>`;
    const ypath = `/calendar/${Y}/`;
    write(L, ypath, page(L, {
      path: ypath, title: C.yearTitle(Y), description: C.yearDesc(Y),
      jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [T.nav.festivals, '/festivals/'], [C.nav, ypath]])],
      body: `${css}<div class="wrap article">
<p class="crumbs"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › <a href="${P(L, '/festivals/')}">${esc(T.nav.festivals)}</a> › ${esc(C.nav)}</p>
<h1>${esc(C.yearH1(Y))}</h1>
<p class="lead">${esc(C.yearLead(Y))}</p>
<div class="btns"><button class="btn btn-ghost" onclick="print()">${esc(C.print)}</button> <a class="btn btn-ghost" href="${P(L, `/festivals/${Y}/`)}">${esc(C.list(Y))}</a></div>
<div class="calgrid">${SLUG_M.map((s, m) => `<a class="mon" href="${P(L, `${ypath}${s}/`)}"><h3>${esc(MN(m))}</h3>${grid(m, false)}</a>`).join('')}</div>
<div class="ad" aria-hidden="true"></div>
<h2>${esc(C.festH.replace(/इस महीने के |this month|Is mahine ke |এই মাসের /, ''))} ${Y}</h2>
<ul>${marks.filter((x) => !x.hijri).map(li).join('')}</ul>
<p class="note">${esc(C.panchang)} ${esc(C.hijriNote)}</p>
</div>`,
    }));
    // meta description: festivals first, then fixed national/international days, each with its date ("Eid ul-Adha (17 May)"),
    // as many as fit in ~160 characters (1 Dec 2026: month pages at pos ~5 with 0 clicks; the old text named 1–2 festivals, no dates)
    const monthDescFor = (name, m, fs) => {
      const dm = (ymdStr) => fmt(L.code, ymdStr).replace(/ \d{4}$/, '');
      const items = [...fs.filter((x) => !x.hijri).map((x) => [x.d, `${x.name.replace(/\s*\([^)]*\)/g, '')} (${dm(x.d)})`]), ...MONTH_MORE[m].days.map(([d, t]) => [ymd(m, d), `${t[L.code].split(/[;,(]/)[0].trim()} (${dm(ymd(m, d))})`])];
      const list = [], txt = (l) => [...l].sort((a, b) => a[0].localeCompare(b[0])).map((x) => x[1]).join(', ');
      for (const it of items) { if (C.monthDesc(name, Y, txt([...list, it])).length > 160) break; list.push(it); } // festivals get the space first, shown in date order
      return C.monthDesc(name, Y, txt(list));
    };
    SLUG_M.forEach((s, m) => {
      const path = `${ypath}${s}/`, name = MN(m), fs = fest(m), sun = [...Array(days(m))].filter((_, d) => (first(m) + d) % 7 === 0).length, sat = [...Array(days(m))].filter((_, d) => (first(m) + d) % 7 === 6).length;
      const hol = fs.filter((x) => x.holiday).map((x) => `${x.name} (${fmt(L.code, x.d)})`).join(', ');
      const cg = Y === '2027' ? calGuide(m, L.code, { esc, fmt, weekday, monthName: name }) : null;
      const faq = [...C.faq(name, Y, days(m), sun, hol), ...(cg ? cg.faq : [])];
      const prev = m > 0 ? `${ypath}${SLUG_M[m - 1]}/` : '', next = m < 11 ? `${ypath}${SLUG_M[m + 1]}/` : '';
      write(L, path, page(L, {
        path, title: C.monthTitle(name, Y), description: monthDescFor(name, m, fs),
        jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [C.nav, ypath], [name, path]]), { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }],
        body: `${css}<div class="wrap narrow article">
<p class="crumbs"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › <a href="${P(L, ypath)}">${esc(C.nav)}</a> › ${esc(name)}</p>
<h1>${esc(C.monthH1(name, Y))}</h1>
<p class="lead">${esc(C.facts(name, Y, days(m), sun, sat))} ${esc(C.startsOn(name, weekday(L.code, ymd(m, 1))))}</p>
<div class="btns"><button class="btn btn-ghost" onclick="print()">${esc(C.print)}</button></div>
${grid(m, true)}
<div class="calnav">${prev ? `<a href="${P(L, prev)}">${esc(C.prev)}</a>` : '<span></span>'}<a href="${P(L, ypath)}">${esc(C.all(Y))}</a>${next ? `<a href="${P(L, next)}">${esc(C.next)}</a>` : '<span></span>'}</div>
${cg ? cg.table : ''}
<h2>${esc(C.festH)}</h2>
${fs.filter((x) => !x.hijri).length ? `<ul>${fs.filter((x) => !x.hijri).map(li).join('')}</ul>` : `<p>${esc(C.none)}</p>`}
${fs.some((x) => x.hijri) ? `<h2>${esc(C.hijriH)}</h2><ul>${fs.filter((x) => x.hijri).map(li).join('')}</ul><p class="note">${esc(C.hijriNote)}</p>` : ''}
<h2>${esc(MONTH_MORE_H.days[L.code])}</h2>
<ul>${MONTH_MORE[m].days.map(([d, t]) => `<li><b>${esc(fmt(L.code, ymd(m, d)))}</b> — ${esc(t[L.code])}</li>`).join('')}</ul>
<h2>${esc(MONTH_MORE_H.about[L.code])}</h2>
<p>${esc(MONTH_MORE[m].about[L.code])}</p>
${cg ? cg.html : ''}
<p class="note">${esc(C.panchang)}</p>
<div class="ad" aria-hidden="true"></div>
<h2>${esc(C.faqH)}</h2>
${faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('\n')}
</div>`,
      }));
    });
  }

  // Weather pages (/mausam/ + one page per city)
  buildWeather(L, { page, write, P, esc, T, breadcrumbLd, LANGS });
  buildTravel(L, { page, write, P, esc, T, breadcrumbLd });
  buildNuskhe(L, { page, write, P, esc, T, breadcrumbLd, articleLd });
  buildSehat(L, { page, write, P, esc, T, breadcrumbLd, articleLd, LANGS });
  buildPaisa(L, { page, write, P, esc, T, breadcrumbLd, articleLd, LANGS });
  buildJeevani(L, { page, write, P, esc, T, breadcrumbLd, articleLd, LANGS });
  buildSurya(L, { page, write, P, esc, T, breadcrumbLd, articleLd });
  buildCreatorGuide(L, { page, write, P, esc, T, breadcrumbLd });
  buildTithi(L, { page, write, P, esc, T, breadcrumbLd });
  if (HOLIDAYS_LIVE) buildHolidays(L, { page, write, P, esc, T, breadcrumbLd, today: todayIST(), festYear: LIST_YEAR, calYear: CAL_YEAR });
  buildSarkari(L, { page, write, P, esc, T, breadcrumbLd, LANGS });
  buildKaise(L, { page, write, P, esc, T, breadcrumbLd }); // how-to guides that lead to the tools (2 Dec 2026)
  buildPranayam(L, { page, write, P, esc, T, breadcrumbLd });
  buildNumberWords(L, { page, write, P, esc, T, breadcrumbLd });
  buildDesiNaap(L, { page, write, P, esc, T, breadcrumbLd });
  buildRto(L, { page, write, P, esc, T, breadcrumbLd, LANGS });
  buildTaxPages(L, { page, write, P, esc, T, breadcrumbLd, LANGS });
  buildRegimeGuide(L, { page, write, P, esc, T, breadcrumbLd, LANGS });
  buildMoneyPages(L, { page, write, P, esc, T, breadcrumbLd, LANGS });
  buildRamzan(L, { page, write, P, esc, T, breadcrumbLd, LANGS, worldHub: WORLD_NAMAZ_LIVE ? worldHubHtml(L, 'ramzan', P, esc) : '' });
  buildNamaz(L, { page, write, P, esc, T, breadcrumbLd, LANGS, worldHub: WORLD_NAMAZ_LIVE ? worldHubHtml(L, 'namaz', P, esc) : '' });
  buildNamazWaqt(L, { page, write, P, esc, T, breadcrumbLd, articleLd, LANGS });
  if (WORLD_NAMAZ_LIVE) buildWorldNamaz(L, { page, write, P, esc, T, breadcrumbLd, LANGS });
  buildBoardExam(L, { page, write, P, esc, T, breadcrumbLd, LANGS });
  buildUpBoard(L, { page, write, P, esc, T, breadcrumbLd, LANGS });
  buildBiharBoard(L, { page, write, P, esc, T, breadcrumbLd, LANGS });
  buildStudyTimetable(L, { page, write, P, esc, T, breadcrumbLd, LANGS });
  buildValentine(L, { page, write, P, esc, T, breadcrumbLd, LANGS }); // 6 Dec 2026: /valentine-week/ (traffic plan #2)
  buildValentineInfo(L, { page, write, P, esc, T, breadcrumbLd, LANGS }); // 25 Dec 2026: /valentines-day/ (history) + /valentine-gift-ideas/
  buildApplications(L, { page, write, P, esc, T, breadcrumbLd, LANGS });
  buildDuas(L, { page, write, P, esc, T, breadcrumbLd, LANGS });
  buildRashtragan(L, { page, write, P, esc, T, breadcrumbLd, LANGS });
  buildManch(L, { page, write, P, esc, T, breadcrumbLd, LANGS });
  buildTiranga(L, { page, write, P, esc, T, breadcrumbLd, LANGS });
  buildRdQuiz(L, { page, write, P, esc, T, breadcrumbLd, LANGS });
  buildRdSlogan(L, { page, write, P, esc, T, breadcrumbLd, LANGS });
  buildRashi(L, { page, write, P, esc, T, breadcrumbLd, LANGS });
  buildNavratri(L, { page, write, P, esc, T, breadcrumbLd, LANGS });
  buildVyakaran(L, { page, write, P, esc, T, breadcrumbLd, LANGS });
  buildWorld(L, { page, write, P, esc, T, breadcrumbLd, fx: FX, indiaLive: TIME_INDIA_LIVE });
  buildCurrencyCompare(L, { page, write, P, esc, T, breadcrumbLd, faqLd, fxAll: FX_ALL }); // 13 Dec 2026: any two countries
  buildSunCompare(L, { page, write, P, esc, T, breadcrumbLd });
  buildConstruction(L, { page, write, P, esc, T, breadcrumbLd });
  buildSolar(L, { page, write, P, esc, T, breadcrumbLd });
  buildBanglaTarikh(L, { page, write, P, esc, T, breadcrumbLd, today: todayIST() });
  buildAaj(L, { page, write, P, esc, T, breadcrumbLd, festName: (slug, LL) => { const f = allFestivals.find((z) => z.slug === slug); return f ? lf(f, LL).name : null; } });
  if (L.code === 'en') buildRegionalWishes(L, { page, write, esc, T, breadcrumbLd, liveFest: new Set(festivals.map((f) => f.slug)) });

  // "Kitne din baaki" hub: every upcoming festival (same dates as the festival pages) + board exams, live counters
  buildCountdown(L, { page, write, P, esc, T, breadcrumbLd, LANGS, today: todayIST(), fmtDate: fmt, wdName: weekday, events: festivals.map((f) => { const x = lf(f, L), nd = nextFestivalDate(f.slug, L.code, x.name, todayIST()); return nd && { name: x.name, emoji: f.emoji, ymd: nd.ymd, approx: nd.approx, path: `/festivals/${f.slug}/`, date: nd.date, weekday: nd.weekday }; }).filter(Boolean) });

  // Festival pages
  if (L.code === 'hi') { const ro = datesRunningOut(todayIST()); if (ro.length) console.warn(`⚠️  Festival dates running out within 90 days — add next year's date in src/festival-dates.mjs: ${ro.join(', ')}`); }
  festivals.forEach((f, i) => {
    const path = `/festivals/${f.slug}/`;
    const x = lf(f, L);
    const F = T.festival;
    const next = [1, 2, 3].map((k) => festivals[(i + k) % festivals.length]);
    const DT = DATE_TEXT[L.code];
    const nd = nextFestivalDate(f.slug, L.code, x.name, todayIST());
    const why = whyFaq(f.slug, L.code);
    const seo = festSeo(f.slug, L.code, nd); // keyword title/desc + extra sections/FAQs from GSC queries (src/festival-seo.mjs)
    const faq = [...(nd ? [{ q: nd.q, a: nd.a }] : []), ...(seo ? seo.faq : []), ...(f.slug === 'new-year' ? NY_UI.faq[L.code].map(([q, a]) => ({ q, a })) : []), ...(why ? [why] : []), ...x.faq];
    write(
      L,
      path,
      page(L, {
        path,
        title: seo ? seo.title : nd ? DT.titleY(x.name, nd.year) : F.title(x.name, x.alt),
        description: seo ? seo.desc : clipDesc(nd ? `${nd.a} ${F.desc(x.name, x.when)}` : F.desc(x.name, x.when)),
        jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [T.nav.festivals, '/festivals/'], [x.name, path]]), articleLd(L, `${x.name} (${x.alt})`, path), faqLd(faq)],
        body: `<article class="wrap narrow article">
<p class="crumbs"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › <a href="${P(L, '/festivals/')}">${esc(T.nav.festivals)}</a> › ${esc(x.name)}</p>
${fromBanner(L, F.greet(x.name), f.emoji)}
<h1>${f.emoji} ${esc(x.name)}${nd ? ` ${esc(String(nd.year))}` : ''} <span style="color:var(--muted);font-weight:600">· ${esc(x.alt)}</span></h1>
${nd ? `<div class="when-box"><p class="when-q">📅 ${esc(nd.q)}</p><p class="when-a"><b>${esc(nd.date)}</b>, ${esc(nd.weekday)}${nd.approx ? ` (${esc(DT.approx)})` : ''} · <span class="when-left">${esc(nd.left)}</span></p><p class="when-note">${esc(nd.a)} <a href="${P(L, `/festivals/${LIST_YEAR}/`)}">${esc(DT.listLink(LIST_YEAR))}</a></p></div>` : ''}
<p class="lead">${esc(x.intro)}</p>
${f.slug === 'new-year' ? midnightWidget(L.code, P, L, 'ny', TIME_INDIA_LIVE) : ''}
${celebrateButton(L, 'festival', f.slug)}
${seo && seo.top ? `<div class="btns"><a class="btn btn-ghost" href="${P(L, seo.top[0])}">${esc(seo.top[1])}</a></div>` : ''}
${NAVRATRI_FEST_LINK[f.slug] && ['hi', 'en', 'bn'].includes(L.code) ? `<div class="btns"><a class="btn btn-ghost" href="${P(L, '/navratri/')}">🪔 ${esc({ hi: 'नवरात्रि 2027 — किस दिन कौन सी देवी', en: 'Navratri 2027 — which goddess on which day', bn: 'নবরাত্রি ২০২৭ — কোন দিন কোন দেবী' }[L.code])}</a></div>` : ''}
${(() => { // school speech + essay for this festival (2 Dec 2026: essays linked too, e.g. Christmas / New Year)
  const sp = SPEECHES.find((x) => x.festival === f.slug), es = ESSAYS.find((x) => (x.festival || x.slug) === f.slug);
  const b = [sp && `<a class="btn btn-ghost" href="${P(L, `/speech/${sp.slug}/`)}">🎤 ${esc(sp[L.code].h1.replace(/^\S+\s/, ''))}</a>`, es && `<a class="btn btn-ghost" href="${P(L, `/nibandh/${es.slug}/`)}">📝 ${esc(es[L.code].h1.replace(/^\S+\s/, ''))}</a>`].filter(Boolean);
  return b.length ? `<div class="btns">${b.join(' ')}</div>` : '';
})()}
${NAAM_LIVE && NAAM_OCCASIONS.some((o) => o.slug === f.slug) ? `<div class="btns"><a class="btn btn-ghost" href="${P(L, `/naam-wali-image/${f.slug}/`)}">🖼️ ${esc(NAAM_OCCASIONS.find((o) => o.slug === f.slug)[L.code][0])}</a></div>` : ''}
<div class="facts">
<div class="fact"><b>${esc(F.when)}</b>${esc(x.when)}</div>
<div class="fact"><b>${esc(F.where)}</b>${esc(x.where)}</div>
</div>
${[...(seo ? seo.sections : []), ...x.sections].map((s) => `<h2>${esc(s.h)}</h2>\n${paragraphs(s.p)}${s.list ? `\n<ul>${s.list.map((li) => `<li>${esc(li)}</li>`).join('')}</ul>` : ''}`).join('\n')}
${f.slug === 'new-year' ? `<h2>🌍 ${esc(NY_UI.h[L.code])}</h2>\n<p>${esc(NY_UI.note[L.code])}</p>\n<div class="table-wrap"><table class="months"><thead><tr><th>${esc(NY_UI.cols[L.code][0])}</th><th>${esc(NY_UI.cols[L.code][1])}</th></tr></thead><tbody>${NY_PLACES.map(([off, n, t]) => `<tr${off === 330 ? ' style="font-weight:700"' : ''}><td>${t && TIME_INDIA_LIVE ? `<a href="${P(L, t)}">${esc(n[L.code])}</a>` : esc(n[L.code])}</td><td>${esc(nyIST(off, L.code))}</td></tr>`).join('')}</tbody></table></div>` : ''}
${seo && seo.links ? `<h2>${esc(seo.links.h)}</h2>\n<p class="chips">${seo.links.items.map(([href, label]) => `<a class="tag" href="${href.startsWith('=') ? href.slice(1) : P(L, href)}">${esc(label)}</a>`).join(' ')}</p>` : ''}
<div class="ad" aria-hidden="true"></div>
<h2>${esc(F.wishesH(x.name))}</h2>
<ul class="wish-list">${wishItems(L, x.wishes)}</ul>
<h2>${esc(F.wishes2H(x.name))}</h2>
<ul class="wish-list">${wishItems(L, x.wishes2)}</ul>
${(() => { const w = wishes.find((o) => (o.card === f.slug || o.slug === `happy-${f.slug}`) && WISH_TITLES[o.slug]); return w ? `<div class="btns"><a class="btn btn-primary" href="${P(L, `/wishes/${w.slug}/`)}">${w.emoji} ${esc(WISH_TITLES[w.slug][L.code].split(' — ')[0])} →</a></div>` : ''; })()}
${pairsBlock(L, f.slug, x.name)}
${shareBox(L, path, F.shareTitle(x.name), x.wishes[0])}
<div class="cta"><p>${esc(F.cta(x.name))}</p><a class="btn btn-primary" href="${P(L, `/wish-card/?f=${f.slug}`)}">${esc(T.home.btnCard)}</a></div>
${x.summary.length && F.summaryH ? `<h2>${esc(F.summaryH)}</h2>\n${paragraphs(x.summary)}` : ''}
<h2>${esc(F.faqH)}</h2>
${faqBlock(faq)}
<h2>${esc(F.moreH)}</h2>
<div class="grid">${next.map(festivalCard(L)).join('')}</div>
</article>`,
      }),
    );
  });

  // Wishes index
  write(
    L,
    '/wishes/',
    page(L, {
      path: '/wishes/',
      title: T.wishIndex.title,
      description: T.wishIndex.desc,
      jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [T.nav.wishes, '/wishes/']])],
      body: `<div class="wrap article">
<p class="crumbs"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › ${esc(T.nav.wishes)}</p>
<h1>${esc(T.wishIndex.h1)}</h1>
<p class="lead">${esc(T.wishIndex.lead)}</p>
<div class="grid wgrid">${sortedWishCards(L).join('')}</div>${DL_JS(L.code)}
<p class="chips"><a class="tag" href="${P(L, '/valentine-week/')}">❤️ ${esc({ hi: 'वैलेंटाइन वीक 2027 लिस्ट', en: 'Valentine Week 2027 list', hinglish: 'Valentine Week 2027 list', bn: 'ভ্যালেন্টাইন সপ্তাহ ২০২৭' }[L.code])}</a> ${LOVE_PAGES.map((lp) => `<a class="tag" href="${P(L, lovePath(lp))}">${esc(LOVE_LINK[lp.parent][L.code][0])}</a>`).join(' ')}</p>
<h2>🌐 ${esc({ hi: 'दूसरी भारतीय भाषाओं में शुभकामनाएँ', en: 'Wishes in other Indian languages', hinglish: 'Doosri Indian bhashaon mein wishes', bn: 'অন্য ভারতীয় ভাষায় শুভেচ্ছা' }[L.code])}</h2>
<p class="chips">${RLANGS.map((o) => `<a class="tag" href="/wishes/${o.slug}/" lang="${o.html}">${esc(o.name)} · ${o.en}</a>`).join(' ')}</p>
<h2>${esc(T.wishIndex.festH)}</h2>
<p>${T.wishIndex.festP(P(L, '/festivals/'))}</p>
</div>`,
    }),
  );

  // Birthday: 50+ Hindi–English pairs by relation (Search Console 26 Nov: "birthday wishes in hindi english", pos ~9)
  const bdayPairs = (LL) => { const B = BDAY_UI[LL.code]; return `<h2>${esc(B.h)}</h2><p>${esc(B.p)}</p><p class="chips">${BDAY.map(([k, h]) => `<a class="tag" href="#bd-${k}">${esc(h[LL.code])}</a>`).join(' ')}</p>${BDAY.map(([k, h, list]) => `<h3 id="bd-${k}">${esc(h[LL.code])}</h3><ul class="wish-list">${list.map(([a, b]) => `<li><span>${esc(a)}<br><i style="color:var(--muted)">${esc(b)}</i></span><button class="copy" type="button" data-copy="${esc(`${a}\n${b}`)}" data-done="${esc(ui[LL.code].copied)}">${esc(B.both)}</button></li>`).join('')}</ul>`).join('')}`; };
  const BDAY_TITLE = { hi: 'जन्मदिन की शुभकामनाएँ हिंदी और English में — 80+ दिल छू लेने वाली | NextGrade', en: 'Birthday Wishes in Hindi and English — 80+ Heart Touching, 2 Line | NextGrade', hinglish: 'Birthday Wishes in Hindi English — 80+ Heart Touching, 2 Line | NextGrade', bn: 'জন্মদিনের শুভেচ্ছা — হিন্দি, English আর বাংলায় ৮০+ বার্তা | NextGrade' };
  // GSC 23–28 Nov 2026: "marriage anniversary wishes in hindi and english" 113 impr pos 9.3, "... beti damad", "... bua and fufa ji"
  const ANNIV_DESC = { hi: 'पत्नी और पति के लिए रोमांटिक संदेश और शायरी, माँ-पापा, बेटी-दामाद, भैया-भाभी, दीदी-जीजू, बुआ-फूफा और दोस्तों के लिए शादी की सालगिरह की 100+ शुभकामनाएँ — हर एक हिंदी और English में।', en: '100+ marriage anniversary wishes in Hindi and English: romantic wishes and shayari for your wife or husband, and wishes for parents, daughter and son-in-law, bhaiya-bhabhi, didi-jiju, bua-fufa ji and friends.', hinglish: 'Wife aur husband ke liye romantic wishes aur shayari, maa-papa, beti-damad, bhaiya-bhabhi, didi-jiju, bua-fufa aur doston ke liye 100+ marriage anniversary wishes — har ek Hindi aur English mein.', bn: 'স্ত্রী আর স্বামীর জন্য রোমান্টিক শুভেচ্ছা ও শায়েরি, আর বাবা-মা, মেয়ে-জামাই, দাদা-বৌদি, দিদি-জামাইবাবু ও বন্ধুদের জন্য ১০০+ বিবাহবার্ষিকীর শুভেচ্ছা — হিন্দি আর English দুটোতে।' };
  // 4 Dec 2026: /wishes/happy-new-year/ (GSC: "new year 2027" 491 impr pos 9.5)
  // 5 Dec 2026: /wishes/merry-christmas/ (GSC 2 Dec: /festivals/christmas/ 906 impr pos 8.3, 0 clicks)
  const XMAS_WISH_DESC = { hi: 'मेरी क्रिसमस की 120+ शुभकामनाएँ हिंदी और English में — दोस्त, परिवार, पति-पत्नी, बच्चे (सांता), बॉस, ग्राहक, टीचर, आशीर्वाद वाले संदेश, शायरी और स्टेटस। कॉपी करें, WhatsApp पर भेजें।', en: '120+ Merry Christmas wishes in Hindi and English — for friends, family, your partner, kids (Santa), boss, customers and teachers, with blessings, shayari and status lines. Copy and send on WhatsApp.', hinglish: '120+ Merry Christmas wishes Hindi aur English mein — dost, family, pati-patni, bachche (Santa), boss, customers, teacher, aashirwaad wale messages, shayari aur status. Copy karo, WhatsApp par bhejo.', bn: 'মেরি ক্রিসমাসের ১২০+ শুভেচ্ছা হিন্দি আর English-এ — বন্ধু, পরিবার, জীবনসঙ্গী, ছোটদের (সান্তা), বস, গ্রাহক, শিক্ষক, আশীর্বাদ, শায়েরি আর স্ট্যাটাস। কপি করে WhatsApp-এ পাঠাও।' };
  const NY_WISH_DESC = { hi: 'हैप्पी न्यू ईयर 2027 की 120+ शुभकामनाएँ हिंदी और English में — पति-पत्नी, गर्लफ्रेंड, माँ-पापा, दोस्त (मज़ेदार), बॉस, ग्राहक, टीचर, एडवांस विश, शायरी और स्टेटस। कॉपी करें, WhatsApp पर भेजें।', en: '120+ Happy New Year 2027 wishes in Hindi and English for your wife or husband, girlfriend, parents, friends (funny too), boss, customers and teachers, plus advance wishes, shayari and status lines. Copy and send on WhatsApp.', hinglish: '120+ Happy New Year 2027 wishes Hindi aur English mein — wife-husband, girlfriend, maa-papa, dost (funny), boss, customers, teachers, advance wishes, shayari aur status. Copy karo, WhatsApp pe bhejo.', bn: 'হ্যাপি নিউ ইয়ার ২০২৭-এর ১২০+ শুভেচ্ছা হিন্দি আর English-এ — স্বামী-স্ত্রী, প্রিয়জন, মা-বাবা, বন্ধু, বস, গ্রাহক, শিক্ষক, আগাম শুভেচ্ছা, শায়েরি আর স্ট্যাটাস।' };
  const BDAY_DESC = { hi: 'जन्मदिन की 80+ दिल छू लेने वाली और 2 लाइन वाली शुभकामनाएँ, हर एक हिंदी और English में — एक टैप में कॉपी करें या WhatsApp पर भेजें। माँ, पापा, बहन, भाई, दोस्त, पत्नी, पति के लिए अलग पेज भी।', en: '80+ heart-touching and 2-line birthday wishes, each in Hindi and English — copy in one tap or send on WhatsApp. Plus a page each for mom, dad, sister, brother, friend, wife and husband.', hinglish: '80+ dil chhoo lene wali aur 2 line wali birthday wishes, har ek Hindi aur English mein — ek tap mein copy karein ya WhatsApp par bhejein. Maa, papa, behen, bhai, dost, wife, husband ke liye alag page bhi.', bn: 'মা, বাবা, ভাই, বোন, বন্ধু, স্বামী/স্ত্রী আর ছোটদের জন্য ৮০+ জন্মদিনের শুভেচ্ছা — হিন্দি আর English দুটোতে, সঙ্গে বাংলা। কপি করুন বা WhatsApp-এ পাঠান।' };
  // Wish pages
  wishes.forEach((w) => {
    const path = `/wishes/${w.slug}/`;
    const x = lw(w, L);
    const W = T.wish;
    const more = nextOf(wishes, w);
    // custom keyword title (Search Console queries); its part before ' — ' is also the H1
    const wishTitle = w.slug === 'birthday' ? BDAY_TITLE[L.code] : WISH_TITLES[w.slug] ? WISH_TITLES[w.slug][L.code] : null;
    write(
      L,
      path,
      page(L, {
        path,
        title: wishTitle || W.title(x.name, x.alt),
        description: w.slug === 'birthday' ? BDAY_DESC[L.code] : w.slug === 'anniversary' ? ANNIV_DESC[L.code] : w.slug === 'happy-new-year' ? NY_WISH_DESC[L.code] : w.slug === 'merry-christmas' ? XMAS_WISH_DESC[L.code] : DESC_JAN[w.slug] ? DESC_JAN[w.slug][L.code] : W.desc(x.name),
        jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [T.nav.wishes, '/wishes/'], [x.name, path]]), articleLd(L, `${x.name} (${x.alt})`, path), faqLd(x.faq)],
        body: `<article class="wrap narrow article">
<p class="crumbs"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › <a href="${P(L, '/wishes/')}">${esc(T.nav.wishes)}</a> › ${esc(x.name)}</p>
${fromBanner(L, x.greet, w.emoji)}
<h1>${w.emoji} ${wishTitle ? esc(wishTitle.split(' — ')[0]) : `${esc(x.name)} <span style="color:var(--muted);font-weight:600">· ${esc(x.alt)}</span>`}</h1>
<p class="lead">${esc(x.intro)}</p>
${w.slug === 'birthday' ? midnightWidget(L.code, P, L, 'next', TIME_INDIA_LIVE) : w.card === 'new-year' ? midnightWidget(L.code, P, L, 'ny', TIME_INDIA_LIVE) : ''}
${w.card ? celebrateButton(L, 'festival', w.card) : celebrateButton(L, 'wish', w.slug) || celebrateButton(L, 'festival', w.slug) || celebrateButton(L, 'festival', w.slug.replace(/^happy-/, ''))}
${pairsBlock(L, w.slug, x.name)}
${w.slug === 'happy-new-year' ? `<h3>${esc(NYREL_UI[L.code].otherH)}</h3><p class="chips">${NYRELS.map((o) => `<a class="tag" href="${P(L, `/wishes/happy-new-year/${o.slug}/`)}">${o.emoji} ${esc(o.name[L.code])}</a>`).join(' ')}</p>` : ''}
<div class="ad" aria-hidden="true"></div>
<h2>${esc(W.wishesH(x.name))}</h2>
<ul class="wish-list">${wishItems(L, x.wishes)}</ul>
<h2>${esc(W.wishes2H(x.name))}</h2>
<ul class="wish-list">${wishItems(L, x.wishes2)}</ul>
${WISH_LINKS_JAN[w.slug] ? `<h2>${esc(WISH_LINKS_JAN[w.slug][L.code][0])}</h2>\n<p class="chips">${WISH_LINKS_JAN[w.slug][L.code][1].map(([h, t]) => `<a class="tag" href="${h.startsWith('=') ? h.slice(1) : P(L, h)}">${esc(t)}</a>`).join(' ')}</p>` : ''}
${LOVE_LINK[w.slug] ? `<h3>${esc(LOVE_UI[L.code].parentH)}</h3>\n<p class="chips"><a class="tag" href="${P(L, `/wishes/${w.slug}/love/`)}">${esc(LOVE_LINK[w.slug][L.code][0])}</a></p>` : ''}
${shareBox(L, path, x.greet, x.wishes[0])}
<div class="cta"><p>${esc(W.cta(x.name))}</p><a class="btn btn-primary" href="${P(L, `/wish-card/?f=${w.card || w.slug}`)}">${esc(T.home.btnCard)}</a></div>
<h2>${esc(W.aboutH(x.name))}</h2>
${paragraphs(x.about)}
${x.summary.length && W.summaryH ? `<h2>${esc(W.summaryH)}</h2>\n${paragraphs(x.summary)}` : ''}
<h2>${esc(W.faqH)}</h2>
${faqBlock(x.faq)}
<h2>${esc(W.moreH)}</h2>
<div class="grid">${more.map(wishCard(L)).join('')}</div>
</article>`,
      }),
    );
  });

  // Birthday wishes by relation (/wishes/birthday/<rel>/, 2 Dec 2026): 16 own pairs + the relation's pairs from the main page,
  // status lines, shayari, tips and FAQ per relation
  BDAY_RELS.forEach((r) => {
    const U = BREL_UI[L.code], name = r.name[L.code], path = `/wishes/birthday/${r.slug}/`;
    const bx = lw(wishes.find((w) => w.slug === 'birthday'), L);
    const fromMain = (BDAY.find(([k]) => k === r.group) || [null, null, []])[2];
    const pairLi = ([a, b]) => `<li><span${a.includes('\n') ? ' style="white-space:pre-line"' : ''}>${esc(a)}<br><i style="color:var(--muted)">${esc(b)}</i></span><span class="wl-acts"><button class="copy" type="button" data-copy="${esc(`${a}\n${b}`)}" data-done="${esc(ui[L.code].copied)}">${esc(BDAY_UI[L.code].both)}</button><button class="copy wa" type="button" data-wa>WhatsApp</button></span></li>`;
    const shayariLi = ([a, b]) => `<li><span style="white-space:pre-line">${esc(a)}<br><i style="color:var(--muted)">${esc(b)}</i></span><span class="wl-acts"><button class="copy" type="button" data-copy="${esc(a)}" data-done="${esc(ui[L.code].copied)}">${esc(ui[L.code].copy)}</button><button class="copy wa" type="button" data-wa>WhatsApp</button></span></li>`;
    const faq = r.faq[L.code].map(([q, a]) => ({ q, a }));
    const h1 = r.title[L.code].split(' — ')[0];
    write(L, path, page(L, {
      path, title: r.title[L.code], description: r.desc[L.code],
      jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [T.nav.wishes, '/wishes/'], [bx.name, '/wishes/birthday/'], [name, path]]), articleLd(L, h1, path), faqLd(faq)],
      body: `<article class="wrap narrow article">
<p class="crumbs"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › <a href="${P(L, '/wishes/')}">${esc(T.nav.wishes)}</a> › <a href="${P(L, '/wishes/birthday/')}">${esc(bx.name)}</a> › ${esc(name)}</p>
${fromBanner(L, bx.greet, r.emoji)}
<h1>${r.emoji} ${esc(h1)}</h1>
<p class="lead">${esc(r.intro[L.code])}</p>
${celebrateButton(L, 'wish', 'birthday')}
<p class="chips"><a class="tag" href="#br-wishes">${esc(U.wishesNav)}</a> ${(r.extra || []).map(([k, h]) => `<a class="tag" href="#br-${k}">${esc(h[L.code])}</a> `).join('')}<a class="tag" href="#br-status">${esc(U.statusH)}</a> <a class="tag" href="#br-shayari">${esc(U.shayariH)}</a> <a class="tag" href="#br-tips">${esc(U.tipsH)}</a></p>
<h2 id="br-wishes">${esc(U.wishesH(name))}</h2>
<p>${esc(U.wishesP)}</p>
<ul class="wish-list">${[...r.pairs, ...fromMain].map(pairLi).join('')}</ul>
${(r.extra || []).map(([k, h, list]) => `<h3 id="br-${k}">${esc(h[L.code])}</h3><ul class="wish-list">${list.map(pairLi).join('')}</ul>`).join('')}
<div class="ad" aria-hidden="true"></div>
<h2 id="br-status">${esc(U.statusH)}</h2>
<ul class="wish-list">${r.status.map(pairLi).join('')}</ul>
<h2 id="br-shayari">${esc(U.shayariH)}</h2>
<ul class="wish-list">${r.shayari.map(shayariLi).join('')}</ul>
${shareBox(L, path, h1, r.pairs[0][L.code === 'en' ? 1 : 0])}
<div class="cta"><p>${esc(U.cta)}</p><a class="btn btn-primary" href="${P(L, '/wish-card/?f=birthday')}">${esc(T.home.btnCard)}</a></div>
<h2 id="br-tips">${esc(U.tipsH)}</h2>
<ul>${r.tips[L.code].map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
<h2>${esc(T.wish.faqH)}</h2>
${faqBlock(faq)}
<h2>${esc(U.otherH)}</h2>
<p class="chips">${BDAY_RELS.filter((o) => o.slug !== r.slug).map((o) => `<a class="tag" href="${P(L, `/wishes/birthday/${o.slug}/`)}">${o.emoji} ${esc(o.name[L.code])}</a>`).join(' ')} <a class="tag" href="${P(L, '/wishes/birthday/')}">🎂 ${esc(U.allLink)}</a></p>
<h2>${esc(BREL_NEXT[L.code][0])}</h2><p class="chips">${BREL_NEXT[L.code][1].map(([u, t]) => `<a class="tag" href="${P(L, u)}">${esc(t)}</a>`).join(' ')}</p>
</article>`,
    }));
  });

  // Anniversary wishes by relation (/wishes/anniversary/<rel>/, 13 Dec 2026): same layout as the birthday relation pages,
  // status lines, shayari, tips and FAQ per relation
  ANNIV_RELS.forEach((r) => {
    const U = AREL_UI[L.code], name = r.name[L.code], path = `/wishes/anniversary/${r.slug}/`;
    const bx = lw(wishes.find((w) => w.slug === 'anniversary'), L);
    const fromMain = ((PAIRS.anniversary || []).find(([k]) => k === r.group) || [null, null, []])[2];
    const pairLi = ([a, b]) => `<li><span>${esc(a)}<br><i style="color:var(--muted)">${esc(b)}</i></span><span class="wl-acts"><button class="copy" type="button" data-copy="${esc(`${a}\n${b}`)}" data-done="${esc(ui[L.code].copied)}">${esc(BDAY_UI[L.code].both)}</button><button class="copy wa" type="button" data-wa>WhatsApp</button></span></li>`;
    const shayariLi = ([a, b]) => `<li><span style="white-space:pre-line">${esc(a)}<br><i style="color:var(--muted)">${esc(b)}</i></span><span class="wl-acts"><button class="copy" type="button" data-copy="${esc(a)}" data-done="${esc(ui[L.code].copied)}">${esc(ui[L.code].copy)}</button><button class="copy wa" type="button" data-wa>WhatsApp</button></span></li>`;
    const faq = r.faq[L.code].map(([q, a]) => ({ q, a }));
    const h1 = r.title[L.code].split(' — ')[0];
    write(L, path, page(L, {
      path, title: r.title[L.code], description: r.desc[L.code],
      jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [T.nav.wishes, '/wishes/'], [bx.name, '/wishes/anniversary/'], [name, path]]), articleLd(L, h1, path), faqLd(faq)],
      body: `<article class="wrap narrow article">
<p class="crumbs"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › <a href="${P(L, '/wishes/')}">${esc(T.nav.wishes)}</a> › <a href="${P(L, '/wishes/anniversary/')}">${esc(bx.name)}</a> › ${esc(name)}</p>
${fromBanner(L, bx.greet, r.emoji)}
<h1>${r.emoji} ${esc(h1)}</h1>
<p class="lead">${esc(r.intro[L.code])}</p>
${celebrateButton(L, 'wish', 'anniversary')}
<p class="chips"><a class="tag" href="#br-wishes">${esc(U.wishesNav)}</a> ${(r.extra || []).map(([k, h]) => `<a class="tag" href="#br-${k}">${esc(h[L.code])}</a> `).join('')}<a class="tag" href="#br-status">${esc(U.statusH)}</a> <a class="tag" href="#br-shayari">${esc(U.shayariH)}</a> <a class="tag" href="#br-tips">${esc(U.tipsH)}</a></p>
<h2 id="br-wishes">${esc(U.wishesH(name))}</h2>
<p>${esc(U.wishesP)}</p>
<ul class="wish-list">${[...r.pairs, ...fromMain].map(pairLi).join('')}</ul>
${(r.extra || []).map(([k, h, list]) => `<h3 id="br-${k}">${esc(h[L.code])}</h3><ul class="wish-list">${list.map(pairLi).join('')}</ul>`).join('')}
<div class="ad" aria-hidden="true"></div>
<h2 id="br-status">${esc(U.statusH)}</h2>
<ul class="wish-list">${r.status.map(pairLi).join('')}</ul>
<h2 id="br-shayari">${esc(U.shayariH)}</h2>
<ul class="wish-list">${r.shayari.map(shayariLi).join('')}</ul>
${shareBox(L, path, h1, r.pairs[0][L.code === 'en' ? 1 : 0])}
<div class="cta"><p>${esc(U.cta)}</p><a class="btn btn-primary" href="${P(L, '/wish-card/?f=anniversary')}">${esc(T.home.btnCard)}</a></div>
<h2 id="br-tips">${esc(U.tipsH)}</h2>
<ul>${r.tips[L.code].map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
<h2>${esc(T.wish.faqH)}</h2>
${faqBlock(faq)}
<h2>${esc(U.otherH)}</h2>
<p class="chips">${ANNIV_RELS.filter((o) => o.slug !== r.slug).map((o) => `<a class="tag" href="${P(L, `/wishes/anniversary/${o.slug}/`)}">${o.emoji} ${esc(o.name[L.code])}</a>`).join(' ')} <a class="tag" href="${P(L, '/wishes/anniversary/')}">💍 ${esc(U.allLink)}</a></p>
<h2>${esc(AREL_NEXT[L.code][0])}</h2><p class="chips">${AREL_NEXT[L.code][1].map(([u, t]) => `<a class="tag" href="${P(L, u)}">${esc(t)}</a>`).join(' ')}</p>
</article>`,
    }));
  });

  // New Year wishes by relation (/wishes/happy-new-year/<rel>/, 16 Dec 2026, W6): same layout as the birthday relation pages,
  // status lines, shayari, tips and FAQ per relation
  NYRELS.forEach((r) => {
    const U = NYREL_UI[L.code], name = r.name[L.code], path = `/wishes/happy-new-year/${r.slug}/`;
    const bx = lw(wishes.find((w) => w.slug === 'happy-new-year'), L);
    const fromMain = ((PAIRS['happy-new-year'] || []).find(([k]) => k === r.group) || [null, null, []])[2];
    const pairLi = ([a, b]) => `<li><span>${esc(a)}<br><i style="color:var(--muted)">${esc(b)}</i></span><span class="wl-acts"><button class="copy" type="button" data-copy="${esc(`${a}\n${b}`)}" data-done="${esc(ui[L.code].copied)}">${esc(BDAY_UI[L.code].both)}</button><button class="copy wa" type="button" data-wa>WhatsApp</button></span></li>`;
    const shayariLi = ([a, b]) => `<li><span style="white-space:pre-line">${esc(a)}<br><i style="color:var(--muted)">${esc(b)}</i></span><span class="wl-acts"><button class="copy" type="button" data-copy="${esc(a)}" data-done="${esc(ui[L.code].copied)}">${esc(ui[L.code].copy)}</button><button class="copy wa" type="button" data-wa>WhatsApp</button></span></li>`;
    const faq = r.faq[L.code].map(([q, a]) => ({ q, a }));
    const h1 = r.title[L.code].split(' — ')[0];
    write(L, path, page(L, {
      path, title: r.title[L.code], description: r.desc[L.code],
      jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [T.nav.wishes, '/wishes/'], [bx.name, '/wishes/happy-new-year/'], [name, path]]), articleLd(L, h1, path), faqLd(faq)],
      body: `<article class="wrap narrow article">
<p class="crumbs"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › <a href="${P(L, '/wishes/')}">${esc(T.nav.wishes)}</a> › <a href="${P(L, '/wishes/happy-new-year/')}">${esc(bx.name)}</a> › ${esc(name)}</p>
${fromBanner(L, bx.greet, r.emoji)}
<h1>${r.emoji} ${esc(h1)}</h1>
<p class="lead">${esc(r.intro[L.code])}</p>
${celebrateButton(L, 'festival', 'new-year')}
<p class="chips"><a class="tag" href="#br-wishes">${esc(U.wishesNav)}</a> ${(r.extra || []).map(([k, h]) => `<a class="tag" href="#br-${k}">${esc(h[L.code])}</a> `).join('')}<a class="tag" href="#br-status">${esc(U.statusH)}</a> <a class="tag" href="#br-shayari">${esc(U.shayariH)}</a> <a class="tag" href="#br-tips">${esc(U.tipsH)}</a></p>
<h2 id="br-wishes">${esc(U.wishesH(name))}</h2>
<p>${esc(U.wishesP)}</p>
<ul class="wish-list">${[...r.pairs, ...fromMain].map(pairLi).join('')}</ul>
${(r.extra || []).map(([k, h, list]) => `<h3 id="br-${k}">${esc(h[L.code])}</h3><ul class="wish-list">${list.map(pairLi).join('')}</ul>`).join('')}
<div class="ad" aria-hidden="true"></div>
<h2 id="br-status">${esc(U.statusH)}</h2>
<ul class="wish-list">${r.status.map(pairLi).join('')}</ul>
<h2 id="br-shayari">${esc(U.shayariH)}</h2>
<ul class="wish-list">${r.shayari.map(shayariLi).join('')}</ul>
${shareBox(L, path, h1, r.pairs[0][L.code === 'en' ? 1 : 0])}
<div class="cta"><p>${esc(U.cta)}</p><a class="btn btn-primary" href="${P(L, '/wish-card/?f=new-year')}">${esc(T.home.btnCard)}</a></div>
<h2 id="br-tips">${esc(U.tipsH)}</h2>
<ul>${r.tips[L.code].map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
<h2>${esc(T.wish.faqH)}</h2>
${faqBlock(faq)}
<h2>${esc(U.otherH)}</h2>
<p class="chips">${NYRELS.filter((o) => o.slug !== r.slug).map((o) => `<a class="tag" href="${P(L, `/wishes/happy-new-year/${o.slug}/`)}">${o.emoji} ${esc(o.name[L.code])}</a>`).join(' ')} <a class="tag" href="${P(L, '/wishes/happy-new-year/')}">🎆 ${esc(U.allLink)}</a></p>
<h2>${esc(NYREL_NEXT[L.code][0])}</h2><p class="chips">${NYREL_NEXT[L.code][1].map(([u, t]) => `<a class="tag" href="${P(L, u)}">${esc(t)}</a>`).join(' ')}</p>
</article>`,
    }));
  });

  // Love wishes for the day (/wishes/good-night/love/, /wishes/good-morning/love/; 25 Dec 2026, PLAN-LOVE-WISHES items 1–2):
  // one strong page each, sections with anchors (girlfriend, boyfriend, wife, husband, long distance) instead of more URLs.
  // Same layout as the relation pages above.
  LOVE_PAGES.forEach((r) => {
    const U = LOVE_UI[L.code], path = lovePath(r);
    const bx = lw(wishes.find((w) => w.slug === r.parent), L);
    const pairLi = ([a, b]) => `<li><span>${esc(a)}<br><i style="color:var(--muted)">${esc(b)}</i></span><span class="wl-acts"><button class="copy" type="button" data-copy="${esc(`${a}\n${b}`)}" data-done="${esc(ui[L.code].copied)}">${esc(BDAY_UI[L.code].both)}</button><button class="copy wa" type="button" data-wa>WhatsApp</button></span></li>`;
    const shayariLi = ([a, b]) => `<li><span style="white-space:pre-line">${esc(a)}<br><i style="color:var(--muted)">${esc(b)}</i></span><span class="wl-acts"><button class="copy" type="button" data-copy="${esc(a)}" data-done="${esc(ui[L.code].copied)}">${esc(ui[L.code].copy)}</button><button class="copy wa" type="button" data-wa>WhatsApp</button></span></li>`;
    const faq = r.faq[L.code].map(([q, a]) => ({ q, a }));
    const h1 = r.title[L.code].split(' — ')[0];
    const sib = LOVE_PAGES.find((o) => o.parent === r.sibling);
    write(L, path, page(L, {
      path, title: r.title[L.code], description: r.desc[L.code],
      jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [T.nav.wishes, '/wishes/'], [bx.name, `/wishes/${r.parent}/`], [h1, path]]), articleLd(L, h1, path), faqLd(faq)],
      body: `<article class="wrap narrow article">
<p class="crumbs"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › <a href="${P(L, '/wishes/')}">${esc(T.nav.wishes)}</a> › <a href="${P(L, `/wishes/${r.parent}/`)}">${esc(bx.name)}</a> › ${esc(U.parentH)}</p>
${fromBanner(L, bx.greet, r.emoji)}
<h1>${r.emoji} ${esc(h1)}</h1>
<p class="lead">${esc(r.intro[L.code])}</p>
<p class="chips">${LOVE_SECTIONS.map(([k, h]) => `<a class="tag" href="#${k}">${esc(h[L.code])}</a>`).join(' ')} <a class="tag" href="#status">${esc(U.statusH)}</a> <a class="tag" href="#shayari">${esc(r.shayariH[L.code])}</a> <a class="tag" href="#tips">${esc(U.tipsH)}</a></p>
<p>${esc(U.wishesP)} ${esc(U.count(loveCount(r)))}</p>
${LOVE_SECTIONS.map(([k, h, note], i) => `<h2 id="${k}">${esc(h[L.code])}</h2>\n<p>${esc(note[L.code])}</p>\n<ul class="wish-list">${r.sections[k].map(pairLi).join('')}</ul>${i === 1 ? '\n<div class="ad" aria-hidden="true"></div>' : ''}`).join('\n')}
<h2 id="status">${esc(U.statusH)}</h2>
<ul class="wish-list">${r.status.map(pairLi).join('')}</ul>
<h2 id="shayari">${esc(r.shayariH[L.code])}</h2>
<ul class="wish-list">${r.shayari.map(shayariLi).join('')}</ul>
${shareBox(L, path, h1, r.sections.gf[0][L.code === 'en' ? 1 : 0])}
<div class="cta"><p>${esc(U.cta)}</p><a class="btn btn-primary" href="${P(L, `/wish-card/?f=${r.parent}`)}">${esc(T.home.btnCard)}</a></div>
<h2>${esc(U.aboutH)}</h2>
${paragraphs(r.about[L.code])}
<h2 id="tips">${esc(U.tipsH)}</h2>
<ul>${r.tips[L.code].map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
<h2>${esc(T.wish.faqH)}</h2>
${faqBlock(faq)}
<h2>${esc(U.moreH)}</h2>
<p class="chips"><a class="tag" href="${P(L, `/wishes/${r.parent}/`)}">${esc(LOVE_LINK[r.parent][L.code][1])}</a> ${sib ? `<a class="tag" href="${P(L, lovePath(sib))}">${esc(LOVE_LINK[sib.parent][L.code][0])}</a> ` : ''}${LOVE_NEXT[L.code].map(([u, t]) => `<a class="tag" href="${P(L, u)}">${esc(t)}</a>`).join(' ')}</p>
</article>`,
    }));
  });

  // Islamic calendar: today's Hijri date (worked out in the browser) + the 12 months, facts and upcoming dates
  const I = islamic.text[L.code];
  const IM = ICAL_MORE[L.code];
  const imSec = (s) => `<h2>${esc(s.h)}</h2>${s.p.map((t) => `<p>${esc(t)}</p>`).join('')}${s.table ? `<div class="table-wrap"><table class="months"><thead><tr>${s.table.head.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${s.table.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : ''}${s.list ? `<ul>${s.list.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}`;
  const monthData = islamic.months.map((m) => ({ name: m[L.code], meaning: m.meaning[L.code] }));
  write(
    L,
    '/islamic-calendar/',
    page(L, {
      path: '/islamic-calendar/',
      // 6 Dec 2026 (GSC: "islamic month today" 91 impr @ 11, "islamic months" 34): the title names the current Hijri
      // month. Worked out at build time (the site rebuilds daily) from Umm al-Qura for yesterday, because India's
      // moon-sighting usually starts a month a day later; the page body still says dates are approximate.
      title: ((parts) => { const g = (t) => +(parts.find((x) => x.type === t) || {}).value; const m = islamic.months[g('month') - 1], y = g('year'), nm = (k) => m[k].replace(/\s*\(.*\)$/, ''); return m && y ? { hi: `आज कौन-सा इस्लामी महीना है? ${nm('hi')} ${y} हिजरी | NextGrade`, en: `Islamic Month Today: ${m.en} ${y} AH | NextGrade`, hinglish: `Aaj Kaun sa Islami Mahina Hai: ${nm('hinglish')} ${y} Hijri | NextGrade`, bn: `আজ কোন ইসলামি মাস: ${m.bn} ${y} হিজরি | NextGrade` }[L.code] : I.title; })((() => { try { return new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', { day: 'numeric', month: 'numeric', year: 'numeric', timeZone: 'Asia/Kolkata' }).formatToParts(new Date(Date.now() - 864e5)); } catch (e) { return []; } })()),
      description: I.desc,
      jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [I.h1.replace('🌙 ', ''), '/islamic-calendar/']]), articleLd(L, I.h1.replace('🌙 ', ''), '/islamic-calendar/'), faqLd(IM.faq.map(([q, a]) => ({ q, a })))],
      scripts: ['/assets/islamic.js'],
      body: `<article class="wrap article">
<p class="crumbs"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › ${esc(I.h1.replace('🌙 ', ''))}</p>
<h1>${esc(I.h1)}</h1>
<p class="lead">${esc(I.lead)}</p>
<div class="hijri-today" id="hijriToday" data-months="${esc(JSON.stringify(monthData))}" data-ah="${esc(I.ah)}" data-locale="${L.html === 'hi-Latn' ? 'en-IN' : L.html}">
<span class="hijri-label">${esc(I.todayLabel)}</span>
<strong class="hijri-date" id="hijriDate">—</strong>
<span class="hijri-greg" id="gregDate"></span>
<p class="hijri-meaning"><b>${esc(I.thisMonth)}:</b> <span id="hijriMeaning"></span></p>
</div>
<p class="note">${esc(I.approx)}</p>${imSec(IM.top)}
<div class="ad" aria-hidden="true"></div>
<h2>${esc(I.monthsH)}</h2>
<div class="table-wrap"><table class="months">
<thead><tr>${I.cols.map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead>
<tbody>${islamic.months.map((m) => `<tr><td>${m.n}</td><td><b>${esc(m[L.code])}</b></td><td lang="ar" dir="rtl">${m.ar}</td><td>${esc(m.meaning[L.code])}</td><td>${esc(m.days[L.code])}</td></tr>`).join('')}</tbody>
</table></div>
${IM.sections.map(imSec).join('')}<h2>${esc(I.factsH)}</h2>
<ol class="facts-list">${islamic.facts[L.code].map((f) => `<li>${esc(f)}</li>`).join('')}</ol>
<h2>${esc(I.upcomingH)}</h2>
<div class="table-wrap"><table class="months"><tbody>${islamic.upcoming.map((u) => `<tr><td>${esc(u[L.code])}</td><td><b>${esc(u.date[L.code])}</b></td></tr>`).join('')}</tbody></table></div>
<p class="note">${esc(I.upcomingNote)}</p><h2>${esc({ hi: 'अक्सर पूछे जाने वाले सवाल', en: 'Frequently asked questions', hinglish: 'Aksar poochhe jaane wale sawaal', bn: 'সাধারণ প্রশ্ন' }[L.code])}</h2>${IM.faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('')}
<h2>${esc(I.linksH)}</h2>
<div class="btns"><a class="btn btn-primary" href="/celebrate/jumma-mubarak/?lang=${L.code}">🕌 ${esc(I.jumma)}</a><a class="btn btn-ghost" href="${P(L, '/wishes/rajab-mubarak/')}">🌙 ${esc(I.rajab)}</a><a class="btn btn-ghost" href="${P(L, '/wishes/shaban-mubarak/')}">🌙 ${esc(I.shaban)}</a><a class="btn btn-ghost" href="${P(L, '/wishes/shab-e-barat/')}">🕯️ ${esc(I.barat)}</a><a class="btn btn-ghost" href="${P(L, '/wishes/shab-e-meraj/')}">✨ ${esc(I.meraj)}</a><a class="btn btn-ghost" href="${P(L, '/wishes/ramzan-mubarak/')}">🌙 ${esc(I.ramzan)}</a><a class="btn btn-ghost" href="${P(L, '/festivals/eid-ul-fitr/')}">${esc(I.eid)}</a></div>
${hubLinks(L, 'islamic', ['hi', 'en', 'hinglish', 'bn'])}
</article>`,
    }),
  );

  // Stories index + story pages
  const S = T.stories;
  write(
    L,
    '/kahani/',
    page(L, {
      path: '/kahani/',
      title: S.title,
      description: S.desc,
      jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [T.nav.stories, '/kahani/']])],
      body: `<div class="wrap article">
<p class="crumbs"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › ${esc(T.nav.stories)}</p>
<h1>${esc(S.h1)}</h1>
<p class="lead">${esc(S.lead)}</p>
<div class="cta"><p><b>${esc(S.momH)}</b><br>${esc(S.momP)}</p></div>
${PAHELI_LIVE ? `<p><a class="btn btn-ghost" href="${P(L, '/paheliyan/')}">${esc(PAHELI_UI[L.code].h1)}</a></p>` : ''}
<p class="chips">${COLLECTIONS.filter((c) => stories.filter((st) => c.keys.includes(srcKey(st.source.en))).length >= 2).map((c) => `<a class="btn btn-ghost" href="${P(L, `/kahani/${c.slug}/`)}">${c.emoji} ${esc(c[L.code][0])}</a>`).join(' ')}</p>
<div class="grid">${stories.map(storyCard(L)).join('')}</div>
</div>`,
    }),
  );
  COLLECTIONS.forEach((c) => {
    const list = stories.filter((st) => c.keys.includes(srcKey(st.source.en)));
    if (list.length < 2) return;
    const [name, title, desc] = c[L.code], path = `/kahani/${c.slug}/`;
    const about = c.keys.map((k) => SOURCE_INFO[k] && SOURCE_INFO[k][L.code]).filter(Boolean);
    write(L, path, page(L, {
      path, title, description: desc,
      jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [T.nav.stories, '/kahani/'], [name, path]]), { '@context': 'https://schema.org', '@type': 'ItemList', name, itemListElement: list.map((st, k) => ({ '@type': 'ListItem', position: k + 1, name: st[L.code].title, url: `${SITE}${P(L, `/kahani/${st.slug}/`)}` })) }],
      body: `<div class="wrap article">
<p class="crumbs"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › <a href="${P(L, '/kahani/')}">${esc(T.nav.stories)}</a> › ${esc(name)}</p>
<h1>${c.emoji} ${esc(name)}</h1>
<p class="lead">${esc(desc)}</p>
${paragraphs(about)}
<div class="grid">${list.map(storyCard(L)).join('')}</div>
<h2>${esc(S.seekh)}</h2>
<ul>${list.map((st) => `<li><a href="${P(L, `/kahani/${st.slug}/`)}">${esc(st[L.code].title)}</a> — ${esc(st[L.code].seekh)}</li>`).join('')}</ul>
<div class="ad" aria-hidden="true"></div>
<p class="chips">${COLLECTIONS.filter((o) => o.slug !== c.slug && stories.filter((st) => o.keys.includes(srcKey(st.source.en))).length >= 2).map((o) => `<a class="btn btn-ghost" href="${P(L, `/kahani/${o.slug}/`)}">${o.emoji} ${esc(o[L.code][0])}</a>`).join(' ')}</p>
</div>`,
    }));
  });
  stories.forEach((st, i) => {
    const path = `/kahani/${st.slug}/`;
    const x = st[L.code];
    const prev = stories[(i - 1 + stories.length) % stories.length];
    const next = stories[(i + 1) % stories.length];
    const more = [1, 2, 3].map((k) => stories[(i + k) % stories.length]);
    const ex = storyExtras(st, L.code);
    write(
      L,
      path,
      page(L, {
        path,
        title: `${x.title} — ${S.h1.replace('🌙 ', '')} | NextGrade`,
        description: `${firstSentence(x.paras[0])} ${x.seekh}`,
        jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [T.nav.stories, '/kahani/'], [x.title, path]]), { ...articleLd(L, x.title, path), '@type': 'Article', genre: st.source.en, timeRequired: `PT${st.minutes}M` }, faqLd(ex.faq)],
        scripts: ['/assets/voice.js', '/assets/story.js'],
        body: `<article class="wrap narrow article story-page" data-speech="${SPEECH[L.code]}" data-pause="${esc(S.pause)}" data-resume="${esc(S.resume)}" data-listen="${esc(S.listen)}" data-night="${esc(S.night)}" data-day="${esc(S.day)}" data-no-voice="${esc(S.noVoice)}" data-goodnight="${esc(S.goodnight)}" data-goodnight-sub="${esc(S.goodnightSub)}">
<p class="crumbs"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › <a href="${P(L, '/kahani/')}">${esc(T.nav.stories)}</a> › ${esc(x.title)}</p>
<p class="tag">${esc(st.source[L.code])} · ${esc(S.minutes(st.minutes))}</p>
<h1>${st.emoji} ${esc(x.title)}</h1>
<div class="story-tools">
<button class="btn btn-primary" type="button" id="listen">${esc(S.listen)}</button>
<button class="btn btn-ghost" type="button" id="stopSpeak" hidden>${esc(S.stop)}</button>
<button class="btn btn-ghost" type="button" id="nightToggle">${esc(S.night)}</button>
<label class="timer"><span>⏲️ ${esc(S.timer)}</span><select id="sleepTimer"><option value="0">${esc(S.timerOff)}</option>${[5, 10, 15].map((m) => `<option value="${m}">${esc(S.timerMin(m))}</option>`).join('')}</select></label>
</div>
<p class="note" id="storyStatus" role="status"></p>
<div class="story-text" id="storyText">
${paragraphs(x.paras)}
</div>
<div class="seekh"><b>${esc(S.seekh)}</b><p>${esc(x.seekh)}</p></div>
${storyMore(st.slug, L.code, esc)}
${ntCard('kahani', L.code, esc)}
<div class="story-nav"><a class="btn btn-ghost" href="${P(L, `/kahani/${prev.slug}/`)}">${esc(S.prev)}</a><a class="btn btn-primary" href="${P(L, `/kahani/${next.slug}/`)}">${esc(S.next)}</a></div>
<p><a class="btn btn-wa" href="https://wa.me/?text=${encodeURIComponent(S.shareText(x.title, `${SITE}${P(L, path)}`))}" target="_blank" rel="noopener">${esc(S.share)}</a></p>
${ex.about ? `<h2>${esc(ex.aboutH)}</h2>
<p>${esc(ex.about)}${(() => { const c = collectionOf(st); return c && stories.filter((z) => c.keys.includes(srcKey(z.source.en))).length >= 2 ? ` <a href="${P(L, `/kahani/${c.slug}/`)}">${c.emoji} ${esc(c[L.code][0])} →</a>` : ''; })()}</p>
` : ''}<h2>${esc(ex.faqH)}</h2>
${faqBlock(ex.faq)}
<div class="ad" aria-hidden="true"></div>
<h2>${esc(S.moreH)}</h2>
<div class="grid">${more.map(storyCard(L)).join('')}</div>
</article>`,
      }),
    );
  });

  // Wish card maker (+ its data file for this language)
  const C = T.card;
  writeFileSync(
    join(OUT, 'assets', `cards.${L.code}.js`),
    `window.NG_FESTIVALS = ${JSON.stringify([
      ...wishes.filter((w) => !w.card).map((w) => ({ w, x: lw(w, L) })),
      ...festivals.map((f) => ({ w: f, x: lf(f, L) })),
    ].map(({ w, x }) => ({ slug: w.slug, emoji: w.emoji, name: x.name, alt: x.alt, colors: w.colors, wishes: [...x.wishes, ...x.wishes2] })))};\nwindow.NG_CARD_UI = ${JSON.stringify({ dear: C.dear, downloaded: C.downloaded, cantShare: C.cantShare })};\n`,
  );
  write(
    L,
    '/wish-card/',
    page(L, {
      path: '/wish-card/',
      title: C.title,
      description: C.desc,
      jsonLd: [
        breadcrumbLd(L, [[T.nav.home, '/'], ['Wish Card Maker', '/wish-card/']]),
        { '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Wish Card Maker', url: `${SITE}${P(L, '/wish-card/')}`, applicationCategory: 'LifestyleApplication', operatingSystem: 'Any', inLanguage: L.html, offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' } },
      ],
      scripts: [`/assets/cards.${L.code}.js`, '/assets/card.js'],
      body: `<div class="wrap article">
<p class="crumbs"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › Wish Card Maker</p>
<h1>💌 Wish Card Maker</h1>
<p class="lead">${esc(C.lead)}</p>
${NAAM_LIVE ? `<p><a class="btn btn-ghost" href="${P(L, '/naam-wali-image/')}">${esc(NAAM_UI[L.code].hubH1)}</a></p>` : ''}
<div class="maker">
<form id="maker" onsubmit="return false">
<div class="field"><label for="festival">${esc(C.occasion)}</label><select id="festival"></select></div>
<div class="field"><label for="style">${esc(C.style)}</label><select id="style"><option value="neon">${esc(C.styleNeon)}</option><option value="classic">${esc(C.styleClassic)}</option></select></div>
<div class="field"><label for="to">${esc(C.to)}</label><input id="to" maxlength="40" placeholder="${esc(C.toPh)}"></div>
<div class="field"><label for="from">${esc(C.from)}</label><input id="from" maxlength="40" placeholder="${esc(C.fromPh)}"></div>
<div class="field"><label for="wish">${esc(C.message)}</label><select id="wish"></select></div>
<div class="field"><label for="custom">${esc(C.custom)}</label><textarea id="custom" rows="3" maxlength="220" placeholder="${esc(C.customPh)}"></textarea></div>
<div class="btns"><button class="btn btn-primary" type="button" id="share">${esc(C.share)}</button><button class="btn btn-ghost" type="button" id="download">${esc(C.download)}</button></div>
<p class="note" id="status" role="status"></p>
</form>
<div class="preview"><canvas id="card" width="1080" height="1350" aria-label="${esc(C.preview)}"></canvas></div>
</div>
<div class="ad" aria-hidden="true"></div>
<h2>${esc(C.howH)}</h2>
<ol>${C.how.map((li) => `<li>${li}</li>`).join('')}</ol>
${hubExtraHtml('wish-card', L.code, esc)}
</div>`,
    }),
  );

  // Kids learning: a hub plus one flashcard page per set (picture + name + sound). Live-by-default.
  {
    const KU = KIDS_UI[L.code];
    const kidsName = KU.hubH1.replace(/^\S+\s/, '');
    write(L, '/kids/', page(L, {
      path: '/kids/', title: KU.hubTitle, description: KU.hubDesc,
      jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [kidsName, '/kids/']])],
      body: `<div class="wrap article">
<p class="crumbs"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › ${esc(kidsName)}</p>
<h1>${esc(KU.hubH1)}</h1>
<p class="lead">${esc(KU.hubLead)}</p>
${(() => { const G = { hi: ['🏃 अक्षर दौड़ — खेलो और सीखो', 'अपना नाम लिखो, दौड़ो और 1 2 3, A B C, क ख ग पकड़ो — हर अक्षर बोलकर सुनाएगा।'], en: ['🏃 Akshar Daud — run and learn', 'Type your name, run and catch 1 2 3, A B C, क ख ग — each one is read out aloud.'], hinglish: ['🏃 Akshar Daud — khelo aur seekho', 'Apna naam likho, daudo aur 1 2 3, A B C, क ख ग pakdo — har akshar bolkar sunayega.'], bn: ['🏃 অক্ষর দৌড় — খেলো আর শেখো', 'নিজের নাম লেখো, দৌড়াও আর ধরো ১ ২ ৩, A B C, অ আ ক খ — প্রতিটি অক্ষর বলে শোনাবে।'] }[L.code]; const gl = { hi: 'hi', en: 'en', hinglish: 'hinglish', bn: 'bn' }[L.code]; return `<a class="card" style="display:block;margin:0 0 16px;border:2px solid var(--brand)" href="/games/akshar-daud/?lang=${gl}"><h3 style="margin:0 0 4px">${esc(G[0])}</h3><p style="margin:0">${esc(G[1])}</p></a>`; })()}
${(() => { const G = { hi: ['✍️ जादुई स्लेट — उंगली से लिखो', 'LCD राइटिंग टैबलेट जैसी काली स्लेट: चमकती लाइन, 🗑️ से एक टैप में साफ़, अ A 1 देखकर लिखना सीखो।'], en: ['✍️ Magic Slate — write with your finger', 'A black slate like an LCD writing tablet: glowing lines, 🗑️ clears in one tap, trace अ A 1 to learn writing.'], hinglish: ['✍️ Jaadui Slate — ungli se likho', 'LCD writing tablet jaisi kaali slate: chamakti line, 🗑️ se ek tap mein saaf, अ A 1 dekh kar likhna seekho.'], bn: ['✍️ জাদু স্লেট — আঙুলে লেখো', 'LCD রাইটিং ট্যাবলেটের মতো কালো স্লেট: উজ্জ্বল লাইন, 🗑️ এক ট্যাপে মোছে, অ A 1 দেখে লিখতে শেখো।'] }[L.code]; return `<a class="card" style="display:block;margin:0 0 16px;border:2px solid var(--brand)" href="/tools/jaadui-slate/?lang=${L.code}"><h3 style="margin:0 0 4px">${esc(G[0])}</h3><p style="margin:0">${esc(G[1])}</p></a>`; })()}
<div class="grid">${KIDS_SETS.map((s) => `<a class="card" href="${P(L, `/kids/${s.slug}/`)}"><span class="emoji" aria-hidden="true">${s.emoji}</span><h3>${esc(s.name[L.code] || s.name.en)}</h3></a>`).join('')}</div>
${hubExtraHtml('kids', L.code, esc)}
</div>`,
    }));
    // One flashcard page. key = file/audio key (set slug, or "<set>-<child>" for sub-pages); parent = [name, path] for sub-pages.
    const kidsPage = (s, key, path, nm, h1Emoji, parent, siblings, seo) => {
      // each page plays a recorded female voice in its own language: hi→Hindi (Lekha), bn→Bengali (Piya), en→Indian English (Tara, since 28 Nov 2026); hinglish→Hindi
      const SPK = ({ hi: { say: 'hi', sub: 'en', lang: 'hi-IN', al: 'hi' }, hinglish: { say: 'hi', sub: 'en', lang: 'hi-IN', al: 'hi' }, bn: { say: 'bn', sub: 'en', lang: 'bn-IN', al: 'bn' }, en: { say: 'en', sub: 'hi', lang: 'en-IN', al: 'en' } })[L.code];
      const kslug = (x) => x.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      const FLANG = { en: 'en-IN', hi: 'hi-IN', bn: 'bn-IN', ur: 'hi-IN' }; // Urdu letter names are spoken with the Hindi voice
      const isBn = L.code === 'bn';
      const items = s.fixedLang
        ? s.items.map((it, i) => ({ emoji: it.emoji, big: it.letter, sub: it.word || '', say: it.speak || it.letter, en: it.word || it.letter, lang: FLANG[s.fixedLang], audio: `/assets/kids-audio/${s.fixedLang}/${key}-${i}.mp3` }))
        : s.items.map((it) => ({
          emoji: (isBn && it.emojiBn) || it.emoji,
          big: it.big ? (isBn && it.bigBn) || it.big : it[SPK.say], // fixed big text (e.g. "2 × 3 = 6"): the spoken words go under it
          sub: it.big ? it[SPK.say] : it[SPK.sub] || '',
          say: it[SPK.say], en: it.en, lang: SPK.lang,
          corner: s.noCorner ? '' : (it[SPK.say] || '').charAt(0).toUpperCase(),
          audio: `/assets/kids-audio/${SPK.al}/${key}-${kslug(it.en)}.mp3`,
        }));
      const data = { items, ui: { tap: KU.tap, play: KU.play, stop: KU.stop, next: KU.next, prev: KU.prev, grid: KU.grid, note: KU.note } };
      writeFileSync(join(OUT, 'assets', `kids.${key}.${L.code}.js`), `window.KIDS = ${JSON.stringify(data)};\n`);
      const [seoTitle, seoDesc] = seo || [`${nm} — ${L.code === 'hi' ? 'तस्वीर और आवाज़ के साथ' : L.code === 'bn' ? 'ছবি ও শব্দ সহ' : 'with Pictures and Sound'}`, `${nm} — ${KU.pageLead}`];
      // the same cards as plain text, so search engines and AI assistants can read them (the grid itself is drawn by JavaScript)
      const listRows = items.map((it) => `<tr><td class="kl-e" aria-hidden="true">${it.emoji}</td><td class="kl-b">${esc(it.big)}</td><td>${esc(it.sub || '')}</td></tr>`).join('');
      write(L, path, page(L, {
        path,
        title: `${seoTitle} | NextGrade`,
        description: seoDesc,
        jsonLd: [
          breadcrumbLd(L, [[T.nav.home, '/'], [kidsName, '/kids/'], ...(parent ? [parent] : []), [nm, path]]),
          { '@context': 'https://schema.org', '@type': 'LearningResource', name: seoTitle, description: seoDesc, url: `${SITE}${P(L, path)}`, inLanguage: L.html, learningResourceType: 'Flashcards with audio', educationalLevel: 'Pre-school and primary school', isAccessibleForFree: true, audience: { '@type': 'EducationalAudience', educationalRole: 'student' }, publisher: { '@type': 'Organization', name: 'NextGrade', url: SITE } },
        ],
        scripts: [`/assets/kids.${key}.${L.code}.js`, '/assets/kids.js'],
        body: `<style>
.kids-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:16px;margin:16px 0}
.kids-card{position:relative;display:flex;flex-direction:column;align-items:center;gap:6px;padding:24px 10px 16px;border:2px solid #e6e3da;border-radius:20px;background:#fff;cursor:pointer;transition:transform .12s,box-shadow .12s;color:#1b1b1b}
.kids-letter{position:absolute;top:8px;left:9px;font-weight:800;font-size:1.15rem;line-height:1;color:#c97d2a;background:#fff4e2;border:1.5px solid #ecc98f;border-radius:9px;min-width:28px;height:28px;display:flex;align-items:center;justify-content:center;padding:0 5px}
.kids-card:hover{box-shadow:0 6px 20px rgba(0,0,0,.14);transform:translateY(-2px)}
.kids-card.pop{transform:scale(1.1)}
.kids-emoji{font-size:5.2rem;line-height:1}
.kids-en{font-weight:800;font-size:1.5rem;color:#141414}
.kids-native{font-size:1.05rem;color:#6a6a6a;font-weight:600}
.kids-spk{font-size:1rem;color:#c99a3a}
.kids-text{padding:20px 8px 14px}.kids-text .kids-en{font-size:1.4rem;overflow-wrap:anywhere;text-align:center}.kids-text .kids-native{text-align:center}
.kids-sibs{line-height:2}
.kids-img{width:1em;height:1em;display:inline-block;vertical-align:middle}
.kids-list{border-collapse:collapse;width:100%;margin:8px 0 18px}.kids-list td{border-bottom:1px solid #e6e3da;padding:6px 8px}.kids-list .kl-e{font-size:1.5rem;width:2.2em;text-align:center}.kids-list .kl-b{font-weight:700}
@media(max-width:420px){.kids-grid{grid-template-columns:repeat(2,1fr)}.kids-emoji{font-size:5.6rem}}
.kids-controls{margin:10px 0}
.kids-show{position:fixed;inset:0;z-index:60;background:rgba(12,12,22,.95);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:26px}
.kids-close{position:absolute;top:14px;right:18px;font-size:1.7rem;background:none;border:none;color:#fff;cursor:pointer;line-height:1}
.kids-bigcard{display:flex;flex-direction:column;align-items:center;gap:10px;color:#fff;text-align:center}
.kids-emoji-big{font-size:46vmin;line-height:1}
.kids-en-big{font-size:3.4rem;font-weight:800}
.kids-native-big{font-size:1.7rem;opacity:.85}
.kids-navbtns{display:flex;gap:18px}
.kids-ctl{font-size:1.8rem;width:66px;height:66px;border-radius:50%;border:2px solid rgba(255,255,255,.4);background:rgba(255,255,255,.14);color:#fff;cursor:pointer}
.kids-ctl:active{background:rgba(255,255,255,.3)}
</style>
<div class="wrap article">
<p class="crumbs"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › <a href="${P(L, '/kids/')}">${esc(kidsName)}</a> › ${parent ? `<a href="${P(L, parent[1])}">${esc(parent[0])}</a> › ` : ''}${esc(nm)}</p>
<h1>${h1Emoji} ${esc(nm)}</h1>
<p class="lead">${esc(seoDesc)}</p>
<p>${esc(KU.pageLead)}</p>
<div class="kids-controls"><button class="btn btn-primary" type="button" id="kids-play">${esc(KU.play)}</button></div>
<div id="kids-grid" class="kids-grid" role="list" aria-label="${esc(nm)}"></div>
<div id="kids-show" class="kids-show" hidden>
<button id="kids-close" class="kids-close" aria-label="close">✕</button>
<div id="kids-card" class="kids-bigcard"></div>
<div class="kids-navbtns"><button id="kids-prev" class="kids-ctl" aria-label="${esc(KU.prev)}">‹</button><button id="kids-replay" class="kids-ctl" aria-label="${esc(KU.tap)}">🔊</button><button id="kids-next" class="kids-ctl" aria-label="${esc(KU.next)}">›</button></div>
</div>
<p class="calc-note" id="kids-note">${esc(KU.note)}</p>
<div class="ad" aria-hidden="true"></div>
<h2>${esc(KIDS_LIST_H[L.code])}: ${esc(nm)}</h2>
<table class="kids-list"><tbody>${listRows}</tbody></table>
<h2>${esc(KU.howH)}</h2>
<ol>${KU.how.map((li) => `<li>${esc(li)}</li>`).join('')}</ol>
${ntCard(key, L.code, esc)}
${KIDS_EXTRA[key] ? ((X, H) => `<h2>${esc(H[0])}</h2>\n<p>${esc(X.intro)}</p>\n<h3>${esc(H[1])}</h3>\n<ul>${X.acts.map((a) => `<li>${esc(a)}</li>`).join('')}</ul>\n<h3>${esc(H[2])}</h3>\n${X.faq.map(([q, a]) => `<p><b>${esc(q)}</b><br>${esc(a)}</p>`).join('')}`)(KIDS_EXTRA[key][L.code], KIDS_EXTRA_H[L.code]) : ''}
${kidsChildExtra(key, L.code, esc)}
${siblings ? `<h2>${esc(parent[0])}</h2>
<p class="kids-sibs">${siblings.map(([n, href]) => (href === path ? `<strong>${esc(n)}</strong>` : `<a href="${P(L, href)}">${esc(n)}</a>`)).join(' · ')}</p>` : ''}
</div>`,
      }));
    };
    KIDS_SETS.forEach((s) => {
      const nm = s.name[L.code] || s.name.en;
      const seo = KIDS_SEO[s.slug] && KIDS_SEO[s.slug][L.code];
      if (!s.children) { kidsPage(s, s.slug, `/kids/${s.slug}/`, nm, s.emoji, null, null, seo); return; }
      // a set made of sub-pages (one per table / letter / matra): an index page, then each sub-page
      const kids = s.children.map((c) => [c.name[L.code] || c.name.en, `/kids/${s.slug}/${c.slug}/`, c]);
      write(L, `/kids/${s.slug}/`, page(L, {
        path: `/kids/${s.slug}/`, title: `${seo ? seo[0] : nm} | NextGrade`, description: seo ? seo[1] : `${nm} — ${KU.pageLead}`,
        jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [kidsName, '/kids/'], [nm, `/kids/${s.slug}/`]])],
        body: `<div class="wrap article">
<p class="crumbs"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › <a href="${P(L, '/kids/')}">${esc(kidsName)}</a> › ${esc(nm)}</p>
<h1>${s.emoji} ${esc(nm)}</h1>
<p class="lead">${esc(seo ? seo[1] : KU.pageLead)}</p>
<div class="grid">${kids.map(([n, href, c]) => `<a class="card" href="${P(L, href)}"><span class="emoji" aria-hidden="true">${(L.code === 'bn' && c.emojiBn) || c.emoji}</span><h3>${esc(n)}</h3></a>`).join('')}</div>
${((X, H) => (X ? `<h2>${esc(H[0])}</h2>\n<p>${esc(X.intro)}</p>\n<h3>${esc(H[1])}</h3>\n<ul>${X.acts.map((a) => `<li>${esc(a)}</li>`).join('')}</ul>\n<h3>${esc(H[2])}</h3>\n${X.faq.map(([q, a]) => `<p><b>${esc(q)}</b><br>${esc(a)}</p>`).join('')}` : ''))(KIDS_EXTRA[s.slug] && KIDS_EXTRA[s.slug][L.code], KIDS_EXTRA_H[L.code] || KIDS_EXTRA_H.en)}
</div>`,
      }));
      const sibs = kids.map(([n, href]) => [n, href]);
      kids.forEach(([n, href, c]) => kidsPage({ ...s, ...c, children: undefined }, `${s.slug}-${c.slug}`, href, n, s.emoji, [nm, `/kids/${s.slug}/`], sibs, KIDS_SEO_CHILD[s.slug] && KIDS_SEO_CHILD[s.slug](c, L.code)));
    });
  }

  // Shaadi Card Maker (wedding invitation card) — scheduled as 'page:shaadi-card'
  if (SHAADI_LIVE) {
    const SC = SHAADI_UI[L.code];
    writeFileSync(
      join(OUT, 'assets', `shaadi.${L.code}.js`),
      `window.SHAADI = ${JSON.stringify({
        tpl: SHAADI_TEMPLATES.map((t) => ({ id: t.id, name: t.name[L.code] || t.name.en, style: t.style, motif: t.motif, palette: t.palette })),
        colors: SHAADI_COLORS.map((c) => ({ id: c.id, name: c.name[L.code] || c.name.en, palette: c.palette })),
        ui: { h1: SC.h1, weds: SC.weds, and: SC.and, ph: SC.ph, downloaded: SC.downloaded, cantShare: SC.cantShare, shareText: SC.shareText },
        url: `${SITE}${P(L, '/shaadi-card/')}`,
      })};\n`,
    );
    write(
      L,
      '/shaadi-card/',
      page(L, {
        path: '/shaadi-card/',
        title: SC.title,
        description: SC.desc,
        jsonLd: [
          breadcrumbLd(L, [[T.nav.home, '/'], [SC.h1.replace(/^\S+\s/, ''), '/shaadi-card/']]),
          { '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Shaadi Card Maker', url: `${SITE}${P(L, '/shaadi-card/')}`, applicationCategory: 'LifestyleApplication', operatingSystem: 'Any', inLanguage: L.html, offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' } },
          { '@context': 'https://schema.org', '@type': 'HowTo', name: SC.howH, step: SC.how.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, text: s })) },
          { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: SC.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
        ],
        scripts: [`/assets/shaadi.${L.code}.js`, '/assets/shaadi-card.js'],
        body: `<div class="wrap article">
<p class="crumbs"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › ${esc(SC.h1.replace(/^\S+\s/, ''))}</p>
<h1>${esc(SC.h1)}</h1>
<p class="lead">${esc(SC.lead)}</p>
<style>
.tpl-gallery{display:flex;gap:12px;overflow-x:auto;padding:8px 2px 14px;margin:0 0 6px;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch}
.tpl-thumb{flex:0 0 auto;background:none;border:3px solid transparent;border-radius:12px;padding:0;cursor:pointer;scroll-snap-align:start;display:flex;flex-direction:column;align-items:center;gap:5px;transition:border-color .15s}
.tpl-thumb canvas{width:108px;height:150px;border-radius:9px;box-shadow:0 2px 10px rgba(0,0,0,.18);display:block;background:#fff}
.tpl-thumb span{font-size:.72rem;max-width:112px;line-height:1.12;opacity:.82;text-align:center}
.tpl-thumb.on{border-color:var(--brand,#c9a227)}
.tpl-thumb.on span{font-weight:700;opacity:1}
.pick-h{font-weight:700;margin:10px 0 2px}
</style>
<p class="pick-h">${esc(SC.tplH)} 👇</p>
<div id="gallery" class="tpl-gallery" role="list" aria-label="${esc(SC.tplH)}"></div>
<div class="maker">
<form id="maker" onsubmit="return false">
<div class="field"><label for="heading">${esc(SC.f.heading)}</label><input id="heading" maxlength="30" placeholder="${esc(SC.ph.heading)}"></div>
<div class="row2"><div class="field"><label for="groom">${esc(SC.f.groom)}</label><input id="groom" maxlength="30" placeholder="${esc(SC.ph.groom)}"></div><div class="field"><label for="bride">${esc(SC.f.bride)}</label><input id="bride" maxlength="30" placeholder="${esc(SC.ph.bride)}"></div></div>
<div class="row2"><div class="field"><label for="day">${esc(SC.f.day)}</label><input id="day" maxlength="20" placeholder="${esc(SC.ph.day)}"></div><div class="field"><label for="date">${esc(SC.f.date)}</label><input id="date" maxlength="30" placeholder="${esc(SC.ph.date)}"></div></div>
<div class="row2"><div class="field"><label for="time">${esc(SC.f.time)}</label><input id="time" maxlength="24" placeholder="${esc(SC.ph.time)}"></div><div class="field"><label for="family">${esc(SC.f.family)}</label><input id="family" maxlength="40" placeholder="${esc(SC.ph.family)}"></div></div>
<div class="field"><label for="venue">${esc(SC.f.venue)}</label><input id="venue" maxlength="80" placeholder="${esc(SC.ph.venue)}"></div>
<div class="field"><label for="note">${esc(SC.f.note)}</label><input id="note" maxlength="90" placeholder="${esc(SC.ph.note)}"></div>
<div class="field"><label for="color">${esc(SC.colorH)}</label><select id="color"><option value="template">${esc(SC.tplH)}</option>${SHAADI_COLORS.map((c) => `<option value="${c.id}">${esc(c.name[L.code] || c.name.en)}</option>`).join('')}<option value="custom">${esc(SC.customColor)}</option></select></div>
<div class="field" id="custom-colors" style="display:none;flex-direction:row;gap:16px;align-items:center"><label for="c1">🎨</label><input type="color" id="c1" value="#7a1420"><input type="color" id="c2" value="#b8860b"></div>
<div class="btns"><button class="btn btn-primary" type="button" id="download">${esc(SC.download)}</button><button class="btn btn-ghost" type="button" id="share">${esc(SC.share)}</button><button class="btn btn-ghost" type="button" id="print">${esc(SC.print)}</button></div>
<p class="note" id="status" role="status"></p>
</form>
<div class="preview"><canvas id="card" width="1080" height="1500" aria-label="${esc(SC.preview)}"></canvas></div>
</div>
<div class="ad" aria-hidden="true"></div>
<h2>${esc(SC.howH)}</h2>
<ol>${SC.how.map((li) => `<li>${esc(li)}</li>`).join('')}</ol>
<h2>${esc(SC.introH)}</h2>
${SC.intro.map((p) => `<p>${esc(p)}</p>`).join('')}
<h2>FAQ</h2>
${SC.faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('')}
</div>`,
      }),
    );
  }

  // "Naam wali image": a hub plus one page per occasion (scheduled as 'page:naam-wali-image')
  if (NAAM_LIVE) {
    const N = NAAM_UI[L.code];
    const occLink = (o) => `<a class="card" href="${P(L, `/naam-wali-image/${o.slug}/`)}"><span class="emoji" aria-hidden="true">${o.emoji}</span><h3>${esc(o[L.code][1])}</h3><p>${esc(o[L.code][3])}</p></a>`;
    write(L, '/naam-wali-image/', page(L, {
      path: '/naam-wali-image/', title: N.hubTitle, description: N.hubLead,
      jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [N.hubH1.replace('🖼️ ', ''), '/naam-wali-image/']])],
      body: `<div class="wrap article">
<p class="crumbs"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › ${esc(N.hubH1.replace('🖼️ ', ''))}</p>
<h1>${esc(N.hubH1)}</h1>
<p class="lead">${esc(N.hubLead)}</p>
<div class="grid">${NAAM_OCCASIONS.map(occLink).join('')}</div>
<h2>${esc(N.howH)}</h2>
<ol>${N.how.map((li) => `<li>${li}</li>`).join('')}</ol>
</div>`,
    }));
    NAAM_OCCASIONS.forEach((o) => {
      const [h1, label, heading, intro] = o[L.code], path = `/naam-wali-image/${o.slug}/`;
      const faq = N.faq(label).map(([q, a]) => ({ q, a }));
      const data = { slug: o.slug, heading, designs: o.designs, msgs: o.msgs[L.code], shareText: `${heading} 🎉 ${SITE}${P(L, path)}`, ui: { downloaded: N.downloaded, cantShare: N.cantShare } };
      write(L, path, page(L, {
        path, title: N.title(h1), description: intro, extraFonts: '&family=Baloo+2:wght@800&family=Baloo+Da+2:wght@800',
        jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [N.hubH1.replace('🖼️ ', ''), '/naam-wali-image/'], [label, path]]), { '@context': 'https://schema.org', '@type': 'WebApplication', name: h1, url: `${SITE}${P(L, path)}`, applicationCategory: 'LifestyleApplication', operatingSystem: 'Any', inLanguage: L.html, offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' } }, faqLd(faq)],
        scripts: ['/assets/naam-image.js'],
        body: `<div class="wrap article">
<p class="crumbs"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › <a href="${P(L, '/naam-wali-image/')}">${esc(N.hubH1.replace('🖼️ ', ''))}</a> › ${esc(label)}</p>
<h1>${o.emoji} ${esc(h1)}</h1>
<p class="lead">${esc(intro)}</p>
<div class="maker">
<form onsubmit="return false">
<div class="field"><label for="niTo">${esc(N.to)}</label><input id="niTo" maxlength="30" placeholder="${esc(N.toPh)}"></div>
<div class="field"><label for="niMsg">${esc(N.msg)}</label><select id="niMsg"></select></div>
<div class="field"><label for="niCustom">${esc(N.custom)}</label><textarea id="niCustom" rows="2" maxlength="160"></textarea></div>
<div class="field"><label for="niFrom">${esc(N.from)}</label><input id="niFrom" maxlength="30" placeholder="${esc(N.fromPh)}"></div>
<div class="field"><label>${esc(N.design)}</label><div class="ni-thumbs" id="niDesigns"></div></div>
<div class="field"><label for="niSize">${esc(N.size)}</label><select id="niSize"><option value="square">${esc(N.square)}</option><option value="tall">${esc(N.status)}</option></select></div>
<div class="btns"><button class="btn btn-primary" type="button" id="niShare">${esc(N.share)}</button><button class="btn btn-ghost" type="button" id="niDownload">${esc(N.download)}</button></div>
<p class="note" id="niStatus" role="status"></p>
</form>
<div class="preview"><canvas id="niCanvas" width="1080" height="1080" aria-label="${esc(heading)}"></canvas></div>
</div>
<script>window.NI_DATA = ${JSON.stringify(data).replace(/</g, '\\u003c')}; window.NI_DATA.ui.from2 = (f) => '— ' + f;</script>
<div class="ad" aria-hidden="true"></div>
<h2>${esc(N.howH)}</h2>
<ol>${N.how.map((li) => `<li>${li}</li>`).join('')}</ol>
<h2>${esc(N.faqH)}</h2>
${faqBlock(faq)}
<h2>${esc(N.more)}</h2>
<div class="grid">${NAAM_OCCASIONS.filter((x) => x.slug !== o.slug).map(occLink).join('')}</div>
</div>`,
      }));
    });
  }

  // School speeches and essays (/speech/<slug>/), each scheduled as 'speech:<slug>'
  if (SPEECHES.length) {
    const U = SPEECH_UI[L.code];
    const card = (sp) => `<a class="card" href="${P(L, `/speech/${sp.slug}/`)}"><span class="emoji" aria-hidden="true">${sp.emoji}</span><h3>${esc(sp[L.code].h1.replace(/^\S+\s/, ''))}</h3><p>${esc(sp[L.code].lead)}</p></a>`;
    write(L, '/speech/', page(L, {
      path: '/speech/', title: U.hubTitle, description: U.hubLead,
      jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [U.hub, '/speech/']])],
      body: `<div class="wrap article">
<p class="crumbs"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › ${esc(U.hub)}</p>
<h1>🎤 ${esc(U.hub)}</h1>
<p class="lead">${esc(U.hubLead)}</p>
<div class="grid">${SPEECHES.map(card).join('')}</div>
${hubExtraHtml('speech', L.code, esc)}
</div>`,
    }));
    SPEECHES.forEach((sp) => {
      const x = sp[L.code], path = `/speech/${sp.slug}/`, faq = x.faq.map(([q, a]) => ({ q, a }));
      const block = (id, h, inner) => `<section class="sp-block" id="${id}"><h2>${esc(h)}</h2>${inner}<p class="sp-tools no-print"><button class="btn btn-ghost sp-listen" type="button" data-target="${id}">${esc(U.listen)}</button></p></section>`;
      write(L, path, page(L, {
        path, title: x.title, description: x.desc,
        jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [U.hub, '/speech/'], [x.h1.replace(/^\S+\s/, ''), path]]), articleLd(L, x.h1.replace(/^\S+\s/, ''), path), faqLd(faq)],
        scripts: ['/assets/voice.js', '/assets/speech.js'],
        body: `<article class="wrap narrow article" data-speech-lang="${({ hi: 'hi-IN', en: 'en-IN', hinglish: 'en-IN', bn: 'bn-IN' })[L.code]}" data-listen="${esc(U.listen)}" data-stop="${esc(U.stop)}" data-no-voice="${esc(U.noVoice)}">
<p class="crumbs no-print"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › <a href="${P(L, '/speech/')}">${esc(U.hub)}</a> › ${esc(x.h1.replace(/^\S+\s/, ''))}</p>
<h1>${esc(x.h1)}</h1>
<p class="lead">${esc(x.lead)}</p>
<p class="no-print"><button class="btn btn-ghost sp-print" type="button">${esc(U.print)}</button>${sp.festival ? ` <a class="btn btn-ghost" href="${P(L, `/festivals/${sp.festival}/`)}">${esc(U.festLink)}</a>` : ''}</p>
<p class="chips no-print sp-jump">${x.blocks.map((b, k) => `<a class="tag" href="#sp-${k}">${esc(b.h.split(' — ')[0])}</a>`).join(' ')}</p>
${block('sp-open', x.openH, paragraphs(x.open))}
${x.blocks.map((b, k) => block(`sp-${k}`, b.h, paragraphs(b.p))).join('\n')}
<div class="ad no-print" aria-hidden="true"></div>
${block('sp-lines', x.linesH, `<ol>${x.lines.map((l) => `<li>${esc(l)}</li>`).join('')}</ol>`)}
${block('sp-slogans', x.slogansH, `<ul>${x.slogans.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>`)}
<h2>${esc(x.tipsH)}</h2>
<ul>${x.tips.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>
<h2>${esc(x.faqH)}</h2>
${faqBlock(faq)}
${sp.rel ? `<p class="chips no-print">${sp.rel.filter(([, n]) => n[L.code]).map(([rp, n]) => `<a class="tag" href="${L.code === 'hinglish' ? rp : P(L, rp)}">${esc(n[L.code])}</a>`).join(' ')}</p>` : ''}
</article>`,
      }));
    });
  }

  // Essays (/nibandh/<slug>/), each scheduled as 'nibandh:<slug>' on its own line
  if (ESSAYS.length) {
    const U = NIBANDH_UI[L.code], SU = SPEECH_UI[L.code];
    const name = (e) => e[L.code].h1.replace(/^\S+\s/, '');
    const card = (e) => `<a class="card" href="${P(L, `/nibandh/${e.slug}/`)}"><span class="emoji" aria-hidden="true">${e.emoji}</span><h3>${esc(name(e))}</h3><p>${esc(e[L.code].lead)}</p></a>`;
    write(L, '/nibandh/', page(L, {
      path: '/nibandh/', title: U.hubTitle, description: U.hubLead,
      jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [U.hub, '/nibandh/']])],
      body: `<div class="wrap article">
<p class="crumbs"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › ${esc(U.hub)}</p>
<h1>✍️ ${esc(U.hub)}</h1>
<p class="lead">${esc(U.hubLead)}</p>
<div class="grid">${ESSAYS.map(card).join('')}</div>
<p><a class="btn" href="${P(L, '/nibandh/kaise-likhen/')}">${esc(NIBANDH_GUIDE[L.code].h1)} →</a></p>
${SPEECHES.length ? `<p><a class="btn btn-ghost" href="${P(L, '/speech/')}">${esc(U.speeches)}</a></p>` : ''}
</div>`,
    }));
    // Guide: how to write an essay (/nibandh/kaise-likhen/, src/nibandh-guide.mjs)
    {
      const G = NIBANDH_GUIDE[L.code], gpath = '/nibandh/kaise-likhen/', gfaq = G.faq.map(([q, a]) => ({ q, a }));
      write(L, gpath, page(L, {
        path: gpath, title: G.title, description: G.desc,
        jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [U.hub, '/nibandh/'], [G.crumb, gpath]]), articleLd(L, G.crumb, gpath), faqLd(gfaq)],
        body: `<article class="wrap narrow article">
<p class="crumbs"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › <a href="${P(L, '/nibandh/')}">${esc(U.hub)}</a> › ${esc(G.crumb)}</p>
<h1>${esc(G.h1)}</h1>
<p class="lead">${esc(G.lead)}</p>
${G.sections.map((x, i) => `<h2>${i + 1}. ${esc(x.h)}</h2>\n${paragraphs(x.p)}${i === 2 ? '\n<div class="ad no-print" aria-hidden="true"></div>' : ''}`).join('\n')}
<h2>${esc(G.outlineH)}</h2>
<ol>${G.outline.map((l) => `<li>${esc(l)}</li>`).join('')}</ol>
<h2>${esc(U.faqH)}</h2>
${faqBlock(gfaq)}
<h2 class="no-print">${esc(G.examplesH)}</h2>
<div class="grid no-print">${ESSAYS.slice(-8).map(card).join('')}</div>
</article>`,
      }));
    }
    ESSAYS.forEach((e) => {
      const x = e[L.code], path = `/nibandh/${e.slug}/`, faq = x.faq.map(([q, a]) => ({ q, a }));
      const block = (id, h, inner) => `<section class="sp-block" id="${id}"><h2>${esc(h)}</h2>${inner}<p class="sp-tools no-print"><button class="btn btn-ghost sp-listen" type="button" data-target="${id}">${esc(SU.listen)}</button></p></section>`;
      const others = nextOf(ESSAYS, e);
      write(L, path, page(L, {
        path, title: x.title, description: x.desc,
        jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [U.hub, '/nibandh/'], [name(e), path]]), articleLd(L, name(e), path), faqLd(faq)],
        scripts: ['/assets/voice.js', '/assets/speech.js'],
        body: `<article class="wrap narrow article" data-speech-lang="${({ hi: 'hi-IN', en: 'en-IN', hinglish: 'en-IN', bn: 'bn-IN' })[L.code]}" data-listen="${esc(SU.listen)}" data-stop="${esc(SU.stop)}" data-no-voice="${esc(SU.noVoice)}">
<p class="crumbs no-print"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › <a href="${P(L, '/nibandh/')}">${esc(U.hub)}</a> › ${esc(name(e))}</p>
<h1>${esc(x.h1)}</h1>
<p class="lead">${esc(x.lead)}</p>
<p class="no-print"><button class="btn btn-ghost sp-print" type="button">${esc(SU.print)}</button></p>
${block('nb-lines', U.linesH, `<ol>${x.lines.map((l) => `<li>${esc(l)}</li>`).join('')}</ol>`)}
${block('nb-short', x.shortH, paragraphs(x.short))}
${x.mid ? block('nb-mid', x.midH, paragraphs(x.mid)) : ''}
<div class="ad no-print" aria-hidden="true"></div>
<section class="sp-block" id="nb-long"><h2>${esc(x.longH)}</h2>
${x.long.map((s) => `<h3>${esc(s.h)}</h3>\n${paragraphs(s.p)}`).join('\n')}
<p class="sp-tools no-print"><button class="btn btn-ghost sp-listen" type="button" data-target="nb-long">${esc(SU.listen)}</button></p></section>
${x.facts ? `<h2>${esc(x.factsH)}</h2><ul>${x.facts.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
<h2>${esc(U.faqH)}</h2>
${faqBlock(faq)}
${e.links ? `<p class="chips no-print">${e.links.map(([h, n]) => `<a class="tag" href="${L.code === 'hinglish' && ['/navratri/', '/tiranga-niyam/', '/rashtragan/jana-gana-mana/'].includes(h) ? h : P(L, h)}">${esc(n[L.code])}</a>`).join(' ')}</p>` : ''}
${others.length ? `<h2 class="no-print">${esc(U.more)}</h2>\n<div class="grid no-print">${others.map((o) => `<a class="card" href="${P(L, `/nibandh/${o.slug}/`)}"><span class="emoji" aria-hidden="true">${o.emoji}</span><h3>${esc(name(o))}</h3></a>`).join('')}</div>` : ''}
</article>`,
      }));
    });
  }

  // Rules of desi games (/khel/<slug>/), live together with the game; HowTo JSON-LD for the steps
  // Cricket rules guide (29 Dec 2026): hi + en; hinglish added 30 Dec
  if (CRICKET_LANGS.includes(L.code)) {
    const c = cricketPage(L.code, { esc, P, L });
    const CL = LANGS.filter((l) => CRICKET_LANGS.includes(l.code));
    write(L, c.path, page(L, { path: c.path, title: c.title, description: c.description, langs: CL,
      jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [KHEL_UI[L.code].hub, '/khel/'], [c.h1, c.path]]), articleLd(L, c.h1, c.path), faqLd(c.faq)],
      body: c.body }));
  }
  if (KABADDI_LANGS.includes(L.code)) {
    const c = kabaddiPage(L.code, { esc, P, L });
    const KL = LANGS.filter((l) => KABADDI_LANGS.includes(l.code));
    write(L, c.path, page(L, { path: c.path, title: c.title, description: c.description, langs: KL,
      jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [KHEL_UI[L.code].hub, '/khel/'], [c.h1, c.path]]), articleLd(L, c.h1, c.path), faqLd(c.faq)],
      body: c.body }));
  }
  for (const [LANGS_OK, fn] of [[KHOKHO_LANGS, khokhoPage], [FOOTBALL_LANGS, footballPage]]) {
    if (!LANGS_OK.includes(L.code)) continue;
    const c = fn(L.code, { esc, P, L });
    const GL = LANGS.filter((l) => LANGS_OK.includes(l.code));
    write(L, c.path, page(L, { path: c.path, title: c.title, description: c.description, langs: GL,
      jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [KHEL_UI[L.code].hub, '/khel/'], [c.h1, c.path]]), articleLd(L, c.h1, c.path), faqLd(c.faq)],
      body: c.body }));
  }
  if (KHEL.length) {
    const U = KHEL_UI[L.code];
    const name = (r) => r[L.code].h1.replace(/^\S+\s/, '');
    const card = (r) => `<a class="card" href="${P(L, `/khel/${r.slug}/`)}"><span class="emoji" aria-hidden="true">${r.emoji}</span><h3>${esc(name(r))}</h3><p>${esc(r[L.code].lead)}</p></a>`;
    const list = (a) => `<ul>${a.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>`;
    write(L, '/khel/', page(L, {
      path: '/khel/', title: U.hubTitle, description: U.hubLead,
      jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [T.nav.games, '/games/'], [U.hub, '/khel/']])],
      body: `<div class="wrap article">
<p class="crumbs"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › <a href="${P(L, '/games/')}">${esc(T.nav.games)}</a> › ${esc(U.hub)}</p>
<h1>📜 ${esc(U.hub)}</h1>
<p class="lead">${esc(U.hubLead)}</p>
<div class="grid">${CRICKET_LANGS.includes(L.code) ? `<a class="card" href="${P(L, '/khel/cricket-rules/')}"><span class="emoji" aria-hidden="true">🏏</span><h3>${esc(cricketPage(L.code, { esc, P, L }).h1)}</h3><p>${esc({ hi: 'वाइड, नो बॉल, फ़्री हिट, LBW, DRS और IPL के नियम', en: 'Wide, no ball, free hit, LBW, DRS and IPL rules', hinglish: 'Wide, no ball, free hit, LBW, DRS aur IPL ke rules' }[L.code])}</p></a>` : ''}${KABADDI_LANGS.includes(L.code) ? (() => { const k = kabaddiPage(L.code, { esc, P, L }); return `<a class="card" href="${P(L, k.path)}"><span class="emoji" aria-hidden="true">🤼</span><h3>${esc(k.h1)}</h3><p>${esc(k.hub)}</p></a>`; })() : ''}${[[KHOKHO_LANGS, khokhoPage, '🏃'], [FOOTBALL_LANGS, footballPage, '⚽']].map(([LS, fn, em]) => LS.includes(L.code) ? (() => { const k = fn(L.code, { esc, P, L }); return `<a class="card" href="${P(L, k.path)}"><span class="emoji" aria-hidden="true">${em}</span><h3>${esc(k.h1)}</h3><p>${esc(k.hub)}</p></a>`; })() : '').join('')}${KHEL.map(card).join('')}</div>
</div>`,
    }));
    KHEL.forEach((r) => {
      const x = r[L.code], path = `/khel/${r.slug}/`, faq = x.faq.map(([q, a]) => ({ q, a }));
      const play = `<p><a class="btn btn-primary" href="/games/${r.slug}/?lang=${L.game}">${esc(U.play)}</a></p>`;
      const howTo = { '@context': 'https://schema.org', '@type': 'HowTo', name: name(r), description: x.desc, inLanguage: L.html, supply: x.need.map((n) => ({ '@type': 'HowToSupply', name: n })), step: x.steps.map((t, k) => ({ '@type': 'HowToStep', position: k + 1, text: t })) };
      const others = nextOf(KHEL, r, 3); // only 8 games: 3 others, not all 7
      write(L, path, page(L, {
        path, title: x.title, description: x.desc,
        jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [T.nav.games, '/games/'], [U.hub, '/khel/'], [name(r), path]]), howTo, faqLd(faq)],
        body: `<article class="wrap narrow article">
<p class="crumbs"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › <a href="${P(L, '/khel/')}">${esc(U.hub)}</a> › ${esc(name(r))}</p>
<h1>${esc(x.h1)}</h1>
<p class="lead">${esc(x.lead)}</p>
${play}
<h2>${esc(x.needH)}</h2>
${list(x.need)}
<h2>${esc(x.stepsH)}</h2>
<ol>${x.steps.map((l) => `<li>${esc(l)}</li>`).join('')}</ol>
<div class="ad" aria-hidden="true"></div>
<h2>${esc(x.winH)}</h2>
${paragraphs(x.win)}
<h2>${esc(x.namesH)}</h2>
${paragraphs(x.names)}
<h2>${esc(x.tipsH)}</h2>
${list(x.tips)}
${play}
<h2>${esc(U.faqH)}</h2>
${faqBlock(faq)}
${others.length ? `<h2>${esc(U.more)}</h2>\n<div class="grid">${others.map(card).join('')}</div>` : ''}
</article>`,
      }));
    });
  }

  // Calculators (/calculator/<slug>/), each scheduled as 'calc:<slug>'. The maths runs in the browser (assets/calc.js).
  if (CALCS.length) {
    const U = CALC_UI[L.code];
    const name = (c) => c[L.code].h1.replace(/^\S+\s/, '');
    const card = (c) => `<a class="card" href="${P(L, `/calculator/${c.slug}/`)}"><span class="emoji" aria-hidden="true">${c.emoji}</span><h3>${esc(name(c))}</h3><p>${esc(c[L.code].lead)}</p></a>`;
    const field = (c, f) => {
      const x = c[L.code], lab = esc((x.label && x.label[f.name]) || f.name);
      // fields with `mode` show only when the form's mode select has that value (calc.js switches them)
      const firstMode = (c.fields.find((g) => g.name === 'mode') || { options: [] }).options[0];
      const attr = f.mode ? ` data-mode="${f.mode}"${f.mode !== firstMode ? ' hidden' : ''}` : '';
      if (f.kind === 'date') return `<label class="calc-field"${attr}><span>${lab}</span><input type="date" name="${f.name}"></label>`;
      if (f.kind === 'time') return `<label class="calc-field"${attr}><span>${lab}</span><input type="time" name="${f.name}"${f.value != null ? ` value="${f.value}"` : ''}></label>`;
      // appliance table (bijli bill, 2 Dec 2026): one row per appliance with editable watts, count and hours a day
      if (f.kind === 'appliances') {
        const [c1, c2, c3, c4] = String(x.label.cols || '').split('|');
        const inp = (n, v, al, mx) => `<input type="number" inputmode="decimal" min="0"${mx ? ` max="${mx}"` : ''} step="any" name="${n}" value="${v}" aria-label="${esc(al)}">`;
        return `<div class="calc-field calc-apps"><span>${lab}</span><div class="table-wrap"><table class="months bj-table"><thead><tr><th>${esc(c1)}</th><th>${esc(c2)}</th><th>${esc(c3)}</th><th>${esc(c4)}</th></tr></thead><tbody>${f.list.map(([k, w, n, h]) => { const nm = (x.opt && x.opt[k]) || k; return `<tr><td>${esc(nm)}</td><td>${inp(`w_${k}`, w, `${nm} — ${c2}`)}</td><td>${inp(`n_${k}`, n, `${nm} — ${c3}`)}</td><td>${inp(`h_${k}`, h, `${nm} — ${c4}`, 24)}</td></tr>`; }).join('')}</tbody></table></div></div>`;
      }
      if (f.kind === 'select') return `<label class="calc-field"${attr}><span>${lab}</span><select name="${f.name}">${f.options.map((o) => `<option value="${o}">${esc((x.opt && x.opt[o]) || o)}</option>`).join('')}</select></label>`;
      return `<label class="calc-field"${attr}><span>${lab}</span><input type="number" inputmode="decimal" step="${f.step || 'any'}" name="${f.name}"${f.value != null ? ` value="${f.value}"` : ''}></label>`;
    };
    // percentage page: ready table (percent × common numbers) and links to the related calculators
    const pctTable = (x) => {
      const nums = [100, 200, 500, 1000, 2000, 5000, 10000], pcts = [1, 2, 3, 5, 10, 12, 15, 18, 20, 25, 30, 40, 50, 75];
      const f = (n) => Number(+n.toFixed(2)).toLocaleString('en-IN');
      return `<h2>${esc(x.tableH)}</h2>\n<p>${esc(x.tableNote)}</p>\n<div class="table-wrap"><table class="months"><thead><tr><th>%</th>${nums.map((n) => `<th>${f(n)}</th>`).join('')}</tr></thead><tbody>${pcts.map((p) => `<tr><th>${p}%</th>${nums.map((n) => `<td>${f(p * n / 100)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    };
    // fraction <-> percent table (5 Dec 2026): common fractions people convert for marks and maths homework
    const fracTable = (x) => {
      const fr = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 6], [1, 8], [3, 8], [5, 8], [1, 10], [1, 12], [1, 20], [1, 25], [1, 50]];
      const r = (v, d) => String(+v.toFixed(d));
      return `<h2>${esc(x.fracH)}</h2>\n<p>${esc(x.fracNote)}</p>\n<div class="table-wrap"><table class="months"><thead><tr>${x.fracCols.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${fr.map(([a, b]) => `<tr><th>${a}/${b}</th><td>${r(a / b, 4)}</td><td>${r(a / b * 100, 2)}%</td></tr>`).join('')}</tbody></table></div>`;
    };
    const related = (slugs) => { const r = slugs.map((s) => CALCS.find((o) => o.slug === s)).filter(Boolean); return r.length ? `<p class="chips no-print">${r.map((o) => `<a class="tag" href="${P(L, `/calculator/${o.slug}/`)}">${o.emoji} ${esc(name(o))}</a>`).join(' ')}</p>` : ''; };
    const calcStyle = `<style>.bj-table td,.bj-table th{padding:4px 6px;text-align:left}.bj-table input{padding:4px 5px;font-size:15px}.bj-table td:nth-child(2) input{width:5em}.bj-table td:nth-child(3) input{width:3.1em}.bj-table td:nth-child(4) input{width:4.5em}.bj-table td:first-child{min-width:6.5em}.calc-cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:.8rem;margin:.6rem 0}.calc-col{border:1px solid var(--line);border-radius:14px;padding:.6rem .8rem}.calc-col.best{border:2px solid #2f9e44}.calc-col h3{margin:.2rem 0 .4rem;font-size:1.05rem}.calc-verdict{font-size:1.1rem;margin:.4rem 0}.calc-form{display:grid;gap:.9rem;margin:1.1rem 0}.calc-field{display:grid;gap:.3rem}.calc-field span{font-weight:600}.calc-field input::placeholder{color:var(--muted)}.calc-field input,.calc-field select{padding:.6rem .7rem;font-size:1.05rem;border:1px solid var(--line);border-radius:.5rem;background:var(--surface);color:var(--text);width:100%}.calc-result{margin-top:1rem;padding:1rem 1.1rem;border:1px solid var(--line);border-radius:.6rem;background:var(--surface);color:var(--text)}.calc-row{display:flex;justify-content:space-between;gap:1rem;padding:.4rem 0;border-bottom:1px dashed var(--line)}.calc-row:last-child{border-bottom:0}.calc-strong{font-size:1.15rem}.calc-strong b{color:var(--brand)}.calc-note{margin:.6rem 0 0;font-size:.9rem;opacity:.8}.calc-err{color:#c0392b;margin:0}</style>`;
    write(L, '/calculator/', page(L, {
      path: '/calculator/', title: U.hubTitle, description: U.hubLead,
      jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [U.hub, '/calculator/']])],
      body: `<div class="wrap article">
<p class="crumbs"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › ${esc(U.hub)}</p>
<h1>🧮 ${esc(U.hub)}</h1>
<p class="lead">${esc(U.hubLead)}</p>
<div class="grid">${CALCS.map(card).join('')}</div>
${hubLinks(L, 'money', ['hi', 'en'])}
</div>`,
    }));
    CALCS.forEach((c) => {
      const x = c[L.code], path = `/calculator/${c.slug}/`, faq = x.faq.map(([q, a]) => ({ q, a }));
      const others = nextOf(CALCS, c);
      write(L, path, page(L, {
        path, title: x.title, description: x.desc,
        jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [U.hub, '/calculator/'], [name(c), path]]), { '@context': 'https://schema.org', '@type': 'WebApplication', name: name(c), url: `${SITE}${P(L, path)}`, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any', inLanguage: L.html, isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' }, publisher: { '@type': 'Organization', name: NAME, url: `${SITE}/` } }, faqLd(faq)],
        scripts: ['/assets/calc.js'],
        body: `<article class="wrap narrow article">
${calcStyle}
<p class="crumbs no-print"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › <a href="${P(L, '/calculator/')}">${esc(U.hub)}</a> › ${esc(name(c))}</p>
<h1>${esc(x.h1)}</h1>
<p class="lead">${esc(x.lead)}</p>
<form class="calc-form" data-calc="${c.type}" data-strings="${esc(JSON.stringify(x.strings))}">
${c.fields.map((f) => field(c, f)).join('\n')}
<button class="btn btn-primary" type="submit">${esc(x.btn)}</button>
<div class="calc-result" hidden></div>
</form>
${c.slug === 'income-tax' && (L.code === 'hi' || L.code === 'en') ? `<p class="chips">${SALARIES.filter((v) => [5e5, 8e5, 10e5, 12e5, 12.75e5, 15e5, 18e5, 20e5, 25e5, 30e5, 50e5].includes(v)).map((v) => `<a class="tag" href="${P(L, `/income-tax/${String(v / 1e5).replace('.', '-')}-lakh-salary/`)}">₹${+(v / 1e5).toFixed(2)} ${L.code === 'hi' ? 'लाख सैलरी पर टैक्स' : 'lakh salary tax'}</a>`).join(' ')} <a class="tag" href="${P(L, '/income-tax/')}">${L.code === 'hi' ? 'सभी सैलरी →' : 'All salaries →'}</a> <a class="tag" href="${P(L, REGIME_PATH)}">${REGIME_LINK[L.code]}</a></p>` : ''}
<h2>${esc(x.introH)}</h2>
${paragraphs(x.intro)}
<div class="ad no-print" aria-hidden="true"></div>
<h2>${esc(x.formulaH)}</h2>
${paragraphs(x.formula)}
<h2>${esc(x.exampleH)}</h2>
${paragraphs(x.example)}
${(x.more || []).map((m) => `<h2>${esc(m.h)}</h2>\n${m.list ? `<ul>${m.list.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>` : ''}${m.p ? paragraphs(m.p) : ''}`).join('\n')}
${x.tableH ? pctTable(x) : ''}
${x.fracH ? fracTable(x) : ''}
${['emi', 'sip', 'home-loan', 'loan-eligibility', 'salary'].includes(c.slug) ? hubLinks(L, 'money', ['hi', 'en']) : ''}
${c.slug === 'percentage' ? related(['marks-percentage', 'discount', 'gst', 'cgpa-to-percentage', 'simple-interest']) : ''}
${['marks-percentage', 'discount', 'gst', 'cgpa-to-percentage', 'simple-interest', 'salary'].includes(c.slug) ? related(['percentage']) : ''}
${['income-tax', 'salary'].includes(c.slug) ? related(['hra']) : ''}${c.slug === 'hra' ? `${related(['income-tax', 'salary'])}<p class="chips no-print"><a class="tag" href="/tools/rent-receipt/?lang=${L.game}">🧾 ${esc({ hi: 'रेंट रसीद मेकर', en: 'Rent receipt maker', hinglish: 'Rent receipt maker', bn: 'রেন্ট রসিদ মেকার' }[L.code])}</a></p>` : ''}
<h2>${esc(U.faqH)}</h2>
${faqBlock(faq)}
${others.length ? `<h2 class="no-print">${esc(U.more)}</h2>\n<div class="grid no-print">${others.map(card).join('')}</div>` : ''}
</article>`,
      }));
    });
  }

  // Baby names (/naam/, /naam/boy|girl/, /naam/boy|girl/<letter>/), scheduled 'page:naam'
  if (BABY_LIVE) {
    const U = BABY_UI[L.code];
    const mean = (x) => (L.code === 'hi' ? x.mHi : L.code === 'bn' && x.mBn ? x.mBn : x.mEn);
    const boys = babyNames.filter((x) => x.g === 'b');
    const girls = babyNames.filter((x) => x.g === 'g');
    const lettersOf = (list) => [...new Set(list.map((x) => x.r[0].toUpperCase()))].sort();
    const byName = (a, b) => a.r.localeCompare(b.r);
    const row = (x) => `<li class="naam-row"><span class="naam-n"><b>${esc(x.n)}</b> <span class="naam-r">${esc(x.r)}</span></span><span class="naam-m">${esc(mean(x))}</span></li>`;
    const slugOf = (g) => (g === 'b' ? 'boy' : 'girl');
    const titleOf = (g) => (g === 'b' ? U.boy : U.girl);
    const leadOf = (g) => (g === 'b' ? U.boyLead : U.girlLead);
    // meta description = lead + count + real examples, kept to ~155 characters (Bing/Google: not too short)
    const richDesc = (lead, count, ex) => { const base = `${lead.replace(/[।.]\s*$/, '')} — ${count}: `; let out = base; for (const e of ex) { const nx = out === base ? out + e : `${out}, ${e}`; if (nx.length > 150) break; out = nx; } return `${out}…`; };
    const exName = (x) => (L.code === 'hi' ? x.n : x.r);
    const letterNav = (g, active) => `<nav class="naam-letters" aria-label="${esc(U.byLetter)}">${lettersOf(g === 'b' ? boys : girls).map((l) => `<a class="naam-letter${l === active ? ' is-active' : ''}" href="${P(L, `/naam/${slugOf(g)}/${l.toLowerCase()}/`)}">${l}</a>`).join('')}</nav>`;
    const naamStyle = `<style>.naam-letters{display:flex;flex-wrap:wrap;gap:.4rem;margin:1rem 0}.naam-letter{display:inline-flex;align-items:center;justify-content:center;min-width:2.3rem;height:2.3rem;padding:0 .4rem;border:1px solid var(--line);border-radius:.5rem;background:var(--surface);color:var(--text);font-weight:700;text-decoration:none}.naam-letter.is-active,.naam-letter:hover{background:var(--brand);color:#fff;border-color:var(--brand)}.naam-list{list-style:none;padding:0;margin:1rem 0;display:grid;gap:0}.naam-row{display:flex;justify-content:space-between;gap:1rem;align-items:baseline;padding:.6rem .2rem;border-bottom:1px dashed var(--line)}.naam-n b{font-size:1.15rem}.naam-r{color:var(--muted);font-weight:600;margin-left:.35rem}.naam-m{color:var(--muted);text-align:right;flex-shrink:0;max-width:55%}</style>`;
    // hub
    const hubFaq = U.faq.map(([q, a]) => ({ q, a }));
    write(L, '/naam/', page(L, {
      path: '/naam/', title: U.hubTitle, description: U.hubLead,
      jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [U.hub, '/naam/']]), faqLd(hubFaq)],
      body: `<article class="wrap narrow article">${naamStyle}
<p class="crumbs"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › ${esc(U.hub)}</p>
<h1>👶 ${esc(U.hub)}</h1>
<p class="lead">${esc(U.hubLead)}</p>
<div class="grid">
<a class="card" href="${P(L, '/naam/boy/')}"><span class="emoji" aria-hidden="true">👦</span><h3>${esc(U.boy)}</h3><p>${esc(U.boyLead)}</p></a>
<a class="card" href="${P(L, '/naam/girl/')}"><span class="emoji" aria-hidden="true">👧</span><h3>${esc(U.girl)}</h3><p>${esc(U.girlLead)}</p></a>
<a class="card" href="${PL(L, ['hi', 'en', 'bn'], '/naam-se-rashi/')}"><span class="emoji" aria-hidden="true">♈</span><h3>${esc({ hi: 'नाम से राशि', en: 'Rashi from name', hinglish: 'Naam se rashi', bn: 'নাম থেকে রাশি' }[L.code])}</h3><p>${esc({ hi: 'नाम के पहले अक्षर से राशि जानें', en: 'Find the rashi from the first letter of a name', hinglish: 'Naam ke pehle akshar se rashi jaano', bn: 'নামের প্রথম অক্ষর থেকে রাশি জানুন' }[L.code])}</p></a>
</div>
<h2>${esc(U.popular)}</h2>
<ul class="naam-list">${[...boys.slice(0, 6), ...girls.slice(0, 6)].map(row).join('')}</ul>
<div class="ad no-print" aria-hidden="true"></div>
<h2>${esc(U.faqH)}</h2>
${faqBlock(hubFaq)}
</article>`,
    }));
    // gender hubs + per-letter pages
    ['b', 'g'].forEach((g) => {
      const list = g === 'b' ? boys : girls;
      const hubPath = `/naam/${slugOf(g)}/`;
      write(L, hubPath, page(L, {
        path: hubPath, title: `${titleOf(g)} — ${U.hub} | ${NAME}`, description: richDesc(leadOf(g), U.countT(list.length), list.slice(0, 12).map(exName)),
        jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [U.hub, '/naam/'], [titleOf(g), hubPath]])],
        body: `<article class="wrap narrow article">${naamStyle}
<p class="crumbs"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › <a href="${P(L, '/naam/')}">${esc(U.hub)}</a> › ${esc(titleOf(g))}</p>
<h1>${g === 'b' ? '👦' : '👧'} ${esc(titleOf(g))}</h1>
<p class="lead">${esc(leadOf(g))}</p>
<h2>${esc(U.byLetter)}</h2>
${letterNav(g)}
<ul class="naam-list">${list.slice().sort(byName).map(row).join('')}</ul>
</article>`,
      }));
      lettersOf(list).forEach((l) => {
        const sub = list.filter((x) => x.r[0].toUpperCase() === l).sort(byName);
        const path = `/naam/${slugOf(g)}/${l.toLowerCase()}/`;
        const title = g === 'b' ? U.boyTitleT(l) : U.girlTitleT(l);
        const h1 = g === 'b' ? U.boyH1T(l) : U.girlH1T(l);
        const lead = U.letterLeadT(l, g === 'b' ? U.boyKind : U.girlKind);
        const more = naamLetterMore(L.code, g, l, sub, esc, mean);
        write(L, path, page(L, {
          path, title, description: richDesc(lead, U.countT(sub.length), list.filter((x) => x.r[0].toUpperCase() === l).slice(0, 12).map(exName)),
          jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [U.hub, '/naam/'], [titleOf(g), hubPath], [l, path]]), articleLd(L, h1, path), faqLd(more.faq)],
          body: `<article class="wrap narrow article">${naamStyle}
<p class="crumbs"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › <a href="${P(L, '/naam/')}">${esc(U.hub)}</a> › <a href="${P(L, hubPath)}">${esc(titleOf(g))}</a> › ${esc(l)}</p>
<h1>${esc(h1)}</h1>
<p class="lead">${esc(lead)} · ${esc(U.countT(sub.length))}</p>
<ul class="naam-list">${sub.map(row).join('')}</ul>
<div class="ad no-print" aria-hidden="true"></div>
${more.html}<h2>${esc(U.faqH)}</h2>
${faqBlock(more.faq)}
<h2 class="no-print">${esc(U.otherLetters)}</h2>
${letterNav(g, l)}
<p class="no-print"><a href="${P(L, hubPath)}">← ${esc(titleOf(g))}</a> · <a href="${P(L, '/naam/')}">${esc(U.backHub)}</a></p>
</article>`,
        }));
      });
    });
  }

  // Full forms (/full-form/, /full-form/letter/<l>/, /full-form/<slug>/), scheduled 'page:full-form'
  if (FF_LIVE) {
    const U = FF_UI[L.code];
    const note = (x) => (L.code === 'hi' ? x.dHi : x.dEn);
    const lettersFF = [...new Set(FULLFORMS.map((x) => x.a[0].toUpperCase()))].sort();
    const byAbbr = (a, b) => a.a.localeCompare(b.a);
    const ffRow = (x) => `<li class="ff-row"><a class="ff-a" href="${P(L, `/full-form/${ffSlug(x)}/`)}"><b>${esc(x.a)}</b></a><span class="ff-f">${esc(x.f)}</span></li>`;
    const ffLetterNav = (active) => `<nav class="naam-letters" aria-label="${esc(U.byLetter)}">${lettersFF.map((l) => `<a class="naam-letter${l === active ? ' is-active' : ''}" href="${P(L, `/full-form/letter/${l.toLowerCase()}/`)}">${l}</a>`).join('')}</nav>`;
    const ffStyle = `<style>.naam-letters{display:flex;flex-wrap:wrap;gap:.4rem;margin:1rem 0}.naam-letter{display:inline-flex;align-items:center;justify-content:center;min-width:2.3rem;height:2.3rem;padding:0 .4rem;border:1px solid var(--line);border-radius:.5rem;background:var(--surface);color:var(--text);font-weight:700;text-decoration:none}.naam-letter.is-active,.naam-letter:hover{background:var(--brand);color:#fff;border-color:var(--brand)}.ff-list{list-style:none;padding:0;margin:1rem 0;display:grid;gap:0}.ff-row{display:flex;justify-content:space-between;gap:1rem;align-items:baseline;padding:.6rem .2rem;border-bottom:1px dashed var(--line)}.ff-a b{font-size:1.1rem}.ff-f{color:var(--muted);text-align:right}.ff-def{margin:1rem 0;padding:1rem 1.1rem;border:1px solid var(--line);border-radius:.6rem;background:var(--surface)}.ff-def b{color:var(--brand)}</style>`;
    // hub
    write(L, '/full-form/', page(L, {
      path: '/full-form/', title: U.hubTitle, description: U.hubLead,
      jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [U.hub, '/full-form/']])],
      body: `<article class="wrap narrow article">${ffStyle}
<p class="crumbs"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › ${esc(U.hub)}</p>
<h1>🔤 ${esc(U.hub)}</h1>
<p class="lead">${esc(U.hubLead)}</p>
<h2>${esc(U.byLetter)}</h2>
${ffLetterNav()}
<h2>${esc(U.popular)}</h2>
<ul class="ff-list">${FULLFORMS.slice(0, 16).map(ffRow).join('')}</ul>
<div class="ad no-print" aria-hidden="true"></div>
<h2>${esc({ hi: 'सभी फुल फॉर्म A से Z', en: 'All full forms, A to Z', hinglish: 'Saare full form A se Z', bn: 'সব ফুল ফর্ম A থেকে Z' }[L.code])} (${FULLFORMS.length})</h2>
${lettersFF.map((l) => `<h3 id="ff-${l.toLowerCase()}">${l}</h3><ul class="ff-list">${FULLFORMS.filter((x) => x.a[0].toUpperCase() === l).sort(byAbbr).map((x) => ffRow(x).replace('</li>', `<small class="ff-d" style="display:block;color:var(--muted);font-size:14px">${esc(note(x))}</small></li>`)).join('')}</ul>`).join('\n')}
</article>`,
    }));
    // per-letter pages (SEO audit 1 Dec: letters with only 1–7 full forms are thin → noindex, follow; the hub lists every full form A–Z)
    lettersFF.forEach((l) => {
      const sub = FULLFORMS.filter((x) => x.a[0].toUpperCase() === l).sort(byAbbr);
      const path = `/full-form/letter/${l.toLowerCase()}/`;
      // A3 (audit 3 Dec): real Q&A for the most-searched terms of the letter (answer = full form + plain meaning)
      const lfaq = sub.slice(0, 6).map((x) => { const [[q, a]] = U.faqT(x.a, x.f); return { q, a: `${a} ${note(x)}` }; });
      write(L, path, page(L, {
        path, noindex: sub.length < 8, title: U.letterTitleT(l), description: ((lead, ex) => { let out = `${lead.replace(/[।.]\s*$/, '')} — ${U.countT(sub.length)}: `; const b = out; for (const e of ex) { const nx = out === b ? out + e : `${out}, ${e}`; if (nx.length > 150) break; out = nx; } return `${out}…`; })(U.letterLeadT(l), sub.slice(0, 10).map((x, k) => (k < 2 ? `${x.a} (${x.f})` : x.a))),
        jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [U.hub, '/full-form/'], [l, path]]), articleLd(L, U.letterH1T(l), path), ...(sub.length < 8 ? [] : [faqLd(lfaq)])],
        body: `<article class="wrap narrow article">${ffStyle}
<p class="crumbs"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › <a href="${P(L, '/full-form/')}">${esc(U.hub)}</a> › ${esc(l)}</p>
<h1>${esc(U.letterH1T(l))}</h1>
<p class="lead">${esc(U.letterLeadT(l))} · ${esc(U.countT(sub.length))}</p>
<ul class="ff-list">${sub.map((x) => ffRow(x).replace('</li>', `<small class="ff-d" style="display:block;color:var(--muted);font-size:14px">${esc(note(x))}</small></li>`)).join('')}</ul>
<div class="ad no-print" aria-hidden="true"></div>
${sub.length < 8 ? '' : `<h2>${esc(U.faqH)}</h2>\n${faqBlock(lfaq)}`}
<h2 class="no-print">${esc(U.otherLetters)}</h2>
${ffLetterNav(l)}
</article>`,
      }));
    });
    // per-term pages
    FULLFORMS.forEach((x) => {
      const path = `/full-form/${ffSlug(x)}/`;
      const l = x.a[0].toUpperCase();
      const related = FULLFORMS.filter((o) => o.a[0].toUpperCase() === l && o.a !== x.a).slice(0, 8);
      const hn = FF_HINDI[ffSlug(x)], HU = FF_HI_UI[L.code];
      const faq = U.faqT(x.a, x.f).map(([q, a]) => ({ q, a }));
      if (hn) faq.splice(1, 0, { q: HU.q(x.a), a: HU.a(x.a, x.f, hn) });
      { const own = FF_FAQ[ffSlug(x)]?.[L.code]; if (own) { const gen = U.faqT(x.a, x.f)[1][0]; faq.splice(0, faq.length, ...faq.filter((f) => f.q !== gen), ...own.map(([q, a]) => ({ q, a }))); } } // Search P4
      // 5 Dec 2026: high-impression terms get an answer-first title, quick facts, other meanings and useful links
      const plus = FF_PLUS[ffSlug(x)];
      const plusHtml = plus ? `<h2>${esc(FF_PLUS_UI.factsH[L.code])}</h2>
<div class="table-wrap"><table class="months"><tbody>${plus.facts[L.code].map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</tbody></table></div>
<h2>${esc((plus.otherH || FF_PLUS_UI.otherH)[L.code](x.a))}</h2>
<ul>${plus.other[L.code].map(([t, h]) => `<li>${esc(t)}${h ? ` <a href="${P(L, h)}">→</a>` : ''}</li>`).join('')}</ul>
${((ls) => (ls.length ? `<p class="chips no-print">${ls.map(([h, n]) => `<a class="tag" href="${P(L, h)}">${esc(n[L.code])}</a>`).join(' ')}</p>` : ''))(plus.links.filter(([h, , langs]) => !langs || langs.includes(L.code)))}
` : '';
      write(L, path, page(L, {
        path, title: plus ? plus.title[L.code] : U.termTitleT(x.a), description: plus ? plus.desc[L.code] : ((d) => (d.length >= 90 ? d : `${d} ${{ hi: 'आसान मतलब, कहाँ इस्तेमाल होता है और मिलते-जुलते फुल फॉर्म।', en: 'Simple meaning, where it is used, and related full forms.', hinglish: 'Aasaan matlab, kahan use hota hai aur milte-julte full form.', bn: 'সহজ অর্থ, কোথায় ব্যবহার হয় আর সম্পর্কিত ফুল ফর্ম।' }[L.code]}`))(U.termLeadT(x.a, x.f) + ' ' + note(x)),
        jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [U.hub, '/full-form/'], [`${x.a}`, path]]), articleLd(L, U.termH1T(x.a), path), faqLd(faq)],
        body: `<article class="wrap narrow article">${ffStyle}
<p class="crumbs"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › <a href="${P(L, '/full-form/')}">${esc(U.hub)}</a> › <a href="${P(L, `/full-form/letter/${l.toLowerCase()}/`)}">${esc(l)}</a> › ${esc(x.a)}</p>
<h1>${esc(U.termH1T(x.a))}</h1>
<p class="lead">${esc(U.termLeadT(x.a, x.f))}</p>
<div class="ff-def"><b>${esc(x.a)}</b> ${esc(U.stands)} <b>${esc(x.f)}</b>.<br>${hn ? `${esc(HU.l(x.a))}: <b lang="hi">${esc(hn)}</b><br>` : ''}${esc(note(x))}</div>
${plusHtml}${FF_MORE[ffSlug(x)] ? `<h2>${esc(FF_MORE_H[L.code])}</h2>\n${FF_MORE[ffSlug(x)][L.code].map((t) => `<p>${esc(t)}</p>`).join('\n')}\n` : ''}${FF_DEEP[ffSlug(x)]?.[L.code] ? FF_DEEP[ffSlug(x)][L.code].map(([h, ps]) => `<h2>${esc(h)}</h2>\n${ps.map((t) => `<p>${esc(t)}</p>`).join('\n')}`).join('\n') + '\n' : ''}<div class="ad no-print" aria-hidden="true"></div>
<h2>${esc(U.faqH)}</h2>
${faqBlock(faq)}
${related.length ? `<h2 class="no-print">${esc(U.relH)}</h2>\n<ul class="ff-list no-print">${related.map(ffRow).join('')}</ul>` : ''}
<p class="no-print"><a href="${P(L, `/full-form/letter/${l.toLowerCase()}/`)}">← ${esc(l)}</a> · <a href="${P(L, '/full-form/')}">${esc(U.backHub)}</a></p>
</article>`,
      }));
    });
  }

  // K2: "What India searched in <year>" (/year-in-search/<year>/), held as 'page:year-in-search-<year>' until filled
  if (YIS_LIVE) {
    const Y = YIS_UI[L.code], path = `/year-in-search/${YIS_YEAR}/`;
    const faq = Y.faq(YIS_YEAR).map(([q, a]) => ({ q, a }));
    const cats = YIS_CATS.filter((c) => c.items.length);
    const yStyle = `<style>.yis-cat{margin:1.4rem 0}.yis-list{counter-reset:y;list-style:none;padding:0;margin:.6rem 0}.yis-list li{counter-increment:y;display:grid;grid-template-columns:2rem 1fr;gap:.2rem .6rem;padding:.6rem .2rem;border-bottom:1px dashed var(--line)}.yis-list li::before{content:counter(y);grid-row:span 2;font-weight:800;color:var(--brand);font-size:1.15rem}.yis-list b{font-size:1.05rem}.yis-list span{color:var(--muted)}.yis-src{margin:1rem 0;padding:1rem 1.1rem;border:1px solid var(--line);border-radius:.6rem;background:var(--surface)}</style>`;
    write(L, path, page(L, {
      path, title: Y.title(YIS_YEAR), description: Y.lead(YIS_YEAR),
      jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [Y.nav, path]]), articleLd(L, Y.h1(YIS_YEAR).replace(/^\S+\s/, ''), path), faqLd(faq)],
      body: `<article class="wrap narrow article">${yStyle}
<p class="crumbs"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › ${esc(Y.nav)}</p>
<h1>${esc(Y.h1(YIS_YEAR))}</h1>
<p class="lead">${esc(Y.lead(YIS_YEAR))}</p>
${cats.map((c, i) => `<section class="yis-cat"><h2>${c.emoji} ${esc(Y.cats[c.key])}</h2>
${Y.catIntro && Y.catIntro[c.key] ? `<p>${esc(Y.catIntro[c.key])}</p>` : ''}
<ol class="yis-list">${c.items.map((it) => `<li><b>${esc(it.q)}</b>${it.note ? `<span>${esc(it.note[L.code] || it.note.en)}</span>` : ''}</li>`).join('')}</ol></section>${i === 1 ? '\n<div class="ad no-print" aria-hidden="true"></div>' : ''}`).join('\n')}
<h2>${esc(Y.aboutH)}</h2>
${Y.about.map((t) => `<p>${esc(t)}</p>`).join('\n')}
<h2>${esc(Y.readH)}</h2>
${Y.read.map((t) => `<p>${esc(t)}</p>`).join('\n')}
<h2>${esc(Y.oursH)}</h2>
<p>${esc(Y.ours)} <a href="${P(L, '/tools/')}">${esc(MENU_T[L.code].allTools)} →</a></p>
<div class="yis-src"><b>${esc(Y.sourceH)}:</b> ${esc(Y.source(YIS_YEAR))} <a href="${YIS_URL}" rel="noopener" target="_blank">${esc(Y.official)} ↗</a>${YIS_CHECKED ? `<br><small>${esc(Y.checked(YIS_CHECKED))}</small>` : ''}</div>
<h2>${esc(Y.faqH)}</h2>
${faqBlock(faq)}
</article>`,
    }));
  }

  // Paheliyan (riddles with answers), scheduled as 'page:paheliyan'; "riddle of the day" changes with the daily build
  if (PAHELI_LIVE) {
    const Q = PAHELI_UI[L.code], list = PAHELI[L.code];
    const dayNo = Math.floor(Date.parse(`${todayIST()}T00:00:00Z`) / 864e5), td = list[dayNo % list.length];
    const item = ([q, a]) => `<details class="paheli"><summary>${esc(q)}</summary><p><b>${esc(Q.ans)}:</b> ${esc(a)}</p></details>`;
    write(L, '/paheliyan/', page(L, {
      path: '/paheliyan/', title: Q.title, description: Q.desc,
      jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [Q.h1.replace('🧩 ', ''), '/paheliyan/']])],
      body: `<div class="wrap narrow article">
<p class="crumbs"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › ${esc(Q.h1.replace('🧩 ', ''))}</p>
<h1>${esc(Q.h1)}</h1>
<p class="lead">${esc(Q.lead)}</p>
<div class="when-box"><p class="when-q">${esc(Q.today)}</p><p>${esc(td[0])}</p><details><summary>${esc(Q.tap)}</summary><p><b>${esc(Q.ans)}:</b> ${esc(td[1])}</p></details></div>
${['easy', 'fun', 'brain'].map((c) => `<h2>${esc(Q.cats[c])}</h2>\n${list.filter((x) => x[2] === c).map(item).join('\n')}`).join('\n')}
<div class="ad" aria-hidden="true"></div>
<p><a class="btn btn-ghost" href="${P(L, '/kahani/')}">📖 ${esc(Q.more)}</a></p>
</div>`,
    }));
  }

  // Games index (each game itself is a static page in src/static/games/<slug>/)
  write(
    L,
    '/games/',
    page(L, {
      path: '/games/',
      title: T.games.title,
      description: T.games.desc,
      jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [T.nav.games, '/games/']])],
      body: `<div class="wrap article">
<p class="crumbs"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › ${esc(T.nav.games)}</p>
<h1>${esc(T.games.h1)}</h1>
<p class="lead">${esc(T.games.lead)}</p>
<div class="grid">${games.map(gameCard(L)).join('')}</div>
${KHEL.length ? `<p><a class="btn btn-ghost" href="${P(L, '/khel/')}">${esc(KHEL_UI[L.code].rulesBtn)}</a></p>` : ''}
${T.games.more || ''}
</div>`,
    }),
  );

  // Free tools index (each tool is a static app in src/static/tools/<slug>/)
  if (tools.length) {
    write(
      L,
      '/tools/',
      page(L, {
        path: '/tools/',
        title: T.tools.title,
        description: T.tools.desc,
        jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [T.nav.tools, '/tools/']]), { '@context': 'https://schema.org', '@type': 'ItemList', name: T.tools.h1.replace(/^\S+\s/, ''), itemListElement: [...tools.map((t) => [(t[L.code] || t.en)[0], `${SITE}/tools/${t.slug}/`]), ...CALCS.map((c) => [c[L.code].h1.replace(/^\S+\s/, ''), `${SITE}${P(L, `/calculator/${c.slug}/`)}`])].map(([name, url], k) => ({ '@type': 'ListItem', position: k + 1, name, url })) }],
        body: `<div class="wrap article">
<p class="crumbs"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › ${esc(T.nav.tools)}</p>
<h1>${esc(T.tools.h1)}</h1>
<p class="lead">${esc(T.tools.lead)}</p>
<h2 id="guides">🧭 <a href="${P(L, '/kaise-karein/')}">${esc(KAISE_NAV[L.code])}</a></h2><div class="btns">${kaiseLinks(L.code).map(([h, e, n]) => `<a class="btn btn-ghost" href="${P(L, h)}">${e} ${esc(n)}</a>`).join('')}</div>
${TOOL_CATS.filter((c) => toolsIn(c).length).map((c) => `<h2 id="${c.id}">${c.emoji} ${esc(c.name[L.code])}</h2><div class="grid">${toolsIn(c).map(toolCard(L)).join('')}</div>`).join('\n')}
${CALCS.length ? `<h2 id="calculators">${esc(UT[L.code].calcH)}</h2><div class="btns">${CALCS.map((c) => `<a class="btn btn-ghost" href="${P(L, `/calculator/${c.slug}/`)}">${c.emoji} ${esc(c[L.code].h1.replace(/^\S+\s/, ''))}</a>`).join('')}</div>` : ''}
<h2 id="makers">${esc(UT[L.code].makerH)}</h2><div class="btns">${MAKERS.filter(([h]) => (h !== '/shaadi-card/' || SHAADI_LIVE) && (h !== '/naam-wali-image/' || NAAM_LIVE)).map(([h, e, n]) => `<a class="btn btn-ghost" href="${P(L, h)}">${e} ${esc(n[L.code])}</a>`).join('')}</div>
<h2 id="study">${esc(UT[L.code].studyH)}</h2><div class="btns">${STUDY.map(([h, e, n]) => `<a class="btn btn-ghost" href="${P(L, h)}">${e} ${esc(n[L.code])}</a>`).join('')}</div>
${T.tools.more}
</div>`,
      }),
    );
  }

  // Apps
  write(
    L,
    '/apps/',
    page(L, {
      path: '/apps/',
      title: T.apps.title,
      description: T.apps.desc,
      jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [T.nav.apps, '/apps/']])],
      body: `<div class="wrap article">
<p class="crumbs"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › ${esc(T.nav.apps)}</p>
<h1>${esc(T.apps.h1)}</h1>
<p class="lead">${esc(T.apps.lead)}</p>
<div class="grid">${apps.map(appCard(L)).join('')}</div>
<p class="btns"><a class="btn btn-primary" href="${P(L, '/apps/hisab-kitab/')}">▶️ ${esc(hisabVideo[L.code].h1)}</a></p>
<h2>${esc(T.apps.installH)}</h2>
<p>${T.apps.installP}</p>
${T.apps.more || ''}
</div>`,
    }),
  );

  // Hisab Kitab video page: watch, open the app, share the video file or the links
  {
    const H = hisabVideo[L.code];
    const path = '/apps/hisab-kitab/';
    const pageUrl = `${SITE}${P(L, path)}`;
    const videoLd = {
      '@context': 'https://schema.org',
      '@type': 'VideoObject',
      name: H.h1,
      description: H.desc,
      thumbnailUrl: `${SITE}${VIDEO.poster}`,
      contentUrl: `${SITE}${VIDEO.src}`,
      uploadDate: VIDEO.uploaded,
      duration: VIDEO.duration,
      inLanguage: 'hi',
    };
    write(
      L,
      path,
      page(L, {
        path,
        title: H.title,
        description: H.desc,
        scripts: ['/assets/video-share.js'],
        jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [T.nav.apps, '/apps/'], ['Hisab Kitab', path]]), videoLd, faqLd(H.faq)],
        body: `<div class="wrap narrow article">
<p class="crumbs"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › <a href="${P(L, '/apps/')}">${esc(T.nav.apps)}</a> › Hisab Kitab</p>
<h1>${esc(H.h1)}</h1>
<p class="lead">${esc(H.lead)}</p>
<figure class="app-video"><video controls playsinline preload="metadata" poster="${VIDEO.poster}" src="${VIDEO.src}" width="540" height="960"></video><figcaption>${esc(H.videoNote)}</figcaption></figure>
<p class="btns"><a class="btn btn-primary" href="${APP_URL}">${esc(H.open)}</a></p>
<div class="share-box video-share" data-src="${VIDEO.src}" data-filename="hisab-kitab.mp4" data-title="Hisab Kitab" data-text="${esc(H.shareText(pageUrl))}" data-preparing="${esc(H.preparing)}" data-ready="${esc(H.ready)}" data-copied="${esc(H.copied)}">
<h2>${esc(H.shareH)}</h2>
<p>${esc(H.shareP)}</p>
<div class="share-row"><button class="btn btn-primary vs-file" type="button">${esc(H.shareVideo)}</button><button class="btn btn-wa vs-wa" type="button">${esc(H.wa)}</button><button class="btn btn-ghost vs-copy" type="button">${esc(H.copy)}</button></div>
</div>
<h2>${esc(H.howH)}</h2>
<ol>${H.steps.map((x) => `<li>${esc(x)}</li>`).join('')}</ol>
<h2>${esc(H.whyH)}</h2>
${paragraphs(H.why)}
<h2>${esc(H.faqH)}</h2>
${faqBlock(H.faq)}
</div>`,
      }),
    );
  }

  // About (home-page layout, src/about.mjs) + Contact
  {
    const A = aboutPage(L, { T, P, esc, site: SITE, email: CONTACT, counts: { tools: tools.length, calc: CALCS.length, stories: stories.length, study: ESSAYS.length + SPEECHES.length, fest: festivals.length, games: games.length } });
    write(L, '/about/', page(L, { path: '/about/', title: `${T.about.title} | ${NAME}`, description: T.about.desc, jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [T.about.title, '/about/']]), A.jsonLd], body: A.body }));
  }
  {
    const E = editorialPage(L, { P, esc, T });
    write(L, '/editorial-policy/', page(L, { path: '/editorial-policy/', title: `${E.title} | ${NAME}`, description: E.desc, jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [E.title, '/editorial-policy/']])], body: E.body }));
  }
  [
    ['/contact/', T.contact, T.contact.html(CONTACT)],
  ].forEach(([path, X, html]) =>
    write(
      L,
      path,
      page(L, {
        path,
        title: `${X.title} | ${NAME}`,
        description: X.desc,
        jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [X.title, path]])],
        body: `<article class="wrap narrow article"><p class="crumbs"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › ${esc(X.title)}</p><h1>${esc(X.title)}</h1>${html}</article>`,
      }),
    ),
  );
});

// Real date of the last change to src/policies.mjs (not the build date: a date that moves every build is fake freshness). Update it when the text changes.
const POLICY_UPDATED = '2026-12-11';
// ---- Policy pages: Privacy, Terms, Disclaimer in every language, each with its own header/footer (src/policies.mjs)
const HI = ALL_LANGS[0];
LANGS.forEach((L) => {
  const X = POLICY[L.code], T = ui[L.code];
  [['/privacy-policy/', X.privacy], ['/terms/', X.terms], ['/disclaimer/', X.disclaimer]].forEach(([path, D]) =>
    write(L, path, page(L, {
      path, title: `${D.title} | ${NAME}`, description: D.desc,
      jsonLd: [breadcrumbLd(L, [[T.nav.home, '/'], [D.title, path]])],
      body: `<article class="wrap narrow article"><p class="crumbs"><a href="${P(L, '/')}">${esc(T.nav.home)}</a> › ${esc(D.title)}</p><h1>${esc(D.title)}</h1><p class="note">${esc(X.updated)}: ${POLICY_UPDATED}</p>${D.html({ email: CONTACT, tools: tools.length > 0, P: (h) => P(L, h) })}</article>`,
    })));
});

// ---- 404 (Hindi + English)
write(
  null,
  '/404.html',
  page(HI, {
    path: '/404.html',
    title: `पेज नहीं मिला · Page not found | ${NAME}`,
    description: 'यह पेज मौजूद नहीं है। This page does not exist.',
    langs: [HI],
    body: `<div class="wrap article"><h1>पेज नहीं मिला · Page not found</h1><p class="lead">यह पेज मौजूद नहीं है या हटा दिया गया है। This page does not exist or has been removed.</p><div class="btns"><a class="btn btn-primary" href="/">Home</a><a class="btn btn-ghost" href="/en/">English</a><a class="btn btn-ghost" href="/festivals/">Festivals</a></div></div>`,
  }),
);

// ---- Machine files
// Sitemap lastmod: honest dates, not "today" for every page (the daily Action rebuilds everything).
// Bump CONTENT_DATE when existing pages get real content changes.
const CONTENT_DATE = '2026-11-15';
const lastRelease = Object.values(releases).filter((d) => d <= todayIST()).sort().pop() || CONTENT_DATE;
// a festival date corrected later: the festival page and the lists showing that date get the fix day (if newer)
const dateFixFor = (path) => {
  const days = Object.entries(DATE_FIXED).filter(([slug, f]) => path === `/festivals/${slug}/` || ['/festivals/', '/festivals/2027/', '/calendar/2027/'].includes(path) || f.months.some((m) => path === `/calendar/${m}/`)).map(([, f]) => f.day);
  return days.sort().pop();
};
// one-off content fixes on pages whose date otherwise comes from elsewhere (releases, festival date fixes)
const CONTENT_FIX = { '/tools/resume-maker/': '2026-12-01', '/tools/voice-typing/': '2026-12-01', '/tools/rent-receipt/': '2026-12-01', '/tools/salary-slip/': '2026-12-01', '/tools/': '2026-12-31', '/calculator/': '2026-12-31', '/tools/text-to-speech/': '2026-12-31', '/tools/qr-scanner/': '2026-12-31', '/festivals/chhath-puja/': '2026-12-01', '/festivals/': '2026-12-01', '/games/': '2026-12-01', '/khel/chaupar/': '2026-12-01', '/khel/kanche/': '2026-12-01' }; // Chhath: stale 2026 dates removed; games: hub text for all 37 games, stale "coming soon" removed
// 1 Jan 2027: tools batch 2 (page numbers, watermark, barcode) + Sukanya, NPS, due-date calculators; hub lists changed
Object.assign(CONTENT_FIX, { '/tools/': '2027-01-01', '/calculator/': '2027-01-01', '/tools/pdf-page-number/': '2027-01-01', '/tools/watermark/': '2027-01-01', '/tools/barcode-maker/': '2027-01-01' });
// 1 Jan 2027: tools batch 3
Object.assign(CONTENT_FIX, { '/tools/roman-numerals/': '2027-01-01', '/tools/text-repeater/': '2027-01-01', '/tools/certificate-maker/': '2027-01-01', '/tools/visiting-card/': '2027-01-01', '/tools/photo-blur/': '2027-01-01', '/tools/pdf-to-text/': '2027-01-01' });
// 1 Jan 2027: kho-kho + football rules guides (khel hub lists changed)
Object.assign(CONTENT_FIX, { '/khel/': '2027-01-01', '/khel/kho-kho-rules/': '2027-01-01', '/khel/football-rules/': '2027-01-01' });
// 1 Jan 2027: /sehat/ health guides (new section)
Object.assign(CONTENT_FIX, { '/sehat/': '2027-01-01', '/sehat/diet-plan/': '2027-01-01', '/sehat/weight-loss-diet/': '2027-01-01', '/sehat/dincharya/': '2027-01-01', '/sehat/paani-kitna-piye/': '2027-01-01', '/sehat/ghar-par-exercise/': '2027-01-01', '/sehat/walking/': '2027-01-01', '/nuskhe/': '2027-01-01', '/nuskhe/garmi/': '2027-01-01', '/nuskhe/pet/': '2027-01-01', '/sehat/protein-wale-khane/': '2027-01-01', '/sehat/iron-wale-khane/': '2027-01-01', '/sehat/calcium-vitamin-d/': '2027-01-01', '/sehat/healthy-nashta/': '2027-01-01', '/calculator/protein-requirement/': '2027-01-01', '/sehat/weight-gain-diet/': '2027-01-01', '/sehat/achhi-neend/': '2027-01-01', '/sehat/immunity/': '2027-01-01', '/sehat/kamar-dard-exercise/': '2027-01-01' });
// 1 Jan 2027: batch 5 calculators
Object.assign(CONTENT_FIX, { '/calculator/school-admission-age/': '2027-01-01', '/calculator/cbse-passing-marks/': '2027-01-01', '/calculator/financial-year/': '2027-01-01', '/tools/moonrise/': '2027-01-01', '/tools/tracing-worksheet/': '2027-01-01', '/tools/tournament-fixture/': '2027-01-01', '/tools/cricket-scoreboard/': '2027-01-01' });
// 1 Jan 2027: 4 new birthday relation pages (love, chacha-chachi, mama-mami, bua-mausi); main birthday page lists them
Object.assign(CONTENT_FIX, { '/wishes/birthday/': '2027-01-01', '/wishes/birthday/love/': '2027-01-01', '/wishes/birthday/chacha-chachi/': '2027-01-01', '/wishes/birthday/mama-mami/': '2027-01-01', '/wishes/birthday/bua-mausi/': '2027-01-01' });
// 1 Jan 2027: 6 new stories (collection hubs list them)
Object.assign(CONTENT_FIX, { '/kahani/': '2027-01-01', '/kahani/panchatantra/': '2027-01-01', '/kahani/aesop/': '2027-01-01', '/kahani/akbar-birbal/': '2027-01-01', '/kahani/tenali-raman/': '2027-01-01', '/kahani/jataka/': '2027-01-01', '/kahani/lok-katha/': '2027-01-01', '/kahani/bandar-aur-khoonta/': '2027-01-01', '/kahani/chuhon-ki-sabha/': '2027-01-01', '/kahani/birbal-chor-ki-chhadi/': '2027-01-01', '/kahani/tenali-rasgulle-ki-jad/': '2027-01-01', '/kahani/sone-ke-pankh-wala-hans/': '2027-01-01', '/kahani/budhiya-aur-kaddu/': '2027-01-01' });
// 1 Jan 2027: /paisa/ money guides
Object.assign(CONTENT_FIX, { '/paisa/': '2027-01-01', '/paisa/cibil-score/': '2027-01-01', '/paisa/ppf-vs-fd/': '2027-01-01', '/paisa/fd-vs-rd/': '2027-01-01', '/paisa/emi-kaise-calculate-hota-hai/': '2027-01-01', '/paisa/fd-par-tds/': '2027-01-01' });
Object.assign(CONTENT_FIX, { '/jeevan-parichay/': '2027-01-01', '/jeevan-parichay/kabir-das/': '2027-01-01', '/jeevan-parichay/tulsidas/': '2027-01-01', '/jeevan-parichay/surdas/': '2027-01-01', '/jeevan-parichay/munshi-premchand/': '2027-01-01', '/jeevan-parichay/mahadevi-verma/': '2027-01-01' });
// 1 Jan 2027: 6 sarkari yojana guides; 5 more jeevan parichay pages
Object.assign(CONTENT_FIX, { '/sarkari-guide/': '2027-01-01', '/sarkari-guide/pm-awas-yojana/': '2027-01-01', '/sarkari-guide/atal-pension-yojana/': '2027-01-01', '/sarkari-guide/e-shram-card/': '2027-01-01', '/sarkari-guide/pmjjby-pmsby-bima/': '2027-01-01', '/sarkari-guide/pm-ujjwala-yojana/': '2027-01-01', '/sarkari-guide/apaar-id/': '2027-01-01', '/jeevan-parichay/jaishankar-prasad/': '2027-01-01', '/jeevan-parichay/suryakant-tripathi-nirala/': '2027-01-01', '/jeevan-parichay/sumitranandan-pant/': '2027-01-01', '/jeevan-parichay/maithili-sharan-gupt/': '2027-01-01', '/jeevan-parichay/harivansh-rai-bachchan/': '2027-01-01' });
// 2 Jan 2027: Ramzan world dates, Shab-e-Barat page, Hinglish Islamic pages
Object.assign(CONTENT_FIX, { '/festivals/shab-e-barat/': '2027-01-02', '/ramzan/': '2027-01-02', '/namaz-time/': '2027-01-02', '/dua/': '2027-01-02', '/namaz-time/waqt/': '2027-01-02', '/islamic-calendar/': '2027-01-02', '/festivals/eid-ul-fitr/': '2027-01-02', '/wishes/ramzan-ka-chand-mubarak/': '2027-01-02', '/wishes/alvida-jumma/': '2027-01-02', '/wishes/chand-raat-mubarak/': '2027-01-02', '/wishes/ramzan-mubarak/': '2027-01-02', '/wishes/eid-mubarak/': '2027-01-02', '/dua/shab-e-qadr-ki-dua/': '2027-01-02', '/dua/ramzan-ke-ashre-ki-dua/': '2027-01-02', '/dua/taraweeh-ki-dua/': '2027-01-02' });
// 1 Jan 2027: Pongal page: 4 days, recipe, Jallikattu, FAQs
Object.assign(CONTENT_FIX, { '/festivals/pongal/': '2027-01-01' });
// 1 Jan 2027: 10 essays, 4 speeches, 6 application letters (hubs list them)
Object.assign(CONTENT_FIX, { '/nibandh/': '2027-01-01', '/speech/': '2027-01-01', '/application/': '2027-01-01', '/nibandh/mera-priya-tyohar/': '2027-01-01', '/nibandh/rashtriya-dhwaj/': '2027-01-01', '/nibandh/rashtriya-pakshi-mor/': '2027-01-01', '/nibandh/pustakalaya/': '2027-01-01', '/nibandh/samachar-patra/': '2027-01-01', '/nibandh/vasant-ritu/': '2027-01-01', '/nibandh/garmi-ka-mausam/': '2027-01-01', '/nibandh/dr-bhimrao-ambedkar/': '2027-01-01', '/nibandh/rani-laxmibai/': '2027-01-01', '/nibandh/mera-priya-phal-aam/': '2027-01-01', '/speech/farewell-speech/': '2027-01-01', '/speech/swagat-bhashan/': '2027-01-01', '/speech/rashtriya-balika-diwas/': '2027-01-01', '/speech/rashtriya-vigyan-diwas/': '2027-01-01', '/application/character-certificate-application/': '2027-01-01', '/application/bank-statement-application/': '2027-01-01', '/application/name-correction-application/': '2027-01-01', '/application/principal-half-day-leave-application/': '2027-01-01', '/application/society-maintenance-complaint-application/': '2027-01-01', '/application/electricity-bill-complaint-application/': '2027-01-01' });
// whole sections changed on one day (audit 3 Dec: RTO FAQs, regional-wishes English section + FAQ, full-form letter FAQs)
// 30 Dec 2026: real change dates for the 29–30 Dec work (sitemap lastmod + Article dateModified)
Object.assign(CONTENT_FIX, {
  '/khel/': '2026-12-30', '/khel/cricket-rules/': '2026-12-30', '/khel/kabaddi-rules/': '2026-12-30',
  '/number-in-words/': '2026-12-29', '/calculator/percentage/': '2026-12-29', '/calendar/2027/': '2026-12-29',
  ...Object.fromEntries(['uk', 'uae', 'usa', 'vip', 'dob', 'ipl'].map((s) => [`/full-form/${s}/`, '2026-12-29'])),
  ...Object.fromEntries(['march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'].map((m) => [`/calendar/2027/${m}/`, '2026-12-29'])),
  ...Object.fromEntries(['ap', 'ar', 'as', 'br', 'cg', 'dd', 'dl', 'ga', 'gj', 'hp', 'hr', 'jh', 'jk', 'ka', 'kl', 'la', 'ld', 'mh', 'ml', 'mn', 'mp', 'mz', 'nl', 'od', 'pb', 'py', 'rj', 'sk', 'tg', 'tn', 'tr', 'uk', 'up', 'wb'].map((c) => [`/rto/${c}/`, '2026-12-29'])),
  '/privacy-policy/': '2026-12-11', '/terms/': '2026-12-11', '/disclaimer/': '2026-12-11',
});
const CONTENT_FIX_PREFIX = [[/^\/rto\//, '2026-12-03'], [/^\/wishes\/(marathi|gujarati|tamil|telugu|kannada|malayalam|punjabi|odia)\//, '2026-12-03'], [/^\/full-form\/letter\//, '2026-12-03']];
// 2 Jan 2027: pages that are new in one language only (the other languages of the same path did not change)
const URL_FIX = Object.fromEntries(['roza-ki-dua', 'khana-khane-ki-dua', 'sone-ki-dua', 'safar-ki-dua', 'padhai-ki-dua', 'walidain-ke-liye-dua', 'ayatul-kursi', 'qurani-duain'].map((s) => [`/hinglish/dua/${s}/`, '2027-01-02']));
// 2 Jan 2027: a festival page moves to next year's date the day after the festival: that is a real change of its main answer
const ROLL = new Map();
const rollDate = (slug) => {
  if (ROLL.has(slug)) return ROLL.get(slug);
  let out = '';
  try {
    const t = todayIST(), add = (d, n) => new Date(Date.parse(`${d}T00:00:00Z`) + n * 864e5).toISOString().slice(0, 10);
    const cur = nextFestivalDate(slug, 'hi', slug, t)?.ymd;
    if (cur) for (let k = 1; k <= 400; k++) { const y = nextFestivalDate(slug, 'hi', slug, add(t, -k))?.ymd; if (y && y !== cur) { out = add(y, 1); break; } }
  } catch { out = ''; }
  ROLL.set(slug, out); return out;
};
// 2 Jan 2027: list pages that now carry Shab-e-Barat 2027
Object.assign(CONTENT_FIX, { '/festivals/': '2027-01-02', '/festivals/2027/': '2027-01-02', '/calendar/2027/january/': '2027-01-02', '/kitne-din-baaki/': '2027-01-02' });
// 2 Jan 2027: form-helper (PAN preset, Mera preset, batch ZIP, photo+signature joiner), image-convert (EXIF/GPS check + remove), resume-maker (3 ATS templates, text PDF)
Object.assign(CONTENT_FIX, { '/tools/form-helper/': '2027-01-02', '/tools/image-convert/': '2027-01-02', '/tools/resume-maker/': '2027-01-02' });
const lastmodFor = (url) => {
  const path = url.replace(/^\/(en|hinglish|bn)(?=\/)/, '');
  const pre = (CONTENT_FIX_PREFIX.find(([r]) => r.test(path)) || [])[1];
  const fr = /^\/festivals\/([a-z0-9-]+)\/$/.exec(path); const roll = fr && !/^\d{4}$/.test(fr[1]) ? rollDate(fr[1]) : '';
  return [lastmodBase(url), dateFixFor(path), CONTENT_FIX[path], pre, URL_FIX[url], roll].filter(Boolean).sort().pop();
};
const lastmodBase = (url) => {
  const path = url.replace(/^\/(en|hinglish|bn)(?=\/)/, '');
  const m = path.match(/^\/(games|kahani|celebrate|tools|festivals)\/([^/]+)\/$/);
  const rel = m && releases[`${{ games: 'game', kahani: 'story', celebrate: 'celebrate', tools: 'tool', festivals: 'festival' }[m[1]]}:${m[2]}`];
  const lc = (url.match(/^\/(en|hinglish|bn)\//) || [0, 'hi'])[1];
  const fsu = m && m[1] === 'festivals' && FEST_SEO[m[2]] && ((FEST_SEO[m[2]].updatedLang || {})[lc] || FEST_SEO[m[2]].updated); // updatedLang: a language whose text did not change keeps its own date // festival pages with search extras (src/festival-seo.mjs)
  if (rel) return fsu && fsu > rel ? fsu : rel;
  if (fsu) return [CONTENT_DATE, fsu].sort().pop();
  const mk = path.match(/^\/khel\/([^/]+)\/$/);
  if (mk && releases[`game:${mk[1]}`]) return releases[`game:${mk[1]}`];
  const m2 = path.match(/^\/(speech|nibandh)\/([^/]+)\/$/);
  if (m2 && releases[`${m2[1]}:${m2[2]}`]) return releases[`${m2[1]}:${m2[2]}`];
  const pg = { '/paheliyan/': 'page:paheliyan', '/naam-wali-image/': 'page:naam-wali-image' }[path] || (path.startsWith('/naam-wali-image/') && 'page:naam-wali-image') || (path.startsWith('/holidays/') && 'page:holidays');
  if (pg && releases[pg]) return [CONTENT_DATE, releases[pg]].sort().pop();
  if (path === '/khel/') { const ds = allRules.map((r) => releases[`game:${r.slug}`]).filter((d) => d && d <= todayIST()).sort(); if (ds.length) return ds.pop(); }
  if (['/speech/', '/nibandh/'].includes(path)) { const ds = Object.entries(releases).filter(([k, d]) => k.startsWith(path === '/speech/' ? 'speech:' : 'nibandh:') && d <= todayIST()).map(([, d]) => d).sort(); if (ds.length) return ds.pop(); }
  if (['/', '/games/', '/kahani/'].includes(path)) return [CONTENT_DATE, lastRelease].sort().pop();
  // sections added later: the date they first went live (25–26 Nov 2026); daily pages change every day
  // pages that got hand-written content after Search Console's "crawled, not indexed" list (plan Q, 26 Nov 2026)
  { const ff = path.match(/^\/full-form\/([^/]+)\/$/); if (ff && FF_FAQ[ff[1]]) return (FF_PLUS[ff[1]]?.updated || '') > '2026-12-18' ? FF_PLUS[ff[1]].updated : '2026-12-18'; }
  { const ff = path.match(/^\/full-form\/([^/]+)\/$/); if (ff && FF_PLUS[ff[1]]) return FF_PLUS[ff[1]].updated || '2026-12-05'; if (ff && FF_HINDI[ff[1]]) return '2026-11-30'; if (ff && FF_MORE[ff[1]]) return ffMoreDate(ff[1]); } // 30 Nov: full form in Hindi on every term page
  // Republic Day essay: +250-word essay and a facts list (hi/en)
  if (path === '/nibandh/gantantra-diwas/' && ['hi', 'en'].includes(lc)) return '2026-12-31';
  // 26 January slogans: +3 en groups, +1 hi group of 2-line slogans (own text)
  if (path === '/26-january-slogan/' && ['hi', 'en'].includes(lc)) return '2026-12-31';
  // Ramzan hub: +roza rules, taraweeh, Shab-e-Qadr/Jumu'atul Wida 2027, fitra, first roza (hi/en/bn). Set to the release date.
  if (path === '/ramzan/') return '2026-12-31';
  if (['/time/india/', '/ramzan/', '/namaz-time/', '/sarkari-guide/passport-apply/', '/desi-naap/1-tola-in-gram/', '/desi-naap/1-chhatank-in-gram/', '/wishes/happy-guru-gobind-singh-jayanti/', '/wishes/exam/', '/wishes/farewell/', '/wishes/happy-holi/', '/wishes/eid-mubarak/', '/wishes/happy-womens-day/', '/board-exam/'].includes(path)) return '2026-12-18'; // G1–G7, P7, R1 (18 Dec)
  if (/^\/board-exam\/cbse-class-1[02]-date-sheet-2027\/$/.test(path)) return '2026-12-18'; // Search P2: stream tables, practicals, admit card, exam day, FAQ (src/board-exam-extra.mjs)
  if (/^\/calendar\/2027\/(january|february)\/$/.test(path)) return '2026-12-18'; // Search P5 holiday guide (src/calendar-guide.mjs)
  if (/^\/calendar\/\d{4}\/[a-z]+\/$/.test(path)) return '2026-11-26';
  if (/^\/naam\/(boy|girl)\/[a-z]\/$/.test(path)) return '2026-11-28'; // more names + per-letter block (src/naam-more.mjs)
  if (['/speech/', '/wish-card/', '/nuskhe/'].includes(path) || /^\/naam\/(boy|girl)\//.test(path)) return '2026-11-26';
  { const kd = path.match(/^\/kids\/([^/]+)\/$/); if (kd && KIDS_EXTRA[kd[1]]) return '2026-11-26'; }
  if (/^\/rto\/(up|mp|rj|mh|kl|hr|br|tn|cg|tg|gj|ka)\/$/.test(path) || path === '/sarkari-guide/rte-admission/' || path === '/speech/republic-day/' || path === '/board-exam/study-timetable/') return '2026-12-15'; // AdSense A5 state guides, A7 RTE guide
  { const rc = path.match(/^\/rto\/([a-z]{2}-\d+)\/$/); if (rc && RTO_OFFICE[rc[1].toUpperCase()]) return RTO_OFFICE[rc[1].toUpperCase()].checked === 'Dec 2026' ? '2026-12-25' : '2027-01-01'; } // checked office details block (src/rto-office-info.mjs)
  if (/^\/rto\/(up|rj|mp|br|uk|jh|cg|dl|hr|hp)-[^/]+\/$/.test(path)) return '2026-12-14'; // Hindi titles/answers in Devanagari (यूपी 16 कहां का है), src/rto-hi-names.mjs
  if (['/valentines-day/', '/valentine-gift-ideas/', '/valentine-week/'].includes(path) || /^\/wishes\/(rose-day|propose-day|chocolate-day|teddy-day|promise-day|hug-day|happy-valentines-day)\/$/.test(path)) return '2026-12-25'; // 25 Dec: two Valentine info pages + the pages that now link to them
  if (/^\/wishes\/(shab-e-meraj|happy-guru-gobind-singh-jayanti|happy-vasant-panchami|happy-maha-shivratri|ramzan-mubarak|rose-day|propose-day|chocolate-day|teddy-day|promise-day|hug-day|happy-valentines-day|birthday\/(boss|saas-sasur|baby))\/$/.test(path) || path === '/valentine-week/' || path === '/islamic-calendar/') return '2026-12-14'; // 15 new pages (my-plans/traffic/PLAN-15-PAGES-2026-12-14.md) + pages that now link to them
  if (path === '/wishes/happy-republic-day/' || path === '/wishes/happy-pongal/') return '2026-12-13'; // new pages, 60+ / 50+ wishes
  // 31 Dec 2026: new Census 2027 guide (+ the guides hub that lists it)
  if (path === '/sarkari-guide/census-2027-self-enumeration/' || path === '/sarkari-guide/') return '2026-12-31';
  // 31 Dec 2026: anniversary hub: +10 two-line wishes (own text), shorter titles
  if (path === '/wishes/anniversary/') return '2026-12-31';
  // 31 Dec 2026: birthday top-6 (hub + bhai, behen, dost, pati, patni): new heart-touching and 2-line groups (own text), shorter titles
  if (/^\/wishes\/birthday\/((bhai|behen|dost|pati|patni)\/)?$/.test(path)) return '2026-12-31';
  // 16 Dec 2026 (W6/W1): New Year 120+ and its relation pages; birthday relation pages filled for top-3 push
  if (path === "/wishes/rajab-mubarak/" || path === "/wishes/lohri/" || path === "/wishes/makar-sankranti/" || path === "/wishes/jumma-mubarak/" || /^\/wishes\/happy-new-year\/((patni|pati|dost|boss)\/)?$/.test(path) || /^\/wishes\/(birthday|anniversary)\/((bhai|behen|papa|maa|pati|patni|dost|beta-beti)\/)?$/.test(path)) return '2026-12-16';
  if (/^\/wishes\/(good-night|good-morning)\/(love\/)?$/.test(path) || path === '/wishes/') return '2026-12-25'; // love wishes pages (new) + links to them
  if (path === '/wishes/merry-christmas/') return '2026-12-15'; // 120+ wishes (15 Dec: 10 more groups)
  if (path === '/wishes/happy-new-year/') return '2026-12-04'; // new page, 100+ wishes
  if (path.startsWith('/wishes/anniversary/')) return '2026-12-13'; // 13 Dec: links to the 8 relation pages (new); 4 Dec: romantic wishes
  if (/^\/kids\/matra\/[^/]+\/$/.test(path)) return '2026-12-01'; // 10 sentences + keyword titles
  if (/^\/kids\/(barakhadi|matra|pahade)\/[^/]+\/$/.test(path)) return '2026-11-27';
  if (/^\/namaz-time\//.test(path)) return todayIST(); // tables move with the date
  if (/^\/kitne-din-baaki\//.test(path)) return todayIST(); // day counts change daily
  { const ks = path.match(/^\/kahani\/([^/]+)\/$/); if (ks && STORY_MORE_SLUGS.includes(ks[1])) return '2026-11-27'; }
  if (['/aaj/', '/purnima/', '/amavasya/', '/ekadashi/'].includes(path)) return todayIST();
  if (path.startsWith('/currency/')) return todayIST(); // rates change daily
  { const cu = path.match(/^\/calculator\/([^/]+)\/$/); const cc = cu && allCalculators.find((c) => c.slug === cu[1]); if (cc && cc.updated) return cc.updated; }
  const sec = { '/mausam/': '2026-12-06', '/ghoomne-ki-jagah/': '2026-11-25', '/nuskhe/': '2026-11-25', '/surya-namaskar/': '2026-11-25', '/creator-guide/': '2026-11-25', '/calculator/youtube-earning/': '2026-11-25', '/sarkari-guide/': '2026-11-26', '/pranayam/': '2026-11-26', '/tools/photo-frame/': '2026-11-25' };
  for (const [pre, d] of Object.entries(sec)) if (path.startsWith(pre)) return d;
  if (/^\/wishes\/(marathi|gujarati|tamil|telugu|kannada|malayalam|punjabi|odia)\//.test(path)) return '2026-12-06'; // 6 Dec: English-first titles
  return CONTENT_DATE;
};
const gameUrls = games.map((g) => `/games/${g.slug}/`);
// Site search index per language (home search box): every page title + extras that are not built by write()
LANGS.forEach((L) => {
  const extra = [...tools.map((t) => [(t[L.code] || t.en)[0], `/tools/${t.slug}/`]), ...games.map((g) => [g.name || g.nameEn, `/games/${g.slug}/`])];
  const seen = new Set(), rows = [...extra, ...(SEARCH[L.code] || [])].filter(([, u]) => !seen.has(u) && seen.add(u));
  writeFileSync(join(OUT, 'assets', `search-${L.code}.json`), JSON.stringify(rows));
});
const allUrls = [...urls, ...gameUrls, ...CELEBRATE.map((c) => `/celebrate/${c.slug}/`), ...tools.flatMap((tl) => [`/tools/${tl.slug}/`, ...(tl.pages || []).filter((pg) => { const f = `src/static/tools/${tl.slug}/${pg}/index.html`; return !(existsSync(f) && readFileSync(f, 'utf8').includes('content="noindex')); }).map((pg) => `/tools/${tl.slug}/${pg}/`)])];
// Sitemap index (sitemap.xml) + one sitemap per section, so Search Console shows indexing per section (plan Q, 26 Nov)
{
  const GROUPS = [['mausam', ['mausam']], ['travel', ['ghoomne-ki-jagah']], ['kids', ['kids']], ['stories', ['kahani']], ['study', ['board-exam', 'nibandh', 'speech', 'jeevan-parichay', 'paheliyan', 'full-form', 'naam', 'naam-se-rashi', 'vilom-shabd', 'paryayvachi-shabd', 'muhavare', 'lokoktiyan', 'anekarthi-shabd', 'anek-shabdon-ke-liye-ek-shabd', 'application', 'manch-sanchalan', '26-january-quiz', '26-january-slogan']], ['festivals', ['festivals', 'wishes', 'wish-card', 'calendar', 'bangla-tarikh', 'celebrate', 'naam-wali-image', 'islamic-calendar', 'shaadi-card', 'aaj', 'purnima', 'amavasya', 'ekadashi', 'ramzan', 'namaz-time', 'kitne-din-baaki']], ['games', ['games', 'khel', 'apps']], ['guides', ['dua', 'rashtragan', 'tiranga-niyam', 'navratri', 'sarkari-guide', 'creator-guide', 'pranayam', 'surya-namaskar', 'nuskhe', 'sehat', 'paisa']], ['rto', ['rto']], ['world', ['time', 'currency', 'sunrise-sunset']], ['tools', ['tools', 'calculator', 'income-tax', 'loan-emi', 'sip', 'number-in-words', 'desi-naap', 'ghar-banane-ka-kharcha', 'solar-calculator', 'inverter-calculator']]];
  const groupOf = (u) => { const seg = u.replace(/^\/(en|hinglish|bn)(?=\/)/, '').split('/')[1] || ''; const g = GROUPS.find(([, segs]) => segs.includes(seg)); return g ? g[0] : 'pages'; };
  const by = {};
  allUrls.forEach((u) => (by[groupOf(u)] ||= []).push(u));
  const names = Object.keys(by).sort();
  names.forEach((n) => writeFileSync(join(OUT, `sitemap-${n}.xml`), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${by[n].map((u) => `  <url><loc>${SITE}${u}</loc><lastmod>${lastmodFor(u)}</lastmod></url>`).join('\n')}\n</urlset>\n`));
  writeFileSync(join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${names.map((n) => `  <sitemap><loc>${SITE}/sitemap-${n}.xml</loc><lastmod>${by[n].map(lastmodFor).sort().pop()}</lastmod></sitemap>`).join('\n')}\n</sitemapindex>\n`);
}
// robots.txt: everyone allowed; the AI search / assistant crawlers are named so it is clear they are welcome (user, 24 Nov 2026: "ai se v search karne par aana chahiye")
writeFileSync(join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n\n${['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'Bingbot', 'meta-externalagent', 'DuckAssistBot', 'MistralAI-User', 'Amazonbot', 'CCBot', 'cohere-ai', 'YouBot', 'GoogleOther'].map((b) => `User-agent: ${b}\nAllow: /\n`).join('\n')}\nSitemap: ${SITE}/sitemap.xml\n`);
// llms.txt: a plain map of the site for AI assistants (only live pages; rebuilt daily with the releases)
{
  const en = (p) => `${SITE}/en${p}`;
  const line = (title, url, note) => `- [${title}](${url})${note ? `: ${note}` : ''}`;
  const sec = (h, rows) => (rows.length ? `\n## ${h}\n\n${rows.join('\n')}\n` : '');
  const txt = `# NextGrade

> Free Indian festival wishes, festival dates, children's stories, kids learning (counting 1-100, tables, Hindi/Bengali/Urdu alphabets) with audio, desi games and small tools, in Hindi, English, Hinglish and Bengali. No sign-up, works on any phone. Every page exists in 4 languages: Hindi at ${SITE}/, English at ${SITE}/en/, Hinglish at ${SITE}/hinglish/, Bengali at ${SITE}/bn/.

All text is written by NextGrade or is public domain (old folk tales retold in our own words).
${sec('Festival dates and guides', [line(`Indian festival dates ${LIST_YEAR}`, en(`/festivals/${LIST_YEAR}/`), `every major festival with date and weekday`), ...festivals.map((f) => line(`${f.nameEn}: date, meaning, how it is celebrated, wishes`, en(`/festivals/${f.slug}/`)))])}${sec('Wishes and greeting cards', [line('Festival wish card maker', en('/wish-card/'), 'make a card with your name and share on WhatsApp'), line('Wishes for every day', en('/wishes/')), ...BDAY_RELS.map((r) => line(`Birthday wishes for ${r.name.en.toLowerCase()} in Hindi and English`, en(`/wishes/birthday/${r.slug}/`), '50+ wishes, status lines, shayari and tips')), ...ANNIV_RELS.map((r) => line(`Anniversary wishes for ${r.name.en.toLowerCase()} in Hindi and English`, en(`/wishes/anniversary/${r.slug}/`), '50+ wishes, status lines, shayari and tips')), ...(NAAM_LIVE ? [line('Name on image (naam wali image)', en('/naam-wali-image/'), 'write your name on a festival image')] : []), line('Islamic (Hijri) calendar', en('/islamic-calendar/'), "today's Islamic date and Ramadan / Eid dates")])}${sec("Children's stories (kahani)", [line('All stories', en('/kahani/')), ...stories.map((st) => line(st.en.title, en(`/kahani/${st.slug}/`)))])}${sec('School speeches', SPEECHES.length ? [line('All speeches', en('/speech/')), ...SPEECHES.map((sp) => line(sp.en.h1.replace(/^\S+\s/, ''), en(`/speech/${sp.slug}/`)))] : [])}${sec('Essays for students (10 lines, short and long)', ESSAYS.length ? [line('All essays', en('/nibandh/')), ...ESSAYS.map((e) => line(e.en.h1.replace(/^\S+\s/, ''), en(`/nibandh/${e.slug}/`)))] : [])}${sec('Kids learning with pictures and audio (Hindi, English, Bengali, Urdu)', [line('All kids topics', en('/kids/'), 'flashcards with a recorded voice; every page in Hindi, English, Hinglish and Bengali'), ...KIDS_SETS.map((ks) => line(KIDS_SEO[ks.slug] ? KIDS_SEO[ks.slug].en[0] : ks.name.en, en(`/kids/${ks.slug}/`), KIDS_SEO[ks.slug] ? KIDS_SEO[ks.slug].en[1] : '')), ...(KIDS_SETS.find((ks) => ks.slug === 'pahade') ? KIDS_SETS.find((ks) => ks.slug === 'pahade').children.map((c) => line(`Table of ${c.slug} (${c.slug} ka pahada)`, en(`/kids/pahade/${c.slug}/`))) : [])])}${sec('Wedding', SHAADI_LIVE ? [line('Shaadi card maker (wedding invitation card)', en('/shaadi-card/'), 'free Shubh Vivah invitation card, made on the phone, download or share on WhatsApp')] : [])}${sec('Riddles', PAHELI_LIVE ? [line('Riddles with answers (paheliyan)', en('/paheliyan/'), 'Hindi, English and Bengali riddles')] : [])}${sec('Free online calculators (run in the browser)', CALCS.length ? [line('All calculators', en('/calculator/')), ...CALCS.map((c) => line(c.en.h1.replace(/^\S+\s/, ''), en(`/calculator/${c.slug}/`), c.en.lead))] : [])}${sec('Free online games (desi and puzzle, play in the browser)', [line('All games', en('/games/')), ...games.map((g) => line(g.nameEn, `${SITE}/games/${g.slug}/?lang=en`))])}${sec('Rules of Indian desi games (how to play in real life)', KHEL.length ? [line('All rules', en('/khel/')), ...KHEL.map((r) => line(r.en.h1.replace(/^\S+\s/, ''), en(`/khel/${r.slug}/`)))] : [])}${sec('Tools', tools.map((tl) => line(tl.en[0], `${SITE}/tools/${tl.slug}/`, tl.en[1])))}${sec('Weather', [line('Weather today for 600+ Indian cities (Hindi, English, Hinglish, Bengali)', en('/mausam/'), 'current temperature, rain and umbrella tip, tomorrow, 10-day forecast, plus month-by-month climate averages for each city')])}${sec('Travel', [line('Places to visit in India by month and season', en('/ghoomne-ki-jagah/'), '70+ places picked by each month’s average temperature and rain; one page per month, plus winter, snow, summer and monsoon lists')])}
## About

- [About NextGrade](${en('/about/')})
- [Contact](${en('/contact/')})
- [Sitemap](${SITE}/sitemap.xml)
`;
  writeFileSync(join(OUT, 'llms.txt'), txt.replace('\n## About', `${llmsSections()}\n## About`).replace('# NextGrade\n', `# NextGrade\n\nFact sheet for quoting: ${SITE}/llms-full.txt\n`));
  const festList = Object.entries(DATES).flatMap(([slug, l]) => { const f = allFestivals.find((z) => z.slug === slug); return f ? l.filter((x) => x.d >= todayIST()).map((x) => [f.nameEn, x.d, slug]) : []; }).sort((a, b) => a[1].localeCompare(b[1]));
  writeFileSync(join(OUT, 'llms-full.txt'), llmsFull({ fx: FX, festivals: festList }));
}
// IndexNow key file (proves we own the site; scripts/indexnow.mjs pings Bing with new pages)
{ const { INDEXNOW_KEY } = await import('./scripts/indexnow.mjs'); writeFileSync(join(OUT, `${INDEXNOW_KEY}.txt`), INDEXNOW_KEY); }
writeFileSync(join(OUT, 'ads.txt'), `google.com, ${ADSENSE.replace('ca-', '')}, DIRECT, f08c47fec0942fa0\n`);
writeFileSync(join(OUT, 'CNAME'), 'nextgrade.in\n');
writeFileSync(join(OUT, '.nojekyll'), '');

cpSync('src/assets', join(OUT, 'assets'), { recursive: true });
writeFileSync(join(OUT, 'assets', 'numwords.js'), nwScript());
console.log('fest strip days', buildFestStrip(OUT));
cpSync('src/static', OUT, { recursive: true });
// games that are not released yet: remove their copied folders
heldGames.forEach((slug) => rmSync(join(OUT, 'games', slug), { recursive: true, force: true }));
heldCelebrate.forEach((slug) => rmSync(join(OUT, 'celebrate', slug), { recursive: true, force: true }));
heldTools.forEach((slug) => rmSync(join(OUT, 'tools', slug), { recursive: true, force: true }));
if (!tools.length) rmSync(join(OUT, 'tools'), { recursive: true, force: true });
// Static tool pages: add WebApplication + Breadcrumb schema and a "more free tools" block (same category first)
tools.forEach((t) => {
  const cat = TOOL_CATS.find((c) => toolsIn(c).some((x) => x.slug === t.slug)) || TOOL_CATS[TOOL_CATS.length - 1];
  const rel = [...toolsIn(cat).filter((x) => x.slug !== t.slug), ...tools.filter((x) => !toolsIn(cat).includes(x))].slice(0, 8);
  const block = LANGS.map((L) => `<nav class="ng-more-tools" data-ngc="${L.code}"${L.code === 'hi' ? '' : ' hidden'} aria-label="${esc(UT[L.code].relH.replace(/^\S+\s/, ''))}" style="max-width:1000px;margin:28px auto 18px;padding:14px 16px;border-top:1px solid rgba(128,128,128,.25);font:15px/1.5 Inter,system-ui,sans-serif"><h2 style="font-size:1.05rem;margin:0 0 10px">${esc(UT[L.code].relH)}</h2>${kaiseLinks(L.code).filter((_, i) => KAISE_LIST[i].tools.includes(`/tools/${t.slug}/`)).map(([h, e, n]) => `<p style="margin:0 0 10px"><a href="${P(L, h)}" style="font-weight:700;color:#e8590c">📖 ${esc(n)} →</a></p>`).join('')}<div style="display:flex;flex-wrap:wrap;gap:8px">${rel.map((x) => `<a href="/tools/${x.slug}/?lang=${L.game}" style="padding:7px 12px;border-radius:999px;border:1px solid rgba(128,128,128,.35);text-decoration:none;color:inherit">${x.emoji} ${esc((x[L.code] || x.en)[0].split(' — ')[0])}</a>`).join('')}<a href="${P(L, '/tools/')}" style="padding:7px 12px;border-radius:999px;background:#e8590c;color:#fff;text-decoration:none">${esc(UT[L.code].allTools)} →</a></div></nav>`).join('');
  const ld = `<script type="application/ld+json">${JSON.stringify([{ '@context': 'https://schema.org', '@type': 'WebApplication', name: t.en[0], url: `${SITE}/tools/${t.slug}/`, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any', isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' }, publisher: { '@type': 'Organization', name: NAME, url: `${SITE}/` } }, { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [['NextGrade', `${SITE}/`], ['Tools', `${SITE}/tools/`], [t.en[0], `${SITE}/tools/${t.slug}/`]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) }])}</script>`;
  const walk = (dir) => readdirSync(dir, { withFileTypes: true }).forEach((d) => {
    const f = join(dir, d.name);
    if (d.isDirectory()) { if (d.name !== 'icons') walk(f); return; }
    if (d.name !== 'index.html') return;
    let html = readFileSync(f, 'utf8');
    if (html.includes('ng-more-tools')) return;
    if (!html.includes('"WebApplication"') && dir === join(OUT, 'tools', t.slug)) html = html.replace('</head>', `${ld}\n</head>`);
    html = html.replace(/<\/body>(?![\s\S]*<\/body>)/, `${block}\n</body>`);
    writeFileSync(f, html);
  });
  if (existsSync(join(OUT, 'tools', t.slug))) walk(join(OUT, 'tools', t.slug));
});

// Static game pages: the same "more games" block on every game (9 Dec 2026, user: "games ka sara pages dekho" — some
// games had only a small "Play more games" link). Same tag first, then the rest; skipped if a game already has it.
{
  const GH = { hi: '🎮 और गेम खेलें', en: '🎮 More games', hinglish: '🎮 Aur games khelein', bn: '🎮 আরও গেম' };
  const GA = { hi: 'सारे गेम', en: 'All games', hinglish: 'Saare games', bn: 'সব গেম' };
  games.forEach((g) => {
    const f = join(OUT, 'games', g.slug, 'index.html');
    if (!existsSync(f)) return;
    let html = readFileSync(f, 'utf8');
    if (html.includes('ng-more-games')) return;
    const rel = [...games.filter((x) => x !== g && x.tag === g.tag), ...games.filter((x) => x !== g && x.tag !== g.tag)].slice(0, 10);
    const nav = LANGS.map((L) => `<nav class="ng-more-games" data-ngc="${L.code}"${L.code === 'hi' ? '' : ' hidden'} aria-label="${esc(GH[L.code].replace(/^\S+\s/, ''))}" style="max-width:1000px;margin:28px auto 18px;padding:14px 16px;border-top:1px solid rgba(128,128,128,.25);font:15px/1.5 Inter,system-ui,sans-serif"><h2 style="font-size:1.05rem;margin:0 0 10px">${esc(GH[L.code])}</h2><div style="display:flex;flex-wrap:wrap;gap:8px">${rel.map((x) => `<a href="/games/${x.slug}/?lang=${L.game}" style="padding:7px 12px;border-radius:999px;border:1px solid rgba(128,128,128,.35);text-decoration:none;color:inherit">${x.emoji} ${esc(lgame(x, L).name)}</a>`).join('')}<a href="${P(L, '/games/')}" style="padding:7px 12px;border-radius:999px;background:#e8590c;color:#fff;text-decoration:none">${esc(GA[L.code])} →</a></div></nav>`).join('');
    writeFileSync(f, html.replace(/<\/body>(?![\s\S]*<\/body>)/, `${nav}\n</body>`));
  });
}

// Same site header + footer on the app-style pages (tools, games, celebrate) — user 25 Nov: "sab me same header".
// The exact header/footer markup of the site pages (one copy per language; JS shows the page's language), with the
// site's header/footer CSS copied and scoped under .ngc so each app keeps its own design. The language menu switches ?lang=.
{
  const scope = (css) => {
    const KEEP = /(site-head|\.logo|\.nav\b|nav-group|head-right|lang-menu|menu-btn|site-foot|foot-|\.wrap\b|menu-open|theme-btn|mega|\.mm\b|mm-|srch-btn|site-search|ss-)/;
    const out = [];
    const rule = (sel, body) => {
      if (sel.trim() === ':root') return `.ngc{${body}}`;
      const th = sel.trim().match(/^(:root(?:\[data-theme="(?:light|dark)"\]|:not\(\[data-theme="(?:light|dark)"\]\)))(.*)$/);
      if (th) return th[2].trim() ? (KEEP.test(th[2]) ? `${th[1]} .ngc ${th[2].trim()}{${body}}` : '') : `${th[1]} .ngc{${body}}`;
      if (!KEEP.test(sel)) return '';
      return `${sel.split(',').map((x) => { x = x.trim(); return x.startsWith('body.menu-open') ? x.replace('body.menu-open', '.ngc.menu-open') : `.ngc ${x}`; }).join(',')}{${body}}`;
    };
    let i = 0;
    while (i < css.length) {
      const o = css.indexOf('{', i); if (o < 0) break;
      const head = css.slice(i, o).replace(/\/\*[\s\S]*?\*\//g, '').trim();
      if (head.startsWith('@keyframes')) { // copy animations whole (the header's apps ring spins on app pages too)
        let depth = 1, j = o + 1; while (depth && j < css.length) { if (css[j] === '{') depth++; else if (css[j] === '}') depth--; j++; }
        if (/app-/.test(head)) out.push(css.slice(css.lastIndexOf('@keyframes', o), j)); i = j; continue;
      }
      if (head.startsWith('@media')) {
        let depth = 1, j = o + 1; while (depth && j < css.length) { if (css[j] === '{') depth++; else if (css[j] === '}') depth--; j++; }
        const inner = css.slice(o + 1, j - 1); let k = 0, parts = [];
        while (k < inner.length) { const a = inner.indexOf('{', k); if (a < 0) break; const b = inner.indexOf('}', a); const r = rule(inner.slice(k, a).replace(/\/\*[\s\S]*?\*\//g, ''), inner.slice(a + 1, b)); if (r) parts.push(r); k = b + 1; }
        if (parts.length) out.push(`${head}{${parts.join('')}}`);
        i = j;
      } else { const c = css.indexOf('}', o); const r = rule(head, css.slice(o + 1, c)); if (r) out.push(r); i = c + 1; }
    }
    return out.join('\n');
  };
  const scoped = scope(readFileSync('src/assets/style.css', 'utf8'));
  const css = `<script>(function(){try{var t=localStorage.getItem('ng-theme');if(t==='dark'||t==='light')document.documentElement.setAttribute('data-theme',t)}catch(e){}})();</script><style id="ngc-css">.ngc{font-family:"Inter","Noto Sans Devanagari","Noto Sans Bengali",system-ui,-apple-system,"Segoe UI",sans-serif;font-size:17px;line-height:1.7;color:var(--text);-webkit-text-size-adjust:100%}.ngc *{box-sizing:border-box}.ngc a{color:var(--brand)}.ngc[hidden]{display:none!important}.ngc-top{position:sticky;top:0;z-index:1000}.ngc{width:100%;align-self:stretch;flex:0 0 auto;text-align:left}.ngc .site-head,.ngc .site-foot{display:block;margin:0;justify-content:initial;align-items:initial}.ngc .site-head{position:relative;background:var(--bg);padding:0}.ngc details{background:none;border:0;padding:0;margin:0;border-radius:0;box-shadow:none}.ngc summary{background:none;border:0;margin:0}.ngc ul,.ngc li{margin:0}.ngc h4{font-family:inherit;line-height:1.3}.ngc nav{background:none;border:0;padding:0}.ngc .site-foot{text-align:left}.ngc .theme-btn{display:none}\n${scoped}</style>`;
  const parts = Object.fromEntries(LANGS.map((L) => {
    const html = page(L, { path: '/__app__/', title: '', description: '', body: '' });
    return [L.code, { head: html.match(/<header class="site-head">[\s\S]*?<\/header>/)[0], foot: html.match(/<footer class="site-foot">[\s\S]*?<\/footer>/)[0] }];
  }));
  const top = LANGS.map((L) => `<div class="ngc ngc-top" data-ngc="${L.code}"${L.code === 'hi' ? '' : ' hidden'}>${parts[L.code].head}</div>`).join('');
  // Tools: header spinner (user 11 Dec: same on every tool). A tool wraps its work functions with ngW(), which hands their
  // promise to window.ngBusy(promise): .ng-busy shows until all of them settle, only after 150 ms (no flicker).
  const busyJs = `<script>(function(){var n=0,t=0;function show(o){document.querySelectorAll('.ng-busy').forEach(function(b){b.hidden=!o;});}
window.ngBusy=function(p){if(!p||typeof p.then!=='function')return p;n++;if(!t)t=setTimeout(function(){t=0;if(n)show(true);},150);var done=function(){n--;if(!n){if(t){clearTimeout(t);t=0;}show(false);}};p.then(done,done);return p;};})();</script>`;
  const BUSY = { hi: 'काम चल रहा है…', en: 'Working…', hinglish: 'Kaam chal raha hai…', bn: 'কাজ চলছে…' };
  const toolTop = LANGS.map((L) => `<div class="ngc ngc-top" data-ngc="${L.code}"${L.code === 'hi' ? '' : ' hidden'}>${parts[L.code].head.replace('<div class="head-right">', `<div class="head-right"><span class="ng-busy" role="status" aria-label="${BUSY[L.code]}" title="${BUSY[L.code]}" hidden></span>`)}</div>`).join('');
  const bottom = LANGS.map((L) => `<div class="ngc ngc-bottom" data-ngc="${L.code}"${L.code === 'hi' ? '' : ' hidden'}>${parts[L.code].foot}</div>`).join('');
  const GAME = Object.fromEntries(LANGS.map((L) => [L.code, L.game]));
  const js = `<script>(function(){var G=${JSON.stringify(GAME)};function cur(){var q=new URLSearchParams(location.search).get('lang'),h=(document.documentElement.lang||'hi').toLowerCase();if(h==='hi-latn'||q==='hinglish')return 'hinglish';if(h.indexOf('bn')===0)return 'bn';if(h.indexOf('en')===0)return 'en';if(h.indexOf('hi')===0)return 'hi';return G[q]?q:'hi';}
function apply(){var L=cur();document.querySelectorAll('[data-ngc]').forEach(function(d){d.hidden=d.getAttribute('data-ngc')!==L;});}
apply();document.addEventListener('DOMContentLoaded',apply);document.querySelectorAll('.ngc .theme-btn').forEach(function(b){b.addEventListener('click',function(){var r=document.documentElement,t=r.getAttribute('data-theme'),d=t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches,n=d?'light':'dark';r.setAttribute('data-theme',n);try{localStorage.setItem('ng-theme',n)}catch(e){}});});new MutationObserver(apply).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});var sec=location.pathname.split('/')[1];document.querySelectorAll('.ngc .nav-group').forEach(function(g){if(g.querySelector('a[href$="/'+sec+'/"]'))g.querySelector('summary').setAttribute('aria-current','page');});
document.querySelectorAll('.ngc .lang-menu a[hreflang]').forEach(function(a){var code={hi:'hi',en:'en','hi-Latn':'hinglish',bn:'bn'}[a.getAttribute('hreflang')];if(!code)return;a.addEventListener('click',function(e){e.preventDefault();var u=new URL(location.href);u.searchParams.set('lang',G[code]||code);location.href=u.toString();});});
document.querySelectorAll('.ngc .menu-btn').forEach(function(b){var box=b.closest('.ngc');b.addEventListener('click',function(e){e.stopPropagation();var o=!box.classList.contains('menu-open');box.classList.toggle('menu-open',o);b.setAttribute('aria-expanded',String(o));b.textContent=o?'✕':'☰';});});
document.addEventListener('click',function(e){document.querySelectorAll('.ngc details[open]').forEach(function(d){if(!d.contains(e.target))d.removeAttribute('open');});document.querySelectorAll('.ngc.menu-open').forEach(function(box){if(!e.target.closest('.nav')){box.classList.remove('menu-open');var b=box.querySelector('.menu-btn');if(b){b.textContent='☰';b.setAttribute('aria-expanded','false');}}});});})();</script>`;
  // tools: the site header already has the logo + language menu, so hide each tool's own small "NextGrade / Free tools" bar
  // (user 29 Nov: double header). Only the brand+language bar is hidden; tool headers with other content stay.
  // ...and look like the rest of the site (user 1 Dec: every tool had its own background colour, heading font and a
  // second small footer): the site's cream background, Inter headings, one footer (the site's). The header's dark-mode
  // button is hidden here because tool pages follow the phone's dark mode on their own.
  const toolCss = '<style id="ngc-tool">header:not(.site-head):has(> a.brand):has(> select.langsel){display:none!important}'
    + 'footer:not(.site-foot){display:none!important}'
    + 'header:not(.site-head)>a.brand,header:not(.site-head) select.langsel{display:none!important}'
    + ':where(h1,h2,h3):not(.ngc *){font-family:"Inter","Noto Sans Devanagari","Noto Sans Bengali",system-ui,sans-serif!important;letter-spacing:-.01em}'
    + ':where(h1):not(.ngc *){font-weight:800}'
    // processing spinner in the site header (user 11 Dec): a tool shows it with document.querySelectorAll('.ng-busy') while it works
    + '.ng-busy{width:22px;height:22px;border:3px solid #eadfce;border-top-color:#e8590c;border-radius:50%;animation:ngbusy .8s linear infinite;flex:none;align-self:center;margin-right:4px}'
    + '.ng-busy[hidden]{display:none!important}@keyframes ngbusy{to{transform:rotate(360deg)}}@media (prefers-reduced-motion:reduce){.ng-busy{animation-duration:2.4s}}</style>';
  // One colour scheme for every tool (user 1 Dec: "orange karo"): each tool keeps its layout but its colour variables
  // (--bg, --brand, --line…) take the site's values. Tools drawn on a dark background (--gold: Bijoy, Krutidev, Photo
  // frame, Stylish name) get the light site palette too, so their text stays readable. Phone dark mode is left alone.
  const SITE_COLORS = '--bg:#fffaf3!important;--bg2:#fff0e3!important;--green:#fffaf3!important;--green2:#fff0e3!important;--card:#ffffff!important;--ink:#2b2118!important;--muted:#6f6257!important;--line:#eadfce!important;--soft:#fff0e3!important;--brand:#d9480f!important;--brand2:#f76707!important;--gold:#d9480f!important';
  // dark mode: the site's warm dark palette (same as the home page in dark mode)
  const SITE_DARK = '--bg:#17120e!important;--bg2:#211a14!important;--card:#211a14!important;--ink:#f4ebe1!important;--muted:#b9a998!important;--line:#3a2f25!important;--soft:#2b2017!important;--brand:#e8590c!important;--brand2:#ff8a4c!important;--gold:#ff8a4c!important';
  // follows the device, and the header's ☀️/🌙 choice (data-theme on <html>) wins over it — like the home page
  const themed = (light, dark) => `@media (prefers-color-scheme: light){:root:root:not([data-theme=dark]){${light}}html:not([data-theme=dark]),html:not([data-theme=dark]) body{background:#fffaf3!important}}`
    + `@media (prefers-color-scheme: dark){:root:root:not([data-theme=light]){${dark}}html:not([data-theme=light]),html:not([data-theme=light]) body{background:#17120e!important}}`
    + `:root:root[data-theme=light]{${light}}html[data-theme=light],html[data-theme=light] body{background:#fffaf3!important}`
    + `:root:root[data-theme=dark]{${dark}}html[data-theme=dark],html[data-theme=dark] body{background:#17120e!important}`;
  const darkTool = (html) => /--gold\s*:/.test(html);
  // :where() twice = zero specificity, so a tool's own button colour (white text on .btn-main etc.) still wins (user 3 Dec: "Choose PDF ka text white karo")
  const toolColors = (html) => (/--(brand|gold)\s*:/.test(html) ? `<style id="ngc-colors">${themed(SITE_COLORS, SITE_DARK)}:where(button,select,input,textarea):where(:not(.ngc *)){color:var(--ink,inherit)}</style>` : '');
  // colours written straight into a tool's CSS (not through its variables): accent purples/blues/pinks/teals → site orange
  // shades; on the dark-design tools also their see-through dark boxes → white, light-green text → dark green.
  const ACCENT = { '#1098ad': '#e8590c', '#3bc9db': '#f76707', '#7950f2': '#e8590c', '#b197fc': '#ffc078', '#d0bfff': '#ffc078', '#bac8ff': '#ffc078', '#91a7ff': '#ffc078', '#a5d8ff': '#ffc078', '#fcc2d7': '#ffc078', '#f1a7c0': '#ffc078', '#a68cf5': '#ffc078', '#ece6ff': '#fff0e3', '#efe9ff': '#fff0e3', '#efeaff': '#fff0e3', '#e9e2ff': '#fff0e3', '#dbe4ff': '#fff0e3', '#ffe3ee': '#fff0e3', '#fff0f5': '#fff0e3', '#ffe3ec': '#fff0e3', '#fff8fa': '#fff8f0', '#63c7c0': '#ffc078', '#d3f9f3': '#fff0e3', '#12262a': '#211a14', '#0c1a1d': '#17120e', '#0f2125': '#17120e', '#1b3036': '#2b2017', '#22404a': '#3a2f25', '#142030': '#211a14', '#0d1520': '#17120e' };
  const DARKFIX = { 'rgba(0,0,0,0.3)': 'var(--card)', 'rgba(0,0,0,0.42)': 'var(--soft)', 'rgba(255,255,255,0.07)': 'var(--card)', 'rgba(255,255,255,0.08)': 'var(--card)', 'rgba(255,255,255,0.15)': 'var(--line)', 'rgba(255,255,255,0.16)': 'var(--line)', '#b2f2bb': '#2b8a3e' };
  const GOLD = { '#ffd43b': '#d9480f', '#fab005': '#e8590c', '#fcc419': '#e8590c', '#ffe066': '#f76707', '#ffec99': '#ffd8a8', '#f4b740': '#e8590c', '#f2c94c': '#e8590c' };
  const lightenDark = (b) => b
    .replace(/rgba\(\s*255\s*,\s*255\s*,\s*255\s*,\s*(0?\.\d+)\s*\)/g, (m, a) => (+a >= 0.7 ? m : `rgba(120,72,30,${Math.min(0.35, +a * 0.7).toFixed(2)})`))
    .replace(/rgba\(\s*0\s*,\s*0\s*,\s*0\s*,\s*(0?\.\d+)\s*\)/g, (m, a) => `rgba(217,72,15,${Math.min(0.12, +a * 0.25).toFixed(2)})`)
    .replace(/rgba\(\s*255\s*,\s*212\s*,\s*59\s*,/g, 'rgba(217,72,15,')
    .replace(/#[0-9a-fA-F]{6}\b/g, (h) => GOLD[h.toLowerCase()] || h);
  // Games (user 1 Dec: "games bhi home page jaisa"): the page around the game takes the site colours, but the play area
  // (#stage / #board / #scene / .screen) gets the game's own colour variables back, so boards, night skies and pop-ups look
  // as designed. The game's own small brand bar, language box and footer are hidden (the site header/footer have them).
  const gameColors = (html) => {
    const root = (html.match(/:root\s*\{([^}]*)\}/) || [])[1] || '';
    const bg = (root.match(/--(?:bg|green)\s*:\s*([^;]+);/) || [])[1];
    // the whole game (its .wrap: title, controls, board, pop-ups) is one card in the game's own colours on the site's page
    const area = /class="wrap"/.test(html) ? 'body>.wrap' : /id="(stage|board|scene)"|class="screen/.test(html) ? '#stage,#board,#scene,.screen' : '.box';
    const dflt = bg ? '--ink:#f8f9fa;--muted:#dee2e6;--card:rgba(255,255,255,0.08);--line:rgba(255,255,255,0.16);--gold:#ffd43b;' : '';
    return `<style id="ngc-game">${themed(SITE_COLORS, SITE_DARK)}${area}{${dflt}${root}${bg ? `background-color:${bg};` : ''}color:var(--ink)}:is(${area}) :is(#stage,#board,#scene){background-color:transparent}body>.wrap{border-radius:22px;margin-top:14px;margin-bottom:14px;padding-top:6px;padding-bottom:18px;box-shadow:0 6px 24px rgba(80,40,0,.10)}.levels button[aria-pressed="true"]{background:var(--brand)!important;border-color:var(--brand)!important;color:#fff!important}:where(h1,.sub):not(.ngc *):not(:is(${area}) *){color:var(--ink)}</style>`;
  };
  // A tool's own dark-mode CSS (@media (prefers-color-scheme: dark){…}) follows the header's ☀️/🌙 choice too:
  // inside the media block every selector gets :root:not([data-theme=light]) in front, and a copy of the block is
  // added for :root[data-theme=dark] (dark chosen on a light device). (user 1 Dec: chips black, text invisible)
  const themeDarkMedia = (css) => css.replace(/@media\s*\(prefers-color-scheme:\s*dark\)\s*\{/g, '\u0000').split('\u0000').map((part, i) => {
    if (!i) return part;
    let depth = 1, j = 0; while (j < part.length && depth) { if (part[j] === '{') depth++; else if (part[j] === '}') depth--; j++; }
    const inner = part.slice(0, j - 1), rest = part.slice(j);
    const pre = (prefix) => inner.replace(/([^{}]+)\{/g, (m, sel) => `${sel.split(',').map((x) => { x = x.trim(); if (!x || x.startsWith('@') || /^(from|to|\d+%)$/.test(x)) return x; return x.startsWith(':root') ? x.replace(':root', `:root${prefix}`) : x.startsWith('html') ? x.replace(/^html/, `html${prefix}`) : `:root${prefix} ${x}`; }).join(',')}{`);
    return `@media (prefers-color-scheme: dark){${pre(':not([data-theme=light])')}}${pre('[data-theme=dark]')}${rest}`;
  }).join('');
  const recolor = (html) => { const dark = darkTool(html); return html.replace(/(<style[^>]*>)([\s\S]*?)(<\/style>)/g, (m, a, body, z) => { let b = themeDarkMedia(body).replace(/#[0-9a-fA-F]{6}\b/g, (h) => ACCENT[h.toLowerCase()] || h)
      // white surfaces written as #fff follow the theme (white in light, dark card in dark) so text on them stays readable
      // white / very light backgrounds written as hex follow the theme (card / soft surface), so text on them stays
      // readable in dark mode — but not where the same rule also fixes its own text colour (green privacy note, tips)
      .replace(/\{[^{}]*\}/g, (blk) => (/(^|[;{\s])color\s*:\s*#/.test(blk) ? blk : blk
        .replace(/(background(?:-color)?\s*:\s*)(#fff|#ffffff|white)(\s*[;}!])/gi, '$1var(--card)$3')
        .replace(/(background(?:-color)?\s*:\s*)(#[0-9a-fA-F]{6})(\s*[;}!])/g, (m, a1, h, z) => { const n = parseInt(h.slice(1), 16), l = (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255; return l > 0.9 ? `${a1}var(--soft)${z}` : m; }))); if (dark) { for (const [k, v] of Object.entries(DARKFIX)) b = b.split(k).join(v); b = lightenDark(b); } return a + b + z; }); };
  const walk = (dir, kind) => readdirSync(dir, { withFileTypes: true }).forEach((d) => {
    const f = join(dir, d.name);
    if (d.isDirectory()) { if (d.name !== 'icons' && d.name !== 'media') walk(f, kind); return; }
    if (d.name !== 'index.html') return;
    let html = readFileSync(f, 'utf8');
    // tools, and the games drawn on a light page (no dark --bg, e.g. Akshar Daud), take the site look; the night-sky
    // games keep their own dark design for now
    const isTool = kind === 'tools';
    const isGame = kind === 'games';
    if (isTool && !html.includes('ngc-top')) html = recolor(html);
    if (html.includes('ngc-top') || html.includes('<header class="site-head">') || !/<body[^>]*>/.test(html)) return; // site pages (e.g. /tools/, /games/) already have it
    // browser-tab icon: the NextGrade icon on every tool / game / celebrate page, like the rest of the site (user 1 Dec);
    // the app's own icons stay in its manifest for "Add to home screen"
    html = html.replace(/<link\s+rel="(?:shortcut )?icon"[^>]*>\s*/gi, '').replace('</head>', '<link rel="icon" href="/favicon.ico" sizes="48x48">\n<link rel="icon" href="/favicon.svg" type="image/svg+xml">\n</head>');
    const url = f.slice(OUT.length).replace(/index\.html$/, '').replace(/\\/g, '/');
    // W6 step 4 (16 Dec 2026): short wish lines (copy + WhatsApp) under every animated card, taken from the same
    // pairs as the matching /wishes/ page (one source), with a link to all of them.
    if (kind === 'celebrate') {
      const c = ALL_CELEBRATE.find((x) => url === `/celebrate/${x.slug}/`);
      const keys = c ? [c.wish, c.festival, c.festival && `happy-${c.festival}`, c.festival && `merry-${c.festival}`].filter((k) => k && PAIRS[k]) : [];
      const key = keys.sort((x, y) => pairCount(y) - pairCount(x))[0];
      if (key && !html.includes('class="cel-wishes"')) {
        const G = PAIRS[key];
        const pick = [...G.filter((g) => g[0] === 'short'), ...G.filter((g) => g[0] !== 'short')].flatMap((g) => g[2]).slice(0, 12);
        const page = existsSync(join(OUT, 'wishes', key, 'index.html')) ? `/wishes/${key}/` : '';
        const name = c.hi[0].split(' — ')[0];
        const li = pick.map(([x, y]) => `<li><span>${esc(x)}<br><i style="color:var(--muted)">${esc(y)}</i></span><span class="wl-acts"><button class="copy" type="button" data-copy="${esc(`${x}\n${y}`)}" data-done="${esc(ui.hi.copied)}">कॉपी</button><button class="copy wa" type="button" data-wa>WhatsApp</button></span></li>`).join('');
        const CW_CSS = '<style>.cel-wishes{max-width:760px;margin:24px auto;padding:0 16px}.cel-wishes h2{font-size:22px;line-height:1.3;margin:0 0 8px}.cel-wishes>p{opacity:.85;margin:0 0 14px}.cel-wishes ul{list-style:none;padding:0;margin:0 0 14px;display:grid;gap:10px}.cel-wishes li{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.16);border-left:4px solid #f97316;border-radius:10px;padding:12px 14px;display:flex;flex-wrap:wrap;gap:10px}.cel-wishes li>span:first-child{flex:1 1 100%}.cel-wishes i{opacity:.8}.cel-wishes .wl-acts{margin-left:auto;display:flex;gap:8px}.cel-wishes button{font:inherit;font-size:13px;font-weight:700;border:1px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:inherit;border-radius:8px;padding:5px 12px;cursor:pointer}.cel-wishes button[data-wa]{background:#25d366;color:#073b1d;border-color:#1fb457}.cel-wishes .all{display:inline-block;border:1px solid rgba(255,255,255,.3);border-radius:12px;padding:10px 16px;color:inherit;font-weight:700;text-decoration:none}</style>';
        const CW_JS = '<script>document.addEventListener("click",function(e){var w=e.target.closest(".cel-wishes [data-wa]"),c=e.target.closest(".cel-wishes [data-copy]");if(w){var t=w.closest("li").querySelector("[data-copy]").getAttribute("data-copy");window.open("https://wa.me/?text="+encodeURIComponent(t),"_blank","noopener");}else if(c){var x=c.getAttribute("data-copy"),l=c.textContent;(navigator.clipboard?navigator.clipboard.writeText(x):Promise.reject()).then(function(){c.textContent=c.getAttribute("data-done");setTimeout(function(){c.textContent=l},1500)}).catch(function(){window.prompt("Copy",x)});}});</script>';
        const block = `${CW_CSS}<section class="cel-wishes"><h2>✨ ${esc(name)} — छोटी शुभकामनाएँ (हिंदी और English)</h2><p>कार्ड के साथ ये लाइनें भी भेजो: कॉपी करो या सीधे WhatsApp पर। Short ${esc(c.en[0].split(' — ')[0])} wishes to send with the card.</p><ul class="wish-list">${li}</ul>${page ? `<p><a class="all" href="${page}">सारी ${pairCount(key)}+ शुभकामनाएँ देखो (All ${pairCount(key)}+ wishes) →</a></p>` : ''}</section>${CW_JS}`;
        html = html.includes('<div class="wrap"><footer>') ? html.replace('<div class="wrap"><footer>', `${block}\n<div class="wrap"><footer>`) : html.replace(/<\/body>(?![\s\S]*<\/body>)/, `${block}\n</body>`);
      }
    }
    const fix = (x) => x.replace(/"\/(en|hinglish|bn)\/__app__\/"/g, (_, l) => `"${url}?lang=${GAME[l]}"`).replace(/"\/__app__\/"/g, `"${url}?lang=${GAME.hi}"`); // language links point at this page
    // share preview (WhatsApp/Facebook) for app pages that were written without og: tags — taken from the page's own title/description/canonical
    if (!/property="og:title"/.test(html)) {
      const g = (re) => ((html.match(re) || [])[1] || '');
      const ttl = g(/<title>([^<]*)<\/title>/i), dsc = g(/<meta\s+name="description"\s+content="([^"]*)"/i), can = g(/<link\s+rel="canonical"\s+href="([^"]*)"/i) || `${SITE}${url}`;
      if (ttl) html = html.replace('</head>', `<meta property="og:type" content="website">\n<meta property="og:site_name" content="${NAME}">\n<meta property="og:title" content="${ttl}">\n${dsc ? `<meta property="og:description" content="${dsc}">\n` : ''}<meta property="og:url" content="${can}">\n<meta property="og:image" content="https://nextgrade.in/og-image.jpg">\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n<meta name="twitter:card" content="summary_large_image">\n</head>`);
    }
    else if (!/property="og:image"/.test(html)) html = html.replace('</head>', '<meta property="og:image" content="https://nextgrade.in/og-image.jpg">\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n</head>'); // og: tags written by hand but no picture (games/morning-exercise)
    html = html.replace('</head>', `${css}${isTool ? toolCss + busyJs + toolColors(html) : isGame ? toolCss + gameColors(html) : ''}\n</head>`).replace(/<body([^>]*)>/, `<body$1>\n${fix(isTool ? toolTop : top)}`).replace(/<\/body>(?![\s\S]*<\/body>)/, `${fix(bottom)}\n${js}\n<script src="/assets/site-search.js?v=${V}" defer></script>\n</body>`);
    writeFileSync(f, html);
  });
  ['tools', 'games', 'celebrate'].forEach((d) => { if (existsSync(join(OUT, d))) walk(join(OUT, d), d); });
}

// Old language-prefixed URLs of single-URL apps (e.g. /en/games/patang/ — 404 in Search Console, 25 Nov):
// a tiny redirect page to /games/patang/?lang=en (GitHub Pages has no server redirects), noindex + canonical.
['games', 'celebrate', 'tools'].forEach((dir) => {
  if (!existsSync(join(OUT, dir))) return;
  readdirSync(join(OUT, dir), { withFileTypes: true }).filter((d) => d.isDirectory() && existsSync(join(OUT, dir, d.name, 'index.html'))).forEach((d) => {
    LANGS.filter((L) => L.prefix).forEach((L) => {
      const f = join(OUT, L.prefix.slice(1), dir, d.name, 'index.html');
      if (existsSync(f)) return; // a real page lives there
      const to = `/${dir}/${d.name}/?lang=${L.game}`;
      mkdirSync(dirname(f), { recursive: true });
      writeFileSync(f, `<!doctype html><html lang="${L.html}"><head><meta charset="utf-8"><title>NextGrade</title><meta name="robots" content="noindex"><link rel="canonical" href="${SITE}/${dir}/${d.name}/"><meta http-equiv="refresh" content="0; url=${to}"><script>location.replace(${JSON.stringify(to)}+location.hash)</script></head><body><a href="${to}">${SITE}${to}</a></body></html>\n`);
    });
  });
});

// Cloudflare Web Analytics beacon on every page (only when a token is set)
if (CF_BEACON) {
  const tag = `<!-- Cloudflare Web Analytics --><script type='module' src='https://static.cloudflareinsights.com/beacon.min.js' data-cf-beacon='{"token": "${CF_BEACON}"}'></script><!-- End Cloudflare Web Analytics -->`;
  const walk = (dir) => readdirSync(dir, { withFileTypes: true }).forEach((d) => {
    const f = join(dir, d.name);
    if (d.isDirectory()) { walk(f); return; }
    if (!d.name.endsWith('.html')) return;
    const html = readFileSync(f, 'utf8');
    if (!html.includes('cloudflareinsights.com') && html.includes('</head>') && !html.includes('http-equiv="refresh"')) writeFileSync(f, html.replace('</head>', `${tag}\n</head>`));
  });
  walk(OUT);
}

// Google Analytics tag on every page, right after <head> (only when GA_ID is set).
// Names in share links (?from=, ?to=, ?with=, ?d=, ?m=, ?score=) are dropped by GA's own "Redact data → URL query
// parameters" setting on the NextGrade site web stream (GA ignores page_location overrides for this tag).
if (GA_ID) {
  // Loaded only on nextgrade.in (5 Dec 2026: GA showed 127.0.0.1:5500 sessions from local previews).
  // tool_download: every file a tool hands over (PDF, JPG, ZIP…) — tools download through a.click() with a.download set.
  const tag = `<!-- Google Analytics: counts visitors and tool downloads only --><script>(function(){if(!/(^|\\.)nextgrade\\.in$/.test(location.hostname))return;var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id=${GA_ID}';document.head.appendChild(s);window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments);};gtag('js',new Date());gtag('config','${GA_ID}');var c=HTMLAnchorElement.prototype.click;HTMLAnchorElement.prototype.click=function(){try{if(this.download){var m=/\\.([a-z0-9]{2,5})$/i.exec(this.download);gtag('event','tool_download',{tool_path:location.pathname,file_type:m?m[1].toLowerCase():''});}}catch(e){}return c.apply(this,arguments);};})();</script>`;
  const walk = (dir) => readdirSync(dir, { withFileTypes: true }).forEach((d) => {
    const f = join(dir, d.name);
    if (d.isDirectory()) { walk(f); return; }
    if (!d.name.endsWith('.html')) return;
    const html = readFileSync(f, 'utf8');
    if (!html.includes(`gtag/js?id=${GA_ID}`) && !html.includes('http-equiv="refresh"') && /<head[^>]*>/.test(html)) writeFileSync(f, html.replace(/<head[^>]*>/, (h) => `${h}\n${tag}`));
  });
  walk(OUT);
}

// Pages that were live once and are now held back: a small "moved" page instead of a 404 —
// sends people to the index and tells search engines not to index it (no sitemap entry either).
const holdStub = (to, title) => `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title} | NextGrade</title><meta name="robots" content="noindex, follow"><link rel="canonical" href="${SITE}${to}"><meta http-equiv="refresh" content="0; url=${to}"></head><body><p><a href="${to}">${title} →</a></p></body></html>\n`;
heldGames.forEach((slug) => { mkdirSync(join(OUT, 'games', slug), { recursive: true }); writeFileSync(join(OUT, 'games', slug, 'index.html'), holdStub('/games/', 'Games')); });
heldCelebrate.forEach((slug) => { mkdirSync(join(OUT, 'celebrate', slug), { recursive: true }); writeFileSync(join(OUT, 'celebrate', slug, 'index.html'), holdStub('/', 'NextGrade')); });
LANGS.forEach((L) => heldStories.forEach((slug) => { const dir = join(OUT, `${L.prefix}/kahani/${slug}`.replace(/^\//, '')); mkdirSync(dir, { recursive: true }); writeFileSync(join(dir, 'index.html'), holdStub(`${L.prefix}/kahani/`, ui[L.code].stories.h1)); }));

// Links on live pages that point at not-yet-released pages: drop "· <a data-game=…>" links, send the rest to the index
if (heldGames.length || heldStories.length || heldCelebrate.length || heldTools.length) {
  const walk = (dir) => readdirSync(dir, { withFileTypes: true }).forEach((d) => {
    const f = join(dir, d.name);
    if (d.isDirectory()) { walk(f); return; }
    if (!d.name.endsWith('.html')) return;
    let html = readFileSync(f, 'utf8');
    const before = html;
    heldGames.forEach((slug) => {
      html = html.replace(new RegExp(` · <a data-game="${slug}"[^>]*>[^<]*</a>`, 'g'), '');
      html = html.split(`https://nextgrade.in/games/${slug}/`).join('https://nextgrade.in/games/').split(`"/games/${slug}/`).join('"/games/');
    });
    heldStories.forEach((slug) => { html = html.split(`/kahani/${slug}/`).join('/kahani/'); });
    heldTools.forEach((slug) => { html = html.split(`https://nextgrade.in/tools/${slug}/`).join(tools.length ? 'https://nextgrade.in/tools/' : 'https://nextgrade.in/').split(`"/tools/${slug}/`).join(tools.length ? '"/tools/' : '"/'); });
    heldCelebrate.forEach((slug) => { html = html.split(`https://nextgrade.in/celebrate/${slug}/`).join('https://nextgrade.in/').split(`"/celebrate/${slug}/`).join('"/'); });
    if (html !== before) writeFileSync(f, html);
  });
  walk(OUT);
}
console.log(`Held back until release: ${[...heldGames.map((s) => `game:${s}`), ...heldStories.map((s) => `story:${s}`), ...heldCelebrate.map((s) => `celebrate:${s}`), ...heldTools.map((s) => `tool:${s}`), ...heldFestivals.map((s) => `festival:${s}`)].map((k) => `${k} (${releases[k]})`).join(', ') || 'none'}`);

console.log(`Built ${allUrls.length} pages in ${LANGS.map((l) => l.code).join(', ')} into ${OUT}/`);

// Write the text that JavaScript fills on game / animated-wish pages into their HTML (see scripts/prerender.mjs)
if (!process.env.NO_PRERENDER) await (await import('./scripts/prerender.mjs')).default(); // NO_PRERENDER=1 for a quick local preview

// Self-hosted fonts: swap every Google Fonts link for our own copy in /fonts/ (made by scripts/vendor-fonts.py),
// so pages load nothing from Google Fonts. An unknown font query keeps its Google link and is reported below.
{
  const fontMap = JSON.parse(readFileSync('src/static/fonts/map.json', 'utf8'));
  const missing = new Set(); let swapped = 0;
  const walk = (dir) => readdirSync(dir, { withFileTypes: true }).forEach((e) => {
    const p = join(dir, e.name);
    if (e.isDirectory()) return walk(p);
    if (!e.name.endsWith('.html')) return;
    let h = readFileSync(p, 'utf8');
    if (!h.includes('fonts.googleapis.com')) return;
    h = h.replace(/<link[^>]*href="https:\/\/fonts\.googleapis\.com\/css2\?([^"]+)"[^>]*>/g, (m, q) => {
      const local = fontMap[q.replace(/&amp;/g, '&')];
      if (!local) { missing.add(q); return m; }
      swapped++; return `<link rel="stylesheet" href="${local}">`;
    });
    if (!h.includes('fonts.googleapis.com/css2')) h = h.replace(/<link rel="preconnect" href="https:\/\/fonts\.(googleapis|gstatic)\.com"[^>]*>\n?/g, '');
    writeFileSync(p, h);
  });
  walk(OUT);
  console.log(`Fonts: ${swapped} links now self-hosted${missing.size ? `; NOT in src/static/fonts/map.json (run scripts/vendor-fonts.py): ${[...missing].join(' | ')}` : ''}`);
}

// AdSense review (Dec 2026): ad code only on pages with real text. A page whose main content has fewer than
// AD_MIN_WORDS words keeps its index status but loses the ad script ("don't place the ad code on pages with
// little to no original content"). Runs last, after tools are prerendered, so their added text counts.
{
  const AD_MIN_WORDS = 600; // A9 17 Dec 2026: was 400; our own rule is ≥ 600 words of real text on every page with ads
  const AD_TAG = /<script async src="https:\/\/pagead2\.googlesyndication\.com\/pagead\/js\/adsbygoogle\.js\?client=[^"]+" crossorigin="anonymous"><\/script>\n?/;
  const NPA_TAG = /<script>\(adsbygoogle=window\.adsbygoogle\|\|\[\]\)\.requestNonPersonalizedAds=1<\/script>\n?/;
  const words = (h) => {
    const m = /<main[^>]*>([\s\S]*)<\/main>/.exec(h);
    const t = (m ? m[1] : h).replace(/<(script|style|nav|header|footer)\b[^>]*>[\s\S]*?<\/\1>/g, ' ').replace(/<aside class="ntc"[\s\S]*?<\/aside>/g, ' ') /* the Nanhe Taare card is not page text */.replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ');
    return t.split(/\s+/).filter(Boolean).length;
  };
  let kept = 0, dropped = 0;
  const walk = (dir) => readdirSync(dir, { withFileTypes: true }).forEach((e) => {
    const p = join(dir, e.name);
    if (e.isDirectory()) return walk(p);
    if (!e.name.endsWith('.html')) return;
    const h = readFileSync(p, 'utf8');
    if (!AD_TAG.test(h)) return;
    // 30 Dec 2026 (CONTENT-QUALITY-RULES 2.9): never ads on a noindex page, static files included
    if (!/<meta name="robots" content="noindex/.test(h) && words(h) >= AD_MIN_WORDS) { kept++; return; }
    writeFileSync(p, h.replace(AD_TAG, '').replace(NPA_TAG, '')); dropped++;
  });
  walk(OUT);
  console.log(`Ads: on ${kept} pages; removed from ${dropped} pages with < ${AD_MIN_WORDS} words`);
}
const BYLINE = (() => {
  const mon = { en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    hi: ['जनवरी', 'फ़रवरी', 'मार्च', 'अप्रैल', 'मई', 'जून', 'जुलाई', 'अगस्त', 'सितंबर', 'अक्टूबर', 'नवंबर', 'दिसंबर'],
    bn: ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'] };
  const bnD = (n) => String(n).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d]);
  const f = (names, digits = String) => (ymd) => { const [y, m, d] = ymd.split('-').map(Number); return `${digits(d)} ${names[m - 1]} ${digits(y)}`; };
  return {
    hi: { by: 'NextGrade टीम', upd: 'अपडेट:', date: f(mon.hi), how: 'हम कंटेंट कैसे बनाते हैं' },
    en: { by: 'NextGrade team', upd: 'updated', date: f(mon.en), how: 'how we make our content' },
    hinglish: { by: 'NextGrade team', upd: 'update:', date: f(mon.en), how: 'hum content kaise banate hain' },
    bn: { by: 'NextGrade টিম', upd: 'আপডেট:', date: f(mon.bn, bnD), how: 'আমরা কীভাবে কনটেন্ট তৈরি করি' },
  };
})();
// 30 Dec 2026 (trust): Article JSON-LD used the build date as datePublished + dateModified on every page, so every
// page claimed to be new each day (fake freshness). Now dateModified = the page's real last content change (the same
// date as the sitemap lastmod) and datePublished is left out (we don't track first publication).
{
  let fixed = 0;
  const walk = (dir) => readdirSync(dir, { withFileTypes: true }).forEach((e) => {
    const p = join(dir, e.name);
    if (e.isDirectory()) return walk(p);
    if (e.name !== 'index.html') return;
    const h = readFileSync(p, 'utf8');
    const re = new RegExp(`"datePublished":"${TODAY}","dateModified":"${TODAY}"`);
    if (!re.test(h)) return;
    const url = '/' + relative(OUT, dirname(p)).split(sep).join('/') + '/';
    const lm = lastmodFor(url.replace(/^\/\/$/, '/'));
    // 30 Dec 2026 (trust, PLAN-STRONG-SITE): visible byline under the H1 with the same real date + editorial policy link
    const code = (url.match(/^\/(en|hinglish|bn)\//) || [, 'hi'])[1];
    const B = BYLINE[code];
    const line = `<p class="byline">✍️ ${B.by} · ${B.upd} ${B.date(lm)} · <a href="${code === 'hi' ? '' : '/' + code}/editorial-policy/">${B.how}</a></p>`;
    let out = h.replace(re, `"dateModified":"${lm}"`);
    if (!out.includes('class="byline"')) out = out.replace(/(<main[\s\S]*?<\/h1>)/, `$1\n${line}`);
    writeFileSync(p, out); fixed++;
  });
  walk(OUT);
  console.log(`Article dates: ${fixed} pages now carry their real last-change date`);
}
