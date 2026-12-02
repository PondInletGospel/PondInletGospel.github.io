/* Turns on offline support (see /sw.js). Pages still load live first. */
if ("serviceWorker" in navigator && /higharcticgoodnews\.ca$/.test(location.hostname)) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js").catch(() => {});
  });
}
