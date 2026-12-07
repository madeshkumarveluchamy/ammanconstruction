import React from 'react';
import { X, MapPin, Maximize2, Mountain, Clock, CheckCircle2, ArrowRight } from 'lucide-react';

/**
 * Clean architectural case study modal launched from Spotlight or Portfolio Grid cards.
 */
export default function ProjectDetailModal({ project, onClose, onBookSimilar }) {
  if (!project) return null;

  return (
    <div
      className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-3"
      style={{
        backgroundColor: 'rgba(20, 24, 31, 0.78)',
        backdropFilter: 'blur(8px)',
        zIndex: 2050,
        animation: 'fadeIn 0.2s ease-in-out',
        overflowY: 'auto',
      }}
      onClick={onClose}
    >
      <div
        className="bg-white position-relative w-100 my-auto"
        style={{
          maxWidth: '860px',
          borderRadius: '10px',
          maxHeight: '92vh',
          overflowY: 'auto',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.28)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close case study"
          className="btn position-absolute top-0 end-0 m-3 d-flex align-items-center justify-content-center border-0"
          style={{
            width: '38px',
            height: '38px',
            borderRadius: '50%',
            backgroundColor: 'rgba(20, 24, 31, 0.8)',
            color: '#FFFFFF',
            zIndex: 10,
          }}
        >
          <X size={18} />
        </button>

        {/* Top Feature Image */}
        <div className="position-relative" style={{ height: 'clamp(210px, 32vw, 310px)' }}>
          <img
            src={project.image}
            alt={project.alt}
            className="w-100 h-100 object-fit-cover d-block"
          />
          <span
            className="position-absolute bottom-0 start-0 m-3 px-3 py-1 rounded-1 text-uppercase fw-bold"
            style={{
              backgroundColor: 'var(--color-primary-orange)',
              color: '#FFFFFF',
              fontFamily: 'var(--font-body)',
              fontSize: '10.5px',
              letterSpacing: '0.09em',
            }}
          >
            {project.category} • {project.status}
          </span>
        </div>

        {/* Body */}
        <div className="p-4 p-md-5 mobile-center-content text-center text-lg-start">
          <h3
            className="fw-bold text-uppercase mb-2"
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'clamp(1.25rem, 2.2vw, 1.7rem)',
              lineHeight: 1.25,
              color: '#111827',
            }}
          >
            {project.title}
          </h3>

          <p
            className="mb-4 mx-auto mx-lg-0"
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '14.5px',
              lineHeight: 1.7,
              color: '#4B5563',
            }}
          >
            {project.summary}
          </p>

          {/* 4 Metric Chips */}
          <div className="row g-2 g-sm-3 mb-4">
            <div className="col-6 col-md-3">
              <div className="p-3 rounded-2 h-100" style={{ backgroundColor: '#FBF8F3' }}>
                <div className="d-flex align-items-center justify-content-center justify-content-lg-start gap-1 mb-1">
                  <MapPin size={13} color="#FC3F04" />
                  <span className="text-uppercase fw-bold" style={{ fontSize: '10px', color: '#6B7280' }}>
                    Location
                  </span>
                </div>
                <span className="fw-semibold d-block" style={{ fontSize: '13px', color: '#111827' }}>
                  {project.location}
                </span>
              </div>
            </div>

            <div className="col-6 col-md-3">
              <div className="p-3 rounded-2 h-100" style={{ backgroundColor: '#FBF8F3' }}>
                <div className="d-flex align-items-center justify-content-center justify-content-lg-start gap-1 mb-1">
                  <Maximize2 size={13} color="#FC3F04" />
                  <span className="text-uppercase fw-bold" style={{ fontSize: '10px', color: '#6B7280' }}>
                    Scale
                  </span>
                </div>
                <span className="fw-semibold d-block" style={{ fontSize: '13px', color: '#111827' }}>
                  {project.area}
                </span>
              </div>
            </div>

            <div className="col-6 col-md-3">
              <div className="p-3 rounded-2 h-100" style={{ backgroundColor: '#FBF8F3' }}>
                <div className="d-flex align-items-center justify-content-center justify-content-lg-start gap-1 mb-1">
                  <Mountain size={13} color="#FC3F04" />
                  <span className="text-uppercase fw-bold" style={{ fontSize: '10px', color: '#6B7280' }}>
                    Altitude
                  </span>
                </div>
                <span className="fw-semibold d-block" style={{ fontSize: '13px', color: '#111827' }}>
                  {project.elevation}
                </span>
              </div>
            </div>

            <div className="col-6 col-md-3">
              <div className="p-3 rounded-2 h-100" style={{ backgroundColor: '#FBF8F3' }}>
                <div className="d-flex align-items-center justify-content-center justify-content-lg-start gap-1 mb-1">
                  <Clock size={13} color="#FC3F04" />
                  <span className="text-uppercase fw-bold" style={{ fontSize: '10px', color: '#6B7280' }}>
                    Delivered
                  </span>
                </div>
                <span className="fw-semibold d-block" style={{ fontSize: '13px', color: '#111827' }}>
                  {project.duration}
                </span>
              </div>
            </div>
          </div>

          {/* Site Challenge & Engineering Solution */}
          <div className="row g-3 mb-4">
            <div className="col-12 col-md-6">
              <div
                className="p-3 rounded-2 h-100"
                style={{ border: '1px solid rgba(20, 24, 31, 0.08)' }}
              >
                <span
                  className="d-block text-uppercase fw-bold mb-1"
                  style={{ fontSize: '11px', letterSpacing: '0.07em', color: '#111827' }}
                >
                  TERRAIN CHALLENGE
                </span>
                <p className="mb-0" style={{ fontSize: '13.5px', lineHeight: 1.6, color: '#4B5563' }}>
                  {project.challenge}
                </p>
              </div>
            </div>

            <div className="col-12 col-md-6">
              <div
                className="p-3 rounded-2 h-100"
                style={{ border: '1px solid rgba(252, 63, 4, 0.22)', backgroundColor: 'rgba(252, 63, 4, 0.03)' }}
              >
                <span
                  className="d-block text-uppercase fw-bold mb-1"
                  style={{ fontSize: '11px', letterSpacing: '0.07em', color: '#FC3F04' }}
                >
                  STRUCTURAL SOLUTION
                </span>
                <p className="mb-0" style={{ fontSize: '13.5px', lineHeight: 1.6, color: '#374151' }}>
                  {project.solution}
                </p>
              </div>
            </div>
          </div>

          {/* Engineering Highlights */}
          <div className="mb-4">
            <span
              className="d-block text-uppercase fw-bold mb-2"
              style={{ fontSize: '11px', letterSpacing: '0.07em', color: '#111827' }}
            >
              KEY ARCHITECTURAL HIGHLIGHTS
            </span>
            <div className="row g-2">
              {project.highlights.map((item, idx) => (
                <div key={idx} className="col-12 col-sm-6">
                  <div className="d-flex align-items-center align-items-lg-start justify-content-center justify-content-lg-start gap-2">
                    <CheckCircle2 size={15} color="#FC3F04" className="flex-shrink-0" style={{ marginTop: '2px' }} />
                    <span style={{ fontSize: '13px', color: '#374151', lineHeight: 1.45 }}>{item}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Actions */}
          <div className="d-flex flex-wrap align-items-center justify-content-center justify-content-lg-start gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                onClose();
                onBookSimilar && onBookSimilar(project.serviceType);
              }}
              className="btn-brand-orange text-uppercase d-inline-flex align-items-center gap-2"
              style={{
                padding: '11px 24px',
                borderRadius: '4px',
                fontSize: '12px',
                letterSpacing: '0.07em',
              }}
            >
              <span>CONSULT FOR SIMILAR PROJECT</span>
              <ArrowRight size={14} strokeWidth={2.2} />
            </button>

            <button
              type="button"
              onClick={onClose}
              className="btn border-0 fw-bold text-uppercase"
              style={{
                backgroundColor: '#F3F1EC',
                color: '#14181F',
                padding: '11px 22px',
                borderRadius: '4px',
                fontSize: '12px',
                letterSpacing: '0.07em',
              }}
            >
              BACK TO PORTFOLIO
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
