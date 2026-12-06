# Kebapname web sitesi

Kebapname restoranını tanıtan statik site. İki şube var: **Kebapname Bulvar** ve **Kebapname Terrapark**.
GitHub Pages'te `dilaberfin.github.io` reposundan yayınlanır. Başlangıç noktası HTML5 UP'ın "Twenty" şablonu (CC BY 3.0).

## Temel kurallar
- **Bilgi uydurma.** Adres, telefon, saat, fiyat, e-posta, sosyal hesap, şube özellikleri gibi gerçek bilgiler kullanıcıdan gelmeden yazılmaz. Eksik her yere net bir yer tutucu konur: `[... buraya gelecek]`. Veri dosyalarında eksik değer `null` olur ve şablon bunu "[… eklenecek]" diye gösterir. Tüm yer tutucular `grep -rn "buraya gelecek\|eklenecek" --include=*.html --include=*.yml .` ile bulunur.
- Site dili Türkçe. İngilizce sonradan eklenecek; arayüz metinleri sabit yazılmaz, `_data/i18n/<dil>.yml` dosyasından okunur.
- Dış servise bağlanma (form servisi, harita iframe'i, analitik, CDN, Google Fonts) yok. Gerekirse önce kullanıcıya sorulur.
- Commit ve push sadece kullanıcı isteyince yapılır. GitHub Pages `main` dalından yayınlanır.
- HTML5 UP atfı footer'da küçük bir satır olarak kalır (lisans gereği). `LICENSE.txt` silinmez.

## Teknik yapı
- **Jekyll** (GitHub Pages'in yerleşik derleyicisi). Eklenti yok, build workflow'u yok; push sonrası GitHub derler.
- Ortak parçalar: `_layouts/` (default, page), `_includes/` (head, header, footer, logo, branch-card, menu-list, placeholder, icons/).
- Veriler: `_data/site.yml` (logo, sosyal hesaplar), `_data/branches.yml` (şube bilgileri), `_data/menu.yml` (menü), `_data/i18n/tr.yml` + `en.yml` (arayüz metinleri).
- CSS: tek dosya `assets/css/main.css`, CSS değişkenleriyle (Sass yok). JS: `assets/js/site.js`, saf JavaScript (jQuery yok). Site JS kapalıyken de çalışmalı.
- İkonlar satır içi SVG (`_includes/icons/`). Font Awesome yok.
- Şablonlarda (`_includes/`, `_layouts/`) sabit metin yazılmaz; tüm metinler `_data/i18n/<dil>.yml` dosyasından gelir. Sayfa gövdeleri her dilin kendi sayfa dosyasındadır.
- SEO: `head.html` her sayfaya açıklama (`description` → `intro` → `meta.default_description`), Open Graph etiketleri ve iki dil varsa `hreflang` + `x-default` ekler. Paylaşım görseli ve favicon yolları `_data/site.yml` içinde (README'de tablo). `noindex: true` olan sayfada canonical yazılmaz (404). `sitemap.xml` `jekyll-sitemap` ile üretilir, `robots.txt` repo kökünde.
- Menüde `aria-current="page"` tam o sayfa, `aria-current="true"` o bölümün alt sayfası (front matter'da `section:`).
- Üst menü (`_data/nav.yml`): Ana Sayfa, Bulvar, Terrapark (şube öğeleri diğerleriyle aynı görünür; metin `branches.yml` → `short_name`), Menü, Hakkında, İletişim. "Şubeler" menüde yok; `/subeler/` genel bakış sayfası olarak duruyor.
- Eski adresler için `jekyll-redirect-from` (`redirect_from:` front matter).
- Orijinal fotoğraflar `fotograflar/` (ve eski `Kebapname/`) klasöründe; ikisi de `.gitignore` + `_config.yml` exclude'da, dokunulmaz. Siteye sadece işlenmiş kopyalar girer (`assets/images/<bölüm>/`, küçük harf, Türkçe karaktersiz ad; sRGB, üst verisi silinmiş, WebP + JPEG yedek). Orijinal dosya adı repoya yazılmaz.
- Fontlar siteye gömülü: `assets/fonts/`. Dış font isteği yok. Montserrat ve EB Garamond değişken (variable) `woff2` dosyaları Fontsource'tan (`@fontsource-variable/*@5.3.0`) alındı, lisans SIL OFL 1.1 (her klasörde `OFL.txt`). Her font için iki dosya var: `latin` (ç, ö, ü, ı) ve `latin-ext` (ğ, ş, İ, ₺). `@font-face` tanımları `unicode-range` ile `main.css` başında.
- Sabon gelince: web lisanslı `woff2` dosyasını `assets/fonts/sabon/` altına koy ve `main.css`'in font bölümüne `font-family: "Sabon"` için `@font-face` ekle. `--font-serif` zaten önce Sabon'u dener; EB Garamond dosyaları o zaman silinebilir.

### Sayfalar ve URL'ler
| Sayfa | Dosya | URL |
|---|---|---|
| Ana sayfa | `index.html` | `/` |
| Şubeler | `subeler/index.html` | `/subeler/` |
| Şube bilgi sayfası | `bulvar/index.html`, `terrapark/index.html` | `/bulvar/`, `/terrapark/` (eski `/subeler/bulvar/` yönlenir) |
| Menü (şube seçimi) | `menu/index.html` | `/menu/` (eski `#bulvar`, `#terrapark`, `#kategori` adreslerini yeni sayfalara yönlendirir) |
| Şube menüsü | `bulvar/menu.html`, `terrapark/menu.html` (gövde: `_includes/menu-page.html`) | `/bulvar/menu/`, `/terrapark/menu/` (eski `/menu/bulvar/` yönlenir) |
| Hakkında | `hakkinda/index.html` | `/hakkinda/` |
| İletişim | `iletisim/index.html` | `/iletisim/` |
| 404 | `404.html` | — |

Her sayfanın front matter'ında `lang` (`tr`), `ref` (dilden bağımsız sayfa kimliği, ör. `home`, `menu`) ve `title` bulunur.

### Dil (i18n) mimarisi
- Türkçe kökte (`/`), İngilizce `/en/` altında olacak (`/en/`, `/en/branches/`, `/en/menu/`…).
- Yeni dil eklemek için:
  1. `_data/i18n/en.yml` dosyasını `tr.yml` ile aynı anahtarlarla doldur.
  2. Her Türkçe sayfanın İngilizce kopyasını `en/` altında oluştur, `lang: en` ve **aynı `ref`** değerini ver.
  3. `_config.yml` içindeki `languages` listesine `en` ekle. Dil değiştirici ve `hreflang` linkleri aynı `ref` değerine sahip sayfayı otomatik bulur.
  4. `_data/menu.yml` ve `_data/branches.yml` içindeki `en:` alanlarını doldur.

### Logo
Logo dosyaları `assets/images/logo/`, yolları `_data/site.yml` → `logo.header` / `logo.footer` / `logo.banner`. Header linki `_includes/logo.html` (adı: `logo_home`, "Kebapname, ana sayfa"); footer ve banner logoları dekoratif (`alt=""`). Ana sayfa banner'ında vitray fotoğrafı ve logo var (ikisi de dekoratif, metin yok); sayfanın h1'i (slogan) tanıtım bölümünde. Ana sayfada header en üstteyken şeffaf (sadece JS varken; kaydırınca/mobil menü açıkken dolu), diğer sayfalarda hep dolu. Zemin koyu olduğu için krem varyantlar kullanılır; logo eğilmez, kırpılmaz, rengi değiştirilmez. Orijinal 26 SVG `KEBAPNAME LOGOLAR-SVG/` klasöründe yerelde durur, repoya girmez. Ayrıntılı tablo README'de.

### Menü verisi
`_data/menu.yml`. **Bulvar:** dosyanın sonundaki ortak `categories` listesi. **Terrapark:** `branches.terrapark.categories` (kendi tam listesi; menüsü Bulvar'dan çok farklı: Tavalar bölümü, 32 ürün farkı, farklı sıra). Şablon şubenin kendi listesi varsa onu, yoksa ortak listeyi kullanır (`_includes/menu-list.html` + `menu-item.html`). Biçim: her ürünün sabit `id`'si, `name`/`description`/`note` için `tr` ve `en`, `price` sayı (TL); ilaveler `extras`, bölüm notu `note`. Ek şube ayarları: `ready` (false → yer tutucu), `unavailable: [id]`, `prices: { id: fiyat }`. İki şubede ortak ürünler iki listede ayrı durur; ortak değişiklik iki yerde yapılır.
Menü sayfaları ayrıdır (yanlış şube riskine karşı): menü sayfasında diğer şubenin menüsüne doğrudan bağlantı konmaz; geçiş sadece `/menu/` şube seçim sayfasından. Şube menü sayfalarında `menu_page: true` + `branch_id` + `section: branch-<şube>` (üst menüde o şubenin butonu "bu bölümdesiniz" olarak dolu görünür); başlık bandı (geri bağlantısı, şube etiketi, "Kebapname Bulvar Menüsü" h1) `_layouts/page.html`, sekme başlığı/açıklama `head.html`. Başlık sırası: h1 şube menüsü → h2 kategori → h3 ilaveler.
Menü metni kaynak PDF'ten aynen alınır; düzeltme veya uydurma (alerjen, etiket, gramaj, görsel) yapılmaz. Kullanıcının yazım kararları (iki şubede aynı): özel isimler büyük harf (Adana, Urfa) ve ekte kesme işareti (Adana'dan); "gram" yerine "gr"; Ezmeli açıklamalarında "harmanlanır." (nokta); "Kaşar Farkı" yerine "Kaşar"; "Emirdağ Pidesi"; "1,5" Karışık Izgara'ya ait. Kuzu Karski ve PDF'teki diğer noktalamalar aynen. Kaynak PDF'ler proje klasöründe ve `.gitignore`'da (`*.pdf`).

## Tasarım sistemi
- Ton: sıcak, Anadolu esintili, gelenekten moderne; sade, şık, erişilebilir.
- Renkler: marka renkleri `KEBAPNAME-RENKLER.pdf` ("Renk Paleti V1", repoda değil) ile birebir; logolarla da uyumlu. Hepsi `assets/css/main.css` başındaki değişkenlerde, başka yerde sabit renk yazılmaz (saydam tonlar `color-mix()` ile değişkenden türetilir).
  - `--c-rust` #B33D26 Köz Kırmızısı (7599 C): butonlar, CTA bandı, vurgu çizgileri
  - `--c-cream` #EFE6D8 Kireçtaşı Kremi (9225 C): zemin
  - `--c-ink` #25282A Bazalt Siyahı (426 C): metin, koyu bölümler
  - `--c-gold` #8B6F4E Pirinç (874 C): süs, çizgi, açık zeminde odak çerçevesi (krem üstünde 3.8:1, metinde kullanılmaz)
  - Türetilmiş (erişilebilirlik için bilerek farklı): `--c-rust-text` #9E3520 küçük metin/bağlantı/fiyat (krem üstünde 5.7:1; PDF kırmızısı 4.7:1 sınırda), `--c-rust-dark` #8F3020 üzerine gelme, `--c-gold-light` #C9AE7E koyu zeminde vurgu/odak; CTA bandında odak çerçevesi açık krem (açık altın kırmızı üstünde 2.7:1 kalıyordu).
- Fontlar: başlıklarda Sabon (lisanslı dosya henüz yok, geçici yedek EB Garamond), gövde ve arayüzde Montserrat. `--font-serif: "Sabon", "EB Garamond", Georgia, serif;`
- Boşluk ölçeği 4px tabanlı (`--space-*`). Kapsayıcı en fazla 1200px.

## Erişilebilirlik ve mobil (zorunlu)
- WCAG AA renk kontrastı. `user-scalable=no` yok. `<html lang>` her sayfada doğru.
- "İçeriğe geç" bağlantısı, her sayfada tek `h1`, seviye atlamayan başlıklar.
- Görünür klavye odağı (`:focus-visible`); `outline: 0` yasak.
- Menü klavyeyle çalışır, aktif sayfada `aria-current="page"`. Mobil menü butonu gerçek `<button>`, `aria-expanded` ve `aria-controls` ile, Esc ile kapanır.
- Anlamlı `alt` metinleri; dekor görsellerde `alt=""`.
- `prefers-reduced-motion` desteklenir. Dokunma hedefleri en az 44×44px.
- Form eklenirse görünür `<label>` ve doğru input tipleri.

## Yerel önizleme
GitHub Pages Ruby 3.3 kullanır; yerelde de Ruby 3.3 kullanın (Ruby 4.x `github-pages` ile uyumlu değil). macOS'un kendi Ruby'si (2.6) çok eski.

1. Ruby 3.3'ü kurun (macOS, Homebrew ile):
```bash
brew install ruby@3.3
```
2. Ruby 3.3'ü PATH'e ekleyin: Homebrew kurulum sonunda gereken satırı gösterir (Apple Silicon'da genellikle `export PATH="/opt/homebrew/opt/ruby@3.3/bin:$PATH"`). Bu satırı kabuk ayar dosyanıza ekleyip yeni bir Terminal açın; `ruby -v` 3.3.x göstermeli.
3. Proje klasöründe paketleri kurun:
```bash
bundle install
```
4. Önizlemeyi başlatın:
```bash
bundle exec jekyll serve --livereload
```
Site `http://localhost:4000` adresinde açılır; dosya kaydedilince sayfa kendini yeniler. Durdurmak için Ctrl+C.

`Gemfile`, GitHub Pages'in sürümüne sabittir: `github-pages = 232` (Jekyll 3.10.0). GitHub sürümü yükseltirse (https://pages.github.com/versions/) numarayı güncelleyip `bundle update github-pages` çalıştırın. "To use retry middleware with Faraday…" uyarısı zararsızdır.
