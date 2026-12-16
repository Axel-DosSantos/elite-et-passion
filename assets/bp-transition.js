/* Transition « plan » vers les pages d'expertise.
   Départ : le plan grandit jusqu'à couvrir l'écran en devenant une feuille vierge, puis le dessin se trace trait par trait.
   Arrivée : la page s'ouvre sur ce plan plein écran, qui rétrécit jusqu'à sa place dans l'en-tête. */
(() => {
  const KEY = 'ep-bp';
  const BLUE = '#21518c';
  const PAGES = {
    'infrastructures.html': { pl: 'PL. 01', t: 'Infrastructures et production', img: 'assets/img/bp-infrastructures.webp?v=39b2d2a8', blank: 'assets/img/bp-infrastructures-vierge.webp?v=915d9d0f', bg: '#5b310a', f: 'grayscale(1) sepia(1) saturate(3.2) hue-rotate(-12deg) brightness(.78) contrast(1.12)' },
    'cloud-azure.html': { pl: 'PL. 02', t: 'Cloud Microsoft Azure', img: 'assets/img/bp-cloud.webp?v=d8423ca8', blank: 'assets/img/bp-cloud-vierge.webp?v=72579920', exact: true, bg: '#21518c', f: 'saturate(.95) brightness(1.06)' },
    'cybersecurite.html': { pl: 'PL. 03', t: 'Cybersécurité', img: 'assets/img/bp-cybersecurite.webp?v=8534900e', blank: 'assets/img/bp-cybersecurite-vierge.webp?v=ad4a2476', bg: '#7d2716', f: 'grayscale(1) sepia(1) saturate(4.2) hue-rotate(-38deg) brightness(.78) contrast(1.1)' },
  };
  // tracés principaux de chaque plan (repris des images, du plus long au plus court)
  const PATHS = {"infrastructures.html":["M30 29 L1168 29 L1169 868 L30 869 L29 30","M1159 748 L1158 39 L41 39 L39 41 L39 858 L768 859","M574 228 L481 229 L479 231 L480 689 L669 688 L668 230","M824 228 L731 229 L729 231 L729 688 L918 689","M324 228 L419 230 L419 688 L231 689","M324 228 L231 229 L229 231 L230 689","M824 228 L919 230 L919 688","M239 748 L768 749","M168 240 L169 678","M248 251 L400 251 L401 284 L248 285 L247 252","M748 251 L900 251 L901 284 L748 285 L747 252","M248 299 L400 299 L401 332 L248 333 L247 300","M748 299 L900 299 L901 332 L748 333 L747 300","M248 347 L400 347 L401 380 L248 381 L247 348","M748 347 L900 347 L901 380 L748 381 L747 348","M248 395 L400 395 L401 428 L248 429 L247 396","M498 395 L650 395 L651 428 L498 429 L497 396","M748 395 L900 395 L901 428 L748 429 L747 396","M248 443 L400 443 L401 476 L248 477 L247 444","M498 443 L650 443 L651 476 L498 477 L497 444","M748 443 L900 443 L901 476 L748 477 L747 444","M248 491 L400 491 L401 524 L248 525 L247 492","M498 491 L650 491 L651 524 L498 525 L497 492","M748 491 L900 491 L901 524 L748 525 L747 492","M248 539 L400 539 L401 572 L248 573 L247 540","M498 539 L650 539 L651 572 L498 573 L497 540","M748 539 L900 539 L901 572 L748 573 L747 540","M248 587 L400 587 L401 620 L248 621 L247 588","M498 587 L650 587 L651 620 L498 621 L497 588","M748 587 L900 587 L901 620 L748 621 L747 588","M248 635 L400 635 L401 668 L248 669 L247 636","M498 635 L650 635 L651 668 L498 669 L497 636","M748 635 L900 635 L901 668 L748 669 L747 636","M1159 788 L1158 859 L880 859","M652 265 L650 251 L497 252 L498 285 L644 285","M639 299 L497 300 L498 333 L627 333","M879 788 L1158 789","M621 347 L497 348 L498 381 L610 382","M1159 748 L911 749","M768 749 L878 749","M769 788 L878 789","M769 858 L878 859","M759 139 L700 139 L685 178","M624 346 L651 348 L651 380 L612 382","M574 228 L665 230","M299 268 L380 268","M549 268 L630 268","M799 268 L880 268","M299 316 L380 316","M549 316 L630 316","M799 316 L880 316","M299 364 L380 364","M799 364 L880 364","M299 412 L380 412","M549 412 L630 412","M799 412 L880 412","M299 460 L380 460","M549 460 L630 460","M799 460 L880 460","M299 508 L380 508","M549 508 L630 508","M799 508 L880 508","M299 556 L380 556","M549 556 L630 556","M799 556 L880 556","M299 604 L380 604","M549 604 L630 604","M799 604 L880 604","M299 652 L380 652","M549 652 L630 652","M799 652 L880 652","M878 789 L879 858","M769 789 L769 858","M549 364 L615 364","M642 298 L651 300 L651 332 L630 333","M685 178 L668 224 L668 229","M223 229 L170 229","M223 689 L170 689","M229 740 L230 690","M919 740 L919 690","M1159 748 L1159 788","M768 749 L769 788","M878 749 L879 788","M665 231 L653 265","M639 299 L640 302 L629 332","M909 748 L880 749","M621 347 L622 352 L618 363","M616 365 L611 381"],"cloud-azure.html":["M560 540 A92 92 0 0 1 548 372 A128 128 0 0 1 742 262 A150 150 0 0 1 990 300 A118 118 0 0 1 1080 452 A86 86 0 0 1 1032 540 Z", "M92 372 H392 V634 H92 Z", "M122 412 H194 V608 H122 Z", "M131 424 H185 V444 H131 Z", "M131 454 H185 V474 H131 Z", "M131 484 H185 V504 H131 Z", "M131 514 H185 V534 H131 Z", "M131 544 H185 V564 H131 Z", "M131 574 H185 V594 H131 Z", "M212 412 H284 V608 H212 Z", "M221 424 H275 V444 H221 Z", "M221 454 H275 V474 H221 Z", "M221 484 H275 V504 H221 Z", "M221 514 H275 V534 H221 Z", "M221 544 H275 V564 H221 Z", "M221 574 H275 V594 H221 Z", "M306 412 H368 V458 H306 Z", "M626 390 H738 V502 H626 Z", "M640 424 H724 V440 H640 Z", "M666 432 L714 432", "M640 448 H724 V464 H640 Z", "M666 456 L714 456", "M640 472 H724 V488 H640 Z", "M666 480 L714 480", "M756 390 H868 V502 H756 Z", "M770 424 H854 V440 H770 Z", "M796 432 L844 432", "M770 448 H854 V464 H770 Z", "M796 456 L844 456", "M770 472 H854 V488 H770 Z", "M796 480 L844 480", "M886 390 H998 V502 H886 Z", "M900 424 H984 V440 H900 Z", "M926 432 L974 432", "M900 448 H984 V464 H900 Z", "M926 456 L974 456", "M900 472 H984 V488 H900 Z", "M926 480 L974 480", "M392 458 L610 458", "M392 470 L610 470", "M406 455 L392 464 L406 473", "M596 455 L610 464 L596 473", "M690 612 H946 V682 H690 Z", "M712 630 H742 V664 H712 Z", "M717 630 V620 A10 10 0 0 1 737 620 V630", "M92 676 L392 676", "M92 664 L92 688", "M392 664 L392 688"],"cybersecurite.html":["M30 29 L1168 29 L1169 868 L30 869 L29 30","M1159 748 L1158 39 L41 39 L39 41 L39 858 L768 859","M475 547 L458 513 L448 369 L450 367 L561 324 L671 369 L660 515 L644 547 L629 570 L618 584 L595 607 L563 630 L558 631 L520 603 L497 579 L476 549","M758 312 L759 290 L757 288 L562 210 L554 211 L362 288 L360 290 L360 303 L379 539","M750 393 L751 405 L740 547 L722 587 L692 637 L659 679 L619 718 L574 751 L559 759 L526 738 L498 716 L449 666 L427 637 L409 608","M710 407 L715 340 L714 328 L562 267 L557 267 L404 329 L404 343 L419 533","M710 407 L700 532 L691 552 L671 588 L640 630 L610 660 L573 688 L559 695 L539 683 L514 664 L475 625 L453 596 L442 578","M509 517 L502 506 L497 490 L491 411 L494 407 L553 383 L563 382 L627 409 L620 499 L604 527 L582 552 L568 563 L558 567 L538 553 L523 538 L510 520","M1159 788 L1158 859 L880 859","M1159 748 L880 749","M879 788 L1158 789","M919 189 L860 189 L773 298 L759 313","M240 699 L300 699 L407 607","M939 329 L880 329 L753 388","M200 559 L264 559 L378 541","M878 749 L770 749 L769 788","M769 788 L878 789","M769 858 L878 859","M758 312 L756 319 L757 327 L752 387","M379 542 L379 549 L384 561 L408 606","M878 789 L879 858","M769 789 L769 858","M420 534 L441 576","M509 519 L476 547","M474 548 L442 576","M440 578 L409 605","M748 391 L711 408","M1159 748 L1159 788","M878 749 L879 788","M418 534 L380 540","M450 529 L422 534"]};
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
  .bpx-fly{position:fixed;left:0;top:0;margin:0;z-index:101;pointer-events:none;transform-origin:50% 50%;object-fit:cover;box-shadow:0 30px 60px -30px rgba(10,30,60,.6)}
  .bpx-fly>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}
  html.bp-in body{visibility:hidden}
  html.bp-in .bpx,html.bp-in .bpx-fly{visibility:visible}`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  // fond : la feuille quadrillée, à la couleur du plan
  function overlay(info) {
    const o = document.createElement('div'); o.className = 'bpx'; o.setAttribute('aria-hidden', 'true'); if (info.bg) o.style.backgroundColor = info.bg;
    (document.body || document.documentElement).appendChild(o);
    return o;
  }
  const boxOf = (el) => { const r = el.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; };
  // boîte réelle de l'élément, sans sa rotation : getBoundingClientRect renvoie la boîte englobante, plus grande
  const rectOf = (el) => { const r = el.getBoundingClientRect(), w = el.offsetWidth || r.width, h = el.offsetHeight || r.height;
    return { x: r.left + r.width / 2 - w / 2, y: r.top + r.height / 2 - h / 2, w, h }; };
  // rectangle qui couvre l'écran en gardant le format 4:3 du plan
  function cover() { const w = innerWidth, h = innerHeight, s = Math.max(w / 4, h / 3) * 1.04; return { x: (w - 4 * s) / 2, y: (h - 3 * s) / 2, w: 4 * s, h: 3 * s }; }
  const tf = (r, rot = 0) => `translate(${r.x}px,${r.y}px) rotate(${rot}deg)`;
  // place une boîte de taille « base » sur le rectangle r, uniquement par transform : l'animation tourne sur le compositeur, sans à-coups
  const fit = (r, base, rot = 0) => `translate(${r.x + r.w / 2 - base.w / 2}px,${r.y + r.h / 2 - base.h / 2}px) scale(${r.w / base.w},${r.h / base.h}) rotate(${rot}deg)`;
  const clipFor = (r) => `inset(${Math.max(0, r.y)}px ${Math.max(0, innerWidth - r.x - r.w)}px ${Math.max(0, innerHeight - r.y - r.h)}px ${Math.max(0, r.x)}px round 6px)`;

  // ---------- départ : le plan grandit, devient une feuille vierge, le dessin se trace, puis on change de page
  async function leave(a, info, href) {
    const blank = new Image(); blank.src = info.blank; blank.alt = '';
    const hi = new Image(); hi.src = info.img;
    await Promise.all([ready(blank, 450), ready(hi, 450)]);
    const src = a.closest('article')?.querySelector('.expvis') || null;
    const from = src ? boxOf(src) : { x: innerWidth / 2 - 2, y: innerHeight / 2 - 1.5, w: 4, h: 3 };
    const to = cover();
    const o = overlay(info);
    // la « fly » : la feuille vierge dessous, le plan affiché dessus (déjà chargé)
    const fly = document.createElement('div'); fly.className = 'bpx-fly';
    const full = new Image(); full.alt = ''; full.src = (src && src.querySelector('img') && src.querySelector('img').src) || info.img;
    fly.append(blank, full);
    Object.assign(fly.style, { width: to.w + 'px', height: to.h + 'px', transform: fit(from, to), willChange: 'transform' });
    document.body.appendChild(fly);
    if (src) src.style.visibility = 'hidden';

    // 1. il grandit jusqu'à couvrir l'écran ; en route, le dessin s'efface et il ne reste que la feuille
    const G = 720, E = 'cubic-bezier(.7,0,.2,1)';
    o.animate([{ clipPath: clipFor(from) }, { clipPath: 'inset(0px 0px 0px 0px round 0px)' }], { duration: G, easing: E, fill: 'forwards' });
    fly.animate([{ transform: fit(from, to), filter: 'none' }, { transform: fit(to, to), filter: info.f || 'none' }], { duration: G, easing: E, fill: 'forwards' });
    full.animate([{ opacity: 1 }, { opacity: 1, offset: .3 }, { opacity: 0 }], { duration: G, easing: 'ease-in', fill: 'forwards' });

    // 2. sur la feuille, les traits se dessinent : les grandes lignes d'abord, puis les détails
    const t2 = G + 120, DRAW = 1150;
    const ps = PATHS[page(href)] || [];
    const sv = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    sv.setAttribute('viewBox', '0 0 1200 900'); sv.setAttribute('aria-hidden', 'true');
    Object.assign(sv.style, { position: 'fixed', left: to.x + 'px', top: to.y + 'px', width: to.w + 'px', height: to.h + 'px', zIndex: 102, pointerEvents: 'none',
      overflow: 'visible', filter: info.f || 'none' });
    sv.innerHTML = (info.exact ? '<g>' : '<g transform="translate(.5 .5)">') + ps.map(d => `<path d="${d}" pathLength="1" fill="none" stroke="#c4daf0" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1" stroke-dashoffset="1"/>`).join('') + '</g>';
    document.body.appendChild(sv);
    const els = [...sv.querySelectorAll('path')], n = els.length || 1;
    els.forEach((p, i) => {
      const k = i / n, delay = t2 + Math.pow(k, .8) * DRAW * .75, dur = 200 + 320 * (1 - k);
      p.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: dur, delay, easing: 'cubic-bezier(.45,0,.25,1)', fill: 'forwards' });
    });

    // 3. le dessin terminé, les textes et petits détails apparaissent, puis on part
    const t3 = t2 + DRAW, FI = 340;
    setTimeout(() => {
      full.getAnimations().forEach(an => an.cancel());
      if (hi.complete) full.src = info.img;
      full.animate([{ opacity: 0 }, { opacity: 1 }], { duration: FI, easing: 'ease-out', fill: 'both' });
    }, t3);
    store.set(page(href));
    setTimeout(() => { location.href = href; }, t3 + FI - 60);
  }

  // ---------- arrivée (page d'expertise)
  function arrive(info, pre) {
    const fig = document.querySelector('.ph figure img');
    if (!fig) { pre.o.remove(); pre.fly.remove(); document.documentElement.classList.remove('bp-in'); return; }
    const go = async () => {
      const { o, fly } = pre;
      // les polices sont déjà en cache depuis la page précédente : attente très courte, au cas où
      if (document.fonts && document.fonts.status !== 'loaded') await Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 200))]);
      await ready(fly, 500);
      const to = rectOf(fig), from = cover();
      fig.style.visibility = 'hidden';
      fig.style.willChange = 'transform';   // même mode de rendu que la copie animée : l'échange final est invisible
      document.documentElement.classList.remove('bp-in');
      const D = 820, E = 'cubic-bezier(.4,0,.15,1)';
      // la boîte prend tout de suite la taille finale ; seul transform change (même rendu au départ, plein écran)
      const shadow = getComputedStyle(fig).boxShadow;
      Object.assign(fly.style, { width: to.w + 'px', height: to.h + 'px', transform: fit(from, to), boxShadow: shadow, willChange: 'transform' });
      // il rétrécit jusqu'à sa place dans l'en-tête : à la fin, exactement la même transformation que l'image de la page
      const anim = fly.animate([{ transform: fit(from, to) }, { transform: fit(to, to, -1.2) }], { duration: D, easing: E, fill: 'both' });
      // la feuille de fond s'efface pendant le repli, la page apparaît derrière
      o.animate([{ opacity: 1 }, { opacity: 0 }], { duration: D * .55, delay: D * .1, easing: 'ease-in', fill: 'forwards' });
      // le texte de l'en-tête arrive juste après
      document.querySelectorAll('.ph > div > *').forEach((el, i) =>
        el.animate([{ opacity: 0, transform: 'translateY(18px)' }, { opacity: 1, transform: 'none' }], { duration: 600, delay: 400 + i * 80, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' }));
      // à l'arrivée, échange dans la même image : l'image de la page réapparaît, la copie disparaît
      anim.finished.then(() => {
        const now = rectOf(fig);
        fig.style.visibility = '';
        o.remove();
        if (Math.abs(now.x - to.x) + Math.abs(now.y - to.y) > 1) fly.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, fill: 'forwards' }).finished.then(() => fly.remove());
        else fly.remove();
      });
    };
    if (fig.complete) go(); else { fig.addEventListener('load', go, { once: true }); fig.addEventListener('error', go, { once: true }); }
  }

  const here = page(location.pathname) || 'index.html';
  const flag = store.get();
  if (flag && PAGES[here] && flag === here && !reduce) {
    store.del();
    document.documentElement.classList.add('bp-in');
    const info = PAGES[here], o = overlay(info), c = cover();
    const fly = new Image(); fly.className = 'bpx-fly'; fly.src = info.img; fly.alt = '';
    Object.assign(fly.style, { width: c.w + 'px', height: c.h + 'px', transform: tf(c), filter: info.f || 'none' });
    document.documentElement.appendChild(fly);
    const pre = { o, fly };
    const start = () => { document.body.append(o, fly); arrive(info, pre); };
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
  // préchargement de tous les plans (et des feuilles vierges) dès que la page est calme : au premier clic, tout est déjà là
  const cache = [];
  const warm = () => Object.values(PAGES).forEach(p => [p.img, p.blank].forEach(u => { const i = new Image(); i.decoding = 'async'; i.src = u; cache.push(i); }));
  if (document.readyState === 'complete') setTimeout(warm, 300); else addEventListener('load', () => setTimeout(warm, 300), { once: true });
  const ready = (img, max) => Promise.race([img.decode ? img.decode().catch(() => {}) : Promise.resolve(), new Promise(r => setTimeout(r, max))]);
  // préchargement au survol
  document.addEventListener('pointerover', (e) => {
    const a = e.target.closest && e.target.closest('a.more, .see a'); if (!a || a.dataset.pf) return; a.dataset.pf = 1;
    const l = document.createElement('link'); l.rel = 'prefetch'; l.href = a.getAttribute('href'); document.head.appendChild(l);
    const i = PAGES[page(a.getAttribute('href'))]; if (i) { new Image().src = i.img; new Image().src = i.blank; }
  });
  // retour arrière depuis le cache : on nettoie
  addEventListener('pageshow', (e) => { if (e.persisted) document.querySelectorAll('.bpx,.bpx-fly').forEach(n => n.remove()), document.querySelectorAll('.expvis').forEach(n => n.style.visibility = ''); });
})();
