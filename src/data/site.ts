export const SITE = {
  brand: 'Origo Danışmanlık',
  legalName: 'Origo İnsan Kaynakları Danışmanlık A.Ş.',
  url: 'https://origo-ik.com',
  foundedYear: 2008,
  foundedLabel: 'Mayıs 2008',
  tagline: 'Her şeyin temelinde insan.',
  email: 'info@origo-ik.com',
  phoneDisplay: '+90 (216) 250 65 71',
  phoneRaw: '+902162506571',
  faxDisplay: '+90 (216) 250 65 00',
  addressLines: [
    'Kozyatağı Nida Kule Değirmen Sokak',
    'No:18/19b 10. Kat',
    '34742 Kozyatağı - İstanbul',
  ],
  addressFull:
    'Kozyatağı Nida Kule, Değirmen Sokak No:18/19b 10. Kat, 34742 Kozyatağı - Kadıköy / İstanbul',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Origo+Dan%C4%B1%C5%9Fmanl%C4%B1k+Kozyata%C4%9F%C4%B1+Nida+Kule+%C4%B0stanbul',
  mapsEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d1507!2d29.098605!3d40.973939!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x69d31082bb2e6a32!2zT3JpZ28gRGFuxLHFn21hbmzEsWs!5e0!3m2!1str!2sus!4v1547038722965',
  facebookUrl: 'https://www.facebook.com/OrigoConsultancy/',
  iskurNotice:
    "Origo İnsan Kaynakları Danışmanlık A.Ş. Türkiye İş Kurumu'nun 23.02.2024 tarih ve 333 numaralı izin belgesi ile faaliyet göstermektedir. 4904 sayılı Türkiye İş Kurumu Kanunu gereğince iş arayanlardan ücret alınmamaktadır.",
  iskurComplaintTitle:
    'Şikayetleriniz için İstanbul Çalışma ve İş Kurumu İl Müdürlüğü Kadıköy Hizmet Merkezine başvurabilirsiniz.',
  iskurComplaintAddress: 'Eğitim Mah. 1. Açıkgöz Sok. No:34 Kadıköy / İstanbul',
  iskurComplaintPhone: '0216 418 34 55-57',
  copyright: '© 2026 Origo İnsan Kaynakları Danışmanlık A.Ş.',
} as const;

export const IMAGES = {
  logo: '/assets/origo-logo.png',
  heroBoardroom: '/src/assets/images/hero_istanbul_executive_1798123951510.jpg',
  aboutConsultants: '/src/assets/images/about_origo_culture_1798123950548.jpg',
  servicesMeeting: '/src/assets/images/services_executive_meeting_1798123952105.jpg',
  contactTower: '/src/assets/images/contact_nida_kule_1798123951989.jpg',
} as const;

export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Hakkımızda', href: '/hakkimizda/' },
  { label: 'Hizmetlerimiz', href: '/hizmetlerimiz/' },
  { label: 'Referanslarımız', href: '/referanslarimiz/' },
  { label: 'KVKK', href: '/kvkk/' },
];

export interface ValueItem {
  number: string;
  title: string;
  description: string;
}

