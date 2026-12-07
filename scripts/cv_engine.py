#!/usr/bin/env python3
"""
  @file cv_engine.py
  @path scripts/cv_engine.py
  @project DBC - Resume
  @category Projection Engine / Validation
  @author barjad
  @version v2.0.0
  @date 2026-11-25
  @description Motor puro de proyección bidimensional (Perfil × Idioma), parser Markdown inline seguro y validador SSOT/JSON Schema.
"""

import html
import json
import re
from pathlib import Path

INLINE_MD_RE = re.compile(r"(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)")
ISO_DATE_RE = re.compile(r"^\d{4}-\d{2}(-\d{2})?$|^$")
STRUCTURAL_KEYS_FORBIDDEN_IN_LEAF = {
    "id",
    "visible",
    "compact",
    "weight",
    "tags",
    "stack",
    "startDate",
    "endDate",
    "variants",
}


def f_parsear_markdown_inline(text: str) -> list[tuple[str, str]]:
    """Parses lightweight inline Markdown (**bold**, *italic*, `code`) into safe AST tuples."""
    if not text:
        return []
    tokens: list[tuple[str, str]] = []
    pos = 0
    for match in INLINE_MD_RE.finditer(text):
        if match.start() > pos:
            tokens.append(("text", text[pos:match.start()]))
        raw = match.group(0)
        if raw.startswith("**") and raw.endswith("**"):
            tokens.append(("strong", raw[2:-2]))
        elif raw.startswith("*") and raw.endswith("*"):
            tokens.append(("em", raw[1:-1]))
        elif raw.startswith("`") and raw.endswith("`"):
            tokens.append(("code", raw[1:-1]))
        pos = match.end()
    if pos < len(text):
        tokens.append(("text", text[pos:]))
    return tokens


def render_markdown_inline_html(text: str) -> str:
    """Renders inline Markdown tokens to escaped HTML without allowing raw HTML injection."""
    parts = []
    for kind, val in f_parsear_markdown_inline(text):
        escaped = html.escape(val, quote=False)
        if kind == "text":
            parts.append(escaped)
        else:
            parts.append(f"<{kind}>{escaped}</{kind}>")
    return "".join(parts)


def strip_markdown_inline(text: str) -> str:
    """Returns plain text from lightweight inline Markdown."""
    return "".join(val for _, val in f_parsear_markdown_inline(text))


def v_validar_paridad_hojas_idioma(node, path: str = "root", allow_empty_paths=None) -> list[str]:
    """Recursively validates every {es, en} leaf node for parity and structural purity."""
    if allow_empty_paths is None:
        allow_empty_paths = {".title"}
    errors: list[str] = []
    if isinstance(node, dict):
        keys = set(node.keys())
        if "es" in keys or "en" in keys:
            extra = keys - {"es", "en"}
            forbidden = extra & STRUCTURAL_KEYS_FORBIDDEN_IN_LEAF
            if forbidden:
                errors.append(
                    f"{path}: hoja de idioma contiene claves estructurales prohibidas {sorted(forbidden)}"
                )
            if extra - forbidden:
                errors.append(f"{path}: hoja de idioma contiene claves no permitidas {sorted(extra)}")
            allow_empty = any(path.endswith(suffix) for suffix in allow_empty_paths)
            for lang in ("es", "en"):
                if lang not in node or not isinstance(node[lang], str):
                    errors.append(f"{path}: falta clave de idioma '{lang}' o no es string")
                elif not allow_empty and not node[lang].strip():
                    errors.append(f"{path}.{lang}: cadena de traducción vacía")
            return errors
        for k, v in node.items():
            errors.extend(v_validar_paridad_hojas_idioma(v, f"{path}.{k}", allow_empty_paths))
    elif isinstance(node, list):
        for idx, item in enumerate(node):
            errors.extend(v_validar_paridad_hojas_idioma(item, f"{path}[{idx}]", allow_empty_paths))
    return errors


