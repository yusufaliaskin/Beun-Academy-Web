import type { ScreenItem } from '../types';

/**
 * Screen previews & illustrative mockups ordered for the 4 interactive iPhone tabs:
 * 1. Ana Sayfa (/images/screens/home-android.webp)
 * 2. Eğitim Kataloğu (/images/screens/catalog-android.webp)
 * 3. Quiz (/images/screens/quiz-android.webp)
 * 4. İlerleme (/images/screens/progress-android.webp)
 *
 * All v1 entries are explicitly labeled as illustrative mockups (`isMockup: true`)
 * until verified production screenshots are placed in `public/images/screens/`.
 * See `docs/design/screenshots-guide.md` for target filenames and update steps.
 */
export const screens: ScreenItem[] = [
  {
    id: 'screen-home-mockup',
    tabLabel: 'Ana Sayfa',
    title: 'Ana Sayfa ve Öğrenme Yolu',
    caption: 'Örnek Arayüz / Mockup — Ana sayfa ve öğrenme yolu düzeni',
    description:
      'Kaldığınız dersten devam etmeyi ve adım adım öğrenme yollarını takip etmeyi temsil eden örnek ana ekran görünümü.',
    assetType: 'illustrative_mockup',
    platform: 'android',
    // Target real screenshot path: '/images/screens/home-android.webp'
    imageSrc: null,
    imageAlt: 'BEÜN Academy ana sayfa ve öğrenme yolu ekranı örnek arayüz çizimi',
    aspectRatio: '9/19.5',
    badgeLabel: 'Örnek Arayüz',
    isMockup: true,
    featureCategoryId: 'learning_paths',
    highlights: ['Öğrenme yolları', 'Devam edilen dersler', 'Hızlı erişim kartları'],
    order: 1,
  },
  {
    id: 'screen-catalog-mockup',
    tabLabel: 'Eğitim Kataloğu',
    title: 'Eğitim Kataloğu ve Dersler',
    caption: 'Örnek Arayüz / Mockup — Mobil eğitim kataloğu düzeni',
    description:
      'Konulara göre gruplanmış eğitim kartlarını ve sade kategori filtrelerini temsil eden örnek arayüz görünümü.',
    assetType: 'illustrative_mockup',
    platform: 'android',
    // Target real screenshot path: '/images/screens/catalog-android.webp'
    imageSrc: null,
    imageAlt: 'BEÜN Academy eğitim kataloğu ve dersler ekranı örnek arayüz çizimi',
    aspectRatio: '9/19.5',
    badgeLabel: 'Örnek Arayüz',
    isMockup: true,
    featureCategoryId: 'catalog',
    highlights: ['Eğitim kataloğu', 'Sade kategori filtreleri', 'Video destekli dersler'],
    order: 2,
  },
  {
    id: 'screen-quiz-review-mockup',
    tabLabel: 'Quiz',
    title: 'Quiz ve Sınav Deneyimi',
    caption: 'Örnek Arayüz / Mockup — Soru çözümü ve tekrar akışı',
    description:
      'Bilgi ölçme sınavlarını ve yanlış cevaplanan soruların tekrar çözülmesini temsil eden örnek görünüm.',
    assetType: 'illustrative_mockup',
    platform: 'android',
    // Target real screenshot path: '/images/screens/quiz-android.webp'
    imageSrc: null,
    imageAlt: 'BEÜN Academy quiz ve yanlış cevap tekrarı ekranı örnek arayüz çizimi',
    aspectRatio: '9/19.5',
    badgeLabel: 'Örnek Arayüz',
    isMockup: true,
    featureCategoryId: 'quizzes',
    highlights: ['Sınav ve quiz ekranı', 'Anında geri bildirim', 'Yanlış cevapları tekrar çözme'],
    order: 3,
  },
  {
    id: 'screen-progress-profile-mockup',
    tabLabel: 'İlerleme',
    title: 'İlerleme Takibi ve Kullanıcı Profili',
    caption: 'Örnek Arayüz / Mockup — Kişisel öğrenme özeti',
    description:
      'Tamamlanan içerikleri, mini projeleri ve profil ayarlarını özetleyen temsilî mobil ekran yerleşimi.',
    assetType: 'illustrative_mockup',
    platform: 'android',
    // Target real screenshot path: '/images/screens/progress-android.webp'
    imageSrc: null,
    imageAlt: 'BEÜN Academy öğrenme ilerlemesi ve profil ekranı örnek arayüz çizimi',
    aspectRatio: '9/19.5',
    badgeLabel: 'Örnek Arayüz',
    isMockup: true,
    featureCategoryId: 'progress',
    highlights: ['İlerleme göstergeleri', 'Mini proje listesi', 'Kullanıcı profili'],
    order: 4,
  },
];
