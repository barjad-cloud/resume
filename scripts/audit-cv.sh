#!/usr/bin/env bash
# =============================================================================
# Local Zero-Dependency Audit Tool for DBC Resume Web & PDF
# Validates JS syntax, i18n parity, dead classes, WebP image and PDF health.
#
# Usage:
#   ./scripts/audit-cv.sh
# =============================================================================

set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "${ROOT_DIR}"

echo "========================================================"
echo " DBC Resume — Local Comprehensive Audit"
echo "========================================================"

ERRORS=0

echo -n "1. Checking JavaScript syntax (all assets/js/*.js)... "
if node --check assets/js/*.js; then
  echo "✓ OK"
else
  echo "✗ FAILED"
  ERRORS=$((ERRORS + 1))
fi

echo -n "2. Checking dead classes (.compact-optional, .is-placeholder, .drawer-status, btn-sms, rail-reading, rail-scroll-top)... "
DEAD_FOUND=0
if grep -rn "compact-optional" index.html assets/ >/dev/null 2>&1; then DEAD_FOUND=1; fi
if grep -rn "is-placeholder" assets/css/ >/dev/null 2>&1; then DEAD_FOUND=1; fi
if grep -rn "drawer-status" assets/css/ >/dev/null 2>&1; then DEAD_FOUND=1; fi
if grep -rn "btn-sms" assets/ >/dev/null 2>&1; then DEAD_FOUND=1; fi
if grep -rn "rail-reading" index.html assets/ >/dev/null 2>&1; then DEAD_FOUND=1; fi
if grep -rn "rail-scroll-top" index.html assets/ >/dev/null 2>&1; then DEAD_FOUND=1; fi

if [[ ${DEAD_FOUND} -eq 0 ]]; then
  echo "✓ OK (0 dead code remnants)"
else
  echo "✗ FAILED (Dead code remnants found)"
  ERRORS=$((ERRORS + 1))
fi

echo -n "3. Auditing i18n parity, rich tokens and orphan keys... "
I18N_CHECK="$(node - <<'NODE'
const fs = require('fs');

const orig = fs.readFileSync('assets/js/i18n.gen.js', 'utf8');
const scope = {};
eval(orig.replace('(function initResumeI18n(globalScope) {', '(function(globalScope) {').replace('})(window);', '})(scope);'));

const html = fs.readFileSync('index.html', 'utf8');
const dict = scope.RESUME_I18N.DICCIONARIO;

// Hydrate en from html DOM-like parse
const regexI18n = /data-i18n=\"([^\"]+)\"[^>]*>([^<]*)</g;
let m;
while ((m = regexI18n.exec(html)) !== null) {
  if (!dict.en.text[m[1]]) dict.en.text[m[1]] = m[2].trim();
}
const regexAria = /data-i18n-aria=\"([^\"]+)\"/g;
while ((m = regexAria.exec(html)) !== null) {
  if (!dict.en.text[m[1]]) dict.en.text[m[1]] = 'aria';
}
const regexAlt = /data-i18n-alt=\"([^\"]+)\"/g;
while ((m = regexAlt.exec(html)) !== null) {
  if (!dict.en.text[m[1]]) dict.en.text[m[1]] = 'alt';
}
const regexPlaceholder = /data-i18n-placeholder=\"([^\"]+)\"/g;
while ((m = regexPlaceholder.exec(html)) !== null) {
  if (!dict.en.text[m[1]]) dict.en.text[m[1]] = 'placeholder';
}
const regexRich = /data-i18n-rich=\"([^\"]+)\"/g;
while ((m = regexRich.exec(html)) !== null) {
  if (!dict.en.rich[m[1]]) dict.en.rich[m[1]] = ['placeholder'];
}

const enText = Object.keys(dict.en.text);
const esText = Object.keys(dict.es.text);
const enRich = Object.keys(dict.en.rich);
const esRich = Object.keys(dict.es.rich);

const missingEs = enText.filter(k => !Object.prototype.hasOwnProperty.call(dict.es.text, k));
const missingEn = esText.filter(k => !Object.prototype.hasOwnProperty.call(dict.en.text, k));
const missingEsRich = enRich.filter(k => !Object.prototype.hasOwnProperty.call(dict.es.rich, k));
const missingEnRich = esRich.filter(k => !Object.prototype.hasOwnProperty.call(dict.en.rich, k));

if (missingEs.length || missingEn.length || missingEsRich.length || missingEnRich.length) {
  console.log(`FAIL: missingEs=${missingEs.length}, missingEn=${missingEn.length}, missingEsRich=${missingEsRich.length}, missingEnRich=${missingEnRich.length}`);
  process.exit(1);
} else {
  console.log(`OK: ${enText.length} text keys, ${esRich.length} rich keys in 100% parity`);
}
NODE
)"
if [[ $? -eq 0 ]]; then
  echo "✓ ${I18N_CHECK}"
else
  echo "✗ ${I18N_CHECK}"
  ERRORS=$((ERRORS + 1))
fi

echo -n "4. Checking WebP portrait optimization (< 25 KB)... "
WEBP_FILE="assets/img/daniel_barja_photo.webp"
if [[ -f "${WEBP_FILE}" ]]; then
  SIZE=$(wc -c <"${WEBP_FILE}")
  if [[ ${SIZE} -lt 25600 ]]; then
    echo "✓ OK (${SIZE} bytes, < 25 KB)"
  else
    echo "✗ FAILED (File too large: ${SIZE} bytes)"
    ERRORS=$((ERRORS + 1))
  fi
else
  echo "✗ FAILED (WebP file missing)"
  ERRORS=$((ERRORS + 1))
fi

echo -n "5. Checking PDF matrix against data/cv.jsonc pdfTargetPages & links... "
if PDF_CHECK="$(python3 - <<'PY'
import re
import sys
from pathlib import Path

sys.path.insert(0, "scripts")
from cv_engine import f_cargar_jsonc

cv = f_cargar_jsonc(Path("data/cv.jsonc"))
meta = cv.get("meta", {})
default_variant = meta.get("defaultVariant", "implantacion")
catalog = [p for p in cv.get("profilesCatalog", []) if p.get("generatePdf", True)]
if not catalog:
    sys.exit("No PDF-enabled profiles found in data/cv.jsonc profilesCatalog")

checked = 0
for prof in catalog:
    pid = prof["id"]
    target_pages = int(prof.get("pdfTargetPages", 2))
    for lang in ("es", "en"):
        if pid == default_variant:
            fname = "Daniel_Barja_Centeno_CV_ES.pdf" if lang == "es" else "Daniel_Barja_Centeno_Resume_EN.pdf"
        else:
            fname = f"Daniel_Barja_Centeno_{pid}_{lang.upper()}.pdf"
        p = Path("assets/pdf") / fname
        if not p.exists():
            sys.exit(f"Missing {p.name}")
        data = p.read_bytes()
        pages = len(re.findall(rb"/Type\s*/Page\b", data))
        links = len(re.findall(rb"/Subtype\s*/Link\b", data))
        if pages != target_pages:
            sys.exit(f"{p.name} has {pages} pages (expected {target_pages})")
        if links < 4:
            sys.exit(f"{p.name} has only {links} links")
        checked += 1
