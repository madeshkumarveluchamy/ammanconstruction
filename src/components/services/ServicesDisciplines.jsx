import React from 'react';
import {
  Home,
  Building2,
  Landmark,
  Handshake,
  Trees,
  Briefcase,
  Layers,
  ArrowRight,
} from 'lucide-react';

const disciplines = [
  {
    id: 'division-01',
    icon: Home,
    title: 'RESIDENTIAL\nCONSTRUCTION',
    description:
      'Hillside villas, wooden chalets, holiday estates, and secluded cliffside sanctuaries designed for generational endurance.',
  },
  {
    id: 'division-02',
    icon: Building2,
    title: 'COMMERCIAL\nCONSTRUCTION',
    description:
      'High-altitude resort properties, panoramic restaurants, viewpoint retail galleries, and luxury hospitality destinations.',
  },
  {
    id: 'division-03',
    icon: Landmark,
    title: 'INSTITUTIONAL\nBUILDINGS',
    description:
      'Boarding school campuses, mountain community libraries, civic auditoriums, and climatic research centers.',
  },
  {
    id: 'division-04',
    icon: Handshake,
    title: 'TURNKEY\nSOLUTIONS',
    description:
      'End-to-end management: architectural conception, topographic LiDAR, HACA governmental clearances',
  },
  {
    id: 'division-05',
    icon: Trees,
    title: 'ESPORTS &\nHOSPITALITY',
    description:
      'High-end forest glamping pavilions, boutique nature retreats, alpine recreation facilities, and guest cottages.',
  },
  {
    id: 'division-06',
    icon: Briefcase,
    title: 'RENOVATION &\nREMODELING',
    description:
      'Preservation of heritage British-colonial bungalows, structural earthquake retrofitting, and vapor-barrier winterproofing.',
  },
  {
    id: 'division-07',
    icon: Layers,
    title: 'INFRASTRUCTURE\nDEVELOPMENT',
    description:
      'Heavy contour stone retaining walls, stepped hillside roads, torrential stormwater conduits, and deep slope micro-piling.',
  },
];

/**
 * "COMPREHENSIVE HILLSIDE EXPERTISE 7 CORE DISCIPLINES" centered 4 + 3 card grid.
 */
export default function ServicesDisciplines({ onExploreDivision }) {
  return (
    <section
      id="disciplines"
      className="section-py"
      style={{ backgroundColor: 'var(--color-bg-sand)' }}
    >
      <div className="container-custom">
        {/* Centered Header */}
        <div className="text-center mb-5">
          <div className="d-inline-flex flex-column align-items-center mb-2">
            <span className="section-tag d-block mb-0">Disciplines &amp; Engineering</span>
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
            COMPREHENSIVE HILLSIDE
            <br />
            EXPERTISE <span className="text-orange">7 CORE DISCIPLINES</span>
          </h2>

          <p className="section-description mx-auto text-center" style={{ maxWidth: '640px' }}>
            Engineered explicitly for Kodaikanal&apos;s high slope gradients, seasonal cloudbursts, and sensitive ecological contour belts.
          </p>
        </div>

        {/* 7 Cards (4 top row + 3 centered bottom row on lg+) */}
        <div className="row g-4 justify-content-center align-items-stretch">
          {disciplines.map((item) => {
            const IconComp = item.icon;
            return (
              <div key={item.id} className="col-12 col-sm-6 col-lg-3">
                <div
                  className="bg-white h-100 d-flex flex-column justify-content-between align-items-center align-items-lg-start text-center text-lg-start hover-lift"
                  style={{
                    borderRadius: '6px',
                    padding: '28px 24px',
                    boxShadow: '0 4px 18px rgba(20, 24, 31, 0.04)',
                  }}
                >
                  <div className="w-100 d-flex flex-column align-items-center align-items-lg-start">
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
                      className="mb-4"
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

                  <button
                    type="button"
                    onClick={() => onExploreDivision && onExploreDivision(item.id)}
                    className="btn btn-link p-0 text-decoration-none d-inline-flex align-items-center justify-content-center justify-content-lg-start gap-2 fw-bold text-uppercase"
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '11.5px',
                      letterSpacing: '0.07em',
                      color: 'var(--color-primary-orange)',
                    }}
                  >
                    <span>EXPLORE DETAILS</span>
                    <ArrowRight size={14} strokeWidth={2.2} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
