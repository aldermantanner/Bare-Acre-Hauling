import { useEffect, useRef, useState } from 'react';
import { Photo } from '../Photo';
import { useScrub } from '../premium/useScrub';
import { DRIVEWAY_AFTER, DRIVEWAY_BEFORE } from '../../data/jobPhotos';
import { ONSITE_QUOTE_NOTE } from '../../lib/contact';

const STEPS = [
  {
    title: 'Text us a photo',
    text: 'Send a picture of the pile, and say which town you’re in.',
    ...DRIVEWAY_BEFORE,
  },
  {
    title: 'We send a price',
    text: 'Tanner looks at the photo and texts a price for that load.',
    webp: '/owner-tanner.webp',
    jpg: '/owner-tanner.jpg',
    avif: '/owner-tanner.avif',
    alt: 'Tanner Alderman, owner of Bare Acre Hauling, standing by the dump trailer',
    width: 600,
    height: 1056,
    objectPosition: 'center 18%',
  },
  {
    title: 'You approve the price before we load anything',
    text: 'If the price isn’t right, nothing goes on the trailer.',
    webp: '/crew-loading.webp',
    jpg: '/crew-loading.jpg',
    avif: '/crew-loading.avif',
    webpSrcSet: '/crew-loading-640.webp 640w, /crew-loading.webp 1280w',
    avifSrcSet: '/crew-loading-640.avif 640w, /crew-loading.avif 1280w',
    alt: 'Loading a refrigerator, mattress, and furniture onto the trailer',
    width: 1280,
    height: 853,
    objectPosition: 'center 30%',
  },
  {
    title: 'We haul it and clean up',
    text: 'We load the trailer and leave the spot clear.',
    ...DRIVEWAY_AFTER,
  },
];

export function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [wide, setWide] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px)').matches,
  );

  useEffect(() => {
    const links = STEPS.map((step) => {
      const link = document.createElement('link');
      link.rel = 'preload';
      link.as = 'image';
      link.type = 'image/avif';
      link.href = step.avif;
      if (step.avifSrcSet) {
        link.imageSrcset = step.avifSrcSet;
        link.imageSizes = '(min-width: 1024px) 56vw, 100vw';
      }
      document.head.appendChild(link);
      return link;
    });
    return () => links.forEach((link) => link.remove());
  }, []);

  useEffect(() => {
    const query = window.matchMedia('(min-width: 1024px)');
    const apply = () => setWide(query.matches);
    apply();
    query.addEventListener('change', apply);
    return () => query.removeEventListener('change', apply);
  }, []);

  useScrub(sectionRef, (progress) => {
    const panel = panelRef.current;
    if (!panel) return;
    const index = Math.min(STEPS.length - 1, Math.floor(progress * STEPS.length * 0.999));
    panel.querySelectorAll<HTMLElement>('[data-step]').forEach((el, step) => {
      el.classList.toggle('is-active', step === index);
    });
    panel.querySelectorAll<HTMLElement>('[data-photo]').forEach((el, step) => {
      el.classList.toggle('is-active', step === index);
    });
  });

  return (
    <section id="how-it-works" ref={sectionRef} className="how-pin bg-forest text-cream lg:h-[380vh]">
      <div ref={panelRef} className="how-sticky px-4 py-16 sm:px-8 lg:sticky lg:top-0 lg:grid lg:h-[100svh] lg:grid-cols-[0.86fr_1.14fr] lg:gap-0 lg:px-0 lg:py-0">
        <div className="mx-auto flex w-full max-w-xl flex-col justify-center lg:mx-0 lg:px-10">
          <p className="text-sm font-semibold text-[#E7E1D4]">Molalla · 503-874-3705</p>
          <h2 className="mt-2 text-5xl text-cream sm:text-6xl">How it works</h2>
          <ol className="mt-8">
            {STEPS.map((step, index) => (
              <li key={step.title} data-step className={`how-step py-4 ${index === 0 ? 'is-active' : ''}`}>
                <div className="flex gap-4">
                  <span className="font-display text-4xl text-[#E7B089]">{index + 1}</span>
                  <div>
                    <h3 className="font-display text-3xl uppercase leading-none text-cream">{step.title}</h3>
                    <p className="mt-2 max-w-md text-base leading-snug text-[#E7E1D4]">{step.text}</p>
                  </div>
                </div>
                <Photo
                  webp={step.webp}
                  jpg={step.jpg}
                  avif={step.avif}
                  avifSrcSet={step.avifSrcSet}
                  webpSrcSet={step.webpSrcSet}
                  alt={step.alt}
                  width={step.width}
                  height={step.height}
                  objectPosition={step.objectPosition}
                  pictureClassName="mt-4 block lg:hidden"
                  className="aspect-[4/3] w-full object-cover"
                  loading="eager"
                  fetchPriority="high"
                />
              </li>
            ))}
          </ol>
          <p className="mt-4 max-w-md text-base text-[#E7E1D4]">{ONSITE_QUOTE_NOTE}</p>
        </div>
        <div className="relative hidden h-full min-h-[70vh] lg:block">
          {wide && STEPS.map((step, index) => (
            <div key={step.title} data-photo className={`how-photo absolute inset-0 ${index === 0 ? 'is-active' : ''}`}>
              <Photo
                webp={step.webp}
                jpg={step.jpg}
                avif={step.avif}
                avifSrcSet={step.avifSrcSet}
                webpSrcSet={step.webpSrcSet}
                alt=""
                width={step.width}
                height={step.height}
                objectPosition={step.objectPosition}
                pictureClassName="absolute inset-0"
                className="h-full w-full object-cover"
                loading="eager"
                fetchPriority="high"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
