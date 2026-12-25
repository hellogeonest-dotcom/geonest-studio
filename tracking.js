// GeoNest: Google Analytics + WhatsApp / call click tracking (index.html has its own copy)
(function () {
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== 'function') {
    window.gtag = function () { window.dataLayer.push(arguments); };
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=G-6L6LEGGKV8';
    document.head.appendChild(s);
    window.gtag('js', new Date());
    window.gtag('config', 'G-6L6LEGGKV8');
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    var name = href.indexOf('https://wa.me/') === 0 ? 'whatsapp_click'
             : href.indexOf('tel:') === 0 ? 'phone_click' : null;
    if (!name) return;
    window.gtag('event', name, { event_category: 'Contact', event_label: a.textContent.trim() });
    window.gtag('event', 'manual_event_REQUEST_QUOTE'); // Google Ads conversion
  });
})();
