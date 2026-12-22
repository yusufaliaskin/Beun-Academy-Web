import type { FaqCategory, FaqItem } from '../types';

export const faqCategories: FaqCategory[] = [
  {
    id: 'about',
    label: 'Hakkında',
    description: 'BEÜN Academy uygulaması ve öğrenme özellikleri hakkında temel bilgiler.',
    order: 1,
  },
  {
    id: 'android_install',
    label: 'Android Kurulum',
    description: 'APK indirme, SHA-256 doğrulama ve Android kurulum adımları.',
    order: 2,
  },
  {
    id: 'ios_ipad',
    label: 'iPhone ve iPad',
    description: 'iOS ve iPadOS sürümlerinin güncel dağıtım durumu.',
    order: 3,
  },
  {
    id: 'desktop',
    label: 'Masaüstü',
    description: 'Windows, macOS ve Linux sürümlerinin güncel durumu.',
    order: 4,
  },
  {
    id: 'account',
    label: 'Hesap ve Sürümler',
    description: 'Kullanıcı profili, güncelleme ve sürüm takibi hakkında.',
    order: 5,
  },
  {
    id: 'support',
    label: 'Teknik Destek',
    description: 'Sorun giderme, hata bildirimi ve yardım kanalları.',
    order: 6,
  },
];

