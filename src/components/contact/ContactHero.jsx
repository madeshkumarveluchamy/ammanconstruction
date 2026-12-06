import React from 'react';

/**
 * Full-screen Contact Page Hero Banner ("DIRECT ESTATE ADVISORY / LET'S BUILD TOGETHER")
 * with KODAI / EST 1989 vertical-line stamp.
 */
export default function ContactHero() {
  return (
    <section
      id="contact-hero"
      className="about-hero-full position-relative text-white d-flex flex-column justify-content-between"
      style={{
        backgroundImage: `linear-gradient(90deg, rgba(14, 18, 23, 0.65) 0%, rgba(14, 18, 23, 0.36) 48%, rgba(14, 18, 23, 0.08) 100%), url('/assets/contact-hero-bg.webp')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center center',
        backgroundRepeat: 'no-repeat',
        paddingTop: 'clamp(110px, 15vh, 145px)',
        paddingBottom: 'clamp(36px, 6vh, 56px)',
      }}
    >
      <div className="container-custom flex-grow-1 d-flex flex-column justify-content-center my-auto">
        <div className="row">
          <div className="col-12 col-lg-8 col-xl-7 text-center text-lg-start mobile-center-content">
            {/* Top Glass Pill Badge */}
            <div className="mb-3 mb-md-4 d-flex justify-content-center justify-content-lg-start">
              <span
                className="d-inline-flex align-items-center px-4 py-1 rounded-1"
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.14)',
                  backdropFilter: 'blur(8px)',
                  border: '1px solid rgba(255, 255, 255, 0.55)',
                  color: '#FFFFFF',
                  fontFamily: 'var(--font-body)',
                  fontSize: 'clamp(11px, 1.5vw, 13.5px)',
                  fontWeight: 600,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                }}
              >
                DIRECT ESTATE ADVISORY
              </span>
            </div>

            {/* Headline in Bauhaus (exact Home Hero typography & color) */}
            <h1
              className="section-title text-uppercase mb-3 mb-md-4"
              style={{
                fontFamily: 'var(--font-bauhaus)',
                fontSize: 'clamp(2.4rem, 4.8vw, 3.375rem)',
                lineHeight: 1.12,
                letterSpacing: '0.02em',
                textShadow: '0 2px 14px rgba(0, 0, 0, 0.45)',
                color: '#FFFFFF',
              }}
            >
              LET&apos;S BUILD
              <br />
              <span style={{ color: 'var(--color-primary-orange)' }}>TOGETHER</span>
            </h1>

            {/* Subtitle */}
            <p
              className="mb-4 mb-lg-5 mx-auto mx-lg-0"
              style={{
                maxWidth: '500px',
                fontSize: 'clamp(0.98rem, 1.45vw, 1.06rem)',
                lineHeight: 1.68,
                fontFamily: 'var(--font-body)',
                color: 'rgba(255, 255, 255, 0.95)',
                textShadow: '0 1px 10px rgba(0, 0, 0, 0.45)',
              }}
            >
              Have an architectural vision or require a certified topographical survey of your mountain property? Connect with our master builders and hill engineers rooted in Kodaikanal since 1989
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Stamp with Vertical Orange Line */}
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
                color: 'rgba(255, 255, 255, 0.94)',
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
