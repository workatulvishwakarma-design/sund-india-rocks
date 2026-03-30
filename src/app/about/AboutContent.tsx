'use client';

import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionLabel from '@/components/ui/SectionLabel';
import { ABOUT, VALUES } from '@/lib/constants';
import CTASection from '@/components/sections/CTASection';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const TIMELINE_DATA = [
  {
    year: '2000',
    title: 'The Foundation',
    desc: 'SG Group was established in Rajasthan with a singular conviction: to set a new standard in natural stone processing. Armed with a single gangsaw, the focus was entirely on uncompromised raw material selection.',
    image: '/image-2/DSC02479.webp'
  },
  {
    year: '2008',
    title: 'Technological Leap',
    desc: 'Introduction of fully automated multi-wire saws and advanced resin-line epoxy treatment systems, escalating our production capacity and surface finish quality to international export standards.',
    image: '/image-3/DSC03893.webp'
  },
  {
    year: '2015',
    title: 'Global Export Expansion',
    desc: 'Began large-scale, dedicated supply lines to architectural projects across the Middle East, Europe, and the Americas, firmly positioning SG Group as a trusted global name.',
    image: '/image-1/DJI_0546.webp'
  },
  {
    year: 'Today',
    title: 'The Modern Era',
    desc: 'Processing over 100+ varieties of premium granite with a fully integrated, state-of-the-art facility spanning thousands of square meters, continuing our legacy of consistency.',
    image: '/image-2/DSC04143.webp'
  }
];

