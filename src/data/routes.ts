import { FAQ_ITEMS, PROCESS_STEPS, SITE } from './site';
import { TESTIMONIALS } from './testimonials';

export type RouteKey =
  | 'home'
  | 'hakkimizda'
  | 'hizmetlerimiz'
  | 'referanslarimiz'
  | 'gizlilik-politikamiz'
  | 'kvkk'
  | 'iletisim';

export interface RouteMeta {
  key: RouteKey;
  path: string;
  title: string;
  description: string;
  breadcrumbName: string;
  staticSummaryHeading: string;
  staticSummaryText: string;
}

export const ROUTES: Record<RouteKey, RouteMeta> = {
  home: {
    key: 'home',
    path: '/',
    title: 'Origo Danışmanlık – İnsan Kaynakları ve Seçme Yerleştirme',
    description:
      '2008’den bu yana İstanbul merkezli seçme ve yerleştirme danışmanlığı. İş ortakları ve adaylar için insan odaklı, etik ve hızlı işe alım çözümleri.',
    breadcrumbName: 'Ana Sayfa',
    staticSummaryHeading: 'Origo İnsan Kaynakları Danışmanlık',
    staticSummaryText:
      '2008 yılının Mayıs ayında kurulan Origo Danışmanlık, iş ortaklarıyla kurduğu uzun vadeli işbirlikleri ile Seçme ve Yerleştirme alanında insan odaklı, etik ve hızlı çözümler sunar.',
  },
  hakkimizda: {
    key: 'hakkimizda',
    path: '/hakkimizda/',
    title: 'Hakkımızda ve Başarı Hikayelerimiz – Origo Danışmanlık',
    description:
      '2008’den bugüne Origo Danışmanlık’ın insan odaklı felsefesi, kurumsal değerleri ve iş ortakları ile adaylardan gerçek başarı hikayeleri.',
    breadcrumbName: 'Hakkımızda',
    staticSummaryHeading: 'Hakkımızda ve Başarı Hikayelerimiz',
    staticSummaryText:
      'Kelime anlamı "Başlangıç, kaynak, merkez" olan Origo, her şeyin temelinde İnsan olduğu yaklaşımını benimser. Polin, Garanti Teknoloji, Brightstar, JCI ve Atlasjet gibi iş ortaklarımızın ve adaylarımızın deneyimleri.',
  },
  hizmetlerimiz: {
    key: 'hizmetlerimiz',
    path: '/hizmetlerimiz/',
    title: 'Hizmetlerimiz – Seçme ve Yerleştirme | Origo Danışmanlık',
    description:
      'Pozisyon Profil Formu, yetkinlik bazlı görüşme, çok yönlü referans kontrolü ve Oracle altyapılı raporlama ile 8 adımlı seçme ve yerleştirme süreci.',
    breadcrumbName: 'Hizmetlerimiz',
    staticSummaryHeading: 'Seçme ve Yerleştirme Danışmanlığı',
    staticSummaryText:
      'İş ortaklarının beklentilerini doğru anlayıp Pozisyon Profil Formu ve Oracle altyapılı raporlama sistemiyle kaliteli, hızlı ve etik işe alım süreçleri yönetiyoruz.',
  },
  referanslarimiz: {
    key: 'referanslarimiz',
    path: '/referanslarimiz/',
    title: 'Referanslarımız – 121 Kurumsal İş Ortağı | Origo Danışmanlık',
    description:
      'Finans, teknoloji, otomotiv, sağlık, hızlı tüketim ve perakende sektörlerinden 121 ulusal ve uluslararası kurumsal referansımız.',
    breadcrumbName: 'Referanslarımız',
    staticSummaryHeading: 'Referanslarımız',
    staticSummaryText:
      '2008 yılından bu yana bankacılık, sigorta, teknoloji, telekomünikasyon, ilaç, otomotiv ve perakende sektörlerinde 121 kurumla uzun vadeli işbirlikleri yürütüyoruz.',
  },
  'gizlilik-politikamiz': {
    key: 'gizlilik-politikamiz',
    path: '/gizlilik-politikamiz/',
    title: 'Gizlilik Politikamız – Origo Danışmanlık',
    description:
      'Origo İnsan Kaynakları Danışmanlık A.Ş. kişisel veri gizliliği, bilgi koruma taahhüdü ve üçüncü taraf paylaşım ilkeleri.',
    breadcrumbName: 'Gizlilik Politikamız',
    staticSummaryHeading: 'Gizlilik Politikamız',
    staticSummaryText:
      'Kişisel bilgileriniz ve özgeçmişiniz onayınız olmadan üçüncü kişilerle paylaşılmayacaktır. Origo Danışmanlık e-posta ile paylaşılan kişisel verilerinizi korumayı taahhüt eder.',
  },
  kvkk: {
    key: 'kvkk',
    path: '/kvkk/',
    title: 'Kişisel Verilerin Korunması (KVKK) – Origo Danışmanlık',
    description:
      '6698 sayılı KVKK kapsamında saklama ve imha politikası, çerez ve gizlilik politikaları, aydınlatma ve açık rıza metinleri.',
    breadcrumbName: 'KVKK',
    staticSummaryHeading: 'Kişisel Verilerin Korunması (KVKK)',
    staticSummaryText:
      '6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında yürürlükteki kurumsal politikalar, başvuru prosedürü, aydınlatma ve açık rıza metinlerine bu sayfadan erişebilirsiniz.',
  },
  iletisim: {
    key: 'iletisim',
    path: '/iletisim/',
    title: 'İletişim – Kozyatağı İstanbul | Origo Danışmanlık',
    description:
      'Origo Danışmanlık Kozyatağı Nida Kule ofis adresi, telefon (+90 216 250 65 71), e-posta (info@origo-ik.com) ve İŞKUR yasal bilgileri.',
    breadcrumbName: 'İletişim',
    staticSummaryHeading: 'İletişim',
    staticSummaryText:
      'info@origo-ik.com e-posta adresinden veya +90 (216) 250 65 71 numaralı telefondan bize ulaşabilirsiniz. Adres: Kozyatağı Nida Kule, Değirmen Sokak No:18/19b 10. Kat, 34742 Kozyatağı - İstanbul.',
  },
};

