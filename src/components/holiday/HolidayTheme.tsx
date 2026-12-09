import { useEffect, useRef } from 'react';
import { useHolidayTheme } from '../../lib/holidayTheme';

const BULBS = ['cream', 'ember', 'sage', 'gold', 'cream', 'gold', 'sage', 'ember'] as const;

type Layer = 0 | 1 | 2;

type Flake = {
  x: number;
  y: number;
  r: number;
  speed: number;
  drift: number;
  phase: number;
  alpha: number;
  layer: Layer;
};

function makeSprite(soft: boolean): HTMLCanvasElement {
  const size = soft ? 64 : 32;
  const sprite = document.createElement('canvas');
  sprite.width = size;
  sprite.height = size;
  const ctx = sprite.getContext('2d');
  if (!ctx) return sprite;
  const center = size / 2;
  const fade = ctx.createRadialGradient(center, center, 0, center, center, center);
  fade.addColorStop(0, 'rgba(255,255,255,1)');
  fade.addColorStop(soft ? 0.28 : 0.55, 'rgba(255,255,255,0.95)');
  fade.addColorStop(soft ? 0.62 : 0.82, 'rgba(214,224,232,0.28)');
  fade.addColorStop(1, 'rgba(214,224,232,0)');
  ctx.fillStyle = fade;
  ctx.fillRect(0, 0, size, size);
  return sprite;
}

function paintFlake(flake: Flake, width: number, height: number, fromTop: boolean) {
  const roll = Math.random();
  const layer: Layer = roll < 0.5 ? 0 : roll < 0.82 ? 1 : 2;
  flake.layer = layer;
  if (layer === 0) {
    flake.r = 0.7 + Math.random() * 0.7;
    flake.speed = 0.16 + Math.random() * 0.2;
    flake.drift = 0.08 + Math.random() * 0.12;
    flake.alpha = 0.18 + Math.random() * 0.16;
  } else if (layer === 1) {
    flake.r = 1.45 + Math.random() * 0.85;
    flake.speed = 0.4 + Math.random() * 0.35;
    flake.drift = 0.18 + Math.random() * 0.2;
    flake.alpha = 0.28 + Math.random() * 0.22;
  } else {
    flake.r = 2.5 + Math.random() * 1.5;
    flake.speed = 0.85 + Math.random() * 0.55;
    flake.drift = 0.28 + Math.random() * 0.28;
    flake.alpha = 0.22 + Math.random() * 0.18;
  }
  flake.x = Math.random() * width;
  flake.y = fromTop ? Math.random() * height : -flake.r * 4 - Math.random() * 24;
  flake.phase = Math.random() * Math.PI * 2;
}

function flakeBudget(width: number, reduce: boolean): number {
  const full = width < 768 ? 26 : width < 1280 ? 46 : 62;
  return reduce ? Math.round(full * 0.4) : full;
}

