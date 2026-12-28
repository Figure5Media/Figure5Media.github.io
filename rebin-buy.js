/* Buy: opens Paddle's checkout over the page, then the thank-you page. Paddle's script loads only when it is needed. */
(function () {
  var shop = window.SORT_SHOP, page = document.documentElement, note = document.getElementById("buy-note"), ready;
  if (!shop.token || !shop.price) return;
  page.dataset.checkout = "paddle";

  function paddle() {
    if (!ready) ready = new Promise(function (ok, no) {
      var s = document.createElement("script");
      s.src = "https://cdn.paddle.com/paddle/v2/paddle.js";
      s.onload = ok;
      s.onerror = no;
      document.head.append(s);
    }).then(function () {
      if (/^test_/.test(shop.token)) Paddle.Environment.set("sandbox");
      Paddle.Initialize({ token: shop.token, eventCallback: heard });
    });
    ready.catch(function () { ready = null; });   // a later press tries again
    return ready;
  }

  function heard(e) {
    var sale = e.name === "checkout.completed" && e.data && e.data.transaction_id;
    if (sale) setTimeout(function () { location.href = thanks(sale); }, 1200);   // Paddle shows its own tick first
  }

  function thanks(sale) {
    return (location.hostname === "127.0.0.1" ? "rebin-thanks.html" : "rebin-thanks") + "?txn=" + encodeURIComponent(sale);
  }

  function say(text) { note.textContent = text; note.hidden = !text; }

  function buy() {
    say("");
    paddle().then(function () {
      Paddle.Checkout.open({ items: [{ priceId: shop.price, quantity: 1 }], settings: { theme: "dark" } });
    }, function () { say("The checkout did not load. Check your connection and press Buy again."); });
  }

  document.querySelectorAll("[data-buy]").forEach(function (b) {
    b.addEventListener("click", function (e) { e.preventDefault(); buy(); });
  });
  if (/[?&]_ptxn=/.test(location.search)) paddle().catch(function () {});   // Paddle's own link to a payment opens by itself
  else if (location.hash === "#buy") buy();                                 // from Buy in the panel
})();
