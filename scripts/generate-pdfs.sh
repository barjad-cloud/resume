#!/usr/bin/env bash
# =============================================================================
# Local Zero-Dependency 2D PDF Matrix Generator (Profiles × EN/ES) + Metadata Sync
# Generates ATS-friendly vector PDFs with clickable links via Chrome Headless
# reading pdfTargetPages & profilesCatalog from data/cv.jsonc (SSOT), and
# updates the release banner in README.md.
#
# Usage:
#   ./scripts/generate-pdfs.sh
#   ./scripts/generate-pdfs.sh --profile fullstack
#   ./scripts/generate-pdfs.sh --version v2.0.0
#   ./scripts/generate-pdfs.sh --date 2026-11
# =============================================================================

set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
CV_JSONC="${ROOT_DIR}/data/cv.jsonc"
README_MD="${ROOT_DIR}/README.md"
PDF_DIR="${ROOT_DIR}/assets/pdf"

mkdir -p "${PDF_DIR}"

NEW_VERSION=""
NEW_DATE=""
TARGET_PROFILE=""

while [[ $# -gt 0 ]]; do
  case "$1" in
    --version)
      NEW_VERSION="${2:-}"
      shift 2
      ;;
    --date)
      NEW_DATE="${2:-}"
      shift 2
      ;;
    --profile)
      TARGET_PROFILE="${2:-}"
      shift 2
      ;;
    --profile=*)
      TARGET_PROFILE="${1#*=}"
      shift 1
      ;;
    -h|--help)
      sed -n '2,12p' "$0"
      exit 0
      ;;
    *)
      echo "Unknown option: $1" >&2
      exit 1
      ;;
  esac
done

if [[ -n "${NEW_DATE}" && ! "${NEW_DATE}" =~ ^[0-9]{4}-[0-9]{2}(-[0-9]{2})?$ ]]; then
  echo "Error: --date must match YYYY-MM or YYYY-MM-DD (got '${NEW_DATE}')" >&2
  exit 1
fi

find_chrome() {
  local candidates=(
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
    "/Applications/Chromium.app/Contents/MacOS/Chromium"
    "/Applications/Brave Browser.app/Contents/MacOS/Brave Browser"
    "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge"
    "google-chrome"
    "chromium"
    "chromium-browser"
  )
  for bin in "${candidates[@]}"; do
    if [[ -x "${bin}" ]]; then
      echo "${bin}"
      return 0
    elif command -v "${bin}" >/dev/null 2>&1; then
      command -v "${bin}"
      return 0
    fi
  done
  return 1
}

CHROME_BIN="$(find_chrome || true)"
if [[ -z "${CHROME_BIN}" ]]; then
  echo "Error: No Chrome/Chromium browser found to render PDFs." >&2
  exit 1
fi

# 1. Read version, date and profiles matrix from SSOT (data/cv.jsonc) and sync README.md
META_INFO="$(python3 - "${CV_JSONC}" "${README_MD}" "${NEW_VERSION}" "${NEW_DATE}" "${TARGET_PROFILE}" "${ROOT_DIR}/scripts" <<'PY'
import re
import sys
from pathlib import Path

sys.path.insert(0, sys.argv[6])
from cv_engine import f_cargar_jsonc, f_serializar_a_jsonc

cv_path = Path(sys.argv[1])
readme_path = Path(sys.argv[2])
new_version = sys.argv[3].strip()
new_date = sys.argv[4].strip()
target_profile = sys.argv[5].strip()

cv = f_cargar_jsonc(cv_path)
meta = cv.get("meta", {})

changed = False
if new_version and new_version != meta.get("version"):
    meta["version"] = new_version
    changed = True
if new_date and new_date != meta.get("date"):
    meta["date"] = new_date
    changed = True

if changed:
    cv["meta"] = meta
    cv_path.write_text(f_serializar_a_jsonc(cv, include_regions=True, include_comments=True), encoding="utf-8")

version = meta.get("version", "v2.0.0")
date_full = meta.get("date", "2026-11-25")
date_ym = date_full[:7]
default_variant = meta.get("defaultVariant", "implantacion")

catalog = [p for p in cv.get("profilesCatalog", []) if p.get("generatePdf", True)]
if target_profile:
    catalog = [p for p in catalog if p["id"] == target_profile]
    if not catalog:
        sys.exit(f"Error: profile '{target_profile}' not found or generatePdf=false in data/cv.jsonc")

if readme_path.exists():
    readme_text = readme_path.read_text(encoding="utf-8")
    pdf_tag = f"v{date_ym.replace('-', '_')}"
    meta_block = (
        "<!-- resume-meta:start -->\n"
        f"**Version:** `{version}` · **Last Updated:** `{date_ym}` · **PDF Release Tag:** `{pdf_tag}`\n"
        "<!-- resume-meta:end -->"
    )
    updated_readme = re.sub(
        r"<!-- resume-meta:start -->.*?<!-- resume-meta:end -->",
        meta_block,
        readme_text,
        count=1,
        flags=re.DOTALL,
    )
    if updated_readme != readme_text:
        readme_path.write_text(updated_readme, encoding="utf-8")

