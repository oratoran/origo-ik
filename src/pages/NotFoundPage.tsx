import { PageHeader } from '../components/PageHeader';
import { Link } from '../components/Link';

interface NotFoundPageProps {
  onNavigate: (href: string) => void;
}

export function NotFoundPage({ onNavigate }: NotFoundPageProps) {
  return (
    <div>
      <PageHeader
        breadcrumbs={[{ label: 'Ana Sayfa', href: '/' }, { label: 'Sayfa Bulunamadı' }]}
        title="Aradığınız sayfa bulunamadı."
        lead="Bu adres kaldırılmış, taşınmış veya artık kullanılmıyor olabilir. Güncel sayfalarımıza aşağıdan ulaşabilirsiniz."
        onNavigate={onNavigate}
      />
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-14">
        <div className="flex flex-wrap items-center gap-4">
          <Link
            href="/"
            onNavigate={onNavigate}
            className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-white bg-[#141416] hover:bg-[#C8102E] rounded-[4px] transition-colors"
          >
            Ana sayfaya dön
          </Link>
          <Link
            href="/hakkimizda/#basari-hikayelerimiz"
            onNavigate={onNavigate}
            className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-[#141416] border border-[#E6E6EA] hover:border-[#141416] rounded-[4px] transition-colors"
          >
            Hakkımızda ve Başarı Hikayelerimiz
          </Link>
          <Link
            href="/iletisim/"
            onNavigate={onNavigate}
            className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-[#141416] border border-[#E6E6EA] hover:border-[#141416] rounded-[4px] transition-colors"
          >
            İletişim
          </Link>
        </div>
      </section>
    </div>
  );
}
