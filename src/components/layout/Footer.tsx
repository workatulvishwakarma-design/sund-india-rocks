'use client';

import { useRef, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG, FOOTER } from '@/lib/constants';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!footerRef.current || !contentRef.current) return;

    const ctx = gsap.context(() => {
      const items = contentRef.current!.querySelectorAll('.reveal-item');
      gsap.fromTo(
        items,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top bottom',
            toggleActions: 'play none none none',
          },
        }
      );

      // CTA separator line draw
      const separator = contentRef.current!.querySelector('.footer-separator');
      if (separator) {
        gsap.fromTo(separator,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.2,
            ease: 'power3.inOut',
            transformOrigin: 'left center',
            scrollTrigger: {
              trigger: separator,
              start: 'top bottom',
              toggleActions: 'play none none none',
            },
          }
        );
      }
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      style={{
        backgroundColor: 'var(--color-charcoal)',
        color: 'var(--color-stone-300)',
        paddingTop: 'clamp(5rem, 10vw, 10rem)',
        paddingBottom: '2rem',
      }}
    >
      <div className="container-wide" ref={contentRef}>
        {/* CTA Banner */}
        <div
          className="reveal-item"
          style={{
            marginBottom: 'clamp(3rem, 6vw, 6rem)',
            paddingBottom: 'clamp(3rem, 6vw, 6rem)',
            position: 'relative',
          }}
        >
          {/* Animated separator line */}
          <div className="footer-separator" style={{
            position: 'absolute', bottom: 0, left: 0, right: 0,
            height: 1, backgroundColor: 'rgba(255,255,255,0.08)',
          }} />
          
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'end', justifyContent: 'space-between', gap: '2rem' }}>
            <div style={{ maxWidth: 600 }}>
              <p
                className="text-label"
                style={{ color: 'var(--color-maroon-muted)', marginBottom: '1rem' }}
              >
                Start a Partnership
              </p>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(2rem, 4vw, 3.5rem)',
                  fontWeight: 700,
                  color: 'var(--color-cream)',
                  lineHeight: 1.1,
                  letterSpacing: '-0.02em',
                }}
              >
                Ready to Source Premium Granite?
              </h2>
            </div>
            <Link
              href="/contact"
              className="btn-primary"
              style={{
                backgroundColor: 'var(--color-cream)',
                color: 'var(--color-charcoal)',
                whiteSpace: 'nowrap',
              }}
            >
              <span>Request a Quote</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        {/* Footer Grid — responsive */}
        <div
          className="reveal-item"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 'clamp(2rem, 4vw, 4rem)',
            marginBottom: 'clamp(3rem, 5vw, 5rem)',
          }}
        >
          {/* Brand Column */}
          <div style={{ maxWidth: 280 }}>
            <div className="flex items-center gap-3" style={{ marginBottom: '1.5rem' }}>
              <div
                className="flex items-center justify-center rounded"
                style={{
                  width: 36,
                  height: 36,
                  backgroundColor: 'var(--color-maroon)',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 800,
                    fontSize: '0.875rem',
                    color: 'var(--color-cream)',
                  }}
                >
                  SG
                </span>
              </div>
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  fontSize: '1.125rem',
                  color: 'var(--color-cream)',
                  letterSpacing: '-0.02em',
                }}
              >
                SG Group
              </span>
            </div>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.875rem',
                lineHeight: 1.7,
                color: 'var(--color-stone-400)',
              }}
            >
              {FOOTER.tagline}
            </p>
          </div>

          {/* Link Columns */}
          {FOOTER.columns.map((column) => (
            <div key={column.title}>
              <h4
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '0.6875rem',
                  fontWeight: 600,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: 'var(--color-stone-500)',
                  marginBottom: '1.25rem',
                }}
              >
                {column.title}
              </h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: '0.875rem',
                        color: 'var(--color-stone-400)',
                        textDecoration: 'none',
                        transition: 'color 0.3s',
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-cream)')}
                      onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-stone-400)')}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact Column */}
          <div>
            <h4
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '0.6875rem',
                fontWeight: 600,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'var(--color-stone-500)',
                marginBottom: '1.25rem',
              }}
            >
              Head Office
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <p style={{ fontSize: '0.875rem', color: 'var(--color-stone-400)' }}>
                {SITE_CONFIG.address}
              </p>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                style={{
                  fontSize: '0.875rem',
                  color: 'var(--color-stone-400)',
                  textDecoration: 'none',
                  transition: 'color 0.3s',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.25rem',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-cream)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-stone-400)')}
              >
                {SITE_CONFIG.email}
                <ArrowUpRight size={12} />
              </a>
              <a
                href={`tel:${SITE_CONFIG.phone}`}
                style={{
                  fontSize: '0.875rem',
                  color: 'var(--color-stone-400)',
                  textDecoration: 'none',
                  transition: 'color 0.3s',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-cream)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-stone-400)')}
              >
                {SITE_CONFIG.phone}
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          className="reveal-item"
          style={{
            paddingTop: '1.5rem',
            borderTop: '1px solid rgba(255,255,255,0.06)',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '1rem',
          }}
        >
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.75rem',
              color: 'var(--color-stone-600)',
            }}
          >
            © {new Date().getFullYear()} SG Group. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <Link
              href="/contact"
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.75rem',
                color: 'var(--color-stone-600)',
                textDecoration: 'none',
                transition: 'color 0.3s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-stone-400)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-stone-600)')}
            >
              Privacy Policy
            </Link>
            <Link
              href="/contact"
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.75rem',
                color: 'var(--color-stone-600)',
                textDecoration: 'none',
                transition: 'color 0.3s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-stone-400)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-stone-600)')}
            >
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
