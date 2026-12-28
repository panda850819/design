// mount(el, good): put the "before" or "after" version of a detail into el, fully working.
const reduce = matchMedia('(prefers-reduced-motion: reduce)'), emil = n => 'https://github.com/emilkowalski/skills/tree/main/skills/' + n;
const html = (el, cls, s) => { el.innerHTML = `<div class="d ${cls}">${s}</div>`; return el.firstChild; };
const REPLAY = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13.5 8A5.5 5.5 0 1 1 11.6 3.8M13.5 1.8v3h-3"/></svg>';
const replay = (el, play) => { const b = document.createElement('button'); b.className = 'again'; b.setAttribute('aria-label', 'Replay'); b.innerHTML = REPLAY; b.onclick = play; el.append(b); play(); };
const redraw = (el, cls, s) => replay(el, () => { el.querySelector('.d')?.remove(); el.insertAdjacentHTML('afterbegin', `<div class="d ${cls}">${s}</div>`); });

function drawer(el, good) {
  const song = (n, a, t, g) => `<div class="track"><i style="--a:linear-gradient(135deg,${g})"></i><div>${n}<small>${a}</small></div><time>${t}</time></div>`;
  const d = html(el, 'drawer', `<div class="phone"><div class="screen"><button class="open">Show queue</button><div class="sheet"><h4>Up next</h4>${song('Slow Harbor', 'Mira Vale', '3:42', '#ffb38a,#e2557a')}${song('Paper Moons', 'The Lanterns', '4:10', '#8ec5fc,#4f6bed')}${song('Night Swim', 'Oda', '2:58', '#0f2027,#2c7a7b')}</div></div></div>`);
  const s = d.querySelector('.sheet'); let y = 0, from = 0, start = null, v = 0, last = 0, lt = 0;
  const H = () => s.offsetHeight - 60, put = (n, tr) => { y = n; s.style.transition = tr; s.style.transform = `translateY(${n}px)`; };
  d.querySelector('.open').onclick = () => put(0, good ? 'transform .42s cubic-bezier(.32,.72,0,1)' : 'transform .6s linear');
  s.onpointerdown = e => { s.setPointerCapture(e.pointerId); if (good) y = new DOMMatrix(getComputedStyle(s).transform).m42; from = y; start = last = e.clientY; lt = e.timeStamp; v = 0; if (good) put(y, 'none'); };
  s.onpointermove = e => {
    if (start === null) return; const n = from + e.clientY - start;
    if (good) { v = (e.clientY - last) / Math.max(e.timeStamp - lt, 8); last = e.clientY; lt = e.timeStamp; put(n < 0 ? n * .2 : n, 'none'); }
    else put(Math.max(0, n), 'transform .4s ease');
  };
  s.onpointerup = s.onpointercancel = e => {
    if (start === null) return; start = null; if (e.timeStamp - lt > 50) v = 0;
    if (!good) return put(y > H() * .6 ? H() + 60 : 0, 'transform .6s linear');
    const close = e.type !== 'pointercancel' && v > -.1 && (v > .5 || y > H() * .45);
    put(close ? H() + 60 : 0, close ? 'transform .3s cubic-bezier(.32,.72,0,1)' : 'transform .4s cubic-bezier(.3,1.2,.5,1)');
  };
}

