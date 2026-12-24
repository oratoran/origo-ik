import { useState } from 'react';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';
import { Link } from '../components/Link';
import { IMAGES, VALUES } from '../data/site';
import { TESTIMONIALS, TestimonialAudience } from '../data/testimonials';

interface AboutPageProps {
  onNavigate: (href: string) => void;
}

type FilterValue = 'tumu' | TestimonialAudience;

export function AboutPage({ onNavigate }: AboutPageProps) {
  const [filter, setFilter] = useState<FilterValue>('tumu');

  const partnerCount = TESTIMONIALS.filter((t) => t.audience === 'is-ortagi').length;
  const candidateCount = TESTIMONIALS.filter((t) => t.audience === 'aday').length;

  const visibleTestimonials =
    filter === 'tumu' ? TESTIMONIALS : TESTIMONIALS.filter((t) => t.audience === filter);

  return (
    <div>
      <PageHeader
        breadcrumbs={[{ label: 'Ana Sayfa', href: '/' }, { label: 'Hakkımızda' }]}
        title="Hakkımızda"
        lead="Origo Danışmanlık, iş ortaklarıyla kurduğu uzun vadeli işbirliğiyle İnsan Kaynakları alanında değer yaratmayı hedefleyen bir danışmanlık firmasıdır."
        onNavigate={onNavigate}
      />

      {/* Editorial Story & Visual */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 md:py-22">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-6 space-y-6">
            <h2 className="text-[clamp(1.65rem,2.8vw,2.2rem)] leading-[1.2] font-semibold tracking-[-0.02em] text-[#141416]">
              Origo Danışmanlık Olarak Farkımız
            </h2>
            <div className="space-y-4 text-[15.5px] leading-[1.72] text-[#353840]">
              <p>
                2008 yılının Mayıs ayında kurulan Origo Danışmanlık, iş ortaklarıyla kurduğu uzun
                vadeli işbirliğiyle İnsan Kaynakları alanında değer yaratmayı hedefleyen bir
                danışmanlık firmasıdır. Origo’nun farkı, iş ortaklarının stratejik önceliklerine
                hızlı ve etkili bir şekilde ulaşmalarına katkı sağlayacak İnsan Kaynakları
                hizmetleri sunarken, fark yaratan ve insan odaklı bir yaklaşım ile hareket
                etmesidir.
              </p>
              <p>
                Sahip olduğu değerleri yürüttüğü tüm projelere ödün vermeden yansıtan Origo
                Danışmanlık, bu sayede hem iş ortaklarıyla hem de adaylar ile uzun vadeli ve
                güvene dayalı ilişkiler kurmaktadır.
              </p>
              <p>
                Origo Danışmanlık, bir yandan mükemmeliyetçi yaklaşım ile hızlı ve kaliteli bir
                sonuca ulaşmak yönünde çaba harcarken, diğer yandan iş süreçlerini yüksek etik
                standartlara, dürüstlük ve gizlilik ilkelerine bağlı kalarak yürütür.
              </p>
              <p>
                Organizasyonların insan faktörü ile fark yaratabileceğine inanan Origo’nun amacı;
                iş ortaklarına sunduğu “Seçme ve Yerleştirme” hizmeti ile şirketlerin fark
                yaratacakları kaynakları bulmalarını ve bireylerin de değer katacakları
                organizasyonlar ile buluşmalarını sağlamaktır.
              </p>
              <p>
                Kelime anlamı “Başlangıç, kaynak, merkez” olan Origo, ismine paralel olarak her
                şeyin temelinde “İnsan” olduğu yaklaşımını benimsemiştir. İnsan faktörünün
                vazgeçilmez ve fark yaratan bir etken olduğu yaklaşımı yürüttüğü tüm süreçlerin
                temelinde yer almaktadır.
              </p>
              <p>
                İş süreçlerinin temelinde yer alan bu fark ile sektördeki iş yapış şekillerine
                yeni bir soluk getiren Origo Danışmanlık, hem iş ortakları için hem de adaylar
                için vazgeçilmez bir çözüm olmayı hedeflemektedir.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-8 lg:sticky lg:top-28">
            <div className="aspect-[4/3] rounded-[6px] overflow-hidden bg-[#F3F3F5]">
              <SafeImage
                src={IMAGES.aboutConsultants}
                alt="Origo Danışmanlık danışmanları görüşme sırasında"
                fallbackLabel="Origo Danışmanlık Ekibi"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="pt-6 border-t border-[#E6E6EA] space-y-4">
              <h3 className="text-base font-semibold text-[#141416]">Temel Değerlerimiz</h3>
              <ul className="space-y-3 text-sm text-[#4A4D55]">
                {VALUES.map((val) => (
                  <li key={val.number} className="flex items-baseline gap-3">
                    <span className="text-xs font-semibold text-[#C8102E] tabular-nums shrink-0">
                      {val.number}.
                    </span>
                    <span className="text-[#141416] font-medium">{val.title}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Integrated Success Stories Section */}
      <section
        id="basari-hikayelerimiz"
        className="bg-white border-t border-b border-[#E6E6EA] scroll-mt-20"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-20 md:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#E6E6EA]">
            <div className="space-y-3 max-w-xl">
              <h2 className="text-[clamp(1.75rem,3vw,2.4rem)] leading-[1.15] font-semibold tracking-[-0.025em] text-[#141416]">
                Başarı Hikayelerimiz
              </h2>
              <p className="text-base leading-[1.65] text-[#4A4D55]">
                İş ortaklarımızın ve Origo aracılığıyla kariyerinde yeni bir adım atan
                profesyonellerin paylaşımları.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Hikaye filtresi"
              className="inline-flex items-center gap-1 p-1 bg-[#F3F3F5] rounded-[6px] self-start"
            >
              {[
                { id: 'tumu' as const, label: `Tümü (${TESTIMONIALS.length})` },
                { id: 'is-ortagi' as const, label: `İş Ortakları (${partnerCount})` },
                { id: 'aday' as const, label: `Adaylar (${candidateCount})` },
              ].map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(tab.id)}
                    className={`px-3.5 py-2 text-xs font-medium rounded-[4px] transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                      active
                        ? 'bg-white text-[#141416] shadow-xs'
                        : 'text-[#4A4D55] hover:text-[#141416]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12 pt-12">
            {visibleTestimonials.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between gap-6 pb-8 border-b border-[#E6E6EA]"
              >
                <div className="space-y-3 text-[15px] leading-[1.72] text-[#353840]">
                  {item.paragraphs.map((paragraph, pIdx) => (
                    <p key={pIdx}>{paragraph}</p>
                  ))}
                </div>

                <footer className="flex items-baseline justify-between gap-4 pt-2">
                  <div>
                    <p className="text-sm font-semibold text-[#141416]">{item.name}</p>
                    <p className="text-xs text-[#686C75]">
                      {item.company} · {item.role}
                    </p>
                  </div>
                  <span className="text-xs text-[#686C75] whitespace-nowrap shrink-0">
                    {item.audience === 'is-ortagi' ? 'İş Ortağı' : 'Aday'}
                  </span>
                </footer>
              </article>
            ))}
          </div>

          <div className="mt-14 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-[#4A4D55]">
              Kurumunuz için seçme ve yerleştirme süreçlerimizi birlikte planlayabiliriz.
            </p>
            <Link
              href="/iletisim/"
              onNavigate={onNavigate}
              className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-white bg-[#141416] hover:bg-[#C8102E] rounded-[4px] transition-colors whitespace-nowrap shrink-0"
            >
              Origo ile iletişime geçin
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
