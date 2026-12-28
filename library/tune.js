// One thing at a time: the same content, one value to drag. draw(stage, v) paints it, say(v) judges it.
const lum = h => { const c = [0, 2, 4].map(i => parseInt(h.slice(i + 1, i + 3), 16) / 255).map(x => x <= .04045 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + .05) / (y + .05); };
const grey = v => '#' + Math.round(v).toString(16).padStart(2, '0').repeat(3);
const SETS = [['Sea salt', ['#dff1f5', '#9fd3df', '#4b9fb8', '#1f6684', '#143a52']], ['Persimmon', ['#fbe6c8', '#f6b678', '#e97b45', '#b8452b', '#6d241f']], ['Moss', ['#ecefd9', '#c3cf9f', '#8aa36b', '#4f7350', '#23443a']]];
const HEART = '<svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="M10 16.5S3 12.6 3 7.8A3.8 3.8 0 0 1 10 5.9a3.8 3.8 0 0 1 7 1.9c0 4.8-7 8.7-7 8.7Z"/></svg>';

const TUNE = [
{ id: 'less', name: 'Take away', span: 7, min: 0, max: 5, step: 1, start: 0, unit: v => v === 1 ? '1 thing removed' : `${v} things removed`,
  html: `<div class="poster"><div class="rays"></div><b class="star s1">✦</b><b class="star s2">✦</b><b class="star s3">✧</b><span class="badge">Limited event</span><div class="sun"></div><h3>Winter<br>Tea</h3><p class="when">21 December, 4 pm</p><p class="blurb">An unforgettable journey of warmth, flavour and connection</p></div>`,
  draw: (s, v) => { s.firstChild.dataset.n = v; for (let i = 1; i <= 5; i++) s.firstChild.classList.toggle('x' + i, v >= i); },
  say: v => ['Everything asks to be looked at, so nothing is.', 'The sparkles are gone. Did you miss them?', 'No badge, no slogan. The date is easier to find.', 'The glow is gone, and the letters got sharper.', 'The gradient is gone. The sun has the colour to itself.', 'One thing to look at, and room around it.'][v] },
{ id: 'scale', name: 'Size', span: 5, min: 1, max: 6, step: .1, start: 1.3, unit: v => `${v.toFixed(1)} to 1`,
  html: `<div class="ticket"><strong>18:40</strong><span>Osaka to Beppu</span><small>Pier 3, boards 30 minutes before</small></div>`,
  draw: (s, v) => s.style.setProperty('--t', `${16 * v}px`),
  say: v => v < 1.8 ? 'Three lines, all the same volume.' : v < 3.4 ? 'You can tell which one is the title.' : 'You know when to leave before you start reading.' },
{ id: 'gap', name: 'Distance', span: 5, min: 4, max: 32, step: 1, start: 4, unit: v => `${v} px between sets`,
  html: `<div class="sets">${SETS.map(([, c]) => `<div><div class="sw">${c.map(x => `<i style="background:${x}"></i>`).join('')}</div><div class="hx">${c.map(x => `<span>${x.slice(1)}</span>`).join('')}</div></div>`).join('')}</div>`,
  draw: (s, v) => s.style.setProperty('--gap', v + 'px'),
  say: v => v < 10 ? 'Does the code belong to the colour above it, or below?' : v < 18 ? 'It starts to sort itself out.' : 'No lines and no boxes. Distance did the grouping.' },
{ id: 'tap', name: 'Tap area', span: 7, min: 20, max: 56, step: 1, start: 20, unit: v => `${v} px`,
  html: `<div class="rows">${SETS.map(([n, c]) => `<div><span>${n}</span><div class="sw">${c.map(x => `<i style="background:${x}"></i>`).join('')}</div><button aria-label="Save ${n}" aria-pressed="false">${HEART}</button></div>`).join('')}</div>`,
  draw: (s, v) => { s.style.setProperty('--hit', v + 'px'); s.querySelectorAll('button').forEach(b => b.onclick = () => b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true')); },
  say: v => v < 32 ? 'There is almost nothing to hit around the heart. Try it with your thumb.' : v < 44 ? 'Better, but you still have to aim.' : 'The heart looks the same. Your thumb stops missing.' },
{ id: 'lead', name: 'Line height', span: 7, min: 1, max: 2.6, step: .05, start: 1, unit: v => v.toFixed(2),
  html: `<p class="prose">The ferry left at twenty to seven. By the time the harbour lights went small, most people had gone below to eat, and the deck belonged to a man with a radio and two children counting buoys. Nobody was in a hurry. The sea did the only moving that needed to be done.</p>`,
  draw: (s, v) => s.style.setProperty('--lh', v),
  say: v => v < 1.3 ? 'Your eye lands on the wrong line on the way back.' : v < 1.75 ? 'You stopped noticing it. That is the goal.' : 'Now it is a list of lines, not a paragraph.' },
{ id: 'contrast', name: 'Contrast', span: 5, min: 0, max: 160, step: 1, start: 10, unit: v => `${(Math.floor(ratio(grey(200 - v), '#ffffff') * 10) / 10).toFixed(1)} to 1`,
  html: `<div class="note"><b>Allergies</b><p>Contains nuts and milk. Ask us before you order if you are not sure.</p></div>`,
  draw: (s, v) => s.style.setProperty('--ink2', grey(200 - v)),
  say: v => { const r = ratio(grey(200 - v), '#ffffff'); return r < 3 ? 'Elegant, until someone reads it outdoors.' : r < 4.5 ? 'Fine for a headline, too faint for this.' : 'Quiet, and still readable in the sun.'; } },
];
views.tune = () => {
  main.innerHTML = `<section class="lead"><h2>One thing <em>at a time</em></h2><p>The same content every time. Drag one value and watch where it starts to work.</p></section><div class="gallery tune">${TUNE.map(t => `<article style="--span:${t.span}" data-t="${t.id}"><div class="stage t-${t.id}">${t.html}</div><div class="ctl"><div class="cap2"><label for="t-${t.id}">${t.name}</label><output for="t-${t.id}"></output></div><input id="t-${t.id}" type="range" min="${t.min}" max="${t.max}" step="${t.step}" value="${t.start}"><p aria-live="polite"></p></div></article>`).join('')}</div><p class="credit">Idea from an <a href="https://x.com/tutuMochi/status/2137183809544319305" target="_blank" rel="noopener">article by tutu</a>. Distance and Tap area are adapted from it. The other examples are our own.</p>`;
  $$('[data-t]').forEach((a, n) => { const t = TUNE[n], r = $('input', a), set = () => { const v = +r.value; t.draw($('.stage', a), v); $('output', a).textContent = t.unit(v); r.setAttribute('aria-valuetext', t.unit(v)); const p = $('.ctl p', a), m = t.say(v); if (p.textContent !== m) p.textContent = m; r.style.setProperty('--p', (v - t.min) / (t.max - t.min)); }; r.oninput = set; set(); });
};
