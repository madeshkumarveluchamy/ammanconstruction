import React from 'react';

/**
 * Single rolling digit column that animates vertically ("up" or "down")
 * when scrolled into view.
 */
export function RollingDigit({ target, direction = 'up', isAnimated, delay = 0, duration = 2.2 }) {
  const digitHeight = 1.15; // in em
  const numCycles = 12;
  const digits = [];

  if (direction === 'up') {
    for (let i = 0; i < numCycles; i++) {
      digits.push((i * 3 + 1) % 10);
    }
    digits.push(target);
  } else {
    digits.push(target);
    for (let i = 0; i < numCycles; i++) {
      digits.push(9 - ((i * 3 + 2) % 10));
    }
  }

  const totalDigits = digits.length;
  const finalTranslate = direction === 'up' ? -((totalDigits - 1) * digitHeight) : 0;
  const initialTranslate = direction === 'up' ? 0 : -((totalDigits - 1) * digitHeight);

  return (
    <span
      className="d-inline-block position-relative overflow-hidden align-middle"
      style={{
        height: `${digitHeight}em`,
        lineHeight: `${digitHeight}em`,
        verticalAlign: 'baseline',
      }}
    >
      <span
        className="d-flex flex-column align-items-center"
        style={{
          transform: `translateY(${isAnimated ? finalTranslate : initialTranslate}em)`,
          transition: isAnimated
            ? `transform ${duration}s cubic-bezier(0.12, 0.82, 0.22, 1) ${delay}s`
            : 'none',
          willChange: 'transform',
        }}
      >
        {digits.map((d, idx) => (
          <span
            key={idx}
            style={{
              height: `${digitHeight}em`,
              lineHeight: `${digitHeight}em`,
              display: 'block',
            }}
          >
            {d}
          </span>
        ))}
      </span>
    </span>
  );
}
