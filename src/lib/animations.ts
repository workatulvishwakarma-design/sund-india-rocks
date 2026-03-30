'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}


// ══════════════════════════════════════════════════
// 3. REVEAL ON SCROLL (improved)
// ══════════════════════════════════════════════════
export function useRevealOnScroll(
  options: {
    y?: number;
    x?: number;
    scale?: number;
    duration?: number;
    delay?: number;
    stagger?: number;
    start?: string;
    blur?: number;
  } = {}
) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    const {
      y = 60,
      x = 0,
      scale = 1,
      duration = 1.1,
      delay = 0,
      stagger = 0.15,
      start = 'top 85%',
      blur = 0,
    } = options;

    const elements = ref.current.querySelectorAll('.reveal-item');
    const targets = elements.length > 0 ? elements : [ref.current];

    gsap.set(targets, {
      y,
      x,
      scale,
      opacity: 0,
      filter: blur ? `blur(${blur}px)` : 'none',
    });

    gsap.to(targets, {
      y: 0,
      x: 0,
      scale: 1,
      opacity: 1,
      filter: 'blur(0px)',
      duration,
      delay,
      stagger,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: ref.current,
        start,
        toggleActions: 'play none none none',
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => {
        if (trigger.trigger === ref.current) trigger.kill();
      });
    };
  }, []);

  return ref;
}

// ══════════════════════════════════════════════════
// 4. PARALLAX EFFECT (improved)
// ══════════════════════════════════════════════════
export function useParallax(speed: number = 0.3) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    gsap.to(ref.current, {
      yPercent: speed * 100,
      ease: 'none',
      scrollTrigger: {
        trigger: ref.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1.5,
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => {
        if (trigger.trigger === ref.current) trigger.kill();
      });
    };
  }, [speed]);

  return ref;
}

// ══════════════════════════════════════════════════
// 5. COUNTER ANIMATION (improved)
// ══════════════════════════════════════════════════
export function useCounter(end: number, duration: number = 2.5, start: string = 'top 80%') {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    const obj = { value: 0 };

    gsap.to(obj, {
      value: end,
      duration,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: ref.current,
        start,
        toggleActions: 'play none none none',
      },
      onUpdate: () => {
        if (ref.current) {
          ref.current.textContent = Math.round(obj.value).toString();
        }
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => {
        if (trigger.trigger === ref.current) trigger.kill();
      });
    };
  }, [end, duration, start]);

  return ref;
}

// ══════════════════════════════════════════════════
// 6. CLIP-PATH IMAGE REVEAL
// ══════════════════════════════════════════════════
export function useClipReveal(direction: 'left' | 'right' | 'bottom' | 'top' = 'bottom') {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    const clipMap = {
      left: { from: 'inset(0 100% 0 0)', to: 'inset(0 0% 0 0)' },
      right: { from: 'inset(0 0 0 100%)', to: 'inset(0 0 0 0%)' },
      bottom: { from: 'inset(0 0 100% 0)', to: 'inset(0 0 0% 0)' },
      top: { from: 'inset(100% 0 0 0)', to: 'inset(0% 0 0 0)' },
    };

    gsap.fromTo(
      ref.current,
      { clipPath: clipMap[direction].from },
      {
        clipPath: clipMap[direction].to,
        duration: 1.4,
        ease: 'power3.inOut',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => {
        if (trigger.trigger === ref.current) trigger.kill();
      });
    };
  }, [direction]);

  return ref;
}

// ══════════════════════════════════════════════════
// 7. PROGRESS LINE DRAW
// ══════════════════════════════════════════════════
export function useLineReveal(fromDirection: 'left' | 'center' = 'left') {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    gsap.set(ref.current, {
      scaleX: 0,
      transformOrigin: fromDirection === 'center' ? 'center center' : 'left center',
    });

    gsap.to(ref.current, {
      scaleX: 1,
      duration: 1.2,
      ease: 'power3.inOut',
      scrollTrigger: {
        trigger: ref.current,
        start: 'top 90%',
        toggleActions: 'play none none none',
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => {
        if (trigger.trigger === ref.current) trigger.kill();
      });
    };
  }, [fromDirection]);

  return ref;
}

// ══════════════════════════════════════════════════
// 8. EDITORIAL IMAGE ZOOM ON SCROLL
// ══════════════════════════════════════════════════
export function useScrollZoom(intensity: number = 0.15) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const image = ref.current.querySelector('img') || ref.current.querySelector('.zoom-target') || ref.current;

    gsap.fromTo(
      image,
      { scale: 1 + intensity },
      {
        scale: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => {
        if (trigger.trigger === ref.current) trigger.kill();
      });
    };
  }, [intensity]);

  return ref;
}

// ══════════════════════════════════════════════════
// 9. STAGGER CHILDREN REVEAL
// ══════════════════════════════════════════════════
export function useStaggerReveal(stagger: number = 0.1) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    const children = ref.current.children;

    gsap.set(children, { y: 40, opacity: 0 });

    gsap.to(children, {
      y: 0,
      opacity: 1,
      duration: 0.8,
      stagger,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: ref.current,
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => {
        if (trigger.trigger === ref.current) trigger.kill();
      });
    };
  }, [stagger]);

  return ref;
}

// ══════════════════════════════════════════════════
// 10. BLUR-TO-SHARP REVEAL
// ══════════════════════════════════════════════════
export function useBlurReveal() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    gsap.fromTo(
      ref.current,
      { filter: 'blur(12px)', opacity: 0, y: 30 },
      {
        filter: 'blur(0px)',
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => {
        if (trigger.trigger === ref.current) trigger.kill();
      });
    };
  }, []);

  return ref;
}

