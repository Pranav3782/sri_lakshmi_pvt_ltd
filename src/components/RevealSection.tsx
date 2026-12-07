import React, { useEffect, useRef, useState } from 'react';

export type RevealDirection = 'up' | 'down' | 'left' | 'right' | 'fade';

interface RevealSectionProps {
  children: React.ReactNode;
  delay?: number;
  direction?: RevealDirection;
  className?: string;
}

const HIDDEN_TRANSFORM: Record<RevealDirection, string> = {
  up: 'translate-y-6',
  down: '-translate-y-6',
  left: 'translate-x-6',
  right: '-translate-x-6',
  fade: 'translate-y-0',
};

/**
 * Smoothly reveals a section, heading, or card when it enters the viewport.
 */
export const RevealSection: React.FC<RevealSectionProps> = ({
  children,
  delay = 0,
  direction = 'up',
  className = '',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(el);
        }
      },
      {
        threshold: 0.06,
        rootMargin: '0px 0px -30px 0px',
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${delay}ms`,
        transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className={`transition-all duration-650 will-change-transform ${
        isVisible ? 'opacity-100 translate-x-0 translate-y-0' : `opacity-0 ${HIDDEN_TRANSFORM[direction]}`
      } ${className}`}
    >
      {children}
    </div>
  );
};
