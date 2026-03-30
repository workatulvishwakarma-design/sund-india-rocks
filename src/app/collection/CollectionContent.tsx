'use client';

import { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import PageHero from '@/components/ui/PageHero';
import SectionLabel from '@/components/ui/SectionLabel';
import { GRANITE_PRODUCTS, GRANITE_CATEGORIES } from '@/lib/constants';
import CTASection from '@/components/sections/CTASection';
import { useZoomBlur, useMouseFollow } from '@/lib/useGSAPAnimations';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function CollectionContent() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  
  const focalSlabRef = useZoomBlur();
  const { containerRef: galleryRef, cursorRef } = useMouseFollow();
  const masonryRef = useRef<HTMLDivElement>(null);
  const filterRef = useRef<HTMLDivElement>(null);

  const filteredProducts = activeCategory === 'All'
    ? GRANITE_PRODUCTS
    : GRANITE_PRODUCTS.filter((p) => p.category === activeCategory);

  const categories = ['All', ...GRANITE_CATEGORIES.map((c) => c.name)];

  useEffect(() => {
    if (!masonryRef.current) return;
    
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Desktop: asymmetric parallax on column 2
      mm.add("(min-width: 769px)", () => {
        const columns = masonryRef.current!.querySelectorAll('.masonry-col');
        if (columns[1]) {
          gsap.to(columns[1], {
            yPercent: -12,
            ease: 'none',
            scrollTrigger: {
              trigger: masonryRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.5,
            }
          });
        }
      });

      // Stagger items with clip-path + parallax
      const items = masonryRef.current!.querySelectorAll('.masonry-item');
      items.forEach((item, i) => {
        // Card slide up with depth
        gsap.fromTo(item, 
          { y: 100, opacity: 0, scale: 0.96 },
          { 
            y: 0, opacity: 1, scale: 1,
            duration: 1, 
            delay: (i % 2) * 0.12, 
            ease: 'power3.out',
            scrollTrigger: { trigger: item, start: 'top 90%', toggleActions: 'play none none none' }
          }
        );

        // Image clip reveal — smooth diagonal wipe
        const imageWrap = item.querySelector('.product-image');
        if (imageWrap) {
          gsap.fromTo(imageWrap,
            { clipPath: 'inset(0 100% 0 0)' },
            {
              clipPath: 'inset(0 0% 0 0)',
              duration: 1.4, ease: 'power4.inOut',
              scrollTrigger: { trigger: item, start: 'top 85%', toggleActions: 'play none none none' }
            }
          );
        }

        // Image scale settle
        const texture = imageWrap?.querySelector('.product-texture');
        if (texture) {
          gsap.fromTo(texture,
            { scale: 1.15 },
            {
              scale: 1,
              duration: 1.6, ease: 'power3.out',
              scrollTrigger: { trigger: item, start: 'top 85%', toggleActions: 'play none none none' }
            }
          );
        }

        // Card text stagger
        const textEls = item.querySelectorAll('.card-text');
        textEls.forEach((el, j) => {
          gsap.fromTo(el,
            { y: 20, opacity: 0 },
            {
              y: 0, opacity: 1,
              duration: 0.5, delay: 0.3 + j * 0.08, ease: 'power3.out',
              scrollTrigger: { trigger: item, start: 'top 82%', toggleActions: 'play none none none' }
            }
          );
        });
      });
    }, masonryRef);
    
    return () => ctx.revert();
  }, [activeCategory]);

  // Filter tab scroll animation
  useEffect(() => {
    if (!filterRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(filterRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out',
          scrollTrigger: { trigger: filterRef.current, start: 'top 90%', toggleActions: 'play none none none' }
        }
      );
    });
    return () => ctx.revert();
  }, []);

  // Split products into two columns for masonry
  const col1 = filteredProducts.filter((_, i) => i % 2 === 0);
  const col2 = filteredProducts.filter((_, i) => i % 2 !== 0);

  return (
    <div style={{ cursor: 'auto' }}>
      <PageHero
        tag="The Registry"
        headline="Material Luxury."
        description="45+ varieties of premium granite, each meticulously processed and calibrated for architectural excellence."
      />

      {/* Featured Focal Slab */}
      <section style={{ backgroundColor: 'var(--color-cream)', paddingBottom: 'clamp(4rem, 8vw, 8rem)', overflow: 'hidden' }}>
        <div className="container-wide">
          <div ref={focalSlabRef as React.RefObject<HTMLDivElement>} style={{ position: 'relative', height: '60vh', borderRadius: 'var(--radius-xl)', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', inset: 0, backgroundImage: 'url(/image-3/DSC04172.webp)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(26,22,18,0.8), transparent)' }} />
            
            <div style={{ position: 'absolute', bottom: '10%', left: '5%', right: '5%' }}>
              <SectionLabel light>Featured Material</SectionLabel>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(3rem, 6vw, 5rem)', fontWeight: 800, color: 'var(--color-offwhite)', letterSpacing: '-0.02em', lineHeight: 1 }}>
                Absolute Black
              </h2>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', color: 'rgba(255,255,255,0.5)', marginTop: '0.75rem', maxWidth: 480 }}>
                Dense, jet-black granite from Karnataka — the world&apos;s benchmark for premium dark stone.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Gallery */}
      <section ref={galleryRef} style={{ backgroundColor: 'var(--color-offwhite)', padding: 'clamp(2rem, 4vw, 4rem) 0 10vh', position: 'relative' }}>
        
        {/* Custom Cursor */}
        <div 
          ref={cursorRef} 
          className="hide-mobile"
          style={{ 
            position: 'absolute', width: 100, height: 100, borderRadius: '50%', 
            backgroundColor: 'var(--color-maroon)', color: 'white', 
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'var(--font-display)', fontSize: '0.875rem', fontWeight: 600, letterSpacing: '0.05em',
            pointerEvents: 'none', zIndex: 100, top: 0, left: 0 
          }}
        >
          VIEW
        </div>

        <div className="container-wide">
          {/* Premium Filter Bar */}
          <div
            ref={filterRef}
            style={{
              display: 'flex', gap: '0.5rem', marginBottom: 'clamp(3rem, 6vw, 5rem)',
              overflowX: 'auto', paddingBottom: '0.25rem',
              justifyContent: 'center', flexWrap: 'wrap',
              padding: '0.75rem', backgroundColor: 'var(--color-warm-white)',
              borderRadius: '100px', border: '1px solid var(--color-divider)',
              maxWidth: 'fit-content', margin: '0 auto clamp(3rem, 6vw, 5rem)',
            }}
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                style={{
                  padding: '0.625rem 1.5rem',
                  borderRadius: '100px',
                  border: 'none',
                  backgroundColor: activeCategory === cat ? 'var(--color-charcoal)' : 'transparent',
                  color: activeCategory === cat ? 'var(--color-cream)' : 'var(--color-charcoal-muted)',
                  fontFamily: 'var(--font-display)',
                  fontSize: '0.8125rem',
                  fontWeight: 600,
                  letterSpacing: '0.02em',
                  transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                  whiteSpace: 'nowrap',
                  cursor: 'pointer',
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Masonry Layout */}
          <div 
            ref={masonryRef}
            style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(400px, 100%), 1fr))', 
              gap: 'clamp(2rem, 4vw, 4rem)',
              alignItems: 'start'
            }}
          >
            {/* Column 1 */}
            <div className="masonry-col" style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(4rem, 8vw, 8rem)' }}>
              {col1.map(renderProductCard)}
            </div>
            
            {/* Column 2 (Offset on desktop) */}
            <div className="masonry-col" style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(4rem, 8vw, 8rem)', marginTop: 'clamp(0rem, 10vw, 15vh)' }}>
              {col2.map(renderProductCard)}
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );

  function renderProductCard(product: any, index: number) {
    return (
      <div key={product.id} className="masonry-item" style={{ width: '100%', position: 'relative' }}>
        <div 
          className="product-image group"
          style={{ 
            aspectRatio: index % 2 === 0 ? '4/5' : '1/1', 
            backgroundColor: product.color, 
            borderRadius: 'var(--radius-lg)', 
            overflow: 'hidden',
            position: 'relative',
            marginBottom: '1.5rem',
            boxShadow: '0 20px 40px -10px rgba(0,0,0,0.1)',
            cursor: 'pointer',
          }}
        >
          {product.image && (
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="transition-transform duration-[850ms] ease-out group-hover:scale-110"
              style={{ objectFit: 'cover' }}
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          )}
          
          <div style={{
            position: 'absolute', top: 24, left: 24, padding: '0.5rem 1rem', 
            backgroundColor: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(8px)', 
            borderRadius: '100px', fontFamily: 'var(--font-display)', fontSize: '0.75rem', 
            fontWeight: 700, letterSpacing: '0.05em', color: 'var(--color-charcoal)', zIndex: 2,
          }}>
            {product.category}
          </div>

          {/* Ghost number */}
          <span style={{
            position: 'absolute', bottom: 16, right: 20,
            fontFamily: 'var(--font-display)', fontSize: '4rem', fontWeight: 900,
            color: 'rgba(255,255,255,0.08)', lineHeight: 0.85,
          }}>
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>

        <div>
          <h3 className="card-text" style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', fontWeight: 600, color: 'var(--color-charcoal)', marginBottom: '0.5rem', letterSpacing: '-0.02em' }}>
            {product.name}
          </h3>
          <p className="card-text" style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', color: 'var(--color-charcoal-muted)', marginBottom: '1rem' }}>
            Origin: {product.origin}
          </p>
          <div className="card-text" style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {product.finish.map((f: string) => (
              <span key={f} style={{
                padding: '0.375rem 1rem', border: '1px solid var(--color-divider)',
                borderRadius: '100px', fontSize: '0.75rem', fontWeight: 500,
                color: 'var(--color-charcoal-muted)', transition: 'all 0.3s', cursor: 'default',
              }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--color-maroon)'; e.currentTarget.style.color = 'var(--color-maroon)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--color-divider)'; e.currentTarget.style.color = 'var(--color-charcoal-muted)'; }}
              >
                {f}
              </span>
            ))}
          </div>
        </div>
      </div>
    );
  }
}
