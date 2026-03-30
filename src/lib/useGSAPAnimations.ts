'use client';

import { useEffect, useRef, useCallback } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * 1. Pinned Storytelling Section
 * Pins a container and cross-fades through child panels.
 */
export function usePinnedSection(panelCount: number) {
  const containerRef = useRef<HTMLDivElement>(null);
  const panelsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !panelsRef.current) return;
    const panels = panelsRef.current.children;
    if (panels.length === 0) return;

    const ctx = gsap.context(() => {
      // Set all panels except first to invisible
      gsap.set(Array.from(panels).slice(1), { opacity: 0, y: 40 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          pin: true,
          scrub: 1,
          end: () => `+=${panelCount * 100}%`,
          invalidateOnRefresh: true,
        },
      });

      // Cross-fade between panels
      for (let i = 0; i < panels.length - 1; i++) {
        tl.to(panels[i], { opacity: 0, y: -30, duration: 0.4 })
          .to(panels[i + 1], { opacity: 1, y: 0, duration: 0.4 }, '<0.1');
      }
    }, containerRef);

    return () => ctx.revert();
  }, [panelCount]);

  return { containerRef, panelsRef };
}

/**
 * 2. Pinned Image Layout
 * Pins an image column while allowing text to scroll past (Mobile disengaged).
 */
export function usePinnedImage() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !imageRef.current) return;

    const mm = gsap.matchMedia();
    
    mm.add('(min-width: 769px)', () => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom bottom',
        pin: imageRef.current,
        pinSpacing: false,
      });
    }, sectionRef);

    return () => mm.revert();
  }, []);

  return { sectionRef, imageRef };
}

/**
 * 3. Scale & Reveal
 * Animates elements springing into view natively as user scrolls.
 */
export function useScaleReveal() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    const ctx = gsap.context(() => {
      const children = ref.current?.children;
      if (!children) return;

      Array.from(children).forEach((child, index) => {
        gsap.fromTo(child, 
          { scale: 0.9, opacity: 0, y: 30 },
          { 
            scale: 1, opacity: 1, y: 0, 
            duration: 0.8, 
            ease: 'power3.out',
            scrollTrigger: {
              trigger: child,
              start: 'top 85%',
              toggleActions: 'play none none none',
            }
          }
        );
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  return ref;
}

/**
 * 4. Technical Draw SVG
 * Progressively draws SVG path strokes mapped to scroll position.
 */
export function useDrawSVG() {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const ctx = gsap.context(() => {
      const paths = svgRef.current?.querySelectorAll('path');
      if (!paths) return;

      paths.forEach((path) => {
        const length = path.getTotalLength();
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });

        gsap.to(path, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: svgRef.current,
            start: 'top 75%',
            end: 'bottom 40%',
            scrub: 1,
          },
        });
      });
    }, svgRef);

    return () => ctx.revert();
  }, []);

  return svgRef;
}

/**
 * 5. Zoom & Blur Reveal
 * Used for luxurious macro shots — starts blurred and zoomed out, sharpens on scroll.
 */
export function useZoomBlur() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(ref.current,
        { scale: 1.15, filter: 'blur(8px)' },
        {
          scale: 1, filter: 'blur(0px)',
          ease: 'power2.out',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top bottom',
            end: 'center center',
            scrub: 1,
          },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, []);

  return ref;
}

/**
 * 6. Image Parallax
 * Standard smooth y-axis parallax moving slightly slower than scroll speed.
 */
