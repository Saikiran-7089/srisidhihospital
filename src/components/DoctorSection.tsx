import { HOSPITAL_IMAGES } from '../data/hospitalData';
import { useLanguage } from '../i18n/LanguageContext';
import { ResilientImage } from './ResilientImage';

export function DoctorSection() {
  const { t } = useLanguage();
  const d = t.doctor;

  return (
    <section
      id="doctors"
      className="scroll-mt-20 max-w-6xl mx-auto w-full px-4 md:px-6 py-4 flex flex-col gap-5"
    >
      <div className="flex flex-col gap-1">
        <span className="text-xs uppercase tracking-wider text-primary font-bold">
          {d.kicker}
        </span>
        <h2 className="font-display text-2xl sm:text-3xl text-secondary font-bold">
          {d.name}
        </h2>
        <p className="text-base text-on-surface-variant font-medium">
          {d.role}
        </p>
      </div>

      {/* Doctor Image & Credentials Card */}
      <div className="rounded-3xl bg-surface-container-lowest shadow-md overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch border border-surface-container">
        <div className="lg:col-span-5 relative w-full min-h-[320px]">
          <ResilientImage
            src={HOSPITAL_IMAGES.doctor}
            alt={d.portraitAlt}
            className="w-full h-80 lg:h-full object-cover object-top"
            fallbackIcon="person"
            fallbackLabel={d.name}
          />
          <div className="absolute bottom-3 left-3 right-3 px-3.5 py-2.5 rounded-xl bg-surface-container-lowest/95 backdrop-blur-md shadow-sm flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 min-w-0">
              <span className="material-symbols-outlined text-[18px] text-primary shrink-0" aria-hidden="true">
                verified
              </span>
              <span className="text-xs text-primary font-bold truncate">
                {d.aiimsBadge}
              </span>
            </div>
            <span className="text-xs text-secondary font-semibold tabular-nums whitespace-nowrap shrink-0">
              {d.expBadge}
            </span>
          </div>
        </div>

        <div className="lg:col-span-7 p-5 md:p-6 flex flex-col justify-center gap-4">
          {/* Doctor Quote */}
          <div className="p-3.5 rounded-xl bg-surface-container-low flex items-start gap-2.5">
            <span className="material-symbols-outlined text-primary text-[24px] shrink-0 mt-0.5" aria-hidden="true">
              format_quote
            </span>
            <p className="text-sm text-on-surface italic leading-relaxed">
              &ldquo;{d.quote}&rdquo;
            </p>
          </div>

          {/* Qualifications Grid */}
          <div className="flex flex-col gap-2.5">
            <span className="text-[11px] uppercase tracking-wider text-on-surface-variant font-bold">
              {d.qualificationsTitle}
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {d.qualifications.map((qual) => (
                <div
                  key={qual.title}
                  className="flex items-center gap-2.5 p-2.5 rounded-xl bg-surface-container"
                >
                  <span className="material-symbols-outlined text-secondary text-[20px] shrink-0" aria-hidden="true">
                    {qual.icon}
                  </span>
                  <span className="text-[13px] font-semibold text-on-surface leading-snug">
                    {qual.title}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
