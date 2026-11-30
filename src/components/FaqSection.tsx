import { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';

export function FaqSection() {
  const { t } = useLanguage();
  const f = t.faqs;
  const [openId, setOpenId] = useState<string | null>(f.items[0].id);

  const toggleFaq = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq-container"
      className="scroll-mt-20 max-w-6xl mx-auto w-full px-4 md:px-6 py-4 flex flex-col gap-5"
    >
      <div className="flex flex-col gap-1">
        <span className="text-xs uppercase tracking-wider text-primary font-bold">
          {f.kicker}
        </span>
        <h2 className="font-display text-2xl sm:text-3xl text-secondary font-bold">
          {f.heading}
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 items-start">
        {f.items.map((faq) => {
          const isOpen = openId === faq.id;
          return (
            <div
              key={faq.id}
              className={`rounded-2xl bg-surface-container-lowest shadow-sm overflow-hidden border transition-shadow ${
                isOpen ? 'border-primary/25 shadow-md' : 'border-surface-container'
              }`}
            >
              <button
                type="button"
                onClick={() => toggleFaq(faq.id)}
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${faq.id}`}
                className="w-full p-4 flex items-center justify-between text-left gap-3 min-h-[60px] hover:bg-surface-container-low/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
              >
                <span className="text-[15px] font-semibold text-on-surface leading-snug">
                  {faq.question}
                </span>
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
                  id={`faq-panel-${faq.id}`}
                  className="px-4 pb-4 pt-0 text-on-surface-variant"
                >
                  <div className="h-px bg-surface-container-highest mb-3" />
                  <div className="text-[13.5px] leading-relaxed space-y-1.5">
                    <p>{faq.answerLines[0]}</p>
                    {faq.timings && (
                      <div className="space-y-1 py-1 text-on-surface">
                        {faq.timings.map((timing) => (
                          <div key={timing.label} className="flex flex-wrap gap-1.5">
                            <strong className="font-semibold">{timing.label}:</strong>
                            <span className="tabular-nums">{timing.value}</span>
                          </div>
                        ))}
                      </div>
                    )}
                    {faq.answerLines[1] && <p>{faq.answerLines[1]}</p>}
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
