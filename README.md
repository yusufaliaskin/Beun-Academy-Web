# BEÜN Academy Web

**BEÜN Academy** mobil uygulamasının bağımsız, statik-öncelikli resmi tanıtım, özellikler, ekranlar ve indirme merkezi web sitesi.

> **Önemli Not:** Bu proje bir öğrenme yönetim sistemi (LMS) değildir; mobil uygulama deposundan ve Supabase ortamından tamamen bağımsızdır. v1 sürümünde herhangi bir backend veya veritabanı gerektirmez.

---

## Teknoloji Yığını

- **Arayüz:** React 19, TypeScript 6 (strict), React Router 7
- **Derleme & Stil:** Vite 8, Tailwind CSS 4 (`@tailwindcss/vite`), Apple minimalizmi + ince Liquid Glass tasarım dili (BEÜN kurumsal mavisi `#0032A0`)
- **3B & Hareket:** Three.js, React Three Fiber, `@react-three/drei`, Motion (`reducedMotion="user"`), Lucide Icons
- **QR & Doğrulama:** `uqr` (istemci tarafında satır içi SVG QR kod)
- **Test & Kalite:** ESLint 10, Vitest 5, Testing Library, Playwright (Chrome / Firefox / WebKit), `@axe-core/playwright`, Lighthouse
- **Barındırma & CI:** Netlify (`netlify.toml`), Cloudflare Pages Free (`public/_redirects`, `public/_headers`), GitHub Actions (`.github/workflows/ci.yml`)

---

## Mimari ve Rotalar (11 Kanonik + 2 Eski Yönlendirme + 404)

| Rota | Sayfa | Açıklama |
| --- | --- | --- |
| `/` | `HomePage` | Hero (`Öğrenmenin yeni yolu.`), 3B iPhone Pro vitrini, 6 bölüm akışı |
| `/hakkinda` | `AboutPage` | Misyon, vizyon, ilkeler, şeffaflık notları |
| `/ozellikler` | `FeaturesPage` | 9 doğrulanmış mobil özellik kategorisi ve filtreleme |
| `/uygulama-ekranlari` | `ScreensPage` | Etkileşimli 3B iPhone Pro vitrini + büyütülebilir ekran kartları |
| `/indir` | `DownloadPage` | 6 platformlu indirme merkezi (Android, iPhone, iPad, Windows, macOS, Linux), QR kod, SHA-256 doğrulama |
| `/surumler` | `ReleasesPage` | Doğrulanmış sürüm geçmişi (yalnızca `v0.1.3`) |
| `/haberler` & `/haberler/:slug` | `NewsPage` / `NewsDetailPage` | Duyurular (varsayılan dürüst boş durum) |
| `/sss` | `FaqPage` | Türkçe duyarlı arama ve 6 kategori filtresi |
| `/destek` | `SupportPage` | Sorun giderme kartları ve şeffaf iletişim notu |
| `/gizlilik` | `PrivacyPage` | Taslak / hukuki inceleme gerekli uyarılı Gizlilik Politikası |
| `/kullanim-kosullari` | `TermsPage` | Taslak / hukuki inceleme gerekli uyarılı Kullanım Koşulları |
| `/hakkimizda`, `/ekranlar` | `301` yönlendirme | `/hakkinda` ve `/uygulama-ekranlari` rotalarına kalıcı yönlendirme |

---

## Doğrulanmış Android Sürümü (`v0.1.3`)

- **İndirme bağlantısı:** `https://github.com/yusufaliaskin/BEUNACADEMY/releases/download/v0.1.3/BEUN-Academy-v0.1.3-android.apk`
- **Dosya boyutu:** `107.636.936` bayt (`102,65 MB`)
- **Yayın tarihi:** `2026-12-21` (`versionCode: 10`)
- **Gerçek dosya SHA-256 özeti** (doğrudan indirilen APK üzerinden `Get-FileHash -Algorithm SHA256` ve `SHA256SUMS.txt` ile birebir doğrulandı):
  ```
  a29e20cdf9f4c957166c8323aa61776cd1c0439f74e23def24681775ccc0243a
  ```
