import { FormEvent, useEffect, useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { buildWhatsappBookingUrl, getLocalizedSpecialtyLabel } from '../i18n/languageUtils';
import { saveAppointmentRequest } from '../services/appointmentsService';
import {
  AppointmentValidationError,
  BookedAppointment,
  PATIENT_NAME_MAX_LENGTH,
  createBookedAppointment,
  getResponseTier,
  getTodayIso,
  validateAppointmentInput,
} from '../utils/appointmentUtils';
import { AppointmentConfirmationModal } from './AppointmentConfirmationModal';

interface AppointmentSectionProps {
  preselectedSpecialty: string;
}

const STORAGE_KEY = 'sri_siddhi_last_booking';

function loadStoredBooking(): BookedAppointment | null {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return null;
    const parsed = JSON.parse(saved) as Partial<BookedAppointment> & { token?: string };
    const referenceNumber = parsed.referenceNumber || parsed.token;
    if (!referenceNumber || !parsed.name || !parsed.phone || !parsed.date || !parsed.specialty) {
      return null;
    }
    return {
      referenceNumber,
      name: parsed.name,
      phone: parsed.phone,
      date: parsed.date,
      specialty: parsed.specialty,
      note: '',
      responseTier: parsed.responseTier ?? getResponseTier(parsed.specialty),
      createdAt: parsed.createdAt ?? '',
    };
  } catch {
    return null;
  }
}

