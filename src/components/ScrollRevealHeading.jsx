'use client';

import React, { useEffect, useRef } from 'react';

// Start (low-contrast slate #8A94A3) -> End (deep asphalt black #0E1116)
const START_RGB = [138, 148, 163];
const END_RGB = [14, 17, 22];

function lerpColor(t) {
  const clamped = Math.max(0, Math.min(1, t));
  const r = Math.round(START_RGB[0] + (END_RGB[0] - START_RGB[0]) * clamped);
  const g = Math.round(START_RGB[1] + (END_RGB[1] - START_RGB[1]) * clamped);
  const b = Math.round(START_RGB[2] + (END_RGB[2] - START_RGB[2]) * clamped);
  return `rgb(${r}, ${g}, ${b})`;
}

export function ScrollRevealHeading({ before, highlight, after, className = '' }) {
  const headingRef = useRef(null);
  const wordRefs = useRef([]);

  const beforeWords = before.trim().split(/\s+/).filter(Boolean);
  const afterWords = after.trim().split(/\s+/).filter(Boolean);
  const totalWords = beforeWords.length + afterWords.length;

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      wordRefs.current.forEach((el) => {
        if (el) el.style.color = 'rgb(14, 17, 22)';
      });
      return;
    }

    let rafId = null;

    const updateWords = () => {
      const el = headingRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;

      // Progress 0 when heading top sits at 85% viewport height; 1 when it reaches 28%
      const startY = vh * 0.85;
      const endY = vh * 0.28;
      const rawProgress = (startY - rect.top) / (startY - endY);
      const progress = Math.max(0, Math.min(1, rawProgress));

      // Strict one-word-at-a-time left-to-right sequential reveal
      const position = progress * totalWords;

      wordRefs.current.forEach((wordEl, idx) => {
        if (!wordEl) return;
        const localT = position - idx;
        wordEl.style.color = lerpColor(localT);
      });

      rafId = null;
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateWords);
      }
    };

    updateWords();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [totalWords]);

  return (
    <h2 ref={headingRef} className={className}>
      {beforeWords.map((word, idx) => (
        <span
          key={`b-${idx}`}
          ref={(el) => {
            wordRefs.current[idx] = el;
          }}
          style={{ color: 'rgb(138, 148, 163)' }}
        >
          {word}{' '}
        </span>
      ))}
      <span className="text-[#0E1116] font-semibold">{highlight}</span>{' '}
      {afterWords.map((word, idx) => {
        const refIdx = beforeWords.length + idx;
        return (
          <span
            key={`a-${idx}`}
            ref={(el) => {
              wordRefs.current[refIdx] = el;
            }}
            style={{ color: 'rgb(138, 148, 163)' }}
          >
            {word}
            {idx < afterWords.length - 1 ? ' ' : ''}
          </span>
        );
      })}
    </h2>
  );
}