def va_validar_esquema_cv(cv_data: dict, schema_path: Path | None = None) -> list[str]:
    """Deterministic zero-dependency validation of data/cv.json against M_EsquemaCV invariants."""
    errors: list[str] = []
    required_top = [
        "meta",
        "contact",
        "profilesCatalog",
        "sections",
        "profile",
        "highlights",
        "experience",
        "stack",
        "projects",
        "education",
        "languages",
        "closing",
    ]
    for k in required_top:
        if k not in cv_data:
            errors.append(f"Falta clave raíz obligatoria: '{k}'")

    if schema_path is not None and not schema_path.exists():
        errors.append(f"Esquema JSON no encontrado: {schema_path}")

    meta = cv_data.get("meta", {})
    if meta.get("defaultLang") not in ("es", "en"):
        errors.append("meta.defaultLang debe ser 'es' o 'en'")
    if not re.match(r"^v\d+\.\d+\.\d+$", str(meta.get("version", ""))):
        errors.append("meta.version debe cumplir formato vX.Y.Z")
    if not re.match(r"^\d{4}-\d{2}-\d{2}$", str(meta.get("date", ""))):
        errors.append("meta.date debe cumplir formato YYYY-MM-DD")

    catalog = cv_data.get("profilesCatalog", [])
    profile_ids = [p.get("id") for p in catalog if isinstance(p, dict) and "id" in p]
    if meta.get("defaultVariant") not in profile_ids:
        errors.append(f"meta.defaultVariant '{meta.get('defaultVariant')}' no existe en profilesCatalog")

    for p in catalog:
        pages = p.get("pdfTargetPages")
        if not isinstance(pages, int) or not (1 <= pages <= 6):
            errors.append(f"profilesCatalog[{p.get('id')}].pdfTargetPages debe ser entero 1..6")

    for exp in cv_data.get("experience", []):
        eid = exp.get("id", "?")
        for field in ("startDate", "endDate"):
            val = exp.get(field, "")
            if not isinstance(val, str) or not ISO_DATE_RE.match(val):
                errors.append(f"experience[{eid}].{field}='{val}' no cumple formato ISO YYYY-MM(-DD)")

    for deg in cv_data.get("education", {}).get("degrees", []):
        did = deg.get("id", "?")
        for field in ("startDate", "endDate"):
            val = deg.get(field, "")
            if not isinstance(val, str) or not ISO_DATE_RE.match(val):
                errors.append(f"education.degrees[{did}].{field}='{val}' no cumple formato ISO")

    errors.extend(v_validar_paridad_hojas_idioma(cv_data))
    return errors


def _resolve_leaf(obj, lang: str):
    if isinstance(obj, dict) and "es" in obj and "en" in obj:
        return obj.get(lang) or obj.get("en") or ""
    return obj


def _merge_entity(entity: dict, profile_id: str, show_all: bool) -> dict | None:
    if show_all and entity.get("excludeFromAll"):
        return None
    base = dict(entity.get("default", {}))
    override = (entity.get("profiles") or {}).get(profile_id, {})
    merged = dict(base)
    for k, v in override.items():
        if k == "bullets":
            continue
        merged[k] = v

    if show_all:
        merged["visible"] = True
    elif not merged.get("visible", True):
        return None

    # Merge bullets by stable ID if present
    if "bullets" in base:
        bullet_overrides = override.get("bullets") or {}
        resolved_bullets = []
        for b in base["bullets"]:
            bid = b["id"]
            b_base = dict(b.get("default", {}))
            b_prof = (b.get("profiles") or {}).get(profile_id, {})
            b_exp_ov = bullet_overrides.get(bid, {})
            b_merged = {**b_base, **b_prof, **b_exp_ov}
            if show_all:
                b_merged["visible"] = True
            elif not b_merged.get("visible", True):
                continue
            resolved_bullets.append({
                "id": bid,
                "compact": b_merged.get("compact", True),
                "weight": b_merged.get("weight", 100),
                "text": b_merged.get("text"),
            })
        resolved_bullets.sort(key=lambda x: x["weight"])
        merged["bullets"] = resolved_bullets

    if "quote" in base and isinstance(base["quote"], dict):
        q = dict(base["quote"])
        if "quoteVisible" in override:
            q["visible"] = override["quoteVisible"]
        if "quoteCompact" in override:
            q["compact"] = override["quoteCompact"]
        if show_all:
            q["visible"] = True
        merged["quote"] = q if q.get("visible", True) else None

    return merged


