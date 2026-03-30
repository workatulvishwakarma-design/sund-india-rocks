'use client';

import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GLOBAL } from '@/lib/constants';
import SectionLabel from '@/components/ui/SectionLabel';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const DOTS: Array<{ x: number; y: number; region: string; label?: string }> = [
  { x: 575, y: 210, region: 'Middle East', label: 'Dubai' },
  { x: 560, y: 198, region: 'Middle East' },
  { x: 590, y: 222, region: 'Middle East' },
  { x: 470, y: 150, region: 'Europe', label: 'London' },
  { x: 495, y: 145, region: 'Europe' },
  { x: 455, y: 162, region: 'Europe' },
  { x: 480, y: 155, region: 'Europe' },
  { x: 750, y: 220, region: 'Asia Pacific', label: 'Singapore' },
  { x: 700, y: 280, region: 'Asia Pacific' },
  { x: 760, y: 195, region: 'Asia Pacific' },
  { x: 220, y: 180, region: 'Americas', label: 'New York' },
  { x: 200, y: 200, region: 'Americas' },
  { x: 300, y: 320, region: 'Americas' },
  { x: 500, y: 290, region: 'Africa' },
  { x: 515, y: 305, region: 'Africa' },
];

const INDIA_DOT = { x: 640, y: 230 };

