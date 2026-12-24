import { IMAGES, NAV_ITEMS, SITE } from '../data/site';
import { Link } from './Link';

interface FooterProps {
  onNavigate: (href: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-white border-t border-[#E6E6EA] mt-24">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-[#E6E6EA]">
          <div className="md:col-span-5 space-y-5">
            <Link
              href="/"
              onNavigate={onNavigate}
              aria-label={`${SITE.brand} Ana Sayfa`}
              className="inline-block"
            >
              <img
                src={IMAGES.logo}
                alt="Origo Danışmanlık"
                className="h-8 w-auto"
                width={170}
                height={88}
              />
            </Link>
            <p className="text-sm leading-relaxed text-[#4A4D55] max-w-sm">
              {SITE.legalName}, {SITE.foundedLabel}’den bu yana iş ortaklarıyla kurduğu uzun vadeli
              işbirlikleriyle seçme ve yerleştirme alanında insan odaklı çözümler sunar.
            </p>
            <div className="text-sm text-[#4A4D55] space-y-1 tabular-nums">
              <p>
                <a
                  href={`mailto:${SITE.email}`}
                  className="text-[#141416] font-medium hover:text-[#C8102E] transition-colors"
                >
                  {SITE.email}
                </a>
              </p>
              <p>
                Tel:{' '}
                <a
                  href={`tel:${SITE.phoneRaw}`}
                  className="hover:text-[#141416] transition-colors"
                >
                  {SITE.phoneDisplay}
                </a>
              </p>
              <p>Faks: {SITE.faxDisplay}</p>
            </div>
          </div>

          <div className="md:col-span-2 space-y-4">
            <h3 className="text-sm font-semibold text-[#141416]">Kurumsal</h3>
            <ul className="space-y-2.5 text-sm text-[#4A4D55]">
              <li>
                <Link href="/" onNavigate={onNavigate} className="hover:text-[#141416] transition-colors">
                  Ana Sayfa
                </Link>
              </li>
              {NAV_ITEMS.filter((i) => i.href !== '/kvkk/').map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onNavigate={onNavigate}
                    className="hover:text-[#141416] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/hakkimizda/#basari-hikayelerimiz"
                  onNavigate={onNavigate}
                  className="hover:text-[#141416] transition-colors"
                >
                  Başarı Hikayelerimiz
                </Link>
              </li>
              <li>
                <Link
                  href="/iletisim/"
                  onNavigate={onNavigate}
                  className="hover:text-[#141416] transition-colors"
                >
                  İletişim
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-4">
            <h3 className="text-sm font-semibold text-[#141416]">Yasal</h3>
            <ul className="space-y-2.5 text-sm text-[#4A4D55]">
              <li>
                <Link
                  href="/kvkk/"
                  onNavigate={onNavigate}
                  className="hover:text-[#141416] transition-colors"
                >
                  Kişisel Verilerin Korunması (KVKK)
                </Link>
              </li>
              <li>
                <Link
                  href="/gizlilik-politikamiz/"
                  onNavigate={onNavigate}
                  className="hover:text-[#141416] transition-colors"
                >
                  Gizlilik Politikamız
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-4">
            <h3 className="text-sm font-semibold text-[#141416]">Merkez Ofis</h3>
            <address className="not-italic text-sm leading-relaxed text-[#4A4D55] space-y-1">
              {SITE.addressLines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </address>
            <a
              href={SITE.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-sm font-medium text-[#C8102E] hover:text-[#A50D26] transition-colors"
            >
              Haritada görüntüle →
            </a>
          </div>
        </div>

        <div className="pt-8 space-y-4 text-xs leading-relaxed text-[#686C75]">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
            <p className="max-w-3xl">
              {SITE.iskurNotice} {SITE.iskurComplaintTitle}{' '}
              <span>Adres: {SITE.iskurComplaintAddress}</span> ·{' '}
              <span className="tabular-nums">Telefon: {SITE.iskurComplaintPhone}</span>
            </p>
            <p className="shrink-0 whitespace-nowrap text-[#4A4D55]">{SITE.copyright}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
