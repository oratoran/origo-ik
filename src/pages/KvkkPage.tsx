import { ArrowUpRight, FileText } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { Link } from '../components/Link';
import { KVKK_DOCUMENTS, KvkkDocument, SITE } from '../data/site';

interface KvkkPageProps {
  onNavigate: (href: string) => void;
}

const CATEGORIES: KvkkDocument['category'][] = [
  'Kurumsal Politikalar',
  'Bilgi Edinme ve Başvuru',
  'Çalışan Adayı Metinleri',
  'Müşteri Çalışan Adayı Metinleri',
];

export function KvkkPage({ onNavigate }: KvkkPageProps) {
  return (
    <div>
      <PageHeader
        breadcrumbs={[{ label: 'Ana Sayfa', href: '/' }, { label: 'KVKK' }]}
        title="Kişisel Verilerin Korunması (KVKK)"
        lead="6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında yürürlükteki kurumsal politika, aydınlatma ve açık rıza metinlerimiz."
        onNavigate={onNavigate}
      />

      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 md:py-22">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-8 space-y-12">
            {CATEGORIES.map((category) => {
              const docs = KVKK_DOCUMENTS.filter((d) => d.category === category);
              return (
                <div key={category} className="space-y-4">
                  <h2 className="text-lg font-semibold text-[#141416] pb-3 border-b border-[#E6E6EA]">
                    {category}
                  </h2>
                  <ul className="divide-y divide-[#E6E6EA]">
                    {docs.map((doc) => (
                      <li key={doc.id}>
                        <a
                          href={doc.filename}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group py-5 flex items-start justify-between gap-4 hover:bg-white transition-colors px-2 -mx-2 rounded-[4px]"
                        >
                          <div className="flex items-start gap-4">
                            <FileText
                              className="w-5 h-5 text-[#C8102E] shrink-0 mt-0.5"
                              strokeWidth={1.6}
                            />
                            <div className="space-y-1">
                              <p className="text-[15.5px] font-semibold text-[#141416] group-hover:text-[#C8102E] transition-colors">
                                {doc.title}
                              </p>
                              <p className="text-sm leading-relaxed text-[#4A4D55]">
                                {doc.description}
                              </p>
                              <p className="text-xs text-[#686C75]">PDF Belgesi</p>
                            </div>
                          </div>
                          <ArrowUpRight
                            className="w-4 h-4 text-[#686C75] group-hover:text-[#C8102E] shrink-0 mt-1 transition-colors"
                            strokeWidth={1.75}
                          />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
            <div className="bg-white border border-[#E6E6EA] rounded-[6px] p-6 space-y-4">
              <h3 className="text-base font-semibold text-[#141416]">Veri Sorumlusu</h3>
              <p className="text-sm font-medium text-[#141416]">{SITE.legalName}</p>
              <address className="not-italic text-sm leading-relaxed text-[#4A4D55] space-y-1">
                {SITE.addressLines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </address>
              <div className="pt-3 border-t border-[#E6E6EA] text-sm space-y-1 tabular-nums text-[#4A4D55]">
                <p>
                  E-posta:{' '}
                  <a
                    href={`mailto:${SITE.email}`}
                    className="text-[#C8102E] hover:underline font-medium"
                  >
                    {SITE.email}
                  </a>
                </p>
                <p>Tel: {SITE.phoneDisplay}</p>
                <p>Faks: {SITE.faxDisplay}</p>
              </div>
              <div className="pt-2">
                <Link
                  href="/gizlilik-politikamiz/"
                  onNavigate={onNavigate}
                  className="text-sm font-medium text-[#141416] hover:text-[#C8102E] transition-colors"
                >
                  Gizlilik Politikamız →
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
