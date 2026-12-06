import React from 'react';
import AboutHero from './about/AboutHero';
import AboutWhoWeAre from './about/AboutWhoWeAre';
import AboutStats from './about/AboutStats';
import AboutStory from './about/AboutStory';
import AboutPillars from './about/AboutPillars';
import AboutTeam from './about/AboutTeam';
import AboutFaq from './about/AboutFaq';
import PreFooterNewsletter from './PreFooterNewsletter';

/**
 * Full About Page composition matching the attached design document while reusing
 * the shared Navbar, PreFooterNewsletter, Footer, and BookingModal shell.
 */
export default function AboutPage({ onBookCall }) {
  const scrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <AboutHero />
      <AboutWhoWeAre onViewMore={() => scrollToSection('our-story')} />
      <AboutStats />
      <AboutStory onViewMore={() => onBookCall('Our Story Consultation')} />
      <AboutPillars />
      <AboutTeam />
      <AboutFaq />
      <PreFooterNewsletter />
    </>
  );
}
