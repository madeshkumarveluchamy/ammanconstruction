import React, { useState, useRef, useEffect } from 'react';
import { PenLine, ArrowRight, ShieldCheck } from 'lucide-react';

const initialForm = {
  fullName: '',
  phone: '',
  email: '',
  service: '',
  plotLocation: '',
  budget: '₹1.00 Crore - ₹2.50 Crores',
  description: '',
};

/**
 * Architectural Enquiry card: left narrative + Kodaikanal location map,
 * right multi-field project enquiry form.
 */
export default function ContactEnquiry() {
  const [formData, setFormData] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const updateField = (key, value) => {
    if (submitted) setSubmitted(false);
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.phone.trim() || !formData.service || !formData.plotLocation) {
      return;
    }
    setSubmitted(true);
    setFormData(initialForm);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setSubmitted(false);
    }, 6000);
  };

  const labelStyle = {
    fontFamily: 'var(--font-body)',
    fontSize: '11px',
    fontWeight: 700,
    letterSpacing: '0.06em',
    color: '#14181F',
    textTransform: 'uppercase',
    marginBottom: '8px',
    display: 'block',
  };

  const fieldStyle = {
    fontFamily: 'var(--font-body)',
    fontSize: '14px',
    backgroundColor: '#F3F1EC',
    border: '1px solid transparent',
    borderRadius: '3px',
    padding: '12px 14px',
    color: '#14181F',
    width: '100%',
  };

  return (
    <section
      id="enquiry"
      style={{
        backgroundColor: 'var(--color-bg-sand)',
        padding: 'clamp(20px, 3.5vw, 40px) 0 clamp(44px, 5.5vw, 72px)',
      }}
    >
      <div className="container-custom">
        <div
          className="bg-white"
          style={{
            borderRadius: '6px',
            padding: 'clamp(24px, 4.5vw, 52px)',
            boxShadow: '0 6px 24px rgba(20, 24, 31, 0.04)',
          }}
        >
          <div className="row g-4 g-lg-5 align-items-stretch">
            {/* Left Column: Heading, Copy & Kodaikanal Map */}
            <div className="col-12 col-lg-5 d-flex flex-column mobile-center-content text-center text-lg-start">
              <div>
                {/* Subheading with bottom orange line matching Home & FAQ style */}
                <div className="d-inline-flex flex-column align-items-center align-items-lg-start mb-3">
                  <span className="section-tag d-inline-flex align-items-center gap-2 mb-0">
                    <PenLine size={15} color="#FC3F04" strokeWidth={2.2} />
                    <span>Direct Hillside Consultation</span>
                  </span>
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

                {/* Bauhaus Title (scaled slightly smaller to balance 2-column form height) */}
                <h2
                  className="section-title mb-3"
                  style={{
                    fontSize: 'clamp(1.55rem, 2.5vw, 2.25rem)',
                    lineHeight: 1.18,
                  }}
                >
                  SEND AN ARCHITECTURAL
                  <br />
                  <span className="text-orange">ENQUIRY</span>
                </h2>

                <p
                  className="section-description mb-4 mx-auto mx-lg-0"
                  style={{
                    color: '#4B5563',
                    fontSize: '14.5px',
                    lineHeight: 1.65,
                    maxWidth: '420px',
                  }}
                >
                  Fill in your details below. Our chief civil engineers will review your site specifications and connect with you within 24 hours.
                </p>
              </div>

              {/* Embedded Kodaikanal Map — stretches to match form bottom height */}
              <div
                id="enquiry-map"
                className="w-100 overflow-hidden flex-grow-1 d-flex"
                style={{
                  borderRadius: '4px',
                  border: '1px solid #E5E7EB',
                  backgroundColor: '#DDECD7',
                  minHeight: '260px',
                }}
              >
                <iframe
                  title="The Amman Constructions Kodaikanal Location Map"
                  src="https://maps.google.com/maps?q=Kodaikanal,%20Tamil%20Nadu%20624101&t=&z=12&ie=UTF8&iwloc=&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  style={{
                    width: '100%',
                    height: '100%',
                    minHeight: '260px',
                    flex: 1,
                    border: 0,
                    display: 'block',
                  }}
                />
              </div>
            </div>

            {/* Right Column: Enquiry Form */}
            <div className="col-12 col-lg-7 d-flex flex-column mobile-center-content">
              <form onSubmit={handleSubmit} className="h-100 d-flex flex-column justify-content-between text-center text-lg-start">
                  <div className="row g-3 g-md-4">
                    {/* Full Name */}
                    <div className="col-12 col-md-6">
                      <label htmlFor="contact-full-name" style={labelStyle}>
                        FULL NAME <span style={{ color: '#FC3F04' }}>*</span>
                      </label>
                      <input
                        id="contact-full-name"
                        type="text"
                        required
                        placeholder="e.g. Ramesh Kumar"
                        value={formData.fullName}
                        onChange={(e) => updateField('fullName', e.target.value)}
                        className="form-control shadow-none contact-field"
                        style={fieldStyle}
                      />
                    </div>

                    {/* Phone Number */}
                    <div className="col-12 col-md-6">
                      <label htmlFor="contact-phone" style={labelStyle}>
                        PHONE NUMBER <span style={{ color: '#FC3F04' }}>*</span>
                      </label>
                      <div
                        className="d-flex align-items-center"
                        style={{
                          backgroundColor: '#F3F1EC',
                          borderRadius: '3px',
                          padding: '0 14px',
                        }}
                      >
                        <span
                          style={{
                            fontFamily: 'var(--font-body)',
                            fontSize: '14px',
                            color: '#4B5563',
                            paddingRight: '12px',
                            borderRight: '1px solid #DCD7CE',
                            marginRight: '12px',
                            flexShrink: 0,
                          }}
                        >
                          +91
                        </span>
                        <input
                          id="contact-phone"
                          type="tel"
                          required
                          placeholder="98765 43210"
                          value={formData.phone}
                          onChange={(e) => updateField('phone', e.target.value)}
                          className="form-control border-0 bg-transparent shadow-none px-0 contact-field"
                          style={{
                            fontFamily: 'var(--font-body)',
                            fontSize: '14px',
                            padding: '12px 0',
                            color: '#14181F',
                          }}
                        />
                      </div>
                    </div>

                    {/* Email Address */}
                    <div className="col-12 col-md-6">
                      <label htmlFor="contact-email" style={labelStyle}>
                        EMAIL ADDRESS{' '}
                        <span style={{ fontWeight: 400, textTransform: 'lowercase', color: '#6B7280' }}>
                          (optional)
                        </span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        placeholder="ramesh@example.com"
                        value={formData.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        className="form-control shadow-none contact-field"
                        style={fieldStyle}
                      />
                    </div>

                    {/* Service Required */}
                    <div className="col-12 col-md-6">
                      <label htmlFor="contact-service" style={labelStyle}>
                        SERVICE REQUIRED <span style={{ color: '#FC3F04' }}>*</span>
                      </label>
                      <select
                        id="contact-service"
                        required
                        value={formData.service}
                        onChange={(e) => updateField('service', e.target.value)}
                        className="form-select shadow-none contact-field"
                        style={fieldStyle}
                      >
                        <option value="" disabled>
                          Select Highland Service
                        </option>
                        <option value="Residential Construction">Residential Construction</option>
                        <option value="Commercial Construction">Commercial Construction</option>
                        <option value="Institutional Buildings">Institutional Buildings</option>
                        <option value="Turnkey Solutions">Turnkey Solutions</option>
                        <option value="Resorts & Hospitality">Resorts &amp; Hospitality</option>
                        <option value="Renovation & Remodeling">Renovation &amp; Remodeling</option>
                        <option value="Infrastructure Development">Infrastructure Development</option>
                      </select>
                    </div>

                    {/* Plot Location */}
                    <div className="col-12 col-md-6">
                      <label htmlFor="contact-location" style={labelStyle}>
                        PLOT LOCATION IN KODAIKANAL <span style={{ color: '#FC3F04' }}>*</span>
                      </label>
                      <select
                        id="contact-location"
                        required
                        value={formData.plotLocation}
                        onChange={(e) => updateField('plotLocation', e.target.value)}
                        className="form-select shadow-none contact-field"
                        style={fieldStyle}
                      >
                        <option value="" disabled>
                          Select Region / Road
                        </option>
                        <option value="Observatory Road">Observatory Road</option>
                        <option value="Club Road / Seven Roads Junction">Club Road / Seven Roads Junction</option>
                        <option value="Kodaikanal Lake">Kodaikanal Lake</option>
                        <option value="Coaker's Walk">Coaker&apos;s Walk</option>
                        <option value="Bryant Park">Bryant Park</option>
                        <option value="Kurinji Andavar Temple">Kurinji Andavar Temple</option>
                        <option value="Vilpatti">Vilpatti</option>
                        <option value="Poombarai">Poombarai</option>
                        <option value="Periyakulam Road">Periyakulam Road</option>
                        <option value="Mannavanur">Mannavanur</option>
                        <option value="Other Kodaikanal Area">Other Kodaikanal Area</option>
                      </select>
                    </div>

                    {/* Anticipated Budget Range */}
                    <div className="col-12 col-md-6">
                      <label htmlFor="contact-budget" style={labelStyle}>
                        ANTICIPATED BUDGET RANGE
                      </label>
                      <select
                        id="contact-budget"
                        value={formData.budget}
                        onChange={(e) => updateField('budget', e.target.value)}
                        className="form-select shadow-none contact-field"
                        style={fieldStyle}
                      >
                        <option value="₹1.00 Crore - ₹2.50 Crores">₹1.00 Crore - ₹2.50 Crores</option>
                        <option value="₹50 Lakhs - ₹1.00 Crore">₹50 Lakhs - ₹1.00 Crore</option>
                        <option value="₹2.50 Crores - ₹5.00 Crores">₹2.50 Crores - ₹5.00 Crores</option>
                        <option value="Above ₹5.00 Crores">Above ₹5.00 Crores</option>
                        <option value="Commercial / Institutional Tender">Commercial / Institutional Tender</option>
                      </select>
                    </div>

                    {/* Project Description */}
                    <div className="col-12">
                      <label htmlFor="contact-description" style={labelStyle}>
                        PROJECT DESCRIPTION &amp; HILL SITE CONDITIONS
                      </label>
                      <textarea
                        id="contact-description"
                        rows={4}
                        placeholder="Tell us about your slope gradient, plot size (cents/acres), stone preferences, and projected timeline..."
                        value={formData.description}
                        onChange={(e) => updateField('description', e.target.value)}
                        className="form-control shadow-none contact-field"
                        style={{
                          ...fieldStyle,
                          resize: 'vertical',
                        }}
                      />
                    </div>
                  </div>

                  {/* Submit Button & Post-Submit Confirmation */}
                  <div className="d-flex flex-column flex-sm-row align-items-center justify-content-center justify-content-lg-start gap-3 mt-4 pt-1">
                    <button
                      type="submit"
                      className="btn-brand-orange text-uppercase d-inline-flex align-items-center justify-content-center gap-3 flex-shrink-0"
                      style={{
                        padding: '13px 26px',
                        borderRadius: '4px',
                        fontSize: '12px',
                        letterSpacing: '0.07em',
                        lineHeight: 1.3,
                      }}
                    >
                      <span className="text-center text-sm-start">
                        SEND
                        <br />
                        ENQUIRY
                      </span>
                      <ArrowRight size={15} strokeWidth={2.2} />
                    </button>

                    {submitted && (
                      <div
                        role="status"
                        aria-live="polite"
                        className="d-flex align-items-center justify-content-center justify-content-lg-start gap-2 text-center text-sm-start px-3 py-2 rounded-1"
                        style={{
                          backgroundColor: 'rgba(252, 63, 4, 0.08)',
                          border: '1px solid rgba(252, 63, 4, 0.25)',
                          animation: 'fadeIn 0.25s ease-in-out',
                        }}
                      >
                        <ShieldCheck size={18} color="#FC3F04" className="flex-shrink-0" />
                        <span
                          style={{
                            fontFamily: 'var(--font-body)',
                            fontSize: '12.5px',
                            lineHeight: 1.45,
                            color: '#4B5563',
                            maxWidth: '300px',
                          }}
                        >
                          <strong style={{ color: '#111827' }}>Thank you!</strong> Your data is strictly kept confidential by our estate registry.
                        </span>
                      </div>
                    )}
                  </div>
                </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
