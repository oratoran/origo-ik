import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { IMAGES, NAV_ITEMS, SITE } from '../data/site';
import { Link } from './Link';

interface HeaderProps {
  currentPath: string;
  onNavigate: (href: string) => void;
}

export function Header({ currentPath, onNavigate }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [currentPath]);

  const normalized = currentPath.replace(/\/+$/, '') || '/';

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#E6E6EA]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 md:h-[72px] flex items-center justify-between gap-8">
        <Link
          href="/"
          onNavigate={onNavigate}
          aria-label={`${SITE.brand} Ana Sayfa`}
          className="inline-flex items-center shrink-0 whitespace-nowrap"
        >
          <img
            src={IMAGES.logo}
            alt="Origo Danışmanlık"
            className="h-8 md:h-9 w-auto block"
            width={170}
            height={88}
          />
        </Link>

        <nav
          aria-label="Ana menü"
          className="hidden md:flex items-center gap-7 lg:gap-8"
        >
          {NAV_ITEMS.map((item) => {
            const active = normalized === item.href.replace(/\/+$/, '');
            return (
              <Link
                key={item.href}
                href={item.href}
                onNavigate={onNavigate}
                aria-current={active ? 'page' : undefined}
                className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b transition-colors duration-150 ${
                  active
                    ? 'text-[#141416] border-[#C8102E]'
                    : 'text-[#4A4D55] border-transparent hover:text-[#141416] hover:border-[#C8102E]/40'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <Link
            href="/iletisim/"
            onNavigate={onNavigate}
            className="hidden md:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-[#141416] hover:bg-[#C8102E] rounded-[4px] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            İletişim
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Menüyü kapat' : 'Menüyü aç'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-[4px] text-[#141416] hover:bg-[#F3F3F5] transition-colors"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobil menü"
          className="md:hidden bg-white border-t border-[#E6E6EA] px-5 py-4"
        >
          <div className="flex flex-col divide-y divide-[#E6E6EA]">
            {NAV_ITEMS.map((item) => {
              const active = normalized === item.href.replace(/\/+$/, '');
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onNavigate={onNavigate}
                  aria-current={active ? 'page' : undefined}
                  className={`py-3.5 text-base font-medium flex items-center justify-between ${
                    active ? 'text-[#C8102E]' : 'text-[#141416]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="pt-4">
              <Link
                href="/iletisim/"
                onNavigate={onNavigate}
                className="w-full inline-flex items-center justify-center px-5 py-3 text-base font-medium text-white bg-[#141416] hover:bg-[#C8102E] rounded-[4px] transition-colors"
              >
                İletişim
              </Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
