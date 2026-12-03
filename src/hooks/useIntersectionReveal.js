import { useEffect } from 'react';

/**
 * One observer for the whole page: marks every [data-reveal] element with [data-visible]
 * the first time it enters the viewport. Call once, after the sections have mounted.
 */
export function useRevealOnScroll() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute('data-visible', '');
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    );
    document.querySelectorAll('[data-reveal]:not([data-visible])').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}
