import React from 'react';
import { Mountain, ShieldCheck, Leaf, Wrench } from 'lucide-react';

const pillars = [
  {
    id: 1,
    icon: Mountain,
    tag: '01 / FOUNDATION',
    title: 'LOCAL GEOLOGY &\nVASTU',
    description:
      'Contour-adaptive stepped-strip foundations that anchor securely into bedrocks, paired with pure classical directional Vastu for positive spatial energy.',
  },
  {
    id: 2,
    icon: ShieldCheck,
    tag: '03 / GOVERNANCE',
    title: 'TURNKEY PRECISION &\nTRUST',
    description:
      'Complete liaison with Kodaikanal Municipality, Hill Area Conservation Authority (HACA), and environmental bureaus alongside milestone-driven billing transparency.',
  },
  {
    id: 3,
    icon: Leaf,
    tag: '04 / STEWARDSHIP',
    title: 'ECOLOGICAL\nPRESERVATION',
    description:
      'Zero-cut balanced slope excavation, preservation of existing Shola flora, advanced thermal ceiling insulation, and decentralized mountain septic ecosystems.',
  },
  {
    id: 4,
    icon: Wrench,
    tag: '02 / CRAFT',
    title: 'BESPOKE HILLSIDE\nMASONRY',
    description:
      'Hand-chiseled Palani blue-grey granite stone coursing, lime-stabilized mortars, seasoned Nilgiri cedar, and treated Burmese teak designed to age gracefully over centuries.',
  },
];

/**
 * "Pillars of Excellence" 4-card grid matching the centered Bauhaus heading
 * ("ENGINEERED FOR STABILITY / Designed for soul") and crisp white cards.
 */
export default function AboutPillars() {
  return (
    <section
      id="pillars"
      className="section-py"
      style={{ backgroundColor: 'var(--color-bg-sand)' }}
    >
      <div className="container-custom">
        {/* Centered Header */}
        <div className="text-center mb-5">
          <div className="d-inline-flex flex-column align-items-center mb-3">
            <span
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '15px',
                fontWeight: 500,
                color: '#4B5563',
              }}
            >
              Pillars of Excellence
            </span>
            <span
              aria-hidden="true"
              style={{
                width: '34px',
                height: '2px',
                backgroundColor: 'var(--color-primary-orange)',
                marginTop: '5px',
              }}
            />
          </div>

          <h2
            className="title-bauhaus mb-0"
            style={{
              fontFamily: 'var(--font-bauhaus)',
              fontSize: 'clamp(1.85rem, 4vw, 3.15rem)',
              lineHeight: 1.15,
              color: 'var(--color-text-dark)',
            }}
          >
            ENGINEERED FOR STABILITY
            <br />
            <span style={{ color: 'var(--color-primary-orange)' }}>Designed for soul</span>
          </h2>
        </div>

        {/* 4 White Pillar Cards */}
        <div className="row g-4 align-items-stretch">
          {pillars.map((pillar) => {
            const IconComp = pillar.icon;
            return (
              <div key={pillar.id} className="col-12 col-md-6 col-lg-3">
                <div
                  className="bg-white h-100 d-flex flex-column align-items-center align-items-lg-start text-center text-lg-start hover-lift"
                  style={{
                    borderRadius: '6px',
                    padding: '32px 24px',
                    boxShadow: '0 4px 18px rgba(20, 24, 31, 0.04)',
                  }}
                >
                  {/* Tinted Icon Box */}
                  <div
                    className="d-flex align-items-center justify-content-center mb-4"
                    style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '6px',
                      backgroundColor: '#F3ECE4',
                      color: '#B93C0B',
                    }}
                  >
                    <IconComp size={22} strokeWidth={2} />
                  </div>

                  {/* Step Tag */}
                  <span
                    className="d-block fw-bold text-uppercase mb-2"
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '11px',
                      letterSpacing: '0.07em',
                      color: '#B93C0B',
                    }}
                  >
                    {pillar.tag}
                  </span>

                  {/* Card Heading */}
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
                    {pillar.title}
                  </h3>

                  {/* Card Description */}
                  <p
                    className="mb-0"
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '13.5px',
                      lineHeight: 1.68,
                      color: '#4B5563',
                    }}
                  >
                    {pillar.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
