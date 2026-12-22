import type { ReleaseRecord } from '../types';

/**
 * Published, verified releases only.
 * Platform availability slots (including unreleased mobile/desktop targets) live in `src/data/downloads.ts`.
 */
export const releases: ReleaseRecord[] = [
  {
    id: 'android-v0.1.3',
    platform: 'android',
    label: 'Android (APK)',
    shortDescription: 'BEÜN Academy mobil uygulamasının doğrulanmış ve imzalı Android sürümü.',
    status: 'available',
    version: '0.1.3',
    versionCode: 10,
    fileName: 'BEUN-Academy-v0.1.3-android.apk',
    downloadUrl:
      'https://github.com/yusufaliaskin/BEUNACADEMY/releases/download/v0.1.3/BEUN-Academy-v0.1.3-android.apk',
    sourceUrl: 'https://github.com/yusufaliaskin/BEUNACADEMY/releases/tag/v0.1.3',
    checksumSourceUrl:
      'https://github.com/yusufaliaskin/BEUNACADEMY/releases/download/v0.1.3/SHA256SUMS.txt',
    fileSizeBytes: 107636936,
    fileSizeLabel: '102,65 MiB',
    contentType: 'application/vnd.android.package-archive',
    releaseDate: '2026-12-21',
    minOsVersion: null,
    sha256: 'a29e20cdf9f4c957166c8323aa61776cd1c0439f74e23def24681775ccc0243a',
    sha256Verified: true,
    signed: true,
    releaseNotes: [
      'Üretim anahtarıyla imzalanmış Android APK paketi (4 ABI desteği, 16 KiB sayfa hizalamalı, debuggable=false).',
      'Web ve Windows dağıtım kanalı yönlendirme düzeltmesi.',
      'CI ve uygulama içi güncelleme kontrol süreçlerinde iyileştirmeler.',
    ],
    installSteps: [
      {
        order: 1,
        title: 'APK Dosyasını İndirin',
        description:
          'İndirme Merkezi üzerindeki Android indirme düğmesine dokunarak BEUN-Academy-v0.1.3-android.apk dosyasını cihazınıza indirin.',
        iconKey: 'download',
      },
      {
        order: 2,
        title: 'Dosya Boyutu ve SHA-256 Özetini Doğrulayın',
        description:
          'İndirilen dosyanın 102,65 MiB (107.636.936 bayt) olduğundan emin olun ve isteğe bağlı olarak SHA-256 değerini bu sayfadaki doğrulanmış özetle veya SHA256SUMS.txt dosyasıyla karşılaştırın.',
        iconKey: 'shield-check',
      },
      {
        order: 3,
        title: 'Bilinmeyen Uygulamaları Yükle İzni Verin',
        description:
          'Android, mağaza dışından indirilen APK dosyaları için tek seferlik izin ister. Ayarlar > Uygulamalar > Özel uygulama erişimi > Bilinmeyen uygulamaları yükle bölümünden tarayıcınız veya dosya yöneticiniz için izin verin.',
        warning:
          'Güvenliğiniz için APK dosyasını yalnızca bu sayfadaki doğrulanmış GitHub Releases bağlantısından indirin.',
        iconKey: 'settings',
      },
      {
        order: 4,
        title: 'APK Kurulumunu Tamamlayın',
        description:
          'İndirilen dosyayı açın, “Yükle” düğmesine dokunun ve kurulumun tamamlanmasını bekleyin.',
        iconKey: 'smartphone',
      },
      {
        order: 5,
        title: 'BEÜN Academy Uygulamasını Açın',
        description:
          'Kurulum tamamlandıktan sonra uygulama çekmecesinden BEÜN Academy’yi başlatabilir ve öğrenme deneyimine hemen geçebilirsiniz.',
        iconKey: 'check-circle',
      },
    ],
    updateGuide: {
      title: 'Yeni Sürüme Güncelleme Rehberi',
      summary:
        'Mevcut bir Android sürümünü güncellerken aynı imza anahtarıyla yayınlanan yeni APK dosyasını doğrudan üzerine kurabilirsiniz.',
      steps: [
        {
          order: 1,
          title: 'Sürüm Bilgisini Kontrol Edin',
          description:
            'Yeni bir sürüm yayınlandığında Sürümler (/surumler) ve İndirme Merkezi (/indir) sayfalarında sürüm numarası ile SHA-256 bilgisi güncellenir.',
          iconKey: 'info',
        },
        {
          order: 2,
          title: 'Yeni APK Dosyasını İndirin',
          description:
            'Eski uygulamayı silmeden yeni sürüm APK paketini cihazınıza indirin.',
          iconKey: 'download',
        },
        {
          order: 3,
          title: 'Üzerine Kurulumu Başlatın',
          description:
            'İndirilen dosyayı açın ve “Güncelle” seçeneğini onaylayın. İmza anahtarı aynı olduğu sürece güncelleme doğrudan tamamlanır.',
          iconKey: 'refresh-cw',
        },
      ],
      dataPreservationNote:
        'Üzerine güncelleme yapıldığında yerel oturum ve cihaz içi tercihler korunur. Önceki sürümü kaldırmanız yalnızca imza uyuşmazlığı durumunda gerekir.',
    },
    metadataVerified: true,
    availabilityNote: 'GitHub Releases üzerinden doğrudan indirilebilir (v0.1.3).',
  },
];
