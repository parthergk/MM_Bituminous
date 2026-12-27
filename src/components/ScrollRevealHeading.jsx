'use client';

import React, { useEffect, useRef } from 'react';

// Pure #0E1116 opacity progression (0.32 -> 1.0) so zero extra slate hex is needed
function opacityFor(t) {
  const clamped = Math.max(0, Math.min(1, t));
  return (0.32 + clamped * 0.68).toFixed(3);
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
        if (el) el.style.opacity = '1';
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
        wordEl.style.opacity = opacityFor(localT);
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
          style={{ color: '#0E1116', opacity: 0.32 }}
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
            style={{ color: '#0E1116', opacity: 0.32 }}
          >
            {word}
            {idx < afterWords.length - 1 ? ' ' : ''}
          </span>
        );
      })}
    </h2>
  );
}
