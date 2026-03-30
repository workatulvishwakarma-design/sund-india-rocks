'use client';

import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { STATS } from '@/lib/constants';
import SectionLabel from '@/components/ui/SectionLabel';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function StatsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const panelsRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !panelsRef.current || !containerRef.current) return;

    const ctx = gsap.context(() => {
      const panels = panelsRef.current!.children;
      
      // Set all panels except first to opacity 0 and scaled down
      gsap.set(Array.from(panels).slice(1), { opacity: 0, scale: 0.8, filter: 'blur(10px)' });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          scrub: 1,
          end: () => `+=${STATS.length * 100}%`,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressRef.current) {
              progressRef.current.style.transform = `scaleY(${self.progress})`;
            }
          },
        },
      });

      // Crossfade between stats sequentially
      for (let i = 0; i < panels.length - 1; i++) {
        tl.to(panels[i], { opacity: 0, scale: 1.2, filter: 'blur(10px)', duration: 0.5 })
          .to(panels[i + 1], { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 0.5 }, '<0.1');
      }

      // Parallax grid background
      gsap.to(containerRef.current, {
        backgroundPosition: '0 400px',
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="pin-spacer-react-fix">
      <section
        ref={sectionRef}
        id="metrics"
        style={{
          height: '100vh',
          backgroundColor: 'var(--color-charcoal)',
          position: 'relative',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
      {/* Architectural grid background */}
      <div
        ref={containerRef}
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.05,
          backgroundImage: `
            linear-gradient(to right, rgba(255,255,255,1) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,1) 1px, transparent 1px)
          `,
          backgroundSize: '160px 160px',
          backgroundPosition: '0 0',
          zIndex: 0,
          pointerEvents: 'none',
        }}
      />
      
      {/* Static Section Label */}
      <div
        style={{
          position: 'absolute',
          top: 'clamp(3rem, 6vw, 5rem)',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 10,
        }}
      >
        <SectionLabel>
          <span style={{ color: 'rgba(255,255,255,0.4)' }}>By the Numbers</span>
        </SectionLabel>
      </div>

      {/* Vertical Progress Bar */}
      <div
        style={{
          position: 'absolute',
          left: 'clamp(1rem, 4vw, 4rem)',
          top: '50%',
          transform: 'translateY(-50%)',
          height: '40vh',
          width: 2,
          backgroundColor: 'rgba(255,255,255,0.1)',
          zIndex: 10,
        }}
      >
        <div
          ref={progressRef}
          style={{
            width: '100%',
            height: '100%',
            backgroundColor: 'var(--color-maroon-light)',
            transformOrigin: 'top',
            transform: 'scaleY(0)',
          }}
        />
      </div>

      {/* Pinned Number Panels */}
      <div
        ref={panelsRef}
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          zIndex: 2,
        }}
      >
        {STATS.map((stat, i) => (
          <div
            key={stat.label}
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {/* The Number */}
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(5rem, 15vw, 15rem)',
                fontWeight: 900,
                color: '#fff',
                lineHeight: 0.85,
                letterSpacing: '-0.04em',
                marginBottom: '1rem',
                textShadow: '0 20px 60px rgba(0,0,0,0.5)',
              }}
            >
              {stat.value}
              <span style={{ color: 'var(--color-maroon-light)' }}>{stat.suffix}</span>
            </div>
            
            {/* The Label */}
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1rem, 2vw, 1.5rem)',
                fontWeight: 600,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.6)',
              }}
            >
              {stat.label}
            </h3>
          </div>
        ))}
      </div>
    </section>
    </div>
  );
}
