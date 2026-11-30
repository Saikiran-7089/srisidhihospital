import { useLanguage } from '../i18n/LanguageContext';

export function WhyChooseSection() {
  const { t } = useLanguage();
  const w = t.whyChoose;

  return (
    <section className="max-w-6xl mx-auto w-full px-4 md:px-6 py-4 flex flex-col gap-5">
      <div className="flex flex-col gap-1">
        <span className="text-xs uppercase tracking-wider text-primary font-bold">
          {w.kicker}
        </span>
        <h2 className="font-display text-2xl sm:text-3xl text-secondary font-bold">
          {w.heading}
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-3.5">
        {w.items.map((item, idx) => {
          const spanClass = idx < 3 ? 'lg:col-span-2' : 'lg:col-span-3';
          return (
            <div
              key={item.title}
              className={`${spanClass} p-4 md:p-5 rounded-2xl bg-surface-container-low shadow-sm flex items-start gap-3.5 border border-surface-container`}
            >
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 shadow-sm ${
                  item.tone === 'primary'
                    ? 'bg-primary text-on-primary'
                    : 'bg-secondary text-on-secondary'
                }`}
              >
                <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                  {item.icon}
                </span>
              </div>
              <div className="flex flex-col">
                <h3 className="font-sans text-base font-bold text-on-surface leading-snug">
                  {item.title}
                </h3>
                <p className="text-[13px] text-on-surface-variant mt-1 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
