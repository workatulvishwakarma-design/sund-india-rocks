'use client';

import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import PageHero from '@/components/ui/PageHero';
import SectionLabel from '@/components/ui/SectionLabel';
import CTASection from '@/components/sections/CTASection';
import { useHorizontalScroll } from '@/lib/useGSAPAnimations';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const APPLICATION_SECTORS = [
  { title: 'Commercial Facades', desc: 'Curtain walling systems and exterior cladding for office towers, retail complexes, and hospitality buildings.', image: '/image-2/DSC04135.webp' },
  { title: 'Luxury Residences', desc: 'Flooring, countertops, and feature walls for premium residential developments and private estates.', image: '/image-2/DSC02510.webp' },
  { title: 'Public Infrastructure', desc: 'Paving, stairways, and structural elements for government buildings, airports, and transit hubs.', image: '/image-1/DJI_0547.webp' },
  { title: 'Hospitality & Interiors', desc: 'Statement pieces, reception areas, and bathroom installations for five-star hotels and restaurants.', image: '/image-3/DSC03930.webp' },
];

const SHOWCASE_PROJECTS = [
  { name: 'Al Habtoor Tower', location: 'Dubai, UAE', type: 'Commercial Facade', image: '/image-2/DSC04144.webp', area: '45,000 sqm' },
  { name: 'Palazzo Reale', location: 'Milan, Italy', type: 'Heritage Restoration', image: '/image-3/DSC02267.webp', area: '12,000 sqm' },
  { name: 'Raffles City', location: 'Singapore', type: 'Mixed Development', image: '/image-1/DJI_0555.webp', area: '28,000 sqm' },
  { name: 'One Riverside', location: 'London, UK', type: 'Luxury Residential', image: '/image-1/DJI_0580.webp', area: '18,500 sqm' },
];