matrix_items = []
for p in catalog:
    pid = p["id"]
    pages = int(p.get("pdfTargetPages", 2))
    matrix_items.append(f"{pid}:{pages}")

print(f"{version}|{date_ym}|{default_variant}|{','.join(matrix_items)}")
PY
)"
IFS='|' read -r APP_VERSION NEW_DATE DEFAULT_VARIANT PROFILE_MATRIX <<< "${META_INFO}"

python3 "${ROOT_DIR}/scripts/build.py" >/dev/null

# 2. Pick a free ephemeral localhost port and start static preview server
PORT="$(python3 - <<'PY'
import socket
with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
    s.bind(("127.0.0.1", 0))
    print(s.getsockname()[1])
PY
)"

SERVER_PID=""
cleanup() {
  if [[ -n "${SERVER_PID}" ]]; then
    kill "${SERVER_PID}" >/dev/null 2>&1 || true
    wait "${SERVER_PID}" 2>/dev/null || true
  fi
}
trap cleanup EXIT

python3 -m http.server "${PORT}" --bind 127.0.0.1 --directory "${ROOT_DIR}" >/dev/null 2>&1 &
SERVER_PID=$!

# Wait until server responds
for _ in $(seq 1 30); do
  if python3 -c "import urllib.request; urllib.request.urlopen('http://127.0.0.1:${PORT}/', timeout=0.5)" >/dev/null 2>&1; then
    break
  fi
  sleep 0.1
done

render_pdf() {
  local profile_id="$1"
  local lang="$2"
  local out_file="$3"
  local url="http://127.0.0.1:${PORT}/?profile=${profile_id}&lang=${lang}"
  local tmp_profile
  tmp_profile="$(mktemp -d)"
  "${CHROME_BIN}" \
    --headless=new \
    --user-data-dir="${tmp_profile}" \
    --disable-gpu \
    --no-first-run \
    --no-default-browser-check \
    --disable-extensions \
    --no-pdf-header-footer \
    --print-to-pdf="${out_file}" \
    "${url}" >/dev/null 2>&1
  rm -rf "${tmp_profile}"
}

echo "Generating 2D matrix vector PDFs (${APP_VERSION} · ${NEW_DATE})..."
GENERATED_ARGS=()
IFS=',' read -ra ENTRIES <<< "${PROFILE_MATRIX}"
for entry in "${ENTRIES[@]}"; do
  pid="${entry%%:*}"
  target_pages="${entry##*:}"
  for lang in en es; do
    if [[ "${pid}" == "${DEFAULT_VARIANT}" ]]; then
      if [[ "${lang}" == "es" ]]; then
        base_name="Daniel_Barja_Centeno_CV_ES"
      else
        base_name="Daniel_Barja_Centeno_Resume_EN"
      fi
    else
      lang_upper="$(printf '%s' "${lang}" | tr '[:lower:]' '[:upper:]')"
      base_name="Daniel_Barja_Centeno_${pid}_${lang_upper}"
    fi
    out_file="${PDF_DIR}/${base_name}.pdf"
    for attempt in 1 2; do
      render_pdf "${pid}" "${lang}" "${out_file}"
      if python3 - "${out_file}" "${base_name}" "${target_pages}" <<'PY'
import re, sys
from pathlib import Path
data = Path(sys.argv[1]).read_bytes()
exp = sys.argv[2].encode("ascii")
target = int(sys.argv[3])
pages = len(re.findall(rb"/Type\s*/Page\b", data))
links = len(re.findall(rb"/Subtype\s*/Link\b", data))
m = re.search(rb"/Title\s*\((.*?)\)", data)
title = m.group(1) if m else b""
sys.exit(0 if (exp in title and pages == target and links >= 4) else 1)
PY
      then
        break
      fi
      sleep 0.8
    done
    GENERATED_ARGS+=("${out_file}|${base_name}|${target_pages}")
    sleep 0.5
  done
done

python3 - "${GENERATED_ARGS[@]}" <<'PY'
import re
import sys
from pathlib import Path

errors = 0
for spec in sys.argv[1:]:
    p_str, exp_prefix, target_pages_str = spec.split("|", 2)
    target_pages = int(target_pages_str)
    p = Path(p_str)
    data = p.read_bytes()
    pages = len(re.findall(rb"/Type\s*/Page\b", data))
    links = len(re.findall(rb"/Subtype\s*/Link\b", data))
    title_m = re.search(rb"/Title\s*\((.*?)\)", data)
    title = title_m.group(1) if title_m else b""
    if exp_prefix.encode("ascii") not in title:
        print(f"  ✗ {p.name}: did not hydrate i18n/printTitle (expected {exp_prefix}, got {title!r})", file=sys.stderr)
        errors += 1
        continue
    if pages != target_pages:
        print(f"  ✗ {p.name}: {pages} pages != target {target_pages} pages ({links} links)", file=sys.stderr)
        errors += 1
        continue
    if links < 4:
        print(f"  ✗ {p.name}: only {links} clickable links (expected >= 4)", file=sys.stderr)
        errors += 1
        continue
    print(f"  ✓ {p.name}: {pages}/{target_pages} pages, {links} clickable links, {len(data) // 1024} KB")

if errors:
    sys.exit(1)
PY