export function AppointmentSection({ preselectedSpecialty }: AppointmentSectionProps) {
  const { language, t } = useLanguage();
  const ap = t.appointment;
  const s = ap.success;

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState(() => getTodayIso());
  const [specialty, setSpecialty] = useState(preselectedSpecialty);
  const [errorCode, setErrorCode] = useState<AppointmentValidationError | null>(null);
  const [submitErrorKind, setSubmitErrorKind] = useState<'saveFailed' | 'quotaExceeded' | null>(
    null
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState<BookedAppointment | null>(() =>
    loadStoredBooking()
  );
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [copiedInline, setCopiedInline] = useState(false);

  useEffect(() => {
    if (preselectedSpecialty) {
      setSpecialty(preselectedSpecialty);
    }
  }, [preselectedSpecialty]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setErrorCode(null);
    setSubmitErrorKind(null);

    const validation = validateAppointmentInput({
      name,
      phone,
      date,
      specialty,
    });

    if (!validation.ok) {
      setErrorCode(validation.error);
      return;
    }

    const booking = createBookedAppointment(validation.data);
    setIsSubmitting(true);

    try {
      await saveAppointmentRequest(booking);

      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(booking));
      } catch {
        // Ignore storage failures in restricted contexts
      }

      setConfirmedBooking(booking);
      setIsModalOpen(true);
      setName('');
      setPhone('');
    } catch (err) {
      const msg = err instanceof Error ? err.message.toLowerCase() : '';
      if (msg.includes('resource-exhausted') || msg.includes('quota')) {
        setSubmitErrorKind('quotaExceeded');
      } else {
        setSubmitErrorKind('saveFailed');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBookAnother = () => {
    setIsModalOpen(false);
    setConfirmedBooking(null);
    setCopiedInline(false);
    setSubmitErrorKind(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage failures
    }
  };

  const handleCopyInline = async () => {
    if (!confirmedBooking) return;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(confirmedBooking.referenceNumber);
      }
      setCopiedInline(true);
      window.setTimeout(() => setCopiedInline(false), 2500);
    } catch {
      setCopiedInline(true);
      window.setTimeout(() => setCopiedInline(false), 2500);
    }
  };

  const whatsappDirectUrl = buildWhatsappBookingUrl(language, confirmedBooking);
  const activeErrorMessage = errorCode
    ? ap.errors[errorCode]
    : submitErrorKind
      ? ap.submitErrors[submitErrorKind]
      : null;

  return (
    <section
      id="appointment-booking"
      className="scroll-mt-20 max-w-6xl mx-auto w-full px-4 md:px-6 py-4 flex flex-col gap-5"
    >
      <div className="flex flex-col gap-1">
        <span className="text-xs uppercase tracking-wider text-primary font-bold">
          {ap.kicker}
        </span>
        <h2 className="font-display text-2xl sm:text-3xl text-secondary font-bold">
          {ap.heading}
        </h2>
        <p className="text-sm text-on-surface-variant">{ap.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Main Form or Persistent Success Card */}
        <div className="lg:col-span-7">
          {confirmedBooking ? (
            <div
              className="p-5 md:p-6 rounded-3xl bg-surface-container-lowest shadow-md border border-primary/25 flex flex-col gap-4"
              aria-live="polite"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3 min-w-0">
                  <div className="w-11 h-11 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                      check_circle
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-xs uppercase tracking-wider font-bold text-primary block">
                      {s.badge}
                    </span>
                    <h3 className="font-display text-xl font-bold text-secondary mt-0.5">
                      {s.referenceLabel}:{' '}
                      <span className="tabular-nums text-primary">
                        {confirmedBooking.referenceNumber}
                      </span>
                    </h3>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyInline}
                  className="h-9 px-3 rounded-xl bg-surface-container-low border border-outline-variant/40 text-xs font-bold text-secondary hover:bg-surface-container transition-colors flex items-center gap-1 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                    {copiedInline ? 'check' : 'content_copy'}
                  </span>
                  <span>{copiedInline ? s.copiedReference : s.copyReference}</span>
                </button>
              </div>

              <p className="text-sm text-on-surface-variant leading-relaxed">
                {s.modalSubtitlePrefix}
                <strong className="text-on-surface">{confirmedBooking.name}</strong>
                {s.modalSubtitleMiddle}
                <span className="tabular-nums font-semibold text-on-surface">
                  +91 {confirmedBooking.phone}
                </span>
                {s.modalSubtitleSuffix}
              </p>

              {/* Expected Response Time Banner */}
              <div className="p-3.5 rounded-2xl bg-surface-container/70 flex items-start gap-3">
                <span
                  className={`material-symbols-outlined text-[20px] shrink-0 mt-0.5 ${
                    confirmedBooking.responseTier === 'emergency'
                      ? 'text-tertiary'
                      : 'text-secondary'
                  }`}
                  aria-hidden="true"
                >
                  schedule
                </span>
                <div className="text-xs">
                  <span className="uppercase tracking-wider font-bold text-on-surface-variant block">
                    {s.expectedResponseLabel}
                  </span>
                  <span className="text-sm font-bold text-on-surface block mt-0.5">
                    {s.expectedResponseByTier[confirmedBooking.responseTier]}
                  </span>
                  <p className="text-on-surface-variant mt-0.5 leading-relaxed">
                    {s.expectedResponseNoteByTier[confirmedBooking.responseTier]}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 p-3.5 rounded-2xl bg-surface-container-low text-xs">
                <div>
                  <span className="text-on-surface-variant block">{s.preferredDateLabel}</span>
                  <span className="font-bold text-on-surface tabular-nums mt-0.5 block">
                    {confirmedBooking.date}
                  </span>
                </div>
                <div>
                  <span className="text-on-surface-variant block">{s.specialtyLabel}</span>
                  <span className="font-bold text-on-surface mt-0.5 block">
                    {getLocalizedSpecialtyLabel(language, confirmedBooking.specialty)}
                  </span>
                </div>
                <div>
                  <span className="text-on-surface-variant block">{s.bookingFeeLabel}</span>
                  <span className="font-bold text-primary mt-0.5 block">
                    {s.bookingFeeValue}
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5">
                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 h-12 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center text-sm font-bold shadow-sm hover:opacity-95 transition-opacity gap-2 px-4 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                >
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    chat
                  </span>
                  <span>{s.sendWhatsappBtn}</span>
                </a>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(true)}
                  className="h-12 px-4 rounded-full bg-surface-container text-secondary font-bold text-sm hover:bg-surface-container-high transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  {s.viewDetailsBtn}
                </button>
                <button
                  type="button"
                  onClick={handleBookAnother}
                  className="h-12 px-5 rounded-full bg-surface-container-low text-on-surface font-bold text-sm hover:bg-surface-container transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  {s.bookAnotherBtn}
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="p-5 md:p-6 rounded-3xl bg-surface-container-lowest shadow-md border border-surface-container flex flex-col gap-3.5"
            >
              {activeErrorMessage && (
                <div
                  role="alert"
                  className="p-3 rounded-xl bg-error-container text-on-error-container text-xs font-semibold flex items-center gap-2"
                >
                  <span className="material-symbols-outlined text-[18px] shrink-0" aria-hidden="true">
                    error
                  </span>
                  <span>{activeErrorMessage}</span>
                </div>
              )}

              {/* Full Name */}
              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-on-surface" htmlFor="patient-name">
                  {ap.labels.name}
                </label>
                <div className="flex items-center px-3 h-12 rounded-xl bg-surface-container-low text-on-surface focus-within:ring-2 focus-within:ring-primary/40">
                  <span className="material-symbols-outlined text-[20px] text-on-surface-variant mr-2" aria-hidden="true">
                    person
                  </span>
                  <input
                    id="patient-name"
                    type="text"
                    required
                    maxLength={PATIENT_NAME_MAX_LENGTH}
                    disabled={isSubmitting}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={ap.placeholders.name}
                    className="w-full bg-transparent text-[15px] outline-none text-on-surface placeholder:text-on-surface-variant/60 disabled:opacity-60"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {/* Phone Number */}
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-on-surface" htmlFor="patient-phone">
                    {ap.labels.phone}
                  </label>
                  <div className="flex items-center px-3 h-12 rounded-xl bg-surface-container-low text-on-surface focus-within:ring-2 focus-within:ring-primary/40">
                    <span className="material-symbols-outlined text-[20px] text-on-surface-variant mr-2" aria-hidden="true">
                      call
                    </span>
                    <input
                      id="patient-phone"
                      type="tel"
                      required
                      disabled={isSubmitting}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={ap.placeholders.phone}
                      className="w-full bg-transparent text-[15px] outline-none text-on-surface placeholder:text-on-surface-variant/60 tabular-nums disabled:opacity-60"
                    />
                  </div>
                </div>

                {/* Preferred Date */}
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-on-surface" htmlFor="patient-date">
                    {ap.labels.date}
                  </label>
                  <div className="flex items-center px-3 h-12 rounded-xl bg-surface-container-low text-on-surface focus-within:ring-2 focus-within:ring-primary/40">
                    <span className="material-symbols-outlined text-[20px] text-on-surface-variant mr-2" aria-hidden="true">
                      today
                    </span>
                    <input
                      id="patient-date"
                      type="date"
                      required
                      disabled={isSubmitting}
                      min={getTodayIso()}
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full bg-transparent text-[15px] outline-none text-on-surface tabular-nums disabled:opacity-60"
                    />
                  </div>
                </div>
              </div>

              {/* Specialty Dropdown */}
              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-on-surface" htmlFor="patient-specialty">
                  {ap.labels.specialty}
                </label>
                <div className="flex items-center px-3 h-12 rounded-xl bg-surface-container-low text-on-surface focus-within:ring-2 focus-within:ring-primary/40">
                  <span className="material-symbols-outlined text-[20px] text-on-surface-variant mr-2" aria-hidden="true">
                    stethoscope
                  </span>
                  <select
                    id="patient-specialty"
                    required
                    disabled={isSubmitting}
                    value={specialty}
                    onChange={(e) => setSpecialty(e.target.value)}
                    className="w-full bg-transparent text-[15px] outline-none text-on-surface disabled:opacity-60"
                  >
                    <option value="">{ap.placeholders.selectSpecialty}</option>
                    {ap.specialties.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Minimal-Data Privacy Assurance */}
              <div className="px-3.5 py-2.5 rounded-xl bg-surface-container-low/80 border border-outline-variant/30 flex items-start gap-2.5 text-xs text-on-surface-variant leading-relaxed">
                <span
                  className="material-symbols-outlined text-[18px] text-secondary shrink-0 mt-0.5"
                  aria-hidden="true"
                >
                  shield_lock
                </span>
                <span>{ap.privacyNotice}</span>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-1 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center text-sm font-bold shadow-md hover:bg-primary/90 transition-all active:scale-[0.98] gap-2 disabled:opacity-70 disabled:cursor-wait focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                <span
                  className={`material-symbols-outlined text-[20px] ${
                    isSubmitting ? 'animate-spin' : ''
                  }`}
                  aria-hidden="true"
                >
                  {isSubmitting ? 'progress_activity' : 'check_circle'}
                </span>
                <span>{isSubmitting ? ap.submittingBtn : ap.submitBtn}</span>
              </button>

              {/* Direct WhatsApp Action Button */}
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-12 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center text-sm font-bold shadow-sm hover:opacity-95 transition-opacity gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  chat
                </span>
                <span>{ap.whatsappDirectBtn}</span>
              </a>
            </form>
          )}
        </div>

        {/* Complementary Consultation Timings & Insurance Assurance Panel */}
        <aside className="lg:col-span-5 flex flex-col gap-3.5">
          <div className="p-5 rounded-2xl bg-surface-container-low border border-surface-container flex flex-col gap-3">
            <div className="flex items-center gap-2 text-primary font-bold text-sm">
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                schedule
              </span>
              <span>{ap.aside.timingsTitle}</span>
            </div>
            <div className="divide-y divide-surface-container-highest text-sm">
              <div className="py-2 flex items-center justify-between gap-2">
                <span className="text-on-surface-variant">{ap.aside.morningLabel}</span>
                <span className="font-semibold text-on-surface tabular-nums whitespace-nowrap">
                  {ap.aside.morningTime}
                </span>
              </div>
              <div className="py-2 flex items-center justify-between gap-2">
                <span className="text-on-surface-variant">{ap.aside.eveningLabel}</span>
                <span className="font-semibold text-on-surface tabular-nums whitespace-nowrap">
                  {ap.aside.eveningTime}
                </span>
              </div>
              <div className="pt-2 flex items-center justify-between gap-2">
                <span className="text-on-surface-variant">{ap.aside.casualtyLabel}</span>
                <span className="font-bold text-primary whitespace-nowrap">
                  {ap.aside.casualtyValue}
                </span>
              </div>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-surface-container-lowest border border-surface-container shadow-sm flex flex-col gap-2.5">
            <div className="flex items-center gap-2 text-secondary font-bold text-sm">
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                verified_user
              </span>
              <span>{ap.aside.insuranceTitle}</span>
            </div>
            <p className="text-[13px] text-on-surface-variant leading-relaxed">
              {ap.aside.insuranceBody}
            </p>
          </div>
        </aside>
      </div>

      {/* Confirmation Modal */}
      <AppointmentConfirmationModal
        booking={confirmedBooking}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onBookAnother={handleBookAnother}
      />
    </section>
  );
}
