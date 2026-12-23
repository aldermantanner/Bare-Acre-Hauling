import { useRef, useState } from 'react';
import { Photo } from '../Photo';

type Shot = {
  webp: string;
  jpg: string;
  avif?: string;
  avifSrcSet?: string;
  webpSrcSet?: string;
  jpgSrcSet?: string;
  sizes?: string;
  alt: string;
  width: number;
  height: number;
  objectPosition?: string;
};

type BeforeAfterSliderProps = {
  before: Shot;
  after: Shot;
  caption: string;
  /** Frame aspect. Portrait job photos use 3/4 so object-cover does not zoom them. */
  aspectClassName?: string;
};

export function BeforeAfterSlider({
  before,
  after,
  caption,
  aspectClassName = 'aspect-[4/3]',
}: BeforeAfterSliderProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [value, setValue] = useState(56);

  const setFromClient = (clientX: number) => {
    const frame = frameRef.current;
    if (!frame) return;
    const rect = frame.getBoundingClientRect();
    if (rect.width <= 0) return;
    const next = ((clientX - rect.left) / rect.width) * 100;
    setValue(Math.min(96, Math.max(4, next)));
  };

  return (
    <figure>
      <div
        ref={frameRef}
        className={`relative ${aspectClassName} cursor-ew-resize select-none overflow-hidden bg-forest touch-none`}
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId);
          setFromClient(event.clientX);
        }}
        onPointerMove={(event) => {
          if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
          setFromClient(event.clientX);
        }}
      >
        <Photo
          {...after}
          sizes="(min-width: 1024px) 36rem, 100vw"
          pictureClassName="absolute inset-0"
          className="h-full w-full object-cover"
          objectPosition={after.objectPosition}
        />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - value}% 0 0)` }}>
          <Photo
            {...before}
            sizes="(min-width: 1024px) 36rem, 100vw"
            pictureClassName="absolute inset-0"
            className="h-full w-full object-cover"
            objectPosition={before.objectPosition}
          />
          <span className="absolute left-3 top-3 bg-forest px-2 py-1 text-xs font-bold uppercase text-cream">Before</span>
        </div>
        <span className="pointer-events-none absolute right-3 top-3 bg-cream px-2 py-1 text-xs font-bold uppercase text-ink">After</span>
        <div
          role="slider"
          tabIndex={0}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(value)}
          aria-label={`Drag to compare before and after. ${caption}`}
          className="absolute inset-y-0 z-10 w-11 -translate-x-1/2"
          style={{ left: `${value}%` }}
          onKeyDown={(event) => {
            if (event.key === 'ArrowLeft') {
              event.preventDefault();
              setValue((current) => Math.max(4, current - 5));
            }
            if (event.key === 'ArrowRight') {
              event.preventDefault();
              setValue((current) => Math.min(96, current + 5));
            }
          }}
        >
          <span className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-cream" />
          <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-cream bg-ember text-lg font-bold text-white">
            ↔
          </span>
        </div>
      </div>
      <figcaption className="mt-2 text-sm text-[#5C564C]">{caption}</figcaption>
    </figure>
  );
}
