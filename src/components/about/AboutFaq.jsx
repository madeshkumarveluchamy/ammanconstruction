import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    id: 1,
    question: 'Do you provide customized solutions for different space requirements?',
    answer:
      'Yes. Every home, hill villa, and commercial building is custom-engineered for your plot slope, climate conditions, Vastu alignment, and spatial lifestyle requirements.',
  },
  {
    id: 2,
    question: 'Do you provide customized solutions for different space requirements?',
    answer:
      'From compact hillside cottages to multi-level institutional complexes, our architects and structural engineers tailor floor plans, materials, and finishes to your exact brief.',
  },
  {
    id: 3,
    question: 'How do your products contribute to the "mood" of my home?',
    answer:
      'We pair natural Palani granite, warm seasoned timber, daylight-oriented openings, and thermal insulation so interiors feel serene, warm, and naturally connected to the surrounding hills.',
  },
  {
    id: 4,
    question: 'What sets your interior solutions apart from traditional windows and doors?',
    answer:
      'Our joinery and window systems use seasoned, moisture-resistant hardwoods and weather-sealed framing engineered specifically for Kodaikanal’s mist, heavy monsoons, and cool evenings.',
  },
  {
    id: 5,
    question: 'What kind of maintenance is required ?',
    answer:
      'Minimal seasonal care. Our exterior stone coursing, lime-stabilized plasters, and treated timber finishes are selected to withstand mountain weather with only periodic protective oiling or inspection.',
  },
];

/**
 * Centered FAQ accordion section ("Faq / clarify before you start").
 */
export default function AboutFaq() {
  const [openId, setOpenId] = useState(null);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="section-py"
      style={{ backgroundColor: 'var(--color-bg-sand)' }}
    >
      <div className="container-custom">
        {/* Centered Header (matches Home .section-tag & .section-title) */}
        <div className="text-center mb-5">
          <div className="d-inline-flex flex-column align-items-center mb-2">
            <span className="section-tag d-block mb-0">Faq</span>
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

          <h2 className="section-title mb-0">
            CLARIFY BEFORE <span className="text-orange">YOU START</span>
          </h2>
        </div>

        {/* Accordion List */}
        <div
          className="mx-auto d-flex flex-column"
          style={{
            maxWidth: '920px',
            gap: '14px',
          }}
        >
          {faqs.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="bg-white"
                style={{
                  borderRadius: '4px',
                  boxShadow: '0 2px 10px rgba(20, 24, 31, 0.03)',
                  border: '1px solid rgba(20, 24, 31, 0.04)',
                }}
              >
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  className="w-100 bg-transparent border-0 d-flex align-items-center justify-content-between gap-3 text-center text-lg-start"
                  style={{
                    padding: 'clamp(16px, 2.2vw, 20px) clamp(16px, 2.8vw, 26px)',
                    fontFamily: 'var(--font-body)',
                    fontSize: 'clamp(14.5px, 1.4vw, 17px)',
                    fontWeight: 500,
                    color: '#111827',
                    cursor: 'pointer',
                  }}
                >
                  <span className="flex-grow-1 text-center text-lg-start">{item.question}</span>
                  <span
                    className="d-inline-flex align-items-center justify-content-center flex-shrink-0"
                    style={{ color: '#14181F' }}
                  >
                    {isOpen ? <Minus size={18} strokeWidth={1.75} /> : <Plus size={18} strokeWidth={1.75} />}
                  </span>
                </button>

                {isOpen && (
                  <div
                    className="text-center text-lg-start"
                    style={{
                      padding: '0 clamp(16px, 2.8vw, 26px) clamp(16px, 2.2vw, 20px)',
                      fontFamily: 'var(--font-body)',
                      fontSize: '14.5px',
                      lineHeight: 1.7,
                      color: '#4B5563',
                      animation: 'fadeIn 0.2s ease-in-out',
                    }}
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
