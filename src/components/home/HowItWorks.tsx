import { useEffect, useRef, useState, type ComponentProps } from 'react';
import { Photo } from '../Photo';
import { useScrub } from '../premium/useScrub';
import { CREW_LOADING_PORTRAIT, DRIVEWAY_AFTER, DRIVEWAY_BEFORE, ON_THE_WAY_TRUCK, OWNER_TANNER } from '../../data/jobPhotos';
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
    ...OWNER_TANNER,
  },
  {
    title: 'You approve the price before we load anything',
    text: 'If the price isn’t right, nothing goes on the trailer.',
    ...CREW_LOADING_PORTRAIT,
  },
  {
    title: 'We text when we are on the way',
    text: 'We give you an arrival window when we book. Before we arrive, we send an on-the-way text.',
    ...ON_THE_WAY_TRUCK,
  },
  {
    title: 'We haul it and clean up',
    text: 'We load the trailer and leave the spot clear.',
    ...DRIVEWAY_AFTER,
  },
];

const PHOTO_SIZES = '(min-width: 1024px) 57vw, 100vw';

/** Keep step photos out of the first load so they do not compete with the hero LCP image. */
function NearViewportPhoto(props: ComponentProps<typeof Photo> & { frameClassName: string }) {
  const { frameClassName, ...photoProps } = props;
  const frameRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setVisible(true);
      },
      { rootMargin: '200px 0px' },
    );
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={frameRef} className={frameClassName}>
      {visible ? <Photo {...photoProps} pictureClassName="block h-full w-full" /> : null}
    </div>
  );
}

export function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [wide, setWide] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px)').matches,
  );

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
    <section id="how-it-works" ref={sectionRef} className="how-pin bg-forest text-cream lg:h-[460vh]">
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
                <NearViewportPhoto
                  webp={step.webp}
                  jpg={step.jpg}
                  avif={step.avif}
                  avifSrcSet={step.avifSrcSet}
                  webpSrcSet={step.webpSrcSet}
                  jpgSrcSet={step.jpgSrcSet}
                  sizes={PHOTO_SIZES}
                  alt={step.alt}
                  width={step.width}
                  height={step.height}
                  objectPosition={step.objectPosition}
                  frameClassName="mt-4 aspect-[3/4] w-full lg:hidden"
                  className="h-full w-full object-cover"
                  loading="lazy"
                  fetchPriority="low"
                />
              </li>
            ))}
          </ol>
          <p className="mt-4 max-w-md text-base text-[#E7E1D4]">{ONSITE_QUOTE_NOTE}</p>
        </div>
        <div className="relative hidden h-full min-h-[70vh] lg:block">
          {wide && STEPS.map((step, index) => (
            <div key={step.title} data-photo className={`how-photo absolute inset-0 ${index === 0 ? 'is-active' : ''}`}>
              <NearViewportPhoto
                webp={step.webp}
                jpg={step.jpg}
                avif={step.avif}
                avifSrcSet={step.avifSrcSet}
                webpSrcSet={step.webpSrcSet}
                jpgSrcSet={step.jpgSrcSet}
                sizes={PHOTO_SIZES}
                alt=""
                width={step.width}
                height={step.height}
                objectPosition={step.objectPosition}
                frameClassName="absolute inset-0"
                className="h-full w-full object-cover"
                loading="lazy"
                fetchPriority="low"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