export function useParallaxImage(speedY: number = 20) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (!containerRef.current || !imageRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(imageRef.current, {
        yPercent: speedY,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, [speedY]);

  return { containerRef, imageRef };
}

/**
 * 7. Cinematic Split Screen Reveal
 * Clips an image on load then scrubs as user scrolls past.
 */
export function useSplitScreen() {
  const triggerRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!triggerRef.current || !imageRef.current || !textRef.current) return;

    const ctx = gsap.context(() => {
      // 1. Initial clip reveal independent of scroll
      gsap.fromTo(imageRef.current,
        { clipPath: 'inset(10% 10% 10% 10%)' },
        { 
          clipPath: 'inset(0% 0% 0% 0%)', 
          duration: 1.2, 
          ease: 'power3.inOut',
          scrollTrigger: {
            trigger: triggerRef.current,
            start: 'top 70%',
            toggleActions: 'play none none none',
          }
        }
      );

      // 2. Text slide up
      gsap.fromTo(textRef.current,
        { y: 50, opacity: 0 },
        { 
          y: 0, opacity: 1, 
          duration: 1, 
          ease: 'power3.out',
          scrollTrigger: {
            trigger: triggerRef.current,
            start: 'top 65%',
            toggleActions: 'play none none none',
          }
        }
      );
    }, triggerRef);

    return () => ctx.revert();
  }, []);

  return { triggerRef, imageRef, textRef };
}

/**
 * 8. Editorial Stagger
 * For text layouts where columns or rows stagger into place.
 */
export function useEditorialStagger() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      const items = containerRef.current?.children;
      if (!items) return;

      Array.from(items).forEach((item, index) => {
        gsap.fromTo(item,
          { y: 40, opacity: 0 },
          {
            y: 0, opacity: 1,
            duration: 0.9,
            delay: index * 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top 80%',
              toggleActions: 'play none none none',
            }
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return containerRef;
}

/**
 * 9. Horizontal Scroll Gallery (Responsive)
 * Hijacks vertical scroll to pan a container horizontally.
 * On mobile (< 769px), disables horizontal scroll and shows items vertically.
 */
export function useHorizontalScroll() {
  const triggerRef = useRef<HTMLElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!triggerRef.current || !scrollRef.current) return;

    const mm = gsap.matchMedia();

    // Desktop: full horizontal scroll
    mm.add('(min-width: 769px)', () => {
      const timeoutId = setTimeout(() => {
        if (!scrollRef.current || !triggerRef.current) return;

        const scrollWidth = scrollRef.current.scrollWidth;
        const viewportWidth = window.innerWidth;

        gsap.to(scrollRef.current, {
          x: -(scrollWidth - viewportWidth + 100),
          ease: 'none',
          scrollTrigger: {
            trigger: triggerRef.current,
            pin: true,
            scrub: 1,
            end: () => `+=${scrollWidth - viewportWidth}`,
            invalidateOnRefresh: true,
          },
        });
      }, 50);

      return () => clearTimeout(timeoutId);
    });

    // Mobile: stack vertically with stagger reveal
    mm.add('(max-width: 768px)', () => {
      if (!scrollRef.current) return;

      // Override horizontal flex to vertical
      scrollRef.current.style.flexDirection = 'column';
      scrollRef.current.style.height = 'auto';
      scrollRef.current.style.width = '100%';
      scrollRef.current.style.padding = '0 5%';
      scrollRef.current.style.gap = '3rem';

      const items = scrollRef.current.children;
      Array.from(items).forEach((item, i) => {
        const el = item as HTMLElement;
        // Reset fixed dimensions for vertical stacking
        el.style.width = '100%';
        el.style.height = 'auto';
        el.style.flexShrink = '1';
        el.style.flexDirection = 'column';

        gsap.fromTo(el,
          { y: 40, opacity: 0 },
          {
            y: 0, opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              toggleActions: 'play none none none',
            },
          }
        );
      });
    });

    return () => mm.revert();
  }, []);

  return { triggerRef, scrollRef };
}

/**
 * 10. Sticky Stack (Responsive)
 * For the Infrastructure page — facility cards overlap contextually.
 * Disabled on mobile.
 */