export default function ProjectsContent() {
  const sectorsRef = useRef<HTMLDivElement>(null);
  const { triggerRef: horizontalTrigger, scrollRef: horizontalContainer } = useHorizontalScroll();

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Application sectors: alternating card reveal
      if (sectorsRef.current) {
        Array.from(sectorsRef.current.children).forEach((card, i) => {
          const dir = i % 2 === 0 ? -50 : 50;
          gsap.fromTo(card,
            { x: dir, opacity: 0 },
            {
              x: 0, opacity: 1,
              duration: 1, ease: 'power3.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 88%',
                toggleActions: 'play none none none',
              },
            }
          );

          // Image clip reveal within each card 
          const imgWrap = card.querySelector('.sector-image');
          if (imgWrap) {
            gsap.fromTo(imgWrap,
              { clipPath: 'inset(100% 0 0 0)' },
              {
                clipPath: 'inset(0% 0 0 0)',
                duration: 1.2, ease: 'power4.inOut',
                scrollTrigger: { trigger: card, start: 'top 82%', toggleActions: 'play none none none' },
              }
            );
          }

          // Inner image parallax
          const img = card.querySelector('.sector-image img');
          if (img) {
            gsap.to(img, {
              yPercent: -12,
              ease: 'none',
              scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: 1.5 },
            });
          }
        });
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      <PageHero
        tag="Projects"
        headline="Built With SG Stone."
        description="From commercial skyscrapers to luxury residences, our granite forms the foundation of iconic projects across the globe."
      />

      {/* Application Sectors — Editorial Layout */}
      <section style={{ backgroundColor: 'var(--color-cream)', padding: 'clamp(4rem, 8vw, 6rem) 0' }}>
        <div className="container-wide">
          <div style={{ marginBottom: 'clamp(4rem, 8vw, 6rem)' }}>
            <SectionLabel>Application Sectors</SectionLabel>
            <h2 style={{
              fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
              fontWeight: 800, lineHeight: 1.05, letterSpacing: '-0.03em',
              color: 'var(--color-charcoal)',
            }}>
              Where Our Stone Lives.
            </h2>
          </div>

          <div ref={sectorsRef} style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(4rem, 8vw, 6rem)' }}>
            {APPLICATION_SECTORS.map((sector, i) => (
              <div
                key={sector.title}
                className="grid-adaptive-2"
                style={{ alignItems: 'center' }}
              >
                {/* Image — alternates sides */}
                <div
                  className="sector-image group"
                  style={{
                    order: i % 2 === 0 ? 0 : 1,
                    aspectRatio: '16/10',
                    borderRadius: 'var(--radius-lg)',
                    overflow: 'hidden',
                    position: 'relative',
                  }}
                >
                  <Image
                    src={sector.image}
                    alt={sector.title}
                    fill
                    className="transition-transform duration-[850ms] ease-out group-hover:scale-105"
                    style={{ objectFit: 'cover' }}
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>

                {/* Content */}
                <div style={{ order: i % 2 === 0 ? 1 : 0, paddingLeft: i % 2 === 0 ? 'clamp(0rem, 4vw, 4rem)' : 0, paddingRight: i % 2 !== 0 ? 'clamp(0rem, 4vw, 4rem)' : 0 }}>
                  <span style={{
                    fontFamily: 'var(--font-display)', fontSize: '0.625rem', fontWeight: 700,
                    color: 'var(--color-maroon)', letterSpacing: '0.12em',
                  }}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 style={{
                    fontFamily: 'var(--font-display)', fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
                    fontWeight: 700, color: 'var(--color-charcoal)', margin: '0.75rem 0 1.25rem',
                    letterSpacing: '-0.02em',
                  }}>
                    {sector.title}
                  </h3>
                  <p style={{
                    fontFamily: 'var(--font-body)', fontSize: '1rem', lineHeight: 1.8,
                    color: 'var(--color-charcoal-muted)', maxWidth: 420,
                  }}>
                    {sector.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Horizontal Showcase Gallery */}
      <div className="pin-spacer-react-fix">
      <section ref={horizontalTrigger} style={{ backgroundColor: 'var(--color-charcoal)', color: '#fff', overflow: 'hidden' }}>
        <div style={{ padding: 'clamp(4rem, 8vw, 6rem) 5% 0' }}>
          <SectionLabel light>Featured Installations</SectionLabel>
          <h2 style={{
            fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 5vw, 4rem)',
            fontWeight: 800, letterSpacing: '-0.03em', marginTop: '1rem', marginBottom: '2rem',
          }}>
            Project Showcase.
          </h2>
        </div>

        <div
          ref={horizontalContainer}
          style={{
            display: 'flex',
            height: '75vh',
            width: 'fit-content',
            minWidth: '100%',
            padding: '0 5% 3rem',
            gap: '3rem',
            alignItems: 'center',
          }}
        >
          {SHOWCASE_PROJECTS.map((project, i) => (
            <div
              key={project.name}
              style={{
                width: 'min(600px, 80vw)',
                height: '85%',
                flexShrink: 0,
                position: 'relative',
                overflow: 'hidden',
                borderRadius: 'var(--radius-lg)',
                cursor: 'default',
              }}
              className="group"
            >
              <Image
                src={project.image}
                alt={project.name}
                fill
                className="transition-transform duration-[850ms] ease-out group-hover:scale-105"
                style={{ objectFit: 'cover' }}
                sizes="(max-width: 768px) 90vw, 600px"
              />
              {/* Gradient overlay */}
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.6), transparent 60%)', pointerEvents: 'none' }} />

              {/* Project info */}
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: 'clamp(2rem, 4vw, 3rem)', zIndex: 2 }}>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.625rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', marginBottom: '0.5rem', display: 'block' }}>
                  {project.type} · {project.area}
                </span>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: '0.25rem' }}>
                  {project.name}
                </h3>
                <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.9375rem', color: 'rgba(255,255,255,0.6)' }}>
                  {project.location}
                </span>
              </div>

              {/* Ghost number */}
              <span style={{
                position: 'absolute', top: '1.5rem', right: '1.5rem',
                fontFamily: 'var(--font-display)', fontSize: '6rem', fontWeight: 900,
                color: 'rgba(255,255,255,0.05)', lineHeight: 0.85,
              }}>
                {String(i + 1).padStart(2, '0')}
              </span>
            </div>
          ))}
        </div>
      </section>
      </div>

      <CTASection />
    </>
  );
}
