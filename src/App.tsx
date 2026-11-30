import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AdminPortal } from './components/AdminPortal';
import { AppointmentSection } from './components/AppointmentSection';
import { ContactFooterSection } from './components/ContactFooterSection';
import { DoctorSection } from './components/DoctorSection';
import { FacilityGallerySection } from './components/FacilityGallerySection';
import { FaqSection } from './components/FaqSection';
import { FiligreeDivider } from './components/FiligreeDivider';
import { FirebaseErrorBoundary } from './components/FirebaseErrorBoundary';
import { Header, NavSectionId } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MobileBottomNav } from './components/MobileBottomNav';
import { PatientJourneySection } from './components/PatientJourneySection';
import { ServicesSection } from './components/ServicesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { isAdminRouteLocation } from './utils/adminUtils';

const OBSERVED_SECTIONS: NavSectionId[] = [
  'overview',
  'doctors',
  'specialities',
  'facilities',
  'contact',
];

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSectionId>('overview');
  const [preselectedSpecialty, setPreselectedSpecialty] = useState('');
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);
  const [isAdminView, setIsAdminView] = useState(() =>
    typeof window !== 'undefined'
      ? isAdminRouteLocation(window.location.pathname, window.location.hash)
      : false
  );

  useEffect(() => {
    const syncAdminRoute = () => {
      setIsAdminView(isAdminRouteLocation(window.location.pathname, window.location.hash));
    };
    window.addEventListener('hashchange', syncAdminRoute);
    window.addEventListener('popstate', syncAdminRoute);
    return () => {
      window.removeEventListener('hashchange', syncAdminRoute);
      window.removeEventListener('popstate', syncAdminRoute);
    };
  }, []);

  useEffect(() => {
    const handleQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  const openAdminPortal = useCallback(() => {
    window.location.hash = '#admin';
    setIsAdminView(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const exitAdminPortal = useCallback(() => {
    if (window.location.pathname.replace(/\/+$/, '').toLowerCase() === '/admin') {
      window.history.pushState(null, '', '/');
    } else if (window.location.hash) {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
    setIsAdminView(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (
      sectionId === 'overview' ||
      sectionId === 'specialities' ||
      sectionId === 'doctors' ||
      sectionId === 'facilities' ||
      sectionId === 'contact'
    ) {
      setActiveSection(sectionId);
    }
  }, []);

  const handleBookSpecialty = useCallback(
    (specialtyValue: string) => {
      setPreselectedSpecialty(specialtyValue);
      scrollToSection('appointment-booking');
    },
    [scrollToSection]
  );

  useEffect(() => {
    if (isAdminView) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const id = visible[0].target.id as NavSectionId;
          if (OBSERVED_SECTIONS.includes(id)) {
            setActiveSection(id);
          }
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    OBSERVED_SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [isAdminView]);

  if (isAdminView) {
    return (
      <FirebaseErrorBoundary onReset={exitAdminPortal}>
        <AdminPortal onExit={exitAdminPortal} />
      </FirebaseErrorBoundary>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      {mapsQuotaExceeded && (
        <div
          role="status"
          className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm"
        >
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}
      <Header activeSection={activeSection} onNavigate={scrollToSection} />

      <main className="flex-1 flex flex-col pt-14 md:pt-16">
        <HeroSection onBookClick={() => scrollToSection('appointment-booking')} />
        <FiligreeDivider icon="spa" />

        <AboutSection />
        <FiligreeDivider icon="medical_services" />

        <DoctorSection />
        <FiligreeDivider icon="health_and_safety" />

        <ServicesSection onBookSpecialty={handleBookSpecialty} />
        <FiligreeDivider icon="verified" />

        <WhyChooseSection />
        <FiligreeDivider icon="route" />

        <PatientJourneySection />
        <FiligreeDivider icon="photo_library" />

        <FacilityGallerySection />
        <FiligreeDivider icon="reviews" />

        <TestimonialsSection />
        <FiligreeDivider icon="help" />

        <FaqSection />
        <FiligreeDivider icon="edit_calendar" />

        <AppointmentSection preselectedSpecialty={preselectedSpecialty} />
        <FiligreeDivider icon="pin_drop" />

        <ContactFooterSection onNavigate={scrollToSection} onOpenAdmin={openAdminPortal} />
      </main>

      <MobileBottomNav activeSection={activeSection} onNavigate={scrollToSection} />
    </div>
  );
}
