'use client';

import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';

interface MarqueeProps {
  children: React.ReactNode;
  speed?: number;
  direction?: 'left' | 'right';
  className?: string;
  separator?: React.ReactNode;
}

export default function Marquee({
  children,
  speed = 40,
  direction = 'left',
  className = '',
  separator,
}: MarqueeProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!trackRef.current) return;
    const ctx = gsap.context(() => {
      const track = trackRef.current!;
      const firstChild = track.children[0] as HTMLElement;
      if (!firstChild) return;

      const itemWidth = firstChild.offsetWidth;
      const dur = itemWidth / speed;

      gsap.set(track, { x: direction === 'left' ? 0 : -itemWidth });

      gsap.to(track, {
        x: direction === 'left' ? -itemWidth : 0,
        duration: dur,
        ease: 'none',
        repeat: -1,
      });
    }, trackRef);

    return () => ctx.revert();
  }, [speed, direction]);

  const defaultSep = (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        margin: '0 clamp(2rem, 4vw, 4rem)',
        opacity: 0.25,
      }}
    >
      <svg width="8" height="8" viewBox="0 0 8 8">
        <rect
          x="1"
          y="1"
          width="6"
          height="6"
          rx="1"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          transform="rotate(45 4 4)"
        />
      </svg>
    </span>
  );

  const sep = separator || defaultSep;

  return (
    <div
      className={className}
      style={{
        overflow: 'hidden',
        whiteSpace: 'nowrap',
        position: 'relative',
      }}
    >
      <div
        ref={trackRef}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          willChange: 'transform',
        }}
      >
        {/* Duplicate content for seamless loop */}
        {[0, 1].map((i) => (
          <div
            key={i}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              flexShrink: 0,
            }}
          >
            {children}
            {sep}
            {children}
            {sep}
            {children}
            {sep}
            {children}
            {sep}
          </div>
        ))}
      </div>
    </div>
  );
}
