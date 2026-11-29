# Kebapname

Kebapname Bulvar ve Kebapname Terrapark şubelerini tanıtan web sitesi. GitHub Pages üzerinde Jekyll ile yayınlanır.

- İçerik ve veri: `_data/` (şubeler, menü, arayüz metinleri)
- Sayfalar: `index.html`, `subeler/`, `menu/`, `hakkinda/`, `iletisim/`
- Ortak parçalar: `_layouts/`, `_includes/`
- Stil ve betik: `assets/css/main.css`, `assets/js/site.js`

Yerel önizleme ve proje kuralları için `CLAUDE.md` dosyasına bakın.

## Görseller: nereye, hangi isimle?

Görseller hazır olunca dosyayı ilgili klasöre koyun, sonra `_data/site.yml` içindeki satıra yolunu yazın. Satır boş (`null`) kaldıkça site o görseli kullanmaz.

| Görsel | Klasör ve dosya adı | Ölçü | `_data/site.yml` satırı |
|---|---|---|---|
| Logo | `assets/images/logo/kebapname.svg` (SVG tercih, yoksa PNG) | — | `logo: /assets/images/logo/kebapname.svg` |
| Paylaşım görseli (WhatsApp, Instagram, Facebook önizlemesi) | `assets/images/og/kebapname-paylasim.jpg` | 1200×630 px, 300 KB altı | `og_image: /assets/images/og/kebapname-paylasim.jpg` |
| Site ikonu (tarayıcı sekmesi) | `assets/images/favicon/favicon.svg` | kare | `favicon_svg: /assets/images/favicon/favicon.svg` |
| Site ikonu (eski tarayıcılar) | repo kökünde `favicon.ico` | 32×32 px | satır gerekmez, tarayıcı kendisi bulur |
| iPhone ana ekran ikonu | `assets/images/favicon/apple-touch-icon.png` | 180×180 px | `apple_touch_icon: /assets/images/favicon/apple-touch-icon.png` |

Paylaşım görselinin açıklaması (ekran okuyucular için) `_data/i18n/tr.yml` içinde `meta.og_image_alt` satırındadır.

## Sayfa açıklaması (arama motorları için)

Her sayfanın açıklaması otomatik olarak sayfanın `intro` metninden gelir. Özel bir açıklama yazmak için sayfanın en üstündeki bölüme (front matter) `description` satırı ekleyin:

```yaml
---
title: Menü
description: "Kebapname menüsü: kebaplar, mezeler ve tatlılar."
---
```

## İngilizce sayfa nasıl eklenir? (örnek: ana sayfa)

İngilizce sayfalar `/en/` altında durur. Her İngilizce sayfa, Türkçe karşılığıyla **aynı `ref`** değerini taşır; dil seçici ve arama motoru etiketleri iki sayfayı bu değerle eşleştirir.

**1. İngilizceyi etkinleştirin.** `_config.yml` içinde:

```yaml
languages: [tr, en]
```

**2. Arayüz metinlerini kontrol edin.** `_data/i18n/en.yml` dosyası hazır. Menü adları, buton etiketleri ve footer metinleri buradan gelir; gerekirse düzenleyin.

**3. Sayfayı oluşturun.** `en/index.html` adında bir dosya açın:

```html
---
layout: default
title: Home
ref: home          # Türkçe ana sayfayla aynı
lang: en
permalink: /en/
description: "[English site description]"
---
{%- assign t = site.data.i18n[page.lang] -%}
<section class="section">
  <div class="container container--narrow text-center">
    <h1>[English headline]</h1>
    <p>[English introduction]</p>
  </div>
</section>
```

Diğer sayfalar için de aynı yolu izleyin. İngilizce adresler `_data/nav.yml` içinde tanımlı:

| Türkçe dosya | `ref` | İngilizce dosya | `permalink` |
|---|---|---|---|
| `subeler/index.html` | `branches` | `en/branches/index.html` | `/en/branches/` |
| `subeler/bulvar.html` | `branch-bulvar` | `en/branches/bulvar.html` | `/en/branches/bulvar/` (ayrıca `section: branches`, `branch_id: bulvar`) |
| `menu/index.html` | `menu` | `en/menu/index.html` | `/en/menu/` |
| `hakkinda/index.html` | `about` | `en/about/index.html` | `/en/about/` |
| `iletisim/index.html` | `contact` | `en/contact/index.html` | `/en/contact/` |

**4. Veri dosyalarındaki `en:` alanlarını doldurun.** `_data/menu.yml` ve `_data/branches.yml` içinde ürün adları, açıklamalar, adres ve saatler için `en:` satırları var. Boş kalanlarda Türkçe metin görünür.

**5. Önizleyin.** `bundle exec jekyll serve` ile http://localhost:4000/en/ adresini açın. Kontrol edilecekler:
- Header'da "Türkçe / English" dil seçici görünüyor mu? (Sadece iki dilde de karşılığı olan sayfalarda görünür.)
- Menü ve footer metinleri İngilizce mi?
- Sayfa kaynağında `<html lang="en">` ve `hreflang="tr"`, `hreflang="en"`, `hreflang="x-default"` satırları var mı?

## Arama motorları

- `sitemap.xml`, `jekyll-sitemap` eklentisiyle otomatik üretilir (GitHub Pages bu eklentiyi destekler). Bir sayfayı haritadan çıkarmak için front matter'a `sitemap: false` yazın.
- `robots.txt` tüm sayfalara izin verir ve site haritasının adresini gösterir.
- 404 sayfası `noindex` ile arama sonuçlarının dışında tutulur.

## Lisans

Tasarım temeli: [Twenty](https://html5up.net/twenty) by [HTML5 UP](https://html5up.net), [CC BY 3.0](https://html5up.net/license) lisansıyla (`LICENSE.txt`). Fontlar (Montserrat, EB Garamond) SIL Open Font License 1.1 ile, lisans dosyaları `assets/fonts/` altında.
