// Google Analytics: see the numbers at https://analytics.google.com
// Counts visits to the live site only. Skips copies opened from a computer,
// and pages shown inside another page (the flute cavity animation in flute-cavity.html).
(function () {
  var id = 'G-144HP6Y4GZ';
  var live = /^(www\.)?oliverhoppe\.com$/.test(location.hostname);
  if (!live || window.self !== window.top) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag('js', new Date());
  gtag('config', id);

  var script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
  document.head.appendChild(script);
})();
