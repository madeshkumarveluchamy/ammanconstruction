import React, { useState, useEffect, useRef } from 'react';
import { RollingDigit } from '../RollingDigit';

const statsData = [
  { value: '37', suffix: '+', label: 'years of\nExperience', direction: 'up', delay: 0.08 },
  { value: '50', suffix: '+', label: 'Projects\nCompleted', direction: 'down', delay: 0.2 },
  { value: '5.2', suffix: 'Million', label: 'Sq.Ft.\nDelivered', direction: 'up', delay: 0.32, isMillion: true },
  { value: '99', suffix: '%', label: 'Client\nSatisfaction', direction: 'down', delay: 0.44 },
];

/**
 * Clean 4-column counter strip rendered directly on the warm sand background.
 */
export default function AboutStats() {
  const [isAnimated, setIsAnimated] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsAnimated(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    const fallback = setTimeout(() => setIsAnimated(true), 500);

    return () => {
      observer.disconnect();
      clearTimeout(fallback);
    };
  }, []);

  const handleReplay = () => {
    setIsAnimated(false);
    setTimeout(() => setIsAnimated(true), 60);
  };

  return (
    <section
      ref={sectionRef}
      style={{
        backgroundColor: 'var(--color-bg-sand)',
        padding: 'clamp(28px, 4vw, 56px) 0',
      }}
    >
      <div className="container-custom">
        <div
          className="row g-4 text-center align-items-center justify-content-center"
          onClick={handleReplay}
          title="Click to replay counter animation"
          style={{ cursor: 'pointer' }}
        >
          {statsData.map((stat, index) => {
            const chars = stat.value.split('');
            let numericDigitIdx = 0;
            return (
              <div key={index} className="col-6 col-md-3 d-flex flex-column align-items-center">
                <div
                  className="fw-bold mb-1 d-inline-flex flex-wrap align-items-baseline justify-content-center"
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: 'clamp(1.7rem, 3.8vw, 3.25rem)',
                    lineHeight: 1.1,
                    color: '#000000',
                    letterSpacing: '-0.02em',
                  }}
                >
                  {chars.map((char, idx) => {
                    if (!isNaN(parseInt(char, 10))) {
                      const digitDirection =
                        numericDigitIdx % 2 === 0
                          ? stat.direction
                          : stat.direction === 'up'
                            ? 'down'
                            : 'up';
                      numericDigitIdx += 1;

                      return (
                        <RollingDigit
                          key={idx}
                          target={parseInt(char, 10)}
                          direction={digitDirection}
                          isAnimated={isAnimated}
                          delay={stat.delay}
                          duration={2.0}
                        />
                      );
                    }
                    return (
                      <span key={idx} style={{ padding: '0 1px' }}>
                        {char}
                      </span>
                    );
                  })}
                  {stat.isMillion ? (
                    <span
                      className="ms-1 ms-sm-2 fw-normal"
                      style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: 'clamp(0.9rem, 1.8vw, 1.45rem)',
                        color: '#14181F',
                      }}
                    >
                      {stat.suffix}
                    </span>
                  ) : (
                    <span style={{ marginLeft: '1px' }}>{stat.suffix}</span>
                  )}
                </div>

                <div
                  className="fw-normal text-center"
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '15px',
                    lineHeight: 1.38,
                    color: '#374151',
                    whiteSpace: 'pre-line',
                    marginTop: '4px',
                  }}
                >
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
