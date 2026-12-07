import React from 'react';

/**
 * Full-width Hero Banner for the About page featuring the office interior backdrop,
 * glass trust badge, Bauhaus headline, and KODAI EST 1989 vertical-bar stamp.
 */
export default function AboutHero() {
  return (
    <section
      id="about-hero"
      className="about-hero-full position-relative text-white d-flex flex-column justify-content-between"
      style={{
        backgroundImage: `linear-gradient(90deg, rgba(14, 18, 23, 0.72) 0%, rgba(14, 18, 23, 0.42) 48%, rgba(14, 18, 23, 0.14) 100%), url('/assets/about%20hero%20page.webp')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center center',
        backgroundRepeat: 'no-repeat',
        paddingTop: 'clamp(110px, 15vh, 145px)',
        paddingBottom: 'clamp(36px, 6vh, 56px)',
      }}
    >
      <div className="container-custom flex-grow-1 d-flex flex-column justify-content-center my-auto">
        <div className="row">
          <div className="col-12 col-lg-8 col-xl-7 mobile-center-content text-center text-lg-start">
            {/* Top Glass Badge */}
            <div className="mb-3 mb-md-4 d-flex justify-content-center justify-content-lg-start">
              <span
                className="d-inline-flex align-items-center px-3 py-1 rounded-1"
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.14)',
                  backdropFilter: 'blur(8px)',
                  border: '1px solid rgba(255, 255, 255, 0.48)',
                  color: '#FFFFFF',
                  fontFamily: 'var(--font-body)',
                  fontSize: 'clamp(11px, 1.6vw, 14px)',
                  fontWeight: 600,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                }}
              >
                BUILT ON A TRUST ROOTED IN KODAI
              </span>
            </div>

            {/* Main Headline in Bauhaus */}
            <h1
              className="section-title text-uppercase mb-3 mb-md-4"
              style={{
                fontFamily: 'var(--font-bauhaus)',
                fontSize: 'clamp(2.35rem, 4.8vw, 3.5rem)',
                lineHeight: 1.12,
                letterSpacing: '0.02em',
                textShadow: '0 2px 14px rgba(0, 0, 0, 0.4)',
                color: '#FFFFFF',
              }}
            >
              SPACES FOR A<br />
              <span style={{ color: 'var(--color-primary-orange)' }}>
                BETTER TOMMOROW
              </span>
            </h1>

            {/* Intro Paragraph */}
            <p
              className="mb-4 mb-lg-5 mx-auto mx-lg-0"
              style={{
                maxWidth: '520px',
                fontSize: 'clamp(0.98rem, 1.5vw, 1.1rem)',
                lineHeight: 1.7,
                fontFamily: 'var(--font-body)',
                color: 'rgba(255, 255, 255, 0.94)',
                textShadow: '0 1px 8px rgba(0, 0, 0, 0.35)',
              }}
            >
              The Amman Constructions builds enduring spaces with integrity, craftsmanship and an uncompromised commitment to a better tomorrow.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Stamp with Vertical Orange Line (KODAI / EST 1989) */}
      <div className="container-custom mt-2 d-flex justify-content-center justify-content-lg-start">
        <div className="d-inline-flex align-items-center gap-3">
          <span
            aria-hidden="true"
            style={{
              width: '2px',
              height: '58px',
              backgroundColor: 'var(--color-primary-orange)',
              display: 'inline-block',
              flexShrink: 0,
            }}
          />
          <div className="d-flex flex-column text-start" style={{ lineHeight: 1.45 }}>
            <span
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '15px',
                fontWeight: 500,
                letterSpacing: '0.08em',
                color: '#FFFFFF',
              }}
            >
              KODAI
            </span>
            <span
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '15px',
                fontWeight: 500,
                letterSpacing: '0.08em',
                color: 'rgba(255, 255, 255, 0.92)',
              }}
            >
              EST 1989
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
