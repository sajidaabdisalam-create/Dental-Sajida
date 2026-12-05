import {useEffect, useState} from 'react';
import {AboutSection} from './components/AboutSection';
import {AdminPanel} from './components/AdminPanel';
import {BookingSection} from './components/BookingSection';
import {ChatWidget} from './components/ChatWidget';
import {ContactSection} from './components/ContactSection';
import {DoctorsSection} from './components/DoctorsSection';
import {Footer} from './components/Footer';
import {GallerySection} from './components/GallerySection';
import {HeroSection} from './components/HeroSection';
import {Navbar} from './components/Navbar';
import {PricingSection} from './components/PricingSection';
import {ReviewsSection} from './components/ReviewsSection';
import {ServicesSection} from './components/ServicesSection';
import {TRANSLATIONS} from './data/translations';
import {useClinicData} from './hooks/useClinicData';
import type {DentalService, Language} from './types/clinic';

export default function App() {
  const [language, setLanguage] = useState<Language>('kg');
  const [viewMode, setViewMode] = useState<'public' | 'admin'>(() =>
    window.location.hash === '#admin' ? 'admin' : 'public',
  );
  const [selectedServiceId, setSelectedServiceId] = useState<string>('');
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  const clinicData = useClinicData();
  const t = TRANSLATIONS[language];

  // Sync HTML lang attribute and document title with selected language
  useEffect(() => {
    document.documentElement.lang = language === 'kg' ? 'ky' : language;
    document.title = `${clinicData.clinicInfo.name} — ${clinicData.clinicInfo.tagline[language]}`;
  }, [language, clinicData.clinicInfo]);

  // Listen to Google Maps quota events (Case A requirement)
  useEffect(() => {
    const onQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => {
      window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
    };
  }, []);

  // Sync hash routing for #admin
  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash === '#admin') {
        setViewMode('admin');
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const scrollToBooking = () => {
    const el = document.getElementById('booking');
    if (el) {
      el.scrollIntoView({behavior: 'smooth'});
    }
  };

  const handleSelectServiceForBooking = (service: DentalService) => {
    setSelectedServiceId(service.id);
    scrollToBooking();
  };

  const openAdmin = () => {
    window.location.hash = 'admin';
    setViewMode('admin');
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const backToSite = () => {
    window.history.replaceState(null, '', window.location.pathname);
    setViewMode('public');
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  return (
    <>
      {mapsQuotaExceeded ? (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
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
      ) : null}

      {viewMode === 'admin' ? (
        <AdminPanel
          clinicInfo={clinicData.clinicInfo}
          services={clinicData.services}
          doctors={clinicData.doctors}
          reviews={clinicData.allReviews}
          gallery={clinicData.gallery}
          appointments={clinicData.appointments}
          user={clinicData.user}
          authReady={clinicData.authReady}
          isAdmin={clinicData.isAdmin}
          hasSeededData={clinicData.hasSeededData}
          language={language}
          onLanguageChange={setLanguage}
          t={t}
          onBackToSite={backToSite}
        />
      ) : (
        <div className="min-h-screen bg-white text-[#0F2430]">
          <Navbar
            clinicName={clinicData.clinicInfo.name}
            language={language}
            onLanguageChange={setLanguage}
            t={t}
            onBookClick={scrollToBooking}
          />

          <main>
            <HeroSection
              clinicInfo={clinicData.clinicInfo}
              language={language}
              t={t}
              onBookClick={scrollToBooking}
            />

            <AboutSection
              clinicInfo={clinicData.clinicInfo}
              language={language}
              t={t}
            />

            <ServicesSection
              services={clinicData.services}
              language={language}
              t={t}
              onSelectServiceForBooking={handleSelectServiceForBooking}
            />

            <DoctorsSection
              doctors={clinicData.doctors}
              language={language}
              t={t}
              onBookConsultation={scrollToBooking}
            />

            <PricingSection
              services={clinicData.services}
              language={language}
              t={t}
              onSelectServiceForBooking={handleSelectServiceForBooking}
            />

            <BookingSection
              clinicInfo={clinicData.clinicInfo}
              services={clinicData.services}
              selectedServiceId={selectedServiceId}
              language={language}
              t={t}
            />

            <ReviewsSection
              reviews={clinicData.reviews}
              language={language}
              t={t}
            />

            <GallerySection
              gallery={clinicData.gallery}
              language={language}
              t={t}
            />

            <ContactSection
              clinicInfo={clinicData.clinicInfo}
              language={language}
              t={t}
            />
          </main>

          <Footer
            clinicInfo={clinicData.clinicInfo}
            language={language}
            onLanguageChange={setLanguage}
            t={t}
            onOpenAdmin={openAdmin}
          />

          <ChatWidget
            clinicInfo={clinicData.clinicInfo}
            services={clinicData.services}
            doctors={clinicData.doctors}
            language={language}
            onBookClick={scrollToBooking}
          />
        </div>
      )}
    </>
  );
}
