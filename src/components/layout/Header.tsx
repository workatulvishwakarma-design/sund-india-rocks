'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { NAV_LINKS, SITE_CONFIG } from '@/lib/constants';
import { ArrowRight, X, Menu } from 'lucide-react';
import clsx from 'clsx';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isMobileMenuOpen]);

    const isHomeHero = pathname === '/' && !isScrolled;
    const themeColor = isHomeHero ? 'var(--color-cream)' : 'var(--color-charcoal)';
    const mutedColor = isHomeHero ? 'rgba(255, 255, 255, 0.5)' : 'var(--color-charcoal-muted)';

    return (
        <>
            <header
                className={clsx(
                    'fixed top-0 left-0 right-0 z-[100] transition-all duration-500',
                    isScrolled
                        ? 'header-scrolled'
                        : 'header-transparent'
                )}
                style={{
                    backdropFilter: isScrolled ? 'blur(20px) saturate(180%)' : 'none',
                    WebkitBackdropFilter: isScrolled ? 'blur(20px) saturate(180%)' : 'none',
                    backgroundColor: isScrolled ? 'rgba(247, 244, 240, 0.9)' : 'transparent',
                    borderBottom: isScrolled ? '1px solid rgba(26, 22, 18, 0.06)' : '1px solid transparent',
                }}
            >
                <div className="container-wide">
                    <nav
                        className="flex items-center justify-between"
                        style={{
                            height: isScrolled ? '72px' : '88px',
                            transition: 'height 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                        }}
                    >
                        {/* Logo */}
                        <Link href="/" className="flex items-center gap-3 no-underline z-10">
                            <div
                                className="flex items-center justify-center rounded"
                                style={{
                                    width: 40,
                                    height: 40,
                                    backgroundColor: 'var(--color-maroon)',
                                }}
                            >
                                <span
                                    style={{
                                        fontFamily: 'var(--font-display)',
                                        fontWeight: 800,
                                        fontSize: '1rem',
                                        color: 'var(--color-cream)',
                                        letterSpacing: '-0.02em',
                                    }}
                                >
                                    SG
                                </span>
                            </div>
                            <div className="flex flex-col">
                                <span
                                    style={{
                                        fontFamily: 'var(--font-display)',
                                        fontWeight: 700,
                                        fontSize: '1.125rem',
                                        color: themeColor,
                                        letterSpacing: '-0.02em',
                                        lineHeight: 1.1,
                                        transition: 'color 0.4s ease',
                                    }}
                                >
                                    SG Group
                                </span>
                                <span
                                    className="hide-mobile"
                                    style={{
                                        fontFamily: 'var(--font-body)',
                                        fontSize: '0.625rem',
                                        fontWeight: 500,
                                        color: isHomeHero ? 'rgba(255,255,255,0.4)' : 'var(--color-stone-500)',
                                        letterSpacing: '0.08em',
                                        textTransform: 'uppercase',
                                        lineHeight: 1,
                                        marginTop: 2,
                                        transition: 'color 0.4s ease',
                                    }}
                                >
                                    Natural Stone
                                </span>
                            </div>
                        </Link>

                    <div className="hide-mobile flex items-center gap-8">
                        {NAV_LINKS.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={clsx(
                                    'nav-link relative no-underline transition-colors',
                                    pathname === link.href ? 'nav-link-active' : ''
                                )}
                                style={{
                                    fontFamily: 'var(--font-body)',
                                    fontSize: '0.8125rem',
                                    fontWeight: 500,
                                    color: pathname === link.href ? 'var(--color-maroon)' : mutedColor,
                                    letterSpacing: '0.01em',
                                    textDecoration: 'none',
                                    padding: '0.25rem 0',
                                    transition: 'color 0.4s ease',
                                }}
                            >
                                {link.label}
                                {pathname === link.href && (
                                    <motion.div
                                        layoutId="nav-indicator"
                                        style={{
                                            position: 'absolute',
                                            bottom: -2,
                                            left: 0,
                                            right: 0,
                                            height: 2,
                                            backgroundColor: 'var(--color-maroon)',
                                            borderRadius: 1,
                                        }}
                                    />
                                )}
                            </Link>
                        ))}
                    </div>

                        <div className="flex items-center gap-4">
                            <Link href="/contact" className="btn-primary hide-mobile">
                                <span>Get Quote</span>
                                <ArrowRight size={14} />
                            </Link>

                            <button
                                className="hide-desktop"
                                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                                style={{
                                    background: 'none',
                                    border: 'none',
                                    cursor: 'pointer',
                                    padding: 8,
                                    color: isHomeHero ? 'var(--color-cream)' : 'var(--color-charcoal)',
                                    zIndex: 200,
                                    transition: 'color 0.4s ease',
                                }}
                                aria-label="Toggle menu"
                            >
                                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                            </button>
                        </div>
          </nav>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[99]"
            style={{ backgroundColor: 'var(--color-cream)' }}
          >
            <div
              className="flex flex-col justify-center items-start h-full"
              style={{ padding: '6rem var(--spacing-gutter) 3rem' }}
            >
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.1 + i * 0.05 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 'clamp(2rem, 6vw, 3rem)',
                      fontWeight: 700,
                      color: pathname === link.href ? 'var(--color-maroon)' : 'var(--color-charcoal)',
                      textDecoration: 'none',
                      display: 'block',
                      padding: '0.5rem 0',
                      letterSpacing: '-0.02em',
                      lineHeight: 1.2,
                    }}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.5 }}
                style={{ marginTop: '2rem' }}
              >
                <Link href="/contact" className="btn-primary">
                  <span>Get Quote</span>
                  <ArrowRight size={14} />
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.6 }}
                style={{
                  position: 'absolute',
                  bottom: '3rem',
                  left: 'var(--spacing-gutter)',
                }}
              >
                <p className="text-small">{SITE_CONFIG.email}</p>
                <p className="text-small">{SITE_CONFIG.phone}</p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
