# Gerçek Ekran Görüntüleri Ekleme Rehberi

v1 sürümünde `src/data/screens.ts` içindeki tüm önizlemeler dürüstlük ilkesi gereği `illustrative_mockup` (`isMockup: true`, `imageSrc: null`) olarak işaretlenmiştir. Gerçek BEÜN Academy mobil uygulama ekran görüntüleri hazır olduğunda aşağıdaki adımlarla eklenebilir.

## 1. Hedef Klasör ve Dosya İsimleri

Görselleri `public/images/screens/` klasörüne aşağıdaki adlarla yerleştirin:

| Kart ID (`src/data/screens.ts`) | Sekme (`tabLabel`) | Hedef Dosya Yolu | Önerilen Ekran |
|---|---|---|---|
| `screen-home-mockup` | `Ana Sayfa` | `public/images/screens/home-android.webp` | Ana Sayfa ve Öğrenme Yolu |
| `screen-catalog-mockup` | `Eğitim Kataloğu` | `public/images/screens/catalog-android.webp` | Eğitim Kataloğu ve Dersler |
| `screen-quiz-review-mockup` | `Quiz` | `public/images/screens/quiz-android.webp` | Quiz ve Sınav Deneyimi |
| `screen-progress-profile-mockup` | `İlerleme` | `public/images/screens/progress-android.webp` | İlerleme Takibi ve Kullanıcı Profili |

## 2. Önerilen Görsel Standartları

- **En-boy oranı:** `9:19.5` (dikey / portrait mobil ekran)
- **Önerilen çözünürlük:** `1080 × 2340` px (minimum `720 × 1560` px)
- **Biçim:** **WebP** (tercih edilir, kalite `%82–88`, hedef `< 200 KB`/görsel) veya **PNG**
- **Gizlilik kontrolü:** Gerçek kullanıcı e-postası, ad-soyad, token veya kişisel veri içeren alanları paylaşmadan önce maskeleyin / test hesabı kullanın.

## 3. Tek Adımda Güncelleme (`src/data/screens.ts`)

İlgili kayıt için `assetType`, `isMockup`, `badgeLabel`, `caption`, `imageSrc` ve `imageAlt` alanlarını güncelleyin:

```ts
{
  // ...
  caption: 'BEÜN Academy Android v0.1.3 — Eğitim Kataloğu',
  assetType: 'real_screenshot',
  imageSrc: '/images/screens/catalog-android.webp',
  imageAlt: 'BEÜN Academy Android uygulamasında eğitim kataloğu ve öğrenme yolları ekranı',
  badgeLabel: 'Gerçek Ekran Görüntüsü',
  isMockup: false,
}
```

## 4. Güncelleme Sonrası Doğrulama

Görseller eklendikten sonra aşağıdaki kontrolleri çalıştırın:

```bash
npm run typecheck
npm run lint
npm test
npm run build
```

Arayüz bileşenleri (`ScreensPreview` ve `ScreensPage`), `assetType === 'real_screenshot' && imageSrc` olduğunda görseli otomatik olarak `<img>` etiketi ve **“Gerçek Ekran Görüntüsü”** rozetiyle gösterir; aksi durumda dürüst **“Örnek Arayüz”** mockup görünümünü korur.
