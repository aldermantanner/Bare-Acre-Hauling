import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare } from 'lucide-react';
import { Photo } from '../Photo';
import { GoogleRatingBadge } from '../GoogleRatingBadge';
import { DRIVEWAY_BEFORE, TRUCK_SIGN } from '../../data/jobPhotos';
import { DISCOUNT_NOTE, HOURS_LINE, MINIMUM_PRICE_NOTE, PHONE_SMS_HREF } from '../../lib/contact';

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const firstRef = useRef<HTMLDivElement>(null);
  const secondRef = useRef<HTMLDivElement>(null);
  const [showSecond, setShowSecond] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    const section = sectionRef.current;
    const first = firstRef.current;
    const second = secondRef.current;
    if (!section || !first || !second) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    let dead = false;
    let kill = () => {};

    const apply = (progress: number) => {
      const next = Math.min(1, Math.max(0, progress));
      first.style.opacity = String(1 - next);
      second.style.opacity = String(next);
    };

    const measure = () => {
      const rect = section.getBoundingClientRect();
      const scrollable = section.offsetHeight - window.innerHeight;
      const passed = Math.min(Math.max(-rect.top, 0), Math.max(scrollable, 0));
      apply(scrollable > 0 ? passed / scrollable : 0);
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

    const desktop = window.matchMedia('(min-width: 1024px)').matches;
    if (!desktop) {
      listen();
      return () => {
        dead = true;
        kill();
      };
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
          scrub: 0.35,
          onUpdate: (self) => apply(self.progress),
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
  }, []);

  useEffect(() => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'image';
    link.type = 'image/avif';
    link.href = TRUCK_SIGN.avif;
    link.imageSrcset = TRUCK_SIGN.avifSrcSet;
    link.imageSizes = '100vw';
    document.head.appendChild(link);
    return () => link.remove();
  }, []);

  return (
    <section ref={sectionRef} className="hero-scrub relative h-[165vh] bg-forest text-cream" aria-label="Introduction">
      <div className="sticky top-0 h-screen overflow-hidden">
        <div ref={firstRef} className="hero-first absolute inset-0">
          <Photo
            {...TRUCK_SIGN}
            sizes="100vw"
            pictureClassName="absolute inset-0"
            className="h-full w-full object-cover"
            loading="eager"
            fetchPriority="high"
            onLoad={() => setShowSecond(true)}
          />
        </div>
        <div ref={secondRef} className="hero-second absolute inset-0 opacity-0">
          {showSecond && <Photo
            {...DRIVEWAY_BEFORE}
            sizes="100vw"
            pictureClassName="absolute inset-0"
            className="h-full w-full object-cover"
            loading="lazy"
            fetchPriority="low"
          />}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/45 to-forest/20" />
        <div className="relative z-10 flex h-full flex-col justify-end px-4 pb-36 pt-24 sm:px-8 lg:pb-16">
          <div className="mx-auto min-h-[26rem] w-full max-w-6xl sm:min-h-[22rem]">
            <p className="text-sm font-semibold text-cream">Veteran-owned · Molalla, OR</p>
            <h1 className="mt-2 max-w-4xl text-[2.65rem] text-cream sm:text-7xl lg:text-8xl">
              <span className="block whitespace-nowrap">We take it</span>
              <span className="block whitespace-nowrap">from here.</span>
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-snug text-cream sm:text-xl">
              Junk, debris, and light demolition out of Molalla. Appliances, cleanouts, yard debris, sheds, and decks.
            </p>
            <GoogleRatingBadge tone="on-dark" className="mt-3" />
            <p className="mt-3 max-w-xl text-base font-semibold text-cream">{MINIMUM_PRICE_NOTE}</p>
            <p className="mt-2 max-w-xl text-base font-semibold text-[#F3E2C4]">{DISCOUNT_NOTE}</p>
            <p className="mt-2 text-sm text-[#E7E1D4]">Hours: {HOURS_LINE}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href={PHONE_SMS_HREF}
                className="inline-flex min-h-12 items-center gap-2 bg-ember px-5 text-lg font-bold text-white hover:bg-ember-deep"
              >
                <MessageSquare className="h-5 w-5" aria-hidden="true" />
                Text a photo for a price
              </a>
              <Link
                to="/booking"
                className="inline-flex min-h-11 items-center text-sm font-semibold text-cream underline decoration-cream/50 underline-offset-4"
              >
                Prefer a form? Request a quote
              </Link>
              <a href="#load-builder" className="inline-flex min-h-11 items-center text-base font-semibold text-cream underline decoration-cream/50 underline-offset-4">
                See what fits the trailer
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