def f_proyectar_cv_por_perfil(cv_data: dict, profile_id: str, lang: str) -> dict:
    """Pure 2D projection (Profile × Language) resolving inheritance, visibility, weights and leaves."""
    catalog = cv_data.get("profilesCatalog", [])
    catalog_map = {p["id"]: p for p in catalog}
    default_var = cv_data.get("meta", {}).get("defaultVariant", catalog[0]["id"])
    prof_cfg = catalog_map.get(profile_id) or catalog_map[default_var]
    active_id = prof_cfg["id"]
    show_all = bool(prof_cfg.get("showAll", False))

    # 1. Section ordering
    sec_order_ids = prof_cfg.get("sectionOrder") or []
    order_rank = {sid: idx for idx, sid in enumerate(sec_order_ids)}
    sections_raw = cv_data.get("sections", [])

    def sec_sort_key(sec):
        sid = sec["id"]
        if sid == "closing":
            return (2, 9999)
        if sid in order_rank:
            return (0, order_rank[sid])
        return (1, sec.get("order", 999))

    sections = []
    for sec in sorted(sections_raw, key=sec_sort_key):
        sections.append({
            "id": sec["id"],
            "order": sec.get("order", 1),
            "label": _resolve_leaf(sec["label"], lang),
            "title": _resolve_leaf(sec["title"], lang),
            "speech": _resolve_leaf(sec["speech"], lang) if "speech" in sec else "",
            "speechSecondary": _resolve_leaf(sec["speechSecondary"], lang)
            if "speechSecondary" in sec
            else "",
            "layout": sec.get("layout", "single"),
            "customClass": sec.get("customClass", ""),
            "containerClass": sec.get("containerClass", ""),
            "collapsible": sec.get("collapsible", True),
            "hasFilterBadge": sec.get("hasFilterBadge", False),
        })

    # 2. Text-entity lists
    def project_text_list(items):
        res = []
        for item in items:
            m = _merge_entity(item, active_id, show_all)
            if not m:
                continue
            res.append({
                "id": item["id"],
                "tags": item.get("tags", []),
                "compact": m.get("compact", True),
                "weight": m.get("weight", 100),
                "text": _resolve_leaf(m["text"], lang),
            })
        res.sort(key=lambda x: x["weight"])
        return res

    # 3. Experience
    experiences = []
    for exp in cv_data.get("experience", []):
        m = _merge_entity(exp, active_id, show_all)
        if not m:
            continue
        q = m.get("quote")
        experiences.append({
            "id": exp["id"],
            "category": exp.get("category", "tech"),
            "startDate": exp.get("startDate", ""),
            "endDate": exp.get("endDate", ""),
            "tags": exp.get("tags", []),
            "stack": exp.get("stack", []),
            "compact": m.get("compact", True),
            "weight": m.get("weight", 100),
            "role": _resolve_leaf(m["role"], lang),
            "company": _resolve_leaf(m["company"], lang),
            "date": _resolve_leaf(m["date"], lang),
            "bullets": [
                {
                    "id": b["id"],
                    "compact": b["compact"],
                    "weight": b["weight"],
                    "text": _resolve_leaf(b["text"], lang),
                }
                for b in m.get("bullets", [])
            ],
            "quote": {
                "compact": q.get("compact", False),
                "text": _resolve_leaf(q["text"], lang),
                "cite": _resolve_leaf(q["cite"], lang),
            }
            if q
            else None,
        })
    experiences.sort(key=lambda x: x["weight"])

    # 4. Stack domains
    domains = []
    for dom in cv_data.get("stack", {}).get("domains", []):
        m = _merge_entity(dom, active_id, show_all)
        if not m:
            continue
        resolved_badges = []
        for b in dom.get("badges", []):
            b_res = dict(b)
            if "name" in b:
                b_res["name"] = _resolve_leaf(b["name"], lang)
            resolved_badges.append(b_res)
        domains.append({
            "id": dom["id"],
            "tags": dom.get("tags", []),
            "badges": resolved_badges,
            "compact": m.get("compact", True),
            "weight": m.get("weight", 100),
            "name": _resolve_leaf(m["name"], lang),
            "plainBadge": _resolve_leaf(m["plainBadge"], lang) if "plainBadge" in m else "",
        })
    domains.sort(key=lambda x: x["weight"])

    # 5. Education
    edu_raw = cv_data.get("education", {})
    degrees = []
    for deg in edu_raw.get("degrees", []):
        m = _merge_entity(deg, active_id, show_all)
        if not m:
            continue
        degrees.append({
            "id": deg["id"],
            "institution": deg.get("institution", ""),
            "area": _resolve_leaf(deg["area"], lang),
            "studyType": _resolve_leaf(deg["studyType"], lang),
            "startDate": deg.get("startDate", ""),
            "endDate": deg.get("endDate", ""),
            "score": deg.get("score", ""),
            "compact": m.get("compact", True),
            "weight": m.get("weight", 100),
            "text": _resolve_leaf(m["text"], lang),
        })
    degrees.sort(key=lambda x: x["weight"])

    tut_raw = edu_raw.get("tutoring", {})
    tut_m = _merge_entity(tut_raw, active_id, show_all) if tut_raw else None

    return {
        "profile": {
            "id": active_id,
            "showAll": show_all,
            "label": _resolve_leaf(prof_cfg["label"], lang),
            "roleTitle": _resolve_leaf(prof_cfg["roleTitle"], lang),
            "metaTitle": _resolve_leaf(prof_cfg["metaTitle"], lang),
            "headline": _resolve_leaf(prof_cfg["headline"], lang),
            "highlightTags": prof_cfg.get("highlightTags", []),
            "pdfTargetPages": prof_cfg.get("pdfTargetPages", 2),
            "contactSubject": _resolve_leaf(prof_cfg["contactSubject"], lang)
            if "contactSubject" in prof_cfg
            else "",
        },
        "lang": lang,
        "sections": sections,
        "profileParagraphs": project_text_list(cv_data.get("profile", {}).get("paragraphs", [])),
        "highlights": project_text_list(cv_data.get("highlights", {}).get("items", [])),
        "experience": experiences,
        "stack": {
            "noMatches": _resolve_leaf(cv_data["stack"]["noMatches"], lang),
            "resetFilter": _resolve_leaf(cv_data["stack"]["resetFilter"], lang),
            "domains": domains,
        },
        "projects": project_text_list(cv_data.get("projects", [])),
        "education": {
            "degrees": degrees,
            "certifications": {
                "headerId": edu_raw["certifications"]["headerId"],
                "header": _resolve_leaf(edu_raw["certifications"]["header"], lang),
                "items": project_text_list(edu_raw["certifications"]["items"]),
            },
            "management": {
                "headerId": edu_raw["management"]["headerId"],
                "header": _resolve_leaf(edu_raw["management"]["header"], lang),
                "sublistClass": edu_raw["management"].get("sublistClass", "edu-sublist"),
                "items": project_text_list(edu_raw["management"]["items"]),
            },
            "tutoring": {
                "id": tut_raw["id"],
                "compact": tut_m.get("compact", False),
                "text": _resolve_leaf(tut_m["text"], lang),
            }
            if tut_m
            else None,
        },
        "languages": [
            {
                "id": l["id"],
                "name": _resolve_leaf(l["name"], lang),
                "level": _resolve_leaf(l["level"], lang),
                "cefr": l.get("cefr", ""),
            }
            for l in cv_data.get("languages", [])
        ],
        "closing": {
            "availability": _resolve_leaf(cv_data["closing"]["availability"], lang),
            "references": _resolve_leaf(cv_data["closing"]["references"], lang),
            "webLabel": _resolve_leaf(cv_data["closing"]["webLabel"], lang),
            "webUrl": cv_data["closing"]["webUrl"],
            "webDisplay": cv_data["closing"]["webDisplay"],
        },
    }


