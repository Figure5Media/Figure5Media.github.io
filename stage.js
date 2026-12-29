/* DRAFT B's home page (Fable's design, 2026-12-08): one stage plays only the highlighted plugin's demo.
   A card is highlighted by a hover held 120 ms, keyboard focus, or a tap on its body; the highlight stays when the
   pointer leaves. Only one demo's timers ever run, and only while the stage is on screen and the tab is visible.
   With reduced motion the stage shows the highlighted demo's finished state, still. */
(function () {
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* A demo that can be started and stopped from outside. steps: [[ms, fn], ...]; the last time is the cycle length. */
  function player(demo, first, last, stage, steps) {
    var timers = [];
    function clear() { timers.forEach(clearTimeout); timers = []; }
    function reset() { demo.classList.add("instant"); demo.classList.remove("press", "finding"); stage(first); void demo.offsetWidth; demo.classList.remove("instant"); }
    function cycle() {
      reset();
      steps.forEach(function (s, i) { timers.push(setTimeout(i < steps.length - 1 ? s[1] : cycle, s[0])); });
    }
    return { start: function () { clear(); cycle(); }, stop: function () { clear(); reset(); }, finish: function () { clear(); stage(last); } };
  }
  function stager(demo, last) {
    var both = demo.querySelectorAll("[data-a]");
    return function (s) {
      demo.setAttribute("data-stage", s);
      [].forEach.call(both, function (t) { t.textContent = t.getAttribute(s === last ? "data-b" : "data-a"); });
    };
  }

  var players = {};
  (function () {                                       // Syncpoint: as demos.js draws its card
    var d = document.getElementById("spMini"); if (!d) return;
    var st = stager(d, "done");
    players.sp = player(d, "before", "done", st, [
      [800, function () { d.classList.add("press"); }],
      [1100, function () { d.classList.remove("press"); st("running"); }],
      [2200, function () { st("shown"); }], [3500, function () { st("done"); }], [9800]]);
  })();
  (function () {                                       // Pullquote: as demos.js draws its card
    var d = document.getElementById("pqMini"); if (!d) return;
    var st = stager(d, "built"), t = [900, 2100, 3500, 11600];
    players.pq = player(d, "empty", "built", st, [
      [t[0], function () { st("pasted"); }],
      [t[1] - 300, function () { d.classList.add("finding"); }],
      [t[1], function () { d.classList.remove("finding"); st("matched"); }],
      [t[2], function () { d.classList.add("press"); }],
      [t[2] + 300, function () { d.classList.remove("press"); st("building"); }],
      [t[2] + 1500, function () { st("shown"); }], [t[2] + 2800, function () { st("built"); }], [t[3]]]);
  })();
  (function () {                                       // Legacy Color: its page's demo (sliders one after another)
    var d = document.getElementById("lcMini"); if (!d) return;
    var rows = [].slice.call(d.querySelectorAll(".row")), mon = d.querySelector(".mon");
    var def = function (r) { return r.dataset.def ? +r.dataset.def : 0; };
    var moving = rows.filter(function (r) { return +r.dataset.to !== def(r); });
    function pos(r, v) { return (100 * (v - r.dataset.min) / (r.dataset.max - r.dataset.min)) + "%"; }
    function show(r, v) { r.querySelector(".thumb").style.setProperty("--at", pos(r, v)); r.querySelector(".val").textContent = (+v).toFixed(1); }
    function stage(s) { rows.forEach(function (r) { show(r, s === "done" ? +r.dataset.to : def(r)); }); mon.style.setProperty("--mix", s === "done" ? 1 : 0); }
    var steps = moving.map(function (r, i) {
      return [900 + i * 650, function () {
        var from = def(r), to = +r.dataset.to, t0 = performance.now();
        (function tick(now) { var k = Math.min(1, (now - t0) / 700), e = 1 - Math.pow(1 - k, 3); r.querySelector(".val").textContent = (from + (to - from) * e).toFixed(1); if (k < 1) requestAnimationFrame(tick); })(t0);
        r.querySelector(".thumb").style.setProperty("--at", pos(r, to));
        mon.style.setProperty("--mix", ((i + 1) / moving.length).toFixed(2));
      }];
    });
    steps.push([900 + moving.length * 650 + 3200]);
    players.lc = player(d, "rest", "done", stage, steps);
  })();

  /* ReBin: the live demo in a frame, fetched when it is first shown. It is told to play or stop, and says when it is ready to be told. */
  (function () {
    var d = document.getElementById("obMini"), word = "rebin-stop";
    if (!d) return;
    var tell = function () { if (d.src && d.contentWindow) d.contentWindow.postMessage(word, location.origin); };
    addEventListener("message", function (e) { if (e.source === d.contentWindow && e.data === "rebin-ready") tell(); });
    var show = function (w) { return function () { word = w; if (w === "rebin-play" && !d.src) d.src = d.dataset.src; tell(); }; };
    players.ob = { start: show("rebin-play"), stop: show("rebin-stop"), finish: show("rebin-play") };
  })();

  var stage = document.querySelector(".stage"), slots = {}, cards = [].slice.call(document.querySelectorAll(".tool"));
  [].forEach.call(document.querySelectorAll(".slot"), function (s) { slots[s.dataset.p] = s; });
  var current = "sp", onScreen = false, goneTimer = null;
  function run() {
    Object.keys(players).forEach(function (k) { if (k !== current) players[k].stop(); });
    var p = players[current]; if (!p) return;
    if (reduce) p.finish(); else if (onScreen && !document.hidden) p.start(); else p.stop();
  }
  function pick(k) {
    if (k === current || !slots[k]) return;
    var old = current; current = k;
    cards.forEach(function (c) { var on = c.dataset.p === k; if (on) { stage.style.setProperty("--glow", c.style.getPropertyValue("--glow")); stage.style.setProperty("--lift", c.style.getPropertyValue("--lift") || "0"); } c.classList.toggle("on", on); if (on) c.setAttribute("aria-current", "true"); else c.removeAttribute("aria-current"); });
    slots[k].classList.remove("gone"); void slots[k].offsetWidth;
    slots[old].classList.remove("on"); slots[k].classList.add("on");
    clearTimeout(goneTimer);
    goneTimer = setTimeout(function () { Object.keys(slots).forEach(function (s) { if (s !== current) slots[s].classList.add("gone"); }); }, reduce ? 0 : 400);
    run();
  }
  Object.keys(slots).forEach(function (s) { if (s !== current) slots[s].classList.add("gone"); });

  cards.forEach(function (c) {
    var hold = null;
    c.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") hold = setTimeout(function () { pick(c.dataset.p); }, 120); });
    c.addEventListener("pointerleave", function () { clearTimeout(hold); });
    c.addEventListener("focusin", function () { pick(c.dataset.p); });
    /* The card's body: a tap (or click) highlights it; its name and its button go through as links. With a mouse, a
       click on the body opens the plugin's page, as the whole card did before. */
    c.addEventListener("click", function (e) {
      if (e.target.closest("a")) return;
      if (e.pointerType === "mouse" || !("ontouchstart" in window)) { location.href = c.querySelector(".tool-name").href; return; }
      pick(c.dataset.p);
    });
  });
  if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { onScreen = es[0].isIntersecting; run(); }, { threshold: 0.3 }).observe(stage);
  else { onScreen = true; run(); }
  document.addEventListener("visibilitychange", run);

  // Sections rise in as they are reached (as demos.js does on the other pages).
  if ("IntersectionObserver" in window) {
    var seen = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); } }); }, { threshold: 0.15 });
    [].forEach.call(document.querySelectorAll(".reveal"), function (el) { seen.observe(el); });
  } else [].forEach.call(document.querySelectorAll(".reveal"), function (el) { el.classList.add("in"); });
})();
