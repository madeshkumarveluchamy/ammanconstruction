import React from 'react';

/**
 * "Who we are" split section with narrative copy on the left and a large
 * orange-bordered circular landscape collage with two circular insets on the right.
 */
export default function AboutWhoWeAre({ onViewMore }) {
  return (
    <section
      id="who-we-are"
      className="section-py"
      style={{ backgroundColor: 'var(--color-bg-sand)' }}
    >
      <div className="container-custom">
        <div className="row align-items-center g-5">
          {/* Left Column: Narrative Content */}
          <div className="col-12 col-lg-6 mobile-center-content text-center text-lg-start">
            <div className="pe-lg-4">
              <span className="section-tag with-line">Who we are</span>

              <h2 className="section-title mb-4">
                CRAFTING A LEGACY<br />
                <span className="text-orange">WITH A SUSTAINABLE VISION</span>
              </h2>

              <p
                className="section-description mb-4 pb-2 mx-auto mx-lg-0"
                style={{
                  color: '#374151',
                  fontSize: '15.5px',
                  lineHeight: 1.75,
                }}
              >
                The Amman Constructions builds enduring spaces with integrity, craftsmanship and an uncompromised commitment to a better tomorrow. The Amman Constructions builds enduring spaces with integrity, craftsmanship and an uncompromised commitment to a better tomorrow. The Amman Constructions builds enduring spaces with integrity, craftsmanship and an uncompromised commitment to a better tomorrow.
              </p>

              <div className="btn-wrapper d-flex justify-content-center justify-content-lg-start">
                <button
                  type="button"
                  onClick={onViewMore}
                  className="btn-brand-orange"
                  style={{
                    padding: '11px 34px',
                    borderRadius: '4px',
                    fontSize: '15px',
                    letterSpacing: '0.02em',
                    textTransform: 'lowercase',
                  }}
                >
                  view more
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Circular Collage with Dual Circular Insets */}
          <div className="col-12 col-lg-6 d-flex justify-content-center justify-content-lg-end">
            <div className="about-circle-collage position-relative">
              {/* Primary Large Circle */}
              <div
                className="w-100 rounded-circle overflow-hidden"
                style={{
                  aspectRatio: '1 / 1',
                  border: '3px solid var(--color-primary-orange)',
                  boxShadow: '0 16px 36px rgba(20, 24, 31, 0.12)',
                }}
              >
                <img
                  src="/assets/about-legacy.webp"
                  alt="Hillside residential architecture in Kodaikanal"
                  className="w-100 h-100 object-fit-cover d-block"
                />
              </div>

              {/* Top-Right Circular Inset */}
              <div
                className="about-circle-inset-top position-absolute rounded-circle overflow-hidden"
                style={{
                  border: '3px solid #FFFFFF',
                  boxShadow: '0 10px 24px rgba(20, 24, 31, 0.18)',
                }}
              >
                <img
                  src="/assets/project-1.webp"
                  alt="Terracotta roof villa craftsmanship"
                  className="w-100 h-100 object-fit-cover d-block"
                />
              </div>

              {/* Bottom-Right Circular Inset */}
              <div
                className="about-circle-inset-bottom position-absolute rounded-circle overflow-hidden"
                style={{
                  border: '3px solid #FFFFFF',
                  boxShadow: '0 10px 24px rgba(20, 24, 31, 0.18)',
                }}
              >
                <img
                  src="/assets/project-2.webp"
                  alt="Stone courtyard detail"
                  className="w-100 h-100 object-fit-cover d-block"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
