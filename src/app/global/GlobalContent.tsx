'use client';

import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import PageHero from '@/components/ui/PageHero';
import SectionLabel from '@/components/ui/SectionLabel';
import { GLOBAL } from '@/lib/constants';
import { useCounterAnimation } from '@/lib/useGSAPAnimations';
import CTASection from '@/components/sections/CTASection';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const DOTS: Array<{ x: number; y: number; region: string }> = [
  { x: 575, y: 210, region: 'Middle East' },
  { x: 560, y: 195, region: 'Middle East' },
  { x: 590, y: 220, region: 'Middle East' },
  { x: 470, y: 150, region: 'Europe' },
  { x: 495, y: 140, region: 'Europe' },
  { x: 455, y: 165, region: 'Europe' },
  { x: 480, y: 155, region: 'Europe' },
  { x: 750, y: 220, region: 'Asia Pacific' },
  { x: 700, y: 280, region: 'Asia Pacific' },
  { x: 760, y: 190, region: 'Asia Pacific' },
  { x: 220, y: 180, region: 'Americas' },
  { x: 200, y: 200, region: 'Americas' },
  { x: 300, y: 320, region: 'Americas' },
  { x: 500, y: 290, region: 'Africa' },
  { x: 510, y: 310, region: 'Africa' },
  { x: 640, y: 230, region: 'India' },
];

const INDIA_DOT = { x: 640, y: 230 };

const ADVANTAGES = [
  { title: 'Direct Quarry Access', desc: 'First-hand material selection from captive quarry reserves ensures consistent quality and competitive pricing.' },
  { title: 'Integrated Logistics', desc: 'End-to-end supply chain management from factory floor to destination port with real-time tracking.' },
  { title: 'Dedicated Account Teams', desc: 'Each market is served by a specialized team with deep regional knowledge and cultural understanding.' },
  { title: 'Custom Specifications', desc: 'Flexible processing capabilities to meet exact project specifications, tolerances, and finishing requirements.' },
];

