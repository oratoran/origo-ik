import { useState } from 'react';
import { Check, Copy, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';
import { Link } from '../components/Link';
import { IMAGES, SITE } from '../data/site';

interface ContactPageProps {
  onNavigate: (href: string) => void;
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  const [copiedField, setCopiedField] = useState<'email' | 'address' | null>(null);

  const handleCopy = async (value: string, field: 'email' | 'address') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2200);
    } catch {
      setCopiedField(null);
    }
  };

  return (
    <div>
      <PageHeader
        breadcrumbs={[{ label: 'Ana Sayfa', href: '/' }, { label: 'İletişim' }]}
        title="İletişim"
        lead="info@origo-ik.com e-posta adresimize yazarak veya telefon hattımızdan doğrudan bizimle iletişime geçebilirsiniz."
        onNavigate={onNavigate}
      />

      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 md:py-22">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Direct Contact Details (Zero Forms) */}
          <div className="lg:col-span-6 space-y-10">
            <div className="divide-y divide-[#E6E6EA] border-t border-b border-[#E6E6EA]">
              {/* Email */}
              <div className="py-7 flex items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-xs text-[#686C75]">
                    <Mail className="w-3.5 h-3.5" strokeWidth={1.75} />
                    <span>E-posta</span>
                  </div>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="block font-display text-xl sm:text-2xl font-semibold text-[#141416] hover:text-[#C8102E] transition-colors"
                  >
                    {SITE.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(SITE.email, 'email')}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#4A4D55] hover:text-[#141416] border border-[#E6E6EA] hover:border-[#141416]/40 rounded-[4px] transition-colors whitespace-nowrap shrink-0 mt-4"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#C8102E]" />
                      Kopyalandı
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Kopyala
                    </>
                  )}
                </button>
              </div>

              {/* Phone & Fax */}
              <div className="py-7 space-y-3">
                <div className="flex items-center gap-2 text-xs text-[#686C75]">
                  <Phone className="w-3.5 h-3.5" strokeWidth={1.75} />
                  <span>Telefon ve Faks</span>
                </div>
                <div className="space-y-1 tabular-nums">
                  <a
                    href={`tel:${SITE.phoneRaw}`}
                    className="block font-display text-xl sm:text-2xl font-semibold text-[#141416] hover:text-[#C8102E] transition-colors"
                  >
                    {SITE.phoneDisplay}
                  </a>
                  <p className="text-sm text-[#4A4D55]">Faks: {SITE.faxDisplay}</p>
                </div>
              </div>

              {/* Address */}
              <div className="py-7 flex items-start justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs text-[#686C75]">
                    <MapPin className="w-3.5 h-3.5" strokeWidth={1.75} />
                    <span>Adresimiz</span>
                  </div>
                  <address className="not-italic text-base leading-[1.65] text-[#141416]">
                    {SITE.addressLines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </address>
                  <a
                    href={SITE.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#C8102E] hover:text-[#A50D26] transition-colors pt-1"
                  >
                    Google Haritalar’da aç
                    <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.75} />
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(SITE.addressFull, 'address')}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#4A4D55] hover:text-[#141416] border border-[#E6E6EA] hover:border-[#141416]/40 rounded-[4px] transition-colors whitespace-nowrap shrink-0 mt-4"
                >
                  {copiedField === 'address' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#C8102E]" />
                      Kopyalandı
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Kopyala
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="space-y-3 text-sm leading-[1.7] text-[#4A4D55]">
              <p>
                Kişisel Verilerin Korunması Kanunu kapsamındaki politikalarımız için{' '}
                <Link
                  href="/kvkk/"
                  onNavigate={onNavigate}
                  className="text-[#C8102E] font-medium hover:underline"
                >
                  KVKK sayfamızdan
                </Link>{' '}
                bilgi edinebilirsiniz.
              </p>
              <p className="text-xs text-[#686C75] leading-relaxed">{SITE.iskurNotice}</p>
            </div>
          </div>

          {/* Office Visual & Map */}
          <div className="lg:col-span-6 space-y-6">
            <div className="aspect-[16/10] rounded-[6px] overflow-hidden bg-[#F3F3F5]">
              <SafeImage
                src={IMAGES.contactTower}
                alt="Kozyatağı Nida Kule iş merkezi binası"
                fallbackLabel="Kozyatağı Nida Kule · İstanbul"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="rounded-[6px] overflow-hidden border border-[#E6E6EA] bg-[#F3F3F5] h-[300px]">
              <iframe
                title="Origo Danışmanlık Konumu — Kozyatağı Nida Kule"
                src={SITE.mapsEmbedUrl}
                width="100%"
                height="100%"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
