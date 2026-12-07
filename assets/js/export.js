/**
 * @file export.js
 * @path assets/js/export.js
 * @project DBC - Resume
 * @category Document Export / Share
 * @author barjad
 * @version v.1.0.1.0
 * @date 2026-12-07
 * @description Exportación a vCard RFC 6350, JSON Resume v1.0, Markdown ATS, Web Share API y sincronización de enlaces PDF.
 */

(function initExportModule(globalScope) {
  'use strict';

  const ResumeApp = (globalScope.ResumeApp = globalScope.ResumeApp || {});
  const i18nData = globalScope.RESUME_I18N || {};
  const { CONFIG_CONTACTO } = i18nData;

  function f_construir_enlaces_contacto(config, idioma) {
    const { t } = ResumeApp.state;
    const telefonoDisplay = config.telefonoPartes.join(' ');
    const telefonoE164 = config.telefonoPartes.join('');
    const telefonoWa = telefonoE164.replace(/[^\d]/g, '');
    const email = config.emailPartes.join('@');
    const waMsg = encodeURIComponent(t('contact.whatsappMsg', idioma));
    const variante = ResumeApp.state.estado.variante || i18nData.DEFAULT_VARIANT || 'implantacion';
    const vMeta = (i18nData.VARIANTS_META || {})[variante];
    const subjTxt =
      (vMeta && (idioma === 'es' ? vMeta.contactSubjectEs : vMeta.contactSubjectEn)) ||
      t('contact.emailSubject', idioma);
    const mailSubj = encodeURIComponent(subjTxt);

    const urls = {
      telefonoDisplay,
      telefonoE164,
      telefonoWa,
      email,
      whatsappUrl: `https://wa.me/${telefonoWa}?text=${waMsg}`,
      mailtoUrl: `mailto:${email}?subject=${mailSubj}`,
      telUrl: `tel:${telefonoE164}`,
    };

    const waBtn = document.getElementById('btn-whatsapp');
    const drawerEmailLink = document.getElementById('drawer-email-link');
    const headerEmailLink = document.getElementById('header-email-link');
    const headerPhoneLink = document.getElementById('header-phone-link');

    if (waBtn) waBtn.setAttribute('href', urls.whatsappUrl);
    if (drawerEmailLink) drawerEmailLink.setAttribute('href', urls.mailtoUrl);
    if (headerEmailLink) {
      headerEmailLink.setAttribute('href', urls.mailtoUrl);
      headerEmailLink.textContent = urls.email;
    }
    if (headerPhoneLink) {
      headerPhoneLink.setAttribute('href', urls.telUrl);
      headerPhoneLink.textContent = urls.telefonoDisplay;
    }
    return urls;
  }

  function f_obtener_info_pdf(
    fechaActualizacion,
    idioma = ResumeApp.state.estado.idioma,
    variante = ResumeApp.state.estado.variante,
  ) {
    const sufijo = (fechaActualizacion || '2026-11').replace('-', '_');
    const defaultVar = i18nData.DEFAULT_VARIANT || 'implantacion';
    const isDefaultVar = !variante || variante === defaultVar;
    const baseName = isDefaultVar
      ? idioma === 'es'
        ? 'Daniel_Barja_Centeno_CV_ES'
        : 'Daniel_Barja_Centeno_Resume_EN'
      : `Daniel_Barja_Centeno_${variante}_${idioma.toUpperCase()}`;
    return {
      href: `./assets/pdf/${baseName}.pdf`,
      download: `${baseName}_v${sufijo}.pdf`,
      printTitle: `${baseName}_v${sufijo}`,
    };
  }

  function f_formatear_fecha_actualizacion(fechaActualizacion, idioma) {
    const partes = (fechaActualizacion || '2026-11').split('-');
    const anio = partes[0] || '';
    const mesIdx = Math.max(0, Math.min(11, parseInt(partes[1], 10) - 1));
    const mesesEn = [
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'Jun',
      'Jul',
      'Aug',
      'Sep',
      'Oct',
      'Nov',
      'Dec',
    ];
    const mesesEs = [
      'Ene',
      'Feb',
      'Mar',
      'Abr',
      'May',
      'Jun',
      'Jul',
      'Ago',
      'Sep',
      'Oct',
      'Nov',
      'Dic',
    ];
    const mes = (idioma === 'es' ? mesesEs : mesesEn)[mesIdx] || '';
    return idioma === 'es' ? `Actualizado ${mes} ${anio}` : `Updated ${mes} ${anio}`;
  }

  function f_sincronizar_enlaces_pdf_y_version(
    fechaActualizacion,
    appVersion,
    idioma = ResumeApp.state.estado.idioma,
    variante = ResumeApp.state.estado.variante,
  ) {
    const pdfInfo = f_obtener_info_pdf(fechaActualizacion, idioma, variante);
    ['btn-download-pdf', 'btn-preview-download-pdf'].forEach(id => {
      const link = document.getElementById(id);
      if (link) {
        link.setAttribute('href', pdfInfo.href);
        link.setAttribute('download', pdfInfo.download);
      }
    });
    const updatedEl = document.getElementById('drawer-updated-label');
    if (updatedEl)
      updatedEl.textContent = f_formatear_fecha_actualizacion(fechaActualizacion, idioma);
    const versionEl = document.getElementById('drawer-version-label');
    if (versionEl) versionEl.textContent = appVersion;
  }

  function f_construir_url_compartible(sectionId) {
    const base = CONFIG_CONTACTO.webUrl.endsWith('/')
      ? CONFIG_CONTACTO.webUrl
      : `${CONFIG_CONTACTO.webUrl}/`;
    const urlObj = new URL(base);
    const lang = ResumeApp.state.estado.idioma;
    const varId = ResumeApp.state.estado.variante;
    const defLang = i18nData.DEFAULT_LANG || 'es';
    const defVar = i18nData.DEFAULT_VARIANT || 'implantacion';
    if (lang && lang !== defLang) urlObj.searchParams.set('lang', lang);
    if (varId && varId !== defVar) urlObj.searchParams.set('profile', varId);
    const url = urlObj.toString();
    return sectionId ? `${url}#${sectionId}` : url;
  }

  function f_descargar_vcard(config, idioma, visualize_github_home = false) {
    const telefonoFormateado = config.telefonoPartes.join(' ');
    const email = config.emailPartes.join('@');
    const variante = ResumeApp.state.estado.variante || i18nData.DEFAULT_VARIANT || 'implantacion';
    const vMeta = (i18nData.VARIANTS_META || {})[variante];
    const titulo = vMeta
      ? idioma === 'es'
        ? vMeta.tituloEs
        : vMeta.tituloEn
      : idioma === 'es'
        ? config.tituloEs
        : config.tituloEn;
    const pais = idioma === 'es' ? 'España' : 'Spain';
    const etiquetaWeb = idioma === 'es' ? 'CV Web' : 'Web Resume';
    const nota =
      idioma === 'es'
        ? 'Disponibilidad en remoto (Nacional e Internacional). 2 cartas formales de recomendación disponibles.'
        : 'Remote availability (National & International). 2 formal recommendation letters available.';

    const vcardLines = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      `N;CHARSET=UTF-8:${config.nombreVcard}`,
      `FN;CHARSET=UTF-8:${config.nombreCompleto}`,
      `TITLE;CHARSET=UTF-8:${titulo}`,
      `TEL;TYPE=CELL,VOICE:${telefonoFormateado}`,
      `EMAIL;TYPE=INTERNET,WORK:${email}`,
      `item1.URL:${config.webUrl}`,
      `item1.X-ABLabel;CHARSET=UTF-8:${etiquetaWeb}`,
      `item2.URL:${config.linkedinUrl}`,
      'item2.X-ABLabel:LinkedIn',
      ...(visualize_github_home ? [`item3.URL:${config.githubUrl}`, 'item3.X-ABLabel:GitHub'] : []),
      `ADR;TYPE=WORK;CHARSET=UTF-8:;;;A Coruña;Galicia;;${pais}`,
      `NOTE;CHARSET=UTF-8:${nota}`,
      'END:VCARD',
    ];

    const blob = new Blob(['\uFEFF', vcardLines.join('\r\n') + '\r\n'], {
      type: 'text/vcard;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Daniel_Barja_Centeno.vcf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    globalScope.setTimeout(() => URL.revokeObjectURL(url), 1000);
    ResumeApp.state.f_mostrar_toast(ResumeApp.state.t('toast.vcardDownloaded'));
  }

  async function f_compartir_cv(triggerBtn = null) {
    const shareUrl = f_construir_url_compartible();
    if (navigator.share) {
      try {
        await navigator.share({
          title: ResumeApp.state.t('meta.title'),
          text: `${CONFIG_CONTACTO.nombreCompleto} — ${ResumeApp.state.t('header.subtitle')}`,
          url: shareUrl,
        });
        ResumeApp.state.f_mostrar_toast(ResumeApp.state.t('toast.shared'));
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    const ok = await ResumeApp.state.f_copiar_al_portapapeles(shareUrl, 'toast.linkCopied');
    if (ok && triggerBtn) ResumeApp.state.f_feedback_boton(triggerBtn, 'drawer.linkCopiedShort');
  }

  function f_generar_json_resume(
    idioma = ResumeApp.state.estado.idioma,
    visualize_github_home = false,
  ) {
    const variante = ResumeApp.state.estado.variante || i18nData.DEFAULT_VARIANT || 'implantacion';
    const cvSsot = i18nData.CV_SSOT;
    const engine = ResumeApp.engine;
    const proj = engine.f_proyectar_cv_por_perfil(cvSsot, variante, idioma);
    const stripMd = engine.f_strip_markdown_inline;

    const profiles = [
      { network: 'LinkedIn', username: 'daniel-b-351320157', url: CONFIG_CONTACTO.linkedinUrl },
    ];
    if (visualize_github_home) {
      profiles.push({
        network: 'GitHub',
        username: 'barjad-cloud',
        url: CONFIG_CONTACTO.githubUrl,
      });
    }

    const summaryText = proj.profileParagraphs.map(p => stripMd(p.text)).join(' ');
    const workEntries = proj.experience.map(e => ({
      name: e.company,
      position: e.role,
      startDate: e.startDate || '',
      endDate: e.endDate || '',
      summary: e.bullets[0] ? stripMd(e.bullets[0].text) : '',
      highlights: e.bullets.map(b => stripMd(b.text)),
    }));
    const eduEntries = proj.education.degrees.map(d => ({
      institution: d.institution || '',
      area: d.area,
      studyType: d.studyType,
      ...(d.startDate ? { startDate: d.startDate } : {}),
      ...(d.endDate ? { endDate: d.endDate } : {}),
      ...(d.score ? { score: d.score } : {}),
    }));
    const skillEntries = proj.stack.domains.map(s => ({
      name: s.name,
      keywords:
        s.badges && s.badges.length
          ? s.badges.map(b => b.name)
          : (s.plainBadge || '')
              .split('·')
              .map(x => x.trim())
              .filter(Boolean),
    }));
    const langEntries = proj.languages.map(l => ({
      language: l.name,
      fluency: l.level,
    }));

    const resumeData = {
      $schema: 'https://raw.githubusercontent.com/jsonresume/resume-schema/v1.0.0/schema.json',
      basics: {
        name: CONFIG_CONTACTO.nombreCompleto,
        label: proj.profile.roleTitle,
        image: CONFIG_CONTACTO.ogImage || '',
        email: CONFIG_CONTACTO.emailPartes.join('@'),
        phone: CONFIG_CONTACTO.telefonoPartes.join(' '),
        url: CONFIG_CONTACTO.webUrl,
        summary: summaryText,
        location: {
          city: CONFIG_CONTACTO.ciudad || 'A Coruña',
          countryCode: CONFIG_CONTACTO.paisCodigo || 'ES',
          region: CONFIG_CONTACTO.region || 'Galicia',
        },
        profiles,
      },
      work: workEntries,
      education: eduEntries,
      skills: skillEntries,
      languages: langEntries,
    };

    const blob = new Blob([JSON.stringify(resumeData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Daniel_Barja_Centeno_Resume_${variante}_${idioma.toUpperCase()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    ResumeApp.state.f_mostrar_toast(ResumeApp.state.t('toast.jsonDownloaded'));
  }

  async function f_generar_markdown_cv(
    idioma = ResumeApp.state.estado.idioma,
    visualize_github_home = false,
  ) {
    const variante = ResumeApp.state.estado.variante || i18nData.DEFAULT_VARIANT || 'implantacion';
    const cvSsot = i18nData.CV_SSOT;
    const engine = ResumeApp.engine;
    const proj = engine.f_proyectar_cv_por_perfil(cvSsot, variante, idioma);
    const stripMd = engine.f_strip_markdown_inline;
    const githubLine = visualize_github_home ? ` | GitHub: ${CONFIG_CONTACTO.githubUrl}` : '';

    const secMap = {};
    proj.sections.forEach(s => {
      secMap[s.id] = s.title;
    });

    const profileParas = proj.profileParagraphs.map(p => stripMd(p.text));
    const hlLines = proj.highlights.map(h => `- ${stripMd(h.text)}`);
    const stackLines = proj.stack.domains.map(s => {
      const kws = s.badges && s.badges.length ? s.badges.map(b => b.name).join(', ') : s.plainBadge;
      return `- **${s.name}:** ${kws}`;
    });
    const expBlocks = proj.experience.flatMap(e => [
      `### ${e.role} — ${e.company}`,
      `${e.date}`,
      ...e.bullets.map(b => `- ${stripMd(b.text)}`),
      '',
    ]);
    const eduLines = [
      ...proj.education.degrees.map(d => `- ${stripMd(d.text)}`),
      ...proj.education.certifications.items.map(c => `- ${stripMd(c.text)}`),
    ];
    const langLines = proj.languages.map(l => `- ${l.name}: ${l.level}`);

    const md = [
      `# ${CONFIG_CONTACTO.nombreCompleto}`,
      `**${proj.profile.roleTitle}**`,
      `${idioma === 'es' ? CONFIG_CONTACTO.ubicacionEs : CONFIG_CONTACTO.ubicacionEn} | ${proj.closing.availability}`,
      `Tel: ${CONFIG_CONTACTO.telefonoPartes.join(' ')} | Email: ${CONFIG_CONTACTO.emailPartes.join('@')} | LinkedIn: ${CONFIG_CONTACTO.linkedinUrl} | Web: ${CONFIG_CONTACTO.webUrl}${githubLine}`,
      '',
      `## ${secMap.profile || 'Resumen'}`,
      profileParas.join('\n\n'),
      '',
      `## ${secMap.highlights || 'Logros'}`,
      ...hlLines,
      '',
      `## ${secMap.stack || 'Stack'}`,
      ...stackLines,
      '',
      `## ${secMap.experience || 'Experiencia'}`,
      ...expBlocks,
      `## ${secMap.education || 'Formación'}`,
      ...eduLines,
      '',
      `## ${secMap.languages || 'Idiomas'}`,
      ...langLines,
    ].join('\n');

    await ResumeApp.state.f_copiar_al_portapapeles(md, 'toast.markdownCopied');
  }

  let deferredPrompt = null;
  globalScope.addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    deferredPrompt = e;
  });

  async function f_instalar_app() {
    const btnInstall = document.getElementById('btn-install-app');
    if (btnInstall && typeof btnInstall.blur === 'function') btnInstall.blur();

    const isStandalone =
      globalScope.navigator.standalone === true ||
      globalScope.matchMedia('(display-mode: standalone)').matches;
    if (isStandalone) {
      ResumeApp.state.f_mostrar_toast(ResumeApp.state.t('toast.appInstalled'));
      return;
    }

    if (globalScope.location.protocol === 'file:') {
      ResumeApp.state.f_mostrar_toast(ResumeApp.state.t('toast.installFileProtocol'));
      return;
    }

    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        ResumeApp.state.f_mostrar_toast(ResumeApp.state.t('toast.appInstalled'));
      }
      deferredPrompt = null;
      return;
    }

    const isIos =
      /iPad|iPhone|iPod/.test(navigator.userAgent) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    if (isIos) {
      ResumeApp.state.f_mostrar_toast(ResumeApp.state.t('toast.installIos'));
      if (navigator.share) {
        try {
          await navigator.share({
            title: ResumeApp.state.t('meta.title'),
            url: globalScope.location.href,
          });
        } catch (_) {}
      }
      return;
    }

    // Desktop Chrome / Edge / Opera on HTTP/HTTPS
    ResumeApp.state.f_mostrar_toast(ResumeApp.state.t('toast.installDesktopChrome'));
  }

  ResumeApp.export = {
    f_construir_enlaces_contacto,
    f_obtener_info_pdf,
    f_formatear_fecha_actualizacion,
    f_sincronizar_enlaces_pdf_y_version,
    f_construir_url_compartible,
    f_descargar_vcard,
    f_compartir_cv,
    f_generar_json_resume,
    f_generar_markdown_cv,
    f_instalar_app,
  };
})(window);
