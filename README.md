# Kebapname

Kebapname Bulvar ve Kebapname Terrapark şubelerini tanıtan web sitesi. GitHub Pages üzerinde Jekyll ile yayınlanır.

- İçerik ve veri: `_data/` (şubeler, menü, arayüz metinleri)
- Sayfalar: `index.html`, `subeler/`, `menu/`, `hakkinda/`, `iletisim/`
- Ortak parçalar: `_layouts/`, `_includes/`
- Stil ve betik: `assets/css/main.css`, `assets/js/site.js`

Yerel önizleme ve proje kuralları için `CLAUDE.md` dosyasına bakın.

## Logo ve görseller

Sitede kullanılan dosyalar ve `_data/site.yml` içindeki karşılıkları:

| Görsel | Dosya | Ölçü | Nerede | `_data/site.yml` |
|---|---|---|---|---|
| Logo, yatay yazı (krem) | `assets/images/logo/kebapname-yazi-krem.svg` | SVG | Header (ana sayfa linki) | `logo.header` |
| Logo, dikey: simge + yazı (krem) | `assets/images/logo/kebapname-dikey-krem.svg` | SVG | Footer (dekoratif) | `logo.footer` |
| Logo, sadece simge (krem, altın baklava) | `assets/images/logo/kebapname-simge-krem.svg` | SVG | Ana sayfa banner'ı (dekoratif) | `logo.mark` |
| Paylaşım görseli | `assets/images/og/kebapname-paylasim.jpg` | 1200×630 px | WhatsApp, Instagram, Facebook önizlemesi | `og_image` |
| Site ikonu (modern tarayıcılar) | `assets/images/favicon/favicon.svg` | kare | Tarayıcı sekmesi | `favicon_svg` |
| Site ikonu PNG | `assets/images/favicon/favicon-32.png`, `favicon-16.png` | 32×32, 16×16 px | Tarayıcı sekmesi | `favicon_png_32`, `favicon_png_16` |
| Site ikonu (eski tarayıcılar) | repo kökünde `favicon.ico` | 16 + 32 px | Tarayıcı sekmesi | `favicon_ico` |
| iPhone ana ekran ikonu | `assets/images/favicon/apple-touch-icon.png` | 180×180 px | Ana ekrana ekleme | `apple_touch_icon` |

- Header, footer ve banner koyu zeminli olduğu için logonun **krem** sürümleri kullanılır. Kırmızı yazılı sürümler koyu zeminde okunmaz (kontrast 2.5:1), sadece açık zeminde kullanın.
- Logo SVG'leri tasarımcının dosyalarından (15, 20, 22 numaralı varyantlar) kopyalandı: boş A4 kenar boşlukları kırpıldı, program etiketleri silindi; çizimler ve renkler aynen korundu.
- Site ikonları simgenin 07 numaralı varyantından (koyu zemin, krem simge, altın baklava) üretildi. Paylaşım görselinde 24 numaralı dikey logo kullanıldı.
- Orijinal logo klasörü (`KEBAPNAME LOGOLAR-SVG/`) sadece yerelde durur; `.gitignore` ve `_config.yml` ile repo ve site dışında tutulur.
- Logoyu değiştirmek için yeni SVG'yi `assets/images/logo/` altına koyup `_data/site.yml`'deki yolu ve `width`/`height` oranını güncelleyin.

Paylaşım görselinin açıklaması (ekran okuyucular için) `_data/i18n/tr.yml` içinde `meta.og_image_alt` satırındadır.

## Menü nasıl güncellenir?

Menü tek bir dosyada durur: `_data/menu.yml`. Sayfa (`/menu/`) bu dosyadan otomatik oluşur; HTML'ye dokunmanız gerekmez. Değişiklikten sonra önizlemede kontrol edin (`bundle exec jekyll serve`).

**İki şube, iki liste:**

Menü sayfası (`/menu/`) bir **şube seçim sayfasıdır**; her şubenin menüsü kendi sayfasındadır. Menü sayfalarında diğer şubenin menüsüne doğrudan bağlantı yoktur (yanlış şubenin menüsüne bakılmasın diye); geçiş "Şube seçimine dön" ile seçim sayfasından yapılır.

| Şube | Menünün yeri (veri) | Menü sayfası | Kategori adresleri |
|---|---|---|---|
| Kebapname Bulvar | dosyanın en altındaki `categories:` listesi | `/menu/bulvar/` (`menu/bulvar.html`) | `/menu/bulvar/#corbalar`, `/menu/bulvar/#kebaplar` … |
| Kebapname Terrapark | `branches:` → `terrapark:` → `categories:` listesi | `/menu/terrapark/` (`menu/terrapark.html`) | `/menu/terrapark/#corbalar`, `/menu/terrapark/#kebaplar` … |