// ══════════════════════════════════════════════════
// 11. HORIZONTAL SCROLL GALLERY
// ══════════════════════════════════════════════════
export function useHorizontalScroll() {
  const triggerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!triggerRef.current || !scrollRef.current) return;

    const ctx = gsap.context(() => {
      const scrollWidth = scrollRef.current!.scrollWidth;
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
    }, triggerRef);

    return () => ctx.revert();
  }, []);

  return { triggerRef, scrollRef };
}

// ══════════════════════════════════════════════════
// 12. MOUSE TILT EFFECT
// ══════════════════════════════════════════════════
export function useTilt(intensity: number = 15) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const el = ref.current;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      gsap.to(el, {
        rotateX: -y * intensity,
        rotateY: x * intensity,
        duration: 0.4,
        ease: 'power2.out',
        transformPerspective: 800,
      });
    };

    const handleMouseLeave = () => {
      gsap.to(el, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.6,
        ease: 'power3.out',
      });
    };

    el.addEventListener('mousemove', handleMouseMove);
    el.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      el.removeEventListener('mousemove', handleMouseMove);
      el.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [intensity]);

  return ref;
}


// ══════════════════════════════════════════════════
// 13. MASK REVEAL (Premium clip-path image reveal)
// ══════════════════════════════════════════════════
export function useMaskReveal(
  direction: 'up' | 'down' | 'left' | 'right' = 'up',
  options: { duration?: number; start?: string; delay?: number } = {}
) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const { duration = 1.4, start = 'top 82%', delay = 0 } = options;

    const clipStates = {
      up:    { from: 'inset(100% 0 0 0)', to: 'inset(0% 0 0 0)' },
      down:  { from: 'inset(0 0 100% 0)', to: 'inset(0 0 0% 0)' },
      left:  { from: 'inset(0 100% 0 0)', to: 'inset(0 0% 0 0)' },
      right: { from: 'inset(0 0 0 100%)', to: 'inset(0 0 0 0%)' },
    };

    const ctx = gsap.context(() => {
      gsap.fromTo(ref.current,
        { clipPath: clipStates[direction].from },
        {
          clipPath: clipStates[direction].to,
          duration,
          delay,
          ease: 'power4.inOut',
          scrollTrigger: {
            trigger: ref.current,
            start,
            toggleActions: 'play none none none',
          },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [direction]);

  return ref;
}

// ══════════════════════════════════════════════════
// 14. TEXT SPLIT REVEAL (Line-by-line heading animation)
// ══════════════════════════════════════════════════
export function useTextSplitReveal(options: { stagger?: number; duration?: number; start?: string } = {}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const { stagger = 0.08, duration = 1.0, start = 'top 85%' } = options;

    const ctx = gsap.context(() => {
      const words = ref.current!.querySelectorAll('.split-word');
      if (words.length === 0) return;

      gsap.set(words, { y: '110%', opacity: 0 });

      gsap.to(words, {
        y: '0%',
        opacity: 1,
        duration,
        stagger,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: ref.current,
          start,
          toggleActions: 'play none none none',
        },
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  return ref;
}

// ══════════════════════════════════════════════════
// 15. IMAGE PARALLAX + ZOOM combo
// ══════════════════════════════════════════════════
export function useImageParallaxZoom(speedY: number = -15, zoomIntensity: number = 0.08) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      const inner = containerRef.current!.querySelector('.parallax-inner') || containerRef.current!.firstElementChild;
      if (!inner) return;

      gsap.fromTo(inner,
        { yPercent: -speedY, scale: 1 + zoomIntensity },
        {
          yPercent: speedY,
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.2,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [speedY, zoomIntensity]);

  return containerRef;
}

// ══════════════════════════════════════════════════
// 16. PROGRESSIVE BLUR (Gains focus on scroll)
// ══════════════════════════════════════════════════
export function useProgressiveBlur(maxBlur: number = 10) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(ref.current,
        { filter: `blur(${maxBlur}px)`, opacity: 0.4 },
        {
          filter: 'blur(0px)',
          opacity: 1,
          ease: 'none',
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
  }, [maxBlur]);

  return ref;
}

// ══════════════════════════════════════════════════
// 17. LINE GROW (Section divider animation)
// ══════════════════════════════════════════════════
export function useLineGrow(origin: 'left' | 'center' | 'right' = 'left') {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    const originMap = {
      left: 'left center',
      center: 'center center',
      right: 'right center',
    };

    const ctx = gsap.context(() => {
      gsap.fromTo(ref.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.2,
          ease: 'power3.inOut',
          transformOrigin: originMap[origin],
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 90%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [origin]);

  return ref;
}

// ══════════════════════════════════════════════════
// 18. FADE IN UP (Simple universal reveal)
// ══════════════════════════════════════════════════
export function useFadeInUp(options: { y?: number; duration?: number; delay?: number; start?: string } = {}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const { y = 50, duration = 1, delay = 0, start = 'top 85%' } = options;

    const ctx = gsap.context(() => {
      gsap.fromTo(ref.current,
        { y, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration,
          delay,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: ref.current,
            start,
            toggleActions: 'play none none none',
          },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, []);

  return ref;
}

// ══════════════════════════════════════════════════
// 19. ALTERNATING REVEAL (Left-Right-Left stagger)
// ══════════════════════════════════════════════════
export function useAlternatingReveal() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    const ctx = gsap.context(() => {
      const children = ref.current!.children;
      Array.from(children).forEach((child, i) => {
        const direction = i % 2 === 0 ? -60 : 60;
        gsap.fromTo(child,
          { x: direction, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 1.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: child,
              start: 'top 88%',
              toggleActions: 'play none none none',
            },
          }
        );
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  return ref;
}