export default function AboutContent() {
  const heroRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const valuesRef = useRef<HTMLDivElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    // Hero right-side visual animation
    if (visualRef.current) {
      const blocks = visualRef.current.querySelectorAll('.hero-visual-block');
      blocks.forEach((block, i) => {
        gsap.fromTo(block,
          { y: 60 + i * 20, opacity: 0, scale: 0.92, rotate: i % 2 === 0 ? -3 : 3 },
          {
            y: 0, opacity: 1, scale: 1, rotate: 0,
            duration: 1.2, delay: 0.5 + i * 0.15, ease: 'power3.out',
          }
        );
      });

      // Floating animation on the composition
      gsap.to(visualRef.current, {
        y: -15,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 2,
        },
      });
    }

    // Timeline section
    if (timelineRef.current && leftColRef.current) {
      mm.add("(min-width: 992px)", () => {
        ScrollTrigger.create({
          trigger: timelineRef.current,
          start: 'top top',
          end: 'bottom bottom',
          pin: leftColRef.current,
          pinSpacing: false,
        });

        const items = timelineRef.current!.querySelectorAll('.timeline-image-wrapper');
        items.forEach((item) => {
          gsap.fromTo(item,
            { clipPath: 'inset(100% 0 0 0)' },
            {
              clipPath: 'inset(0% 0 0 0)',
              duration: 1.4, ease: 'power4.inOut',
              scrollTrigger: { trigger: item, start: 'top 85%', toggleActions: 'play none none none' }
            }
          );

          const inner = item.querySelector('.timeline-img-inner');
          if (inner) {
            gsap.fromTo(inner,
              { scale: 1.15, y: -30 },
              { scale: 1, y: 30, ease: 'none', scrollTrigger: { trigger: item, start: 'top bottom', end: 'bottom top', scrub: 1.5 } }
            );
          }
        });

        const yearNodes = document.querySelectorAll('.timeline-story-block');
        const activeYearText = document.querySelector('.active-year-display');
        const activeTitleText = document.querySelector('.active-title-display');
        const activeDescText = document.querySelector('.active-desc-display');

        yearNodes.forEach((node, idx) => {
          ScrollTrigger.create({
            trigger: node, start: 'top center', end: 'bottom center',
            onEnter: () => updateLeftText(idx),
            onEnterBack: () => updateLeftText(idx),
          });
        });

        function updateLeftText(index: number) {
          if (!activeYearText || !activeTitleText || !activeDescText) return;
          gsap.to([activeYearText, activeTitleText, activeDescText], {
            opacity: 0, y: -20, duration: 0.3, ease: 'power2.in',
            onComplete: () => {
              activeYearText.textContent = TIMELINE_DATA[index].year;
              activeTitleText.textContent = TIMELINE_DATA[index].title;
              activeDescText.textContent = TIMELINE_DATA[index].desc;
              gsap.fromTo([activeYearText, activeTitleText, activeDescText],
                { opacity: 0, y: 20 },
                { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out', stagger: 0.1 }
              );
            }
          });
        }
      });

      mm.add("(max-width: 991px)", () => {
        const blocks = timelineRef.current!.querySelectorAll('.timeline-story-block');
        blocks.forEach((block) => {
          gsap.fromTo(block, { y: 40, opacity: 0 }, {
            y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
            scrollTrigger: { trigger: block, start: 'top 88%', toggleActions: 'play none none none' },
          });
        });
      });
    }

    // Values cards stagger reveal
    if (valuesRef.current) {
      const cards = valuesRef.current.children;
      Array.from(cards).forEach((card, i) => {
        gsap.fromTo(card,
          { y: 50, opacity: 0, rotateX: 6 },
          {
            y: 0, opacity: 1, rotateX: 0,
            duration: 0.8, delay: i * 0.08, ease: 'power3.out',
            scrollTrigger: { trigger: valuesRef.current, start: 'top 82%', toggleActions: 'play none none none' },
          }
        );
      });
    }

    return () => mm.revert();
  }, []);

  return (
    <>
      {/* Custom About Hero with right-side visual composition */}
      <section
        ref={heroRef}
        style={{
          paddingTop: 'calc(88px + clamp(4rem, 8vw, 7rem))',
          paddingBottom: 'clamp(4rem, 8vw, 7rem)',
          backgroundColor: 'var(--color-cream)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Architecture grid bg */}
        <div style={{
          position: 'absolute', inset: 0, opacity: 0.015, pointerEvents: 'none',
          backgroundImage: `linear-gradient(to right, var(--color-charcoal) 1px, transparent 1px), linear-gradient(to bottom, var(--color-charcoal) 1px, transparent 1px)`,
          backgroundSize: '120px 120px',
        }} />

        <div className="container-wide" style={{ position: 'relative', zIndex: 2 }}>
          <div className="grid-adaptive-2" style={{ alignItems: 'center', gap: 'clamp(3rem, 6vw, 6rem)' }}>
            {/* Left: Text */}
            <div>
              <SectionLabel>{ABOUT.tag}</SectionLabel>
              <h1 style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2.5rem, 7vw, 5rem)',
                fontWeight: 800, lineHeight: 0.95, letterSpacing: '-0.035em',
                color: 'var(--color-charcoal)', marginBottom: '2rem',
              }}>
                {ABOUT.headline}
              </h1>
              <div style={{ width: 56, height: 3, backgroundColor: 'var(--color-maroon)', marginBottom: '2rem' }} />
              <p style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'clamp(1rem, 1.3vw, 1.1875rem)',
                lineHeight: 1.8, color: 'var(--color-charcoal-muted)',
                maxWidth: 520,
              }}>
                {ABOUT.intro}
              </p>
            </div>

            {/* Right: Visual composition */}
            <div ref={visualRef} style={{ position: 'relative', height: 'clamp(350px, 45vw, 500px)' }}>
              {/* Main image block */}
              <div
                className="hero-visual-block"
                style={{
                  position: 'absolute', top: 0, right: 0,
                  width: '75%', height: '70%',
                  borderRadius: 'var(--radius-lg)',
                  overflow: 'hidden',
                  boxShadow: '0 30px 60px -12px rgba(0,0,0,0.15)',
                }}
              >
                <div style={{
                  width: '100%', height: '100%',
                  backgroundImage: 'url(/image-1/DJI_0541.webp)',
                  backgroundSize: 'cover', backgroundPosition: 'center',
                }} />
              </div>

              {/* Overlapping accent block */}
              <div
                className="hero-visual-block"
                style={{
                  position: 'absolute', bottom: 0, left: 0,
                  width: '55%', height: '55%',
                  borderRadius: 'var(--radius-lg)',
                  overflow: 'hidden',
                  border: '4px solid var(--color-cream)',
                  boxShadow: '0 20px 50px -8px rgba(0,0,0,0.12)',
                }}
              >
                <div style={{
                  width: '100%', height: '100%',
                  backgroundImage: 'url(/image-2/DSC04065.webp)',
                  backgroundSize: 'cover', backgroundPosition: 'center',
                }} />
              </div>

              {/* Floating stat badge */}
              <div
                className="hero-visual-block"
                style={{
                  position: 'absolute', top: '55%', right: '5%',
                  backgroundColor: 'var(--color-maroon)', color: 'var(--color-cream)',
                  padding: '1.25rem 1.5rem', borderRadius: 'var(--radius-lg)',
                  boxShadow: '0 12px 32px rgba(107, 29, 42, 0.3)',
                  textAlign: 'center',
                }}
              >
                <span style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 800, display: 'block', lineHeight: 1 }}>24+</span>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.5rem', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', opacity: 0.7 }}>Years</span>
              </div>

              {/* Decorative lines */}
              <div style={{ position: 'absolute', top: '10%', left: '-5%', width: 60, height: 1, backgroundColor: 'var(--color-maroon)', opacity: 0.3 }} />
              <div style={{ position: 'absolute', top: 'calc(10% + 8px)', left: '-5%', width: 30, height: 1, backgroundColor: 'var(--color-stone-300)' }} />
            </div>
          </div>
        </div>
      </section>

      {/* Cinematic Sticky Timeline Section */}
      <section ref={timelineRef} style={{ backgroundColor: 'var(--color-cream)', position: 'relative' }}>
        <div className="container-wide">
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(350px, 35%) 1fr', gap: '5rem', position: 'relative' }} className="grid-adaptive-2">
            
            {/* Left Column: Pinned Storytelling */}
            <div className="hide-mobile" style={{ position: 'relative', height: '100%' }}>
              <div 
                ref={leftColRef} 
                style={{ 
                  height: '100vh', 
                  display: 'flex', flexDirection: 'column', justifyContent: 'center',
                  paddingRight: '3rem'
                }}
              >
                <div style={{
                  position: 'absolute', right: 0, top: '20%', bottom: '20%',
                  width: 1, backgroundColor: 'var(--color-divider-strong)',
                }} />
                <SectionLabel>Our Legacy</SectionLabel>
                <h3 className="active-year-display" style={{
                  fontFamily: 'var(--font-display)', fontSize: 'clamp(5rem, 8vw, 8rem)',
                  fontWeight: 800, lineHeight: 1, letterSpacing: '-0.05em',
                  color: 'var(--color-maroon)', margin: '1rem 0',
                }}>
                  {TIMELINE_DATA[0].year}
                </h3>
                <h4 className="active-title-display" style={{
                  fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 600,
                  color: 'var(--color-charcoal)', marginBottom: '1rem'
                }}>
                  {TIMELINE_DATA[0].title}
                </h4>
                <p className="active-desc-display" style={{
                  fontFamily: 'var(--font-body)', fontSize: '1.125rem', lineHeight: 1.8,
                  color: 'var(--color-charcoal-muted)',
                }}>
                  {TIMELINE_DATA[0].desc}
                </p>
              </div>
            </div>

            {/* Right Column: Imagery */}
            <div style={{ padding: '10vh 0' }}>
              {TIMELINE_DATA.map((item, i) => (
                <div key={i} className="timeline-story-block" style={{ marginBottom: i === TIMELINE_DATA.length - 1 ? 0 : '25vh' }}>
                  <div className="hide-desktop" style={{ marginBottom: '2rem' }}>
                    <h3 style={{ fontSize: '3rem', fontFamily: 'var(--font-display)', color: 'var(--color-maroon)', fontWeight: 800 }}>{item.year}</h3>
                    <h4 style={{ fontSize: '1.5rem', fontFamily: 'var(--font-display)', fontWeight: 600, margin: '0.5rem 0' }}>{item.title}</h4>
                    <p style={{ color: 'var(--color-charcoal-muted)', lineHeight: 1.6 }}>{item.desc}</p>
                  </div>
                  <div className="timeline-image-wrapper" style={{ position: 'relative', aspectRatio: '4/5', overflow: 'hidden', borderRadius: 'var(--radius-lg)' }}>
                    <div className="timeline-img-inner" style={{
                      position: 'absolute', inset: -20,
                      backgroundImage: `url(${item.image})`,
                      backgroundSize: 'cover', backgroundPosition: 'center',
                      filter: i === 0 ? 'grayscale(100%) contrast(1.1)' : 'none'
                    }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Core Values — Refined Light Theme with editorial cards */}
      <section style={{ backgroundColor: 'var(--color-offwhite)', padding: 'clamp(6rem, 12vw, 10rem) 0', position: 'relative' }}>
        <div style={{ position: 'absolute', top: 0, left: 'var(--spacing-gutter)', right: 'var(--spacing-gutter)', height: 1, backgroundColor: 'var(--color-divider)' }} />
        <div className="container-wide">
          <div style={{ textAlign: 'center', marginBottom: 'clamp(4rem, 8vw, 6rem)' }}>
            <SectionLabel className="justify-center">Core Values</SectionLabel>
            <h2 style={{
              fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 5vw, 4rem)',
              fontWeight: 800, letterSpacing: '-0.02em', marginTop: '1rem',
              color: 'var(--color-charcoal)',
            }}>
              The Philosophy of SG Group.
            </h2>
            <p style={{
              fontFamily: 'var(--font-body)', fontSize: '1rem', lineHeight: 1.7,
              color: 'var(--color-charcoal-muted)', maxWidth: 520, margin: '1.5rem auto 0',
            }}>
              Six pillars that define how we operate, build trust, and deliver value to every client worldwide.
            </p>
          </div>
          
          <div
            ref={valuesRef}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(300px, 100%), 1fr))',
              gap: 'clamp(1rem, 2vw, 1.5rem)',
              perspective: '1200px',
            }}
          >
            {VALUES.map((val, i) => (
              <div
                key={i}
                className="card-lift"
                style={{
                  backgroundColor: 'var(--color-warm-white)',
                  border: '1px solid var(--color-divider)',
                  borderRadius: 'var(--radius-lg)',
                  padding: 'clamp(2rem, 3vw, 2.5rem)',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                {/* Ghost number */}
                <span style={{
                  position: 'absolute', top: -12, right: 10,
                  fontFamily: 'var(--font-display)', fontSize: '6rem', fontWeight: 900,
                  color: 'var(--color-stone-50)', lineHeight: 0.8, pointerEvents: 'none',
                }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div style={{ position: 'relative', zIndex: 1 }}>
                  <div style={{ width: 32, height: 2, backgroundColor: 'var(--color-maroon)', marginBottom: '1.5rem' }} />
                  <h3 style={{
                    fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 700,
                    color: 'var(--color-charcoal)', marginBottom: '0.75rem', letterSpacing: '-0.01em',
                  }}>
                    {val.title}
                  </h3>
                  <p style={{
                    fontFamily: 'var(--font-body)', fontSize: '0.875rem', lineHeight: 1.7,
                    color: 'var(--color-charcoal-muted)',
                  }}>
                    {val.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