print(f"OK ({checked} PDFs verified with exact pdfTargetPages & links)")
PY
)"; then
  echo "✓ ${PDF_CHECK}"
else
  echo "✗ ${PDF_CHECK}"
  ERRORS=$((ERRORS + 1))
fi

echo -n "6. Checking Journey Avatar SVG asset (< 15 KB) & DOM runner integrity... "
AVATAR_FILE="assets/img/daniel_avatar_journey.svg"
if [[ -f "${AVATAR_FILE}" ]]; then
  AVATAR_SIZE=$(wc -c <"${AVATAR_FILE}")
  if [[ ${AVATAR_SIZE} -lt 15360 && ${AVATAR_SIZE} -gt 1000 ]]; then
    if grep -q "header-avatar-track" index.html && grep -q "header-avatar-runner" index.html; then
      echo "✓ OK (${AVATAR_SIZE} bytes SVG, track & runner in DOM)"
    else
      echo "✗ FAILED (Runner missing in index.html)"
      ERRORS=$((ERRORS + 1))
    fi
  else
    echo "✗ FAILED (Avatar SVG size unexpected: ${AVATAR_SIZE} bytes)"
    ERRORS=$((ERRORS + 1))
  fi
else
  echo "✗ FAILED (Avatar SVG missing)"
  ERRORS=$((ERRORS + 1))
fi

echo -n "7. Checking Header Height Sync (178px = 118px + 60px) & Keyboard Shortcut detection... "
if (grep -q "min-height: 178px" assets/css/styles.css 2>/dev/null || grep -q "min-height: 178px" assets/css/header.css 2>/dev/null) && \
   grep -q "f_detectar_plataforma_atajo" assets/js/app.js && \
   grep -q "rail-search-kbd" index.html; then
  echo "✓ OK (178px calibrated & adaptive shortcuts active)"
else
  echo "✗ FAILED (Header calibration or shortcut detection missing)"
  ERRORS=$((ERRORS + 1))
fi

