import { featured, jobs, more, groups } from './data.js?v=8';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], root = document.documentElement;
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
root.classList.add('js');

/* Tools filter the project list */
const all = [...[...jobs, ...featured].map(p => ({ ...p, text:p.note, href:'#'+p.id })), ...more];
$('#chips').innerHTML = groups.map(([g,t]) => `<div class="group"><h3>${g}</h3><div>${t.map(x => `<button type="button" aria-pressed="false">${x}</button>`).join('')}</div></div>`).join('');
$('#list').innerHTML = all.map(p => {
  const act = p.link ? `<a class="link" href="${p.link}" target="_blank" rel="noopener">${p.tag==='PyPI'?'PyPI':'Code'}<span class="sr"> for ${p.name}</span></a>`
    : p.href ? `<a class="link" href="${p.href}">Details<span class="sr"> for ${p.name}</span></a>` : (p.tag || '');
  return `<li><h3>${p.name}</h3><p>${p.text}</p><p class="tech">${p.tech.map(t => `<span>${t}</span>`).join(', ')}</p><div class="act">${act}</div></li>`;
}).join('');
const rows = $$('#list > li'), chips = $$('#chips button');
function pick(tool) {
  let n = 0;
  chips.forEach(b => b.setAttribute('aria-pressed', b.textContent === tool));
  rows.forEach((r,i) => {
    const hit = !tool || all[i].tech.includes(tool); r.hidden = !hit; n += hit;
    r.querySelectorAll('.tech span').forEach(s => s.classList.toggle('lit', s.textContent === tool));
  });
  $('#count').textContent = tool ? `${n} ${n===1?'project uses':'projects use'} ${tool}` : `All ${all.length} projects`;
  $('#clear').hidden = !tool;
}
chips.forEach(b => b.addEventListener('click', () => pick(b.getAttribute('aria-pressed')==='true' ? null : b.textContent)));
$('#clear').addEventListener('click', () => pick(null)); pick(null);

$('#copy').addEventListener('click', async e => {
  const b = e.currentTarget;
  try { await navigator.clipboard.writeText('rdraundal15@gmail.com'); b.textContent = 'Email copied'; } catch { b.textContent = 'Select the address above'; }
  setTimeout(() => b.textContent = 'Copy email', 2200);
});

/* Strix bars grow when they come into view */
const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); } }), { threshold:.4 });
$$('.bars').forEach(b => seen.observe(b));

/* Cards lean a few degrees toward the mouse */
if (!still && matchMedia('(hover: hover)').matches) $$('.tilt').forEach(c => {
  const max = c.matches('.card') ? 7 : 2.5;
  c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect();
    c.style.setProperty('--ry', ((e.clientX-r.left)/r.width-.5)*max+'deg'); c.style.setProperty('--rx', -((e.clientY-r.top)/r.height-.5)*max+'deg'); });
  c.addEventListener('pointerleave', () => { c.style.removeProperty('--rx'); c.style.removeProperty('--ry'); });
});

/* Opening */
if (root.classList.contains('intro')) {
  const parts = $$('[data-b]').sort((a,b) => a.dataset.b - b.dataset.b).filter(p => p.getBoundingClientRect().top < innerHeight - 40);
  const team = [['Layout agent','#ffffff'],['Type agent','#97a5ff'],['Photo agent','#ffd84d'],['Projects agent','#5be3a8']].map(([name,c],i) => {
    const el = document.createElement('div'); el.className = 'agent'; el.setAttribute('aria-hidden','true'); el.style.setProperty('--c', c);
    el.innerHTML = `<svg viewBox="0 0 22 22"><path d="M2 2 20 9 12 12 9 20z" fill="${c}"/></svg><span>${name}</span>`;
    el.style.transform = `translate(${innerWidth*(.2+.2*i)}px,${innerHeight+40}px)`; document.body.append(el); return el;
  });
  const who = { 1:0, 2:1, 3:1, 4:1, 5:2, 6:1, 7:3, 8:0, 9:3, 10:3 };
  const bar = document.createElement('div'); bar.className = 'build';
  bar.innerHTML = '<span>Four agents are building this page</span><button type="button">Skip</button>'; document.body.append(bar);
  const timers = [];
  let over = false;
  const end = () => {
    if (over) return; over = true; timers.forEach(clearTimeout); root.classList.remove('intro');
    try { sessionStorage.seen = 1; } catch {}
    team.forEach(t => t.style.opacity = 0); bar.remove(); setTimeout(() => team.forEach(t => t.remove()), 500);
    ['wheel','touchmove','keydown'].forEach(x => removeEventListener(x, end));
  };
  bar.querySelector('button').addEventListener('click', end);
  ['wheel','touchmove','keydown'].forEach(x => addEventListener(x, end, { passive:true }));
  parts.forEach((p,i) => {
    const t = 250 + i*430, a = team[who[p.dataset.b]];
    timers.push(setTimeout(() => { const r = p.getBoundingClientRect(); a.style.transform = `translate(${Math.min(innerWidth-150, r.left + r.width*.62)}px,${Math.min(innerHeight-90, r.top + r.height*.55)}px)`; }, t));
    timers.push(setTimeout(() => p.classList.add('on'), t + 480));
  });
  timers.push(setTimeout(end, 250 + parts.length*430 + 700));
}
