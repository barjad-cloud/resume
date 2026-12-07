#!/usr/bin/env python3
"""
  @file build.py
  @path scripts/build.py
  @project DBC - Resume
  @category Build Tool / SSG Compiler
  @author barjad
  @version v2.0.0
  @date 2026-11-25
  @description Compilador estático nativo sin dependencias (Zero-Build) con proyección 2D (Perfil × Idioma).
  Valida data/cv.jsoncc contra schemas/cv.schema.json y data/ui.toml, compila HTML estático Zero-FOUC,
  templates/sections_gen/*.gen.html y assets/js/i18n.gen.js (CV_SSOT + UI_I18N).
"""

import html
import json
import os
import re
import shutil
import subprocess
import sys
import tomllib
from html.parser import HTMLParser
from pathlib import Path

from cv_engine import (
    f_cargar_jsonc,
    f_comparar_perfiles,
    f_estadisticas_perfiles,
    f_proyectar_cv_por_perfil,
    render_markdown_inline_html,
    va_validar_esquema_cv,
)

ROOT_DIR = Path(__file__).resolve().parent.parent
CV_JSONC = ROOT_DIR / "data" / "cv.jsonc"
SCHEMA_JSON = ROOT_DIR / "schemas" / "cv.schema.json"
UI_TOML = ROOT_DIR / "data" / "ui.toml"
TEMPLATES_DIR = ROOT_DIR / "templates"
SECTIONS_DIR = TEMPLATES_DIR / "sections_gen"
INDEX_HTML = ROOT_DIR / "index.html"
I18N_GEN_JS = ROOT_DIR / "assets" / "js" / "i18n.gen.js"
README_MD = ROOT_DIR / "README.md"
TAG_UL_CLOSE_8SP = "        </ul>"

RESERVED_CV_UI_KEYS = {
    "meta.title",
    "header.subtitle",
    "header.location",
    "header.availability",
    "header.endorsement",
    "drawer.updatedLabel",
}
RESERVED_CV_UI_PREFIXES = ("sec.", "avatar.speech", "variant.")


def va_validar_separacion_ui_cv(ui_data: dict) -> None:
    """Fails deterministically if data/ui.toml contains reserved CV domain keys."""
    violations = []
    for section_name in ("common", "ui_text_es", "ui_text_en"):
        section = ui_data.get(section_name, {})
        for key in section.keys():
            if key in RESERVED_CV_UI_KEYS or key.startswith(RESERVED_CV_UI_PREFIXES):
                violations.append(f"{section_name}.{key}")
    if violations:
        raise ValueError(
            "Violación de separación SSOT en data/ui.toml (claves reservadas de data/cv.jsonc): "
            + ", ".join(violations)
        )


def clean_partial(text: str) -> str:
    """Removes leading comment block from a template partial if present."""
    lines = text.splitlines(keepends=True)
    in_comment = False
    start_idx = 0
    for idx, line in enumerate(lines):
        stripped = line.strip()
        if stripped.startswith("<!--"):
            in_comment = True
        if in_comment and "-->" in stripped:
            in_comment = False
            start_idx = idx + 1
            break
    return "".join(lines[start_idx:]).lstrip("\r\n")


def inject_indented(base_text: str, placeholder: str, content: str) -> str:
    """Injects content into base_text preserving the indentation of the placeholder comment."""
    pattern = rf"^([ \t]*)<!--\s*\{{{{{placeholder}}}}}\s*-->[ \t]*$"
    m = re.search(pattern, base_text, re.MULTILINE)
    if not m:
        return base_text.replace(f"<!-- {{{{{placeholder}}}}} -->", content)
    indent = m.group(1)
    indented = "\n".join(indent + l if l.strip() else "" for l in content.splitlines())
    return base_text[:m.start()] + indented + base_text[m.end():]


def format_with_bss(target_path: Path) -> None:
    """Formats an output file canonically using BSS Foundation (Prettier/ESLint)."""
    resolved = str(target_path.resolve())
    bss_local = ROOT_DIR / "node_modules" / ".bin" / "bss"
    cmd = None
    if bss_local.exists():
        cmd = [str(bss_local), "format", resolved]
    elif shutil.which("bss"):
        cmd = ["bss", "format", resolved]
    elif shutil.which("npx"):
        cmd = ["npx", "--no-install", "bss", "format", resolved]

    if cmd:
        try:
            res = subprocess.run(cmd, cwd=str(ROOT_DIR), capture_output=True, text=True)
            if res.returncode == 0:
                print(f"  ✓ {target_path.name} formatted canonically with BSS Foundation.")
            else:
                err_msg = res.stderr.strip() or res.stdout.strip()
                print(f"  ⚠ BSS format warning ({res.returncode}): {err_msg}")
        except Exception as e:
            print(f"  ⚠ Could not run BSS format: {e}")


