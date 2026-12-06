import React from 'react';

const phases = [
  {
    number: '01',
    tag: 'PHASE 01 • ~2–3 WEEKS',
    title: 'PLANNING &\nCONTOUR SURVEY',
    description:
      'Topographic LiDAR mapping, subterranean load testing, natural hill aquifer identification, and rainfall drainage simulations.',
  },
  {
    number: '02',
    tag: 'PHASE 02 • ~4–6 WEEKS',
    title: 'DESIGN & SANCTIONS',
    description:
      'Vastu-aligned architectural layouts, solar exposure optimization, and end-to-end Hill Area Conservation Authority (HACA) clearance.',
  },
  {
    number: '03',
    tag: 'PHASE 03 • ~6–12 MONTHS',
    title: 'HEAVY\nCONSTRUCTION',
    description:
      'Basalt foundation trenching, anti-monsoon retaining beams, structural framing, thermal envelopes, and stone masonry coursing.',
  },
  {
    number: '04',
    tag: 'PHASE 04 • ~2–4 WEEKS',
    title: 'HANDOVER &\nWARRANTY',
    description:
      '300-point quality audit, electrical load testing, municipal completion certificates, and issuing the 10-year warranty package.',
  },
];

/**
 * "SYSTEMATIC EXECUTION / HOW WE APPROACH" 4-phase process cards.
 */
export default function ServicesApproach() {
  return (
    <section
      id="services-approach"
      className="section-py"
      style={{ backgroundColor: 'var(--color-bg-sand)' }}
    >
      <div className="container-custom">
        {/* Centered Header */}
        <div className="text-center mb-5">
          <div className="d-inline-flex flex-column align-items-center mb-2">
            <span className="section-tag d-block mb-0">Systematic Execution</span>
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
            HOW WE <span className="text-orange">APPROACH</span>
          </h2>

          <p className="section-description mx-auto text-center" style={{ maxWidth: '620px' }}>
            Hillside construction demands zero margin of error. Every milestone is calibrated to Kodai&apos;s geological and meteorological realities.
          </p>
        </div>

        {/* 4 White Phase Cards */}
        <div className="row g-4 align-items-stretch">
          {phases.map((phase) => (
            <div key={phase.number} className="col-12 col-sm-6 col-lg-3">
              <div
                className="bg-white h-100 d-flex flex-column align-items-center align-items-lg-start text-center text-lg-start hover-lift"
                style={{
                  borderRadius: '6px',
                  padding: '28px 24px',
                  boxShadow: '0 4px 18px rgba(20, 24, 31, 0.04)',
                }}
              >
                {/* Number Badge */}
                <div
                  className="d-flex align-items-center justify-content-center fw-bold mb-4"
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '6px',
                    backgroundColor: 'rgba(252, 63, 4, 0.08)',
                    color: 'var(--color-primary-orange)',
                    fontFamily: 'var(--font-body)',
                    fontSize: '18px',
                  }}
                >
                  {phase.number}
                </div>

                {/* Phase Tag */}
                <span
                  className="d-block text-uppercase fw-semibold mb-2"
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '11px',
                    letterSpacing: '0.07em',
                    color: '#6B7280',
                  }}
                >
                  {phase.tag}
                </span>

                {/* Phase Title */}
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
                  {phase.title}
                </h3>

                {/* Phase Description */}
                <p
                  className="mb-0"
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '13.5px',
                    lineHeight: 1.68,
                    color: '#4B5563',
                  }}
                >
                  {phase.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
