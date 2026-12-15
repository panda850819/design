// Dot-field 「林」 mark: dots gather into the glyph on load, ripple on tap or click, part under a mouse.
// No dependencies. Reduced motion: draws the finished mark once, no animation.
(() => {
  const canvas = document.querySelector(".mark canvas");
  const ctx = canvas && canvas.getContext && canvas.getContext("2d");
  if (!ctx) return;
  const root = getComputedStyle(document.documentElement);
  const ink = root.getPropertyValue("--text").trim();
  const accent = root.getPropertyValue("--accent").trim();
  const font = root.getPropertyValue("--font-sans").trim();
  const enter = parseFloat(root.getPropertyValue("--dur-signature")) || 900;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const RIPPLE_MS = 1000, PUSH = 26, PART_R = 56;
  let W = 0, H = 0, step = 6, dots = [], ripples = [], pointer = null, t0 = 0, raf = 0;

  function build() {
    const box = canvas.getBoundingClientRect();
    W = Math.round(box.width); H = Math.round(box.height);
    if (!W || !H) return false;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const off = document.createElement("canvas");
    off.width = W; off.height = H;
    const o = off.getContext("2d");
    o.font = `900 ${Math.round(H * 0.86)}px ${font}`;
    o.textAlign = "center"; o.textBaseline = "middle";
    o.fillText("林", W / 2, H * 0.53);
    const alpha = o.getImageData(0, 0, W, H).data;
    step = Math.max(5, Math.round(W / 54));
    let seed = 11;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    dots = [];
    for (let y = step / 2; y < H; y += step) {
      for (let x = step / 2; x < W; x += step) {
        const inGlyph = alpha[(Math.floor(y) * W + Math.floor(x)) * 4 + 3] > 110;
        if (!inGlyph && rnd() > 0.045) continue;
        const a = rnd() * Math.PI * 2, r = (0.25 + rnd() * 0.5) * W;
        dots.push({ x, y, ink: inGlyph, sx: x + Math.cos(a) * r, sy: y + Math.sin(a) * r,
          delay: rnd() * 0.35, ox: 0, oy: 0 });
      }
    }
    return true;
  }

  const easeOut = (t) => 1 - Math.pow(1 - t, 3);

  function frame(now) {
    raf = 0;
    const p = t0 ? Math.min(1, (now - t0) / enter) : 1;
    ripples = ripples.filter((r) => now - r.t < RIPPLE_MS);
    ctx.clearRect(0, 0, W, H);
    let moving = p < 1 || ripples.length > 0;
    const size = step * 0.62;
    for (const d of dots) {
      const k = easeOut(Math.min(1, Math.max(0, (p - d.delay) / (1 - d.delay))));
      let x = d.sx + (d.x - d.sx) * k, y = d.sy + (d.y - d.sy) * k;
      let tx = 0, ty = 0;
      for (const r of ripples) {
        const age = (now - r.t) / RIPPLE_MS, dx = d.x - r.x, dy = d.y - r.y;
        const dist = Math.hypot(dx, dy) || 1, front = age * W * 0.9;
        const f = PUSH * (1 - age) * Math.exp(-(((dist - front) / 22) ** 2));
        tx += (dx / dist) * f; ty += (dy / dist) * f;
      }
      if (pointer) {
        const dx = d.x - pointer.x, dy = d.y - pointer.y, dist = Math.hypot(dx, dy) || 1;
        if (dist < PART_R) { const f = (1 - dist / PART_R) * PUSH * 0.7; tx += (dx / dist) * f; ty += (dy / dist) * f; }
      }
      d.ox += (tx - d.ox) * 0.25; d.oy += (ty - d.oy) * 0.25;
      if (Math.abs(d.ox - tx) > 0.1 || Math.abs(d.oy - ty) > 0.1 || Math.abs(d.ox) > 0.1 || Math.abs(d.oy) > 0.1) moving = true;
      ctx.globalAlpha = d.ink ? 1 : 0.55;
      ctx.fillStyle = d.ink ? ink : accent;
      ctx.fillRect(x + d.ox - size / 2, y + d.oy - size / 2, size, size);
    }
    ctx.globalAlpha = 1;
    if (moving) tick();
  }
  const tick = () => { if (!raf) raf = requestAnimationFrame(frame); };

  function start() {
    if (!build()) return;
    // Reduced motion, or loaded in a background tab: show the finished mark, no entrance.
    if (reduce.matches || document.hidden) { t0 = 0; ripples = []; pointer = null; frame(performance.now()); return; }
    t0 = performance.now(); tick();
  }

  const local = (e) => { const b = canvas.getBoundingClientRect(); return { x: e.clientX - b.left, y: e.clientY - b.top }; };
  canvas.addEventListener("pointerdown", (e) => {
    if (reduce.matches) return;
    ripples.push({ ...local(e), t: performance.now() }); tick();
  });
  canvas.addEventListener("pointermove", (e) => {
    if (reduce.matches || e.pointerType !== "mouse") return;
    pointer = local(e); tick();
  });
  canvas.addEventListener("pointerleave", () => { pointer = null; tick(); });

  let resizeTimer = 0, lastW = 0;
  addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (Math.round(canvas.getBoundingClientRect().width) === lastW) return;
      lastW = Math.round(canvas.getBoundingClientRect().width);
      t0 = 0; if (build()) frame(performance.now());
    }, 150);
  });
  reduce.addEventListener("change", start);
  start();
  lastW = W;
})();