echo -n "8. Checking HTML tag nesting & closing tags in index.html... "
HTML_CHECK="$(python3 -c '
from html.parser import HTMLParser
import sys
void_elements = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"}
svg_void = {"path", "circle", "rect", "line", "polygon", "polyline", "ellipse", "use", "stop", "feDropShadow", "image"}
stack = []
errors = []
class Auditor(HTMLParser):
    def handle_starttag(self, tag, attrs):
        if tag.lower() not in void_elements:
            stack.append((tag, dict(attrs).get("id", ""), self.getpos()))
    def handle_endtag(self, tag):
        if tag.lower() in void_elements: return
        if not stack:
            errors.append(f"Unexpected </{tag}> at line {self.getpos()[0]}")
            return
        expected_tag, expected_id, pos = stack.pop()
        if expected_tag.lower() != tag.lower():
            errors.append(f"Mismatched </{tag}>, expected </{expected_tag}> from line {pos[0]}")
auditor = Auditor()
with open("index.html") as f: auditor.feed(f.read())
while stack:
    expected_tag, expected_id, pos = stack.pop()
    if expected_tag.lower() not in svg_void:
        errors.append(f"Unclosed <{expected_tag}> from line {pos[0]}")
if errors:
    print(f"FAILED ({len(errors)} errors: {errors[0]})")
    sys.exit(1)
print("OK (0 unclosed/mismatched tags)")
')"
if [[ $? -eq 0 ]]; then
  echo "✓ ${HTML_CHECK}"
else
  echo "✗ ${HTML_CHECK}"
  ERRORS=$((ERRORS + 1))
fi

echo -n "9. Checking SSOT compilation determinism (scripts/build.py --check)... "
if BUILD_CHECK="$(python3 scripts/build.py --check 2>&1)"; then
  echo "✓ OK"
else
  echo "✗ FAILED (${BUILD_CHECK})"
  ERRORS=$((ERRORS + 1))
fi

echo -n "10. Running Python projection engine & schema unit tests... "
if python3 -m unittest tests/test_projection.py >/dev/null 2>&1; then
  echo "✓ OK"
else
  echo "✗ FAILED"
  ERRORS=$((ERRORS + 1))
fi

echo -n "11. Running Node.js projection parity & safe Markdown tests... "
if node --test tests/test_projection.test.mjs >/dev/null 2>&1; then
  echo "✓ OK"
else
  echo "✗ FAILED"
  ERRORS=$((ERRORS + 1))
fi

echo -n "12. Auditing projected JSON Resume v1.0.0 schema fields across all profiles... "
if JSON_RESUME_CHECK="$(node - <<'NODE'
const fs = require('fs');
const engine = require('./assets/js/cv-engine.js');
const cv = engine.f_parsear_jsonc(fs.readFileSync('data/cv.jsonc', 'utf8'));

for (const prof of cv.profilesCatalog || []) {
  for (const lang of ['es', 'en']) {
    const view = engine.f_proyectar_cv_por_perfil(cv, prof.id, lang);
    if (!view || !view.profile || !view.profile.roleTitle || !Array.isArray(view.sections) || view.sections.length === 0) {
      console.error(`Invalid projection for ${prof.id}:${lang}`);
      process.exit(1);
    }
    const secIds = new Set(view.sections.map(s => s.id));
    if (!secIds.has('experience') || !secIds.has('education') || !secIds.has('stack') || !secIds.has('languages')) {
      console.error(`Missing core sections in ${prof.id}:${lang}`);
      process.exit(1);
    }
    if (!Array.isArray(view.experience) || view.experience.length === 0) {
      console.error(`Empty experience in ${prof.id}:${lang}`);
      process.exit(1);
    }
    if (!view.education || !Array.isArray(view.education.degrees) || view.education.degrees.length === 0) {
      console.error(`Empty degrees in ${prof.id}:${lang}`);
      process.exit(1);
    }
    if (!view.stack || !Array.isArray(view.stack.domains) || view.stack.domains.length === 0) {
      console.error(`Empty stack domains in ${prof.id}:${lang}`);
      process.exit(1);
    }
    if (!Array.isArray(view.languages) || view.languages.length === 0) {
      console.error(`Empty languages in ${prof.id}:${lang}`);
      process.exit(1);
    }
  }
}
console.log(`OK (${(cv.profilesCatalog || []).length * 2} profile×lang projections verified)`);
NODE
)"; then
  echo "✓ ${JSON_RESUME_CHECK}"
else
  echo "✗ ${JSON_RESUME_CHECK}"
  ERRORS=$((ERRORS + 1))
fi

