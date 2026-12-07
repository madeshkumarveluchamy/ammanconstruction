import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const divisions = [
  {
    id: 'division-01',
    badge: 'DIVISION 01 • RESIDENTIAL',
    serviceName: 'Residential Construction',
    title: 'PRIVATE MOUNTAIN VILLAS & SANCTUARIES',
    description:
      'Constructing residences in Kodaikanal requires specialized stepped-contour structural footings that embrace natural slope lines rather than bulldozing them. Our residential projects feature hand-chiseled Palani granite masonry, double-glazed panoramic windows to retain winter warmth, and thermal-mass fireplaces engineered to withstand damp high-altitude chill.',
    image: '/assets/service-div-1.webp',
    alt: 'Private mountain villa and hillside sanctuary in Kodaikanal',
    deliverables: [
      'Multi-level cliffside villas',
      'Handcrafted timber cottages',
      'Vastu-aligned living layouts',
      'Multi-tier slope gardens',
    ],
  },
  {
    id: 'division-02',
    badge: 'DIVISION 02 • COMMERCIAL',
    serviceName: 'Commercial Construction',
    title: 'HIGH-ALTITUDE RESORTS & VIEWPOINT HOSPITALITY',
    description:
      'High-altitude commercial properties face stringent ecological scrutiny and heavy tourist footfall dynamics. We construct cantilevered valley-view dining decks, boutique hotel cottages, and mountain retail plazas with robust safety margins against seismic micro-vibrations and erratic summer-to-monsoon thermal expansion.',
    image: '/assets/service-div-2.webp',
    alt: 'High-altitude terraced mountain resort illuminated at dusk',
    deliverables: [
      'Cantilevered glass observation decks',
      'Eco-resort guest suites & spa wings',
      'High-capacity rain harvesting systems',
      'Tourist hospitality infrastructure',
    ],
  },
  {
    id: 'division-03',
    badge: 'DIVISION 03 • INSTITUTIONAL',
    serviceName: 'Institutional Buildings',
    title: 'ACADEMIC CAMPUSES & CIVIC INSTITUTIONS',
    description:
      'Kodaikanal’s residential schools, civic auditoriums, and research centers demand long-span structural durability and acoustic comfort across foggy hillside weather. We engineer daylight-rich masonry halls, earthquake-resilient dormitory wings, and accessible barrier-free sloped pathways compliant with national institutional safety norms.',
    image: '/assets/service-div-3.webp',
    alt: 'Hillside stone institutional and academic campus architecture',
    deliverables: [
      'Residential boarding school blocks',
      'Acoustic civic auditoriums',
      'High-altitude research laboratories',
      'Barrier-free sloped campus walkways',
    ],
  },
  {
    id: 'division-04',
    badge: 'DIVISION 04 • TURNKEY',
    serviceName: 'Turnkey Solutions',
    title: 'SINGLE-POINT HILLSIDE CONTRACTING',
    description:
      'Building in the hills from afar can be fraught with contractor misalignments and bureaucratic delay. Our turnkey protocol absorbs total responsibility: architectural planning, soil load profiling, Hill Area Conservation Authority (HACA) sanctions, quarry procurement, master masonry, interior carpentry, and final utility electrification.',
    image: '/assets/service-div-4.webp',
    alt: 'Architectural blueprint, granite sample, and mountain villa plan',
    deliverables: [
      'Drone topographic contour surveying',
      '100% municipal & HACA sanctions',
      'Milestone-tracked weekly visual reporting',
      '10-year comprehensive structural warranty',
    ],
  },
  {
    id: 'division-05',
    badge: 'DIVISION 05 • ESPORTS & HOSPITALITY',
    serviceName: 'Resorts & Hospitality',
    title: 'ECO-GLAMPING & MOUNTAIN RECREATION CENTERS',
    description:
      'Catering to modern adventure, wellness, and e-sports retreats in pristine high-altitude environments. We deploy low-impact stilt foundations, modular luxury geodesic timber pods, and low-decibel, high-speed networked utility conduits seamlessly embedded within highland forest terrain.',
    image: '/assets/service-div-5.webp',
    alt: 'Forest eco-glamping A-frame cabins and elevated boardwalks',
    deliverables: [
      'Modular forest glamping pods',
      'High-speed fiber-equipped retreat halls',
      'Minimal-impact elevated timber boardwalks',
      'Low-emission solar micro-grid setups',
    ],
  },
  {
    id: 'division-06',
    badge: 'DIVISION 06 • RENOVATION',
    serviceName: 'Renovation & Remodeling',
    title: 'HERITAGE COLONIAL RESTORATIONS & RETROFITS',
    description:
      'Old stone estates and British-colonial bungalows in Kodaikanal suffer from lime-mortar breakdown, sub-floor dampness, and roof leakage during relentless monsoons. We meticulously restore heritage hand-dressed stone walls while discreetly integrating high-efficiency thermal insulation, seismic structural collars, and modern plumbing.',
    image: '/assets/service-div-6.webp',
    alt: 'Restored colonial granite cottage with Mangalore tile roof',
    deliverables: [
      'Colonial stone repointing & lime wash',
      'Multi-layer moisture barrier injection',
      'Traditional Mangalore tile roof overhaul',
      'Modern electrical & hydronic heating',
    ],
  },
  {
    id: 'division-07',
    badge: 'DIVISION 07 • INFRASTRUCTURE',
    serviceName: 'Infrastructure Development',
    title: 'SLOPE STABILITY, RETAINING STRUCTURES & ACCESS ROADS',
    description:
      'Without authoritative civil ground engineering, mountain structures risk slope subsidence and catastrophic monsoon landslides. Our infrastructure team specializes in heavy dry-packed and reinforced stone retaining cribs, stepped hillside arterial driveways, sub-surface French drains, and micro-pile slope anchoring.',
    image: '/assets/service-div-7.webp',
    alt: 'Multi-tier hillside stone retaining walls and curved mountain road',
    deliverables: [
      'Multi-tier gravity stone retaining walls',
      'Geotextile slope stabilization grids',
      'High-gradient concrete access roads',
      'Torrential runoff storm diversion culverts',
    ],
  },
];

