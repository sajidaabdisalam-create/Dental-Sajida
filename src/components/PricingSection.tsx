import {Search} from 'lucide-react';
import {useMemo, useState} from 'react';
import type {Translations} from '../data/translations';
import type {DentalService, Language} from '../types/clinic';

interface PricingSectionProps {
  services: DentalService[];
  language: Language;
  t: Translations;
  onSelectServiceForBooking: (service: DentalService) => void;
}

export function PricingSection({
  services,
  language,
  t,
  onSelectServiceForBooking,
}: PricingSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return services;
    return services.filter(
      (srv) =>
        srv.title[language].toLowerCase().includes(q) ||
        t.services.categories[srv.category].toLowerCase().includes(q),
    );
  }, [services, searchQuery, language, t.services.categories]);

  const formatPrice = (srv: DentalService) => {
    const formatted = srv.priceKgs.toLocaleString('en-US').replace(/,/g, ' ');
    return srv.pricePrefix
      ? `${t.services.fromPrefix} ${formatted} KGS`
      : `${formatted} KGS`;
  };

  return (
    <section id="prices" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#0D9488] mb-2">
              {t.prices.kicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F2430] leading-tight mb-3 [text-wrap:balance]">
              {t.prices.title}
            </h2>
            <p className="text-base text-[#4A6572] leading-relaxed">
              {t.prices.subtitle}
            </p>
          </div>

          <div className="relative w-full lg:w-80">
            <Search className="w-4 h-4 text-[#4A6572] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.prices.searchPlaceholder}
              aria-label={t.prices.searchPlaceholder}
              className="w-full pl-11 pr-4 py-3 rounded-full bg-[#F7FBFD] border border-[#DCECF2] text-sm text-[#0F2430] placeholder:text-[#7B95A3] focus:outline-none focus:border-[#0D9488] focus:bg-white transition-colors"
            />
          </div>
        </div>

        <div className="bg-white border border-[#DCECF2] rounded-3xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F7FBFD] border-b border-[#DCECF2] text-xs font-semibold text-[#4A6572]">
                  <th className="py-4 px-5 sm:px-6">{t.prices.colService}</th>
                  <th className="py-4 px-4 hidden md:table-cell">{t.prices.colCategory}</th>
                  <th className="py-4 px-4 hidden sm:table-cell">{t.prices.colDuration}</th>
                  <th className="py-4 px-4 hidden lg:table-cell">{t.prices.colWarranty}</th>
                  <th className="py-4 px-5 text-right">{t.prices.colPrice}</th>
                  <th className="py-4 px-5 sm:px-6 text-right">{t.prices.colAction}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EEF7FA] text-sm">
                {filtered.length === 0 ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="py-10 px-6 text-center text-[#4A6572]"
                    >
                      {t.prices.noResults}
                    </td>
                  </tr>
                ) : (
                  filtered.map((srv) => (
                    <tr
                      key={srv.id}
                      className="hover:bg-[#F7FBFD]/80 transition-colors"
                    >
                      <td className="py-4 px-5 sm:px-6">
                        <div className="font-semibold text-[#0F2430]">
                          {srv.title[language]}
                        </div>
                        <div className="text-xs text-[#4A6572] md:hidden mt-0.5">
                          {t.services.categories[srv.category]}
                        </div>
                      </td>
                      <td className="py-4 px-4 hidden md:table-cell text-[#4A6572]">
                        {t.services.categories[srv.category]}
                      </td>
                      <td className="py-4 px-4 hidden sm:table-cell text-[#4A6572] font-mono-tabular">
                        {srv.durationMinutes} {t.services.minutesUnit}
                      </td>
                      <td className="py-4 px-4 hidden lg:table-cell text-[#4A6572]">
                        {srv.warranty[language]}
                      </td>
                      <td className="py-4 px-5 text-right font-mono-tabular font-semibold text-[#0F2430] whitespace-nowrap">
                        {formatPrice(srv)}
                      </td>
                      <td className="py-4 px-5 sm:px-6 text-right">
                        <button
                          type="button"
                          onClick={() => onSelectServiceForBooking(srv)}
                          className="px-4 py-1.5 rounded-full bg-[#EFFAF6] text-[#0D9488] text-xs font-semibold hover:bg-[#0D9488] hover:text-white transition-colors whitespace-nowrap cursor-pointer"
                        >
                          {t.prices.bookBtn}
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        <p className="mt-4 text-xs sm:text-sm text-[#4A6572]">
          {t.prices.note}
        </p>
      </div>
    </section>
  );
}
