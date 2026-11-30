import { HOSPITAL_CONTACT } from '../data/hospitalData';
import type { BookedAppointment } from '../utils/appointmentUtils';
import { HospitalTranslations, Language, TRANSLATIONS } from './translations';

export const LANGUAGE_STORAGE_KEY = 'sri_siddhi_language';

export function isValidLanguage(value: unknown): value is Language {
  return value === 'en' || value === 'te';
}

export function resolveInitialLanguage(stored: string | null | undefined): Language {
  return isValidLanguage(stored) ? stored : 'en';
}

export function getTranslations(lang: Language): HospitalTranslations {
  return TRANSLATIONS[lang];
}

export function getLocalizedSpecialtyLabel(lang: Language, specialtyValue: string): string {
  const list = TRANSLATIONS[lang].appointment.specialties;
  const match = list.find((item) => item.value === specialtyValue);
  return match ? match.label : specialtyValue;
}

export function buildWhatsappBookingUrl(
  lang: Language,
  booking: BookedAppointment | null
): string {
  const t = TRANSLATIONS[lang];
  const message = booking
    ? t.appointment.whatsappBookedTemplate({
        referenceNumber: booking.referenceNumber,
        name: booking.name,
        phone: booking.phone,
        date: booking.date,
        specialtyLabel: getLocalizedSpecialtyLabel(lang, booking.specialty),
      })
    : t.appointment.whatsappDefaultMessage;

  return `${HOSPITAL_CONTACT.whatsappBase}?text=${encodeURIComponent(message)}`;
}
