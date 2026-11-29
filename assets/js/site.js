/* Kebapname — site.js (saf JavaScript, bağımlılık yok)
   1. Mobil menü (erişilebilir açılır buton)
   2. Kaydırınca header gölgesi
   3. Menü sayfasında şube sekmeleri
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
    window.matchMedia('(min-width: 52em)').addEventListener('change', function (mq) {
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

  // 3. Şube sekmeleri (WAI-ARIA tabs deseni)
  var tablist = document.querySelector('[data-tabs]');
  if (tablist) {
    var tabs = Array.prototype.slice.call(tablist.querySelectorAll('[data-tab]'));
    var list = tablist.querySelector('ul');
    list.setAttribute('role', 'tablist');
    Array.prototype.forEach.call(list.children, function (li) { li.setAttribute('role', 'presentation'); });

    tabs.forEach(function (tab) {
      var panel = document.querySelector('[data-panel="' + tab.dataset.tab + '"]');
      tab.id = 'tab-' + tab.dataset.tab;
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-controls', panel.id);
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('aria-labelledby', tab.id);
      panel.setAttribute('tabindex', '0');
    });

    var select = function (id, focus, updateHash) {
      tabs.forEach(function (tab) {
        var on = tab.dataset.tab === id;
        tab.setAttribute('aria-selected', String(on));
        tab.tabIndex = on ? 0 : -1;
        document.getElementById(tab.getAttribute('aria-controls')).hidden = !on;
        if (on && focus) tab.focus();
      });
      if (updateHash) history.replaceState(null, '', '#' + id);
    };

    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function (e) {
        e.preventDefault();
        select(tab.dataset.tab, false, true);
      });
      tab.addEventListener('keydown', function (e) {
        var next = null;
        if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
        else if (e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
        else if (e.key === 'Home') next = tabs[0];
        else if (e.key === 'End') next = tabs[tabs.length - 1];
        if (next) { e.preventDefault(); select(next.dataset.tab, true, true); }
      });
    });

    var isTab = function (id) { return tabs.some(function (t) { return t.dataset.tab === id; }); };
    var fromHash = location.hash.slice(1);
    select(isTab(fromHash) ? fromHash : tabs[0].dataset.tab, false, false);

    // Adres çubuğundaki #bölüm sayfa yenilenmeden değişirse (geri/ileri, link) sekmeyi de değiştir
    window.addEventListener('hashchange', function () {
      var id = location.hash.slice(1);
      if (isTab(id)) select(id, false, false);
    });
  }
})();
