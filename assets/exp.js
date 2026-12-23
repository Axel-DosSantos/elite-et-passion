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

  // section épinglée : elle reste à l'écran pendant que le défilement fait avancer l'animation de 0 à 1.
  // Si le contenu ne tient pas dans la hauteur (petit écran), pas d'épinglage : on utilise « free » à la place.
  const pin = (sec, len, small, draw, free, compact) => {
    const box = sec.querySelector('.pin-in'), bar = document.querySelector('.top');
    let on = false, cur = 0, raf = 0, w = 0, h = 0;
    const lay = () => {
      w = innerWidth; h = innerHeight;
      sec.style.setProperty('--hh', (bar ? bar.offsetHeight : 0) + 'px'); sec.style.setProperty('--len', len);
      // on mesure tous les textes visibles, pas seulement les blocs : rien ne doit dépasser
      const fits = () => { const r = box.getBoundingClientRect(); let top = 1e9, bot = -1e9;
        box.querySelectorAll('*').forEach(e => { const q = e.getBoundingClientRect(); if (q.height) { top = Math.min(top, q.top); bot = Math.max(bot, q.bottom); } });
        return bot - top <= box.clientHeight - 20 && top >= r.top && bot <= r.bottom; };
      sec.classList.remove('compact');
      on = !reduce && (small || w > 900); sec.classList.toggle('pinned', on);
      if (on && !fits()) { on = false; sec.classList.remove('pinned'); }
      // version compacte (si la section en a une) quand la version complète ne tient pas dans l'écran
      if (!on && !reduce && compact) { on = true; sec.classList.add('pinned', 'compact'); if (!fits()) { on = false; sec.classList.remove('pinned', 'compact'); } }
    };
    const goal = () => {
      if (reduce) return 1;
      if (!on) return free();
      const r = sec.getBoundingClientRect(), run = r.height - box.offsetHeight;
      return Math.max(0, Math.min(1, (box.getBoundingClientRect().top - r.top) / (run * .88)));   // fini un peu avant de relâcher
    };
    const tick = () => { const g = goal(); cur += (g - cur) * .16; if (Math.abs(g - cur) < .0008) cur = g; draw(cur); raf = cur === g ? 0 : requestAnimationFrame(tick); };
    const ask = () => { if (!raf) raf = requestAnimationFrame(tick); };
    lay(); cur = goal(); draw(cur);
    addEventListener('scroll', ask, { passive: true });
    addEventListener('resize', () => { if (innerWidth !== w || Math.abs(innerHeight - h) > (matchMedia('(pointer: coarse)').matches ? 120 : 0)) lay(); ask(); });
    if (document.fonts) document.fonts.ready.then(() => { lay(); ask(); });
    return ask;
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

  // --- cloud : le train avance avec le défilement, la page ne continue qu'une fois arrivé
  const metro = document.querySelector('.metro');
  if (metro) {
    const rail = metro.querySelector('.m-rail'), stops = [...metro.querySelectorAll('.m-line li')].map(li => ({ li, dot: li.querySelector('.m-dot') }));
    pin(metro.closest('.pin'), 150, false, (p) => {
      const r = rail.getBoundingClientRect(), vert = r.height > r.width;
      rail.style.setProperty('--p', p.toFixed(4));
      stops.forEach(({ li, dot }) => { const d = dot.getBoundingClientRect();
        li.classList.toggle('past', p >= (vert ? (d.top + d.height / 2 - r.top) / r.height : (d.left + d.width / 2 - r.left) / r.width)); });
      const at = Math.max(0, stops.filter(({ li }) => li.classList.contains('past')).length - 1);
      stops.forEach(({ li }, i) => li.classList.toggle('cur', i === at));
    }, () => { const r = rail.getBoundingClientRect(), vert = r.height > r.width;
      return Math.max(0, Math.min(1, vert ? (innerHeight * .6 - r.top) / r.height : (innerHeight * .85 - r.top) / (innerHeight * .5))); }, true);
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
  }
  reveal(document.querySelector('.cost-fig'));

  // --- cybersécurité : la même attaque dans deux entreprises, heure par heure
  const sim = document.querySelector('.sim');
  if (sim && !reduce) {
    sim.classList.add('live');
    const ramp = (p, a, b) => Math.max(0, Math.min(1, (p - a) / (b - a)));
    const clock = sim.querySelector('.sim-clock');
    const hours = [...sim.querySelectorAll('.sim-a .cap li')].map(li => [+li.dataset.at, li.querySelector('b').textContent]);
    const sides = ['a', 'b'].map(k => { const el = sim.querySelector('.sim-' + k);
      return { k, el, nodes: [...el.querySelectorAll('.nd')].map(n => ({ n, i: +n.dataset.n, t: +n.dataset.t, x: n.transform.baseVal[0].matrix })),
        links: [...el.querySelectorAll('.lk')], rooms: [...el.querySelectorAll('.rm')], iso: el.querySelector('.iso'),
        num: el.querySelector('.sim-n b'), txt: el.querySelector('.sim-n').lastChild, caps: [...el.querySelectorAll('.cap li')] }; });
    const draw = (p) => {
      let s = 0; hours.forEach(([t], i) => { if (p >= t) s = i; }); clock.textContent = hours[s][1];
      sides.forEach(S => {
        const when = S.nodes.map(({ i, t }) => S.k === 'a' ? [t, 9] : i < 2 ? [t, i ? .76 : .7] : [9, 9]);   // [touchée à, réparée à]
        const bad = when.map(([a, z]) => p >= a && p < z);
        S.nodes.forEach(({ n, i }) => n.classList.toggle('bad', bad[i]));
        S.links.forEach(l => { const [a, z] = when[+l.dataset.n]; l.style.setProperty('--l', p < z ? ramp(p, a - .07, a) : 0); });
        const hit = new Set(); S.nodes.forEach(({ i, x }) => { if (bad[i]) S.rooms.forEach((r, k) => { const X = +r.getAttribute('x'), Y = +r.getAttribute('y');
          if (x.e > X && x.e < X + +r.getAttribute('width') && x.f > Y && x.f < Y + +r.getAttribute('height')) hit.add(k); }); });
        S.rooms.forEach((r, k) => r.classList.toggle('hit', hit.has(k)));
        if (S.iso) S.iso.style.setProperty('--l', ramp(p, .15, .24) - ramp(p, .8, .88));
        const c = bad.filter(Boolean).length; S.num.textContent = c; S.txt.textContent = (c > 1 ? ' machines touchées' : ' machine touchée') + ' sur ' + bad.length;
        S.caps.forEach((li, i) => li.classList.toggle('on', i === s));
      });
    };
    // écran trop petit pour épingler : l'attaque se joue toute seule quand le plan arrive à l'écran
    let t0 = 0; const ask = pin(sim, 260, true, draw, () => t0 ? Math.min(1, (performance.now() - t0) / 14000) : 0);
    new IntersectionObserver(([e], io) => { if (!e.isIntersecting) return; io.disconnect(); t0 = performance.now();
      const id = setInterval(() => { ask(); if (performance.now() - t0 > 15000) clearInterval(id); }, 60); }, { threshold: .3 }).observe(sim.querySelector('.sim-duo'));
  }
  // le mail annoté et les tampons attendent d'être à l'écran
  ['.mail-grid', '.sheet'].forEach(q => { const el = document.querySelector(q); if (el && !reduce) { el.classList.add('wait'); reveal(el, () => el.classList.remove('wait')); } });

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
