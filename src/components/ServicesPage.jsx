import React from 'react';
import ServicesHero from './services/ServicesHero';
import ServicesDisciplines from './services/ServicesDisciplines';
import ServicesApproach from './services/ServicesApproach';
import ServicesDivisions from './services/ServicesDivisions';
import ServicesMaterials from './services/ServicesMaterials';
import FeaturedProjects from './FeaturedProjects';
import PreFooterNewsletter from './PreFooterNewsletter';

/**
 * Full Services Page composition matching the design layout and reusing
 * FeaturedProjects, PreFooterNewsletter, Navbar, and Footer.
 */
export default function ServicesPage({ onBookCall }) {
  const scrollToDivision = (divisionId) => {
    const el = document.getElementById(divisionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="services-page">
      <ServicesHero />
      <ServicesDisciplines onExploreDivision={scrollToDivision} />
      <ServicesApproach />
      <ServicesDivisions
        onEstimate={(serviceName) => onBookCall && onBookCall(serviceName)}
        onBrochure={(serviceName) => onBookCall && onBookCall(serviceName)}
      />
      <ServicesMaterials />
      <FeaturedProjects
        onSelectProject={(project) => onBookCall && onBookCall(`Project: ${project.tag}`)}
      />
      <PreFooterNewsletter />
    </div>
  );
}
