import { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { Link } from '../components/Link';
import { SafeImage } from '../components/SafeImage';
import { FEATURED_CLIENTS } from '../data/clients';
import { FAQ_ITEMS, IMAGES, PROCESS_STEPS, SITE, VALUES } from '../data/site';
import { TESTIMONIALS } from '../data/testimonials';

interface HomePageProps {
  onNavigate: (href: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const featuredStories = TESTIMONIALS.filter((t) => t.featured);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-white border-b border-[#E6E6EA]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-12 pb-14 md:pt-16 md:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between gap-8">
              <div className="space-y-6">
                <p className="text-sm font-medium text-[#C8102E]">
                  Mayıs 2008’den bu yana · İstanbul
                </p>
                <h1 className="text-[clamp(2.25rem,4vw,3.4rem)] leading-[1.1] font-semibold tracking-[-0.03em] text-[#141416]">
                  Doğru yetenek ve doğru kurum arasında kalıcı köprü.
                </h1>
                <p className="text-base md:text-lg leading-[1.65] text-[#4A4D55] max-w-[54ch]">
                  Origo Danışmanlık, iş ortaklarının stratejik önceliklerini anlayarak seçme ve
                  yerleştirme süreçlerini etik, şeffaf ve insan odaklı bir yaklaşımla yönetir.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/hizmetlerimiz/"
                  onNavigate={onNavigate}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#141416] hover:bg-[#C8102E] rounded-[4px] transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  Hizmetlerimizi inceleyin
                  <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                </Link>
                <Link
                  href="/iletisim/"
                  onNavigate={onNavigate}
                  className="inline-flex items-center px-2 py-3 text-sm font-medium text-[#141416] hover:text-[#C8102E] border-b border-[#141416]/25 hover:border-[#C8102E] transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  Doğrudan iletişime geçin
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[280px] sm:min-h-[340px] lg:min-h-[420px] rounded-[6px] overflow-hidden bg-[#F3F3F5]">
                <SafeImage
                  src={IMAGES.heroBoardroom}
                  alt="Origo Danışmanlık İstanbul yönetim toplantı odası"
                  loading="eager"
                  fallbackLabel="Origo Danışmanlık · Kozyatağı, İstanbul"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Key Facts Strip */}
      <section className="bg-[#FAFAFA] border-b border-[#E6E6EA]" aria-label="Kurumsal özet">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-9">
          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="space-y-1">
              <dt className="text-xs text-[#686C75]">Kuruluş Yılı</dt>
              <dd className="font-display text-2xl md:text-3xl font-semibold tracking-tight text-[#141416] tabular-nums">
                2008
              </dd>
            </div>
            <div className="space-y-1">
              <dt className="text-xs text-[#686C75]">Kurumsal Referans</dt>
              <dd className="font-display text-2xl md:text-3xl font-semibold tracking-tight text-[#141416] tabular-nums">
                121
              </dd>
            </div>
            <div className="space-y-1">
              <dt className="text-xs text-[#686C75]">Süreç Adımı</dt>
              <dd className="font-display text-2xl md:text-3xl font-semibold tracking-tight text-[#141416] tabular-nums">
                08
              </dd>
            </div>
            <div className="space-y-1">
              <dt className="text-xs text-[#686C75]">İŞKUR İzin Belgesi</dt>
              <dd className="font-display text-2xl md:text-3xl font-semibold tracking-tight text-[#141416] tabular-nums">
                No: 333
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Recruitment Process Overview */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-20 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
            <h2 className="text-[clamp(1.75rem,3vw,2.4rem)] leading-[1.15] font-semibold tracking-[-0.025em] text-[#141416]">
              Seçme ve Yerleştirme Danışmanlığı
            </h2>
            <p className="text-base leading-[1.68] text-[#4A4D55]">
              Sürecimizdeki odağımız; iş ortaklarımızın beklentilerini en iyi şekilde anladıktan
              sonra kaliteli ve hızlı bir süreç yöneterek en doğru çözümü sunmaktır. Her pozisyon
              için oluşturulan “Pozisyon Profil Formu” ve Oracle altyapılı raporlama sistemi ile
              şeffaf ilerleriz.
            </p>
            <div className="pt-2">
              <Link
                href="/hizmetlerimiz/"
                onNavigate={onNavigate}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#C8102E] hover:text-[#A50D26] transition-colors"
              >
                Süreç detaylarını görün
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 divide-y divide-[#E6E6EA] border-t border-b border-[#E6E6EA]">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.number}
                className="py-5 md:py-6 flex items-baseline gap-5 md:gap-7"
              >
                <span className="font-display text-sm font-semibold text-[#C8102E] tabular-nums shrink-0 w-7">
                  {step.number}.
                </span>
                <div className="space-y-1.5">
                  <h3 className="text-base md:text-[17px] font-semibold text-[#141416]">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-[1.65] text-[#4A4D55]">{step.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-white border-t border-b border-[#E6E6EA]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-20 md:py-24">
          <div className="max-w-2xl space-y-4 mb-12">
            <h2 className="text-[clamp(1.75rem,3vw,2.4rem)] leading-[1.15] font-semibold tracking-[-0.025em] text-[#141416]">
              Değerlerimiz
            </h2>
            <p className="text-base leading-[1.65] text-[#4A4D55]">
              Kelime anlamı “Başlangıç, kaynak, merkez” olan Origo, ismine paralel olarak her şeyin
              temelinde “İnsan” olduğu yaklaşımını benimser.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
            {VALUES.map((item) => (
              <div key={item.number} className="pt-5 border-t border-[#E6E6EA] space-y-2.5">
                <span className="text-xs font-medium text-[#686C75] tabular-nums">
                  {item.number}
                </span>
                <h3 className="text-lg font-semibold leading-snug text-[#141416]">
                  {item.title}
                </h3>
                <p className="text-sm leading-[1.65] text-[#4A4D55]">{item.description}</p>
              </div>
            ))}
            <div className="pt-5 border-t border-[#E6E6EA] flex flex-col justify-between gap-5">
              <p className="text-sm leading-[1.65] text-[#4A4D55]">
                2008 yılından bu yana yüksek etik standartlar, dürüstlük ve gizlilik ilkeleriyle
                uzun vadeli iş ortaklıkları kuruyoruz.
              </p>
              <Link
                href="/hakkimizda/"
                onNavigate={onNavigate}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#141416] hover:text-[#C8102E] transition-colors"
              >
                Hakkımızda daha fazlası
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured References */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-20 md:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div className="space-y-3 max-w-xl">
            <h2 className="text-[clamp(1.75rem,3vw,2.4rem)] leading-[1.15] font-semibold tracking-[-0.025em] text-[#141416]">
              Referanslarımızdan seçkiler
            </h2>
            <p className="text-base leading-[1.65] text-[#4A4D55]">
              Finans, teknoloji, otomotiv, sağlık ve hızlı tüketim sektörlerinde 121 kurumsal iş
              ortağı ile yürüttüğümüz güvene dayalı işbirlikleri.
            </p>
          </div>
          <Link
            href="/referanslarimiz/"
            onNavigate={onNavigate}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#C8102E] hover:text-[#A50D26] transition-colors whitespace-nowrap shrink-0"
          >
            Tüm referansları görüntüle (121)
            <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-px bg-[#E6E6EA] border border-[#E6E6EA]">
          {FEATURED_CLIENTS.slice(0, 12).map((client) => (
            <div
              key={client.logo}
              className="client-logo-card bg-white h-24 px-5 flex items-center justify-center"
            >
              <img
                src={`/assets/clients/${client.logo}`}
                alt={client.name}
                title={client.name}
                loading="lazy"
                className="client-logo-img max-h-12 max-w-full object-contain"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Featured Success Stories */}
      <section className="bg-white border-t border-b border-[#E6E6EA]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-20 md:py-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div className="space-y-3 max-w-xl">
              <h2 className="text-[clamp(1.75rem,3vw,2.4rem)] leading-[1.15] font-semibold tracking-[-0.025em] text-[#141416]">
                Başarı Hikayeleri
              </h2>
              <p className="text-base leading-[1.65] text-[#4A4D55]">
                İş ortaklarımızın insan kaynakları yöneticilerinden ve sürecimize katılan
                profesyonellerden deneyimler.
              </p>
            </div>
            <Link
              href="/hakkimizda/#basari-hikayelerimiz"
              onNavigate={onNavigate}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#C8102E] hover:text-[#A50D26] transition-colors whitespace-nowrap shrink-0"
            >
              Tüm hikayeleri okuyun (15)
              <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {featuredStories.map((story) => (
              <figure
                key={story.id}
                className="flex flex-col justify-between gap-6 pt-6 border-t border-[#E6E6EA]"
              >
                <blockquote className="text-[15px] leading-[1.7] text-[#2C2F36]">
                  “{story.paragraphs[story.paragraphs.length - 1].slice(0, 260)}
                  {story.paragraphs[story.paragraphs.length - 1].length > 260 ? '…' : ''}”
                </blockquote>
                <figcaption className="space-y-0.5">
                  <p className="text-sm font-semibold text-[#141416]">{story.name}</p>
                  <p className="text-xs text-[#686C75]">
                    {story.company} · {story.role}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* AISEO FAQ Section */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-20 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-4 space-y-3">
            <h2 className="text-[clamp(1.6rem,2.6vw,2rem)] leading-[1.2] font-semibold tracking-[-0.02em] text-[#141416]">
              Sıkça Sorulan Sorular
            </h2>
            <p className="text-sm leading-[1.65] text-[#4A4D55]">
              Origo Danışmanlık’ın yasal statüsü, süreç yönetimi ve iletişim kanalları hakkında
              temel bilgiler.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#E6E6EA] border-t border-b border-[#E6E6EA]">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left"
                  >
                    <span className="text-base font-medium text-[#141416]">{item.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#686C75] shrink-0 transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-[#C8102E]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-5 pr-8 text-sm leading-[1.7] text-[#4A4D55]">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Calm Direct Contact Band (No Form) */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="bg-[#141416] text-white rounded-[6px] px-7 py-12 md:px-12 md:py-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-xl">
            <h2 className="text-[clamp(1.6rem,2.8vw,2.2rem)] leading-[1.18] font-semibold tracking-[-0.02em]">
              Aklınızdaki sorulara beraber çözüm bulalım.
            </h2>
            <p className="text-sm md:text-base leading-[1.6] text-white/75">
              Seçme ve yerleştirme ihtiyaçlarınız için doğrudan e-posta veya telefon üzerinden bize
              ulaşabilirsiniz.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <a
              href={`mailto:${SITE.email}`}
              className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium bg-[#C8102E] hover:bg-[#A50D26] text-white rounded-[4px] transition-colors whitespace-nowrap shrink-0"
            >
              {SITE.email}
            </a>
            <a
              href={`tel:${SITE.phoneRaw}`}
              className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium bg-white/10 hover:bg-white/20 text-white rounded-[4px] transition-colors tabular-nums whitespace-nowrap shrink-0"
            >
              {SITE.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
