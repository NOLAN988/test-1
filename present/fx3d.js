/* Wasla — 3D and motion layer for the built app.
   Adds: a gold 3D network behind the app and behind "Who are you?", 3D tilt on cards,
   entrance motion for cards, a spinning logo and floating tile icons. Everything is decorative:
   the app works the same if this layer fails or if the viewer prefers reduced motion. */
(function () {
  'use strict';
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const touch = matchMedia('(hover: none)').matches;

  const css = document.createElement('style');
  css.textContent = `
  #wfx-bg{position:fixed;inset:0;width:100vw;height:100vh;z-index:0;pointer-events:none;opacity:.55;transition:opacity .6s}
  html.wfx-light #wfx-bg{opacity:.3}
  #root{position:relative;z-index:1}
  .wfx-pick{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:0}
  [data-testid="role-picker"]>div{position:relative;z-index:1}
  [data-role]{transform-style:preserve-3d;will-change:transform;transition:transform .25s ease,box-shadow .35s ease,border-color .35s}
  [data-role]>span:first-child{display:inline-block;transform:translateZ(40px);animation:wfx-bob 4.5s ease-in-out infinite}
  [data-role]:nth-child(2)>span:first-child{animation-delay:-1.5s}[data-role]:nth-child(3)>span:first-child{animation-delay:-3s}
  [data-testid="role-picker"] h1{animation:wfx-rise .8s cubic-bezier(.2,.7,.2,1) both}
  [data-role]{animation:wfx-card .9s cubic-bezier(.2,.7,.2,1) both}
  [data-role]:nth-child(2){animation-delay:.12s}[data-role]:nth-child(3){animation-delay:.24s}
  .wfx-tilt{transform-style:preserve-3d;transition:transform .25s ease,box-shadow .35s ease}
  .wfx-tilt.wfx-on{box-shadow:0 26px 50px rgba(0,0,0,.45),0 0 0 1px rgba(245,179,1,.35)}
  [data-tile]>span:first-child{display:inline-block;animation:wfx-bob 4.2s ease-in-out infinite;filter:drop-shadow(0 10px 12px rgba(0,0,0,.45))}
  [data-tile]:nth-child(2)>span:first-child{animation-delay:-1s}[data-tile]:nth-child(3)>span:first-child{animation-delay:-2s}[data-tile]:nth-child(4)>span:first-child{animation-delay:-3s}
  .wfx-in{animation:wfx-enter .7s cubic-bezier(.2,.7,.2,1) both}
  .wfx-logo{animation:wfx-spin 1.4s cubic-bezier(.2,.7,.2,1) both,wfx-glow 3.5s ease-in-out 1.4s infinite;transform-style:preserve-3d}

  .wfx-hero{position:relative;overflow:hidden;border-radius:24px;margin:0 0 18px;min-height:210px;border:1px solid rgba(245,179,1,.28);background:radial-gradient(90% 140% at 85% 20%,rgba(245,179,1,.28),transparent 60%),linear-gradient(135deg,#17130b,#0a0908 70%);display:flex;align-items:center;box-shadow:0 30px 60px rgba(0,0,0,.35)}
  .wfx-hero canvas{position:absolute;inset:0;width:100%;height:100%}
  .wfx-hero .tx{position:relative;z-index:1;padding:26px 28px;max-width:560px}
  .wfx-hero .ey{display:inline-block;font:800 12px/1 system-ui,Tahoma,sans-serif;color:#FFD45C;background:rgba(245,179,1,.12);border:1px solid rgba(245,179,1,.45);padding:6px 12px;border-radius:999px}
  .wfx-hero h2{margin:12px 0 6px;font:900 clamp(24px,3.4vw,38px)/1.15 system-ui,Tahoma,sans-serif;color:#fff;animation:wfx-rise .9s cubic-bezier(.2,.7,.2,1) both}
  .wfx-hero p{margin:0;color:#d8cfbd;font:500 15px/1.6 system-ui,Tahoma,sans-serif}
  .wfx-hero .st{display:flex;gap:22px;margin-top:14px;flex-wrap:wrap}
  @media(max-width:700px){.wfx-hero canvas{opacity:.35}}
  .wfx-hero .st b{direction:ltr;display:block;font:900 24px/1 system-ui,Arial;color:#FFD45C}
  .wfx-hero .st span{font-size:12px;color:#b9ae99}
  html.wfx-light .wfx-hero h2{color:#fff}
  @keyframes wfx-bob{50%{transform:translateZ(40px) translateY(-8px) rotate(-4deg)}}
  @keyframes wfx-rise{from{transform:translateY(24px) rotateX(25deg);opacity:0}}
  @keyframes wfx-card{from{transform:perspective(900px) translateY(40px) rotateX(35deg);opacity:0}}
  @keyframes wfx-enter{from{transform:perspective(900px) translateY(22px) rotateX(10deg) scale(.98)}}
  @keyframes wfx-spin{from{transform:perspective(400px) rotateY(-540deg) scale(.6)}}
  @keyframes wfx-glow{50%{box-shadow:0 0 22px 4px rgba(245,179,1,.55)}}
  @media (prefers-reduced-motion: reduce){#wfx-bg,.wfx-pick{display:none}[data-role],[data-role]>span,[data-tile]>span,.wfx-in,.wfx-logo,[data-testid="role-picker"] h1{animation:none!important}}
  `;
  document.head.appendChild(css);
  if (still) return;

  /* ---------- 3D network (three.js) ---------- */
  const nets = [];
  const makeNet = (canvas, o) => {
    const T = window.THREE;
    if (!T || !canvas) return;
    let r;
    try { r = new T.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' }); } catch (e) { return; }
    r.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5));
    const sc = new T.Scene(), cam = new T.PerspectiveCamera(45, 1, 0.1, 100);
    cam.position.set(0, 0, o.z || 9);
    const g = new T.Group(); sc.add(g);
    const N = o.n || 120, R = o.r || 3.2, pts = [];
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2, rad = Math.sqrt(1 - y * y), th = i * 2.39996;
      pts.push(new T.Vector3(Math.cos(th) * rad * R, y * R, Math.sin(th) * rad * R));
    }
    g.add(new T.Points(new T.BufferGeometry().setFromPoints(pts), new T.PointsMaterial({ color: 0xffd45c, size: o.size || 0.08, transparent: true, opacity: 0.95 })));
    const seg = [];
    for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) if (pts[i].distanceTo(pts[j]) < (o.link || 1.0)) seg.push(pts[i], pts[j]);
    g.add(new T.LineSegments(new T.BufferGeometry().setFromPoints(seg), new T.LineBasicMaterial({ color: 0xf5b301, transparent: true, opacity: 0.26 })));
    const core = new T.Mesh(new T.IcosahedronGeometry(o.core || 0.9, 1), new T.MeshBasicMaterial({ color: 0xf5b301, wireframe: true, transparent: true, opacity: 0.33 }));
    g.add(core);
    const size = () => {
      const w = canvas.clientWidth || innerWidth, h = canvas.clientHeight || innerHeight;
      r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
      g.position.x = o.side ? (document.documentElement.dir === 'rtl' ? -1 : 1) * (w > 900 ? o.side : 0) : 0;
      g.position.y = o.y || 0;
    };
    size();
    nets.push({ r, sc, cam, g, core, canvas, size });
  };
  let mx = 0, my = 0, sy = 0;
  addEventListener('pointermove', (e) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; }, { passive: true });
  addEventListener('scroll', () => { sy = scrollY; }, { passive: true });
  addEventListener('resize', () => nets.forEach((n) => n.size()));
  const loop = (t) => {
    if (!document.hidden) {
      for (let k = nets.length - 1; k >= 0; k--) {
        const n = nets[k];
        if (!n.canvas.isConnected) { n.r.dispose(); if (n.r.forceContextLoss) n.r.forceContextLoss(); nets.splice(k, 1); continue; }
        n.g.rotation.y = t * 0.00011 + mx * 0.5 + sy * 0.0006;
        n.g.rotation.x = 0.25 + my * 0.25;
        n.core.rotation.y = -t * 0.0004; n.core.rotation.x = t * 0.0002;
        n.r.render(n.sc, n.cam);
      }
    }
    requestAnimationFrame(loop);
  };

  const startNets = () => {
    const bg = document.createElement('canvas');
    bg.id = 'wfx-bg'; bg.setAttribute('aria-hidden', 'true');
    document.body.insertBefore(bg, document.body.firstChild);
    makeNet(bg, { n: 130, r: 3.4, side: 3.2, y: 0.6, z: 10 });
    requestAnimationFrame(loop);
  };
  const addPickerNet = (picker) => {
    let c = picker.querySelector('.wfx-pick');
    if (!c) { c = document.createElement('canvas'); c.className = 'wfx-pick'; c.setAttribute('aria-hidden', 'true'); picker.insertBefore(c, picker.firstChild); }
    if (c.dataset.net || !window.THREE) return;
    c.dataset.net = '1';
    makeNet(c, { n: 160, r: 3.6, z: 9, size: 0.09 });
  };
  // The app paints an opaque page background on #root and its first child: move that colour to <body>
  // so the 3D canvas can sit between the body and the app. Re-read it on every scan so theme changes follow.
  const passBg = () => {
    const root = document.getElementById('root'); if (!root) return;
    let col = '';
    [root, root.firstElementChild].forEach((el) => {
      if (!el) return;
      el.style.backgroundColor = '';
      const c = getComputedStyle(el).backgroundColor;
      if (c && c !== 'rgba(0, 0, 0, 0)' && c !== 'transparent') col = c;
    });
    if (col) {
      document.body.style.backgroundColor = col;
      const m = col.match(/\d+/g); const light = m && (+m[0] + +m[1] + +m[2]) / 3 > 140;
      document.documentElement.classList.toggle('wfx-light', !!light);
      [root, root.firstElementChild].forEach((el) => { if (el) el.style.backgroundColor = 'transparent'; });
    }
  };


  const HERO = {
    ar: ['منصة عُمانية للمشاريع الصغيرة', 'نوصلك بمكانك، وشريكك، وعملائك', 'كل نقطة في الشبكة مشروع، وكل خط وصلة تعاون.', ['أنواع مستخدمين', 'ميزة شغالة', 'عربي وإنجليزي']],
    en: ['An Omani platform for small businesses', 'We connect you to your space, partners and customers', 'Every point in the network is a business, every line a collab.', ['user types', 'working features', 'Arabic and English']]
  };
  const addHero = () => {
    const tiles = document.querySelector('[data-testid="home-tiles"]');
    if (!tiles || !tiles.parentNode) return;
    const en = document.documentElement.lang === 'en';
    const t = HERO[en ? 'en' : 'ar'];
    let h = tiles.parentNode.querySelector(':scope > .wfx-hero');
    if (h && h.dataset.lang === (en ? 'en' : 'ar')) return;
    if (!h) {
      h = document.createElement('section'); h.className = 'wfx-hero'; h.setAttribute('data-testid', 'fx-hero');
      h.innerHTML = '<canvas aria-hidden="true"></canvas><div class="tx"></div>';
      tiles.parentNode.insertBefore(h, tiles);
    }
    h.dataset.lang = en ? 'en' : 'ar';
    h.querySelector('.tx').innerHTML = '<span class="ey"></span><h2></h2><p></p><div class="st"><div><b>3</b><span></span></div><div><b>20+</b><span></span></div><div><b>AR · EN</b><span></span></div></div>';
    h.querySelector('.ey').textContent = t[0]; h.querySelector('h2').textContent = t[1]; h.querySelector('p').textContent = t[2];
    h.querySelectorAll('.st span').forEach((sp, k) => { sp.textContent = t[3][k]; });
    const c = h.querySelector('canvas');
    if (!c.dataset.net && window.THREE) { c.dataset.net = '1'; makeNet(c, { n: 140, r: 3.3, side: 2.4, z: 8, size: 0.085 }); }
  };
  const addPortalNet = () => {
    const hero = document.querySelector('#wp:not([hidden]) .hero');
    if (!hero || hero.querySelector('canvas.wfx-pn')) return;
    hero.style.position = 'relative'; hero.style.overflow = 'hidden';
    const c = document.createElement('canvas'); c.className = 'wfx-pn'; c.setAttribute('aria-hidden', 'true');
    c.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;opacity:.55;z-index:0';
    hero.insertBefore(c, hero.firstChild);
    [...hero.children].forEach((ch) => { if (ch !== c) { ch.style.position = 'relative'; ch.style.zIndex = '1'; } });
    if (window.THREE) makeNet(c, { n: 110, r: 3.1, z: 9, size: 0.08 });
  };
  /* ---------- 3D tilt ---------- */
  const TILT = '[data-role],[data-tile],[data-package],[data-spot],[data-campus],[data-mentor],[data-gig],main .grid > [class*="rounded-3xl"]';
  const tilt = (el, e) => {
    const b = el.getBoundingClientRect();
    const x = (e.clientX - b.left) / b.width - 0.5, y = (e.clientY - b.top) / b.height - 0.5;
    el.style.transform = `perspective(900px) rotateX(${(-y * 9).toFixed(2)}deg) rotateY(${(x * 11).toFixed(2)}deg) translateZ(6px)`;
  };
  document.addEventListener('pointermove', (e) => {
    if (touch) return;
    const el = e.target.closest && e.target.closest(TILT);
    document.querySelectorAll('.wfx-on').forEach((o) => { if (o !== el) { o.classList.remove('wfx-on'); o.style.transform = ''; } });
    if (!el) return;
    el.classList.add('wfx-tilt', 'wfx-on'); tilt(el, e);
  }, { passive: true });
  document.addEventListener('pointerdown', (e) => {
    if (!touch) return;
    const el = e.target.closest && e.target.closest(TILT);
    if (!el) return;
    el.classList.add('wfx-tilt');
    el.style.transform = 'perspective(900px) rotateX(6deg) scale(.97)';
    setTimeout(() => { el.style.transform = ''; }, 220);
  }, { passive: true });

  /* ---------- entrance motion + logo ---------- */
  const seen = new WeakSet();
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('wfx-in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -40px 0px' });
  let queued = false;
  const scan = () => {
    queued = false;
    passBg(); addHero(); addPortalNet();
    const picker = document.querySelector('[data-testid="role-picker"]');
    if (picker) addPickerNet(picker);
    let k = 0;
    document.querySelectorAll('main [class*="rounded-3xl"], main [class*="rounded-2xl"][class*="border"]').forEach((el) => {
      if (seen.has(el) || k > 120) return;
      seen.add(el); k++;
      const b = el.getBoundingClientRect();
      if (b.top > innerHeight * 0.85) io.observe(el);
    });
    document.querySelectorAll('.xw-gold-bg').forEach((el) => {
      if (!seen.has(el) && el.textContent.trim() === 'W') { seen.add(el); el.classList.add('wfx-logo'); }
    });
  };
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(scan); } };

  const boot = () => {
    if (!document.body || !document.getElementById('root')) return setTimeout(boot, 60);
    new MutationObserver(queue).observe(document.getElementById('root'), { childList: true, subtree: true });
    new MutationObserver(queue).observe(document.body, { childList: true, attributes: true, subtree: false });
    document.addEventListener('click', () => setTimeout(queue, 60), true);
    ['input', 'change'].forEach((ev) => document.addEventListener(ev, () => setTimeout(queue, 120), true));
    new MutationObserver(queue).observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'data-theme', 'style'] });
    queue();
    const s = document.createElement('script');
    s.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
    s.onload = () => { startNets(); queue(); };
    document.head.appendChild(s);
  };
  boot();
  window.__waslaFx = { nets: () => nets.length };
})();