def validate_html_tags(html_text: str) -> list[str]:
    """Strictly audits HTML tag nesting and closing tags."""
    void_elements = {
        "area", "base", "br", "col", "embed", "hr", "img", "input",
        "link", "meta", "param", "source", "track", "wbr",
    }
    svg_void = {
        "path", "circle", "rect", "line", "polygon", "polyline",
        "ellipse", "use", "stop", "feDropShadow", "image",
    }
    errors = []
    stack = []

    class Auditor(HTMLParser):
        def handle_starttag(self, tag, attrs):
            if tag.lower() not in void_elements:
                stack.append((tag, dict(attrs).get("id", ""), self.getpos()))

        def handle_endtag(self, tag):
            if tag.lower() in void_elements:
                return
            if not stack:
                errors.append(f"Unexpected closing tag </{tag}> at line {self.getpos()[0]}")
                return
            expected_tag, expected_id, pos = stack.pop()
            if expected_tag.lower() != tag.lower():
                errors.append(
                    f"Mismatched tag: expected </{expected_tag}> (opened at line {pos[0]} id=\"{expected_id}\"), "
                    f"but found </{tag}> at line {self.getpos()[0]}"
                )

    auditor = Auditor()
    auditor.feed(html_text)
    while stack:
        expected_tag, expected_id, pos = stack.pop()
        if expected_tag.lower() not in svg_void:
            errors.append(f"Unclosed tag <{expected_tag}> opened at line {pos[0]} id=\"{expected_id}\"")
    return errors


def compact_attr(item: dict) -> str:
    return f' data-compact="{"true" if item.get("compact", True) else "false"}"'


def render_shell_header(sec: dict) -> str:
    out = [
        '  <div class="section-shell-header">',
        f'    <h2 data-i18n="sec.{sec["id"]}">{html.escape(sec["title"])}</h2>',
        '    <div class="section-shell-actions no-print">',
    ]
    if sec.get("hasFilterBadge", False):
        out.append('      <span class="section-match-badge" hidden></span>')
    if sec.get("collapsible", True):
        out.extend([
            '      <button',
            '        type="button"',
            '        class="section-action-btn section-collapse-btn"',
            '        aria-expanded="true"',
            '        data-i18n-aria="shell.toggleAria"',
            '        aria-label="Toggle section visibility"',
            '      >',
            '        <svg viewBox="0 0 24 24" aria-hidden="true">',
            '          <use href="#ic-chevron-down"></use>',
            '        </svg>',
            '      </button>',
        ])
    out.extend([
        '    </div>',
        '  </div>',
    ])
    return "\n".join(out)


def render_section_shell(sec: dict, body_html: str) -> str:
    classes = ["section-shell"]
    if sec.get("customClass"):
        classes.append(sec["customClass"])
    if sec.get("layout") and sec["layout"] != "single":
        classes.append(f"layout-{sec['layout']}")
    cls_str = " ".join(classes)

    body_classes = ["section-shell-body"]
    if sec.get("containerClass"):
        body_classes.append(sec["containerClass"])
    b_cls_str = " ".join(body_classes)

    header = render_shell_header(sec)
    return f"""<section id="{sec['id']}" class="{cls_str}">
{header}
  <div class="{b_cls_str}">
{body_html}
  </div>
</section>"""


def render_profile(sec: dict, proj: dict) -> str:
    p_tags = []
    for p in proj["profileParagraphs"]:
        inner = render_markdown_inline_html(p["text"])
        p_tags.append(f'    <p{compact_attr(p)}>\n      {inner}\n    </p>')
    return render_section_shell(sec, "\n".join(p_tags))


def render_highlights(sec: dict, proj: dict) -> str:
    li_tags = []
    for item in proj["highlights"]:
        inner = render_markdown_inline_html(item["text"])
        tags_attr = f' data-tags="{" ".join(item["tags"])}"' if item.get("tags") else ""
        li_tags.append(f'        <li{tags_attr}{compact_attr(item)}>\n          {inner}\n        </li>')
    body = '    <div class="highlights-box">\n      <ul>\n' + "\n".join(li_tags) + "\n      </ul>\n    </div>"
    return render_section_shell(sec, body)


