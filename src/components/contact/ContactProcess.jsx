import React from 'react';
import { Send, Headphones, ClipboardCheck } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: Send,
    title: 'ENQUIRY',
    subtitle: 'SUBMIT YOUR REQUIREMENT',
    description:
      'Fill the enquiry form above or reach us directly on WhatsApp with your plot details, location pin, or basic ideas.',
  },
  {
    number: '02',
    icon: Headphones,
    title: 'CALL WITHIN 24 HOURS',
    subtitle: 'ENGINEER CALLBACK',
    description:
      'Our principal civil engineer calls you to discuss hill gradient, municipal bylaws (HACA rules), and aesthetic preferences.',
  },
  {
    number: '03',
    icon: ClipboardCheck,
    title: 'FREE SITE VISIT & BOQ',
    subtitle: 'DETAILED ESTIMATE',
    description:
      'We physically survey your mountain site, evaluate soil density and retaining wall needs, and hand over a line-by-line itemized quote.',
  },
];

/**
 * "TRANSPARENT HIGHLAND PROTOCOL / WHAT HAPPENS NEXT" 3-step section.
 */
export default function ContactProcess() {
  return (
    <section
      id="contact-process"
      style={{
        backgroundColor: 'var(--color-bg-sand)',
        padding: 'clamp(16px, 3vw, 32px) 0',
      }}
    >
      <div className="container-custom">
        <div
          style={{
            backgroundColor: '#FCF8F4',
            borderRadius: '6px',
            padding: 'clamp(32px, 5vw, 60px) clamp(20px, 4.5vw, 52px)',
          }}
        >
          {/* Centered Header (matches Home .section-tag & .section-title with bottom orange line) */}
          <div className="text-center mb-5">
            <div className="d-inline-flex flex-column align-items-center mb-2">
              <span className="section-tag d-block mb-0">Transparent Highland Protocol</span>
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
              WHAT HAPPENS <span className="text-orange">NEXT</span>
            </h2>

            <p
              className="section-description mx-auto text-center"
              style={{ maxWidth: '620px' }}
            >
              From your first message to boots on your mountain site, we respect your timeline and ensure complete transparency.
            </p>
          </div>

          {/* 3 White Step Cards */}
          <div className="row g-4 align-items-stretch">
            {steps.map((step) => {
              const IconComp = step.icon;
              return (
                <div key={step.number} className="col-12 col-md-4">
                  <div
                    className="bg-white h-100 d-flex flex-column align-items-center align-items-lg-start text-center text-lg-start hover-lift"
                    style={{
                      borderRadius: '6px',
                      padding: '28px 24px',
                      boxShadow: '0 4px 16px rgba(20, 24, 31, 0.03)',
                    }}
                  >
                    {/* Faded Number */}
                    <span
                      className="d-block fw-bold mb-3"
                      style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: '28px',
                        lineHeight: 1,
                        color: '#E7E2DC',
                      }}
                    >
                      {step.number}
                    </span>

                    {/* Tinted Icon Box */}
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

                    {/* Title */}
                    <h3
                      className="fw-bold text-uppercase mb-1"
                      style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: '17px',
                        lineHeight: 1.3,
                        color: '#111827',
                      }}
                    >
                      {step.title}
                    </h3>

                    {/* Subtitle Tag */}
                    <span
                      className="d-block text-uppercase fw-bold mb-3"
                      style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: '11px',
                        letterSpacing: '0.07em',
                        color: 'var(--color-primary-orange)',
                      }}
                    >
                      {step.subtitle}
                    </span>

                    {/* Description */}
                    <p
                      className="mb-0"
                      style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: '13.5px',
                        lineHeight: 1.65,
                        color: '#4B5563',
                      }}
                    >
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
