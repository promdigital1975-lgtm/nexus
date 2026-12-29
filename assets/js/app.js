/**
 * NEXUS Soluciones Financieras — Interacciones y Lógica Principal
 * Vanilla JS ligero, accesible (WCAG 2.2 AA) y sin dependencias externas.
 */
(function () {
  'use strict';

  const cfg = window.NEXUS_CONFIG || {};
  const channels = cfg.channels || {};
  const messages = cfg.whatsappMessages || {};

  function buildWhatsAppUrl(type, extraText) {
    const raw = (channels.whatsappNumberRaw || '584120536209').replace(/\D/g, '');
    const baseMsg = messages[type] || messages.general || 'Hola, NEXUS. Vi su web y quiero información sobre un plan.';
    const finalMsg = extraText ? `${baseMsg}${extraText}` : baseMsg;
    return `https://wa.me/${raw}?text=${encodeURIComponent(finalMsg)}`;
  }

  /* 1. Hidratar enlaces y textos desde NEXUS_CONFIG */
  function hydrateConfigBindings() {
    document.querySelectorAll('[data-wa-type]').forEach((el) => {
      const type = el.getAttribute('data-wa-type') || 'general';
      const extra = el.getAttribute('data-wa-extra') || '';
      el.setAttribute('href', buildWhatsAppUrl(type, extra));
      el.setAttribute('target', '_blank');
      el.setAttribute('rel', 'noopener noreferrer');
    });

    const map = {
      'brand.tagline': cfg.brand && cfg.brand.tagline,
      'brand.year': cfg.brand && cfg.brand.year,
      'legal.razonSocial': cfg.legal && cfg.legal.razonSocial,
      'legal.rif': cfg.legal && cfg.legal.rif,
      'legal.domicilioFiscal': cfg.legal && cfg.legal.domicilioFiscal,
      'legal.vigenciaFecha': cfg.legal && cfg.legal.vigenciaFecha,
      'channels.whatsappDisplay': channels.whatsappDisplay,
      'channels.whatsappVerifiedDate': channels.whatsappVerifiedDate,
      'channels.instagramHandle': channels.instagramHandle,
      'channels.email': channels.email,
      'channels.responseTime': channels.responseTime,
      'sede.direccion': cfg.sedePrincipal && cfg.sedePrincipal.direccion,
      'sede.referencia': cfg.sedePrincipal && cfg.sedePrincipal.referencia,
      'sede.horario': cfg.sedePrincipal && cfg.sedePrincipal.horario,
      'sede.telefono': cfg.sedePrincipal && cfg.sedePrincipal.telefono,
      'apertura.horarioCita': cfg.apertura && cfg.apertura.horarioCita,
      'apertura.estadoBanner': cfg.apertura && cfg.apertura.estadoBanner
    };

    document.querySelectorAll('[data-bind]').forEach((el) => {
      const key = el.getAttribute('data-bind');
      if (key && map[key] !== undefined && map[key] !== null) {
        el.textContent = String(map[key]);
      }
    });

    document.querySelectorAll('[data-bind-href]').forEach((el) => {
      const key = el.getAttribute('data-bind-href');
      if (key === 'channels.instagramUrl' && channels.instagramUrl) {
        el.setAttribute('href', channels.instagramUrl);
      } else if (key === 'channels.email' && channels.email) {
        el.setAttribute('href', `mailto:${channels.email}`);
      } else if (key === 'sede.mapsUrl' && cfg.sedePrincipal && cfg.sedePrincipal.mapsUrl) {
        el.setAttribute('href', cfg.sedePrincipal.mapsUrl);
      }
    });
  }

  /* 2. Cabecera fija con sombra al hacer scroll */
  function initStickyHeader() {
    const header = document.querySelector('.site-header');
    if (!header) return;
    const onScroll = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 10);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* 3. Menú móvil responsive accesible */
  function initMobileMenu() {
    const toggle = document.getElementById('nav-toggle');
    const drawer = document.getElementById('mobile-drawer');
    const backdrop = document.getElementById('mobile-drawer-backdrop');
    const closeBtn = document.getElementById('mobile-drawer-close');
    if (!toggle || !drawer || !backdrop) return;

    function openMenu() {
      drawer.classList.add('is-open');
      backdrop.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      toggle.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
      if (closeBtn) closeBtn.focus();
    }

    function closeMenu(returnFocus) {
      drawer.classList.remove('is-open');
      backdrop.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      if (returnFocus) toggle.focus();
    }

    toggle.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      if (expanded) closeMenu(true);
      else openMenu();
    });

    if (closeBtn) closeBtn.addEventListener('click', () => closeMenu(true));
    backdrop.addEventListener('click', () => closeMenu(false));

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => closeMenu(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        closeMenu(true);
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 960 && drawer.classList.contains('is-open')) {
        closeMenu(false);
      }
    });
  }

  /* 4. Sub-navegación de secciones activas ("En esta página") */
  function initSubnavHighlight() {
    const links = Array.from(document.querySelectorAll('.page-subnav__link[href^="#"]'));
    if (!links.length || !('IntersectionObserver' in window)) return;

    const pairs = links
      .map((link) => {
        const id = link.getAttribute('href').slice(1);
        const section = document.getElementById(id);
        return section ? { link, section } : null;
      })
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            pairs.forEach(({ link, section }) => {
              link.classList.toggle('is-active', section === entry.target);
            });
          }
        });
      },
      { rootMargin: '-28% 0px -60% 0px', threshold: 0 }
    );

    pairs.forEach(({ section }) => observer.observe(section));
  }

  /* 5. Panel interactivo del Hero (Selector de Meta NEXUS) */
  function initHeroGoalPanel() {
    const tabs = document.querySelectorAll('[data-goal-tab]');
    const panels = document.querySelectorAll('[data-goal-panel]');
    if (!tabs.length || !panels.length) return;

    function activate(goalKey) {
      tabs.forEach((tab) => {
        const active = tab.getAttribute('data-goal-tab') === goalKey;
        tab.setAttribute('aria-selected', active ? 'true' : 'false');
        tab.tabIndex = active ? 0 : -1;
      });
      panels.forEach((panel) => {
        const active = panel.getAttribute('data-goal-panel') === goalKey;
        panel.hidden = !active;
      });
    }

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => activate(tab.getAttribute('data-goal-tab')));
    });
  }

  /* 6. Pestañas y Acordeones de Preguntas Frecuentes */
  function initFaq() {
    document.querySelectorAll('[data-faq-group]').forEach((group) => {
      const tabs = group.querySelectorAll('[data-faq-tab]');
      const sections = group.querySelectorAll('[data-faq-cat]');

      tabs.forEach((tab) => {
        tab.addEventListener('click', () => {
          const target = tab.getAttribute('data-faq-tab');
          tabs.forEach((t) => t.setAttribute('aria-selected', t === tab ? 'true' : 'false'));
          sections.forEach((sec) => {
            sec.hidden = target !== 'todas' && sec.getAttribute('data-faq-cat') !== target;
          });
        });
      });
    });

    document.querySelectorAll('.faq-item__trigger').forEach((btn) => {
      btn.addEventListener('click', () => {
        const expanded = btn.getAttribute('aria-expanded') === 'true';
        const panelId = btn.getAttribute('aria-controls');
        const panel = panelId ? document.getElementById(panelId) : btn.nextElementSibling;
        btn.setAttribute('aria-expanded', expanded ? 'false' : 'true');
        if (panel) panel.hidden = expanded;
      });
    });
  }

  /* 7. Verificador interactivo de canales oficiales */
  function initChannelVerifier() {
    const form = document.getElementById('channel-verifier-form');
    const input = document.getElementById('channel-verifier-input');
    const output = document.getElementById('channel-verifier-result');
    if (!form || !input || !output) return;

    const officialSet = (channels.officialHandlesForVerifier || []).map((item) =>
      item.toLowerCase().replace(/[\s\-()+]/g, '')
    );

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const rawValue = input.value.trim();
      output.className = 'verifier-result is-visible';

      if (!rawValue) {
        output.classList.add('verifier-result--warn');
        output.textContent = 'Escribe un número de WhatsApp, usuario de Instagram o correo para comprobarlo.';
        input.focus();
        return;
      }

      const normalized = rawValue.toLowerCase().replace(/[\s\-()+]/g, '');
      const normalizedWithoutAt = normalized.replace(/^@/, '');
      const isOfficial = officialSet.some((item) => {
        const cleanItem = item.replace(/^@/, '');
        return normalized === item || normalizedWithoutAt === cleanItem;
      });

      if (isOfficial) {
        output.classList.add('verifier-result--ok');
        output.textContent =
          'Canal reconocido en la lista oficial vigente de NEXUS. Recuerda confirmar siempre por escrito la ficha de tu plan y el titular antes de realizar cualquier pago.';
      } else {
        output.classList.add('verifier-result--warn');
        output.innerHTML =
          'Este contacto <strong>no aparece</strong> en los canales oficiales listados actualmente. No realices pagos ni envíes claves o códigos. Verifica directamente por <a href="' +
          buildWhatsAppUrl('verificacion', rawValue) +
          '" target="_blank" rel="noopener noreferrer">nuestro WhatsApp oficial</a>.';
      }
    });
  }

  /* 8. Validación y preparación de solicitud de Formularios (p. 29) */
  function validatePhoneVE(value) {
    const digits = value.replace(/\D/g, '');
    return digits.length >= 10 && digits.length <= 13;
  }

  function initAdvisoryForms() {
    document.querySelectorAll('[data-nexus-form]').forEach((form) => {
      const formType = form.getAttribute('data-nexus-form') || 'asesoria';
      const statusBox = form.querySelector('[data-form-status]');
      const waActionWrap = form.querySelector('[data-form-wa-wrap]');
      const waActionBtn = form.querySelector('[data-form-wa-link]');
      const copyBtn = form.querySelector('[data-form-copy]');
      let lastGeneratedMessage = '';

      /* Preseleccionar meta si viene por parámetro ?meta=motos */
      const params = new URLSearchParams(window.location.search);
      const metaParam = params.get('meta');
      const metaSelect = form.querySelector('[name="meta"]');
      if (metaParam && metaSelect) {
        const matched = Array.from(metaSelect.options).find(
          (opt) => opt.value.toLowerCase() === metaParam.toLowerCase()
        );
        if (matched) metaSelect.value = matched.value;
      }

      form.addEventListener('submit', (e) => {
        e.preventDefault();
        let valid = true;
        let firstInvalid = null;

        const clearError = (field) => {
          field.classList.remove('is-invalid');
          const errEl = form.querySelector(`[data-error-for="${field.name}"]`);
          if (errEl) errEl.textContent = '';
        };

        const setError = (field, msg) => {
          valid = false;
          field.classList.add('is-invalid');
          if (!firstInvalid) firstInvalid = field;
          const errEl = form.querySelector(`[data-error-for="${field.name}"]`);
          if (errEl) errEl.textContent = msg;
        };

        const nombre = form.querySelector('[name="nombre"]');
        const whatsapp = form.querySelector('[name="whatsapp"]');
        const meta = form.querySelector('[name="meta"]');
        const ciudad = form.querySelector('[name="ciudad"]');
        const medio = form.querySelector('[name="medio"]');
        const horario = form.querySelector('[name="horario"]');
        const mensaje = form.querySelector('[name="mensaje"]');
        const consent = form.querySelector('[name="consentimiento"]');

        [nombre, whatsapp, meta, ciudad, consent].filter(Boolean).forEach(clearError);

        if (nombre && !nombre.value.trim()) {
          setError(nombre, 'Completa este campo para poder orientarte.');
        }

        if (whatsapp) {
          if (!whatsapp.value.trim()) {
            setError(whatsapp, 'Completa este campo para poder orientarte.');
          } else if (!validatePhoneVE(whatsapp.value)) {
            setError(whatsapp, 'Revisa el número: incluye código de operadora, por ejemplo 0412 1234567.');
          }
        }

        if (meta && !meta.value) {
          setError(meta, 'Completa este campo para poder orientarte.');
        }

        if (ciudad && !ciudad.value.trim()) {
          setError(ciudad, 'Completa este campo para poder orientarte.');
        }

        if (consent && !consent.checked) {
          setError(consent, 'Marca la autorización para que podamos responderte.');
        }

        if (!valid) {
          if (statusBox) {
            statusBox.className = 'form-status is-visible form-status--error';
            statusBox.textContent = 'Revisa los campos marcados arriba para continuar.';
          }
          if (firstInvalid) firstInvalid.focus();
          return;
        }

        const lines = [
          formType === 'apertura'
            ? 'Hola, NEXUS. Solicito agendar una orientación presencial desde la página de apertura:'
            : 'Hola, NEXUS. Solicito orientación comercial desde su sitio web:',
          `- Nombre: ${nombre ? nombre.value.trim() : ''}`,
          `- WhatsApp: ${whatsapp ? whatsapp.value.trim() : ''}`,
          `- Meta de interés: ${meta ? meta.value : ''}`,
          `- Ciudad o sede: ${ciudad ? ciudad.value.trim() : ''}`
        ];

        if (horario && horario.value) {
          lines.push(`- Franja preferida: ${horario.value}`);
        }
        if (medio && medio.value) {
          lines.push(`- Medio preferido: ${medio.value}`);
        }
        if (mensaje && mensaje.value.trim()) {
          lines.push(`- Consulta: ${mensaje.value.trim()}`);
        }

        lastGeneratedMessage = lines.join('\n');
        const raw = (channels.whatsappNumberRaw || '584120536209').replace(/\D/g, '');
        const waDirect = `https://wa.me/${raw}?text=${encodeURIComponent(lastGeneratedMessage)}`;

        try {
          sessionStorage.setItem('nexus_last_lead', JSON.stringify({
            nombre: nombre ? nombre.value.trim() : '',
            meta: meta ? meta.value : '',
            ciudad: ciudad ? ciudad.value.trim() : '',
            waDirect: waDirect
          }));
        } catch (_) {}

        if (statusBox) {
          statusBox.className = 'form-status is-visible form-status--success';
          statusBox.textContent = '¡Listo! Recibimos tu solicitud. Te escribiremos desde un canal oficial.';
        }

        if (waActionWrap && waActionBtn) {
          waActionWrap.hidden = false;
          waActionBtn.setAttribute('href', waDirect);
        }
      });

      if (copyBtn) {
        copyBtn.addEventListener('click', async () => {
          if (!lastGeneratedMessage) return;
          try {
            await navigator.clipboard.writeText(lastGeneratedMessage);
            const prev = copyBtn.textContent;
            copyBtn.textContent = 'Texto copiado';
            setTimeout(() => { copyBtn.textContent = prev; }, 2200);
          } catch (_) {}
        });
      }
    });
  }

  /* 9. Asistente rápido flotante ("¿Dudas? Escríbenos") */
  function initWaWidget() {
    const btn = document.getElementById('wa-widget-btn');
    const panel = document.getElementById('wa-widget-panel');
    const closeBtn = document.getElementById('wa-widget-close');
    if (!btn || !panel) return;

    function setOpen(open) {
      panel.hidden = !open;
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    }

    btn.addEventListener('click', () => setOpen(panel.hidden));
    if (closeBtn) closeBtn.addEventListener('click', () => { setOpen(false); btn.focus(); });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !panel.hidden) {
        setOpen(false);
        btn.focus();
      }
    });
  }

  /* 10. Aviso de cookies (p. 30: Aceptar · Rechazar · Configurar) */
  function initCookieBanner() {
    const banner = document.getElementById('cookie-banner');
    if (!banner) return;
    const key = 'nexus_cookie_pref_v1';
    try {
      if (localStorage.getItem(key)) {
        banner.hidden = true;
        return;
      }
    } catch (_) {}

    banner.hidden = false;
    banner.querySelectorAll('[data-cookie-choice]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const choice = btn.getAttribute('data-cookie-choice');
        try { localStorage.setItem(key, choice || 'necessary'); } catch (_) {}
        banner.hidden = true;
      });
    });
  }

  /* 11. Banner rotativo de 3 imágenes alusivas a NEXUS */
  function initHeroBanner() {
    const banner = document.getElementById('nexus-hero-banner');
    if (!banner) return;

    const slides = Array.from(banner.querySelectorAll('.nexus-banner__slide'));
    const dots = Array.from(banner.querySelectorAll('.nexus-banner__dot'));
    const prevBtn = banner.querySelector('[data-banner-prev]');
    const nextBtn = banner.querySelector('[data-banner-next]');
    const pauseBtn = banner.querySelector('[data-banner-pause]');
    if (slides.length < 2) return;

    let current = 0;
    let isPaused = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let timer = null;
    const INTERVAL_MS = 5500;

    function showSlide(index) {
      current = (index + slides.length) % slides.length;
      slides.forEach((slide, i) => {
        const active = i === current;
        slide.classList.toggle('is-active', active);
        slide.setAttribute('aria-hidden', active ? 'false' : 'true');
      });
      dots.forEach((dot, i) => {
        dot.setAttribute('aria-selected', i === current ? 'true' : 'false');
      });
    }

    function updatePauseButton() {
      if (!pauseBtn) return;
      pauseBtn.setAttribute('aria-pressed', isPaused ? 'true' : 'false');
      pauseBtn.setAttribute('aria-label', isPaused ? 'Reanudar cambio automático de imágenes' : 'Pausar cambio automático de imágenes');
      pauseBtn.innerHTML = isPaused
        ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>'
        : '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>';
    }

    function startTimer() {
      stopTimer();
      if (!isPaused) {
        timer = window.setInterval(() => showSlide(current + 1), INTERVAL_MS);
      }
    }

    function stopTimer() {
      if (timer) {
        window.clearInterval(timer);
        timer = null;
      }
    }

    if (prevBtn) prevBtn.addEventListener('click', () => { showSlide(current - 1); startTimer(); });
    if (nextBtn) nextBtn.addEventListener('click', () => { showSlide(current + 1); startTimer(); });

    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => { showSlide(i); startTimer(); });
    });

    if (pauseBtn) {
      pauseBtn.addEventListener('click', () => {
        isPaused = !isPaused;
        updatePauseButton();
        if (isPaused) stopTimer();
        else startTimer();
      });
    }

    banner.addEventListener('mouseenter', stopTimer);
    banner.addEventListener('mouseleave', startTimer);

    /* Soporte táctil (deslizar en móvil) */
    let touchStartX = 0;
    banner.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].clientX;
    }, { passive: true });
    banner.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 45) {
        showSlide(dx < 0 ? current + 1 : current - 1);
        startTimer();
      }
    }, { passive: true });

    showSlide(0);
    updatePauseButton();
    startTimer();
  }

  document.addEventListener('DOMContentLoaded', () => {
    hydrateConfigBindings();
    initStickyHeader();
    initMobileMenu();
    initSubnavHighlight();
    initHeroBanner();
    initHeroGoalPanel();
    initFaq();
    initChannelVerifier();
    initAdvisoryForms();
    initWaWidget();
    initCookieBanner();
  });
})();

