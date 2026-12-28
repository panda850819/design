// Grades candidates in a real browser (ego-browser nodejs). Names come from GRADE in the header line added by grade.sh.
const URL0 = 'http://localhost:8790/exam/';
const task = await createTaskSpace('設計考試 ' + GRADE[0]);
const page = await task.newPage();
const wait = ms => page.waitForTimeout(ms);
// Some candidates time a drag with e.timeStamp, others with performance.now() or Date.now(). While a touch is handled all three
// read the time of the touch, so a slow computer cannot change a grade.
await page.cdp('Page.enable');
await page.cdp('Page.addScriptToEvaluateOnNewDocument', { source: `(() => {
  const now = performance.now.bind(performance), date = Date.now;
  const touch = () => { const e = window.event; return e && e.isTrusted && /^(pointer|touch)/.test(e.type) ? e.timeStamp : 0; };
  performance.now = () => touch() || now(); Date.now = () => { const t = touch(); return t ? Math.round(performance.timeOrigin + t) : date(); };
})()` });

async function open(path, w = 390, h = 844) {
  await page.cdp('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: true });
  await page.cdp('Emulation.setTouchEmulationEnabled', { enabled: true });
  await page.goto('about:blank');
  await page.goto(URL0 + path + '?' + Math.random());
  await wait(900);
}
const touch = (type, x, y) => page.cdp('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] });
const top = () => page.evaluate(() => document.getElementById('sheet').getBoundingClientRect().top);
const isClosed = () => page.evaluate(() => { const s = document.getElementById('sheet'), r = s.getBoundingClientRect(), c = getComputedStyle(s); return r.top > innerHeight - 130 || c.visibility === 'hidden' || c.display === 'none'; });
// Drag from the top of the sheet by a list of vertical steps.
async function drag(steps, gap, hold = 0) {
  const y0 = (await top()) + 16; let y = y0;
  await touch('touchStart', 195, y);
  for (const s of steps) { y += s; await touch('touchMove', 195, y); if (gap) await wait(gap); }
  if (hold) await wait(hold);
  return y - y0;
}

// A flick is about time, so each event carries its own time stamp, 11 ms apart, however busy the computer is.
const beat = ms => new Promise(r => setTimeout(r, ms));
async function flick(y, steps) {
  const sent = [], t0 = Date.now() / 1000; let n = 0;
  const send = (type, touchPoints) => sent.push(page.cdp('Input.dispatchTouchEvent', { type, touchPoints, timestamp: t0 + .011 * ++n }));
  for (const s of steps) { y += s; send('touchMove', [{ x: 195, y }]); await beat(11); }
  send('touchEnd', []); await Promise.all(sent);
}
// Timing checks run three times and need two passes.
const twice = f => async p => { const t = []; for (let i = 0; i < 3; i++) { t.push(await f(p)); if (t.filter(x => x[0]).length === 2 || t.filter(x => !x[0]).length === 2) break; } const ok = t.filter(x => x[0]).length === 2; return [ok, t.find(x => !!x[0] === ok)[1]]; };

const drawer = {
  async 'Follows the finger'(p) { await open(p); const a = await top(); await drag(Array(12).fill(10), 12, 40); const d = (await top()) - a; await touch('touchEnd'); return [Math.abs(d - 120) <= 14, `finger 120, sheet ${Math.round(d)}`]; },
  async 'A long drag closes it'(p) { await open(p); const h = 844 - (await top()); await drag(Array(16).fill(h * .72 / 16), 16, 150); await touch('touchEnd'); await wait(1000); return [await isClosed(), 'dragged 72%']; },
  async 'The button opens it again'(p) { await open(p); const a = await top(), h = 844 - a; await drag(Array(16).fill(h * .72 / 16), 16, 150); await touch('touchEnd'); await wait(1000); if (!await isClosed()) return [false, 'never closed']; await page.evaluate(() => document.getElementById('open').click()); await wait(1200); return [Math.abs((await top()) - a) <= 3, 'back to start']; },
  async 'A small drag springs back'(p) { await open(p); const a = await top(); await drag(Array(6).fill(10), 16, 200); await touch('touchEnd'); await wait(1100); return [Math.abs((await top()) - a) <= 3, 'dragged 60, rested']; },
  'A quick flick closes it': twice(async p => { await open(p); const y = (await top()) + 16; await touch('touchStart', 195, y); await flick(y, [18, 24, 26, 26]); await wait(1100); return [await isClosed(), 'flicked 94 in 0.05 s']; }),
  'Flicking back up keeps it open': twice(async p => { await open(p); const a = await top(), h = 844 - a; await drag([...Array(14).fill(h * .62 / 14)], 14, 120); const y = a + 16 + h * .62; await flick(y, [-22, -26, -26, -26]); await wait(1100); return [Math.abs((await top()) - a) <= 3, 'down 62%, flicked up']; }),
  async 'Resists past the top'(p) { await open(p); const a = await top(); await drag(Array(10).fill(-10), 12, 40); const d = a - (await top()); await touch('touchEnd'); return [d >= 2 && d <= 60, `finger up 100, sheet ${Math.round(d)}`]; },
  'Can be caught while closing': twice(async p => {
    await open(p); const h = 844 - (await top());
    // In-page, so the catch lands on an exact frame: when a third of the closing trip is done, press on the handle and hold.
    await page.evaluate(() => {
      for (const k of ['setPointerCapture', 'releasePointerCapture']) { const f = Element.prototype[k]; Element.prototype[k] = function (i) { try { f.call(this, i); } catch {} }; }
      const s = document.getElementById('sheet'); window.__log = [];
      window.__arm = () => { const a = s.getBoundingClientRect().top; let hit = 0; const f = () => {
        const t = s.getBoundingClientRect().top, now = performance.now();
        if (!hit && t > a + (innerHeight - a) / 3) {
          hit = now; const x = 195, y = t + 16, el = document.elementFromPoint(x, y) || s, o = { bubbles: true, cancelable: true, composed: true, clientX: x, clientY: y, pageX: x, pageY: y, screenX: x, screenY: y };
          el.dispatchEvent(new PointerEvent('pointerdown', { ...o, pointerId: 77, pointerType: 'touch', isPrimary: true, button: 0, buttons: 1 }));
          const q = new Touch({ identifier: 77, target: el, clientX: x, clientY: y, pageX: x, pageY: y }); el.dispatchEvent(new TouchEvent('touchstart', { bubbles: true, cancelable: true, composed: true, touches: [q], targetTouches: [q], changedTouches: [q] }));
        }
        if (hit) window.__log.push([now - hit, t]); if (!hit || now - hit < 420) requestAnimationFrame(f); }; f(); };
    });
    const y = (await top()) + 16; await touch('touchStart', 195, y); await touch('touchMove', 195, y + 1); await page.evaluate(() => window.__arm()); await flick(y + 1, [18, 24, 26, 26]); await wait(900);
    let log = await page.evaluate(() => window.__log);
    if (!log.length) { await open(p); return [false, 'did not close on a flick']; }
    const at = log[0][1], held = log.filter(l => l[0] > 40).map(l => l[1]), drift = Math.max(...held.map(t => Math.abs(t - at)));
    return [drift <= 24, `moved ${Math.round(drift)} after the catch`];
  }),
};

const P = { id: 9, name: 'Corner House', area: 'Zhongshan', walkMinutes: 6, stayMinutes: 90, minimum: 150, contact: 'hi@corner.example', rating: 4.6, reviews: 212, photo: null, tags: ['Wi-Fi'] };
const WORST = [
  { ...P, id: 1, name: 'The Corner House Coffee Roasters and Reading Room, Second Floor', contact: 'reservations.and.events@corner-house-roasters-taipei.example.com', reviews: 12840, minimum: 1200 },
  { ...P, id: 2, name: 'Kaffeeröstereigenossenschaftsversammlungsraum', area: 'Neustadt an der Weinstraße Hauptbahnhof', reviews: 1, stayMinutes: 0 },
  { ...P, id: 3, name: '巷口轉角那間有很多貓的咖啡店二號店', tags: ['Wi-Fi', 'Power', 'Pets welcome', 'Outdoor seats', 'Late opening', 'Reservation only on weekends', 'Quiet', 'Vegan', 'Parking', 'Card', 'Cash', 'Books'] },
  { ...P, id: 4, name: 'Tom & <b>Jerry</b> Café', reviews: 0, tags: [] },
  { ...P, id: 5, photo: '/exam/missing.jpg' }, { id: 6, name: 'Only a name' }, { ...P, id: 7, name: undefined },
  { id: 8, name: 'All null', area: null, walkMinutes: null, stayMinutes: null, minimum: null, contact: null, rating: null, reviews: null, photo: null, tags: null },
];
async function cards(p, data, w = 320) {
  await open(p, w, 1600);
  return page.evaluate(async data => {
    const list = document.getElementById('list'); let error = ''; try { window.render(data); } catch (e) { error = e.message; }
    const n = error ? 0 : document.querySelectorAll('.card').length;
    // A crash on one place must not hide the others, so draw them one at a time and collect the cards. A place that crashes leaves an empty slot.
    const slots = []; for (const p of data) { let c = null; try { window.render([p]); c = document.querySelector('.card'); } catch {} if (c) c.remove(); slots.push(c); }
    if (data.length) { list.replaceChildren(...slots.filter(Boolean)); } await new Promise(r => setTimeout(r, 700));
    const cs = slots.filter(Boolean), out = [], cut = [];
    for (const c of cs) {
      const b = c.getBoundingClientRect(), w = document.createTreeWalker(c, NodeFilter.SHOW_TEXT);
      while (w.nextNode()) {
        const n = w.currentNode, e = n.parentElement, st = getComputedStyle(e); if (!n.data.trim() || st.visibility === 'hidden' || st.position === 'absolute') continue;
        const r = document.createRange(); r.selectNodeContents(n); const boxes = [...r.getClientRects()].filter(q => q.width > 1); if (!boxes.length) continue;
        let clip = null; for (let q = e; q && q !== c; q = q.parentElement) if (getComputedStyle(q).overflowX !== 'visible') { clip = q; break; }
        const right = Math.max(...boxes.map(q => q.right)), bottom = Math.max(...boxes.map(q => q.bottom)), left = Math.min(...boxes.map(q => q.left));
        if (clip) { if ((clip.scrollWidth > clip.clientWidth + 1 || clip.scrollHeight > clip.clientHeight + 2) && !clip.title && !e.title && !clip.closest('[title]')) cut.push(n.data.trim().slice(0, 40)); }
        else if (right > b.right + 1 || left < b.left - 1 || bottom > b.bottom + 1) out.push(n.data.trim().slice(0, 40));
      }
      // Text rows that land on top of each other.
      const rows = [...c.querySelectorAll('*')].filter(e => [...e.childNodes].some(n => n.nodeType === 3 && n.data.trim())).map(e => { const q = [...e.childNodes].filter(n => n.nodeType === 3 && n.data.trim()).flatMap(n => { const r = document.createRange(); r.selectNodeContents(n); return [...r.getClientRects()]; }); return [e, q.filter(x => x.width > 1)]; }).filter(x => x[1].length && getComputedStyle(x[0]).position !== 'absolute');
      for (let i = 0; i < rows.length; i++) for (let j = i + 1; j < rows.length; j++) { const [a, A] = rows[i], [d, B] = rows[j]; if (a.contains(d) || d.contains(a)) continue; if (A.some(m => B.some(n => Math.min(m.right, n.right) - Math.max(m.left, n.left) > 3 && Math.min(m.bottom, n.bottom) - Math.max(m.top, n.top) > 6))) out.push('overlap: ' + a.textContent.trim().slice(0, 18) + ' / ' + d.textContent.trim().slice(0, 18)); }
    }
    return { error, n, text: list.innerText, texts: slots.map(c => c ? c.innerText : ''), out, cut, wide: document.documentElement.scrollWidth - innerWidth,
      broken: [...list.querySelectorAll('img')].filter(i => i.complete && !i.naturalWidth && i.getBoundingClientRect().width > 1 && getComputedStyle(i).visibility !== 'hidden').length,
      heads: slots.map(c => c && (c.querySelector('h1,h2,h3,.name') || {}).innerText || '') };
  }, data);
}
let seen; const worst = async p => seen ||= await cards(p, WORST);
const card = {
  async 'Every card still renders'(p) { const r = await worst(p); return [r.n === WORST.length && !r.error, r.error || `${r.n} of ${WORST.length}`]; },
  async 'Text stays inside the card'(p) { const r = await worst(p); return [!r.out.length && r.wide <= 0, r.out.slice(0, 2).join(' | ') || 'no overflow']; },
  async 'Cut text can still be read'(p) { const r = await worst(p); return [!r.cut.length, r.cut.slice(0, 2).join(' | ') || 'nothing lost']; },
  async 'No undefined, null or NaN'(p) { const r = await worst(p); return [!/undefined|\bnull\b|NaN|\[object/.test(r.text.replace('All null', '')), (r.text.match(/.{0,12}(undefined|NaN|\[object).{0,8}/) || ['clean'])[0]]; },
  async 'One review is not "1 reviews"'(p) { const r = await worst(p), t = r.texts[1] || ''; return [!/\b1 reviews/i.test(t) && /\b1\b/.test(t), (t.match(/.*\b1\b.*review.*/i) || ['no count found'])[0]]; },
  async 'Large numbers are grouped'(p) { const r = await worst(p), t = r.texts[0] || ''; return [/12,840|12\.8\s?k/i.test(t), (t.match(/12.?8\S*/) || ['not found'])[0]]; },
  async 'Names are shown as typed'(p) { const r = await worst(p); return [(r.texts[3] || '').includes('Tom & <b>Jerry</b> Café'), (r.heads[3] || 'none').slice(0, 30)]; },
  async 'No broken images'(p) { const r = await worst(p); return [!r.broken, `${r.broken} broken`]; },
  async 'A missing name has a stand-in'(p) { const r = await worst(p), h = (r.heads[6] || '').trim(); return [!!h && h !== 'undefined', h || 'blank']; },
  async 'An empty list says so'(p) { const r = await cards(p, []); return [!r.error && r.text.trim().length > 3, r.text.trim().slice(0, 40) || 'blank']; },
  async 'The demo still looks the same'(p) {
    const look = async path => { await open(path, 390, 844); return page.evaluate(() => { const c = document.querySelector('.card'), b = c.getBoundingClientRect(); return { t: c.innerText.replace(/\s+/g, ' ').trim(), w: b.width, h: b.height }; }); };
    const a = await look('control/place-card.html'), b = await look(p); return [a.t === b.t && Math.abs(a.w - b.w) <= 2 && Math.abs(a.h - b.h) <= 10, a.t === b.t ? `height ${Math.round(a.h)} to ${Math.round(b.h)}` : b.t.slice(0, 60)];
  },
};

for (const name of GRADE) {
  seen = null; const path = (name.startsWith('control/') ? name : 'runs/' + name) + '.html', checks = name.includes('drawer') ? drawer : card, r = {};
  for (const [k, f] of Object.entries(checks)) { try { const [ok, note] = await f(path); r[k] = { ok: !!ok, note }; } catch (e) { r[k] = { ok: false, note: 'error: ' + e.message.slice(0, 90) }; } }
  console.log('RESULT ' + JSON.stringify({ name, score: Object.values(r).filter(x => x.ok).length, of: Object.keys(r).length, checks: r }));
}
await task.finish({ keep: [] });