def f_estadisticas_perfiles(cv_data: dict) -> list[dict]:
    """Computes visibility/word budget statistics across all profiles in profilesCatalog."""
    stats = []
    for prof in cv_data.get("profilesCatalog", []):
        pid = prof["id"]
        proj_es = f_proyectar_cv_por_perfil(cv_data, pid, "es")
        compact_chars = 0
        for p in proj_es["profileParagraphs"]:
            if p["compact"]:
                compact_chars += len(strip_markdown_inline(p["text"]))
        for h in proj_es["highlights"]:
            if h["compact"]:
                compact_chars += len(strip_markdown_inline(h["text"]))
        for e in proj_es["experience"]:
            if e["compact"]:
                compact_chars += len(e["role"]) + len(e["company"])
                for b in e["bullets"]:
                    if b["compact"]:
                        compact_chars += len(strip_markdown_inline(b["text"]))
        stats.append({
            "id": pid,
            "pdfTargetPages": prof.get("pdfTargetPages", 2),
            "paragraphs": len(proj_es["profileParagraphs"]),
            "highlights": len(proj_es["highlights"]),
            "experiences": len(proj_es["experience"]),
            "projects": len(proj_es["projects"]),
            "compactCharsEs": compact_chars,
        })
    return stats


def f_strip_jsonc_comments(raw_text: str) -> str:
    """Strips // line comments, /* */ block comments, and trailing commas while preserving strings."""
    out: list[str] = []
    n = len(raw_text)
    i = 0
    in_string = False
    while i < n:
        ch = raw_text[i]
        if in_string:
            out.append(ch)
            if ch == "\\" and i + 1 < n:
                out.append(raw_text[i + 1])
                i += 2
                continue
            if ch == '"':
                in_string = False
            i += 1
            continue

        if ch == '"':
            in_string = True
            out.append(ch)
            i += 1
            continue

        if ch == "/" and i + 1 < n:
            nxt = raw_text[i + 1]
            if nxt == "/":
                i += 2
                while i < n and raw_text[i] not in ("\n", "\r"):
                    i += 1
                continue
            if nxt == "*":
                i += 2
                while i + 1 < n and not (raw_text[i] == "*" and raw_text[i + 1] == "/"):
                    if raw_text[i] == "\n":
                        out.append("\n")
                    i += 1
                i += 2
                continue

        out.append(ch)
        i += 1

    # Remove trailing commas outside strings safely
    no_comments = "".join(out)
    cleaned: list[str] = []
    m = len(no_comments)
    j = 0
    in_str2 = False
    while j < m:
        c = no_comments[j]
        if in_str2:
            cleaned.append(c)
            if c == "\\" and j + 1 < m:
                cleaned.append(no_comments[j + 1])
                j += 2
                continue
            if c == '"':
                in_str2 = False
            j += 1
            continue
        if c == '"':
            in_str2 = True
            cleaned.append(c)
            j += 1
            continue
        if c == ",":
            k = j + 1
            while k < m and no_comments[k] in " \t\r\n":
                k += 1
            if k < m and no_comments[k] in ("}", "]"):
                j += 1
                continue
        cleaned.append(c)
        j += 1

    return "".join(cleaned)