def render_stack(sec: dict, proj: dict) -> str:
    lang = proj["lang"]
    rows = []
    for dom in proj["stack"]["domains"]:
        tags_attr = f' data-tags="{" ".join(dom["tags"])}"' if dom.get("tags") else ""
        row = [f'        <tr{tags_attr}{compact_attr(dom)}>']
        row.append(f'          <th scope="row" class="stack-domain">{html.escape(dom["name"])}</th>')
        row.append('          <td>')
        for b in dom.get("badges", []):
            title_attr = f' title="{html.escape(b["title"])}"' if b.get("title") else ""
            if b.get("target"):
                row.append(
                    f'            <button type="button" class="badge" data-stack-target="{html.escape(b["target"])}"{title_attr}>{html.escape(b["name"])}</button>'
                )
            else:
                row.append(f'            <span class="badge"{title_attr}>{html.escape(b["name"])}</span>')
        if dom.get("plainBadge"):
            row.append(f'            <span class="badge-plain">{html.escape(dom["plainBadge"])}</span>')
        row.append('          </td>')
        row.append('        </tr>')
        rows.append("\n".join(row))

    th_domain = "Dominio Técnico" if lang == "es" else "Technical Domain"
    th_skills = "Tecnologías y Competencias" if lang == "es" else "Core Technologies &amp; Frameworks"
    body = f"""    <table class="stack-table">
      <thead class="sr-only">
        <tr>
          <th scope="col" class="stack-domain" data-i18n="stack.thDomain">{th_domain}</th>
          <th scope="col" data-i18n="stack.thSkills">{th_skills}</th>
        </tr>
      </thead>
      <tbody>
""" + "\n".join(rows) + "\n      </tbody>\n    </table>"
    return render_section_shell(sec, body)


def render_experience(sec: dict, proj: dict) -> str:
    items = []
    for exp in proj["experience"]:
        tags_attr = f' data-tags="{" ".join(exp["tags"])}"' if exp.get("tags") else ""
        block = [
            f'    <div class="experience-item"{tags_attr}{compact_attr(exp)}>',
            '      <div class="item-header">',
            f'        <h3>{html.escape(exp["role"])}</h3>',
            f'        <span class="date-right">{html.escape(exp["date"])}</span>',
            '      </div>',
            f'      <div class="company-name">{html.escape(exp["company"])}</div>',
            '      <ul>',
        ]
        for b in exp["bullets"]:
            inner = render_markdown_inline_html(b["text"])
            block.append(f'        <li{compact_attr(b)}>\n          {inner}\n        </li>')
        block.append('      </ul>')
        if exp.get("quote"):
            q = exp["quote"]
            block.extend([
                f'      <blockquote{compact_attr(q)}>',
                f'        <span>{html.escape(q["text"])}</span>',
                f'        <cite>{html.escape(q["cite"])}</cite>',
                '      </blockquote>',
            ])
        block.append('    </div>')
        items.append("\n".join(block))
    return render_section_shell(sec, "\n".join(items))


def render_projects(sec: dict, proj: dict) -> str:
    li_tags = []
    for pr in proj["projects"]:
        tags_attr = f' data-tags="{" ".join(pr["tags"])}"' if pr.get("tags") else ""
        inner = render_markdown_inline_html(pr["text"])
        li_tags.append(f'      <li{tags_attr}{compact_attr(pr)}>\n        {inner}\n      </li>')
    body = '    <ul class="project-list">\n' + "\n".join(li_tags) + "\n    </ul>"
    return render_section_shell(sec, body)


def render_education(sec: dict, proj: dict) -> str:
    edu = proj["education"]
    items = ['    <ul class="edu-list">']
    for d in edu["degrees"]:
        items.append(f'      <li{compact_attr(d)}>\n        {render_markdown_inline_html(d["text"])}\n      </li>')

    certs = edu["certifications"]
    if certs["items"]:
        items.extend([
            '      <li>',
            f'        <span>{render_markdown_inline_html(certs["header"])}</span>',
            '        <ul class="edu-sublist">',
        ])
        for c in certs["items"]:
            tags_attr = f' data-tags="{" ".join(c["tags"])}"' if c.get("tags") else ""
            items.append(f'          <li{tags_attr}{compact_attr(c)}>\n            {render_markdown_inline_html(c["text"])}\n          </li>')
        items.extend([TAG_UL_CLOSE_8SP, '      </li>'])

    mgmt = edu["management"]
    if mgmt["items"]:
        sublist_cls = mgmt.get("sublistClass", "edu-sublist")
        items.extend([
            '      <li>',
            f'        <span>{render_markdown_inline_html(mgmt["header"])}</span>',
            f'        <ul class="edu-sublist {sublist_cls}">',
        ])
        for m in mgmt["items"]:
            items.append(f'          <li{compact_attr(m)}>\n            {render_markdown_inline_html(m["text"])}\n          </li>')
        items.extend([TAG_UL_CLOSE_8SP, '      </li>'])

    if edu.get("tutoring"):
        t = edu["tutoring"]
        items.append(f'      <li{compact_attr(t)}>\n        {render_markdown_inline_html(t["text"])}\n      </li>')

    items.append('    </ul>')
    return render_section_shell(sec, "\n".join(items))


