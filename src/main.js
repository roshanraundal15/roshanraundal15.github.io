import { featured, jobs, more, groups } from './data.js?v=11';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], root = document.documentElement;
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
root.classList.add('js'); if (!still) root.classList.add('move');

/* Tools filter the project list. With no tool picked, it shows only what the page hasn't shown yet. */
const shown = [...jobs, ...featured].map(p => ({ ...p, text:p.note, href:'#'+p.id }));
const all = [...shown, ...more];
$('#chips').innerHTML = groups.map(([g,t]) => `<div class="group"><h3>${g}</h3><div>${t.map(x => `<button type="button" aria-pressed="false">${x}</button>`).join('')}</div></div>`).join('');
$('#select').insertAdjacentHTML('beforeend', groups.map(([g,t]) => `<optgroup label="${g}">${t.map(x => `<option>${x}</option>`).join('')}</optgroup>`).join(''));
$('#list').innerHTML = all.map(p => {
  const act = p.link ? `<a class="link" href="${p.link}" target="_blank" rel="noopener">${p.tag}<span class="sr"> page for ${p.name}</span></a>`
    : p.href ? `<a class="link" href="${p.href}">Details<span class="sr"> for ${p.name}</span></a>` : '';
  return `<li><h3>${p.name}</h3><div><p>${p.text}</p><p class="tech">${p.tech.map(t => `<span>${t}</span>`).join(', ')}</p></div>${act}</li>`;
}).join('');
const rows = $$('#list > li'), chips = $$('#chips button');
/* Run a change as one smooth transition where the browser can */
const glide = fn => !still && document.startViewTransition ? document.startViewTransition(fn) : (fn(), null);
function pick(tool) {
  let n = 0;
  chips.forEach(b => b.setAttribute('aria-pressed', b.textContent === tool));
  $('#select').value = tool || '';
  rows.forEach((r,i) => {
    const hit = tool ? all[i].tech.includes(tool) : i >= shown.length; r.hidden = !hit; n += hit;
    r.querySelectorAll('.tech span').forEach(s => s.classList.toggle('lit', s.textContent === tool));
  });
  $('#count').textContent = tool ? `${n} ${n===1?'project uses':'projects use'} ${tool}` : `${n} more projects`;
  $('#clear').hidden = !tool;
}
pick(null);
function refilter(tool) {
  const near = rows.filter(r => { const y = r.getBoundingClientRect(); return !r.hidden && y.bottom > 0 && y.top < innerHeight; });
  const names = on => { $('.top').style.viewTransitionName = on ? 'bar' : ''; rows.forEach((r,i) => r.style.viewTransitionName = on ? 'p'+i : ''); };
  if (!near.length) return pick(tool);
  names(true); const t = glide(() => pick(tool)); t ? t.finished.finally(() => names(false)) : names(false);
}
chips.forEach(b => b.addEventListener('click', () => refilter(b.getAttribute('aria-pressed')==='true' ? null : b.textContent)));
$('#select').addEventListener('change', e => refilter(e.target.value || null));
$('#clear').addEventListener('click', () => refilter(null));

/* Certificates open over the page. Without JS the links open the image. */
const viewer = $('#viewer'), full = viewer.querySelector('img');
let from = null;
const morph = (a, b, fn) => { a.style.viewTransitionName = 'cert'; const t = glide(() => { a.style.viewTransitionName = ''; fn(); b.style.viewTransitionName = 'cert'; });
  const done = () => { a.style.viewTransitionName = b.style.viewTransitionName = ''; }; t ? t.finished.finally(done) : done(); };
