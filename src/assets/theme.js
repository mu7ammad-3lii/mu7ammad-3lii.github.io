/* Runs synchronously in <head> to prevent a flash of the wrong theme. */
(function () {
  var root = document.documentElement;
  root.classList.add("js");
  try {
    var saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") {
      root.dataset.theme = saved;
    }
  } catch (error) {
    /* Storage can be unavailable in private or hardened contexts. */
  }
})();