export default function GlobalContent() {
  const mapRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const regionsRef = useRef<HTMLDivElement>(null);
  const advantagesRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const [activeRegion, setActiveRegion] = useState<string | null>(null);

  const nationsRef = useCounterAnimation(15, '+');
  const clientsRef = useCounterAnimation(120, '+');
  const varietiesRef = useCounterAnimation(45, '+');

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Map clip reveal
      if (mapRef.current) {
        gsap.fromTo(mapRef.current,
          { clipPath: 'inset(10% 10% 10% 10%)', opacity: 0.5 },
          {
            clipPath: 'inset(0% 0% 0% 0%)', opacity: 1,
            duration: 1.6, ease: 'power4.inOut',
            scrollTrigger: { trigger: mapRef.current, start: 'top 75%', toggleActions: 'play none none none' }
          }
        );
      }

      // Animate dots
      if (svgRef.current) {
        const dots = svgRef.current.querySelectorAll('.map-dot');
        dots.forEach((dot, i) => {
          gsap.fromTo(dot,
            { scale: 0, opacity: 0, transformOrigin: 'center' },
            {
              scale: 1, opacity: 1, duration: 0.4, delay: 0.8 + i * 0.05,
              ease: 'back.out(3)',
              scrollTrigger: { trigger: svgRef.current, start: 'top 70%', toggleActions: 'play none none none' },
            }
          );
        });

        // Route lines with glow trail
        const routes = svgRef.current.querySelectorAll('.route-line');
        routes.forEach((route) => {
          const el = route as SVGPathElement;
          const length = el.getTotalLength();
          gsap.set(el, { strokeDasharray: length, strokeDashoffset: length });
          gsap.to(el, {
            strokeDashoffset: 0, duration: 2, ease: 'power2.inOut',
            scrollTrigger: { trigger: svgRef.current, start: 'top 60%', toggleActions: 'play none none none' },
          });
        });

        // Source pulse
        const sourceDot = svgRef.current.querySelector('.source-pulse');
        if (sourceDot) {
          gsap.to(sourceDot, {
            scale: 2.5, opacity: 0, duration: 1.5, repeat: -1, transformOrigin: 'center', ease: 'power2.out',
          });
        }
      }

      // Stats counter reveal
      if (statsRef.current) {
        gsap.fromTo(statsRef.current.children,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.12, ease: 'power3.out',
            scrollTrigger: { trigger: statsRef.current, start: 'top 85%', toggleActions: 'play none none none' }
          }
        );
      }

      // Region cards stagger
      if (regionsRef.current) {
        Array.from(regionsRef.current.children).forEach((card, i) => {
          gsap.fromTo(card,
            { y: 35, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.7, delay: i * 0.08, ease: 'power3.out',
              scrollTrigger: { trigger: regionsRef.current, start: 'top 80%', toggleActions: 'play none none none' } }
          );
        });
      }

      // Advantages alternating reveal
      if (advantagesRef.current) {
        Array.from(advantagesRef.current.children).forEach((card, i) => {
          const dir = i % 2 === 0 ? -40 : 40;
          gsap.fromTo(card,
            { x: dir, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
              scrollTrigger: { trigger: card, start: 'top 88%', toggleActions: 'play none none none' } }
          );
        });
      }
    });

    return () => ctx.revert();
  }, []);

  // Generate curved route paths from India to regions
  const routePaths = [
    { endX: 575, endY: 210 },
    { endX: 470, endY: 150 },
    { endX: 750, endY: 220 },
    { endX: 220, endY: 180 },
    { endX: 500, endY: 290 },
  ].map(({ endX, endY }) => {
    const cx = (INDIA_DOT.x + endX) / 2;
    const cy = Math.min(INDIA_DOT.y, endY) - 50;
    return `M ${INDIA_DOT.x} ${INDIA_DOT.y} Q ${cx} ${cy} ${endX} ${endY}`;
  });

  return (
    <>
      <PageHero
        tag={GLOBAL.tag}
        headline={GLOBAL.headline}
        description="From our processing facilities in India, we supply premium granite to architectural projects and distributors across 15+ nations — building partnerships rooted in reliability and material excellence."
      />

      {/* Stats Bar */}
      <section style={{ backgroundColor: 'var(--color-charcoal)', padding: 'clamp(3rem, 6vw, 5rem) 0' }}>
        <div className="container-wide">
          <div ref={statsRef} style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem', textAlign: 'center' }}>
            <div>
              <span ref={nationsRef} style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(3rem, 6vw, 5rem)', fontWeight: 800, color: 'var(--color-cream)' }}>0</span>
              <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontSize: '0.6875rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--color-stone-400)', marginTop: '0.5rem' }}>Nations Served</span>
            </div>
            <div>
              <span ref={clientsRef} style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(3rem, 6vw, 5rem)', fontWeight: 800, color: 'var(--color-cream)' }}>0</span>
              <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontSize: '0.6875rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--color-stone-400)', marginTop: '0.5rem' }}>Global Clients</span>
            </div>
            <div>
              <span ref={varietiesRef} style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(3rem, 6vw, 5rem)', fontWeight: 800, color: 'var(--color-cream)' }}>0</span>
              <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontSize: '0.6875rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--color-stone-400)', marginTop: '0.5rem' }}>Stone Varieties</span>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Map Section */}
      <section style={{ padding: 'clamp(6rem, 12vw, 12rem) 0', backgroundColor: 'var(--color-offwhite)', position: 'relative' }}>
        <div className="container-wide">
          <div style={{ textAlign: 'center', marginBottom: 'clamp(3rem, 6vw, 5rem)' }}>
            <SectionLabel className="justify-center">Trade Network</SectionLabel>
            <h2 style={{
              fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
              fontWeight: 800, lineHeight: 1.0, letterSpacing: '-0.03em', color: 'var(--color-charcoal)',
            }}>
              Trusted Across Borders.
            </h2>
          </div>

          <div
            ref={mapRef}
            style={{
              maxWidth: 900, margin: '0 auto clamp(3rem, 6vw, 5rem)',
              position: 'relative', padding: '2.5rem',
              backgroundColor: 'var(--color-warm-white)',
              borderRadius: 'var(--radius-xl)',
              border: '1px solid var(--color-divider)',
            }}
          >
            <svg ref={svgRef} viewBox="0 0 900 420" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: 'auto' }}>
              {/* Grid */}
              {[0, 1, 2, 3, 4].map((i) => (
                <line key={`h${i}`} x1="0" y1={i * 105} x2="900" y2={i * 105} stroke="var(--color-divider)" strokeWidth="0.5" />
              ))}
              {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                <line key={`v${i}`} x1={i * 150} y1="0" x2={i * 150} y2="420" stroke="var(--color-divider)" strokeWidth="0.5" />
              ))}

              {/* Route lines with glow */}
              {routePaths.map((d, i) => (
                <g key={i}>
                  <path className="route-line" d={d} stroke="var(--color-maroon)" strokeWidth="1.5" fill="none" opacity="0.5" />
                  <path className="route-line" d={d} stroke="var(--color-maroon)" strokeWidth="4" fill="none" opacity="0.08" />
                </g>
              ))}

              {/* Source pulse ring */}
              <circle className="source-pulse" cx={INDIA_DOT.x} cy={INDIA_DOT.y} r="6" fill="none" stroke="var(--color-maroon)" strokeWidth="1" />
              <circle cx={INDIA_DOT.x} cy={INDIA_DOT.y} r="7" fill="var(--color-maroon)" />
              <text x={INDIA_DOT.x + 14} y={INDIA_DOT.y + 5} fill="var(--color-maroon)" style={{ fontSize: '10px', fontFamily: 'var(--font-display)', fontWeight: 700, letterSpacing: '0.1em' }}>INDIA</text>

              {/* Destination dots */}
              {DOTS.filter(d => d.region !== 'India').map((dot, i) => (
                <circle key={i} className="map-dot" cx={dot.x} cy={dot.y} r="3.5" fill="var(--color-stone-400)"
                  style={{ cursor: 'pointer' }}
                  onMouseEnter={() => setActiveRegion(dot.region)}
                  onMouseLeave={() => setActiveRegion(null)}
                />
              ))}
            </svg>

            {/* Active region tooltip */}
            {activeRegion && (
              <div style={{
                position: 'absolute', top: '1.5rem', right: '1.5rem',
                backgroundColor: 'var(--color-charcoal)', color: 'var(--color-cream)',
                padding: '0.5rem 1rem', borderRadius: 'var(--radius-sm)',
                fontFamily: 'var(--font-display)', fontSize: '0.75rem', fontWeight: 600,
                letterSpacing: '0.06em', textTransform: 'uppercase',
              }}>
                {activeRegion}
              </div>
            )}
          </div>

          {/* Region Cards */}
          <div
            ref={regionsRef}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(min(200px, 100%), 1fr))',
              gap: 'clamp(0.75rem, 1.5vw, 1rem)',
            }}
          >
            {GLOBAL.regions.map((region) => (
              <div
                key={region.name}
                className="card-lift"
                style={{
                  padding: 'clamp(1.25rem, 2vw, 1.75rem)',
                  backgroundColor: 'var(--color-warm-white)',
                  border: '1px solid var(--color-divider)',
                  borderRadius: 'var(--radius-lg)',
                }}
              >
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 700, color: 'var(--color-charcoal)', letterSpacing: '-0.01em', marginBottom: '0.75rem' }}>
                  {region.name}
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem' }}>
                  {region.countries.map((country) => (
                    <span key={country} style={{ fontFamily: 'var(--font-body)', fontSize: '0.8125rem', color: 'var(--color-charcoal-muted)' }}>
                      {country}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Export Advantages */}
      <section style={{ backgroundColor: 'var(--color-cream)', padding: 'clamp(6rem, 10vw, 10rem) 0' }}>
        <div className="container-wide">
          <div style={{ marginBottom: 'clamp(3rem, 6vw, 5rem)', maxWidth: 600 }}>
            <SectionLabel>Export Advantages</SectionLabel>
            <h2 style={{
              fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
              fontWeight: 800, lineHeight: 1.05, letterSpacing: '-0.03em', color: 'var(--color-charcoal)',
            }}>
              Why Partners<br />Choose SG Group.
            </h2>
          </div>
          <div ref={advantagesRef} className="grid-adaptive-2" style={{ gap: '2rem' }}>
            {ADVANTAGES.map((adv, i) => (
              <div key={i} style={{ 
                padding: '2.5rem', backgroundColor: 'var(--color-warm-white)', 
                border: '1px solid var(--color-divider)', borderRadius: 'var(--radius-lg)',
                borderLeft: '3px solid var(--color-maroon)',
              }}>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.625rem', fontWeight: 700, color: 'var(--color-maroon)', letterSpacing: '0.12em' }}>
                  0{i + 1}
                </span>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.375rem', fontWeight: 700, color: 'var(--color-charcoal)', margin: '0.75rem 0', letterSpacing: '-0.01em' }}>
                  {adv.title}
                </h3>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.9375rem', lineHeight: 1.7, color: 'var(--color-charcoal-muted)' }}>
                  {adv.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
