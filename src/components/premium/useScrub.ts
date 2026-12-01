import { useEffect, useRef, type RefObject } from 'react';

/** Desktop scrub uses GSAP ScrollTrigger. Smaller screens use a scroll listener. */
export function useScrub(sectionRef: RefObject<HTMLElement | null>, onProgress: (progress: number) => void) {
  const progressRef = useRef(onProgress);
  progressRef.current = onProgress;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let dead = false;
    let kill = () => {};

    const measure = () => {
      const rect = section.getBoundingClientRect();
      const scrollable = section.offsetHeight - window.innerHeight;
      const passed = Math.min(Math.max(-rect.top, 0), Math.max(scrollable, 0));
      progressRef.current(scrollable > 0 ? passed / scrollable : 0);
    };

    const listen = () => {
      measure();
      window.addEventListener('scroll', measure, { passive: true });
      window.addEventListener('resize', measure);
      kill = () => {
        window.removeEventListener('scroll', measure);
        window.removeEventListener('resize', measure);
      };
    };

    if (!window.matchMedia('(min-width: 1024px)').matches) {
      listen();
      return () => kill();
    }

    (async () => {
      try {
        const { gsap } = await import('gsap');
        const { ScrollTrigger } = await import('gsap/ScrollTrigger');
        if (dead) return;
        gsap.registerPlugin(ScrollTrigger);
        const trigger = ScrollTrigger.create({
          trigger: section,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.4,
          onUpdate: (self) => progressRef.current(self.progress),
        });
        kill = () => trigger.kill();
      } catch {
        if (!dead) listen();
      }
    })();

    return () => {
      dead = true;
      kill();
    };
  }, [sectionRef]);
}
