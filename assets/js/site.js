/* Kebapname — site.js (saf JavaScript, bağımlılık yok)
   1. Mobil menü (erişilebilir açılır buton)
   2. Kaydırınca header gölgesi (ana sayfada şeffaf header'ı dolu zemine geçirir)
   3. Menü sayfası kategori adresiyle açılınca başlığa hizalama
   4. Menü kategori çubuğunda görünen kategoriyi işaretleme
   5. Kategori çubuğunda kaydırma okları
   6. Yüzen "Başa dön" düğmesi
   Site JS olmadan da çalışır; bu dosya sadece deneyimi iyileştirir. */
(function () {
  'use strict';
  document.documentElement.classList.add('has-js'); // asıl ekleme head.html'de; bu satır yedek

  // 1. Mobil menü
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    var label = toggle.querySelector('.nav-toggle__label');

    var setOpen = function (open) {
      toggle.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('is-open', open);
      var siteHeader = document.getElementById('site-header');
      if (siteHeader) siteHeader.classList.toggle('is-menu-open', open); // şeffaf header (ana sayfa) menü açıkken dolu zemine geçer
      label.textContent = open ? toggle.dataset.labelClose : toggle.dataset.labelOpen;
    };

    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus();
      }
    });
    document.addEventListener('click', function (e) {
      if (toggle.getAttribute('aria-expanded') === 'true' && !nav.contains(e.target) && !toggle.contains(e.target)) {
        setOpen(false);
      }
    });
    window.matchMedia('(min-width: 64em)').addEventListener('change', function (mq) {
      if (mq.matches) setOpen(false);
    });
  }

  // 2. Header gölgesi
  var header = document.getElementById('site-header');
  if (header) {
    var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 8); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // 3. Menü sayfası doğrudan bir kategori adresiyle açıldıysa (/menu/bulvar/#kebaplar): fontlar
  //    yüklenince satırlar kayabileceği için, kullanıcı henüz kaydırmadıysa başlığa bir kez daha hizala.
  var initialHash = decodeURIComponent(location.hash.slice(1));
  var initialTarget = initialHash && document.querySelector('[data-category-nav]') && document.getElementById(initialHash);
  if (initialTarget && document.fonts) {
    var userScrolled = false;
    var markScrolled = function () { userScrolled = true; };
    ['wheel', 'touchstart', 'keydown'].forEach(function (ev) { window.addEventListener(ev, markScrolled, { once: true, passive: true }); });
    document.fonts.ready.then(function () {
      if (userScrolled) return;
      // anında hizala (CSS'teki yumuşak kaydırmayı geçici olarak kapat)
      var root = document.documentElement, prev = root.style.scrollBehavior;
      root.style.scrollBehavior = 'auto';
      initialTarget.scrollIntoView({ block: 'start' });
      root.style.scrollBehavior = prev;
    });
  }

  // 4. Menü kategori çubuğu: sayfa kaydırıldıkça okunan kategoriyi işaretle (altı çizili, aria-current="true").
  //    Kural: üst kenarı yapışkan çubuğun biraz altındaki eşiği geçmiş son kategori seçilir; sayfanın sonuna
  //    gelindiyse (kısa son bölümler çizgiye hiç ulaşamayabilir) son kategori seçilir.
  Array.prototype.forEach.call(document.querySelectorAll('[data-category-nav]'), function (nav) {
    var links = Array.prototype.slice.call(nav.querySelectorAll('a[href^="#"]'));
    var scroller = nav.querySelector('ul');
    var items = links.map(function (a) {
      var id = decodeURIComponent(a.hash.slice(1));
      return { link: a, section: document.getElementById(id) };
    }).filter(function (x) { return x.section; });
    if (!items.length) return;
    var currentLink = null;
    var setCurrent = function (link) {
      if (link === currentLink) return;
      currentLink = link;
      links.forEach(function (a) {
        if (a === link) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      });
      // seçili bağlantı yatay çubukta görünür kalsın (sayfa dikey kaymaz). Anında kaydırılır:
      // hızlı kaydırmada üst üste binen yumuşak animasyonlar yanlış yerde kalmasın.
      var l = link.offsetLeft, r = l + link.offsetWidth, pad = 48;
      if (l < scroller.scrollLeft + pad || r > scroller.scrollLeft + scroller.clientWidth - pad) {
        var prevBehavior = scroller.style.scrollBehavior;
        scroller.style.scrollBehavior = 'auto';
        scroller.scrollLeft = l - (scroller.clientWidth - link.offsetWidth) / 2;
        scroller.style.scrollBehavior = prevBehavior;
      }
    };
    var compute = function () {
      if (!nav.offsetParent) return; // çubuk görünmüyor
      // Eşik: çubuğun biraz altı (ekranın üst kısmına giren başlık hemen seçilsin)
      var line = nav.getBoundingClientRect().bottom + Math.max(96, window.innerHeight * 0.2);
      var pick = items[0];
      for (var i = 0; i < items.length; i++) {
        if (items[i].section.getBoundingClientRect().top <= line) pick = items[i];
      }
      var doc = document.documentElement;
      var last = items[items.length - 1];
      if (window.innerHeight + window.scrollY >= doc.scrollHeight - 2 &&
          last.section.getBoundingClientRect().top < window.innerHeight) pick = last;
      setCurrent(pick.link);
    };
    var queued = false;
    var schedule = function () {
      if (queued) return;
      queued = true;
      window.requestAnimationFrame(function () { queued = false; compute(); });
    };
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    if (document.fonts) document.fonts.ready.then(schedule);
    schedule();
  });

  // 5. Kategori çubuğu kaydırma okları: daha fazla kategori varsa o yönde ok ve solma görünür.
  //    Klavye kullanıcıları bağlantılara zaten Tab ile ulaşır (odaklanan bağlantı görünür kayar),
  //    bu yüzden oklar Tab sırasına girmez; fare ve dokunmatik için kolaylıktır.
  Array.prototype.forEach.call(document.querySelectorAll('[data-category-nav]'), function (nav) {
    var scroller = nav.querySelector('ul');
    if (!scroller) return;
    var host = nav.querySelector('.category-nav__scroll') || nav; // oklar kayan kutunun kenarlarına
    var chevron = function (d) {
      return '<svg class="icon" aria-hidden="true" focusable="false" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="' + d + '"/></svg>';
    };
    var makeBtn = function (dir) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'category-nav__arrow category-nav__arrow--' + dir;
      b.tabIndex = -1;
      b.setAttribute('aria-label', nav.dataset[dir === 'prev' ? 'labelPrev' : 'labelNext'] || '');
      b.innerHTML = chevron(dir === 'prev' ? 'M15 18l-6-6 6-6' : 'M9 18l6-6-6-6');
      b.hidden = true;
      b.addEventListener('click', function () {
        var step = Math.max(scroller.clientWidth * 0.7, 120);
        scroller.scrollBy({ left: dir === 'prev' ? -step : step, behavior: 'smooth' });
      });
      host.appendChild(b);
      return b;
    };
    var prev = makeBtn('prev'), next = makeBtn('next');
    var update = function () {
      var max = scroller.scrollWidth - scroller.clientWidth;
      prev.hidden = scroller.scrollLeft <= 1;
      next.hidden = scroller.scrollLeft >= max - 1;
    };
    scroller.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    // Boyut değişince (yazı tipi yüklenince, pencere daralınca) yeniden hesapla
    if ('ResizeObserver' in window) new ResizeObserver(update).observe(scroller);
    update();
  });

  // 6. Yüzen "Başa dön" düğmesi: bir ekran boyu aşağıda belirir; tıklanınca en üste kayar,
  //    klavye ve ekran okuyucu için odak içeriğin başına (main) taşınır.
  var toTop = document.querySelector('[data-to-top]');
  if (toTop) {
    var mainEl = document.getElementById('main');
    var showTop = function () { toTop.classList.toggle('is-visible', window.scrollY > window.innerHeight * 0.8); };
    window.addEventListener('scroll', showTop, { passive: true });
    window.addEventListener('resize', showTop);
    showTop();
    toTop.addEventListener('click', function (e) {
      e.preventDefault();
      // Önce odağı içeriğin başına taşı (kaydırmadan), sonra en üste kay.
      // (Odak kaydırmadan sonra verilirse bazı tarayıcılar yumuşak kaydırmayı yarıda keser.)
      if (mainEl) mainEl.focus({ preventScroll: true });
      window.scrollTo({ top: 0 }); // yumuşaklık CSS'ten gelir; "hareketi azalt" açıksa anında
    });
  }
})();
