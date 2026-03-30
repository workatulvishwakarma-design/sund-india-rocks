'use client';

import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function CTASection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLAnchorElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !headlineRef.current) return;

    const ctx = gsap.context(() => {
      // Split headline word reveal
      const words = headlineRef.current!.querySelectorAll('.cta-word');
      words.forEach((word, i) => {
        gsap.fromTo(word,
          { y: '120%', rotateX: 40 },
          {
            y: '0%', rotateX: 0,
            duration: 1.2, delay: i * 0.08,
            ease: 'power4.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 70%',
              toggleActions: 'play none none none',
            },
          }
        );
      });

      // Image clip-path open
      if (imageRef.current) {
        gsap.fromTo(imageRef.current,
          { clipPath: 'inset(100% 0 0 0)' },
          {
            clipPath: 'inset(0% 0 0 0)',
            duration: 1.6, ease: 'power3.inOut',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 60%',
              toggleActions: 'play none none none',
            },
          }
        );

        // Inner parallax
        const img = imageRef.current.querySelector('img');
        if (img) {
          gsap.to(img, {
            yPercent: -15,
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

      // Accent line draw
      if (lineRef.current) {
        gsap.fromTo(lineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1, duration: 1.4, ease: 'power3.inOut',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 65%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      // Subtext + Button
      if (subRef.current) {
        gsap.fromTo(subRef.current,
          { y: 30, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', delay: 0.4,
            scrollTrigger: { trigger: sectionRef.current, start: 'top 65%', toggleActions: 'play none none none' },
          }
        );
      }
      if (btnRef.current) {
        gsap.fromTo(btnRef.current,
          { y: 20, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', delay: 0.6,
            scrollTrigger: { trigger: sectionRef.current, start: 'top 65%', toggleActions: 'play none none none' },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const headlineWords = ["Let's", 'Build', 'Something', 'Exceptional.'];

  return (
    <section
      ref={sectionRef}
      style={{
        position: 'relative',
        overflow: 'hidden',
        backgroundColor: 'var(--color-cream)',
      }}
    >
      {/* Subtle dot grid — light theme */}
      <div style={{
        position: 'absolute', inset: 0, opacity: 0.03, pointerEvents: 'none',
        backgroundImage: `radial-gradient(circle, var(--color-charcoal) 0.5px, transparent 0.5px)`,
        backgroundSize: '24px 24px',
      }} />

      {/* Top divider */}
      <div style={{ position: 'absolute', top: 0, left: 'var(--spacing-gutter)', right: 'var(--spacing-gutter)', height: 1, backgroundColor: 'var(--color-divider)' }} />

      <div className="container-wide cta-split" style={{
        display: 'grid',
        gridTemplateColumns: '1.2fr 0.8fr',
        gap: 0,
        minHeight: '80vh',
        alignItems: 'center',
      }}>

        {/* Left — Typography + CTA */}
        <div style={{
          padding: 'clamp(4rem, 10vw, 10rem) 0',
          paddingRight: 'clamp(2rem, 6vw, 6rem)',
        }}>
          {/* Label */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.75rem',
            marginBottom: 'clamp(2rem, 4vw, 3rem)',
          }}>
            <div style={{ width: 32, height: 2, backgroundColor: 'var(--color-maroon)' }} />
            <span style={{
              fontFamily: 'var(--font-display)', fontSize: '0.6875rem', fontWeight: 700,
              letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--color-stone-400)',
            }}>
              Ready for Your Project
            </span>
          </div>

          {/* Headline */}
          <h2
            ref={headlineRef}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.5rem, 8vw, 6rem)',
              fontWeight: 800,
              lineHeight: 0.95,
              letterSpacing: '-0.04em',
              color: 'var(--color-charcoal)',
              marginBottom: 'clamp(2rem, 4vw, 3rem)',
              perspective: '1000px',
            }}
          >
            {headlineWords.map((word, i) => (
              <span key={i} style={{ display: 'inline-block', overflow: 'hidden', marginRight: '0.25em', verticalAlign: 'top' }}>
                <span className="cta-word" style={{
                  display: 'inline-block',
                  willChange: 'transform',
                  transformStyle: 'preserve-3d',
                }}>
                  {word}
                </span>
              </span>
            ))}
          </h2>

          {/* Accent line */}
          <div
            ref={lineRef}
            style={{
              width: 80, height: 3, backgroundColor: 'var(--color-maroon)',
              marginBottom: 'clamp(1.5rem, 3vw, 2.5rem)',
              transformOrigin: 'left',
            }}
          />

          {/* Sub copy */}
          <p
            ref={subRef}
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'clamp(1rem, 1.3vw, 1.125rem)',
              lineHeight: 1.7,
              color: 'var(--color-charcoal-muted)',
              maxWidth: 420,
              marginBottom: 'clamp(2.5rem, 5vw, 3.5rem)',
            }}
          >
            Whether you need premium granite for a luxury development or reliable supply for large-scale projects — we&apos;re ready to deliver.
          </p>

          {/* CTA Button — dark on light */}
          <Link
            ref={btnRef as any}
            href="/contact"
            className="btn-primary"
            style={{
              backgroundColor: 'var(--color-charcoal)',
              color: 'var(--color-cream)',
              padding: '1.25rem 3rem',
            }}
          >
            <span>Discuss Your Requirements</span>
            <ArrowRight size={16} />
          </Link>

          {/* Secondary link */}
          <div style={{ marginTop: '1.5rem' }}>
            <a
              href="mailto:exports@sggroup.com"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '0.75rem',
                fontWeight: 600,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'var(--color-stone-400)',
                textDecoration: 'none',
                transition: 'color 0.3s',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--color-maroon)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--color-stone-400)'; }}
            >
              or email exports@sggroup.com →
            </a>
          </div>
        </div>

        {/* Right — Full-height architectural image */}
        <div
          ref={imageRef}
          className="cta-image"
          style={{
            position: 'relative',
            height: '100%',
            minHeight: '80vh',
            overflow: 'hidden',
            borderRadius: 'var(--radius-xl) 0 0 var(--radius-xl)',
          }}
        >
          <Image
            src="/image-3/DSC02267.webp"
            alt="Premium granite in luxury architecture"
            fill
            style={{ objectFit: 'cover', objectPosition: 'center' }}
            sizes="(max-width: 768px) 100vw, 40vw"
          />
          {/* Gradient overlay for blending */}
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(to right, var(--color-cream) 0%, transparent 25%)',
            pointerEvents: 'none',
          }} />
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(to top, rgba(0,0,0,0.15), transparent 40%)',
            pointerEvents: 'none',
          }} />
        </div>
      </div>
    </section>
  );
}
