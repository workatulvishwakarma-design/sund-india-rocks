'use client';

import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import PageHero from '@/components/ui/PageHero';
import SectionLabel from '@/components/ui/SectionLabel';
import { INFRASTRUCTURE } from '@/lib/constants';
import CTASection from '@/components/sections/CTASection';
import { Factory, Wrench, Gauge, Shield, Droplets, Eye } from 'lucide-react';
import { useStickyStack, useScrollParallax } from '@/lib/useGSAPAnimations';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const facilityIcons = [Factory, Wrench, Gauge, Shield, Droplets, Eye, Factory, Wrench];

const processSteps = [
  { step: 'Block Selection', desc: 'Careful raw block inspection and grading at quarry sites ensures only premium material enters our production chain.' },
  { step: 'Primary Cutting', desc: 'Gang saws and multi-wire machines slice blocks into uniform slabs with precision tolerances of ±1mm.' },
  { step: 'Resin Treatment', desc: 'Advanced resin application strengthens material integrity, fills natural micro-fissures, and enhances surface depth.' },
  { step: 'Calibration', desc: 'Automated calibration systems ensure consistent slab thickness across the entire production surface.' },
  { step: 'Polishing', desc: 'Multi-head polishing lines achieve mirror-grade finishes with calibrated abrasive progression.' },
  { step: 'Quality Control', desc: 'Multi-point inspection validates dimensions, finish quality, colour consistency, and structural integrity.' },
  { step: 'Packaging', desc: 'Custom wooden crating and protective layering ensure slabs arrive at destination in perfect condition.' },
  { step: 'Dispatch', desc: 'Coordinated logistics and documentation for domestic and international shipments.' },
];

