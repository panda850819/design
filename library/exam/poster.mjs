// Saves every poster as a picture and checks only what a program can judge: facts, legibility, overlap, clipping.
// Usage: { echo "const NAMES=[...], OUT='/folder';"; cat poster.mjs; } | ego-browser nodejs
const FACTS = ['Night Ferry Radio', 'A live radio show on the last boat of the year', '30 December', '18:40 from Pier 3', 'Tickets 450', 'nightferry.example'];
const task = await createTaskSpace('海報考試 ' + NAMES[0]);
const page = await task.newPage();
await page.cdp('Emulation.setDeviceMetricsOverride', { width: 900, height: 1200, deviceScaleFactor: 2, mobile: false });
for (const name of NAMES) {
  await page.goto('about:blank');
  await page.goto('http://localhost:8790/exam/runs/' + name + '.html');
  await page.waitForTimeout(700);
  await page.evaluate(() => { for (const e of [...document.documentElement.children]) if (!/^(HEAD|BODY)$/.test(e.tagName)) e.remove(); }); // buttons that browser extensions add
  await page.screenshot({ path: `${OUT}/${name}.png` });
  const r = await page.evaluate(FACTS => {
    const flat = s => s.replace(/[\s\u00a0]+/g, ' ').trim().toLowerCase(), squash = s => flat(s).replace(/ /g, '');
    const all = squash(document.body.innerText), w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), texts = [];
    while (w.nextNode()) {
      const n = w.currentNode, e = n.parentElement; if (!n.data.trim() || e.closest('style,script,title,desc')) continue;
      const c = getComputedStyle(e), g = document.createRange(); g.selectNodeContents(n); const boxes = [...g.getClientRects()].filter(b => b.width > 1 && b.height > 1);
      if (!boxes.length || c.visibility === 'hidden' || +c.opacity === 0) continue;
      const scale = e.getBoundingClientRect().width / (e.offsetWidth || e.getBoundingClientRect().width) || 1;
      texts.push({ t: n.data.trim(), px: parseFloat(c.fontSize) * (e.ownerSVGElement ? e.ownerSVGElement.getScreenCTM().a : scale), bold: +c.fontWeight >= 700, colour: e.ownerSVGElement ? c.fill : c.color, font: c.fontFamily.split(',')[0], boxes: boxes.map(b => [b.left, b.top, b.right, b.bottom].map(Math.round)) });
    }
    return { missing: FACTS.filter(f => !all.includes(squash(f))), texts, scroll: [document.documentElement.scrollWidth, document.documentElement.scrollHeight] };
  }, FACTS);
  console.log('POSTER ' + JSON.stringify({ name, ...r }));
}
await task.finish({ keep: [] });