function dots(cv, good) {
  const c = cv.getContext('2d'), W = Math.round(cv.getBoundingClientRect().width), dpr = Math.min(devicePixelRatio || 1, 2), ENTER = 1500, RIP = 1000;
  let P = [], rip = [], t0 = performance.now(), raf = 0, seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  cv.width = cv.height = W * dpr; c.scale(dpr, dpr);
  const o = Object.assign(document.createElement('canvas'), { width: W, height: W }).getContext('2d');
  o.font = `600 ${W * .98}px Geist,sans-serif`; o.textAlign = 'center'; o.textBaseline = 'middle'; o.fillText('&', W / 2, W * .54);
  const a = o.getImageData(0, 0, W, W).data, s = W / 46;
  for (let y = s / 2; y < W; y += s) for (let x = s / 2; x < W; x += s) {
    const lit = a[((y | 0) * W + (x | 0)) * 4 + 3] > 110, r = rnd() * 6.28, m = lit ? W * (.2 + rnd() * .5) : 0;
    P.push([x, y, x + Math.cos(r) * m, y + Math.sin(r) * m, rnd() * .35, lit ? `hsl(${18 + 34 * x / W + 8 * y / W} 100% ${58 + 8 * y / W}%)` : '#33251a', lit]);
  }
  const draw = now => {
    raf = 0; const p = reduce.matches ? 1 : Math.min(1, (now - t0) / ENTER); rip = rip.filter(r => now - r.t < RIP); c.clearRect(0, 0, W, W);
    for (const [x, y, sx, sy, d, col, lit] of P) {
      const k = 1 - (1 - Math.min(1, Math.max(0, (p - d) / (1 - d)))) ** 3; let X = sx + (x - sx) * k, Y = sy + (y - sy) * k, big = 0;
      for (const r of rip) { const g = (now - r.t) / RIP, dx = x - r.x, dy = y - r.y, q = Math.hypot(dx, dy) || 1, f = (1 - g) * Math.exp(-(((q - g * W) / 24) ** 2)); X += dx / q * f * 14; Y += dy / q * f * 14; big += f; }
      c.fillStyle = !lit && big > .15 ? '#6a4a3a' : col; c.beginPath(); c.arc(X, Y, s * (lit ? .36 : .16) * (1 + big * .7), 0, 6.29); c.fill();
    }
    if ((p < 1 || rip.length) && cv.isConnected) raf = requestAnimationFrame(draw);
  };
  const go = () => { raf = raf || requestAnimationFrame(draw); };
  cv.onpointerdown = e => { const now = performance.now(); if (reduce.matches || (!good && (now - t0 < ENTER || rip.length))) return; const b = cv.getBoundingClientRect(); rip.push({ x: e.clientX - b.left, y: e.clientY - b.top, t: now }); go(); };
  go(); return () => { t0 = performance.now(); rip = []; go(); };
}

