import React from 'react';
import { Mountain, SquareStack, Snowflake, Trees } from 'lucide-react';

const standards = [
  {
    id: 1,
    icon: Mountain,
    title: 'ANCESTRAL BASALT &\nGRANITE',
    description:
      'Locally chiseled Palani rock masonry provides extraordinary thermal mass, retaining sunlight during frosty winters and blending naturally into the highland topography.',
  },
  {
    id: 2,
    icon: SquareStack,
    title: 'STEPPED HILL-SLOPE\nFOOTINGS',
    description:
      'Graduated foundation pads anchored directly into hard bedrock strata eliminate unequal settlement and shield against severe monsoon hillside mudslides.',
  },
  {
    id: 3,
    icon: Snowflake,
    title: 'MONSOON & FROST\nSHIELDING',
    description:
      'Integrated multi-layer breathable vapor barriers, crystalline waterproofing admixtures, and frost-resistant elastomeric mortar protect against sub-zero masonry spalling.',
  },
  {
    id: 4,
    icon: Trees,
    title: 'HIGHLAND SOURCED\nTIMBER',
    description:
      'Sustainably harvested and kiln-seasoned cedar, reclaimed estate teak, and pressure-treated pine formulated to resist alpine dry rot and high-humidity mold.',
  },
];

/**
 * "MOUNTAIN-TOUGHENED STANDARDS / MATERIALS & CRAFTSMANSHIP" 4-card section.
 */
export default function ServicesMaterials() {
  return (
    <section
      id="materials"
      className="section-py"
      style={{ backgroundColor: 'var(--color-bg-sand)' }}
    >
      <div className="container-custom">
        {/* Centered Header */}
        <div className="text-center mb-5">
          <div className="d-inline-flex flex-column align-items-center mb-2">
            <span className="section-tag d-block mb-0">Mountain-Toughened Standards</span>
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
            MATERIALS &amp; <span className="text-orange">CRAFTSMANSHIP</span>
          </h2>

          <p className="section-description mx-auto text-center" style={{ maxWidth: '680px' }}>
            Standard lowland construction practices degrade swiftly under Kodaikanal&apos;s high dampness and seasonal freezing temperatures. Here is how we engineer permanence:
          </p>
        </div>

        {/* 4 White Standard Cards */}
        <div className="row g-4 align-items-stretch">
          {standards.map((item) => {
            const IconComp = item.icon;
            return (
              <div key={item.id} className="col-12 col-sm-6 col-lg-3">
                <div
                  className="bg-white h-100 d-flex flex-column align-items-center align-items-lg-start text-center text-lg-start hover-lift"
                  style={{
                    borderRadius: '6px',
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
                      lineHeight: 1.68,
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
      </div>
    </section>
  );
}