/** Fixed canvas snowfall. Three depth layers, paused while the tab is hidden. */
export function HolidaySnow() {
  const active = useHolidayTheme();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const sprites = [makeSprite(false), makeSprite(false), makeSprite(true)];
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reduce = motion.matches;
    let cssWidth = 0;
    let cssHeight = 0;
    let running = !reduce && !document.hidden;
    let raf = 0;
    let last = performance.now();
    const flakes: Flake[] = [];

    const resize = (force: boolean) => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const widthChanged = width !== cssWidth;
      const heightJump = Math.abs(height - cssHeight) > 140;
      if (!force && !widthChanged && !heightJump) return;
      cssWidth = width;
      cssHeight = height;
      const dpr = Math.min(window.devicePixelRatio || 1, width < 768 ? 1.5 : 2);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (widthChanged || heightJump || flakes.length === 0) {
        const count = flakeBudget(width, reduce);
        flakes.length = 0;
        for (let i = 0; i < count; i += 1) {
          const flake = {} as Flake;
          paintFlake(flake, width, height, true);
          flakes.push(flake);
        }
      }
    };

    const draw = (time: number, still: boolean) => {
      const dt = still ? 0 : Math.min(2, (time - last) / 16.67);
      last = time;
      ctx.clearRect(0, 0, cssWidth, cssHeight);
      const wind = still ? 0 : Math.sin(time * 0.00012) * 0.12;
      for (const flake of flakes) {
        if (!still) {
          flake.y += flake.speed * dt;
          flake.x += (Math.sin(time * 0.00045 + flake.phase) * flake.drift + wind) * dt;
          if (flake.y - flake.r > cssHeight) paintFlake(flake, cssWidth, cssHeight, false);
          if (flake.x < -24) flake.x = cssWidth + 12;
          if (flake.x > cssWidth + 24) flake.x = -12;
        }
        const sprite = sprites[flake.layer];
        const size = flake.r * (flake.layer === 2 ? 4.4 : 2.5);
        ctx.globalAlpha = flake.alpha;
        ctx.drawImage(sprite, flake.x - size / 2, flake.y - size / 2, size, size);
      }
      ctx.globalAlpha = 1;
    };

    const frame = (time: number) => {
      if (!running) return;
      draw(time, false);
      raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (reduce || document.hidden) return;
      running = true;
      last = performance.now();
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(frame);
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const onMotion = () => {
      reduce = motion.matches;
      resize(true);
      if (reduce) {
        stop();
        draw(performance.now(), true);
      } else {
        start();
      }
    };

    const onVisibility = () => {
      if (document.hidden) stop();
      else if (!reduce) start();
    };

    const onResize = () => resize(false);

    resize(true);
    draw(performance.now(), true);
    if (!reduce) start();

    window.addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', onVisibility);
    motion.addEventListener('change', onMotion);

    return () => {
      stop();
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
      motion.removeEventListener('change', onMotion);
    };
  }, [active]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      className="holiday-snow"
      data-holiday="snow"
      aria-hidden="true"
    />
  );
}

/** Thin bulb string along the top of a sticky header. */
export function HolidayLights() {
  const active = useHolidayTheme();
  if (!active) return null;

  return (
    <div className="holiday-lights" data-holiday="lights" aria-hidden="true">
      <svg className="holiday-lights__wire" viewBox="0 0 100 8" preserveAspectRatio="none" aria-hidden="true">
        <path
          d="M0 4 C 6 7.5, 12 0.5, 18 4 S 30 7.5, 36 4 S 48 0.5, 54 4 S 66 7.5, 72 4 S 84 0.5, 90 4 S 96 7.5, 100 4"
          fill="none"
          stroke="rgba(245,241,232,0.72)"
          strokeWidth="1.15"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <div className="holiday-lights__row">
        {BULBS.concat(BULBS).map((color, index) => (
          <span
            key={`${color}-${index}`}
            className={`holiday-bulb holiday-bulb--${color}`}
            style={{ animationDelay: `${(index % 7) * 0.38}s` }}
          />
        ))}
      </div>
    </div>
  );
}

/** Small geometric tree in the site's forest, cream, and ember colors. */
export function HolidayTree({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 64" fill="none" aria-hidden="true" data-holiday="tree">
      <path d="M24 1.6 26.2 7.2h5.8l-4.6 3.5 1.7 5.5L24 12.8l-5.1 3.4 1.7-5.5-4.6-3.5h5.8L24 1.6Z" fill="#F5F1E8" />
      <path d="M24 9.5 35.5 27H12.5L24 9.5Z" fill="#6FA37A" />
      <path d="M24 20.5 39 41H9L24 20.5Z" fill="#3E7A52" />
      <path d="M24 33 43.5 57H4.5L24 33Z" fill="#2C5C3E" />
      <path d="M21.2 57h5.6V63h-5.6V57Z" fill="#6B4226" />
      <circle cx="24" cy="31" r="1.35" fill="#E07A45" />
      <circle cx="18.5" cy="43" r="1.2" fill="#F5F1E8" />
      <circle cx="30" cy="47" r="1.2" fill="#E4C56A" />
      <circle cx="23.5" cy="51.5" r="1.1" fill="#F7F3EA" />
    </svg>
  );
}

/** Lights plus a corner tree. Place inside each sticky header. */
export function HolidayHeaderDecor() {
  const active = useHolidayTheme();
  if (!active) return null;
  return (
    <>
      <HolidayLights />
      <HolidayTree className="holiday-tree holiday-tree--header" />
    </>
  );
}

/** Corner tree. The footer must be `relative` so this stays in the footer. */
export function HolidayFooterDecor() {
  const active = useHolidayTheme();
  if (!active) return null;
  return <HolidayTree className="holiday-tree holiday-tree--footer" />;
}