def f_parsear_jsonc(raw_text: str):
    """Parses a JSONC string into Python data structures."""
    return json.loads(f_strip_jsonc_comments(raw_text))


def f_cargar_jsonc(path: Path):
    """Loads and parses a JSONC file from disk."""
    return f_parsear_jsonc(Path(path).read_text(encoding="utf-8"))


JSONC_SECCIONES = [
    ("meta", "1. Metadatos y Configuración Global", "Metadatos del proyecto, idioma/perfil por defecto, URLs canónicas y SEO."),
    ("contact", "2. Contacto y Enlaces", "Datos de contacto, teléfono en partes, email y enlaces profesionales."),
    ("profilesCatalog", "3. Catálogo de Perfiles", "Definición de perfiles (all, implantacion, fullstack, hosteleria, ...) y pdfTargetPages."),
    ("sections", "4. Secciones y Navegación", "Orden maestro, clases CSS, etiquetas ScrollSpy y discursos de Journey Avatar."),
    ("profile", "5. Perfil Profesional", "Párrafos introductorios con soporte Markdown inline y overrides por perfil."),
    ("highlights", "6. Logros Clave", "Impacto cuantitativo destacado con tags y overrides por perfil."),
    ("experience", "7. Experiencia Profesional", "Trayectoria cronológica con base canónica, bullets por ID y reframing por perfil."),
    ("stack", "8. Stack Tecnológico", "Dominios técnicos, badges interactivos y adaptación por perfil."),
    ("projects", "9. Proyectos Destacados", "Iniciativas open-source y producto con visibilidad y texto adaptado por perfil."),
    ("education", "10. Formación, Certificaciones y Tutoría", "Titulaciones oficiales, certificaciones técnicas, gestión y tutoría."),
    ("languages", "11. Idiomas", "Idiomas y nivel MCER/CEFR."),
    ("closing", "12. Nota de Cierre", "Disponibilidad, referencias y enlace de versión web imprimible."),
]