$$('[data-cert]').forEach(a => a.addEventListener('click', async e => {
  if (e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault(); from = a.querySelector('img');
  $('#vt').textContent = a.dataset.cert; full.src = a.href; full.alt = 'Certificate: ' + a.dataset.cert;
  try { await full.decode(); } catch {}
  if (!viewer.open) morph(from, full, () => viewer.showModal());
}));
const shut = () => viewer.open && morph(full, from, () => viewer.close());
viewer.addEventListener('click', e => { if (e.target === viewer || e.target.closest('button')) shut(); });
viewer.addEventListener('cancel', e => { e.preventDefault(); shut(); });

/* Mark the section being read in the top bar */
const links = $$('.top nav a, .top .cta');
const spy = new IntersectionObserver(es => es.forEach(e => {
  const l = links.find(l => l.hash === '#'+e.target.id); if (!l) return;
  if (e.isIntersecting) l.setAttribute('aria-current','true'); else l.removeAttribute('aria-current');
}), { rootMargin:'-45% 0px -54% 0px' });
$$('main > section').forEach(s => spy.observe(s));

$('#copy').addEventListener('click', async e => {
  const b = e.currentTarget;
  try { await navigator.clipboard.writeText('rdraundal15@gmail.com'); b.textContent = 'Email copied'; } catch { b.textContent = 'Select the address above'; }
  setTimeout(() => b.textContent = 'Copy email', 2200);
});

/* Panels play once, when they come into view */
const watch = (els, o) => { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), o); els.forEach(x => io.observe(x)); };
$$('.bars i').forEach((b,i) => b.style.setProperty('--n', i));
watch($$('.demo'), { threshold:.55 });

if (!still) {
  /* Hold each heading's final height, so the change of weight never moves the page */
  const heads = $$('.big');
  document.fonts.ready.then(() => { heads.forEach(b => { b.classList.add('in'); b.style.transition = 'none'; });
    const hs = heads.map(b => b.offsetHeight); heads.forEach((b,i) => { b.style.height = hs[i]+'px'; b.classList.remove('in'); b.offsetWidth; b.style.transition = ''; });
    watch(heads, { rootMargin:'0px 0px -12% 0px' }); });
  let wide = innerWidth;
  addEventListener('resize', () => { if (innerWidth !== wide) { wide = innerWidth; heads.forEach(b => b.style.height = ''); } });

  /* Covered cards ease back a little */
  const cards = $$('.work article'); cards.forEach((c,i) => c.style.setProperty('--i', i));
  let due = false;
  const stack = () => { due = false; const pinned = getComputedStyle(cards[0]).position === 'sticky', ys = cards.map(c => c.getBoundingClientRect().top), h = cards[0].offsetHeight;
    cards.forEach((c,i) => { const over = pinned && i < cards.length-1 ? Math.min(1, Math.max(0, 1 - (ys[i+1]-ys[i])/h)) : 0;
      c.style.scale = over ? 1 - over*.05 : ''; c.style.setProperty('--dim', over*.55); }); };
  const ask = () => { if (!due) { due = true; requestAnimationFrame(stack); } };
  addEventListener('scroll', ask, { passive:true }); addEventListener('resize', ask); stack();

  /* The name: letters near the pointer widen, and the rest make room */
  const name = $('h1'), ls = $$('h1 i'), now = ls.map(() => 0); let at = null, live = false;
  const wave = () => {
    let moving = false;
    const xs = ls.map(l => l.offsetLeft + l.offsetWidth/2), w = name.offsetWidth;
    ls.forEach((l,i) => { const to = at === null ? 0 : Math.exp(-(((xs[i]-at)/(w*.13))**2)); now[i] += (to-now[i])*.11; if (Math.abs(to-now[i]) > .002) moving = true; });
    const mean = now.reduce((a,b) => a+b)/now.length;
    ls.forEach((l,i) => { l.style.fontStretch = Math.max(62, Math.min(118, 75 + (now[i]-mean)*(now[i] > mean ? 46 : 62)))+'%'; });
    if (moving) requestAnimationFrame(wave); else { live = false; if (at === null) ls.forEach(l => l.style.fontStretch = ''); }
  };
  const go = x => { at = x; if (!live) { live = true; requestAnimationFrame(wave); } };
  if (matchMedia('(hover: hover)').matches) { name.addEventListener('pointermove', e => go(e.clientX - name.getBoundingClientRect().left)); name.addEventListener('pointerleave', () => go(null)); }
  /* One ripple across the name once the page is ready */
  window.ripple = () => { const t0 = performance.now(), w = name.offsetWidth; const run = t => { const k = (t-t0)/1300; if (k < 1) { go(w*(k*1.3-.15)); requestAnimationFrame(run); } else go(null); }; requestAnimationFrame(run); };

  /* A mouse wheel moves in steps, so ease between them. Trackpads and touch are already smooth. */
  let goal = 0, pos = 0, rolling = false;
  const roll = () => { if (Math.abs(scrollY-pos) > 3) { rolling = false; return; } pos += (goal-pos)*.13; if (Math.abs(goal-pos) < .6) { pos = goal; rolling = false; } scrollTo({ top:pos, behavior:'instant' }); if (rolling) requestAnimationFrame(roll); };
  addEventListener('wheel', e => {
    if (e.ctrlKey || e.shiftKey || e.deltaX || viewer.open || e.defaultPrevented || e.deltaMode !== 0 || Math.abs(e.deltaY) < 90) { rolling = false; return; }
    e.preventDefault(); if (!rolling) goal = pos = scrollY;
    goal = Math.max(0, Math.min(root.scrollHeight-innerHeight, goal + e.deltaY));
    if (!rolling) { rolling = true; requestAnimationFrame(roll); }
  }, { passive:false });
  ['pointerdown','keydown','touchstart'].forEach(x => addEventListener(x, () => rolling = false, { passive:true }));
}