export default function InfrastructureContent() {
  const stackRef = useStickyStack();
  const processRef = useRef<HTMLDivElement>(null);
  const { containerRef: parallaxContainer, innerRef: parallaxInner } = useScrollParallax(40);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!processRef.current) return;

    const ctx = gsap.context(() => {
      // Process steps sequential reveal with connecting line effect
      const steps = processRef.current!.children;
      Array.from(steps).forEach((step, i) => {
        gsap.fromTo(step, 
          { y: 60, opacity: 0, scale: 0.98 },
          { 
            y: 0, opacity: 1, scale: 1, 
            duration: 0.8, 
            ease: 'power3.out',
            scrollTrigger: {
              trigger: step,
              start: 'top 88%',
              toggleActions: 'play none none none',
            }
          }
        );

        // Animate the accent line within each card
        const line = step.querySelector('.step-accent');
        if (line) {
          gsap.fromTo(line,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 0.6, delay: 0.2,
              ease: 'power3.inOut',
              transformOrigin: 'left',
              scrollTrigger: {
                trigger: step,
                start: 'top 85%',
                toggleActions: 'play none none none',
              }
            }
          );
        }
      });

      // Heading reveal
      if (headingRef.current) {
        const words = headingRef.current.querySelectorAll('.word-reveal');
        gsap.fromTo(words,
          { y: '110%', opacity: 0 },
          {
            y: '0%', opacity: 1,
            duration: 1.1, stagger: 0.06, ease: 'power4.out',
            scrollTrigger: {
              trigger: headingRef.current,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        );
      }
    }, processRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <PageHero
        tag={INFRASTRUCTURE.tag}
        headline={INFRASTRUCTURE.headline}
        description={INFRASTRUCTURE.description}
      />

      {/* Hero Visual Section — framed, reduced height, better composition */}
      <section style={{ padding: '0 5%', backgroundColor: 'var(--color-cream)' }}>
        <div style={{ height: '55vh', position: 'relative', overflow: 'hidden', borderRadius: 'var(--radius-xl)' }}>
          <div ref={parallaxContainer} style={{ position: 'absolute', inset: 0, width: '100%', height: '130%', top: '-15%' }}>
            <div 
              ref={parallaxInner}
              style={{ 
                position: 'absolute', inset: 0, 
                backgroundImage: 'url(/image-1/DJI_0560.webp)', 
                backgroundSize: 'cover', backgroundPosition: 'center 40%', 
                filter: 'brightness(0.85) contrast(1.1)',
                width: '100%', height: '100%',
              }} 
            />
          </div>
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(26,22,18,0.3), transparent 40%)', zIndex: 1 }} />
        </div>
      </section>

      {/* Facilities Sticky Stack Section */}
      <section style={{ backgroundColor: 'var(--color-offwhite)', padding: 'clamp(4rem, 8vw, 8rem) 0' }}>
        <div className="container-wide">
          <div style={{ marginBottom: 'clamp(4rem, 8vw, 8rem)' }}>
            <SectionLabel>Manufacturing Network</SectionLabel>
            <h2
              ref={headingRef}
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
                fontWeight: 800,
                lineHeight: 1,
                letterSpacing: '-0.03em',
                color: 'var(--color-charcoal)',
                maxWidth: 800,
                perspective: '800px',
              }}
            >
              {['Eight', 'Facilities.'].map((w, i) => (
                <span key={i} className="word-overflow"><span className="word-reveal">{w}</span></span>
              ))}
              <br />
              {['One', 'Uncompromising', 'Standard.'].map((w, i) => (
                <span key={i+2} className="word-overflow"><span className="word-reveal">{w}</span></span>
              ))}
            </h2>
          </div>

          <div 
            ref={stackRef as React.RefObject<HTMLDivElement>} 
            style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              gap: '15vh', 
              paddingBottom: '20vh' 
            }}
          >
            {INFRASTRUCTURE.facilities.map((facility, i) => {
              const Icon = facilityIcons[i];
              return (
                <div 
                  key={i} 
                  className="sticky-card"
                  style={{ 
                    position: 'sticky', 
                    top: `calc(15vh + ${i * 20}px)`, 
                    backgroundColor: i % 2 === 0 ? 'var(--color-cream-deep)' : 'var(--color-charcoal)',
                    color: i % 2 === 0 ? 'var(--color-charcoal)' : 'var(--color-offwhite)',
                    borderRadius: 'var(--radius-xl)',
                    padding: 'clamp(2.5rem, 6vw, 6rem)',
                    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    minHeight: '400px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    transition: 'transform 0.3s ease',
                  }}
                >
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '4rem', alignItems: 'center' }}>
                    
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem' }}>
                        <div style={{ 
                          width: 80, height: 80, borderRadius: '50%', 
                          backgroundColor: i % 2 === 0 ? 'rgba(107, 29, 42, 0.1)' : 'rgba(255,255,255,0.05)', 
                          display: 'flex', alignItems: 'center', justifyContent: 'center' 
                        }}>
                          <Icon size={32} color={i % 2 === 0 ? 'var(--color-maroon)' : 'var(--color-stone-200)'} strokeWidth={1.5} />
                        </div>
                        <span style={{ fontFamily: 'var(--font-display)', fontSize: '5rem', fontWeight: 800, opacity: 0.1, lineHeight: 0.8 }}>
                          {String(i + 1).padStart(2, '0')}
                        </span>
                      </div>
                      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 3vw, 3rem)', fontWeight: 700, marginBottom: '1.5rem', letterSpacing: '-0.02em' }}>
                        {facility.name}
                      </h3>
                      <p style={{ fontFamily: 'var(--font-body)', fontSize: '1.25rem', lineHeight: 1.8, opacity: i % 2 === 0 ? 0.8 : 0.7, maxWidth: 480 }}>
                        {facility.description}
                      </p>
                    </div>

                    <div style={{ borderLeft: `1px solid ${i % 2 === 0 ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.1)'}`, paddingLeft: 'clamp(2rem, 4vw, 4rem)' }}>
                       <div style={{ marginBottom: '2rem' }}>
                          <span style={{ display: 'block', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.1em', opacity: 0.5, marginBottom: '0.5rem' }}>Capacity</span>
                          <span style={{ fontFamily: 'var(--font-display)', fontSize: '3rem', fontWeight: 800 }}>{facility.capacity}</span>
                       </div>
                       <div>
                          <span style={{ display: 'block', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.1em', opacity: 0.5, marginBottom: '0.5rem' }}>Primary Output</span>
                          <span style={{ fontFamily: 'var(--font-body)', fontSize: '1.5rem', fontWeight: 500 }}>Premium Slabs & Tiles</span>
                       </div>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Engineered Process Section — Light Theme */}
      <section style={{ backgroundColor: 'var(--color-cream)', padding: 'clamp(6rem, 12vw, 12rem) 0', position: 'relative' }}>
        <div style={{ position: 'absolute', top: 0, left: 'var(--spacing-gutter)', right: 'var(--spacing-gutter)', height: 1, backgroundColor: 'var(--color-divider)' }} />
        <div className="container-wide">
          <div style={{ textAlign: 'center', marginBottom: 'clamp(4rem, 8vw, 6rem)' }}>
            <SectionLabel className="justify-center">8-Stage Process</SectionLabel>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 800, letterSpacing: '-0.02em', marginTop: '1rem', color: 'var(--color-charcoal)' }}>
              Engineered for Perfection.
            </h2>
          </div>

          <div 
            ref={processRef}
            style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', 
              gap: '1.5rem' 
            }}
          >
            {processSteps.map((step, i) => (
              <div 
                key={i} 
                className="card-lift"
                style={{ 
                  backgroundColor: 'var(--color-warm-white)', 
                  padding: 'clamp(2rem, 3vw, 2.5rem)', 
                  borderRadius: 'var(--radius-lg)', 
                  position: 'relative',
                  overflow: 'hidden',
                  border: '1px solid var(--color-divider)',
                  borderTop: '3px solid var(--color-maroon)',
                }}
              >
                <div style={{ 
                  position: 'absolute', top: -15, right: 5, 
                  fontFamily: 'var(--font-display)', fontSize: '7rem', fontWeight: 900, 
                  color: 'var(--color-stone-50)', lineHeight: 0.8, pointerEvents: 'none',
                }}>
                  {String(i + 1).padStart(2, '0')}
                </div>
                <div style={{ position: 'relative', zIndex: 1 }}>
                  <div className="step-accent" style={{ width: 32, height: 2, backgroundColor: 'var(--color-maroon)', marginBottom: '1.5rem' }} />
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.125rem', fontWeight: 700, marginBottom: '0.75rem', color: 'var(--color-charcoal)' }}>{step.step}</h3>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.8125rem', color: 'var(--color-charcoal-muted)', lineHeight: 1.7 }}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
