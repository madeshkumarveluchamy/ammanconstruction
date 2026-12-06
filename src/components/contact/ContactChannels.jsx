import React from 'react';
import { Phone, MessageSquare, Mail, MapPin, ArrowRight, ExternalLink, ArrowDown } from 'lucide-react';

const channels = [
  {
    id: 'telephone',
    icon: Phone,
    iconBg: 'rgba(252, 63, 4, 0.08)',
    iconColor: '#FC3F04',
    eyebrow: 'DIRECT TELEPHONE',
    title: '+91 90876 54321',
    description: 'Mon - Sat, 9:00 AM to 6:30 PM for instant project intake.',
    ctaLabel: 'TAP TO CALL',
    ctaColor: '#FC3F04',
    ctaIcon: ArrowRight,
    href: 'tel:+919087654321',
  },
  {
    id: 'whatsapp',
    icon: MessageSquare,
    iconBg: '#E9F2EC',
    iconColor: '#1E4D3B',
    eyebrow: 'INSTANT WHATSAPP',
    title: '+91 90876 54321',
    description: 'Share site videos, plot layouts, and photos for real-time review.',
    ctaLabel: 'CHAT ON WHATSAPP',
    ctaColor: '#14181F',
    ctaIcon: ExternalLink,
    href: 'https://wa.me/919087654321',
    external: true,
  },
  {
    id: 'email',
    icon: Mail,
    iconBg: 'rgba(252, 63, 4, 0.08)',
    iconColor: '#FC3F04',
    eyebrow: 'EMAIL INQUIRIES',
    title: 'theammanconstruction@gmail.com',
    description: 'Send RFPs, structural drawings, and commercial tenders.',
    ctaLabel: 'SEND EMAIL',
    ctaColor: '#FC3F04',
    ctaIcon: ArrowRight,
    href: 'mailto:theammanconstruction@gmail.com',
    isEmail: true,
  },
  {
    id: 'studio',
    icon: MapPin,
    iconBg: 'rgba(252, 63, 4, 0.08)',
    iconColor: '#FC3F04',
    eyebrow: 'DESIGN STUDIO',
    title: 'Seven Roads Junction',
    description: 'Club Road, Kodaikanal, Tamil Nadu 624101.',
    ctaLabel: 'VIEW COORDINATES',
    ctaColor: '#FC3F04',
    ctaIcon: ArrowDown,
    scrollTarget: 'enquiry-map',
  },
];

/**
 * 4-card direct contact channel strip (Telephone, WhatsApp, Email, Design Studio).
 */
export default function ContactChannels({ onScrollToMap }) {
  return (
    <section
      id="contact-channels"
      style={{
        backgroundColor: 'var(--color-bg-sand)',
        padding: 'clamp(48px, 6vw, 80px) 0 clamp(24px, 3vw, 40px)',
      }}
    >
      <div className="container-custom">
        <div className="row g-4 align-items-stretch">
          {channels.map((item) => {
            const IconComp = item.icon;
            const CtaIcon = item.ctaIcon;
            return (
              <div key={item.id} className="col-12 col-sm-6 col-xl-3">
                <div
                  className="bg-white h-100 d-flex flex-column justify-content-between align-items-center align-items-lg-start text-center text-lg-start hover-lift"
                  style={{
                    borderRadius: '6px',
                    padding: '28px 24px',
                    boxShadow: '0 4px 18px rgba(20, 24, 31, 0.04)',
                  }}
                >
                  <div className="w-100 d-flex flex-column align-items-center align-items-lg-start">
                    {/* Icon Box */}
                    <div
                      className="d-flex align-items-center justify-content-center mb-4"
                      style={{
                        width: '44px',
                        height: '44px',
                        borderRadius: '6px',
                        backgroundColor: item.iconBg,
                        color: item.iconColor,
                      }}
                    >
                      <IconComp size={20} strokeWidth={2} />
                    </div>

                    {/* Eyebrow */}
                    <span
                      className="d-block text-uppercase fw-semibold mb-2"
                      style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: '11px',
                        letterSpacing: '0.07em',
                        color: '#4B5563',
                      }}
                    >
                      {item.eyebrow}
                    </span>

                    {/* Primary Value */}
                    <h3
                      className="fw-bold mb-2"
                      style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: item.isEmail ? 'clamp(15px, 1.15vw, 17.5px)' : 'clamp(17px, 1.4vw, 20px)',
                        lineHeight: 1.3,
                        color: '#0F1419',
                        overflowWrap: 'anywhere',
                        wordBreak: 'break-word',
                      }}
                    >
                      {item.title}
                    </h3>

                    {/* Description */}
                    <p
                      className="mb-4"
                      style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: '13.5px',
                        lineHeight: 1.6,
                        color: '#4B5563',
                      }}
                    >
                      {item.description}
                    </p>
                  </div>

                  {/* CTA Link */}
                  {item.scrollTarget ? (
                    <button
                      type="button"
                      onClick={() => onScrollToMap && onScrollToMap(item.scrollTarget)}
                      className="btn btn-link p-0 text-decoration-none d-inline-flex align-items-center justify-content-center justify-content-lg-start gap-2 fw-bold text-uppercase"
                      style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: '12px',
                        letterSpacing: '0.06em',
                        color: item.ctaColor,
                      }}
                    >
                      <span>{item.ctaLabel}</span>
                      <CtaIcon size={14} strokeWidth={2.2} />
                    </button>
                  ) : (
                    <a
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noreferrer' : undefined}
                      className="text-decoration-none d-inline-flex align-items-center justify-content-center justify-content-lg-start gap-2 fw-bold text-uppercase"
                      style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: '12px',
                        letterSpacing: '0.06em',
                        color: item.ctaColor,
                      }}
                    >
                      <span>{item.ctaLabel}</span>
                      <CtaIcon size={14} strokeWidth={2.2} />
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
