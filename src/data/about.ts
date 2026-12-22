import type { AboutContent } from '../types';

export const aboutContent: AboutContent = {
  title: 'Öğrenmeyi daha sade, odaklı ve erişilebilir hâle getirmek için tasarlandı.',
  lead:
    'BEÜN Academy; ders içeriklerini, video anlatımlarını, sınav ve quiz pratiklerini, ilerleme takibini ve mini projeleri tek bir mobil öğrenme deneyiminde bir araya getirir.',
  missionTitle: 'Misyon',
  mission:
    'Karmaşadan uzak, anlaşılır bir arayüz ile öğrenme sürecini planlı hâle getirmek; kullanıcıların konuları sırayla takip etmesini, eksiklerini tespit etmesini ve pratikle pekiştirmesini kolaylaştırmak.',
  visionTitle: 'Vizyon',
  vision:
    'Öğrenme yolları, içerik kalitesi ve platform desteğini düzenli olarak geliştirerek sürdürülebilir ve güvenilir bir dijital akademi deneyimi sunmak.',
  principles: [
    {
      id: 'principle-clarity',
      title: 'Sadelik ve Odak',
      description:
        'Arayüz, öğrenme içeriğini öne çıkaran temiz hiyerarşi ve dikkat dağıtmayan bir deneyim üzerine kuruludur.',
      iconKey: 'sparkles',
    },
    {
      id: 'principle-structured',
      title: 'Yapılandırılmış İlerleme',
      description:
        'Dersler, öğrenme yolları ve mini projeler birbirini tamamlayacak biçimde düzenli bir akış oluşturur.',
      iconKey: 'layers',
    },
    {
      id: 'principle-practice',
      title: 'Tekrar ve Pekiştirme',
      description:
        'Quiz deneyimi ve yanlış cevapları tekrar çalışma alanı sayesinde eksik kalan konular hızla güçlendirilir.',
      iconKey: 'repeat',
    },
    {
      id: 'principle-transparency',
      title: 'Şeffaf Sürüm Bilgisi',
      description:
        'İndirilebilir sürümler dosya boyutu, yayın tarihi ve SHA-256 doğrulama bilgileriyle açıkça paylaşılır.',
      iconKey: 'shield-check',
    },
  ],
  transparencyNotes: [
    'Bu web sitesinde doğrulanmamış kullanıcı sayısı, indirme sayısı veya kurgulanmış kullanıcı yorumları yer almaz.',
    'Yayınlanan Android sürüm bilgileri (v0.1.3) doğrudan GitHub Releases metadata verileriyle eşleştirilmiştir.',
    'Windows masaüstü sürümü onaylı ve imzalı paket hazır olana kadar “Yakında” olarak listelenir.',
  ],
  targetAudience: [
    'Derslerini ve video içeriklerini mobil cihazından düzenli takip etmek isteyen öğrenciler',
    'Quiz ve yanlış cevap tekrarı ile sınav öncesi eksik kapatmak isteyen öğreniciler',
    'Teorik bilgiyi mini projelerle pekiştirmeyi hedefleyen kullanıcılar',
  ],
  contactCta: {
    title: 'Destek veya geri bildirim mi iletmek istiyorsunuz?',
    description:
      'Kurulum, sürüm doğrulama veya teknik konularla ilgili yardım almak için Destek sayfasını ziyaret edebilirsiniz.',
    supportEmail: null,
    actionLabel: 'Destek Sayfasına Git',
    actionHref: '/destek',
  },
};
