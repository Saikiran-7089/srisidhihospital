import { useState } from 'react';
import type { ServiceCategory } from '../data/hospitalData';
import { useLanguage } from '../i18n/LanguageContext';

interface ServicesSectionProps {
  onBookSpecialty: (specialtyValue: string) => void;
}

const CATEGORY_IDS: ServiceCategory[] = ['all', 'surgical', 'diagnostics', 'emergency'];

export function ServicesSection({ onBookSpecialty }: ServicesSectionProps) {
  const { t } = useLanguage();
  const s = t.services;
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory>('all');
  const [expandedId, setExpandedId] = useState<string | null>('laparoscopic-surgery');

  const filteredServices =
    selectedCategory === 'all'
      ? s.items
      : s.items.filter((service) => service.category === selectedCategory);

  const toggleService = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="specialities"
      className="scroll-mt-20 max-w-6xl mx-auto w-full px-4 md:px-6 py-4 flex flex-col gap-5"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <span className="text-xs uppercase tracking-wider text-primary font-bold">
            {s.kicker}
          </span>
          <h2 className="font-display text-2xl sm:text-3xl text-secondary font-bold">
            {s.heading}
          </h2>
          <p className="text-sm text-on-surface-variant">{s.helper}</p>
        </div>

        {/* Interactive Category Filter Tabs */}
        <div
          className="flex items-center gap-1 p-1 bg-surface-container rounded-xl overflow-x-auto self-start md:self-auto max-w-full"
          role="tablist"
          aria-label={s.filterAria}
        >
          {CATEGORY_IDS.map((tabId) => {
            const isSelected = selectedCategory === tabId;
            return (
              <button
                key={tabId}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setSelectedCategory(tabId);
                  const firstMatch =
                    tabId === 'all'
                      ? s.items[0]
                      : s.items.find((item) => item.category === tabId);
                  if (firstMatch) {
                    setExpandedId(firstMatch.id);
                  }
                }}
                className={`px-3 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[38px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  isSelected
                    ? 'bg-surface-container-lowest text-primary shadow-sm'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {s.tabs[tabId]}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3" id="services-container">
        {filteredServices.map((service) => {
          const isOpen = expandedId === service.id;
          return (
            <div
              key={service.id}
              className={`rounded-2xl bg-surface-container-lowest shadow-sm overflow-hidden transition-shadow border ${
                isOpen ? 'border-primary/30 shadow-md' : 'border-surface-container'
              }`}
            >
              <button
                type="button"
                onClick={() => toggleService(service.id)}
                aria-expanded={isOpen}
                aria-controls={`service-panel-${service.id}`}
                className="w-full p-4 flex items-center justify-between text-left gap-3 min-h-[68px] hover:bg-surface-container-low/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-primary shrink-0">
                    <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                      {service.icon}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-base font-bold text-on-surface block leading-snug">
                      {service.title}
                    </span>
                    <span className="text-[13px] text-on-surface-variant block truncate">
                      {service.subtitle}
                    </span>
                  </div>
                </div>
                <span
                  className={`material-symbols-outlined text-on-surface-variant transition-transform duration-200 shrink-0 ${
                    isOpen ? 'rotate-180 text-primary' : ''
                  }`}
                  aria-hidden="true"
                >
                  expand_more
                </span>
              </button>

              {isOpen && (
                <div
                  id={`service-panel-${service.id}`}
                  className="px-4 pb-4 pt-0 text-on-surface-variant"
                >
                  <div className="h-px bg-surface-container-highest mb-3" />
                  <p className="text-[13.5px] leading-relaxed">{service.description}</p>
                  <div className="mt-3 pt-1 flex items-center justify-end">
                    <button
                      type="button"
                      onClick={() => onBookSpecialty(service.bookingValue)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline py-1.5 px-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                        calendar_month
                      </span>
                      <span>
                        {s.bookForServicePrefix} {service.title}
                      </span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
