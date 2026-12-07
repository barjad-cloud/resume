/**
 * @file cv-engine.js
 * @path assets/js/cv-engine.js
 * @project DBC - Resume
 * @category Projection Engine / Markdown Parser
 * @author barjad
 * @version v.1.0.1.0
 * @date 2026-12-07
 * @description Motor puro bidimensional (Perfil × Idioma) y parser Markdown inline seguro sin innerHTML.
 */

(function initCvEngine(globalScope) {
  'use strict';

  const INLINE_MD_RE = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g;

  function f_parsear_markdown_inline(text) {
    if (!text) return [];
    const tokens = [];
    let pos = 0;
    let match;
    INLINE_MD_RE.lastIndex = 0;
    while ((match = INLINE_MD_RE.exec(text)) !== null) {
      if (match.index > pos) {
        tokens.push(['text', text.slice(pos, match.index)]);
      }
      const raw = match[0];
      if (raw.startsWith('**') && raw.endsWith('**')) {
        tokens.push(['strong', raw.slice(2, -2)]);
      } else if (raw.startsWith('*') && raw.endsWith('*')) {
        tokens.push(['em', raw.slice(1, -1)]);
      } else if (raw.startsWith('`') && raw.endsWith('`')) {
        tokens.push(['code', raw.slice(1, -1)]);
      }
      pos = match.index + raw.length;
    }
    if (pos < text.length) {
      tokens.push(['text', text.slice(pos)]);
    }
    return tokens;
  }

  function f_strip_markdown_inline(text) {
    return f_parsear_markdown_inline(text)
      .map(tok => tok[1])
      .join('');
  }

  function f_renderizar_markdown_seguro(contenedor, text) {
    const frag = document.createDocumentFragment();
    const tokens = f_parsear_markdown_inline(text);
    tokens.forEach(([kind, val]) => {
      if (kind === 'text') {
        frag.appendChild(document.createTextNode(val));
      } else if (kind === 'strong' || kind === 'em' || kind === 'code') {
        const el = document.createElement(kind);
        el.textContent = val;
        frag.appendChild(el);
      }
    });
    contenedor.replaceChildren(frag);
  }

  function resolveLeaf(obj, lang) {
    if (obj && typeof obj === 'object' && 'es' in obj && 'en' in obj) {
      return obj[lang] || obj.en || '';
    }
    return obj;
  }

  function mergeEntity(entity, profileId, showAll) {
    if (showAll && entity.excludeFromAll) return null;
    const base = Object.assign({}, entity.default || {});
    const override = (entity.profiles && entity.profiles[profileId]) || {};
    const merged = Object.assign({}, base);
    Object.keys(override).forEach(k => {
      if (k !== 'bullets') merged[k] = override[k];
    });

    if (showAll) {
      merged.visible = true;
    } else if (merged.visible === false) {
      return null;
    }

    if (Array.isArray(base.bullets)) {
      const bulletOverrides = override.bullets || {};
      const resolvedBullets = [];
      base.bullets.forEach(b => {
        const bid = b.id;
        const bBase = Object.assign({}, b.default || {});
        const bProf = (b.profiles && b.profiles[profileId]) || {};
        const bExpOv = bulletOverrides[bid] || {};
        const bMerged = Object.assign({}, bBase, bProf, bExpOv);
        if (showAll) {
          bMerged.visible = true;
        } else if (bMerged.visible === false) {
          return;
        }
        resolvedBullets.push({
          id: bid,
          compact: bMerged.compact !== undefined ? bMerged.compact : true,
          weight: bMerged.weight !== undefined ? bMerged.weight : 100,
          text: bMerged.text,
        });
      });
      resolvedBullets.sort((a, b) => a.weight - b.weight);
      merged.bullets = resolvedBullets;
    }

    if (base.quote && typeof base.quote === 'object') {
      const q = Object.assign({}, base.quote);
      if ('quoteVisible' in override) q.visible = override.quoteVisible;
      if ('quoteCompact' in override) q.compact = override.quoteCompact;
      if (showAll) q.visible = true;
      merged.quote = q.visible !== false ? q : null;
    }

    return merged;
  }

  function f_proyectar_cv_por_perfil(cvData, profileId, lang) {
    const catalog = cvData.profilesCatalog || [];
    const catalogMap = {};
    catalog.forEach(p => {
      catalogMap[p.id] = p;
    });
    const defaultVar = (cvData.meta && cvData.meta.defaultVariant) || (catalog[0] && catalog[0].id);
    const profCfg = catalogMap[profileId] || catalogMap[defaultVar];
    const activeId = profCfg.id;
    const showAll = Boolean(profCfg.showAll);

    const secOrderIds = profCfg.sectionOrder || [];
    const orderRank = {};
    secOrderIds.forEach((sid, idx) => {
      orderRank[sid] = idx;
    });

    const sections = (cvData.sections || [])
      .slice()
      .sort((a, b) => {
        const ka =
          a.id === 'closing'
            ? [2, 9999]
            : a.id in orderRank
              ? [0, orderRank[a.id]]
              : [1, a.order || 999];
        const kb =
          b.id === 'closing'
            ? [2, 9999]
            : b.id in orderRank
              ? [0, orderRank[b.id]]
              : [1, b.order || 999];
        return ka[0] !== kb[0] ? ka[0] - kb[0] : ka[1] - kb[1];
      })
      .map(sec => ({
        id: sec.id,
        order: sec.order || 1,
        label: resolveLeaf(sec.label, lang),
        title: resolveLeaf(sec.title, lang),
        speech: sec.speech ? resolveLeaf(sec.speech, lang) : '',
        speechSecondary: sec.speechSecondary ? resolveLeaf(sec.speechSecondary, lang) : '',
        layout: sec.layout || 'single',
        customClass: sec.customClass || '',
        containerClass: sec.containerClass || '',
        collapsible: sec.collapsible !== undefined ? sec.collapsible : true,
        hasFilterBadge: Boolean(sec.hasFilterBadge),
      }));

    function projectTextList(items) {
      return (items || [])
        .map(item => {
          const m = mergeEntity(item, activeId, showAll);
          if (!m) return null;
          return {
            id: item.id,
            tags: item.tags || [],
            compact: m.compact !== undefined ? m.compact : true,
            weight: m.weight !== undefined ? m.weight : 100,
            text: resolveLeaf(m.text, lang),
          };
        })
        .filter(Boolean)
        .sort((a, b) => a.weight - b.weight);
    }

    const experiences = (cvData.experience || [])
      .map(exp => {
        const m = mergeEntity(exp, activeId, showAll);
        if (!m) return null;
        return {
          id: exp.id,
          category: exp.category || 'tech',
          startDate: exp.startDate || '',
          endDate: exp.endDate || '',
          tags: exp.tags || [],
          stack: exp.stack || [],
          compact: m.compact !== undefined ? m.compact : true,
          weight: m.weight !== undefined ? m.weight : 100,
          role: resolveLeaf(m.role, lang),
          company: resolveLeaf(m.company, lang),
          date: resolveLeaf(m.date, lang),
          bullets: (m.bullets || []).map(b => ({
            id: b.id,
            compact: b.compact,
            weight: b.weight,
            text: resolveLeaf(b.text, lang),
          })),
          quote: m.quote
            ? {
                compact: m.quote.compact !== undefined ? m.quote.compact : false,
                text: resolveLeaf(m.quote.text, lang),
                cite: resolveLeaf(m.quote.cite, lang),
              }
            : null,
        };
      })
      .filter(Boolean)
      .sort((a, b) => a.weight - b.weight);

    const domains = ((cvData.stack && cvData.stack.domains) || [])
      .map(dom => {
        const m = mergeEntity(dom, activeId, showAll);
        if (!m) return null;
        return {
          id: dom.id,
          tags: dom.tags || [],
          badges: (dom.badges || []).map(b => {
            const bRes = Object.assign({}, b);
            if (bRes.name) bRes.name = resolveLeaf(bRes.name, lang);
            return bRes;
          }),
          compact: m.compact !== undefined ? m.compact : true,
          weight: m.weight !== undefined ? m.weight : 100,
          name: resolveLeaf(m.name, lang),
          plainBadge: m.plainBadge ? resolveLeaf(m.plainBadge, lang) : '',
        };
      })
      .filter(Boolean)
      .sort((a, b) => a.weight - b.weight);

    const eduRaw = cvData.education || {};
    const degrees = (eduRaw.degrees || [])
      .map(deg => {
        const m = mergeEntity(deg, activeId, showAll);
        if (!m) return null;
        return {
          id: deg.id,
          institution: deg.institution || '',
          area: resolveLeaf(deg.area, lang),
          studyType: resolveLeaf(deg.studyType, lang),
          startDate: deg.startDate || '',
          endDate: deg.endDate || '',
          score: deg.score || '',
          compact: m.compact !== undefined ? m.compact : true,
          weight: m.weight !== undefined ? m.weight : 100,
          text: resolveLeaf(m.text, lang),
        };
      })
      .filter(Boolean)
      .sort((a, b) => a.weight - b.weight);

    const tutRaw = eduRaw.tutoring;
    const tutM = tutRaw ? mergeEntity(tutRaw, activeId, showAll) : null;

    return {
      profile: {
        id: activeId,
        showAll,
        label: resolveLeaf(profCfg.label, lang),
        roleTitle: resolveLeaf(profCfg.roleTitle, lang),
        metaTitle: resolveLeaf(profCfg.metaTitle, lang),
        headline: resolveLeaf(profCfg.headline, lang),
        highlightTags: profCfg.highlightTags || [],
        pdfTargetPages: profCfg.pdfTargetPages || 2,
        contactSubject: profCfg.contactSubject ? resolveLeaf(profCfg.contactSubject, lang) : '',
      },
      lang,
      sections,
      profileParagraphs: projectTextList((cvData.profile && cvData.profile.paragraphs) || []),
      highlights: projectTextList((cvData.highlights && cvData.highlights.items) || []),
      experience: experiences,
      stack: {
        noMatches: resolveLeaf(cvData.stack.noMatches, lang),
        resetFilter: resolveLeaf(cvData.stack.resetFilter, lang),
        domains,
      },
      projects: projectTextList(cvData.projects || []),
      education: {
        degrees,
        certifications: {
          headerId: eduRaw.certifications.headerId,
          header: resolveLeaf(eduRaw.certifications.header, lang),
          items: projectTextList(eduRaw.certifications.items),
        },
        management: {
          headerId: eduRaw.management.headerId,
          header: resolveLeaf(eduRaw.management.header, lang),
          sublistClass: eduRaw.management.sublistClass || 'edu-sublist',
          items: projectTextList(eduRaw.management.items),
        },
        tutoring: tutM
          ? {
              id: tutRaw.id,
              compact: tutM.compact !== undefined ? tutM.compact : false,
              text: resolveLeaf(tutM.text, lang),
            }
          : null,
      },
      languages: (cvData.languages || []).map(l => ({
        id: l.id,
        name: resolveLeaf(l.name, lang),
        level: resolveLeaf(l.level, lang),
        cefr: l.cefr || '',
      })),
      closing: {
        availability: resolveLeaf(cvData.closing.availability, lang),
        references: resolveLeaf(cvData.closing.references, lang),
        webLabel: resolveLeaf(cvData.closing.webLabel, lang),
        webUrl: cvData.closing.webUrl,
        webDisplay: cvData.closing.webDisplay,
      },
    };
  }

  function f_strip_jsonc_comments(rawText) {
    if (!rawText) return '';
    let out = '';
    const n = rawText.length;
    let i = 0;
    let inString = false;
    while (i < n) {
      const ch = rawText[i];
      if (inString) {
        out += ch;
        if (ch === '\\' && i + 1 < n) {
          out += rawText[i + 1];
          i += 2;
          continue;
        }
        if (ch === '"') inString = false;
        i += 1;
        continue;
      }
      if (ch === '"') {
        inString = true;
        out += ch;
        i += 1;
        continue;
      }
      if (ch === '/' && i + 1 < n) {
        const nxt = rawText[i + 1];
        if (nxt === '/') {
          i += 2;
          while (i < n && rawText[i] !== '\n' && rawText[i] !== '\r') i += 1;
          continue;
        }
        if (nxt === '*') {
          i += 2;
          while (i + 1 < n && !(rawText[i] === '*' && rawText[i + 1] === '/')) {
            if (rawText[i] === '\n') out += '\n';
            i += 1;
          }
          i += 2;
          continue;
        }
      }
      out += ch;
      i += 1;
    }

    let cleaned = '';
    const m = out.length;
    let j = 0;
    let inStr2 = false;
    while (j < m) {
      const c = out[j];
      if (inStr2) {
        cleaned += c;
        if (c === '\\' && j + 1 < m) {
          cleaned += out[j + 1];
          j += 2;
          continue;
        }
        if (c === '"') inStr2 = false;
        j += 1;
        continue;
      }
      if (c === '"') {
        inStr2 = true;
        cleaned += c;
        j += 1;
        continue;
      }
      if (c === ',') {
        let k = j + 1;
        while (k < m && (out[k] === ' ' || out[k] === '\t' || out[k] === '\r' || out[k] === '\n')) {
          k += 1;
        }
        if (k < m && (out[k] === '}' || out[k] === ']')) {
          j += 1;
          continue;
        }
      }
      cleaned += c;
      j += 1;
    }
    return cleaned;
  }

  function f_parsear_jsonc(rawText) {
    return JSON.parse(f_strip_jsonc_comments(rawText));
  }

  const JSONC_SECCIONES = [
    [
      'meta',
      '1. Metadatos y Configuración Global',
      'Metadatos del proyecto, idioma/perfil por defecto, URLs canónicas y SEO.',
    ],
    [
      'contact',
      '2. Contacto y Enlaces',
      'Datos de contacto, teléfono en partes, email y enlaces profesionales.',
    ],
    ['profilesCatalog', '3. Catálogo de Perfiles', 'Definición de perfiles y pdfTargetPages.'],
    [
      'sections',
      '4. Secciones y Navegación',
      'Orden maestro, clases CSS, etiquetas ScrollSpy y discursos de Journey Avatar.',
    ],
    [
      'profile',
      '5. Perfil Profesional',
      'Párrafos introductorios con soporte Markdown inline y overrides por perfil.',
    ],
    [
      'highlights',
      '6. Logros Clave',
      'Impacto cuantitativo destacado con tags y overrides por perfil.',
    ],
    [
      'experience',
      '7. Experiencia Profesional',
      'Trayectoria cronológica con base canónica, bullets por ID y reframing por perfil.',
    ],
    [
      'stack',
      '8. Stack Tecnológico',
      'Dominios técnicos, badges interactivos y adaptación por perfil.',
    ],
    [
      'projects',
      '9. Proyectos Destacados',
      'Iniciativas open-source y producto con visibilidad y texto adaptado por perfil.',
    ],
    [
      'education',
      '10. Formación, Certificaciones y Tutoría',
      'Titulaciones oficiales, certificaciones técnicas, gestión y tutoría.',
    ],
    ['languages', '11. Idiomas', 'Idiomas y nivel MCER/CEFR.'],
    [
      'closing',
      '12. Nota de Cierre',
      'Disponibilidad, referencias y enlace de versión web imprimible.',
    ],
  ];

  function f_serializar_a_jsonc(cvData, options = {}) {
    const includeRegions = options.includeRegions !== false;
    const includeComments = options.includeComments !== false;
    const sectionNotes = options.sectionNotes || {};
    const meta = (cvData && cvData.meta) || {};
    const lines = [];

    if (includeComments) {
      const headerTxt =
        (options.customHeader && options.customHeader.trim()) ||
        `// @file cv.jsonc | @project ${meta.project || 'DBC - Resume'} | @version ${meta.version || 'v2.0.0'} | @date ${meta.date || ''}\n` +
          '// SSOT Curricular Bidimensional (Perfil × Idioma) — Base Canónica + Overrides Dispersos + Hojas { es, en }';
      headerTxt.split(/\r?\n/).forEach(line => {
        lines.push(line.trimStart().startsWith('//') ? line : `// ${line}`);
      });
    }

    lines.push('{');
    const rootEntries = [];
    if ('$schema' in cvData) rootEntries.push(['$schema', cvData.$schema]);
    const knownKeys = new Set(['$schema', ...JSONC_SECCIONES.map(s => s[0])]);
    JSONC_SECCIONES.forEach(([key]) => {
      if (key in cvData) rootEntries.push([key, cvData[key]]);
    });
    Object.keys(cvData).forEach(key => {
      if (!knownKeys.has(key)) rootEntries.push([key, cvData[key]]);
    });

    const secMeta = Object.fromEntries(
      JSONC_SECCIONES.map(([k, l, d]) => [k, { label: l, desc: d }]),
    );
    rootEntries.forEach(([key, val], idx) => {
      const isLast = idx === rootEntries.length - 1;
      const comma = isLast ? '' : ',';
      if (key === '$schema') {
        lines.push(`  "$schema": ${JSON.stringify(val)}${comma}`);
        return;
      }
      const info = secMeta[key] || { label: key, desc: '' };
      if (includeRegions) lines.push(`  // #region [ SECCIÓN ] ${info.label}`);
      if (includeComments) {
        const note = sectionNotes[key] || info.desc;
        if (note) {
          String(note)
            .split(/\r?\n/)
            .forEach(nl => lines.push(`  // ${nl}`));
        }
      }
      const dumpedLines = JSON.stringify(val, null, 2).split('\n');
      dumpedLines.forEach((dl, dIdx) => {
        if (dIdx === 0) {
          const suffix = dumpedLines.length === 1 ? comma : '';
          lines.push(`  ${JSON.stringify(key)}: ${dl}${suffix}`);
        } else {
          const suffix = dIdx === dumpedLines.length - 1 ? comma : '';
          lines.push(`  ${dl}${suffix}`);
        }
      });
      if (includeRegions) lines.push(`  // #endregion [ SECCIÓN ] ${info.label}: FIN`);
      if (!isLast) lines.push('');
    });
    lines.push('}');
    return `${lines.join('\n')}\n`;
  }

  const api = {
    f_parsear_markdown_inline,
    f_strip_markdown_inline,
    f_renderizar_markdown_seguro,
    f_proyectar_cv_por_perfil,
    f_strip_jsonc_comments,
    f_parsear_jsonc,
    f_serializar_a_jsonc,
  };

  if (globalScope && typeof globalScope === 'object') {
    const ResumeApp = (globalScope.ResumeApp = globalScope.ResumeApp || {});
    ResumeApp.engine = api;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
