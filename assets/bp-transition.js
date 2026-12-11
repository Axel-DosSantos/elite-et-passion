/* Transition « plan » entre l'accueil et les pages d'expertise.
   Départ : le plan de la section se détache, grandit jusqu'à couvrir l'écran, les cotes se tracent et le cartouche s'écrit.
   Arrivée : la page s'ouvre sur ce plan plein écran, qui se replie dans l'en-tête. */
(() => {
  const KEY = 'ep-bp';
  const BLUE = '#21518c';
  const PAGES = {
    'infrastructures.html': { pl: 'PL. 01', t: 'Infrastructures et production', img: 'assets/img/bp-infrastructures.webp', bg: '#5b310a', f: 'grayscale(1) sepia(1) saturate(3.2) hue-rotate(-12deg) brightness(.78) contrast(1.12)' },
    'cloud-azure.html': { pl: 'PL. 02', t: 'Cloud Microsoft Azure', img: 'assets/img/bp-cloud.webp', bg: '#21518c', f: 'saturate(.95) brightness(1.06)' },
    'cybersecurite.html': { pl: 'PL. 03', t: 'Cybersécurité', img: 'assets/img/bp-cybersecurite.webp', bg: '#7d2716', f: 'grayscale(1) sepia(1) saturate(4.2) hue-rotate(-38deg) brightness(.78) contrast(1.1)' },
  };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const store = {
    get() { try { return sessionStorage.getItem(KEY); } catch (e) { return null; } },
    set(v) { try { sessionStorage.setItem(KEY, v); return true; } catch (e) { return false; } },
    del() { try { sessionStorage.removeItem(KEY); } catch (e) {} },
  };
  const page = (href) => (href || '').split('/').pop().split('#')[0].split('?')[0];

  const css = `
  .bpx{position:fixed;inset:0;z-index:100;pointer-events:none;background:${BLUE};
    background-image:linear-gradient(rgba(255,255,255,.16) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.16) 1px,transparent 1px),
    linear-gradient(rgba(255,255,255,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.07) 1px,transparent 1px);
    background-size:120px 120px,120px 120px,24px 24px,24px 24px;background-position:center}
  .bpx svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  .bpx line{stroke:#fff;stroke-width:1.2;stroke-opacity:.85;vector-effect:non-scaling-stroke}
  .bpx .tick{stroke-width:1.6}
  .bpx text{fill:#fff;font-family:Anybody,"Arial Narrow",sans-serif;font-variation-settings:"wdth" 80;font-weight:600;font-size:13px;letter-spacing:.06em}
  .bpx-card{position:absolute;right:clamp(20px,4vw,56px);bottom:clamp(20px,4vw,56px);border:1.5px solid rgba(255,255,255,.9);color:#fff;
    display:grid;grid-template-columns:auto 1fr;min-width:min(440px,80vw);font-family:Anybody,"Arial Narrow",sans-serif;font-variation-settings:"wdth" 80}
  .bpx-card>*{padding:10px 14px;border:0 solid rgba(255,255,255,.9)}
  .bpx-card .pl{border-right-width:1.5px;font-weight:650;font-size:15px}
  .bpx-card .who{font-size:13px;opacity:.8;align-self:center}
  .bpx-card .t{grid-column:1/-1;border-top-width:1.5px;font-weight:720;font-size:clamp(22px,2.4vw,34px);font-variation-settings:"wdth" 62;line-height:1.05;min-height:1.6em}
  .bpx-card .t i{display:inline-block;width:.08em;height:.9em;background:#fff;margin-left:2px;vertical-align:-.1em;animation:bpxc .7s steps(1) infinite}
  @keyframes bpxc{50%{opacity:0}}
  .bpx-fly{position:fixed;left:0;top:0;margin:0;z-index:101;pointer-events:none;transform-origin:50% 50%;object-fit:cover;box-shadow:0 30px 60px -30px rgba(10,30,60,.6)}
  html.bp-in body{visibility:hidden}
  html.bp-in .bpx,html.bp-in .bpx-fly{visibility:visible}`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  // overlay : quadrillage + cotes tracées + cartouche
  function overlay(info, typed) {
    const o = document.createElement('div'); o.className = 'bpx'; o.setAttribute('aria-hidden', 'true'); if (info.bg) o.style.backgroundColor = info.bg;
    const w = innerWidth, h = innerHeight, cx = w / 2, cy = h / 2;
    const L = (x1, y1, x2, y2, cls = '') => `<line class="${cls}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
    const m = Math.min(w, h) * .12;
    o.innerHTML = `<svg viewBox="0 0 ${w} ${h}">
      ${L(m, cy, w - m, cy)}${L(cx, m, cx, h - m)}
      ${L(m, m, w - m, m)}${L(m, m - 10, m, m + 10, 'tick')}${L(w - m, m - 10, w - m, m + 10, 'tick')}
      ${L(m, m, m, h - m)}${L(m - 10, m, m + 10, m, 'tick')}${L(m - 10, h - m, m + 10, h - m, 'tick')}
      <text x="${cx}" y="${m - 12}" text-anchor="middle">${Math.round(w * 2.5)}</text>
      <text x="${m - 14}" y="${cy}" text-anchor="middle" transform="rotate(-90 ${m - 14} ${cy})">${Math.round(h * 2.5)}</text>
    </svg>
    <div class="bpx-card"><div class="pl">${info.pl}</div><div class="who">ELITE &amp; PASSION</div><div class="t">${typed ? '<i></i>' : info.t}</div></div>`;
    document.body.appendChild(o);
    // les lignes se tracent
    o.querySelectorAll('line').forEach((l, i) => {
      const len = Math.hypot(l.x2.baseVal.value - l.x1.baseVal.value, l.y2.baseVal.value - l.y1.baseVal.value) || 1;
      l.style.strokeDasharray = len; l.style.strokeDashoffset = len;
      l.animate([{ strokeDashoffset: len }, { strokeDashoffset: 0 }], { duration: 360, delay: 60 + i * 12, easing: 'cubic-bezier(.5,0,.2,1)', fill: 'forwards' });
    });
    o.querySelectorAll('text').forEach(t => t.animate([{ opacity: 0 }, { opacity: .85 }], { duration: 200, delay: 300, fill: 'both' }));
    return o;
  }
  function type(el, text, dur) {
    const n = text.length, t0 = performance.now(), cur = '<i></i>';
    const step = (now) => { const k = Math.min(1, (now - t0) / dur); el.innerHTML = text.slice(0, Math.round(k * n)) + cur; if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }
  const boxOf = (el) => { const r = el.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; };
  // boîte réelle de l'élément, sans sa rotation : getBoundingClientRect renvoie la boîte englobante, plus grande
  const rectOf = (el) => { const r = el.getBoundingClientRect(), w = el.offsetWidth || r.width, h = el.offsetHeight || r.height;
    return { x: r.left + r.width / 2 - w / 2, y: r.top + r.height / 2 - h / 2, w, h }; };
  // rectangle qui couvre l'écran en gardant le format 4:3 du plan
  function cover() { const w = innerWidth, h = innerHeight, s = Math.max(w / 4, h / 3) * 1.04; return { x: (w - 4 * s) / 2, y: (h - 3 * s) / 2, w: 4 * s, h: 3 * s }; }
  const tf = (r, rot = 0) => `translate(${r.x}px,${r.y}px) rotate(${rot}deg)`;
  const clipFor = (r) => `inset(${Math.max(0, r.y)}px ${Math.max(0, innerWidth - r.x - r.w)}px ${Math.max(0, innerHeight - r.y - r.h)}px ${Math.max(0, r.x)}px round 6px)`;

  // tête de traceur : une ligne lumineuse qui balaie le plan
  function sweep(r, dir, dur, delay) {
    const h = document.createElement('div');
    Object.assign(h.style, { position: 'fixed', top: r.y + 'px', height: r.h + 'px', left: 0, width: '2px', background: '#fff',
      boxShadow: '0 0 18px 4px rgba(255,255,255,.55)', zIndex: 102, pointerEvents: 'none', opacity: 0 });
    document.body.appendChild(h);
    const a = r.x, b = r.x + r.w, [x0, x1] = dir > 0 ? [a, b] : [b, a];
    h.animate([{ transform: `translateX(${x0}px)`, opacity: 1 }, { transform: `translateX(${x1}px)`, opacity: 1 }],
      { duration: dur, delay, easing: 'cubic-bezier(.45,0,.25,1)', fill: 'backwards' }).finished.then(() => h.remove());
  }
  function redrawLines(o, delay) {
    o.querySelectorAll('line').forEach(l => {
      const len = parseFloat(l.style.strokeDasharray) || 1;
      l.getAnimations().forEach(an => an.cancel());
      l.animate([{ strokeDashoffset: 0 }, { strokeDashoffset: len, offset: .4 }, { strokeDashoffset: len, offset: .45 }, { strokeDashoffset: 0 }],
        { duration: 700, delay, easing: 'cubic-bezier(.5,0,.2,1)', fill: 'forwards' });
    });
  }

  // ---------- départ (accueil) : zoom sur le plan, puis tout s'efface et se redessine, puis changement de page
  function leave(a, info, href) {
    const src = a.closest('article')?.querySelector('.expvis') || null;
    const from = src ? boxOf(src) : { x: innerWidth / 2 - 2, y: innerHeight / 2 - 1.5, w: 4, h: 3 };
    const to = cover();
    const fly = new Image(); fly.className = 'bpx-fly'; fly.alt = '';
    fly.src = (src && src.querySelector('img') && src.querySelector('img').src) || info.img;   // le plan déjà affiché, donc déjà chargé
    Object.assign(fly.style, { width: from.w + 'px', height: from.h + 'px', transform: tf(from) });
    document.body.appendChild(fly);
    if (src) src.style.visibility = 'hidden';
    const o = overlay(info, true);
    const Z = 600, ER = 300, DR = 400, E = 'cubic-bezier(.7,0,.2,1)';
    o.animate([{ clipPath: clipFor(from) }, { clipPath: 'inset(0px 0px 0px 0px round 0px)' }], { duration: Z, easing: E, fill: 'forwards' });
    fly.animate([{ transform: tf(from), width: from.w + 'px', height: from.h + 'px', filter: 'none' }, { transform: tf(to), width: to.w + 'px', height: to.h + 'px', filter: info.f || 'none' }],
      { duration: Z, easing: E, fill: 'forwards' });
    setTimeout(() => type(o.querySelector('.t'), info.t, 300), 260);
    // effacement : le traceur passe de gauche à droite et gomme le plan et les cotes
    const t1 = Z + 60;
    fly.animate([{ clipPath: 'inset(0 0 0 0%)' }, { clipPath: 'inset(0 0 0 100%)' }], { duration: ER, delay: t1, easing: 'cubic-bezier(.45,0,.25,1)', fill: 'forwards', composite: 'replace' });
    sweep({ x: 0, y: 0, w: innerWidth, h: innerHeight }, 1, ER, t1);
    redrawLines(o, t1);
    // retracé : retour de droite à gauche, tout se redessine
    const t2 = t1 + ER + 40;
    setTimeout(() => fly.animate([{ clipPath: 'inset(0 0 0 100%)' }, { clipPath: 'inset(0 0 0 0%)' }], { duration: DR, easing: 'cubic-bezier(.45,0,.25,1)', fill: 'forwards' }), t2);
    sweep({ x: 0, y: 0, w: innerWidth, h: innerHeight }, -1, DR, t2);
    store.set(page(href));
    setTimeout(() => { location.href = href; }, t2 + DR + 80);
  }

  // ---------- arrivée (page d'expertise)
  function arrive(info) {
    const fig = document.querySelector('.ph figure img');
    if (!fig) { document.documentElement.classList.remove('bp-in'); return; }
    const go = async () => {
      const o = overlay(info, false);
      o.querySelectorAll('line').forEach(l => l.getAnimations().forEach(an => an.finish()));
      o.querySelectorAll('text').forEach(t => t.getAnimations().forEach(an => an.finish()));
      // on attend les polices : sinon l'en-tête bouge après la mesure et l'image atterrit à côté de sa place
      if (document.fonts && document.fonts.ready) await Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 600))]);
      const to = rectOf(fig), from = cover();
      const fly = new Image(); fly.className = 'bpx-fly'; fly.src = info.img; fly.alt = '';
      Object.assign(fly.style, { width: from.w + 'px', height: from.h + 'px', transform: tf(from), opacity: 0, filter: info.f || 'none' });
      document.body.appendChild(fly);
      document.documentElement.classList.remove('bp-in');
      if (fly.decode) await fly.decode().catch(() => {});
      fig.style.visibility = 'hidden';
      document.documentElement.classList.remove('bp-in');
      const P = 0, D = 820, E = 'cubic-bezier(.65,0,.15,1)';
      fly.style.opacity = 1;
      // 2. repli dans l'en-tête
      fly.animate([{ transform: tf(from), width: from.w + 'px', height: from.h + 'px' }, { transform: tf(to, -1.2), width: to.w + 'px', height: to.h + 'px' }], { duration: D, delay: 160, easing: E, fill: 'both' });
      o.animate([{ clipPath: 'inset(0px 0px 0px 0px round 0px)' }, { clipPath: clipFor(to) }], { duration: D, delay: 160, easing: E, fill: 'forwards' });
      o.querySelector('.bpx-card').animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, delay: 80, fill: 'forwards' });
      // le texte de l'en-tête arrive juste après
      document.querySelectorAll('.ph > div > *').forEach((el, i) =>
        el.animate([{ opacity: 0, transform: 'translateY(18px)' }, { opacity: 1, transform: 'none' }], { duration: 600, delay: 560 + i * 80, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' }));
      // à l'atterrissage : l'ombre de la vraie image arrive en douceur, puis on passe de l'une à l'autre sans saut
      const shadow = getComputedStyle(fig).boxShadow;
      fly.animate([{ boxShadow: shadow }], { duration: 300, delay: 160 + D - 220, fill: 'forwards' });
      setTimeout(() => {
        const now = rectOf(fig);
        fig.style.visibility = '';
        const moved = Math.abs(now.x - to.x) + Math.abs(now.y - to.y) > 1;
        fly.animate([{ opacity: 1 }, { opacity: 0 }], { duration: moved ? 260 : 120, fill: 'forwards' }).finished.then(() => fly.remove());
        o.remove();
      }, 160 + D + 40);
    };
    if (fig.complete) go(); else { fig.addEventListener('load', go, { once: true }); fig.addEventListener('error', go, { once: true }); }
  }

  const here = page(location.pathname) || 'index.html';
  const flag = store.get();
  if (flag && PAGES[here] && flag === here && !reduce) {
    store.del();
    document.documentElement.classList.add('bp-in');
    const start = () => arrive(PAGES[here]);
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true }); else start();
    setTimeout(() => document.documentElement.classList.remove('bp-in'), 2500);   // filet de sécurité
  } else if (flag) store.del();

  // liens « Tout sur… » (et liens entre expertises)
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]'); if (!a) return;
    const href = a.getAttribute('href'), info = PAGES[page(href)];
    if (!info || !a.matches('.more, .see a') || reduce || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    if (!store.set('test')) return;                // sans stockage de session, navigation normale
    e.preventDefault(); leave(a, info, href);
  });
  // préchargement au survol
  document.addEventListener('pointerover', (e) => {
    const a = e.target.closest && e.target.closest('a.more, .see a'); if (!a || a.dataset.pf) return; a.dataset.pf = 1;
    const l = document.createElement('link'); l.rel = 'prefetch'; l.href = a.getAttribute('href'); document.head.appendChild(l);
    const i = PAGES[page(a.getAttribute('href'))]; if (i) new Image().src = i.img;
  });
  // retour arrière depuis le cache : on nettoie
  addEventListener('pageshow', (e) => { if (e.persisted) document.querySelectorAll('.bpx,.bpx-fly').forEach(n => n.remove()), document.querySelectorAll('.expvis').forEach(n => n.style.visibility = ''); });
})();