export const VALUES: ValueItem[] = [
  {
    number: '01',
    title: 'Mükemmeliyetçi yaklaşım ile hareket etmek',
    description:
      'Her pozisyonda arama kriterlerini en ince ayrıntısına kadar tanımlar, kalite standardından ödün vermeden ilerleriz.',
  },
  {
    number: '02',
    title: 'Hızlı ve sonuç odaklı olmak',
    description:
      'İş ortaklarımızın zamanına ve stratejik hedeflerine saygı duyarak, planlı ve ölçülebilir adımlarla sonuca ulaşırız.',
  },
  {
    number: '03',
    title: 'İnsan odağı ile hareket etmek',
    description:
      'Hem iş ortaklarımızla hem de adaylarımızla samimi, şeffaf ve uzun vadeli güvene dayalı ilişkiler kurarız.',
  },
  {
    number: '04',
    title: 'Müşteriyi anlamak',
    description:
      'Şirket kültürünü, sektör dinamiklerini ve organizasyonel öncelikleri içeriden bir ekip gibi analiz ederiz.',
  },
  {
    number: '05',
    title: 'En iyi ve kaliteli çözümü sunmaya odaklanmak',
    description:
      'Yalnızca teknik yetkinliğe değil, uzun soluklu kültürel uyuma dayalı sürdürülebilir eşleşmeler oluştururuz.',
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  detail: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Pozisyon Profili Belirleme Görüşmesi',
    detail:
      'Aranan pozisyonun nitelikleri, içinde bulunduğu sektör ve kurum kültürü detaylıca analiz edilerek her role özel Pozisyon Profil Formu oluşturulur.',
  },
  {
    number: '02',
    title: 'Aktif Araştırma Süreci',
    detail:
      'Alanında deneyimli danışmanlarımız, hedeflenen yetkinliklere uygun potansiyel adaylara geniş kaynak ve ağ yapısı üzerinden doğrudan ulaşır.',
  },
  {
    number: '03',
    title: 'Araştırma Durum Raporu Paylaşımı',
    detail:
      'Oracle altyapılı raporlama sistemimiz aracılığıyla sürecin güncel durumu ve piyasa gözlemleri iş ortağımızla düzenli olarak paylaşılır.',
  },
  {
    number: '04',
    title: 'Yetkinlik Bazlı Görüşmeler ve Değerlendirme',
    detail:
      'Ön elemeyi geçen adaylarla rolün gerektirdiği teknik beceriler, yetkinlikler ve şirket kültürüne uyum ekseninde yapılandırılmış görüşmeler gerçekleştirilir.',
  },
  {
    number: '05',
    title: 'Olumlu Aday Raporlarının Paylaşımı',
    detail:
      'Uygun bulunan adayların güçlü yönlerini, beklentilerini ve değerlendirme notlarını içeren kapsamlı kısa liste raporları sunulur.',
  },
  {
    number: '06',
    title: 'Şirket ve Aday Görüşmeleri',
    detail:
      'İş ortağı ile aday arasındaki tüm görüşme koordinasyonu ve karşılıklı geri bildirim akışı şeffaf biçimde yönetilir.',
  },
  {
    number: '07',
    title: 'Değerlendirmeler ve Çok Yönlü Referans Kontrolleri',
    detail:
      'Teklif aşamasına ilerleyen adaylar için çok yönlü referans kontrolleri ve karşılıklı beklenti doğrulaması titizlikle tamamlanır.',
  },
  {
    number: '08',
    title: 'İşe Başlangıç Sonrası İzleme Süreci',
    detail:
      'Adayın göreve başlamasının ardından hem iş ortağı hem de aday nezdinde uyum süreci izlenerek uzun vadeli başarı desteklenir.',
  },
];

export interface KvkkDocument {
  id: string;
  title: string;
  category: 'Kurumsal Politikalar' | 'Bilgi Edinme ve Başvuru' | 'Çalışan Adayı Metinleri' | 'Müşteri Çalışan Adayı Metinleri';
  filename: string;
  description: string;
}

export const KVKK_DOCUMENTS: KvkkDocument[] = [
  {
    id: 'veri-koruma',
    title: 'Kişisel Verileri Koruma-Saklama-İmha Politikamız',
    category: 'Kurumsal Politikalar',
    filename: '/kvkk/veri-koruma-saklama-imha-politikasi.pdf',
    description:
      'Kişisel verilerin güvenli biçimde saklanması, periyodik imha süreleri ve teknik-idari tedbirleri düzenleyen kurumsal politika.',
  },
  {
    id: 'gizlilik',
    title: 'Gizlilik Politikamız',
    category: 'Kurumsal Politikalar',
    filename: '/kvkk/gizlilik-politikasi.pdf',
    description:
      'Origo Danışmanlık bünyesinde paylaşılan tüm bilgi ve kayıtların gizliliğine ilişkin esaslar.',
  },
  {
    id: 'cerez',
    title: 'Çerez Politikamız',
    category: 'Kurumsal Politikalar',
    filename: '/kvkk/cerez-politikasi.pdf',
    description:
      'İnternet sitemizde çerez kullanım ilkeleri ve ziyaretçi tercihlerine dair bilgilendirme metni.',
  },
  {
    id: 'basvuru-proseduru',
    title: 'Bilgi Edinme Başvuru Prosedürü',
    category: 'Bilgi Edinme ve Başvuru',
    filename: '/kvkk/bilgi-edinme-basvuru-proseduru.pdf',
    description:
      '6698 sayılı KVKK kapsamında veri sahiplerinin bilgi edinme ve hak kullanım süreçlerine ilişkin başvuru adımları.',
  },
  {
    id: 'basvuru-formu',
    title: 'Bilgi Edinme Başvurusu ve Bilgi Edinme Formu',
    category: 'Bilgi Edinme ve Başvuru',
    filename: '/kvkk/bilgi-edinme-basvuru-formu.pdf',
    description:
      'Veri sahiplerinin taleplerini yazılı olarak iletebilmeleri için hazırlanan resmi başvuru belgesi.',
  },
  {
    id: 'origo-aday-aydinlatma',
    title: 'Origo Çalışan Adayı Aydınlatma Metni',
    category: 'Çalışan Adayı Metinleri',
    filename: '/kvkk/origo-calisan-adayi-aydinlatma-metni.pdf',
    description:
      'Origo Danışmanlık çalışan adaylarının kişisel verilerinin işlenme amaçları ve hukuki sebepleri hakkında aydınlatma.',
  },
  {
    id: 'origo-aday-riza',
    title: 'Origo Çalışan Adayı Açık Rıza Metni',
    category: 'Çalışan Adayı Metinleri',
    filename: '/kvkk/origo-calisan-adayi-acik-riza-metni.pdf',
    description:
      'Origo Danışmanlık çalışan adayı süreçlerinde açık rıza gerektiren veri işleme faaliyetlerine ilişkin metin.',
  },
  {
    id: 'musteri-aday-aydinlatma',
    title: 'Müşteri (İş Ortağı) Çalışan Adayı Aydınlatma Metni',
    category: 'Müşteri Çalışan Adayı Metinleri',
    filename: '/kvkk/musteri-calisan-adayi-aydinlatma-metni.pdf',
    description:
      'İş ortaklarımız adına yürütülen seçme ve yerleştirme süreçlerindeki adaylara yönelik KVKK aydınlatma metni.',
  },
  {
    id: 'musteri-aday-riza',
    title: 'Müşteri (İş Ortağı) Çalışan Adayı Açık Rıza Metni',
    category: 'Müşteri Çalışan Adayı Metinleri',
    filename: '/kvkk/musteri-calisan-adayi-acik-riza-metni.pdf',
    description:
      'İş ortaklarımız adına yürütülen yerleştirme süreçlerinde adayların açık rızasına tabi işlemlere dair metin.',
  },
];

