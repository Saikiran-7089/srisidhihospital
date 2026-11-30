import { useLanguage } from '../i18n/LanguageContext';

export function PatientJourneySection() {
  const { t } = useLanguage();
  const j = t.journey;

  return (
    <section className="max-w-6xl mx-auto w-full px-4 md:px-6 py-4 flex flex-col gap-5">
      <div className="flex flex-col gap-1">
        <span className="text-xs uppercase tracking-wider text-primary font-bold">
          {j.kicker}
        </span>
        <h2 className="font-display text-2xl sm:text-3xl text-secondary font-bold">
          {j.heading}
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {j.steps.map((step) => (
          <div
            key={step.step}
            className="flex items-start lg:flex-col gap-3.5 p-4 md:p-5 rounded-2xl bg-surface-container-lowest shadow-sm border border-surface-container"
          >
            <div
              className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 text-base font-bold tabular-nums ${
                step.tone === 'primary'
                  ? 'bg-primary text-on-primary'
                  : 'bg-secondary text-on-secondary'
              }`}
            >
              {step.step}
            </div>
            <div>
              <h3 className="font-sans text-base font-bold text-on-surface leading-snug">
                {step.title}
              </h3>
              <p className="text-[13px] text-on-surface-variant mt-1 leading-relaxed">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
