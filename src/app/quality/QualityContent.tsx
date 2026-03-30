'use client';

import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import PageHero from '@/components/ui/PageHero';
import SectionLabel from '@/components/ui/SectionLabel';
import { QUALITY } from '@/lib/constants';
import CTASection from '@/components/sections/CTASection';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const LAB_DATA = [
  { metric: 'Water Absorption', value: '< 0.2%', standard: 'ASTM C97' },
  { metric: 'Flexural Strength', value: '15+ MPa', standard: 'ASTM C880' },
  { metric: 'Compressive Str.', value: '180+ MPa', standard: 'ASTM C170' },
  { metric: 'Specific Gravity', value: '2.63+', standard: 'ASTM C97' },
];

const CERTIFICATIONS = [
  'ISO 9001:2015', 'CE Marking', 'SGS Certified',
  'Bureau Veritas', 'ASTM Standards', 'EN Standards',
];

export default function QualityContent() {
  const labRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const standardsRef = useRef<HTMLDivElement>(null);
  const scanLineRef = useRef<HTMLDivElement>(null);
  const certsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!labRef.current) return;

    const ctx = gsap.context(() => {
      // Lab section split reveal
      const labImage = labRef.current!.querySelector('.lab-image');
      const labText = labRef.current!.querySelector('.lab-text');

      if (labImage) {
        gsap.fromTo(labImage,
          { clipPath: 'inset(0 100% 0 0)' },
          {
            clipPath: 'inset(0 0% 0 0)',
            duration: 1.4, ease: 'power4.inOut',
            scrollTrigger: { trigger: labRef.current, start: 'top 75%', toggleActions: 'play none none none' }
          }
        );
      }

      if (labText) {
        gsap.fromTo(labText,
          { x: 40, opacity: 0 },
          {
            x: 0, opacity: 1,
            duration: 1, ease: 'power3.out', delay: 0.3,
            scrollTrigger: { trigger: labRef.current, start: 'top 75%', toggleActions: 'play none none none' }
          }
        );
      }

      // Scanning line animation across macro image
      if (scanLineRef.current) {
        gsap.fromTo(scanLineRef.current,
          { top: '0%' },
          {
            top: '100%',
            duration: 3,
            repeat: -1,
            ease: 'linear',
            scrollTrigger: { trigger: labRef.current, start: 'top 70%', toggleActions: 'play pause resume pause' }
          }
        );
      }

      // SVG HUD path draw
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

        // HUD labels fade in
        const labels = svgRef.current.querySelectorAll('.hud-label');
        labels.forEach((label, i) => {
          gsap.fromTo(label,
            { opacity: 0, y: 10 },
            {
              opacity: 1, y: 0,
              duration: 0.6, delay: 0.5 + i * 0.15,
              ease: 'power3.out',
              scrollTrigger: { trigger: svgRef.current, start: 'top 60%', toggleActions: 'play none none none' },
            }
          );
        });
      }

      // Standards grid stagger
      if (standardsRef.current) {
        const cards = standardsRef.current.children;
        Array.from(cards).forEach((card, i) => {
          gsap.fromTo(card,
            { y: 40, opacity: 0, scale: 0.96 },
            {
              y: 0, opacity: 1, scale: 1,
              duration: 0.7, delay: i * 0.08, ease: 'power3.out',
              scrollTrigger: { trigger: standardsRef.current, start: 'top 80%', toggleActions: 'play none none none' },
            }
          );
        });
      }

      // Certifications stagger
      if (certsRef.current) {
        Array.from(certsRef.current.children).forEach((badge, i) => {
          gsap.fromTo(badge,
            { y: 20, opacity: 0, scale: 0.9 },
            {
              y: 0, opacity: 1, scale: 1,
              duration: 0.5, delay: i * 0.07, ease: 'back.out(2)',
              scrollTrigger: { trigger: certsRef.current, start: 'top 85%', toggleActions: 'play none none none' },
            }
          );
        });
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      <PageHero
        tag={QUALITY.tag}
        headline={QUALITY.headline}
        description={QUALITY.description}
      />

      {/* Lab-Grade Testing Section */}
      <section style={{ backgroundColor: 'var(--color-cream)', padding: 'clamp(6rem, 12vw, 12rem) 0', position: 'relative' }}>
        <div className="container-wide">
          <div ref={labRef} className="grid-adaptive-2" style={{ alignItems: 'center', marginBottom: 'clamp(6rem, 12vw, 10rem)' }}>
            
            {/* Macro Image with scanning line */}
            <div className="lab-image" style={{ position: 'relative', aspectRatio: '4/3', overflow: 'hidden', borderRadius: 'var(--radius-lg)' }}>
              <Image
                src="/image-3/DSC03866.webp"
                alt="Granite surface macro analysis"
                fill
                style={{ objectFit: 'cover' }}
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              {/* Scanning line animation */}
              <div ref={scanLineRef} style={{
                position: 'absolute', left: 0, right: 0, height: 2,
                background: 'linear-gradient(to right, transparent, var(--color-maroon), transparent)',
                opacity: 0.6, pointerEvents: 'none', zIndex: 2,
              }} />
              {/* Technical overlay */}
              <div style={{ position: 'absolute', top: '1.5rem', left: '1.5rem', zIndex: 3 }}>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.5625rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)', backgroundColor: 'rgba(0,0,0,0.5)', padding: '0.25rem 0.75rem', borderRadius: 2 }}>
                  Surface Analysis — 200x
                </span>
              </div>
            </div>

            {/* Lab specifications */}
            <div className="lab-text" style={{ paddingLeft: 'clamp(0rem, 4vw, 4rem)' }}>
              <SectionLabel>Material Testing</SectionLabel>
              <h2 style={{
                fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 3.5rem)',
                fontWeight: 800, lineHeight: 1.05, letterSpacing: '-0.02em',
                color: 'var(--color-charcoal)', marginBottom: '2rem',
              }}>
                Lab-Grade<br />Precision.
              </h2>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', lineHeight: 1.8, color: 'var(--color-charcoal-muted)', marginBottom: '3rem', maxWidth: 420 }}>
                Every slab undergoes rigorous physical testing to exceed international architectural material standards.
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                {LAB_DATA.map((item) => (
                  <div key={item.metric} style={{ padding: '1.5rem', backgroundColor: 'var(--color-warm-white)', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-divider)' }}>
                    <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.5625rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--color-stone-400)', display: 'block', marginBottom: '0.5rem' }}>{item.standard}</span>
                    <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', fontWeight: 800, color: 'var(--color-charcoal)', display: 'block', marginBottom: '0.25rem' }}>{item.value}</span>
                    <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.8125rem', color: 'var(--color-charcoal-muted)' }}>{item.metric}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Technical HUD Process Diagram */}
          <div style={{ maxWidth: 900, margin: '0 auto', marginBottom: 'clamp(4rem, 8vw, 6rem)' }}>
            <svg
              ref={svgRef}
              viewBox="0 0 900 160"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{ width: '100%', height: 'auto' }}
            >
              <path className="draw-path" d="M 100 80 L 325 80" stroke="var(--color-stone-300)" strokeWidth="1.5" />
              <path className="draw-path" d="M 350 80 L 550 80" stroke="var(--color-stone-300)" strokeWidth="1.5" />
              <path className="draw-path" d="M 575 80 L 800 80" stroke="var(--color-stone-300)" strokeWidth="1.5" />

              <circle className="draw-circle" cx="100" cy="80" r="20" stroke="var(--color-maroon)" strokeWidth="2" fill="var(--color-cream)" />
              <circle className="draw-circle" cx="337" cy="80" r="20" stroke="var(--color-maroon)" strokeWidth="2" fill="var(--color-cream)" />
              <circle className="draw-circle" cx="563" cy="80" r="20" stroke="var(--color-maroon)" strokeWidth="2" fill="var(--color-cream)" />
              <circle className="draw-circle" cx="800" cy="80" r="20" stroke="var(--color-maroon)" strokeWidth="2" fill="var(--color-cream)" />

              <circle className="draw-circle" cx="100" cy="80" r="6" fill="var(--color-maroon)" />
              <circle className="draw-circle" cx="337" cy="80" r="6" fill="var(--color-maroon)" />
              <circle className="draw-circle" cx="563" cy="80" r="6" fill="var(--color-maroon)" />
              <circle className="draw-circle" cx="800" cy="80" r="6" fill="var(--color-maroon)" />

              <text className="hud-label" x="100" y="125" textAnchor="middle" fill="var(--color-charcoal)" style={{ fontSize: '11px', fontFamily: 'var(--font-display)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Cut</text>
              <text className="hud-label" x="337" y="125" textAnchor="middle" fill="var(--color-charcoal)" style={{ fontSize: '11px', fontFamily: 'var(--font-display)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Treat</text>
              <text className="hud-label" x="563" y="125" textAnchor="middle" fill="var(--color-charcoal)" style={{ fontSize: '11px', fontFamily: 'var(--font-display)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Polish</text>
              <text className="hud-label" x="800" y="125" textAnchor="middle" fill="var(--color-charcoal)" style={{ fontSize: '11px', fontFamily: 'var(--font-display)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Inspect</text>

              <text className="hud-label" x="100" y="45" textAnchor="middle" fill="var(--color-stone-400)" style={{ fontSize: '9px', fontFamily: 'var(--font-body)', letterSpacing: '0.05em' }}>±0.5mm Tolerance</text>
              <text className="hud-label" x="337" y="45" textAnchor="middle" fill="var(--color-stone-400)" style={{ fontSize: '9px', fontFamily: 'var(--font-body)', letterSpacing: '0.05em' }}>Resin + Epoxy</text>
              <text className="hud-label" x="563" y="45" textAnchor="middle" fill="var(--color-stone-400)" style={{ fontSize: '9px', fontFamily: 'var(--font-body)', letterSpacing: '0.05em' }}>20-Head Lines</text>
              <text className="hud-label" x="800" y="45" textAnchor="middle" fill="var(--color-stone-400)" style={{ fontSize: '9px', fontFamily: 'var(--font-body)', letterSpacing: '0.05em' }}>Multi-Point QC</text>
            </svg>
          </div>

          {/* Quality Pillars */}
          <div ref={standardsRef} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(280px, 100%), 1fr))', gap: '1.5rem' }}>
            {QUALITY.pillars.map((pillar, i) => (
              <div 
                key={pillar.title} 
                className="card-lift"
                style={{ 
                  padding: '2.5rem', backgroundColor: 'var(--color-warm-white)', 
                  border: '1px solid var(--color-divider)', borderRadius: 'var(--radius-lg)', 
                  borderTop: '3px solid var(--color-maroon)',
                }}
              >
                <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.625rem', fontWeight: 700, color: 'var(--color-maroon)', letterSpacing: '0.12em' }}>
                  0{i + 1}
                </span>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.125rem', fontWeight: 700, color: 'var(--color-charcoal)', margin: '0.75rem 0', letterSpacing: '-0.01em' }}>
                  {pillar.title}
                </h3>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', lineHeight: 1.7, color: 'var(--color-charcoal-muted)' }}>
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>

          {/* Certifications Bar */}
          <div style={{ marginTop: 'clamp(4rem, 8vw, 6rem)', textAlign: 'center' }}>
            <SectionLabel className="justify-center">Certifications</SectionLabel>
            <div ref={certsRef} style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1rem', marginTop: '2rem' }}>
              {CERTIFICATIONS.map((cert) => (
                <span key={cert} style={{
                  padding: '0.75rem 1.5rem',
                  backgroundColor: 'var(--color-stone-50)',
                  border: '1px solid var(--color-divider)',
                  borderRadius: 'var(--radius-sm)',
                  fontFamily: 'var(--font-display)',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: 'var(--color-charcoal)',
                }}>
                  {cert}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