export const PRIVACY_TEXT_PARAGRAPHS = [
  'Web sitesinde bulunan açık ilanlara başvuru yaparak ya da bireysel başvuru olarak özgeçmiş ya da iletişim bilgileri paylaşımı yaparak, bilgilerinizin veri tabanımıza kaydedilmesini; özgeçmiş bilgilerinizin ORİGO Danışmanlık tarafından belirlenecek ya da uygun bulunacak şekilde kullanımını kabul etmiş sayılırsınız.',
  'Kişisel bilgileriniz ve özgeçmişiniz onayınız olmadan üçüncü kişilerle paylaşılmayacaktır.',
  'ORİGO Danışmanlık, e-mail olarak bizimle paylaşmış olduğunuz tüm kişisel verilerinizi toplamakta olup, söz konusu verileri korumayı taahhüt eder.',
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Origo Danışmanlık ne zaman kuruldu?',
    answer:
      'Origo İnsan Kaynakları Danışmanlık A.Ş., 2008 yılının Mayıs ayında İstanbul’da kurulmuştur ve uzun vadeli iş ortaklıkları ile seçme ve yerleştirme danışmanlığı sunmaktadır.',
  },
  {
    question: 'Origo Danışmanlık iş arayanlardan ücret alıyor mu?',
    answer:
      "Hayır. Türkiye İş Kurumu'nun 23.02.2024 tarih ve 333 numaralı izin belgesi ile faaliyet gösteren Origo Danışmanlık, 4904 sayılı Türkiye İş Kurumu Kanunu gereğince iş arayanlardan hiçbir surette ücret almamaktadır.",
  },
  {
    question: 'Seçme ve yerleştirme süreci nasıl yürütülüyor?',
    answer:
      'Her pozisyon için oluşturulan Pozisyon Profil Formu ile başlayan süreç; aktif araştırma, durum raporu paylaşımı, yetkinlik bazlı görüşmeler, aday raporu sunumu, şirket görüşmeleri, çok yönlü referans kontrolleri ve işe başlangıç sonrası izleme olmak üzere 8 adımda yönetilir.',
  },
  {
    question: 'İş ortaklarına nasıl raporlama yapılıyor?',
    answer:
      'Origo Danışmanlık, iş ortaklarına Oracle altyapısı ile hızlı ve raporlama açısından zengin bir süreç takip sistemi sunar; bu sayede tüm aşamalarda düzenli geribildirim sağlanır.',
  },
  {
    question: 'Origo Danışmanlık ile nasıl iletişime geçilebilir?',
    answer:
      'info@origo-ik.com e-posta adresi veya +90 (216) 250 65 71 numaralı telefon üzerinden doğrudan ulaşabilirsiniz. Ofisimiz Kozyatağı Nida Kule, Değirmen Sokak No:18/19b 10. Kat, 34742 Kozyatağı - İstanbul adresindedir.',
  },
];
