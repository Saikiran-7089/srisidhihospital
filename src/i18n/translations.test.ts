import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsappBookingUrl,
  getLocalizedSpecialtyLabel,
  isValidLanguage,
  resolveInitialLanguage,
} from './languageUtils';
import { TRANSLATIONS } from './translations';
import { createBookedAppointment } from '../utils/appointmentUtils';

test('language validation and initial resolution default safely to en', () => {
  assert.equal(isValidLanguage('en'), true);
  assert.equal(isValidLanguage('te'), true);
  assert.equal(isValidLanguage('hi'), false);
  assert.equal(resolveInitialLanguage('te'), 'te');
  assert.equal(resolveInitialLanguage(null), 'en');
  assert.equal(resolveInitialLanguage('invalid'), 'en');
});

test('en and te translations have full structural parity across all collections', () => {
  const en = TRANSLATIONS.en;
  const te = TRANSLATIONS.te;

  assert.equal(en.about.stats.length, te.about.stats.length);
  assert.equal(en.doctor.qualifications.length, te.doctor.qualifications.length);
  assert.equal(en.services.items.length, te.services.items.length);
  assert.equal(en.whyChoose.items.length, te.whyChoose.items.length);
  assert.equal(en.journey.steps.length, te.journey.steps.length);
  assert.equal(en.facilities.items.length, te.facilities.items.length);
  assert.equal(en.testimonials.items.length, te.testimonials.items.length);
  assert.equal(en.faqs.items.length, te.faqs.items.length);
  assert.equal(en.appointment.specialties.length, te.appointment.specialties.length);
  assert.equal(en.contact.landmarks.length, te.contact.landmarks.length);

  assert.deepEqual(
    en.services.items.map((s) => ({ id: s.id, category: s.category, bookingValue: s.bookingValue })),
    te.services.items.map((s) => ({ id: s.id, category: s.category, bookingValue: s.bookingValue }))
  );

  assert.deepEqual(
    en.facilities.items.map((f) => f.id),
    te.facilities.items.map((f) => f.id)
  );

  assert.deepEqual(
    en.faqs.items.map((f) => f.id),
    te.faqs.items.map((f) => f.id)
  );

  assert.deepEqual(
    en.appointment.specialties.map((s) => s.value),
    te.appointment.specialties.map((s) => s.value)
  );
});

test('Telugu translations contain authentic Telugu script across key headings', () => {
  const teluguRegex = /[\u0C00-\u0C7F]/;
  const te = TRANSLATIONS.te;

  assert.match(te.meta.title, teluguRegex);
  assert.match(te.header.nav.overview, teluguRegex);
  assert.match(te.hero.tagline, teluguRegex);
  assert.match(te.about.heading, teluguRegex);
  assert.match(te.doctor.name, teluguRegex);
  assert.match(te.services.heading, teluguRegex);
  assert.match(te.appointment.heading, teluguRegex);
  assert.match(te.appointment.success.expectedResponseByTier.standard, teluguRegex);
  assert.match(te.contact.heading, teluguRegex);
});

test('WhatsApp booking URL localizes properly with reference number', () => {
  const booking = createBookedAppointment(
    {
      name: 'Ramesh Kumar',
      phone: '9490123456',
      date: '2026-12-01',
      specialty: 'Laparoscopic Surgery',
      note: '',
    },
    new Date(2026, 10, 30, 10, 0, 0),
    () => 0.25
  );

  const enUrl = buildWhatsappBookingUrl('en', booking);
  const teUrl = buildWhatsappBookingUrl('te', booking);

  assert.ok(enUrl.includes(encodeURIComponent(booking.referenceNumber)));
  assert.ok(teUrl.includes(encodeURIComponent(booking.referenceNumber)));
  assert.notEqual(
    getLocalizedSpecialtyLabel('en', 'Laparoscopic Surgery'),
    getLocalizedSpecialtyLabel('te', 'Laparoscopic Surgery')
  );
});
