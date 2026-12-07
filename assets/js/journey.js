/**
 * @file journey.js
 * @path assets/js/journey.js
 * @project DBC - Resume
 * @category Interactive UX / Gamification
 * @author barjad
 * @version v.1.0.1.0
 * @date 2026-12-07
 * @description Cinemática del avatar runner, barra de progreso integrada, burbuja de diálogo contextual, confeti y cartel de contacto.
 */

(function initJourneyModule(globalScope) {
  'use strict';

  const ResumeApp = (globalScope.ResumeApp = globalScope.ResumeApp || {});

  const MAPA_MEMOJI = {
    profile: './assets/img/avatar/avatar_profile.webp',
    highlights: './assets/img/avatar/avatar_highlights.webp',
    stack: './assets/img/avatar/avatar_stack.webp',
    experience: './assets/img/avatar/avatar_experience.webp',
    projects: './assets/img/avatar/avatar_projects.webp',
    education: './assets/img/avatar/avatar_education.webp',
    languages: './assets/img/avatar/avatar_languages.webp',
    complete: './assets/img/avatar/avatar_celebration.webp',
    easterEgg: './assets/img/avatar/avatar_easter_egg.webp',
  };

  // Pre-carga inmediata de todas las expresiones WebP en memoria del navegador
  Object.values(MAPA_MEMOJI).forEach(src => {
    try {
      const img = new Image();
      img.src = src;
    } catch (_) {}
  });

  const AVATAR_ESTADOS = [
    { seccionId: 'profile', propId: 'prop-profile', claveTexto: 'avatar.speechProfile', orden: 1 },
    {
      seccionId: 'highlights',
      propId: 'prop-highlights',
      claveTexto: 'avatar.speechHighlights',
      orden: 2,
    },
    { seccionId: 'stack', propId: 'prop-stack', claveTexto: 'avatar.speechStack', orden: 3 },
    {
      seccionId: 'experience',
      propId: 'prop-experience',
      claveTexto: 'avatar.speechExperience',
      orden: 4,
    },
    {
      seccionId: 'projects',
      propId: 'prop-projects',
      claveTexto: 'avatar.speechProjects',
      orden: 5,
    },
    {
      seccionId: 'education',
      propId: 'prop-education',
      claveTexto: 'avatar.speechEducation',
      orden: 6,
    },
    {
      seccionId: 'languages',
      propId: 'prop-languages',
      claveTexto: 'avatar.speechLanguages',
      orden: 7,
    },
  ];

  function v_validar_soporte_animacion_avatar() {
    return (
      !('matchMedia' in globalScope) ||
      !globalScope.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  }

  function f_disparar_confeti_avatar(anchorEl) {
    if (!anchorEl || !('getBoundingClientRect' in anchorEl)) return;
    const rect = anchorEl.getBoundingClientRect();
    const contenedor = document.createElement('div');
    contenedor.className = 'confetti-wrapper no-print';
    contenedor.style.position = 'fixed';
    contenedor.style.left = `${rect.left + rect.width / 2}px`;
    contenedor.style.top = `${rect.top}px`;
    contenedor.style.pointerEvents = 'none';
    contenedor.style.zIndex = '9999';

    const colores = ['#2563eb', '#38bdf8', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6'];
    for (let i = 0; i < 16; i += 1) {
      const p = document.createElement('span');
      p.className = 'confetti-particle';
      const angulo = (Math.PI * 2 * i) / 16;
      const dist = 24 + Math.random() * 36;
      const x = Math.cos(angulo) * dist;
      const y = Math.sin(angulo) * dist - 20;
      p.style.setProperty('--confetti-x', `${x.toFixed(1)}px`);
      p.style.setProperty('--confetti-y', `${y.toFixed(1)}px`);
      p.style.setProperty('--confetti-r', `${(Math.random() * 540 - 270).toFixed(0)}deg`);
      p.style.backgroundColor = colores[i % colores.length];
      contenedor.appendChild(p);
    }
    document.body.appendChild(contenedor);
    setTimeout(() => {
      if (contenedor.parentNode) contenedor.parentNode.removeChild(contenedor);
    }, 1200);
  }

  function f_iniciar_avatar_runner(secciones, drawerCtrl, onCtaClick) {
    const shelf = document.getElementById('header-journey-shelf');
    const track = document.getElementById('header-avatar-track');
    const runner = document.getElementById('header-avatar-runner');
    const speechBubble = document.getElementById('avatar-speech-bubble');
    const speechText = document.getElementById('avatar-speech-text');
    const contactSign = document.getElementById('avatar-contact-sign');
    const graphicContainer = document.getElementById('avatar-graphic-container');
    const achievementBadge = document.getElementById('drawer-achievement-badge');
    const avatarBtns = document.querySelectorAll('[data-avatar-btn]');

    if (!track || !runner) {
      return {
        actualizarPosicion: () => {},
        sincronizarEstado: () => {},
        actualizarIdioma: () => {},
        activarModo: () => {},
        enfocar: () => {},
      };
    }

    let activo = ResumeApp.state.f_leer_storage('resume_avatar_mode', 'on') !== 'off';
    let seccionActiva = 'profile';
    let completado = ResumeApp.state.f_leer_storage('resume_journey_completed', 'false') === 'true';
    let walkingTimer = null;
    let easterEggTimer = null;
    let ultimoRatio = 0;

    runner.classList.toggle('is-disabled', !activo);
    if (shelf) shelf.classList.toggle('is-avatar-off', !activo);
    avatarBtns.forEach(btn => {
      btn.setAttribute(
        'aria-pressed',
        String(btn.getAttribute('data-avatar-btn') === (activo ? 'on' : 'off')),
      );
    });

    if (completado && achievementBadge) achievementBadge.hidden = false;

    const mapaTextos = {};
    AVATAR_ESTADOS.forEach(est => {
      mapaTextos[est.seccionId] = est.claveTexto;
    });

    function f_resolver_texto_bocadillo(clave, seccionId = seccionActiva) {
      if (clave === 'avatar.easterEgg') {
        return ResumeApp.state.t(clave);
      }
      const cvSsot = globalScope.RESUME_I18N && globalScope.RESUME_I18N.CV_SSOT;
      const engine = ResumeApp.engine;
      const est = ResumeApp.state && ResumeApp.state.estado;
      if (cvSsot && engine && est && typeof engine.f_proyectar_cv_por_perfil === 'function') {
        const proj = engine.f_proyectar_cv_por_perfil(cvSsot, est.variante, est.idioma);
        const sec = (proj.sections || []).find(s => s.id === seccionId);
        if (sec) {
          if (clave === 'avatar.speechExperience2' && sec.speechSecondary) {
            return sec.speechSecondary;
          }
          if (sec.speech) return sec.speech;
        }
      }
      return (
        ResumeApp.state.t(clave) ||
        ResumeApp.state.t(mapaTextos[seccionId] || 'avatar.speechProfile')
      );
    }

    function actualizarTextoBocadillo(clave, seccionId = seccionActiva) {
      if (speechText) speechText.textContent = f_resolver_texto_bocadillo(clave, seccionId);
    }

    function actualizarMemoji(clave) {
      const memojiImg = runner.querySelector('#avatar-memoji-img');
      if (!memojiImg) return;
      const ruta = MAPA_MEMOJI[clave] || MAPA_MEMOJI.profile;
      if (memojiImg.getAttribute('href') !== ruta) {
        memojiImg.setAttribute('href', ruta);
        memojiImg.setAttributeNS('http://www.w3.org/1999/xlink', 'xlink:href', ruta);
      }
    }

    function sincronizarEstado(seccionId) {
      if (!seccionId) return;
      seccionActiva = seccionId;
      runner.setAttribute('data-active-section', seccionId);
      if (
        runner.getAttribute('data-state') !== 'complete' &&
        (!easterEggTimer || !speechBubble || !speechBubble.classList.contains('is-easter-egg'))
      ) {
        actualizarMemoji(seccionId);
      }
      if (!speechBubble || speechBubble.classList.contains('is-easter-egg')) return;
      let clave = mapaTextos[seccionId] || 'avatar.speechProfile';
      if (seccionId === 'experience') {
        const currR = parseFloat(runner.style.getPropertyValue('--scroll-progress') || '0');
        if (currR >= 0.5) clave = 'avatar.speechExperience2';
      }
      actualizarTextoBocadillo(clave, seccionId);
    }

    function dispararCelebracionCompletado() {
      if (completado) return;
      completado = true;
      ResumeApp.state.f_guardar_storage('resume_journey_completed', 'true');
      if (achievementBadge) achievementBadge.hidden = false;
      if (speechBubble) speechBubble.hidden = true;
      if (contactSign) contactSign.hidden = false;
      runner.setAttribute('data-state', 'complete');
      actualizarMemoji('complete');
      const svg = runner.querySelector('.daniel-avatar-svg');
      if (svg) svg.setAttribute('viewBox', '-190 0 270 96');
      f_disparar_confeti_avatar(contactSign || runner);
    }

    function actualizarPosicion(ratio) {
      if (!activo) return;
      const r = Math.min(1, Math.max(0, ratio));
      ultimoRatio = r;
      runner.style.setProperty('--scroll-progress', r.toFixed(4));
      runner.style.left = `${(r * 100).toFixed(2)}%`;
      runner.style.transform = `translate3d(-${(r * 100).toFixed(2)}%, 0, 0)`;

      if (r >= 0.5) runner.setAttribute('data-edge', 'right');
      else runner.removeAttribute('data-edge');

      if (
        seccionActiva === 'experience' &&
        speechText &&
        (!speechBubble || !speechBubble.classList.contains('is-easter-egg'))
      ) {
        actualizarTextoBocadillo(
          r >= 0.5 ? 'avatar.speechExperience2' : 'avatar.speechExperience',
          'experience',
        );
      }

      if (v_validar_soporte_animacion_avatar()) {
        runner.classList.add('is-walking');
        if (walkingTimer) clearTimeout(walkingTimer);
        walkingTimer = setTimeout(() => runner.classList.remove('is-walking'), 150);
      }

      if (r >= 0.96) {
        if (speechBubble) speechBubble.hidden = true;
        if (contactSign) contactSign.hidden = false;
        runner.setAttribute('data-state', 'complete');
        actualizarMemoji('complete');
        const svg = runner.querySelector('.daniel-avatar-svg');
        if (svg) svg.setAttribute('viewBox', '-190 0 270 96');
        dispararCelebracionCompletado();
      } else {
        if (contactSign) contactSign.hidden = true;
        if (speechBubble && activo) speechBubble.hidden = false;
        runner.removeAttribute('data-state');
        const svg = runner.querySelector('.daniel-avatar-svg');
        if (svg) svg.setAttribute('viewBox', '0 0 80 96');
        if (r < 0.92) completado = false;
        if (!easterEggTimer) {
          actualizarMemoji(seccionActiva);
        }
      }
    }

    function activarModo(on) {
      activo = on;
      runner.classList.toggle('is-disabled', !on);
      if (shelf) shelf.classList.toggle('is-avatar-off', !on);
      avatarBtns.forEach(btn => {
        btn.setAttribute(
          'aria-pressed',
          String(btn.getAttribute('data-avatar-btn') === (on ? 'on' : 'off')),
        );
      });
      ResumeApp.state.f_guardar_storage('resume_avatar_mode', on ? 'on' : 'off');
      if (on) actualizarPosicion(ultimoRatio);
    }

    function activarCtaContratame() {
      if (typeof onCtaClick === 'function') onCtaClick();
      f_disparar_confeti_avatar(contactSign || runner);
    }

    function dispararEasterEgg() {
      if (easterEggTimer) clearTimeout(easterEggTimer);
      runner.classList.add('is-bouncing');
      actualizarMemoji('easterEgg');
      if (speechBubble) {
        speechBubble.classList.add('is-easter-egg');
        actualizarTextoBocadillo('avatar.easterEgg');
      }
      easterEggTimer = setTimeout(() => {
        runner.classList.remove('is-bouncing');
        easterEggTimer = null;
        if (runner.getAttribute('data-state') === 'complete') {
          actualizarMemoji('complete');
        } else {
          actualizarMemoji(seccionActiva);
        }
        if (speechBubble) {
          speechBubble.classList.remove('is-easter-egg');
          actualizarTextoBocadillo(mapaTextos[seccionActiva] || 'avatar.speechProfile');
        }
      }, 3000);
    }

    function enfocar() {
      if (!activo) activarModo(true);
      dispararEasterEgg();
    }

    if (graphicContainer) {
      graphicContainer.addEventListener('click', () => {
        if (runner.getAttribute('data-state') === 'complete') activarCtaContratame();
        else dispararEasterEgg();
      });
      graphicContainer.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          if (runner.getAttribute('data-state') === 'complete') activarCtaContratame();
          else dispararEasterEgg();
        }
      });
    }

    if (contactSign) {
      contactSign.addEventListener('click', e => {
        e.stopPropagation();
        activarCtaContratame();
      });
    }

    avatarBtns.forEach(btn => {
      btn.addEventListener('click', () =>
        activarModo(btn.getAttribute('data-avatar-btn') === 'on'),
      );
    });

    return {
      actualizarPosicion,
      sincronizarEstado,
      actualizarIdioma: () => {
        let clave = mapaTextos[seccionActiva] || 'avatar.speechProfile';
        if (seccionActiva === 'experience') {
          const currR = parseFloat(runner.style.getPropertyValue('--scroll-progress') || '0');
          if (currR >= 0.5) clave = 'avatar.speechExperience2';
        }
        actualizarTextoBocadillo(clave, seccionActiva);
        const signText = document.querySelector('.contact-sign-text');
        if (signText) signText.textContent = ResumeApp.state.t('avatar.completeCta');
        const cartelSvgText = runner.querySelector('.avatar-cartel-text');
        if (cartelSvgText) cartelSvgText.textContent = ResumeApp.state.t('avatar.completeCta');
      },
      activarModo,
      enfocar,
      activarCtaContratame,
    };
  }

  ResumeApp.journey = {
    AVATAR_ESTADOS,
    f_iniciar_avatar_runner,
    f_disparar_confeti_avatar,
    v_validar_soporte_animacion_avatar,
  };
})(window);
