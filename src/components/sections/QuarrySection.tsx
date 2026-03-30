'use client';

import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import { QUARRY } from '@/lib/constants';
import SectionLabel from '@/components/ui/SectionLabel';
import { Mountain, Users, Gem, Palette, CalendarCheck } from 'lucide-react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const pointIcons = [Mountain, Users, Gem, Palette, CalendarCheck];

export default function QuarrySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const pointsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Diagonal clip-path reveal on image
      if (imageRef.current) {
        gsap.fromTo(imageRef.current,
          { clipPath: 'polygon(0 0, 0 0, 0 100%, 0 100%)' },
          {
            clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
            duration: 1.6, ease: 'power3.inOut',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 60%',
              toggleActions: 'play none none none',
            },
          }
        );

        // Parallax on the inner image
        const img = imageRef.current.querySelector('img');
        if (img) {
          gsap.to(img, {
            yPercent: -12,
            scale: 1.05,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.5,
            },
          });
        }
      }

      // Content entry
      if (contentRef.current) {
        gsap.fromTo(contentRef.current,
          { y: 50, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 1, ease: 'power3.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 55%', toggleActions: 'play none none none' },
          }
        );
      }

      // Stagger the points with icons
      if (pointsRef.current) {
        const items = pointsRef.current.children;
        Array.from(items).forEach((item, i) => {
          gsap.fromTo(item,
            { x: 40, opacity: 0 },
            {
              x: 0, opacity: 1, duration: 0.7, delay: i * 0.1, ease: 'power3.out',
              scrollTrigger: { trigger: pointsRef.current, start: 'top 80%', toggleActions: 'play none none none' },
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
      id="quarry"
      style={{ position: 'relative', overflow: 'hidden', backgroundColor: 'var(--color-offwhite)' }}
    >
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', minHeight: '85vh' }}>
        {/* Left: Quarry image with diagonal clip reveal */}
        <div
          ref={imageRef}
          style={{ position: 'relative', overflow: 'hidden', minHeight: 500 }}
        >
          <Image
            src="/image-1/DJI_0555.webp"
            alt="Granite quarry operations"
            fill
            style={{ objectFit: 'cover', objectPosition: 'center' }}
            sizes="50vw"
          />
          {/* Topographic contour lines */}
          <svg
            viewBox="0 0 400 600"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{
              position: 'absolute', inset: 0, width: '100%', height: '100%',
              opacity: 0.1, pointerEvents: 'none',
            }}
          >
            <path d="M0 100 Q100 80 200 120 T400 100" stroke="white" strokeWidth="0.8" fill="none" />
            <path d="M0 200 Q80 170 200 210 T400 190" stroke="white" strokeWidth="0.8" fill="none" />
            <path d="M0 300 Q120 280 200 320 T400 300" stroke="white" strokeWidth="0.8" fill="none" />
            <path d="M0 400 Q90 370 200 410 T400 390" stroke="white" strokeWidth="0.8" fill="none" />
            <path d="M0 500 Q110 480 200 520 T400 500" stroke="white" strokeWidth="0.8" fill="none" />
          </svg>
        </div>

        {/* Right: Content with icon-led bullet points */}
        <div
          ref={contentRef}
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            padding: 'clamp(3rem, 6vw, 6rem) clamp(2rem, 5vw, 5rem)',
          }}
        >
          <SectionLabel>{QUARRY.tag}</SectionLabel>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
            fontWeight: 800, lineHeight: 0.95, letterSpacing: '-0.03em',
            color: 'var(--color-charcoal)',
            marginBottom: 'clamp(1.5rem, 2vw, 2rem)',
          }}>
            Rooted in<br />the Earth.
          </h2>

          <div style={{ width: 48, height: 3, backgroundColor: 'var(--color-maroon)', marginBottom: 'clamp(1.5rem, 2vw, 2rem)' }} />

          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: 'clamp(0.9375rem, 1.1vw, 1.0625rem)',
            lineHeight: 1.8, color: 'var(--color-charcoal-muted)',
            maxWidth: 440, marginBottom: 'clamp(2rem, 3vw, 3rem)',
          }}>
            Our strength begins at the source. With proprietary quarries and an extensive network across India&apos;s premier granite regions.
          </p>

          <div ref={pointsRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
            {QUARRY.points.map((point, i) => {
              const Icon = pointIcons[i] || Mountain;
              return (
                <div
                  key={point}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '1rem',
                    padding: '0.875rem 1.25rem',
                    borderLeft: '2px solid var(--color-divider)',
                    borderRadius: '0 var(--radius-md) var(--radius-md) 0',
                    transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                    backgroundColor: 'transparent',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'var(--color-maroon)';
                    e.currentTarget.style.backgroundColor = 'var(--color-warm-white)';
                    e.currentTarget.style.transform = 'translateX(4px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'var(--color-divider)';
                    e.currentTarget.style.backgroundColor = 'transparent';
                    e.currentTarget.style.transform = 'translateX(0)';
                  }}
                >
                  <div style={{
                    width: 32, height: 32, borderRadius: 'var(--radius-sm)',
                    backgroundColor: 'var(--color-stone-50)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                  }}>
                    <Icon size={14} color="var(--color-maroon)" strokeWidth={1.5} />
                  </div>
                  <span style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.9375rem',
                    color: 'var(--color-charcoal)',
                    fontWeight: 500,
                  }}>
                    {point}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
