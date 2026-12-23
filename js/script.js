/* ==========================================================================
   Estudio Jurídico Barrenechea — comportamiento del sitio (script.js)
   Sin librerías propias (solo Leaflet para el mapa). Lee los textos de
   js/datos.js y los locales de js/sedes.js, y arma las secciones.
   ========================================================================== */
(function () {
  'use strict';

  var D = window.DATOS;
  if (!D) { console.error('Falta js/datos.js'); return; }
  var SEDES = window.SEDES || [];

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var STATIC = /[?&]estatico\b/.test(location.search); // ?estatico = mostrar todo sin animar (pruebas / impresión)
  var DEMO = /[?&]demo\b/.test(location.search);        // ?demo = fuerza las reseñas de ejemplo aunque ya haya reales

  function esc(t) {
    return String(t).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function icon(id, cls) {
    return '<svg class="ico' + (cls ? ' ' + cls : '') + '" aria-hidden="true"><use href="#i-' + id + '"/></svg>';
  }
  function byId(list, id) { for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i]; return null; }
  function initials(name) { return name.split(/\s+/).slice(0, 2).map(function (w) { return w.charAt(0); }).join('').toUpperCase(); }

  function fotoDe(m) {
    return m.foto
      ? '<img src="assets/img/' + esc(m.foto) + '" alt="Retrato de ' + esc(m.nombre) + '" loading="lazy" decoding="async" draggable="false">'
      : '<div class="member__mono" aria-hidden="true">' + esc(initials(m.nombre)) + '</div>';
  }
  // Carrusel de fotos de la persona (Loop, modo "slide"). Con una sola foto (o ninguna) no hay carrusel.
  function galeriaDe(m, cls, auto) {
    var fotos = (m.fotos && m.fotos.length > 1) ? m.fotos : null;
    if (!fotos) return '<div class="' + cls + ' arch">' + fotoDe(m) + '</div>';
    return '<div class="' + cls + ' arch gal" data-loop-root data-mode="slide"' + (auto ? ' data-autoplay="' + auto + '"' : '') + ' role="group" aria-roledescription="carrusel" aria-label="Fotos de ' + esc(m.nombre) + '">' +
      '<div class="loop" data-loop tabindex="0">' + fotos.map(function (f, i) {
        return '<div class="gal__slide"><img src="assets/img/' + esc(f.archivo) + '" alt="' + esc(f.alt || ('Foto ' + (i + 1) + ' de ' + m.nombre)) + '"' + (i ? ' loading="lazy"' : '') + ' decoding="async" draggable="false"></div>';
      }).join('') + '</div><div class="gal__ui"><div class="dots" data-dots></div></div></div>';
  }
  function easeInOut(p) { return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; }
  function easeOut(p) { return 1 - Math.pow(1 - p, 3); }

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

    // Cintas: servicios (hacia la izquierda) y verbos del estudio (hacia la derecha)
    function marquee(sel, items) {
      var t = $(sel); if (!t) return;
      var g = '<div class="marquee__group">' + items.map(function (n) { return '<span class="marquee__item">' + esc(n) + '</span>'; }).join('') + '</div>';
      t.innerHTML = g + g;
    }
    marquee('[data-marquee-track]', D.servicios.map(function (s) { return s.titulo; }));
    marquee('[data-marquee-track2]', ['Escuchamos', 'Orientamos', 'Defendemos', 'Conciliamos', 'Acompañamos', 'Explicamos con claridad', 'Reserva absoluta en cada caso']);

    // Banner: temas de derecho dentro de cada foto + cantidad de áreas
    $$('.hero__slide[data-areas]').forEach(function (slide) {
      var box = document.createElement('div'); box.className = 'hero__tags';
      slide.getAttribute('data-areas').split(',').forEach(function (id, i) {
        var titulo, label, s = byId(D.servicios, id);
        if (id === 'duda') { titulo = 'Otro / aún no lo sé'; label = D.servicioDuda.titulo; }
        else if (s) { titulo = s.titulo; label = s.corto || s.titulo; }
        else return;
        box.insertAdjacentHTML('beforeend', '<a class="tag" href="#contacto" data-servicio="' + esc(titulo) + '" style="--i:' + i + '">' + esc(label) + '</a>');
      });
      slide.appendChild(box);
    });
    $$('[data-count]').forEach(function (el) { el.setAttribute('data-to', D.servicios.length); el.textContent = D.servicios.length; });

    // Servicios (+ "Aún no lo sé" como una casilla más)
    var sv = $('[data-servicios]');
    if (sv) {
      var duda = D.servicioDuda;
      sv.innerHTML = D.servicios.map(function (s) {
        return '<article class="svc"><a class="svc__card fx" href="#contacto" data-popup="servicio" data-id="' + esc(s.id) + '">' +
          '<div class="svc__img"><img src="assets/img/' + esc(s.imagen) + '" alt="' + esc(s.alt) + '" loading="lazy" decoding="async" draggable="false"></div>' +
          '<div class="svc__body"><h3>' + esc(s.titulo) + '</h3><p>' + esc(s.resumen) + '</p>' +
          '<span class="svc__more"><span>Ver detalle</span><span class="svc__plus">' + icon('mas') + '</span></span></div>' +
          '</a></article>';
      }).join('') +
        '<article class="svc svc--doubt"><a class="svc__card fx" href="#contacto" data-popup="duda">' +
        '<span class="doubt__ico" aria-hidden="true">?</span>' +
        '<div class="svc__body"><h3>' + esc(duda.titulo) + '</h3><p>' + esc(duda.resumen) + '</p>' +
        '<span class="svc__more"><span>Ver detalle</span><span class="svc__plus">' + icon('mas') + '</span></span></div>' +
        '</a></article>';
    }

    // Cómo trabajamos
    var steps = $('[data-pasos]');
    if (steps) {
      steps.innerHTML = D.pasos.map(function (p, i) {
        return '<li class="step"><div class="step__card"><span class="step__num" aria-hidden="true">0' + (i + 1) + '</span>' +
          '<span class="step__ico">' + icon(p.icono) + '</span>' +
          '<div class="step__txt"><h3>' + esc(p.titulo) + '</h3><p>' + esc(p.texto) + '</p></div></div></li>';
      }).join('');
      var rail = $('.flow__rail');
      if (rail) rail.insertAdjacentHTML('beforeend', D.pasos.map(function (_, i) {
        return '<i style="left:' + (D.pasos.length > 1 ? (i / (D.pasos.length - 1) * 100) : 0) + '%"></i>';
      }).join(''));
    }

    // Equipo: tarjeta compacta con breve descripción (celular) y perfil grande (computador)
    var eq = $('[data-equipo]');
    if (eq) {
      eq.innerHTML = D.equipo.map(function (m, i) {
        return '<article class="member"><a class="member__card fx" href="#equipo" data-popup="persona" data-id="' + i + '" aria-label="Ver el perfil de ' + esc(m.nombre) + '">' +
          '<div class="member__photo arch">' + fotoDe(m) + '</div>' +
          '<span class="member__role">' + esc(m.rol) + '</span>' +
          '<h3 class="member__name">' + esc(m.nombre) + '</h3>' +
          '<p class="member__resumen">' + esc(m.resumen || m.descripcion) + '</p>' +
          '<span class="member__more"><span>Ver perfil</span><span class="svc__plus">' + icon('mas') + '</span></span>' +
          '</a></article>';
      }).join('');
    }
    var xl = $('[data-equipo-xl]');
    if (xl) {
      xl.innerHTML = D.equipo.map(function (m) {
        var corto = m.corto || m.nombre;
        var parrafos = (m.descripcionLarga && m.descripcionLarga.length ? m.descripcionLarga : [m.descripcion]).map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('');
        var trabajo = (m.trabajo && m.trabajo.length) ? '<ul class="mx__work">' + m.trabajo.map(function (t) {
          return '<li>' + icon(t.icono || 'check') + '<strong>' + esc(t.titulo) + '</strong><span>' + esc(t.texto) + '</span></li>';
        }).join('') + '</ul>' : '';
        var facts = '';
        if (m.formacion) facts += '<div><dt>Formación</dt><dd>' + esc(m.formacion) + '</dd></div>';
        if (m.experiencia) facts += '<div><dt>Experiencia</dt><dd>' + esc(m.experiencia) + '</dd></div>';
        if (m.colegiatura) facts += '<div><dt>Colegiatura</dt><dd>' + esc(m.colegiatura) + '</dd></div>';
        var tags = (m.especialidades && m.especialidades.length)
          ? '<p class="member__tags-title">Áreas en las que asesora</p><ul class="member__tags">' + m.especialidades.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' : '';
        return '<article class="mx" data-reveal="zoom">' + galeriaDe(m, 'mx__photo', 4800) + '<div class="mx__body">' +
          '<span class="member__role">' + esc(m.rol) + '</span><h3 class="mx__name">' + esc(m.nombre) + '</h3>' +
          (m.cargo ? '<p class="member__cargo">' + esc(m.cargo) + '</p>' : '') +
          '<div class="mx__desc">' + parrafos + '</div>' + trabajo + (facts ? '<dl class="pop__facts">' + facts + '</dl>' : '') + tags +
          '<div class="mx__actions"><a class="btn btn--wa" href="#contacto" data-wa data-wa-msg="Hola, quisiera consultar con ' + esc(corto) + ' de Barrenechea Abogados.">' + icon('whatsapp') + '<span>Consultar con ' + esc(corto) + '</span></a>' +
          '<a class="btn btn--navy" href="#contacto"><span>Contar mi caso</span>' + icon('flecha', 'ico--arrow') + '</a></div></div></article>';
      }).join('');
    }

    // Reseñas: si hay reales (D.resenas) se muestran solo esas. Mientras no las haya, se muestran las
    // reseñas de EJEMPLO (D.resenasEjemplo), cada una con la etiqueta visible "Reseña de ejemplo" y con un
    // aviso en el texto de la sección. Nunca se presentan como opiniones reales.
    var rv = $('[data-resenas]');
    if (rv) {
      var real = D.resenas || [];
      var usaEjemplo = !real.length || DEMO;
      var lista = usaEjemplo ? (D.resenasEjemplo || []).map(function (e) { var c = {}; for (var key in e) c[key] = e[key]; c.demo = true; return c; }) : real;
      var txt = $('[data-resenas-texto]');
      if (!lista.length) {
        rv.innerHTML = '<article class="rcard rempty"><div class="rcard__in"><span class="rempty__ico">' + icon('estrella') + '</span>' +
          '<h3>Su opinión cuenta</h3><p>Aquí compartiremos las reseñas de quienes ya confiaron su caso al estudio. Si fue atendido por nosotros, cuéntenos su experiencia.</p></div></article>';
        if (txt) txt.textContent = 'Aquí compartiremos las opiniones de quienes confían su caso al estudio.';
      } else {
        rv.innerHTML = lista.map(function (r) {
          var n = Math.max(0, Math.min(5, r.estrellas || 5)), st = '';
          for (var i = 0; i < 5; i++) st += '<svg class="ico' + (i < n ? '' : ' is-off') + '" style="--k:' + i + '" aria-hidden="true"><use href="#i-estrella"/></svg>';
          // Foto opcional (solo reseñas reales, con permiso): r.foto = "assets/img/cliente-1.jpg". Sin foto, monograma con las iniciales.
          var thumb = r.foto ? '<img src="' + esc(r.foto) + '" alt="" loading="lazy" decoding="async" draggable="false">' : esc(initials(r.nombre));
          return '<article class="rcard' + (r.demo ? ' rcard--demo' : '') + '"><div class="rcard__in">' + (r.demo ? '<span class="rcard__demo">Reseña de ejemplo</span>' : '') +
            '<div class="rcard__head"><span class="rcard__thumb" aria-hidden="true">' + thumb + '</span>' +
            '<div class="rcard__meta"><div class="stars" role="img" aria-label="' + n + ' de 5 estrellas">' + st + '</div>' +
            '<strong>' + esc(r.nombre) + '</strong>' + (r.caso ? '<span>' + esc(r.caso) + '</span>' : '') + '</div></div>' +
            '<p class="rcard__text">“' + esc(r.texto) + '”</p></div></article>';
        }).join('');
        if (txt) {
          txt.hidden = usaEjemplo;          // con reseñas de ejemplo no se muestra subtítulo: cada tarjeta lleva su etiqueta
          if (usaEjemplo) txt.textContent = '';
          else {
            var avg = real.reduce(function (a, r) { return a + (r.estrellas || 5); }, 0) / real.length;
            txt.textContent = avg.toFixed(1).replace('.', ',') + ' de 5 · ' + real.length + (real.length === 1 ? ' opinión' : ' opiniones') + ' de personas que confiaron su caso al estudio.';
          }
        }
      }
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
    // El teléfono visible sale de datos.js
    $$('[data-tel]').forEach(function (a) { a.textContent = D.estudio.telefono; a.href = 'tel:+' + NUM; });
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

  /* ---------- Carrusel con desplazamiento nativo (servicios y equipo en celular) ---------- */
  function Carousel(root) {
    this.root = root;
    this.track = $('[data-track]', root);
    this.slides = Array.prototype.slice.call(this.track.children);
    this.dotsEl = $('[data-dots]', root);
    this.mq = root.getAttribute('data-mq') ? window.matchMedia(root.getAttribute('data-mq')) : null;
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

    var ticking = false;
    t.addEventListener('scroll', function () {
      if (ticking) return; ticking = true;
      requestAnimationFrame(function () { ticking = false; self.update(); });
    }, { passive: true });
    window.addEventListener('resize', function () { self.update(); });

    self.slides[0].classList.add('is-active');
    if ('IntersectionObserver' in window) {
      var vis = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { en.target.classList.toggle('is-active', en.isIntersecting); });
      }, { root: t, threshold: 0.6 });
      self.slides.forEach(function (s) { vis.observe(s); });
    }

    t.addEventListener('keydown', function (e) {
      if (!self.isOn()) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); self.pause(); self.goTo(self.index + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); self.pause(); self.goTo(self.index - 1); }
    });

    // Arrastre con mouse (el dedo usa el desplazamiento nativo del navegador)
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
      self.goTo(self.nearest(t.scrollLeft - vel * 260));
      var restore = function () { t.classList.remove('is-dragging'); t.removeEventListener('scrollend', restore); };
      if ('onscrollend' in window) { t.addEventListener('scrollend', restore); setTimeout(restore, 900); }
      else setTimeout(restore, 650);
    }
    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);
    t.addEventListener('click', function (e) { if (moved > 6) { e.preventDefault(); e.stopPropagation(); moved = 0; } }, true);

    self.update();
    if (self.mq && self.mq.addEventListener) self.mq.addEventListener('change', function () { self.update(); });
  };

  /* ---------- Carrusel en BUCLE infinito (banner y reseñas) ----------
     Modo "slide": una foto a la vez (banner).
     Modo "cover": la tarjeta del centro grande y las de los lados más chicas (reseñas).
     Se arrastra con el mouse o el dedo (sigue al dedo 1:1) y nunca llega a un final. */
  function Loop(root) {
    var self = this;
    self.root = root;
    self.stage = $('[data-loop]', root);
    self.mode = root.getAttribute('data-mode') || 'slide';
    self.items = Array.prototype.slice.call(self.stage.children);
    self.n = self.items.length;
    if (!self.n) return;
    self.loopable = self.n >= 3;
    self.pos = 0; self.step = 1; self.raf = 0; self.index = -1;
    self.autoMs = parseInt(root.getAttribute('data-autoplay') || '0', 10);
    self.pausedUntil = 0; self.dragging = false; self.hover = false; self.visible = true; self.suppress = false;
    self.dotsEl = $('[data-dots]', root); self.dots = [];
    self.build();
  }
  Loop.prototype.wrapD = function (d) {
    if (!this.loopable) return d;
    var n = this.n; d = ((d % n) + n) % n;
    return d > n / 2 ? d - n : d;
  };
  Loop.prototype.norm = function () { if (this.loopable) this.pos = ((this.pos % this.n) + this.n) % this.n; };
  Loop.prototype.pause = function (ms) { this.pausedUntil = Date.now() + (ms || 7000); };
  Loop.prototype.measure = function () {
    var self = this;
    if (self.mode === 'cover') {
      self.cw = self.items[0].offsetWidth || 320;
      // Separación entre tarjetas: desplazamiento = mitad de una + mitad de la otra (según su escala) + un espacio,
      // para que nunca se monten (centro = 100 %, laterales = 83 %, siguientes = 66 %; ver render()).
      var gap = Math.max(14, Math.min(34, self.cw * 0.08));
      self.s1 = self.cw * (0.5 + 0.415) + gap; self.s2 = self.cw * (0.415 + 0.33) + gap; self.step = self.s1;
      var max = 0;
      self.items.forEach(function (it) { it.style.height = 'auto'; max = Math.max(max, it.offsetHeight); });
      self.items.forEach(function (it) { it.style.height = ''; });
      self.stage.style.setProperty('--ch', Math.ceil(max) + 'px');
    } else {
      self.step = self.stage.clientWidth || 1;
    }
    self.render();
  };
  Loop.prototype.render = function () {
    var self = this;
    self.items.forEach(function (it, i) {
      var d = self.wrapD(i - self.pos), ad = Math.abs(d);
      if (self.mode === 'slide') {
        if (ad > 1.2) { it.style.visibility = 'hidden'; return; }
        it.style.visibility = 'visible';
        it.style.transform = 'translate3d(' + (d * 100).toFixed(2) + '%,0,0)';
        var img = it.firstElementChild;
        if (img && img.tagName === 'IMG') img.style.transform = 'translate3d(' + (-d * 6).toFixed(2) + '%,0,0)';
      } else {
        var sc = 1 - Math.min(ad, 2) * 0.17;
        var x = ad <= 1 ? d * self.s1 : (d < 0 ? -1 : 1) * (self.s1 + (ad - 1) * self.s2);
        var op = ad <= 1 ? 1 - ad * 0.2 : Math.max(0, 0.8 - (ad - 1) * 0.55);
        if (op <= 0.02) { it.style.visibility = 'hidden'; return; }
        it.style.visibility = 'visible';
        it.style.opacity = op.toFixed(3);
        it.style.zIndex = String(100 - Math.round(ad * 10));
        it.style.transform = 'translate3d(' + x.toFixed(1) + 'px,0,0) scale(' + sc.toFixed(4) + ')';
      }
    });
    self.sync();
  };
  Loop.prototype.sync = function () {
    var self = this, r = Math.round(self.pos);
    var idx = self.loopable ? ((r % self.n) + self.n) % self.n : Math.max(0, Math.min(self.n - 1, r));
    if (idx === self.index) return;
    self.index = idx;
    self.items.forEach(function (it, k) { it.classList.toggle('is-active', k === idx); });
    self.dots.forEach(function (d, k) { d.classList.toggle('is-active', k === idx); if (k === idx) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current'); });
  };
  Loop.prototype.animateTo = function (target, dur, ease) {
    var self = this;
    cancelAnimationFrame(self.raf);
    if (!self.loopable) target = Math.max(0, Math.min(self.n - 1, target));
    if (reduce || !dur) { self.pos = target; self.norm(); self.render(); return; }
    var from = self.pos, t0 = performance.now(), f = ease || easeInOut;
    (function tick(now) {
      var p = Math.min(1, (now - t0) / dur);
      self.pos = from + (target - from) * f(p);
      self.render();
      if (p < 1) self.raf = requestAnimationFrame(tick); else { self.norm(); self.render(); }
    })(t0);
  };
  Loop.prototype.build = function () {
    var self = this, stage = self.stage;
    self.items[0].classList.add('is-active');

    // Puntos (si son pocas tarjetas)
    if (self.dotsEl) {
      if (self.n < 2 || self.n > 8) { self.dotsEl.parentNode.style.display = 'none'; }
      else {
        self.dotsEl.innerHTML = self.items.map(function (_, i) { return '<button class="dot" type="button" aria-label="Ir al elemento ' + (i + 1) + ' de ' + self.n + '"></button>'; }).join('');
        self.dots = $$('.dot', self.dotsEl);
        self.dots.forEach(function (d, i) {
          d.addEventListener('click', function () { self.pause(); self.animateTo(Math.round(self.pos) + self.wrapD(i - Math.round(self.pos)), 650, easeOut); });
        });
      }
    }

    // Flechas anterior / siguiente (reseñas)
    var bPrev = $('[data-loop-prev]', self.root), bNext = $('[data-loop-next]', self.root);
    if (bPrev) bPrev.addEventListener('click', function () { self.pause(); self.animateTo(Math.round(self.pos) - 1, 600, easeOut); });
    if (bNext) bNext.addEventListener('click', function () { self.pause(); self.animateTo(Math.round(self.pos) + 1, 600, easeOut); });
    if (self.n < 2) { if (bPrev) bPrev.hidden = true; if (bNext) bNext.hidden = true; }

    // Arrastre (mouse y dedo)
    var st = { down: false, id: null, x0: 0, p0: 0, lastX: 0, lastT: 0, v: 0 };
    stage.addEventListener('pointerdown', function (e) {
      if (self.n < 2 || (e.pointerType === 'mouse' && e.button !== 0)) return;
      cancelAnimationFrame(self.raf); self.norm();
      st.down = true; st.id = e.pointerId; st.x0 = st.lastX = e.clientX; st.p0 = self.pos; st.lastT = performance.now(); st.v = 0;
    });
    stage.addEventListener('pointermove', function (e) {
      if (!st.down || e.pointerId !== st.id) return;
      var dx = e.clientX - st.x0;
      if (!self.dragging) {
        if (Math.abs(dx) < 6) return;
        self.dragging = true; stage.classList.add('is-grabbing'); self.pause(9000);
        try { stage.setPointerCapture(e.pointerId); } catch (_) {}
      }
      var now = performance.now(), dt = Math.max(1, now - st.lastT);
      st.v = 0.75 * st.v + 0.25 * ((e.clientX - st.lastX) / dt);
      st.lastX = e.clientX; st.lastT = now;
      var p = st.p0 - dx / self.step;
      if (!self.loopable) p = Math.max(-0.3, Math.min(self.n - 1 + 0.3, p));
      self.pos = p; self.render();
    });
    function end(e) {
      if (!st.down || (e && e.pointerId !== st.id)) return;
      st.down = false;
      if (!self.dragging) return;
      self.dragging = false; stage.classList.remove('is-grabbing');
      self.suppress = true; setTimeout(function () { self.suppress = false; }, 80);
      self.animateTo(Math.round(self.pos - st.v * 300 / self.step), 650, easeOut);
    }
    stage.addEventListener('pointerup', end);
    stage.addEventListener('pointercancel', end);
    // Tras arrastrar no se activa ningún enlace; tocar una tarjeta lateral la trae al centro
    stage.addEventListener('click', function (e) {
      if (self.suppress) { e.preventDefault(); e.stopPropagation(); return; }
      if (self.mode !== 'cover') return;
      var card = e.target.closest && e.target.closest('.rcard');
      if (!card) return;
      var d = self.wrapD(self.items.indexOf(card) - Math.round(self.pos));
      if (d !== 0) { self.pause(); self.animateTo(Math.round(self.pos) + d, 600, easeOut); }
    }, true);
    stage.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); self.pause(); self.animateTo(Math.round(self.pos) + 1, 600, easeOut); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); self.pause(); self.animateTo(Math.round(self.pos) - 1, 600, easeOut); }
    });

    // Reproducción automática sin fin (pausa al tocar, al pasar el mouse y fuera de pantalla)
    if (self.autoMs && !reduce && !STATIC && self.n > 2) {
      if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { self.visible = en[0].isIntersecting; }, { threshold: 0.2 }).observe(self.root);
      self.root.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') self.hover = true; });
      self.root.addEventListener('pointerleave', function () { self.hover = false; });
      stage.addEventListener('focusin', function () { self.pause(12000); });
      self.timer = setInterval(function () {
        if (!self.visible || self.hover || self.dragging || document.hidden || Date.now() < self.pausedUntil || document.documentElement.classList.contains('pop-open')) return;
        self.animateTo(Math.round(self.pos) + 1, self.mode === 'cover' ? 750 : 900);
      }, self.autoMs);
    }

    var again;
    self.onResize = function () { clearTimeout(again); again = setTimeout(function () { self.measure(); }, 120); };
    self.onLoad = function () { self.measure(); };
    window.addEventListener('resize', self.onResize);
    window.addEventListener('load', self.onLoad);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (!self.dead) self.measure(); });
    self.measure();
  };
  // Libera los manejadores (se usa con el carrusel del pop-up, que se crea cada vez que se abre)
  Loop.prototype.destroy = function () {
    this.dead = true;
    cancelAnimationFrame(this.raf); clearInterval(this.timer);
    window.removeEventListener('resize', this.onResize); window.removeEventListener('load', this.onLoad);
  };

  /* ---------- Sedes: lista simple + mapa (Leaflet con OpenStreetMap, sin clave) ---------- */
  function setupSedes() {
    var list = $('[data-sedes-lista]'), mapEl = $('[data-mapa]'), card = $('[data-sede-card]'), sec = $('#sedes');
    if (!list || !mapEl || !card || !SEDES.length) return;

    function ubic(s) { return [s.piso, s.oficina].filter(Boolean).join(' · '); }
    list.innerHTML = SEDES.map(function (s, i) {
      return '<li><button class="sedes__item" type="button" data-sede="' + i + '" aria-pressed="false"><span class="sedes__pin">' + icon('pin') + '</span>' +
        '<span><strong>' + esc(s.nombre) + '</strong>' + (ubic(s) ? '<small>' + esc(ubic(s)) + '</small>' : '') + '</span></button></li>';
    }).join('');

    var map = null, markers = [], current = -1, mapOk = true;

    function cardHtml(s) {
      var lat = s.coordenadas.latitud, lng = s.coordenadas.longitud;
      var rows = '';
      var dir = [s.direccion, s.distrito].filter(Boolean).join(', ');
      if (dir) rows += '<li>' + icon('pin') + '<span>' + esc(dir) + '</span></li>';
      if (s.horarios) rows += '<li>' + icon('reloj') + '<span>' + esc(s.horarios) + '</span></li>';
      if (s.telefono) rows += '<li>' + icon('whatsapp') + '<a href="tel:+51' + esc(String(s.telefono).replace(/\D/g, '')) + '">' + esc(s.telefono) + '</a></li>';
      var floor = ubic(s) ? '<p class="sede-card__floor">' + icon('edificio') + '<span><strong>' + esc(s.piso || '') + '</strong>' + (s.oficina ? ' · ' + esc(s.oficina) : '') + '</span></p>' : '';
      return '<button class="sede-card__close" type="button" data-sede-close aria-label="Cerrar tarjeta">' + icon('cerrar') + '</button>' +
        (s.imagen ? '<div class="sede-card__photo"><img src="' + esc(s.imagen) + '" alt="Fachada del ' + esc(s.nombre) + '" decoding="async" draggable="false"></div>' : '') +
        '<div class="sede-card__body"><h3>' + esc(s.nombre) + '</h3>' + floor +
        (rows ? '<ul class="sede-card__rows">' + rows + '</ul>' : '') +
        '<div class="sede-card__actions"><a class="btn btn--navy" href="https://www.google.com/maps/search/?api=1&amp;query=' + lat + ',' + lng + '" target="_blank" rel="noopener"><span>Cómo llegar</span>' + icon('flecha', 'ico--arrow') + '</a>' +
        '<a class="btn btn--wa" href="#contacto" data-wa data-wa-msg="' + esc('Hola, quisiera saber cómo llegar al ' + s.nombre.toLowerCase() + ' (' + ubic(s).toLowerCase() + ').') + '">' + icon('whatsapp') + '<span>WhatsApp</span></a></div></div>';
    }

    // El mapa se corre un poco para que el marcador no quede debajo de la tarjeta
    function offsetPx() {
      var w = card.offsetWidth, h = card.offsetHeight;
      return window.innerWidth >= 900 ? L.point(-(w + 36) / 2, 0) : L.point(0, (h + 24) / 2);
    }
    function centerFor(s, z) {
      var ll = L.latLng(s.coordenadas.latitud, s.coordenadas.longitud);
      return map.unproject(map.project(ll, z).add(offsetPx()), z);
    }
    function mark() {
      markers.forEach(function (m, i) { var el = m.getElement(); if (el) el.classList.toggle('is-sel', i === current); });
      $$('.sedes__item', list).forEach(function (b, i) { b.setAttribute('aria-pressed', String(i === current)); });
    }
    function showCard(i) {
      card.innerHTML = cardHtml(SEDES[i]);
      wireWhatsApp(card);
      card.hidden = false;
      void card.offsetWidth;
      card.classList.add('is-in');
    }
    function hideCard() {
      card.classList.remove('is-in');
      current = -1; mark();
      setTimeout(function () { if (current === -1) card.hidden = true; }, 450);
    }
    function select(i, instant) {
      if (!map || i < 0 || i >= SEDES.length) return;
      current = i; mark(); showCard(i);
      var z = 17, c = centerFor(SEDES[i], z);
      if (instant || reduce) map.setView(c, z, { animate: false });
      else map.flyTo(c, z, { duration: 1.2, easeLinearity: 0.25 });
    }

    function mapFail() {
      if (mapEl.querySelector('.sedes__fail')) return;
      var c = SEDES[0].coordenadas;
      mapEl.insertAdjacentHTML('beforeend', '<div class="sedes__fail"><p>No se pudo cargar el mapa en este momento.</p><a class="btn btn--navy" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&amp;query=' + c.latitud + ',' + c.longitud + '"><span>Abrir en Google Maps</span></a></div>');
    }

    function initMap() {
      if (map) return;
      if (!window.L) { mapOk = false; mapEl.innerHTML = '<div class="sedes__fail"><p>No se pudo cargar el mapa.</p><a class="btn btn--navy" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&amp;query=' + SEDES[0].coordenadas.latitud + ',' + SEDES[0].coordenadas.longitud + '"><span>Abrir en Google Maps</span></a></div>'; showCard(0); return; }
      var c0 = SEDES[0].coordenadas;
      map = L.map(mapEl, { zoomControl: false, attributionControl: false, scrollWheelZoom: false, dragging: !L.Browser.mobile, tap: false, zoomSnap: 0.5 }).setView([c0.latitud, c0.longitud], 15);
      L.control.zoom({ position: 'topleft', zoomInTitle: 'Acercar', zoomOutTitle: 'Alejar' }).addTo(map);
      L.control.attribution({ position: 'topright', prefix: false }).addTo(map);
      // OpenStreetMap exige saber desde qué página se le pide el mapa (cabecera "Referer"). Si no llega, devuelve
      // una imagen que dice "403 Access blocked" (con código 200, por eso no se detecta como error). Eso ocurre
      // al abrir index.html con doble clic (file://) o en hostings que ocultan el Referer. Por eso:
      //   - abierto como archivo: se usa directamente OpenStreetMap Francia (mismos datos de OpenStreetMap, sin clave);
      //   - en internet: se comprueba antes si OpenStreetMap nos deja pasar (los mosaicos bloqueados llegan con
      //     "cache-control: no-cache"; los buenos, con "max-age"); si no, se usa OpenStreetMap Francia.
      var attrOSM = '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>';
      var layer = null;
      function watch(l, ultimo) {
        var errs = 0, loaded = 0;
        l.on('tileload', function () { loaded++; });
        l.on('tileerror', function () {
          errs++;
          if (errs >= 3 && loaded === 0) { if (ultimo) mapFail(); else useRespaldo(); }
        });
      }
      function useRespaldo() {
        if (layer) map.removeLayer(layer);
        layer = L.tileLayer('https://{s}.tile.openstreetmap.fr/osmfr/{z}/{x}/{y}.png', { maxZoom: 20, subdomains: 'abc', attribution: attrOSM + ', teselas de <a href="https://www.openstreetmap.fr" target="_blank" rel="noopener">OpenStreetMap Francia</a>' }).addTo(map);
        watch(layer, true);
      }
      function useOsm() {
        layer = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: attrOSM }).addTo(map);
        watch(layer, false);
      }
      function osmDisponible() {
        return new Promise(function (resolve) {
          if (!window.fetch) { resolve(true); return; }
          var hecho = false;
          var t = setTimeout(function () { if (!hecho) { hecho = true; resolve(true); } }, 4000);
          fetch('https://tile.openstreetmap.org/0/0/0.png', { cache: 'no-store' })
            .then(function (r) {
              if (hecho) return; hecho = true; clearTimeout(t);
              var cc = (r.headers.get('cache-control') || '').toLowerCase();
              resolve(r.ok && cc.indexOf('no-cache') === -1 && cc.indexOf('no-store') === -1);
            })
            .catch(function () { if (hecho) return; hecho = true; clearTimeout(t); resolve(false); });
        });
      }
      if (location.protocol === 'file:') useRespaldo();
      else osmDisponible().then(function (ok) { if (ok) useOsm(); else useRespaldo(); });
      SEDES.forEach(function (s, i) {
        var m = L.marker([s.coordenadas.latitud, s.coordenadas.longitud], {
          icon: L.divIcon({ className: 'pin-wrap', html: '<span class="pin">' + icon('pin') + '</span>', iconSize: [52, 52], iconAnchor: [26, 26] }),
          title: s.nombre, alt: 'Ver ' + s.nombre, keyboard: true
        }).addTo(map);
        m.on('click', function () { select(i); });
        markers.push(m);
      });
      // La rueda del mouse solo acerca el mapa después de hacer clic en él (así no estorba al bajar la página)
      mapEl.addEventListener('click', function () { map.scrollWheelZoom.enable(); });
      mapEl.addEventListener('mouseleave', function () { map.scrollWheelZoom.disable(); });
      setTimeout(function () { map.invalidateSize(); select(0); }, 350);
    }

    list.addEventListener('click', function (e) {
      var b = e.target.closest('[data-sede]'); if (!b) return;
      initMap();
      if (!map) { if (mapOk) return; return; }
      select(parseInt(b.getAttribute('data-sede'), 10));
    });
    card.addEventListener('click', function (e) { if (e.target.closest('[data-sede-close]')) hideCard(); });
    window.addEventListener('resize', function () { if (map) map.invalidateSize(); });

    if ('IntersectionObserver' in window && !STATIC) {
      var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { io.disconnect(); initMap(); } }, { rootMargin: '300px 0px' });
      io.observe(sec);
    } else initMap();
  }

  /* ---------- Ventana emergente (servicios y equipo) ---------- */
  var pop = $('#popup'), popBox = $('[data-pop-box]'), popContent = $('[data-pop-content]'), lastTrigger = null;

  function popService(s) {
    var msg = 'Hola, quisiera consultar por un caso de ' + s.titulo.toLowerCase() + '.';
    return '<div class="pop__service"><div class="pop__img"><img src="assets/img/' + esc(s.imagen) + '" alt="' + esc(s.alt) + '" draggable="false"></div>' +
      '<div class="pop__text"><h3 id="pop-title">' + esc(s.titulo) + '</h3><p>' + esc(s.resumen) + '</p>' +
      '<ul class="pop__list">' + s.temas.map(function (t) { return '<li>' + icon('check') + esc(t) + '</li>'; }).join('') + '</ul>' +
      '<div class="pop__actions"><a class="btn btn--navy" href="#contacto" data-servicio="' + esc(s.titulo) + '"><span>Contar mi caso</span>' + icon('flecha', 'ico--arrow') + '</a>' +
      '<a class="btn btn--wa" href="#contacto" data-wa data-wa-msg="' + esc(msg) + '">' + icon('whatsapp') + '<span>Escribir por WhatsApp</span></a></div></div></div>';
  }
  function popDuda() {
    var d = D.servicioDuda;
    return '<div class="pop__service pop__service--doubt"><div class="pop__text"><span class="pop__q" aria-hidden="true">?</span>' +
      '<h3 id="pop-title">' + esc(d.titulo) + '</h3><p>' + esc(d.texto) + '</p>' +
      '<div class="pop__actions"><a class="btn btn--navy" href="#contacto" data-servicio="Otro / aún no lo sé"><span>Contar mi caso</span>' + icon('flecha', 'ico--arrow') + '</a>' +
      '<a class="btn btn--wa" href="#contacto" data-wa data-wa-msg="' + esc(d.mensaje) + '">' + icon('whatsapp') + '<span>Escribir por WhatsApp</span></a></div></div></div>';
  }
  function popPerson(m) {
    var corto = m.corto || m.nombre;
    var facts = '';
    if (m.formacion) facts += '<div><dt>Formación</dt><dd>' + esc(m.formacion) + '</dd></div>';
    if (m.experiencia) facts += '<div><dt>Experiencia</dt><dd>' + esc(m.experiencia) + '</dd></div>';
    if (m.colegiatura) facts += '<div><dt>Colegiatura</dt><dd>' + esc(m.colegiatura) + '</dd></div>';
    var tags = (m.especialidades && m.especialidades.length)
      ? '<p class="member__tags-title">Especialidades</p><ul class="member__tags">' + m.especialidades.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' : '';
    var parrafos = (m.descripcionLarga && m.descripcionLarga.length ? m.descripcionLarga : [m.descripcion]).map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('');
    return '<div class="pop__person">' + galeriaDe(m, 'pop__photo', 0) + '<div class="pop__text">' +
      '<span class="member__role">' + esc(m.rol) + '</span><h3 id="pop-title">' + esc(m.nombre) + '</h3>' +
      (m.cargo ? '<p class="member__cargo">' + esc(m.cargo) + '</p>' : '') +
      parrafos + (facts ? '<dl class="pop__facts">' + facts + '</dl>' : '') + tags +
      '<div class="pop__actions"><a class="btn btn--wa" href="#contacto" data-wa data-wa-msg="Hola, quisiera consultar con ' + esc(corto) + ' de Barrenechea Abogados.">' + icon('whatsapp') + '<span>Consultar con ' + esc(corto) + '</span></a>' +
      '<a class="btn btn--navy" href="#contacto"><span>Contar mi caso</span>' + icon('flecha', 'ico--arrow') + '</a></div></div></div>';
  }

  var popLoops = [];
  function freePopLoops() { popLoops.forEach(function (l) { l.destroy(); }); popLoops = []; }
  function openPop(html, wide, trigger) {
    if (!pop) return;
    freePopLoops();
    popContent.innerHTML = html;
    $$('.pop__text>*', popContent).forEach(function (el, i) { el.style.setProperty('--k', i); });
    wireWhatsApp(popContent);
    popBox.classList.toggle('pop__box--wide', !!wide);
    popBox.scrollTop = 0;
    lastTrigger = trigger || null;
    if (typeof pop.showModal === 'function') pop.showModal(); else pop.setAttribute('open', '');
    document.documentElement.classList.add('pop-open');
    // El carrusel se crea con el pop-up ya abierto (así mide bien su ancho)
    popLoops = [];
    $$('[data-loop-root]', popContent).forEach(function (r) { popLoops.push(new Loop(r)); });
    requestAnimationFrame(function () { requestAnimationFrame(function () { pop.classList.add('is-in'); }); });
    var c = $('[data-pop-close]', pop); if (c) c.focus({ preventScroll: true });
  }
  function closePop(instant, restoreFocus) {
    if (!pop || !pop.hasAttribute('open')) return;
    pop.classList.remove('is-in');
    var done = function () {
      if (typeof pop.close === 'function') pop.close(); else pop.removeAttribute('open');
      document.documentElement.classList.remove('pop-open');
      freePopLoops();
      if (restoreFocus !== false && lastTrigger && lastTrigger.focus) lastTrigger.focus({ preventScroll: true });
    };
    if (instant || reduce) done(); else setTimeout(done, 400);
  }
  function setupPopup() {
    if (!pop) return;
    pop.addEventListener('cancel', function (e) { e.preventDefault(); closePop(); });
    pop.addEventListener('click', function (e) {
      if (e.target === pop || e.target.closest('[data-pop-close]')) { closePop(); return; }
      var link = e.target.closest('a[href^="#"], a[target="_blank"]');
      if (link && popContent.contains(link)) closePop(true, false);
    });
    document.addEventListener('click', function (e) {
      var t = e.target.closest && e.target.closest('[data-popup]');
      if (!t) return;
      e.preventDefault();
      var kind = t.getAttribute('data-popup'), id = t.getAttribute('data-id');
      if (kind === 'servicio') { var s = byId(D.servicios, id); if (s) openPop(popService(s), false, t); }
      else if (kind === 'duda') openPop(popDuda(), false, t);
      else if (kind === 'persona') { var m = D.equipo[parseInt(id, 10)]; if (m) openPop(popPerson(m), true, t); }
    });
  }

  /* ---------- Cómo trabajamos: un paso se ilumina tras otro ---------- */
  function setupProceso() {
    var flow = $('[data-flow]'), sec = $('#proceso');
    if (!flow || !sec) return;
    var steps = $$('.step', flow), dots = $$('.flow__rail i', flow), idx = 0, paused = false, visible = false;
    function set(i) {
      idx = i;
      steps.forEach(function (s, k) {
        s.classList.toggle('is-on', k === i);
        if (k === i) s.setAttribute('aria-current', 'step'); else s.removeAttribute('aria-current');
      });
      dots.forEach(function (d, k) { d.classList.toggle('is-lit', k <= i); });
      flow.style.setProperty('--s', steps.length > 1 ? (i / (steps.length - 1)).toFixed(3) : 0);
    }
    set(0);
    steps.forEach(function (s, k) {
      s.addEventListener('click', function () { set(k); paused = true; setTimeout(function () { paused = false; }, 6000); });
      s.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') { paused = true; set(k); } });
      s.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') paused = false; });
    });
    if (reduce || STATIC) return;
    if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }, { threshold: 0.35 }).observe(sec);
    else visible = true;
    setInterval(function () { if (visible && !paused && !document.hidden) set((idx + 1) % steps.length); }, 2800);
  }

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

  /* ---------- Botones "magnéticos" y onda al pulsar ---------- */
  function setupButtons() {
    if (canHover && !reduce) {
      $$('.btn--lg,.nav__cta').forEach(function (b) {
        b.addEventListener('pointermove', function (e) {
          var r = b.getBoundingClientRect();
          b.style.setProperty('--mx', ((e.clientX - (r.left + r.width / 2)) * 0.2).toFixed(1) + 'px');
          b.style.setProperty('--my', ((e.clientY - (r.top + r.height / 2)) * 0.3).toFixed(1) + 'px');
        });
        b.addEventListener('pointerleave', function () { b.style.removeProperty('--mx'); b.style.removeProperty('--my'); });
      });
    }
    if (!reduce) {
      document.addEventListener('pointerdown', function (e) {
        var b = e.target.closest && e.target.closest('.btn');
        if (!b || b.classList.contains('nav__cta')) return;
        var r = b.getBoundingClientRect(), s = Math.max(r.width, r.height) * 2, sp = document.createElement('span');
        sp.className = 'ripple';
        sp.style.cssText = 'width:' + s + 'px;height:' + s + 'px;left:' + (e.clientX - r.left - s / 2) + 'px;top:' + (e.clientY - r.top - s / 2) + 'px';
        b.appendChild(sp);
        setTimeout(function () { if (sp.parentNode) sp.parentNode.removeChild(sp); }, 760);
      });
    }
  }

  /* ---------- Cuenta del banner: de 0 a la cantidad de áreas ---------- */
  function countUp(el) {
    var to = parseInt(el.getAttribute('data-to') || el.textContent, 10) || 0;
    if (reduce || STATIC || !to) { el.textContent = to; return; }
    var t0 = performance.now(), dur = 1100;
    el.textContent = '0';
    (function step(now) {
      var p = Math.min(1, (now - t0) / dur);
      el.textContent = Math.round(to * easeOut(p));
      if (p < 1) requestAnimationFrame(step);
    })(t0);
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
    document.addEventListener('pointerdown', function (e) {
      if (isOpen() && !menu.contains(e.target) && !toggle.contains(e.target)) setMenu(false);
    });
    window.matchMedia('(min-width: 1180px)').addEventListener('change', function (m) { if (m.matches) setMenu(false); });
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

    // Elegir un tema de derecho (tarjeta, etiqueta del banner o pop-up) deja el tipo de caso marcado
    // y, al llegar al formulario, lo resalta para que se note dónde continuar.
    var cardEl = $('.contact__card'), cardVisible = false, pendingFlash = false;
    function flash() {
      pendingFlash = false;
      var fl = f.tipo.closest('.field');
      fl.classList.remove('is-flash'); cardEl.classList.remove('is-bump');
      void fl.offsetWidth;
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
    var fab = $('.fab'), contact = $('#contacto');
    if (fab && contact && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { fab.classList.toggle('is-away', en[0].isIntersecting); }, { threshold: 0.2 }).observe(contact);
    }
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
  ['[data-servicios]', '[data-equipo]'].forEach(function (s) {
    var el = $(s); if (el) el.setAttribute('data-stagger', '');
  });
  setupReveal();

  $$('[data-carousel]').forEach(function (c) { new Carousel(c); });
  $$('[data-loop-root]').forEach(function (r) { new Loop(r); });
  setupSedes();
  setupPopup();
  setupProceso();
  setupParallax();
  setupButtons();
  setupNav();
  setupForm();
  setupMisc();

  // Arranca la coreografía del banner: con cortina de entrada (una vez por visita) o directo
  var root = document.documentElement;
  function ready() {
    document.body.classList.add('is-ready');
    setTimeout(function () { $$('[data-count]').forEach(countUp); }, 900);
  }
  function afterFonts(cb, max) {
    var done = false, fire = function () { if (!done) { done = true; cb(); } };
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fire);
    setTimeout(fire, max);
  }
  if (STATIC) {
    document.body.classList.add('is-ready');
  } else if (root.classList.contains('intro-on')) {
    var intro = $('.intro');
    try { sessionStorage.setItem('barr-intro', '1'); } catch (e) {}
    var minDone = false, fontsDone = false;
    var lift = function () {
      if (!(minDone && fontsDone)) return;
      intro.classList.add('is-done');
      setTimeout(ready, 380);
      setTimeout(function () { root.classList.remove('intro-on'); intro.parentNode && intro.parentNode.removeChild(intro); }, 1300);
    };
    setTimeout(function () { minDone = true; lift(); }, 1500);
    afterFonts(function () { fontsDone = true; lift(); }, 2600);
  } else {
    afterFonts(function () { requestAnimationFrame(function () { requestAnimationFrame(ready); }); }, 1200);
  }
})();
