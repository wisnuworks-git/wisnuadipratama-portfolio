/* Folder <-> case study. The case study opens in a full-screen frame on top of the
   portfolio (no page load), so one continuous motion can connect the two. */
(() => {
  const isDetail = /project-detail/.test(location.pathname);

  /* ---------- inside project-detail.html ---------- */
  if (isDetail) {
    if (window.parent === window) return;            // opened directly: normal page
    const close = () => parent.postMessage('ct-close', location.origin);
    document.addEventListener('click', e => {
      const a = e.target.closest('a');
      if (!a) return;
      const href = a.getAttribute('href') || '';
      if (href.startsWith('index.html')) { e.preventDefault(); close(); }
      else if (href.startsWith('#')) {               // keep anchors out of browser history
        e.preventDefault();
        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
      }
    });
    addEventListener('keydown', e => {
      if (e.key === 'Escape' && !document.getElementById('zoom')?.open) close();
    });
    return;
  }

  /* ---------- index.html ---------- */
  const MOVE = 'cubic-bezier(.7,0,.2,1)';            // slow start, fast middle, soft landing
  const SOFT = 'cubic-bezier(.22,1,.36,1)';
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const run = (el, frames, duration, delay = 0, easing = SOFT) =>
    el.animate(frames, { duration, delay, easing, fill: 'both' });
  const add = (tag, className) => {
    const el = document.createElement(tag);
    el.className = className;
    return document.body.appendChild(el);
  };

  const cache = new Map(); // loaded frames are kept and reused
  let view = null;      // open case study
  let busy = false;

  function load(href) {
    const hit = cache.get(href);
    if (hit) { cache.delete(href); cache.set(href, hit); return hit; }
    // keep the 3 most recently used
    for (const [key, old] of cache) {
      if (cache.size < 3) break;
      if (old.frame !== view?.frame) { old.frame.remove(); cache.delete(key); }
    }
    const frame = document.createElement('iframe');
    frame.className = 'ct-frame';
    frame.title = 'Case study';
    frame.src = href;
    document.body.appendChild(frame);
    const ready = new Promise((resolve, reject) => {
      let settled = false;
      let observer = null;
      const done = (fn, value) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        observer?.disconnect();
        fn(value);
      };
      const timer = setTimeout(() => done(reject, new Error('case study did not load')), 3000);
      const check = () => {
        const doc = frame.contentDocument;
        const img = doc?.querySelector('.ed-cover img');
        if (!img || !doc.styleSheets.length) return false;
        Promise.race([Promise.all([img.decode().catch(() => {}), doc.fonts.ready]), wait(600)])
          .then(() => done(resolve, doc));
        return true;
      };
      frame.addEventListener('load', () => {
        if (check()) return;
        const doc = frame.contentDocument;
        if (!doc) return done(reject, new Error('case study did not load'));
        observer = new MutationObserver(() => { check(); });
        observer.observe(doc.documentElement, { childList: true, subtree: true });
      }, { once: true });
      frame.addEventListener('error', () => done(reject, new Error('case study failed to load')), { once: true });
    });
    const item = { href, frame, ready };
    ready.catch(() => { frame.remove(); cache.delete(href); });
    cache.set(href, item);
    return item;
  }

  // Centre, unrotated size and on-screen scale of a (possibly rotated) element
  function box(el, angle) {
    const r = el.getBoundingClientRect();
    const a = Math.abs(angle * Math.PI / 180);
    const k = r.width / (el.offsetWidth * Math.cos(a) + el.offsetHeight * Math.sin(a));
    return { x: r.left + r.width / 2, y: r.top + r.height / 2, w: el.offsetWidth, h: el.offsetHeight, k };
  }
  const angleOf = el => {
    let angle = 0;
    for (; el && el !== document.body; el = el.parentElement) {
      const m = new DOMMatrix(getComputedStyle(el).transform);
      angle += Math.atan2(m.b, m.a) * 180 / Math.PI;
    }
    return angle;
  };
  const clipTo = el => {
    const r = el.getBoundingClientRect();
    return `inset(${r.top}px ${innerWidth - r.right}px ${innerHeight - r.bottom}px ${r.left}px round 16px)`;
  };
  const FULL = 'inset(0px 0px 0px 0px round 0px)';

  // The cover card that travels between the folder and the case study
  function makeFlyer(folder, cover) {
    const preview = folder.querySelector('.suede-folder__preview');
    const to = box(cover, 3);
    if (to.y - to.h / 2 > innerHeight * .8 || to.y + to.h / 2 < innerHeight * .2) return null;
    const angle = angleOf(preview);
    const from = box(preview, angle);
    const el = add('div', 'ct-flyer');
    Object.assign(el.style, { left: `${to.x - to.w / 2}px`, top: `${to.y - to.h / 2}px`, width: `${to.w}px`, height: `${to.h}px` });
    el.appendChild(new Image()).src = cover.querySelector('img').src;
    const start = `translate(${from.x - to.x}px,${from.y - to.y}px) scale(${from.w * from.k / to.w}) rotate(${angle}deg)`;
    return { el, preview, start, end: 'rotate(3deg)' };
  }

  async function open(href) {
    const folder = document.querySelector('.binder-item[data-slot="active"]');
    busy = true;
    const item = load(href);
    let doc;
    try { doc = await item.ready; } catch { location.href = href; return; }
    const { frame } = item;
    frame.style.visibility = 'visible';
    document.documentElement.classList.add('ct-lock');
    const y = scrollY;                               // return to exactly this spot
    history.scrollRestoration = 'manual';
    history.pushState({ ct: true }, '');

    const color = folder.style.getPropertyValue('--folder-color') || '#303E52';
    const base = doc.defaultView.getComputedStyle(doc.querySelector('.case-hero')).backgroundColor;
    const sheet = add('div', 'ct-sheet');
    sheet.style.backgroundColor = base;
    const tone = sheet.appendChild(document.createElement('i'));
    tone.style.backgroundColor = color;
    view = { frame, sheet, tone, folder, doc, y, focus: document.activeElement };

    if (reduced()) {
      await run(frame, { opacity: [0, 1] }, 150).finished;
    } else {
      const cover = doc.querySelector('.ed-cover');
      const flyer = makeFlyer(folder, cover);
      const lift = { opacity: [0, 1], translate: ['0 24px', '0 0'] };
      const parts = [];
      const step = (sel, delay) => doc.querySelectorAll(sel).forEach(el => parts.push(run(el, lift, 420, delay)));

      run(sheet, { clipPath: [clipTo(folder), FULL] }, 680, 0, MOVE);
      run(tone, { opacity: [1, 0] }, 480, 120, 'ease-in-out');
      if (flyer) {
        cover.style.visibility = 'hidden';
        flyer.preview.style.visibility = 'hidden';
        view.preview = flyer.preview;
        run(flyer.el, { transform: [flyer.start, flyer.end] }, 760, 0, MOVE);
      }
      run(frame, { opacity: [0, 1] }, 260, 340, 'ease-out');
      step('.ed-paper', 340);
      step('.ed-bar', 420);
      step('.ed-grid > div > *', 450);
      step('.ed-ledger', 510);
      step('.case-back', 510);
      if (!flyer) step('.ed-cover', 450);

      await wait(770);
      if (flyer) {
        cover.style.visibility = '';
        await run(flyer.el, { opacity: [1, 0] }, 140, 0, 'linear').finished;
        flyer.el.remove();
      }
      await Promise.all(parts.map(a => a.finished));
      parts.forEach(a => a.cancel());
    }
    frame.classList.add('is-open');
    frame.contentWindow.focus();
    busy = false;
  }

  async function close() {
    if (!view || busy) return;
    busy = true;
    const { frame, sheet, tone, folder, doc, preview, focus, y } = view;
    frame.classList.remove('is-open');
    frame.style.visibility = 'visible';
    scrollTo({ top: y, behavior: 'instant' });

    if (reduced()) {
      sheet.remove();
      await run(frame, { opacity: [1, 0] }, 150).finished;
    } else {
      const cover = doc.querySelector('.ed-cover');
      const flyer = makeFlyer(folder, cover);
      if (flyer) {
        cover.style.visibility = 'hidden';
        flyer.preview.style.visibility = 'hidden';
        run(flyer.el, { transform: [flyer.end, flyer.start] }, 620, 0, MOVE);
      }
      run(frame, { opacity: [1, 0] }, 220, 0, 'ease-in');
      run(tone, { opacity: [0, 1] }, 420, 140, 'ease-in-out');
      await run(sheet, { clipPath: [FULL, clipTo(folder)] }, 560, 60, MOVE).finished;
      if (preview) preview.style.visibility = '';
      if (flyer) flyer.preview.style.visibility = '';
      await Promise.all([sheet, flyer?.el].filter(Boolean)
        .map(el => run(el, { opacity: [1, 0] }, 160, 0, 'linear').finished));
      flyer?.el.remove();
      sheet.remove();
    }
    if (preview) preview.style.visibility = '';
    // keep the page for next time, reset to its starting state
    frame.getAnimations().forEach(a => a.cancel());
    frame.style.visibility = '';
    doc.querySelector('.ed-cover').style.visibility = '';
    frame.contentWindow.scrollTo({ top: 0, behavior: 'instant' });
    view = null;
    busy = false;
    document.documentElement.classList.remove('ct-lock');
    focus?.focus({ preventScroll: true });
  }

  // Close button and Esc go through history, so the browser Back button animates too
  const back = () => { if (view && !busy) history.back(); };
  addEventListener('popstate', () => {
    if (!view) return;
    if (busy) wait(900).then(close); else close();
  });
  addEventListener('message', e => {
    if (e.origin === location.origin && e.data === 'ct-close') back();
  });
  addEventListener('keydown', e => { if (e.key === 'Escape') back(); });

  addEventListener('DOMContentLoaded', () => {
    const trigger = '#p-link, .binder-item[data-slot="active"]';
    const link = () => document.getElementById('p-link').href;
    // Start loading on hover / touch, so the click responds at once
    const warm = e => { if (!view && !busy && e.target.closest?.(trigger)) load(link()); };
    ['pointerover', 'pointerdown', 'focusin'].forEach(type => document.addEventListener(type, warm));
    // Bubble phase: a click cancelled by the carousel (after a swipe) is ignored
    document.addEventListener('click', e => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (!e.target.closest(trigger)) return;
      e.preventDefault();
      if (!busy && !view) open(link()).catch(() => { location.href = link(); });
    });
  });
})();