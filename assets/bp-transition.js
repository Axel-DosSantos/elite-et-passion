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
  // tracés principaux de chaque plan (repris des images, du plus long au plus court)
  const PATHS = {"infrastructures.html":["M30 29 L1168 29 L1169 868 L30 869 L29 30","M1159 748 L1158 39 L41 39 L39 41 L39 858 L768 859","M574 228 L481 229 L479 231 L480 689 L669 688 L668 230","M824 228 L731 229 L729 231 L729 688 L918 689","M324 228 L419 230 L419 688 L231 689","M324 228 L231 229 L229 231 L230 689","M824 228 L919 230 L919 688","M239 748 L768 749","M168 240 L169 678","M248 251 L400 251 L401 284 L248 285 L247 252","M748 251 L900 251 L901 284 L748 285 L747 252","M248 299 L400 299 L401 332 L248 333 L247 300","M748 299 L900 299 L901 332 L748 333 L747 300","M248 347 L400 347 L401 380 L248 381 L247 348","M748 347 L900 347 L901 380 L748 381 L747 348","M248 395 L400 395 L401 428 L248 429 L247 396","M498 395 L650 395 L651 428 L498 429 L497 396","M748 395 L900 395 L901 428 L748 429 L747 396","M248 443 L400 443 L401 476 L248 477 L247 444","M498 443 L650 443 L651 476 L498 477 L497 444","M748 443 L900 443 L901 476 L748 477 L747 444","M248 491 L400 491 L401 524 L248 525 L247 492","M498 491 L650 491 L651 524 L498 525 L497 492","M748 491 L900 491 L901 524 L748 525 L747 492","M248 539 L400 539 L401 572 L248 573 L247 540","M498 539 L650 539 L651 572 L498 573 L497 540","M748 539 L900 539 L901 572 L748 573 L747 540","M248 587 L400 587 L401 620 L248 621 L247 588","M498 587 L650 587 L651 620 L498 621 L497 588","M748 587 L900 587 L901 620 L748 621 L747 588","M248 635 L400 635 L401 668 L248 669 L247 636","M498 635 L650 635 L651 668 L498 669 L497 636","M748 635 L900 635 L901 668 L748 669 L747 636","M1159 788 L1158 859 L880 859","M652 265 L650 251 L497 252 L498 285 L644 285","M639 299 L497 300 L498 333 L627 333","M879 788 L1158 789","M621 347 L497 348 L498 381 L610 382","M1159 748 L911 749","M768 749 L878 749","M769 788 L878 789","M769 858 L878 859","M759 139 L700 139 L685 178","M624 346 L651 348 L651 380 L612 382","M574 228 L665 230","M299 268 L380 268","M549 268 L630 268","M799 268 L880 268","M299 316 L380 316","M549 316 L630 316","M799 316 L880 316","M299 364 L380 364","M799 364 L880 364","M299 412 L380 412","M549 412 L630 412","M799 412 L880 412","M299 460 L380 460","M549 460 L630 460","M799 460 L880 460","M299 508 L380 508","M549 508 L630 508","M799 508 L880 508","M299 556 L380 556","M549 556 L630 556","M799 556 L880 556","M299 604 L380 604","M549 604 L630 604","M799 604 L880 604","M299 652 L380 652","M549 652 L630 652","M799 652 L880 652","M878 789 L879 858","M769 789 L769 858","M549 364 L615 364","M642 298 L651 300 L651 332 L630 333","M685 178 L668 224 L668 229","M223 229 L170 229","M223 689 L170 689","M229 740 L230 690","M919 740 L919 690","M1159 748 L1159 788","M768 749 L769 788","M878 749 L879 788","M665 231 L653 265","M639 299 L640 302 L629 332","M909 748 L880 749","M621 347 L622 352 L618 363","M616 365 L611 381"],"cloud-azure.html":["M30 29 L1168 29 L1169 868 L30 869 L29 30","M1159 748 L1158 39 L41 39 L39 41 L39 858 L768 859","M999 293 L1006 294 L1019 301 L1039 322 L1048 343 L1049 371 L1044 388 L1033 405 L1024 414 L1012 422 L991 429 L690 429 L678 426 L665 419 L652 407 L643 391 L639 372 L642 351 L648 338 L670 314 L670 297","M169 758 L528 759","M398 439 L162 439 L159 441 L159 558","M1159 788 L1158 859 L880 859","M470 438 L539 440 L539 698","M801 215 L812 201 L825 190 L846 178 L860 173 L891 169 L925 175 L943 183 L958 193 L969 203 L983 221 L994 244 L998 259 L998 291","M1159 748 L880 749","M879 788 L1158 789","M159 558 L398 559","M399 698 L161 699","M798 218 L778 211 L761 209 L737 212 L720 218 L702 230 L686 247 L674 270 L670 290","M878 749 L770 749 L769 788","M159 559 L160 699","M399 558 L399 698","M399 698 L538 699","M398 439 L399 558","M769 788 L878 789","M769 858 L878 859","M470 438 L400 439","M878 789 L879 858","M769 789 L769 858","M840 259 L828 243 L801 218","M159 750 L160 700","M539 750 L539 700","M1159 748 L1159 788","M878 749 L879 788","M672 293 L675 290 L678 292 L677 294 L673 294"],"cybersecurite.html":["M30 29 L1168 29 L1169 868 L30 869 L29 30","M1159 748 L1158 39 L41 39 L39 41 L39 858 L768 859","M475 547 L458 513 L448 369 L450 367 L561 324 L671 369 L660 515 L644 547 L629 570 L618 584 L595 607 L563 630 L558 631 L520 603 L497 579 L476 549","M758 312 L759 290 L757 288 L562 210 L554 211 L362 288 L360 290 L360 303 L379 539","M750 393 L751 405 L740 547 L722 587 L692 637 L659 679 L619 718 L574 751 L559 759 L526 738 L498 716 L449 666 L427 637 L409 608","M710 407 L715 340 L714 328 L562 267 L557 267 L404 329 L404 343 L419 533","M710 407 L700 532 L691 552 L671 588 L640 630 L610 660 L573 688 L559 695 L539 683 L514 664 L475 625 L453 596 L442 578","M509 517 L502 506 L497 490 L491 411 L494 407 L553 383 L563 382 L627 409 L620 499 L604 527 L582 552 L568 563 L558 567 L538 553 L523 538 L510 520","M1159 788 L1158 859 L880 859","M1159 748 L880 749","M879 788 L1158 789","M919 189 L860 189 L773 298 L759 313","M240 699 L300 699 L407 607","M939 329 L880 329 L753 388","M200 559 L264 559 L378 541","M878 749 L770 749 L769 788","M769 788 L878 789","M769 858 L878 859","M758 312 L756 319 L757 327 L752 387","M379 542 L379 549 L384 561 L408 606","M878 789 L879 858","M769 789 L769 858","M420 534 L441 576","M509 519 L476 547","M474 548 L442 576","M440 578 L409 605","M748 391 L711 408","M1159 748 L1159 788","M878 749 L879 788","M418 534 L380 540","M450 529 L422 534"]};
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
    const Z = 600, E = 'cubic-bezier(.7,0,.2,1)';
    o.animate([{ clipPath: clipFor(from) }, { clipPath: 'inset(0px 0px 0px 0px round 0px)' }], { duration: Z, easing: E, fill: 'forwards' });
    fly.animate([{ transform: tf(from), width: from.w + 'px', height: from.h + 'px', filter: 'none' }, { transform: tf(to), width: to.w + 'px', height: to.h + 'px', filter: info.f || 'none' }],
      { duration: Z, easing: E, fill: 'forwards' });
    setTimeout(() => type(o.querySelector('.t'), info.t, 300), 260);
    // 1. le traceur passe de gauche à droite et efface tout le plan
    const t1 = Z + 60, ER = 380, EE = 'cubic-bezier(.45,0,.25,1)';
    const erase = fly.animate([{ clipPath: 'inset(0 0 0 0%)' }, { clipPath: 'inset(0 0 0 100%)' }], { duration: ER, delay: t1, easing: EE, fill: 'forwards' });
    sweep({ x: 0, y: 0, w: innerWidth, h: innerHeight }, 1, ER, t1);
    o.querySelectorAll('svg line, svg text').forEach(el => {
      const x = el.getBBox ? el.getBBox().x : 0;
      el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 60, delay: t1 + ER * Math.min(1, Math.max(0, x / innerWidth)), fill: 'forwards' });
    });
    // 2. les traits principaux se dessinent, les plus longs d'abord, comme à la main
    const t2 = t1 + ER + 80, DRAW = 900;
    const ps = PATHS[page(href)] || [];
    const sv = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    sv.setAttribute('viewBox', '0 0 1200 900'); sv.setAttribute('aria-hidden', 'true');
    Object.assign(sv.style, { position: 'fixed', left: to.x + 'px', top: to.y + 'px', width: to.w + 'px', height: to.h + 'px', zIndex: 101, pointerEvents: 'none',
      overflow: 'visible', filter: info.f || 'none' });
    sv.innerHTML = '<g transform="translate(.5 .5)">' + ps.map(d => `<path d="${d}" pathLength="1" fill="none" stroke="#c4daf0" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1" stroke-dashoffset="1"/>`).join('') + '</g>';
    document.body.appendChild(sv);
    const els = [...sv.querySelectorAll('path')], n = els.length || 1;
    els.forEach((p, i) => {
      const k = i / n, delay = t2 + Math.pow(k, .75) * DRAW * .72, dur = 180 + 260 * (1 - k);
      p.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: dur, delay, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' });
    });
    // 3. le reste du plan (textes, détails) apparaît par-dessus les traits
    const t3 = t2 + DRAW + 40, FI = 320;
    setTimeout(() => {
      erase.cancel();
      fly.animate([{ opacity: 0 }, { opacity: 1 }], { duration: FI, easing: 'ease-out', fill: 'both' });
      sv.animate([{ opacity: 1 }, { opacity: 0 }], { duration: FI, delay: FI * .6, fill: 'forwards' });
    }, t3);
    store.set(page(href));
    setTimeout(() => { location.href = href; }, t3 + FI + 120);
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
      // le fond se resserre un peu en dedans de l'image : l'image est penchée, sinon ses coins dépasseraient puis disparaîtraient d'un coup
      const inner = { x: to.x + 14, y: to.y + 14, w: to.w - 28, h: to.h - 28 };
      o.animate([{ clipPath: 'inset(0px 0px 0px 0px round 0px)', opacity: 1 }, { clipPath: clipFor(inner), opacity: 1, offset: .8 }, { clipPath: clipFor(inner), opacity: 0 }], { duration: D, delay: 160, easing: E, fill: 'forwards' });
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
