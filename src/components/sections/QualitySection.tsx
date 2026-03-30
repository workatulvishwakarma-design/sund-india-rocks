'use client';

import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import { QUALITY } from '@/lib/constants';
import SectionLabel from '@/components/ui/SectionLabel';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function QualitySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const pillarsRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Heading word reveal with 3D rotation
      if (headingRef.current) {
        const words = headingRef.current.querySelectorAll('.word-reveal');
        gsap.fromTo(words,
          { y: '110%', rotateX: 35, opacity: 0 },
          {
            y: '0%', rotateX: 0, opacity: 1,
            duration: 1.2, stagger: 0.07, ease: 'power4.out',
            scrollTrigger: {
              trigger: headingRef.current,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      // Draw SVG paths on scroll
      if (svgRef.current) {
        const paths = svgRef.current.querySelectorAll('.draw-path');
        paths.forEach((path) => {
          const el = path as SVGPathElement;
          const length = el.getTotalLength();
          gsap.set(el, { strokeDasharray: length, strokeDashoffset: length });
          gsap.to(el, {
            strokeDashoffset: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: svgRef.current,
              start: 'top 70%',
              end: 'bottom 50%',
              scrub: 1,
            },
          });
        });

        const circles = svgRef.current.querySelectorAll('.draw-circle');
        circles.forEach((circle, i) => {
          gsap.fromTo(circle,
            { scale: 0, opacity: 0, transformOrigin: 'center' },
            {
              scale: 1, opacity: 1, duration: 0.5, delay: i * 0.12,
              ease: 'back.out(2)',
              scrollTrigger: { trigger: svgRef.current, start: 'top 65%', toggleActions: 'play none none none' },
            }
          );
        });

        // SVG labels fade in
        const labels = svgRef.current.querySelectorAll('.hud-label');
        labels.forEach((label, i) => {
          gsap.fromTo(label,
            { opacity: 0, y: 8 },
            {
              opacity: 1, y: 0,
              duration: 0.5, delay: 0.4 + i * 0.1,
              ease: 'power3.out',
              scrollTrigger: { trigger: svgRef.current, start: 'top 60%', toggleActions: 'play none none none' },
            }
          );
        });
      }

      // Pillar cards — 3D perspective stagger with depth
      if (pillarsRef.current) {
        const cards = pillarsRef.current.children;
        Array.from(cards).forEach((card, i) => {
          gsap.fromTo(card,
            { y: 60, opacity: 0, rotateX: 8, scale: 0.94 },
            {
              y: 0, opacity: 1, rotateX: 0, scale: 1,
              duration: 0.9, delay: i * 0.1, ease: 'power3.out',
              scrollTrigger: { trigger: pillarsRef.current, start: 'top 82%', toggleActions: 'play none none none' },
            }
          );
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="quality"
      style={{
        padding: 'clamp(6rem, 12vw, 12rem) 0',
        backgroundColor: 'var(--color-cream)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Subtle architecture grid */}
      <div style={{
        position: 'absolute', inset: 0, opacity: 0.02, pointerEvents: 'none',
        backgroundImage: `
          linear-gradient(to right, var(--color-charcoal) 1px, transparent 1px),
          linear-gradient(to bottom, var(--color-charcoal) 1px, transparent 1px)
        `,
        backgroundSize: '100px 100px',
      }} />

      {/* Top divider */}
      <div style={{ position: 'absolute', top: 0, left: 'var(--spacing-gutter)', right: 'var(--spacing-gutter)', height: 1, backgroundColor: 'var(--color-divider)' }} />

      <div className="container-wide" style={{ position: 'relative', zIndex: 2, perspective: '1200px' }}>
        <div style={{ textAlign: 'center', marginBottom: 'clamp(3rem, 6vw, 5rem)' }}>
          <SectionLabel className="justify-center">{QUALITY.tag}</SectionLabel>
          <h2
            ref={headingRef}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
              fontWeight: 800, lineHeight: 1.0, letterSpacing: '-0.03em',
              color: 'var(--color-charcoal)', marginBottom: '1rem',
              perspective: '800px',
            }}
          >
            {['Where', 'Technology'].map((w, i) => (
              <span key={i} className="word-overflow"><span className="word-reveal">{w}</span></span>
            ))}
            <br />
            {['Meets', 'Stone.'].map((w, i) => (
              <span key={i+2} className="word-overflow"><span className="word-reveal">{w}</span></span>
            ))}
          </h2>
          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: 'clamp(0.9375rem, 1.1vw, 1.0625rem)',
            lineHeight: 1.75, color: 'var(--color-charcoal-muted)',
            maxWidth: 520, margin: '0 auto',
          }}>
            World-class machinery and rigorous quality protocols transform raw blocks into precision-processed slabs.
          </p>
        </div>

        {/* SVG Process Diagram — Enhanced with labels and better layout */}
        <div style={{ maxWidth: 900, margin: '0 auto clamp(3rem, 6vw, 5rem)', position: 'relative' }}>
          <svg
            ref={svgRef}
            viewBox="0 0 900 160"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ width: '100%', height: 'auto' }}
          >
            {/* Connection paths */}
            <path className="draw-path" d="M 100 80 L 320 80" stroke="var(--color-stone-200)" strokeWidth="1.5" />
            <path className="draw-path" d="M 350 80 L 550 80" stroke="var(--color-stone-200)" strokeWidth="1.5" />
            <path className="draw-path" d="M 580 80 L 800 80" stroke="var(--color-stone-200)" strokeWidth="1.5" />

            {/* Outer rings */}
            <circle className="draw-circle" cx="100" cy="80" r="22" stroke="var(--color-maroon)" strokeWidth="1.5" fill="none" opacity="0.3" />
            <circle className="draw-circle" cx="337" cy="80" r="22" stroke="var(--color-maroon)" strokeWidth="1.5" fill="none" opacity="0.3" />
            <circle className="draw-circle" cx="563" cy="80" r="22" stroke="var(--color-maroon)" strokeWidth="1.5" fill="none" opacity="0.3" />
            <circle className="draw-circle" cx="800" cy="80" r="22" stroke="var(--color-maroon)" strokeWidth="1.5" fill="none" opacity="0.3" />

            {/* Inner circles */}
            <circle className="draw-circle" cx="100" cy="80" r="14" stroke="var(--color-maroon)" strokeWidth="2" fill="var(--color-cream)" />
            <circle className="draw-circle" cx="337" cy="80" r="14" stroke="var(--color-maroon)" strokeWidth="2" fill="var(--color-cream)" />
            <circle className="draw-circle" cx="563" cy="80" r="14" stroke="var(--color-maroon)" strokeWidth="2" fill="var(--color-cream)" />
            <circle className="draw-circle" cx="800" cy="80" r="14" stroke="var(--color-maroon)" strokeWidth="2" fill="var(--color-cream)" />

            {/* Center dots */}
            <circle className="draw-circle" cx="100" cy="80" r="4" fill="var(--color-maroon)" />
            <circle className="draw-circle" cx="337" cy="80" r="4" fill="var(--color-maroon)" />
            <circle className="draw-circle" cx="563" cy="80" r="4" fill="var(--color-maroon)" />
            <circle className="draw-circle" cx="800" cy="80" r="4" fill="var(--color-maroon)" />

            {/* Step labels */}
            <text className="hud-label" x="100" y="125" textAnchor="middle" fill="var(--color-charcoal)" style={{ fontSize: '11px', fontFamily: 'var(--font-display)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Cut</text>
            <text className="hud-label" x="337" y="125" textAnchor="middle" fill="var(--color-charcoal)" style={{ fontSize: '11px', fontFamily: 'var(--font-display)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Treat</text>
            <text className="hud-label" x="563" y="125" textAnchor="middle" fill="var(--color-charcoal)" style={{ fontSize: '11px', fontFamily: 'var(--font-display)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Polish</text>
            <text className="hud-label" x="800" y="125" textAnchor="middle" fill="var(--color-charcoal)" style={{ fontSize: '11px', fontFamily: 'var(--font-display)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Inspect</text>

            {/* Spec annotations */}
            <text className="hud-label" x="100" y="42" textAnchor="middle" fill="var(--color-stone-400)" style={{ fontSize: '8px', fontFamily: 'var(--font-body)', letterSpacing: '0.05em' }}>±0.5mm</text>
            <text className="hud-label" x="337" y="42" textAnchor="middle" fill="var(--color-stone-400)" style={{ fontSize: '8px', fontFamily: 'var(--font-body)', letterSpacing: '0.05em' }}>Resin + Epoxy</text>
            <text className="hud-label" x="563" y="42" textAnchor="middle" fill="var(--color-stone-400)" style={{ fontSize: '8px', fontFamily: 'var(--font-body)', letterSpacing: '0.05em' }}>20-Head</text>
            <text className="hud-label" x="800" y="42" textAnchor="middle" fill="var(--color-stone-400)" style={{ fontSize: '8px', fontFamily: 'var(--font-body)', letterSpacing: '0.05em' }}>Multi-Point QC</text>
          </svg>
        </div>

        {/* Quality pillars with 3D perspective hover */}
        <div
          ref={pillarsRef}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(260px, 100%), 1fr))',
            gap: 'clamp(1rem, 2vw, 1.5rem)',
            transformStyle: 'preserve-3d',
          }}
        >
          {QUALITY.pillars.map((pillar, i) => (
            <div
              key={pillar.title}
              style={{
                padding: 'clamp(2rem, 3vw, 2.5rem)',
                backgroundColor: 'var(--color-warm-white)',
                border: '1px solid var(--color-divider)',
                borderRadius: 'var(--radius-lg)',
                borderTop: '3px solid var(--color-maroon)',
                transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                cursor: 'default',
                position: 'relative',
                overflow: 'hidden',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-6px) scale(1.02)';
                e.currentTarget.style.boxShadow = '0 24px 64px rgba(26, 22, 18, 0.12)';
                e.currentTarget.style.borderColor = 'rgba(107, 29, 42, 0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.borderColor = 'var(--color-divider)';
              }}
            >
              {/* Ghost number behind content */}
              <span style={{
                position: 'absolute',
                top: -15, right: 10,
                fontFamily: 'var(--font-display)',
                fontSize: '8rem', fontWeight: 900,
                color: 'var(--color-stone-50)',
                lineHeight: 0.8,
                pointerEvents: 'none',
              }}>
                {String(i + 1).padStart(2, '0')}
              </span>
              <div style={{ position: 'relative', zIndex: 1 }}>
                <div style={{
                  width: 32, height: 2, backgroundColor: 'var(--color-maroon)',
                  marginBottom: '1.25rem',
                }} />
                <h3 style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.0625rem, 1.3vw, 1.1875rem)',
                  fontWeight: 700, color: 'var(--color-charcoal)',
                  margin: '0.75rem 0', letterSpacing: '-0.01em',
                }}>
                  {pillar.title}
                </h3>
                <p style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.8125rem', lineHeight: 1.7,
                  color: 'var(--color-charcoal-muted)',
                }}>
                  {pillar.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
