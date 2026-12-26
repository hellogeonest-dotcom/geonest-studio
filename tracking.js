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

// GeoNest: readable menu and card text on pages that carry two sets of styles
(function () {
  var pages = [
    'interior-designers-mumbai', 'interior-designers-navi-mumbai',
    '2bhk-interior-design-cost-mumbai', '3bhk-interior-design-cost-mumbai',
    'civil-contractors-mumbai', 'home-renovation-mumbai',
    'service-civil-contracting', 'service-turnkey-solutions'
  ];
  var page = location.pathname.split('/').pop().replace(/\.html$/, '');
  if (pages.indexOf(page) === -1) return;
  var css = document.createElement('style');
  css.textContent =
    'header{background:#fff}' +
    'header .nav{position:static;color:#252923}' +
    'header .nav .brand{color:#123F32}' +
    'header .nav .links{background:transparent;padding:0}' +
    'header .nav .links a{color:#252923}' +
    'header .nav .links a:hover{color:#80632f}' +
    '.dark .card p{color:#5b645b}' +
    'section:not(.hero):not(.dark) .tag{color:#80632f}' +
    '@media(max-width:800px){' +
      'header .nav{height:auto;flex-wrap:wrap;padding:12px 0;gap:10px}' +
      'header .nav .links{display:flex;order:3;width:100%;gap:18px;overflow-x:auto;white-space:nowrap}' +
    '}';
  document.head.appendChild(css);
})();
