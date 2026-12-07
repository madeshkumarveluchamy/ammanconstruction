import React from 'react';
import { MapPin, Maximize2, Mountain, Clock, ArrowRight } from 'lucide-react';

/**
 * Editorial Signature Landmarks showcase featuring flagship Kodaikanal projects
 * in alternating left/right editorial cards.
 */
export default function ProjectsSignatureSpotlight({ projects = [], onOpenDetail, onBookSimilar }) {
  if (!projects || projects.length === 0) return null;

  return (
    <section
      id="signature-spotlight"
      className="section-py"
      style={{ backgroundColor: 'var(--color-bg-sand)' }}
    >
      <div className="container-custom">
        {/* Centered Header */}
        <div className="text-center mb-4 mb-lg-5">
          <div className="d-inline-flex flex-column align-items-center mb-2">
            <span className="section-tag d-block mb-0">Signature Landmark</span>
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
            FLAGSHIP RIDGE <span className="text-orange">EXECUTION</span>
          </h2>

          <p className="section-description mx-auto text-center" style={{ maxWidth: '640px' }}>
            Every site in Kodaikanal presents distinct geological contours, monsoon runoff paths, and forest canopy norms. Explore our benchmark turnkey deliveries.
          </p>
        </div>

        {/* Stacked Alternating Showcase Cards */}
        <div className="d-flex flex-column" style={{ gap: 'clamp(24px, 3.2vw, 36px)' }}>
          {projects.map((project, index) => {
            const isImageLeft = index % 2 === 0;
            return (
              <div
                key={project.id}
                className="bg-white"
                style={{
                  borderRadius: '8px',
                  border: '1px solid rgba(20, 24, 31, 0.07)',
                  padding: 'clamp(20px, 3.5vw, 42px)',
                }}
              >
                <div className="row g-4 g-lg-5 align-items-center">
                  {/* Photo Column */}
                  <div className={`col-12 col-lg-6 ${isImageLeft ? 'order-lg-1' : 'order-lg-2'}`}>
                    <div
                      className="position-relative overflow-hidden mx-auto"
                      style={{ borderRadius: '6px' }}
                    >
                      <img
                        src={project.image}
                        alt={project.alt}
                        className="w-100 d-block"
                        style={{
                          aspectRatio: '16 / 11',
                          objectFit: 'cover',
                          transition: 'transform 0.45s ease',
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.03)')}
                        onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                      />
                      <span
                        className="position-absolute top-0 start-0 m-3 px-3 py-1 rounded-1 text-uppercase fw-bold"
                        style={{
                          backgroundColor: 'rgba(20, 24, 31, 0.86)',
                          backdropFilter: 'blur(6px)',
                          color: '#FFFFFF',
                          fontFamily: 'var(--font-body)',
                          fontSize: '10.5px',
                          letterSpacing: '0.09em',
                        }}
                      >
                        {project.status}
                      </span>
                    </div>
                  </div>

                  {/* Specification & Narrative Column */}
                  <div
                    className={`col-12 col-lg-6 mobile-center-content text-center text-lg-start ${
                      isImageLeft ? 'order-lg-2' : 'order-lg-1'
                    }`}
                  >
                    <span
                      className="d-inline-block text-uppercase fw-bold px-3 py-1 rounded-1 mb-3"
                      style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: '10.5px',
                        letterSpacing: '0.08em',
                        backgroundColor: 'rgba(252, 63, 4, 0.08)',
                        color: 'var(--color-primary-orange)',
                      }}
                    >
                      {project.category} • LANDMARK 0{index + 1}
                    </span>

                    <h3
                      className="fw-bold text-uppercase mb-3"
                      style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: 'clamp(1.25rem, 2.1vw, 1.65rem)',
                        lineHeight: 1.25,
                        color: '#111827',
                      }}
                    >
                      {project.title}
                    </h3>

                    <p
                      className="mb-4 mx-auto mx-lg-0"
                      style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: '14.5px',
                        lineHeight: 1.7,
                        color: '#4B5563',
                      }}
                    >
                      {project.summary} {project.solution}
                    </p>

                    {/* 4 Compact Project Specs */}
                    <div className="row g-2 g-sm-3 mb-4 text-center text-lg-start">
                      <div className="col-6">
                        <div
                          className="p-3 rounded-2 h-100"
                          style={{ backgroundColor: '#FBF8F3', border: '1px solid rgba(20, 24, 31, 0.05)' }}
                        >
                          <div className="d-flex align-items-center justify-content-center justify-content-lg-start gap-2 mb-1">
                            <MapPin size={14} color="#FC3F04" />
                            <span
                              className="text-uppercase fw-bold"
                              style={{ fontSize: '10.5px', letterSpacing: '0.07em', color: '#6B7280' }}
                            >
                              Location
                            </span>
                          </div>
                          <span className="fw-semibold d-block" style={{ fontSize: '13.5px', color: '#111827' }}>
                            {project.location.replace(', Kodaikanal', '')}
                          </span>
                        </div>
                      </div>

                      <div className="col-6">
                        <div
                          className="p-3 rounded-2 h-100"
                          style={{ backgroundColor: '#FBF8F3', border: '1px solid rgba(20, 24, 31, 0.05)' }}
                        >
                          <div className="d-flex align-items-center justify-content-center justify-content-lg-start gap-2 mb-1">
                            <Maximize2 size={14} color="#FC3F04" />
                            <span
                              className="text-uppercase fw-bold"
                              style={{ fontSize: '10.5px', letterSpacing: '0.07em', color: '#6B7280' }}
                            >
                              Built Area
                            </span>
                          </div>
                          <span className="fw-semibold d-block" style={{ fontSize: '13.5px', color: '#111827' }}>
                            {project.area}
                          </span>
                        </div>
                      </div>

                      <div className="col-6">
                        <div
                          className="p-3 rounded-2 h-100"
                          style={{ backgroundColor: '#FBF8F3', border: '1px solid rgba(20, 24, 31, 0.05)' }}
                        >
                          <div className="d-flex align-items-center justify-content-center justify-content-lg-start gap-2 mb-1">
                            <Mountain size={14} color="#FC3F04" />
                            <span
                              className="text-uppercase fw-bold"
                              style={{ fontSize: '10.5px', letterSpacing: '0.07em', color: '#6B7280' }}
                            >
                              Elevation
                            </span>
                          </div>
                          <span className="fw-semibold d-block" style={{ fontSize: '13.5px', color: '#111827' }}>
                            {project.elevation}
                          </span>
                        </div>
                      </div>

                      <div className="col-6">
                        <div
                          className="p-3 rounded-2 h-100"
                          style={{ backgroundColor: '#FBF8F3', border: '1px solid rgba(20, 24, 31, 0.05)' }}
                        >
                          <div className="d-flex align-items-center justify-content-center justify-content-lg-start gap-2 mb-1">
                            <Clock size={14} color="#FC3F04" />
                            <span
                              className="text-uppercase fw-bold"
                              style={{ fontSize: '10.5px', letterSpacing: '0.07em', color: '#6B7280' }}
                            >
                              Timeline
                            </span>
                          </div>
                          <span className="fw-semibold d-block" style={{ fontSize: '13.5px', color: '#111827' }}>
                            {project.duration}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Dual Action Buttons */}
                    <div className="d-flex flex-wrap align-items-center justify-content-center justify-content-lg-start gap-3">
                      <button
                        type="button"
                        onClick={() => onBookSimilar && onBookSimilar(project.serviceType)}
                        className="btn-brand-orange text-uppercase"
                        style={{
                          padding: '11px 22px',
                          borderRadius: '4px',
                          fontSize: '11.5px',
                          letterSpacing: '0.07em',
                        }}
                      >
                        REQUEST SIMILAR BUILD
                      </button>

                      <button
                        type="button"
                        onClick={() => onOpenDetail && onOpenDetail(project)}
                        className="btn border-0 fw-bold text-uppercase d-inline-flex align-items-center gap-2"
                        style={{
                          backgroundColor: '#F3F1EC',
                          color: '#14181F',
                          padding: '11px 22px',
                          borderRadius: '4px',
                          fontFamily: 'var(--font-body)',
                          fontSize: '11.5px',
                          letterSpacing: '0.07em',
                          transition: 'background-color 0.2s ease',
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#E7E3DA')}
                        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#F3F1EC')}
                      >
                        <span>FULL ENGINEERING BRIEF</span>
                        <ArrowRight size={14} strokeWidth={2.2} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