/* Opening */
if (root.classList.contains('intro')) {
  const parts = $$('[data-b]').sort((a,b) => a.dataset.b - b.dataset.b).filter(p => p.getBoundingClientRect().top < innerHeight - 40);
  const team = [['Layout agent','#ffffff'],['Type agent','#97a5ff'],['Photo agent','#ffd84d'],['Facts agent','#5be3a8']].map(([name,c],i) => {
    const el = document.createElement('div'); el.className = 'agent'; el.setAttribute('aria-hidden','true'); el.style.setProperty('--c', c);
    el.innerHTML = `<svg viewBox="0 0 22 22"><path d="M2 2 20 9 12 12 9 20z" fill="${c}"/></svg><span>${name}</span>`;
    el.style.transform = `translate(${innerWidth*(.2+.2*i)}px,${innerHeight+40}px)`; document.body.append(el); return el;
  });
  const who = { 1:0, 2:1, 3:1, 4:1, 5:2, 6:0, 7:3 };
  const bar = document.createElement('div'); bar.className = 'build';
  bar.innerHTML = '<span>Four agents are building this page</span><button type="button">Skip</button>'; document.body.append(bar);
  const timers = [];
  let over = false;
  const end = () => {
    if (over) return; over = true; ripple(); timers.forEach(clearTimeout); root.classList.remove('intro');
    try { sessionStorage.seen = 1; } catch {}
    team.forEach(t => t.style.opacity = 0); bar.remove(); setTimeout(() => team.forEach(t => t.remove()), 500);
    ['wheel','touchmove','keydown'].forEach(x => removeEventListener(x, end));
  };
  bar.querySelector('button').addEventListener('click', end);
  ['wheel','touchmove','keydown'].forEach(x => addEventListener(x, end, { passive:true }));
  parts.forEach((p,i) => {
    const t = 250 + i*330, a = team[who[p.dataset.b]];
    timers.push(setTimeout(() => { const r = p.getBoundingClientRect(); a.style.transform = `translate(${Math.min(innerWidth-150, r.left + r.width*.62)}px,${Math.min(innerHeight-90, r.top + r.height*.55)}px)`; }, t));
    timers.push(setTimeout(() => p.classList.add('on'), t + 480));
  });
  timers.push(setTimeout(end, 250 + parts.length*330 + 700));
}
else if (!still && !location.hash) document.fonts.ready.then(() => ripple());
