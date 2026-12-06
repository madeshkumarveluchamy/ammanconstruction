import React from 'react';

/**
 * "Our Story" split section featuring a top eyebrow, hillside photograph on the left,
 * and narrative content with action button on the right.
 */
export default function AboutStory({ onViewMore }) {
  return (
    <section
      id="our-story"
      className="section-py"
      style={{ backgroundColor: 'var(--color-bg-sand)' }}
    >
      <div className="container-custom">
        {/* Top Tag */}
        <div className="mb-4 mb-lg-5 mobile-center-content text-center text-lg-start">
          <span className="section-tag with-line">Our Story</span>
        </div>

        <div className="row align-items-center g-4 g-lg-5">
          {/* Left Column: Hillside Photo */}
          <div className="col-12 col-lg-6">
            <div
              className="overflow-hidden mx-auto"
              style={{
                borderRadius: '4px',
                boxShadow: '0 12px 30px rgba(20, 24, 31, 0.1)',
                maxWidth: '580px',
              }}
            >
              <img
                src="/assets/about-legacy.webp"
                alt="Our story across the hills of Kodaikanal"
                className="img-fluid w-100 d-block"
                style={{
                  aspectRatio: '16 / 11',
                  objectFit: 'cover',
                  transition: 'transform 0.5s ease',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.03)')}
                onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
              />
            </div>
          </div>

          {/* Right Column: Narrative Content */}
          <div className="col-12 col-lg-6 mobile-center-content text-center text-lg-start">
            <div className="ps-lg-4">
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
        </div>
      </div>
    </section>
  );
}
