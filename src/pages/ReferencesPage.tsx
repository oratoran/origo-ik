import { useMemo, useState } from 'react';
import { PageHeader } from '../components/PageHeader';
import { Link } from '../components/Link';
import { CLIENT_SECTORS, CLIENTS, ClientSector } from '../data/clients';

interface ReferencesPageProps {
  onNavigate: (href: string) => void;
}

export function ReferencesPage({ onNavigate }: ReferencesPageProps) {
  const [selectedSector, setSelectedSector] = useState<ClientSector>('Tümü');

  const counts = useMemo(() => {
    const map: Record<string, number> = { Tümü: CLIENTS.length };
    for (const c of CLIENTS) {
      map[c.sector] = (map[c.sector] || 0) + 1;
    }
    return map;
  }, []);

  const visibleClients = useMemo(() => {
    if (selectedSector === 'Tümü') return CLIENTS;
    return CLIENTS.filter((c) => c.sector === selectedSector);
  }, [selectedSector]);

  return (
    <div>
      <PageHeader
        breadcrumbs={[{ label: 'Ana Sayfa', href: '/' }, { label: 'Referanslarımız' }]}
        title="Referanslarımız"
        lead="2008 yılından bu yana farklı sektörlerden 121 ulusal ve uluslararası kurumla uzun vadeli ve güvene dayalı işbirlikleri yürütüyoruz."
        onNavigate={onNavigate}
      />

      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-14 md:py-20">
        {/* Sector Filter Bar (interactive buttons, zero form elements) */}
        <div
          role="tablist"
          aria-label="Sektör filtresi"
          className="flex flex-wrap items-center gap-2 pb-8 mb-10 border-b border-[#E6E6EA]"
        >
          {CLIENT_SECTORS.map((sector) => {
            const active = selectedSector === sector;
            return (
              <button
                key={sector}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedSector(sector)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-[4px] transition-colors whitespace-nowrap shrink-0 tabular-nums border ${
                  active
                    ? 'bg-[#141416] text-white border-[#141416]'
                    : 'bg-white text-[#4A4D55] border-[#E6E6EA] hover:border-[#141416]/40 hover:text-[#141416]'
                }`}
              >
                {sector} ({counts[sector] || 0})
              </button>
            );
          })}
        </div>

        <div className="mb-6 flex items-center justify-between text-xs text-[#686C75]">
          <p className="tabular-nums">
            {selectedSector === 'Tümü'
              ? `Toplam ${visibleClients.length} kurumsal referans listeleniyor.`
              : `${selectedSector} sektöründe ${visibleClients.length} kurum listeleniyor.`}
          </p>
          <p>Alfabetik sıra</p>
        </div>

        {/* Hairline Logo Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-px bg-[#E6E6EA] border border-[#E6E6EA]">
          {visibleClients.map((client) => (
            <div
              key={client.logo}
              title={client.name}
              className="client-logo-card bg-white px-5 py-6 h-28 flex flex-col items-center justify-center gap-2"
            >
              <img
                src={`/assets/clients/${client.logo}`}
                alt={`${client.name} logosu`}
                loading="lazy"
                className="client-logo-img max-h-14 max-w-full object-contain"
              />
            </div>
          ))}
        </div>

        <div className="mt-16 pt-10 border-t border-[#E6E6EA] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-[#4A4D55]">
            İş ortaklarımızın Origo Danışmanlık hakkındaki değerlendirmelerini incelemek ister
            misiniz?
          </p>
          <Link
            href="/hakkimizda/#basari-hikayelerimiz"
            onNavigate={onNavigate}
            className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-[#141416] border border-[#141416] hover:bg-[#141416] hover:text-white rounded-[4px] transition-colors whitespace-nowrap shrink-0"
          >
            Başarı hikayelerini okuyun
          </Link>
        </div>
      </section>
    </div>
  );
}