export const ROUTE_LIST: RouteMeta[] = Object.values(ROUTES);

export function resolveRouteKey(pathname: string): RouteKey | 'redirect-basari' | 'not-found' {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  if (normalized === '/') return 'home';
  if (normalized === '/basari-hikayelerimiz') return 'redirect-basari';
  const match = ROUTE_LIST.find((r) => r.path.replace(/\/+$/, '') === normalized);
  return match ? match.key : 'not-found';
}

export function buildStructuredData(routeKey: RouteKey): Record<string, unknown> {
  const meta = ROUTES[routeKey];
  const canonicalUrl = `${SITE.url}${meta.path}`;

  const orgNode = {
    '@type': ['Organization', 'EmploymentAgency'],
    '@id': `${SITE.url}/#organization`,
    name: SITE.brand,
    legalName: SITE.legalName,
    url: `${SITE.url}/`,
    logo: `${SITE.url}/assets/origo-logo.png`,
    foundingDate: '2008-05',
    description:
      '2008 yılında İstanbul’da kurulan, İŞKUR 333 numaralı izin belgesi ile faaliyet gösteren seçme ve yerleştirme danışmanlığı firması.',
    telephone: SITE.phoneRaw,
    faxNumber: '+902162506500',
    email: SITE.email,
    sameAs: [SITE.facebookUrl],
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Kozyatağı Nida Kule, Değirmen Sokak No:18/19b 10. Kat',
      addressLocality: 'Kadıköy',
      addressRegion: 'İstanbul',
      postalCode: '34742',
      addressCountry: 'TR',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 40.973939,
      longitude: 29.098605,
    },
    areaServed: {
      '@type': 'Country',
      name: 'Turkey',
    },
  };

  const websiteNode = {
    '@type': 'WebSite',
    '@id': `${SITE.url}/#website`,
    url: `${SITE.url}/`,
    name: SITE.brand,
    inLanguage: 'tr-TR',
    publisher: { '@id': `${SITE.url}/#organization` },
  };

  const breadcrumbItems =
    routeKey === 'home'
      ? [{ '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: `${SITE.url}/` }]
      : [
          { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: `${SITE.url}/` },
          { '@type': 'ListItem', position: 2, name: meta.breadcrumbName, item: canonicalUrl },
        ];

  const graph: Record<string, unknown>[] = [
    orgNode,
    websiteNode,
    {
      '@type': 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: meta.title,
      description: meta.description,
      inLanguage: 'tr-TR',
      isPartOf: { '@id': `${SITE.url}/#website` },
      about: { '@id': `${SITE.url}/#organization` },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbItems,
    },
  ];

  if (routeKey === 'home') {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: FAQ_ITEMS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    });
  }

  if (routeKey === 'hizmetlerimiz') {
    graph.push({
      '@type': 'Service',
      name: 'Seçme ve Yerleştirme Danışmanlığı',
      serviceType: 'Executive Search & Recruitment Consultancy',
      provider: { '@id': `${SITE.url}/#organization` },
      areaServed: 'TR',
      description:
        'Pozisyon Profil Formu, yetkinlik bazlı görüşmeler, çok yönlü referans kontrolleri ve Oracle altyapılı raporlama sistemi ile yürütülen uçtan uca işe alım danışmanlığı.',
    });
    graph.push({
      '@type': 'HowTo',
      name: 'Origo Danışmanlık 8 Adımlı Seçme ve Yerleştirme Süreci',
      step: PROCESS_STEPS.map((step, i) => ({
        '@type': 'HowToStep',
        position: i + 1,
        name: step.title,
        text: step.detail,
      })),
    });
  }

  if (routeKey === 'hakkimizda') {
    graph.push({
      '@type': 'ItemList',
      name: 'Başarı Hikayelerimiz',
      itemListElement: TESTIMONIALS.slice(0, 6).map((t, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        item: {
          '@type': 'Review',
          author: {
            '@type': 'Person',
            name: t.name,
            jobTitle: `${t.company} — ${t.role}`,
          },
          reviewBody: t.paragraphs.join(' '),
          itemReviewed: { '@id': `${SITE.url}/#organization` },
        },
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
