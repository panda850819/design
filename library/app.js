const main = document.getElementById('main'), esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;'), $ = (s, r = main) => r.querySelector(s), $$ = (s, r = main) => [...r.querySelectorAll(s)];
const show = (box, i, good) => { box.innerHTML = ''; box.style.setProperty('--bg', i.bg); i.mount(box, good); };
const go = h => location.hash = h;
const SEG = '<div class="seg r" role="group" aria-label="Version"><button data-g="">Before</button><button data-g="1">After</button></div>';
function bindSeg(i, note) {
  const set = g => { show($('.stage'), i, g); $('.seg').classList.toggle('r', g); $$('.seg button').forEach(b => b.setAttribute('aria-pressed', !!b.dataset.g === g)); note.textContent = g ? i.good : i.bad; };
  $$('.seg button').forEach(b => b.onclick = () => set(!!b.dataset.g)); set(true);
}
const MODELS = { opus: 'Claude Opus 5.6', gemini: 'Gemini Helium' };
function test(i) {
  const t = i.test && RESULTS[i.test.brief];
  if (!t) return '<section class="wide"><h3>Test result</h3><p>Not run yet. The After version above was written by hand.</p></section>';
  const n = t.checks.length, cell = runs => `<td>${runs.map(r => `<a href="exam/runs/${r.name}.html" target="_blank" rel="noopener" aria-label="${r.score} of ${n}, open this result"${r.score < n ? ` class="miss" title="Missed: ${r.lost.join(', ')}"` : ''}>${r.score}</a>`).join('')}</td>`;
  const lost = Object.keys(MODELS).flatMap(m => ['none', 'skill'].flatMap(a => t[m][a].filter(r => r.lost.length).map(r => `<li>${MODELS[m]}, ${a === 'skill' ? 'with the skill' : 'on its own'}: missed “${r.lost.join('”, “')}”</li>`)));
  return `<section class="wide test"><h3>Test result</h3><p>${i.test.verdict}</p><table><thead><tr><th scope="col">Checks passed, out of ${n}</th><th scope="col">On its own</th><th scope="col">With the skill</th></tr></thead><tbody>${Object.keys(MODELS).map(m => `<tr><th scope="row">${MODELS[m]}</th>${cell(t[m].none)}${cell(t[m].skill)}</tr>`).join('')}</tbody></table>
  <p class="fine">Every number opens the page that model wrote. Three runs each is a small sample. The After version above was written by hand. <a href="${i.test.how}">How the test works</a></p><details><summary>What the lower scores missed</summary><ul>${lost.join('')}</ul></details></section>`;
}
const views = {
  gallery() {
    main.innerHTML = `<section class="hero"><div><h2>Design <em>Library</em></h2><p>Small interface details you can touch, and the skill behind each one.</p></div><div class="shelf">${ITEMS.map((i, n) => `<a class="book" href="#item/${i.id}" style="--n:${n};--c:${i.c};--k:${i.k};--w:${i.w};--h:${i.h};--art:${i.art}"><span>${i.name}</span></a>`).join('')}</div></section><div class="gallery">${ITEMS.map(i => `<article style="--span:${i.span}"><div class="stage"></div><button class="cap" data-id="${i.id}"><b>${i.name}</b><span>${i.skill}</span></button></article>`).join('')}</div>`;
    $$('.stage').forEach((s, n) => show(s, ITEMS[n], true)); $$('.cap').forEach(b => b.onclick = () => go('item/' + b.dataset.id));
  },
  index() {
    main.innerHTML = `<div class="index"><ul>${[...new Set(ITEMS.map(i => i.group))].map(g => `<li style="margin-bottom:36px"><h2>${g}</h2><ul>${ITEMS.filter(i => i.group === g).map(i => `<li><button data-id="${i.id}">${i.issue}</button></li>`).join('')}</ul></li>`).join('')}</ul><div class="view"><div class="stage"></div><div class="under"><div><p aria-live="polite"></p><a class="go">How it works</a></div>${SEG}</div></div></div>`;
    const pick = id => { const i = ITEMS.find(x => x.id === id); $$('[data-id]').forEach(b => b.setAttribute('aria-pressed', b.dataset.id === id)); $('.go').href = '#item/' + id; bindSeg(i, $('.under p')); };
    $$('[data-id]').forEach(b => b.onclick = () => pick(b.dataset.id)); pick('drawer');
  },
  item(id) {
    const n = Math.max(0, ITEMS.findIndex(x => x.id === id)), i = ITEMS[n], at = k => ITEMS[(n + k + ITEMS.length) % ITEMS.length];
    main.innerHTML = `<div class="one"><div class="top"><div><h2>${i.name}</h2><p class="aka">Also called ${i.aka.toLowerCase()}</p><p class="note" aria-live="polite"></p></div>${SEG}</div><div class="stage"></div>
    <div class="notes">${test(i)}<section><h3>The brief</h3><p>${i.brief}</p></section><section><h3>It passes when</h3><ul>${i.pass.map(x => `<li>${x}</li>`).join('')}</ul></section><section><h3>Use it for</h3><p>${i.use}</p></section><section><h3>Skip it for</h3><p>${i.skip}</p></section><section><h3>How it works</h3><p>${i.how}</p></section><section><h3>Watch out</h3><p>${i.watch}</p></section><pre class="wide" tabindex="0"><code>${esc(i.code)}</code></pre><section><h3>Skill</h3><p><a class="go" style="margin:0" href="${i.href}" target="_blank" rel="noopener">${i.skill}</a></p></section></div>
    <div class="pn"><button data-to="${at(-1).id}">← ${at(-1).name}</button><button data-to="${at(1).id}">${at(1).name} →</button></div></div>`;
    bindSeg(i, $('.note')); $$('[data-to]').forEach(b => b.onclick = () => go('item/' + b.dataset.to));
  },
};
function route() {
  const [v, id] = location.hash.slice(1).split('/'), view = views[v] ? v : 'gallery';
  document.body.className = view === 'gallery' ? 'home' : ''; document.querySelectorAll('.bar0 nav a').forEach(a => a.dataset.v === view ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  views[view](id); scrollTo(0, 0);
}
addEventListener('hashchange', route); addEventListener('DOMContentLoaded', route);
