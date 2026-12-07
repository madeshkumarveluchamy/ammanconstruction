import React, { useState } from 'react';
import { MapPin, Maximize2, ArrowRight } from 'lucide-react';
import { projectCategories, projectsList } from './projectsData';

/**
 * Filterable Portfolio Showcase displaying completed Kodaikanal landmarks by discipline.
 */
export default function ProjectsPortfolioGrid({ onSelectProject }) {
  const [activeCategory, setActiveCategory] = useState('All Projects');

  const filteredProjects =
    activeCategory === 'All Projects'
      ? projectsList
      : projectsList.filter((item) => item.category === activeCategory);

  return (
    <section
      id="portfolio-showcase"
      className="section-py"
      style={{ backgroundColor: 'var(--color-bg-sand)' }}
    >
      <div className="container-custom">
        {/* Centered Header */}
        <div className="text-center mb-4 mb-lg-5">
          <div className="d-inline-flex flex-column align-items-center mb-2">
            <span className="section-tag d-block mb-0">Curated Works • 1989–2026</span>
            <span
              aria-hidden="true"
              style={{
                width: '32px',
                height: '2px',
                backgroundColor: 'var(--color-primary-orange)',
                marginTop: '6px',
              }}
            />
          </div>

          <h2 className="section-title mb-3">
            OUR COMPLETED <span className="text-orange">DEVELOPMENTS</span>
          </h2>

          <p className="section-description mx-auto text-center" style={{ maxWidth: '640px' }}>
            Explore residential sanctuaries, boutique highland hospitality resorts, heritage stone restorations, and heavy slope retaining engineering.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="d-flex flex-wrap align-items-center justify-content-center gap-2 gap-sm-3 mb-4 mb-lg-5">
          {projectCategories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className="btn fw-semibold text-uppercase"
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '11.5px',
                  letterSpacing: '0.07em',
                  padding: '10px 20px',
                  borderRadius: '999px',
                  backgroundColor: isActive ? 'var(--color-primary-orange)' : '#FFFFFF',
                  color: isActive ? '#FFFFFF' : '#374151',
                  border: isActive
                    ? '1px solid var(--color-primary-orange)'
                    : '1px solid rgba(20, 24, 31, 0.09)',
                  transition: 'all 0.22s ease',
                  boxShadow: isActive ? '0 6px 16px rgba(252, 63, 4, 0.24)' : 'none',
                }}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Responsive Project Cards Grid */}
        <div className="row g-4 justify-content-center align-items-stretch">
          {filteredProjects.map((project) => (
            <div key={project.id} className="col-12 col-md-6 col-lg-4">
              <div
                className="bg-white h-100 d-flex flex-column justify-content-between overflow-hidden hover-lift"
                style={{
                  borderRadius: '8px',
                  border: '1px solid rgba(20, 24, 31, 0.07)',
                  boxShadow: '0 4px 18px rgba(20, 24, 31, 0.04)',
                }}
              >
                <div>
                  {/* Card Photo */}
                  <div
                    className="position-relative overflow-hidden"
                    style={{ height: '240px', cursor: 'pointer' }}
                    onClick={() => onSelectProject && onSelectProject(project)}
                  >
                    <img
                      src={project.image}
                      alt={project.alt}
                      className="w-100 h-100 object-fit-cover d-block"
                      style={{ transition: 'transform 0.45s ease' }}
                      onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
                      onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                    />
                    <span
                      className="position-absolute top-0 start-0 m-3 px-2 py-1 rounded-1 text-uppercase fw-bold"
                      style={{
                        backgroundColor: 'rgba(20, 24, 31, 0.84)',
                        backdropFilter: 'blur(4px)',
                        color: '#FFFFFF',
                        fontFamily: 'var(--font-body)',
                        fontSize: '10px',
                        letterSpacing: '0.08em',
                      }}
                    >
                      {project.status}
                    </span>
                  </div>

                  {/* Card Details */}
                  <div className="p-4 pb-2 mobile-center-content text-center text-lg-start">
                    <span
                      className="d-inline-block text-uppercase fw-bold px-2 py-1 rounded-1 mb-2"
                      style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: '10px',
                        letterSpacing: '0.08em',
                        backgroundColor: 'rgba(252, 63, 4, 0.08)',
                        color: 'var(--color-primary-orange)',
                      }}
                    >
                      {project.category}
                    </span>

                    <h3
                      className="fw-bold text-uppercase mb-2"
                      style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: '17.5px',
                        lineHeight: 1.32,
                        color: '#111827',
                      }}
                    >
                      {project.title}
                    </h3>

                    <p
                      className="mb-3"
                      style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: '13.5px',
                        lineHeight: 1.62,
                        color: '#4B5563',
                      }}
                    >
                      {project.summary}
                    </p>
                  </div>
                </div>

                {/* Specs Bar & CTA Footer */}
                <div className="px-4 pb-4 pt-2 mobile-center-content text-center text-lg-start">
                  <div
                    className="d-flex flex-wrap align-items-center justify-content-center justify-content-lg-between gap-2 py-2 px-3 rounded-2 mb-3"
                    style={{ backgroundColor: '#FBF8F3', fontSize: '12px', color: '#374151' }}
                  >
                    <span className="d-inline-flex align-items-center gap-1 fw-medium">
                      <MapPin size={13} color="#FC3F04" />
                      {project.location.replace(', Kodaikanal', '')}
                    </span>
                    <span className="d-inline-flex align-items-center gap-1 fw-semibold">
                      <Maximize2 size={13} color="#FC3F04" />
                      {project.area}
                    </span>
                  </div>

                  <div className="d-flex justify-content-center justify-content-lg-start">
                    <button
                      type="button"
                      onClick={() => onSelectProject && onSelectProject(project)}
                      className="btn btn-link p-0 text-decoration-none d-inline-flex align-items-center gap-2 fw-bold text-uppercase"
                      style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: '11.5px',
                        letterSpacing: '0.08em',
                        color: 'var(--color-primary-orange)',
                      }}
                    >
                      <span>VIEW CASE STUDY</span>
                      <ArrowRight size={14} strokeWidth={2.2} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
