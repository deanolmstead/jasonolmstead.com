/* ==========================================================
   New Worlds / Splash
   Load right after <body> (next to icons.js) on every page.
   On the first page of a launch it drops in the splash and adds html.intro,
   before the page draws, so the app never flashes in first.
   After that (this tab / this launch) it does nothing.
   Add ?splash to any URL to see it again.  Styles + timing: css/splash.css
   ========================================================== */

(function () {
  var seen = false;
  try { seen = sessionStorage.getItem("nw-splash") === "seen"; } catch (e) {}
  if (/[?&]splash\b/.test(location.search)) seen = false;     // ?splash replays it
  if (seen) return;
  try { sessionStorage.setItem("nw-splash", "seen"); } catch (e) {}

  var html = document.documentElement;
  html.classList.add("intro");

  document.body.insertAdjacentHTML("afterbegin",
    '<div id="splash" aria-hidden="true">' +
      '<img class="splash-ring" src="img/splash/ring_0.png" alt="">' +
      '<img class="splash-ring" src="img/splash/ring_1.png" alt="">' +
      '<img class="splash-ring" src="img/splash/ring_2.png" alt="">' +
      '<img class="splash-ring" src="img/splash/ring_3.png" alt="">' +
    '</div>');

  var splash = document.getElementById("splash");

  // tap to skip
  splash.addEventListener("click", function () { html.classList.add("skip"); });

  // when the splash has faded out, take it away and let the app take taps again
  splash.addEventListener("animationend", function (e) {
    if (e.animationName !== "splash-fade-out") return;
    splash.remove();
    html.classList.remove("intro", "skip");
  });
})();