- **Diğer platformlar:** Windows (`Yakında` — yalnızca kod imzalı paket yayımlanır), iPhone / iPad / macOS / Linux (`Duyurulmadı`). Sahte indirme bağlantısı bulunmaz.

---

## Kurulum ve Geliştirme Komutları

Ön koşul: **Node.js 22 LTS** ve **npm**.

```bash
npm install
npm run dev
npm run typecheck
npm run lint
npm test
npm run build
npm run preview
npx playwright test --project=chrome
```

---

## İçerik ve Ortam Değişkenleri

Tüm içerikler `src/data/` altında yönetilir ve bileşenler verilere `src/lib/content/` (`ContentRepository`) üzerinden erişir:

- `src/data/releases.ts` — Merkezi Android `v0.1.3` indirme ve SHA-256 kaydı
- `src/data/downloads.ts` — 6 platformluk indirme merkezi kayıtları
- `src/data/screens.ts` — 4 vitrin ekranı (gerçek ekran görüntüleri için bkz. `docs/design/screenshots-guide.md`)
- `src/data/news.ts` — Varsayılan `showDemoItems: false`
- `src/data/faq.ts` — Türkçe arama/filtre destekli 6 kategori SSS

| Değişken | Açıklama | Varsayılan |
| --- | --- | --- |
| `VITE_SITE_URL` | Kanonik URL (`canonical`, Open Graph meta etiketleri) | Tanımsız |
| `VITE_ADMIN_PANEL_URL` | Gelecekteki Admin Panel bağlantısı (yalnızca `https://`) | Boş (arayüzde gizli) |

---

## Doğrulanmış QA ve Lighthouse Sonuçları

Son bağımsız RC denetim sonuçları (`FINAL DESIGN & RC APPROVED`):

- **`npm run typecheck`:** `0` hata
- **`npm run lint`:** `0` hata / `0` uyarı
- **`npm test` (Vitest):** `5` dosya, **37/37** test başarılı
- **Playwright (3 tarayıcı, 11 kanonik rota × `320/375/768/1024/1440px`):**
  - **Chrome:** **19/19 PASS** (11/11 WCAG 2.2 AA axe-core, 0 taşma)
  - **Firefox:** **18/18 PASS** (11/11 WCAG 2.2 AA axe-core, 0 taşma)
  - **WebKit:** **17/18 PASS** (11/11 WCAG 2.2 AA axe-core, 0 taşma)
- **Lighthouse (`/`):**
  - **Mobil:** Performance `85` | Accessibility `98` | Best Practices `100` | SEO `100`
  - **Masaüstü:** Performance `89` | Accessibility `100` | Best Practices `100` | SEO `100`

---

## Yayınlama (Netlify & Cloudflare Pages)

- **Netlify:** Kök dizindeki `netlify.toml` (`npm run build`, `publish = "dist"`, `NODE_VERSION = "22"`), `public/_redirects` (301 eski rota yönlendirmeleri + SPA fallback) ve `public/_headers` (CSP ve önbellek kuralları) otomatik olarak algılanır.
- **Cloudflare Pages Free:** [Cloudflare Pages Free Dağıtım Rehberi](docs/deployment/cloudflare-pages.md)

---

## Onay / Veri Girişi Bekleyen Alanlar

- Resmî destek/iletişim e-posta adresi ve kurumsal iletişim bilgileri
- Gerçek uygulama ekran görüntüleri (`public/images/screens/` — şu an dürüst `Örnek Arayüz / Mockup` gösterilir)
- Gerçek haber ve duyuru içerikleri
- Hukuk onaylı **Gizlilik Politikası** ve **Kullanım Koşulları** metinleri
- Kod imzalı Windows masaüstü paketi ve özel alan adı yapılandırması
