'use client';

import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function MarqueeStrip() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const textRef2 = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!textRef.current || !textRef2.current || !containerRef.current) return;

    const ctx = gsap.context(() => {
      // Fade-in reveal on entering viewport
      gsap.fromTo(containerRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1, y: 0,
          duration: 0.8, ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 90%',
            toggleActions: 'play none none none',
          },
        }
      );

      // Create endless marquee loop
      const tl1 = gsap.to(textRef.current, {
        xPercent: -50,
        ease: 'none',
        duration: 30,
        repeat: -1,
      });

      // Secondary row reversed loop
      const tl2 = gsap.to(textRef2.current, {
        xPercent: 50,
        ease: 'none',
        duration: 25,
        repeat: -1,
      });

      // Hover pause interaction
      const container = containerRef.current!;
      const handleMouseEnter = () => {
        gsap.to([tl1, tl2], { timeScale: 0.3, duration: 0.5, ease: 'power2.out' });
      };
      const handleMouseLeave = () => {
        gsap.to([tl1, tl2], { timeScale: 1, duration: 0.5, ease: 'power2.out' });
      };

      container.addEventListener('mouseenter', handleMouseEnter);
      container.addEventListener('mouseleave', handleMouseLeave);

      return () => {
        container.removeEventListener('mouseenter', handleMouseEnter);
        container.removeEventListener('mouseleave', handleMouseLeave);
      };
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const items = [
    'Export Quality',
    '30+ Countries',
    '8 Facilities',
    'Premium Finish',
    'Zero Tolerance',
    'Custom Sizes',
    'Direct from Quarry',
    'Global Standards',
  ];

  // Double items for seamless loop
  const displayItems = [...items, ...items, ...items, ...items];

  return (
    <div
      ref={containerRef}
      style={{
        position: 'relative',
        backgroundColor: 'var(--color-cream)',
        padding: 'clamp(2rem, 4vw, 3rem) 0',
        overflow: 'hidden',
        borderTop: '1px solid var(--color-divider)',
        borderBottom: '1px solid var(--color-divider)',
        cursor: 'default',
      }}
    >
      {/* Edge gradient masks for fade effect */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          bottom: 0,
          width: 'clamp(50px, 10vw, 150px)',
          background: 'linear-gradient(to right, var(--color-cream) 0%, transparent 100%)',
          zIndex: 10,
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          bottom: 0,
          width: 'clamp(50px, 10vw, 150px)',
          background: 'linear-gradient(to left, var(--color-cream) 0%, transparent 100%)',
          zIndex: 10,
          pointerEvents: 'none',
        }}
      />

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {/* Row 1 - Left to Right */}
        <div
          ref={textRef}
          style={{
            display: 'flex',
            width: 'max-content',
            alignItems: 'center',
            gap: 'clamp(2rem, 4vw, 4rem)',
            paddingLeft: 'clamp(2rem, 4vw, 4rem)', // Add buffer at start
          }}
        >
          {displayItems.map((item, i) => (
            <div
              key={`${item}-${i}`}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 'clamp(2rem, 4vw, 4rem)',
                whiteSpace: 'nowrap',
                flexShrink: 0, // CRITICAL: prevents text clipping/squeezing
              }}
            >
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  backgroundColor: 'var(--color-maroon)',
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.5rem, 3.5vw, 3rem)',
                  fontWeight: 800,
                  letterSpacing: '-0.02em',
                  color: 'transparent',
                  WebkitTextStroke: '1px var(--color-charcoal-muted)',
                  textTransform: 'uppercase',
                  flexShrink: 0,
                }}
              >
                {item}
              </span>
            </div>
          ))}
        </div>

        {/* Row 2 - Right to Left */}
        <div
          ref={textRef2}
          style={{
            display: 'flex',
            width: 'max-content',
            alignItems: 'center',
            gap: 'clamp(2rem, 4vw, 4rem)',
            paddingLeft: 'clamp(2rem, 4vw, 4rem)',
            transform: 'translateX(-50%)',
          }}
        >
          {[...displayItems].reverse().map((item, i) => (
            <div
              key={`row2-${item}-${i}`}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 'clamp(2rem, 4vw, 4rem)',
                whiteSpace: 'nowrap',
                flexShrink: 0, // CRITICAL: prevents squeezing
              }}
            >
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  backgroundColor: 'var(--color-divider-strong)',
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.5rem, 3.5vw, 3rem)',
                  fontWeight: 800,
                  letterSpacing: '-0.02em',
                  color: 'var(--color-stone-300)',
                  textTransform: 'uppercase',
                  flexShrink: 0,
                }}
              >
                {item}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
