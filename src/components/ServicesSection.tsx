import {Clock, ShieldCheck, X} from 'lucide-react';
import {useMemo, useState} from 'react';
import type {Translations} from '../data/translations';
import type {DentalService, Language, ServiceCategory} from '../types/clinic';
import {ServiceIllustration} from './ServiceIllustration';

interface ServicesSectionProps {
  services: DentalService[];
  language: Language;
  t: Translations;
  onSelectServiceForBooking: (service: DentalService) => void;
}

const CATEGORY_ORDER: ServiceCategory[] = [
  'diagnostics',
  'hygiene',
  'therapy',
  'implantology',
  'orthodontics',
  'pediatric',
  'aesthetics',
];

export function ServicesSection({
  services,
  language,
  t,
  onSelectServiceForBooking,
}: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | ServiceCategory>('all');
  const [selectedService, setSelectedService] = useState<DentalService | null>(null);

  const filteredServices = useMemo(() => {
    if (activeCategory === 'all') return services;
    return services.filter((s) => s.category === activeCategory);
  }, [services, activeCategory]);

  const formatPrice = (srv: DentalService) => {
    const formatted = srv.priceKgs.toLocaleString('en-US').replace(/,/g, ' ');
    return srv.pricePrefix
      ? `${t.services.fromPrefix} ${formatted} ${t.services.currency}`
      : `${formatted} ${t.services.currency}`;
  };

  return (
    <section id="services" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#0D9488] mb-2">
              {t.services.kicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F2430] leading-tight mb-3 [text-wrap:balance]">
              {t.services.title}
            </h2>
            <p className="text-base text-[#4A6572] leading-relaxed">
              {t.services.subtitle}
            </p>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer ${
              activeCategory === 'all'
                ? 'bg-[#0D9488] text-white'
                : 'bg-[#EEF7FA] text-[#4A6572] hover:text-[#0F2430]'
            }`}
          >
            {t.services.allCategories}
          </button>
          {CATEGORY_ORDER.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                activeCategory === cat
                  ? 'bg-[#0D9488] text-white'
                  : 'bg-[#EEF7FA] text-[#4A6572] hover:text-[#0F2430]'
              }`}
            >
              {t.services.categories[cat]}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service, idx) => (
            <article
              key={service.id}
              className={`group flex flex-col justify-between rounded-2xl border p-6 transition-all duration-150 ${
                service.isFeatured && activeCategory === 'all' && idx === 0
                  ? 'md:col-span-2 lg:col-span-1 bg-[#F7FBFD] border-[#BAE6FD]'
                  : 'bg-white border-[#DCECF2] hover:border-[#0D9488]/50'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div className="w-14 h-14 rounded-2xl bg-[#EFFAF6] border border-[#CBEFE2] flex items-center justify-center shrink-0">
                    <ServiceIllustration iconKey={service.iconKey} />
                  </div>
                  <div className="text-right">
                    <div className="font-mono-tabular text-base font-semibold text-[#0F2430]">
                      {formatPrice(service)}
                    </div>
                    <div className="text-xs text-[#4A6572] mt-0.5">
                      {service.durationMinutes} {t.services.minutesUnit}
                    </div>
                  </div>
                </div>

                <div className="text-xs font-medium text-[#0284C7] mb-1.5">
                  {t.services.categories[service.category]} · {service.warranty[language]}
                </div>

                <h3 className="text-lg font-semibold text-[#0F2430] mb-2.5 leading-snug">
                  {service.title[language]}
                </h3>

                <p className="text-sm text-[#4A6572] leading-relaxed mb-6">
                  {service.shortDesc[language]}
                </p>
              </div>

              <div className="pt-4 border-t border-[#EEF7FA] flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedService(service)}
                  className="text-sm font-medium text-[#4A6572] hover:text-[#0F2430] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {t.services.detailsBtn}
                </button>
                <button
                  type="button"
                  onClick={() => onSelectServiceForBooking(service)}
                  className="px-4 py-2 rounded-full bg-[#EEF7FA] text-[#0D9488] text-xs font-semibold hover:bg-[#0D9488] hover:text-white transition-colors duration-150 cursor-pointer whitespace-nowrap"
                >
                  {t.prices.bookBtn}
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Service Detail Modal */}
      {selectedService ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          className="fixed inset-0 z-50 bg-[#0F2430]/45 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedService(null)}
        >
          <div
            className="bg-white border border-[#DCECF2] rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <div className="w-14 h-14 rounded-2xl bg-[#EFFAF6] border border-[#CBEFE2] flex items-center justify-center shrink-0">
                <ServiceIllustration iconKey={selectedService.iconKey} />
              </div>
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                aria-label={t.services.closeModal}
                className="w-10 h-10 rounded-full hover:bg-[#EEF7FA] flex items-center justify-center text-[#4A6572] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="text-xs font-semibold text-[#0284C7] mb-2">
              {t.services.categories[selectedService.category]}
            </div>
            <h3
              id="service-modal-title"
              className="font-display text-2xl font-semibold text-[#0F2430] mb-3"
            >
              {selectedService.title[language]}
            </h3>
            <p className="text-sm sm:text-base text-[#4A6572] leading-relaxed mb-6">
              {selectedService.fullDesc[language]}
            </p>

            <div className="grid grid-cols-3 gap-3 bg-[#F7FBFD] border border-[#DCECF2] rounded-2xl p-4 mb-6">
              <div>
                <div className="text-xs text-[#4A6572] mb-1">
                  {t.prices.colPrice}
                </div>
                <div className="font-mono-tabular text-sm font-semibold text-[#0F2430]">
                  {formatPrice(selectedService)}
                </div>
              </div>
              <div>
                <div className="text-xs text-[#4A6572] mb-1 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-[#0D9488]" />
                  {t.services.durationLabel}
                </div>
                <div className="text-sm font-semibold text-[#0F2430]">
                  {selectedService.durationMinutes} {t.services.minutesUnit}
                </div>
              </div>
              <div>
                <div className="text-xs text-[#4A6572] mb-1 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#0D9488]" />
                  {t.services.warrantyLabel}
                </div>
                <div className="text-sm font-semibold text-[#0F2430]">
                  {selectedService.warranty[language]}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                className="px-5 py-2.5 rounded-full border border-[#DCECF2] text-sm font-medium text-[#4A6572] hover:text-[#0F2430] cursor-pointer"
              >
                {t.services.closeModal}
              </button>
              <button
                type="button"
                onClick={() => {
                  const target = selectedService;
                  setSelectedService(null);
                  onSelectServiceForBooking(target);
                }}
                className="px-6 py-2.5 rounded-full bg-[#0D9488] text-white text-sm font-semibold hover:bg-[#0F766E] transition-colors cursor-pointer"
              >
                {t.services.bookService}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
