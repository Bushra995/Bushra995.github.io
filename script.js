(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.documentElement;
  let color = '139,124,255';
  function readColor() { color = getComputedStyle(root).getPropertyValue('--particle').trim(); }

  /* ---------- Theme ---------- */
  const saved = localStorage.getItem('theme');
  if (saved) root.dataset.theme = saved;
  $('#theme').addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('theme', root.dataset.theme);
    readColor();
  });

  /* ---------- Mobile menu ---------- */
  const burger = $('#burger'), menu = $('#menu');
  burger.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
  });
  $$('#menu a').forEach(a => a.addEventListener('click', () => {
    menu.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  }));

  /* ---------- Typed role ---------- */
  const words = ['Software Engineer', 'Prompt Engineer · building with Claude', 'AI / ML enthusiast', 'Java, Spring Boot & Python'];
  const typed = $('#typed');
  let w = 0, c = 0, del = false;
  function type() {
    const word = words[w];
    typed.textContent = word.slice(0, c);
    if (!del && c === word.length) { del = true; return setTimeout(type, 1600); }
    if (del && c === 0) { del = false; w = (w + 1) % words.length; }
    c += del ? -1 : 1;
    setTimeout(type, del ? 30 : 65);
  }
  if (reduced) typed.textContent = words[0]; else type();

  /* ---------- Reveal on scroll + counters ---------- */
  function countUp(el) {
    const target = parseFloat(el.dataset.count), dec = +el.dataset.dec || 0, suf = el.dataset.suffix || '';
    if (reduced) { el.textContent = target.toFixed(dec) + suf; return; }
    const t0 = performance.now(), dur = 1600;
    (function tick(t) {
      const p = Math.min((t - t0) / dur, 1), e = 1 - Math.pow(1 - p, 3);
      el.textContent = (target * e).toFixed(dec) + suf;
      if (p < 1) requestAnimationFrame(tick);
    })(t0);
  }
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      en.target.classList.add('in');
      $$('[data-count]', en.target).forEach(countUp);
      io.unobserve(en.target);
    });
  }, { threshold: 0.15 });
  $$('.reveal').forEach((el, i) => {
    el.style.transitionDelay = (i % 4) * 80 + 'ms';
    io.observe(el);
  });

  /* ---------- Scroll progress, to-top, active link, timeline fill ---------- */
  const progress = $('#progress'), toTop = $('#toTop'), tlFill = $('#tlFill'), tl = $('#timeline');
  const links = $$('#menu a'), secs = links.map(a => $(a.getAttribute('href')));
  function onScroll() {
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.width = (scrollY / max * 100) + '%';
    toTop.classList.toggle('show', scrollY > 600);
    const mid = scrollY + innerHeight * 0.35;
    secs.forEach((s, i) => links[i].classList.toggle('active', s.offsetTop <= mid && s.offsetTop + s.offsetHeight > mid));
    const r = tl.getBoundingClientRect();
    const p = Math.min(Math.max((innerHeight * 0.6 - r.top) / r.height, 0), 1);
    tlFill.style.height = p * 100 + '%';
  }
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  toTop.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

  /* ---------- Experience accordion ---------- */
  $$('.job-head').forEach(btn => btn.addEventListener('click', () => {
    const job = btn.parentElement;
    const open = job.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  }));

  /* ---------- Skill filter ---------- */
  const tabs = $$('.tab'), skills = $$('.skill');
  tabs.forEach(t => t.addEventListener('click', () => {
    tabs.forEach(x => x.classList.toggle('active', x === t));
    const f = t.dataset.filter;
    skills.forEach(s => s.classList.toggle('dim', f !== 'all' && s.dataset.cat !== f));
  }));

  /* ---------- Copy email ---------- */
  const toast = $('#toast');
  $('#copyMail').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText('bushrarehman9950@gmail.com'); toast.textContent = 'Email copied!'; }
    catch { toast.textContent = 'Press Ctrl+C: bushrarehman9950@gmail.com'; }
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2200);
  });

  $('#year').textContent = new Date().getFullYear();

  if (reduced) return;

  /* ---------- Cursor glow ---------- */
  const glow = $('#glow');
  addEventListener('pointermove', e => { glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`; });

  /* ---------- Photo tilt ---------- */
  const tilt = $('#tilt');
  const hv = $('.hero-visual');
  hv.addEventListener('pointermove', e => {
    const r = hv.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    tilt.style.transform = `perspective(900px) rotateY(${x * 16}deg) rotateX(${-y * 16}deg)`;
  });
  hv.addEventListener('pointerleave', () => { tilt.style.transform = ''; });

  /* ---------- Card tilt ---------- */
  $$('.tilt').forEach(card => {
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      card.style.transform = `perspective(700px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-4px)`;
    });
    card.addEventListener('pointerleave', () => { card.style.transform = ''; });
  });

  /* ---------- Magnetic buttons ---------- */
  $$('.magnetic').forEach(b => {
    b.addEventListener('pointermove', e => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .22}px, ${(e.clientY - r.top - r.height / 2) * .3}px)`;
    });
    b.addEventListener('pointerleave', () => { b.style.transform = ''; });
  });

  /* ---------- Particle network ---------- */
  const cv = $('#bg'), ctx = cv.getContext('2d');
  let W, H, pts = [];
  const mouse = { x: -999, y: -999 };
  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.min(90, Math.floor(W * H / 16000));
    pts = Array.from({ length: n }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - .5) * .4, vy: (Math.random() - .5) * .4, r: Math.random() * 1.6 + .6
    }));
  }
  addEventListener('resize', resize);
  addEventListener('pointermove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });
  readColor(); resize();
  let running = true;
  document.addEventListener('visibilitychange', () => { running = !document.hidden; if (running) frame(); });
  function frame() {
    if (!running) return;
    ctx.clearRect(0, 0, W, H);
    for (const p of pts) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283);
      ctx.fillStyle = `rgba(${color},.7)`; ctx.fill();
    }
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y);
        if (d < 130) {
          ctx.strokeStyle = `rgba(${color},${(1 - d / 130) * .25})`;
          ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y); ctx.stroke();
        }
      }
      const dm = Math.hypot(pts[i].x - mouse.x, pts[i].y - mouse.y);
      if (dm < 160) {
        ctx.strokeStyle = `rgba(${color},${(1 - dm / 160) * .5})`;
        ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
      }
    }
    requestAnimationFrame(frame);
  }
  frame();
})();
