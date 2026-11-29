"""Card Print Studio: builds the per-card tool pages from one template (user idea 29 Nov 2026 — print any ID card
front+back at real size for lamination). Source of truth: scripts/card-print.template.html.
Run: python3 scripts/gen-card-print.py  → writes src/static/tools/<slug>/index.html for each page below."""
import json, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
T = (ROOT / 'scripts' / 'card-print.template.html').read_text(encoding='utf-8')
PAGES = {
  'aadhaar-print': ('aadhaar', 'आधार कार्ड प्रिंट — आगे-पीछे एक पेज पर, असली कार्ड साइज़ में (e-Aadhaar PDF से) | NextGrade',
     'e-Aadhaar PDF (पासवर्ड वाला) या कार्ड की फ़ोटो से आधार का आगे-पीछे एक A4 पेज पर असली कार्ड साइज़ (85.6×54 mm) में — PDF डाउनलोड या प्रिंट, लेमिनेशन के लिए तैयार। सब फ़ोन में, कुछ अपलोड नहीं।'),
  'card-print': ('all', 'कार्ड प्रिंट स्टूडियो — आधार, PAN, वोटर ID, DL, आयुष्मान कार्ड असली साइज़ में प्रिंट और लेमिनेशन | NextGrade',
     'कोई भी ID कार्ड — आधार, PAN, वोटर ID, ड्राइविंग लाइसेंस, आयुष्मान, ई-श्रम — PDF या फ़ोटो से आगे-पीछे काटकर A4 पर असली कार्ड साइज़ में, एक पेज पर 4 कार्ड तक। लेमिनेशन दुकान के लिए भी। फ़्री, फ़ोन में ही।'),
  'pan-card-print': ('pan', 'PAN कार्ड प्रिंट — e-PAN PDF से कार्ड साइज़ में, पासवर्ड (जन्म तिथि) के साथ | NextGrade',
     'e-PAN PDF (पासवर्ड = जन्म तिथि DDMMYYYY) या PAN कार्ड की फ़ोटो से असली कार्ड साइज़ (85.6×54 mm) में A4 पर — PDF डाउनलोड/प्रिंट, लेमिनेशन के लिए। फ़्री, फ़ोन में ही।'),
  'voter-id-print': ('voter', 'वोटर ID कार्ड प्रिंट — e-EPIC PDF से आगे-पीछे कार्ड साइज़ में | NextGrade',
     'e-EPIC (डिजिटल वोटर ID) PDF या कार्ड की फ़ोटो से वोटर ID का आगे-पीछे असली कार्ड साइज़ में A4 पर — PDF डाउनलोड या प्रिंट, लेमिनेशन के लिए। फ़्री, फ़ोन में ही।'),
  'ayushman-card-print': ('ayushman', 'आयुष्मान कार्ड प्रिंट — डाउनलोड किए PDF से कार्ड साइज़ में | NextGrade',
     'आयुष्मान भारत (PM-JAY) कार्ड की PDF या फ़ोटो से असली कार्ड साइज़ (85.6×54 mm) में A4 पर — PDF डाउनलोड या प्रिंट, लेमिनेशन के लिए। फ़्री, फ़ोन में ही।'),
}
for slug, (typ, title, desc) in PAGES.items():
    html = (T.replace('{{TITLE}}', title).replace('{{DESC}}', desc)
             .replace('{{CANON}}', f'https://nextgrade.in/tools/{slug}/').replace('{{TYPE}}', typ))
    out = ROOT / 'src' / 'static' / 'tools' / slug / 'index.html'
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(html, encoding='utf-8')
    print('wrote', out.relative_to(ROOT))
