import React, { useEffect, useRef } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

const reviews = [
  {
    id: 1,
    name: 'Ramesh Kumar',
    location: 'Kodaikanal, TN',
    avatar: '/assets/reviewer-avatar.webp',
    text: 'Amman Constructions delivered excellent quality with great attention to detail. The entire process was smooth, and the final result exceeded our expectations. Their team was professional, punctual, and highly skilled in every aspect of construction.',
  },
  {
    id: 2,
    name: 'Priya Sundaram',
    location: 'Kodaikanal, TN',
    avatar: '/assets/reviewer-avatar.webp',
    text: 'We trusted Amman Constructions to build our dream hill villa, and they delivered beyond imagination. The craftsmanship, material quality, and attention to Vastu principles were exceptional. Highly recommend them to anyone in Kodaikanal.',
  },
  {
    id: 3,
    name: 'Arun Balaguru',
    location: 'Coimbatore, TN',
    avatar: '/assets/reviewer-avatar.webp',
    text: 'The team at Amman Constructions demonstrated unparalleled integrity throughout our project. Every milestone was met on time, and the communication was transparent from start to finish. A truly trustworthy construction partner.',
  },
  {
    id: 4,
    name: 'Meera Krishnan',
    location: 'Chennai, TN',
    avatar: '/assets/reviewer-avatar.webp',
    text: 'Our holiday home in Kodaikanal was beautifully crafted by Amman Constructions. The sustainable design principles they follow blend perfectly with the natural surroundings. 37 years of expertise really shows in every detail of the finished space.',
  },
];

// Duplicate list once so the horizontal marquee loops seamlessly with zero jump
const marqueeReviews = [...reviews, ...reviews];

function StarRating() {
  return (
    <div className="d-flex align-items-center justify-content-center justify-content-lg-start gap-1 mb-3">
      {[...Array(5)].map((_, i) => (
        <Star key={i} size={18} fill="#F59E0B" stroke="#F59E0B" />
      ))}
    </div>
  );
}

/**
 * Continuous right-to-left train-motion testimonials track.
 * Smoothly glides via requestAnimationFrame, pauses immediately when hovering
 * over any review card, and automatically resumes when the cursor leaves.
 */
export default function Testimonials() {
  const trackRef = useRef(null);
  const offsetRef = useRef(0);
  const targetNudgeRef = useRef(0);
  const isPausedRef = useRef(false);
  const lastTimeRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    const speedPxPerSec = 52; // Smooth, comfortable continuous train speed

    const step = (timestamp) => {
      if (lastTimeRef.current === null) {
        lastTimeRef.current = timestamp;
      }
      const dt = Math.min((timestamp - lastTimeRef.current) / 1000, 0.05);
      lastTimeRef.current = timestamp;

      const track = trackRef.current;
      if (track) {
        const halfWidth = track.scrollWidth / 2;

        if (!isPausedRef.current) {
          offsetRef.current -= speedPxPerSec * dt;
        }

        // Smoothly apply any manual arrow step nudges
        if (Math.abs(targetNudgeRef.current) > 0.4) {
          const delta = targetNudgeRef.current * 0.14;
          offsetRef.current += delta;
          targetNudgeRef.current -= delta;
        } else if (targetNudgeRef.current !== 0) {
          offsetRef.current += targetNudgeRef.current;
          targetNudgeRef.current = 0;
        }

        // Seamless infinite loop wrapping
        if (halfWidth > 0) {
          while (offsetRef.current <= -halfWidth) {
            offsetRef.current += halfWidth;
          }
          while (offsetRef.current > 0) {
            offsetRef.current -= halfWidth;
          }
        }

        track.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
      }

      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const nudgeByCard = (direction) => {
    const track = trackRef.current;
    const firstCard = track?.firstElementChild;
    const stepSize = firstCard ? firstCard.getBoundingClientRect().width + 24 : 360;
    targetNudgeRef.current += direction === 'next' ? -stepSize : stepSize;
  };

  const handleCardEnter = () => {
    isPausedRef.current = true;
  };

  const handleCardLeave = () => {
    isPausedRef.current = false;
  };

  return (
    <section
      id="reviews"
      className="section-py"
      style={{ backgroundColor: 'var(--color-bg-sand)', overflow: 'hidden' }}
    >
      <div className="container-custom">
        {/* Centered Header */}
        <div className="text-center mb-4 mb-lg-5">
          <span className="section-tag d-block">Reviews</span>
          <h2 className="section-title mb-3">
            WHAT OUR <span className="text-orange">CLIENTS SAY</span>
          </h2>
          <p
            className="section-description mx-auto text-center"
            style={{ maxWidth: '660px' }}
          >
            Trusted by homeowners and developers across Kodaikanal for over 37 years of exceptional craftsmanship.
          </p>
        </div>

        {/* Continuous Right-to-Left Train Marquee Viewport */}
        <div className="testimonials-marquee-viewport">
          <div ref={trackRef} className="testimonials-marquee-track">
            {marqueeReviews.map((item, idx) => (
              <div key={`${item.id}-${idx}`} className="testimonials-marquee-item">
                <div
                  className="review-card text-center text-lg-start"
                  onMouseEnter={handleCardEnter}
                  onMouseLeave={handleCardLeave}
                  onTouchStart={handleCardEnter}
                  onTouchEnd={handleCardLeave}
                  style={{
                    backgroundColor: '#FFFFFF',
                    borderRadius: '12px',
                    boxShadow: '0 8px 24px rgba(20, 24, 31, 0.06)',
                    border: '1px solid rgba(20, 24, 31, 0.05)',
                    padding: 'clamp(22px, 2.8vw, 28px)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    height: '100%',
                    minHeight: '268px',
                    transition: 'transform 0.28s ease, box-shadow 0.28s ease',
                  }}
                >
                  <div>
                    <StarRating />
                    <p
                      style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: '14.5px',
                        lineHeight: 1.72,
                        color: '#4B5563',
                        marginBottom: '20px',
                      }}
                    >
                      {item.text}
                    </p>
                  </div>

                  <div
                    className="d-flex flex-column flex-lg-row align-items-center justify-content-center justify-content-lg-start gap-2 gap-lg-3 pt-3"
                    style={{ borderTop: '1px solid rgba(0, 0, 0, 0.06)' }}
                  >
                    <div
                      style={{
                        width: '46px',
                        height: '46px',
                        borderRadius: '50%',
                        overflow: 'hidden',
                        flexShrink: 0,
                        border: '1.5px solid #FC3F04',
                      }}
                    >
                      <img
                        src={item.avatar}
                        alt={item.name}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    </div>
                    <div>
                      <h4
                        style={{
                          fontFamily: 'var(--font-body)',
                          fontSize: '15px',
                          fontWeight: 700,
                          color: '#14181F',
                          margin: 0,
                        }}
                      >
                        {item.name}
                      </h4>
                      <span
                        style={{
                          fontFamily: 'var(--font-body)',
                          fontSize: '13px',
                          color: '#6B7280',
                        }}
                      >
                        {item.location}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Manual Prev / Next Step Controls */}
        <div className="d-flex align-items-center justify-content-center gap-3 mt-4">
          <button
            type="button"
            onClick={() => nudgeByCard('prev')}
            aria-label="Scroll reviews left"
            className="testimonials-nav-btn"
          >
            <ChevronLeft size={20} />
          </button>

          <button
            type="button"
            onClick={() => nudgeByCard('next')}
            aria-label="Scroll reviews right"
            className="testimonials-nav-btn"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
