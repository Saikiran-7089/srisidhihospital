import { HOSPITAL_CONTACT, HOSPITAL_IMAGES } from '../data/hospitalData';
import { useLanguage } from '../i18n/LanguageContext';
import { ResilientImage } from './ResilientImage';

export type NavSectionId = 'overview' | 'specialities' | 'doctors' | 'facilities' | 'contact';

interface HeaderProps {
  activeSection: NavSectionId;
  onNavigate: (sectionId: string) => void;
}

const NAV_IDS: NavSectionId[] = [
  'overview',
  'specialities',
  'doctors',
  'facilities',
  'contact',
];

export function Header({ activeSection, onNavigate }: HeaderProps) {
  const { language, setLanguage, t } = useLanguage();

  const renderLanguageSwitcher = (compact: boolean) => (
    <div
      role="group"
      aria-label={t.header.languageSwitcherAria}
      className={`inline-flex items-center rounded-full bg-surface-container p-0.5 shrink-0 ${
        compact ? 'h-9' : 'h-10'
      }`}
    >
      <button
        type="button"
        onClick={() => setLanguage('en')}
        aria-pressed={language === 'en'}
        className={`rounded-full font-bold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
          compact ? 'px-2 h-8 text-[11px]' : 'px-3 h-9 text-xs'
        } ${
          language === 'en'
            ? 'bg-surface-container-lowest text-primary shadow-sm'
            : 'text-on-surface-variant hover:text-on-surface'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLanguage('te')}
        aria-pressed={language === 'te'}
        className={`rounded-full font-bold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
          compact ? 'px-2 h-8 text-[11px]' : 'px-3 h-9 text-xs'
        } ${
          language === 'te'
            ? 'bg-surface-container-lowest text-primary shadow-sm'
            : 'text-on-surface-variant hover:text-on-surface'
        }`}
      >
        తెలుగు
      </button>
    </div>
  );

  return (
    <header className="fixed top-0 inset-x-0 z-50 pt-safe bg-surface/92 backdrop-blur-xl border-b border-outline-variant/25 shadow-[0_1px_8px_rgba(19,28,40,0.04)]">
      {/* Mobile Compact Header (56px height) */}
      <div className="md:hidden h-14 px-3 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => onNavigate('overview')}
          className="flex items-center gap-1.5 min-w-0 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg py-1"
          aria-label={t.header.homeAria}
        >
          <ResilientImage
            src={HOSPITAL_IMAGES.logo}
            alt={t.header.brandFull}
            className="h-8 w-auto object-contain shrink-0"
            fallbackIcon="local_hospital"
            variant="logo"
          />
          <span className="font-display text-sm sm:text-base font-bold text-primary truncate">
            {t.header.brandShort}
          </span>
        </button>

        <div className="flex items-center gap-1.5 shrink-0">
          {renderLanguageSwitcher(true)}
          <a
            href={HOSPITAL_CONTACT.casualtyPhoneHref}
            className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center transition-transform active:scale-95 hover:bg-primary/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary shrink-0"
            title={t.header.callTitle}
            aria-label={t.header.callTitle}
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">call</span>
          </a>
          <button
            type="button"
            onClick={() => onNavigate('appointment-booking')}
            className="h-10 px-3 rounded-full bg-primary text-on-primary flex items-center justify-center gap-1 text-xs font-bold transition-transform active:scale-95 hover:bg-primary/90 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <span className="material-symbols-outlined text-[15px]" aria-hidden="true">calendar_month</span>
            <span>{t.header.bookShort}</span>
          </button>
        </div>
      </div>

      {/* Desktop 3-Zone Top Bar (64px height) */}
      <div className="hidden md:flex max-w-6xl mx-auto h-16 px-6 items-center justify-between gap-6">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('overview')}
          aria-label={t.header.homeAria}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg py-1"
        >
          <ResilientImage
            src={HOSPITAL_IMAGES.logo}
            alt={t.header.brandFull}
            className="h-10 w-auto object-contain shrink-0"
            fallbackIcon="local_hospital"
            variant="logo"
          />
          <span className="font-display text-xl font-bold tracking-tight text-primary whitespace-nowrap shrink-0">
            {t.header.brandShort}
          </span>
        </button>

        {/* Zone 2: 5 Concise Single-Line Navigation Links */}
        <nav className="flex items-center gap-5 lg:gap-6" aria-label={t.header.primaryNavAria}>
          {NAV_IDS.map((id) => {
            const isActive = activeSection === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onNavigate(id)}
                className={`relative py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md ${
                  isActive
                    ? 'text-primary font-semibold'
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                {t.header.nav[id]}
                {isActive && (
                  <span
                    className="absolute inset-x-0 bottom-0 h-0.5 bg-primary rounded-full"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Language Switcher & Primary CTA */}
        <div className="flex items-center gap-3 shrink-0">
          {renderLanguageSwitcher(false)}
          <button
            type="button"
            onClick={() => onNavigate('appointment-booking')}
            className="h-10 px-4 lg:px-5 rounded-full bg-primary text-on-primary text-xs font-bold tracking-wide flex items-center gap-1.5 hover:bg-primary/90 transition-all active:scale-[0.98] shadow-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">calendar_month</span>
            <span>{t.header.bookFull}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
