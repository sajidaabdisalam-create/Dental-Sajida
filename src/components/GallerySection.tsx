import {Maximize2, X} from 'lucide-react';
import {useMemo, useState} from 'react';
import type {Translations} from '../data/translations';
import type {GalleryCategory, GalleryItem, Language} from '../types/clinic';
import {SafeClinicImage} from './DentalLogo';

interface GallerySectionProps {
  gallery: GalleryItem[];
  language: Language;
  t: Translations;
}

const CATEGORIES: GalleryCategory[] = [
  'interior',
  'doctors',
  'equipment',
  'before_after',
];

export function GallerySection({gallery, language, t}: GallerySectionProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | GalleryCategory>('all');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const filtered = useMemo(() => {
    if (activeCategory === 'all') return gallery;
    return gallery.filter((g) => g.category === activeCategory);
  }, [gallery, activeCategory]);

  return (
    <section id="gallery" className="py-16 lg:py-24 bg-[#F7FBFD] border-y border-[#DCECF2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-sm font-semibold text-[#0D9488] mb-2">
            {t.gallery.kicker}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F2430] leading-tight mb-3 [text-wrap:balance]">
            {t.gallery.title}
          </h2>
          <p className="text-base text-[#4A6572] leading-relaxed">
            {t.gallery.subtitle}
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
              activeCategory === 'all'
                ? 'bg-[#0D9488] text-white'
                : 'bg-white border border-[#DCECF2] text-[#4A6572] hover:text-[#0F2430]'
            }`}
          >
            {t.gallery.all}
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                activeCategory === cat
                  ? 'bg-[#0D9488] text-white'
                  : 'bg-white border border-[#DCECF2] text-[#4A6572] hover:text-[#0F2430]'
              }`}
            >
              {t.gallery.categories[cat]}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <figure
              key={item.id}
              className="group bg-white border border-[#DCECF2] rounded-3xl overflow-hidden flex flex-col"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(item)}
                className="relative aspect-[4/3] w-full overflow-hidden bg-[#EEF7FA] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488]"
              >
                <SafeClinicImage
                  src={item.imageUrl}
                  alt={item.title[language]}
                  fallbackTitle={item.title[language]}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
                <span className="absolute right-3 bottom-3 w-9 h-9 rounded-full bg-white/90 text-[#0F2430] flex items-center justify-center shadow-xs opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-4 h-4" />
                </span>
              </button>

              <figcaption className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-xs font-medium text-[#0284C7] mb-1.5">
                    {t.gallery.categories[item.category]}
                    {item.category === 'before_after' && item.patientConsent
                      ? ` · ${t.gallery.consentBadge}`
                      : ''}
                  </div>
                  <h3 className="text-base font-semibold text-[#0F2430] mb-1.5">
                    {item.title[language]}
                  </h3>
                  <p className="text-sm text-[#4A6572] leading-relaxed">
                    {item.caption[language]}
                  </p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxItem ? (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-[#0F2430]/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl border border-[#DCECF2]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] bg-[#EEF7FA]">
              <SafeClinicImage
                src={lightboxItem.imageUrl}
                alt={lightboxItem.title[language]}
                fallbackTitle={lightboxItem.title[language]}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label={t.gallery.closeLightbox}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/95 text-[#0F2430] flex items-center justify-center shadow-sm hover:bg-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">
              <div className="text-xs font-medium text-[#0284C7] mb-1">
                {t.gallery.categories[lightboxItem.category]}
                {lightboxItem.category === 'before_after' && lightboxItem.patientConsent
                  ? ` · ${t.gallery.consentBadge}`
                  : ''}
              </div>
              <h3 className="font-display text-xl font-semibold text-[#0F2430] mb-1.5">
                {lightboxItem.title[language]}
              </h3>
              <p className="text-sm text-[#4A6572]">
                {lightboxItem.caption[language]}
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
