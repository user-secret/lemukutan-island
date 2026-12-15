// Galeri Lemukutan: filter kategori + lightbox.
// Untuk menambah foto: taruh file di assets/images/gallery/ lalu tambah satu baris di PHOTOS.
(function () {
  var BASE = '../assets/images/gallery/';
  var PHOTOS = [
    // Scenery (foto 3:4): ganti title/alt sesuai isi foto (mis. nama pantai atau teluk). credit = pemilik foto.
    { file: 'view1.jpeg', category: 'Scenery', title: 'Island view ', alt: 'Pemandangan Pulau Lemukutan', credit: '' },
    { file: 'view2.jpeg', category: 'Scenery', title: 'Island view ', alt: 'Pemandangan pesisir Pulau Lemukutan', credit: '' },
    { file: 'view3.jpeg', category: 'Scenery', title: 'Island view ', alt: 'Pemandangan laut dan pantai Pulau Lemukutan', credit: '' },
    // Activities
    { file: 'swimming.jpeg', category: 'Activities', title: 'Swimming', alt: 'Swimming di perairan Pulau Lemukutan', credit: '' },
    { file: 'diving.jpeg', category: 'Activities', title: 'Diving', alt: 'Diving di perairan Pulau Lemukutan', credit: '' },
    { file: 'bananaboat.jpeg', category: 'Activities', title: 'Banana boat', alt: 'Banana boat di perairan Pulau Lemukutan', credit: '' }
  ];
  var ORDER = ['Scenery', 'Activities'];
  var HEADINGS = { Scenery: 'Island Scenery', Activities: 'Activities' };

  var grid = document.getElementById('galleryGrid');
  var filterBox = document.getElementById('galleryFilters');
  var status = document.getElementById('galleryStatus');
  var lb = document.getElementById('lightbox');
  if (!grid || !filterBox || !lb) return;

  var lbImg = lb.querySelector('.lb__img');
  var lbPh = lb.querySelector('.lb__ph');
  var lbTitle = lb.querySelector('.lb__title');
  var lbMeta = lb.querySelector('.lb__meta');
  var lbCount = lb.querySelector('.lb__count');
  var btnClose = lb.querySelector('.lb__close');
  var btnPrev = lb.querySelector('.lb__prev');
  var btnNext = lb.querySelector('.lb__next');

  var current = 'All', visible = [], index = 0, lastFocus = null;

  function buildFilters() {
    var cats = ORDER.filter(function (c) { return PHOTOS.some(function (p) { return p.category === c; }); });
    ['All'].concat(cats).forEach(function (c) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'chip'; b.dataset.cat = c;
      var n = c === 'All' ? PHOTOS.length : PHOTOS.filter(function (p) { return p.category === c; }).length;
      b.textContent = c + ' · ' + n;
      b.setAttribute('aria-pressed', c === 'All' ? 'true' : 'false');
      b.addEventListener('click', function () { setFilter(c); });
      filterBox.appendChild(b);
    });
  }

  function setFilter(c) {
    current = c;
    Array.prototype.forEach.call(filterBox.children, function (b) {
      b.setAttribute('aria-pressed', b.dataset.cat === c ? 'true' : 'false');
    });
    render();
  }

  function makeItem(p) {
    var i = visible.indexOf(p);
    var li = document.createElement('li');
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'gallery-item';
    b.setAttribute('aria-label', 'Buka foto: ' + p.title);
    var ph = document.createElement('span'); ph.className = 'gallery-ph'; ph.textContent = 'PHOTO SLOT · ' + p.title.toUpperCase();
    var img = new Image(); img.alt = p.alt; img.loading = 'lazy'; img.decoding = 'async'; img.src = BASE + p.file;
    img.addEventListener('load', function () { b.classList.add('is-loaded'); });
    img.addEventListener('error', function () { img.remove(); });
    var lab = document.createElement('span'); lab.className = 'gallery-label';
    lab.innerHTML = '<strong></strong><em></em>';
    lab.firstChild.textContent = p.title; lab.lastChild.textContent = p.category;
    b.appendChild(ph); b.appendChild(img); b.appendChild(lab);
    b.addEventListener('click', function () { openBox(i, b); });
    li.appendChild(b);
    return li;
  }

  function render() {
    visible = ORDER.reduce(function (all, c) {
      return current === 'All' || current === c ? all.concat(PHOTOS.filter(function (p) { return p.category === c; })) : all;
    }, []);
    grid.innerHTML = '';
    ORDER.forEach(function (c) {
      var items = visible.filter(function (p) { return p.category === c; });
      if (!items.length) return;
      var sec = document.createElement('section');
      sec.className = 'gallery-group';
      sec.setAttribute('aria-label', HEADINGS[c] || c);
      var head = document.createElement('div'); head.className = 'gallery-group__head';
      var h = document.createElement('h2'); h.textContent = HEADINGS[c] || c;
      var n = document.createElement('p'); n.textContent = items.length + ' foto';
      head.appendChild(h); head.appendChild(n);
      var ul = document.createElement('ul'); ul.className = 'gallery-grid';
      items.forEach(function (p) { ul.appendChild(makeItem(p)); });
      sec.appendChild(head); sec.appendChild(ul);
      grid.appendChild(sec);
    });
    status.textContent = 'Menampilkan ' + visible.length + ' foto' + (current === 'All' ? '' : ' kategori ' + current) + '.';
  }

  function show(i) {
    var n = visible.length;
    index = (i + n) % n;
    var p = visible[index];
    lb.classList.remove('is-missing');
    lbImg.onerror = function () { lb.classList.add('is-missing'); };
    lbImg.onload = function () { lb.classList.remove('is-missing'); };
    lbImg.src = BASE + p.file; lbImg.alt = p.alt;
    lbPh.textContent = 'PHOTO SLOT · ' + p.title.toUpperCase();
    lbTitle.textContent = p.title;
    lbMeta.textContent = p.category + ' · ' + (p.credit ? 'Foto: ' + p.credit : 'Sumber : Pinterest');
    lbCount.textContent = (index + 1) + ' / ' + n;
    btnPrev.hidden = btnNext.hidden = n < 2;
    // muat foto sebelum/sesudahnya agar perpindahan terasa instan
    [index - 1, index + 1].forEach(function (k) {
      if (n > 1) { var pre = new Image(); pre.src = BASE + visible[(k + n) % n].file; }
    });
  }

  function openBox(i, trigger) {
    lastFocus = trigger || document.activeElement;
    show(i);
    lb.hidden = false;
    document.body.classList.add('lb-open');
    btnClose.focus();
  }
  function closeBox() {
    lb.hidden = true;
    document.body.classList.remove('lb-open');
    lbImg.removeAttribute('src');
    if (lastFocus) lastFocus.focus();
  }

  btnClose.addEventListener('click', closeBox);
  btnPrev.addEventListener('click', function () { show(index - 1); });
  btnNext.addEventListener('click', function () { show(index + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb || e.target.classList.contains('lb__stage')) closeBox(); });

  document.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') closeBox();
    else if (e.key === 'ArrowLeft') show(index - 1);
    else if (e.key === 'ArrowRight') show(index + 1);
    else if (e.key === 'Tab') {
      var f = [btnClose, btnPrev, btnNext].filter(function (b) { return !b.hidden; });
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  var x0 = null;
  lb.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 50) show(index + (dx < 0 ? 1 : -1));
  });

  buildFilters();
  render();
})();
