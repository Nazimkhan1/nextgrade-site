# nextgrade.in: tasks and status

Content site for Google AdSense approval, and the home of all the small apps on `*.nextgrade.in`.
Plans this follows: `MY-PLANS/IDEAS.md` and `MY-PLANS/festival-wishes/TASK.md` (the user's notes).

- Live: **https://nextgrade.in** (GitHub Pages, HTTPS on; `www` and `http` redirect here)
- Repo: `Nazimkhan1/nextgrade-site` (public), local `~/www/nazim/nextgrade-site`
- Build: `node build.mjs` → `docs/` → commit + push (no npm). Daily 06:00 IST GitHub Action republishes so scheduled pages go live (see RULE below)
- AdSense publisher: `ca-pub-4135041725422483` (`ads.txt` live at https://nextgrade.in/ads.txt)
- DNS: Cloudflare (the user makes DNS changes). `@` and `www` CNAME → `nazimkhan1.github.io`, **DNS only**

---

## ⚠️ RULE (user, 15 Nov 2026; changed 16 Nov): 2 new pages a WEEK (Tuesday + Friday) — never publish in bulk
- New pages (games, stories, wishes, anything) go into **`src/releases.mjs`** with a date; the build leaves them out (no page, no card, no sitemap, links to them removed) until that date in IST.
- **`.github/workflows/daily-release.yml`** rebuilds + pushes every day at **06:00 IST** (also "Run workflow" by hand), and asks Pages to rebuild. So pages go live on their own; nobody has to do anything daily.
- **The Action commits to `main` every day → always `git pull` before working locally.** Tested 15 Nov (manual run 43725859171: built 262 pages incl. prerender on the runner, pushed "Daily release 2026-11-15", held pages 404 live).
- **Sitemap** stays current by itself: every build (incl. the daily Action) writes `docs/sitemap.xml` with only live pages. `lastmod` is honest: a released page = its release date; `/`, `/games/`, `/kahani/` = latest release; everything else = `CONTENT_DATE` in build.mjs (**bump it when existing pages really change**). Search Console already has the sitemap; Google re-reads it, no ping needed.
- Preview any day locally: `RELEASE_TODAY=2026-11-20 node build.mjs` (then run plain `node build.mjs` again before committing).
- Live on 15 Nov: Nadi Paar ("naav wala", user kept it), Aaj ka Shabd, Bharat Quiz, Hisab Kitab video page (not on the user's removal list). Removed from live on 15 Nov and scheduled one per day:

| Date | Page |
|---|---|
| Mon 16 Nov | game: Brahma ki Meenar (live) |
| Tue 17 Nov | game: Langar Seva (Gurpurab, 24 Nov) |
| Fri 20 Nov | game: Saal ka Safar 2026 → 2027 (New Year) |
| Tue 24 Nov | game: Parade ki Taal (Republic Day) |
| Fri 27 Nov | wish: /celebrate/republic-day/ |
| Tue 1 Dec | game: Chaand Dhundo (Ramzan) |
| Fri 4 Dec | game: Basant ki Sargam (Vasant Panchami) |
| Tue 8 Dec | game: Rang Barsao (Holi) |
| Fri 11 Dec | story: neela-siyaar |
| Tue 15 Dec | game: matke |
| Fri 18 Dec | story: bagula-aur-kekda |
| Tue 22 Dec | game: pul |
| Fri 25 Dec | story: billiyan-aur-bandar |
| Tue 29 Dec | game: diye |
| Fri 1 Jan | story: hawa-aur-suraj |
| Tue 5 Jan | game: gotiyan |
| Fri 8 Jan | story: shehar-gaon-chooha |
| Tue 12 Jan | game: jaadui-varg |
| Fri 15 Jan | story: sher-ki-khaal-gadha |
| Tue 19 Jan | game: khiskao |
| Fri 22 Jan | story: birbal-andhon-ki-ginti |
| Tue 26 Jan | game: chidiya-udd |
| Fri 29 Jan | story: tenali-kuen-ka-khazana |
| Tue 2 Feb | game: saanp-seedhi |
| Fri 5 Feb | story: mulla-ki-degchi |
| Tue 9 Feb | game: kanche |
| Fri 12 Feb | story: chidiya-kauwa-ghar |
| Tue 16 Feb | game: raja-mantri-chor-sipahi |


- User decided (15 Nov): everything live until 14 Nov stays (incl. the 30 stories of 14 Nov); only from now on, no bulk.
- A held page that was live before gets a tiny "moved" stub at its URL (noindex + redirect to /games/ or /kahani/, not in the sitemap) instead of a 404; the real page replaces it on its release day.
- Anything new written after this: add it to the END of the schedule (next free day), don't push it live directly.
- User (16 Nov): **festival pages go first, nearest festival first**; evergreen pages after them. Daily release is not required (gaps or reordering are fine).


## HOW TO — step by step (read this first)

**0. Before any work:** `cd ~/www/nazim/nextgrade-site && git pull` (the daily Action commits to `main` every morning).

**1. Add a new story** — add an entry to the newest `src/stories-more*.mjs` (or a new `stories-moreN.mjs`, imported and pushed in `src/stories.mjs`). Shape: `{ slug, emoji, minutes, source: SRC.x, hi|en|hinglish|bn: { title, paras: [5], seekh } }`. All 4 languages, own words, old public tales only.

**2. Add a new game** — folder `src/static/games/<slug>/` with `index.html`, `manifest.json`, `sw.js` (CACHE `ng-<slug>-v1`), `icons/` (192, 512, maskable-512, apple-touch). Puzzle-type games: copy a kit game (e.g. `matke/`) — load `/games/kit/puzzle.js` + `puzzle.css`, call `PuzzleKit({...})`, write only the game logic + texts. Then add it to `src/games.mjs` (Hindi name/desc) and `games: {}` in `src/i18n/en.mjs`, `hinglish.mjs`, `bn.mjs`. Rules: 4 languages, sound on with 🔇, hint/undo for puzzles, "how to play" + "about" text (prerender puts it into the HTML).

**3. Schedule it (never publish directly)** — add `'game:<slug>': 'YYYY-MM-DD'` or `'story:<slug>': 'YYYY-MM-DD'` to `src/releases.mjs` on the **next free Tuesday or Friday** after the last date in the list (festival pages may jump ahead: nearest festival first). Keys: `game:`, `story:` and `celebrate:` (animated wishes, added 16 Nov); festival pages are not schedulable yet.

**4. Test locally**
- `node build.mjs` → must print `Built N pages` and `Held back until release: …`.
- Preview a future day: `RELEASE_TODAY=2026-11-20 node build.mjs` (run plain `node build.mjs` again afterwards).
- Look at it: `python3 -m http.server 8000 -d docs` → http://localhost:8000/… (phone width in the browser).
- Check: no console errors in all 4 languages; for puzzles, every level solvable with the hint button only.

**5. Publish** — `git add -A && git commit -m "…" && git push`. The page stays hidden until its date; the **06:00 IST Action** (`.github/workflows/daily-release.yml`) builds, pushes and asks Pages to rebuild.

**6. Only if the user says "live now":** delete that line from `src/releases.mjs`, `node build.mjs`, commit, push. To delay/reorder: change the dates.

**7. Check / run the daily Action**
- Status: `gh run list --workflow daily-release.yml --limit 5`
- Run by hand: `gh workflow run daily-release.yml` · logs: `gh run view <id> --log`
- If a run failed: read the log (usually a build error) → fix locally → push → run by hand.
- Live check: `curl -s -o /dev/null -w "%{http_code}" https://nextgrade.in/games/<slug>/` (200 = live, 404 = not yet).

**8. Sitemap** — automatic (only live pages). When existing pages get a real content change, bump `CONTENT_DATE` in `build.mjs`. Search Console → Sitemaps: if "Last read" is old, resubmit `sitemap.xml`.

**9. Visitor numbers**
- Google Analytics (users): analytics.google.com → property **NextGrade** (nextgrade.in, G-NJ43J91EBJ) or **Hisab Kitab** (G-0T71BBL3QT) → Reports → Realtime / Reports snapshot. Names in share links are redacted (stream setting "Redact data" — keep it on).
- Cloudflare Web Analytics (visits/pages): dashboard → Analytics & Logs → Web Analytics → nextgrade.in, or via API with the wrangler OAuth token, account **"Nazim"** (not "Darkroom"), GraphQL `rumPageloadEventsAdaptiveGroups`; run `npx wrangler whoami` first to refresh the token. A US-desktop crawler inflates page views — filter it out.

**10. AdSense (review running since 14 Nov)** — don't touch the AdSense tag / `ads.txt` / domain / site structure; no bulk pages (rule above); no bought traffic; never click own ads. If rejected: fix exactly the reason Google gives, then re-apply.

**11. Hisab Kitab app** — separate repo `~/www/hisab` (own TASK.md). Edit `index.html`, **bump `VERSION` in `sw.js`**, push → live in ~1 min (no schedule there). Its video page here is `/apps/hisab-kitab/` (`src/hisab-video.mjs`, video in `src/static/media/`).

**12. Promo videos** — `~/www/videos/` (not in this repo): Hisab Kitab videos, 6 wish Reels (`wishes/`: `capture.js` → `compose.js`), post texts `POSTS.md`.

## 21 Nov 2026: 4 old-fashion desi board games (scheduled; user: "merge kar ke live ke liye schedule kar dena")
- [x] `chaupar` (22 Nov), `sholo-guti` (23 Nov), `nau-gutti` (25 Nov), `pallanguzhi` (26 Nov) — own game line in releases.mjs. Each: vs computer (Aasaan/Medium/Mushkil) or friends on one phone, 4 languages, challenge share (WhatsApp/Facebook), `/khel/<slug>/` real-life rules page, `?debug&auto` selftest (all pass on the built site).
- Rules notes: Chaupar — no stopping 1 square before home (no throw is worth 1); Pallanguzhi — 40 moves without capture ends a round, starter alternates; Sholo Guti — majboori setting; Nau Gutti — flying setting. Plan for more in MY-PLANS/games/GAMES.md.

## 21 Nov 2026: grouped header menu (user: "header ko menu hierarchy wala banao", list too long)
- [x] Home + 5 dropdowns: Kahaniyan (all + 6 collections), Padhai (nibandh, speech, paheliyan, full forms, baby names), Tyohaar (festivals, dates, wishes, wish card, naam wali image, Islamic calendar), Games (all + khel rules), Tools (all, calculators, apps). About/Contact in the footer.
- `MENU_T` + `menuFor()` in build.mjs (labels in 4 languages); a link shows only when its section is live. `<details class="nav-group">` (no JS needed); site.js closes others / on Escape. Checked desktop, phone (390 px) and dark mode.

## 21 Nov 2026: fonts self-hosted (user: "sare links and content apna hona chahiye")
- [x] No page loads Google Fonts any more: `scripts/vendor-fonts.py` downloaded every font used (Inter, Noto Sans Devanagari/Bengali/Gurmukhi, Noto Nastaliq Urdu, Baloo 2, Baloo Da 2, Amiri; SIL OFL, licences in `src/static/fonts/OFL.txt`) to `src/static/fonts/`; the build swaps each Google link for `/fonts/css/<id>.css` (map.json). If the build prints "NOT in map.json", run `python3 scripts/vendor-fonts.py` (needs internet) and commit.
- Bengali pages now really use Noto Sans Bengali (it was missing from the font list in style.css).
- Remaining outside requests are needed: AdSense, Google Analytics, Cloudflare analytics, WhatsApp share links, policy links on the Privacy Policy page.

## 21 Nov 2026: 10 more tools — scheduled on their own tool line, one every 1–2 days, 22 Nov → 6 Dec (user: "releases ke liye schedule kar do")
- [x] Built in nextgrade-tools (branch feat/tools-batch-2, local) and copied with `scripts/copy-tool.py`: pdf-compress (100kb/200kb/500kb/1mb), jpg-to-pdf (photo-to-pdf, pdf-under-100kb, pdf-under-200kb), pdf-merge (split, delete-pages), image-resize (3.5x4.5-cm, 200x230, 600x600), image-crop (rotate), signature-maker (transparent), typing-test (hindi, english, ssc), land-converter (bigha-to-sq-ft, katha-to-sq-ft, acre-to-bigha), qr-maker (upi, whatsapp), sticker-maker (text-sticker; 25 MB incl. on-device model).
- Each: 4 languages, on-device, own long text (600–1900 words) + FAQ with static FAQPage JSON-LD, `?selftest`. Tested on the built site: all 33 pages load (canonical, AdSense tag, FAQ), all 10 selftests pass. Test runner: headless Chrome over DevTools protocol (virtual-time-budget cuts these selftests short).
- Before/after go-live, user should check on a real phone: UPI QR scan in a UPI app, camera/share, iPhone Safari (no WebP → PNG), state bigha values.
- pdf.js 3.11.174 used with isEvalSupported:false (known CVE fix); upgrade to 4.x later.
- Old 4 tools (form-helper, image-compress, passport-photo, doc-scanner) have no FAQPage JSON-LD yet.

## 20 Nov 2026: 4 tools live (before AdSense approval, user said yes)
- [x] Live now with the /tools/ page + menu link + Privacy Policy paragraph: **Form Helper** (+ ssc/upsc/bank/neet), **Image Compressor** (new, copied with `scripts/copy-tool.py image-compress`; + 20kb/50kb/100kb/200kb), **Passport Photo**, **Doc Scanner**. All on-device.
- Still waiting on the tool line (`TOOLS_START`): bg-remover, hair-tryon (real-phone test first). Branch tools not merged: photo-frame, stylish-name, krutidev.
- Tools hub text and privacy text no longer name the held tools. Tested: all tool pages load in headless Chrome with no console errors.

## 20 Nov 2026: Calculators (/calculator/) + 5 essays (from the other computer, merged here)
- [x] 8 calculators, live 20 Nov with a "Calculators" menu link (user: "global kaam live kar sakte ho"): age, percentage, emi, gst, sip, bmi, discount, date-difference. Content `src/calculators.mjs`, maths `src/assets/calc.js` (browser only). Menu: `CALC_IN_NAV` in build.mjs.
- GST page uses GST 2.0 rates (from 22 Sep 2025: 5%, 18%, 40%; 12% and 28% removed). Re-check if the GST Council changes slabs.
- calc.js fixes: Indian number grouping (10,00,000), birthday today = 0 days. Tested with sample inputs (EMI 10L/8.5%/20y = ₹8,678; SIP 5000/12%/10y ≈ ₹11.6L; GST, %, BMI, dates).
- 5 essays (meri-maa, ped, jal, diwali, mera-priya-mitra) on the nibandh line (1–14 Dec).

## 20 Nov 2026: Khel rules pages (/khel/)
- [x] `src/khel.mjs`: real-life rules of Carrom, Kanche, Gilli-Danda, Pitthu (4 languages, own words): what you need, steps (HowTo JSON-LD), win/points, other names, tips, FAQ (FAQPage), "play online" button. Hub `/khel/` + button on `/games/`, sitemap + llms.txt.
- Not scheduled separately: each rules page goes live with its game (`game:<slug>` in releases.mjs); `/khel/` appears once the first one (carrom, 21 Nov) is live. To add one: new entry in `rules` with the game's slug.
- Tested: `RELEASE_TODAY=2026-12-10` build → 413 pages, all 4 rules pages × 4 languages, JSON-LD parses.

## 16 Nov 2026: 4 games (home laptop; user: "yeh 4 bana ke scheduled kar do")
- [x] `/games/basant-sargam/` **Basant ki Sargam** (Vasant Panchami): 7-petal flower = Sa Re Ga Ma Pa Dha Ni (C major / Bilawal), Simon-style: tune grows by one note per round, one "ek mauka aur" per game, then over. Score = longest tune. 🎶 free-play practice mode. Playable muted (petals glow). Keys 1–7. CACHE `ng-basant-sargam-v1`, storage `bs-*`.
- [x] `/games/rang-barsao/` **Rang Barsao** (Holi): Braj lane, 6/8 windows+doors; tap friends with dry gulal (10, favourite colour 20); 🙅 people who said no and 🐄🐕 animals = −10; 🥟 gujiya +5. 60 s, no music. Message: consent, no colour on animals, herbal gulal, save water. CACHE `ng-rang-barsao-v1`, storage `rb-*`.
- [x] `/games/kanche/` **Kanche** (marbles): pull back from the blue marble to flick (slingshot), slide it along the line; 6 levels (ring 3/5, gucchi, ring 9 X, ring 7 hex, gucchi with stones), stars by shots left, unlock in order (`kc-stars`). Physics: equal-mass elastic hits (shooter 1.6×), friction + drag. "No daav/shart" note. CACHE `ng-kanche-v1`.
- [x] `/games/raja-mantri-chor-sipahi/` **Raja Mantri Chor Sipahi**: pass-and-play (4 names) or vs 3 computer players; secret chit per player, court (Raja → Mantri → guess Chor), wrong guess = Mantri's 800 to Chor. 5/10 rounds, totals table, WhatsApp result. DOM only (no canvas). CACHE `ng-raja-mantri-chor-sipahi-v1`, storage `rm-*`.
- Tested 16 Nov: headless Chrome auto-play (`?debug&auto`) in all 4 languages, no console errors; Sargam bot reaches the set length; Rang Barsao 60 s round ends; Kanche bot wins all 6 levels (`&level=N`); RMCS finishes 5 rounds in both modes. Test helpers: `?debug=N&auto` (Sargam), `?debug&auto` (Rang Barsao), `?debug&auto&level=N` (Kanche), `?debug&auto[&mode=cpu]` (RMCS).

## 15 Nov 2026: 10 more stories (40 total)
- [x] `src/stories-more3.mjs` (pushed onto `stories` in stories.mjs): Neela Siyaar, Bagula aur Kekda (Panchatantra; crab only grips, no killing), Do Billiyan aur Bandar (folk), Hawa aur Suraj, Shehar ka Chooha–Gaanv ka Chooha (Aesop), Sher ki Khaal mein Gadha (Jataka), Birbal: Andhon ki Ginti, Tenali Raman aur Kuen ka Khazaana, Mulla Nasruddin ki Degchi, Chidiya ka Ghar–Kauwe ka Ghar (dadi-nani; kind ending). All 4 languages, 5 paras + seekh each. Checked: 40 pages load (10 × 4 languages), /kahani/ lists 40. Site now 309 pages.

## 15 Nov 2026: Games series (user: "banao ek ek kar ke")
Plan, in order: 1) **Aaj ka Shabd** ✅  2) **Bharat Quiz** ✅  3) **Nadi Paar** ✅  4) Chai Tapri Rush. Other ideas given to the user: Paheli Bujho, Ganit Dhamaka, Auto-Rickshaw Dash, Gol Gappa Challenge, Rangoli memory, Akshar Pakdo (kids), memory cards, Gully Cricket Super Over (no real teams/logos), board-exam quiz.
- [x] **7 puzzle games (15 Nov, user: "isi type ka games", build all then push once)** — all 4 languages, levels unlock in order, 💡 hint = real solver, ↶ undo, stars, WhatsApp share, sound + mute, offline:
  - `/games/meenar/` **Brahma ki Meenar** (Tower of Hanoi, 3–7 discs; hint = optimal recursive rule from any position). Standalone page (not on the kit).
  - `/games/matke/` **Do Matke** (water jugs: 3+5→4, 4+9→6, 8/5/3→4+4; BFS hint; min 6/8/7).
  - `/games/pul/` **Raat ka Pul** (bridge & torch: 1-2-5-10 in 17, 1-2-5-8 in 15, 1-3-6-8-12 in 29; Dijkstra hint; going over the limit = fail; stars by hints used).
  - `/games/diye/` **Diye Jalao** (lights out 3×3/4×4/5×5, start = all lit + k random taps; hint = GF(2) Gaussian elimination, minimum-tap answer over the free variables).
  - `/games/gotiyan/` **Gotiyan** (peg solitaire / Brainvita; easy+medium generated backwards from a centre peg, L3 = full 32-peg English board; DFS hint with dead-state memo, time-limited; 1697 engraving fact).
  - `/games/jaadui-varg/` **Jaadui Varg** (magic square 3×3 sum 15, then Khajuraho Parshvanath 4×4 sum 34 with 8 / 4 given; backtracking hint, spots a wrong number).
  - `/games/khiskao/` **Khiskao Tasveer** (sliding puzzle 3×3 / 4×4 / 4×4 hard; our own SVG sunset-palace picture; A* / weighted A* hint; target = solver length).
  - Shared **`/games/kit/puzzle.js` + `puzzle.css`** for the six kit games (language, sound, levels/unlocks, win panel, share). Kit pages: the game code is inline in each `index.html` (edit there). If you change the kit, bump `?v=` in the pages and the CACHE in their sw.js.
  - Tested 15 Nov: every level of every game solved by pressing only "Hint" (Meenar 7/15/31/63/127, Matke 6/8/7, Pul 17/15/29 min, Diye 3/5/7, Gotiyan → last peg in centre ×3, Jaadui Varg ×3, Khiskao 22/34/56), all 10 games × 4 languages load with no errors/empty text.
