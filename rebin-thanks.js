/* The thank-you page: asks the license service for the code of this purchase until it is there. */
(function () {
  var EVERY = 5000, TIMES = 24, KEEP = "sort-sale";
  var box = document.getElementById("code"), copy = document.getElementById("copy"), service = window.SORT_SHOP.service;
  var sale = new URLSearchParams(location.search).get("txn") || "";
  if (sale) history.replaceState(null, "", location.pathname);   // the number leaves the address, a reload still works
  try { if (sale) sessionStorage.setItem(KEEP, sale); else sale = sessionStorage.getItem(KEEP) || ""; } catch (e) {}
  if (!/^txn_[a-z0-9]+$/.test(sale)) return say("Your code is in your email.");
  ask(1);

  function say(text) { box.textContent = text; }

  function ask(n) {
    fetch(service + "/code?txn=" + sale)
      .then(function (r) { return r.ok ? r.json() : null; })
      .catch(function () { return null; })
      .then(function (a) {
        if (a && a.code) return show(a.code);
        if (n < TIMES) return setTimeout(ask, EVERY, n + 1);
        say("Still on its way to your email. If it does not arrive, send this number to support@figure5media.com: " + sale);
      });
  }

  function show(code) {
    say(code);
    box.className = "";
    copy.hidden = false;
    copy.onclick = function () {
      var done = function () { copy.textContent = "Copied"; setTimeout(function () { copy.textContent = "Copy"; }, 1500); };
      var mark = function () { getSelection().selectAllChildren(box); };   // no clipboard: the code is selected instead
      if (navigator.clipboard) navigator.clipboard.writeText(code).then(done, mark); else mark();
    };
  }
})();
