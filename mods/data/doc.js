(function () {
  'use strict';

  var SVG = {
    minus: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/></svg>',
    plus: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    reset: '<svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="2 4 2 10 8 10"/><path d="M4.6 15a8.4 8.4 0 1 0 1.9-8.7L2 10"/></svg>',
    close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>'
  };

  var content = document.getElementById('content');
  var isMobile = function () {
    return window.matchMedia('(max-width:640px)').matches;
  };

  var menu = document.getElementById('menu');
  if (menu) {
    var toggle = menu.querySelector('.menu-toggle');
    var panel = menu.querySelector('.menu-panel');
    var collapse = menu.querySelector('.menu-collapse');

    var setOpen = function (open) {
      menu.dataset.open = open ? 'true' : 'false';
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
      panel.setAttribute('aria-hidden', open ? 'false' : 'true');
      document.body.classList.toggle('menu-locked', open && isMobile());
    };

    setOpen(false);

    toggle.addEventListener('click', function () {
      setOpen(menu.dataset.open !== 'true');
    });

    if (collapse) {
      collapse.addEventListener('click', function () {
        setOpen(false);
        toggle.focus();
      });
    }

    panel.addEventListener('click', function (e) {
      if (e.target.closest('.toc-item')) setOpen(false);
    });

    document.addEventListener('click', function (e) {
      if (menu.dataset.open !== 'true') return;
      if (e.target.closest('#menu')) return;
      setOpen(false);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      if (menu.dataset.open === 'true') {
        setOpen(false);
        toggle.focus();
        return;
      }
      if (modal && modal.classList.contains('active')) close();
    });

    window.addEventListener('resize', function () {
      if (menu.dataset.open === 'true' && !isMobile()) {
        document.body.classList.remove('menu-locked');
      }
    });
  }

  var MIN = 1;
  var MAX = 6;
  var STEP = 1.35;
  var WHEEL = 1.12;

  var modal, viewport, modalImg, zoomIn, zoomOut, level, scale, tx, ty, dragging, moved;
  var startX, startY, startTx, startTy, lastFocus;

  function clamp(v, a, b) {
    return Math.min(b, Math.max(a, v));
  }

  function buildModal() {
    modal = document.createElement('div');
    modal.className = 'img-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', 'Просмотр изображения');
    modal.setAttribute('tabindex', '-1');

    var toolbar = document.createElement('div');
    toolbar.className = 'img-modal-toolbar';

    var makeBtn = function (act, icon, label, extra) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'img-modal-btn' + (extra ? ' ' + extra : '');
      b.innerHTML = icon;
      b.setAttribute('aria-label', label);
      b.title = label;
      b.dataset.act = act;
      return b;
    };

    zoomOut = makeBtn('zoom-out', SVG.minus, 'Уменьшить');
    level = document.createElement('span');
    level.className = 'zoom-level';
    level.textContent = '100%';
    zoomIn = makeBtn('zoom-in', SVG.plus, 'Увеличить');

    toolbar.appendChild(zoomOut);
    toolbar.appendChild(level);
    toolbar.appendChild(zoomIn);

    var sep1 = document.createElement('span');
    sep1.className = 'img-modal-sep';
    toolbar.appendChild(sep1);
    toolbar.appendChild(makeBtn('zoom-reset', SVG.reset, 'Сбросить масштаб'));

    var sep2 = document.createElement('span');
    sep2.className = 'img-modal-sep';
    toolbar.appendChild(sep2);
    toolbar.appendChild(makeBtn('zoom-close', SVG.close, 'Закрыть', 'img-modal-close'));

    viewport = document.createElement('div');
    viewport.className = 'img-modal-viewport';

    modalImg = document.createElement('img');
    modalImg.alt = '';
    modalImg.draggable = false;

    viewport.appendChild(modalImg);
    modal.appendChild(toolbar);
    modal.appendChild(viewport);
    document.body.appendChild(modal);

    modal.addEventListener('click', function (e) {
      var btn = e.target.closest('.img-modal-btn');
      if (btn) {
        var act = btn.dataset.act;
        if (act === 'zoom-in') zoomCenter(STEP);
        if (act === 'zoom-out') zoomCenter(1 / STEP);
        if (act === 'zoom-reset') reset();
        if (act === 'zoom-close') close();
        return;
      }
      if (e.target === modal || e.target === viewport) close();
    });

    modal.addEventListener('wheel', function (e) {
      e.preventDefault();
      zoomAt(e.deltaY < 0 ? WHEEL : 1 / WHEEL, e.clientX, e.clientY);
    }, { passive: false });

    modalImg.addEventListener('pointerdown', onDown);
    modalImg.addEventListener('pointermove', onMove);
    modalImg.addEventListener('pointerup', onUp);
    modalImg.addEventListener('pointercancel', onUp);
    modalImg.addEventListener('click', function (e) {
      if (moved) e.stopPropagation();
    });

    document.addEventListener('keydown', function (e) {
      if (!modal.classList.contains('active')) return;
      if (e.key === '+' || e.key === '=') { e.preventDefault(); zoomCenter(STEP); }
      if (e.key === '-' || e.key === '_') { e.preventDefault(); zoomCenter(1 / STEP); }
      if (e.key === '0') { e.preventDefault(); reset(); }
    });

    reset();
  }

  function apply() {
    modalImg.style.transform = 'translate(' + tx + 'px, ' + ty + 'px) scale(' + scale + ')';
    modalImg.style.cursor = scale > MIN ? (dragging ? 'grabbing' : 'grab') : 'default';
    modalImg.style.touchAction = scale > MIN ? 'none' : '';
    if (level) level.textContent = Math.round(scale * 100) + '%';
    if (zoomIn) zoomIn.disabled = scale >= MAX - 0.001;
    if (zoomOut) zoomOut.disabled = scale <= MIN + 0.001;
  }

  function reset() {
    scale = MIN; tx = 0; ty = 0; dragging = false; moved = false;
    apply();
  }

  function zoomAt(factor, clientX, clientY) {
    var oldScale = scale;
    var next = clamp(oldScale * factor, MIN, MAX);
    if (next === oldScale) return;

    var ratio = next / oldScale;
    var r = modalImg.getBoundingClientRect();
    var cx = r.left + r.width / 2;
    var cy = r.top + r.height / 2;
    var qx = clientX - cx;
    var qy = clientY - cy;

    tx = qx - ratio * (qx - tx);
    ty = qy - ratio * (qy - ty);
    scale = next;

    if (scale <= MIN) { scale = MIN; tx = 0; ty = 0; }
    apply();
  }

  function zoomCenter(factor) {
    var r = viewport.getBoundingClientRect();
    zoomAt(factor, r.left + r.width / 2, r.top + r.height / 2);
  }

  function onDown(e) {
    if (scale <= MIN) return;
    e.preventDefault();
    dragging = true;
    moved = false;
    startX = e.clientX; startY = e.clientY;
    startTx = tx; startTy = ty;
    try { modalImg.setPointerCapture(e.pointerId); } catch (_) {}
    apply();
  }

  function onMove(e) {
    if (!dragging) return;
    tx = startTx + (e.clientX - startX);
    ty = startTy + (e.clientY - startY);
    if (Math.abs(e.clientX - startX) > 2 || Math.abs(e.clientY - startY) > 2) moved = true;
    apply();
  }

  function onUp(e) {
    if (!dragging) return;
    dragging = false;
    try { modalImg.releasePointerCapture(e.pointerId); } catch (_) {}
    apply();
  }

  function open(src, alt) {
    if (!modal) buildModal();
    lastFocus = document.activeElement;
    modalImg.src = src;
    modalImg.alt = alt || '';
    reset();
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    modal.focus();
  }

  function close() {
    modal.classList.remove('active');
    modalImg.src = '';
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy') ? resolve() : reject(new Error('copy failed')); }
      catch (err) { reject(err); }
      finally { ta.remove(); }
    });
  }

  if (!content) return;

  content.addEventListener('click', function (e) {
    var btn = e.target.closest('.copy-btn');
    if (!btn) return;
    var block = btn.closest('.code-block');
    var code = block && block.querySelector('pre code');
    if (!code) return;

    clearTimeout(btn._timer);
    copyText(code.textContent).then(function () {
      btn.innerHTML = SVG.check;
      btn.classList.add('copied');
      btn.title = 'Скопировано';
    }).catch(function () {
      btn.title = 'Не удалось скопировать';
    }).then(function () {
      btn._timer = setTimeout(function () {
        btn.innerHTML = SVG.copy;
        btn.classList.remove('copied');
        btn.title = 'Копировать';
      }, 1500);
    });
  });

  content.addEventListener('click', function (e) {
    var img = e.target.closest('img.doc-img');
    if (!img) return;
    e.preventDefault();
    open(img.currentSrc || img.src, img.alt);
  });

  content.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    var img = e.target.closest('img.doc-img');
    if (!img) return;
    e.preventDefault();
    open(img.currentSrc || img.src, img.alt);
  });

  Array.prototype.forEach.call(content.querySelectorAll('img.doc-img'), function (img) {
    img.setAttribute('tabindex', '0');
    img.setAttribute('role', 'button');
    img.setAttribute('aria-label', 'Увеличить изображение: ' + (img.alt || ''));
  });
})();