export default function GlobalReachSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const regionsRef = useRef<HTMLDivElement>(null);
  const mapWrapRef = useRef<HTMLDivElement>(null);
  const [hoveredRegion, setHoveredRegion] = useState<string | null>(null);

  useEffect(() => {
    if (!sectionRef.current || !svgRef.current) return;

    const ctx = gsap.context(() => {
      // Map container clip-path reveal
      if (mapWrapRef.current) {
        gsap.fromTo(mapWrapRef.current,
          { clipPath: 'inset(8% 8% 8% 8%)', opacity: 0.5 },
          {
            clipPath: 'inset(0% 0% 0% 0%)', opacity: 1,
            duration: 1.6, ease: 'power4.inOut',
            scrollTrigger: { trigger: mapWrapRef.current, start: 'top 75%', toggleActions: 'play none none none' },
          }
        );
      }

      // Animate dots
      const dots = svgRef.current!.querySelectorAll('.map-dot');
      dots.forEach((dot, i) => {
        gsap.fromTo(dot,
          { scale: 0, opacity: 0, transformOrigin: 'center' },
          {
            scale: 1, opacity: 1, duration: 0.4,
            delay: 0.8 + i * 0.04,
            ease: 'back.out(3)',
            scrollTrigger: { trigger: svgRef.current, start: 'top 65%', toggleActions: 'play none none none' },
          }
        );
      });

      // Draw route lines
      const routes = svgRef.current!.querySelectorAll('.route-line');
      routes.forEach((route) => {
        const el = route as SVGPathElement;
        const length = el.getTotalLength();
        gsap.set(el, { strokeDasharray: length, strokeDashoffset: length });
        gsap.to(el, {
          strokeDashoffset: 0,
          duration: 2,
          ease: 'power2.inOut',
          scrollTrigger: { trigger: svgRef.current, start: 'top 60%', toggleActions: 'play none none none' },
        });
      });

      // Source pulse
      const sourceDot = svgRef.current!.querySelector('.source-pulse');
      if (sourceDot) {
        gsap.to(sourceDot, {
          scale: 3, opacity: 0, duration: 1.8, repeat: -1, transformOrigin: 'center', ease: 'power2.out',
        });
      }

      // Region cards stagger
      if (regionsRef.current) {
        Array.from(regionsRef.current.children).forEach((card, i) => {
          gsap.fromTo(card,
            { y: 25, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.6, delay: i * 0.06, ease: 'power3.out',
              scrollTrigger: { trigger: regionsRef.current, start: 'top 82%', toggleActions: 'play none none none' } }
          );
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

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
    <section
      ref={sectionRef}
      id="global-reach"
      style={{
        padding: 'clamp(6rem, 12vw, 12rem) 0',
        backgroundColor: 'var(--color-cream)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Subtle divider */}
      <div style={{ position: 'absolute', top: 0, left: 'var(--spacing-gutter)', right: 'var(--spacing-gutter)', height: 1, backgroundColor: 'var(--color-divider)' }} />

      <div className="container-wide">
        {/* Header with stats inline */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '2rem', marginBottom: 'clamp(3rem, 6vw, 4rem)' }}>
          <div style={{ maxWidth: 500 }}>
            <SectionLabel>{GLOBAL.tag}</SectionLabel>
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
              fontWeight: 800, lineHeight: 1.0, letterSpacing: '-0.03em',
              color: 'var(--color-charcoal)',
            }}>
              Trusted Across<br />Borders.
            </h2>
          </div>
          <div style={{ display: 'flex', gap: 'clamp(2rem, 4vw, 4rem)' }}>
            {[
              { value: '15+', label: 'Nations' },
              { value: '120+', label: 'Clients' },
              { value: '45+', label: 'Varieties' },
            ].map((stat) => (
              <div key={stat.label} style={{ textAlign: 'center' }}>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', fontWeight: 800, color: 'var(--color-charcoal)', display: 'block' }}>{stat.value}</span>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.5625rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--color-stone-400)' }}>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Map Container — refined */}
        <div
          ref={mapWrapRef}
          style={{
            maxWidth: 850,
            margin: '0 auto clamp(3rem, 6vw, 4rem)',
            position: 'relative',
            padding: 'clamp(1.5rem, 3vw, 2.5rem)',
            backgroundColor: 'var(--color-offwhite)',
            borderRadius: 'var(--radius-xl)',
            border: '1px solid var(--color-divider)',
          }}
        >
          {/* Region tooltip on hover */}
          {hoveredRegion && (
            <div style={{
              position: 'absolute', top: '1rem', right: '1.5rem',
              backgroundColor: 'var(--color-charcoal)', color: 'var(--color-cream)',
              padding: '0.375rem 0.875rem', borderRadius: 'var(--radius-sm)',
              fontFamily: 'var(--font-display)', fontSize: '0.6875rem', fontWeight: 600,
              letterSpacing: '0.06em', textTransform: 'uppercase', zIndex: 10,
              transition: 'opacity 0.2s',
            }}>
              {hoveredRegion}
            </div>
          )}

          <svg
            ref={svgRef}
            viewBox="0 0 900 400"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ width: '100%', height: 'auto' }}
          >
            {/* Subtle dot grid instead of harsh lines */}
            {Array.from({ length: 18 }, (_, i) =>
              Array.from({ length: 8 }, (_, j) => (
                <circle key={`grid-${i}-${j}`} cx={i * 50 + 25} cy={j * 50 + 25} r="0.6" fill="var(--color-stone-200)" />
              ))
            )}

            {/* Route lines with glow */}
            {routePaths.map((d, i) => (
              <g key={i}>
                <path className="route-line" d={d} stroke="var(--color-maroon)" strokeWidth="3" fill="none" opacity="0.06" />
                <path className="route-line" d={d} stroke="var(--color-maroon)" strokeWidth="1" fill="none" opacity="0.5" strokeLinecap="round" />
              </g>
            ))}

            {/* Source pulse ring */}
            <circle className="source-pulse" cx={INDIA_DOT.x} cy={INDIA_DOT.y} r="5" fill="none" stroke="var(--color-maroon)" strokeWidth="1" opacity="0.5" />
            
            {/* India source dot */}
            <circle cx={INDIA_DOT.x} cy={INDIA_DOT.y} r="7" fill="var(--color-maroon)" />
            <circle cx={INDIA_DOT.x} cy={INDIA_DOT.y} r="3" fill="var(--color-cream)" />
            <text x={INDIA_DOT.x + 14} y={INDIA_DOT.y + 4} fill="var(--color-maroon)" style={{ fontSize: '9px', fontFamily: 'var(--font-display)', fontWeight: 700, letterSpacing: '0.12em' }}>INDIA</text>

            {/* Destination dots */}
            {DOTS.map((dot, i) => (
              <g key={i}>
                <circle
                  className="map-dot"
                  cx={dot.x} cy={dot.y} r={dot.label ? 4.5 : 2.5}
                  fill={hoveredRegion === dot.region ? 'var(--color-maroon)' : 'var(--color-stone-400)'}
                  style={{ cursor: 'pointer', transition: 'fill 0.3s' }}
                  onMouseEnter={() => setHoveredRegion(dot.region)}
                  onMouseLeave={() => setHoveredRegion(null)}
                />
                {dot.label && (
                  <text className="map-dot" x={dot.x + 8} y={dot.y - 6} fill="var(--color-stone-500)" style={{ fontSize: '7px', fontFamily: 'var(--font-display)', fontWeight: 600, letterSpacing: '0.08em' }}>
                    {dot.label}
                  </text>
                )}
              </g>
            ))}
          </svg>
        </div>

        {/* Region cards — refined inline layout */}
        <div
          ref={regionsRef}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(170px, 100%), 1fr))',
            gap: 'clamp(0.75rem, 1.5vw, 1rem)',
          }}
        >
          {GLOBAL.regions.map((region) => (
            <div
              key={region.name}
              className="card-lift"
              style={{
                padding: 'clamp(1.25rem, 2vw, 1.5rem)',
                backgroundColor: 'var(--color-warm-white)',
                border: '1px solid var(--color-divider)',
                borderRadius: 'var(--radius-lg)',
                borderLeft: '2px solid var(--color-maroon)',
              }}
            >
              <h3 style={{
                fontFamily: 'var(--font-display)', fontSize: '0.875rem', fontWeight: 700,
                color: 'var(--color-charcoal)', letterSpacing: '-0.01em',
                marginBottom: '0.5rem',
              }}>
                {region.name}
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                {region.countries.map((country) => (
                  <span key={country} style={{
                    fontFamily: 'var(--font-body)', fontSize: '0.75rem',
                    color: 'var(--color-charcoal-muted)',
                  }}>
                    {country}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
