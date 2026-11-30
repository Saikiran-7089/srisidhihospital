import { useLanguage } from '../i18n/LanguageContext';

export function AboutSection() {
  const { t } = useLanguage();
  const a = t.about;

  return (
    <section className="max-w-6xl mx-auto w-full px-4 md:px-6 py-4 flex flex-col gap-5">
      <div className="flex flex-col gap-1">
        <span className="text-xs uppercase tracking-wider text-primary font-bold">
          {a.kicker}
        </span>
        <h2 className="font-display text-2xl sm:text-3xl text-secondary font-bold [text-wrap:balance]">
          {a.heading}
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-6 p-5 md:p-6 rounded-2xl bg-surface-container-low shadow-sm flex flex-col justify-center gap-3.5">
          <p className="text-[15px] text-on-surface leading-relaxed">
            {a.paragraph1Start}
            <strong className="text-primary font-semibold">{a.regionsHighlight}</strong>
            {a.paragraph1End}
          </p>
          <p className="text-sm text-on-surface-variant leading-relaxed">
            {a.paragraph2}
          </p>
        </div>

        {/* 4 Clear Stat Tiles */}
        <div className="lg:col-span-6 grid grid-cols-2 gap-3">
          {a.stats.map((stat) => (
            <div
              key={stat.label}
              className="p-4 rounded-2xl bg-surface-container-lowest shadow-sm flex flex-col justify-center items-center text-center border border-surface-container"
            >
              <span className="font-display text-3xl sm:text-[34px] font-bold text-primary tabular-nums leading-tight">
                {stat.value}
              </span>
              <span className="text-[11px] uppercase tracking-wider text-secondary font-bold mt-1">
                {stat.label}
              </span>
              <span className="text-xs text-on-surface-variant mt-0.5">
                {stat.sublabel}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
