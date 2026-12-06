import React from 'react';
import ContactHero from './contact/ContactHero';
import ContactChannels from './contact/ContactChannels';
import ContactEnquiry from './contact/ContactEnquiry';
import ContactProcess from './contact/ContactProcess';
import AboutFaq from './about/AboutFaq';
import PreFooterNewsletter from './PreFooterNewsletter';

/**
 * Full Contact Page matching the attached design layout while reusing
 * the shared FAQ accordion, PreFooterNewsletter, Navbar, and Footer.
 */
export default function ContactPage() {
  const scrollToElement = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <>
      <ContactHero />
      <ContactChannels onScrollToMap={scrollToElement} />
      <ContactEnquiry />
      <ContactProcess />
      <AboutFaq />
      <PreFooterNewsletter />
    </>
  );
}