const ITEMS = [
{ id: 'drawer', c: '#5b1f45', k: '#ffe3d3', w: 10, h: '92%', span: 7,
  art: 'radial-gradient(120% 26% at 20% 0,#ffb27d,transparent),radial-gradient(140% 34% at 100% 14%,#ff5a63,transparent)',
  bg: 'radial-gradient(70% 80% at 12% 0,#ffb27d,transparent 70%),radial-gradient(70% 90% at 95% 10%,#ff5a63,transparent 70%),radial-gradient(80% 90% at 60% 110%,#2c1259,transparent 75%),#7b2d5e',
  name: 'Drawer', issue: 'Lags behind your finger', group: 'Touch', skill: 'gestures', href: emil('gestures'),
  bad: 'The sheet trails your finger and ignores a quick flick.', good: 'The sheet is your finger. Flick it away, or catch it halfway.',
  brief: 'Build a bottom sheet you can drag down to close.', pass: ['It never trails the finger', 'A flick closes it, a small drag springs back', 'You can grab it while it is closing'],
  aka: 'Bottom sheet, tray', use: 'A short side task on a phone, such as a queue or a filter.', skip: 'Anything people need on screen all the time.',
  test: { brief: 'drawer', how: 'https://github.com/panda850819/design/tree/main/library/exam',
    verdict: 'A clear help for Gemini, a mixed one for Opus. On its own, Gemini switched the sheet off the moment it began to close, so a finger went straight through it. With the skill, all three runs let you catch it. Opus mostly got there alone, and one of its runs with the skill does not move at all when you drag it by touch. A mouse still works.' },
  how: 'While the finger is down there is no animation at all. Motion takes over on release, and it reads the speed of the flick.', watch: 'For a real product, start from a tested drawer library.',
  code: `// Finger down: position is the finger\nonpointermove = e => put(from + e.clientY - start, 'none')\n\n// Released: distance or speed\nconst close = velocity > 0.5 || y > height * 0.45\n\n// Caught mid-flight: start from what is on screen\ny = new DOMMatrix(getComputedStyle(sheet).transform).m42`, mount: drawer },
{ id: 'dots', c: '#121110', k: '#ffb347', w: 7, h: '78%', span: 5,
  art: 'linear-gradient(transparent 26%,#121110 44%),radial-gradient(circle,#ff9d3c 32%,transparent 36%) 50% 24px/9px 9px',
  bg: 'radial-gradient(60% 60% at 50% 50%,#2a1a0e,transparent),#0d0c0c',
  name: 'Dot matrix', issue: 'Ignores taps while moving', group: 'Touch', skill: 'improve-animations', href: emil('improve-animations'),
  bad: 'It makes you wait. Taps are dropped until the motion ends.', good: 'Tap whenever you like. Ripples stack.',
  brief: 'Draw one character out of dots that react to a tap.', pass: ['Taps work during the entrance', 'Nothing runs once it settles', 'Reduced motion shows the finished mark'],
  aka: 'Halftone, dot field', use: 'One mark that deserves a moment.', skip: 'Text that has to be read.',
  how: 'The glyph is drawn off screen, sampled on a grid, and every dot flies home on its own delay.', watch: 'One or two characters at most.',
  code: `// Before: busy, so the tap is lost\nif (moving) return\n\n// After: every tap is a new ripple\nripples.push({ x, y, t: now })\nraf ||= requestAnimationFrame(draw)`,
  mount: (el, g) => { html(el, 'dots', '<canvas role="img" aria-label="An ampersand made of dots"></canvas>'); const cv = el.querySelector('canvas'); let play; document.fonts.load('600 40px Geist').then(() => { if (cv.isConnected) play = dots(cv, g); }); replay(el, () => play && play()); } },
{ id: 'compare', c: '#c7bdf0', k: '#241a52', w: 9, h: '86%', span: 5,
  art: 'linear-gradient(90deg,transparent 50%,#8f7de0 50%)',
  bg: 'radial-gradient(80% 80% at 10% 10%,#efe9ff,transparent),radial-gradient(80% 90% at 100% 100%,#8d7ae0,transparent),#c7bdf0',
  name: 'Before and after', issue: 'The handle is too small to grab', group: 'Touch', skill: 'fixing-accessibility', href: 'https://github.com/ibelick/skills/tree/main/skills/fixing-accessibility',
  bad: 'A one pixel line is the only place to grab, and the keyboard does nothing.', good: 'Drag from anywhere, or use the arrow keys.',
  brief: 'Let people compare two versions of the same screen.', pass: ['Easy to grab with a thumb', 'Arrow keys move it', 'Both versions stay aligned'],
  aka: 'Comparison slider, image compare', use: 'Two versions of the same thing, lined up.', skip: 'Versions with different layouts.',
  how: 'An invisible native range input covers the whole frame, so touch and keyboard come for free.', watch: 'Both layers must be the same size.',
  code: `<input type="range" aria-label="Compare versions"\n  oninput="box.style.setProperty('--x', this.value + '%')">\n\n.after { clip-path: inset(0 calc(100% - var(--x)) 0 0) }`,
  mount: (el, g) => {
    const k = html(el, '', `<div class="cmp ${g ? 'good' : 'bad'}"><section class="v1"><h4>INVOICE!!</h4><div><b>Design review</b><b>$1,200.00</b></div><div><b>Prototype</b><b>$2,400.00</b></div><div><b>Tax</b><b>$180.00</b></div><div class="t"><b>TOTAL DUE:</b><b>$3,780.00</b></div></section><section class="v2" aria-hidden="true"><h4>Invoice 024</h4><p>Due January 15</p><div><span>Design review</span><span>$1,200</span></div><div><span>Prototype</span><span>$2,400</span></div><div><span>Tax</span><span>$180</span></div><div class="t"><span>Total</span><span>$3,780</span></div></section><div class="h"></div>${g ? '<input type="range" min="0" max="100" value="56" aria-label="Compare versions">' : ''}</div>`).firstChild;
    if (g) return k.querySelector('input').oninput = e => k.style.setProperty('--x', e.target.value + '%');
    const h = k.querySelector('.h'); h.onpointerdown = e => h.setPointerCapture(e.pointerId);
    h.onpointermove = e => { if (!h.hasPointerCapture(e.pointerId)) return; const r = k.getBoundingClientRect(); k.style.setProperty('--x', Math.max(0, Math.min(100, (e.clientX - r.left) / r.width * 100)) + '%'); }; } },
{ id: 'menu', c: '#1d4a3a', k: '#e6f0d8', w: 12, h: '100%', span: 7,
  art: 'repeating-linear-gradient(#e6f0d8 0 2px,transparent 2px 12px) 50% 26px/44% 62px no-repeat',
  bg: 'radial-gradient(70% 80% at 85% 0,#86b48a,transparent),radial-gradient(80% 80% at 0 100%,#0d2b22,transparent),#2a5f4a',
  name: 'Menu highlight', issue: 'Hover feels slow', group: 'Motion', skill: 'emil-design-eng', href: emil('emil-design-eng'),
  bad: 'Every row fades on its own for 0.7 seconds and leaves a trail.', good: 'One highlight glides from row to row in 0.2 seconds.',
  brief: 'Give a short menu a hover state.', pass: ['Done in under 0.3 seconds', 'Keyboard focus moves it too', 'Nothing shifts'],
  aka: 'Sliding hover, moving pill', use: 'A short menu people scan with a mouse.', skip: 'Long lists, or touch only screens.',
  how: 'There is a single highlight. It moves with transform, so the page never has to lay out again.', watch: 'It suits short lists. Long lists feel busy.',
  code: `row.onpointerenter = row.onfocus = () => {\n  highlight.style.height = row.offsetHeight + 'px'\n  highlight.style.transform =\n    \`translateY(\${row.offsetTop}px)\`\n}`,
  mount: (el, g) => {
    const m = html(el, '', `<div class="menu ${g ? 'good' : 'bad'}">${g ? '<div class="hl"></div>' : ''}${[['Guji, Ethiopia', '$19'], ['Huila, Colombia', '$17'], ['Nyeri, Kenya', '$22'], ['Alishan, Taiwan', '$26'], ['Tarrazú, Costa Rica', '$18']].map(([a, b]) => `<button>${a}<span>${b}</span></button>`).join('')}</div>`).firstChild, hl = m.querySelector('.hl');
    m.querySelectorAll('button').forEach((b, i) => { const on = () => { hl.style.height = b.offsetHeight + 'px'; hl.style.transform = `translateY(${b.offsetTop}px)`; hl.style.opacity = 1; };
      if (g) { b.onpointerenter = b.onfocus = b.onclick = on; if (i === 3) on(); } else b.onclick = () => { m.querySelector('.on')?.classList.remove('on'); b.classList.add('on'); }; }); } },
{ id: 'loop', c: '#a9c8f5', k: '#14264d', w: 8, h: '82%', span: 7,
  art: 'radial-gradient(ellipse 15px 9px,transparent 84%,#e8552d 90% 100%,transparent 104%) 50% 24px/40px 30px no-repeat',
  bg: 'radial-gradient(80% 70% at 80% 0,#fff,transparent),radial-gradient(90% 90% at 0 100%,#7ea9ee,transparent),#b9d3f8',
  name: 'Hand-drawn loop', issue: 'The animation drags on', group: 'Motion', skill: 'improve-animations', href: emil('improve-animations'),
  bad: 'A constant 3 second draw. It feels like loading.', good: 'Fast start, soft landing, done in under a second.',
  brief: 'Emphasise one word in a headline, using motion only.', pass: ['Over within one second', 'Never touches the next word', 'The text stays selectable'],
  aka: 'Annotation, marker circle', use: 'The one word the page is about.', skip: 'More than one word per page.',
  how: 'The path length is set to 1, then the dash offset runs from 1 to 0.', watch: 'One loop per page. Check it at phone width.',
  code: `<path pathLength="1" d="…" />\n\npath {\n  stroke-dasharray: 1;\n  animation: draw .8s cubic-bezier(.23,1,.32,1) both;\n}\n@keyframes draw { from { stroke-dashoffset: 1 } }`,
  mount: (el, g) => redraw(el, 'loop', `<p class="line ${g ? '' : 'bad'}">Make hard things<br>look<span>easy<svg viewBox="0 0 200 80" preserveAspectRatio="none" aria-hidden="true"><path vector-effect="none" pathLength="1" d="M150 10C108 1 34 5 13 33c-16 25 34 41 88 39 58-2 92-22 82-44C172 7 124 3 82 9"/></svg></span></p>`) },
{ id: 'digits', c: '#2437a8', k: '#e9ecff', w: 11, h: '95%', span: 5,
  art: 'repeating-linear-gradient(90deg,#e9ecff 0 1px,transparent 1px 7px) 50% 0/56% 64px no-repeat',
  bg: 'radial-gradient(80% 80% at 20% 0,#6d86ff,transparent),radial-gradient(80% 80% at 100% 100%,#0d1650,transparent),#2437a8',
  name: 'Rolling number', issue: 'Everything moves at once', group: 'Motion', skill: 'choreograph', href: emil('choreograph'),
  bad: 'Number and label fade in together. Nothing leads.', good: 'Digits land one after another, then the label follows.',
  brief: 'Reveal one important number.', pass: ['There is a clear order', 'Your eye ends on the number', 'It settles in about a second'],
  aka: 'Odometer, slot counter', use: 'A total the reader has been waiting for.', skip: 'Numbers that change every second.',
  how: 'Each digit is a tall column that rolls to its value. A small delay between columns sets the order.', watch: 'Use it for one number, not a whole dashboard.',
  code: `.column { animation: roll .9s var(--ease-out) var(--delay) both }\n.label  { animation: rise .5s var(--ease-out) .55s both }\n\n@keyframes roll { from { transform: none } }`,
  mount: (el, g) => redraw(el, 'num', `<div><div class="big ${g ? 'good' : 'bad'}" role="img" aria-label="1,284">${[...'1284'].map((n, i) => `${i === 1 ? '<span aria-hidden="true">,</span>' : ''}<div class="col" aria-hidden="true"><div style="--n:${n};--dl:${i * 70}ms">${[0,1,2,3,4,5,6,7,8,9].map(x => `<i>${x}</i>`).join('')}</div></div>`).join('')}</div><p>cups served this month</p></div>`) },
{ id: 'place', c: '#f0a06a', k: '#4a1f0c', w: 9, h: '74%', span: 5,
  art: 'radial-gradient(circle,#fff0c2 13px,transparent 14px) 50% 20px/40px 40px no-repeat',
  bg: 'radial-gradient(90% 80% at 80% 0,#ffe2b3,transparent),radial-gradient(90% 80% at 0 100%,#d9653b,transparent),#f0a06a',
  name: 'Place card', issue: 'Cramped, and it overflows', group: 'Layout', skill: 'break-ui', href: emil('break-ui'),
  bad: 'Real data arrives: a long name and a missing price. The card falls apart.', good: 'Long names wrap, groups breathe, and gaps are named.',
  brief: 'Lay out a café card using the worst data you have.', pass: ['Long names stay inside', 'Missing data is said out loud', 'You find the minimum spend at a glance'],
  aka: 'Listing card, result card', use: 'Items people compare side by side.', skip: 'A single item with a page of its own.',
  test: { brief: 'place-card', how: 'https://github.com/panda850819/design/tree/main/library/exam',
    verdict: 'Some help for Gemini, none needed for Opus. On its own, Gemini left an empty list blank every time. With the skill it passed every check, three times out of three. Opus passed everything either way, so this test is too easy to say more.' },
  how: 'Group with distance first. Reach for size and weight only after that.', watch: 'Test with plausible bad data, not random letters.',
  code: `h4     { overflow-wrap: anywhere; text-wrap: balance }\n.where { margin: 3px 0 14px }  /* belongs to the name */\ndl     { display: grid; gap: 5px 18px }\n\nconst spend = place.minimum ?? 'Not listed'`,
  mount: (el, g) => html(el, '', `<div class="place ${g ? 'good' : 'bad'}"><div class="pic"></div><div class="in"><h4>The Corner House Coffee Roasters and Reading Room</h4>${g ? '<p class="where">Zhongshan, 6 min walk</p><dl><dt>Stay</dt><dd>90 min on weekends</dd><dt>Minimum</dt><dd>Not listed</dd><dt>Power</dt><dd>Window seats</dd></dl>' : 'Zhongshan, 6 min walk Stay:90 min on weekends Minimum:<br>Power:Window seats'}</div></div>`) },
{ id: 'button', c: '#e5a3b4', k: '#3d1524', w: 8, h: '84%', span: 7,
  art: 'radial-gradient(circle,#3d1524 6px,transparent 7px) 50% 24px/40px 20px no-repeat',
  bg: 'radial-gradient(80% 80% at 100% 0,#ffe9ec,transparent),radial-gradient(90% 90% at 0 100%,#d0768f,transparent),#eab4c1',
  name: 'Status button', issue: 'The layout jumps', group: 'Layout', skill: 'fix-layout-shift', href: emil('fix-layout-shift'),
  bad: 'The button resizes with every label and shoves the text beside it.', good: 'The widest label sets the width. Only the words move.',
  brief: 'Make a send button that shows its progress.', pass: ['Nothing beside it moves', 'Screen readers hear one label', 'The longest label fits'],
  aka: 'Stateful button, loading button', use: 'Actions that take a second and then finish.', skip: 'Actions that finish at once.',
  how: 'All labels sit in the same grid cell, so the cell is always as wide as the longest one.', watch: 'Keep the labels close in length.',
  code: `.button       { display: grid; overflow: hidden }\n.button i     { grid-area: 1 / 1; opacity: 0 }\n.button i.on  { opacity: 1; transform: none }\n.button i.off { transform: translateY(-14px) }`,
  mount: (el, g) => {
    const L = ['Send invite', 'Sending…', 'Sent'], d = html(el, '', `<div class="bar"><button class="send ${g ? 'good' : ''}">${g ? L.map((x, i) => `<i class="${i ? '' : 'on'}"${i ? ' aria-hidden="true"' : ''}>${x}</i>`).join('') : L[0]}</button><span>to 3 people</span></div>`), b = d.querySelector('button'), is = b.querySelectorAll('i'); let n = 0, t;
    const to = k => { const p = n; n = k; if (!g) return b.textContent = L[n]; is.forEach((x, i) => { x.className = i === n ? 'on' : i === p ? 'off' : ''; i === n ? x.removeAttribute('aria-hidden') : x.setAttribute('aria-hidden', 'true'); }); };
    b.onclick = () => { if (n) return; to(1); clearTimeout(t); t = setTimeout(() => { to(2); t = setTimeout(() => to(0), 1600); }, 1100); }; } },
];