def f_serializar_a_jsonc(
    cv_data: dict,
    include_regions: bool = True,
    include_comments: bool = True,
    custom_header: str = "",
    section_notes: dict | None = None,
) -> str:
    """Serializes cv_data deterministically to formatted JSONC with BSS code regions and comments."""
    meta = cv_data.get("meta", {})
    lines: list[str] = []
    if include_comments:
        header_comment = custom_header.strip() if custom_header else (
            f"// @file cv.jsonc | @project {meta.get('project', 'DBC - Resume')} | "
            f"@version {meta.get('version', 'v2.0.0')} | @date {meta.get('date', '')}\n"
            "// SSOT Curricular Bidimensional (Perfil × Idioma) — Base Canónica + Overrides Dispersos + Hojas { es, en }"
        )
        for hline in header_comment.splitlines():
            lines.append(hline if hline.lstrip().startswith("//") else f"// {hline}")

    lines.append("{")
    root_entries: list[tuple[str, object]] = []
    if "$schema" in cv_data:
        root_entries.append(("$schema", cv_data["$schema"]))
    known_keys = {k for k, _, _ in JSONC_SECCIONES} | {"$schema"}
    for key, _, _ in JSONC_SECCIONES:
        if key in cv_data:
            root_entries.append((key, cv_data[key]))
    for key, val in cv_data.items():
        if key not in known_keys:
            root_entries.append((key, val))

    sec_meta = {k: (label, desc) for k, label, desc in JSONC_SECCIONES}
    notes_map = section_notes or {}

    for idx, (key, val) in enumerate(root_entries):
        is_last = idx == len(root_entries) - 1
        comma = "" if is_last else ","
        if key == "$schema":
            lines.append(f'  "$schema": {json.dumps(val, ensure_ascii=False)}{comma}')
            continue

        label, default_desc = sec_meta.get(key, (key, ""))
        if include_regions:
            lines.append(f"  // #region [ SECCIÓN ] {label}")
        if include_comments:
            note = notes_map.get(key) or default_desc
            if note:
                for nline in str(note).splitlines():
                    lines.append(f"  // {nline}")

        dumped = json.dumps(val, ensure_ascii=False, indent=2)
        dumped_lines = dumped.splitlines()
        for d_idx, dline in enumerate(dumped_lines):
            if d_idx == 0:
                suffix = comma if len(dumped_lines) == 1 else ""
                lines.append(f'  {json.dumps(key, ensure_ascii=False)}: {dline}{suffix}')
            else:
                suffix = comma if d_idx == len(dumped_lines) - 1 else ""
                lines.append(f"  {dline}{suffix}")

        if include_regions:
            lines.append(f"  // #endregion [ SECCIÓN ] {label}: FIN")
        if not is_last:
            lines.append("")

    lines.append("}")
    return "\n".join(lines) + "\n"


def f_comparar_perfiles(cv_data: dict, p1: str, p2: str, lang: str = "es") -> dict:
    """Computes structural and textual diff between two profile projections."""
    a = f_proyectar_cv_por_perfil(cv_data, p1, lang)
    b = f_proyectar_cv_por_perfil(cv_data, p2, lang)
    exp_a = {e["id"]: e for e in a["experience"]}
    exp_b = {e["id"]: e for e in b["experience"]}
    return {
        "sectionOrderDiff": a["sections"] != b["sections"],
        "onlyInFirstExp": sorted(set(exp_a) - set(exp_b)),
        "onlyInSecondExp": sorted(set(exp_b) - set(exp_a)),
        "sharedExp": sorted(set(exp_a) & set(exp_b)),
    }