/**
 * "IN-DEPTH HILLSIDE METHODOLOGIES / ARCHITECTURAL SCOPE & EXECUTION DETAILS"
 * 7 alternating showcase cards with deliverables and dual CTAs.
 */
export default function ServicesDivisions({ onEstimate, onBrochure }) {
  return (
    <section
      id="services-divisions"
      className="section-py"
      style={{ backgroundColor: 'var(--color-bg-sand)' }}
    >
      <div className="container-custom">
        {/* Centered Header */}
        <div className="text-center mb-5">
          <div className="d-inline-flex flex-column align-items-center mb-2">
            <span className="section-tag d-block mb-0">In-Depth Hillside Methodologies</span>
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
            ARCHITECTURAL SCOPE &amp; <span className="text-orange">EXECUTION DETAILS</span>
          </h2>

          <p className="section-description mx-auto text-center" style={{ maxWidth: '640px' }}>
            Discover how each division addresses slope stability, temperature insulation, and high-altitude building regulations.
          </p>
        </div>

        {/* 7 Overlapping Sticky Division Cards */}
        <div className="services-stack-list">
          {divisions.map((divItem, index) => {
            const isImageLeft = index % 2 === 0;
            const isLast = index === divisions.length - 1;
            return (
              <React.Fragment key={divItem.id}>
                {/* Non-sticky anchor preserves true scroll position for EXPLORE DETAILS links */}
                <span
                  id={divItem.id}
                  className="services-stack-anchor"
                  aria-hidden="true"
                />

                <div
                  className={`services-stack-card${isLast ? ' is-last' : ''}`}
                  style={{
                    zIndex: index + 1,
                  }}
                >
                  <div className="row g-3 g-lg-5 align-items-center">
                    {/* Image Column */}
                    <div className={`col-12 col-lg-6 ${isImageLeft ? 'order-lg-1' : 'order-lg-2'}`}>
                      <div
                        className="overflow-hidden mx-auto"
                        style={{
                          borderRadius: '4px',
                          boxShadow: '0 10px 26px rgba(20, 24, 31, 0.08)',
                        }}
                      >
                        <img
                          src={divItem.image}
                          alt={divItem.alt}
                          className="w-100 d-block services-division-img"
                          style={{
                            transition: 'transform 0.45s ease',
                          }}
                          onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.03)')}
                          onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                        />
                      </div>
                    </div>

                    {/* Content Column */}
                    <div
                      className={`col-12 col-lg-6 mobile-center-content text-center text-lg-start ${
                        isImageLeft ? 'order-lg-2' : 'order-lg-1'
                      }`}
                    >
                      <div className={isImageLeft ? 'ps-lg-2' : 'pe-lg-2'}>
                        {/* Division Pill Tag */}
                        <span
                          className="d-inline-block text-uppercase fw-bold px-3 py-1 rounded-1 mb-2 mb-lg-3"
                          style={{
                            fontFamily: 'var(--font-body)',
                            fontSize: '10.5px',
                            letterSpacing: '0.08em',
                            backgroundColor: 'rgba(252, 63, 4, 0.08)',
                            color: 'var(--color-primary-orange)',
                          }}
                        >
                          {divItem.badge}
                        </span>

                        {/* Division Title */}
                        <h3
                          className="fw-bold text-uppercase mb-2 mb-lg-3"
                          style={{
                            fontFamily: 'var(--font-body)',
                            fontSize: 'clamp(1.12rem, 1.9vw, 1.55rem)',
                            lineHeight: 1.28,
                            color: '#111827',
                          }}
                        >
                          {divItem.title}
                        </h3>

                        {/* Division Description */}
                        <p
                          className="mb-3 mb-lg-4 mx-auto mx-lg-0 services-division-desc"
                          style={{
                            fontFamily: 'var(--font-body)',
                            color: '#4B5563',
                          }}
                        >
                          {divItem.description}
                        </p>

                        {/* Deliverables Grid */}
                        <div className="mb-3 mb-lg-4">
                          <span
                            className="d-block text-uppercase fw-bold mb-2"
                            style={{
                              fontFamily: 'var(--font-body)',
                              fontSize: '11px',
                              letterSpacing: '0.07em',
                              color: '#111827',
                            }}
                          >
                            WHAT WE BUILD &amp; DELIVER:
                          </span>

                          <div className="row g-2 text-center text-lg-start">
                            {divItem.deliverables.map((feat, idx) => (
                              <div key={idx} className="col-12 col-sm-6">
                                <div className="d-flex align-items-center align-items-lg-start justify-content-center justify-content-lg-start gap-2">
                                  <CheckCircle2
                                    size={15}
                                    color="#FC3F04"
                                    className="flex-shrink-0"
                                    style={{ marginTop: '2px' }}
                                  />
                                  <span
                                    style={{
                                      fontFamily: 'var(--font-body)',
                                      fontSize: '13px',
                                      lineHeight: 1.4,
                                      color: '#374151',
                                    }}
                                  >
                                    {feat}
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Dual CTA Buttons */}
                        <div className="d-flex flex-wrap align-items-center justify-content-center justify-content-lg-start gap-2 gap-sm-3 pt-1">
                          <button
                            type="button"
                            onClick={() => onEstimate && onEstimate(divItem.serviceName)}
                            className="btn-brand-orange text-uppercase"
                            style={{
                              padding: '10px 20px',
                              borderRadius: '4px',
                              fontSize: '11.5px',
                              letterSpacing: '0.07em',
                            }}
                          >
                            GET A FREE ESTIMATE
                          </button>

                          <button
                            type="button"
                            onClick={() => onBrochure && onBrochure(divItem.serviceName)}
                            className="btn border-0 fw-bold text-uppercase"
                            style={{
                              backgroundColor: '#F3F1EC',
                              color: '#14181F',
                              padding: '10px 20px',
                              borderRadius: '4px',
                              fontFamily: 'var(--font-body)',
                              fontSize: '11.5px',
                              letterSpacing: '0.07em',
                              transition: 'background-color 0.2s ease',
                            }}
                            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#E7E3DA')}
                            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#F3F1EC')}
                          >
                            REQUEST BROCHURE
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </section>
  );
}
