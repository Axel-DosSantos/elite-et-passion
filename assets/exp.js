/* Pages d'expertise : baie reliée à la nomenclature, planning et courbe qui se dessinent, radar de protection. */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // révélation au défilement (le contenu reste lisible sans JS : seules les animations attendent)
  const reveal = (el, cb) => {
    if (!el) return;
    if (reduce || !('IntersectionObserver' in window)) { el.classList.add('in'); cb && cb(); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('in'); cb && cb(); io.disconnect(); } }, { threshold: .3 });
    io.observe(el);
  };

  // --- infrastructures : survoler une ligne de la nomenclature éclaire l'équipement dans la baie, et inversement
  const cab = document.querySelector('.cab');
  if (cab) {
    const rows = [...document.querySelectorAll('.nomen tr[data-r]')];
    const set = (r) => {
      rows.forEach(t => t.classList.toggle('on', t.dataset.r === r));
      cab.querySelectorAll('.eq[data-r]').forEach(e => e.classList.toggle('on', e.dataset.r === r));
      cab.classList.toggle('on', r === '1');
    };
    rows.forEach(t => {
      t.addEventListener('mouseenter', () => set(t.dataset.r)); t.addEventListener('focus', () => set(t.dataset.r));
      t.addEventListener('mouseleave', () => set(null)); t.addEventListener('blur', () => set(null));
    });
    cab.querySelectorAll('.eq[data-r]').forEach(e => { e.addEventListener('mouseenter', () => set(e.dataset.r)); e.addEventListener('mouseleave', () => set(null)); });
  }

  // --- cloud : le train avance avec le défilement, les arrêts dépassés se colorent (rien à cliquer)
  const metro = document.querySelector('.metro');
  if (metro) {
    const rail = metro.querySelector('.m-rail'), stops = [...metro.querySelectorAll('.m-line li')].map(li => ({ li, dot: li.querySelector('.m-dot') }));
    let queued = false;
    const ride = () => {
      queued = false;
      const r = rail.getBoundingClientRect(), vert = r.height > r.width, vh = innerHeight;
      let p = vert ? (vh * .6 - r.top) / r.height : (vh * .85 - r.top) / (vh * .5);
      p = reduce ? 1 : Math.max(0, Math.min(1, p));
      rail.style.setProperty('--p', p.toFixed(4));
      stops.forEach(({ li, dot }) => { const d = dot.getBoundingClientRect();
        const at = vert ? (d.top + d.height / 2 - r.top) / r.height : (d.left + d.width / 2 - r.left) / r.width;
        li.classList.toggle('past', p >= at); });
    };
    const ask = () => { if (!queued) { queued = true; requestAnimationFrame(ride); } };
    addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); ride();
  }

  // --- cloud : on « joue » le planning, un curseur avance mois par mois et remplit les barres
  const g = document.querySelector('.gchart');
  if (g) {
    const fit = () => { const rows = g.querySelectorAll('.g-row:not(.g-months):not(.g-mrow)'); if (!rows.length) return;
      const top = rows[0].getBoundingClientRect().top, bot = rows[rows.length - 1].getBoundingClientRect().bottom; g.style.setProperty('--rows-h', (bot - top) + 'px'); };
    fit(); addEventListener('resize', fit);
    const bars = [...g.querySelectorAll('.g-bar')].map(el => ({ el, a: +el.style.getPropertyValue('--a'), b: +el.style.getPropertyValue('--b') }));
    const ms = [...g.querySelectorAll('.g-ms')].map(el => ({ el, a: +el.style.getPropertyValue('--a') }));
    const months = [...g.querySelectorAll('.g-months span')], now = g.querySelector('.g-now'), lab = now.querySelector('span');
    const frame = (t) => {
      g.style.setProperty('--t', t.toFixed(3));
      bars.forEach(({ el, a, b }) => el.style.setProperty('--f', Math.max(0, Math.min(1, (t - a) / (b - a))).toFixed(3)));
      ms.forEach(({ el, a }) => el.classList.toggle('hit', t >= a - .001));
      const m = Math.min(5, Math.floor(t)); months.forEach((s, k) => s.classList.toggle('on', k === m && t < 6));
      lab.textContent = 'Mois ' + (m + 1);
    };
    let raf = 0;
    const play = () => {
      cancelAnimationFrame(raf); g.classList.add('play'); const t0 = performance.now(), D = 5200;
      const step = (ts) => { const p = Math.min(1, (ts - t0) / D), e = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
        frame(e * 6); if (p < 1) raf = requestAnimationFrame(step); else setTimeout(() => g.classList.remove('play'), 700); };
      raf = requestAnimationFrame(step);
    };
    if (reduce) frame(6); else { frame(0); reveal(g, play); }
    const rb = document.querySelector('.g-replay'); if (rb) { if (reduce) rb.hidden = true; rb.addEventListener('click', play); }
  }
  reveal(document.querySelector('.cost-fig'));

  // --- cybersécurité : le radar passe du niveau mesuré à l'audit au niveau six mois après
  const rd = document.querySelector('.radar'), data = document.getElementById('rd-data');
  if (rd && data) {
    const { v, c, r } = JSON.parse(data.textContent), n = v[0].length, cur = rd.querySelector('.rd-cur');
    const pts = (vals) => vals.map((x, k) => [c + r * x / 4 * Math.sin(2 * Math.PI * k / n), c - r * x / 4 * Math.cos(2 * Math.PI * k / n)].map(q => q.toFixed(1)).join(',')).join(' ');
    let now = v[0].slice(), raf = 0;
    const btns = [...document.querySelectorAll('.rd-tog button')];
    const go = (k) => {
      btns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.k === String(k))));
      rd.classList.toggle('after', k === 1);
      const from = now.slice(), to = v[k], t0 = performance.now(), D = reduce ? 1 : 900;
      cancelAnimationFrame(raf);
      const step = (t) => { const p = Math.min(1, (t - t0) / D), e = 1 - Math.pow(1 - p, 3);
        now = from.map((a, i) => a + (to[i] - a) * e); cur.setAttribute('points', pts(now)); if (p < 1) raf = requestAnimationFrame(step); };
      raf = requestAnimationFrame(step);
    };
    btns.forEach(b => b.addEventListener('click', () => go(+b.dataset.k)));
    // à l'arrivée à l'écran, on montre le progrès tout seul
    reveal(rd.closest('.radar-grid'), () => setTimeout(() => go(1), 500));
  }
})();