def render_languages(sec: dict, proj: dict) -> str:
    cards = []
    for l in proj["languages"]:
        cards.append(f"""      <div class="language-card">
        <span class="language-name">{html.escape(l["name"])}</span>
        <span class="language-level">{html.escape(l["level"])}</span>
      </div>""")
    body = '    <div class="languages-row">\n' + "\n".join(cards) + '\n    </div>'
    return render_section_shell(sec, body)


def render_closing(sec: dict, proj: dict) -> str:
    closing = proj["closing"]
    return f"""<footer id="resume-closing-note" class="resume-closing-note">
  <div class="closing-line">
    <span>{html.escape(closing["availability"])}</span>
    <span class="closing-sep" aria-hidden="true">&middot;</span>
    <span>{html.escape(closing["references"])}</span>
  </div>
  <div class="closing-line closing-line-web print-only">
    <span>{html.escape(closing["webLabel"])}</span>
    <a href="{html.escape(closing["webUrl"])}" target="_blank" rel="noopener noreferrer">{html.escape(closing["webDisplay"])}</a>
  </div>
</footer>"""


SECTION_RENDERERS = {
    "profile": render_profile,
    "highlights": render_highlights,
    "stack": render_stack,
    "experience": render_experience,
    "projects": render_projects,
    "education": render_education,
    "languages": render_languages,
    "closing": render_closing,
}

SECTION_DESCRIPTIONS = {
    "profile": "Resumen profesional proyectado por perfil",
    "highlights": "Logros clave proyectados por perfil",
    "stack": "Tabla de dominios técnicos y competencias",
    "experience": "Historial laboral proyectado y ordenado por perfil",
    "projects": "Proyectos técnicos destacados",
    "education": "Titulación académica y certificaciones",
    "languages": "Tarjetas de idiomas",
    "closing": "Pie de página institucional y cierre.",
}


def build_json_ld(cv_data: dict, default_lang: str, default_variant: str) -> str:
    """Builds Schema.org ProfilePage + Person JSON-LD strictly from data/cv.jsonc."""
    meta = cv_data["meta"]
    contact = cv_data["contact"]
    proj = f_proyectar_cv_por_perfil(cv_data, default_variant, default_lang)
    canonical = meta["canonicalUrl"]
    payload = {
        "@context": "https://schema.org",
        "@type": "ProfilePage",
        "@id": f"{canonical}#webpage",
        "url": canonical,
        "dateModified": meta["date"],
        "mainEntity": {
            "@type": "Person",
            "@id": f"{canonical}#person",
            "name": contact["nombreCompleto"],
            "jobTitle": proj["profile"]["roleTitle"],
            "url": canonical,
            "image": meta["ogImage"],
            "sameAs": [contact["linkedinUrl"]],
            "address": {
                "@type": "PostalAddress",
                "addressLocality": contact["ciudad"],
                "addressRegion": contact["region"],
                "addressCountry": contact["paisCodigo"],
            },
            "knowsAbout": meta["seoKnowsAbout"],
        },
    }
    return json.dumps(payload, indent=6, ensure_ascii=False)


