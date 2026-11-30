import { useEffect, useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { buildWhatsappBookingUrl, getLocalizedSpecialtyLabel } from '../i18n/languageUtils';
import type { BookedAppointment } from '../utils/appointmentUtils';

interface AppointmentConfirmationModalProps {
  booking: BookedAppointment | null;
  isOpen: boolean;
  onClose: () => void;
  onBookAnother: () => void;
}

export function AppointmentConfirmationModal({
  booking,
  isOpen,
  onClose,
  onBookAnother,
}: AppointmentConfirmationModalProps) {
  const { language, t } = useLanguage();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setCopied(false);
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !booking) return null;

  const s = t.appointment.success;
  const specialtyLabel = getLocalizedSpecialtyLabel(language, booking.specialty);
  const expectedResponse = s.expectedResponseByTier[booking.responseTier];
  const expectedResponseNote = s.expectedResponseNoteByTier[booking.responseTier];
  const whatsappUrl = buildWhatsappBookingUrl(language, booking);

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(booking.referenceNumber);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-on-background/70 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="appointment-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg rounded-3xl bg-surface-container-lowest shadow-2xl border border-surface-container overflow-hidden max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Confirmation Banner */}
        <div className="bg-surface-container-low px-5 sm:px-6 pt-5 pb-4 border-b border-surface-container flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 min-w-0">
            <div className="w-11 h-11 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0 shadow-sm">
              <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                check_circle
              </span>
            </div>
            <div className="min-w-0">
              <span className="text-[11px] uppercase tracking-wider font-bold text-primary block">
                {s.badge}
              </span>
              <h3
                id="appointment-modal-title"
                className="font-display text-xl sm:text-2xl font-bold text-secondary leading-snug mt-0.5"
              >
                {s.modalTitle}
              </h3>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={s.closeModalAria}
            className="w-10 h-10 rounded-full bg-surface-container text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high flex items-center justify-center shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 flex flex-col gap-4">
          <p className="text-sm text-on-surface-variant leading-relaxed">
            {s.modalSubtitlePrefix}
            <strong className="text-on-surface font-semibold">{booking.name}</strong>
            {s.modalSubtitleMiddle}
            <span className="tabular-nums font-semibold text-on-surface">
              +91 {booking.phone}
            </span>
            {s.modalSubtitleSuffix}
          </p>

          {/* Reference Number Highlight Box */}
          <div className="p-4 rounded-2xl bg-surface-container-low border border-primary/20 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <span className="text-[11px] uppercase tracking-wider font-bold text-on-surface-variant block">
                {s.referenceLabel}
              </span>
              <span className="font-display text-xl sm:text-2xl font-bold text-primary tabular-nums tracking-tight block mt-0.5">
                {booking.referenceNumber}
              </span>
            </div>
            <button
              type="button"
              onClick={handleCopy}
              className="h-10 px-3.5 rounded-xl bg-surface-container-lowest border border-outline-variant/40 text-xs font-bold text-secondary hover:bg-surface-container transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                {copied ? 'check' : 'content_copy'}
              </span>
              <span>{copied ? s.copiedReference : s.copyReference}</span>
            </button>
          </div>

          {/* Expected Response Time Callout */}
          <div className="p-4 rounded-2xl bg-surface-container/70 flex items-start gap-3">
            <span
              className={`material-symbols-outlined text-[22px] shrink-0 mt-0.5 ${
                booking.responseTier === 'emergency' ? 'text-tertiary' : 'text-secondary'
              }`}
              aria-hidden="true"
            >
              schedule
            </span>
            <div>
              <span className="text-[11px] uppercase tracking-wider font-bold text-on-surface-variant block">
                {s.expectedResponseLabel}
              </span>
              <span className="text-sm font-bold text-on-surface block mt-0.5">
                {expectedResponse}
              </span>
              <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">
                {expectedResponseNote}
              </p>
            </div>
          </div>

          {/* Booking Details Summary Grid */}
          <div className="grid grid-cols-2 gap-3 p-3.5 rounded-2xl bg-surface-container-low text-xs">
            <div>
              <span className="text-on-surface-variant block">{s.preferredDateLabel}</span>
              <span className="font-bold text-on-surface tabular-nums mt-0.5 block">
                {booking.date}
              </span>
            </div>
            <div>
              <span className="text-on-surface-variant block">{s.submittedAtLabel}</span>
              <span className="font-bold text-on-surface tabular-nums mt-0.5 block">
                {booking.createdAt}
              </span>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <span className="text-on-surface-variant block">{s.specialtyLabel}</span>
              <span className="font-bold text-on-surface mt-0.5 block">
                {specialtyLabel}
              </span>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <span className="text-on-surface-variant block">{s.bookingFeeLabel}</span>
              <span className="font-bold text-primary mt-0.5 block">
                {s.bookingFeeValue}
              </span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 h-11 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center text-xs sm:text-sm font-bold shadow-sm hover:opacity-95 transition-opacity gap-1.5 px-4 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                chat
              </span>
              <span>{s.sendWhatsappBtn}</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              className="h-11 px-5 rounded-full bg-primary text-on-primary text-xs sm:text-sm font-bold hover:bg-primary/90 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              {s.doneBtn}
            </button>
          </div>

          <button
            type="button"
            onClick={onBookAnother}
            className="text-xs font-semibold text-on-surface-variant hover:text-primary transition-colors self-center py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
          >
            {s.bookAnotherBtn}
          </button>
        </div>
      </div>
    </div>
  );
}
