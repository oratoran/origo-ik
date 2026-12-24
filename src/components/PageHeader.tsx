import { Link } from './Link';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  breadcrumbs: BreadcrumbItem[];
  title: string;
  lead: string;
  onNavigate: (href: string) => void;
}

export function PageHeader({ breadcrumbs, title, lead, onNavigate }: PageHeaderProps) {
  return (
    <section className="bg-white border-b border-[#E6E6EA]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-12 pb-14 md:pt-16 md:pb-18">
        <nav aria-label="Sayfa konumu" className="mb-6">
          <ol className="flex flex-wrap items-center gap-2 text-xs text-[#686C75]">
            {breadcrumbs.map((crumb, idx) => (
              <li key={crumb.label} className="inline-flex items-center gap-2">
                {idx > 0 && <span aria-hidden="true">/</span>}
                {crumb.href ? (
                  <Link
                    href={crumb.href}
                    onNavigate={onNavigate}
                    className="hover:text-[#141416] transition-colors"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-[#141416] font-medium">{crumb.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <h1 className="text-[clamp(2rem,3.6vw,3rem)] leading-[1.12] font-semibold tracking-[-0.025em] text-[#141416] max-w-3xl">
          {title}
        </h1>
        <p className="mt-5 text-base md:text-lg leading-[1.65] text-[#4A4D55] max-w-2xl">
          {lead}
        </p>
      </div>
    </section>
  );
}
