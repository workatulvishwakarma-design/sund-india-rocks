'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { HERO, STATS } from '@/lib/constants';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const tagRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subtextRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const accentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !headlineRef.current) return;

    const ctx = gsap.context(() => {
      const heroWords = headlineRef.current!.querySelectorAll('.hero-word');

      // Master entrance timeline
      const master = gsap.timeline({ delay: 0.2 });

      // 1. Curtain overlay lifts
      master.fromTo(overlayRef.current,
        { scaleY: 1 },
        { scaleY: 0, duration: 1.4, ease: 'power4.inOut', transformOrigin: 'top' }
      );

      // 2. Background image zooms from 1.2 > 1 with slight blur clearing
      master.fromTo(imageRef.current,
        { scale: 1.2, filter: 'blur(4px)' },
        { scale: 1, filter: 'blur(0px)', duration: 2.8, ease: 'power2.out' },
        '-=1.0'
      );

      // 3. Tag enters
      master.fromTo(tagRef.current,
        { y: 20, opacity: 0, filter: 'blur(4px)' },
        { y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.7, ease: 'power3.out' },
        '-=1.8'
      );

      // 4. Words cascade in with 3D perspective
      master.to(heroWords, {
        y: '0%',
        rotateX: 0,
        duration: 1.0,
        stagger: 0.07,
        ease: 'power3.out',
      }, '-=1.4');

      // 5. Accent line draws
      if (accentRef.current) {
        master.fromTo(accentRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.8, ease: 'power3.inOut' },
          '-=0.8'
        );
      }

      // 6. Subtext + CTA
      master.fromTo(subtextRef.current,
        { y: 25, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
        '-=0.6'
      );

      master.fromTo(ctaRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' },
        '-=0.5'
      );

      // 7. Stats slide up
      master.fromTo(statsRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
        '-=0.4'
      );

      // 8. Scroll indicator
      master.fromTo(scrollRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.5 },
        '-=0.3'
      );

      // Parallax on scroll — image moves slower
      gsap.to(imageRef.current, {
        yPercent: 25,
        scale: 1.08,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.5,
        },
      });

      // Content fades + recedes on scroll
      gsap.to(headlineRef.current, {
        yPercent: -20,
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '50% top',
          scrub: 1,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const words = HERO.headline.replace('\\n', ' ').split(/\s+/).filter(Boolean);

  return (
    <section
      ref={sectionRef}
      id="hero"
      style={{
        position: 'relative',
        minHeight: '100svh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Opening curtain */}
      <div
        ref={overlayRef}
        style={{
          position: 'absolute', inset: 0,
          backgroundColor: 'var(--color-cream)',
          zIndex: 50, transformOrigin: 'top', pointerEvents: 'none',
        }}
      />

      {/* Fullscreen background — new cinematic image */}
      <div style={{ position: 'absolute', inset: '-15%', zIndex: 0, overflow: 'hidden' }}>
        <div ref={imageRef} style={{ width: '100%', height: '100%', position: 'relative' }}>
          <Image
            src="/images/hero-quarry-v2.png"
            alt="Massive granite quarry at golden hour"
            fill
            priority
            quality={90}
            style={{ objectFit: 'cover', objectPosition: 'center 35%' }}
            sizes="100vw"
          />
        </div>
      </div>

      {/* Cinematic gradient overlay */}
      <div
        style={{
          position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none',
          background: `
            linear-gradient(160deg, rgba(26,22,18,0.6) 0%, rgba(26,22,18,0.1) 50%, rgba(26,22,18,0.4) 100%),
            linear-gradient(to bottom, transparent 60%, rgba(26,22,18,0.7) 100%)
          `,
        }}
      />

      {/* Fine noise texture */}
      <div className="grain-overlay" style={{ position: 'absolute', inset: 0, zIndex: 2, pointerEvents: 'none' }} />

      {/* Main Content */}
      <div className="container-wide" style={{ position: 'relative', zIndex: 5, paddingTop: '12rem', paddingBottom: '10rem' }}>
        <div style={{ maxWidth: 820 }}>
          {/* Tag */}
          <div
            ref={tagRef}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.75rem',
              marginBottom: 'clamp(2rem, 3vw, 3rem)',
            }}
          >
            <div style={{ width: 40, height: 1.5, backgroundColor: 'rgba(255,255,255,0.5)' }} />
            <span style={{
              fontFamily: 'var(--font-display)', fontSize: '0.6875rem', fontWeight: 700,
              letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.7)',
            }}>
              {HERO.tag}
            </span>
          </div>

          {/* Headline with 3D word reveal */}
          <h1
            ref={headlineRef}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(3.5rem, 9vw, 8rem)',
              fontWeight: 800,
              lineHeight: 0.92,
              letterSpacing: '-0.04em',
              color: '#fff',
              marginBottom: 'clamp(1.5rem, 2vw, 2rem)',
              textShadow: '0 4px 40px rgba(0,0,0,0.3)',
              perspective: '1000px',
            }}
          >
            {words.map((word, i) => (
              <span key={i} style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'top', paddingBottom: '0.08em', marginRight: '0.25em' }}>
                <span className="hero-word" style={{
                  display: 'inline-block',
                  transform: 'translateY(110%) rotateX(30deg)',
                  willChange: 'transform',
                  transformStyle: 'preserve-3d',
                }}>
                  {word}
                </span>
              </span>
            ))}
          </h1>

          {/* Accent line */}
          <div
            ref={accentRef}
            style={{
              width: 64, height: 3,
              background: 'linear-gradient(to right, var(--color-maroon), transparent)',
              marginBottom: 'clamp(1.5rem, 2vw, 2rem)',
              transformOrigin: 'left',
            }}
          />

          {/* Subtext */}
          <p
            ref={subtextRef}
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'clamp(1rem, 1.3vw, 1.1875rem)',
              lineHeight: 1.75,
              color: 'rgba(255,255,255,0.7)',
              maxWidth: 500,
              marginBottom: 'clamp(2rem, 4vw, 3rem)',
            }}
          >
            {HERO.subtext}
          </p>

          {/* CTAs */}
          <div ref={ctaRef} style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
            <Link href="/collection" className="btn-primary">
              <span>{HERO.cta}</span>
              <ArrowRight size={14} />
            </Link>
            <Link
              href="/contact"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.75rem',
                padding: '0.875rem 2rem',
                color: 'rgba(255,255,255,0.8)',
                fontFamily: 'var(--font-display)', fontSize: '0.8125rem', fontWeight: 600,
                letterSpacing: '0.06em', textTransform: 'uppercase',
                border: '1.5px solid rgba(255,255,255,0.2)',
                borderRadius: 'var(--radius-sm)', textDecoration: 'none',
                transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                backdropFilter: 'blur(8px)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.5)';
                e.currentTarget.style.color = '#fff';
                e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.08)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)';
                e.currentTarget.style.color = 'rgba(255,255,255,0.8)';
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
            >
              <span>{HERO.ctaSecondary}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom stats bar — enhanced glassmorphism */}
      <div
        ref={statsRef}
        style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          borderTop: '1px solid rgba(255,255,255,0.08)',
          backgroundColor: 'rgba(26, 22, 18, 0.5)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          zIndex: 10,
        }}
      >
        <div className="container-wide" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
          gap: 0,
        }}>
          {STATS.map((stat, i) => (
            <div
              key={stat.label}
              style={{
                padding: 'clamp(1.5rem, 2.5vw, 2rem) clamp(1rem, 2vw, 2rem)',
                borderRight: i < STATS.length - 1 ? '1px solid rgba(255,255,255,0.06)' : 'none',
                display: 'flex', alignItems: 'baseline', gap: '0.5rem',
                transition: 'background-color 0.3s',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.03)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; }}
            >
              <span style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.75rem, 3vw, 2.25rem)',
                fontWeight: 800, color: '#fff', lineHeight: 1, letterSpacing: '-0.02em',
              }}>
                {stat.value}
                <span style={{ color: 'var(--color-maroon-light)', fontWeight: 700, fontSize: '0.85em' }}>
                  {stat.suffix}
                </span>
              </span>
              <span style={{
                fontFamily: 'var(--font-display)',
                fontSize: '0.5625rem', fontWeight: 600,
                letterSpacing: '0.1em', textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.4)',
              }}>
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        ref={scrollRef}
        style={{
          position: 'absolute', bottom: 'calc(80px + 2.5rem)',
          left: '50%', transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', zIndex: 10,
        }}
      >
        <div style={{
          width: 24, height: 40,
          border: '2px solid rgba(255,255,255,0.25)',
          borderRadius: 12, position: 'relative',
        }}>
          <div style={{
            position: 'absolute', top: 6, left: '50%', transform: 'translateX(-50%)',
            width: 4, height: 8,
            backgroundColor: 'var(--color-maroon-light)',
            borderRadius: 2, animation: 'scrollBounce 2s infinite',
          }} />
        </div>
      </div>
    </section>
  );
}
