'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionLabel from '@/components/ui/SectionLabel';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface PageHeroProps {
  tag: string;
  headline: string;
  description?: string;
}

export default function PageHero({ tag, headline, description }: PageHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const tagRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!headlineRef.current) return;

    const ctx = gsap.context(() => {
      const wordEls = headlineRef.current!.querySelectorAll('.page-word');

      const tl = gsap.timeline({ delay: 0.3 });

      tl.fromTo(
        tagRef.current,
        { y: 15, opacity: 0, filter: 'blur(3px)' },
        { y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.6, ease: 'power3.out' }
      )
      .to(wordEls, {
        y: '0%',
        duration: 1.0,
        stagger: 0.06,
        ease: 'power3.out',
      }, '-=0.3')
      .fromTo(
        lineRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 0.9, ease: 'power3.inOut', transformOrigin: 'left center' },
        '-=0.5'
      );

      if (descRef.current) {
        tl.fromTo(
          descRef.current,
          { y: 25, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' },
          '-=0.4'
        );
      }

      // Scroll-based parallax fade effect
      if (sectionRef.current) {
        gsap.to(sectionRef.current.querySelector('.hero-content'), {
          y: -50,
          opacity: 0.3,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 1,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{
        paddingTop: 'calc(88px + clamp(4rem, 8vw, 8rem))',
        paddingBottom: 'clamp(4rem, 8vw, 7rem)',
        backgroundColor: 'var(--color-cream)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Subtle architecture grid */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.015,
          backgroundImage: `
            linear-gradient(to right, var(--color-charcoal) 1px, transparent 1px),
            linear-gradient(to bottom, var(--color-charcoal) 1px, transparent 1px)
          `,
          backgroundSize: '120px 120px',
          pointerEvents: 'none',
        }}
      />

      {/* Decorative horizontal lines */}
      <div style={{
        position: 'absolute',
        bottom: '15%',
        right: '5%',
        width: 'clamp(80px, 15vw, 200px)',
        height: 1,
        backgroundColor: 'var(--color-divider-strong)',
        opacity: 0.5,
      }} />
      <div style={{
        position: 'absolute',
        bottom: 'calc(15% + 12px)',
        right: '5%',
        width: 'clamp(40px, 8vw, 100px)',
        height: 1,
        backgroundColor: 'var(--color-maroon)',
        opacity: 0.3,
      }} />

      <div className="container-wide hero-content" style={{ position: 'relative', zIndex: 2 }}>
        <div style={{ maxWidth: 800 }}>
          <div ref={tagRef}>
            <SectionLabel>{tag}</SectionLabel>
          </div>
          <h1
            ref={headlineRef}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.5rem, 7vw, 6rem)',
              fontWeight: 800,
              lineHeight: 0.95,
              letterSpacing: '-0.035em',
              color: 'var(--color-charcoal)',
              marginBottom: description ? '2rem' : '0',
            }}
          >
            {headline.split(/\s+/).filter(Boolean).map((w, i) => (
              <span key={i} className="word-overflow">
                <span className="page-word" style={{ display: 'inline-block', transform: 'translateY(110%)', willChange: 'transform' }}>
                  {w}
                </span>
              </span>
            ))}
          </h1>
          <div
            ref={lineRef}
            style={{
              width: 56,
              height: 3,
              backgroundColor: 'var(--color-maroon)',
              marginTop: 'clamp(1.5rem, 3vw, 2.5rem)',
              marginBottom: description ? 'clamp(1.5rem, 3vw, 2rem)' : '0',
            }}
          />
          {description && (
            <p
              ref={descRef}
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'clamp(1rem, 1.3vw, 1.1875rem)',
                lineHeight: 1.8,
                color: 'var(--color-charcoal-muted)',
                maxWidth: 560,
              }}
            >
              {description}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
