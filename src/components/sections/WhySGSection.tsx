'use client';

import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import { VALUES } from '@/lib/constants';
import SectionLabel from '@/components/ui/SectionLabel';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const EDITORIAL_IMAGES = [
  '/image-1/DJI_0523.webp',
  '/image-2/DSC02381.webp',
  '/image-3/DSC03867.webp',
];

export default function WhySGSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const rowsRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !rowsRef.current) return;

    const ctx = gsap.context(() => {
      // Heading word reveal
      if (headingRef.current) {
        const words = headingRef.current.querySelectorAll('.word-reveal');
        gsap.fromTo(words,
          { y: '110%', opacity: 0 },
          {
            y: '0%', opacity: 1,
            duration: 1.2, stagger: 0.07, ease: 'power4.out',
            scrollTrigger: {
              trigger: headingRef.current,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      const rows = rowsRef.current!.children;
      Array.from(rows).forEach((row, i) => {
        const dir = i % 2 === 0 ? -60 : 60;

        // Row slides in from alternating sides
        gsap.fromTo(row,
          { x: dir, opacity: 0 },
          {
            x: 0, opacity: 1,
            duration: 1.2, ease: 'power3.out',
            scrollTrigger: {
              trigger: row,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        );

        // Image clip-path reveal
        const imgWrap = row.querySelector('.editorial-img');
        if (imgWrap) {
          gsap.fromTo(imgWrap,
            { clipPath: 'inset(100% 0 0 0)' },
            {
              clipPath: 'inset(0% 0 0 0)',
              duration: 1.4,
              ease: 'power4.inOut',
              scrollTrigger: {
                trigger: row,
                start: 'top 82%',
                toggleActions: 'play none none none',
              },
            }
          );
        }

        // Image parallax within each row
        const img = row.querySelector('.editorial-img img');
        if (img) {
          gsap.to(img, {
            yPercent: -12,
            scale: 1.04,
            ease: 'none',
            scrollTrigger: {
              trigger: row,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.5,
            },
          });
        }

        // Stagger text content within each row
        const textItems = row.querySelectorAll('.value-item');
        textItems.forEach((item, j) => {
          gsap.fromTo(item,
            { y: 30, opacity: 0 },
            {
              y: 0, opacity: 1,
              duration: 0.8,
              delay: 0.3 + j * 0.15,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: row,
                start: 'top 80%',
                toggleActions: 'play none none none',
              },
            }
          );
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const editorialRows = [
    { values: VALUES.slice(0, 2), image: EDITORIAL_IMAGES[0], imageLeft: true },
    { values: VALUES.slice(2, 4), image: EDITORIAL_IMAGES[1], imageLeft: false },
    { values: VALUES.slice(4, 6), image: EDITORIAL_IMAGES[2], imageLeft: true },
  ];

  return (
    <section
      ref={sectionRef}
      id="why-sg"
      style={{
        padding: 'clamp(6rem, 12vw, 12rem) 0',
        backgroundColor: 'var(--color-cream)',
        position: 'relative',
      }}
    >
      <div style={{ position: 'absolute', top: 0, left: 'var(--spacing-gutter)', right: 'var(--spacing-gutter)', height: 1, backgroundColor: 'var(--color-divider)' }} />

      <div className="container-wide">
        <div style={{ textAlign: 'center', marginBottom: 'clamp(4rem, 8vw, 6rem)' }}>
          <SectionLabel className="justify-center">Why SG Group</SectionLabel>
          <h2
            ref={headingRef}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
              fontWeight: 800, lineHeight: 1.0, letterSpacing: '-0.03em',
              color: 'var(--color-charcoal)',
              perspective: '800px',
            }}
          >
            {['Built', 'on', 'Principles.'].map((word, i) => (
              <span key={i} className="word-overflow">
                <span className="word-reveal">{word}</span>
              </span>
            ))}
            <br />
            {['Proven', 'by', 'Performance.'].map((word, i) => (
              <span key={i + 3} className="word-overflow">
                <span className="word-reveal">{word}</span>
              </span>
            ))}
          </h2>
        </div>

        <div ref={rowsRef} style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(3rem, 6vw, 5rem)' }}>
          {editorialRows.map((row, rowIdx) => (
            <div
              key={rowIdx}
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 'clamp(2rem, 4vw, 4rem)',
                alignItems: 'center',
              }}
              className="grid-adaptive-2"
            >
              {/* Image with clip reveal + zoom-on-hover */}
              <div
                className="editorial-img img-zoom-hover"
                style={{
                  order: row.imageLeft ? 0 : 1,
                  aspectRatio: '4/3',
                  borderRadius: 'var(--radius-lg)',
                  overflow: 'hidden',
                  position: 'relative',
                  cursor: 'default',
                }}
              >
                <Image
                  src={row.image}
                  alt={`SG Group values — ${row.values.map(v => v.title).join(' & ')}`}
                  fill
                  style={{ objectFit: 'cover', transition: 'transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)' }}
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>

              {/* Values */}
              <div style={{ order: row.imageLeft ? 1 : 0 }}>
                {row.values.map((value, i) => (
                  <div
                    key={value.title}
                    className="value-item"
                    style={{
                      padding: 'clamp(1.5rem, 2.5vw, 2rem) 0',
                      borderBottom: i < row.values.length - 1 ? '1px solid var(--color-divider)' : 'none',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                      <span style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '0.625rem', fontWeight: 700,
                        color: 'var(--color-maroon)', letterSpacing: '0.12em',
                      }}>
                        {String(rowIdx * 2 + i + 1).padStart(2, '0')}
                      </span>
                      <h3 style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 'clamp(1.125rem, 1.5vw, 1.375rem)',
                        fontWeight: 700, color: 'var(--color-charcoal)', letterSpacing: '-0.01em',
                      }}>
                        {value.title}
                      </h3>
                    </div>
                    <p style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.875rem', lineHeight: 1.75,
                      color: 'var(--color-charcoal-muted)',
                      paddingLeft: '2.25rem', maxWidth: 400,
                    }}>
                      {value.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