export const faqItems: FaqItem[] = [
  {
    id: 'faq-about-what',
    categoryId: 'about',
    question: 'BEÜN Academy nedir?',
    answer:
      'BEÜN Academy; eğitim kataloğu, öğrenme yolları, ders içerikleri, video öğrenme, sınav ve quiz deneyimi, öğrenme ilerlemesi takibi, yanlış cevapları tekrar çalışma, mini projeler ve kullanıcı profili araçlarını tek bir mobil uygulamada birleştiren dijital öğrenme platformudur.',
    keywords: ['beün', 'nedir', 'platform', 'eğitim', 'uygulama', 'öğrenme'],
    order: 1,
    verified: true,
    relatedRoute: '/hakkinda',
  },
  {
    id: 'faq-about-features',
    categoryId: 'about',
    question: 'Uygulamada hangi öğrenme araçları bulunuyor?',
    answer:
      'Eğitim kataloğu, adım adım öğrenme yolları, ders metinleri, video anlatımlar, quiz ve sınavlar, yanlış cevapları tekrar çalışma alanı, mini projeler ve ilerleme takibi yer almaktadır.',
    keywords: ['özellikler', 'ders', 'video', 'quiz', 'sınav', 'mini proje', 'tekrar'],
    order: 2,
    verified: true,
    relatedRoute: '/ozellikler',
  },
  {
    id: 'faq-android-where',
    categoryId: 'android_install',
    question: 'Android APK dosyasını nereden indirebilirim?',
    answer:
      'BEÜN Academy v0.1.3 Android APK paketini yalnızca İndirme Merkezi (/indir) sayfasındaki doğrulanmış GitHub Releases bağlantısından indirebilirsiniz.',
    keywords: ['android', 'apk', 'indir', 'v0.1.3', 'github', 'bağlantı'],
    order: 1,
    verified: true,
    relatedRoute: '/indir',
  },
  {
    id: 'faq-android-size-sha256',
    categoryId: 'android_install',
    question: 'Android v0.1.3 dosya boyutu nedir ve bütünlüğü nasıl doğrulanır?',
    answer:
      'BEUN-Academy-v0.1.3-android.apk dosyası 102,65 MiB (107.636.936 bayt) boyutundadır. İndirme Merkezi sayfasındaki SHA-256 özet değerini veya GitHub sürüm sayfasındaki SHA256SUMS.txt dosyasını kullanarak dosya bütünlüğünü doğrulayabilirsiniz.',
    keywords: ['boyut', 'mb', 'mib', 'sha256', 'doğrulama', 'checksum', 'güvenlik'],
    order: 2,
    verified: true,
    relatedRoute: '/indir',
  },
  {
    id: 'faq-android-unknown-sources',
    categoryId: 'android_install',
    question: 'Kurulum sırasında “Bilinmeyen uygulama” uyarısı alıyorum, ne yapmalıyım?',
    answer:
      'Android, mağaza dışından indirilen APK dosyaları için tek seferlik izin ister. İndirme yaptığınız tarayıcı veya dosya yöneticisi için Ayarlar > Uygulamalar > Özel uygulama erişimi > Bilinmeyen uygulamaları yükle iznini açıp kurulumu tamamlayabilirsiniz.',
    keywords: ['bilinmeyen kaynak', 'izin', 'uyarı', 'kurulum', 'android', 'apk'],
    order: 3,
    verified: true,
    relatedRoute: '/indir',
  },
  {
    id: 'faq-ios-status',
    categoryId: 'ios_ipad',
    question: 'BEÜN Academy iPhone (iOS) için kullanılabilir mi?',
    answer:
      'Şu anda doğrulanmış bir App Store / iPhone sürümü bulunmuyor. Sürüm yayımlandığında İndirme Merkezi (/indir) ve Sürümler (/surumler) sayfalarında duyurulacaktır.',
    keywords: ['iphone', 'ios', 'app store', 'apple', 'telefon'],
    order: 1,
    verified: true,
    relatedRoute: '/indir',
  },
  {
    id: 'faq-ipad-status',
    categoryId: 'ios_ipad',
    question: 'BEÜN Academy iPad (iPadOS) sürümü var mı?',
    answer:
      'Şu anda doğrulanmış bir iPadOS / App Store sürümü bulunmuyor. Yayımlandığında sistem gereksinimleriyle birlikte bu sitede paylaşılacaktır.',
    keywords: ['ipad', 'ipados', 'tablet', 'app store'],
    order: 2,
    verified: true,
    relatedRoute: '/indir',
  },
  {
    id: 'faq-desktop-windows',
    categoryId: 'desktop',
    question: 'Windows sürümü indirilebilir mi?',
    answer:
      'Windows masaüstü sürümü şu anda “Yakında” durumundadır ve henüz indirilebilir değildir. Yalnızca imzalanmış ve doğrulanmış masaüstü paketleri yayımlanır.',
    keywords: ['windows', 'masaüstü', 'bilgisayar', 'exe', 'yakında'],
    order: 1,
    verified: true,
    relatedRoute: '/indir',
  },
  {
    id: 'faq-desktop-macos-linux',
    categoryId: 'desktop',
    question: 'macOS veya Linux sürümü yayımlandı mı?',
    answer:
      'Hayır. macOS ve Linux için şu anda doğrulanmış indirilebilir uygulama bulunmamaktadır.',
    keywords: ['macos', 'mac', 'linux', 'masaüstü', 'bilgisayar'],
    order: 2,
    verified: true,
    relatedRoute: '/indir',
  },
  {
    id: 'faq-account-releases',
    categoryId: 'account',
    question: 'Yeni sürümleri ve değişiklik notlarını nereden takip edebilirim?',
    answer:
      'Tüm doğrulanmış sürüm notlarını, yayın tarihlerini ve dosya doğrulama bilgilerini Sürümler (/surumler) sayfasından takip edebilirsiniz.',
    keywords: ['sürüm', 'güncelleme', 'yeni sürüm', 'notlar', 'değişiklik', 'surumler'],
    order: 1,
    verified: true,
    relatedRoute: '/surumler',
  },
  {
    id: 'faq-account-update-data',
    categoryId: 'account',
    question: 'Yeni APK sürümünü kurarken bilgilerim silinir mi?',
    answer:
      'Aynı imza anahtarıyla yayınlanan yeni sürüm eski uygulamanın üzerine kurulduğunda cihaz içi tercihler korunur. Eski sürümü kaldırmanız yalnızca imza uyuşmazlığı durumunda gerekir.',
    keywords: ['veri', 'silinir mi', 'kayıp', 'güncelleme', 'hesap', 'profil'],
    order: 2,
    verified: true,
  },
  {
    id: 'faq-support-contact',
    categoryId: 'support',
    question: 'Teknik sorun veya geri bildirim için nereye başvurmalıyım?',
    answer:
      'Destek (/destek) sayfasındaki yönlendirmeler üzerinden GitHub Issues kullanarak teknik sorun veya öneri iletebilirsiniz. Resmî destek e-posta adresi doğrulandığında ayrıca eklenecektir.',
    keywords: ['destek', 'iletişim', 'hata', 'issue', 'geri bildirim', 'e-posta'],
    order: 1,
    verified: true,
    relatedRoute: '/destek',
  },
];
