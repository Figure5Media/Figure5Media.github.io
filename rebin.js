/* The Sort demo: a messy project, Unpack, Sort, and round again.
   The page's HTML already holds the finished project, so it reads without this script.
   Every placement below was checked against the plugin's own code. */
(() => {
  const demo = document.getElementById('ob-demo');
  if (!demo || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // How long each picture stays, in milliseconds
  const HOLD = { messy: 2000, press: 450, unpacked: 1300, done: 5000 };

  // [row, depth], top to bottom
  const LOOSE = ['beach', 'drift', 'drone', 'lower', 'v1', 'v2', 'whoosh'];
  const MESSY = [['day', 0], ['f1', 1], ['c1', 2], ['f2', 1], ['c2', 2], ['f3', 1], ['c3', 2], ...LOOSE.map(k => [k, 0])];
  const UNPACKED = ['c1', 'c2', 'c3', ...LOOSE].map(k => [k, 0]);

  const rows = [...demo.querySelectorAll('[data-k]')];
  const read = (row, name) => Number(row.style.getPropertyValue(name));
  const DONE = rows.filter(r => !r.classList.contains('gone')).map(r => [r.dataset.k, read(r, '--in')]);

  const unpack = demo.querySelector('#ob-unpack');
  const organize = demo.querySelector('#ob-organize');
  const back = demo.querySelector('.ob-back');

  function show(list) {
    const place = new Map(list.map(([k, depth], at) => [k, { at, depth }]));
    for (const row of rows) {
      const p = place.get(row.dataset.k);
      row.classList.toggle('gone', !p);
      if (!p) continue;
      row.style.setProperty('--at', p.at);
      row.style.setProperty('--in', p.depth);
    }
  }
  const pickDay = on => {
    demo.querySelector('[data-k="day"]').classList.toggle('picked', on);
    unpack.classList.toggle('off', !on);   // Unpack wakes up only when a bin is highlighted
  };

  const steps = [
    [HOLD.messy, () => { show(MESSY); pickDay(true); back.classList.add('gone'); }],
    [HOLD.press, () => unpack.classList.add('press')],
    [HOLD.unpacked, () => { unpack.classList.remove('press'); show(UNPACKED); pickDay(false); back.classList.remove('gone'); }],
    [HOLD.press, () => organize.classList.add('press')],
    [HOLD.done, () => { organize.classList.remove('press'); show(DONE); }],
  ];

  let at = 0, timer = 0;
  function next() {
    const [wait, act] = steps[at];
    act();
    at = (at + 1) % steps.length;
    timer = setTimeout(next, wait);
  }
  // Runs only while it is on screen
  new IntersectionObserver(([seen]) => {
    clearTimeout(timer);
    if (seen.isIntersecting) next();
  }, { threshold: 0.2 }).observe(demo);
})();