export function useStickyStack() {
  const containerRef = useRef<HTMLElement>(null);
  
  useEffect(() => {
    if (!containerRef.current) return;

    const mm = gsap.matchMedia();

    // Desktop: sticky stack effect
    mm.add('(min-width: 769px)', () => {
      const cards = containerRef.current!.children;
      if (!cards || cards.length === 0) return;

      Array.from(cards).forEach((card, i) => {
        gsap.to(card, {
          scale: 0.9 + i * 0.02,
          filter: 'blur(4px)',
          opacity: 0.8,
          transformOrigin: 'top center',
          scrollTrigger: {
            trigger: card,
            start: 'top 5%',
            endTrigger: cards[cards.length - 1],
            end: 'top center',
            scrub: 1,
            invalidateOnRefresh: true,
          }
        });
      });
    });

    // Mobile: simple stagger reveal
    mm.add('(max-width: 768px)', () => {
      const cards = containerRef.current!.children;
      if (!cards || cards.length === 0) return;

      Array.from(cards).forEach((card) => {
        // Remove sticky positioning
        (card as HTMLElement).style.position = 'relative';
        (card as HTMLElement).style.top = 'auto';

        gsap.fromTo(card,
          { y: 40, opacity: 0 },
          {
            y: 0, opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 88%',
              toggleActions: 'play none none none',
            },
          }
        );
      });
    });

    return () => mm.revert();
  }, []);

  return containerRef;
}

/**
 * 11. Mouse Follow / Custom Cursor
 * Used in galleries for 'View Details' contextual tracking cursor.
 */
export function useMouseFollow() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !cursorRef.current) return;

    // Disable custom cursor on touch devices
    if ('ontouchstart' in window) {
      gsap.set(cursorRef.current, { display: 'none' });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(cursorRef.current, { scale: 0, opacity: 0, xPercent: -50, yPercent: -50 });

      const container = containerRef.current!;
      const cursor = cursorRef.current!;

      const xTo = gsap.quickTo(cursor, "x", { duration: 0.3, ease: "power3" });
      const yTo = gsap.quickTo(cursor, "y", { duration: 0.3, ease: "power3" });

      const onMouseMove = (e: MouseEvent) => {
        const rect = container.getBoundingClientRect();
        xTo(e.clientX - rect.left);
        yTo(e.clientY - rect.top);
      };

      const onMouseEnter = () => gsap.to(cursor, { scale: 1, opacity: 1, duration: 0.3 });
      const onMouseLeave = () => gsap.to(cursor, { scale: 0, opacity: 0, duration: 0.3 });

      container.addEventListener('mousemove', onMouseMove);
      container.addEventListener('mouseenter', onMouseEnter);
      container.addEventListener('mouseleave', onMouseLeave);

      return () => {
        container.removeEventListener('mousemove', onMouseMove);
        container.removeEventListener('mouseenter', onMouseEnter);
        container.removeEventListener('mouseleave', onMouseLeave);
      }
    });

    return () => ctx.revert();
  }, []);

  return { containerRef, cursorRef };
}

/**
 * 12. Counter Animation (Animated numbers)
 */
export function useCounterAnimation(end: number, suffix: string = '', duration: number = 2.5) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    const obj = { value: 0 };
    const ctx = gsap.context(() => {
      gsap.to(obj, {
        value: end,
        duration,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
        onUpdate: () => {
          if (ref.current) {
            ref.current.textContent = Math.round(obj.value) + suffix;
          }
        },
      });
    });

    return () => ctx.revert();
  }, [end, suffix, duration]);

  return ref;
}

/**
 * 13. Headline Word Reveal (3D word-by-word)
 */
export function useHeadlineWordReveal() {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    const ctx = gsap.context(() => {
      const words = ref.current!.querySelectorAll('.word-reveal');
      if (words.length === 0) return;

      gsap.fromTo(words,
        { y: '120%', rotateX: 35, opacity: 0 },
        {
          y: '0%',
          rotateX: 0,
          opacity: 1,
          duration: 1.2,
          stagger: 0.07,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 82%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, []);

  return ref;
}

/**
 * 14. Scroll Parallax (GSAP-based, works on iOS unlike backgroundAttachment: fixed)
 */
export function useScrollParallax(intensity: number = 30) {
  const containerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !innerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(innerRef.current,
        { y: -intensity },
        {
          y: intensity,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [intensity]);

  return { containerRef, innerRef };
}