Menü sayfalarının başlığı ("Kebapname Bulvar Menüsü"), sekme başlığı ("Menü · Kebapname Bulvar"), açıklaması ve şube etiketleri `_data/branches.yml` (`name`, `short_name`, `menu_url`) ve `_data/i18n/tr.yml` (`menu:` bölümü) dosyalarından otomatik gelir.

**Eski adresler:** Menüler eskiden tek sayfada sekmelerdeydi (`/menu/#bulvar`, `/menu/#terrapark`, `/menu/#kebaplar`, `/menu/#terrapark-kebaplar`). `menu/index.html` içindeki küçük bir betik bu adresleri yeni sayfalara çevirir (`#` sonrası sunucuya gitmediği için GitHub Pages bunu sunucuda yapamaz).

**Yeni bir şube eklemek:** `_data/branches.yml`'e şubeyi (`menu_url` dahil) ve `_data/menu.yml`'e `branches:` altında ayarlarını ekleyin, `menu/bulvar.html`'i kopyalayıp `branch_id`, `ref` ve `permalink` satırlarını değiştirin.

İki listenin biçimi aynıdır. Her kategoride `items` (ürünler), isteğe bağlı `extras` (ilaveler, ör. Kaşar) ve `note` (bölüm notu) bulunur. Her ürünün değişmeyen bir `id`'si vardır (ör. `adana-kebap`).

> **Dikkat:** İki şubede ortak olan ürünler (ör. Adana Kebap) iki listede ayrı ayrı durur. Ortak bir ürünün fiyatı veya açıklaması değişirse **iki listede de** güncelleyin. Bir şubeye özel değişiklikte sadece o şubenin listesini değiştirin.

**Doğru şubeyi bulmak:** dosyada ürün adını arayın (ör. "Adana Kebap"). İlk sonuç `branches:` → `terrapark:` altındaysa Terrapark'tır (girintisi daha derindir); dosyanın sonundaki `categories:` altındaysa Bulvar'dır.

**Fiyat değiştirmek:** ürünü ilgili şubenin listesinde bulun, `price` satırındaki sayıyı değiştirin. Sadece sayı yazın (ör. `price: 650`); "₺" sitede otomatik eklenir.

**Ürün eklemek:** ilgili şubenin ilgili kategorisindeki `items` listesine, **üstündeki ürünlerle aynı girintiyle** yeni bir blok ekleyin. Sıra, sayfadaki sıradır.

```yaml
      - id: yeni-urun-adi            # küçük harf, Türkçe karakter yok, boşluk yerine tire; aynı listede tekrar etmesin
        name: { tr: "Yeni Ürün Adı", en: null }
        description: { tr: "Menüdeki açıklama.", en: null }   # açıklama yoksa: { tr: null, en: null }
        price: 500
```

(Terrapark listesinde girinti dört boşluk daha fazladır; üstteki ürünü örnek alın.)

**Ürün kaldırmak:** ürünün dört satırlık bloğunu ilgili şubenin listesinden silin.

**Kategori eklemek veya kaldırmak:** kategori bloğunu (`- id:`, `name:`, `items:` …) ilgili şubenin listesine ekleyin ya da silin. Kategori çubuğu ve bağlantılar otomatik oluşur.

**Şube ayarları:** `branches` bölümünde her şube için:

```yaml
branches:
  bulvar:
    ready: true                          # false iken sayfada "menü buraya gelecek" yazısı görünür
  terrapark:
    ready: true
    categories: [...]                    # Terrapark'ın kendi listesi (yoksa Bulvar'ın listesi kullanılır)
    # İsteğe bağlı, listeyi değiştirmeden küçük farklar için:
    # unavailable: [kuzu-karski]         # bu şubede gösterilmeyecek ürünler
    # prices: { adana-kebap: 640 }       # bu şubede farklı olan fiyatlar
```

**Yazım kuralları (iki şubede aynı):** menü metni orijinal menüden aynen alınır. Ürün adları başlık biçimindedir (Kaşarlı Pide); Adana, Urfa gibi özel isimler büyük harfle ve ek alırken kesme işaretiyle yazılır (Adana'dan); gramaj "gr" ile yazılır; ilave adı "Kaşar"dır.

**İngilizce eklemek:** her `name`, `description` ve `note` satırındaki `en: null` yerine çeviriyi yazın (ör. `en: "Lentil soup"`), iki şubenin listesinde de. İngilizce sayfada açıklaması veya notu çevrilmemiş satırlar gizlenir (Türkçe gösterilmez); adı çevrilmemiş ürünlerde Türkçe ad gösterilir. Menünün İngilizce sayfası, çeviri tamamlanınca README'deki "İngilizce sayfa nasıl eklenir?" adımlarıyla açılır.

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
