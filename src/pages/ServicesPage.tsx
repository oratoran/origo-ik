import { ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';
import { Link } from '../components/Link';
import { IMAGES, PROCESS_STEPS, SITE } from '../data/site';

interface ServicesPageProps {
  onNavigate: (href: string) => void;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  return (
    <div>
      <PageHeader
        breadcrumbs={[{ label: 'Ana Sayfa', href: '/' }, { label: 'Hizmetlerimiz' }]}
        title="Seçme ve Yerleştirme Danışmanlığı"
        lead="İş ortaklarının beklentilerini en iyi şekilde anladıktan sonra kaliteli ve hızlı bir süreç yöneterek en doğru çözümü sunuyoruz."
        onNavigate={onNavigate}
      />

      {/* Core Methodology Copy */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 md:py-22">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-7 space-y-5 text-[15.5px] leading-[1.72] text-[#353840]">
            <h2 className="text-[clamp(1.65rem,2.6vw,2.1rem)] leading-[1.2] font-semibold tracking-[-0.02em] text-[#141416]">
              Sürecimiz
            </h2>
            <p>
              Origo Danışmanlık’ın Seçme ve Yerleştirme sürecindeki odağı; iş ortaklarının
              beklentilerini en iyi şekilde anladıktan sonra kaliteli ve hızlı bir süreç yöneterek
              en doğru çözümü sunmaktır.
            </p>
            <p>
              Bu kapsamda, danışmanlarımız sürecin en başında aranılan pozisyonun nitelikleri,
              pozisyonun içinde bulunduğu sektör ile ilgili detaylı araştırmalar yapmakta ve her
              pozisyon için oluşturulan <strong>“Pozisyon Profil Formu”</strong> ile ne aranıldığını
              detaylı bir şekilde tanımladıktan sonra süreci başlatmaktadırlar.
            </p>
            <p>
              Amaç, seçme ve yerleştirme sürecinin tamamında adayları hem pozisyona hem de şirket
              kültürüne uygunluk açısından değerlendirmek ve adayın gözünde iş ortağımızı en iyi
              şekilde temsil edebilmektir. Alanlarında tecrübeli danışmanlar, aranılan pozisyonlara
              uygun kişilerin potansiyel aday havuzları içinden bulunmalarını ve
              değerlendirilmelerini sağlamaktadırlar.
            </p>
            <p>
              Origo Danışmanlık, bir yandan mükemmeliyetçi yaklaşımı ile aranılan pozisyon için en
              uygun adayı bulmaya çalışırken, diğer yandan süreçlerini dürüstlük ve gizlilik
              ilkelerine bağlı kalarak yürütmektedir.
            </p>
            <p>
              Benzer süreçler arasında Origo Danışmanlık’ı öne çıkaran bir diğer önemli faktör ise,
              iş ortaklarına <strong>Oracle altyapısı</strong> ile hızlı, raporlama açısından da çok
              zengin bir sistem ile hizmet vermesidir. Bu altyapı sayesinde iş ortakları süreç ile
              ilgili sürekli geribildirim almakta; bu da sürecin etkinliği açısından çok önemli bir
              rol oynamaktadır.
            </p>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="aspect-[16/10] rounded-[6px] overflow-hidden bg-[#F3F3F5]">
              <SafeImage
                src={IMAGES.servicesMeeting}
                alt="Seçme ve yerleştirme danışmanlık görüşmesi"
                fallbackLabel="Yönetici ve Uzman Değerlendirme"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="bg-white border border-[#E6E6EA] rounded-[6px] p-6 space-y-4">
              <h3 className="text-base font-semibold text-[#141416]">Öne Çıkan İlkelerimiz</h3>
              <dl className="space-y-4 text-sm">
                <div className="pt-3 border-t border-[#E6E6EA] first:pt-0 first:border-t-0">
                  <dt className="font-medium text-[#141416]">Pozisyon Profil Formu</dt>
                  <dd className="text-[#4A4D55] mt-1 leading-relaxed">
                    Her işe alım projesi öncesinde rol, sektör ve kültür beklentileri yazılı olarak
                    netleştirilir.
                  </dd>
                </div>
                <div className="pt-3 border-t border-[#E6E6EA]">
                  <dt className="font-medium text-[#141416]">Oracle Altyapılı Raporlama</dt>
                  <dd className="text-[#4A4D55] mt-1 leading-relaxed">
                    Tüm araştırma ve görüşme aşamalarında düzenli durum raporları paylaşılır.
                  </dd>
                </div>
                <div className="pt-3 border-t border-[#E6E6EA]">
                  <dt className="font-medium text-[#141416]">Gizlilik ve Etik Standartlar</dt>
                  <dd className="text-[#4A4D55] mt-1 leading-relaxed">
                    4904 sayılı İŞKUR Kanunu ve 6698 sayılı KVKK hükümlerine tam uyumla çalışılır.
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Complete 8-Step Breakdown */}
      <section className="bg-white border-t border-b border-[#E6E6EA]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-20 md:py-24">
          <div className="max-w-2xl space-y-3 mb-12">
            <h2 className="text-[clamp(1.75rem,3vw,2.3rem)] leading-[1.15] font-semibold tracking-[-0.025em] text-[#141416]">
              8 Adımlı İşe Alım Süreci
            </h2>
            <p className="text-base leading-[1.65] text-[#4A4D55]">
              İhtiyaç analizinden işe başlangıç sonrası takibe kadar uçtan uca yönetilen aşamalar.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
            {PROCESS_STEPS.map((step) => (
              <div key={step.number} className="pt-5 border-t border-[#E6E6EA] space-y-2">
                <span className="font-display text-sm font-semibold text-[#C8102E] tabular-nums">
                  {step.number}.
                </span>
                <h3 className="text-lg font-semibold text-[#141416]">{step.title}</h3>
                <p className="text-sm leading-[1.7] text-[#4A4D55]">{step.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Direct CTA */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-16">
        <div className="bg-[#F3F3F5] rounded-[6px] px-7 py-10 md:px-12 md:py-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <h2 className="text-xl md:text-2xl font-semibold tracking-[-0.02em] text-[#141416]">
              Aklınızdaki sorulara beraber çözüm bulalım.
            </h2>
            <p className="text-sm md:text-base text-[#4A4D55]">
              {SITE.email} · <span className="tabular-nums">{SITE.phoneDisplay}</span>
            </p>
          </div>
          <Link
            href="/iletisim/"
            onNavigate={onNavigate}
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#141416] hover:bg-[#C8102E] rounded-[4px] transition-colors whitespace-nowrap shrink-0"
          >
            Origo ile iletişime geç
            <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
          </Link>
        </div>
      </section>
    </div>
  );
}
