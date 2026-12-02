// Checks src/panchang.mjs against published dates (Drik Panchang, New Delhi; Eid: India). Run: node scripts/test-panchang.mjs
import { computeDates, sunrise, istDate } from '../src/panchang.mjs';
import { DATES } from '../src/festival-dates.mjs';

const KNOWN = {
  lohri: ['2024-01-14', '2025-01-13', '2026-01-13'],
  'makar-sankranti': ['2024-01-15', '2025-01-14', '2026-01-14'],
  'vasant-panchami': ['2024-02-14', '2025-02-02', '2026-01-23'],
  'maha-shivratri': ['2024-03-08', '2025-02-26', '2026-02-15'],
  holi: ['2024-03-25', '2025-03-14'], // 2026 left out: Holi moved to 4 Mar because of the lunar eclipse on 3 Mar
  'holika-dahan': ['2024-03-24', '2025-03-13', '2026-03-02', '2027-03-21'],
  'ram-navami': ['2024-04-17', '2025-04-06'],
  baisakhi: ['2024-04-13', '2025-04-13', '2026-04-14'],
  'raksha-bandhan': ['2024-08-19', '2025-08-09', '2026-08-28'],
  janmashtami: ['2024-08-26', '2026-09-04'], // 2025 left out: panchangs split between 15 and 16 Aug
  'ganesh-chaturthi': ['2024-09-07', '2025-08-27', '2026-09-14'],
  onam: ['2024-09-15', '2025-09-05', '2026-08-26'],
  navratri: ['2024-10-03', '2025-09-22', '2026-10-11'],
  dussehra: ['2024-10-12', '2025-10-02', '2026-10-20'],
  diwali: ['2024-10-31', '2025-10-20', '2026-11-08'],
  'chhath-puja': ['2024-11-07', '2025-10-27', '2026-11-15'],
  'guru-nanak-jayanti': ['2024-11-15', '2025-11-05', '2026-11-24'],
  'guru-gobind-singh-jayanti': ['2025-01-06', '2025-12-27'],
  'eid-ul-fitr': ['2024-04-11', '2025-03-31'],
  'eid-ul-adha': ['2024-06-17', '2025-06-07'],
};
// plus every hand-checked date in festival-dates.mjs
for (const [slug, l] of Object.entries(DATES)) for (const x of l) if (!x.auto) (KNOWN[slug] ||= []).includes(x.d) || KNOWN[slug].push(x.d);

let bad = 0, n = 0;
for (const [slug, list] of Object.entries(KNOWN)) {
  const got = computeDates(slug, 2024, 2027);
  if (!got) continue;
  for (const d of list) {
    n++;
    const near = got.find((g) => Math.abs(Date.parse(g) - Date.parse(d)) < 20 * 864e5);
    if (near !== d) { bad++; console.log(`✗ ${slug}: expected ${d}, got ${near ?? 'nothing'}`); }
  }
}
console.log(`${n - bad}/${n} match`);
if (process.argv.includes('--show')) for (const s of Object.keys(KNOWN)) console.log(s.padEnd(26), (computeDates(s, 2027, 2030) || []).join(' '));
console.log('sunrise Delhi 2026-12-02:', new Date((sunrise('2026-12-02') - 2440587.5) * 864e5 + 5.5 * 36e5).toISOString().slice(11, 16), 'IST (Drik ≈ 06:56)');
process.exitCode = bad ? 1 : 0;