def build_ui_cv_keys(cv_data: dict) -> tuple[dict, dict]:
    """Derives minimal compatibility text keys for header, sections, avatar and variants from cv.json."""
    text_en: dict[str, str] = {}
    text_es: dict[str, str] = {}
    meta = cv_data["meta"]
    contact = cv_data["contact"]
    catalog = cv_data["profilesCatalog"]
    default_var = next((p for p in catalog if p["id"] == meta["defaultVariant"]), catalog[0])

    text_en["meta.title"] = default_var["metaTitle"]["en"]
    text_es["meta.title"] = default_var["metaTitle"]["es"]
    text_en["header.subtitle"] = default_var["roleTitle"]["en"]
    text_es["header.subtitle"] = default_var["roleTitle"]["es"]
    text_en["header.location"] = contact["ubicacion"]["en"]
    text_es["header.location"] = contact["ubicacion"]["es"]
    text_en["header.availability"] = contact["disponibilidad"]["en"]
    text_es["header.availability"] = contact["disponibilidad"]["es"]
    text_en["header.endorsement"] = contact["recomendaciones"]["en"]
    text_es["header.endorsement"] = contact["recomendaciones"]["es"]

    raw_date = meta.get("date", "2026-11-25")
    meses_en = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
    meses_es = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"]
    d_parts = raw_date.split("-")
    anio_lbl = d_parts[0] if len(d_parts) >= 1 else "2026"
    mes_idx = max(0, min(11, int(d_parts[1]) - 1)) if len(d_parts) >= 2 and d_parts[1].isdigit() else 10
    text_en["drawer.updatedLabel"] = f"Updated {meses_en[mes_idx]} {anio_lbl}"
    text_es["drawer.updatedLabel"] = f"Actualizado {meses_es[mes_idx]} {anio_lbl}"

    for prof in catalog:
        text_en[f"variant.{prof['id']}"] = prof["label"]["en"]
        text_es[f"variant.{prof['id']}"] = prof["label"]["es"]

    for sec in cv_data["sections"]:
        sid = sec["id"]
        if sec["title"]["en"]:
            text_en[f"sec.{sid}"] = sec["title"]["en"]
        if sec["title"]["es"]:
            text_es[f"sec.{sid}"] = sec["title"]["es"]
        if "speech" in sec:
            cap_id = sid[0].upper() + sid[1:]
            text_en[f"avatar.speech{cap_id}"] = sec["speech"]["en"]
            text_es[f"avatar.speech{cap_id}"] = sec["speech"]["es"]
        if "speechSecondary" in sec:
            cap_id = sid[0].upper() + sid[1:]
            text_en[f"avatar.speech{cap_id}2"] = sec["speechSecondary"]["en"]
            text_es[f"avatar.speech{cap_id}2"] = sec["speechSecondary"]["es"]

    text_en["stack.noMatches"] = cv_data["stack"]["noMatches"]["en"]
    text_es["stack.noMatches"] = cv_data["stack"]["noMatches"]["es"]
    text_en["stack.resetFilter"] = cv_data["stack"]["resetFilter"]["en"]
    text_es["stack.resetFilter"] = cv_data["stack"]["resetFilter"]["es"]
    return text_en, text_es


