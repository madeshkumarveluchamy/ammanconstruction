import React from 'react';

const teamMembers = [
  { id: 1, image: '/assets/about%20team%201.webp', alt: 'Amman Constructions Architecture Lead' },
  { id: 2, image: '/assets/about%20team%202.webp', alt: 'Amman Constructions Structural Engineer' },
  { id: 3, image: '/assets/about%20team%203.webp', alt: 'Amman Constructions Project Director' },
  { id: 4, image: '/assets/about%20team%204.webp', alt: 'Amman Constructions Design Specialist' },
  { id: 5, image: '/assets/about%20team%205.webp', alt: 'Amman Constructions Client Relations Lead' },
];

/**
 * "Team section" inside a white rounded container featuring a 5-card portrait grid.
 */
export default function AboutTeam() {
  return (
    <section
      id="team"
      style={{
        backgroundColor: 'var(--color-bg-sand)',
        padding: 'clamp(40px, 5vw, 72px) 0',
      }}
    >
      <div className="container-custom">
        {/* Top Tag Above White Card */}
        <div className="mb-3 mb-lg-4 mobile-center-content text-center text-lg-start">
          <span className="section-tag with-line mb-0">Our Team</span>
        </div>

        <div
          className="bg-white"
          style={{
            borderRadius: '10px',
            padding: 'clamp(24px, 4vw, 48px)',
            boxShadow: '0 6px 24px rgba(20, 24, 31, 0.04)',
          }}
        >
          {/* Header */}
          <div className="mb-4 pb-1 text-center text-lg-start mobile-center-content">
            <h2
              className="title-bauhaus mb-2"
              style={{
                fontFamily: 'var(--font-bauhaus)',
                fontSize: 'clamp(1.85rem, 3.6vw, 2.75rem)',
                lineHeight: 1.15,
                color: 'var(--color-text-dark)',
              }}
            >
              Hands behind <span style={{ color: 'var(--color-primary-orange)' }}>the work</span>
            </h2>
            <p
              className="section-description mx-auto mx-lg-0"
              style={{
                maxWidth: '500px',
                fontSize: '14.5px',
                lineHeight: 1.65,
                color: '#4B5563',
              }}
            >
              We curate an exclusive portfolio of residential and commercial spaces. Each property is carefully vetted to guarantee prime locations and lasting value.
            </p>
          </div>

          {/* 5 Portrait Cards */}
          <div className="about-team-grid">
            {teamMembers.map((member) => (
              <div
                key={member.id}
                className="about-team-card overflow-hidden"
                style={{
                  borderRadius: '8px',
                  aspectRatio: '3 / 3.7',
                  backgroundColor: '#F3ECE4',
                }}
              >
                <img
                  src={member.image}
                  alt={member.alt}
                  className="w-100 h-100 d-block"
                  style={{
                    objectFit: 'cover',
                    objectPosition: 'top center',
                    transition: 'transform 0.4s ease',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.04)')}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
