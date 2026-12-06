const WIDTHS = [640, 1000, 1500] as const;

function srcSet(stem: string, ext: 'avif' | 'webp' | 'jpg') {
  return WIDTHS.map((width) => `/work/jobs/${stem}-${width}.${ext} ${width}w`).join(', ');
}

export type JobPhoto = {
  alt: string;
  width: number;
  height: number;
  avif: string;
  webp: string;
  jpg: string;
  avifSrcSet: string;
  webpSrcSet: string;
  jpgSrcSet: string;
  objectPosition: string;
};

function jobPhoto(stem: string, alt: string, objectPosition: string): JobPhoto {
  return {
    alt,
    width: 1500,
    height: 2000,
    avif: `/work/jobs/${stem}-1000.avif`,
    webp: `/work/jobs/${stem}-1000.webp`,
    jpg: `/work/jobs/${stem}-1000.jpg`,
    avifSrcSet: srcSet(stem, 'avif'),
    webpSrcSet: srcSet(stem, 'webp'),
    jpgSrcSet: srcSet(stem, 'jpg'),
    objectPosition,
  };
}

/** Tanner's Ram dually, branded trailer, and sidewalk sign in a customer's driveway. */
export const TRUCK_SIGN = jobPhoto(
  'truck-sign',
  "Tanner's white Ram dually and branded dump trailer in a customer's driveway, with a Bare Acre Hauling sidewalk sign that says junk removal in progress",
  'center 30%',
);

/** Curbside pile at a circular driveway, then the same driveway cleared. */
export const DRIVEWAY_BEFORE = jobPhoto(
  'driveway-before',
  'Curbside pile of bags, a pop-up canopy, a mattress pad, and a scooter at a circular driveway, before haul-away',
  'center 42%',
);

export const DRIVEWAY_AFTER = jobPhoto(
  'driveway-after',
  'The same circular driveway after the bags, canopy, mattress pad, and scooter were hauled away',
  'center 36%',
);

/** Side yard pile, then the same side yard cleared. The camera angle changes a bit. */
export const SIDE_YARD_BEFORE = jobPhoto(
  'side-yard-before',
  'Side yard with a box spring, headboard, grill, wheelbarrow, and boards before haul-away',
  'center 46%',
);

export const SIDE_YARD_AFTER = jobPhoto(
  'side-yard-after',
  'The same side yard after the box spring, headboard, grill, wheelbarrow, and boards were hauled away',
  'center 42%',
);

export const SIDE_YARD_LOADING = jobPhoto(
  'side-yard-loading',
  'Grill by an open side-yard gate, with the dump trailer loaded and waiting in the driveway',
  'center 40%',
);
