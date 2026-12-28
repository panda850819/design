// Six pairs of posters. Each pair comes from one model and one brief; only one side was given the list of things to leave out.
const PAIRS = [
  { model: 'haiku', run: 3, list: 'L', picked: 'L', flaw: 'The title is cut off on the right poster.' },
  { model: 'haiku', run: 1, list: 'R', picked: 'L', flaw: 'Two lines overlap on the right poster.' },
  { model: 'opus', run: 2, list: 'R', picked: 'L' },
  { model: 'opus', run: 3, list: 'R', picked: 'R' },
  { model: 'haiku', run: 2, list: 'L', picked: 'R' },
  { model: 'opus', run: 1, list: 'L', picked: 'L' },
];
const MAKER = { opus: 'Claude Opus 5.6', haiku: 'Claude Haiku 5.5' }, SIDE = { L: 'left', R: 'right' };
views.posters = () => {
  const yours = PAIRS.map(() => ''), file = (p, s) => `exam/runs/poster-${p.model}-${p.list === s ? 'skill' : 'none'}-${p.run}.html`;
  main.innerHTML = `<section class="lead"><h2>Pick the <em>better one</em></h2><p>Same model, same brief. One poster in each pair was made with <a class="in" href="exam/lists/poster/LIST.md">a list of things to leave out</a>. Pick first, then see which.</p></section>
  <div class="pairs">${PAIRS.map((p, n) => `<section aria-label="Pair ${n + 1}"><div class="two">${['L', 'R'].map(s => `<button data-n="${n}" data-s="${s}" aria-pressed="false"><img src="posters/${n + 1}${s}.jpg" width="900" height="1200" alt="Pair ${n + 1}, ${SIDE[s]} poster for Night Ferry Radio"></button>`).join('')}</div><p aria-live="polite">Pair ${n + 1} of ${PAIRS.length}</p></section>`).join('')}</div>
  <section class="lead end" hidden><h2>Three <em>to three</em></h2><div><p>That is how the owner of this library picked, without knowing which was which. The list did not win.</p><p>With the list, Haiku left out the picture every time. Without it, Haiku drew a boat under a night sky every time. Six pairs and one person is a small test. <a class="in" href="exam/README.md">How it was run</a></p><p class="tally" aria-live="polite"></p></div></section><p class="left" aria-live="polite">Pick all six to see the result.</p>`;
  // The local server in the README refuses some connections when many files load at once.
  $$('.two img').forEach(x => { let tries = 3; x.onerror = () => { if (tries--) setTimeout(() => { x.src = x.getAttribute('src'); }, 300); }; });
  $$('[data-n]').forEach(b => b.onclick = () => {
    const n = +b.dataset.n, p = PAIRS[n], s = yours[n] = b.dataset.s, box = b.closest('section'), used = x => x === p.list ? 'with' : 'without';
    $$('button', box).forEach(x => x.setAttribute('aria-pressed', x === b));
    $('p', box).innerHTML = `The ${SIDE[p.list]} one used the list. You picked the one ${used(s)} it, the owner picked the one ${used(p.picked)} it.${p.flaw ? ' ' + p.flaw : ''} <span>${MAKER[p.model]}. Open <a class="in" href="${file(p, 'L')}" target="_blank" rel="noopener">left</a> or <a class="in" href="${file(p, 'R')}" target="_blank" rel="noopener">right</a>.</span>`;
    const done = yours.filter(Boolean).length, withList = yours.filter((y, k) => y === PAIRS[k].list).length;
    const left = PAIRS.length - done;
    $('.end').hidden = left > 0;
    $('.left').textContent = left ? `${left} more to pick before the result.` : '';
    $('.tally').textContent = `You picked ${withList} with the list and ${done - withList} without.`;
  });
};
