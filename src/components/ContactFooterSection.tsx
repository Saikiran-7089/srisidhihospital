import { HOSPITAL_CONTACT, HOSPITAL_IMAGES } from '../data/hospitalData';
import { useLanguage } from '../i18n/LanguageContext';
import { HospitalLocationMap } from './HospitalLocationMap';
import { ResilientImage } from './ResilientImage';

interface ContactFooterSectionProps {
  onNavigate: (sectionId: string) => void;
  onOpenAdmin?: () => void;
}

export function ContactFooterSection({ onNavigate, onOpenAdmin }: ContactFooterSectionProps) {
  const { t } = useLanguage();
  const c = t.contact;
  const currentYear = new Date().getFullYear();

  return (
    <>
      {/* 11. CONTACT & LOCATION */}
      <section
        id="contact"
        className="scroll-mt-20 max-w-6xl mx-auto w-full px-4 md:px-6 py-4 flex flex-col gap-5"
      >
        <div className="flex flex-col gap-1">
          <span className="text-xs uppercase tracking-wider text-primary font-bold">
            {c.kicker}
          </span>
          <h2 className="font-display text-2xl sm:text-3xl text-secondary font-bold">
            {c.heading}
          </h2>
        </div>

        <div className="p-5 md:p-6 rounded-2xl bg-surface-container-lowest shadow-sm border border-surface-container grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left Column: Address, Landmarks, Phone Numbers */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-4">
            <div className="flex flex-col gap-3">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-primary shrink-0 mt-0.5">
                  <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                    location_on
                  </span>
                </div>
                <div className="flex flex-col">
                  <h3 className="font-sans text-base font-bold text-on-surface">
                    {c.hospitalName}
                  </h3>
                  <p className="text-[13.5px] text-on-surface-variant mt-1 leading-relaxed">
                    {c.address}
                  </p>
                </div>
              </div>

              {/* Clean Unboxed Landmarks with Typographic Separators */}
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-secondary font-medium pl-[52px]">
                {c.landmarks.map((landmark, idx) => (
                  <span key={landmark} className="inline-flex items-center gap-2.5">
                    {idx > 0 && (
                      <span aria-hidden="true" className="text-outline-variant">
                        ·
                      </span>
                    )}
                    <span>{landmark}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Phone Numbers Box */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5 pt-1">
              <a
                href={HOSPITAL_CONTACT.casualtyPhoneHref}
                className="p-3.5 rounded-xl bg-surface-container-low hover:bg-surface-container transition-colors flex items-center justify-between gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-primary text-[22px]" aria-hidden="true">
                    e911_emergency
                  </span>
                  <div>
                    <span className="text-[11px] text-on-surface-variant block uppercase font-semibold tracking-wider">
                      {c.casualtyLabel}
                    </span>
                    <span className="text-base font-bold text-on-surface tabular-nums">
                      {HOSPITAL_CONTACT.casualtyPhoneDisplay}
                    </span>
                  </div>
                </div>
                <span className="material-symbols-outlined text-secondary text-[20px]" aria-hidden="true">
                  call
                </span>
              </a>

              <a
                href={HOSPITAL_CONTACT.opdPhoneHref}
                className="p-3.5 rounded-xl bg-surface-container-low hover:bg-surface-container transition-colors flex items-center justify-between gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-secondary text-[22px]" aria-hidden="true">
                    desk
                  </span>
                  <div>
                    <span className="text-[11px] text-on-surface-variant block uppercase font-semibold tracking-wider">
                      {c.opdLabel}
                    </span>
                    <span className="text-base font-bold text-on-surface tabular-nums">
                      {HOSPITAL_CONTACT.opdPhoneDisplay}
                    </span>
                  </div>
                </div>
                <span className="material-symbols-outlined text-secondary text-[20px]" aria-hidden="true">
                  call
                </span>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Google Map */}
          <div className="lg:col-span-6 flex">
            <HospitalLocationMap />
          </div>
        </div>
      </section>

      {/* 12. COMPREHENSIVE FOOTER */}
      <footer className="max-w-6xl mx-auto w-full mt-4 mb-20 md:mb-6 px-4 md:px-6">
        <div className="p-5 md:p-8 flex flex-col gap-5 bg-surface-container-lowest shadow-sm rounded-3xl border border-surface-container">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-6 flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <ResilientImage
                  src={HOSPITAL_IMAGES.logo}
                  alt={t.header.brandFull}
                  className="h-14 w-auto object-contain"
                  fallbackIcon="local_hospital"
                  variant="logo"
                />
                <span className="font-display text-lg font-bold text-primary">
                  {c.hospitalName}
                </span>
              </div>
              <p className="text-[13px] text-on-surface-variant leading-relaxed max-w-md">
                {c.footerDescription}
              </p>
            </div>

            {/* Quick Navigation Links */}
            <div className="md:col-span-6 grid grid-cols-2 gap-2.5 text-on-surface-variant text-xs font-medium self-center">
              <button
                type="button"
                onClick={() => onNavigate('appointment-booking')}
                className="flex items-center gap-1.5 hover:text-primary text-left py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
              >
                <span className="material-symbols-outlined text-[16px] text-primary" aria-hidden="true">
                  chevron_right
                </span>
                <span>{c.footerLinks.bookAppointment}</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('specialities')}
                className="flex items-center gap-1.5 hover:text-primary text-left py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
              >
                <span className="material-symbols-outlined text-[16px] text-primary" aria-hidden="true">
                  chevron_right
                </span>
                <span>{c.footerLinks.laserSurgery}</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('specialities')}
                className="flex items-center gap-1.5 hover:text-primary text-left py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
              >
                <span className="material-symbols-outlined text-[16px] text-primary" aria-hidden="true">
                  chevron_right
                </span>
                <span>{c.footerLinks.laparoscopicCare}</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('specialities')}
                className="flex items-center gap-1.5 hover:text-primary text-left py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
              >
                <span className="material-symbols-outlined text-[16px] text-primary" aria-hidden="true">
                  chevron_right
                </span>
                <span>{c.footerLinks.diabeticFoot}</span>
              </button>
              <a
                href={HOSPITAL_CONTACT.casualtyPhoneHref}
                className="flex items-center gap-1.5 hover:text-primary py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
              >
                <span className="material-symbols-outlined text-[16px] text-primary" aria-hidden="true">
                  chevron_right
                </span>
                <span>{c.footerLinks.emergency247}</span>
              </a>
              <button
                type="button"
                onClick={() => onNavigate('faq-container')}
                className="flex items-center gap-1.5 hover:text-primary text-left py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
              >
                <span className="material-symbols-outlined text-[16px] text-primary" aria-hidden="true">
                  chevron_right
                </span>
                <span>{c.footerLinks.patientFaqs}</span>
              </button>
            </div>
          </div>

          <div className="h-px bg-surface-container-highest" />

          {/* Copyright, Regional Service Coverage & Staff Portal Link */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left text-xs text-on-surface-variant">
            <span>
              &copy; {currentYear} {c.hospitalName}. {c.copyrightSuffix}
            </span>
            <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-3 gap-y-1">
              <span className="text-[11px] opacity-80">{c.servingDistricts}</span>
              {onOpenAdmin && (
                <button
                  type="button"
                  onClick={onOpenAdmin}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-secondary hover:text-primary transition-colors py-0.5 px-1.5 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                    admin_panel_settings
                  </span>
                  <span>{c.footerLinks.staffPortal}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
