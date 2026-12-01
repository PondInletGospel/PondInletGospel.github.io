/* Google Analytics 4 (free).
   Set your Measurement ID once here; every page loads this file.
*/
(() => {
  const GA_ID = "G-5SFXCVZ7XX";
  if (!/^G-[A-Z0-9]+$/.test(GA_ID) || GA_ID === "G-XXXXXXXXXX") return;
  // Skip local testing (python -m http.server) so it doesn't skew the numbers.
  if (!/higharcticgoodnews\.ca$/.test(location.hostname)) return;

  const s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
  document.head.appendChild(s);

  window.dataLayer = window.dataLayer || [];
  function gtag(){ dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag("js", new Date());
  gtag("config", GA_ID, {
    allow_google_signals: false,            // no cross-device / demographics tracking
    allow_ad_personalization_signals: false // never used for ads
  });

  // Count opens of printable / original images (GA doesn't track .png/.jpg downloads on its own).
  document.addEventListener("click", e => {
    const a = e.target.closest && e.target.closest("a.glink, a.lb-link");
    if (!a) return;
    gtag("event", "image_open", {
      file_name: a.dataset.name || a.getAttribute("href"),
      page_path: location.pathname
    });
  });
})();
