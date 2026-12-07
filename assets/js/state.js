/**
 * @file state.js
 * @path assets/js/state.js
 * @project DBC - Resume
 * @category State Management / UI Tokens
 * @author barjad
 * @version v.1.0.1.0
 * @date 2026-12-07
 * @description Gestión reactiva de estado (tema, densidad, escala de fuentes), persistencia y renderizado seguro de tokens.
 */

(function initStateModule(globalScope) {
  'use strict';

  const ResumeApp = (globalScope.ResumeApp = globalScope.ResumeApp || {});
  const i18nData = globalScope.RESUME_I18N || {};
  const { DICCIONARIO } = i18nData;
  const DEFAULT_LANG = i18nData.DEFAULT_LANG || 'es';
  const DEFAULT_VARIANT = i18nData.DEFAULT_VARIANT || 'implantacion';
  const VARIANTS_META = i18nData.VARIANTS_META || {};

  const VALID_LANGS = ['en', 'es'];
  const VALID_VARIANTS = Object.keys(VARIANTS_META).length
    ? Object.keys(VARIANTS_META)
    : ['implantacion', 'fullstack'];
  const VALID_THEMES = ['system', 'light', 'dark', 'daniel'];
  const VALID_DENSITIES = ['full', 'compact'];

  const STORAGE_KEYS = {
    lang: 'cv_lang',
    variant: 'cv_variant',
    theme: 'cv_theme',
    drawerDesktop: 'cv_drawer_desktop',
    density: 'cv_density',
    keepSections: 'cv_keep_sections',
    fontScale: 'cv_font_scale',
  };

  const estado = {
    abiertoDesktop: true,
    abiertoMovil: false,
    idioma: DEFAULT_LANG,
    variante: DEFAULT_VARIANT,
    tema: 'light',
    stackActivo: null,
    densidad: 'full',
    noCortarSecciones: true,
    escalaTexto: 'md',
    destacarMetricas: false,
  };

  let toastTimer = null;
  const feedbackTimers = new WeakMap();

  function f_leer_storage(clave, defecto) {
    try {
      const val = globalScope.localStorage.getItem(clave);
      return val !== null ? val : defecto;
    } catch (_err) {
      return defecto;
    }
  }

  function f_guardar_storage(clave, valor) {
    try {
      globalScope.localStorage.setItem(clave, valor);
    } catch (_err) {}
  }

  function t(clave, idioma = estado.idioma) {
    const langDict = DICCIONARIO[idioma] || DICCIONARIO.en;
    if (Object.prototype.hasOwnProperty.call(langDict.text, clave)) {
      return langDict.text[clave];
    }
    return DICCIONARIO.en.text[clave] || '';
  }

  const f_traducir_texto = t;

  function f_resolver_idioma_inicial() {
    try {
      const params = new URLSearchParams(globalScope.location.search);
      const queryLang = (params.get('lang') || '').toLowerCase();
      if (VALID_LANGS.includes(queryLang)) return queryLang;
    } catch (_err) {}
    const stored = f_leer_storage(STORAGE_KEYS.lang, DEFAULT_LANG).toLowerCase();
    return VALID_LANGS.includes(stored) ? stored : DEFAULT_LANG;
  }

  function f_resolver_variante_inicial() {
    try {
      const params = new URLSearchParams(globalScope.location.search);
      const queryVar = (params.get('profile') || '').toLowerCase();
      if (VALID_VARIANTS.includes(queryVar)) return queryVar;
    } catch (_err) {}
    const stored = f_leer_storage(STORAGE_KEYS.variant, DEFAULT_VARIANT).toLowerCase();
    return VALID_VARIANTS.includes(stored) ? stored : DEFAULT_VARIANT;
  }

  function f_construir_svg_icon(href) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
    use.setAttribute('href', href);
    svg.appendChild(use);
    return svg;
  }

  function f_crear_shell_seccion(sec, bodyChild) {
    const section = document.createElement('section');
    section.id = sec.id;
    const classes = ['section-shell'];
    if (sec.customClass) classes.push(sec.customClass);
    if (sec.layout && sec.layout !== 'single') classes.push(`layout-${sec.layout}`);
    section.className = classes.join(' ');

    const header = document.createElement('div');
    header.className = 'section-shell-header';
    const h2 = document.createElement('h2');
    h2.setAttribute('data-i18n', `sec.${sec.id}`);
    h2.textContent = sec.title || '';
    header.appendChild(h2);

    const actions = document.createElement('div');
    actions.className = 'section-shell-actions no-print';
    if (sec.hasFilterBadge) {
      const badge = document.createElement('span');
      badge.className = 'section-match-badge';
      badge.hidden = true;
      actions.appendChild(badge);
    }
    if (sec.collapsible !== false) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'section-action-btn section-collapse-btn';
      btn.setAttribute('aria-expanded', 'true');
      btn.setAttribute('data-i18n-aria', 'shell.toggleAria');
      btn.setAttribute('aria-label', t('shell.toggleAria') || 'Toggle section visibility');
      btn.appendChild(f_construir_svg_icon('#ic-chevron-down'));
      actions.appendChild(btn);
    }
    header.appendChild(actions);

    const body = document.createElement('div');
    body.className = sec.containerClass
      ? `section-shell-body ${sec.containerClass}`
      : 'section-shell-body';
    if (bodyChild) body.appendChild(bodyChild);

    section.appendChild(header);
    section.appendChild(body);
    return section;
  }

  function f_renderizar_cuerpo_cv(variante = estado.variante, idioma = estado.idioma) {
    const root = document.getElementById('cv-sections-root');
    const cvSsot = i18nData.CV_SSOT;
    const engine = ResumeApp.engine;
    if (!root || !cvSsot || !engine) return;

    const collapsedIds = new Set();
    root.querySelectorAll('.section-shell.is-collapsed').forEach(el => {
      if (el.id) collapsedIds.add(el.id);
    });

    const proj = engine.f_proyectar_cv_por_perfil(cvSsot, variante, idioma);
    const renderMd = engine.f_renderizar_markdown_seguro;
    const frag = document.createDocumentFragment();

    if (Array.isArray(i18nData.SECCIONES_INDICE)) {
      const nuevosIndices = proj.sections
        .filter(s => s.id !== 'closing')
        .map((s, idx) => {
          const rawSec = (cvSsot.sections || []).find(r => r.id === s.id) || {};
          return {
            id: s.id,
            etiquetaEn: (rawSec.label && rawSec.label.en) || s.label,
            etiquetaEs: (rawSec.label && rawSec.label.es) || s.label,
            orden: idx + 1,
          };
        });
      i18nData.SECCIONES_INDICE.splice(0, i18nData.SECCIONES_INDICE.length, ...nuevosIndices);
    }

    proj.sections.forEach(sec => {
      if (sec.id === 'closing') {
        const footer = document.createElement('footer');
        footer.id = 'resume-closing-note';
        footer.className = 'resume-closing-note';
        const l1 = document.createElement('div');
        l1.className = 'closing-line';
        const s1 = document.createElement('span');
        s1.textContent = proj.closing.availability;
        const sep = document.createElement('span');
        sep.className = 'closing-sep';
        sep.setAttribute('aria-hidden', 'true');
        sep.textContent = ' · ';
        const s2 = document.createElement('span');
        s2.textContent = proj.closing.references;
        l1.appendChild(s1);
        l1.appendChild(sep);
        l1.appendChild(s2);

        const l2 = document.createElement('div');
        l2.className = 'closing-line closing-line-web print-only';
        const s3 = document.createElement('span');
        s3.textContent = proj.closing.webLabel + ' ';
        const a = document.createElement('a');
        a.href = proj.closing.webUrl;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.textContent = proj.closing.webDisplay;
        l2.appendChild(s3);
        l2.appendChild(a);

        footer.appendChild(l1);
        footer.appendChild(l2);
        frag.appendChild(footer);
        return;
      }

      let bodyNode = null;
      if (sec.id === 'profile') {
        const wrap = document.createDocumentFragment();
        proj.profileParagraphs.forEach(p => {
          const el = document.createElement('p');
          el.setAttribute('data-compact', String(p.compact));
          renderMd(el, p.text);
          wrap.appendChild(el);
        });
        bodyNode = wrap;
      } else if (sec.id === 'highlights') {
        const box = document.createElement('div');
        box.className = 'highlights-box';
        const ul = document.createElement('ul');
        proj.highlights.forEach(h => {
          const li = document.createElement('li');
          if (h.tags && h.tags.length) li.setAttribute('data-tags', h.tags.join(' '));
          li.setAttribute('data-compact', String(h.compact));
          renderMd(li, h.text);
          ul.appendChild(li);
        });
        box.appendChild(ul);
        bodyNode = box;
      } else if (sec.id === 'stack') {
        const table = document.createElement('table');
        table.className = 'stack-table';
        const thead = document.createElement('thead');
        thead.className = 'sr-only';
        const trH = document.createElement('tr');
        const th1 = document.createElement('th');
        th1.scope = 'col';
        th1.className = 'stack-domain';
        th1.textContent = t('stack.thDomain', idioma);
        const th2 = document.createElement('th');
        th2.scope = 'col';
        th2.textContent = t('stack.thSkills', idioma);
        trH.appendChild(th1);
        trH.appendChild(th2);
        thead.appendChild(trH);
        const tbody = document.createElement('tbody');
        proj.stack.domains.forEach(dom => {
          const tr = document.createElement('tr');
          if (dom.tags && dom.tags.length) tr.setAttribute('data-tags', dom.tags.join(' '));
          tr.setAttribute('data-compact', String(dom.compact));
          const th = document.createElement('th');
          th.scope = 'row';
          th.className = 'stack-domain';
          th.textContent = dom.name;
          const td = document.createElement('td');
          (dom.badges || []).forEach(b => {
            if (b.target) {
              const btn = document.createElement('button');
              btn.type = 'button';
              btn.className = 'badge';
              btn.setAttribute('data-stack-target', b.target);
              if (b.title) btn.title = b.title;
              btn.textContent = b.name;
              td.appendChild(btn);
            } else {
              const sp = document.createElement('span');
              sp.className = 'badge';
              if (b.title) sp.title = b.title;
              sp.textContent = b.name;
              td.appendChild(sp);
            }
            td.appendChild(document.createTextNode(' '));
          });
          if (dom.plainBadge) {
            const pb = document.createElement('span');
            pb.className = 'badge-plain';
            pb.textContent = dom.plainBadge;
            td.appendChild(pb);
          }
          tr.appendChild(th);
          tr.appendChild(td);
          tbody.appendChild(tr);
        });
        table.appendChild(thead);
        table.appendChild(tbody);
        bodyNode = table;
      } else if (sec.id === 'experience') {
        const wrap = document.createDocumentFragment();
        proj.experience.forEach(exp => {
          const item = document.createElement('div');
          item.className = 'experience-item';
          if (exp.tags && exp.tags.length) item.setAttribute('data-tags', exp.tags.join(' '));
          item.setAttribute('data-compact', String(exp.compact));

          const ih = document.createElement('div');
          ih.className = 'item-header';
          const h3 = document.createElement('h3');
          h3.textContent = exp.role;
          const dr = document.createElement('span');
          dr.className = 'date-right';
          dr.textContent = exp.date;
          ih.appendChild(h3);
          ih.appendChild(dr);

          const comp = document.createElement('div');
          comp.className = 'company-name';
          comp.textContent = exp.company;

          const ul = document.createElement('ul');
          exp.bullets.forEach(b => {
            const li = document.createElement('li');
            li.setAttribute('data-compact', String(b.compact));
            renderMd(li, b.text);
            ul.appendChild(li);
          });

          item.appendChild(ih);
          item.appendChild(comp);
          item.appendChild(ul);

          if (exp.quote) {
            const bq = document.createElement('blockquote');
            bq.setAttribute('data-compact', String(exp.quote.compact));
            const qs = document.createElement('span');
            qs.textContent = exp.quote.text;
            const qc = document.createElement('cite');
            qc.textContent = exp.quote.cite;
            bq.appendChild(qs);
            bq.appendChild(qc);
            item.appendChild(bq);
          }
          wrap.appendChild(item);
        });
        bodyNode = wrap;
      } else if (sec.id === 'projects') {
        const ul = document.createElement('ul');
        ul.className = 'project-list';
        proj.projects.forEach(pr => {
          const li = document.createElement('li');
          if (pr.tags && pr.tags.length) li.setAttribute('data-tags', pr.tags.join(' '));
          li.setAttribute('data-compact', String(pr.compact));
          renderMd(li, pr.text);
          ul.appendChild(li);
        });
        bodyNode = ul;
      } else if (sec.id === 'education') {
        const ul = document.createElement('ul');
        ul.className = 'edu-list';
        proj.education.degrees.forEach(d => {
          const li = document.createElement('li');
          li.setAttribute('data-compact', String(d.compact));
          renderMd(li, d.text);
          ul.appendChild(li);
        });
        if (proj.education.certifications.items.length) {
          const liC = document.createElement('li');
          const spC = document.createElement('span');
          renderMd(spC, proj.education.certifications.header);
          const subC = document.createElement('ul');
          subC.className = 'edu-sublist';
          proj.education.certifications.items.forEach(c => {
            const li = document.createElement('li');
            if (c.tags && c.tags.length) li.setAttribute('data-tags', c.tags.join(' '));
            li.setAttribute('data-compact', String(c.compact));
            renderMd(li, c.text);
            subC.appendChild(li);
          });
          liC.appendChild(spC);
          liC.appendChild(subC);
          ul.appendChild(liC);
        }
        if (proj.education.management.items.length) {
          const liM = document.createElement('li');
          const spM = document.createElement('span');
          renderMd(spM, proj.education.management.header);
          const subM = document.createElement('ul');
          subM.className = `edu-sublist ${proj.education.management.sublistClass}`;
          proj.education.management.items.forEach(m => {
            const li = document.createElement('li');
            li.setAttribute('data-compact', String(m.compact));
            renderMd(li, m.text);
            subM.appendChild(li);
          });
          liM.appendChild(spM);
          liM.appendChild(subM);
          ul.appendChild(liM);
        }
        if (proj.education.tutoring) {
          const liT = document.createElement('li');
          liT.setAttribute('data-compact', String(proj.education.tutoring.compact));
          renderMd(liT, proj.education.tutoring.text);
          ul.appendChild(liT);
        }
        bodyNode = ul;
      } else if (sec.id === 'languages') {
        const row = document.createElement('div');
        row.className = 'languages-row';
        proj.languages.forEach(l => {
          const card = document.createElement('div');
          card.className = 'language-card';
          const n = document.createElement('span');
          n.className = 'language-name';
          n.textContent = l.name;
          const lv = document.createElement('span');
          lv.className = 'language-level';
          lv.textContent = l.level;
          card.appendChild(n);
          card.appendChild(lv);
          row.appendChild(card);
        });
        bodyNode = row;
      }

      const shellEl = f_crear_shell_seccion(sec, bodyNode);
      if (collapsedIds.has(sec.id)) {
        shellEl.classList.add('is-collapsed');
        const cBtn = shellEl.querySelector('.section-collapse-btn');
        if (cBtn) cBtn.setAttribute('aria-expanded', 'false');
      }
      frag.appendChild(shellEl);
    });

    root.replaceChildren(frag);

    const mobileBadge = document.getElementById('mobile-profile-badge');
    if (mobileBadge) {
      if (proj.profile.showAll) {
        mobileBadge.hidden = true;
        mobileBadge.textContent = '';
      } else {
        mobileBadge.textContent = proj.profile.label;
        mobileBadge.hidden = false;
      }
    }

    const announcer = document.getElementById('cv-live-announcer');
    if (announcer) {
      announcer.textContent = `${proj.profile.label} (${idioma.toUpperCase()})`;
    }
  }

  function f_aplicar_variante(variante, opciones = { actualizarUrl: false, omitirRender: false }) {
    const varSegura = VALID_VARIANTS.includes(variante) ? variante : DEFAULT_VARIANT;
    estado.variante = varSegura;
    document.documentElement.setAttribute('data-variant', varSegura);

    document.querySelectorAll('[data-variant-btn]').forEach(btn => {
      btn.setAttribute('aria-selected', String(btn.getAttribute('data-variant-btn') === varSegura));
    });

    if (!opciones.omitirRender) {
      f_renderizar_cuerpo_cv(varSegura, estado.idioma);
      if (ResumeApp.stackKpi) {
        ResumeApp.stackKpi.f_contar_coincidencias_stack();
        if (estado.stackActivo) ResumeApp.stackKpi.f_resaltar_stack(estado.stackActivo);
        if (estado.destacarMetricas) ResumeApp.stackKpi.f_resaltar_kpis_en_dom();
      }
    }

    const vMeta = VARIANTS_META[varSegura];
    if (vMeta) {
      const isEs = estado.idioma === 'es';
      const titleText = isEs ? vMeta.metaTitleEs : vMeta.metaTitleEn;
      const roleText = isEs ? vMeta.tituloEs : vMeta.tituloEn;
      if (titleText) document.title = titleText;
      const subEl = document.querySelector('.subtitle[data-i18n="header.subtitle"]');
      if (subEl && roleText) subEl.textContent = roleText;

      const jsonLdEl = document.getElementById('resume-jsonld');
      if (jsonLdEl && jsonLdEl.textContent && roleText) {
        try {
          const data = JSON.parse(jsonLdEl.textContent);
          if (data && data.mainEntity) {
            data.mainEntity.jobTitle = roleText;
            jsonLdEl.textContent = JSON.stringify(data);
          }
        } catch (_err) {}
      }
    }

    if (
      ResumeApp.export &&
      typeof ResumeApp.export.f_sincronizar_enlaces_pdf_y_version === 'function'
    ) {
      const meta = i18nData.APP_META || {};
      ResumeApp.export.f_sincronizar_enlaces_pdf_y_version(
        meta.fechaActualizacion || '2026-11',
        meta.version || 'v2.0.0',
        estado.idioma,
        varSegura,
      );
    }

    f_guardar_storage(STORAGE_KEYS.variant, varSegura);
    if (opciones.actualizarUrl) {
      try {
        const url = new URL(globalScope.location.href);
        if (varSegura === DEFAULT_VARIANT) url.searchParams.delete('profile');
        else url.searchParams.set('profile', varSegura);
        globalScope.history.replaceState({}, '', url.toString());
      } catch (_err) {}
    }
  }

  function f_capturar_tokens_nodo(contenedor) {
    const tokens = [];
    contenedor.childNodes.forEach(nodo => {
      if (nodo.nodeType === 3 && nodo.textContent) {
        tokens.push(nodo.textContent);
      } else if (nodo.nodeType === 1) {
        const tag = nodo.nodeName.toLowerCase();
        if (tag === 'strong' || tag === 'em') {
          tokens.push([tag, nodo.textContent || '']);
        } else {
          tokens.push(nodo.textContent || '');
        }
      }
    });
    return tokens;
  }

  function f_capturar_en_desde_dom() {
    const enDict = DICCIONARIO.en;
    if (!enDict.rich) enDict.rich = {};

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const k = el.getAttribute('data-i18n');
      if (k && !Object.prototype.hasOwnProperty.call(enDict.text, k)) {
        enDict.text[k] = (el.textContent || '').replace(/\s+/g, ' ').trim();
      }
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
      const k = el.getAttribute('data-i18n-aria');
      if (k && !Object.prototype.hasOwnProperty.call(enDict.text, k)) {
        enDict.text[k] = el.getAttribute('aria-label') || '';
      }
    });

    document.querySelectorAll('[data-i18n-alt]').forEach(el => {
      const k = el.getAttribute('data-i18n-alt');
      if (k && !Object.prototype.hasOwnProperty.call(enDict.text, k)) {
        enDict.text[k] = el.getAttribute('alt') || '';
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const k = el.getAttribute('data-i18n-placeholder');
      if (k && !Object.prototype.hasOwnProperty.call(enDict.text, k)) {
        enDict.text[k] = el.getAttribute('placeholder') || '';
      }
    });

    document.querySelectorAll('[data-i18n-rich]').forEach(el => {
      const k = el.getAttribute('data-i18n-rich');
      if (k) enDict.rich[k] = f_capturar_tokens_nodo(/** @type {HTMLElement} */ (el));
    });
  }

  function f_renderizar_nodos_seguros(contenedor, tokens) {
    const fragmento = document.createDocumentFragment();
    tokens.forEach(token => {
      if (typeof token === 'string') {
        fragmento.appendChild(document.createTextNode(token));
      } else if (Array.isArray(token) && token.length === 2) {
        const [tag, texto] = token;
        if (tag === 'strong' || tag === 'em') {
          const nodo = document.createElement(tag);
          nodo.textContent = texto;
          fragmento.appendChild(nodo);
        }
      }
    });
    contenedor.replaceChildren(fragmento);
  }

  function f_mostrar_toast(mensaje) {
    const el = document.getElementById('toast-message');
    if (!el) return;
    const img = document.createElement('img');
    img.src = './assets/img/avatar/avatar_highlights.webp';
    img.alt = '👍';
    img.className = 'toast-avatar';
    img.width = 22;
    img.height = 22;
    const span = document.createElement('span');
    span.textContent = mensaje;
    el.replaceChildren(img, span);
    el.classList.add('is-visible');
    if (toastTimer) globalScope.clearTimeout(toastTimer);
    toastTimer = globalScope.setTimeout(() => el.classList.remove('is-visible'), 2600);
  }

  function f_feedback_boton(btn, claveTexto) {
    if (!btn) return;
    const span = btn.querySelector('span[data-i18n]');
    if (!span) return;
    const origKey = span.getAttribute('data-i18n');
    const prevTimer = feedbackTimers.get(btn);
    if (prevTimer) globalScope.clearTimeout(prevTimer);
    btn.classList.add('is-copied');
    span.textContent = `✓ ${t(claveTexto)}`;
    const timer = globalScope.setTimeout(() => {
      btn.classList.remove('is-copied');
      if (origKey) span.textContent = t(origKey);
      feedbackTimers.delete(btn);
    }, 1500);
    feedbackTimers.set(btn, timer);
  }

  function f_aplicar_tema(tema) {
    const temaSeguro = VALID_THEMES.includes(tema) ? tema : 'light';
    estado.tema = temaSeguro;
    document.documentElement.setAttribute('data-theme', temaSeguro);
    f_guardar_storage(STORAGE_KEYS.theme, temaSeguro);
    document.querySelectorAll('[data-theme-btn]').forEach(btn => {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-theme-btn') === temaSeguro));
    });
    if (
      ResumeApp.navigation &&
      typeof ResumeApp.navigation.f_sincronizar_pista_apariencia === 'function'
    ) {
      ResumeApp.navigation.f_sincronizar_pista_apariencia();
    }
  }

  function f_aplicar_densidad(densidad) {
    const densSegura = VALID_DENSITIES.includes(densidad) ? densidad : 'full';
    estado.densidad = densSegura;
    document.documentElement.setAttribute('data-density', densSegura);
    f_guardar_storage(STORAGE_KEYS.density, densSegura);
    document.querySelectorAll('[data-density-btn]').forEach(btn => {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-density-btn') === densSegura));
    });
  }

  function f_aplicar_escala_tipografica(escala) {
    const ESCALAS = { sm: 0.94, md: 1.0, lg: 1.08 };
    const escalaSegura = ['sm', 'md', 'lg'].includes(escala) ? escala : 'md';
    estado.escalaTexto = escalaSegura;
    document.documentElement.style.setProperty('--ctx-font-scale', String(ESCALAS[escalaSegura]));
    f_guardar_storage(STORAGE_KEYS.fontScale, escalaSegura);
    document.querySelectorAll('[data-scale-btn]').forEach(btn => {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-scale-btn') === escalaSegura));
    });
  }

  function f_aplicar_visibilidad_github_home(visualize_github_home) {
    document.querySelectorAll('[data-github-home]').forEach(el => {
      /** @type {HTMLElement} */ (el).hidden = !visualize_github_home;
    });
    const jsonLdEl = document.getElementById('resume-jsonld');
    if (jsonLdEl && jsonLdEl.textContent) {
      try {
        const data = JSON.parse(jsonLdEl.textContent);
        if (data && data.mainEntity && i18nData.CONFIG_CONTACTO) {
          data.mainEntity.sameAs = visualize_github_home
            ? [i18nData.CONFIG_CONTACTO.linkedinUrl, i18nData.CONFIG_CONTACTO.githubUrl]
            : [i18nData.CONFIG_CONTACTO.linkedinUrl];
          jsonLdEl.textContent = JSON.stringify(data);
        }
      } catch (_err) {}
    }
  }

  function f_ejecutar_transicion_vista(callback) {
    if (
      !document.startViewTransition ||
      globalScope.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      callback();
      return;
    }
    document.startViewTransition(callback);
  }

  async function f_copiar_al_portapapeles(texto, claveToast) {
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(texto);
        f_mostrar_toast(t(claveToast));
        return true;
      }
    } catch (_err) {}

    try {
      const area = document.createElement('textarea');
      area.value = texto;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(area);
      f_mostrar_toast(t(ok ? claveToast : 'toast.copyError'));
      return ok;
    } catch (_err) {
      f_mostrar_toast(t('toast.copyError'));
      return false;
    }
  }

  ResumeApp.state = {
    estado,
    STORAGE_KEYS,
    DEFAULT_LANG,
    DEFAULT_VARIANT,
    VALID_LANGS,
    VALID_VARIANTS,
    VALID_THEMES,
    VALID_DENSITIES,
    f_leer_storage,
    f_guardar_storage,
    t,
    f_traducir_texto,
    f_resolver_idioma_inicial,
    f_resolver_variante_inicial,
    f_renderizar_cuerpo_cv,
    f_aplicar_variante,
    f_capturar_tokens_nodo,
    f_capturar_en_desde_dom,
    f_renderizar_nodos_seguros,
    f_mostrar_toast,
    f_feedback_boton,
    f_aplicar_tema,
    f_aplicar_densidad,
    f_aplicar_escala_tipografica,
    f_aplicar_visibilidad_github_home,
    f_ejecutar_transicion_vista,
    f_copiar_al_portapapeles,
  };
})(window);
