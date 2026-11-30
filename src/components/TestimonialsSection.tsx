import { useLanguage } from '../i18n/LanguageContext';

export function TestimonialsSection() {
  const { t } = useLanguage();
  const ts = t.testimonials;

  return (
    <section className="max-w-6xl mx-auto w-full px-4 md:px-6 py-4 flex flex-col gap-5">
      <div className="flex flex-col gap-1">
        <span className="text-xs uppercase tracking-wider text-primary font-bold">
          {ts.kicker}
        </span>
        <h2 className="font-display text-2xl sm:text-3xl text-secondary font-bold">
          {ts.heading}
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
        {ts.items.map((review) => (
          <article
            key={review.initials}
            className="p-4 md:p-5 rounded-2xl bg-surface-container-lowest shadow-sm flex flex-col gap-3 border border-surface-container"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-primary text-sm font-bold shrink-0">
                  {review.initials}
                </div>
                <div className="min-w-0">
                  <h3 className="font-sans text-base font-bold text-on-surface leading-tight truncate">
                    {review.name}
                  </h3>
                  <span className="text-xs text-on-surface-variant block">
                    {review.location}
                  </span>
                </div>
              </div>
              <div className="flex text-primary shrink-0" aria-label={ts.starsAria}>
                {Array.from({ length: 5 }).map((_, starIdx) => (
                  <span
                    key={starIdx}
                    className="material-symbols-outlined material-symbols-filled text-[16px]"
                    aria-hidden="true"
                  >
                    star
                  </span>
                ))}
              </div>
            </div>

            {/* Clean unboxed procedure metadata line */}
            <div className="text-xs font-semibold text-secondary">
              {review.procedure}
            </div>

            <p className="text-[13.5px] text-on-surface-variant leading-relaxed">
              {review.quote}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
