import React, { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServicesRibbon from './components/ServicesRibbon';
import AboutLegacy from './components/AboutLegacy';
import StatsBanner from './components/StatsBanner';
import FeaturedProjects from './components/FeaturedProjects';
import RootedPresence from './components/RootedPresence';
import WhyChooseUs from './components/WhyChooseUs';
import HowWeApproach from './components/HowWeApproach';
import Testimonials from './components/Testimonials';
import PreFooterNewsletter from './components/PreFooterNewsletter';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import AboutPage from './components/AboutPage';
import ContactPage from './components/ContactPage';
import ServicesPage from './components/ServicesPage';
import ProjectsPage from './components/ProjectsPage';
import EntryGate from './components/EntryGate';

function getPageFromLocation() {
  if (typeof window === 'undefined') return 'home';
  const path = window.location.pathname.toLowerCase();
  const hash = window.location.hash.toLowerCase();
  if (path === '/about' || path.startsWith('/about/') || hash === '#/about') {
    return 'about';
  }
  if (path === '/contact' || path.startsWith('/contact/') || hash === '#/contact') {
    return 'contact';
  }
  if (path === '/services' || path.startsWith('/services/') || hash === '#/services') {
    return 'services';
  }
  if (path === '/projects' || path.startsWith('/projects/') || hash === '#/projects') {
    return 'projects';
  }
  return 'home';
}

export default function App() {
  const [hasEntered, setHasEntered] = useState(() => getPageFromLocation() !== 'home');
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('Residential Construction');
  const [currentPage, setCurrentPage] = useState(getPageFromLocation);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPage(getPageFromLocation());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = useCallback((targetPage, sectionId = null) => {
    const nextUrl =
      targetPage === 'about'
        ? '/about'
        : targetPage === 'contact'
          ? '/contact'
          : targetPage === 'services'
            ? '/services'
            : targetPage === 'projects'
              ? '/projects'
              : sectionId
                ? `/#${sectionId}`
                : '/';
    if (window.location.pathname + window.location.hash !== nextUrl) {
      window.history.pushState({}, '', nextUrl);
    }
    setCurrentPage(targetPage);

    if (sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const handleOpenBooking = (serviceName = 'Residential Construction') => {
    setSelectedService(serviceName);
    setModalOpen(true);
  };

  const handleCloseBooking = () => {
    setModalOpen(false);
  };

  const handleEnterSite = useCallback(() => {
    setHasEntered(true);
    setCurrentPage('home');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  if (!hasEntered) {
    return <EntryGate onEnter={handleEnterSite} />;
  }

  return (
    <div className="d-flex flex-column min-vh-100 position-relative">
      {/* 1. Shared Header / Navbar */}
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onBookCall={() => handleOpenBooking('Consultation Call')}
      />

      <main className="flex-grow-1">
        {currentPage === 'about' ? (
          <AboutPage onBookCall={handleOpenBooking} />
        ) : currentPage === 'contact' ? (
          <ContactPage />
        ) : currentPage === 'services' ? (
          <ServicesPage onBookCall={handleOpenBooking} />
        ) : currentPage === 'projects' ? (
          <ProjectsPage onBookCall={handleOpenBooking} />
        ) : (
          <>
            {/* 2. Hero Section */}
            <Hero onExplore={() => handleOpenBooking('Hero Enquiry')} />

            {/* 3. Services Ribbon */}
            <ServicesRibbon />

            {/* 4. About Us: Crafting a Legacy */}
            <AboutLegacy onLearnMore={() => handleNavigate('about')} />

            {/* 5. Stats Banner */}
            <StatsBanner />

            {/* 6. Featured Projects */}
            <FeaturedProjects onSelectProject={(project) => handleOpenBooking(`Project: ${project.tag}`)} />

            {/* 7. Our Presence: Rooted in Kodaikanal */}
            <RootedPresence onExplorePresence={() => handleOpenBooking('Kodaikanal Presence & Land Planning')} />

            {/* 8. Why Choose Us: Built on Trust, Crafted with Care */}
            <WhyChooseUs />

            {/* 9. Our Process: How We Approach */}
            <HowWeApproach />

            {/* 10. Reviews */}
            <Testimonials />

            {/* 11. Pre-Footer Mission & Newsletter */}
            <PreFooterNewsletter />
          </>
        )}
      </main>

      {/* 12. Shared Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* 13. Interactive Booking Modal */}
      <BookingModal
        isOpen={modalOpen}
        onClose={handleCloseBooking}
        defaultService={selectedService}
      />
    </div>
  );
}