echo -n "13. Auditing data/cv.jsonc regions & standalone cv-editor.html integrity... "
if JSONC_EDITOR_CHECK="$(python3 - <<'PY'
import re
import subprocess
import sys
from html.parser import HTMLParser
from pathlib import Path

jsonc_text = Path("data/cv.jsonc").read_text(encoding="utf-8")
opens = re.findall(r"//\s*#region\b", jsonc_text)
closes = re.findall(r"//\s*#endregion\b", jsonc_text)
if len(opens) < 12 or len(opens) != len(closes):
    sys.exit(f"Unbalanced regions in data/cv.jsonc ({len(opens)} opens vs {len(closes)} closes)")

editor = Path("cv-editor.html")
if not editor.exists():
    sys.exit("Missing standalone cv-editor.html")
ed_html = editor.read_text(encoding="utf-8")
if re.search(r"<(?:script[^>]+src|link[^>]+href=[\"\x27]https?:)", ed_html, re.IGNORECASE):
    sys.exit("cv-editor.html must be standalone with zero external URLs/CDN links")

void_el = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"}

class EdParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.stack = []
        self.scripts = []
        self.cur_script = []
        self.in_script = False
    def handle_starttag(self, tag, attrs):
        t = tag.lower()
        if t == "script":
            self.in_script = True
            self.cur_script = []
        if t not in void_el:
            self.stack.append((t, self.getpos()[0]))
    def handle_endtag(self, tag):
        t = tag.lower()
        if t == "script":
            self.in_script = False
            self.scripts.append("".join(self.cur_script))
        if t in void_el:
            return
        if not self.stack or self.stack[-1][0] != t:
            sys.exit(f"Mismatched </{tag}> at line {self.getpos()[0]} in cv-editor.html")
        self.stack.pop()
    def handle_data(self, data):
        if self.in_script:
            self.cur_script.append(data)

parser = EdParser()
parser.feed(ed_html)
if parser.stack:
    sys.exit(f"Unclosed <{parser.stack[-1][0]}> at line {parser.stack[-1][1]} in cv-editor.html")

tmp_js = Path("scratch/editor_check.tmp.js")
tmp_js.parent.mkdir(parents=True, exist_ok=True)
tmp_js.write_text("\n".join(parser.scripts), encoding="utf-8")
try:
    res = subprocess.run(["node", "--check", str(tmp_js)], capture_output=True, text=True)
    if res.returncode != 0:
        sys.exit(f"JS syntax error in cv-editor.html: {res.stderr.strip()}")
finally:
    if tmp_js.exists():
        tmp_js.unlink()

print(f"OK ({len(opens)} balanced regions in cv.jsonc, standalone cv-editor.html JS/HTML valid)")
PY
)"; then
  echo "✓ ${JSONC_EDITOR_CHECK}"
else
  echo "✗ ${JSONC_EDITOR_CHECK}"
  ERRORS=$((ERRORS + 1))
fi

echo -n "14. Auditing targetKeywordsVisible coverage per profile... "
if KW_CHECK="$(python3 - <<'PY'
import json, sys
from pathlib import Path
sys.path.insert(0, str(Path("scripts").resolve()))
from cv_engine import f_cargar_jsonc, f_proyectar_cv_por_perfil

cv = f_cargar_jsonc(Path("data/cv.jsonc"))
catalog = cv.get("profilesCatalog", [])
checked = 0
missing_report = []
for prof in catalog:
    pid = prof["id"]
    kws = prof.get("targetKeywordsVisible", [])
    if not kws:
        continue
    checked += 1
    proj_es = json.dumps(f_proyectar_cv_por_perfil(cv, pid, "es"), ensure_ascii=False).lower()
    proj_en = json.dumps(f_proyectar_cv_por_perfil(cv, pid, "en"), ensure_ascii=False).lower()
    combined = proj_es + "\n" + proj_en
    missing = [kw for kw in kws if kw.lower() not in combined]
    if missing:
        missing_report.append(f"{pid}: {missing}")

if missing_report:
    sys.exit("Missing targetKeywordsVisible: " + "; ".join(missing_report))
print(f"OK ({checked} profiles with 100% targetKeywordsVisible coverage)")
PY
)"; then
  echo "✓ ${KW_CHECK}"
else
  echo "✗ ${KW_CHECK}"
  ERRORS=$((ERRORS + 1))
fi

echo "========================================================"
if [[ ${ERRORS} -eq 0 ]]; then
  echo "🎉 AUDIT PASSED: 0 errors found. All invariants verified."
  exit 0
else
  echo "❌ AUDIT FAILED: ${ERRORS} error(s) detected."
  exit 1
fi
