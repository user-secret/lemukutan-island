// Peta Locations: Leaflet + OpenStreetMap. Titik diambil dari atribut data-* di HTML.
(function () {
  var el = document.getElementById('map');
  var fallback = document.querySelector('[data-map-fallback]');
  var buttons = Array.prototype.slice.call(document.querySelectorAll('.loc-point'));
  if (!el || !buttons.length) return;
  // Leaflet dimuat dari CDN; tanpa internet, kotak fallback tetap tampil.
  if (typeof window.L === 'undefined') return;

  try {
    var map = L.map(el, { scrollWheelZoom: false, zoomControl: true });
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    var bounds = [];
    var markers = buttons.map(function (b) {
      var lat = parseFloat(b.dataset.lat), lng = parseFloat(b.dataset.lng);
      bounds.push([lat, lng]);
      var m = L.circleMarker([lat, lng], {
        radius: 9, weight: 3, color: '#ffffff', fillColor: '#1a78bf', fillOpacity: 1
      }).addTo(map);
      var pop = document.createElement('div');
      var t = document.createElement('strong'); t.textContent = b.dataset.name;
      var p = document.createElement('p'); p.textContent = b.dataset.note; p.style.margin = '6px 0 0';
      pop.appendChild(t); pop.appendChild(p);
      m.bindPopup(pop);
      return m;
    });

    map.fitBounds(bounds, { padding: [48, 48], maxZoom: 14 });
    if (fallback) fallback.hidden = true;

    buttons.forEach(function (b, i) {
      b.addEventListener('click', function () {
        buttons.forEach(function (x) { x.removeAttribute('aria-current'); });
        b.setAttribute('aria-current', 'true');
        map.flyTo([parseFloat(b.dataset.lat), parseFloat(b.dataset.lng)], 15, { duration: .8 });
        markers[i].openPopup();
        el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      });
    });

    // Scroll roda mouse baru memperbesar peta setelah peta diklik, supaya halaman tidak "tersangkut".
    map.on('click focus', function () { map.scrollWheelZoom.enable(); });
    map.on('blur mouseout', function () { map.scrollWheelZoom.disable(); });
  } catch (e) {
    if (fallback) fallback.hidden = false;
  }
})();
