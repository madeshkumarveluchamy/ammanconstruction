import React, { useState, useEffect, useCallback, useRef } from 'react';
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

function StarRating() {
  return (
    <div className="d-flex align-items-center justify-content-center justify-content-lg-start gap-1 mb-3">
      {[...Array(5)].map((_, i) => (
        <Star key={i} size={18} fill="#F59E0B" stroke="#F59E0B" />
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [direction, setDirection] = useState('next');
  const autoIntervalRef = useRef(null);
  const resumeTimeoutRef = useRef(null);

  const goTo = useCallback((idx, dir = 'next') => {
    if (isAnimating) return;
    setIsAnimating(true);
    setDirection(dir);
    setTimeout(() => {
      setActiveIndex(idx);
      setIsAnimating(false);
    }, 320);
  }, [isAnimating]);

  const goPrev = () => {
    const idx = (activeIndex - 1 + reviews.length) % reviews.length;
    goTo(idx, 'prev');
  };

  const goNext = useCallback(() => {
    const idx = (activeIndex + 1) % reviews.length;
    goTo(idx, 'next');
  }, [activeIndex, goTo]);

  // Function to start auto-advance interval
  const startAuto = () => {
    clearInterval(autoIntervalRef.current);
    autoIntervalRef.current = setInterval(() => {
      goNext();
    }, 5000);
  };

  // Auto-advance every 5 seconds
  useEffect(() => {
    startAuto();
    return () => {
      clearInterval(autoIntervalRef.current);
      if (resumeTimeoutRef.current) clearTimeout(resumeTimeoutRef.current);
    };
  }, [goNext]);

  // Pause auto-advance on any user interaction and resume after idle
  const pauseAuto = () => {
    // Clear existing interval
    clearInterval(autoIntervalRef.current);
    // Set a timeout to restart after 5 seconds of no interaction
    if (resumeTimeoutRef.current) clearTimeout(resumeTimeoutRef.current);
    resumeTimeoutRef.current = setTimeout(() => {
      startAuto();
    }, 5000);
  };


  // Visible cards: on desktop show 3, on mobile show 1
  const getVisibleReviews = () => {
    const total = reviews.length;
    return [
      reviews[activeIndex % total],
      reviews[(activeIndex + 1) % total],
      reviews[(activeIndex + 2) % total],
    ];
  };

  const reviewCard = (item, key) => (
    <div
      key={key}
      className="review-card text-center text-lg-start"
      style={{
        backgroundColor: '#FFFFFF',
        borderRadius: '12px',
        boxShadow: '0 8px 24px rgba(20, 24, 31, 0.07)',
        padding: '28px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        height: '100%',
        minHeight: '260px',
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
        style={{ borderTop: '1px solid rgba(0,0,0,0.06)' }}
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
  );

  return (
    <section
      id="reviews"
      className="section-py"
      style={{ backgroundColor: 'var(--color-bg-sand)', overflow: 'hidden' }}
    >
      <div className="container-custom">
        {/* Centered Header */}
        <div className="text-center mb-5">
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

        {/* ── DESKTOP: 3 cards visible ── */}
        <div className="d-none d-lg-block position-relative">
          <div
            className="row g-4"
            style={{
              opacity: isAnimating ? 0 : 1,
              transform: isAnimating
                ? direction === 'next'
                  ? 'translateX(-24px)'
                  : 'translateX(24px)'
                : 'translateX(0)',
              transition: 'opacity 0.32s ease, transform 0.32s ease',
            }}
          >
            {getVisibleReviews().map((item, i) => (
              <div key={`${item.id}-${activeIndex}-${i}`} className="col-lg-4">
                {reviewCard(item, i)}
              </div>
            ))}
          </div>

          {/* Desktop Nav Arrows */}
          <div className="d-flex align-items-center justify-content-center gap-3 mt-5">
            <button
              onClick={goPrev}
              aria-label="Previous reviews"
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                border: '1.5px solid #FC3F04',
                backgroundColor: 'transparent',
                color: '#FC3F04',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#FC3F04';
                e.currentTarget.style.color = '#fff';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.color = '#FC3F04';
              }}
            >
              <ChevronLeft size={20} />
            </button>

            {/* Dot Indicators */}
            <div className="d-flex gap-2">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i, i > activeIndex ? 'next' : 'prev')}
                  aria-label={`Go to review ${i + 1}`}
                  style={{
                    width: i === activeIndex ? '28px' : '8px',
                    height: '8px',
                    borderRadius: '99px',
                    border: 'none',
                    padding: 0,
                    backgroundColor: i === activeIndex ? '#FC3F04' : '#D1C9BF',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                  }}
                />
              ))}
            </div>

            <button
              onClick={goNext}
              aria-label="Next reviews"
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                border: '1.5px solid #FC3F04',
                backgroundColor: 'transparent',
                color: '#FC3F04',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#FC3F04';
                e.currentTarget.style.color = '#fff';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.color = '#FC3F04';
              }}
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* ── MOBILE: 1 card visible, centered ── */}
        <div className="d-lg-none">
          <div
            style={{
              opacity: isAnimating ? 0 : 1,
              transform: isAnimating
                ? direction === 'next'
                  ? 'translateX(-20px)'
                  : 'translateX(20px)'
                : 'translateX(0)',
              transition: 'opacity 0.32s ease, transform 0.32s ease',
              maxWidth: '480px',
              margin: '0 auto',
            }}
          >
            {reviewCard(reviews[activeIndex], activeIndex)}
          </div>

          {/* Mobile Nav */}
          <div className="d-flex align-items-center justify-content-center gap-3 mt-4">
            <button
              onClick={goPrev}
              aria-label="Previous review"
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                border: '1.5px solid #FC3F04',
                backgroundColor: 'transparent',
                color: '#FC3F04',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <ChevronLeft size={18} />
            </button>

            {/* Dots */}
            <div className="d-flex gap-2">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i, i > activeIndex ? 'next' : 'prev')}
                  aria-label={`Review ${i + 1}`}
                  style={{
                    width: i === activeIndex ? '24px' : '8px',
                    height: '8px',
                    borderRadius: '99px',
                    border: 'none',
                    padding: 0,
                    backgroundColor: i === activeIndex ? '#FC3F04' : '#D1C9BF',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                  }}
                />
              ))}
            </div>

            <button
              onClick={goNext}
              aria-label="Next review"
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                border: '1.5px solid #FC3F04',
                backgroundColor: 'transparent',
                color: '#FC3F04',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
