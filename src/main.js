import { featured, more, groups } from './data.js';
const $ = s => document.querySelector(s), still = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Main projects: each system drawn as a 3D stack of its real layers */
$('#featured').innerHTML = featured.map(p => `
  <article class="project" id="${p.id}">
    <div class="about">
      <h3>${p.name}</h3><p class="note">${p.note}</p><p class="text">${p.text}</p>
      <p class="tech">${p.tech.join(', ')}</p>
      ${p.link ? `<a class="link" href="${p.link}" target="_blank" rel="noopener">See the code<span class="sr"> for ${p.name}</span></a>` : ''}
    </div>
    <div class="system" style="--n:${p.layers.length}">
      <div class="stage" aria-hidden="true"><div class="stack">${p.layers.map((_,i) => `<i style="--i:${i}"></i>`).join('')}</div></div>
      <ol>${p.layers.map(([a,b]) => `<li><b>${a}</b><span>${b}</span></li>`).join('')}</ol>
    </div>
  </article>`).join('');
const open = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('open'); open.unobserve(e.target); } }), { threshold:.45 });
document.querySelectorAll('.system').forEach(s => {
  open.observe(s);
  const plates = s.querySelectorAll('i'), rows = s.querySelectorAll('li');
  rows.forEach((r,i) => {
    const set = v => { r.classList.toggle('lit', v); plates[i].classList.toggle('lit', v); };
    r.addEventListener('pointerenter', () => set(true)); r.addEventListener('pointerleave', () => set(false));
  });
});

/* Tools filter the full project list */
const all = [...featured.map(p => ({ ...p, text:p.note, href:'#'+p.id })), ...more];
$('#tools').innerHTML = groups.map(([g,ts]) => `<div class="group"><h3>${g}</h3><div>${ts.map(t => `<button type="button" aria-pressed="false">${t}</button>`).join('')}</div></div>`).join('');
$('#list').innerHTML = all.map(p => {
  const act = p.link ? `<a class="link" href="${p.link}" target="_blank" rel="noopener">${p.tag==='PyPI' ? 'PyPI' : 'Code'}<span class="sr"> for ${p.name}</span></a>`
    : p.href ? `<a class="link" href="${p.href}">Above<span class="sr">: ${p.name}</span></a>` : p.tag ? `<span class="tag">${p.tag}</span>` : '';
  return `<li><h3>${p.name}</h3><p>${p.text}</p><p class="tech">${p.tech.map(t => `<span>${t}</span>`).join(', ')}</p><div class="act">${act}</div></li>`;
}).join('');
const rows = [...document.querySelectorAll('#list > li')], btns = [...document.querySelectorAll('#tools button')];
function pick(tool) {
  btns.forEach(b => b.setAttribute('aria-pressed', b.textContent === tool));
  let n = 0;
  rows.forEach((r,i) => {
    const hit = !tool || all[i].tech.includes(tool); r.hidden = !hit; n += hit;
    r.querySelectorAll('.tech span').forEach(s => s.classList.toggle('lit', s.textContent === tool));
  });
  $('#count').textContent = tool ? `${n} ${n===1?'project uses':'projects use'} ${tool}` : `All ${all.length} projects`;
  $('#clear').hidden = !tool;
}
btns.forEach(b => b.addEventListener('click', () => pick(b.getAttribute('aria-pressed')==='true' ? null : b.textContent)));
$('#clear').addEventListener('click', () => pick(null)); pick(null);

/* Copy email */
$('#copy').addEventListener('click', async e => {
  const b = e.currentTarget;
  try { await navigator.clipboard.writeText('rdraundal15@gmail.com'); b.textContent = 'Email copied'; }
  catch { b.textContent = 'Select the address to copy it'; }
  setTimeout(() => b.textContent = 'Copy email', 2200);
});

/* 3D hero. If WebGL is missing, the plain photo stays. */
import('./scene.js').then(m => m.startScene($('.hero'), $('#scene'), $('#portrait'), still))
  .then(() => $('.hero').classList.add('live')).catch(() => {});