- [x] **`/games/nadi-paar/` Nadi Paar** (river-crossing puzzle, user asked) — L1 kisan + sher/bakri/ghaas (boat: kisan + 1, only kisan rows; min 7), L2 Papa + 2 kids (boat: Papa alone or ≤2 kids; min 5), L3 3 sipahi + 3 chor (boat 2; thieves may not outnumber guards on a bank; min 11). Tap to board/unboard, "Paar karo", 💡 Hint = BFS solver (shortest path from the current state), stars by moves vs min, levels unlock in order (`np-*` keys), WhatsApp share. Tested: hint-only play reaches 7/5/11. To add a level: `LEVELS` entry with items, min, fits(), rows(), wrong() + rules text in 4 languages. CACHE `ng-nadi-paar-v1`.
- [x] **`/games/quiz/` Bharat Quiz** — daily 10 questions (same set for everyone, seeded by IST day, #1 = 15 Nov 2026), **10 s per question** (user asked), score = 10 + whole seconds left (max 200); fact after every answer; practice by topic (7 categories); daily played once (`bq-daily`), best score; challenge link `?from=&score=` (names redacted in GA). Questions in `questions.js` (60, all 4 languages, right answer listed first, settled facts only) — add more to keep daily sets fresh. CACHE `ng-quiz-v1` (caches questions.js too).
- [x] **`/games/shabd/` Aaj ka Shabd** — daily 5-letter word, 6 tries; modes "Hindi shabd" (97 Hindi words in Roman letters, each with Devanagari + English meaning shown after the game) and "English words" (119). Same word for everyone, changes at midnight IST; #1 = 15 Nov 2026 (`EPOCH`); order = seeded shuffle, list repeats after its length (~3 months) → **add words before Feb 2027**. Practice mode (random). Colours 🟩 ok / 🟧 near / ⬛ no, share grid via WhatsApp/native share (word never shown). Stats + streak per mode in localStorage (`sh-*`), today's board restored on reload. Sound on with 🔇. CACHE `ng-shabd-v1`. Any 5 letters accepted (no dictionary check, on purpose: Roman Hindi spellings vary).

## 15 Nov 2026: Google Analytics + where things are
- [x] **Google Analytics** (GA4 account "NextGrade", property "NextGrade site", **G-NJ43J91EBJ**): `GA_ID` in build.mjs, tag injected right after `<head>` on every built page (260). Privacy policy "Visitor statistics" mentions it (cookies, opt-out). Prerender blocks GA hosts.
- ✅ (redaction ON + verified 15 Nov: names show as "(redacted)") **Names in share links:** wish/game links carry names (`?from=`, `?to=`, `?with=`, `?d=`, `?m=`, `?score=`). This GA tag ignores `page_location` overrides (tested), so the fix is in GA: Admin → Data streams → NextGrade site → **Redact data** → URL query parameters = `from, to, with, d, m, score`. **Don't push the GA tag live until that is on** (check: a local load of `/celebrate/birthday/?to=X&from=Y` must send `dl` without the names).
- Cloudflare Web Analytics stays too (visits/pages, no users). Read it via API: wrangler OAuth token, account "Nazim" (not "Darkroom"), GraphQL `rumPageloadEventsAdaptiveGroups`. 14 Nov: 110 views / 40 visits; 15 Nov: ~610 views mostly a US desktop crawler, ~60 India mobile, ~20 from Facebook.
- Hisab Kitab (repo `~/www/hisab`, own TASK.md): GA **G-0T71BBL3QT** live since 15 Nov (hk-v22); delete-confirm row fix (hk-v21).
- Promo media (outside this repo): `~/www/videos/` — Hisab Kitab videos, 6 wish Reels (`wishes/reels/`, scripts capture.js/compose.js), post texts `POSTS.md`.
- Next ideas (not started): Facebook + native "📲 Share" buttons on wish/festival pages; Anniversary / Good Night / Congratulations wishes; Good Morning reel per weekday.

## 15 Nov 2026: Hisab Kitab video page
- [x] `/apps/hisab-kitab/` (4 languages; text in `src/hisab-video.mjs`, page in build.mjs after Apps): 80 s demo video `src/static/media/hisab-kitab.mp4` (+ poster), "App kholiye", share box (`assets/video-share.js`): "Video share" sends the mp4 file via the phone share sheet with the app link as text (falls back to text share / WhatsApp), WhatsApp text, copy. Steps, why, FAQ (FAQPage + VideoObject JSON-LD). Button on /apps/.
- Video source + scripts: `~/www/videos/hisab-kitab/` (capture.js / compose.js; Hindi voice-over via macOS "Lekha"). To change the video: rebuild there, copy over `src/static/media/hisab-kitab.mp4`.

## 15 Nov 2026: prerender for AdSense
- [x] Game + animated-wish pages (`/celebrate/*`, `/games/*`, 16 pages) filled all their text with JS, so their HTML had only 11–35 words (thin content risk for AdSense). New `scripts/prerender.mjs` runs at the end of `node build.mjs`: opens each page in headless Chrome (`?lang=hi`, throwaway profile, ad + Cloudflare beacon hosts blocked) and writes the text JS puts into empty, visible elements (by `id` or `data-i18n`) back into `docs/`. Now 163–404 words in the HTML. Checked: text seen by visitors in en/hi/bn is identical before/after (no doubling); the page's JS still fills its own language.
- Needs Google Chrome on the build machine (or `CHROME_PATH`); without it the build only warns and skips.
- New game/wish pages: nothing to do, they are picked up automatically if their text goes into empty elements.
- Stories (260–300 words, have `seekh`) left as they are.

## Status, 14 Nov 2026 (evening): RESUME HERE
Site: **~162 pages**, all in 4 languages. Everything below is live (pushed to main → GitHub Pages).

**Done today (14 Nov)**
- [x] `/kahani/` — 10 bedtime stories × 4 languages, read-aloud, night mode, sleep timer.
- [x] `/islamic-calendar/` — today's Hijri date (browser, Umm al-Qura), 12 months, facts, upcoming dates (update yearly). Rajab Mubarak wish page.
- [x] Animated name wishes under `/celebrate/<slug>/`:
  - `shaadi-mubarak` — fireworks, crackers, flowers, own dhol+shehnai tune (OFF until "🥁 Band-baaja suno"). Standalone page.
  - `jumma-mubarak` — masjid, moon, lanterns; custom dua `?d=`; dua read aloud only on "🗣️ Dua suno"; NO music/ambient. Standalone page.
  - `gurpurab` (24 Nov 2026) — Gurdwara, full moon, Nishan Sahib, diyas. On the engine.
  - `good-morning` — sunrise, birds, clouds, sunflowers, weekday greeting, daily-changing message. On the engine.
  - Shared engine `celebrate/engine.js` + `engine.css` (see "Animated wishes engine" below). Register pages in the `CELEBRATE` list in build.mjs.
- [x] Game `/games/morning-exercise/` — **Subah ka 2-Minute Challenge**: 8 moves × **15 s each** (user asked), 2 s rest, Easy/Normal, cartoon coach, streak + badges, optional voice coach, share box under the game (WhatsApp / copy link / native share) + share & copy on the finish screen.
- Rules from the user today: **sound only in games** (games: sound/voice ON by default with a mute/toggle); **everywhere else sound is opt-in via a button** (wishes, stories, Shaadi baaja) — nothing auto-plays; Jumma: no music; animated pages must look attractive.

- [x] `/celebrate/christmas/` (14 Nov, later) — snowfall, Christmas tree whose lights switch on one by one, glowing star, gifts, snowy houses with roof lights, Santa's sleigh + 2 reindeer crossing the moon every ~7 s. On the engine; card on Home+Wishes, button on the Christmas festival page (4 languages); links to the Christmas game.

- [x] `/celebrate/new-year/` (14 Nov) — city skyline whose windows light up, 5 kinds of fireworks (peony, ring, willow, crackle, two-colour), opening finale + confetti, year auto (Jul–Dec → next year). On the engine; card, button on the New Year festival page, links to the Fireworks Pop game.


**AdSense readiness pass (14 Nov, later)**
- [x] New logo/favicon (N + up-arrow + sparkle): `src/static/favicon.svg`, `favicon.ico`, `icons/` (192/512/maskable/apple-touch), manifest icons, `og-image.jpg` 1200×630 + `summary_large_image` on every page incl. /celebrate/. Header logo = `<img class="logo-mark">` + Next<b>Grade</b>.
- [x] About page (4 langs) now ~400 words: what's on the site, how we write (own words, cross-checked, respectful), ads disclosure, corrections. Contact ~170 words: what to write about, India-based, email only. Games + Apps index got `more` sections (how to play, kid-safe, offline; why apps, data on device). Organization JSON-LD with logo on home; publisher logo on articles.
- Audit: 0 broken internal links; every page has the AdSense tag; ads.txt/robots/sitemap OK; JS pages (games, /celebrate/) render ~270–460 words.
- User side while review runs: don't change the AdSense code/ads.txt; in Search Console → Sitemaps, resubmit `sitemap.xml` (now ~165 URLs) and use URL Inspection → "Request indexing" on home, /festivals/, /kahani/, /wishes/; share a few pages so there is some real traffic. If rejected for "low value content": add 10 more stories + longer festival pages, then re-apply.

- [x] 10 more stories (14 Nov) in `src/stories-more.mjs` (pushed onto `stories` in stories.mjs): Lomdi aur Angoor, Lomdi aur Kauwa, Sheikh Chilli ka Sapna, Shehar mein Kitne Kauwe (Akbar-Birbal), Tenali Raman ki Billi, Bhediya Aaya, Topiwala aur Bandar, Cheenti aur Kabootar, Chatur Khargosh aur Sher (Panchatantra), Bandaron ka Raja aur Pul (Jataka). Third batch in `src/stories-more2.mjs`: Vikram-Betaal (Sabse komal rani), Sher banane wale (Panchatantra), Chidiya ka daana (dadi-nani), Chidiya aur haathi, Birbal ki khichdi, Tenali ka ghoda, Baatooni kachhua, Baap-beta-gadha, Kisaan ka khazaana, Sone ka hiran (Jataka). Now 30 stories × 4 languages; site 244 pages. Read-aloud: sentence-by-sentence, on-device voice first, rate 0.78.

- [x] **Chhath Puja (14 Nov, festival 13–16 Nov 2026)** — guide `/festivals/chhath-puja/` (festivals.mjs + en/hinglish/bn; 4 days, thekua/soop/kosi, FAQ with 2026 dates), animated wish `/celebrate/chhath-puja/` (sunrise before noon = Usha Arghya, sunset after = Sandhya Arghya; vratis raise soops, floating diyas, kosi), game `/games/chhath/` "Chhath Ghat" (5 dips on a timing bar → arghya when the sun is fully up → catch thekua/fruit in the soop 20 s; bells + splashes, sound on with mute; CACHE ng-chhath-v1). Update dates yearly.
- [x] **Home Zumba `/games/zumba/` (14 Nov, user asked)** — women's home dance workout on the morning-exercise pattern: 8 moves (step touch, salsa, merengue march, punch up, knee lift, side shuffle, hip circles, cool down), Normal 30 s / Easy 20 s each + 3 s water break; our own WebAudio dance loop at 124 BPM (dembow beat, bass, chords, melody) — music on by default with 🔊 mute; voice coach on by default; cartoon lady (sports top, leggings, ponytail, bindi) whose `fit` goes 0 → 1 with move progress (fuller → trim), Fit-o-meter, before/after picture on the finish screen with a note that it's only motivation; streak in localStorage `zb-days`; CACHE ng-zumba-v1. Wording stays positive ("fit ho rahi ho"), never 'moti'.

- [x] **Read-aloud fix everywhere (14 Nov):** user's Chrome stayed silent in Hindi (Hinglish/en-IN fine). New shared `src/assets/voice.js` (`NGVoice.play(pieces, {lang, rate, onState, onVoice, onFail})`): sentence by sentence, watchdog per sentence (no start in 2.6 s / ends at once = silent → next voice), order = remembered good voice → on-device → online → lang-only; remembers good/bad voice in localStorage `ng-voice-<lang>` / `ng-voice-bad-<lang>`. Used by stories (status line shows `🔊 <voice>` or the failure report), all engine wishes (engine v5 + voice.js), Jumma, morning-exercise (sw v5) and zumba (sw v2).

- [x] **Birthday animated wish `/celebrate/birthday/` (14 Nov)** — bunting, floating balloons, two-tier cake whose 5 candles blow out ~4 s after opening (smoke) then a confetti burst and new balloons rise; 5 messages × 4 languages; card on Home/Wishes, button on /wishes/birthday/, links to the birthday card maker. No sound except the Listen button.

- [x] **Lohri + Makar Sankranti (14 Nov, for 13–15 Jan)** — `/celebrate/lohri/` (night bonfire with layered flames, sparks, bhangra dancers, rewri/popcorn tossed in; Punjabi top line), `/celebrate/makar-sankranti/` (deep-blue sky, kites below the text, clouds, birds, rooftops; Marathi "tilgul ghya" top line; Bengali = Poush Sankranti/pithe-puli); game `/games/patang/` "Patang Udao / Kite Fight" (steer kite, cut others' strings +20, golden +50, combos ×3, 3 kites, enemies harmless while climbing and can only cut the top part of your string, laddoos +5, birds −10, 60 s, manjha safety box; CACHE ng-patang-v1). Cards + festival buttons + sitemap.

**PLANS (user, 14 Nov: "abhi time hai, plans mein rakho" — don't start these unless asked; start each ~2–3 weeks before its date):**
| Start by | Item | Ready before |
|---|---|---|
| ~15 Dec | 🌙 Shab-e-Miraj page + animated wish | ~5 Jan 2027 (moon-dependent, confirm) |
| ~1 Jan | 🌙 Shab-e-Barat page + animated wish | ~23 Jan 2027 |
| ~5 Jan | 🇮🇳 Republic Day animated wish + quiz/game | 26 Jan |
| ~20 Jan | 🌙 Ramzan series (Sehri/Iftar wishes, daily duas), Eidi lifafa + Eidi game, Eid animated wish | Ramzan ~8 Feb, Eid ~9–10 Mar 2027 |
| ~10 Feb | 🎨 Holi animated wish + colours game | Holi (check 2027 date) |
| anytime | 🧒 Bachpan "Yaad hai?" cards, 90s quiz, old games; more stories (Vikram-Betaal, dadi-nani, Jataka) | — |
| anytime | Anniversary / Good Night / Congratulations animated wishes; move Shaadi & Jumma onto the engine | — |
| ✅ done 14 Nov | Cloudflare Web Analytics LIVE: token in `CF_BEACON` (build.mjs), beacon injected into every HTML page at build; Cloudflare site set to "Enable with JS Snippet installation" (proxy is off, so automatic injection can't work). Dashboard: Cloudflare → Observability → Analytics → Web analytics → nextgrade.in | — |
- Waiting on user: confirm Hindi read-aloud works after Chrome relaunch; resubmit sitemap in Search Console; AdSense review result (2–4 weeks from 14 Nov).

---

## Status, 13 Nov 2026 (night): resume here

**Done**
- [x] AWS (personal account 582599081766) shut down to stop the bill. ERP data backed up in the private repo `Nazimkhan1/school-erp-backup`. All bills paid, ₹0 due. One small bill for 1–13 Nov usage comes on 1 Dec.
- [x] Cloudflare: root + `www` → GitHub Pages. Deleted `dev`, `metabase` (pointed at a released AWS IP), `uat`, the ACM validation record and `email` (Mailgun tracking).
- [x] Site live with 21 pages:
  - Home
  - Festivals list + 12 guides in Hindi + English: Christmas, New Year, Lohri, Makar Sankranti, Republic Day, Vasant Panchami, Maha Shivratri, Holi, Eid ul-Fitr, Ram Navami, Raksha Bandhan, Diwali
  - Wish Card Maker (canvas, download/share, nothing uploaded)
  - Apps (Hisab Kitab), About, Contact, Privacy Policy (with AdSense cookie text), Terms, Disclaimer, 404
  - `sitemap.xml`, `robots.txt`, `ads.txt`, `CNAME`

**User to do (in this order)**
1. [x] Email Routing (14 Nov): `contact@nextgrade.in` → the user's Gmail, Active. Mailgun MX + SPF removed; Cloudflare MX route1-3 + SPF `include:_spf.mx.cloudflare.net`.
2. [x] Google Search Console (14 Nov): Domain property `nextgrade.in` verified (TXT `google-site-verification=…` in Cloudflare — never delete it). Sitemap submitted: Success, 27 pages.
3. [x] AdSense (14 Nov): site `nextgrade.in` verified with the code snippet, **review requested** ("Getting ready"). Payments info already done. Wait 2–4 weeks; keep the site up, never remove the AdSense code / ads.txt. Auto ads stay off until approval.
4. [ ] Never click your own ads, and don't ask anyone else to.

---

## Decided 14 Nov 2026
- **Folders, not subdomains:** new games, wishes, kahaniyan etc. go into this repo as `nextgrade.in/<folder>/` (e.g. `/games/christmas/`). Subdomains only for apps that keep user data in the browser or use Google login (Hisab Kitab), so ad scripts on nextgrade.in never share storage with that data.
- [x] Christmas game moved to **https://nextgrade.in/games/christmas/** (source `src/static/games/christmas/`: own index.html, sw.js scope `/games/christmas/`, manifest, icons; bump `CACHE` in its sw.js after edits). New `/games/` page + "Games" nav + home section, list in `src/games.mjs`. `christmas.nextgrade.in` (repo `Nazimkhan1/christmas`) is now only a redirect keeping `?from=&score=&lang=`; its sw.js clears old caches. Best scores saved under the old address don't carry over (fine).
- How to add a game now: put it in `src/static/games/<slug>/`, add an entry to `src/games.mjs`, `node build.mjs`, push. No DNS, no new repo.

## Done 14 Nov 2026
- [x] Christmas game live code: repo `Nazimkhan1/christmas` (`~/www/christmas-game`), Pages + CNAME `christmas.nextgrade.in`; user added the Cloudflare CNAME. Listed first on Home/Apps.
- [x] All-year wishes live: `/wishes/` + Good Morning, Birthday, Anniversary, Jumma Mubarak (also in the Wish Card Maker); "Wishes" in the nav; home section "रोज़ की शुभकामनाएँ".
- [x] Name share on every wish and festival page: `?from=<name>` banner + "अपना विश बनाएं" box (WhatsApp / copy link) in `src/assets/site.js`.
- [x] Guru Nanak Jayanti guide added (13 festivals now). Site: 27 pages.
- [x] Christmas game in 4 languages (Hinglish, हिंदी, English, বাংলা) with a language menu; live at https://christmas.nextgrade.in
- [x] **Whole site in 4 languages (14 Nov):** Hindi at `/`, English `/en/`, Hinglish `/hinglish/`, বাংলা `/bn/` (104 pages). Content: Hindi in `src/festivals.mjs` + `src/wishes.mjs`; others in `src/i18n/<lang>.mjs` (same slugs); all interface text in `src/i18n/ui.mjs`. hreflang + x-default on every page, 🌐 language dropdown in the header, per-language card data `assets/cards.<lang>.js`. Bengali pages add Bengal customs (Dol, Kali Puja, Poush Sankranti, Saraswati Puja, Park Street, Tagore's 1905 Rakhi). Policy pages stay one version (English + Hindi summary).
- **Adding a festival/wish now = 4 entries** (Hindi file + en/hinglish/bn). A language whose file lacks the slug will crash the build — add all four together.
- CSS/JS links carry `?v=<build id>` so browsers never mix new HTML with an old stylesheet.

## Older notes (14 Nov morning plan, now done)

### A. Christmas game at `christmas.nextgrade.in` (user asked for this first)
"Santa ke Gift Pakdo 🎁" — catch-the-gifts game, live well before 20 Dec.
- Folder: `~/www/christmas-game` (git init done, **only icons made so far**: `icons/icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png`). No game code yet.
- Plan, agreed with the user:
  - Single `index.html` (plain HTML/CSS/JS + canvas, like Hisab Kitab) + `manifest.json` + `sw.js` (offline, installable) + `CNAME` = `christmas.nextgrade.in`
  - Santa's sleigh 🛷 at the bottom, moved by finger / mouse / arrow keys; catch 🎁 +10, ⭐ +25, 🍬 +5; avoid 🪨 coal −15; 45-second round, speed rises; snowfall background; mute toggle
  - Start screen: optional name. End screen: score, best score (localStorage on that phone only), "Challenge bhejo" → WhatsApp text "<name> ne <score> points banaye, kya aap hara sakte ho?" + link `?from=<name>&score=<n>`; opening that link shows the challenge on top. Name only in the link (shown with textContent, max 30 chars), nothing stored on a server.
  - Below the game: how to play, a short Christmas note + link to https://nextgrade.in/festivals/christmas/, links to nextgrade.in Privacy/Terms
  - AdSense tag in `<head>` (same publisher); no ad over the game area
- Hosting steps: new public repo `Nazimkhan1/christmas` → Pages from `main` root, custom domain `christmas.nextgrade.in`, Enforce HTTPS. **User adds in Cloudflare:** `christmas` CNAME → `nazimkhan1.github.io`, DNS only. Then add it to `src/apps.mjs` here, rebuild, push.

### B. All-year wishes + name share link (content written, not wired yet)
- `src/wishes.mjs` is written: Good Morning, Birthday, Anniversary, Jumma Mubarak (intro, write-up, 8–10 Hindi + 4–5 English wishes, FAQ each). **`build.mjs` does not use it yet.**
- To do: `/wishes/` index + `/wishes/<slug>/` pages; a "Wishes" nav link; home section "Roz ki shubhkamnayein"; add them to the Wish Card Maker list; sitemap.
- Name share feature for wish **and** festival pages: `?from=Rahul` shows "Rahul ki taraf se aapko <greeting>" at the top (textContent only); an "Apna wish banao" box (your name → new link → WhatsApp share `https://wa.me/?text=...`). Put the JS in `src/assets/site.js`.

### C. Guru Nanak Jayanti guide (Kartik Purnima, coming soon)
- Add to `src/festivals.mjs`: Guru Nanak Dev ji's Prakash Parv / Gurpurab; born 1469 at Rai Bhoi di Talwandi (now Nankana Sahib, Pakistan); Akhand Path (48-hour reading of Guru Granth Sahib), Prabhat Pheri, Nagar Kirtan led by the Panj Pyare, langar. Date: Kartik Purnima only (no fixed date).

---

## Animated wishes engine (14 Nov)
- `src/static/celebrate/engine.js` + `engine.css`: a page sets `window.CELEBRATE = {base, key, top, gateEmoji, partner, T:{lang:{title, gate(f), hello(to), from(f), defaultTo, msgs[], makeH, makeP, toLabel, fromLabel, toPh, fromPh, customPh, share(to,f,url), aboutH, about[], list[], aboutNote, links[[label,path]], listen?}}, scene:{resize(S), draw(ctx,S,now,dt), start?}}` and loads the engine. Engine does envelope, message, read-aloud, custom text `?d=`, maker, WhatsApp, 4 languages. Bump `?v=` on engine links after engine edits.
- Register each page in `CELEBRATE` list in build.mjs (cards on Home+Wishes, button on linked festival/wish page, sitemap).
- [x] Gurpurab `/celebrate/gurpurab/` (24 Nov 2026) on the engine.
- [x] Good Morning `/celebrate/good-morning/` (sunrise, birds, clouds, sunflowers; weekday greeting; `dailyDefault` = message changes daily).
- [x] Morning exercise game `/games/morning-exercise/` (14 Nov): 8 moves with our own stick-figure coach (IK pose engine, MOVES table), Easy 3 min / Normal 5 min, rest 5 s, ring timer, cheers/halfway toasts, optional voice coach (off by default), wake lock, streak + 7-day row in localStorage `me-days`, badges 1/3/7/14/21/30, WhatsApp challenge `?from=- Pipeline (date order): morning exercise/motivation game (user asked 14 Nov) → s=`, health disclaimer, PWA (CACHE ng-morning-v1).
- [x] Christmas `/celebrate/christmas/` (14 Nov) on the engine.
- [x] New Year `/celebrate/new-year/` (14 Nov) on the engine.
- Pipeline: see the PLANS table in the 14 Nov status at the top.

## [x] Animated "Jumma Mubarak" wish — LIVE 14 Nov at /celebrate/jumma-mubarak/
- Weekly share driver. Masjid silhouette + crescent + lanterns + rising light, names `?to=&from=&m=0-4&lang=`, NO music (user confirmed); NO ambient sound either (user removed it 14 Nov) — only the dua read aloud, custom dua `?d=` (max 200 chars, overrides `m`), dua read aloud with phone voice (speechSynthesis, en-IN/hi-IN/bn-IN) on open + "Dua suno" button, Sunnah list (ghusl, Kahf, durood, Asr-Maghrib dua). Card on Home+Wishes, button on /wishes/jumma-mubarak/ and /islamic-calendar/.

## [x] Animated "Shaadi Mubarak" wish — LIVE 14 Nov at /celebrate/shaadi-mubarak/
- Source `src/static/celebrate/shaadi-mubarak/index.html` (standalone, copied as-is). Card on Home + Wishes (`shaadiCard` in build.mjs), in sitemap.
- What it does: link with `?to=&with=&from=&m=&lang=`; opens on a 💌 envelope "X ki taraf se khaas paigaam" → tap → fireworks, ground crackers, falling flowers, an ORIGINAL dhol + shehnai-like tune made with WebAudio (no film songs — copyright), names + message; "Apna wish banao" form → WhatsApp. 4 languages. Names only in the link.
- Same pattern can later cover: birthday, anniversary, Eid, Diwali animated wishes.

## Next: content to build (from MY-PLANS, in priority order)

### 1. All-year wishes (daily traffic) under `/wishes/`
Each page has: a short write-up, 10+ Hindi/Hinglish wishes + English wishes with copy buttons, a name-based share link (`?from=Rahul`, name only in the link, nothing stored), an **"Apna wish banao"** WhatsApp button (`https://wa.me/?text=...`), and the matching card in the Wish Card Maker.
- [ ] Good Morning
- [ ] Birthday
- [ ] Anniversary
- [ ] Jumma Mubarak (every Friday)
- [ ] Later: Good Night, Congratulations, Get Well Soon

### 2. Season deadlines
- [x] Christmas game live (nextgrade.in/games/christmas/), Christmas guide + card in 4 languages
- [x] New Year game "Aatishbaazi Pop / Fireworks Pop" live (14 Nov) at nextgrade.in/games/new-year/: tap rockets, Perfect at the top, golden rocket, combos, 45 s, live countdown to the next 1 January (shows "Happy New Year" in the first week of January), 4 languages, challenge link, PWA (`src/static/games/new-year/`, bump `CACHE` in its sw.js after edits)

### 3. Kahaniyan under `/kahani/` — [x] first 10 live (14 Nov)
- Done: `src/stories.mjs` (each story has hi/en/hinglish/bn in one entry), `/kahani/` + story pages in 4 languages, "Kahaniyan" in the nav, home section. Story page: 🔊 read aloud (browser speechSynthesis; voices hi-IN / en-IN / bn-IN — Hinglish uses en-IN; message if the phone has no voice), 🌙 night mode (remembered), ⏲️ sleep timer 5/10/15 min → stops voice + black "Good night" screen, prev/next, WhatsApp share. Stories: Pyaasa Kauwa, Kachhua-Khargosh, Bandar-Magarmachh, Sher-Chooha, Akbar-Birbal lakeer, Tenali Raman aur chor, Mulla Nasruddin ke kapde, Laalchi Kutta, Kabootar aur jaal, Sone ka anda.
- Next: 10 more (Jataka, Vikram-Betaal, Sheikh Chilli, dadi-nani, more Akbar-Birbal/Tenali), maybe a "story of the night" card on home
- [ ] 5–10 short moral stories to start, 2–3 minutes each, written in our own words: Panchatantra, Jataka, Akbar-Birbal, Tenali Raman, Mulla Nasruddin, Sheikh Chilli, Vikram-Betaal, dadi-nani ki kahani
- [ ] Each story: "Seekh" (the moral), a WhatsApp share button, an "Agli kahani" link
- [ ] Bedtime stories for kids (searched every night)
- ⚠️ No copying from books or other websites; modern authors' stories are copyrighted

### 4. Islamic pages (see `MY-PLANS/festival-wishes/ISLAMIC-CALENDAR.md`) — [x] calendar + Rajab live (14 Nov)
- Done: `/islamic-calendar/` in 4 languages (`src/islamic.mjs` + `assets/islamic.js`): today's Hijri date in the browser (Intl Umm al-Qura; note that India is often a day behind), meaning of this month, table of 12 months (Arabic + meaning + special days), 8 old facts, upcoming dates table (**update each year**), links to Jumma/Rajab/Eid. Card on Home + Wishes. Rajab Mubarak wish page (`wishes.mjs` + en/hinglish/bn).
- Next: Shab-e-Miraj, Shab-e-Barat wish pages (before ~5 Jan / ~23 Jan), Ramzan series before ~8 Feb, Eidi lifafa + game before Eid (~9-10 Mar).
- [ ] Rajab, Shab-e-Miraj, Shab-e-Barat, Ramzan series, Eid ul-Adha, Islamic New Year, "Aaj ki Islami tareekh"
- Write carefully from authentic sources, in a respectful tone. Dates depend on moon sighting.

### 5. Bachpan ki yaadein (see `MY-PLANS/festival-wishes/BACHPAN-KI-YAADEIN.md`)
- [ ] "Yaad hai?" cards, a 90s quiz, old games and how to play them, then-vs-now prices

### 6. Small games and quizzes (as `/games/<slug>/` folders — see HOW TO 2; schedule them, one per day)
- [ ] Light the diyas, Holi colours, Eidi game, catch the gifts, rakhi design; a score plus a challenge link
- [ ] "Aap kaunsi mithai ho?" quiz with a shareable result card

### Site improvements
- [ ] Hindi / Hinglish language switch where it helps (the plans also mention Urdu for Eid)
- [ ] Open Graph image per page (a better WhatsApp link preview)
- [ ] Add more festivals: Valentine's Day, Navratri, Dussehra, Janmashtami, Ganesh Chaturthi, Chhath, Guru Nanak Jayanti, Eid ul-Adha, Muharram, Onam, Pongal, Baisakhi
- [ ] After AdSense approval: check that Auto ads don't cover the card maker or wish lists

---

## How to add a new app (any idea, like Hisab Kitab)
1. Build the app in its own repo (plain HTML/CSS/JS PWA, like `Nazimkhan1/hisab`), with a `CNAME` file such as `holi.nextgrade.in`.
2. GitHub repo → Settings → Pages → deploy from `main`, custom domain the same as the CNAME, Enforce HTTPS. If the certificate doesn't start, remove the custom domain and add it again.
3. Cloudflare DNS: `holi` CNAME → `nazimkhan1.github.io`, **DNS only**.
4. Add the app to `src/apps.mjs` here, run `node build.mjs`, commit and push. Its card appears on Home and Apps.
5. Add the AdSense tag in its `<head>` (same publisher id). The root domain's approval covers subdomains.

## Content rules (from the plans)
- ❌ No fake prizes / "lucky winner" / spin-and-win, no clickbait, no collecting phone numbers or personal data
- ❌ No copied text, no copyrighted TV/cartoon/song/logo content
- ✅ Respect every faith; use the correct greeting for each festival
- ✅ Lunar-calendar festivals: give the month and tithi, not a fixed date; tell readers to check the local panchang

## Sound rule (user, 14 Nov)
- Sound is ALWAYS optional on wish pages: nothing plays by itself. Voice reading only on the "🗣️ Suno" button; Shaadi band-baaja only on "🥁 Band-baaja suno" (off by default). Jumma: no music/ambient at all.

---

## Free tools section /tools/ (17 Nov 2026, user: "nextgrade.in/tools/ scheduled")
- 4 tools from the **private repo github.com/Nazimkhan1/nextgrade-tools** (self-contained, run in the browser, photos/documents never uploaded): copied into `src/static/tools/<slug>/` (README dropped) with the site's AdSense tag, canonical, footer links (Tools, About, Contact, Privacy, Terms) and the brand linking to /tools/. List + 4-language names/descriptions: `src/tools.mjs`.
- Scheduled with `'tool:<slug>'` in `src/releases.mjs` (evergreen, after the festival pages, Tue + Fri): **Fri 19 Feb passport-photo, Tue 23 Feb doc-scanner, Fri 26 Feb bg-remover, Tue 2 Mar hair-tryon**. Move a date earlier to publish sooner.
- **Until the first tool is live nothing changes on the site**: no /tools/ page, no "Tools" menu link, no new Privacy Policy paragraph (all three appear automatically with the first live tool). Held tools are removed from docs/ and links to them rewritten.
- prerender: now also walks /tools/ (if present), reads `data-t` keys, and serves .mjs/.wasm with the right types (the module-based tools rendered 0 words before). Words added: 237–303 per tool.
- **To update a tool:** change it in nextgrade-tools (branch → main), then copy `<slug>/` again into `src/static/tools/` (keep the AdSense/canonical/footer edits; the copy script used: scratch `ng/step3.py` logic) and bump that tool's `CACHE` in its sw.js.
- Size: the tools add ~110 MB to the repo (AI models, OpenCV).
- Not yet tested on a real phone.

## Form Helper tool (18 Nov 2026)
- `tool:form-helper` → **Fri 5 Mar 2027** (after hair-tryon on 2 Mar). Exam form photo / signature / thumb / declaration resizer (SSC, UPSC, IBPS-SBI, NTA presets + custom), exact px + KB range, signature clean-up. No AI library (~60 KB). Source: nextgrade-tools `form-helper/` (main 2547b2e); copied with the same AdSense/canonical/footer edits.
- Privacy Policy tools paragraph now also names "exam form photo and signature resizer" (shows only once a tool is live).
- Preview check (RELEASE_TODAY=2027-03-05): listed on /tools/, in sitemap, prerender +516 words. Today: no /tools/, nothing visible.
- Before it goes live: re-check the exam sizes against the latest SSC / UPSC / IBPS / NTA notices.

## Maha Shivratri, Eid Mubarak, Holi animated wishes (18 Nov 2026)
- New celebrate pages: `maha-shivratri` (Shivling under Kailash, abhishek drops, bel leaves, diyas, trishul + damru), `eid-mubarak` (Eid crescent sighted over a masjid, swinging fanoos, gold sparkles; Urdu top line), `holi` (gulal bursts, pichkari streams, balloons, thali of gulal). 4 languages, same engine as the other wishes; each also adds a button on its festival page (/festivals/maha-shivratri/, /festivals/eid-ul-fitr/, /festivals/holi/) once live.
- Schedule (festival pages first, so the tools moved back): Shivratri Fri 5 Feb, Eid Tue 9 Feb, Holi Fri 19 Feb 2027; tools: passport 23 Feb, doc-scanner 26 Feb, bg-remover 2 Mar, hair-tryon 5 Mar, form-helper 9 Mar; then story:mulla-ki-degchi 12 Mar, game:kanche 16 Mar.
- Checked in a preview build (RELEASE_TODAY=2027-03-16): all three play with no errors in Hinglish and Bengali; prerender +335–355 words each.

## Kahani SEO content (18 Nov 2026)
- Every story page now also has "About <source>" (a short note on Panchatantra / Jataka / Aesop / Akbar-Birbal / Tenali Raman / Mulla Nasruddin / Sheikh Chilli / Vikram-Betaal / folk tale / grandma's tale) and a 3-question FAQ (moral, where it comes from, reading time + age) with FAQPage JSON-LD. Source: `src/story-info.mjs`, built from each story's own data, so new stories get it automatically (add a SOURCE_INFO entry for a new source).
- Pyasa Kauwa (en): 335 → 501 words. Page structure, nav and ads unchanged.

## Gilli-Danda game (18 Nov 2026)
- `game:gilli-danda` → **Fri 19 Mar 2027** (after Kanche on 16 Mar). `src/static/games/gilli-danda/`: tap 1 flips the gilli (timing bar, green zone), tap 2 strikes it in the air; hit while rising = high shot (far, but fielders get time), while falling = flat shot. Score in danda lengths (1 danda = 0.6 m), 3 lives (caught / dropped / missed), best score saved, WhatsApp challenge, 4 languages, no music, offline sw.
- Balance (bot, perfect timing): flat shots ~36 danda, caught 29%; high shots ~75 danda, caught 64%. Fielders: 1 kid, a second after 4 hits; off-screen fielders shown as a marker with their distance.
- Preview (RELEASE_TODAY=2027-03-19): on /games/ and in the sitemap, prerender +449 words. Not on playninja.co's list.

## Pitthu (Lagori / Seven Stones) game + Gilli-Danda SEO (18 Nov 2026)
- `game:pitthu` → **Tue 23 Mar 2027**. `src/static/games/pitthu/`: pull-and-release the ball to knock the pile down (3 throws), then tap the stones biggest → smallest to rebuild while the other side throws: a red ring warns, tap "Duck!" (stays down until the ball passes). Time bar per round; each round adds a stone, faster throws, shorter warnings. 3 lives (hit / time up / three misses), best score, WhatsApp challenge, 4 languages, no music, offline sw.
- SEO: keyword title ("Pitthu Game Online (Lagori / Seven Stones)"), VideoGame JSON-LD with alternateName, FAQPage JSON-LD + visible FAQ, rules section, state-wise names. Gilli-Danda got the same: keyword title/description, FAQ section + FAQPage JSON-LD.
- Bot tests: a human-paced bot (650 ms per stone) reaches round 5; never ducking ends in round 3. Not on playninja.co's list.

## Form Helper exam pages (18 Nov 2026, SEO)
- `/tools/form-helper/ssc/`, `/upsc/`, `/bank/`, `/neet/`: the same app with that exam pre-selected, plus its own title/description (e.g. "SSC Photo & Signature Resize Online — 20–50 KB photo, 10–20 KB signature"), H1, intro and an exam info section in 4 languages; ~565 words each. The size table on every page links to the exam pages. They go live with `tool:form-helper` (9 Mar 2027) and are in the sitemap (`pages` in src/tools.mjs).
- Made in nextgrade-tools by `form-helper/build-exam-pages.py`; copied with **`python3 scripts/copy-tool.py form-helper`** (new, replaces the scratch step3.py: handles sub-pages, adds canonical/AdSense/brand/footer). prerender now also walks tool sub-pages.

## Release lines per category (18 Nov 2026, user's rule)
- Replaces "2 pages a week, Tue + Fri, one shared list". Now each category has its **own line** in `src/releases.mjs` (`LINES`), on varied days from a fixed seed (dates never change between builds); lines are independent, so a game and a story can go out the same day: games every 3–6 days (festival games first), stories every 4–7 days, animated wishes on fixed dates before their festival, tools every 3–6 days **after AdSense approval** (set `TOOLS_START`; until then tools are held). A new category = a new LINES entry.
- Result: something new every 1–4 days; games/stories run to 2 Feb 2027, wishes to 19 Feb. Nothing that was held went live early (checked against the old schedule).

## "Festival 2027 kab hai" (18 Nov 2026, traffic plan #1)
- `src/festival-dates.mjs`: dates per festival (next ones), checked against several panchang sites; notes where they differ (Makar Sankranti 14/15 Jan, Eid depends on the moon, Holika Dahan, Chhath 4 days).
- Every festival page (14 × 4 languages): a "📅 Holi 2027 kab hai?" box at the top (date, weekday, days left — refreshed by the daily build), the same question as the first FAQ (FAQPage), and the year in the title ("होली 2027 कब है? तारीख़, महत्व और शुभकामनाएँ").
- New page `/festivals/2027/` (4 languages): month-wise table with links, notes, ItemList JSON-LD; linked from /festivals/ and from each festival box. In the sitemap.
- **To do each year:** add the next year's dates to `DATES` before the current ones pass (lunar festivals move), and change `LIST_YEAR` around November.

## Naam wali image (18 Nov 2026, traffic plan)
- `/naam-wali-image/` hub + one page per occasion: new-year, good-morning, good-night, birthday, christmas, lohri, makar-sankranti, republic-day (× 4 languages, 36 URLs, in the sitemap when live). Keyword h1/titles ("Happy New Year 2027 Image with Name"), FAQ (FAQPage), WebApplication JSON-LD.
- Canvas drawing in `src/assets/naam-image.js`: 24 designs (3 per occasion), all our own drawings; square (WhatsApp) or tall (status); name, message (4 ready per occasion/language or own), "— from"; small "nextgrade.in" credit; download JPG or share. Data/texts: `src/naam-image.mjs`.
- Live on **12 Dec 2026** (`'page:naam-wali-image'` in releases.mjs), before Christmas/New Year. Then the festival pages for those occasions and the Wish Card Maker link to it.

## School speeches (18 Nov 2026, traffic plan)
- `/speech/` hub + `/speech/<slug>/` pages from `src/speeches.mjs`, each scheduled as `'speech:<slug>'`. First: **republic-day → 28 Dec 2026** (26 Jan 2027 = 78th Republic Day).
- Hindi/English: openings, short (Classes 1–4), medium (5–8), long (9–12) speeches, a ~250-word essay, 10 lines, slogans, tips, FAQ (~1,280 words). Hinglish/Bengali: the same without the long speech (~770–940 words). Our own writing; facts checked (Constitution adopted 26 Nov 1949, in force 26 Jan 1950; Dr Rajendra Prasad; Dr Ambedkar; Purna Swaraj 26 Jan 1930; Beating Retreat 29 Jan).
- 🔊 Listen per block (NGVoice, `src/assets/speech.js`), 🖨️ print-friendly CSS. The Republic Day festival page links to it once live.
- Next speeches in TRAFFIC-PLAN.md order: Netaji Jayanti, Holi, Ambedkar Jayanti … 15 August (add to `speeches` + a `'speech:<slug>'` date).
- 18 Nov (later): + `netaji-jayanti` (Parakram Diwas, live **2 Jan 2027**) and `saraswati-puja` (Vasant Panchami 11 Feb 2027, live **15 Jan 2027**; Bengal details: hate-khori, pushpanjali, kul after the puja) in `src/speeches-more.mjs`. The Vasant Panchami festival page links to the Saraswati Puja speech once live. All our own writing.

## Story collection pages (18 Nov 2026, traffic plan)
- `/kahani/panchatantra/`, `/akbar-birbal/`, `/tenali-raman/`, `/jataka/`, `/aesop/`, `/lok-katha/` (folk + grandma's tales) × 4 languages: keyword title ("पंचतंत्र की कहानियाँ — नैतिक शिक्षा वाली छोटी कहानियाँ", "Aesop's Fables for Kids…"), the source intro, the live stories as cards, a "moral of each story" list, ItemList JSON-LD. Defined in `COLLECTIONS` in `src/story-info.mjs`; a collection shows once it has ≥2 live stories, and grows as scheduled stories go live.
- Linked from the /kahani/ index (chips) and from each story's "About <source>" paragraph. Live with the next daily release (content only; no menu change).

## Paheliyan (18 Nov 2026, traffic plan)
- `/paheliyan/` × 4 languages from `src/paheliyan.mjs`: Hindi/Hinglish 24 riddles, English/Bengali 20 each, in 3 groups (easy, fun, brain/maths), tap to see the answer (<details>, so the answers are in the HTML), plus a "riddle of the day" that changes with the daily build. Our own wording (old folk riddles retold + new ones). Linked from /kahani/. Live **25 Nov 2026** (`'page:paheliyan'`). Add more riddles to the lists any time.

## Aam Todo — gulel se (18 Nov 2026)
- `game:aam-todo` → last in the games line (**5 Feb 2027**). `src/static/games/aam-todo/`: pull the slingshot back and release; knock down ripe yellow mangoes, leave green ones; wind (levels 4–6, arrow at the top), swaying branches, a beehive from level 5 (hit = level over, with a "never aim at a beehive" note). 6 levels, stars by stones left, dotted aiming guide that gets shorter each level, WhatsApp challenge, 4 languages, FAQ (FAQPage), facts, safety text; no music; offline sw.
- Bot-tested: every level can be won (levels 1–5 with 3 stars, 6 with 2); fixed a stale "level over" timer that could end the next level.

## Kattam-Katti / Zero-Kaata (18 Nov 2026)
- `game:kattam-katti` → games line (after aam-todo). `src/static/games/kattam-katti/`: tic-tac-toe on a chalk slate (DOM + animated SVG marks, strike line), vs computer — easy (mostly random), medium (wins/blocks most of the time), hard (minimax, never loses) — or 2 players with names; best-of-5 match, first move alternates; 4 languages, tips, facts (255,168 games, OXO 1952), FAQ (FAQPage); no music; offline sw.
- Tested: hard vs 150 random games = 0 losses; 2-player mode; all languages.

## 2 Dec 2026: festival dates are dynamic (user: "yeh dynamic karo")
- [x] `src/panchang.mjs` works out lunar/solar festival dates in the build (Meeus Sun/Moon, Lahiri, New Delhi sunrise; Drik Panchang rules: tithi at sunrise/madhyahna/aparahna/pradosh/nishita, bhadra for Raksha Bandhan, Holika Dahan, sankranti for Lohri/Makar Sankranti/Pongal/Baisakhi, Thiruvonam in Chingam for Onam; Eid = Umm al-Qura + 1 day, "expected").
- `festival-dates.mjs` keeps the hand-checked dates (they always win); upcoming years up to +3 are filled from the calculation, marked `auto`, with year notes (Holika Dahan, Bhogi, Chhath days, Dussehra) rebuilt from computed dates. No more "dates running out" warning.
- Check: `node scripts/test-panchang.mjs` → 75/75 published dates 2024–2027 match (`--show` lists the next years). Known limits: Janmashtami smarta/vaishnava split (2025), eclipse-year Holi (2026) — hand-type such years in DATES.

## 2 Dec 2026: Holidays page for job people (user: "goverment and private holidays for jobs people ke liye ek page" → "banao pages", "layout ek jaisa rakhna home page jaisa")
- [x] `src/holidays.mjs` → `/holidays/<year>/` (4 languages), home-page layout (hero box, badges, tiles, sections, cards). Scheduled `page:holidays` = **Tue 8 Dec 2026**; linked from the Tyohaar menu and home "New and trending" once live.
- Content: DoPT OM F.No. 12/2/2023-JCA (16 Jul 2026) — 17 gazetted + 32 restricted (weekdays computed, checked against the OM: 0 mismatches), offices outside Delhi (14 + 3 of 12), private jobs (state law + company policy, no binding claims), bank note, long weekends worked out from the list (grouped cards, RH days named), FAQ (FAQPage) incl. "Holi 22 or 23 March" (DoPT 23, Drik 22), next-holiday countdown, print.
- New year: add `HOLIDAY_DATA[<year>]` when DoPT publishes (June–July); menu switches to next year from 1 Oct if that list exists.
- Later (plan): state-wise lists, bank holidays by state, .ics download.

## 2 Dec 2026: Items 1–5 (commit b6ff4dd), live on main same day (user: "jo jo kaam aya usko live kar do")
- [x] New Year essay + speech (`src/nibandh.mjs`, `src/speeches-more.mjs`); Makar Sankranti + Lohri essays (`/nibandh/lohri/`, …).
- [x] Birthday wishes by relation (`src/birthday-relations.mjs`) → `/wishes/birthday/<relation>/` (patni, …).
- [x] `/kaise-karein/` guides (`src/kaise-karein.mjs`).
- [x] Bijli bill calculator `/calculator/bijli-bill/` (`src/calculators.mjs`, `src/assets/calc.js`) — plan item D4, done early.
- Note: English festival pages keep their "wishes in Hindi" block — user decided 2 Dec: "jaisa hai waisa rahne do".

## 3 Dec 2026: About page redone (user: "about us page ka content thora badhiya kar do")
- [x] `src/about.mjs`: home-page layout — hero box (badges, lead, live counts as tiles: tools, calculators, stories, essays+speeches, festivals, games; rounded down to 5 with "+", Bengali digits on /bn/), "why we built it", 6 principles (cards), "how we check information" (panchang maths, Eid "expected", DoPT/Income Tax/UIDAI/RBI, yearly re-check), then the older sections from `ui.mjs` (how we write, data, what you'll find, ads), "Who runs NextGrade" = NextGrade team card (user does NOT want their name on the site — see memory), AI-use note in "how we check", "for Indians everywhere" badge + NRI paragraph, corrections + contact button. AboutPage + Organization JSON-LD (areaServed Worldwide, no Person). 4 languages.

## 3 Dec 2026: Privacy / Terms / Disclaimer in every language (user: "footer hindi me content english me q … same terms me v hai … disclaimer me v")
- [x] `src/policies.mjs`: all three pages in hi / en / hinglish / bn at `P(L, path)` (`/privacy-policy/` = Hindi, `/en/privacy-policy/` = English …), each with its own header/footer. Footer links and in-body links (`page()` rewrites `/privacy-policy|terms|disclaimer/` to the page's language) now go to the same-language version.
- Content: the same English policy, translated, plus: kids pages note (Children), tools section links to /tools/; Terms: tools "as is", true information in rent receipt / salary slip / biodata, no fraud; Disclaimer: festivals + Islamic dates, calculators/government guides (not financial/legal advice), health (nuskhe, pranayam, vrat — ask a doctor), ads/links.
- AdSense: the English policy URL is now https://nextgrade.in/en/privacy-policy/ (the old URL is the Hindi version; both say the same).
- [x] A2 (first step): every RTO code page (hi + en) gets 4 more FAQs in the page and FAQPage JSON-LD: where the RTO office is, other codes of the same office/area, how to look up a vehicle (parivahan / mParivahan, owner masked), driving in another state (12 months → NOC + re-registration, BH series). ~190 → ~350 words. Next: after ~3 months of Search Console data, enrich top codes and noindex codes with no impressions.

## 4 Dec 2026: Anniversary wishes — romantic + more text (user: "anniversary wishes me thora romantic wala wishes v likhna", "wishes ka content thora badha dena")
- `src/wish-pairs.mjs` anniversary: 4 new groups — ❤️ wife ke liye romantic (8), 💖 husband ke liye romantic (8), 🌹 romantic shayari (6), 💌 short romantic status (6). Total pairs 39 → 67; titles now "65+ Romantic…" in all 4 languages.
- `src/wishes.mjs` + `src/i18n/{en,hinglish,bn}.mjs`: longer intro, 2–3 more tip paragraphs (personal memory, timing, elders vs partner), more romantic wishes, new FAQs (wife ko romantic wish, husband ke liye kya likhein, pehli saalgirah).
- Existing page, so no release date; `/wishes/anniversary/` lastmod → 2026-12-04 in build.mjs.
- Next if wanted: same treatment for other wish pages (good-morning, good-night, thank-you…).

## 4 Dec 2026: New Year 2027 wishes page — LIVE (user: "new year wishes aur high trafic wala bana ke live karo")
- New page **/wishes/happy-new-year/** (4 languages), live directly because the user said so (not via releases.mjs). Why: GSC 30 Nov "new year 2027" 491 impr, pos 9.5, 0 clicks.
- 13 groups in `src/wish-pairs.mjs` `'happy-new-year'` (83 Hindi+English pairs): pati/patni, GF/BF, maa-papa, bhai-behan, funny friends, boss/colleagues, customers (shop), teachers/students, advance wishes, 31 Dec goodbye 2026, blessings (all faiths), shayari, status. Plus 10 Hindi + 8 English top wishes = 101 → title "100+".
- Entry is FIRST in `src/wishes.mjs` with `card: 'new-year'`: the page uses the New Year festival card, the "midnight in India" clock (`ny` mode) and the New Year animated wish; it is left out of the Wish Card Maker list (no second New Year choice). **After mid-January: move it down the list** (and the year in the name/texts needs changing for 2028).
- /festivals/new-year/ got a "More for New Year" links block (wishes page, essay, speech); FEST_SEO new-year `updated` 2026-12-04.
- Anniversary description now says 65+ with romantic (was 40+).

## 4 Dec 2026: everything held → LIVE now (user: "jo bana, usko live karo")
- Dates in `src/releases.mjs` set to 2026-12-04 (old date kept in the comment): animated wishes Vasant Panchami, Maha Shivratri, Eid Mubarak, Holi; /time/india/; /namaz-time/ + /ramzan/ world cities; /holidays/2027/; speeches Yuva Diwas, Netaji Jayanti, Shaheed Diwas, Saraswati Puja.
- Still held on purpose: `page:year-in-search-2026` (empty until Google publishes the 2026 lists), `tool:bg-remover` + `tool:hair-tryon` (user's condition: real-phone testing first).

## 5 Dec 2026: Christmas (Search Console fix list #5)
- `/festivals/christmas/` (hi 906 impr pos 8.3, 0 clicks; bn 494; en 294): keyword titles "Christmas 2026 kab hai? Friday, 25 December", new sections in 4 languages (date + holiday + 7 Jan Orthodox, when to put up the tree with the Advent date worked out each year, Santa Claus, Christmas in India / Park Street for bn), 4–5 FAQs, links. `src/festival-seo.mjs` FEST_SEO.christmas, lastmod 5 Dec.
- New `/wishes/merry-christmas/` (slug not `christmas`: PAIRS.christmas is the festival page's own set): 63 Hindi–English pairs in 12 groups (friends, family, partner, blessings, kids/Santa, office, customers, teachers, funny, shayari, Christmas + New Year, status), 4 languages, card = christmas festival card. Seasonal: move down the list after New Year.
- Guru Gobind Singh Jayanti: already rewritten 1 Dec (not in the 2 Dec GSC data yet); nothing new.
