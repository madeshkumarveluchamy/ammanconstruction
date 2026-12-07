import React from 'react';
import { Compass, ShieldCheck, Camera, Award, Phone, ArrowRight } from 'lucide-react';

const assurances = [
  {
    id: 1,
    icon: Compass,
    tag: '01 / GEOTECHNICAL',
    title: 'TOPOGRAPHIC LIDAR\n& SOIL AUDIT',
    description:
      'Every estate begins with sub-surface bedrock profiling and natural contour runoff modeling before a single stone is laid.',
  },
  {
    id: 2,
    icon: ShieldCheck,
    tag: '02 / APPROVALS',
    tagColor: '#FC3F04',
    title: '100% HACA & AAA\nCOMPLIANCE',
    description:
      'Complete municipal clearances, Hill Area Conservation Authority sanctions, and ecological boundary approvals managed end-to-end.',
  },
  {
    id: 3,
    icon: Camera,
    tag: '03 / TRANSPARENCY',
    title: 'WEEKLY DRONE &\nMILESTONE LOGS',
    description:
      'Remote NRIs and outstation estate owners track real-time site progress through geo-tagged drone feeds and stage inspections.',
  },
  {
    id: 4,
    icon: Award,
    tag: '04 / GUARANTEE',
    title: '10-YEAR STRUCTURAL\nWARRANTY',
    description:
      'Backed by our post-handover 300-point engineering quality certificate covering retaining structures, masonry, and damp proofing.',
  },
];

/**
 * 4-column Hillside Delivery Standards band + Dark Consultation Strip for the Projects page.
 */
export default function ProjectsAssurance({ onBookAssessment }) {
  return (
    <section
      id="projects-assurance"
      className="section-py"
      style={{ backgroundColor: 'var(--color-bg-sand)' }}
    >
      <div className="container-custom">
        {/* Centered Header */}
        <div className="text-center mb-4 mb-lg-5">
          <div className="d-inline-flex flex-column align-items-center mb-2">
            <span className="section-tag d-block mb-0">Built Without Compromise</span>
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
            FROM TERRAIN TO <span className="text-orange">TURNKEY DELIVERY</span>
          </h2>

          <p className="section-description mx-auto text-center" style={{ maxWidth: '640px' }}>
            Four engineering safeguards embedded inside every project across Kodaikanal and the Palani hills.
          </p>
        </div>

        {/* 4 White Standard Cards */}
        <div className="row g-4 align-items-stretch mb-5">
          {assurances.map((item) => {
            const IconComp = item.icon;
            return (
              <div key={item.id} className="col-12 col-sm-6 col-lg-3">
                <div
                  className="bg-white h-100 d-flex flex-column align-items-center align-items-lg-start text-center text-lg-start hover-lift"
                  style={{
                    borderRadius: '6px',
                    border: '1px solid rgba(20, 24, 31, 0.06)',
                    padding: '28px 24px',
                    boxShadow: '0 4px 18px rgba(20, 24, 31, 0.04)',
                  }}
                >
                  <div
                    className="d-flex align-items-center justify-content-center mb-4"
                    style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '6px',
                      backgroundColor: 'rgba(252, 63, 4, 0.08)',
                      color: 'var(--color-primary-orange)',
                    }}
                  >
                    <IconComp size={20} strokeWidth={2} />
                  </div>

                  <span
                    className="d-block text-uppercase fw-semibold mb-2"
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '11px',
                      letterSpacing: '0.07em',
                      color: '#6B7280',
                    }}
                  >
                    {item.tag}
                  </span>

                  <h3
                    className="fw-bold text-uppercase mb-3"
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '17px',
                      lineHeight: 1.32,
                      color: '#111827',
                      whiteSpace: 'pre-line',
                    }}
                  >
                    {item.title}
                  </h3>

                  <p
                    className="mb-0"
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '13.5px',
                      lineHeight: 1.65,
                      color: '#4B5563',
                    }}
                  >
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* High-Contrast Site Consultation Banner */}
        <div
          className="text-white position-relative overflow-hidden"
          style={{
            backgroundColor: '#14181F',
            borderRadius: '8px',
            padding: 'clamp(28px, 4.2vw, 48px)',
          }}
        >
          <div className="row g-4 align-items-center justify-content-between mobile-center-content text-center text-lg-start">
            <div className="col-12 col-lg-7">
              <span
                className="d-inline-block text-uppercase fw-semibold mb-2"
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '11.5px',
                  letterSpacing: '0.1em',
                  color: 'var(--color-primary-orange)',
                }}
              >
                PLANNING YOUR KODAIKANAL BUILD?
              </span>

              <h3
                className="title-bauhaus text-uppercase mb-2"
                style={{
                  fontFamily: 'var(--font-bauhaus)',
                  fontSize: 'clamp(1.6rem, 3vw, 2.35rem)',
                  lineHeight: 1.18,
                  color: '#FFFFFF',
                }}
              >
                SCHEDULE A <span className="text-orange">FREE PLOT VISIT</span> &amp; BOQ
              </h3>

              <p
                className="mb-0 mx-auto mx-lg-0"
                style={{
                  maxWidth: '560px',
                  fontFamily: 'var(--font-body)',
                  fontSize: '14.5px',
                  lineHeight: 1.65,
                  color: 'rgba(255, 255, 255, 0.82)',
                }}
              >
                Walk your land with our chief civil engineer to evaluate slope stability, sun path, retaining needs, and estimated construction cost.
              </p>
            </div>

            <div className="col-12 col-lg-5 d-flex flex-wrap align-items-center justify-content-center justify-content-lg-end gap-3">
              <button
                type="button"
                onClick={() => onBookAssessment && onBookAssessment('Site Visit & BOQ Estimate')}
                className="btn-brand-orange text-uppercase d-inline-flex align-items-center gap-2"
                style={{
                  padding: '12px 24px',
                  borderRadius: '4px',
                  fontSize: '12px',
                  letterSpacing: '0.07em',
                }}
              >
                <span>BOOK SITE VISIT</span>
                <ArrowRight size={14} strokeWidth={2.2} />
              </button>

              <a
                href="tel:+919087654321"
                className="btn text-uppercase fw-bold d-inline-flex align-items-center gap-2 text-decoration-none"
                style={{
                  padding: '12px 22px',
                  borderRadius: '4px',
                  fontSize: '12px',
                  letterSpacing: '0.07em',
                  color: '#FFFFFF',
                  backgroundColor: 'rgba(255, 255, 255, 0.08)',
                  border: '1px solid rgba(255, 255, 255, 0.25)',
                }}
              >
                <Phone size={14} color="#FC3F04" />
                <span>CALL +91 90876 54321</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
