'use client';

import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import { BRAND_INTRO } from '@/lib/constants';
import SectionLabel from '@/components/ui/SectionLabel';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function BrandIntroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imagesRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 769px)', () => {
      // Pin the text column
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom bottom',
        pin: textRef.current,
        pinSpacing: false,
      });

      // Clip-path reveals on each image — different directions
      if (imagesRef.current) {
        const images = imagesRef.current.querySelectorAll('.brand-image');
        const clipDirections = [
          { from: 'inset(0 100% 0 0)', to: 'inset(0 0% 0 0)' },   // right wipe
          { from: 'inset(100% 0 0 0)', to: 'inset(0% 0 0 0)' },    // bottom wipe
          { from: 'inset(0 0 0 100%)', to: 'inset(0 0 0 0%)' },    // left wipe
        ];

        images.forEach((img, i) => {
          const dir = clipDirections[i % clipDirections.length];
          gsap.fromTo(img,
            { clipPath: dir.from, scale: 1.08 },
            {
              clipPath: dir.to, scale: 1,
              duration: 1.4, ease: 'power3.inOut',
              scrollTrigger: {
                trigger: img,
                start: 'top 80%',
                toggleActions: 'play none none none',
              },
            }
          );

          // Inner parallax on each image
          const innerImg = img.querySelector('img');
          if (innerImg) {
            gsap.to(innerImg, {
              yPercent: -12,
              ease: 'none',
              scrollTrigger: {
                trigger: img,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1.5,
              },
            });
          }
        });
      }

      // Accent line draw
      if (lineRef.current) {
        gsap.fromTo(lineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1, duration: 1.2, ease: 'power3.inOut',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 60%',
              toggleActions: 'play none none none',
            },
          }
        );
      }
    }, sectionRef);

    // Mobile logic
    mm.add('(max-width: 768px)', () => {
      if (lineRef.current) {
        gsap.fromTo(lineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1, duration: 1.2, ease: 'power3.inOut',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 60%', toggleActions: 'play none none none' },
          }
        );
      }
      gsap.fromTo(textRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', toggleActions: 'play none none none' },
        }
      );
    }, sectionRef);

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="brand-intro"
      style={{ position: 'relative', backgroundColor: 'var(--color-offwhite)' }}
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
        {/* Left: Pinned text */}
        <div
          ref={textRef}
          style={{
            height: '100vh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            paddingTop: '6rem',
            paddingBottom: '4rem',
          }}
        >
          <SectionLabel>{BRAND_INTRO.tag}</SectionLabel>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.5rem, 5.5vw, 5rem)',
              fontWeight: 800,
              lineHeight: 0.95,
              letterSpacing: '-0.03em',
              color: 'var(--color-charcoal)',
              marginBottom: 'clamp(1.5rem, 3vw, 2.5rem)',
            }}
          >
            From Quarry<br />to Continent.
          </h2>

          <div
            ref={lineRef}
            style={{
              width: 48, height: 3,
              backgroundColor: 'var(--color-maroon)',
              marginBottom: 'clamp(1.5rem, 2vw, 2rem)',
              transformOrigin: 'left',
            }}
          />

          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'clamp(1rem, 1.15vw, 1.0625rem)',
              lineHeight: 1.8,
              color: 'var(--color-charcoal-muted)',
              maxWidth: 440,
              marginBottom: 'clamp(2rem, 3vw, 3rem)',
            }}
          >
            SG Group has evolved from a focused granite tile manufacturer into one of India&apos;s most trusted one-stop granite solutions providers — delivering consistency, scale, and quality that global clients rely on.
          </p>

          <blockquote
            style={{
              borderLeft: '3px solid var(--color-maroon)',
              paddingLeft: 'clamp(1rem, 2vw, 1.5rem)',
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1rem, 1.3vw, 1.25rem)',
              fontWeight: 500,
              fontStyle: 'italic',
              lineHeight: 1.5,
              color: 'var(--color-charcoal)',
              maxWidth: 400,
            }}
          >
            &ldquo;{BRAND_INTRO.highlight}&rdquo;
          </blockquote>
        </div>

        {/* Right: Scrolling images with clip-path reveals */}
        <div ref={imagesRef} style={{ paddingTop: 'clamp(4rem, 8vw, 8rem)', paddingBottom: 'clamp(4rem, 8vw, 8rem)' }}>
          {/* Image 1 — Architecture application */}
          <div
            className="brand-image"
            style={{
              width: '100%',
              aspectRatio: '3/4',
              borderRadius: 'var(--radius-lg)',
              overflow: 'hidden',
              position: 'relative',
              marginBottom: 'clamp(2rem, 4vw, 4rem)',
            }}
          >
            <Image
              src="/image-2/DSC02746.webp"
              alt="Granite in modern architecture"
              fill
              style={{ objectFit: 'cover' }}
              sizes="50vw"
            />
            <div style={{
              position: 'absolute', bottom: 0, left: 0, right: 0,
              padding: 'clamp(1.25rem, 2vw, 1.75rem)',
              background: 'linear-gradient(to top, rgba(26,22,18,0.7), transparent)',
            }}>
              <span style={{
                fontFamily: 'var(--font-display)', fontSize: '0.625rem', fontWeight: 700,
                letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)',
              }}>
                Quarry to Client
              </span>
            </div>
          </div>

          {/* Image 2 — Raw blocks — offset right */}
          <div
            className="brand-image"
            style={{
              width: '85%',
              marginLeft: 'auto',
              aspectRatio: '4/5',
              borderRadius: 'var(--radius-lg)',
              overflow: 'hidden',
              position: 'relative',
              marginBottom: 'clamp(2rem, 4vw, 4rem)',
            }}
          >
            <Image
              src="/image-1/DJI_0530.webp"
              alt="Granite blocks at quarry"
              fill
              style={{ objectFit: 'cover' }}
              sizes="45vw"
            />
            <div style={{
              position: 'absolute', bottom: 0, left: 0, right: 0,
              padding: 'clamp(1.25rem, 2vw, 1.75rem)',
              background: 'linear-gradient(to top, rgba(26,22,18,0.7), transparent)',
            }}>
              <span style={{
                fontFamily: 'var(--font-display)', fontSize: '0.625rem', fontWeight: 700,
                letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)',
              }}>
                One-Stop Solutions
              </span>
            </div>
          </div>

          {/* Image 3 — Factory — new v2 image */}
          <div
            className="brand-image"
            style={{
              width: '90%',
              aspectRatio: '16/10',
              borderRadius: 'var(--radius-lg)',
              overflow: 'hidden',
              position: 'relative',
            }}
          >
            <Image
              src="/image-2/DSC04144.webp"
              alt="Modern granite processing facility"
              fill
              style={{ objectFit: 'cover' }}
              sizes="45vw"
            />
            <div style={{
              position: 'absolute', bottom: 0, left: 0, right: 0,
              padding: 'clamp(1.25rem, 2vw, 1.75rem)',
              background: 'linear-gradient(to top, rgba(26,22,18,0.7), transparent)',
            }}>
              <span style={{
                fontFamily: 'var(--font-display)', fontSize: '0.625rem', fontWeight: 700,
                letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)',
              }}>
                Eight Manufacturing Facilities
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
