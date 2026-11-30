import { useLanguage } from '../i18n/LanguageContext';
import { NavSectionId } from './Header';

interface MobileBottomNavProps {
  activeSection: NavSectionId;
  onNavigate: (sectionId: string) => void;
}

const BOTTOM_TABS: { id: Exclude<NavSectionId, 'facilities'>; icon: string }[] = [
  { id: 'overview', icon: 'local_hospital' },
  { id: 'specialities', icon: 'medical_services' },
  { id: 'doctors', icon: 'stethoscope' },
  { id: 'contact', icon: 'near_me' },
];

export function MobileBottomNav({ activeSection, onNavigate }: MobileBottomNavProps) {
  const { t } = useLanguage();
  const normalizedActive = activeSection === 'facilities' ? 'overview' : activeSection;

  return (
    <nav
      className="md:hidden fixed bottom-0 inset-x-0 z-50 pb-safe bg-surface/95 backdrop-blur-xl border-t border-outline-variant/25 shadow-[0_-4px_20px_rgba(11,42,143,0.06)]"
      aria-label={t.header.mobileNavAria}
    >
      <div className="grid grid-cols-4 items-center h-14 px-2">
        {BOTTOM_TABS.map((tab) => {
          const isActive = normalizedActive === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onNavigate(tab.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex flex-col items-center justify-center min-h-[44px] rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                isActive ? 'text-primary font-bold' : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              <span
                className={`material-symbols-outlined text-[22px] ${
                  isActive ? 'material-symbols-filled' : ''
                }`}
                aria-hidden="true"
              >
                {tab.icon}
              </span>
              <span className="text-[11px] leading-tight mt-0.5 whitespace-nowrap">
                {t.header.nav[tab.id]}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
