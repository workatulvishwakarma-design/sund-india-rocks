'use client';

import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Factory, Wrench, Gauge, Shield, Droplets, Eye } from 'lucide-react';
import { INFRASTRUCTURE } from '@/lib/constants';
import SectionLabel from '@/components/ui/SectionLabel';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const facilityIcons = [Factory, Wrench, Gauge, Shield, Droplets, Eye];

export default function InfrastructureSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 769px)', () => {
      // Pin the image column
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom bottom',
        pin: imageWrapRef.current,
        pinSpacing: false,
      });

      // Parallax on the pinned factory image
      const img = imageWrapRef.current?.querySelector('img');
      if (img) {
        gsap.to(img, {
          yPercent: -8,
          scale: 1.06,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 1.5,
          },
        });
      }

      // Clip-path reveal on the image container
      const imageContainer = imageWrapRef.current?.querySelector('.infra-image-frame');
      if (imageContainer) {
        gsap.fromTo(imageContainer,
          { clipPath: 'inset(15% 5% 15% 5%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.4, ease: 'power4.inOut',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 60%',
              toggleActions: 'play none none none',
            }
          }
        );
      }
    });

    // Heading reveal
    mm.add('all', () => {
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
    });

    // Stagger cards with alternating entry
    mm.add('all', () => {
      if (cardsRef.current) {
        const cards = cardsRef.current.children;
        Array.from(cards).forEach((card, i) => {
          const xDir = i % 2 === 0 ? -30 : 30;
          gsap.fromTo(card,
            { y: 40, x: xDir, opacity: 0, scale: 0.97 },
            {
              y: 0, x: 0, opacity: 1, scale: 1,
              duration: 0.9, ease: 'power3.out',
              scrollTrigger: { trigger: card, start: 'top 88%', toggleActions: 'play none none none' },
            }
          );
        });
      }
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="infrastructure"
      style={{ position: 'relative', backgroundColor: 'var(--color-cream)' }}
    >
      <div
        className="container-wide"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 'clamp(3rem, 6vw, 6rem)',
          minHeight: '100vh',
        }}
      >
        {/* Left: Pinned factory image with parallax */}
        <div
          ref={imageWrapRef}
          className="hide-mobile"
          style={{
            height: '100vh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            paddingTop: '5rem',
            paddingBottom: '3rem',
          }}
        >
          <div
            className="infra-image-frame"
            style={{
              width: '100%',
              height: '75vh',
              borderRadius: 'var(--radius-lg)',
              overflow: 'hidden',
              position: 'relative',
            }}
          >
            <Image
              src="/image-2/DSC04069.webp"
              alt="SG Group manufacturing facility"
              fill
              style={{ objectFit: 'cover' }}
              sizes="50vw"
            />
            {/* Technical grid overlay */}
            <svg
              viewBox="0 0 400 500"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{
                position: 'absolute', inset: 0, width: '100%', height: '100%',
                opacity: 0.1, pointerEvents: 'none',
              }}
            >
              <line x1="50" y1="0" x2="50" y2="500" stroke="white" strokeWidth="0.5" strokeDasharray="4 8" />
              <line x1="150" y1="0" x2="150" y2="500" stroke="white" strokeWidth="0.5" strokeDasharray="4 8" />
              <line x1="250" y1="0" x2="250" y2="500" stroke="white" strokeWidth="0.5" strokeDasharray="4 8" />
              <line x1="350" y1="0" x2="350" y2="500" stroke="white" strokeWidth="0.5" strokeDasharray="4 8" />
              <line x1="0" y1="100" x2="400" y2="100" stroke="white" strokeWidth="0.5" strokeDasharray="4 8" />
              <line x1="0" y1="250" x2="400" y2="250" stroke="white" strokeWidth="0.5" strokeDasharray="4 8" />
              <line x1="0" y1="400" x2="400" y2="400" stroke="white" strokeWidth="0.5" strokeDasharray="4 8" />
            </svg>
            <div style={{
              position: 'absolute', bottom: 0, left: 0, right: 0,
              padding: 'clamp(1.5rem, 3vw, 2.5rem)',
              background: 'linear-gradient(to top, rgba(26,22,18,0.8), transparent)',
            }}>
              <span style={{
                fontFamily: 'var(--font-display)', fontSize: '0.625rem', fontWeight: 700,
                letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)',
              }}>
                Advanced Processing Facility
              </span>
            </div>
          </div>
        </div>

        {/* Right: Scrolling facilities */}
        <div ref={cardsRef} style={{ paddingTop: 'clamp(6rem, 12vw, 10rem)', paddingBottom: 'clamp(4rem, 8vw, 6rem)' }}>
          <div style={{ marginBottom: 'clamp(3rem, 5vw, 4rem)' }}>
            <SectionLabel>{INFRASTRUCTURE.tag}</SectionLabel>
            <h2
              ref={headingRef}
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
                fontWeight: 800, lineHeight: 1.0, letterSpacing: '-0.03em',
                color: 'var(--color-charcoal)', marginBottom: '1.5rem',
                perspective: '800px',
              }}
            >
              {['Precision', 'at'].map((w, i) => (
                <span key={i} className="word-overflow"><span className="word-reveal">{w}</span></span>
              ))}
              <br />
              {['Every', 'Stage.'].map((w, i) => (
                <span key={i + 2} className="word-overflow"><span className="word-reveal">{w}</span></span>
              ))}
            </h2>
            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'clamp(0.9375rem, 1.1vw, 1.0625rem)',
              lineHeight: 1.75, color: 'var(--color-charcoal-muted)', maxWidth: 460,
            }}>
              {INFRASTRUCTURE.description}
            </p>
          </div>

          {INFRASTRUCTURE.facilities.map((facility, i) => {
            const Icon = facilityIcons[i] || Factory;
            return (
              <div
                key={facility.name}
                className="card-lift"
                style={{
                  padding: 'clamp(1.5rem, 2.5vw, 2rem)',
                  marginBottom: 'clamp(1rem, 2vw, 1.5rem)',
                  backgroundColor: 'var(--color-warm-white)',
                  border: '1px solid var(--color-divider)',
                  borderRadius: 'var(--radius-lg)',
                  cursor: 'default',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.75rem' }}>
                  <div style={{
                    width: 40, height: 40,
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: 'var(--color-stone-50)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                  }}>
                    <Icon size={18} color="var(--color-maroon)" strokeWidth={1.5} />
                  </div>
                  <h3 style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.0625rem', fontWeight: 700,
                    color: 'var(--color-charcoal)', letterSpacing: '-0.01em',
                  }}>
                    {facility.name}
                  </h3>
                  <span style={{
                    marginLeft: 'auto',
                    fontFamily: 'var(--font-display)',
                    fontSize: '0.5625rem', fontWeight: 700,
                    letterSpacing: '0.08em', textTransform: 'uppercase',
                    color: 'var(--color-stone-400)',
                  }}>
                    {facility.capacity}
                  </span>
                </div>
                <p style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.8125rem', lineHeight: 1.65,
                  color: 'var(--color-charcoal-muted)',
                }}>
                  {facility.description}
                </p>
              </div>
            );
          })}

          <div style={{ marginTop: 'clamp(2rem, 3vw, 3rem)' }}>
            <Link href="/infrastructure" className="btn-secondary">
              <span>Explore Infrastructure</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
