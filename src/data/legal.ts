import type { LegalDocId, LegalDocument } from '../types';

export const legalDocuments: Record<LegalDocId, LegalDocument> = {
  privacy: {
    id: 'privacy',
    slug: 'gizlilik',
    title: 'Gizlilik Politikası',
    summary:
      'BEÜN Academy tanıtım web sitesi ve mobil uygulaması için hazırlanan gizlilik bilgilendirmesi taslağı.',
    lastReviewedAt: null,
    version: 'Taslak v1',
    overallStatus: 'draft_review_required',
    bannerNotice:
      'Bu metin bilgilendirme amaçlı taslaktır ve nihai yayından önce hukuki / kurumsal incelemeden geçirilmesi gerekir.',
    sections: [
      {
        id: 'privacy-scope',
        heading: '1. Kapsam ve Amaç',
        paragraphs: [
          'Bu Gizlilik Politikası taslağı, BEÜN Academy tanıtım web sitesinin ziyaret edilmesi ve ilgili sürüm bağlantılarının kullanılması sırasında kişisel verilerin nasıl ele alınacağına dair genel çerçeveyi özetler.',
          'Bu tanıtım web sitesinin v1 sürümü tamamen statiktir; site üzerinde üyelik formu, veritabanı kaydı veya reklam amaçlı üçüncü taraf izleme aracı bulunmamaktadır.',
        ],
        requiresLegalReview: true,
        reviewNote: 'Veri sorumlusu unvanı ve resmî iletişim adresi hukuk incelemesinde kesinleştirilmelidir.',
      },
      {
        id: 'privacy-collected',
        heading: '2. Web Sitesinde İşlenen Veriler',
        paragraphs: [
          'Tanıtım sitesi, ziyaretçilerden doğrudan ad, soyad, telefon veya e-posta gibi kişisel veriler toplamaz.',
          'Barındırma sağlayıcısı (ör. Cloudflare Pages) veya haricî indirme kaynağı (GitHub Releases) güvenlik ve teknik işletim amacıyla standart erişim günlükleri (IP adresi, tarayıcı türü, istek zamanı gibi) tutabilir.',
        ],
        requiresLegalReview: true,
        reviewNote: 'KVKK aydınlatma metni ve çerez/sunucu günlüğü ifadeleri doğrulanmalıdır.',
      },
      {
        id: 'privacy-mobile-app',
        heading: '3. Mobil Uygulama Verileri',
        paragraphs: [
          'BEÜN Academy mobil uygulamasının hesap, ilerleme ve quiz verilerinin saklanmasına ilişkin ayrıntılı şartlar, uygulama içi veri işleme envanteri ile eşleştirilerek güncellenecektir.',
        ],
        requiresLegalReview: true,
        reviewNote: 'Mobil uygulamanın gerçek backend/depolama mimarisine göre nihai metin yazılmalıdır.',
      },
      {
        id: 'privacy-third-party',
        heading: '4. Haricî Bağlantılar',
        paragraphs: [
          'İndirme Merkezi üzerindeki APK bağlantıları ve kaynak kodu referansları GitHub platformuna yönlendirilir. Haricî sitelerin gizlilik uygulamaları kendi politikalarına tabidir.',
        ],
        requiresLegalReview: true,
      },
      {
        id: 'privacy-rights',
        heading: '5. Kullanıcı Hakları ve Başvuru',
        paragraphs: [
          'Uygulanabilir mevzuat (ör. 6698 sayılı KVKK) kapsamındaki başvuru kanalları, resmî veri sorumlusu ve destek e-posta adresi doğrulandığında bu bölümde açıkça yayınlanacaktır.',
        ],
        requiresLegalReview: true,
        reviewNote: 'Resmî başvuru adresi ve KVKK madde atıfları hukuki onay gerektirir.',
      },
    ],
  },
  terms: {
    id: 'terms',
    slug: 'kullanim-kosullari',
    title: 'Kullanım Koşulları',
    summary:
      'BEÜN Academy tanıtım web sitesi ve sunulan indirme bağlantılarının kullanımına ilişkin taslak koşullar.',
    lastReviewedAt: null,
    version: 'Taslak v1',
    overallStatus: 'draft_review_required',
    bannerNotice:
      'Bu metin taslak niteliğindedir. Nihai yürürlüğe alınmadan önce hukuki ve kurumsal değerlendirme yapılmalıdır.',
    sections: [
      {
        id: 'terms-acceptance',
        heading: '1. Koşulların Kapsamı',
        paragraphs: [
          'Bu web sitesini ziyaret ederek ve burada sunulan bilgi ile bağlantıları kullanarak bu taslak kullanım koşullarını bilgilendirme çerçevesinde kabul etmiş sayılırsınız.',
        ],
        requiresLegalReview: true,
      },
      {
        id: 'terms-downloads',
        heading: '2. Yazılım İndirmeleri ve Doğrulama',
        paragraphs: [
          'Android APK bağlantıları yalnızca resmî sürüm kaynağı olarak listelenen GitHub Releases adresi üzerinden sağlanır.',
          'Kullanıcılar, indirdikleri dosyanın bütünlüğünü yayınlanan SHA-256 özeti ile kontrol etmekle yükümlüdür.',
        ],
        requiresLegalReview: true,
      },
      {
        id: 'terms-content',
        heading: '3. İçerik Doğruluğu ve Önizlemeler',
        paragraphs: [
          'Web sitesinde yer alan ekran önizlemeleri aksi açıkça belirtilmedikçe örnek arayüz gösterimidir (mockup).',
          'Özellikler, sürüm tarihleri ve platform planları (ör. Windows sürümünün yayın takvimi) önceden bildirilmeksizin güncellenebilir.',
        ],
        requiresLegalReview: true,
      },
      {
        id: 'terms-liability',
        heading: '4. Sorumluluk Sınırı',
        paragraphs: [
          'Bu web sitesi ve bağlantılı kaynaklar “olduğu gibi” sunulmaktadır. Haricî platformlarda (ör. GitHub) oluşabilecek erişim kesintileri ilgili platformun sorumluluğundadır.',
        ],
        requiresLegalReview: true,
        reviewNote: 'Sorumluluk reddi ve garanti sınırları hukuki olarak onaylanmalıdır.',
      },
      {
        id: 'terms-changes',
        heading: '5. Güncellemeler',
        paragraphs: [
          'Kullanım Koşulları gerektiğinde güncellenebilir ve güncel sürüm numarası ile inceleme tarihi bu sayfada yayınlanır.',
        ],
        requiresLegalReview: true,
      },
    ],
  },
};
