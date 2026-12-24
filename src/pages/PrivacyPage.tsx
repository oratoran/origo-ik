import { ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { Link } from '../components/Link';
import { PRIVACY_TEXT_PARAGRAPHS, SITE } from '../data/site';

interface PrivacyPageProps {
  onNavigate: (href: string) => void;
}

export function PrivacyPage({ onNavigate }: PrivacyPageProps) {
  return (
    <div>
      <PageHeader
        breadcrumbs={[{ label: 'Ana Sayfa', href: '/' }, { label: 'Gizlilik Politikamız' }]}
        title="Gizlilik Politikamız"
        lead="Origo İnsan Kaynakları Danışmanlık A.Ş. nezdinde paylaşılan kişisel verilerin gizliliğine ve korunmasına ilişkin esaslar."
        onNavigate={onNavigate}
      />

      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 md:py-22">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <article className="lg:col-span-8 space-y-6 text-base leading-[1.78] text-[#2C2F36] max-w-[68ch]">
            {PRIVACY_TEXT_PARAGRAPHS.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}

            <div className="pt-8 border-t border-[#E6E6EA] space-y-3 text-sm text-[#4A4D55]">
              <p>
                Veri Sorumlusu: <strong className="text-[#141416]">{SITE.legalName}</strong>
              </p>
              <p>Adres: {SITE.addressFull}</p>
              <p>
                E-posta:{' '}
                <a
                  href={`mailto:${SITE.email}`}
                  className="text-[#C8102E] hover:underline font-medium"
                >
                  {SITE.email}
                </a>
              </p>
            </div>
          </article>

          <aside className="lg:col-span-4 space-y-4 pt-6 lg:pt-0 border-t lg:border-t-0 lg:border-l border-[#E6E6EA] lg:pl-10">
            <h2 className="text-base font-semibold text-[#141416]">İlgili Belgeler</h2>
            <p className="text-sm leading-relaxed text-[#4A4D55]">
              6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamındaki tüm politika, aydınlatma
              ve açık rıza metinlerimize KVKK sayfamızdan ulaşabilirsiniz.
            </p>
            <Link
              href="/kvkk/"
              onNavigate={onNavigate}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#C8102E] hover:text-[#A50D26] transition-colors"
            >
              KVKK dokümanlarını inceleyin
              <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
            </Link>
          </aside>
        </div>
      </section>
    </div>
  );
}
