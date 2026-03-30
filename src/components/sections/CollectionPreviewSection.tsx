'use client';

import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import SectionLabel from '@/components/ui/SectionLabel';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const SHOWCASE_SLABS = [
  { name: 'Absolute Black', origin: 'Karnataka', finish: 'Polished', image: '/image-3/DSC04170.webp', color: '#1a1a1a' },
  { name: 'Steel Grey', origin: 'Andhra Pradesh', finish: 'Leathered', image: '/image-3/DSC04134.webp', color: '#5A5A5A' },
  { name: 'Ivory Fantasy', origin: 'Rajasthan', finish: 'Honed', image: '/image-3/DSC04066.webp', color: '#D4C5AA' },
];

export default function CollectionPreviewSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const panelsRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !panelsRef.current) return;

    const ctx = gsap.context(() => {
      const panels = panelsRef.current!.children;

      // Set all panels after first to initial state
      gsap.set(Array.from(panels).slice(1), { opacity: 0, scale: 1.15, filter: 'blur(8px)' });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          scrub: 1,
          end: () => `+=${SHOWCASE_SLABS.length * 120}%`,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressRef.current) {
              progressRef.current.style.transform = `scaleX(${self.progress})`;
            }
          },
        },
      });

      // Cross-fade between slab panels
      for (let i = 0; i < panels.length - 1; i++) {
        tl.to(panels[i], { opacity: 0, scale: 0.9, filter: 'blur(4px)', duration: 0.5 })
          .fromTo(panels[i + 1],
            { opacity: 0, scale: 1.15, filter: 'blur(8px)' },
            { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 0.5 },
            '<0.1'
          );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="pin-spacer-react-fix">
    <div
      ref={sectionRef}
      style={{
        height: '100vh',
        position: 'relative',
        overflow: 'hidden',
        backgroundColor: 'var(--color-charcoal)',
      }}
    >
      {/* Header overlay */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 20,
          padding: 'clamp(2rem, 4vw, 3rem) 0',
        }}
      >
        <div className="container-wide" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <SectionLabel><span style={{ color: 'rgba(255,255,255,0.5)' }}>Our Collection</span></SectionLabel>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2rem, 4vw, 3.5rem)',
                fontWeight: 800,
                lineHeight: 1,
                letterSpacing: '-0.03em',
                color: '#fff',
              }}
            >
              45+ Colours. One Standard.
            </h2>
          </div>
          <Link
            href="/collection"
            className="hide-mobile"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              color: 'rgba(255,255,255,0.6)',
              fontFamily: 'var(--font-display)',
              fontSize: '0.75rem',
              fontWeight: 600,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              textDecoration: 'none',
              transition: 'color 0.3s',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.color = '#fff'; }}
            onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.6)'; }}
          >
            <span>View All</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>

      {/* Slab panels — stacked fullscreen */}
      <div ref={panelsRef} style={{ width: '100%', height: '100%', position: 'relative' }}>
        {SHOWCASE_SLABS.map((slab, i) => (
          <div
            key={slab.name}
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Image
              src={slab.image}
              alt={`${slab.name} granite slab`}
              fill
              style={{ objectFit: 'cover' }}
              sizes="100vw"
              priority={i === 0}
            />
            {/* Dark gradient for text readability */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to top, rgba(0,0,0,0.5), transparent 50%)',
                pointerEvents: 'none',
              }}
            />
            {/* Slab info */}
            <div
              style={{
                position: 'absolute',
                bottom: 'clamp(4rem, 8vw, 6rem)',
                left: 0,
                right: 0,
                zIndex: 5,
              }}
            >
              <div className="container-wide">
                <div style={{ display: 'flex', alignItems: 'end', justifyContent: 'space-between', gap: '2rem' }}>
                  <div>
                    <h3
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 'clamp(2.5rem, 6vw, 5rem)',
                        fontWeight: 800,
                        color: '#fff',
                        lineHeight: 1,
                        letterSpacing: '-0.03em',
                        marginBottom: '0.75rem',
                      }}
                    >
                      {slab.name}
                    </h3>
                    <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                      <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: 'rgba(255,255,255,0.5)' }}>
                        {slab.origin}, India
                      </span>
                      <span
                        style={{
                          padding: '0.25rem 0.75rem',
                          border: '1px solid rgba(255,255,255,0.2)',
                          borderRadius: 'var(--radius-sm)',
                          fontFamily: 'var(--font-display)',
                          fontSize: '0.625rem',
                          fontWeight: 600,
                          letterSpacing: '0.08em',
                          textTransform: 'uppercase',
                          color: 'rgba(255,255,255,0.6)',
                        }}
                      >
                        {slab.finish}
                      </span>
                    </div>
                  </div>
                  <span
                    className="hide-mobile"
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 'clamp(5rem, 10vw, 9rem)',
                      fontWeight: 900,
                      color: 'rgba(255,255,255,0.06)',
                      lineHeight: 0.85,
                      letterSpacing: '-0.04em',
                    }}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Progress bar */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 3,
          backgroundColor: 'rgba(255,255,255,0.1)',
          zIndex: 30,
        }}
      >
        <div
          ref={progressRef}
          style={{
            width: '100%',
            height: '100%',
            backgroundColor: 'var(--color-maroon-light)',
            transformOrigin: 'left',
            transform: 'scaleX(0)',
          }}
        />
      </div>
    </div>
    </div>
  );
}
