/* Google Analytics 4 - Shadharon TV (সব পেজে একসাথে কাজ করবে) */
(function () {
  var GA_ID = 'G-X8KELJKPP7';           /* Measurement ID এখানে বদলাবেন */
  if (window.__gaLoaded) return;        /* দুইবার লোড হলে ডবল গণনা ঠেকায় */
  window.__gaLoaded = true;

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  document.head.appendChild(s);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag('js', new Date());
  gtag('config', GA_ID);
})();
