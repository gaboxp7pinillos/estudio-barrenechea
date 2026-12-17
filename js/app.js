/* ==========================================================================
   Estudio Jurídico Barrenechea — comportamiento del sitio
   Sin librerías. Lee los textos de js/datos.js y arma las secciones.
   ========================================================================== */
(function () {
  'use strict';

  var D = window.DATOS;
  if (!D) { console.error('Falta js/datos.js'); return; }

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var STATIC = /[?&]estatico\b/.test(location.search); // ?estatico = mostrar todo sin animar (pruebas / impresión)

  function esc(t) {
    return String(t).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function icon(id, cls) {
    return '<svg class="ico' + (cls ? ' ' + cls : '') + '" aria-hidden="true"><use href="#i-' + id + '"/></svg>';
  }

  /* ---------- WhatsApp ---------- */
  var NUM = String(D.estudio.whatsapp || '').replace(/\s|\+/g, '');
  var NUM_OK = /^\d{9,15}$/.test(NUM);
  var isDev = location.protocol === 'file:' || /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  function waLink(msg) {
    return 'https://wa.me/' + (NUM_OK ? NUM : '') + '?text=' + encodeURIComponent(msg || D.estudio.mensajeBase);
  }
  if (!NUM_OK && isDev) console.warn('[Barrenechea] Falta el número de WhatsApp completo: edite estudio.whatsapp en js/datos.js');

  var toastEl = $('[data-toast]');
  var toastTimer;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('is-on'); }, 4600);
  }
  function wireWhatsApp(root) {
    $$('[data-wa]', root).forEach(function (a) {
      a.href = waLink(a.getAttribute('data-wa-msg'));
      a.target = '_blank';
      a.rel = 'noopener';
    });
  }

  /* ---------- Render desde datos.js ---------- */
  function renderAll() {
    var e;

    if ((e = $('[data-mision]'))) e.textContent = D.mision;
    if ((e = $('[data-vision]'))) e.textContent = D.vision;

    // Cintas: servicios (hacia la izquierda) y verbos del estudio (hacia la derecha)
    function marquee(sel, items) {
      var t = $(sel); if (!t) return;
      var g = '<div class="marquee__group">' + items.map(function (n) { return '<span class="marquee__item">' + esc(n) + '</span>'; }).join('') + '</div>';
      t.innerHTML = g + g;
    }
    var names = D.servicios.map(function (s) { return s.titulo; });
    names.push('Todas las ramas del derecho');
    marquee('[data-marquee-track]', names);
    marquee('[data-marquee-track2]', ['Escuchamos', 'Orientamos', 'Defendemos', 'Conciliamos', 'Acompañamos', 'Explicamos con claridad', 'Cuidamos su reserva']);

    // Temas de derecho del banner: al tocarlos llevan al formulario con ese tipo de caso elegido
    var ar = $('[data-areas]');
    if (ar) {
      ar.innerHTML = D.servicios.map(function (s, i) {
        return '<a class="area" href="#contacto" data-servicio="' + esc(s.titulo) + '" style="--i:' + i + '">' + esc(s.corto || s.titulo) + '</a>';
      }).join('') + '<a class="area area--duda" href="#contacto" data-servicio="Otro / aún no lo sé" style="--i:' + D.servicios.length + '">Aún no lo sé</a>';
    }

    // Valores
    var va = $('[data-valores]');
    if (va) {
      va.innerHTML = D.valores.map(function (v) {
        return '<article class="vcard"><div class="vcard__in fx"><span class="vcard__ico">' + icon(v.icono) + '</span><h4>' + esc(v.titulo) + '</h4><p>' + esc(v.texto) + '</p></div></article>';
      }).join('');
    }

    // Pasos
    var steps = $('[data-pasos]');
    if (steps) {
      steps.innerHTML = D.pasos.map(function (p, i) {
        return '<li class="step"><span class="step__ico">' + icon(p.icono) + '<span class="step__n" aria-hidden="true">' + (i + 1) + '</span></span><h3>' + esc(p.titulo) + '</h3><p>' + esc(p.texto) + '</p></li>';
      }).join('');
    }

    // Servicios (+ tarjeta "Aún no lo sé")
    var sv = $('[data-servicios]');
    if (sv) {
      var duda = D.servicioDuda;
      sv.innerHTML = D.servicios.map(function (s) {
        return '<article class="svc"><a class="svc__card fx" href="#contacto" data-servicio="' + esc(s.titulo) + '">' +
          '<div class="svc__img"><img src="assets/img/' + esc(s.imagen) + '" alt="' + esc(s.alt) + '" loading="lazy" decoding="async" draggable="false"></div>' +
          '<div class="svc__body"><h3>' + esc(s.titulo) + '</h3><p>' + esc(s.resumen) + '</p>' +
          '<p class="svc__temas">' + s.temas.map(esc).join(' · ') + '</p>' +
          '<div class="svc__more"><span>Consultar este caso</span><span class="svc__go">' + icon('flecha') + '</span></div></div>' +
          '</a></article>';
      }).join('') +
        '<article class="svc svc--doubt"><div class="svc__card fx">' +
        '<span class="doubt__ico" aria-hidden="true">?</span>' +
        '<div class="doubt__txt"><h3>' + esc(duda.titulo) + '</h3><p>' + esc(duda.texto) + '</p></div>' +
        '<div class="doubt__actions"><a class="btn btn--wa" href="#contacto" data-wa data-wa-msg="' + esc(duda.mensaje) + '">' + icon('whatsapp') + '<span>Preguntar por WhatsApp</span></a>' +
        '<a class="btn btn--ghost" href="#contacto" data-servicio="Otro / aún no lo sé"><span>Contar mi caso</span>' + icon('flecha', 'ico--arrow') + '</a></div>' +
        '</div></article>';
    }

    // Equipo
    var eq = $('[data-equipo]');
    if (eq) {
      eq.innerHTML = D.equipo.map(function (m) {
        var ini = m.nombre.split(/\s+/).slice(0, 2).map(function (w) { return w.charAt(0); }).join('').toUpperCase();
        var foto = m.foto
          ? '<img src="assets/img/' + esc(m.foto) + '" alt="Retrato de ' + esc(m.nombre) + '" loading="lazy" decoding="async" draggable="false">'
          : '<div class="member__mono" aria-hidden="true">' + esc(ini) + '</div>';
        var corto = m.corto || m.nombre;
        var tags = (m.especialidades && m.especialidades.length)
          ? '<p class="member__tags-title">Especialidades</p><ul class="member__tags">' + m.especialidades.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>'
          : '';
        return '<article class="member" aria-label="' + esc(m.nombre) + '"><div class="member__card fx">' +
          '<div class="member__photo arch">' + foto + '</div>' +
          '<div class="member__info"><span class="member__role">' + esc(m.rol) + '</span>' +
          '<h3 class="member__name">' + esc(m.nombre) + '</h3>' +
          (m.cargo ? '<p class="member__cargo">' + esc(m.cargo) + '</p>' : '') +
          '<p class="member__desc">' + esc(m.descripcion) + '</p>' + tags +
          '<div class="member__actions"><a class="btn btn--wa" href="#contacto" data-wa data-wa-msg="Hola, quisiera consultar con ' + esc(corto) + ' de Barrenechea Abogados.">' + icon('whatsapp') + '<span>Consultar con ' + esc(corto) + '</span></a></div></div>' +
          '</div></article>';
      }).join('');
    }

    // Preguntas frecuentes (tarjetas de un carrusel)
    var fq = $('[data-faq]');
    if (fq) {
      fq.innerHTML = D.preguntas.map(function (p) {
        return '<article class="qcard"><div class="qcard__in fx"><span class="qcard__n" aria-hidden="true">?</span><h3>' + esc(p.q) + '</h3><p>' + esc(p.a) + '</p></div></article>';
      }).join('');
    }

    // Tipos de caso del formulario
    var sel = $('#f-tipo');
    if (sel) {
      D.servicios.forEach(function (s) {
        var o = document.createElement('option'); o.value = s.titulo; o.textContent = s.titulo; sel.appendChild(o);
      });
      var otro = document.createElement('option'); otro.value = 'Otro / aún no lo sé'; otro.textContent = 'Otro / aún no lo sé'; sel.appendChild(otro);
    }

    if ((e = $('[data-year]'))) e.textContent = new Date().getFullYear();
    wireWhatsApp(document);
  }

  /* ---------- Titulares: las palabras suben una a una ---------- */
  function splitWords(el) {
    var n = 0;
    el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (ch) {
        if (ch.nodeType === 3) {
          var frag = document.createDocumentFragment();
          ch.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
            var w = document.createElement('span'); w.className = 'w'; w.setAttribute('aria-hidden', 'true');
            var i = document.createElement('span'); i.className = 'w__i'; i.style.setProperty('--wi', n++); i.textContent = part;
            w.appendChild(i); frag.appendChild(w);
          });
          ch.parentNode.replaceChild(frag, ch);
        } else if (ch.nodeType === 1) { walk(ch); }
      });
    })(el);
  }

  /* ---------- Aparecer al hacer scroll ---------- */
  function setupReveal() {
    $$('[data-stagger]').forEach(function (c) {
      Array.prototype.slice.call(c.children).forEach(function (k, i) { k.style.setProperty('--i', Math.min(i, 7)); });
    });
    var targets = $$('[data-reveal],[data-stagger],[data-split]:not(.hero__title)');
    if (STATIC || reduce || !('IntersectionObserver' in window)) {
      targets.forEach(function (t) { t.classList.add('in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    targets.forEach(function (t) { io.observe(t); });
  }

  /* ---------- Carrusel: desplazamiento nativo con imanes + arrastre con el mouse ----------
     Con el dedo se usa el desplazamiento del navegador (sigue al dedo 1:1 y se puede
     atrapar a mitad de camino). Con el mouse se arrastra con inercia. */
  function Carousel(root) {
    this.root = root;
    this.track = $('[data-track]', root);
    this.slides = Array.prototype.slice.call(this.track.children);
    this.dotsEl = $('[data-dots]', root);
    this.mq = root.getAttribute('data-mq') ? window.matchMedia(root.getAttribute('data-mq')) : null;
    this.autoMs = parseInt(root.getAttribute('data-autoplay') || '0', 10);
    this.index = 0;
    this.pausedUntil = 0;
    this.dots = [];
    this.build();
  }
  Carousel.prototype.isOn = function () { return !this.mq || this.mq.matches; };
  Carousel.prototype.slideLeft = function (i) { return this.slides[i].offsetLeft - this.slides[0].offsetLeft; };
  Carousel.prototype.maxScroll = function () { return Math.max(0, this.track.scrollWidth - this.track.clientWidth); };
  Carousel.prototype.atEnd = function () { return this.maxScroll() > 0 && this.track.scrollLeft >= this.maxScroll() - 3; };
  Carousel.prototype.goTo = function (i, smooth) {
    i = Math.max(0, Math.min(this.slides.length - 1, i));
    var left = Math.min(this.slideLeft(i), this.maxScroll());
    this.track.scrollTo({ left: left, behavior: (smooth === false || reduce) ? 'auto' : 'smooth' });
  };
  Carousel.prototype.nearest = function (x) {
    var best = 0, bd = Infinity;
    for (var i = 0; i < this.slides.length; i++) {
      var d = Math.abs(Math.min(this.slideLeft(i), this.maxScroll()) - x);
      if (d < bd) { bd = d; best = i; }
    }
    return best;
  };
  Carousel.prototype.update = function () {
    var x = this.track.scrollLeft;
    var idx = this.atEnd() ? this.slides.length - 1 : this.nearest(x);
    if (idx !== this.index || !this.rendered) {
      this.index = idx;
      this.dots.forEach(function (d, k) {
        d.classList.toggle('is-active', k === idx);
        if (k === idx) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current');
      });
    }
    this.rendered = true;
  };
  Carousel.prototype.pause = function (ms) { this.pausedUntil = Date.now() + (ms || 9000); };
  Carousel.prototype.build = function () {
    var self = this, t = self.track;

    // Puntos (solo si hay más de una tarjeta)
    if (self.dotsEl) {
      if (self.slides.length < 2) { self.dotsEl.parentNode.style.display = 'none'; }
      else {
        self.dotsEl.innerHTML = self.slides.map(function (_, i) {
          return '<button class="dot" type="button" aria-label="Ir al elemento ' + (i + 1) + ' de ' + self.slides.length + '"></button>';
        }).join('');
        self.dots = $$('.dot', self.dotsEl);
        self.dots.forEach(function (d, i) { d.addEventListener('click', function () { self.pause(); self.goTo(i); }); });
      }
    }

    // Actualizar al desplazar (una vez por cuadro)
    var ticking = false;
    t.addEventListener('scroll', function () {
      if (ticking) return; ticking = true;
      requestAnimationFrame(function () { ticking = false; self.update(); });
    }, { passive: true });
    window.addEventListener('resize', function () { self.update(); });

    // Respaldo: las tarjetas visibles se marcan "activas" (para navegadores sin animation-timeline)
    if ('IntersectionObserver' in window) {
      var vis = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { en.target.classList.toggle('is-active', en.isIntersecting); });
      }, { root: t, threshold: 0.6 });
      self.slides.forEach(function (s) { vis.observe(s); });
    }

    // Teclado
    t.addEventListener('keydown', function (e) {
      if (!self.isOn()) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); self.pause(); self.goTo(self.index + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); self.pause(); self.goTo(self.index - 1); }
    });

    // Arrastre con mouse
    var down = false, drag = false, sx = 0, sl = 0, lastX = 0, lastT = 0, vel = 0, moved = 0;
    t.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse' || e.button !== 0 || !self.isOn()) return;
      down = true; drag = false; moved = 0; sx = lastX = e.clientX; sl = t.scrollLeft; lastT = performance.now(); vel = 0;
    });
    window.addEventListener('pointermove', function (e) {
      if (!down) return;
      var dx = e.clientX - sx;
      if (!drag && Math.abs(dx) > 6) { drag = true; t.classList.add('is-dragging'); self.pause(); }
      if (!drag) return;
      var now = performance.now(), dt = Math.max(1, now - lastT);
      vel = 0.8 * vel + 0.2 * ((e.clientX - lastX) / dt);
      lastX = e.clientX; lastT = now; moved = Math.abs(dx);
      t.scrollLeft = sl - dx;
    });
    function endDrag() {
      if (!down) return;
      down = false;
      if (!drag) return;
      drag = false;
      var target = self.nearest(t.scrollLeft - vel * 260); // inercia al soltar
      self.goTo(target);
      var restore = function () { t.classList.remove('is-dragging'); t.removeEventListener('scrollend', restore); };
      if ('onscrollend' in window) { t.addEventListener('scrollend', restore); setTimeout(restore, 900); }
      else setTimeout(restore, 650);
    }
    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);
    // Si se arrastró, no se activa el enlace de la tarjeta
    t.addEventListener('click', function (e) { if (moved > 6) { e.preventDefault(); e.stopPropagation(); moved = 0; } }, true);

    // Reproducción automática (banner), con pausas amables
    if (self.autoMs && !reduce && !STATIC) {
      var visible = true, hovering = false;
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }, { threshold: 0.25 }).observe(self.root);
      }
      self.root.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') hovering = true; });
      self.root.addEventListener('pointerleave', function () { hovering = false; });
      self.root.addEventListener('focusin', function () { self.pause(15000); });
      t.addEventListener('touchstart', function () { self.pause(10000); }, { passive: true });
      setInterval(function () {
        if (!visible || hovering || document.hidden || Date.now() < self.pausedUntil || !self.isOn() || down) return;
        if (self.atEnd() || self.index >= self.slides.length - 1) self.goTo(0); else self.goTo(self.index + 1);
      }, self.autoMs);
    }

    self.update();
    if (self.mq && self.mq.addEventListener) self.mq.addEventListener('change', function () { self.update(); });
  };

  /* ---------- Profundidad en el banner: la imagen y los arcos siguen al mouse ---------- */
  function setupParallax() {
    var hero = $('.hero');
    if (!hero || !canHover || reduce) return;
    var raf = 0, px = 0, py = 0;
    hero.addEventListener('pointermove', function (e) {
      var r = hero.getBoundingClientRect();
      px = ((e.clientX - r.left) / r.width - 0.5) * 2;
      py = ((e.clientY - r.top) / r.height - 0.5) * 2;
      if (raf) return;
      raf = requestAnimationFrame(function () {
        raf = 0;
        hero.style.setProperty('--px', px.toFixed(3));
        hero.style.setProperty('--py', py.toFixed(3));
      });
    });
    hero.addEventListener('pointerleave', function () {
      hero.style.setProperty('--px', 0); hero.style.setProperty('--py', 0);
    });
  }

  /* ---------- Botones "magnéticos": se acercan suavemente al cursor ---------- */
  function setupMagnetic() {
    if (!canHover || reduce) return;
    $$('.btn--lg,.nav__cta').forEach(function (b) {
      b.addEventListener('pointermove', function (e) {
        var r = b.getBoundingClientRect();
        b.style.setProperty('--mx', ((e.clientX - (r.left + r.width / 2)) * 0.2).toFixed(1) + 'px');
        b.style.setProperty('--my', ((e.clientY - (r.top + r.height / 2)) * 0.3).toFixed(1) + 'px');
      });
      b.addEventListener('pointerleave', function () { b.style.removeProperty('--mx'); b.style.removeProperty('--my'); });
    });
  }

  /* ---------- Barra de navegación (siempre visible) ---------- */
  function setupNav() {
    var nav = $('#nav'), wrap = $('[data-nav-links]'), ind = $('.nav__ind'), links = $$('a', wrap);
    var toggle = $('.nav__toggle'), menu = $('#menu-movil');
    var active = null;

    function moveInd(a) {
      if (!ind || !wrap) return;
      if (!a) { ind.style.clipPath = 'inset(0 100% 0 0 round 999px)'; return; }
      var w = ind.clientWidth, l = a.offsetLeft - 4, r = w - (l + a.offsetWidth);
      ind.style.clipPath = 'inset(0 ' + Math.max(0, r) + 'px 0 ' + Math.max(0, l) + 'px round 999px)';
    }
    function setActive(id) {
      active = null;
      links.forEach(function (a) {
        var on = a.getAttribute('href') === '#' + id;
        if (on) active = a;
        if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      });
      moveInd(active);
      $$('.menu__nav a').forEach(function (a) {
        if (a.getAttribute('href') === '#' + id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      });
    }
    if (canHover) {
      links.forEach(function (a) { a.addEventListener('pointerenter', function () { moveInd(a); }); });
      wrap.addEventListener('pointerleave', function () { moveInd(active); });
    }
    window.addEventListener('resize', function () { moveInd(active); });

    // Sección actual
    if ('IntersectionObserver' in window) {
      var ids = links.map(function (a) { return a.getAttribute('href').slice(1); });
      var spy = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) setActive(en.target.id); });
      }, { rootMargin: '-45% 0px -50% 0px' });
      ids.forEach(function (id) { var s = document.getElementById(id); if (s) spy.observe(s); });
      var heroEl = $('#inicio');
      if (heroEl) new IntersectionObserver(function (en) { if (en[0].isIntersecting) setActive(''); }, { rootMargin: '-45% 0px -50% 0px' }).observe(heroEl);
    }

    window.addEventListener('scroll', function () { nav.classList.toggle('is-scrolled', window.scrollY > 24); }, { passive: true });

    // Menú: recuadro desplegable bajo la barra
    function isOpen() { return toggle.getAttribute('aria-expanded') === 'true'; }
    function setMenu(open) {
      menu.classList.toggle('is-open', open);
      menu.setAttribute('aria-hidden', String(!open));
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    }
    $$('.menu__nav a', menu).forEach(function (a, i) { a.style.setProperty('--i', i); });
    toggle.addEventListener('click', function () { setMenu(!isOpen()); });
    $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && isOpen()) { setMenu(false); toggle.focus(); } });
    // Tocar fuera del recuadro lo cierra
    document.addEventListener('pointerdown', function (e) {
      if (isOpen() && !menu.contains(e.target) && !toggle.contains(e.target)) setMenu(false);
    });
    window.matchMedia('(min-width: 1000px)').addEventListener('change', function (m) { if (m.matches) setMenu(false); });
  }

  /* ---------- Formulario: arma el mensaje y abre WhatsApp ---------- */
  function setupForm() {
    var form = $('#form-caso');
    if (!form) return;
    var f = {
      nombre: $('#f-nombre'), apellido: $('#f-apellido'), correo: $('#f-correo'),
      tel: $('#f-tel'), tipo: $('#f-tipo'), caso: $('#f-caso')
    };
    var counter = $('#c-caso'), ok = $('[data-ok]'), okLink = $('[data-ok-link]');

    var rules = {
      nombre: [function (v) { return v.trim().length >= 2; }, 'Escriba su nombre.'],
      apellido: [function (v) { return v.trim().length >= 2; }, 'Escriba su apellido.'],
      correo: [function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()); }, 'Ingrese un correo válido, por ejemplo nombre@correo.com.'],
      tel: [function (v) { var d = v.replace(/\D/g, ''); return d.length >= 7 && d.length <= 15; }, 'Ingrese un número de celular válido.'],
      tipo: [function (v) { return !!v; }, 'Elija el tipo de caso.'],
      caso: [function (v) { return v.trim().length >= 15; }, 'Cuéntenos un poco más (mínimo 15 letras).']
    };
    function check(k, show) {
      var field = f[k].closest('.field'), err = $('.field__err', field), good = rules[k][0](f[k].value);
      if (show || field.classList.contains('is-bad')) {
        field.classList.toggle('is-bad', !good);
        err.textContent = good ? '' : rules[k][1];
        f[k].setAttribute('aria-invalid', String(!good));
      }
      return good;
    }
    Object.keys(f).forEach(function (k) {
      f[k].addEventListener('input', function () { check(k, false); });
      f[k].addEventListener('change', function () { check(k, false); });
      f[k].addEventListener('blur', function () { if (f[k].value) check(k, true); });
    });
    f.caso.addEventListener('input', function () { counter.textContent = f.caso.value.length + '/600'; });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var bad = null;
      Object.keys(f).forEach(function (k) { if (!check(k, true) && !bad) bad = f[k]; });
      if (bad) { bad.focus(); return; }

      var tipo = f.tipo.value;
      var msg = 'Hola, soy ' + f.nombre.value.trim() + ' ' + f.apellido.value.trim() + '. ' +
        (/^Otro/.test(tipo) ? 'Quisiera hacer una consulta.' : 'Quisiera consultar por un caso de ' + tipo.toLowerCase() + '.') +
        '\n\n' + f.caso.value.trim() +
        '\n\nMi correo: ' + f.correo.value.trim() + '\nMi celular: ' + f.tel.value.trim();
      var url = waLink(msg);
      okLink.href = url;
      var a = document.createElement('a');
      a.href = url; a.target = '_blank'; a.rel = 'noopener';
      document.body.appendChild(a); a.click(); a.remove();
      if (!NUM_OK && isDev) toast('Falta el número de WhatsApp completo del estudio (js/datos.js). Por ahora WhatsApp pide elegir el contacto.');

      ok.hidden = false;
      requestAnimationFrame(function () { requestAnimationFrame(function () { ok.classList.add('is-open'); }); });
    });
    $('[data-ok-reset]').addEventListener('click', function () {
      ok.classList.remove('is-open');
      setTimeout(function () { ok.hidden = true; }, 520);
      form.reset();
      counter.textContent = '0/600';
      $$('.field', form).forEach(function (fl) { fl.classList.remove('is-bad'); });
    });

    // Elegir un tema de derecho (tarjeta, globo o botón del banner) deja el tipo de caso marcado
    // y, al llegar al formulario, lo resalta para que se note dónde continuar.
    var cardEl = $('.contact__card'), cardVisible = false, pendingFlash = false;
    function flash() {
      pendingFlash = false;
      var fl = f.tipo.closest('.field');
      fl.classList.remove('is-flash'); cardEl.classList.remove('is-bump');
      void fl.offsetWidth; // reinicia la animación
      fl.classList.add('is-flash'); cardEl.classList.add('is-bump');
      setTimeout(function () { fl.classList.remove('is-flash'); cardEl.classList.remove('is-bump'); }, 1700);
    }
    if ('IntersectionObserver' in window && cardEl) {
      new IntersectionObserver(function (en) {
        cardVisible = en[0].isIntersecting;
        if (cardVisible && pendingFlash) setTimeout(flash, 250);
      }, { threshold: 0.3 }).observe(cardEl);
    }
    document.addEventListener('click', function (e) {
      var card = e.target.closest && e.target.closest('[data-servicio]');
      if (!card) return;
      f.tipo.value = card.getAttribute('data-servicio');
      check('tipo', false);
      if (reduce || !cardEl) return;
      if (cardVisible) flash(); else pendingFlash = true;
    });
  }

  /* ---------- Varios ---------- */
  function setupMisc() {
    // El botón flotante se esconde cuando ya está el contacto a la vista
    var fab = $('.fab'), contact = $('#contacto');
    if (fab && contact && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { fab.classList.toggle('is-away', en[0].isIntersecting); }, { threshold: 0.2 }).observe(contact);
    }
    // Barra de lectura: respaldo para navegadores sin animation-timeline
    var bar = $('.progress');
    if (bar && !(window.CSS && CSS.supports && CSS.supports('animation-timeline', 'scroll()'))) {
      var t = false;
      window.addEventListener('scroll', function () {
        if (t) return; t = true;
        requestAnimationFrame(function () {
          t = false;
          var h = document.documentElement.scrollHeight - innerHeight;
          bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, scrollY / h) : 0) + ')';
        });
      }, { passive: true });
    }
  }

  /* ---------- Inicio ---------- */
  renderAll();
  $$('[data-split]').forEach(splitWords);
  ['[data-servicios]', '[data-equipo]', '[data-valores]', '[data-faq]'].forEach(function (s) {
    var el = $(s); if (el) el.setAttribute('data-stagger', '');
  });
  setupReveal();

  $$('[data-carousel]').forEach(function (c) { new Carousel(c); });
  setupParallax();
  setupMagnetic();
  setupNav();
  setupForm();
  setupMisc();

  // Arranca la coreografía del banner: con cortina de entrada (una vez por visita) o directo
  var root = document.documentElement;
  function ready() { document.body.classList.add('is-ready'); }
  function afterFonts(cb, max) {
    var done = false, fire = function () { if (!done) { done = true; cb(); } };
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fire);
    setTimeout(fire, max);
  }
  if (STATIC) {
    ready();
  } else if (root.classList.contains('intro-on')) {
    var intro = $('.intro');
    try { sessionStorage.setItem('barr-intro', '1'); } catch (e) {}
    var minDone = false, fontsDone = false;
    var lift = function () {
      if (!(minDone && fontsDone)) return;
      intro.classList.add('is-done');
      setTimeout(ready, 380);                       // el banner entra mientras la cortina sube
      setTimeout(function () { root.classList.remove('intro-on'); intro.parentNode && intro.parentNode.removeChild(intro); }, 1300);
    };
    setTimeout(function () { minDone = true; lift(); }, 1500);
    afterFonts(function () { fontsDone = true; lift(); }, 2600);
  } else {
    afterFonts(function () { requestAnimationFrame(function () { requestAnimationFrame(ready); }); }, 1200);
  }
})();
