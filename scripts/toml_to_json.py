#!/usr/bin/env python3
"""
  @file toml_to_json.py
  @path scripts/toml_to_json.py
  @project DBC - Resume
  @category Migration Utility
  @author barjad
  @version v2.0.0
  @date 2026-11-25
  @description Conversor idempotente de ayuda desde data/cv.toml hacia el esquema 2D data/cv.jsonc.
"""

import json
import sys
import tomllib
from pathlib import Path

from cv_engine import f_serializar_a_jsonc

ROOT_DIR = Path(__file__).resolve().parent.parent


def tokens_to_markdown(tokens) -> str:
    """Converts legacy rich token arrays into lightweight inline Markdown strings."""
    out = []
    for tok in tokens:
        if isinstance(tok, str):
            out.append(tok)
        elif isinstance(tok, list) and len(tok) >= 2:
            tag, txt = tok[0], tok[1]
            if tag == "strong":
                out.append(f"**{txt}**")
            elif tag == "em":
                out.append(f"*{txt}*")
            elif tag == "code":
                out.append(f"`{txt}`")
            else:
                out.append(txt)
    return "".join(out)


def convert_toml_to_2d(toml_path: Path) -> dict:
    """Converts legacy data/cv.toml structure into Base + Sparse Overrides + Leaf-i18n JSON."""
    with open(toml_path, "rb") as f:
        raw = tomllib.load(f)

    meta = raw.get("meta", {})
    contact = raw.get("contact", {})

    profiles_catalog = []
    for v in raw.get("variants", []):
        profiles_catalog.append({
            "id": v["id"],
            "showAll": bool(v.get("show_all", False)),
            "generatePdf": v["id"] != "all",
            "label": {"es": v.get("label_es", v["id"]), "en": v.get("label_en", v["id"])},
            "roleTitle": {"es": v.get("titulo_es", ""), "en": v.get("titulo_en", "")},
            "metaTitle": {"es": v.get("meta_title_es", ""), "en": v.get("meta_title_en", "")},
            "headline": {"es": v.get("headline_es", ""), "en": v.get("headline_en", "")},
            "pdfTargetPages": int(v.get("pdf_target_pages", 2)),
        })

    return {
        "$schema": "../schemas/cv.schema.json",
        "meta": {
            "project": meta.get("project", "DBC - Resume"),
            "version": meta.get("version", "v2.0.0"),
            "date": meta.get("date", "2026-11-25"),
            "author": meta.get("author", "barjad"),
            "defaultLang": meta.get("default_lang", "es"),
            "defaultVariant": meta.get("default_variant", "implantacion"),
            "canonicalUrl": meta.get("canonical_url", contact.get("webUrl", "")),
            "ogImage": meta.get("og_image", ""),
            "metaDescription": {
                "es": meta.get("meta_description_es", ""),
                "en": meta.get("meta_description_en", ""),
            },
            "seoKnowsAbout": meta.get("seo_knows_about", []),
        },
        "profilesCatalog": profiles_catalog,
    }


def main():
    src = ROOT_DIR / "data" / "cv.toml"
    if not src.exists():
        sys.exit(f"No se encontró {src}")
    converted = convert_toml_to_2d(src)
    print(f_serializar_a_jsonc(converted, include_regions=True, include_comments=True))


if __name__ == "__main__":
    main()
