import { HOSPITAL_CONTACT, HOSPITAL_IMAGES } from '../data/hospitalData';
import { useLanguage } from '../i18n/LanguageContext';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onBookClick: () => void;
}

const HIGHLIGHT_ICONS = ['healing', 'flare', 'verified'] as const;

export function HeroSection({ onBookClick }: HeroSectionProps) {
  const { t } = useLanguage();
  const h = t.hero;

  return (
    <section
      id="overview"
      className="scroll-mt-20 max-w-6xl mx-auto w-full px-4 md:px-6 pt-5 md:pt-8 pb-6 md:pb-10"
    >
      {/* Mobile Hospital Crest Banner matching Stitch visual identity */}
      <div className="md:hidden flex justify-center mb-2 empty:hidden">
        <ResilientImage
          src={HOSPITAL_IMAGES.logo}
          alt={t.header.brandFull}
          className="h-24 w-auto object-contain mb-2"
          fallbackIcon="local_hospital"
          hideOnError
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch">
        {/* Left Column: Headline, Copy, Highlights, Primary CTAs */}
        <div className="lg:col-span-7 flex flex-col justify-center gap-4">
          {/* Clean Unboxed Service Availability Notice */}
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-secondary tracking-wider uppercase">
            <span className="material-symbols-outlined text-[16px] text-primary" aria-hidden="true">
              emergency
            </span>
            <span>{h.servingDaily}</span>
            <span aria-hidden="true" className="text-outline-variant">·</span>
            <span>{h.casualtyCare}</span>
          </div>

          <div className="flex flex-col gap-2">
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[48px] lg:leading-[1.18] text-primary tracking-tight font-bold [text-wrap:balance]">
              {h.titlePrimary}{' '}
              <span className="text-secondary font-semibold">{h.titleSecondary}</span>
            </h1>
            <p className="text-base sm:text-lg text-primary font-semibold">
              {h.tagline}
            </p>
            <p className="text-[15px] sm:text-base text-on-surface-variant leading-relaxed max-w-2xl">
              {h.description}
            </p>
          </div>

          {/* Unboxed Clinical Trust Markers with Typographic Separators */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 py-1 text-xs sm:text-[13px] font-semibold text-secondary">
            {h.highlights.map((label, idx) => (
              <span key={label} className="inline-flex items-center gap-2.5">
                {idx > 0 && (
                  <span aria-hidden="true" className="text-outline-variant">·</span>
                )}
                <span className="inline-flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[16px] text-primary" aria-hidden="true">
                    {HIGHLIGHT_ICONS[idx]}
                  </span>
                  {label}
                </span>
              </span>
            ))}
          </div>

          {/* Primary Action CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <button
              type="button"
              onClick={onBookClick}
              className="w-full sm:w-auto h-12 px-6 rounded-full bg-primary text-on-primary flex items-center justify-center text-sm font-bold shadow-md hover:bg-primary/90 transition-all active:scale-[0.98] gap-2 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                calendar_month
              </span>
              <span>{h.bookAppointment}</span>
            </button>
            <a
              href={HOSPITAL_CONTACT.casualtyPhoneHref}
              className="w-full sm:w-auto h-12 px-5 rounded-full bg-surface-container-highest text-secondary flex items-center justify-center text-sm font-bold shadow-sm hover:bg-surface-container-high transition-all active:scale-[0.98] gap-1.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                phone_in_talk
              </span>
              <span>{h.callNow}</span>
            </a>
          </div>
        </div>

        {/* Right Column: Authentic Hospital Building Media Card */}
        <div className="lg:col-span-5 flex">
          <div className="relative w-full min-h-[224px] lg:min-h-[340px] rounded-2xl overflow-hidden shadow-sm bg-surface-container">
            <ResilientImage
              src={HOSPITAL_IMAGES.building}
              alt={h.buildingAlt}
              className="w-full h-56 sm:h-72 lg:h-full object-cover"
              fallbackIcon="apartment"
              fallbackLabel={t.header.brandFull}
            />
            <div className="absolute inset-x-0 bottom-0 p-3.5 bg-gradient-to-t from-on-background/85 via-on-background/45 to-transparent flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-on-primary min-w-0">
                <span className="material-symbols-outlined text-[18px] text-primary-fixed shrink-0" aria-hidden="true">
                  apartment
                </span>
                <span className="text-xs font-medium tracking-wide truncate">
                  {h.campusBadge}
                </span>
              </div>
              <span className="text-xs font-bold text-primary-fixed whitespace-nowrap shrink-0">
                {h.open247}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
