/* What the shop needs, public by nature. Buy stays hidden while token or price is empty. */
window.SORT_SHOP = {
  token: "live_66d09434f4a7c0d1aa93775162b",      // Paddle's client-side token (live_...)
  price: "pri_01maxmwtffr1vxzttrfsge1jaw",      // the price of ReBin in Paddle (pri_...)
  service: "https://sort-license.syncpoint.video"
};
/* On this computer only, a trial shop in the address: ?token=test_...&price=pri_...&service=http://127.0.0.1:... */
(function () {
  if (location.hostname !== "127.0.0.1") return;
  var q = new URLSearchParams(location.search), kept = {};
  try { kept = JSON.parse(sessionStorage.getItem("sort-trial") || "{}"); } catch (e) {}
  ["token", "price", "service"].forEach(function (k) { if (q.get(k)) kept[k] = q.get(k); });
  if (!/^test_/.test(kept.token || "")) delete kept.token;   // real money never from a trial
  sessionStorage.setItem("sort-trial", JSON.stringify(kept));
  Object.assign(window.SORT_SHOP, kept);
})();