def main():
    args = sys.argv[1:]
    check_only = "--check" in args
    show_stats = "--stats" in args
    diff_arg = next((a.split("=", 1)[1] for a in args if a.startswith("--diff-profiles=")), "")

    if not CV_JSONC.exists():
        sys.exit(f"Error: {CV_JSONC} not found.")
    if not UI_TOML.exists():
        sys.exit(f"Error: {UI_TOML} not found.")

    cv_data = f_cargar_jsonc(CV_JSONC)
    with open(UI_TOML, "rb") as f:
        ui_data = tomllib.load(f)

    schema_errors = va_validar_esquema_cv(cv_data, SCHEMA_JSON)
    if schema_errors:
        sys.exit("Error de esquema/paridad en data/cv.jsoncc:\n  - " + "\n  - ".join(schema_errors))

    try:
        va_validar_separacion_ui_cv(ui_data)
    except ValueError as err:
        sys.exit(f"Error: {err}")

    if show_stats:
        print(json.dumps(f_estadisticas_perfiles(cv_data), indent=2, ensure_ascii=False))
        if check_only is False and not diff_arg and len(args) == 1:
            return

    if diff_arg:
        parts = [p.strip() for p in diff_arg.split(",") if p.strip()]
        if len(parts) != 2:
            sys.exit("Error: --diff-profiles requiere exactamente 2 IDs separados por coma.")
        print(json.dumps(f_comparar_perfiles(cv_data, parts[0], parts[1]), indent=2, ensure_ascii=False))
        if not check_only and "--stats" not in args and len(args) == 1:
            return

    meta = cv_data["meta"]
    version = meta["version"]
    date_str = meta["date"]
    author = meta["author"]
    default_lang = meta["defaultLang"]
    default_variant = meta["defaultVariant"]
    contact = cv_data["contact"]
    catalog = cv_data["profilesCatalog"]

    proj_default = f_proyectar_cv_por_perfil(cv_data, default_variant, default_lang)

    print(f"Compiling DBC Resume ({version} · {date_str} · lang={default_lang} · variant={default_variant})...")

    # Check A4 density budget advisory for 2-page profiles
    a4_threshold = int(os.environ.get("DBC_A4_DENSITY_THRESHOLD", "6200"))
    for st in f_estadisticas_perfiles(cv_data):
        if st["pdfTargetPages"] == 2 and st["compactCharsEs"] > a4_threshold:
            print(f"  ⚠ Density warning: profile '{st['id']}' has {st['compactCharsEs']} compact chars > {a4_threshold} (target 2 pages).")

    # 1. Generate section partials (templates/sections_gen/*.gen.html)
    if not check_only:
        SECTIONS_DIR.mkdir(parents=True, exist_ok=True)
    sections_parts = []
    for sec in proj_default["sections"]:
        sec_id = sec["id"]
        renderer = SECTION_RENDERERS.get(sec_id)
        if not renderer:
            continue
        rendered_html = renderer(sec, proj_default)
        desc = SECTION_DESCRIPTIONS.get(sec_id, f"Sección {sec_id}")
        part_header = f"""<!--
  @file {sec_id}.gen.html
  @path templates/sections_gen/{sec_id}.gen.html
  @project DBC - Resume
  @category Curriculum Vitae / Content
  @author {author}
  @version {version}
  @date {date_str}
  @description {desc}
-->
<!-- ==============================================================================
     AUTOGENERADO POR DBC-BUILDER (scripts/build.py) — NO EDITAR MANUALMENTE
     Fuente única de verdad: data/cv.jsonc
     ============================================================================== -->
"""
        if not check_only:
            (SECTIONS_DIR / f"{sec_id}.gen.html").write_text(part_header + rendered_html + "\n", encoding="utf-8")
        sections_parts.append(rendered_html)

    if not check_only:
        print(f"  ✓ {len(sections_parts)} section partials generated in templates/sections_gen/.")

    # 2. Load structural templates
    base_raw = (TEMPLATES_DIR / "base.html").read_text(encoding="utf-8")
    drawer_raw = (TEMPLATES_DIR / "drawer.html").read_text(encoding="utf-8")
    header_raw = (TEMPLATES_DIR / "header.html").read_text(encoding="utf-8")
    journey_raw = (TEMPLATES_DIR / "journey.html").read_text(encoding="utf-8")
    right_rail_raw = (TEMPLATES_DIR / "right-rail.html").read_text(encoding="utf-8")
    dialogs_raw = (TEMPLATES_DIR / "dialogs.html").read_text(encoding="utf-8")

    drawer = clean_partial(drawer_raw)
    header = clean_partial(header_raw)
    journey = clean_partial(journey_raw)
    right_rail = clean_partial(right_rail_raw)
    dialogs = clean_partial(dialogs_raw)
    sections_combined = "\n".join(sections_parts)

    phone_parts = contact["telefonoPartes"]
    phone_display = " ".join(phone_parts)
    phone_href = "tel:" + "".join(phone_parts)
    email_display = "@".join(contact["emailPartes"])
    email_href = f"mailto:{email_display}"
    ui_lang_sec = ui_data.get(f"ui_text_{default_lang}", {})

    header_replacements = {
        "{{FULL_NAME}}": html.escape(contact["nombreCompleto"]),
        "{{HEADER_SUBTITLE}}": html.escape(proj_default["profile"]["roleTitle"]),
        "{{HEADER_LOCATION}}": html.escape(contact["ubicacion"][default_lang]),
        "{{HEADER_AVAILABILITY}}": html.escape(contact["disponibilidad"][default_lang]),
        "{{PHONE_HREF}}": html.escape(phone_href),
        "{{PHONE_DISPLAY}}": html.escape(phone_display),
        "{{EMAIL_HREF}}": html.escape(email_href),
        "{{EMAIL_DISPLAY}}": html.escape(email_display),
        "{{LINKEDIN_URL}}": html.escape(contact["linkedinUrl"]),
        "{{LINKEDIN_TEXT}}": html.escape(ui_lang_sec.get("header.linkedinText", "LinkedIn")),
        "{{GITHUB_URL}}": html.escape(contact["githubUrl"]),
        "{{HEADER_ENDORSEMENT}}": html.escape(contact["recomendaciones"][default_lang]),
    }
    for k, v in header_replacements.items():
        header = header.replace(k, v)

    variant_btn_lines = []
    for prof in catalog:
        v_id = prof["id"]
        is_selected = "true" if v_id == default_variant else "false"
        lbl = html.escape(prof["label"][default_lang])
        variant_btn_lines.append(
            f'        <button type="button" class="stack-chip" role="tab" '
            f'data-variant-btn="{html.escape(v_id)}" data-i18n="variant.{html.escape(v_id)}" '
            f'aria-selected="{is_selected}">{lbl}</button>'
        )
    drawer = drawer.replace("{{VARIANT_BUTTONS}}", "\n".join(variant_btn_lines))

    base_body = clean_partial(base_raw)
    base_replacements = {
        "{{HTML_LANG}}": html.escape(default_lang),
        "{{DEFAULT_LANG}}": html.escape(default_lang),
        "{{DEFAULT_VARIANT}}": html.escape(default_variant),
        "{{META_TITLE}}": html.escape(proj_default["profile"]["metaTitle"]),
        "{{META_DESCRIPTION}}": html.escape(meta["metaDescription"][default_lang]),
        "{{CANONICAL_URL}}": html.escape(meta["canonicalUrl"]),
        "{{OG_IMAGE}}": html.escape(meta["ogImage"]),
        "{{JSON_LD}}": build_json_ld(cv_data, default_lang, default_variant),
    }
    for k, v in base_replacements.items():
        base_body = base_body.replace(k, v)

    # 3. Assemble index.html
    html_out = inject_indented(base_body, "DRAWER", drawer)
    html_out = inject_indented(html_out, "HEADER", header)
    html_out = inject_indented(html_out, "JOURNEY", journey)
    html_out = inject_indented(html_out, "SECTIONS", sections_combined)
    html_out = inject_indented(html_out, "RIGHT_RAIL", right_rail)
    html_out = inject_indented(html_out, "DIALOGS", dialogs)

    html_out = re.sub(
        r'<span id="drawer-version-label">[^<]+</span>',
        f'<span id="drawer-version-label">{version}</span>',
        html_out,
    )

    index_header = f"""<!--
  @file index.html
  @path index.html
  @project DBC - Resume
  @category Presentation Layer / Production Build
  @author {author}
  @version {version}
  @date {date_str}
  @description CV interactivo, accesible y print-ready para ATS, Web y PDF A4.
-->
<!-- ==============================================================================
     AUTOGENERADO POR DBC-BUILDER (scripts/build.py) — NO EDITAR MANUALMENTE
     Fuentes de verdad: data/cv.jsonc y data/ui.toml
     ============================================================================== -->
"""
    if html_out.startswith("<!doctype html>"):
        rest = html_out[len("<!doctype html>"):].lstrip("\r\n")
        final_html = f"<!doctype html>\n{index_header}{rest}"
    else:
        final_html = index_header + html_out

    tag_errors = validate_html_tags(final_html)
    if tag_errors:
        print(f"  ❌ HTML Tag Errors detected in {INDEX_HTML.name}:")
        for err in tag_errors:
            print(f"     - {err}")
        sys.exit(1)
    if not check_only:
        print("  ✓ HTML tag nesting validated (0 unclosed/mismatched tags).")
        INDEX_HTML.write_text(final_html, encoding="utf-8")
        print(f"  ✓ {INDEX_HTML.name} generated successfully ({len(final_html.splitlines())} lines).")
        format_with_bss(INDEX_HTML)

    # 4. Generate assets/js/i18n.gen.js
    i18n_header = f"""/**
 * @file i18n.gen.js
 * @path assets/js/i18n.gen.js
 * @project DBC - Resume
 * @category i18n / Localization & CV SSOT
 * @author {author}
 * @version {version}
 * @date {date_str}
 * @description Diccionario UI genérico (data/ui.toml) y árbol SSOT normalizado (data/cv.jsonc) para proyección 2D en cliente.
 */

// ==============================================================================
// AUTOGENERADO POR DBC-BUILDER (scripts/build.py) — NO EDITAR MANUALMENTE
// Fuentes de verdad: data/cv.jsonc y data/ui.toml
// ==============================================================================
"""

    cv_text_en, cv_text_es = build_ui_cv_keys(cv_data)
    sec_index = [
        {
            "id": s["id"],
            "etiquetaEn": s["label"]["en"],
            "etiquetaEs": s["label"]["es"],
            "orden": s["order"],
        }
        for s in sorted(cv_data["sections"], key=lambda x: x.get("order", 999))
        if s["id"] != "closing"
    ]

    i18n_comun = ui_data.get("common", {})
    ui_text_es = ui_data.get("ui_text_es", {})
    ui_text_en = ui_data.get("ui_text_en", {})

    merged_en_text = dict(i18n_comun)
    merged_en_text.update(ui_text_en)
    merged_en_text.update(cv_text_en)

    merged_es_text = dict(i18n_comun)
    merged_es_text.update(ui_text_es)
    merged_es_text.update(cv_text_es)

    contact_dict = {
        "nombreCompleto": contact["nombreCompleto"],
        "nombreVcard": contact["nombreVcard"],
        "tituloEn": proj_default["profile"]["roleTitle"] if default_lang == "en" else catalog[1]["roleTitle"]["en"],
        "tituloEs": proj_default["profile"]["roleTitle"] if default_lang == "es" else catalog[1]["roleTitle"]["es"],
        "ciudad": contact["ciudad"],
        "region": contact["region"],
        "paisCodigo": contact["paisCodigo"],
        "telefonoPartes": contact["telefonoPartes"],
        "emailPartes": contact["emailPartes"],
        "linkedinUrl": contact["linkedinUrl"],
        "githubUrl": contact["githubUrl"],
        "webUrl": contact["webUrl"],
        "ubicacionEn": contact["ubicacion"]["en"],
        "ubicacionEs": contact["ubicacion"]["es"],
        "disponibilidadEn": contact["disponibilidad"]["en"],
        "disponibilidadEs": contact["disponibilidad"]["es"],
        "recomendacionesEn": contact["recomendaciones"]["en"],
        "recomendacionesEs": contact["recomendaciones"]["es"],
        "ogImage": meta["ogImage"],
    }

    variants_meta = {
        prof["id"]: {
            "id": prof["id"],
            "showAll": bool(prof.get("showAll", False)),
            "generatePdf": bool(prof.get("generatePdf", True)),
            "labelEn": prof["label"]["en"],
            "labelEs": prof["label"]["es"],
            "tituloEn": prof["roleTitle"]["en"],
            "tituloEs": prof["roleTitle"]["es"],
            "metaTitleEn": prof["metaTitle"]["en"],
            "metaTitleEs": prof["metaTitle"]["es"],
            "headlineEn": prof["headline"]["en"],
            "headlineEs": prof["headline"]["es"],
            "pdfTargetPages": prof["pdfTargetPages"],
            "contactSubjectEn": prof.get("contactSubject", {}).get("en", ""),
            "contactSubjectEs": prof.get("contactSubject", {}).get("es", ""),
        }
        for prof in catalog
    }

    app_meta = {
        "version": version,
        "date": date_str,
        "fechaActualizacion": date_str[:7],
    }

    js_code = [
        i18n_header,
        "(function initResumeI18n(globalScope) {",
        "  'use strict';\n",
        f"  const DEFAULT_LANG = {json.dumps(default_lang)};",
        f"  const DEFAULT_VARIANT = {json.dumps(default_variant)};\n",
        "  const APP_META = " + json.dumps(app_meta, indent=4, ensure_ascii=False) + ";\n",
        "  const SECCIONES_INDICE = " + json.dumps(sec_index, indent=4, ensure_ascii=False) + ";\n",
        "  const CONFIG_CONTACTO = " + json.dumps(contact_dict, indent=4, ensure_ascii=False) + ";\n",
        "  const VARIANTS_META = " + json.dumps(variants_meta, indent=4, ensure_ascii=False) + ";\n",
        "  const CV_SSOT = " + json.dumps(cv_data, indent=4, ensure_ascii=False) + ";\n",
        "  const I18N_COMUN = " + json.dumps(i18n_comun, indent=4, ensure_ascii=False) + ";\n",
        "  const DICCIONARIO = {",
        "    en: {",
        "      text: " + json.dumps(merged_en_text, indent=8, ensure_ascii=False) + ",",
        "      rich: {},",
        "    },",
        "    es: {",
        "      text: " + json.dumps(merged_es_text, indent=8, ensure_ascii=False) + ",",
        "      rich: {},",
        "    },",
        "  };\n",
        "  globalScope.RESUME_I18N = {",
        "    DEFAULT_LANG,",
        "    DEFAULT_VARIANT,",
        "    APP_META,",
        "    SECCIONES_INDICE,",
        "    CONFIG_CONTACTO,",
        "    VARIANTS_META,",
        "    CV_SSOT,",
        "    I18N_COMUN,",
        "    DICCIONARIO,",
        "  };",
        "})(window);\n",
    ]

    final_i18n = "\n".join(js_code)
    if check_only:
        if not I18N_GEN_JS.exists() or I18N_GEN_JS.read_text(encoding="utf-8") != final_i18n:
            sys.exit("Error: assets/js/i18n.gen.js is out of sync with data/cv.jsonc / data/ui.toml.")
        print("  ✓ Build check passed (schemas, leaf-i18n parity, i18n.gen.js & HTML valid).")
        return

    I18N_GEN_JS.write_text(final_i18n, encoding="utf-8")
    print(f"  ✓ {I18N_GEN_JS.name} generated successfully ({len(final_html.splitlines())} HTML lines / {len(final_i18n.splitlines())} JS lines).")

    # 5. Sync README metadata banner if present
    if README_MD.exists():
        readme_text = README_MD.read_text(encoding="utf-8")
        tag_date = date_str[:7].replace("-", "_")
        meta_block = (
            "<!-- resume-meta:start -->\n"
            f"**Version:** `{version}` · **Last Updated:** `{date_str[:7]}` · **PDF Release Tag:** `v{tag_date}`\n"
            "<!-- resume-meta:end -->"
        )
        readme_updated = re.sub(
            r"<!-- resume-meta:start -->.*?<!-- resume-meta:end -->",
            meta_block,
            readme_text,
            count=1,
            flags=re.DOTALL,
        )
        if readme_updated != readme_text:
            README_MD.write_text(readme_updated, encoding="utf-8")
            print(f"  ✓ {README_MD.name} metadata banner updated.")

    print(f"Build complete ({version} · {date_str} · {len(catalog)} profiles).")


if __name__ == "__main__":
    main()
