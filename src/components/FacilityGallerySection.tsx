import { useEffect, useState } from 'react';
import { FACILITY_ITEMS } from '../data/hospitalData';
import { useLanguage } from '../i18n/LanguageContext';
import { ResilientImage } from './ResilientImage';

const FACILITY_IMAGE_BY_ID: Record<string, string> = Object.fromEntries(
  FACILITY_ITEMS.map((item) => [item.id, item.image])
);

export function FacilityGallerySection() {
  const { t } = useLanguage();
  const f = t.facilities;
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const selectedFacility = selectedIndex !== null ? f.items[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev !== null ? (prev + 1) % f.items.length : null
        );
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev !== null
            ? (prev - 1 + f.items.length) % f.items.length
            : null
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, f.items.length]);

  return (
    <section
      id="facilities"
      className="scroll-mt-20 max-w-6xl mx-auto w-full px-4 md:px-6 py-4 flex flex-col gap-5"
    >
      <div className="flex flex-col gap-1">
        <span className="text-xs uppercase tracking-wider text-primary font-bold">
          {f.kicker}
        </span>
        <h2 className="font-display text-2xl sm:text-3xl text-secondary font-bold">
          {f.heading}
        </h2>
        <p className="text-sm text-on-surface-variant">{f.helper}</p>
      </div>

      {/* Responsive Bento Gallery matching Stitch order and pairs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {f.items.map((item, idx) => {
          const isHalfMobile = item.id === 'endoscopy' || item.id === 'rooms';
          const imgSrc = FACILITY_IMAGE_BY_ID[item.id] ?? '';
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className={`group relative rounded-2xl overflow-hidden shadow-sm bg-surface-container text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                isHalfMobile ? 'col-span-1 md:col-span-2' : 'col-span-2'
              }`}
              aria-label={`${f.inspectPrefix} ${item.title}`}
            >
              <ResilientImage
                src={imgSrc}
                alt={item.alt}
                className={`w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
                  idx === 0
                    ? 'h-48 sm:h-56'
                    : idx === 1
                    ? 'h-44 sm:h-56'
                    : isHalfMobile
                    ? 'h-36 sm:h-48'
                    : 'h-40 sm:h-48'
                }`}
                fallbackIcon={item.icon}
                fallbackLabel={item.title}
              />
              <div className="absolute inset-x-0 bottom-0 p-2.5 sm:p-3 bg-gradient-to-t from-on-background/85 via-on-background/40 to-transparent flex items-center justify-between gap-2">
                <span className="text-xs sm:text-[13px] font-semibold text-on-primary truncate">
                  {item.title}
                </span>
                <span
                  className="material-symbols-outlined text-[16px] text-primary-fixed opacity-85 group-hover:opacity-100 shrink-0"
                  aria-hidden="true"
                >
                  zoom_in
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Interactive Facility Lightbox Modal */}
      {selectedFacility && selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-on-background/80 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={selectedFacility.title}
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative w-full max-w-2xl rounded-3xl bg-surface-container-lowest overflow-hidden shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-surface-container">
              <ResilientImage
                src={FACILITY_IMAGE_BY_ID[selectedFacility.id] ?? ''}
                alt={selectedFacility.alt}
                className="w-full max-h-[65vh] object-cover"
                fallbackIcon={selectedFacility.icon}
                fallbackLabel={selectedFacility.title}
              />
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                className="absolute top-3 right-3 w-11 h-11 rounded-full bg-on-background/75 text-on-primary flex items-center justify-center hover:bg-on-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                aria-label={f.closePreviewAria}
              >
                <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <div className="p-4 sm:p-5 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <h3 className="font-display text-lg sm:text-xl font-bold text-secondary">
                  {selectedFacility.title}
                </h3>
                <p className="text-sm text-on-surface-variant mt-0.5">
                  {selectedFacility.subtitle}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex(
                      (selectedIndex - 1 + f.items.length) % f.items.length
                    )
                  }
                  className="w-11 h-11 rounded-full bg-surface-container text-secondary flex items-center justify-center hover:bg-surface-container-high transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  aria-label={f.prevAria}
                >
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    chevron_left
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex((selectedIndex + 1) % f.items.length)
                  }
                  className="w-11 h-11 rounded-full bg-surface-container text-secondary flex items-center justify-center hover:bg-surface-container-high transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  aria-label={f.nextAria}
                >
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    chevron_right
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
