'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { createShipEngine } from '@/components/webgl/ShipEngine';
import { HERO } from '@/lib/constants';

interface EngineAPI {
  updateScroll: (progress: number) => void;
  toggleAutoRotate: () => boolean;
  toggleWireframe: () => boolean;
  cycleEnvironment: () => number;
  toggleFullView: () => boolean;
  resetCamera: () => boolean;
  destroy: () => void;
}

export default function WebGLShowcaseSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasContainerRef = useRef<HTMLDivElement>(null);
  const chaptersRef = useRef<HTMLDivElement>(null);
  
  const [initProgress, setInitProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [engine, setEngine] = useState<EngineAPI | null>(null);
  const [showControls, setShowControls] = useState(true);

  const [wireframe, setWireframe] = useState(false);
  const [envMode, setEnvMode] = useState(0);
  const [fullView, setFullView] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    gsap.registerPlugin(ScrollTrigger);
    if (!canvasContainerRef.current || !chaptersRef.current) return;

    const shipEngine = createShipEngine(canvasContainerRef.current, (progress: number) => {
      setInitProgress(progress);
      if (progress >= 100) setIsLoaded(true);
    }) as EngineAPI;

    setEngine(shipEngine);

    const ctx = gsap.context(() => {
      // Pin canvas + drive scroll
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom bottom',
        pin: canvasContainerRef.current,
        pinSpacing: false,
        onUpdate: (self) => {
          if (shipEngine?.updateScroll) shipEngine.updateScroll(self.progress);
          // Hide controls once past 90% of the WebGL section
          setShowControls(self.progress < 0.92);
        }
      });

      // Chapter reveals — graceful, scrubbed
      const chapters = gsap.utils.toArray('.chapter-content') as HTMLElement[];
      chapters.forEach((chapter) => {
        gsap.fromTo(chapter, 
          { opacity: 0, y: 30 },
          {
            opacity: 1, y: 0,
            scrollTrigger: {
              trigger: chapter,
              start: 'top 88%',
              end: 'top 40%',
              toggleActions: 'play reverse play reverse',
              scrub: 1.8,
            }
          }
        );
      });
    }, sectionRef);

    return () => {
      ctx.revert();
      shipEngine?.destroy?.();
    };
  }, []);

  const handleCycleEnv = () => { if (engine) setEnvMode(engine.cycleEnvironment()); };
  const handleToggleWireframe = () => { if (engine) setWireframe(engine.toggleWireframe()); };
  const handleToggleFullView = () => { if (engine) setFullView(engine.toggleFullView()); };
  const handleResetCamera = () => { if (engine) setFullView(engine.resetCamera()); };

  const envIcons = ['🌙', '☀️', '🌅'];

  return (
    <div ref={sectionRef} className="webgl-showcase-wrapper" style={{ position: 'relative', backgroundColor: '#0a0a0f', color: '#fff' }}>
      
      {/* Loading */}
      {!isLoaded && (
        <div className="z-[1000] fixed inset-0 flex flex-col items-center justify-center bg-[#0a0a0f] transition-opacity duration-1000" style={{ opacity: initProgress >= 100 ? 0 : 1, pointerEvents: initProgress >= 100 ? 'none' : 'auto' }}>
          <h1 className="text-2xl font-light tracking-[0.4em] text-white/80 animate-pulse font-display italic mb-8">SG GROUP</h1>
          <div className="relative w-72 h-[1px] bg-white/10 overflow-hidden">
            <div className="absolute left-0 top-0 h-full bg-[#8B0000] transition-[width] duration-300 ease-out" style={{ width: `${initProgress}%` }} />
          </div>
          <div className="mt-4 text-[10px] tracking-[0.5em] uppercase text-white/30">Loading... {Math.round(initProgress)}%</div>
        </div>
      )}

      {/* Canvas */}
      <div ref={canvasContainerRef} style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100vh', zIndex: 1, pointerEvents: 'none' }} />

      {/* Vignette */}
      <div className="absolute inset-0 z-[2] pointer-events-none" style={{ background: 'radial-gradient(ellipse at center, transparent 35%, rgba(10,10,15,0.7) 100%)' }} />

      {/* Controls — hide when scrolling past WebGL */}
      {isLoaded && (
        <div 
          className="fixed bottom-8 right-8 z-50 flex flex-col gap-3 transition-all duration-500"
          style={{ opacity: showControls ? 1 : 0, pointerEvents: showControls ? 'auto' : 'none', transform: showControls ? 'translateY(0)' : 'translateY(20px)' }}
        >
          {[
            { action: handleToggleFullView, icon: '🚢', active: fullView },
            { action: handleResetCamera, icon: '⟲', active: false },
            { action: handleCycleEnv, icon: envIcons[envMode], active: false },
            { action: handleToggleWireframe, icon: '◇', active: wireframe },
          ].map((btn, i) => (
            <button
              key={i}
              onClick={btn.action}
              className={`w-11 h-11 flex items-center justify-center rounded-full border backdrop-blur-xl cursor-pointer transition-all duration-300 text-lg
                ${btn.active ? 'border-[#8B0000] bg-[#8B0000]/30 text-white shadow-lg shadow-[#8B0000]/20' : 'border-white/10 bg-black/50 text-white/50 hover:text-white hover:border-white/25'}
              `}
            >
              {btn.icon}
            </button>
          ))}
        </div>
      )}

      {/* 4 Story Chapters */}
      <div ref={chaptersRef} className="relative z-10">
        
        {/* CH1: HERO */}
        <section style={{ minHeight: '120vh', position: 'relative', padding: '0 clamp(2rem, 5vw, 5rem)' }}>
          <div style={{ position: 'absolute', inset: 0, zIndex: 0, background: 'linear-gradient(to right, rgba(10,10,15,0.92) 0%, rgba(10,10,15,0.4) 40%, transparent 70%)', width: '65%' }} />
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '10rem', zIndex: 0, background: 'linear-gradient(to bottom, rgba(10,10,15,0.7), transparent)' }} />
          <div className="chapter-content" style={{ position: 'relative', zIndex: 10, height: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', maxWidth: '40rem', paddingTop: '5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
              <div style={{ width: '2rem', height: '1px', backgroundColor: '#8B0000' }} />
              <span style={{ fontSize: '0.625rem', letterSpacing: '0.35em', textTransform: 'uppercase', color: '#8B0000', fontWeight: 600 }}>Premium Granite Exporters</span>
            </div>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.8rem, 7vw, 5.5rem)', fontWeight: 800, lineHeight: 0.92, letterSpacing: '-0.03em', marginBottom: '2rem', color: '#fff' }}>
              Architects of<br/><span style={{ color: '#8B0000' }}>Strength.</span>
            </h1>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: 'clamp(1rem, 1.3vw, 1.2rem)', color: 'rgba(255,255,255,0.5)', lineHeight: 1.7, maxWidth: '28rem' }}>
              {HERO.subtext}
            </p>
          </div>
        </section>

        {/* CH2: HERITAGE + SCALE — right side */}
        <section style={{ minHeight: '110vh', position: 'relative', padding: '0 clamp(2rem, 5vw, 5rem)', display: 'flex', alignItems: 'center', justifyContent: 'flex-end' }}>
          <div style={{ position: 'absolute', inset: 0, zIndex: 0, background: 'linear-gradient(to left, rgba(10,10,15,0.88), transparent 60%)' }} />
          <div className="chapter-content" style={{ position: 'relative', zIndex: 10, width: '100%', maxWidth: '28rem' }}>
            <div style={{ backgroundColor: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)', padding: 'clamp(2rem, 3vw, 3rem)', borderRadius: '1rem', border: '1px solid rgba(255,255,255,0.06)' }}>
              <span style={{ fontSize: '0.625rem', letterSpacing: '0.35em', textTransform: 'uppercase', color: '#8B0000', fontWeight: 600, display: 'block', marginBottom: '1.25rem' }}>Since 2000</span>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 700, lineHeight: 1.05, marginBottom: '1.25rem', color: '#fff' }}>
                Two Decades of<br/><span style={{ color: '#8B0000' }}>Excellence.</span>
              </h2>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.9375rem', color: 'rgba(255,255,255,0.5)', lineHeight: 1.65, marginBottom: '2rem' }}>
                From a single quarry to a global network of 8 automated facilities, delivering 45+ granite varieties to 15+ nations.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                <div><div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#fff' }}>8</div><div style={{ fontSize: '0.5625rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'rgba(255,255,255,0.3)', marginTop: '0.25rem' }}>Factories</div></div>
                <div><div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#fff' }}>120+</div><div style={{ fontSize: '0.5625rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'rgba(255,255,255,0.3)', marginTop: '0.25rem' }}>Clients</div></div>
                <div><div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#8B0000' }}>15+</div><div style={{ fontSize: '0.5625rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'rgba(255,255,255,0.3)', marginTop: '0.25rem' }}>Nations</div></div>
              </div>
            </div>
          </div>
        </section>

        {/* CH3: PRECISION — left side */}
        <section style={{ minHeight: '110vh', position: 'relative', padding: '0 clamp(2rem, 5vw, 5rem)', display: 'flex', alignItems: 'center' }}>
          <div style={{ position: 'absolute', inset: 0, zIndex: 0, background: 'linear-gradient(to right, rgba(10,10,15,0.88), transparent 60%)' }} />
          <div className="chapter-content" style={{ position: 'relative', zIndex: 10, width: '100%', maxWidth: '28rem' }}>
            <div style={{ backgroundColor: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)', padding: 'clamp(2rem, 3vw, 3rem)', borderRadius: '1rem', border: '1px solid rgba(255,255,255,0.08)' }}>
              <span style={{ fontSize: '0.625rem', letterSpacing: '0.35em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', fontWeight: 600, display: 'block', marginBottom: '1.25rem' }}>Technical Edge</span>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 700, lineHeight: 1.05, marginBottom: '1.25rem', color: '#fff' }}>
                Process<br/><span style={{ color: '#8B0000' }}>Precision.</span>
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {[
                  'Multi-wire diamond cutting for structural accuracy',
                  '20-head automated polishing lines',
                  'Epoxy & resin treatment facilities',
                ].map((item, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                    <div style={{ width: '1.5rem', height: '1.5rem', borderRadius: '50%', backgroundColor: 'rgba(139,0,0,0.15)', border: '1px solid rgba(139,0,0,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontSize: '0.625rem', color: '#8B0000', fontWeight: 700, marginTop: '0.125rem' }}>{String(i+1).padStart(2,'0')}</div>
                    <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.45)', lineHeight: 1.55 }}>{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CH4: CLOSING CTA */}
        <section style={{ minHeight: '100vh', position: 'relative', padding: '0 clamp(2rem, 5vw, 5rem)', display: 'flex', alignItems: 'center' }}>
          <div className="chapter-content" style={{ position: 'relative', zIndex: 10, maxWidth: '36rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
              <div style={{ width: '2rem', height: '1px', backgroundColor: '#8B0000' }} />
              <span style={{ fontSize: '0.625rem', letterSpacing: '0.35em', textTransform: 'uppercase', color: '#8B0000', fontWeight: 600 }}>Your Vision. Our Stone.</span>
            </div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', fontWeight: 800, lineHeight: 0.95, letterSpacing: '-0.03em', marginBottom: '2.5rem', color: '#fff' }}>
              Build With<br/><span style={{ color: '#8B0000' }}>Confidence.</span>
            </h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
              <a href="/contact" style={{ padding: '1rem 2rem', backgroundColor: '#8B0000', color: '#fff', fontFamily: 'var(--font-display)', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', textDecoration: 'none', borderRadius: '2px', transition: 'all 0.4s' }}>
                Discuss Project
              </a>
              <a href="/collection" style={{ padding: '1rem 2rem', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.65)', fontFamily: 'var(--font-display)', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', textDecoration: 'none', borderRadius: '2px', transition: 'all 0.4s' }}>
                View Collection
              </a>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
